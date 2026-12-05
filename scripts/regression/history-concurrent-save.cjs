'use strict';
const {test}=require('node:test'),{chromium,options,isolate,origin,ready,assert}=require('./harness.cjs');

test('only a committed tab save enters shared history',async()=>{
 const browser=await chromium.launch(options),context=await browser.newContext();try{
  await isolate(context);const a=await context.newPage(),b=await context.newPage();await a.goto(origin);await ready(a);await b.goto(origin);await ready(b);
  await a.evaluate(()=>{window.__holdPromise=navigator.locks.request('movie30-state-write',async()=>{window.__holding=true;await new Promise(resolve=>window.__releaseStateLock=resolve)})});
  await a.waitForFunction(()=>window.__holding===true);
  await a.evaluate(()=>{state.genreOverrides['fixture-0012']=['架空A'];window.__saveA=save()});
  await b.evaluate(()=>{state.genreOverrides['fixture-0013']=['架空B'];window.__saveB=save()});
  await a.evaluate(()=>window.__releaseStateLock());
  const committed=await a.evaluate(()=>window.__saveA),rejected=await b.evaluate(()=>window.__saveB);
  assert.equal(committed,true);assert.equal(rejected,false);
  const entries=await a.evaluate(()=>JSON.parse(localStorage.getItem('movie30_change_history_v66')||'[]'));
  assert(entries.some(h=>h.c?.some(c=>c.f==='genreOverrides'&&c.k==='fixture-0012')),'committed edit history lost');
  assert(!entries.some(h=>h.c?.some(c=>c.f==='genreOverrides'&&c.k==='fixture-0013')),'rejected edit entered committed history');
 }finally{await context.close();await browser.close()}
});

test('localStorage quota moves history and movie edits to IndexedDB',async()=>{
 const browser=await chromium.launch(options),context=await browser.newContext();try{
  await isolate(context);const page=await context.newPage();await page.goto(origin);await ready(page);
  await page.evaluate(()=>{
   const set=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key==='movie30_data_v1'||key==='movie30_change_history_v66')throw new DOMException('quota','QuotaExceededError');
    return set.call(this,key,value);
   };
  });
  assert.equal(await page.evaluate(()=>{state.letterboxdMeta['fixture-0012'].note='Saved with full localStorage';return save()}),true);
  assert.match(await page.locator('#saveState').textContent(),/自動保存済み · IndexedDB/);
  assert.equal(await page.locator('#movie30-storage-warning').isVisible(),false);
  await page.reload();await ready(page);
  assert.equal(await page.evaluate(()=>state.letterboxdMeta['fixture-0012'].note),'Saved with full localStorage');
  await page.evaluate(()=>document.getElementById('histOpen66').click());
  await page.locator('#histBody66 [data-u]').first().waitFor();
  assert(await page.evaluate(async()=>(await movie30ReadDbRecord('movie30_change_history_v66')).records.some(h=>
   h.c.some(c=>c.f==='letterboxdMeta'&&c.k==='fixture-0012'))));
 }finally{await context.close();await browser.close()}
});
test('failure of both history stores is reported independently of the committed movie',async()=>{
 const browser=await chromium.launch(options),context=await browser.newContext();try{
  await isolate(context);const page=await context.newPage();await page.goto(origin);await ready(page);
  const result=await page.evaluate(async()=>{
   const original=Storage.prototype.setItem;
   const put=IDBObjectStore.prototype.put;
   IDBObjectStore.prototype.put=function(value,...rest){
    if(value?.id==='movie30_change_history_v66')throw new DOMException('quota','QuotaExceededError');
    return put.call(this,value,...rest);
   };
   Storage.prototype.setItem=function(key,value){if(key==='movie30_change_history_v66')throw new DOMException('quota','QuotaExceededError');return original.call(this,key,value)};
   state.genreOverrides['fixture-0012']=['架空保存'];
   try{return {saved:await save(),warning:document.getElementById('saveState')?.textContent||''}}finally{Storage.prototype.setItem=original;IDBObjectStore.prototype.put=put}
  });
  assert.equal(result.saved,true);assert.match(result.warning,/変更履歴を保存できません/);
  assert.match(await page.locator('#movie30-storage-warning').textContent(),/^作品の変更は保存済みです。/);
  await page.reload();await ready(page);assert.deepEqual(await page.evaluate(()=>state.genreOverrides['fixture-0012']),['架空保存']);
 }finally{await context.close();await browser.close()}
});
