'use strict';
const {launch,origin,ready,snapshot,assert}=require('./harness.cjs');
(async()=>{
 const browser=await launch();
 try{
  const results=[];
  for(const width of [390,430]){
   const page=await browser.newPage({viewport:{width,height:932},isMobile:true,hasTouch:true});
   await page.goto(origin);await ready(page);
   const before=await snapshot(page);
   await page.locator('#rankPosterOnly84').click();
   await page.locator('#searchRank').click();
   const result=await page.evaluate(()=>{
    const list=document.querySelector('#rankRoot .score-list');
    return {
     width:innerWidth,
     columns:getComputedStyle(list).gridTemplateColumns.split(' ').filter(Boolean).length,
     rankSearchFont:parseFloat(getComputedStyle(document.querySelector('#searchRank')).fontSize),
     classifySearchFont:parseFloat(getComputedStyle(document.querySelector('#searchClassify')).fontSize),
     scrollWidth:document.documentElement.scrollWidth,
     chromeScale:visualViewport.scale
    };
   });
   assert.equal(result.columns,4,'Poster mode must have four columns at '+width+'px: '+JSON.stringify(result));
   assert(result.rankSearchFont>=18&&result.classifySearchFont>=18,'iPhone search fields need a margin above Safari focus-zoom threshold: '+JSON.stringify(result));
   assert(result.scrollWidth<=result.width&&result.chromeScale===1,'Search focus must not overflow or zoom the Chrome test viewport: '+JSON.stringify(result));
   assert.deepEqual(await snapshot(page),before);
   results.push(result);await page.close();
  }
  const page=await browser.newPage({viewport:{width:390,height:932},isMobile:true,hasTouch:true});
  await page.route('**/tmdb-metadata.json?*',route=>route.fulfill({
   json:{schema:1,films:{'fixture-0012':{posterPath:'/fixture-cover.jpg'}},updatedAt:'2026-01-01'}
  }));
  const image='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="30"><rect width="20" height="30" fill="red"/></svg>';
  await page.route('https://image.tmdb.org/**/fixture-cover.jpg',route=>route.fulfill({contentType:'image/svg+xml',body:image}));
  await page.route('https://www.sonymusic.co.jp/**/img_music_dvd_14.jpg',route=>route.fulfill({contentType:'image/svg+xml',body:image}));
  await page.goto(origin);await ready(page);
  await page.evaluate(()=>{
   state.customFilms.push({...filmById('fixture-0012'),id:'custom-1791664055006-96rv',title:'Utada Hikaru: Wild Life',year:2011});
   state.letterboxdMeta['custom-1791664055006-96rv']={};
   render();
  });
  const before=await snapshot(page),search=page.locator('#searchRank');
  const entry=title=>page.locator('#page-rank .movie92-entry').filter({hasText:title}).first();
  const loaded=()=>page.waitForFunction(()=>document.querySelector('#page-rank .movie92-entry img')?.naturalWidth>0);
  await search.click();await search.fill('Fixture Film 12');await loaded();
  const local=entry('Fixture Film 12'),shared=await local.locator('img').getAttribute('src');
  assert.match(shared,/\/w185\/fixture-cover\.jpg$/);
  await local.tap();
  assert.equal(await page.locator('#movie30PosterDetail84 img').getAttribute('src'),shared);
  await page.locator('#closeSheet').click();await search.click();
  await search.fill('Wild Life');await loaded();
  const wild=entry('Utada Hikaru: Wild Life');
  assert.match(await wild.locator('img').getAttribute('src'),/sony.*img_music_dvd_14\.jpg$/);
  await wild.tap();
  await page.waitForFunction(()=>document.querySelector('#movie30PosterDetail84 img')?.naturalWidth>0);
  assert.match(await page.locator('#movie30PosterDetail84 img').getAttribute('src'),/img_music_dvd_14\.jpg$/);
  assert.deepEqual(await snapshot(page),before);
  await page.close();
  console.log('MOBILE_SEARCH_POSTER_PASS',results);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
