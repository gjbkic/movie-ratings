'use strict';
// Run with no argument for CI, or pass a saved startup-health.json to select a fault.
// The report supplies only a fault category. Never use real movies or network targets.
const fs=require('node:fs');
const {chromium,options,isolate,origin,ready,fixture,assert}=require('./harness.cjs');

function scenario(report){
 assert.equal(report.kind,'movie30-startup-v1');
 assert(Array.isArray(report.trace));
 const stages=report.trace.map(row=>row[0]);
 if(report.blockReason==='startup-memory-changed')return 'resume-review-change';
 if(stages.includes('restore-resumed'))return 'lock-interrupted-after-selection';
 if(report.blockReason==='state-selection'&&stages.includes('state-selected')&&!stages.includes('archive'))return 'missing-selection-result';
 if(stages.includes('archive-read-failed'))return 'archive-retry';
 if(stages.includes('rank-reference-failed'))return 'rank-reference-retry';
 if(stages.includes('db-read-failed')){
  if(stages.indexOf('ready')>=0&&stages.indexOf('ready')<stages.indexOf('db-read-failed'))return 'resume';
  return report.blocked?'persistent-read':'read';
 }
 if(stages.includes('restore-failed')&&(!stages.includes('reading')||stages.indexOf('restore-failed')<stages.indexOf('reading')))return 'lock';
 if(stages.includes('write-failed'))return 'quota';
 if(stages.includes('local-unavailable')&&!report.failed)return 'idb-only';
 if(report.firstFailure||report.blocked||report.failed||report.conflict)throw Error('Unmapped failure. Inspect the trace before adding a new simulation.');
 return 'normal';
}

async function exercise(browser,mode){
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const seed=fixture(880).state;
  if(mode==='resume-poster-metadata')seed.letterboxdMeta['fixture-0012'].poster84={checkedAt:'previous-check'};
  if(mode==='rank-reference-retry')delete seed.rankRecovery;
  if(mode==='recovered-with-implicit-rank'){
   seed.rankOrder['80']=seed.rankOrder['80'].filter(id=>id!=='fixture-0012');
   seed.rankRecovery={version:2,baseline:'synthetic-only'};
  }
  // WebKit's desktop test profile gives the isolated origin a smaller local
  // quota. Exercise actual IndexedDB with a smaller seed and inject quota
  // failures explicitly in the storage scenarios.
  const reviewPadding=process.env.MOVIE_STARTUP_ENGINE==='webkit'?1000:3000;
  for(const meta of Object.values(seed.letterboxdMeta))meta.note+='x'.repeat(reviewPadding);
  await isolate(context,{seed});
  const page=await context.newPage();
  let legacyRequests=0;
  if(mode==='recovered-with-implicit-rank'){
   await page.route('**/recovery-ranks-20261010.json',route=>{
    legacyRequests++;
    return route.fulfill({status:404,body:''});
   });
  }
  if(mode==='rank-reference-retry'){
   await page.route('**/recovery-ranks-20261010.json',route=>route.abort('connectionreset'),{times:1});
  }
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const reports=[];
  await page.route('https://api.github.com/repos/gjbkic/movie-ratings/contents/startup-health.json',route=>{
   if(route.request().method()==='GET')return route.fulfill({status:404,body:''});
   const body=route.request().postDataJSON();
   reports.push(JSON.parse(Buffer.from(body.content,'base64').toString('utf8')));
   return route.fulfill({json:{content:{sha:'synthetic'}}});
  });
  await page.route('https://letterboxd.com/**',route=>route.fulfill({body:'<rss><channel></channel></rss>'}));
  await page.addInitScript(mode=>{
   Object.defineProperty(navigator,'standalone',{value:true});
   if(['lock-interrupted-after-selection','missing-selection-result','resume-poster-metadata','resume-review-change'].includes(mode)){
    Object.defineProperty(window,'Movie30Health',{configurable:true,set(health){
     Object.defineProperty(window,'Movie30Health',{configurable:true,value:{...health,mark(stage,error){
      if(stage==='state-selected'){
       const finish=window.movie30FinishStartupSelection;
       window.movie30FinishStartupSelection=()=>{
        window.movie30FinishStartupSelection=finish;
        if(mode==='resume-poster-metadata'){
         state.letterboxdMeta['fixture-0012'].poster84={checkedAt:'private-sentinel'};
         return undefined;
        }
        if(mode==='resume-review-change'){
         state.letterboxdMeta['fixture-0012'].note='private-sentinel';
         return undefined;
        }
        if(mode==='missing-selection-result')return undefined;
        throw new DOMException('private sentinel','AbortError');
       };
      }
      health.mark(stage,error);
     }}});
    }});
   }
   if(mode==='startup-recovery-report'&&!sessionStorage.getItem('movie30_test_reported')){
    sessionStorage.setItem('movie30_test_reported','1');
    localStorage.setItem('movie30_github_sync_token_v1','fake-secret');
    localStorage.setItem('movie30_github_stable_auto_v1','0');
    localStorage.setItem('movie30_health_opt_in_v1','1');
    localStorage.setItem('movie30_health_last_v1',JSON.stringify({
     kind:'movie30-startup-v1',build:'previous-fixture',blocked:true,privateValue:'previous-sentinel'
    }));
   }
   const locks=navigator.locks.request.bind(navigator.locks);
   let lockFailures=mode==='lock'?1:0;
   let startupLock=true;
   navigator.locks.request=(name,...args)=>{
    if(name==='movie30-state-write'&&lockFailures>0){lockFailures--;return Promise.reject(new DOMException('private sentinel','AbortError'))}
    if(name==='movie30-state-write'&&startupLock){
     startupLock=false;
     if(mode==='lock-result-false')return locks(name,...args).then(()=>false);
     if(mode==='lock-result-rejected')return locks(name,...args).then(()=>{
      throw new DOMException('private sentinel','AbortError');
     });
    }
    return locks(name,...args);
   };
   const get=IDBObjectStore.prototype.get;
   let conflictArchiveTransaction;
   window.failReads=mode==='persistent-read'?100:mode==='read'?3:0;
   let archiveFailures=mode==='archive-retry'?3:0;
   IDBObjectStore.prototype.get=function(key){
    if(mode==='same-archive-transaction'&&key==='multitab-conflicts')conflictArchiveTransaction=this.transaction;
    if(mode==='same-archive-transaction'&&key==='multitab-conflicts-compressed'&&this.transaction!==conflictArchiveTransaction){
     throw new DOMException('private sentinel','TransactionInactiveError');
    }
    if(key==='multitab-conflicts'&&archiveFailures>0){
     archiveFailures--;
     throw new DOMException('private sentinel','TransactionInactiveError');
    }
    if(key==='current'&&window.failReads>0){
     window.failReads--;
     throw new DOMException('private sentinel','TransactionInactiveError');
    }
    return get.call(this,key);
   };
   const set=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(window.full&&key==='movie30_data_v1')throw new DOMException('private sentinel','QuotaExceededError');
    return set.call(this,key,value);
   };
  },mode);
  if(mode==='deferred-initialization'){
   let allowBoot;
   const waitForBoot=new Promise(resolve=>{allowBoot=resolve});
   await page.route('**/app-boot.js?*',async route=>{await waitForBoot;return route.fallback()},{times:1});
   try{
    await page.goto(origin,{waitUntil:'commit'});
    await page.waitForFunction(()=>!!window.__movie30StorageReady);
    assert.equal(await page.evaluate(()=>Movie30Health.report().trace.some(row=>row[0]==='reading')),false);
   }finally{allowBoot()}
  }else await page.goto(origin);
  if(mode==='resume-review-change'){
   await page.waitForSelector('#movie30-startup-mask [data-health-panel]');
   const observed=await page.evaluate(()=>({
    report:Movie30Health.report(),
    memory:state.letterboxdMeta['fixture-0012'].note,
    saved:JSON.parse(localStorage.getItem(STORAGE_KEY)).letterboxdMeta['fixture-0012'].note
   }));
   assert.equal(observed.memory,'private-sentinel');
   assert.equal(observed.saved,seed.letterboxdMeta['fixture-0012'].note);
   assert.equal(scenario(observed.report),mode);
   assert.doesNotMatch(JSON.stringify(observed.report),/private-sentinel/);
  }else if(mode==='persistent-read'){
   await page.waitForSelector('#movie30-startup-mask [data-health-panel]');
   assert.equal(await page.evaluate(()=>window.__movie30RecoveryBlocked),true);
   assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('movie30-ready')),false);
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(STORAGE_KEY)).updatedAt),seed.updatedAt);
   assert.equal(await page.evaluate(()=>window.__movie30StorageReady),false);
   await page.waitForFunction(()=>Movie30Health.report().startupChecks.some(row=>row[0]==='storage-probe'));
   assert.equal(reports.length,0);
   await page.evaluate(()=>localStorage.setItem('movie30_github_sync_token_v1','fake-secret'));
   assert.equal(await page.locator('#movie30-startup-mask [data-send]').isVisible(),true);
   await page.locator('#movie30-startup-mask [data-send]').click();
   await page.waitForFunction(()=>document.querySelector('#movie30-startup-mask [data-health-result]').textContent.includes('送信しました'));
   assert.equal(reports.length,1);
   assert.equal(reports[0].startupOverlay,true);
   assert.equal(reports[0].libraryVisible,false);
   assert(reports[0].startupChecks.some(row=>row[0]==='storage-probe'));
   assert.equal(scenario(reports[0]),mode);
   assert.doesNotMatch(JSON.stringify(reports),/sentinel|fake-secret|fixture-|note|架空|token|http/i);
  }else{
   await ready(page);
   if(mode==='quota'){
    await page.evaluate(()=>{
     localStorage.setItem('movie30_github_sync_token_v1','fake-secret');
     document.querySelector('#page-data [data-health-panel] input').click();
    });
    assert.equal(reports.length,0);
   }
   const ok=await page.evaluate(async mode=>{
    if(mode==='resume')window.failReads=3;
    if(mode==='quota'||mode==='idb-only')window.full=true;
    if(mode==='quota')movie30WriteSnapshot=async()=>false;
    if(mode==='verified-without-repair-marker')delete state.rankRecovery;
    state.letterboxdMeta['fixture-0012'].note='synthetic edit';
    return save();
   },mode);
   if(mode==='resume'){
    assert.equal(ok,false);
    // A foreground or focus event can read the database before retry fires.
    await page.evaluate(()=>movie30ReceivePeer());
    await page.waitForTimeout(1250);
    assert.equal(await page.evaluate(()=>!!window.__movie30SaveFailed),false,'focus must not cancel the pending save');
    await page.waitForFunction(()=>!window.__movie30SaveFailed&&!window.__movie30DbReadUncertain);
   }else assert.equal(ok,mode!=='quota');
   assert.equal(await page.evaluate(()=>!!window.__movie30TabConflict),false);
   if(mode==='quota'){
    assert.equal(await page.locator('#movie30-storage-warning [data-health-panel] input').isVisible(),true);
    assert.equal(await page.evaluate(()=>syncLetterboxd(false)),false);
    assert.equal(await page.locator('#movie30-storage-warning').isVisible(),true);
   }else{
    assert.equal(await page.evaluate(()=>syncLetterboxd(false)),true);
    assert.equal(await page.locator('#movie30-storage-warning').isVisible(),false);
    assert.equal(await page.evaluate(async()=>JSON.parse((await movie30ReadSnapshot()).json).letterboxdMeta['fixture-0012'].note),'synthetic edit');
   }
   const report=await page.evaluate(()=>window.Movie30Health.report());
   assert(report.trace.some(row=>row[0]==='restore-complete'));
   const scriptReady=report.trace.findIndex(row=>row[0]==='scripts-ready');
   assert(scriptReady>=0&&scriptReady<report.trace.findIndex(row=>row[0]==='reading'));
   if(mode==='resume-poster-metadata'){
    assert.deepEqual(report.startupChecks.find(row=>row[0]==='resume-compare')[2],
     {localSame:true,indexedSame:true,stateSame:false,equivalent:true});
    assert.doesNotMatch(JSON.stringify(report),/private-sentinel|fixture-0012|synthetic edit/);
   }
   const repairedTest=mode==='same-archive-transaction'||mode==='recovered-with-implicit-rank';
   if(mode==='lock-result-rejected'){
    assert(report.trace.some(row=>row[0]==='lock-completion-failed'));
   }else{
    const expected=repairedTest||['verified-without-repair-marker','lock-result-false','startup-recovery-report'].includes(mode)?'normal':
     ['missing-selection-result','resume-poster-metadata'].includes(mode)?'lock-interrupted-after-selection':
     mode==='deferred-initialization'?'normal':mode;
    const actual=scenario(report);
    if(!(expected==='normal'&&actual==='idb-only'&&process.env.MOVIE_STARTUP_ENGINE==='webkit')){
     assert.equal(actual,expected);
    }
   }
   if(mode==='quota'){
    await page.waitForFunction(()=>document.querySelector('[data-health-result]')?.textContent.includes('送信しました'));
    assert.equal(reports.length,1);
    assert.equal(scenario(reports[0]),mode);
    assert.equal(scenario(await page.evaluate(()=>JSON.parse(localStorage.getItem('movie30_health_last_v1')))),mode);
    assert.doesNotMatch(JSON.stringify(reports),/sentinel|fake-secret|fixture-|synthetic edit|架空/);
   }else{
    if(mode==='startup-recovery-report'){
     await page.waitForFunction(()=>document.querySelector('[data-health-result]')?.textContent.includes('送信しました'));
     assert.equal(reports.length,1);
     assert.equal(reports[0].ready,true);
     assert.equal(reports[0].blocked,false);
     assert(reports[0].trace.some(row=>row[0]==='recovered'));
     assert.doesNotMatch(JSON.stringify(reports[0]),/previous-sentinel|fake-secret|synthetic edit/);
    }else assert.equal(reports.length,0);
    if(mode==='verified-without-repair-marker'){
     await page.route('**/recovery-ranks-20261010.json',route=>{
      legacyRequests++;
      return route.fulfill({status:404,body:''});
     });
    }
    await page.reload();await ready(page);
    assert.equal(await page.evaluate(()=>state.letterboxdMeta['fixture-0012'].note),'synthetic edit');
    if(mode==='recovered-with-implicit-rank'){
     assert.equal(legacyRequests,0);
     const ratings=await page.evaluate(()=>({score:state.exactScores['fixture-0012'],rank:state.rankOrder['80']}));
     assert.deepEqual(ratings,{score:80,rank:seed.rankOrder['80']});
    }
    if(mode==='verified-without-repair-marker'){
     assert.equal(legacyRequests,0);
     assert.equal(await page.evaluate(()=>state.rankRecovery),undefined);
    }
    if(mode==='normal'){
     await page.locator('.tab[data-page=data]').tap();
     const check=page.locator('#page-data [data-health-panel] input');
     assert.equal(await check.isVisible(),true);
     assert((await check.boundingBox()).y<800);
    }
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS startup simulation',mode);
 }finally{await context.close()}
}
(async()=>{
 const input=process.argv[2];
 const raw=input==='--latest'?require('node:child_process').execFileSync('git',['show','origin/main:startup-health.json'],{encoding:'utf8',maxBuffer:32768}):input?fs.readFileSync(input,'utf8'):null;
 const report=raw===null?null:JSON.parse(raw);
 if(report?.kind==='movie30-startup-v1'&&['github-failed','lb-failed'].includes(report.firstFailure?.[0])){
  const suite=report.firstFailure[0]==='github-failed'?'sync-retry':'lb-sync-deadline';
  console.log('Running related isolated network regressions, not an exact device replay:',suite);
  require('node:child_process').execFileSync(process.execPath,[require.resolve('./run.cjs'),suite],{stdio:'inherit'});
  return;
 }
 const modes=raw===null?['normal','lock','read','persistent-read','resume','idb-only','quota','archive-retry','rank-reference-retry',
  'same-archive-transaction','recovered-with-implicit-rank','verified-without-repair-marker','lock-result-false','lock-result-rejected',
  'startup-recovery-report','lock-interrupted-after-selection','missing-selection-result','resume-poster-metadata',
  'deferred-initialization','resume-review-change']:[scenario(report)];
 const engine=process.env.MOVIE_STARTUP_ENGINE==='webkit'?require(process.env.PLAYWRIGHT_MODULE||'playwright').webkit:chromium;
 const browser=await engine.launch(engine===chromium?options:{headless:true});
 try{for(const mode of modes)await exercise(browser,mode)}finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
