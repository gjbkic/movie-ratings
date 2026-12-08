'use strict';
const {launch,isolate,fixture,origin,ready,snapshot,assert}=require('./harness.cjs');
let browser;
(async()=>{
 browser=await launch();
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const seed=fixture(40).state;
 seed.customFilms.forEach((f,i)=>{f.title='架空作品「'+i+'」'});
 for(const film of seed.customFilms.slice(16,24))seed.starOverrides[film.id]=3.5;
 await isolate(context,{seed});
 await context.addInitScript(seed=>localStorage.setItem('movie30_data_v1',JSON.stringify(seed)),seed);
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
 let acceptDialogs=true,dialogs=0;page.on('dialog',async d=>{dialogs++;if(acceptDialogs)await d.accept();else await d.dismiss()});
 await page.goto(origin);await ready(page);
 await page.locator('[data-page="rerank"]').click();
 const model=await page.evaluate(()=>{
  const {ids}=window.__movie30RerankV120.model();
  return {onlyUpper:ids.at(-1),events:state.rerankV2.events.length};
 });
 await page.evaluate(id=>{
  const {ids}=window.__movie30RerankV120.model();
  state.rerankV2.starJudgments=Object.fromEntries(ids.map(work=>[work,work===id?'upper':'below']));
 },model.onlyUpper);
 await page.locator('#rrStarBoundary').click();
 assert.match(await page.locator('#rrStarBoundaryStatus').textContent(),/候補はありません/);
 for(const boundary of [4.5,5]){
  await page.locator('[data-rr-star-boundary="'+boundary+'"]').click();
  assert.equal(await page.locator('[data-rr-star="'+encodeURIComponent(model.onlyUpper)+'"]').inputValue(),'upper');
  assert.match(await page.locator('#rrStarBoundaryStatus').textContent(),new RegExp('★'+boundary+'の境目'));
  assert.equal(await page.locator('[data-rr-pick]').count(),3);
 }
 assert.equal(await page.evaluate(()=>state.rerankV2.events.length),model.events);
 await page.evaluate(()=>{delete state.rerankV2.starJudgments;});
 await page.locator('#rrStarBoundary').click();
 assert.match(await page.locator('#rrStarBoundaryStatus').textContent(),/境目で未判定/);
 const count=()=>page.evaluate(()=>state.rerankV2.events.length);
 const first=page.locator('[data-rr-pick]').first(),id=decodeURIComponent(await first.getAttribute('data-rr-pick'));
 const initial=await count();
 const rankDisclosures=page.locator('.rr-fast-rank');
 assert.equal(await rankDisclosures.count(),3);
 assert.equal(await page.locator('.rr-fast-rank[open]').count(),0);
 const firstRank=rankDisclosures.first();
 assert(!(await firstRank.locator('.rr-fast-rank-value').isVisible()));
 await firstRank.locator('summary').tap();
 assert.equal(await firstRank.locator('.rr-fast-rank-value').innerText(),'順位未判定');
 assert.equal(await first.getAttribute('aria-pressed'),'false');
 assert.equal(await count(),initial);
 await firstRank.locator('summary').tap();
 assert(!(await firstRank.locator('.rr-fast-rank-value').isVisible()));
 await first.locator('[data-rr-detail]').tap();
 assert.equal(await page.evaluate(()=>selectedId),id);
 assert(await page.locator('#sheetBg').evaluate(e=>e.classList.contains('open')));
 assert.equal(await count(),initial,'Opening a title must not submit a judgment');
 await page.locator('#closeSheet').click();
 assert.equal(await first.getAttribute('aria-pressed'),'false');
 await first.locator('[data-rr-detail]').focus();await page.keyboard.press('Enter');
 assert(await page.locator('#sheetBg').evaluate(e=>e.classList.contains('open')));
 await page.locator('#closeSheet').click();
 await first.locator('.rr-fast-poster').tap();
 assert.equal(await first.getAttribute('aria-pressed'),'true');
 await rankDisclosures.nth(1).locator('summary').tap();
 assert.equal(await page.locator('[data-rr-pick]').nth(1).getAttribute('aria-pressed'),'false');
 assert.equal(await count(),initial);
 await page.locator('[data-rr-pick]').nth(1).locator('.rr-fast-poster').tap();
 assert.equal(await count(),initial+1,'Poster selection still commits a comparison');
 assert.equal(await page.locator('.rr-fast-rank[open]').count(),0);
 const priorStars=await snapshot(page);
 const [winner,loser]=priorStars.rerankV2.events[0].groups.flat();
 await page.locator('#rrOpenLog').click();
 await page.locator('[data-rr-review]').first().click();
 const setStar=(id,value)=>page.locator('[data-rr-star="'+encodeURIComponent(id)+'"]').selectOption(value);
 await setStar(winner,'below');await setStar(loser,'upper');
 await page.locator('#rrStarConflicts').waitFor();
 assert.equal(await page.locator('#rrStarConflicts').textContent(),'星判定の食い違い 1組');
 assert.equal(await count(),initial+1,'Star judgment does not submit a direct comparison');
 assert.equal(await page.evaluate(()=>window.__movie30PendingSave),true);
 const durableStars=await page.evaluate(async()=>JSON.parse((await movie30ReadSnapshot()).json).rerankV2.starJudgments);
 assert.deepEqual(durableStars,{[winner]:'below',[loser]:'upper'});
 const newStars=await snapshot(page);
 for(const key of ['exactScores','starOverrides','rankOrder','letterboxdMeta'])assert.deepEqual(newStars[key],priorStars[key]);
 await page.locator('#rrStarConflicts').click();
 assert(await page.getByRole('heading',{name:'星判定と直接比較の食い違い'}).isVisible());
 await page.locator('#rrOpenLog').click();
 await page.locator('[data-rr-review]').first().click();
 await setStar(winner,'5');
 assert.equal(await page.locator('#rrStarConflicts').count(),0);
 const before=await snapshot(page);
 await page.locator('#rrOpenLog').click();
 await page.locator('[data-rr-review]').first().click();
 for(const card of await page.locator('.rr-fast-film').all()){
  const key=await card.locator('[data-rr-pick]').getAttribute('data-rr-pick');
  const expected=await page.evaluate(key=>window.__movie30RerankV120.model().order.indexOf(decodeURIComponent(key))+1,key);
  await card.locator('summary').tap();
  assert.equal(await card.locator('.rr-fast-rank-value').innerText(),'仮 '+expected+'位');
  assert.equal(await card.locator('[data-rr-pick]').getAttribute('aria-pressed'),'false');
 }
 assert.deepEqual(await snapshot(page),before,'Viewing provisional ranks must not change saved data');
 await page.locator('#rrOpenLog').click();
 const history=page.locator('.rr-hrow [data-rr-detail]').first();
 const historyId=decodeURIComponent(await history.getAttribute('data-rr-detail'));
 await history.click();assert.equal(await page.evaluate(()=>selectedId),historyId);
 await page.locator('#closeSheet').click();
 await page.locator('[data-rr-logtab="ranks"]').click();
 const rankStar=id=>page.locator('[data-rr-rank-detail="'+encodeURIComponent(id)+'"] .rr-rank-star');
 assert.equal(await rankStar(winner).textContent(),'★5');
 assert.equal(await rankStar(loser).textContent(),'★4以上');
 assert(await page.locator('#rrRankResults .rr-rank-star-unset').count()>0);
 const full=await page.locator('#rrRankResults .rr-rank-row').count();assert(full>10);
 const target=await page.evaluate(()=>{const m=window.__movie30RerankV120.model();return {id:m.order[1],rank:2,title:displayTitle(filmById(m.order[1]))}});
 const search=page.locator('#rrRankSearch');await search.fill(target.title);
 assert.deepEqual(errors,[]);
 assert.equal(await page.locator('#rrRankResults .rr-rank-row').count(),1);
 assert.equal(await page.locator('#rrRankResults .rr-rank-row>b').textContent(),String(target.rank));
 assert(await search.evaluate(e=>e===document.activeElement),'Typing must retain focus');
 await page.locator('#rrRankResults [data-rr-rank-detail]').click();
 assert.equal(await page.evaluate(()=>selectedId),target.id);
 await page.locator('#closeSheet').click();assert.equal(await search.inputValue(),target.title);
 await page.locator('#rrRankResults [data-rr-rank-edit]').click();
 assert.equal(await search.inputValue(),target.title,'Workbench navigation preserves filters');
 await page.locator('#rrRankClose').click();
 await search.fill('ＯＲＩＧＩＮＡＬ ＦＩＸＴＵＲＥ');
 assert.equal(await page.locator('#rrRankResults .rr-rank-row').count(),full,'Original titles and NFKC search');
 await search.fill('does not exist');assert.equal(await page.locator('#rrRankResults .rr-rank-row').count(),0);
 assert(await page.locator('#rrRankResults').textContent().then(s=>s.includes('一致する作品はありません')));
 await page.locator('#rrRankClear').click();
 await page.locator('#rrRankGenre').selectOption('SF');
 await page.locator('#rrRankStatus').selectOption('unseen');
 const visible=await page.locator('#rrRankResults [data-rr-rank-detail]').evaluateAll(els=>els.map(e=>decodeURIComponent(e.dataset.rrRankDetail)));
 assert(visible.length>0&&visible.length<full);
 assert(await page.evaluate(ids=>ids.every(id=>state.genreOverrides[id].includes('SF')&&!(window.__movie30RerankV120.model().stats.counts.get(id)||0)),visible));
 await page.locator('#rrRankClear').click();
 assert.equal(await page.locator('#rrRankResults .rr-rank-row').count(),full);
 assert.deepEqual((await snapshot(page)).rerankV2.events,before.rerankV2.events,'Detail/filter actions preserve judgment history');
 for(const key of ['rankOrder','exactScores','starOverrides','letterboxdMeta'])assert.deepEqual((await snapshot(page))[key],before[key]);
 const pair=before.rerankV2.events[0].groups.flat().slice(0,2),focus=pair[0],other=pair[1];
 await search.fill(await page.evaluate(id=>displayTitle(filmById(id)),focus));
 await page.locator('#rrRankResults [data-rr-rank-edit]').click();
 const answer=value=>page.locator('[data-rr-rank-pair="'+encodeURIComponent(other)+'"][data-rr-rank-answer="'+value+'"]:visible').first();
 const result=()=>page.evaluate(([focus,other])=>{
  const m=window.__movie30RerankV120.model(),key=focus<other?focus+'\u0000'+other:other+'\u0000'+focus;
  const p=m.stats.pairs.get(key);
  return {n:p.n,contradiction:m.stats.contradictions.some(x=>x.a===p.a&&x.b===p.b),focusWins:m.order.indexOf(focus)<m.order.indexOf(other),events:state.rerankV2.events.length};
 },pair);
 acceptDialogs=false;await answer('down').click();
 assert.equal((await result()).events,before.rerankV2.events.length,'Cancel reversal preserves previous answer');
 acceptDialogs=true;await answer('down').click();assert(dialogs>=2,'Reversals require confirmation');
 let res=await result();assert.equal(res.n,1);assert.equal(res.focusWins,false);assert.equal(res.contradiction,false);
 // Simulate an older saved pair correction without reviewResolves.
 await page.evaluate(()=>{delete state.rerankV2.events.at(-1).reviewResolves;state.rerankV2.events=state.rerankV2.events.slice();window.__movie30RerankV120.render()});
 res=await result();assert.equal(res.n,1,'Legacy pair corrections supersede old triad edges');
 await answer('up').click();res=await result();assert.equal(res.n,1);assert.equal(res.focusWins,true);assert.equal(res.contradiction,false);
 const savedEvents=res.events;
 await answer('up').click();assert.equal((await result()).events,savedEvents,'Same answer is idempotent');
 await page.locator('#rrRankUndoPair').click();res=await result();assert.equal(res.focusWins,false);assert.equal(res.n,1);
 await answer('up').click();
 await page.locator('[data-rr-logtab="history"]').click();
 assert((await page.locator('.rr-hrow').allTextContents()).some(t=>t.includes('更新済み')));
 // Closing a new cycle from the rank workbench must open its review immediately.
 const cycleIds=before.rerankV2.events[0].groups.flat();
 await page.evaluate(ids=>{
  const r=state.rerankV2;
  r.events=[{id:'cycle-ab',ids:ids.slice(0,2),groups:[[ids[0]],[ids[1]]]},{id:'cycle-bc',ids:ids.slice(1,3),groups:[[ids[1]],[ids[2]]]}];
  r.cycleReviewQueue=[];r.acknowledgedHolds=[];window.__movie30RerankV120.render();
 },cycleIds);
 await page.locator('[data-rr-logtab="ranks"]').click();await page.locator('#rrRankClear').click();
 const cycleFocus=cycleIds[2],cycleOther=cycleIds[0];
 await search.fill(await page.evaluate(id=>displayTitle(filmById(id)),cycleFocus));
 await page.locator('#rrRankResults [data-rr-rank-edit]').click();
 const cycleAnswer=()=>page.locator('[data-rr-rank-pair="'+encodeURIComponent(cycleOther)+'"][data-rr-rank-answer="up"]:visible').first().click();
 await cycleAnswer();await page.locator('#rrCycleCommit').waitFor();
 assert.equal(await count(),3);
 await page.locator('#rrCycleUndoTriad').click();assert.equal(await count(),2,'Mistap can undo pair and return to rank workbench');
 assert(await page.locator('#rrRankWorkbench').isVisible());
 await cycleAnswer();await page.locator('#rrCycleCommit').waitFor();
 const order=()=>page.locator('.rr-cycle-order [data-rr-detail]').evaluateAll(els=>els.map(e=>e.dataset.rrDetail));
 const originalOrder=await order();
 await page.locator('[data-rr-cycle-edit="1"][data-action="up"]').click();
 assert.notDeepEqual(await order(),originalOrder);assert.equal(await count(),3,'Arrows do not submit a judgment');
 await page.locator('#rrCycleUndo').click();assert.deepEqual(await order(),originalOrder);
 await page.locator('[data-rr-cycle-edit="1"][data-action="tie"]').click();
 assert.equal(await page.locator('.rr-cycle-order-row').count(),2);
 await page.locator('[data-action="split"]').click();assert.equal(await page.locator('.rr-cycle-order-row').count(),3);
 await page.locator('#rrCycleCommit').click();
 assert.equal(await count(),4);
 assert.equal(await page.evaluate(()=>window.__movie30RerankV120.model().replay.held.length),0);
 // Primary destinations are always visible; no log drawer must be opened first.
 for(const key of ['ranks','conflicts','history','progress']){
  await page.locator('#rrCompareTab').click();
  assert.equal(await page.locator('.rr-primary-nav button').count(),5);
  await page.locator('[data-rr-logtab="'+key+'"]').click();
  assert.equal(await page.locator('[data-rr-logtab="'+key+'"]').getAttribute('aria-current'),'page');
 }
 assert((await page.locator('.rr-progress-details').textContent()).includes('どこまで固まった'));
 const downloadPromise=page.waitForEvent('download');await page.locator('#rrExportProgress').click();
 const download=await downloadPromise,report=JSON.parse(require('fs').readFileSync(await download.path(),'utf8'));
 assert.equal(report.app,'movie30-rerank-analysis');assert.equal(report.rerankV2.events.length,await count());
 assert.equal(report.summary.bounds.n,3);assert.equal(Object.keys(report.rankRanges).length,3);
 await page.evaluate(()=>document.getElementById('page-rerank').scrollTop=0);
 await page.screenshot({path:'test-results/rerank-progress.png',fullPage:true});
 await page.locator('#rrCompareTab').click();await page.screenshot({path:'test-results/rerank-compare.png',fullPage:true});
 await page.locator('[data-rr-logtab="ranks"]').click();
 await page.locator('#rrRankClear').click();await page.screenshot({path:'test-results/rerank-ranks.png',fullPage:true});
 await page.locator('[data-rr-logtab="history"]').click();
 const pairEvent=await page.evaluate(()=>state.rerankV2.events.find(e=>e.ids?.length===2).id);
 await page.locator('[data-rr-review="'+pairEvent+'"]').click();
 assert(await page.locator('#rrRankWorkbench').isVisible(),'Two-film history recheck opens the editor');
 await page.evaluate(()=>{state.rerankV2.events=state.rerankV2.events.concat(Array.from({length:90},(_,i)=>({id:'hold-'+i,kind:'hold',ambiguous:true,ids:[]})));window.__movie30RerankV120.render()});
 await page.locator('[data-rr-logtab="history"]').click();
 assert.equal(await page.locator('.rr-hrow').count(),40);
 await page.locator('#rrHistoryMore').click();assert.equal(await page.locator('.rr-hrow').count(),80);
 await page.evaluate(()=>{state.rerankV2.events=state.rerankV2.events.slice(0,3);state.rerankV2.cycleReviewQueue=[];state.rerankV2.acknowledgedHolds=[];window.__movie30RerankV120.render()});
 await page.locator('[data-rr-logtab="conflicts"]').click();
 await page.locator('.rr-optional').filter({has:page.locator('[data-rr-cycle]')}).locator('summary').click();
 await page.locator('[data-rr-cycle]').first().click();
 assert(await page.locator('#rrCycleCommit').isVisible(),'Historical cycle recheck uses the arrow editor');
 assert.deepEqual(errors,[]);
 const coverageContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await isolate(coverageContext,{seed});
 const coverage=await coverageContext.newPage();coverage.on('dialog',dialog=>dialog.accept());
 await coverage.goto(origin);await ready(coverage);
 const older='fixture-0012',recent='fixture-0013';
 await coverage.evaluate(([older,recent])=>{
  const anchors=window.__movie30RerankV120.model().ids.filter(id=>id!==older&&id!==recent);
  state.letterboxdMeta[older].watchHistory=[{date:'2001-01-01'}];
  state.letterboxdMeta[recent].watchHistory=[{date:new Date().toISOString().slice(0,10)}];
  state.rerankV2.events=[
   {id:'anchor-seed',ids:anchors,groups:anchors.map(id=>[id])},
   {id:'recent-seed',ids:[anchors[0],recent,anchors[1]],groups:[[anchors[0]],[recent],[anchors[1]]]}
  ];
 },[older,recent]);
 await coverage.locator('[data-page="rerank"]').click();
 const progress=()=>coverage.evaluate(()=>{
  const {stats,order}=window.__movie30RerankV120.model();
  const shown=[...document.querySelectorAll('[data-rr-pick]')].map(el=>decodeURIComponent(el.dataset.rrPick));
  return {shown,order,counts:Object.fromEntries(stats.counts),round:state.rerankV2.events.length};
 });
 for(let step=0;step<4;step++){
  const {shown,order,counts,round}=await progress();
  assert.equal(shown.length,3);
  const focus=shown[(3-round%3)%3];
  assert.equal(counts[focus],Math.min(...Object.values(counts)),'The focus is a least-compared title');
  if(step===0)assert.equal(focus,older,'An older untested title precedes a more-compared recent title');
  const preferred=shown.slice().sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  for(const id of preferred.slice(0,2))await coverage.locator('[data-rr-pick="'+encodeURIComponent(id)+'"] .rr-fast-poster').click();
 }
 const depth=await progress();
 assert(depth.counts[older]>2&&depth.counts[recent]>2,'Both titles receive more comparisons across rounds');
 console.log('PASS new ranking navigation, data preservation, and coverage priority independent of viewing dates');
 for(const withLoss of [false,true]){
  const bracketContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await isolate(bracketContext,{seed});
  const bracketPage=await bracketContext.newPage();
  await bracketPage.goto(origin);await ready(bracketPage);
  const {winner,floor}=await bracketPage.evaluate(([focus,withLoss])=>{
   const anchors=window.__movie30RerankV120.model().ids.filter(id=>id!==focus);
   const winner=withLoss?anchors[Math.floor(anchors.length/5)]:null;
   const beaten=anchors.slice(-2);
   const groups=winner?[[winner],[focus],beaten]:[[focus],beaten];
   state.rerankV2.events=[
    {id:'ordered-anchors',ids:anchors,groups:anchors.map(id=>[id])},
    {id:'focus-bracket',ids:groups.flat(),groups}
   ];
   return {winner,floor:beaten[0]};
  },[older,withLoss]);
  await bracketPage.locator('[data-page="rerank"]').click();
  const {shown,order}=await bracketPage.evaluate(()=>({
   shown:[...document.querySelectorAll('[data-rr-pick]')].map(el=>decodeURIComponent(el.dataset.rrPick)),
   order:window.__movie30RerankV120.model().order
  }));
  assert.equal(shown.length,3);
  assert(shown.includes(older),'The low-coverage title remains the focus of the comparisons');
  const opponents=shown.filter(id=>id!==older).map(id=>order.indexOf(id));
  assert(opponents.every(i=>i>=0&&i<order.indexOf(floor)),'The next opponents are above already beaten titles');
  if(winner){
   assert(opponents.every(i=>i>order.indexOf(winner)),'A known loss bounds the next opponents from above');
  }else{
   assert(opponents.every(i=>i<order.indexOf(older)),'An unbeaten title is tested against two higher opponents');
  }
  await bracketContext.close();
 }
 console.log('PASS rising titles test stronger opponents, then narrow between a known loss and win');
 await browser.close();
})().catch(async e=>{console.error(e);await browser?.close();process.exitCode=1});
