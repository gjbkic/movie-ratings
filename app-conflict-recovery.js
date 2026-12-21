// Explicit, field-by-field conflict recovery. No state schema migration.
let movie30ConflictEntries=[];
let movie30ConflictArchiveError='';
// Whole snapshots now include comparison history. Allow several large revisions
// while keeping a bound independent of the browser's remaining storage quota.
const MOVIE30_CONFLICT_ARCHIVE_MAX_ENTRIES=24;
const MOVIE30_CONFLICT_ARCHIVE_MAX_CHARS=32000000;
const MOVIE30_CONFLICT_PACKED_KEY='multitab-conflicts-compressed';
const MOVIE30_CONFLICT_PACKED_MAX_BYTES=16000000;
const MOVIE30_CONFLICT_PACKED_MAX_CHARS=96000000;
function movie30ActiveConflictEntries(record){
 if(record.active===false)return [];
 const entries=record.entries||[],indexes=record.activeEntryIndexes;
 if(!Array.isArray(indexes)||!indexes.length||indexes.some(i=>!Number.isInteger(i)||!entries[i]))return entries;
 return indexes.map(i=>entries[i]);
}
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.getElementById('page-data');if(!host)return;
 const button=document.createElement('button');button.textContent='競合の退避記録を確認';
 button.onclick=async()=>{const record=await movie30Record('multitab-conflicts');if(!record?.entries?.length){alert('退避記録はありません');return}movie30ConflictNotice(record.entries,true);await movie30RecoveryUi()};
 host.append(button);
});
async function movie30ArchiveConflictEntries(entries){
 if(await movie30ArchivePlainConflictEntries(entries))return true;
 if(!['内容の異なる退避候補が保存上限に達しました','端末の保存容量が不足しています'].includes(movie30ConflictArchiveError))return false;
 return movie30ArchiveCompressedConflicts();
}
async function movie30ArchivePlainConflictEntries(entries){
 movie30ConflictArchiveError='';
 const db=await openMovie30Db();
 if(!db){movie30ConflictArchiveError='端末の退避領域を開けませんでした';return false}
 return new Promise(resolve=>{try{
  const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots'),r=store.get('multitab-conflicts');
  r.onsuccess=()=>{
   const record=r.result||{},stored=record.entries||[];
   const raw=new Set(),byContent=new Map(),identities=new Map(),all=[];
   for(const entry of [...stored,...movie30ConflictEntries,...entries]){
    if(raw.has(entry.json))continue;
    raw.add(entry.json);
    const candidate=movie30Candidate(entry.json,entry.source);
    const content=candidate&&movie30PayloadWithoutPosterChecks(candidate.state);
    identities.set(entry.json,content||entry.json);
    if(!content){all.push(entry);continue}
    const previous=byContent.get(content);
    if(!previous){
     byContent.set(content,{index:all.length,stamp:candidate.stamp,sealed:!!candidate.state.storageIntegrity});
     all.push(entry);
     continue;
    }
    const sealed=!!candidate.state.storageIntegrity;
    if((sealed&&!previous.sealed)||(sealed===previous.sealed&&candidate.stamp>previous.stamp)){
     all[previous.index]=entry;
     byContent.set(content,{index:previous.index,stamp:candidate.stamp,sealed});
    }
   }
   movie30ConflictEntries=all;
   if(all.length>MOVIE30_CONFLICT_ARCHIVE_MAX_ENTRIES||
      all.reduce((n,e)=>n+e.json.length,0)>MOVIE30_CONFLICT_ARCHIVE_MAX_CHARS){
    movie30ConflictArchiveError='内容の異なる退避候補が保存上限に達しました';
    tx.abort();return;
   }
   const storedRaw=new Set(stored.map(e=>e.json));
   const active=new Set([...movie30ActiveConflictEntries(record),...entries,
    ...movie30ConflictEntries.filter(e=>!storedRaw.has(e.json))].map(e=>identities.get(e.json)));
   const activeEntryIndexes=all.flatMap((e,i)=>active.has(identities.get(e.json))?[i]:[]);
   try{store.put({id:'multitab-conflicts',entries:all,active:true,activeEntryIndexes})}
   catch(error){
    if(error.name==='QuotaExceededError')movie30ConflictArchiveError='端末の保存容量が不足しています';
    tx.abort();
   }
  };
  tx.oncomplete=()=>resolve(true);
  tx.onabort=()=>{
   movie30ConflictArchiveError||=tx.error?.name==='QuotaExceededError'
    ?'端末の保存容量が不足しています':'端末の退避領域に保存できませんでした';
   resolve(false);
  };
 }catch(_){movie30ConflictArchiveError='端末の退避領域に保存できませんでした';resolve(false)}});
}
async function movie30ReadConflictArchive({summaryIfClosed=false}={}){
 // Read the two representations from the same transaction. Starting both
 // requests synchronously also keeps them in the active IndexedDB task.
 const [raw,packed]=await movie30ReadDbRecords(['multitab-conflicts',MOVIE30_CONFLICT_PACKED_KEY]);
 if(summaryIfClosed&&(raw?.entries?.length||packed?.entries?.length)&&
    !movie30ActiveConflictEntries(raw||{}).length&&!movie30ActiveConflictEntries(packed||{}).length){
  return {id:'multitab-conflicts',entries:[],active:false};
 }
 if(!packed?.entries?.length)return raw;
 const entries=await Promise.all(packed.entries.map(async ({source,data})=>{
  const json=await new Response(data.stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return {source,json};
 }));
 const base=raw?.entries||[];
 const activeRaw=new Set(movie30ActiveConflictEntries(raw||{}));
 const activeEntryIndexes=base.flatMap((entry,i)=>activeRaw.has(entry)?[i]:[]);
 const activePacked=new Set(movie30ActiveConflictEntries(packed));
 activeEntryIndexes.push(...packed.entries.flatMap((e,i)=>activePacked.has(e)?[base.length+i]:[]));
 return {id:'multitab-conflicts',entries:[...base,...entries],active:activeEntryIndexes.length>0,activeEntryIndexes};
}
async function movie30ArchiveCompressedConflicts(){
 if(typeof CompressionStream!=='function'||typeof DecompressionStream!=='function')return false;
 try{
  const archived=await movie30ReadConflictArchive();
  const previous=await movie30ReadDbRecord(MOVIE30_CONFLICT_PACKED_KEY);
  const identity=json=>{
   const candidate=movie30Candidate(json,'archive overflow');
   return candidate?movie30PayloadWithoutPosterChecks(candidate.state):json;
  };
  const seen=new Set((archived?.entries||[]).map(e=>identity(e.json)));
  const missing=movie30ConflictEntries.filter(e=>{
   const key=identity(e.json);
   if(seen.has(key))return false;
   seen.add(key);return true;
  });
  if(!missing.length){movie30ConflictArchiveError='';return true}
  const retained=previous?.entries||[];
  if(retained.length+missing.length>96||retained.reduce((sum,e)=>sum+e.chars,0)+
     missing.reduce((sum,e)=>sum+e.json.length,0)>MOVIE30_CONFLICT_PACKED_MAX_CHARS)return false;
  const entries=[...retained];
  let byteCount=entries.reduce((sum,e)=>sum+e.data.size,0);
  for(const {source,json}of missing){
   const data=await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
   byteCount+=data.size;
   if(byteCount>MOVIE30_CONFLICT_PACKED_MAX_BYTES)return false;
   entries.push({source,data,chars:json.length});
  }
  const db=await openMovie30Db();
  if(!db)return false;
  const persisted=await new Promise(resolve=>{
   const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots');
   const request=store.get(MOVIE30_CONFLICT_PACKED_KEY);
   request.onsuccess=()=>{
    if(request.result?.revision!==previous?.revision){tx.abort();return}
    const activeBefore=new Set(movie30ActiveConflictEntries(previous||{}));
    const activeEntryIndexes=entries.flatMap((e,i)=>i>=retained.length||activeBefore.has(e)?[i]:[]);
    store.put({id:MOVIE30_CONFLICT_PACKED_KEY,revision:crypto.randomUUID(),entries,active:true,activeEntryIndexes});
   };
   tx.oncomplete=()=>resolve(true);
   tx.onabort=()=>resolve(false);
  });
  if(persisted)movie30ConflictArchiveError='';
  return persisted;
 }catch(_){return false}
}
async function movie30CloseConflictArchive(resolution){
 const db=await openMovie30Db();
 if(!db)return false;
 return new Promise(resolve=>{try{
  const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots');
  for(const key of ['multitab-conflicts',MOVIE30_CONFLICT_PACKED_KEY]){
   const request=store.get(key);
   request.onsuccess=()=>{
    const record=request.result;
    if(record?.active!==false&&record){delete record.resolvedJson;store.put({...record,active:false})}
   };
  }
  if(resolution)store.put({id:'multitab-resolution',...resolution});
  tx.oncomplete=()=>resolve(true);
  tx.onabort=()=>resolve(false);
 }catch(_){resolve(false)}});
}
async function movie30RecoveryPlan(leftJson=movie30UnsavedJson(),rightJson){
 return movie30WithLock(async()=>{
  const disk=await movie30ReadDisk();
  const valid=[disk.db,disk.local].filter(Boolean).filter(json=>movie30Candidate(json,'recovery'));
  if(!rightJson){
   // Divergent stores need an explicit choice, never a timestamp-based choice.
   if(valid.length===2&&movie30Payload(valid[0])!==movie30Payload(valid[1]))throw Error('保存先が異なります。比較する候補を選んでください');
   rightJson=valid[0];
  }
  if(!movie30Candidate(leftJson,'left')||!movie30Candidate(rightJson,'right'))throw Error('完全で整合する候補を選んでください');
  const left=JSON.parse(movie30Payload(leftJson)),right=JSON.parse(movie30Payload(rightJson)),diffs=[];
  const walk=(a,b,path,ha=true,hb=true)=>{
   if(ha&&hb&&JSON.stringify(a)===JSON.stringify(b))return;
   const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
   const poster=path.length===3&&path[0]==='letterboxdMeta'&&path[2]==='poster84';
   if(poster&&object(a)&&object(b)){
    if(movie30Payload({poster:movie30PosterContent(a)})!==movie30Payload({poster:movie30PosterContent(b)})){
     diffs.push({key:JSON.stringify(path),path,left:a,right:b,hasLeft:ha,hasRight:hb});
    }
    return;
   }
   if(ha&&hb&&object(a)&&object(b)){
    for(const key of new Set([...Object.keys(a),...Object.keys(b)])){
     walk(a[key],b[key],[...path,key],Object.hasOwn(a,key),Object.hasOwn(b,key));
    }
   }else diffs.push({key:JSON.stringify(path),path,left:a,right:b,hasLeft:ha,hasRight:hb});
  };walk(left,right,[]);
  return {left,right,leftJson,rightJson,diffs,disk,local:movie30Payload(state)};
 });
}
function movie30BackupCoversConflict(backup,entries){
 if(backup?.type!=='movie30-conflict-backup'||!Array.isArray(backup.candidates))return false;
 const identity=json=>movie30Candidate(json,'backup')?movie30PayloadWithoutPosterChecks(json):json;
 const available=new Set(backup.candidates.filter(e=>typeof e?.json==='string').map(e=>identity(e.json)));
 return entries.every(e=>available.has(identity(e.json)));
}
function movie30ConflictBackupsNeeded(entries,selected){
 const content=movie30PayloadWithoutPosterChecks(selected);
 return entries.filter(entry=>{
  const candidate=movie30Candidate(entry.json,'recovery backup');
  return !candidate||movie30PayloadWithoutPosterChecks(candidate.state)!==content;
 });
}
async function movie30ConflictContentHash(content){
 const bytes=new TextEncoder().encode(content);
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 return Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('');
}
async function movie30ResolvedAlternativeHashes(entries){
 if(!crypto.subtle)return [];
 const contents=new Set();
 for(const entry of entries){
  const candidate=movie30Candidate(entry.json,'resolved archive');
  if(candidate)contents.add(movie30PayloadWithoutPosterChecks(candidate.state));
 }
 const fingerprints=[];
 for(const content of contents)fingerprints.push(await movie30ConflictContentHash(content));
 return fingerprints;
}
async function movie30ResolveConflict(plan,choices,backup){
 if(!plan||plan.diffs.some(d=>!['left','right'].includes(choices[d.key])))return false;
 return movie30WithLock(async()=>{
  const disk=await movie30ReadDisk();
  if(!movie30SameDisk(disk,plan.disk)||movie30Payload(state)!==plan.local){setSaveStatus('候補が更新されました · 再比較してください');return false}
  const merged=deepCopy(plan.left);
  for(const d of plan.diffs){const side=choices[d.key];let target=merged;
   for(const key of d.path.slice(0,-1))target=target[key];
   const key=d.path.at(-1),has=side==='left'?d.hasLeft:d.hasRight;
   if(has)Object.defineProperty(target,key,{value:deepCopy(d[side]),writable:true,configurable:true,enumerable:true});else delete target[key];
  }
  if(!movie30ValidState(merged)){setSaveStatus('選択結果が不完全です · 保存しません');return false}
  const ranks=Object.values(merged.rankOrder).flat();
  if(new Set(ranks).size!==ranks.length){setSaveStatus('順位が重複しています · 選択を見直してください');return false}
  const films=new Map([...BASE_FILMS,...merged.customFilms].map(f=>[f.id,f]));
  for(const [score,ids]of Object.entries(merged.rankOrder))for(const id of ids){
   const f=films.get(id),value=Object.hasOwn(merged.exactScores,id)?merged.exactScores[id]:f?.oldScore;
   if(!f||value==null||Number(value)!==Number(score)){setSaveStatus('点数と順位の選択が一致しません · 保存しません');return false}
  }
  const entries=[{source:'before-resolution',json:movie30UnsavedJson()},{source:'left-choice',json:plan.leftJson},{source:'right-choice',json:plan.rightJson},...Object.entries(disk).filter(([,json])=>json).map(([source,json])=>({source,json}))];
  const archive=await movie30Record('multitab-conflicts');
  // Only alternatives need another backup. The chosen state is the next main
  // snapshot and is verified before the existing archive is marked resolved.
  const alternatives=movie30ConflictBackupsNeeded([...movie30ConflictEntries,...entries],merged);
  const archiveBackup={type:'movie30-conflict-backup',candidates:archive?.entries||[]};
  const alreadyProtected=movie30BackupCoversConflict(archiveBackup,alternatives);
  if(!alreadyProtected&&!await movie30ArchiveConflictEntries(movie30ConflictBackupsNeeded(entries,merged))){
   const canUseFile=['内容の異なる退避候補が保存上限に達しました','端末の保存容量が不足しています'].includes(movie30ConflictArchiveError);
   if(!canUseFile||!movie30BackupCoversConflict(backup,alternatives)){
    setSaveStatus(canUseFile?'保存停止 · 最新の退避JSONを選んでください':'復帰前の退避に失敗 · 保存停止を維持');
    return false;
   }
  }
  const fingerprints=await movie30ResolvedAlternativeHashes([...(archive?.entries||[]),...alternatives]);
  const accepted=crypto.subtle?await movie30ConflictContentHash(movie30PayloadWithoutPosterChecks(merged)):null;
  if(movie30Payload(state)!==plan.local){setSaveStatus('退避中に編集されました · 再比較してください');return false}
  merged.updatedAt=Math.max(Date.now(),...entries.map(e=>{try{return Number(JSON.parse(e.json).updatedAt)||0}catch(_){return 0}}))+1;
  const raw=JSON.stringify(merged);merged.storageIntegrity={version:1,checksum:movie30Checksum(raw),films:merged.customFilms.length,ranks:ranks.length};
  const json=JSON.stringify(merged),parent=movie30Payload(disk.db||disk.local||movie30LastSavedJson);let localSaved=false;
  let localError='';
  try{localStorage.setItem(STORAGE_KEY,json);localSaved=localStorage.getItem(STORAGE_KEY)===json}catch(error){localError=error.name||''}
  const resolution={stamp:merged.updatedAt,checksum:merged.storageIntegrity.checksum};
  const receipt={parent,json,local:localSaved?json:disk.local,resolution:movie30ResolutionId(resolution)};
  const dbSaved=await movie30WriteSnapshot(json,merged.updatedAt,receipt);
  const after=await movie30ReadDisk();
  if(!(localSaved||dbSaved)||(localSaved&&after.local!==json)||(dbSaved&&after.db!==json)){
   const quota=[localError,window.__movie30LastDbError].includes('QuotaExceededError');
   setSaveStatus(quota?'端末の保存容量が不足しています · 復帰結果を保存できません':
    '復帰の保存確認に失敗 · 停止を維持しJSONを保存してください');return false;
  }
  if(movie30Payload(state)!==plan.local)return movie30Conflict(after,'復帰保存中の追加編集を保護しました');
  // Keep the existing archive. When full, missing candidates are in the verified file.
  const marked=await movie30CloseConflictArchive({...resolution,accepted,alternatives:fingerprints});
  if(!marked){setSaveStatus('選択結果は保存済み · 解決記録の確認に失敗しました。再比較してください');return false}
  if(movie30Payload(state)!==plan.local)return movie30Conflict(after,'解決記録中の追加編集を保護しました');
  state=normalizeState(merged);movie30LastSavedJson=json;movie30DiskBase=after;
  movie30SaveGeneration++;
  movie30ActiveResolution=receipt.resolution;movie30ArchivedDraft='';
  window.__movie30TabConflict=false;window.__movie30SaveFailed=false;
  document.getElementById('movie30-tab-conflict')?.remove();
  movie30StorageWarning(false,false);
  try{movie30Channel?.postMessage({...receipt,disk:after})}catch(_){}
  render();setSaveStatus('競合を解決して保存確認済み · 再読み込みで確認できます');return true;
 });
}
function movie30ConflictDiagnosticControl(reason,durable){
 const wrap=document.createElement('details');
 const trigger=document.createElement('summary');trigger.textContent='診断コードを表示';
 const status=document.createElement('p');status.setAttribute('role','status');
 const output=document.createElement('textarea');output.rows=5;output.readOnly=true;output.hidden=true;
 output.setAttribute('aria-label','保存停止の診断コード');
 output.style.width='100%';
 const copy=document.createElement('button');copy.textContent='診断コードをコピー';copy.hidden=true;
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(output.value);status.textContent='コピーしました。'}
  catch(_){output.focus();output.select();status.textContent='選択した診断コードをコピーしてください。'}
 };
 wrap.append(trigger,status,output,copy);
 wrap.ontoggle=async()=>{
  if(!wrap.open||output.value)return;
  status.textContent='保存記録を読み取り中…';
  try{
   output.value=JSON.stringify(await movie30BuildConflictDiagnostic(reason,durable));
   output.hidden=copy.hidden=false;
   status.textContent='作品名・レビュー本文・トークンを含みません。';
  }catch(_){status.textContent='診断コードを作れませんでした。保存記録の読み取りに失敗しました。'}
 };
 return wrap;
}
async function movie30BuildConflictDiagnostic(reason,durable){
 const read=task=>Promise.resolve().then(task).then(value=>({value}),error=>({error:error instanceof DOMException?error.name:'ReadError'}));
 const [local,db,previous,archive,receipt,resolution]=await Promise.all([
  read(()=>localStorage.getItem(STORAGE_KEY)),
  read(()=>movie30ReadDbRecord('current')),
  read(()=>movie30ReadDbRecord('previous')),
  read(movie30ReadConflictArchive),
  read(()=>movie30ReadDbRecord('multitab-commit')),
  read(()=>movie30ReadDbRecord('multitab-resolution'))
 ]);
 const current=movie30PayloadWithoutPosterChecks(state);
 const fields=['customFilms','exactScores','starOverrides','rankOrder','letterboxdMeta','rerankV2','rankRecovery','assignments','genreOverrides','titleOverrides'];
 const baseline=JSON.parse(current);
 const marker=resolution.value;
 const known=new Set([marker?.accepted,...(marker?.alternatives||[])].filter(Boolean));
 const describe=async json=>{
  if(!json)return null;
  const c=movie30Candidate(json,'diagnostic');
  if(!c)return {valid:false,chars:json.length};
  const contents=movie30PayloadWithoutPosterChecks(c.state),other=JSON.parse(contents);
  const differences=Object.keys({...baseline,...other}).filter(k=>JSON.stringify(baseline[k])!==JSON.stringify(other[k]));
  return {at:c.stamp,chars:json.length,sealed:!!c.state.storageIntegrity,
   current:contents===current,changed:fields.filter(f=>differences.includes(f)),
   other:differences.filter(f=>!fields.includes(f)).length,
   resolved:known.size>0&&!!crypto.subtle&&known.has(await movie30ConflictContentHash(contents))};
 };
 const active=movie30ActiveConflictEntries(archive.value||{});
 const localJson=local.value,dbJson=db.value?.json,commit=receipt.value;
 return {version:1,reason,durable,build:document.getElementById('movie30BuildV29')?.textContent,
  locks:!!navigator.locks?.request,standalone:!!navigator.standalone||matchMedia('(display-mode: standalone)').matches,
  state:{at:Number(state.updatedAt)||0,films:state.customFilms.length},
  local:local.error||await describe(localJson),db:db.error||await describe(dbJson),
  previous:previous.error||await describe(previous.value?.json),
  receipt:receipt.error||(commit?{matchesDb:commit.json===dbJson,matchesLocal:commit.local===localJson,olderLocal:commit.localIsAncestor===true,afterRecovery:!!commit.resolution}:null),
  resolution:resolution.error||(marker?{at:marker.stamp,accepted:!!marker.accepted,alternatives:known.size}:null),
  archive:archive.error||{total:archive.value?.entries?.length||0,active:active.length,
   candidates:await Promise.all(active.slice(0,12).map(e=>describe(e.json)))}};
}
function movie30KeepDisplayedControl(getBackup=()=>null){
 const wrap=document.createElement('div');wrap.className='movie30-keep-displayed';
 const keep=document.createElement('button');keep.textContent='現在表示中のデータで保存を再開';
 const status=document.createElement('p');status.setAttribute('role','status');status.hidden=true;
 wrap.append(keep,status);
 keep.onclick=async()=>{
  if(!confirm('画面に出ている作品・点数・順位をそのまま保存します。他の候補は退避に残ります。続けますか？'))return;
  keep.disabled=true;status.hidden=false;
  status.textContent='復帰内容を保存・確認しています…';
  try{
   const current=movie30UnsavedJson();
   const plan=await movie30RecoveryPlan(current,current);
   if(plan&&plan.local!==movie30Payload(current)){
    status.textContent='画面のデータが変わりました。現在の内容を確認してから保存を再開してください。';
   }else if(!plan||!await movie30ResolveConflict(plan,{},getBackup())){
    status.textContent=document.getElementById('saveState')?.textContent||'保存を再開できませんでした。';
   }
  }catch(error){status.textContent=error.message}
  finally{keep.disabled=false}
 };
 return wrap;
}
async function movie30RecoveryUi(){
 const host=document.getElementById('movie30-tab-conflict');if(!host)return;
 const old=host.querySelector('.movie30-recovery');old?.remove();
 host.querySelector('.movie30-keep-displayed')?.remove();
 const panel=document.createElement('div');panel.className='movie30-recovery';host.append(panel);
 let backup=null,candidates=[],fileVersion=0;
 panel.append(movie30KeepDisplayedControl(()=>backup));
 const fileRow=document.createElement('label');fileRow.textContent='退避JSONを選ぶと、閉じる前に保存した候補も比較できます。端末の退避容量が足りない場合は、すべての候補が入った最新のファイルが必要です。';
 const file=document.createElement('input');file.type='file';file.accept='.json,application/json';file.disabled=true;fileRow.append(file);panel.append(fileRow);
 const fileStatus=document.createElement('p');fileStatus.setAttribute('role','status');panel.append(fileStatus);
 const entries=[{source:'現在のタブ',json:movie30UnsavedJson()},...movie30ConflictEntries];
 const sourceNames={localStorage:'端末保存（localStorage）',local:'端末保存（localStorage）',
  indexedDB:'端末保存（IndexedDB）',db:'端末保存（IndexedDB）','local-tab':'競合時のタブ'};
 const disk=await movie30ReadDisk();for(const [source,json]of Object.entries(disk))if(json)entries.push({source,json});
 const olderLabel=document.createElement('label'),older=document.createElement('input');
 older.type='checkbox';olderLabel.append(older,' 過去の候補も表示');panel.append(olderLabel);
 const selects=['左の候補','右の候補'].map(label=>{const row=document.createElement('label');row.textContent=label;const select=document.createElement('select');row.append(select);panel.append(row);return select});
 const compare=document.createElement('button');compare.textContent='候補を比較';panel.append(compare);
 const output=document.createElement('div');panel.append(output);
 const saveBackup=document.createElement('button');saveBackup.textContent='比較中の全候補をJSON保存';panel.insertBefore(saveBackup,compare);
 saveBackup.onclick=()=>movie30DownloadConflictBackup([...entries,...(backup?.candidates||[])]);
 const refreshCandidates=()=>{
  const seen=new Set();
  const all=[...entries,...(backup?.candidates||[])].flatMap(e=>{
   const candidate=movie30Candidate(e.json,'choice');
   if(!candidate)return [];
   const content=movie30PayloadWithoutPosterChecks(e.json);
   if(seen.has(content))return [];
   seen.add(content);
   return [{...e,stamp:candidate.stamp}];
  });
  const recent=all.slice(1).sort((a,b)=>b.stamp-a.stamp);
  candidates=[...all.slice(0,1),...recent.filter((e,i)=>older.checked||i===0||e.source.startsWith('ファイル内の候補 '))];
  olderLabel.hidden=candidates.length===all.length&&!older.checked;
  for(const select of selects)select.replaceChildren(...candidates.map((e,i)=>{
   const date=new Date(e.stamp),stamp=e.stamp>0&&Number.isFinite(date.getTime())?date.toLocaleString('ja-JP'):'日時不明';
   return new Option((i+1)+' '+(Object.hasOwn(sourceNames,e.source)?sourceNames[e.source]:e.source)+' · 最終保存 '+stamp,i);
  }));
  selects[1].value=String(Math.min(1,Math.max(0,candidates.length-1)));
  compare.disabled=!candidates.length;
 };
 refreshCandidates();
 older.onchange=()=>{output.replaceChildren();refreshCandidates()};
 file.onchange=async()=>{
  const version=++fileVersion;
  backup=null;output.replaceChildren();compare.disabled=true;
  const selected=file.files[0];
  try{
   if(!selected){fileStatus.textContent='';return}
   const data=JSON.parse(await selected.text());
   if(version!==fileVersion)return;
   if(data?.type!=='movie30-conflict-backup'||!Array.isArray(data.candidates)||!data.candidates.length||
      !data.candidates.every(e=>typeof e?.json==='string'))throw Error();
   backup={type:data.type,candidates:data.candidates.map((e,i)=>({source:'ファイル内の候補 '+(i+1),json:e.json}))};
   fileStatus.textContent='ファイルを読み込みました。比較する候補を選んでください。';
  }catch(_){if(version===fileVersion)fileStatus.textContent='競合候補の退避JSONを読み込めませんでした。'}
  finally{if(version===fileVersion)refreshCandidates()}
 };
 file.disabled=false;
 compare.onclick=async()=>{output.replaceChildren();try{
  const plan=await movie30RecoveryPlan(candidates[selects[0].value].json,candidates[selects[1].value].json);if(!plan)return;
  const choices={};
  const note=document.createElement('p');note.textContent=plan.diffs.length
   ?'表示された項目だけ選んでください。順位は点数帯ごとに選びます。'
   :'この2候補には、選択が必要な差分がありません。下のボタンで保存を再開できます。';output.append(note);
  const groups=new Map(),groupLabels={assignments:'星内区分',rankOrder:'同点内の順位',exactScores:'点数',starOverrides:'星評価',letterboxdMeta:'レビュー・鑑賞記録など'};
  for(const d of plan.diffs){
   const key=d.path[0];
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(d);
  }
  const containers=new Map();
  for(const [key,items] of groups){
   if(items.length===1){containers.set(key,output);continue}
   const section=document.createElement('details'),summary=document.createElement('summary');
   summary.textContent=(Object.hasOwn(groupLabels,key)?groupLabels[key]:key)+'（'+items.length+'件）';
   section.append(summary);output.append(section);containers.set(key,section);
  }
  for(const d of plan.diffs){const row=document.createElement('details'),title=document.createElement('summary');
   const rank=d.path.length===2&&d.path[0]==='rankOrder';
   title.textContent=rank?d.path[1]+'点の並び順':d.path.join(' / ');row.append(title);
   for(const side of ['left','right']){const pre=document.createElement('pre');pre.style.whiteSpace='pre-wrap';
    const value=d[side];
    const titles=rank&&Array.isArray(value)?value.map((id,i)=>{
     const f=plan[side].customFilms.find(f=>f.id===id)||filmById(id);
     return (i+1)+'. '+(plan[side].titleOverrides?.[id]?.title||f?.title||id);
    }).join('\n'):null;
    pre.textContent=(side==='left'?'左: ':'右: ')+(titles!=null?'\n'+titles:value===undefined?'（項目なし）':JSON.stringify(value,null,2));row.append(pre)}
   const select=document.createElement('select');select.setAttribute('aria-label',d.path.join(' / '));for(const [value,text]of [['','選択してください'],['left','左を採用'],['right','右を採用']]){const o=document.createElement('option');o.value=value;o.textContent=text;select.append(o)}select.onchange=()=>choices[d.key]=select.value;row.append(select);containers.get(d.path[0]).append(row);
  }
  const apply=document.createElement('button');apply.textContent='選択内容を退避・保存して復帰';output.append(apply);
  apply.onclick=async()=>{if(!confirm('選んだ値を保存します。退避JSONを選んだ場合は、復帰後もそのファイルを保管してください。続けますか？'))return;apply.disabled=true;try{const ok=await movie30ResolveConflict(plan,choices,backup);if(!ok){apply.disabled=false;alert('復帰できません。未選択項目と保存表示を確認してください。退避容量が足りない場合は最新の退避JSONを選んでください。')}}catch(e){apply.disabled=false;alert(e.message)}};
 }catch(e){output.textContent=e.message}};
}
