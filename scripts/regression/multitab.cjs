'use strict';
const {test,after}=require('node:test');
const {isDeepStrictEqual}=require('node:util');
const {launch,origin,ready,snapshot,assert}=require('./harness.cjs');
let browser;
after(async()=>browser?.close());
async function pair(){
 browser??=await launch();const context=await browser.newContext();
 const a=await context.newPage();await a.goto(origin);await ready(a);
 const b=await context.newPage();await b.goto(origin);await ready(b);
 await a.waitForTimeout(200);
 return {context,a,b};
}
test('MULTITAB: large equivalent snapshots do not crowd out distinct comparison histories',async()=>{
 const {context,a}=await pair();try{
  const result=await a.evaluate(async()=>{
   const make=(stamp,history)=>{
    const s=JSON.parse(movie30UnsavedJson());
    s.fixtureArchivePadding='x'.repeat(3050000);
    s.rerankV2={events:[{id:history}]};
    s.updatedAt=stamp;
    s.letterboxdMeta['fixture-0012'].poster84={path:null,checkedAt:new Date(stamp).toISOString()};
    return {source:'fixture-'+stamp,json:JSON.stringify(s)};
   };
   const entries=[make(1,'A'),make(2,'A'),make(3,'A'),make(4,'B')];
   const before=JSON.stringify(state);
   const ok=await movie30ArchiveConflictEntries(entries);
   const record=await movie30Record('multitab-conflicts');
   return {ok,histories:record?.entries.map(e=>JSON.parse(e.json).rerankV2.events[0].id),stateUnchanged:before===JSON.stringify(state)};
  });
  assert.deepEqual(result,{ok:true,histories:['A','B'],stateUnchanged:true});
 }finally{await context.close()}
});
function payload(s){const x=structuredClone(s);delete x.updatedAt;delete x.storageIntegrity;return x;}
test('MULTITAB: startup and save reuse verified data without unpacking 34 closed backups',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  await a.evaluate(async()=>{
   state.letterboxdMeta['fixture-0012'].note='Verified startup content';
   if(!await save())throw Error('Could not prepare committed snapshot');
   const json=movie30UnsavedJson();
   const data=await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
   const db=await openMovie30Db();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction('snapshots','readwrite');
    tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);
    tx.objectStore('snapshots').put({id:MOVIE30_CONFLICT_PACKED_KEY,active:false,
     entries:Array.from({length:34},(_,i)=>({source:'archived-'+i,data,chars:json.length}))});
   });
  });
  await a.addInitScript(()=>{
   window.backupReads=0;window.startupWrites=0;
   window.DecompressionStream=new Proxy(DecompressionStream,{construct(target,args){
    if(new Error().stack.includes('app-conflict-recovery.js'))window.backupReads++;
    return Reflect.construct(target,args);
   }});
   const put=IDBObjectStore.prototype.put;
   IDBObjectStore.prototype.put=function(value,...args){
    if(value?.id==='current')window.startupWrites++;
    return put.call(this,value,...args);
   };
  });
  await a.reload();await ready(a);
  assert.deepEqual(await a.evaluate(()=>({
   reads:window.backupReads,writes:window.startupWrites,note:state.letterboxdMeta['fixture-0012'].note,
   stopped:!!window.__movie30TabConflict
  })),{reads:0,writes:0,note:'Verified startup content',stopped:false});
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Edit after startup';return save();}),true);
  let requests=0;
  await a.route('https://letterboxd.com/**',route=>{
   requests++;
   return route.fulfill({contentType:'application/xml',body:'<rss><channel></channel></rss>'});
  });
  assert.equal(await a.evaluate(()=>syncLetterboxd(false)),true);
  assert.equal(requests,1,'Closed backups must not delay or block manual sync');
  assert.equal(await a.evaluate(()=>window.backupReads),0);
  const restored=await a.evaluate(async()=>{
   const archive=await movie30ReadConflictArchive();
   return {active:archive.active,entries:archive.entries.length,reads:window.backupReads};
  });
  assert.deepEqual(restored,{active:false,entries:34,reads:34});
 }finally{await context.close()}
});
test('MULTITAB: retry a stopped tab on a verified closed archive without discarding its newer draft',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  const prepared=await a.evaluate(async()=>{
   const old=JSON.parse(localStorage.getItem(STORAGE_KEY));delete old.storageIntegrity;
   old.updatedAt=1;
   localStorage.setItem(STORAGE_KEY,JSON.stringify(old));
   const original=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key===STORAGE_KEY)throw new DOMException('Fixture quota','QuotaExceededError');
    return original.call(this,key,value);
   };
   state.letterboxdMeta['fixture-0012'].note='Verified recovery base';
   const disk=await movie30ReadDisk();
   await movie30Conflict(disk,'Fixture recovery');
   const current=movie30UnsavedJson(),plan=await movie30RecoveryPlan(current,current);
   if(!await movie30ResolveConflict(plan,{}))throw Error('Could not set up recovery');
   state.letterboxdMeta['fixture-0013'].note='Another saved edit after recovery';
   if(!await save())throw Error('Could not save recovery descendant');
   const closed=(await movie30ReadConflictArchive()).active===false;
   window.__movie30TabConflict=window.__movie30SaveFailed=true;
   movie30StorageWarning(true,false);
   state.letterboxdMeta['fixture-0012'].crew84={directors:['Synthetic director'],source:'tmdb-github'};
   state.letterboxdMeta['fixture-0012'].note='New draft, not yet archived';
   return {closed,rank:state.rankOrder['80']};
  });
  assert.equal(prepared.closed,true);
  await a.locator('#movie30-save-retry').click();
  assert.equal(await a.evaluate(()=>window.__movie30PendingSave),true);
  assert.equal(await a.evaluate(()=>window.__movie30TabConflict),false);
  assert.equal(await a.evaluate(async()=>(await movie30ReadConflictArchive()).active),false);
  await a.reload();await ready(a);
  const reopened=await snapshot(a);
  assert.equal(reopened.letterboxdMeta['fixture-0012'].note,'New draft, not yet archived');
  assert.equal(reopened.letterboxdMeta['fixture-0013'].note,'Another saved edit after recovery');
  assert.deepEqual(reopened.rankOrder['80'],prepared.rank);
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
 }finally{await context.close()}
});
test('MULTITAB: the user-shareable diagnostic describes a stop without exposing or changing data',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  await a.evaluate(async()=>{
   state.letterboxdMeta['fixture-0012'].note='Synthetic private note';
   localStorage.setItem('movie30_github_sync_token_v1','synthetic-private-token');
   await movie30Conflict(await movie30ReadDisk(),'Synthetic diagnostic stop');
  });
  const before=await a.evaluate(async()=>({state:JSON.stringify(state),disk:await movie30ReadDisk(),archive:await movie30ReadConflictArchive()}));
  await a.getByText('診断コードを表示',{exact:true}).click();
  const box=a.getByRole('textbox',{name:'保存停止の診断コード'});
  await box.waitFor();
  const text=await box.inputValue(),report=JSON.parse(text);
  assert.equal(report.reason,'Synthetic diagnostic stop');
  assert.equal(report.durable,true);
  assert(report.archive.active>0);
  assert(report.archive.candidates.some(c=>c.changed?.includes('letterboxdMeta')));
  assert.doesNotMatch(text,/Synthetic private note|synthetic-private-token|fixture-0012|架空作品/);
  assert.deepEqual(await a.evaluate(async()=>({state:JSON.stringify(state),disk:await movie30ReadDisk(),archive:await movie30ReadConflictArchive()})),before);
 }finally{await context.close()}
});
test('MULTITAB: the verified current commit takes precedence over Undo history and the previous snapshot',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  const saved=await a.evaluate(async()=>{
   const previous=JSON.parse(movie30UnsavedJson());
   state.letterboxdMeta['fixture-0012'].note='Latest persisted review';
   if(!await save())throw Error('Could not persist the latest review');
   const current=(await movie30ReadDisk()).db;
   previous.updatedAt=state.updatedAt+60000;
   movie30SealState(previous);
   const db=await openMovie30Db();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction('snapshots','readwrite');
    tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);
    tx.objectStore('snapshots').put({id:'previous',json:JSON.stringify(previous),updatedAt:previous.updatedAt});
   });
   return JSON.parse(current).letterboxdMeta['fixture-0012'].note;
  });
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,saved);
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
  assert.deepEqual(await a.evaluate(async()=>{
   const archive=await movie30ReadConflictArchive();
   const key='movie30_change_history_v66';
   const history=(await movie30ReadDbRecord(key))?.records||JSON.parse(localStorage.getItem(key)||'[]');
   return {archived:!!archive?.entries?.length,undo:history.some(h=>h.c?.some(d=>d.f==='letterboxdMeta'&&d.k==='fixture-0012'))};
  }),{archived:false,undo:true});
 }finally{await context.close()}
});
test('MULTITAB: repeated IndexedDB-only saves retain proof that the old localStorage copy is superseded',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  assert.equal(await a.evaluate(async()=>{
   state.letterboxdMeta['fixture-0012'].note='Last full save';
   if(!await save())return false;
   const local=localStorage.getItem(STORAGE_KEY);
   const originalSet=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key===STORAGE_KEY)throw new DOMException('Fixture quota','QuotaExceededError');
    return originalSet.call(this,key,value);
   };
   for(const note of ['First IndexedDB save','Second IndexedDB save']){
    state.letterboxdMeta['fixture-0012'].note=note;
    if(!await save())return false;
   }
   return movie30ArchiveConflictEntries([{source:'old local copy',json:local}]);
  }),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'Second IndexedDB save');
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='After reopening';return save();}),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'After reopening');
 }finally{await context.close()}
});
test('MULTITAB: a timestamp-only rewrite permits the next genuine edit',async()=>{
 const {context,a}=await pair();try{
  const result=await a.evaluate(async()=>{
   const same=JSON.parse(localStorage.getItem(STORAGE_KEY));
   delete same.storageIntegrity;
   same.updatedAt=Date.now()+60000;
   movie30ChecksumSealForFixture(same);
   localStorage.setItem(STORAGE_KEY,JSON.stringify(same));
   state.letterboxdMeta['fixture-0012'].note='A real edit after identical content';
   const saved=await save();
   return {saved,conflict:!!window.__movie30TabConflict,newer:JSON.parse(localStorage.getItem(STORAGE_KEY)).updatedAt>same.updatedAt};
   function movie30ChecksumSealForFixture(s){
    s.storageIntegrity={version:1,checksum:movie30Checksum(JSON.stringify(s)),films:s.customFilms.length,ranks:Object.values(s.rankOrder).flat().length};
   }
  });
  assert.deepEqual(result,{saved:true,conflict:false,newer:true});
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'A real edit after identical content');
 }finally{await context.close()}
});
test('MULTITAB: poster checks do not block edits or hide a real rank difference',async()=>{
 const {context,a}=await pair();try{
  const result=await a.evaluate(async()=>{
   const id='fixture-0012',checkedAt='2026-01-01T00:00:00.000Z';
   state.letterboxdMeta[id].poster84={path:null,checkedAt};
   await save();
   const later='2026-01-02T00:00:00.000Z';
   const peer=JSON.parse(localStorage.getItem(STORAGE_KEY));
   const lookup={checkedAt:later,checkedIdentity84:'fixture|2000',matchedTitle84:'Fixture',
    mediaKind84:'movie',posterPinTrust84:null,provider:'tmdb',validated84:true};
   Object.assign(peer.letterboxdMeta[id].poster84,lookup);
   movie30SealState(peer);
   localStorage.setItem(STORAGE_KEY,JSON.stringify(peer));
   state.letterboxdMeta[id].note='Edit after a background poster check';
   const saved=await save();
   const other=JSON.parse(movie30UnsavedJson());
   Object.assign(other.letterboxdMeta[id].poster84,lookup);
   other.rankOrder['80'].reverse();
   const plan=await movie30RecoveryPlan(movie30UnsavedJson(),JSON.stringify(other));
   other.letterboxdMeta[id].poster84.path='/different-cover.jpg';
   const changedPoster=await movie30RecoveryPlan(movie30UnsavedJson(),JSON.stringify(other));
   return {saved,paths:plan.diffs.map(d=>d.path),changedPoster:changedPoster.diffs.map(d=>d.path)};
  });
  assert.deepEqual(result,{saved:true,paths:[['rankOrder','80']],changedPoster:[
   ['letterboxdMeta','fixture-0012','poster84'],['rankOrder','80']
  ]});
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'Edit after a background poster check');
 }finally{await context.close()}
});
test('MULTITAB: reopening releases a poster-only stop and keeps the archived candidates',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  assert.equal(await a.evaluate(async()=>{
   const id='fixture-0012';
   state.letterboxdMeta[id].poster84={path:null};
   if(!await save())return false;
   const prior=JSON.parse(movie30UnsavedJson());
   Object.assign(prior.letterboxdMeta[id].poster84,{provider:'tmdb',validated84:true,checkedIdentity84:'fixture|2000'});
   return movie30ArchiveConflictEntries([{source:'old-conflict',json:JSON.stringify(prior)}]);
  }),true);
  await a.reload();await ready(a);
  assert.deepEqual(await a.evaluate(async()=>{
   const record=await movie30Record('multitab-conflicts');
   return {stopped:!!window.__movie30TabConflict,active:record.active,candidates:record.entries.length};
  }),{stopped:false,active:false,candidates:1});
  assert.equal(await a.evaluate(()=>{
   state.rankOrder['80'].reverse();
   return save();
  }),true);
  const ranks=(await snapshot(a)).rankOrder['80'];
  await a.reload();await ready(a);
  assert.deepEqual((await snapshot(a)).rankOrder['80'],ranks);
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
 }finally{await context.close()}
});
for(const divergent of [false,true])test('MULTITAB: a receipt identifies the previous local copy'+(divergent?' but protects a third edit':''),async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  assert.equal(await a.evaluate(async divergent=>{
   const old=localStorage.getItem(STORAGE_KEY);
   const set=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key===STORAGE_KEY)throw new DOMException('Full','QuotaExceededError');
    return set.call(this,key,value);
   };
   state.letterboxdMeta['fixture-0012'].note='Committed on IndexedDB';
   try{if(!await save())return false}finally{Storage.prototype.setItem=set}
   const alternate=JSON.parse(old);
   if(divergent)alternate.letterboxdMeta['fixture-0013'].note='A third edit';
   const entries=[{source:'localStorage',json:old},{source:'indexedDB',json:(await movie30ReadDisk()).db}];
   if(divergent){movie30SealState(alternate);entries.push({source:'local-tab',json:JSON.stringify(alternate)})}
   return movie30ArchiveConflictEntries(entries);
  },divergent),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'Committed on IndexedDB');
  assert.equal(await a.evaluate(()=>!!window.__movie30TabConflict),divergent);
  assert.equal(await a.evaluate(async()=>(await movie30Record('multitab-conflicts')).entries.length),divergent?3:2);
 }finally{await context.close()}
});
for(const dirty of [false,true])test('MULTITAB: another recovery '+(dirty?'still protects a fresh edit':'cannot be reopened by an unchanged stopped tab'),async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='Archived draft'});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='Chosen draft';return save()});
  await conflict(a);
  await a.evaluate(()=>{
   window.fixtureStoppedSave=save;
   save=()=>Promise.resolve(false);
   movie30ReceivePeer=()=>{};
  });
  assert.equal(await b.evaluate(async()=>{
   const current=movie30UnsavedJson();
   const plan=await movie30RecoveryPlan(current,current);
   return movie30ResolveConflict(plan,{});
  }),true);
  assert.equal(await b.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='A later committed edit';return save()}),true);
  const other=await a.evaluate(async dirty=>{
   if(dirty)state.letterboxdMeta['fixture-0014'].note='A fresh edit after recovery';
   const marker=await movie30Record('multitab-resolution'),receipt=await movie30Record('multitab-commit'),disk=await movie30ReadDisk();
   const debug={flag:!!window.__movie30TabConflict,draft:movie30PayloadWithoutPosterChecks(state)===movie30ArchivedDraft,
    marker,receipt:receipt?.resolution,local:receipt?.local===disk.local,db:receipt?.json===disk.db,
    active:(await movie30ReadConflictArchive())?.active};
   return {saved:await window.fixtureStoppedSave(false),debug};
  },dirty);
  assert.equal(other.saved,!dirty,JSON.stringify(other.debug));
  const archive=await b.evaluate(()=>movie30Record('multitab-conflicts'));
  assert.equal(archive.active,dirty);
  assert(archive.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='Archived draft'));
  if(dirty){
   assert(archive.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0014'].note==='A fresh edit after recovery'));
   return;
  }
  const trace=async()=>b.evaluate(async()=>{
   const receipt=await movie30Record('multitab-commit'),disk=await movie30ReadDisk();
   return {token:movie30ActiveResolution,receipt:receipt?.resolution,
    matchDb:receipt?.json===disk.db,matchLocal:receipt?.local===disk.local,
    stamp:JSON.parse(disk.db).updatedAt,local:JSON.parse(disk.local).updatedAt};
  });
  const beforeReload=await trace();
  await b.reload();await ready(b);
  const afterReload=await trace();
  assert.equal(await b.locator('#movie30-tab-conflict').count(),0);
  assert.equal((await snapshot(b)).letterboxdMeta['fixture-0012'].note,'Chosen draft');
  assert.equal((await snapshot(b)).letterboxdMeta['fixture-0013'].note,'A later committed edit');
  // A tab running the old build can mark exactly the same archived copy active.
  assert.equal(await b.evaluate(async()=>{
   const record=await movie30Record('multitab-conflicts');
   const old=record.entries.find(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='Archived draft');
   return movie30ArchiveConflictEntries([old]);
  }),true);
  await b.reload();await ready(b);
  const reclose=await b.evaluate(async()=>{
   const record=await movie30ReadConflictArchive(),marker=await movie30Record('multitab-resolution');
   const receipt=await movie30Record('multitab-commit'),disk=await movie30ReadDisk();
   const current=movie30PayloadWithoutPosterChecks(state);
   const active=movie30ActiveConflictEntries(record);
   const hashes=await movie30ResolvedAlternativeHashes(active);
   return {count:document.querySelectorAll('#movie30-tab-conflict').length,active:record.active,
    matched:hashes.map(h=>marker.alternatives.includes(h)),resolved:(await movie30ResolvedCandidate(disk,marker))?.stamp,
    receipt:receipt?.resolution,token:movie30ResolutionId(marker),from:window.__movie30RestoredFrom,
    current:current===movie30PayloadWithoutPosterChecks(disk.db)};
  });
  assert.equal(reclose.count,0,JSON.stringify({reclose,beforeReload,afterReload}));
  assert.equal(await b.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='After recovery';return save()}),true);
  await b.reload();await ready(b);
  assert.equal((await snapshot(b)).letterboxdMeta['fixture-0013'].note,'After recovery');
 }finally{await context.close()}
});
for(const mode of ['legacy-sealed','legacy-unsealed','current'])test('MULTITAB: a completed recovery stays closed after its chosen snapshot is archived again ('+mode+')',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  await a.evaluate(async()=>{
   state.letterboxdMeta['fixture-0012'].note='Previously archived draft';
   await movie30Conflict(await movie30ReadDisk(),'Fixture conflict');
   state.letterboxdMeta['fixture-0012'].note='Chosen in recovery';
  });
  a.once('dialog',dialog=>dialog.accept());
  const resume=a.getByRole('button',{name:'現在表示中のデータで保存を再開'});
  if(!await resume.isVisible())await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  await resume.click();
  await a.locator('#movie30-tab-conflict').waitFor({state:'detached'});
  const chosen=await a.evaluate(async mode=>{
   const chosen=(await movie30ReadDisk()).db,marker=await movie30Record('multitab-resolution');
   if(mode!=='current'){delete marker.accepted;await movie30CloseConflictArchive(marker);}
   state.letterboxdMeta['fixture-0013'].note='Edit after recovery';
   if(!await save())throw Error('Save after recovery failed');
   const old=JSON.parse(chosen);
   if(mode!=='legacy-sealed')delete old.storageIntegrity;
   await movie30ArchiveConflictEntries([{source:'local-tab',json:JSON.stringify(old)}]);
   return chosen;
  },mode);
  await a.reload();await ready(a);
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0013'].note,'Edit after recovery');
  assert((await a.evaluate(()=>movie30ReadConflictArchive())).entries.length>0);
  assert.equal(await a.evaluate(()=>{
   state.letterboxdMeta['fixture-0014'].note='Edit after reopening';
   return save();
  }),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0014'].note,'Edit after reopening');
  await a.evaluate(async chosen=>{
   const distinct=JSON.parse(chosen);
   delete distinct.storageIntegrity;
   distinct.letterboxdMeta['fixture-0014'].note='A genuine unsaved edit';
   await movie30ArchiveConflictEntries([{source:'local-tab',json:JSON.stringify(distinct)}]);
  },chosen);
  await a.reload();await ready(a);
  await conflict(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0014'].note,'Edit after reopening');
 }finally{await context.close()}
});
test('MULTITAB: keep the displayed state and retain the older backup without reactivating it',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(async()=>{
   const old=JSON.parse(movie30UnsavedJson());
   old.updatedAt=1;
   old.letterboxdMeta['fixture-0012'].note='Old archive';
   await movie30ArchiveConflictEntries([{source:'older-test-backup',json:JSON.stringify(old)}]);
   await movie30CloseConflictArchive();
   state.letterboxdMeta['fixture-0012'].note='Displayed edit';
  });
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Alternative';return save()});
  await conflict(a);
  assert.equal(await a.evaluate(async()=>{
   const record=await movie30Record('multitab-conflicts');
   return movie30ActiveConflictEntries(record).some(e=>e.source==='older-test-backup');
  }),false);
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  const panel=a.locator('.movie30-recovery');
  const options=panel.locator('select').first().locator('option');
  assert.equal(await options.filter({hasText:'older-test-backup'}).count(),0);
  await panel.getByLabel('過去の候補も表示').check();
  assert.equal(await options.filter({hasText:'older-test-backup'}).count(),1);
  await b.close();
  await a.evaluate(()=>{
   const put=IDBObjectStore.prototype.put;
   IDBObjectStore.prototype.put=function(value,...args){
    if(value?.id==='multitab-conflicts'&&value.active===true)throw new DOMException('Archive quota','QuotaExceededError');
    return put.call(this,value,...args);
   };
  });
  a.on('dialog',d=>d.accept());
  await panel.getByRole('button',{name:'現在表示中のデータで保存を再開'}).click();
  await a.waitForFunction(()=>!window.__movie30TabConflict);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'Displayed edit');
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
  assert.equal(await a.evaluate(async()=>{
   const record=await movie30Record('multitab-conflicts');
   return record.entries.some(e=>e.source==='older-test-backup')&&record.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0013'].note==='Alternative');
  }),true);
 }finally{await context.close()}
});
test('MULTITAB: large recovery lists are grouped and the warning can scroll on mobile',async()=>{
 const {context,a,b}=await pair();try{
  await a.setViewportSize({width:390,height:650});
  await a.evaluate(()=>{
   for(const id of state.rankOrder['80'])state.assignments[id]='high';
  });
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Saved elsewhere';return save()});
  await conflict(a);
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  const panel=a.locator('.movie30-recovery');
  await panel.getByRole('button',{name:'候補を比較',exact:true}).click();
  const group=panel.locator('summary').filter({hasText:'星内区分（'});
  await group.click();
  assert.equal(await a.locator('#movie30-tab-conflict').evaluate(el=>{
   el.scrollTop=el.scrollHeight;
   return el.clientHeight<window.innerHeight&&el.scrollTop>0;
  }),true);
 }finally{await context.close()}
});
test('P1: recovery retains distinct histories past the former archive limit',async()=>{
 const {context,a,b}=await pair();try{
  const archived=await a.evaluate(async()=>{
   const s=JSON.parse(movie30UnsavedJson());
   s.fixtureArchivePadding='x'.repeat(3050000);
   const entries=Array.from({length:4},(_,i)=>{
    s.rerankV2={events:[{id:'large-history-'+i}]};
    return {source:'fixture-'+i,json:JSON.stringify(s)};
   });
   if(entries.reduce((sum,e)=>sum+e.json.length,0)<=12000000)throw Error('Expected more than the former limit');
   return movie30ArchiveConflictEntries(entries);
  });
  assert.equal(archived,true,'Distinct larger candidates must be durably archived');
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='A'});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='B';return save()});
  await conflict(a);
  const restored=await a.evaluate(async()=>{
   const plan=await movie30RecoveryPlan();
   return movie30ResolveConflict(plan,Object.fromEntries(plan.diffs.map(d=>[d.key,'left'])));
  });
  assert.equal(restored,true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'A');
  const histories=await a.evaluate(async()=>{
   const record=await movie30Record('multitab-conflicts');
   return record.entries.filter(e=>e.source.startsWith('fixture-')).map(e=>JSON.parse(e.json).rerankV2.events[0].id);
  });
  assert.deepEqual(histories,['large-history-0','large-history-1','large-history-2','large-history-3']);
 }finally{await context.close()}
});
test('P1: a full archive does not block saving a chosen current edit already protected by alternatives',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  const archived=await a.evaluate(async()=>{
   window.CompressionStream=undefined;
   const disk=await movie30ReadDisk();
   const s=JSON.parse(movie30UnsavedJson());
   const entries=[{source:'saved',json:disk.db},...Array.from({length:23},(_,i)=>({
    source:'older-'+i,json:JSON.stringify({...s,fixtureArchiveVersion:i})
   }))];
   if(!await movie30ArchiveConflictEntries(entries))return false;
   const ts=state.updatedAt;
   state.letterboxdMeta['fixture-0012'].note='My selected new edit';
   await movie30Conflict(await movie30ReadDisk(),'Archive already at its limit');
   return {sameTime:state.updatedAt===ts,error:movie30ConflictArchiveError};
  });
  assert.deepEqual(archived,{sameTime:true,error:'内容の異なる退避候補が保存上限に達しました'});
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  a.on('dialog',d=>d.accept());
  await a.getByRole('button',{name:'現在表示中のデータで保存を再開'}).click();
  await a.waitForFunction(()=>!window.__movie30TabConflict);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'My selected new edit');
  assert.equal(await a.evaluate(async()=>(await movie30Record('multitab-conflicts')).entries.length),24);
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Next edit';return save()}),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0013'].note,'Next edit');
  assert.equal(await a.locator('#movie30-tab-conflict').count(),0);
 }finally{await context.close()}
});
test('P1: a verified external conflict backup permits recovery when the archive is full',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(async()=>{
   window.CompressionStream=undefined;
   const candidate=JSON.parse(movie30UnsavedJson());
   const entries=Array.from({length:24},(_,i)=>({
    source:'earlier-'+i,json:JSON.stringify({...candidate,fixtureArchiveVersion:i})
   }));
   if(!await movie30ArchiveConflictEntries(entries))throw Error('Could not fill the archive');
   state.letterboxdMeta['fixture-0012'].note='Keep my unsaved review';
  });
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Keep the other review';return save()});
  await conflict(a);
  const fileOnlyBackup=await a.evaluate(()=>JSON.stringify({
   type:'movie30-conflict-backup',candidates:[{json:JSON.stringify({...JSON.parse(movie30UnsavedJson()),fixtureFileOnly:true})}]
  }));
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  const panel=a.locator('.movie30-recovery');
  await panel.locator('input[type=file]:enabled').setInputFiles({
   name:'conflict-backup.json',mimeType:'application/json',buffer:Buffer.from(fileOnlyBackup)
  });
  await panel.locator('select').first().locator('option').filter({hasText:'ファイル内の候補 1'}).waitFor({state:'attached'});
  const result=await a.evaluate(async()=>{
   const plan=await movie30RecoveryPlan();
   const choices=Object.fromEntries(plan.diffs.map(d=>[d.key,d.path.includes('fixture-0013')?'right':'left']));
   const stopped=await movie30ResolveConflict(plan,choices);
   const backup={type:'movie30-conflict-backup',candidates:[...movie30ConflictEntries,{json:movie30UnsavedJson()}]};
   const incomplete=await movie30ResolveConflict(plan,choices,{...backup,candidates:backup.candidates.slice(1)});
   const recovered=await movie30ResolveConflict(plan,choices,backup);
   const record=await movie30Record('multitab-conflicts');
   return {stopped,incomplete,recovered,entries:record.entries.length,active:record.active};
  });
  assert.deepEqual(result,{stopped:false,incomplete:false,recovered:true,entries:24,active:false});
  await b.close();await a.reload();await ready(a);
  const restored=await snapshot(a);
  assert.equal(restored.letterboxdMeta['fixture-0012'].note,'Keep my unsaved review');
  assert.equal(restored.letterboxdMeta['fixture-0013'].note,'Keep the other review');
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0014'].note='Next edit';return save()}),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0014'].note,'Next edit');
 }finally{await context.close()}
});
test('P1: compressed overflow retains a new candidate when the legacy archive is at capacity',async()=>{
 const {context,a,b}=await pair();try{
  await b.close();
  const result=await a.evaluate(async()=>{
   const original=JSON.parse(movie30UnsavedJson());
   const entries=Array.from({length:24},(_,i)=>({source:'history-'+i,
    json:JSON.stringify({...original,fixtureArchiveVersion:i})}));
   if(!await movie30ArchiveConflictEntries(entries))throw Error('Could not seed the legacy archive');
   state.letterboxdMeta['fixture-0012'].note='New edit with a full archive';
   await movie30Conflict(await movie30ReadDisk(),'Legacy archive at capacity');
   const packed=await movie30ReadDbRecord(MOVIE30_CONFLICT_PACKED_KEY);
   const archive=await movie30ReadConflictArchive();
   return {count:archive.entries.length,compressed:packed.entries.every(e=>e.data.size<e.chars),
    saved:archive.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='New edit with a full archive')};
  });
  assert.deepEqual(result,{count:26,compressed:true,saved:true});
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  a.on('dialog',d=>d.accept());
  await a.getByRole('button',{name:'現在表示中のデータで保存を再開'}).click();
  await a.waitForFunction(()=>!window.__movie30TabConflict);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'New edit with a full archive');
  assert.equal(await a.evaluate(async()=>(await movie30ReadConflictArchive()).active),false);
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0013'].note='Another edit';return save()}),true);
  await a.reload();await ready(a);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0013'].note,'Another edit');
 }finally{await context.close()}
});
test('MULTITAB: newer unsigned truncation must not replace a healthy tab',async()=>{
 const {context,a,b}=await pair();try{
  const before=await snapshot(a);
  await b.evaluate(()=>{const x=JSON.parse(localStorage.getItem(STORAGE_KEY));delete x.storageIntegrity;x.updatedAt+=100000;x.customFilms=[];x.rankOrder={};x.letterboxdMeta={};localStorage.setItem(STORAGE_KEY,JSON.stringify(x))});
  await a.waitForTimeout(300);assert(isDeepStrictEqual(payload(await snapshot(a)),payload(before)),'Healthy payload was replaced by incomplete peer data');
 }finally{await context.close()}
});
test('MULTITAB: unsaved local review must survive a legitimate other-tab edit',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='unsaved A review'});
  await b.evaluate(()=>{state.genreOverrides['fixture-0013']=['SF','ドラマ'];return save()});
  await a.waitForTimeout(300);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'unsaved A review');
 }finally{await context.close()}
});
test('MULTITAB: complete clean-tab updates retain the whole payload including unknown fields',async()=>{
 const {context,a,b}=await pair();try{
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='saved B review';state.fixtureUnknown={nested:['remote',0,null]};return save()});
  await a.waitForFunction(()=>state.letterboxdMeta['fixture-0012'].note==='saved B review');
  assert(isDeepStrictEqual(payload(await snapshot(a)),payload(await snapshot(b))),'Complete peer payload differs');
 }finally{await context.close()}
});
test('MULTITAB: a stale tab save must not erase an already committed peer edit',async()=>{
 const {context,a,b}=await pair();try{
  // Pause only event dispatch, reproducing a suspended/background tab. Shared
  // localStorage and real saves are untouched; this is not a synthetic StorageEvent.
  await a.evaluate(()=>{window.addEventListener('storage',e=>e.stopImmediatePropagation(),true);movie30Channel.close()});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='committed B review';return save()});
  await a.evaluate(()=>{state.genreOverrides['fixture-0013']=['SF','ドラマ'];return save()});
  const disk=await b.evaluate(()=>JSON.parse(localStorage.getItem(STORAGE_KEY)));
  assert.equal(disk.letterboxdMeta['fixture-0012'].note,'committed B review');
 }finally{await context.close()}
});

async function disk(page){return page.evaluate(async()=>({ls:localStorage.getItem(STORAGE_KEY),db:(await movie30ReadSnapshot())?.json}));}
async function conflict(page){await page.waitForFunction(()=>window.__movie30TabConflict);await page.waitForSelector('#movie30-tab-conflict');}
test('MULTITAB: competing saves are serialized; losing edit is archived and survives reopening',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{window.testHolding=navigator.locks.request('movie30-state-write',()=>new Promise(resolve=>{window.testRelease=resolve}));});
  await a.waitForFunction(()=>!!window.testRelease);
  await Promise.all([a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='simultaneous A';void save()}),b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='simultaneous B';void save()})]);
  await a.evaluate(()=>window.testRelease());
  const results=await Promise.all([a.evaluate(()=>window.__movie30PendingSave),b.evaluate(()=>window.__movie30PendingSave)]);
  assert.equal(results.filter(Boolean).length,1);
  const winner=results[0]?a:b,loser=results[0]?b:a;await conflict(loser);
  const committed=await disk(winner);assert.equal(committed.ls,committed.db);
  const archive=await loser.evaluate(()=>movie30Record('multitab-conflicts'));
  for(const note of ['simultaneous A','simultaneous B'])assert(archive.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note===note));
  await loser.close();const reopened=await context.newPage();await reopened.goto(origin);await ready(reopened);
  await reopened.waitForSelector('#movie30-tab-conflict');assert.equal((await snapshot(reopened)).letterboxdMeta['fixture-0012'].note,JSON.parse(committed.db).letterboxdMeta['fixture-0012'].note);
 }finally{await context.close()}
});
test('MULTITAB: IDB-only peer save propagates and stale writer cannot overwrite it',async()=>{
 const {context,a,b}=await pair();try{
  await b.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('quota','QuotaExceededError')};state.letterboxdMeta['fixture-0012'].note='IDB-only peer';return save()});
  await a.waitForFunction(()=>state.letterboxdMeta['fixture-0012'].note==='IDB-only peer');
  await a.evaluate(()=>{state.genreOverrides['fixture-0013']=['SF'];return save()});
  assert.equal(JSON.parse((await disk(a)).db).letterboxdMeta['fixture-0012'].note,'IDB-only peer');
 }finally{await context.close()}
});
test('MULTITAB: localStorage-only commit can propagate when IDB writes fail',async()=>{
 const {context,a,b}=await pair();try{
  await b.evaluate(()=>{const original=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args){if(args[1]==='readwrite')throw new DOMException('quota','QuotaExceededError');return original.apply(this,args)};state.letterboxdMeta['fixture-0012'].note='LS-only peer';return save()});
  await a.waitForFunction(()=>state.letterboxdMeta['fixture-0012'].note==='LS-only peer',{},{timeout:5000});
  assert.equal(await b.evaluate(()=>window.__movie30SaveFailed),false);
 }finally{await context.close()}
});
test('MULTITAB: conflict archive failure leaves both stores untouched and offers both JSON candidates',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='uncommitted A';const original=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args){if(args[1]==='readwrite')throw Error('archive unavailable');return original.apply(this,args)}});
  await b.evaluate(()=>{state.genreOverrides['fixture-0013']=['SF','ドラマ'];return save()});
  await conflict(a);const before=await disk(b);
  assert.equal(await a.evaluate(()=>save()),false);assert.deepEqual(await disk(b),before);
  assert.match(await a.locator('#movie30-tab-conflict').textContent(),/退避保存できません/);
  const [download]=await Promise.all([a.waitForEvent('download'),a.getByRole('button',{name:'競合した両候補をJSON保存',exact:true}).click()]);
  const stream=await download.createReadStream();let text='';for await(const chunk of stream)text+=chunk;
  const backup=JSON.parse(text);assert(backup.candidates.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='uncommitted A'));
  assert(backup.candidates.some(e=>isDeepStrictEqual(JSON.parse(e.json).genreOverrides['fixture-0013'],['SF','ドラマ'])));
  // Unsaved edits must not retain an old checksum that makes their export unimportable.
  for(const entry of backup.candidates)assert.equal(await a.evaluate(json=>!!movie30Candidate(json,'export test'),entry.json),true);
 }finally{await context.close()}
});
test('MULTITAB: signed truncation is not proof of a legitimate edit',async()=>{
 const {context,a,b}=await pair();try{
  const before=await snapshot(a);
  await b.evaluate(()=>{state.customFilms=[];state.rankOrder={};state.letterboxdMeta={};state.updatedAt++;movie30SealState();localStorage.setItem(STORAGE_KEY,JSON.stringify(state))});
  await conflict(a);assert(isDeepStrictEqual(payload(await snapshot(a)),payload(before)));
 }finally{await context.close()}
});
test('MULTITAB: legitimate score clearing and deletion propagate with null, zero, stars and unknown fields intact',async()=>{
 const {context,a,b}=await pair();try{
  await b.evaluate(()=>{state.exactScores['fixture-0002']=null;state.rankOrder['0']=[];state.customFilms=state.customFilms.filter(f=>f.id!=='fixture-0000');state.fixtureUnknown={zero:0,empty:null};return save()});
  await a.waitForFunction(()=>state.exactScores['fixture-0002']===null);
  assert(isDeepStrictEqual(payload(await snapshot(a)),payload(await snapshot(b))));
  await a.reload();await ready(a);assert(isDeepStrictEqual(payload(await snapshot(a)),payload(await snapshot(b))));
 }finally{await context.close()}
});
test('MULTITAB: missing Web Locks reads existing data but refuses unsafe saves',async()=>{
 const {context,a,b}=await pair();try{
  const before=await snapshot(a),stored=await disk(a);
  await context.addInitScript(()=>Object.defineProperty(navigator,'locks',{value:undefined}));
  await a.reload();await ready(a);
  assert(isDeepStrictEqual(payload(await snapshot(a)),payload(before)));
  assert.equal(await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='unsupported edit';return save()}),false);
  assert.deepEqual(await disk(b),stored);assert.equal(await a.evaluate(()=>window.__movie30SaveFailed),true);
 }finally{await context.close()}
});

test('P1: edits after a stop are archived before reopening',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='first local'});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='peer';return save()});await conflict(a);
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='after stop';return save()});
  const archive=await a.evaluate(()=>movie30Record('multitab-conflicts'));
  assert(archive.entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='after stop'));
 }finally{await context.close()}
});
test('P1: explicit field choices restore both edits and survive reopening',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='local review';state.fixtureUnknown.local='keep'});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='peer review';state.genreOverrides['fixture-0013']=['SF'];state.rankOrder['88'].reverse();return save()});await conflict(a);
  assert.equal(await a.evaluate(()=>typeof movie30RecoveryPlan),'function');
  await a.evaluate(async()=>{window.testPlan=await movie30RecoveryPlan();});
  assert.equal(await a.evaluate(()=>movie30ResolveConflict(testPlan,{})),false);
  const ok=await a.evaluate(()=>{const choices={};for(const d of testPlan.diffs)choices[d.key]=(d.path.includes('genreOverrides')||d.path.includes('rankOrder'))?'right':'left';return movie30ResolveConflict(testPlan,choices)});assert.equal(ok,true);
  assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'local review');assert.deepEqual((await snapshot(a)).genreOverrides['fixture-0013'],['SF']);
  await a.reload();await ready(a);assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'local review');assert.deepEqual((await snapshot(a)).genreOverrides['fixture-0013'],['SF']);
  assert.equal(await a.evaluate(()=>!!window.__movie30TabConflict),false);assert.deepEqual((await snapshot(a)).rankOrder,(await snapshot(b)).rankOrder);
 }finally{await context.close()}
});

test('P1: changed shared data invalidates an explicit recovery plan',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='A'});await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='B';return save()});await conflict(a);
  await a.evaluate(async()=>{window.testPlan=await movie30RecoveryPlan()});
  await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='newer B';return save()});const before=await disk(b);
  assert.equal(await a.evaluate(()=>movie30ResolveConflict(testPlan,Object.fromEntries(testPlan.diffs.map(d=>[d.key,'left'])))),false);assert.deepEqual(await disk(b),before);
 }finally{await context.close()}
});
test('P1: pre-recovery archive failure preserves both stores and the local review',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='A'});await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='B';return save()});await conflict(a);
  const before=await disk(b);await a.evaluate(async()=>{state.letterboxdMeta['fixture-0012'].note='A newer unarchived edit';window.testPlan=await movie30RecoveryPlan();const original=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args){if(args[1]==='readwrite')throw Error('quota');return original.apply(this,args)}});
  assert.equal(await a.evaluate(()=>movie30ResolveConflict(testPlan,Object.fromEntries(testPlan.diffs.map(d=>[d.key,'right'])))),false);assert.deepEqual(await disk(b),before);assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'A newer unarchived edit');
 }finally{await context.close()}
});
test('P1: recovery UI requires explicit review choice and persists it',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='UI local review'});await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='UI peer review';return save()});await conflict(a);
  await a.getByRole('button',{name:'退避候補を比較して復帰'}).click();
  const panel=a.locator('.movie30-recovery');await panel.getByRole('button',{name:'候補を比較',exact:true}).click();
  await panel.locator('details').first().locator('summary').click();assert.match(await panel.textContent(),/UI local review/);assert.match(await panel.textContent(),/UI peer review/);
  for(const select of await panel.locator('details select').all())await select.selectOption('left');
  a.on('dialog',d=>d.accept());await panel.getByRole('button',{name:'選択内容を退避・保存して復帰'}).click();await a.waitForFunction(()=>!window.__movie30TabConflict);
  await a.reload();await ready(a);assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'UI local review');
 }finally{await context.close()}
});

test('P1: both recovery writes failing cannot release the stop or change current data',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='unsaved A'});await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='saved B';return save()});await conflict(a);const before=await disk(b);
  await a.evaluate(async()=>{window.testPlan=await movie30RecoveryPlan();Storage.prototype.setItem=function(){throw Error('quota')};movie30WriteSnapshot=async()=>false;});
  assert.equal(await a.evaluate(()=>movie30ResolveConflict(testPlan,Object.fromEntries(testPlan.diffs.map(d=>[d.key,'left'])))),false);assert.deepEqual(await disk(b),before);assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'unsaved A');assert.equal(await a.evaluate(()=>!!window.__movie30TabConflict),true);
 }finally{await context.close()}
});
test('P1: editing during recovery commit is retained and archived instead of replaced',async()=>{
 const {context,a,b}=await pair();try{
  await a.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='A'});await b.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='B';return save()});await conflict(a);
  await a.evaluate(async()=>{window.testPlan=await movie30RecoveryPlan();const write=movie30WriteSnapshot;movie30WriteSnapshot=async(...args)=>{const result=await write(...args);state.letterboxdMeta['fixture-0012'].note='during commit';return result}});
  assert.equal(await a.evaluate(()=>movie30ResolveConflict(testPlan,Object.fromEntries(testPlan.diffs.map(d=>[d.key,'left'])))),false);assert.equal((await snapshot(a)).letterboxdMeta['fixture-0012'].note,'during commit');
  assert((await a.evaluate(()=>movie30Record('multitab-conflicts'))).entries.some(e=>JSON.parse(e.json).letterboxdMeta['fixture-0012'].note==='during commit'));
 }finally{await context.close()}
});
