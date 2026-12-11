'use strict';
const {launch,origin,ready,snapshot,reload,assert}=require('./harness.cjs');
(async()=>{
 const browser=await launch();try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage();
  const rss='<?xml version="1.0"?><rss xmlns:letterboxd="https://letterboxd.com"><channel><item><title>Fixture Film 12</title><letterboxd:filmTitle>Fixture Film 12</letterboxd:filmTitle><letterboxd:filmYear>2012</letterboxd:filmYear><letterboxd:memberRating>1</letterboxd:memberRating><letterboxd:watchedDate>2026-01-02</letterboxd:watchedDate><link>https://letterboxd.com/fixture-user/film/synthetic-film/</link><description>synthetic imported review</description></item></channel></rss>';
  let requests=0,feed=rss;await page.route('https://letterboxd.com/**',r=>{requests++;return r.fulfill({contentType:'application/xml',body:feed})});
  await page.route('https://r.jina.ai/**',r=>r.fulfill({contentType:'text/plain',body:feed}));
  await page.goto(origin);await ready(page);const before=await snapshot(page);
  for(let i=0;i<2;i++)assert.equal(await page.evaluate(()=>syncLetterboxd(false)),true);
  assert(requests>=2,'Must exercise the mocked RSS network path');await page.evaluate(()=>window.__movie30PendingSave);
  const after=await snapshot(page);assert.equal(after.customFilms.length,before.customFilms.length);assert.deepEqual(after.exactScores,before.exactScores);assert.deepEqual(after.rankOrder,before.rankOrder);
  assert.equal(after.letterboxdMeta['fixture-0012'].note,before.letterboxdMeta['fixture-0012'].note);
  for(const id of Object.keys(before.letterboxdMeta))for(const event of before.letterboxdMeta[id].watchHistory||[])assert(after.letterboxdMeta[id].watchHistory.some(x=>x.id===event.id));
  await reload(page);const persisted=await snapshot(page);assert.deepEqual(persisted.exactScores,after.exactScores);assert.deepEqual(persisted.rankOrder,after.rankOrder);assert.deepEqual(persisted.letterboxdMeta,after.letterboxdMeta);
  console.log('PASS repeated mocked Letterboxd RSS: no duplicate films; exact scores, ranks, reviews and watch events persist');
  feed='<rss><channel></channel></rss>';
  const noChange=await page.evaluate(async()=>{
   const before=JSON.stringify(state), originalSave=save, originalRender=render;
   let saves=0,renders=0;
   save=function(...args){saves++;return originalSave.apply(this,args)};
   render=function(...args){renders++;return originalRender.apply(this,args)};
   try{
    const manual=await syncLetterboxd(false),automatic=await syncLetterboxd(true);
    return {manual,automatic,saves,renders,same:JSON.stringify(state)===before};
   }finally{save=originalSave;render=originalRender;}
  });
  assert.deepEqual(noChange,{manual:true,automatic:true,saves:0,renders:0,same:true});
  console.log('PASS an unchanged RSS response does not save or redraw the catalog');
  const interrupted=await page.evaluate(async()=>{
   const original=window.fetch;
   let notify,aborted=false;
   const started=new Promise(resolve=>notify=resolve);
   window.fetch=(url,options)=>{
    if(!String(url).startsWith('https://r.jina.ai/'))return original(url,options);
    return new Promise((_,reject)=>{
     options.signal.addEventListener('abort',()=>{aborted=true;reject(new DOMException('cancelled','AbortError'))},{once:true});
     notify();
    });
   };
   try{
    const background=syncLetterboxd(true);await started;
    const manual=await syncLetterboxd(false);
    return {aborted,manual,background:await background};
   }finally{window.fetch=original}
  });
  assert.deepEqual(interrupted,{aborted:true,manual:true,background:false});
  console.log('PASS manual LB sync interrupts a stalled background read');
  feed=rss.replace('<item>','<item><pubDate>Fri, 02 Jan 2026 00:00:00 GMT</pubDate><letterboxd:memberLike>Yes</letterboxd:memberLike>');
  assert.equal(await page.evaluate(()=>syncLetterboxd(false)),true);
  await reload(page);
  assert.equal((await snapshot(page)).letterboxdMeta['fixture-0012'].letterboxdLike.liked,true);
  feed=feed.replace('>Yes<','>No<');
  assert.equal(await page.evaluate(()=>syncLetterboxd(false)),true);
  await reload(page);
  assert.equal((await snapshot(page)).letterboxdMeta['fixture-0012'].letterboxdLike.liked,false);
  console.log('PASS RSS like and unlike persist through reload without changing the diary date');
  feed=rss.replaceAll('Fixture Film 12','Synthetic New Diary Film').replaceAll('synthetic-film','synthetic-new-diary-film');
  await page.locator('#topLbSyncV73').click();
  await page.waitForFunction(()=>!document.getElementById('topLbSyncV73').disabled);
  const fresh=await snapshot(page);
  const added=fresh.customFilms.find(f=>f.title==='Synthetic New Diary Film');
  assert(added,'The visible LB sync button must import a new RSS item');
  assert.match(await page.locator('#lbStatus').textContent(),/同期完了.*新規 1本/);
  await reload(page);
  assert((await snapshot(page)).customFilms.some(f=>f.id===added.id),'The result of manual LB sync must survive reload');
  await page.evaluate(()=>{window.__movie30TabConflict=true;});
  const requestCount=requests;
  assert.equal(await page.evaluate(()=>syncLetterboxd(false)),false);
  assert.equal(requests,requestCount);
  assert.match(await page.locator('#lbStatus').textContent(),/保存を再開してから/);
  await page.evaluate(()=>{window.__movie30TabConflict=false;});
  // CSV uses a separate entry point; identical input is idempotent for membership/ranks.
  const csv='Name,Year,Rating,Letterboxd URI\nFixture Film 12,2012,1,https://letterboxd.com/film/synthetic-film/';
  for(let i=0;i<2;i++)await page.evaluate(csv=>importLetterboxdCsv(csv),csv);
  await page.evaluate(()=>window.__movie30PendingSave);await reload(page);const imported=await snapshot(page);assert.equal(imported.customFilms.length,fresh.customFilms.length);assert.deepEqual(imported.exactScores,after.exactScores);assert.deepEqual(imported.rankOrder,after.rankOrder);assert.equal(imported.letterboxdMeta['fixture-0012'].note,before.letterboxdMeta['fixture-0012'].note);assert.deepEqual(imported.letterboxdMeta['fixture-0010'].seasonScoresV1,{1:91,2:0});
  console.log('PASS repeated mocked Letterboxd CSV: membership, scores, ranks and independent season scores retained');await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
