(()=>{
'use strict';
const BUILD='20261120-studio-search-v130';
let rrHistoryLimit=40;
let rrRankFavorite=false;
let rrRankQuery='',rrRankGenre='',rrRankStatus='',rrRankFormat='',rrRankOrigin='',rrRankMedia='',rrRankStudio='',rrRankLanguage='',rrRankCompanyGroup='',rrCycleFromRank=false,rrCycleEditUndo=[];
let rrTriad=null,rrOrder=[],rrTie12=false,rrTie23=false,rrPicks=[],rrLogOpen=false,rrLogTab='history',rrTieOpen=false,rrTiePartner=false,rrReviewPairs=null,rrHeldReviewFlow=false,rrCycleGroups=[],rrCycleTieNext=false,rrCycleActiveKey=null,rrCycleUndoToTriad=false,rrRankSelectedId=null,rrRankNearCount=6,rrRankListScroll=0;

function rrTitleHtml(id,insideCard=false){
 const title=displayTitle(filmById(id)||{title:id}),tag=insideCard?'span':'button';
 return '<'+tag+' class="rr-detail-link" data-rr-detail="'+encodeURIComponent(id)+'" '+
  (insideCard?'role="link" tabindex="0"':'type="button"')+' aria-label="'+esc(title+'の詳細を開く')+'">'+esc(title)+'</'+tag+'>';
}
function rrBindDetails(root){
 if(root.dataset.rrDetailsBound)return;
 root.dataset.rrDetailsBound='1';
 const target=e=>e.target.closest?.('[data-rr-detail],[data-rr-rank-detail]');
 root.addEventListener('pointerdown',e=>{if(target(e))e.stopPropagation()},true);
 root.addEventListener('click',e=>{
  const link=target(e);if(!link)return;
  e.preventDefault();e.stopPropagation();
  const id=decodeURIComponent(link.dataset.rrDetail||link.dataset.rrRankDetail);
  if(filmById(id)&&typeof openSheet==='function')openSheet(id);
 },true);
 root.addEventListener('keydown',e=>{
  const link=target(e);if(!link||!['Enter',' '].includes(e.key))return;
  e.preventDefault();e.stopPropagation();link.click();
 },true);
}

// Uses the same image service as the film detail panel, including its cache.
const rrPosterAPI=()=>window.__movie30PosterBridge84||null;
const rrPosterSource=(f,size)=>f&&rrPosterAPI()?.source(f,size)||'';
const rrPosterQueue=f=>rrPosterAPI()?.queue?.(f);
let rrWarmToken=0;const rrPreloadedImages=new Map(),rrPrefetching=new Set();
function rrPosterSize(){return typeof window!=='undefined'&&window.innerWidth>760?'w342':'w185'}
function rrPreloadSource(url){
 if(!url||typeof Image!=='function'||rrPreloadedImages.has(url))return;
 const img=new Image();img.decoding='async';img.src=url;
 rrPreloadedImages.set(url,img);
 while(rrPreloadedImages.size>45)rrPreloadedImages.delete(rrPreloadedImages.keys().next().value);
}
function rrPreloadFilm(f){
 if(!f||rrPrefetching.has(f.id))return;
 const src=rrPosterSource(f,rrPosterSize());
 if(src){rrPreloadSource(src);return}
 const api=rrPosterAPI();
 if(!api?.loadShared||!api?.hasCredential?.())return;
 rrPrefetching.add(f.id);
 api.loadShared(f,rrPosterSize()).then(rrPreloadSource).catch(()=>{}).finally(()=>rrPrefetching.delete(f.id));
}
function rrWarmNext(r){
 const token=++rrWarmToken;
 if(rrLogOpen||!rrTriad||rrTriad.length!==3)return;
 setTimeout(()=>{
  if(token!==rrWarmToken||rrLogOpen||view.page!=='rerank')return;
  const pretend={...r,baselineIds:r.baselineIds.slice(),events:r.events.concat([{
   ids:rrTriad.slice(),groups:rrTriad.map(id=>[id])
  }])};
  const next=rrChooseTriad(pretend,r.mode);
  for(const id of next)if(!rrTriad.includes(id))rrPreloadFilm(filmById(id));
 },35);
}

function rrHash(id){
  let h=2166136261;const t=String(id)+"|fresh-2026";
  for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}
  return h>>>0;
}
function rrGlobal(){
  // Eligibility only: no old ranks or scores are used to initialize the new order.
  // Include every rated title (movies, TV series, episodes, etc.).
  // Star threshold is unchanged; previous comparison history is preserved.
  // Only finalized scores qualify, exactly as the main ranking's
  // "未確定" section does. Star rating by itself is not enough.
  // Keep all media types including series and episodes.
  return allFilms().filter(f=>{
    if(Number(filmStar(f))<3)return false;
    const score=effectiveScore(f);
    return score!=null&&Number.isFinite(Number(score));
  }).sort((a,b)=>rrHash(a.id)-rrHash(b.id)||String(a.id).localeCompare(String(b.id)));
}

function rrCycleKey(r,edge){
 return rrHeldKey(r,edge);
}
function rrCycleQueuePush(r,edge,front=false){
 const key=rrCycleKey(r,edge);
 if(r.cycleReviewQueue.some(item=>item.key===key))return;
 const value={key};
 if(front)r.cycleReviewQueue.unshift(value);
 else r.cycleReviewQueue.push(value);
}
function idsForCycle(edge){return [...new Set(edge.cycleIds)]}
function rrCycleQueueSync(r,m){
 if(!Array.isArray(r.cycleReviewQueue))r.cycleReviewQueue=[];
 // Existing unresolved historical cycles are also offered, but never revive
 // ones the user has already acknowledged.
 let changed=false;
 if(r.cycleReviewVersion!==119){
  r.cycleReviewVersion=119;changed=true;
  for(const edge of rrUnreviewedHolds(r,m))rrCycleQueuePush(r,edge);
 }
 const unresolved=new Map((m.replay?.held||[]).map(edge=>[rrCycleKey(r,edge),edge]));
 const accepted=new Set(r.acknowledgedHolds||[]);
 const entries=r.cycleReviewQueue.filter(item=>
  item.manual?!!r.events.some(e=>e.id===item.eventId):
  unresolved.has(item.key)&&!accepted.has(item.key));
 if(entries.length!==r.cycleReviewQueue.length){
  r.cycleReviewQueue=entries;changed=true;
 }
 if(changed)save(false);
 const item=r.cycleReviewQueue[0];
 if(!item){
  if(rrCycleActiveKey!==null){rrCycleActiveKey=null;rrCycleGroups=[];rrCycleTieNext=false}
  return null;
 }
 const edge=item.manual?{cycleIds:item.ids.slice(),eventIndex:
   r.events.findIndex(e=>e.id===item.eventId)}:unresolved.get(item.key);
 if(!edge||!Array.isArray(edge.cycleIds)||edge.cycleIds.length<3)return null;
 if(rrCycleActiveKey!==item.key){
  rrCycleActiveKey=item.key;
  const position=new Map(m.order.map((id,i)=>[id,i]));
  rrCycleGroups=idsForCycle(edge).sort((a,b)=>(position.get(a)??9999)-(position.get(b)??9999)).map(id=>[id]);
  rrCycleEditUndo=[];rrCycleTieNext=false;
 }
 return {item,edge,ids:edge.cycleIds.slice()};
}
function rrCycleNewHolds(r,before,after){
 const previous=new Set((before.replay?.held||[]).map(edge=>rrCycleKey(r,edge)));
 for(const edge of after.replay?.held||[])
  if(!previous.has(rrCycleKey(r,edge)))rrCycleQueuePush(r,edge,true);
}
function rrCycleManualReview(eventId){
 const r=rrState(),e=r.events.find(x=>x.id===eventId);
 if(!e)return;
 const ids=[...new Set(e.displayIds||e.ids||[])];
 if(ids.length<3)return;
 const key='manual:'+eventId;
 r.cycleReviewQueue=r.cycleReviewQueue.filter(item=>item.key!==key);
 r.cycleReviewQueue.unshift({key,manual:true,eventId,ids});
 rrLogOpen=false;rrRender();
}
function rrCycleEdit(index,action){
 const next=rrCycleGroups.map(g=>g.slice()),i=Number(index);
 if(!next[i])return;
 if(action==='up'&&i>0)[next[i-1],next[i]]=[next[i],next[i-1]];
 else if(action==='down'&&i<next.length-1)[next[i],next[i+1]]=[next[i+1],next[i]];
 else if(action==='tie'&&i>0){next[i-1].push(...next[i]);next.splice(i,1)}
 else if(action==='split'&&next[i].length>1)next.splice(i,1,...next[i].map(id=>[id]));
 else return;
 rrCycleEditUndo.push(rrCycleGroups.map(g=>g.slice()));
 rrCycleGroups=next;rrRender();
}
function rrCycleUndoPick(){
 if(!rrCycleEditUndo.length)return;
 rrCycleGroups=rrCycleEditUndo.pop();rrRender();
}
// Undo only the latest regular three-film judgment and let it be re-entered.
 // Previous judgments are untouched; pending cycles resume after this answer.
function rrCycleUndoPreviousTriad(){
 const r=rrState(),last=r.events[r.events.length-1];
 const ids=last?.displayIds||last?.ids;
 if(last?.kind==='pair-review'&&Array.isArray(ids)&&ids.length===2){
  r.events.pop();rrCycleGroups=[];rrCycleEditUndo=[];rrCycleActiveKey=null;
  rrCycleFromRank=false;rrCycleUndoToTriad=false;
  rrRankSelectedId=last.editorFocus||ids[0];rrLogOpen=true;rrLogTab='ranks';
  save();rrRender();return;
 }
 if(last?.kind==='cycle-review'||!Array.isArray(ids)||ids.length!==3||
    new Set(ids).size!==3)return;
 r.events.pop();
 rrCycleUndoToTriad=true; // Temporarily prioritize the previous trio over cycles.
 rrCycleGroups=[];rrCycleTieNext=false;rrCycleActiveKey=null;
 rrLogOpen=false;rrHeldReviewFlow=false;
 rrSetTriad(ids);
 if(last.firstPick&&rrTriad.includes(last.firstPick))rrPicks=[last.firstPick];
 if(Array.isArray(last.reviewResolves))rrReviewPairs=last.reviewResolves.slice();
 save();rrRender();
 const page=document.getElementById('page-rerank');if(page)page.scrollTop=0;
}
function rrCycleDefer(){
 const r=rrState(),m=rrModel(r),active=rrCycleQueueSync(r,m);
 if(!active)return;
 if(!active.item.manual){
  const accepted=new Set(r.acknowledgedHolds||[]);
  accepted.add(active.item.key);r.acknowledgedHolds=[...accepted];
 }
 r.cycleReviewQueue.shift();rrCycleActiveKey=null;rrCycleGroups=[];rrCycleTieNext=false;
 if(rrCycleFromRank){rrCycleFromRank=false;rrLogOpen=true;rrLogTab='ranks'}
 save();rrRender();
}
function rrCycleCommit(r,active){
 const groups=rrCycleGroups.map(g=>g.slice()),ids=groups.flat();
 if(ids.length!==active.ids.length||new Set(ids).size!==ids.length)return;
 const previous=rrModel(r);
 const keys=[];
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)
  keys.push(rrPairKey(ids[i],ids[j]));
 const e={id:'rrcycle-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
  at:Date.now(),kind:'cycle-review',mode:'conflict',
  ids:ids.slice(),displayIds:active.ids.slice(),groups,
  reviewResolves:keys,cycleReviewFromKey:active.item.key,
  genreScope:rrScopeLabel(ids)};
 r.events.push(e);
 rrCycleUndoToTriad=false;
 const after=rrModel(r);
 e.rankDelta=rrDelta(previous,after);
 e.triadPositions=rrTriadPositions(previous,after,e.displayIds);
 rrCycleNewHolds(r,previous,after);
 r.cycleReviewQueue=r.cycleReviewQueue.filter(item=>item.key!==active.item.key);
 rrCycleGroups=[];rrCycleTieNext=false;rrCycleActiveKey=null;
 save();rrLogOpen=rrCycleFromRank&&!r.cycleReviewQueue.length;
 if(rrLogOpen){rrLogTab='ranks';rrCycleFromRank=false}
 rrSetTriad(rrChooseTriad(r,r.mode));rrRender();
}
function rrCycleReviewHtml(r,m,active){
 const last=r.events.at(-1),canReturn=last?.kind==='pair-review'||
  (last&&last.kind!=='cycle-review'&&(last.displayIds||last.ids||[]).length===3);
 let rank=1;
 const rows=rrCycleGroups.map((group,i)=>{
  const pos=rank;rank+=group.length;
  return '<div class="rr-cycle-order-row" data-rr-cycle-group="'+i+'"><b>'+pos+'位</b><div class="rr-cycle-order-names">'+
   group.map(id=>rrTitleHtml(id)).join(' ≈ ')+'</div><div class="rr-cycle-order-controls">'+
   '<button type="button" data-rr-cycle-edit="'+i+'" data-action="up" aria-label="'+pos+'位の作品を上へ"'+(i?'':' disabled')+'>↑</button>'+
   '<button type="button" data-rr-cycle-edit="'+i+'" data-action="down" aria-label="'+pos+'位の作品を下へ"'+(i<rrCycleGroups.length-1?'':' disabled')+'>↓</button>'+
   (i?'<button type="button" data-rr-cycle-edit="'+i+'" data-action="tie">上と同格</button>':'')+
   (group.length>1?'<button type="button" data-rr-cycle-edit="'+i+'" data-action="split">同格を分ける</button>':'')+'</div></div>';
 }).join('');
 return '<div class="rr-cycle-screen"><div class="rr-cycle-heading"><strong>循環を確認：'+active.ids.length+
  '作品を並べ直す</strong><p>↑↓で上下を入れ替え、よければ「この順序で確定」を押してください。'+
  '確定するまでは比較結果を変更しません。同格にもできます。</p>'+rrCycleExplanationHtml(active.edge)+'</div>'+
  '<div class="rr-cycle-order">'+rows+'</div><div class="rr-cycle-actions">'+
  '<button type="button" id="rrCycleCommit">この順序で確定</button>'+
  '<button type="button" id="rrCycleUndo"'+(rrCycleEditUndo.length?'':' disabled')+'>入れ替えを1つ戻す</button>'+
  '<button type="button" id="rrCycleReset">並べ直しをリセット</button>'+
  '<button type="button" id="rrCycleDefer">後で確認</button>'+
  '<button type="button" id="rrCycleUndoTriad" class="rr-cycle-prev-triad"'+(canReturn?'':' disabled')+
  '>↶ 直前の比較を取り消して戻る</button></div></div>';
}

function rrNewSession(){
  const ids=rrGlobal().map(f=>f.id);
  return {version:2,startedAt:Date.now(),baselineIds:ids,events:[],skips:[],
    rangeStart:1,rangeEnd:ids.length,mode:"local"};
}
function rrState(create=true){
  if(!state.rerankV2&&create)state.rerankV2=rrNewSession();
  const r=state.rerankV2;
  if(!r)return null;
  r.events=Array.isArray(r.events)?r.events:[];
  r.skips=Array.isArray(r.skips)?r.skips:[];
  r.baselineIds=Array.isArray(r.baselineIds)?r.baselineIds:[];
  r.cycleReviewQueue=Array.isArray(r.cycleReviewQueue)?r.cycleReviewQueue:[];
  r.mode=["local","wide","conflict"].includes(r.mode)?r.mode:"local";
  // Migrate the existing judgement history without discarding any event.
  if(r.genrePlanVersion!==113){r.genrePlanVersion=113;r.mode="local";}
  if(r.rankingMethodVersion!==124){
   // Old per-event movement measurements were made under the former model.
   // Keep the judgments, but force movement reports to be recalculated.
   r.rankingMethodVersion=124;
   for(const e of r.events){delete e.rankDelta;delete e.triadPositions}
  }
  return r;
}
function rrEnsureFresh(r){
  const current=rrGlobal().map(f=>f.id),valid=new Set(current);
  const baseline=[...new Set(r.baselineIds.filter(id=>valid.has(id)))];
  for(const id of current)if(!baseline.includes(id))baseline.push(id);
  r.baselineIds=baseline;
  r.rangeStart=1;r.rangeEnd=baseline.length;
}
function rrSelectedIds(r){rrEnsureFresh(r);return r.baselineIds.slice()}
function rrPairKey(a,b){return a<b?a+'\u0000'+b:b+'\u0000'+a}
// Corrections apply to one pair, including older pair-review records that
// may lack reviewResolves. Recompute from history so Undo restores the old answer.
function rrPairCorrections(r){
 const latest=new Map();
 (r.events||[]).forEach((e,i)=>{
  if(e.ambiguous)return;
  for(const key of e.reviewResolves||[])latest.set(key,i);
  if(e.kind==='pair-review'&&e.ids?.length===2)
   latest.set(rrPairKey(e.ids[0],e.ids[1]),i);
 });
 return latest;
}
function rrCorrectedPairCount(e,index,corrections){
 const ids=[...new Set((e.groups||[]).flat())];let count=0;
 for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)
  if(index<(corrections.get(rrPairKey(ids[a],ids[b]))??0))count++;
 return count;
}
function rrStats(r,ids){
  const allowed=new Set(ids),pairs=new Map(),counts=new Map(ids.map(id=>[id,0]));
  // A deliberate recheck supersedes older judgements for the specifically
  // reviewed pair(s), while retaining every original historical event.
  const events=r.events||[],lastReview=rrPairCorrections(r);
  let ambiguous=0;
  for(let ei=0;ei<events.length;ei++){
    const e=events[ei];
    if(e.ambiguous){if((e.ids||[]).some(id=>allowed.has(id)))ambiguous++;continue;}
    const groups=Array.isArray(e.groups)?e.groups:[];
    const pos=new Map();groups.forEach((g,gi)=>(g||[]).forEach(id=>pos.set(id,gi)));
    const members=[...pos.keys()].filter(id=>allowed.has(id));
    for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++){
      const a=members[i],b=members[j],pa=pos.get(a),pb=pos.get(b);if(pa==null||pb==null)continue;
      const key=rrPairKey(a,b),first=a<b?a:b,second=a<b?b:a;
      if(ei<(lastReview.get(key)??0))continue;
      const s=pairs.get(key)||{a:first,b:second,n:0,sum:0,winsA:0,winsB:0,ties:0};
      let outcome=0;if(pa<pb)outcome=1;else if(pa>pb)outcome=-1;
      if(first!==a)outcome=-outcome;
      s.n++;s.sum+=outcome;if(outcome>0)s.winsA++;else if(outcome<0)s.winsB++;else s.ties++;
      pairs.set(key,s);counts.set(a,(counts.get(a)||0)+1);counts.set(b,(counts.get(b)||0)+1);
    }
  }
  const contradictions=[...pairs.values()].filter(p=>p.winsA&&p.winsB);
  // Also detect genuine A>B, B>C, C>A cycles. These are not treated as errors:
  // they are surfaced for re-checking and the consensus model can absorb them.
  const out=new Map(ids.map(id=>[id,new Set()]));
  for(const p of pairs.values()){
    if(!p.sum)continue;
    const winner=p.sum>0?p.a:p.b,loser=p.sum>0?p.b:p.a;
    if(out.has(winner)&&out.has(loser))out.get(winner).add(loser);
  }
  const cycles=[],cycleSeen=new Set();
  for(const a of ids)for(const b of out.get(a)||[])for(const c of out.get(b)||[]){
    if(c===a||b===a||b===c||!out.get(c)?.has(a))continue;
    const sig=[a,b,c].sort().join('|');if(cycleSeen.has(sig))continue;cycleSeen.add(sig);cycles.push([a,b,c]);
  }
  return {pairs,counts,contradictions,cycles,ambiguous};
}
const rrModelCache=new WeakMap();

function rrReplayConstraints(r,ids,preferred){
 const n=ids.length,words=Math.ceil(n/32);
 const idx=new Map(ids.map((id,i)=>[id,i]));
 const base=new Map(preferred.map((id,i)=>[id,i]));
 const reach=Array.from({length:n},()=>new Uint32Array(words));
 const next=Array.from({length:n},()=>[]);
 const indegree=new Uint16Array(n);
 const processed=new Set(),held=[],acceptedSources=new Map();
 let enforced=0,overridden=0,ties=0;
 const bit=(row,col)=>!!(reach[row][col>>>5]&(1<<(col&31)));
 // Find the actual witness path in the accepted DAG. Its length can be
 // three, four, or more: never truncate a contradiction to three films.
 const witnessPath=(start,end)=>{
  const parent=new Int32Array(n).fill(-1),queue=[start];parent[start]=start;
  for(let k=0;k<queue.length&&parent[end]<0;k++){
   for(const to of next[queue[k]])if(parent[to]<0){
    parent[to]=queue[k];queue.push(to);
   }
  }
  if(parent[end]<0)return [];
  const path=[end];while(path[0]!==start)path.unshift(parent[path[0]]);
  return path;
 };
 const add=(a,b,eventIndex)=>{
  if(bit(b,a)){
   const path=witnessPath(b,a);
   const cycleSteps=[{better:ids[a],worse:ids[b],eventIndex,held:true}];
   for(let j=0;j+1<path.length;j++){
    const from=path[j],to=path[j+1];
    const source=acceptedSources.get(from+'|'+to);
    if(source)cycleSteps.push({better:ids[from],worse:ids[to],
     eventIndex:source.eventIndex,held:false});
   }
   held.push({better:ids[a],worse:ids[b],eventIndex,
    cycleIds:[ids[a],...path.slice(0,-1).map(i=>ids[i])],cycleSteps});
   return;
  }
  next[a].push(b);acceptedSources.set(a+'|'+b,{eventIndex});
  indegree[b]++;enforced++;
  if(bit(a,b))return;
  const mask=reach[b].slice();mask[b>>>5]|=1<<(b&31);
  for(let x=0;x<n;x++){
   if(x!==a&&!bit(x,a))continue;
   const row=reach[x];for(let k=0;k<words;k++)row[k]|=mask[k];
  }
 };
 // The newest direct preference for each pair is processed first. Older
 // judgments stay in the event history even when their precedence is
 // superseded or would create a cycle of any length.
 const events=r.events||[];
 for(let ei=events.length-1;ei>=0;ei--){
  const e=events[ei];if(e.ambiguous||!Array.isArray(e.groups))continue;
  const groups=e.groups;
  for(let g=0;g<groups.length;g++)for(let h=g;h<groups.length;h++)
   for(const aid of groups[g]||[])for(const bid of groups[h]||[]){
    if(aid===bid||(g===h&&aid>bid))continue;
    const a=idx.get(aid),b=idx.get(bid);
    if(a===undefined||b===undefined)continue;
    const key=rrPairKey(aid,bid);
    if(processed.has(key)){overridden++;continue}
    processed.add(key);
    if(g===h){ties++;continue}
    add(a,b,ei);
   }
 }
 // Guarantee direct wins on the provisional order; the Bayesian score
 // breaks unspecified preferences. Checkpoint comparisons test large moves.
 const degree=indegree.slice(),top=[],queue=[];
 for(let i=0;i<n;i++)if(degree[i]===0)queue.push(i);
 while(queue.length){
  const a=queue.pop();top.push(a);
  for(const b of next[a])if(--degree[b]===0)queue.push(b);
 }
 if(top.length!==n)return {order:preferred.slice(),held,enforced,
  overridden,ties,error:'unresolved constraints'};
 // Pull a low-ranked prerequisite up to where a strong descendant needs it,
 // instead of automatically pushing the higher-ranked loser to the bottom.
 const urgency=ids.map(id=>base.get(id)??n);
 for(let i=top.length-1;i>=0;i--){
  const a=top[i];
  for(const b of next[a])if(urgency[b]<urgency[a])urgency[a]=urgency[b];
 }
 const available=[],left=indegree.slice(),order=[];
 for(let i=0;i<n;i++)if(left[i]===0)available.push(i);
 while(available.length){
  available.sort((a,b)=>urgency[a]-urgency[b]||
    (base.get(ids[a])??n)-(base.get(ids[b])??n)||a-b);
  const a=available.shift();order.push(ids[a]);
  for(const b of next[a])if(--left[b]===0)available.push(b);
 }
 return {order,held,enforced,overridden,ties,totalPairs:processed.size,
  // Transitive closure of ACCEPTED judgments only, for targeted audits.
  // This is not a permanent rank constraint and is recomputed after every
  // comparison or historical correction.
  reach,reachIndex:idx};
}

function rrModel(r){
 const ids=rrSelectedIds(r),signature=ids.join('|');
 const last=r.events[r.events.length-1],cached=rrModelCache.get(r);
 if(cached&&cached.events===r.events&&cached.length===r.events.length&&
    cached.last===last&&cached.signature===signature)return cached.model;
 const stats=rrStats(r,ids),n=ids.length;
 // Bayesian-regularized Bradley-Terry pairwise likelihood.
 // The old algorithm treated an isolated third-place finish as a large
 // absolute negative score and placed it below every untested work.
 // Here untested means UNKNOWN, not "middle-ranked".
 const lambda=.8,weight=2/3;
 const index=new Map(ids.map((id,i)=>[id,i]));
 const theta=new Float64Array(n),grad=new Float64Array(n),curv=new Float64Array(n);
 const degree=new Uint16Array(n),pairEdges=[];
 for(const p of stats.pairs.values()){
  const a=index.get(p.a),b=index.get(p.b);
  if(a===undefined||b===undefined)continue;
  degree[a]++;degree[b]++;
  // Rematches add some confidence, never linear weight without limit.
  const nEff=Math.min(2.15,1+.42*Math.log2(Math.max(1,p.n)));
  pairEdges.push({a,b,n:nEff,wins:nEff*(p.winsA+.5*p.ties)/p.n});
 }
 for(let iter=0;iter<85;iter++){
  let maxStep=0;
  for(let i=0;i<n;i++){grad[i]=-lambda*theta[i];curv[i]=lambda}
  for(const edge of pairEdges){
   const diff=Math.max(-15,Math.min(15,theta[edge.a]-theta[edge.b]));
   const p=1/(1+Math.exp(-diff)),g=weight*(edge.wins-edge.n*p);
   const h=weight*edge.n*p*(1-p);
   grad[edge.a]+=g;grad[edge.b]-=g;
   curv[edge.a]+=h;curv[edge.b]+=h;
  }
  for(let i=0;i<n;i++){
   // Damped diagonal Newton steps; every observed comparison has diminishing
   // influence as independent evidence accumulates.
   const step=.35*Math.max(-.65,Math.min(.65,grad[i]/curv[i]));
   theta[i]=Math.max(-5,Math.min(5,theta[i]+step));
   if(Math.abs(step)>maxStep)maxStep=Math.abs(step);
  }
  if(maxStep<.0001)break;
 }
 // Approximate marginal uncertainty from local Fisher information. Inflation
 // for sparse unique opponents avoids false confidence from repeated matches.
 // A single pass over edges keeps the iPhone interaction responsive.
 const fisher=new Float64Array(n).fill(lambda);
 for(const e of pairEdges){
  const d=Math.max(-15,Math.min(15,theta[e.a]-theta[e.b])),p=1/(1+Math.exp(-d));
  const h=weight*e.n*p*(1-p);
  fisher[e.a]+=h;fisher[e.b]+=h;
 }
 const score=new Map(),uncertainty=new Map();
 for(let i=0;i<n;i++){
  const distinct=degree[i],sparse=Math.max(0,4-distinct)/4;
  score.set(ids[i],theta[i]);
  uncertainty.set(ids[i],Math.sqrt(1/fisher[i])*(1+.28*sparse));
 }
 const basePos=new Map(ids.map((id,i)=>[id,i]));
 const observed=ids.filter(id=>(stats.counts.get(id)||0)>0);
 const unseen=ids.filter(id=>(stats.counts.get(id)||0)===0);
 // A tested loser should NEVER be reported as worse than hundreds of films
 // for which no comparison evidence exists. Unseen titles are only appended
 // to the provisional display and retain their deterministic identity order.
 observed.sort((a,b)=>score.get(b)-score.get(a)||basePos.get(a)-basePos.get(b));
 const baselineOrder=observed.concat(unseen),seenCount=observed.length;
 // Respect latest head-to-head results in the displayed provisional ranking.
 // Unconstrained placement still uses the regularized pairwise model.
 // Large movements trigger intermediate checks, rather than being trusted
 // as proof that all the films in between are weaker/stronger.
 const replay=rrReplayConstraints(r,ids,baselineOrder);
 const order=replay.order;
 const model={ids,order,score,uncertainty,stats,basePos,seenCount,replay};
 rrModelCache.set(r,{events:r.events,length:r.events.length,last,signature,model});
 return model;
}
function rrNetwork(m){
 const ids=m.ids, parent=new Map(ids.map(id=>[id,id])),degrees=new Map(ids.map(id=>[id,new Set()]));
 const root=id=>{let x=id;while(parent.get(x)!==x)x=parent.get(x);return x};
 const join=(a,b)=>{const pa=root(a),pb=root(b);if(pa!==pb)parent.set(pb,pa)};
 for(const p of m.stats.pairs.values()){
  if(!parent.has(p.a)||!parent.has(p.b)||p.n<=0)continue;
  join(p.a,p.b);degrees.get(p.a).add(p.b);degrees.get(p.b).add(p.a);
 }
 const groups=new Map();
 for(const id of ids){
  const p=root(id);if(!groups.has(p))groups.set(p,[]);groups.get(p).push(id);
 }
 return {components:[...groups.values()].sort((a,b)=>b.length-a.length),
  degree:new Map(ids.map(id=>[id,degrees.get(id).size]))};
}
function rrQuantile(sorted,q){
 if(!sorted.length)return 0;
 return sorted[Math.min(sorted.length-1,Math.floor((sorted.length-1)*q))];
}
const rrTargetPairs=8,rrTargetOpponents=5;
function rrProgress(r,m){
 const n=m.ids.length,net=rrNetwork(m),counts=m.stats.counts;
 const compared=m.ids.filter(id=>(counts.get(id)||0)>0).length;
 const depth=m.ids.filter(id=>(counts.get(id)||0)>=rrTargetPairs&&(net.degree.get(id)||0)>=rrTargetOpponents).length;
 const confident=m.ids.filter(id=>(counts.get(id)||0)>0&&(m.uncertainty?.get(id)||10)<.58).length;
 const underCount=m.ids.reduce((sum,id)=>sum+Math.max(0,rrTargetPairs-(counts.get(id)||0)),0);
 const underDegree=m.ids.reduce((sum,id)=>sum+Math.max(0,rrTargetOpponents-(net.degree.get(id)||0)),0);
 const needed=Math.max(Math.ceil((n-compared)/2),Math.ceil(underCount/6),
  Math.ceil(underDegree/6),Math.ceil((net.components.length-1)/2));
 const judged=r.events.filter(e=>Array.isArray(e.groups)&&e.groups.length>0).length;
 let drift=null;
 if(n>=3&&judged>=90&&compared/n>=.92&&net.components.length===1){
  const recent=40,oldEvents=r.events.slice(0,Math.max(0,r.events.length-recent));
  if(oldEvents.some(e=>Array.isArray(e.groups)&&e.groups.length)){
   const earlier=rrModel({...r,events:oldEvents,baselineIds:r.baselineIds.slice()});
   const positions=new Map(earlier.order.map((id,i)=>[id,i]));
   const change=m.order.map((id,i)=>Math.abs(i-positions.get(id))).sort((a,b)=>a-b);
   drift={window:Math.min(recent,r.events.length),median:rrQuantile(change,.5),
    p90:rrQuantile(change,.9)};
  }
 }
 const fullyCompared=compared===n;
 const connected=net.components.length===1;
 let stage='一巡中',detail='まず全作品に比較結果をつなぎます。';
 if(fullyCompared&&!connected){stage='比較網を接続中';detail='離れた作品群を横断比較します。'}
 if(fullyCompared&&connected){stage='順位の精度を向上中';detail='比較回数が少ない作品や接戦を補強します。'}
 if(fullyCompared&&connected&&depth>=.8*n&&confident>=.8*n&&!drift){
  stage='変動を測定中';detail='直近の比較による順位変動を測り始めています。';
 }
 if(fullyCompared&&connected&&depth>=.8*n&&confident>=.8*n&&drift){
  const moderate=drift.median<=Math.max(3,Math.round(n*.025))&&drift.p90<=Math.max(9,Math.round(n*.07));
  const tight=drift.median<=Math.max(2,Math.round(n*.012))&&drift.p90<=Math.max(5,Math.round(n*.035));
  stage=tight?'全体は安定傾向':moderate?'安定しつつある':'まだ順位が動く';
  detail=tight?'大きな順位変動は減りました。近い作品の前後関係にはまだ誤差があります。':
   moderate?'全体像が固まりつつあります。接戦の再比較が有効です。':
   '最近の判断でも順位が大きく動くため、比較を続ける価値があります。';
 }
 // The count/degree lower bound is not a forecast of convergence.
 // Never render it as "10 comparisons remaining" when ranks still move.
 const remaining=null;
 const estimated=compared<n?'全作品を比較中':
   stage==='全体は安定傾向'?'安定傾向を検証中':'必要回数は未確定';
 return {n,compared,depth,confident,components:net.components.length,net,drift,stage,detail,
  judged,remaining,estimated};
}
// Count pair-order reversals only among works judged in BOTH snapshots.
function rrDelta(before,after){
 const old=before.order.slice(0,before.seenCount),now=after.order.slice(0,after.seenCount);
 const oldSet=new Set(old),commonNow=now.filter(id=>oldSet.has(id));
 const pos=new Map(commonNow.map((id,i)=>[id,i]));
 const commonOld=old.filter(id=>pos.has(id)),shift=[],numbers=[];
 commonOld.forEach((id,i)=>{const to=pos.get(id);shift.push(Math.abs(to-i));numbers.push(to)});
 const k=commonOld.length,ordered=shift.slice().sort((a,b)=>a-b);
 const bit=new Uint32Array(k+2);
 const prefix=i=>{let sum=0;while(i){sum+=bit[i];i-=i&-i;}return sum};
 let swaps=0;
 numbers.forEach((v,i)=>{swaps+=i-prefix(v+1);for(let j=v+1;j<bit.length;j+=j&-j)bit[j]++});
 return {version:1,shared:k,newCompared:now.length-k,seenAfter:now.length,
  changed:shift.filter(x=>x>0).length,median:ordered.length?rrQuantile(ordered,.5):0,
  p90:ordered.length?rrQuantile(ordered,.9):0,
  max:ordered.length?ordered[ordered.length-1]:0,inversions:swaps};
}
// Positions refer to the provisional order among ALREADY compared works.
// For an unranked work there is no meaningful "before" position.
function rrTriadPositions(before,after,shownIds){
 const beforePos=new Map(before.order.slice(0,before.seenCount).map((id,i)=>[id,i+1]));
 const afterPos=new Map(after.order.slice(0,after.seenCount).map((id,i)=>[id,i+1]));
 return (shownIds||[]).slice(0,3).filter(id=>after.ids.includes(id)).map(id=>({
  id,before:beforePos.get(id)??null,after:afterPos.get(id)??null,
  beforeCount:before.seenCount,afterCount:after.seenCount
 }));
}
function rrTriadPositionsHtml(event,compact=false){
 const info=event?.triadPositions;
 if(!Array.isArray(info)||!info.length)return compact?
   '<div class="rr-triad-unrecorded">3作品の個別順位は未集計</div>':
   '<div class="rr-triad-unrecorded">この回の3作品の変動は未集計です。比較ログの「過去の比較も集計」から計算できます。</div>';
 const rows=info.map(x=>{
  const first=x.before==null?'未判定':x.before+'位';
  const last=x.after==null?'未判定':x.after+'位';
  const diff=x.before!=null&&x.after!=null?x.before-x.after:null;
  const suffix=diff===null?'新規':diff>0?'↑'+diff:diff<0?'↓'+(-diff):'±0';
  return '<div class="rr-triad-pos-row"><span>'+rrTitleHtml(x.id)+'</span>'+
   '<b>'+first+' → '+last+'</b><small class="'+(diff>0?'rr-triad-rise':diff<0?'rr-triad-fall':'')+'">'+suffix+'</small></div>';
 }).join('');
 return '<div class="rr-triad-moves">'+
  (compact?'<strong>この3作品の順位</strong>':'<strong>前回比較した3作品の暫定順位</strong>')+
  '<div class="rr-triad-pos-list">'+rows+'</div>'+
  (compact?'':'<small>比較済み作品内の暫定順位。未比較作品は含みません。</small>')+
  '</div>';
}
function rrDeltaText(d){
 if(!d)return '順位変動の記録なし';
 if(!d.shared)return '比較済みの共通作品なし・新規'+d.newCompared+'本';
 return (d.changed?'既比較'+d.changed+'本変動、最大'+d.max+'位':'既比較の順位変動なし')+
  '／上下逆転'+d.inversions+'組'+(d.newCompared?'／新規'+d.newCompared+'本':'');
}
function rrDeltaSummary(r){
 const last=r.events[r.events.length-1],recent=r.events.filter(e=>e.rankDelta?.version===1&&
   Array.isArray(e.groups)&&e.groups.length&&e.rankDelta.shared>=2).slice(-20);
 const vals=recent.map(e=>e.rankDelta.inversions).sort((a,b)=>a-b);
 return {last:last?.rankDelta||null,n:recent.length,
  changed:recent.filter(e=>e.rankDelta.inversions>0).length,
  median:rrQuantile(vals,.5)};
}
function rrDeltaHtml(r,detail=false){
 const d=rrDeltaSummary(r),v=d.last;
 const primary=v?
   '<strong>前回：'+esc(rrDeltaText(v))+'</strong><span>共通'+v.shared+
   '本・変動中央値'+v.median+'位／90%点'+v.p90+'位</span>':
   '<strong>次の比較から順位の動きを毎回記録</strong>';
 const trend=d.n?'直近'+d.n+'回中、上下逆転あり'+d.changed+
   '回／逆転数の中央値'+d.median+'組':'今後、直近20回の変動傾向も表示します';
 return '<div class="rr-delta-summary">'+primary+'<small>'+esc(trend)+'</small>'+
 (detail?'<small>新規作品の追加で番号がずれただけの変化は除き、以前から比較済みの作品同士の入れ替わりを計測します。共通作品が少ない段階では「変動なし」でも安定を意味しません。</small>':'')+
 '</div>';
}
function rrDeltaTrendHtml(r){
 const rows=r.events.filter(e=>e.rankDelta?.version===1&&
  Array.isArray(e.groups)&&e.groups.length&&e.rankDelta.shared>=10).slice(-30);
 if(rows.length<2)return '<p class="rr-muted">比較済みの共通作品が10本以上ある回から、変動率の推移グラフを表示します。</p>';
 const rates=rows.map(e=>100*e.rankDelta.inversions/
    Math.max(1,e.rankDelta.shared*(e.rankDelta.shared-1)/2));
 const max=Math.max(.3,...rates),mid=Math.floor(rates.length/2);
 const avg=v=>v.reduce((s,x)=>s+x,0)/Math.max(1,v.length);
 const earlier=avg(rates.slice(0,mid)),later=avg(rates.slice(mid));
 const trend=rates.length<10?'集計中':later<earlier*.75?'変動が減少傾向':
  later>earlier*1.25?'変動が増加傾向':'変動はおおむね横ばい';
 const bars=rates.map((v,i)=>'<div style="height:'+
   Math.max(4,Math.round((v/max)*100))+'%" title="#'+
   (r.events.indexOf(rows[i])+1)+' · 逆転率 '+v.toFixed(2)+'%"></div>').join('');
 return '<div class="rr-delta-trend"><strong>各回の順位逆転率（直近'+rates.length+'回）</strong>'+
  '<div class="rr-delta-bars" aria-label="各比較の順位逆転率の棒グラフ">'+bars+'</div>'+
  '<div class="rr-delta-axis"><span>古い回</span><span>新しい回</span></div>'+
  '<small>'+trend+' · 前半平均 '+earlier.toFixed(2)+'% → 後半平均 '+
    later.toFixed(2)+'%</small>'+
  '<small>共通作品の組み合わせのうち、順序が逆転した割合。比較範囲が十分に広がるまでは収束の証拠になりません。</small></div>';
}
let rrHistoryReplayToken=0;
async function rrBackfillHistory(){
 const r=rrState(),events=r.events,total=events.length;
 const btn=document.getElementById('rrBackfill'),status=document.getElementById('rrBackfillStatus');
 if(btn)btn.disabled=true;
 if(!total){if(status)status.textContent='比較履歴なし';return}
 const token=++rrHistoryReplayToken,copy={...r,events:[],baselineIds:r.baselineIds.slice()};
 let prev=rrModel(copy);
 for(let i=0;i<total;i++){
  if(token!==rrHistoryReplayToken||r.events!==events||events.length!==total){
   if(status)status.textContent='比較履歴が変更されたため計測を中断しました。';
   return;
  }
  copy.events=events.slice(0,i+1);
  const after=rrModel(copy);
  events[i].rankDelta=rrDelta(prev,after);
  events[i].triadPositions=rrTriadPositions(prev,after,events[i].displayIds||events[i].ids);
  prev=after;
  if(i%3===2||i===total-1){
   if(status)status.textContent='順位変動を計算中 '+(i+1)+' / '+total+'回';
   await new Promise(resolve=>setTimeout(resolve,0));
  }
 }
 save();if(rrLogOpen&&rrLogTab==='history')rrRender();
}
// A "fixed" position here means fixed by all currently accepted direct
// preferences and their transitive consequences, among compared titles ONLY.
// It is NOT a forecast or a statistical guarantee about untested movies.
function rrOrderBounds(m){
 const ids=m.order.slice(0,m.seenCount),n=ids.length;
 const reach=m.replay?.reach,idx=m.replay?.reachIndex;
 const result={n,exact:0,within10:0,within25:0,within50:0,
  comparable:0,totalPairs:n*(n-1)/2,top50:0,top150:0,top250:0};
 if(!reach||!idx||!n)return result;
 const has=(a,b)=>{
  const i=idx.get(a),j=idx.get(b);
  return i!==undefined&&j!==undefined&&
   !!(reach[i][j>>>5]&(1<<(j&31)));
 };
 for(const id of ids){
  let ahead=0,behind=0;
  for(const other of ids){
   if(other===id)continue;
   if(has(other,id))ahead++;
   if(has(id,other))behind++;
  }
  const low=ahead+1,high=n-behind,width=high-low;
  result.comparable+=behind;
  if(width===0)result.exact++;
  if(width<=10)result.within10++;
  if(width<=25)result.within25++;
  if(width<=50)result.within50++;
  if(n>=50&&high<=50)result.top50++;
  if(n>=150&&high<=150)result.top150++;
  if(n>=250&&high<=250)result.top250++;
 }
 return result;
}
function rrFixednessHtml(m){
 const d=rrOrderBounds(m),pct=d.totalPairs?
  (100*d.comparable/d.totalPairs).toFixed(1):'0.0';
 return '<div class="rr-fixedness"><h3>今の比較だけで、どこまで順位が定まった？</h3>'+
  '<p class="rr-muted">A＞B、B＞CならA＞Cと仮定し、過去の採用中の勝敗をたどって計算した目安です。'+
  '未比較作品は含まれず、「将来も順位が動かない」という意味ではありません。</p>'+
  '<div class="rr-fixedness-stats">'+
  '<div><strong>'+d.exact+'本</strong><small>順位が1つに決まる</small></div>'+
  '<div><strong>'+d.within10+'本</strong><small>順位の可能幅が10位以内</small></div>'+
  '<div><strong>'+d.within25+'本</strong><small>順位の可能幅が25位以内</small></div>'+
  '<div><strong>'+d.within50+'本</strong><small>順位の可能幅が50位以内</small></div>'+
  '</div>'+
  '<p class="rr-muted">比較済み '+d.n+'本の中で前後関係がつながったペア '+d.comparable+
  '/'+d.totalPairs+'組（'+pct+'%）。'+
  (d.n>=50?'トップ50入りが比較記録上決まる作品 '+d.top50+'本。':'')+
  (d.n>=150?' トップ150入り '+d.top150+'本。':'')+
  (d.n>=250?' トップ250入り '+d.top250+'本。':'')+
  '</p><p class="rr-muted">比較していない作品が将来上位に入る可能性や、判断自体の見直しはこの指標に含みません。</p></div>';
}
function rrProgressHtml(p){
 const pct=p.n?Math.round(100*p.compared/p.n):0,
  deep=p.n?Math.round(100*p.depth/p.n):0;
 return '<div class="rr-progress-intro"><strong>'+esc(p.stage)+'</strong><span>'+esc(p.estimated)+'</span></div>'+
  '<div class="rr-progress-meter"><span style="width:'+pct+'%"></span></div>'+
  '<div class="rr-progress-sublabel">比較済み '+p.compared+' / '+p.n+
  '本 · 比較が十分な作品 '+p.depth+'本</div>';
}
function rrProgressDetail(p,r){
 const m=rrModel(r),d=rrOrderBounds(m),triads=r.events.filter(e=>e.groups&&e.ids?.length===3).length,
  pairs=r.events.filter(e=>e.groups&&e.ids?.length===2).length;
 return '<div class="rr-drawer-inner rr-progress-details"><h3>どこまで固まった？</h3>'+
  '<p class="rr-muted">この端末の最新の比較履歴から集計しています。</p>'+
  '<div class="rr-progress-figures">'+
   '<div><strong>'+p.compared+' / '+p.n+'</strong><small>比較済みの作品</small></div>'+
   '<div><strong>'+d.exact+'本</strong><small>採用中の勝敗から順位が1つに決まる</small></div>'+
   '<div><strong>'+d.within10+'本</strong><small>順位の可能範囲の幅が10位以内</small></div>'+
   '<div><strong>'+d.within25+'本</strong><small>順位の可能範囲の幅が25位以内</small></div></div>'+
  '<p class="rr-muted">比較済み '+d.n+'作品の中での範囲。未比較作品の追加や判断の見直しで変わります。'+
  '三段論法でつながる前後関係も含み、「将来も変わらない」という保証ではありません。</p>'+
  '<section class="rr-status-card"><h3>最近の動き</h3><strong>'+esc(p.stage)+'</strong><p>'+esc(p.detail)+'</p>'+
  (p.drift?'<p>直近'+p.drift.window+'回での変動：中央値 '+p.drift.median+'位、9割の作品は '+p.drift.p90+'位以内。</p>':
   '<p>全体の変動を判定するには、比較がほぼ全作品につながる必要があります。</p>')+'</section>'+
  '<section class="rr-status-card"><h3>あと何回で安定する？</h3>'+
  '<p>確定回数は予測できません。相手の選び方・接戦・判断の変化で大きく変わります。</p>'+
  '<p>全体の傾向が動きにくくなることと、1位刻みで全部決まることは別です。上の「可能範囲」と最近の変動を合わせて確認してください。</p>'+
  '<p class="rr-muted">参考試算：400作品をゼロから今の方法で比較し、回答が常に一貫する2パターンでは、累計1,600回で9割が仮定した正しい順位の±9位以内。'+
  'ただし3,000回でも、比較記録だけで順位が1つに決まったのは54〜57本でした。現在の残り回数の予測ではありません。</p>'+
  '<p class="rr-muted">現在：3作品の比較 '+triads+'回、2作品の比較 '+pairs+'回。2作品比較1回と3作品比較1回は、情報量が異なります。</p></section>'+
  '<details class="rr-optional"><summary>詳しい集計・ジャンル別の進み具合</summary>'+rrGenreProgressHtml(m)+
   '<div class="rr-progress-figures"><div><strong>'+p.depth+' / '+p.n+'</strong><small>8判断・異なる5作品以上との比較</small></div>'+
   '<div><strong>'+p.components+'</strong><small>比較がつながっているグループ数</small></div></div>'+rrDeltaTrendHtml(r)+'</details>'+
  '<button type="button" id="rrExportProgress" class="rr-backfill">比較履歴と集計をJSONで書き出す</button>'+
  '<p class="rr-muted">自動同期が有効なら、新ランキングと比較履歴もGPTから確認できます。このファイルでも分析できます。</p></div>';
}
function rrRankWidths(m){
 const result={},ids=m.order.slice(0,m.seenCount),reach=m.replay?.reach,idx=m.replay?.reachIndex;
 if(!reach||!idx)return result;
 for(const id of ids){let above=0,below=0;const a=idx.get(id);
  for(const other of ids){if(other===id)continue;const b=idx.get(other);
   if(reach[b][a>>>5]&(1<<(a&31)))above++;
   if(reach[a][b>>>5]&(1<<(b&31)))below++;
  }
  result[id]={best:above+1,worst:ids.length-below};
 }
 return result;
}
function rrAnalysisSnapshot(r=rrState(false)){
 if(!r)return null;
 const m=rrModel(r),progress=rrProgress(r,m),bounds=rrOrderBounds(m);
 const genres=rrGenreMap(m.order).tokens;
 return {app:'movie30-rerank-analysis',schema:1,exportedAt:new Date().toISOString(),
  rerankV2:r,summary:{...progress,net:undefined,bounds},rankRanges:rrRankWidths(m),
  films:m.order.map((id,i)=>({id,title:displayTitle(filmById(id)),rank:i<m.seenCount?i+1:null,genres:[...(genres.get(id)||[])]}))};
}
window.__movie30RerankSnapshot=rrAnalysisSnapshot;
function rrExportProgress(){
 download('movie-ranking-progress.json',JSON.stringify(rrAnalysisSnapshot(),null,2),'application/json');
}

function rrTriadSig(ids){return ids.slice().sort().join('|')}
function rrBridgeTriad(r,m,used){
 const ids=m.order.filter(id=>(m.stats.counts.get(id)||0)>0),n=ids.length;
 if(n<9)return null;
 const stats=m.stats,positions=new Map(ids.map((id,i)=>[id,i]));
 const count=id=>stats.counts.get(id)||0;
 const pair=(a,b)=>stats.pairs.get(rrPairKey(a,b))?.n||0;
 // Each event supplies contextual evidence: first among one trio, last among
 // another. Neither outcome fixes absolute rank across different trios.
 const top=new Map(),bottom=new Map();
 const allowed=new Set(ids);
 for(const e of r.events){
  const groups=Array.isArray(e.groups)?e.groups:[];
  if(groups.length<2)continue;
  for(const id of groups[0]||[])if(allowed.has(id))top.set(id,(top.get(id)||0)+1);
  for(const id of groups[groups.length-1]||[])if(allowed.has(id))bottom.set(id,(bottom.get(id)||0)+1);
 }
 const band=Math.max(2,Math.floor(n*.34));
 const high=ids.slice(0,band),low=ids.slice(-band);
 // If someone repeatedly won weak comparisons yet remains low in the model,
 // explicitly pair them with a repeated last-place finisher from high groups.
 const lowCandidates=low.slice().sort((a,b)=>
   (top.get(b)||0)-(top.get(a)||0)||count(a)-count(b)||
   rrHash(a+'|bridge'+r.events.length)-rrHash(b+'|bridge'+r.events.length)).slice(0,24);
 const highCandidates=high.slice().sort((a,b)=>
   (bottom.get(b)||0)-(bottom.get(a)||0)||count(a)-count(b)||
   rrHash(a+'|bridge'+r.events.length)-rrHash(b+'|bridge'+r.events.length)).slice(0,24);
 const unseen=m.order.filter(id=>count(id)===0);
 const center=ids.slice(band,n-band);
 const thirdPool=(unseen.length?unseen:center).slice().sort((a,b)=>
   count(a)-count(b)||
   rrHash(a+'|third'+r.events.length)-rrHash(b+'|third'+r.events.length)).slice(0,18);
 if(!thirdPool.length)thirdPool.push(...ids.slice(Math.floor(n*.4),Math.ceil(n*.6)).slice(0,18));
 let best=null,bestValue=-Infinity;
 for(const a of lowCandidates)for(const b of highCandidates){
  if(a===b)continue;
  const compared=pair(a,b);
  const longGap=(positions.get(a)-positions.get(b))/n;
  const context=(top.get(a)||0)>=2&&(bottom.get(b)||0)>=2;
  const priority=(context?110:0)+Math.min(3,top.get(a)||0)*8+
   Math.min(3,bottom.get(b)||0)*8+
   Math.max(0,10-count(a))+Math.max(0,10-count(b))+
   longGap*12-compared*38;
  for(const c of thirdPool){
   if(c===a||c===b)continue;
   const triple=[a,b,c];
   if(used.has(rrTriadSig(triple)))continue;
   const value=priority+Math.max(0,8-count(c))*.6-
     (pair(a,c)+pair(b,c))*1.5+
     (rrHash(triple.join('|')+'|bridge'+r.events.length)%113)/1000;
   if(value>bestValue){best=triple;bestValue=value}
  }
 }
 return best;
}
// New selector: seven genre-near sessions and three cross-genre
// calibrations per ten completed comparisons. This only changes which
// works appear, never the historical judgements or original scores.
function rrGenreMap(ids){
 const byId=new Map(allFilms().map(f=>[f.id,f])),tokens=new Map(),groups=new Map();
 const fallback={
  'SF':['SF'],'アクション':['アクション'],'ドラマ':['ドラマ'],
  'コメディ':['コメディ'],'サスペンス、ミステリー':['サスペンス','ミステリー'],
  'スリラー、ホラー':['スリラー','ホラー'],
  'マフィア、クライム':['クライム'],'恋愛、ミュージカル':['恋愛','ミュージカル'],
  '戦争、歴史':['戦争','歴史'],'ファンタジー、アドベンチャー':['ファンタジー','アドベンチャー'],
  'ほかアニメ':['アニメ'],'スタジオジブリ系作品':['アニメ'],
  'ピクサー・ディズニー作品':['アニメ'],'コナン映画':['アニメ','ミステリー'],
  'MCU作品':['アクション','SF'],'スパイダーマン作品':['アクション','SF'],
  'スターウォーズシリーズ':['SF','ファンタジー'],
  'ハリーポッター シリーズ':['ファンタジー','アドベンチャー']
 };
 for(const id of ids){
  const f=byId.get(id),fromState=state.genreOverrides?.[id],category=f?filmCategory(f):'';
  const labels=[...new Set((Array.isArray(fromState)&&fromState.length?
    fromState:fallback[category]||[...['SF','アクション','ドラマ','コメディ','サスペンス','ミステリー','ホラー','アニメ','ファンタジー','恋愛','戦争','歴史','クライム'].filter(x=>x===category)])
    .map(x=>String(x||'').trim()).filter(Boolean))];
  tokens.set(id,new Set(labels));
  for(const label of labels){
   if(!groups.has(label))groups.set(label,[]);
   groups.get(label).push(id);
  }
 }
 return {tokens,groups};
}
function rrGenreChoice(r,m,used,kind='near'){
 const ids=m.order,n=ids.length;if(n<3)return null;
 const {tokens,groups}=rrGenreMap(ids),stats=m.stats,position=new Map(ids.map((id,i)=>[id,i]));
 const counter=r.events.length+r.skips.length,counts=stats.counts;
 const newest=r.events.slice(-45),lastSeen=new Map(),recent=new Map();
 newest.forEach((e,i)=>{
  for(const id of new Set(e.displayIds||e.ids||[])){
   lastSeen.set(id,newest.length-1-i);
   recent.set(id,(recent.get(id)||0)+1);
  }
 });
 const degree=new Map(ids.map(id=>[id,new Set()]));
 for(const p of stats.pairs.values()){
  if(degree.has(p.a)&&degree.has(p.b)){
   degree.get(p.a).add(p.b);degree.get(p.b).add(p.a);
  }
 }
 const count=id=>counts.get(id)||0;
 const pair=(a,b)=>stats.pairs.get(rrPairKey(a,b))?.n||0;
 const profile=id=>tokens.get(id)||new Set();
 const affinity=(a,b)=>{
  const aa=profile(a),bb=profile(b);
  let hit=0;for(const g of aa)if(bb.has(g))hit++;
  return hit;
 };
 const priority=id=>{
  const observations=count(id),peers=degree.get(id)?.size||0;
  const u=m.uncertainty.get(id)||1;
  const age=lastSeen.has(id)?lastSeen.get(id):9999;
  const recentPenalty=(recent.get(id)||0)*17+(age<12?180:age<20?35:0);
  // Gentle extra attention to the provisional top 150, without
  // starving 151-250 or films further down the rankings.
  const p=position.get(id)??n;
  const upperBonus=m.seenCount>=120&&p<m.seenCount?
    (p<50?5:p<150?3.5:p<250?1:0):0;
  return Math.max(0,18-observations)*2.2+Math.max(0,10-peers)*3.5+
    Math.min(2.5,u)*10+upperBonus-recentPenalty;
 };
 const fresh=ids.filter(id=>!lastSeen.has(id)||lastSeen.get(id)>=12);
 const pool=(fresh.length>=3?fresh:ids).slice();
 if(pool.length<3)return null;
 const eligible=new Set(pool),strength=new Map(pool.map(id=>[id,priority(id)]));
 const rank=id=>strength.get(id)||0;
 const chooseTop=(items,max,extra=0)=>items.slice().sort((a,b)=>
   (rank(b)+extra*(rrHash(b+'|'+counter)%997)/997)-
   (rank(a)+extra*(rrHash(a+'|'+counter)%997)/997)||
   rrHash(a+'|choice'+counter)-rrHash(b+'|choice'+counter)).slice(0,max);
 const normGap=(a,b)=>{
  const v=Math.abs(m.score.get(a)-m.score.get(b));
  const u=Math.sqrt((m.uncertainty.get(a)||1)**2+(m.uncertainty.get(b)||1)**2);
  return v/Math.max(.1,u);
 };
 const matchValue=(a,b)=>10/(1+Math.pow(normGap(a,b),2))-pair(a,b)*14+
   Math.max(0,8-count(b))*1.1+
   (rrHash(a+'|'+b+'|'+counter)%251)/1000;
 const novel=t=>t.length===3&&new Set(t).size===3&&!used.has(rrTriadSig(t));
 let winner=null,best=-Infinity;
 if(kind==='near'){
  // All three share at least one explicit genre. Genre overlap is a soft
  // grouping, NOT a permanent rank partition.
  for(const [genre,members] of groups){
   const within=members.filter(id=>eligible.has(id));
   if(within.length<3)continue;
   const focuses=chooseTop(within,4,1.2);
   for(const a of focuses){
    const peers=within.filter(id=>id!==a).sort((b,c)=>
      (rank(c)*.7+matchValue(a,c))-(rank(b)*.7+matchValue(a,b))).slice(0,7);
    for(let i=0;i<peers.length;i++)for(let j=i+1;j<peers.length;j++){
     const b=peers[i],c=peers[j],triad=[a,b,c];
     if(!novel(triad))continue;
     const quality=rank(a)+rank(b)+rank(c)+
       matchValue(a,b)+matchValue(a,c)+matchValue(b,c)+
       (rrHash(genre+'|'+counter)%1000)/1000;
     if(quality>best){winner=triad;best=quality}
    }
   }
  }
 }else{
  // Select across different genres and different provisional rank bands.
  // Unlike the old bridge rule, recently used works cannot dominate every
  // fifth session; the last 12 appearances are a hard cooldown.
  // Prune to a broad but bounded high-utility pool so a 440-work
  // catalogue stays responsive on a mobile browser.
  const candidatesBase=chooseTop(pool,Math.min(96,pool.length),2);
  const focus=candidatesBase.slice(0,Math.min(18,candidatesBase.length));
  for(const a of focus){
   const candidates=candidatesBase.filter(b=>b!==a).sort((b,c)=>{
    const val=id=>rank(id)+matchValue(a,id)*1.2-
      affinity(a,id)*16+Math.min(.65,Math.abs(position.get(a)-position.get(id))/n)*12;
    return val(c)-val(b);
   }).slice(0,16);
   for(const b of candidates){
    if(affinity(a,b)>0&&profile(a).size&&profile(b).size)continue;
    const next=candidatesBase.filter(c=>c!==a&&c!==b).sort((c,d)=>{
     const val=id=>rank(id)*.75+matchValue(id,a)+matchValue(id,b)-
       (affinity(id,a)+affinity(id,b))*12;
     return val(d)-val(c);
    }).slice(0,7);
    for(const c of next){
     const triad=[a,b,c];if(!novel(triad))continue;
     const diversity=affinity(a,c)+affinity(b,c)+affinity(a,b);
     const range=Math.max(...triad.map(id=>position.get(id)))-
       Math.min(...triad.map(id=>position.get(id)));
     const quality=rank(a)+rank(b)+rank(c)+
       matchValue(a,b)+matchValue(a,c)+matchValue(b,c)+
       Math.min(50,range/n*35)-diversity*15;
     if(quality>best){winner=triad;best=quality}
    }
   }
  }
 }
 return winner;
}
function rrGenreProgressHtml(m){
 const {groups}=rrGenreMap(m.ids),pairs=[...m.stats.pairs.values()];
 const data=[];
 for(const [name,members] of groups){
  if(members.length<7)continue;
  const memberSet=new Set(members),degree=new Map(members.map(id=>[id,new Set()]));
  for(const p of pairs){
   if(!memberSet.has(p.a)||!memberSet.has(p.b))continue;
   degree.get(p.a).add(p.b);degree.get(p.b).add(p.a);
  }
  const compared=members.filter(id=>(m.stats.counts.get(id)||0)>0).length;
  const connected=members.filter(id=>(degree.get(id)?.size||0)>=4).length;
  const average=members.reduce((sum,id)=>sum+(degree.get(id)?.size||0),0)/members.length;
  data.push({name,total:members.length,compared,connected,average});
 }
 data.sort((a,b)=>b.total-a.total);
 if(!data.length)return '';
 return '<div class="rr-genre-progress"><h3>ジャンル別の比較状況</h3>'+
  '<p class="rr-muted">同じジャンルの相手を何本比較したかの集計です。順位が確定した本数ではありません。複数ジャンルに属する作品は重複して数えます。</p>'+
  data.slice(0,15).map(row=>
    '<div class="rr-genre-row"><strong>'+esc(row.name)+'</strong>'+
    '<span>登場済み '+row.compared+'/'+row.total+'本 · 同系統の相手 平均'+
     row.average.toFixed(1)+'本 · 相手4本以上 '+row.connected+'本</span></div>'
  ).join('')+'</div>';
}
function rrScopeLabel(ids){
 const map=rrGenreMap(ids),items=ids.map(id=>map.tokens.get(id)||new Set());
 const common=[...items[0]||[]].filter(g=>items.slice(1).every(set=>set.has(g)));
 return common.length?'同系統を比較 · '+common.slice(0,2).join('・'):'ジャンルを横断して比較';
}
// An occasional audit of INDIRECT (transitively inferred) precedence.
// Unlike ordinary nearby-pair picks, the audited pair has never been
// directly compared, but its current A>B order depends on a chain of other
// comparisons. This lets low-ranked titles challenge a possibly mistaken
// chain instead of being trapped below it.
//
// Returns null if there is no safe, fresh, informative trio to recheck.
// Audits a surprising lower-ranked winner against untested middle anchors.
// Rank leaps must be checked against films ACTUALLY crossed in the prior
// display, not just the original high/low opponent. This adds 1-3 checks
// for each large promotion/demotion, stored with its source event.
function rrBuildJumpChecks(before,after,e){
 if(e.ambiguous||e.kind==='cycle-review'||e.jumpAuditOf||!e.groups||
    before.seenCount<18)return [];
 const old=before.order.slice(0,before.seenCount);
 const now=after.order.slice(0,after.seenCount);
 const earlier=new Map(old.map((id,i)=>[id,i]));
 const later=new Map(now.map((id,i)=>[id,i]));
 const threshold=Math.max(12,Math.ceil(before.seenCount*.045));
 const changes=(e.displayIds||e.ids||[]).map(id=>({
  id,from:earlier.get(id),to:later.get(id)
 })).filter(x=>x.from!=null&&x.to!=null&&
   Math.abs(x.from-x.to)>=threshold)
 .sort((a,b)=>Math.abs(b.from-b.to)-Math.abs(a.from-a.to));
 const checked=new Set(),checks=[];
 for(const {id,from,to} of changes.slice(0,2)){
  const crossed=old.slice(Math.min(from,to)+1,Math.max(from,to))
   .filter(x=>x!==id&&later.has(x)&&
    !after.stats.pairs.has(rrPairKey(id,x)));
  if(crossed.length<2)continue;
  const delta=Math.abs(from-to);
  const targets=delta>=75?[.2,.5,.8]:delta>=35?[.3,.7]:[.5];
  for(const q of targets){
   const target=from+(to-from)*q;
   const options=crossed.slice().sort((a,b)=>{
    const dist=x=>Math.abs(earlier.get(x)-target)+
     (after.stats.counts.get(x)||0)*.1;
    return dist(a)-dist(b)||rrHash(a+'|mid')-rrHash(b+'|mid');
   }).slice(0,16);
   let best=null,bestVal=Infinity;
   for(const a of options)for(const b of options){
    if(a===b)continue;
    const triad=[id,a,b],sig=rrTriadSig(triad);
    if(checked.has(sig)||sig===rrTriadSig(e.displayIds||e.ids||[]))continue;
    const val=Math.abs(earlier.get(a)-target)+
     .7*Math.abs(earlier.get(b)-target)+
     (after.stats.pairs.get(rrPairKey(a,b))?.n||0)*4-
     Math.min(14,Math.abs(earlier.get(a)-earlier.get(b)))*.13;
    if(val<bestVal){bestVal=val;best=triad}
   }
   if(best){
    checked.add(rrTriadSig(best));
    checks.push({ids:best,source:e.id,focus:id,from:from+1,
     to:to+1,direction:to<from?'up':'down'});
   }
  }
 }
 return checks.slice(0,4);
}
// A checkpoint disappears naturally when its trio was answered/skipped or
// when its source comparison was undone. Tasks persist in saved event history.
function rrPendingJumpAudit(r,shown=null,used=null){
 const events=r.events||[];
 for(let i=events.length-1;i>=Math.max(0,events.length-24);i--){
  const e=events[i];
  for(const check of (e.jumpChecks||[])){
   if(!Array.isArray(check.ids)||check.ids.length!==3)continue;
   const sig=rrTriadSig(check.ids);
   if(shown&&rrTriadSig(shown)!==sig)continue;
   if(used?.has(sig)||(r.skips||[]).includes(sig))continue;
   if(events.slice(i+1).some(x=>rrTriadSig(x.displayIds||x.ids||[])===sig))continue;
   return check;
  }
 }
 return null;
}
function rrSurpriseAuditTriad(r,m,used){
 const ev=r.events[r.events.length-1],ps=ev?.triadPositions;
 if(!ev?.groups||!Array.isArray(ps)||ps.length!==3||m.seenCount<24)return null;
 const old=new Map(ps.filter(p=>p.before!=null).map(p=>[p.id,p.before]));
 const seen=m.order.slice(0,m.seenCount),pos=new Map(seen.map((id,i)=>[id,i]));
 const gap=Math.max(9,Math.ceil(seen.length*.15)),pair=(a,b)=>m.stats.pairs.has(rrPairKey(a,b));
 for(let i=0;i<ev.groups.length;i++)for(let j=i+1;j<ev.groups.length;j++)
  for(const a of ev.groups[i])for(const b of ev.groups[j]){
   if(old.get(a)==null||old.get(b)==null||old.get(a)-old.get(b)<gap)continue;
   const between=seen.filter(id=>id!==a&&id!==b&&!pair(a,id)&&
    pos.get(id)>Math.min(old.get(a),old.get(b))-2&&
    pos.get(id)<Math.max(old.get(a),old.get(b)));
   const target=(old.get(a)+old.get(b))/2;
   between.sort((x,y)=>Math.abs(pos.get(x)-target)-Math.abs(pos.get(y)-target));
   for(const mid of between.slice(0,12))for(const upper of between.slice(0,12)){
    if(mid===upper||pos.get(upper)>=pos.get(mid)||pair(mid,upper))continue;
    const triad=[a,upper,mid];
    if(!used.has(rrTriadSig(triad)))return triad;
   }
  }
 return null;
}
// Proactively challenge high-ranked films with under-tested middle films.
// No original rank, score or star is read to select these matchups.
function rrSleeperAuditTriad(r,m,used){
 const seen=m.order.slice(0,m.seenCount),n=seen.length;
 if(n<24)return null;
 const count=id=>m.stats.counts.get(id)||0;
 const rec=new Set();
 for(const e of r.events.slice(-8))for(const id of (e.displayIds||e.ids||[]))rec.add(id);
 const pool=seen.filter(id=>!rec.has(id)),pos=new Map(seen.map((id,i)=>[id,i]));
 const upper=pool.filter(id=>pos.get(id)<n*.32&&count(id)>=2);
 const lower=pool.filter(id=>pos.get(id)>n*.37&&pos.get(id)<n*.94);
 if(!upper.length||!lower.length)return null;
 const wins=new Map(seen.map(id=>[id,0]));
 for(const p of m.stats.pairs.values()){
  if(p.sum>0)wins.set(p.a,(wins.get(p.a)||0)+1);
  if(p.sum<0)wins.set(p.b,(wins.get(p.b)||0)+1);
 }
 lower.sort((a,b)=>(wins.get(b)||0)*8+Math.max(0,12-count(b))*2-
   (wins.get(a)||0)*8-Math.max(0,12-count(a))*2);
 upper.sort((a,b)=>count(b)-count(a));
 const compared=(a,b)=>m.stats.pairs.has(rrPairKey(a,b));
 for(const low of lower.slice(0,24))for(const high of upper.slice(0,24)){
  if(pos.get(low)-pos.get(high)<Math.max(8,n*.16)||compared(low,high))continue;
  const target=(pos.get(low)+pos.get(high))/2;
  const middle=pool.filter(id=>id!==low&&id!==high&&!compared(low,id))
   .sort((a,b)=>Math.abs(pos.get(a)-target)-Math.abs(pos.get(b)-target));
  for(const mid of middle.slice(0,12)){
   const trio=[low,high,mid];
   if(!used.has(rrTriadSig(trio)))return trio;
  }
 }
 return null;
}
// Target the provisional upper 150 slightly more often, and give 151-250
// candidates genuine top-50 tests. No old rank/score is used here.
function rrUpperBandTriad(r,m,used,kind='top'){
 const seen=m.order.slice(0,m.seenCount),n=seen.length;
 if(n<120||(kind==='challenge'&&n<170))return null;
 const step=r.events.length+(r.skips||[]).length;
 const recent=new Set();
 for(const e of r.events.slice(-8))
  for(const id of (e.displayIds||e.ids||[]))recent.add(id);
 const count=id=>m.stats.counts.get(id)||0;
 const pair=(a,b)=>m.stats.pairs.get(rrPairKey(a,b))?.n||0;
 const rank=new Map(seen.map((id,i)=>[id,i]));
 const pool=(lo,hi)=>seen.slice(lo,Math.min(hi,n)).filter(id=>!recent.has(id));
 const a=kind==='challenge'?pool(150,250):pool(0,50);
 const b=kind==='challenge'?pool(0,50):pool(50,150);
 const c=kind==='challenge'?pool(50,150):(step%2?pool(50,150):pool(0,50));
 if(!a.length||!b.length||!c.length)return null;
 const merit=id=>Math.max(0,13-count(id))*2+
   Math.min(2.2,m.uncertainty.get(id)||1)*7+
   (rrHash(id+'|upper-focus|'+step)%701)/701;
 const choices=items=>items.slice().sort((x,y)=>merit(y)-merit(x)).slice(0,13);
 const aa=choices(a),bb=choices(b),cc=choices(c);
 const inf=(x,y)=>{
  const gap=Math.abs((m.score.get(x)||0)-(m.score.get(y)||0));
  const u=Math.sqrt((m.uncertainty.get(x)||1)**2+
   (m.uncertainty.get(y)||1)**2);
  return 8/(1+(gap/Math.max(.1,u))**2);
 };
 let best=null,bestValue=-Infinity;
 for(const first of aa)for(const second of bb)for(const third of cc){
  if(new Set([first,second,third]).size!==3)continue;
  const trio=[first,second,third];
  if(used.has(rrTriadSig(trio)))continue;
  const overlap=pair(first,second)+pair(first,third)+pair(second,third);
  const value=merit(first)+merit(second)+merit(third)-
   16*overlap+inf(first,second)+inf(first,third)+inf(second,third)+
   (kind==='challenge'?Math.min(12,(rank.get(first)-rank.get(second))/18):0);
  if(value>bestValue){best=trio;bestValue=value}
 }
 return best;
}
function rrIndirectAuditTriad(r,m,used){
 const ids=m.order,n=ids.length,counts=m.stats.counts;
 const graph=m.replay,reach=graph?.reach,indices=graph?.reachIndex;
 if(!reach||!indices||n<10)return null;
 const position=new Map(ids.map((id,i)=>[id,i]));
 const recent=new Set();
 for(const e of r.events.slice(-18))for(const id of (e.displayIds||e.ids||[]))recent.add(id);
 const eligible=ids.filter(id=>(counts.get(id)||0)>0&&!recent.has(id));
 if(eligible.length<3)return null;
 const count=id=>counts.get(id)||0;
 const compared=(a,b)=>!!(m.stats.pairs.get(rrPairKey(a,b))?.n);
 const implied=(a,b)=>{
  const i=indices.get(a),j=indices.get(b);
  return i!==undefined&&j!==undefined&&
   !!(reach[i][j>>>5]&(1<<(j&31)));
 };
 const minGap=Math.max(8,Math.round(n*.13));
 const seed=r.events.length+(r.skips||[]).length;
 // A tentative low-placed film is interesting when it has few independent
 // observations or the statistical estimate questions the enforced order.
 const options=[];
 for(const lower of eligible){
  const lo=position.get(lower);
  if(lo<Math.floor(n*.42))continue;
  for(const upper of eligible){
   const up=position.get(upper),distance=lo-up;
   if(distance<minGap||compared(upper,lower)||!implied(upper,lower))continue;
   const scoreDisagreement=Math.max(0,
    (m.score.get(lower)||0)-(m.score.get(upper)||0));
   const value=distance/n*28+Math.min(2.5,scoreDisagreement)*17+
    Math.max(0,12-count(lower))*1.2+
    Math.max(0,12-count(upper))*.5+
    Math.min(2,(m.uncertainty.get(lower)||1))*3+
    (rrHash(upper+'|'+lower+'|audit'+seed)%997)/997*3;
   options.push({upper,lower,value});
  }
 }
 options.sort((a,b)=>b.value-a.value);
 // Prefer a fresh third title near the lower-placed work; it provides a
 // genuine calibration rather than repeating a previously solved triple.
 for(const {upper,lower} of options.slice(0,24)){
  const lp=position.get(lower),up=position.get(upper);
  const thirds=eligible.filter(id=>id!==upper&&id!==lower)
   .sort((a,b)=>{
    const value=id=>{
     const p=position.get(id);
     const nearLower=Math.abs(p-lp);
     const nearUpper=Math.abs(p-up);
     return Math.max(0,12-count(id))*2+
      Math.min(32,40/(1+nearLower/Math.max(5,n*.035)))+
      Math.min(14,16/(1+nearUpper/Math.max(5,n*.1)))-
      (compared(id,lower)?13:0)-(compared(id,upper)?9:0)+
      (rrHash(id+'|auditthird'+seed)%997)/997;
    };
    return value(b)-value(a);
   }).slice(0,30);
  for(const third of thirds){
   const triple=[upper,lower,third];
   if(!used.has(rrTriadSig(triple)))return triple;
  }
 }
 return null;
}
function rrComparisonBracket(m,id,rank){
 const reach=m.replay?.reach,index=m.replay?.reachIndex;
 if(!reach||!index)return null;
 const above=(a,b)=>{
  const i=index.get(a),j=index.get(b);
  return !!(reach[i][j>>>5]&(1<<(j&31)));
 };
 const seen=m.order.slice(0,m.seenCount),beaten=seen.filter(other=>above(id,other));
 if(beaten.length<2)return null;
 const lastWinner=seen.filter(other=>above(other,id)).at(-1);
 const start=lastWinner?seen.indexOf(lastWinner)+1:0;
 const end=seen.indexOf(beaten[0])-1;
 if(start>end)return null;
 if(lastWinner){
  const mid=(start+end)/2;
  return {start,end,first:mid,second:mid};
 }
 // When nothing has beaten this title yet, test upward from its provisional
 // position. Use two strengths so a loss can bound the next set of comparisons.
 const ceiling=Math.min(end,rank),step=Math.max(1,Math.ceil((ceiling+1)/6));
 return {start,end,rising:true,first:Math.max(0,ceiling-step),second:Math.max(0,ceiling-2*step)};
}
function rrUnderComparedTriad(m,net,used,counter){
 const {order,stats}=m;
 const count=id=>stats.counts.get(id)||0,opponents=id=>net.degree.get(id)||0;
 const focus=order.filter(id=>
  count(id)<rrTargetPairs||opponents(id)<Math.min(rrTargetOpponents,order.length-1))
  .sort((a,b)=>count(a)-count(b)||opponents(a)-opponents(b)||m.basePos.get(a)-m.basePos.get(b));
 if(!focus.length)return null;
 const positions=new Map(order.map((id,i)=>[id,i]));
 for(const id of focus){
  const rank=stats.counts.get(id)?positions.get(id):Math.floor(m.seenCount/2);
  const pair=other=>stats.pairs.get(rrPairKey(id,other))?.n||0;
  const connected=other=>stats.counts.get(other)>0;
  const bracket=rrComparisonBracket(m,id,rank);
  if(bracket){
   const between=order.slice(bracket.start,bracket.end+1).filter(other=>other!==id&&!pair(other));
   const near=target=>(a,b)=>{
    const pa=positions.get(a),pb=positions.get(b);
    return (bracket.rising?Number(pa>=rank)-Number(pb>=rank):0)||Math.abs(pa-target)-Math.abs(pb-target);
   };
   const firstChoices=between.slice().sort(near(bracket.first));
   const secondChoices=between.slice().sort(near(bracket.second));
   for(const first of firstChoices){
    const second=secondChoices.find(other=>other!==first&&!used.has(rrTriadSig([id,first,other])));
    if(second){
     const trio=[id,first,second],offset=counter%trio.length;
     return trio.slice(offset).concat(trio.slice(0,offset));
    }
   }
  }
  const compare=(a,b)=>pair(a)-pair(b)||Number(connected(b))-Number(connected(a))||
   Math.abs(positions.get(a)-rank)-Math.abs(positions.get(b)-rank);
  const inBracket=other=>bracket&&positions.get(other)>=bracket.start&&positions.get(other)<=bracket.end&&!pair(other);
  const partners=order.filter(other=>other!==id).sort((a,b)=>Number(!!inBracket(b))-Number(!!inBracket(a))||compare(a,b)).slice(0,18);
  for(const first of partners){
   const others=partners.filter(other=>other!==first).sort((a,b)=>pair(a)-pair(b)||
    Number(connected(b))-Number(connected(a))||
    Number((positions.get(a)<rank)===(positions.get(first)<rank))-
    Number((positions.get(b)<rank)===(positions.get(first)<rank))||compare(a,b));
   const second=others.find(other=>!used.has(rrTriadSig([id,first,other])));
   if(second){
    const trio=[id,first,second],offset=counter%trio.length;
    return trio.slice(offset).concat(trio.slice(0,offset));
   }
  }
 }
 return null;
}
function rrChooseTriad(r,mode=r.mode){
 const m=rrModel(r),ids=m.order,n=ids.length;if(n<3)return ids;
 const stats=m.stats,net=rrNetwork(m);
 const used=new Set(r.events.slice(-60).map(e=>rrTriadSig(e.displayIds||e.ids||[]))
   .concat((r.skips||[]).slice(-60)));
 const count=id=>stats.counts.get(id)||0,degree=id=>net.degree.get(id)||0;
 const pair=(a,b)=>stats.pairs.get(rrPairKey(a,b))?.n||0;
 const seen=ids.filter(id=>count(id)>0),unseen=ids.filter(id=>count(id)===0);
 const counter=r.events.length+r.skips.length;
 if(mode==='local'){
  const coverage=rrUnderComparedTriad(m,net,used,counter);
  if(coverage)return coverage;
 }
 // Finish targeted comparisons along a large rise or fall before
 // returning to genre/top-150/global coverage selection.
 if(mode!=='conflict'){
  const checkpoint=rrPendingJumpAudit(r,null,used);
  if(checkpoint&&checkpoint.ids.every(id=>m.ids.includes(id)))
   return checkpoint.ids.slice();
 }
 // Actively test large upsets and potentially under-ranked middle titles.
 if(mode!=='conflict'){
  const surprise=rrSurpriseAuditTriad(r,m,used);
  if(surprise)return surprise;
 }
 if(mode==='local'&&counter%6===3){
  const sleeper=rrSleeperAuditTriad(r,m,used);
  if(sleeper)return sleeper;
 }
 // Every 11th local session offers a rank 151-250 contender a top-50 test.
 // Every 7th local session strengthens ranks 1-150, if enough have been
 // compared for those ranges to be meaningful.
 if(mode==='local'&&counter%11===4){
  const challenger=rrUpperBandTriad(r,m,used,'challenge');
  if(challenger)return challenger;
 }
 if(mode==='local'&&counter%7===2){
  const top=rrUpperBandTriad(r,m,used,'top');
  if(top)return top;
 }
 // One cross-band slot in ten is dedicated to checking an otherwise
 // untested pair whose ordering came from a transitive chain. When no such
 // pair is available, leave the existing selector unchanged.
 if(mode==='local'&&counter%10===8){
  const audit=rrIndirectAuditTriad(r,m,used);
  if(audit)return audit;
 }
 if(mode==='local'||mode==='wide'){
  // 7/10 similar-genre comparisons, 3/10 cross-genre calibration.
  // Explicit wide mode always checks across genres.
  const kind=mode==='wide'||counter%10>=7?'cross':'near';
  const genrePick=rrGenreChoice(r,m,used,kind);
  if(genrePick)return genrePick;
  // If a rare genre has too few unused works, switch strategy rather
  // than repeatedly choosing the same prominent movie.
  const fallback=rrGenreChoice(r,m,used,kind==='near'?'cross':'near');
  if(fallback)return fallback;
 }
 const take=(pool,num,seed)=>{
  const available=pool.slice().sort((a,b)=>count(a)-count(b)||degree(a)-degree(b)||
   rrHash(a+'|'+seed)-rrHash(b+'|'+seed));
  return available.slice(0,num);
 };
 const novel=trio=>trio?.length===3&&new Set(trio).size===3&&!used.has(rrTriadSig(trio));
 if(mode==='conflict'){
  const cycle=stats.cycles.find(c=>novel(c));
  if(cycle)return cycle.slice();
  for(const p of stats.contradictions){
   const third=ids.find(id=>id!==p.a&&id!==p.b&&!pair(id,p.a));
   if(third&&novel([p.a,p.b,third]))return [p.a,p.b,third];
  }
 }
 if(mode==='local'&&unseen.length){
  // Two new films + one already connected anchor whenever possible, so an
  // early film does not end up in a disconnected mini-ranking.
  const isFresh=unseen.slice().sort((a,b)=>rrHash(a+'|'+counter)-rrHash(b+'|'+counter));
  const anchors=seen.slice().sort((a,b)=>count(a)-count(b)||
    rrHash(a+'|anchor'+counter)-rrHash(b+'|anchor'+counter));
  for(let t=0;t<Math.min(28,Math.max(1,isFresh.length));t++){
   const picks=isFresh.slice(t,t+2);
   const chosen=picks.concat(anchors[(counter+t)%Math.max(1,anchors.length)]||[]);
   for(const id of isFresh)if(chosen.length<3&&!chosen.includes(id))chosen.push(id);
   for(const id of ids)if(chosen.length<3&&!chosen.includes(id))chosen.push(id);
   if(novel(chosen))return chosen;
  }
 }
 // Compare across disconnected comparison clusters before fine-tuning ranks.
 if(mode==='local'&&net.components.length>1){
  const groups=net.components.slice().sort((a,b)=>a.length-b.length);
  for(let t=0;t<20;t++){
   const chosen=[];
   for(const g of groups){
    const first=take(g,1,counter+t)[0];
    if(first&&!chosen.includes(first))chosen.push(first);
    if(chosen.length===3)break;
   }
   for(const id of ids)if(chosen.length<3&&!chosen.includes(id))chosen.push(id);
   if(novel(chosen))return chosen;
  }
 }
 if(mode==='wide'){
  const bands=[ids.slice(0,Math.ceil(n/3)),ids.slice(Math.ceil(n/3),Math.ceil(2*n/3)),ids.slice(Math.ceil(2*n/3))];
  for(let t=0;t<36;t++){
   const chosen=bands.map((band,i)=>take(band,Math.min(12,band.length),counter+t+i*7)[t%Math.min(12,band.length)]).filter(Boolean);
   if(novel(chosen))return chosen;
  }
 }
 const pos=new Map(ids.map((id,i)=>[id,i])),score=m.score,uncertainty=m.uncertainty;
 const std=(a,b)=>Math.sqrt((uncertainty.get(a)||1)**2+(uncertainty.get(b)||1)**2);
 const ambiguity=(a,b)=>Math.abs(score.get(a)-score.get(b))/Math.max(.2,std(a,b));
 // Priority: under-tested movies, few unique opponents, uncertain neighboring
 // scores; every fifth selection is deliberately cross-band for calibration.
 const gap=id=>{
  const p=pos.get(id),neighbors=[ids[p-1],ids[p+1]].filter(Boolean);
  return neighbors.length?Math.min(...neighbors.map(x=>ambiguity(x,id))):1;
 };
 const focus=ids.slice().sort((a,b)=>{
  const priority=id=>{
   const p=pos.get(id);
   const upperBonus=m.seenCount>=120&&p<m.seenCount?
    (p<50?4:p<150?3:p<250?1:0):0;
   return Math.max(0,10-count(id))*3+Math.max(0,6-degree(id))*4+
    1/(.09+gap(id))*.7+upperBonus;
  };
  return priority(b)-priority(a)||rrHash(a+'|focus'+counter)-rrHash(b+'|focus'+counter);
 });
 let best=null,bestValue=-Infinity;
 const searchCount=Math.min(48,Math.max(12,n));
 for(let attempt=0;attempt<searchCount;attempt++){
  const f=focus[(attempt+counter%Math.min(17,n))%Math.min(n,Math.max(30,Math.floor(n*.28)))];
  if(!f)continue;
  const rank=pos.get(f),radius=Math.max(9,Math.ceil(n*.1));
  const cross=(counter+attempt)%5===0;
  const local=ids.slice(Math.max(0,rank-radius),Math.min(n,rank+radius+1)).filter(id=>id!==f);
  const candidatePool=cross?ids.filter(id=>id!==f):local;
  const utility=(id,against)=>{
   const d=Math.abs(pos.get(id)-rank),p=pair(id,against);
   const coverage=Math.max(0,10-count(id))*2+Math.max(0,6-degree(id))*3;
   const diversity=5/(1+p);
   const z=ambiguity(id,against);
   // High uncertainty matters even when current mean rank is far apart.
   const info=11/(1+z*z)+3*Math.min(2,std(id,against));
   const scope=cross?(d>=n*.17?5:0):9/(1+d/(Math.max(2,n*.035)));
   return coverage+diversity+info+scope+((rrHash(id+'|'+counter+':'+attempt)%100)/250);
  };
  let second=null,secondVal=-Infinity;
  for(const id of candidatePool){
   const v=utility(id,f);if(v>secondVal){secondVal=v;second=id}
  }
  if(!second)continue;
  let third=null,thirdVal=-Infinity;
  for(const id of (cross?ids:local)){
   if(id===f||id===second)continue;
   const v=utility(id,f)+utility(id,second)*.55-3*pair(id,second);
   if(v>thirdVal){thirdVal=v;third=id}
  }
  if(!third)continue;
  const triple=[f,second,third];
  if(!novel(triple))continue;
  const quality=secondVal+thirdVal+Math.max(0,10-count(f))*3+
   Math.max(0,6-degree(f))*4-
   (pair(f,second)+pair(f,third)+pair(second,third))*3;
  if(quality>bestValue){best=triple;bestValue=quality}
 }
 if(best)return best;
 for(let i=0;i<n;i++){
  const t=(i+counter)%n,candidate=[ids[t],ids[(t+Math.ceil(n/3))%n],ids[(t+Math.ceil(n*2/3))%n]];
  if(novel(candidate))return candidate;
 }
 return [ids[0],ids[Math.floor(n/2)],ids[n-1]];
}
const rrStarOptions=[
 ['', '★判定'],['upper','★4以上'],['below','★4未満'],
 ['5','★5'],['4.5','★4.5'],['4','★4'],['3.5','★3.5'],['3','★3'],['2.5','★2.5']
];
const rrStarRanges={below:[0,3.5],upper:[4,5],2.5:[2.5,2.5],3:[3,3],3.5:[3.5,3.5],4:[4,4],4.5:[4.5,4.5],5:[5,5]};
const rrStarBoundaries=[4,4.5,5];
function rrStarSelect(r,id){
 const value=r.starJudgments?.[id];
 return '<select class="rr-star-select" data-rr-star="'+encodeURIComponent(id)+'" aria-label="'+
   esc(displayTitle(filmById(id))+'の新ランキングの星判定')+'">'+
   rrStarOptions.map(([key,label])=>'<option value="'+key+'"'+(key===(value||'')?' selected':'')+'>'+label+
    (!key&&value?'を保留':'')+'</option>').join('')+'</select>';
}
function rrStarConflicts(r,m){
 const marked=new Map(m.ids.filter(id=>Object.hasOwn(rrStarRanges,r.starJudgments?.[id])).map(id=>[id,rrStarRanges[r.starJudgments[id]]]));
 if(marked.size<2)return [];
 const seen=new Set(),conflicts=[];
 for(let i=r.events.length-1;i>=0;i--){
  const event=r.events[i];
  if(event.ambiguous||!Array.isArray(event.groups))continue;
  event.groups.forEach((group,g)=>(group||[]).filter(id=>marked.has(id)).forEach(better=>{
   for(let h=g;h<event.groups.length;h++)for(const worse of event.groups[h]||[]){
    if(better===worse||!marked.has(worse))continue;
    const key=rrPairKey(better,worse);
    if(seen.has(key))continue;
    seen.add(key);
    if(g<h&&marked.get(better)[1]<marked.get(worse)[0])conflicts.push({better,worse});
   }
  }));
 }
 return conflicts;
}
function rrStarBoundaryTriad(r,m,threshold){
 if(m.ids.length<3)return [];
 const existing=m.ids.filter(id=>Number(filmStar(filmById(id)))>=threshold).length;
 const cutoff=Math.max(1,Math.min(existing,m.ids.length-1));
 const bounds=rrRankWidths(m),pos=new Map(m.order.map((id,i)=>[id,i+1]));
 const unfinished=m.order.filter(id=>{
  const value=r.starJudgments?.[id];
  if(!Object.hasOwn(rrStarRanges,value))return true;
  const [low,high]=rrStarRanges[value];
  return low<threshold&&threshold<=high;
 });
 const crosses=id=>bounds[id]&&bounds[id].best<=cutoff&&bounds[id].worst>cutoff;
 const wide=id=>crosses(id)&&bounds[id].worst-bounds[id].best>=25;
 const priority=id=>wide(id)?0:crosses(id)?1:2;
 unfinished.sort((a,b)=>priority(a)-priority(b)||Math.abs(pos.get(a)-cutoff)-Math.abs(pos.get(b)-cutoff));
 if(!unfinished.length)return [];
 const near=m.order.slice().sort((a,b)=>Math.abs(pos.get(a)-cutoff)-Math.abs(pos.get(b)-cutoff));
 return [...new Set([...unfinished.slice(0,3),...near])].slice(0,3);
}
function rrFilmCard(id,m,r){
 const f=filmById(id);if(!f)return '';
 const size=rrPosterSize();
 const src=rrPosterSource(f,size);
 const photo='<img class="movie30-poster84" data-poster-id="'+esc(id)+
    '" data-poster-size="'+size+'" alt="" decoding="async" loading="eager" fetchpriority="high"'+(src?' src="'+esc(src)+'"':'')+'>';
 const index=m.order.indexOf(id);
 const ranking=index>=0&&index<m.seenCount?'仮 '+(index+1)+'位':'順位未判定';
 return '<div class="rr-fast-film"><button type="button" class="rr-fast-card" data-rr-pick="'+encodeURIComponent(id)+'" aria-label="'+
   esc(displayTitle(f))+'を選ぶ" aria-pressed="false">'+
   '<span class="rr-fast-poster"><span class="rr-placeholder">POSTER</span>'+photo+
   '<span class="rr-fast-badge">選ぶ</span></span>'+
   '<span class="rr-fast-title">'+rrTitleHtml(id,true)+'</span>'+
   '<span class="rr-fast-year">'+(f.year||'')+'</span></button>'+
   '<details class="rr-fast-rank"><summary aria-label="'+esc(displayTitle(f))+'の現在の順位">順位を見る</summary>'+
   '<div class="rr-fast-rank-value">'+ranking+'</div></details>'+rrStarSelect(r,id)+'</div>';
}
function rrGroups(){
  if(rrOrder.length!==3)return [];
  if(rrTie12&&rrTie23)return [[rrOrder[0],rrOrder[1],rrOrder[2]]];
  if(rrTie12)return [[rrOrder[0],rrOrder[1]],[rrOrder[2]]];
  if(rrTie23)return [[rrOrder[0]],[rrOrder[1],rrOrder[2]]];
  return rrOrder.map(id=>[id]);
}
function rrSetTriad(ids){
 rrReviewPairs=null;
 rrTriad=ids.slice(0,3);rrOrder=rrTriad.slice();rrPicks=[];
 rrTieOpen=false;rrTiePartner=false;rrTie12=false;rrTie23=false;
}
function rrPaintSelection(){
 const root=document.getElementById('rerankRoot');if(!root)return;
 root.querySelectorAll('[data-rr-pick]').forEach(card=>{
  const id=decodeURIComponent(card.dataset.rrPick),position=rrPicks.indexOf(id);
  card.classList.toggle('rr-picked-first',position===0);
  card.classList.toggle('rr-picked-second',position===1);
  card.setAttribute('aria-pressed',position>=0?'true':'false');
  const badge=card.querySelector('.rr-fast-badge');
  if(badge)badge.textContent=position>=0?(position+1)+'位':'選ぶ';
 });
 const prompt=root.querySelector('#rrPickInstruction'),sub=root.querySelector('#rrPickSub');
 if(prompt)prompt.textContent=rrTiePartner?'1位と同格にする作品のポスターをタップ':
   rrPicks.length?'次は2位のポスターをタップ':'好きな順にポスターをタップ';
 if(sub)sub.textContent=rrTiePartner?'選んだ2本を同格の1位にします':
   rrPicks.length?'残り2本同格なら下のボタン／2位をタップすると自動確定':'1位 → 2位の2タップで次へ';
 const hasFirst=rrPicks.length===1;
 for(const selector of ['#rrTieRest','#rrTieFirst']){
  const el=root.querySelector(selector);if(el)el.hidden=!hasFirst;
 }
 const tieFirst=root.querySelector('#rrTieFirst');
 if(tieFirst)tieFirst.classList.toggle('active',!!rrTiePartner);
 const undo=root.querySelector('#rrUndo');
 if(undo)undo.disabled=!(hasFirst||rrTiePartner||(rrState(false)?.events||[]).length);
}
function rrPick(id){
 if(rrLogOpen||!rrTriad||!rrTriad.includes(id))return;
 if(rrTiePartner){
  if(id===rrPicks[0]){rrTiePartner=false;rrPaintSelection();return}
  const first=rrPicks[0],last=rrTriad.find(x=>x!==first&&x!==id);
  const groups=[[first,id],[last]];
  rrTiePartner=false;rrOrder=groups.flat();rrCommit('rank',groups,first);return;
 }
 const i=rrPicks.indexOf(id);
 if(i>=0){rrPicks=rrPicks.slice(0,i);rrTiePartner=false;rrPaintSelection();return}
 rrPicks.push(id);
 if(rrPicks.length===2){
  rrOrder=[rrPicks[0],rrPicks[1],rrTriad.find(x=>!rrPicks.includes(x))];
  rrCommit('rank',null,rrPicks[0]);return;
 }
 rrPaintSelection();
}
function rrNext(){rrSkip()}
/**
 * Warn only for NEW conflicts caused by the pending answer:
 * (a) an older edge becomes suspended in the latest-first DAG, including
 * cycles of length >3; or (b) the latest recorded direct head-to-head is
 * being reversed. Existing unresolved cycles alone never trigger warnings.
 *
 * The preview is computed without mutating the saved event list.
 */
function rrPendingConflict(r,modelBefore,pending){
 if(!pending||pending.ambiguous||!Array.isArray(pending.groups))return null;
 const current=modelBefore.replay||rrReplayConstraints(r,modelBefore.ids,modelBefore.order);
 const preview=rrReplayConstraints(
  {...r,events:r.events.concat([pending])},modelBefore.ids,modelBefore.order);
 const heldKey=e=>e.eventIndex+'|'+rrPairKey(e.better,e.worse);
 const existing=new Set(current.held.map(heldKey));
 const suspended=preview.held.filter(e=>!existing.has(heldKey(e)));
 const groups=pending.groups,pos=new Map();
 groups.forEach((group,i)=>(group||[]).forEach(id=>pos.set(id,i)));
 const ordered=[...pos.keys()],edges=[];
 for(let i=0;i<ordered.length;i++)for(let j=i+1;j<ordered.length;j++){
  const a=ordered[i],b=ordered[j],pa=pos.get(a),pb=pos.get(b);
  if(pa===pb)continue;
  edges.push(pa<pb?[a,b]:[b,a]);
 }
 const reversed=[];
 for(const [winner,loser] of edges){
  // Only the most recent previous direct result counts for a reversal
  // warning, not a stale earlier result that has since been corrected.
  for(let i=r.events.length-1;i>=0;i--){
   const old=r.events[i];if(old.ambiguous||!Array.isArray(old.groups))continue;
   let ow=-1,ol=-1;
   old.groups.forEach((group,gi)=>{
    if(group.includes(winner))ow=gi;
    if(group.includes(loser))ol=gi;
   });
   if(ow<0||ol<0)continue;
   if(ow>ol)reversed.push({better:loser,worse:winner,eventIndex:i});
   break;
  }
 }
 if(!suspended.length&&!reversed.length)return null;
 return {suspended,reversed};
}
function rrConfirmPendingConflict(r,modelBefore,pending){
 const found=rrPendingConflict(r,modelBefore,pending);
 if(!found)return true;
 const name=id=>displayTitle(filmById(id)||{title:id});
 const summary=pending.groups.map(g=>g.map(name).join(' ≈ ')).join(' ＞ ');
 const unique=new Map();
 for(const entry of found.suspended.concat(found.reversed)){
  const key=rrPairKey(entry.better,entry.worse)+'|'+entry.eventIndex;
  if(!unique.has(key))unique.set(key,entry);
 }
 const rows=[...unique.values()];
 const heading=found.suspended.length?'以前の判断との循環が発生します。':
  '以前の直接比較と逆の判断になっています。';
 const examples=rows.slice(0,4).map(e=>
  '・'+name(e.better)+' ＞ '+name(e.worse)+'（比較#'+(e.eventIndex+1)+'）'
 ).join('\n');
 const extra=rows.length>4?'\nほか'+(rows.length-4)+'件':'';
 const message=heading+'\n\n今回：'+summary+
  '\n\n衝突する以前の判断：\n'+examples+extra+
  '\n\n［OK］今回の回答で確定（新しい判断を優先）'+
  '\n［キャンセル］選び直す（今回は保存しない）'+
  '\n\n以前の判断は消去せず、順位への強制反映だけ保留します。'+
  '後から同じ作品を再比較したり、ログから誤判断を削除したりできます。';
 return confirm(message);
}

function rrCommit(kind='rank',groupsOverride=null,restoreFirst=null){
 const r=rrState();if(!rrTriad||rrTriad.length!==3)return;
 const modelBefore=rrModel(r);
 const ordered=(kind==='rank'&&rrOrder.length===3)?rrOrder.slice():rrTriad.slice();
 const e={id:'rr2-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),at:Date.now(),
  ids:ordered,displayIds:rrTriad.slice(),mode:r.mode,kind};
 if(kind==='rank')e.groups=groupsOverride||rrGroups();
 else e.ambiguous=true;
 if(restoreFirst)e.firstPick=restoreFirst;
 if(kind==='rank'&&rrReviewPairs?.length)e.reviewResolves=rrReviewPairs.slice();
 e.genreScope=rrScopeLabel(e.displayIds);
 const pendingCheck=rrPendingJumpAudit(r,e.displayIds);
 if(pendingCheck)e.jumpAuditOf=pendingCheck.source;
 const newConflict=kind==='rank'?rrPendingConflict(r,modelBefore,e):null;
 // A newly formed cycle is handled by the very next multi-work comparison,
 // not by a one-off yes/no pop-up. Plain direct reversals retain confirmation.
 if(kind==='rank'&&newConflict?.reversed?.length&&!newConflict.suspended.length&&
    !rrConfirmPendingConflict(r,modelBefore,e)){
  // Clear the attempted two-tap choice; leave the same three titles shown,
  // retain any explicit review context and never change comparison history.
  rrPicks=[];rrTiePartner=false;rrOrder=rrTriad.slice();
  rrPaintSelection();return;
 }
 r.events.push(e);
 rrCycleUndoToTriad=false;
 const modelAfter=rrModel(r);
 if(kind==='rank')rrCycleNewHolds(r,modelBefore,modelAfter);
 e.rankDelta=rrDelta(modelBefore,modelAfter);
 e.triadPositions=rrTriadPositions(modelBefore,modelAfter,e.displayIds);
 e.jumpChecks=rrBuildJumpChecks(modelBefore,modelAfter,e);
 save();rrSetTriad(rrChooseTriad(r,r.mode));
 if(rrHeldReviewFlow){rrHeldReviewFlow=false;rrLogOpen=true;rrLogTab='conflicts';}
 rrRender();
}
function rrTieRest(){
 if(rrPicks.length!==1)return;
 const first=rrPicks[0],others=rrTriad.filter(id=>id!==first);
 rrOrder=[first,...others];rrCommit('rank',[[first],others],first);
}
function rrTieWithFirst(){
 if(rrPicks.length!==1)return;
 rrTiePartner=true;rrPaintSelection();
}
function rrTieAll(){
 if(!rrTriad||rrTriad.length!==3)return;
 rrOrder=rrTriad.slice();rrCommit('rank',[rrTriad.slice()]);
}
function rrSkip(){rrCycleUndoToTriad=false;rrReviewPairs=null;rrHeldReviewFlow=false;const r=rrState();if(rrOrder.length===3)r.skips.push(rrTriadSig(rrOrder));if(r.skips.length>80)r.skips=r.skips.slice(-80);save();rrSetTriad(rrChooseTriad(r,r.mode));rrRender();}
function rrUndoEvent(){
 if(rrTiePartner){rrTiePartner=false;rrPaintSelection();return}
 if(rrPicks.length){rrPicks=[];rrPaintSelection();return}
 const r=rrState();
 if(!r.events.length)return;
 const last=r.events.pop();
 if(last.kind==='cycle-review'){
  // Undoing a whole-cycle correction restores its original review task.
  const key=last.cycleReviewFromKey;
  if(key?.startsWith('manual:')){
   const eventId=key.slice(7),original=r.events.find(e=>e.id===eventId);
   if(original)r.cycleReviewQueue.unshift({key,manual:true,
    eventId,ids:[...new Set(original.displayIds||original.ids||[])]});
  }else{
   const remaining=rrModel(r).replay?.held.find(edge=>rrCycleKey(r,edge)===key);
   if(remaining)rrCycleQueuePush(r,remaining,true);
  }
  rrCycleActiveKey=null;rrCycleGroups=[];rrCycleTieNext=false;
  save();rrLogOpen=false;rrRender();return;
 }
 save();
 rrSetTriad((last.displayIds||last.ids||[]).length===3?
    (last.displayIds||last.ids):rrChooseTriad(r,r.mode));
 if(last.firstPick&&rrTriad.includes(last.firstPick))rrPicks=[last.firstPick];
 if(Array.isArray(last.reviewResolves))rrReviewPairs=last.reviewResolves.slice();
 rrRender();
}
function rrDeleteEvent(id){
 const r=rrState(),idx=r.events.findIndex(e=>e.id===id);if(idx<0)return;
 rrHistoryReplayToken++;r.events=r.events.filter(e=>e.id!==id);
 r.events.slice(idx).forEach(e=>{delete e.rankDelta;delete e.triadPositions});
 save();rrSetTriad(rrChooseTriad(r,r.mode));rrRender();
}
function rrNew(){
  if(!confirm("新ランキングの比較履歴だけを消してやり直しますか？\n旧ランキング・星・点数・レビューは変更しません。"))return;
  rrCycleUndoToTriad=false;rrRankSelectedId=null;
  const stars=state.rerankV2?.starJudgments;
  state.rerankV2=rrNewSession();
  if(stars)state.rerankV2.starJudgments=stars;
  save();
  rrSetTriad(rrChooseTriad(state.rerankV2,"local"));rrRender();
}
function rrHistoryHtml(r){
 const ev=r.events.slice().reverse(),corrections=rrPairCorrections(r);
 if(!ev.length)return '<div class="rr-muted">まだ比較履歴はありません。</div>';
 return ev.slice(0,rrHistoryLimit).map((e,j)=>{
   const names=(e.ids||[]).map(id=>rrTitleHtml(id));
   const v=e.kind==='cycle'?'三すくみ':e.kind==='hold'?'判断保留':
     (e.groups||[]).map(g=>g.map(id=>rrTitleHtml(id)).join(' ≈ ')).join(' ＞ ');
   const txt=e.ambiguous?v+'： '+names.join(' / '):v;
   const corrected=rrCorrectedPairCount(e,r.events.length-1-j,corrections);
   return '<div class="rr-hrow"><b>#'+(r.events.length-j)+'</b><span>'+txt+
     (corrected?'<small class="rr-genre-log">'+corrected+'組は選び直しで更新済み（現在の直接比較には不採用）</small>':'')+
     (e.genreScope?'<small class="rr-genre-log">'+esc(e.genreScope)+'</small>':'')+
     (e.reviewResolves?.length?'<small class="rr-genre-log">再検証で'+e.reviewResolves.length+'組の過去判断を更新（履歴は保存）</small>':'')+
     '<small class="rr-delta-line">'+esc(rrDeltaText(e.rankDelta))+'</small>'+rrTriadPositionsHtml(e,true)+ 
     '</span><button data-rr-review="'+e.id+'">再比較</button>'+
     '<button data-rr-del="'+e.id+'">削除</button></div>';
 }).join('')+(ev.length>rrHistoryLimit?'<button type="button" id="rrHistoryMore" class="rr-backfill">さらに40件を表示（残り'+(ev.length-rrHistoryLimit)+'件）</button>':'');
}
// Approximate 80% rank ranges by deterministic normal-posterior sampling.
// They describe the judged subset, not an invented order for untouched works.
function rrRankBands(m){
 const observed=m.order.slice(0,m.seenCount),n=observed.length;
 const result=new Map();if(!n)return result;
 const samples=new Map(observed.map(id=>[id,[]]));
 for(let draw=0;draw<48;draw++){
  const order=observed.map(id=>{
   const u=(rrHash(id+'|uncertainty-a|'+draw)+.5)/4294967296;
   const v=(rrHash(id+'|uncertainty-b|'+draw)+.5)/4294967296;
   const z=Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);
   return {id,score:m.score.get(id)+(m.uncertainty.get(id)||1)*z};
  }).sort((a,b)=>b.score-a.score);
  order.forEach(({id},i)=>samples.get(id).push(i+1));
 }
 for(const id of observed){
  const ranks=samples.get(id).sort((a,b)=>a-b);
  result.set(id,{lo:ranks[4],hi:ranks[43]});
 }
 return result;
}
// A dedicated workbench showing actual *direct* judgments and convenient
// two-choice comparisons. It does not change original movie ratings/ranks.
function rrLatestDirectFor(r,m,focus){
 const seen=new Set(),above=[],below=[],ties=[];
 const held=new Set((m.replay?.held||[]).map(e=>
   e.eventIndex+'|'+rrPairKey(e.better,e.worse)));
 const pos=new Map(m.order.map((id,i)=>[id,i+1]));
 for(let ei=r.events.length-1;ei>=0;ei--){
  const e=r.events[ei];if(e.ambiguous||!Array.isArray(e.groups))continue;
  const gi=e.groups.findIndex(g=>g.includes(focus));if(gi<0)continue;
  e.groups.forEach((g,j)=>g.forEach(other=>{
   if(other===focus||seen.has(other))return;
   seen.add(other);
   const result={id:other,eventIndex:ei,rank:pos.get(other)??null,
    held:held.has(ei+'|'+rrPairKey(focus,other)),
    relation:gi<j?'above':gi>j?'below':'tie'};
   if(result.relation==='above')below.push(result);
   else if(result.relation==='below')above.push(result);
   else ties.push(result);
  }));
 }
 const sort=(a,b)=>(a.rank??9999)-(b.rank??9999);
 above.sort(sort);below.sort(sort);ties.sort(sort);
 return {above,below,ties};
}
function rrRankWorkRow(other,focus,rank,note,relation=''){
 const f=filmById(other),name=displayTitle(f||{title:other}),k=encodeURIComponent(other);
 return '<div class="rr-rank-work-row"><div class="rr-rank-work-item">'+
  '<span class="rr-rank-work-pos">'+(rank==null?'—':rank+'位')+'</span>'+
  '<button type="button" class="rr-rank-work-name" data-rr-rank-detail="'+k+'">'+esc(name)+'</button></div>'+
  (note?'<small class="rr-rank-work-meta">'+esc(note)+'</small>':'')+
  '<div class="rr-inline-pair-controls">'+
  '<button type="button" class="'+(relation==='up'?'current':'')+
   '" data-rr-rank-pair="'+k+'" data-rr-rank-answer="up">↑ 選択作品が上</button>'+
  '<button type="button" class="'+(relation==='down'?'current':'')+
   '" data-rr-rank-pair="'+k+'" data-rr-rank-answer="down">↓ 選択作品が下</button>'+
  '</div></div>';
}
function rrRankWorkbenchHtml(r,m,id){
 if(!m.ids.includes(id))return '';
 const film=filmById(id),pos=m.order.indexOf(id),rank=pos<m.seenCount?pos+1:null,
  name=displayTitle(film||{title:id}),poster=rrPosterSource(film,'w185'),direct=rrLatestDirectFor(r,m,id);
 const detail=entries=>entries.length?entries.map(x=>rrRankWorkRow(
  x.id,id,x.rank,'比較#'+(x.eventIndex+1)+(x.held?' · 循環で保留中':' · 最新の直接判断'),
  x.relation==='above'?'up':x.relation==='below'?'down':'')).join(''):
  '<p class="rr-muted">直接比較した作品はまだありません。</p>';
 const count=Math.max(3,Math.min(30,rrRankNearCount));
 const nearAbove=m.order.slice(Math.max(0,pos-count),pos).reverse(),
  nearBelow=m.order.slice(pos+1,pos+count+1);
 const near=(ids,high)=>ids.length?ids.map(other=>{
  const rel=direct.above.concat(direct.below).find(x=>x.id===other);
  return rrRankWorkRow(other,id,m.order.indexOf(other)+1,
   (high?'現在は上':'現在は下')+(rel?' · 直接比較あり'+(rel.held?'（保留中）':''):' · 直接未比較'),
   rel?(rel.relation==='above'?'up':'down'):'');
 }).join(''):'<p class="rr-muted">該当する作品はありません。</p>';
 const last=r.events[r.events.length-1],
  undo=last?.kind==='pair-review'&&last.editorFocus===id;
 return '<div class="rr-rank-workbench" id="rrRankWorkbench">'+
  '<div class="rr-rank-work-header"><strong>選択中の作品</strong>'+
  '<button type="button" id="rrRankClose">選択を解除</button></div>'+
  '<div class="rr-rank-work-feature">'+
  (poster?'<img src="'+esc(poster)+'" alt="" loading="lazy">':'<span class="rr-rank-work-placeholder"></span>')+
  '<div><strong>'+rrTitleHtml(id)+'</strong><small>'+(rank===null?'未比較・順位未定':rank+'位（暫定）')+
  (film?.year?' · '+esc(String(film.year)):'')+'</small>'+
  rrStarSelect(r,id)+'</div></div>'+
  '<p class="rr-muted">各相手について、上記の選択作品が上か下かをタップすると、'+
  '最新の直接判断として保存します。同じ相手は選び直すと以前の回答を置き換えます。直前なら取り消せます。</p>'+
  (undo?'<button type="button" id="rrRankUndoPair">↶ 最後の比較を取り消す</button>':'')+
  '<details class="rr-rank-work-section"><summary>直接勝った相手 · '+direct.below.length+'本</summary>'+detail(direct.below)+'</details>'+
  '<details class="rr-rank-work-section"><summary>直接負けた相手 · '+direct.above.length+'本</summary>'+detail(direct.above)+'</details>'+
  (direct.ties.length?'<details class="rr-rank-work-section"><summary>直接同格の相手 · '+direct.ties.length+'本</summary>'+detail(direct.ties)+'</details>':'')+
  '<section class="rr-rank-work-section rr-rank-near"><h4>暫定順位が近い作品</h4>'+
  '<p class="rr-muted">現在の位置から上下'+count+'本。選択作品が相手より上か下かすぐ判定できます。</p>'+
  '<h5>現在この作品より上</h5>'+near(nearAbove,true)+
  '<h5>現在この作品より下</h5>'+near(nearBelow,false)+
  (count<30?'<button type="button" id="rrRankMoreNearby">さらに上下の作品を表示</button>':'')+
  '</section></div>';
}
function rrRankQuickCompare(focus,other,focusWins){
 if(!focus||!other||focus===other)return;
 const page=document.getElementById('page-rerank'),oldScroll=page?.scrollTop||0;
 const r=rrState(),ids=rrSelectedIds(r);
 if(!ids.includes(focus)||!ids.includes(other))return;
 const before=rrModel(r),winner=focusWins?focus:other,loser=focusWins?other:focus;
 const previous=rrLatestDirectFor(r,before,focus);
 const current=previous.above.concat(previous.below).find(x=>x.id===other);
 if(current&&current.relation===(focusWins?'above':'below'))return;
 const e={id:'rrpair-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
  at:Date.now(),kind:'pair-review',mode:'direct',editorFocus:focus,
  ids:[winner,loser],displayIds:[focus,other],groups:[[winner],[loser]],
  reviewResolves:[rrPairKey(focus,other)],genreScope:rrScopeLabel([focus,other])};
 const conflict=rrPendingConflict(r,before,e);
 if(conflict?.reversed?.length&&!conflict.suspended.length&&!rrConfirmPendingConflict(r,before,e))return;
 r.events.push(e);
 const after=rrModel(r);rrCycleNewHolds(r,before,after);
 e.rankDelta=rrDelta(before,after);
 e.triadPositions=rrTriadPositions(before,after,[focus,other]);
 e.jumpChecks=rrBuildJumpChecks(before,after,e);
 save();
 rrLogOpen=true;rrLogTab='ranks';rrRankSelectedId=focus;
 if(conflict?.suspended?.length){rrCycleFromRank=true;rrCycleUndoToTriad=false;rrLogOpen=false}
 rrRender();
 if(page)page.scrollTop=oldScroll;
}
function rrRankUndoPair(){
 const page=document.getElementById('page-rerank'),oldScroll=page?.scrollTop||0;
 const r=rrState(),last=r.events[r.events.length-1];
 if(last?.kind!=='pair-review'||last.editorFocus!==rrRankSelectedId)return;
 r.events.pop();save();rrRender();
 if(page)page.scrollTop=oldScroll;
}
function rrRankNormalize(value){return String(value||'').normalize('NFKC').toLowerCase()}
// Use the same underlying metadata as the main film list. These are
// filters ONLY: nothing here modifies comparison outcomes or old rankings.
function rrRankAttributes(f){
 const id=f?.id||'';
 const rawOrigin=String(state.originOverrides?.[id]||f?.origin||'').trim();
 const origin=rawOrigin==='邦画'?'日本':
  ['その他','その他外国語映画'].includes(rawOrigin)?'その他外国語映画':rawOrigin;
 const rawFormat=String(state.formatOverrides?.[id]||f?.format||'live').trim();
 const format=['live','animation','hybrid'].includes(rawFormat)?rawFormat:'live';
 const media=String(state.mediaTypeOverrides?.[id]||f?.mediaType||'movie');
 return {origin,format,media};
}
function rrRankMatches(f,genres,never){
 if(rrRankFavorite&&state.letterboxdMeta?.[f.id]?.letterboxdLike?.liked!==true)return false;
 const classification=window.__movie30Classification?.get(f);
 const tags=classification?.genres||[...(genres.get(f.id)||[])],attrs=rrRankAttributes(f);
 const info=typeof titleInfo==='function'?titleInfo(f):{};
 const search=rrRankNormalize([
  displayTitle(f),info?.originalTitle,info?.englishTitle,
  f?.title,f?.lbTitle,f?.year,...tags,window.__movie30Classification?.searchable(f)||window.__movie30Studios?.searchable(f)||'',
  attrs.origin,attrs.origin&&attrs.origin!=='日本'?'海外':'',
  attrs.format==='animation'?'アニメ':
   attrs.format==='hybrid'?'実写 アニメ':'実写',
  attrs.media==='movie'?'映画':attrs.media==='drama'?'ドラマ':attrs.media
 ].filter(Boolean).join(' '));
 const queries=rrRankNormalize(rrRankQuery).trim().split(/\s+/).filter(Boolean);
 if(queries.some(q=>!search.includes(q)))return false;
 if(rrRankGenre&&!tags.includes(rrRankGenre))return false;
 if(rrRankStatus==='seen'&&never||rrRankStatus==='unseen'&&!never)return false;
 if(rrRankFormat&&!(attrs.format===rrRankFormat||
   attrs.format==='hybrid'&&['live','animation'].includes(rrRankFormat)))return false;
 const countries=classification?.countries||(attrs.origin==='日本'?['JP']:[]);
 const api=window.__movie30Classification;
 if(rrRankOrigin&&!(api?api.matchesCountry(f,rrRankOrigin):countries.includes(rrRankOrigin)))return false;
 if(rrRankLanguage&&!api?.matchesLanguage(f,rrRankLanguage))return false;
 if(rrRankCompanyGroup&&!api?.matchesCompany(f,rrRankCompanyGroup))return false;
 if(rrRankMedia&&attrs.media!==rrRankMedia)return false;
 if(rrRankStudio&&!window.__movie30Studios?.fits(f,rrRankStudio))return false;
 return true;
}
// Production-company names are independent metadata, never movie categories.
// Avoid a dropdown with hundreds of providers: provide searchable company
// text and the top names among films actually in this library.
function rrStudioStatsHtml(){
 const api=window.__movie30Studios,s=api?.stats(),
  p=api?.progress()||{},hasKey=api?.hasKey?.();
 if(!s)return '<span class="rr-muted">制作会社データを準備中</span>';
 const progress=p.running?' · 取得中 '+p.done+'/'+p.total+
   '（成功'+p.ok+'・未照合'+p.skipped+'・エラー'+p.failed+'）':'';
 return '取得済み '+s.fetched+'/'+s.total+'作品 · '+s.unique+'社'+
  progress+(!hasKey?' · TMDbキー未設定':'');
}
function rrStudioFiltersHtml(){
 const api=window.__movie30Studios,s=api?.stats(),best=s?.companies?.slice(0,12)||[];
 const group=best.map(c=>'<button type="button" data-rr-studio-quick="'+
  encodeURIComponent(c.name)+'">'+esc(c.name)+'（'+c.count+'）</button>').join('');
 return '<details class="rr-studio-filter"'+(rrRankStudio||rrRankCompanyGroup?' open':'')+'>'+
  '<summary>制作会社で絞り込み'+(rrRankStudio?'：'+esc(rrRankStudio):'')+'</summary>'+
  '<select id="rrStudioGroup" class="field" aria-label="制作会社のまとめで絞り込み">'+
  (window.__movie30Classification?.companyFilters()||[['','会社：すべて']]).map(([v,t])=>'<option value="'+esc(v)+'"'+(rrRankCompanyGroup===v?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+
  '<label for="rrStudioSearch">会社名（例：ジブリ／Disney／Pixar／A24）</label>'+
  '<input id="rrStudioSearch" class="search" type="search" placeholder="制作会社名で検索" value="'+esc(rrRankStudio)+'">'+
  '<div class="rr-studio-favorites">'+group+'</div>'+
  '<div id="rrStudioStats" class="rr-muted">'+esc(rrStudioStatsHtml())+'</div>'+
  '<div class="rr-studio-actions"><button type="button" id="rrStudioBulk">未取得の会社・制作・言語を一括取得</button>'+
  '<button type="button" id="rrStudioStop">取得を中止</button>'+
  '<button type="button" id="rrStudioClear">会社名の絞り込み解除</button></div>'+
  '<small>TMDbに登録された制作会社を複数保持。配給会社とは別で、テレビ局は制作会社として数えません。'+
  '「その他」は上記の主要会社がない作品です。主要会社と小規模会社の合作は主要会社に分類。未登録・未取得は分けます。</small>'+
  '</details>';
}
function rrRankFiltersHtml(m){
 const api=window.__movie30Classification,options=api?.options()||{countries:['JP'],languages:[]};
 const genres=[...new Set(m.ids.flatMap(id=>api?.get(filmById(id))?.genres||[...(rrGenreMap([id]).tokens.get(id)||[])]))].sort((a,b)=>a.localeCompare(b,'ja'));
 return '<div class="rr-rank-filters">'+
  '<input id="rrRankSearch" class="search" type="search" aria-label="暫定順位を検索" placeholder="作品名・年・会社・言語・ジャンルで検索" value="'+esc(rrRankQuery)+'">'+
  '<select id="rrRankGenre" class="field" aria-label="ジャンルで絞り込み"><option value="">全ジャンル</option>'+
  genres.map(g=>'<option value="'+esc(g)+'"'+(rrRankGenre===g?' selected':'')+'>'+esc(g)+'</option>').join('')+'</select>'+
  '<select id="rrRankFormat" class="field" aria-label="実写・アニメで絞り込み">'+
  [['','表現：すべて'],['live','実写'],['animation','アニメ'],['hybrid','実写＋アニメ']].map(([v,t])=>
   '<option value="'+v+'"'+(rrRankFormat===v?' selected':'')+'>'+t+'</option>').join('')+'</select>'+
  '<select id="rrRankOrigin" class="field" aria-label="製作国で絞り込み">'+
  (api?.countryFilters()||[['','制作：すべて']]).map(([v,t])=>
   '<option value="'+esc(v)+'"'+(rrRankOrigin===v?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+
  '<select id="rrRankLanguage" class="field" aria-label="原語で絞り込み">'+
  (api?.languageFilters()||[['','言語（原語）：すべて']]).map(([v,t])=>
   '<option value="'+esc(v)+'"'+(rrRankLanguage===v?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+
  '<select id="rrRankMedia" class="field" aria-label="映画・ドラマなどで絞り込み">'+
  [['','作品種別：すべて'],['movie','映画'],['drama','ドラマ'],['documentary','ドキュメンタリー'],
   ['other','その他']].map(([v,t])=>
   '<option value="'+v+'"'+(rrRankMedia===v?' selected':'')+'>'+t+'</option>').join('')+'</select>'+
  '<select id="rrRankStatus" class="field" aria-label="比較状況で絞り込み">'+
  [['','すべて'],['seen','比較済み'],['unseen','未比較']].map(([v,t])=>'<option value="'+v+'"'+(rrRankStatus===v?' selected':'')+'>'+t+'</option>').join('')+'</select>'+
  '<label><input id="rrRankFavorite" type="checkbox"'+(rrRankFavorite?' checked':'')+'> ♥ お気に入りのみ</label>'+
  '<button type="button" id="rrRankClear">検索・絞り込みを解除</button>'+
  rrStudioFiltersHtml()+'</div>';
}
function rrPreviewHtml(r,m){
 const judged=m.ids.length>0;
 // Posterior score bands are not intervals for constrained ranks.
 if(!judged)return '<div class="rr-muted">まだ順位は未判定です。初回の比較から新ランキングを作ります。旧順位は初期値に使っていません。</div>';
 const genres=rrGenreMap(m.ids).tokens;
 let shown=0,divider=false;
 const html=m.order.map((id,i)=>{
   const f=filmById(id),c=m.stats.counts.get(id)||0,never=c===0;
   if(!rrRankMatches(f,genres,never))return '';
   shown++;const addDivider=never&&!divider;if(never)divider=true;
   const star=r.starJudgments?.[id];
   const starLabel=star&&rrStarOptions.find(([key])=>key===star)?.[1];
   // Keep global positions even when the visible list is filtered.
   return (addDivider?
      '<div class="rr-rank-divider">未比較の作品 '+(m.ids.length-m.seenCount)+'本（順位未判定・下位という意味ではありません）</div>':'')+
     '<div class="rr-rank-row'+(never?' rr-rank-unseen':'')+'"><b>'+
       (never?'—':(i+1))+'</b>'+
       '<button type="button" class="rr-rank-title-button" data-rr-rank-detail="'+encodeURIComponent(id)+'">'+
       esc(displayTitle(f))+' <span class="rr-rank-star'+(starLabel?'':' rr-rank-star-unset')+'">'+
       (starLabel||'星未判定')+'</span><small>'+(never?'未比較・順位未判定':
         c+' ペア判断 · 暫定順位')+'</small></button>'+
       '<button type="button" class="rr-rank-edit-button" data-rr-rank-edit="'+encodeURIComponent(id)+'">比較・修正</button></div>';
 }).join('');
 return '<div class="rr-muted">表示 '+shown+' / '+m.ids.length+'作品（順位は全体での位置）</div>'+
  '<div class="rr-muted">作品名をタップで詳細。「比較・修正」で直接対戦の一覧と近隣作品への即判定ができます。</div>'+

   '<div class="rr-rank-scroll">'+(html||'<div class="rr-muted">条件に一致する作品はありません。</div>')+'</div>';
}

function rrHeldKey(r,edge){
 const event=r.events?.[edge.eventIndex];
 return (event?.id||'event-'+edge.eventIndex)+'|'+rrPairKey(edge.better,edge.worse);
}
function rrUnreviewedHolds(r,m){
 const accepted=new Set(Array.isArray(r.acknowledgedHolds)?r.acknowledgedHolds:[]);
 return (m.replay?.held||[]).filter(edge=>!accepted.has(rrHeldKey(r,edge)));
}
function rrAcceptHeld(key){
 const r=rrState(),m=rrModel(r);
 const edge=(m.replay?.held||[]).find(e=>rrHeldKey(r,e)===key);
 if(!edge)return;
 const accepted=new Set(Array.isArray(r.acknowledgedHolds)?r.acknowledgedHolds:[]);
 accepted.add(key);r.acknowledgedHolds=[...accepted];save();
 rrLogTab='conflicts';rrLogOpen=true;rrRender();
}
function rrRecheckHeld(key){
 const r=rrState(),m=rrModel(r);
 const edge=(m.replay?.held||[]).find(e=>rrHeldKey(r,e)===key);
 if(!edge)return;
 r.cycleReviewQueue=r.cycleReviewQueue.filter(q=>q.key!==key);
 rrCycleQueuePush(r,edge,true);
 rrLogOpen=false;rrCycleActiveKey=null;rrCycleGroups=[];rrRender();
}


function rrCycleExplanationHtml(edge){
 if(!edge||!Array.isArray(edge.cycleIds)||edge.cycleIds.length<2)return '';
 const ids=edge.cycleIds,steps=edge.cycleSteps||[];
 const chain=ids.concat(ids[0]).map(id=>rrTitleHtml(id)).join(' ＞ ');
 const detailed=steps.map((step,i)=>{
  const isHeld=!!step.held;
  return '<div class="rr-cycle-evidence'+(isHeld?' rr-cycle-evidence-held':'')+'">'+
    '<span class="rr-cycle-evidence-index">'+(i+1)+'</span>'+
    '<span class="rr-cycle-evidence-text">'+rrTitleHtml(step.better)+' ＞ '+rrTitleHtml(step.worse)+
    '<small>比較#'+(step.eventIndex+1)+
    (isHeld?' · 今は保留中の判断':' · 順位に採用中の判断')+
    '</small></span></div>';
 }).join('');
 return '<div class="rr-cycle-explain">'+
  '<strong>この'+ids.length+'作品で循環しています</strong>'+
  '<div class="rr-cycle-chain">'+chain+'</div>'+
  '<div class="rr-cycle-explain-note">最初の作品に戻ってしまうため、すべての「＞」を同時には満たせません。</div>'+
  (steps.length?'<details class="rr-cycle-details"'+(steps.length<=5?' open':'')+'>'+
  '<summary>各矢印の根拠（'+steps.length+'件の比較）</summary>'+
  '<div class="rr-cycle-evidences">'+detailed+'</div></details>':'')+
  '</div>';
}

function rrConflictsHtml(r,m){
 const cycles=m.stats.cycles.slice(0,200),contradictions=m.stats.contradictions.slice(0,100);
 const detail='<div class="rr-muted">新ランキングは最新の直接比較を優先します。判断が循環する場合、古い制約は一時保留し、記録自体は残します。再検証すると新しい判断が優先されます。</div>';
 const c=cycles.length?cycles.map((ids,i)=>
  '<div class="rr-hrow"><span>'+ids.concat(ids[0]).map(id=>rrTitleHtml(id)).join(' ＞ ')+
  '</span><button data-rr-cycle="'+i+'">再比較</button></div>').join(''):
  '<div class="rr-muted">現時点で循環は検出されていません。</div>';
 const p=contradictions.length?contradictions.map((p,i)=>
  '<div class="rr-hrow"><span>'+rrTitleHtml(p.a)+' ↔ '+rrTitleHtml(p.b)+
  '（逆方向 '+p.winsA+' / '+p.winsB+' 回）</span><button data-rr-pair="'+i+'">再比較</button></div>').join(''):
  '<div class="rr-muted">同じ2本で反対の判断になった組はありません。</div>';
 const held=m.replay?.held||[],pending=rrUnreviewedHolds(r,m);
 const rows=pending.length?pending.map((edge,i)=>{
  const event=r.events[edge.eventIndex],key=rrHeldKey(r,edge);
  const pos=new Map(m.order.map((id,j)=>[id,j+1]));
  const trio=(event?.displayIds||event?.ids||[]).map(id=>
   rrTitleHtml(id)).join(' / ');
  return '<div class="rr-hrow rr-held-row"><div class="rr-held-main"><b>判断 '+(i+1)+'</b> '+rrTitleHtml(edge.better)+' ＞ '+rrTitleHtml(edge.worse)+
   '<small>比較#'+(edge.eventIndex+1)+' · 元の3作品：'+trio+'</small>'+
   rrCycleExplanationHtml(edge)+
   '<small>現在の暫定順位：'+rrTitleHtml(edge.better)+' '+(pos.get(edge.better)||'—')+'位 / '+
   rrTitleHtml(edge.worse)+' '+(pos.get(edge.worse)||'—')+'位</small></div>'+
   '<div class="rr-held-buttons"><button data-rr-recheck="'+encodeURIComponent(key)+'">再比較</button>'+
   '<button data-rr-accept="'+encodeURIComponent(key)+'">保留を了承</button></div></div>';
 }).join(''):'<div class="rr-muted">未確認の保留判断はありません。</div>';
 return '<div class="rr-review-intro"><strong>未確認の保留判断：'+pending.length+'組</strong>'+
  '<p>過去の判断の一部が循環し、順位に同時反映できません。「再比較」で元の3作品を選び直すか、'+
  '「保留を了承」で現在の順位を維持してください。過去ログはいずれの場合も保存されます。'+
  '了承した判断は未確認件数から除きます。</p>'+
  '<small>全保留 '+held.length+'組 / 了承済み '+(held.length-pending.length)+'組</small></div>'+
  rows+'<details class="rr-optional"><summary>過去の記録にある循環 '+m.stats.cycles.length+'組</summary>'+c+'</details>'+
  '<details class="rr-optional"><summary>直接判断の食い違い '+m.stats.contradictions.length+'組</summary>'+p+'</details>';
}
function rrExit(){
 rrLogOpen=false;rrTieOpen=false;rrTiePartner=false;rrHeldReviewFlow=false;rrCycleUndoToTriad=false;
 rrRankSelectedId=null;
 view.page='rank';save(false);renderHeader();
}
function rrOpenConflict(ids,pairsToResolve=null){
 if(!Array.isArray(ids)||ids.length!==3||new Set(ids).size!==3)return;
 rrSetTriad(ids);
 const scope=new Set(ids),pairs=(pairsToResolve||[]).filter(p=>
   Array.isArray(p)&&p.length===2&&p.every(id=>scope.has(id))&&p[0]!==p[1]);
 rrReviewPairs=[...new Set(pairs.map(p=>rrPairKey(p[0],p[1])))];
 rrLogOpen=false;rrRender();
}
function rrRender(){
 const root=document.getElementById('rerankRoot');if(!root)return;
 rrBindDetails(root);
 const r=rrState(),m=rrModel(r);
 const activeCycle=rrCycleQueueSync(r,m);
 if(!rrTriad||rrTriad.some(id=>!m.ids.includes(id)))rrSetTriad(rrChooseTriad(r,r.mode));
 const pending=rrUnreviewedHolds(r,m);
 if(pending.length&&!activeCycle&&r.heldReviewNoticeVersion!==118){
  r.heldReviewNoticeVersion=118;rrLogOpen=true;rrLogTab='conflicts';save(false);
 }
 const nSeen=[...m.stats.counts.values()].filter(n=>n>0).length,showLogs=rrLogOpen;
 const progress=rrProgress(r,m);
 const starConflicts=rrStarConflicts(r,m);
 // Preserve loaded images when a film appears in consecutive comparisons.
 const reusable=new Map();
 if(!showLogs){
  root.querySelectorAll('[data-rr-pick]').forEach(btn=>{
   const img=btn.querySelector('img.movie30-poster84');
   if(img&&img.getAttribute('src')&&img.complete&&img.naturalWidth)
    reusable.set(decodeURIComponent(btn.dataset.rrPick),img);
  });
 }
 root.innerHTML='<div class="rr-fast-shell">'+
  '<div class="rr-fast-top">'+
   '<button id="rrExit" class="rr-top-button">‹ 映画一覧</button>'+
   '<div class="rr-fast-brand"><b>新ランキング</b><small>'+m.ids.length+'作品 · '+r.events.length+'回の記録</small></div>'+
   '<button id="rrOpenSettings" class="rr-top-button" aria-label="比較の設定">設定</button>'+
  '</div>'+
  '<nav class="rr-primary-nav" aria-label="新ランキングのメニュー">'+
   '<button id="rrCompareTab" class="'+(!showLogs?'active':'')+'"'+(!showLogs?' aria-current="page"':'')+'>比較</button>'+
   [['ranks','順位'],['conflicts','見直し'+(pending.length?' '+pending.length:'')],['history','履歴'],['progress','進み具合']].map(([key,label])=>
    '<button '+(key==='history'?'id="rrOpenLog" ':'')+'data-rr-logtab="'+key+'" class="'+(showLogs&&rrLogTab===key?'active':'')+'"'+
    (showLogs&&rrLogTab===key?' aria-current="page"':'')+'>'+label+'</button>').join('')+'</nav>'+
 (showLogs?
   '<div class="rr-drawer">'+
    (rrLogTab==='history'?
     '<div class="rr-drawer-inner"><h3>比較の履歴</h3><p class="rr-muted">新しい記録から表示。再比較・取り消しができます。</p>'+
 '<details class="rr-optional"><summary>過去の順位変動を詳しく見る</summary>'+rrDeltaHtml(r,true)+rrDeltaTrendHtml(r)+
 '<button id="rrBackfill" class="rr-backfill">過去の比較も集計</button><div id="rrBackfillStatus" class="rr-muted"></div></details>'+rrHistoryHtml(r)+'</div>':
     rrLogTab==='ranks'?
     '<div class="rr-drawer-inner"><h3>新ランキング（全'+m.ids.length+'作品）</h3>'+
      '<div class="rr-muted">直接勝敗を優先・途中を再比較 · 循環で保留 '+(m.replay?.held?.length||0)+'組</div>'+
      rrRankFiltersHtml(m)+(rrRankSelectedId?rrRankWorkbenchHtml(r,m,rrRankSelectedId):'')+'<div id="rrRankResults">'+rrPreviewHtml(r,m)+'</div>'+'</div>':
     rrLogTab==='conflicts'?
     '<div class="rr-drawer-inner">'+
      (starConflicts.length?'<section class="rr-status-card"><h3>星判定と直接比較の食い違い</h3>'+
       starConflicts.map(({better,worse})=>'<div class="rr-hrow">'+rrTitleHtml(better)+' ＞ '+rrTitleHtml(worse)+
        '<small>直接比較の順番 · ← '+rrStarOptions.find(([key])=>key===r.starJudgments[better])[1]+' / → '+
        rrStarOptions.find(([key])=>key===r.starJudgments[worse])[1]+'</small></div>').join('')+'</section>':'')+
      rrConflictsHtml(r,m)+'</div>':
     rrLogTab==='progress'?rrProgressDetail(progress,r):
     '<div class="rr-drawer-inner rr-settings"><h3>次に表示する組み合わせ</h3>'+
      '<div class="rr-mode">'+
       '<button data-rr-mode="local" class="'+(r.mode==='local'?'active':'')+'">おまかせ（おすすめ）</button>'+
       '<button data-rr-mode="wide" class="'+(r.mode==='wide'?'active':'')+'">ジャンルを横断</button>'+
       '<button data-rr-mode="conflict" class="'+(r.mode==='conflict'?'active':'')+'">矛盾を確認</button></div>'+
      '<p>ふだんは「おまかせ」で進めてください。近いジャンルを中心に、別ジャンルや上位・中位の見落としも確認します。</p>'+
      '<details class="rr-optional"><summary>最初から作り直す</summary><button id="rrNew" class="rr-danger">新ランキングだけ最初からやり直す</button></details></div>')+
   '</div>':
   activeCycle&&!rrCycleUndoToTriad?rrCycleReviewHtml(r,m,activeCycle):
   '<div class="rr-fast-stage">'+
    '<div class="rr-star-controls">'+rrStarBoundaries.map(threshold=>'<button'+(threshold===4?' id="rrStarBoundary"':'')+
      ' data-rr-star-boundary="'+threshold+'" type="button">★'+threshold+'の境目を比較</button>').join('')+
    (starConflicts.length?'<button id="rrStarConflicts" type="button">星判定の食い違い '+starConflicts.length+'組</button>':'')+'</div>'+
    '<p class="rr-muted" id="rrStarBoundaryStatus" role="status"></p>'+
    (pending.length?'<button id="rrOpenPending" class="rr-pending-banner">要確認の過去判断 '+pending.length+'組 · 1組ずつ確認</button>':'')+
    '<div class="rr-fast-progress"><span>比較 <strong>'+r.events.length+'</strong> 回</span>'+
     '<span>比較済み <strong>'+nSeen+'</strong> / '+m.ids.length+' 本</span></div>'+ 
    '<button class="rr-progress-summary" id="rrOpenProgress" aria-label="ランキングの進捗と目安の詳細を開く">'+rrProgressHtml(progress)+'</button>'+(r.events.length?'<details class="rr-optional"><summary>直前の比較で動いた順位</summary>'+rrDeltaHtml(r)+rrTriadPositionsHtml(r.events[r.events.length-1])+'</details>':'')+
    '<div class="rr-genre-scope">'+esc(rrReviewPairs?.length?'再検証中：'+rrReviewPairs.length+'組の過去判断を更新':
 (()=>{const a=rrPendingJumpAudit(r,rrTriad);return a?
  '順位の大幅'+(a.direction==='up'?'上昇':'下降')+'（'+a.from+'→'+a.to+'位）の途中を検証中':
  rrScopeLabel(rrTriad)})())+'</div>'+
    '<div class="rr-fast-instruction" id="rrPickInstruction">好きな順にポスターをタップ</div>'+
    '<div class="rr-fast-sub" id="rrPickSub">1位 → 2位の2タップで次へ</div>'+
    '<div class="rr-fast-grid">'+rrTriad.map(id=>rrFilmCard(id,m,r)).join('')+'</div>'+
    '<div class="rr-fast-caption">作品名で詳細。ポスターをタップで順位を選択（長押しでも詳細）。</div>'+
   '</div>'+
   '<div class="rr-fast-bottom">'+
    '<button id="rrTieRest"'+(rrPicks.length===1?'':' hidden')+'>残り2本同格</button>'+
    '<button id="rrTieFirst"'+(rrPicks.length===1?'':' hidden')+'>1位と同格</button>'+
    '<button id="rrTieAll">3本同格</button>'+
    '<button id="rrHold">保留</button>'+
    '<button id="rrSkip">スキップ</button>'+
    '<button id="rrUndo" '+(rrPicks.length||rrTiePartner||r.events.length?'':'disabled')+'>戻す</button>'+
   '</div>')+
  '</div>';
 if(!showLogs){
  root.querySelectorAll('[data-rr-pick]').forEach(btn=>{
   const id=decodeURIComponent(btn.dataset.rrPick),img=reusable.get(id);
   const target=btn.querySelector('img.movie30-poster84');
   if(img&&target)target.replaceWith(img);
  });
 }
 const bind=(selector,fn)=>{const el=root.querySelector(selector);if(el)el.onclick=fn;};
 bind('#rrExit',rrExit);
 bind('#rrCompareTab',()=>{rrLogOpen=false;rrTiePartner=false;rrRender()});
 bind('#rrOpenSettings',()=>{rrLogOpen=true;rrLogTab='settings';rrRender()});
 bind('#rrOpenProgress',()=>{rrLogTab='progress';rrLogOpen=true;rrRender()});
 bind('#rrOpenPending',()=>{rrLogTab='conflicts';rrLogOpen=true;rrRender()});
 bind('#rrStarConflicts',()=>{rrLogTab='conflicts';rrLogOpen=true;rrRender()});
 root.querySelectorAll('[data-rr-star-boundary]').forEach(button=>button.onclick=()=>{
  const threshold=Number(button.dataset.rrStarBoundary);
  const status=root.querySelector('#rrStarBoundaryStatus');
  if(rrPicks.length){status.textContent='この比較を終えると、境目の作品に切り替えられます。';return;}
  const ids=rrStarBoundaryTriad(r,m,threshold);
  if(ids.length!==3){status.textContent='★'+threshold+'の境目で未判定の候補はありません。';return;}
  rrReviewPairs=null;rrHeldReviewFlow=false;rrSetTriad(ids);rrRender();
  root.querySelector('#rrStarBoundaryStatus').textContent='★'+threshold+'の境目で未判定の作品を優先しています。';
 });
 root.querySelectorAll('[data-rr-star]').forEach(select=>select.onchange=()=>{
  const id=decodeURIComponent(select.dataset.rrStar);
  const value=select.value;
  if(value&&!Object.hasOwn(rrStarRanges,value))return;
  r.starJudgments={...r.starJudgments};
  if(value)r.starJudgments[id]=value;
  else delete r.starJudgments[id];
  save();rrRender();
 });
 root.querySelectorAll('[data-rr-logtab]').forEach(btn=>btn.onclick=()=>{
  rrLogOpen=true;rrLogTab=btn.dataset.rrLogtab;rrTiePartner=false;
  rrRender();
  document.getElementById('page-rerank').scrollTop=0;
 });
 if(showLogs){
  bind('#rrExportProgress',rrExportProgress);
  bind('#rrHistoryMore',()=>{const page=document.getElementById('page-rerank'),y=page.scrollTop;rrHistoryLimit+=40;rrRender();page.scrollTop=y});
  if(rrLogTab==='ranks'){
   const refreshResults=()=>{
    root.querySelector('#rrRankResults').innerHTML=rrPreviewHtml(r,m);
    bindRankEdits();
   };
   const search=root.querySelector('#rrRankSearch');
   search.oninput=()=>{rrRankQuery=search.value;refreshResults()};
   root.querySelector('#rrRankFavorite').onchange=e=>{rrRankFavorite=e.target.checked;refreshResults()};
   root.querySelector('#rrRankGenre').onchange=e=>{rrRankGenre=e.target.value;refreshResults()};
   root.querySelector('#rrRankFormat').onchange=e=>{rrRankFormat=e.target.value;refreshResults()};
   root.querySelector('#rrRankOrigin').onchange=e=>{rrRankOrigin=e.target.value;refreshResults()};
   root.querySelector('#rrRankLanguage').onchange=e=>{rrRankLanguage=e.target.value;refreshResults()};
   root.querySelector('#rrRankMedia').onchange=e=>{rrRankMedia=e.target.value;refreshResults()};
   root.querySelector('#rrRankStatus').onchange=e=>{rrRankStatus=e.target.value;refreshResults()};
   root.querySelector('#rrStudioGroup').onchange=e=>{rrRankCompanyGroup=e.target.value;refreshResults()};
   root.querySelector('#rrStudioSearch').oninput=e=>{
    rrRankStudio=e.target.value;
    refreshResults();
   };
   root.querySelectorAll('[data-rr-studio-quick]').forEach(btn=>btn.onclick=()=>{
    rrRankStudio=decodeURIComponent(btn.dataset.rrStudioQuick);
    root.querySelector('#rrStudioSearch').value=rrRankStudio;
    refreshResults();
   });
   bind('#rrStudioBulk',()=>{void window.__movie30Studios?.fetchBulk()});
   bind('#rrStudioStop',()=>window.__movie30Studios?.stop());
   bind('#rrStudioClear',()=>{rrRankStudio='';rrRankCompanyGroup='';root.querySelector('#rrStudioSearch').value='';root.querySelector('#rrStudioGroup').value='';refreshResults()});
   bind('#rrRankClear',()=>{
    rrRankQuery='';rrRankGenre='';rrRankStatus='';rrRankFavorite=false;
    rrRankFormat='';rrRankOrigin='';rrRankMedia='';rrRankStudio='';rrRankLanguage='';rrRankCompanyGroup='';rrRender();
   });
   const bindRankEdits=()=>{
   root.querySelectorAll('[data-rr-rank-edit]').forEach(btn=>btn.onclick=()=>{
    const page=document.getElementById('page-rerank');
    rrRankListScroll=page?.scrollTop||0;
    rrRankSelectedId=decodeURIComponent(btn.dataset.rrRankEdit);
    rrRankNearCount=6;rrRender();
    if(page)page.scrollTop=0;
    rrPosterQueue(filmById(rrRankSelectedId));
   });
   };
   bindRankEdits();
   bind('#rrRankClose',()=>{
    rrRankSelectedId=null;rrRender();
    const page=document.getElementById('page-rerank');
    if(page)page.scrollTop=rrRankListScroll;
   });
   bind('#rrRankFilmDetail',()=>{
    if(rrRankSelectedId&&typeof openSheet==='function')openSheet(rrRankSelectedId);
   });
   root.querySelectorAll('[data-rr-rank-pair]').forEach(btn=>btn.onclick=()=>{
    if(rrRankSelectedId)rrRankQuickCompare(rrRankSelectedId,
     decodeURIComponent(btn.dataset.rrRankPair),btn.dataset.rrRankAnswer==='up');
   });
   bind('#rrRankUndoPair',rrRankUndoPair);
   bind('#rrRankMoreNearby',()=>{
    const page=document.getElementById('page-rerank'),y=page?.scrollTop||0;
    rrRankNearCount=Math.min(30,rrRankNearCount+6);rrRender();
    if(page)page.scrollTop=y;
   });
  }
  root.querySelectorAll('[data-rr-accept]').forEach(btn=>btn.onclick=()=>rrAcceptHeld(decodeURIComponent(btn.dataset.rrAccept)));
  root.querySelectorAll('[data-rr-recheck]').forEach(btn=>btn.onclick=()=>rrRecheckHeld(decodeURIComponent(btn.dataset.rrRecheck)));
  root.querySelectorAll('[data-rr-del]').forEach(btn=>btn.onclick=()=>rrDeleteEvent(btn.dataset.rrDel));
  root.querySelectorAll('[data-rr-review]').forEach(btn=>btn.onclick=()=>{
   const old=r.events.find(e=>e.id===btn.dataset.rrReview);if(!old)return;
   const ids=[...new Set(old.displayIds||old.ids||[])];
   if(ids.length===2){rrLogOpen=true;rrLogTab='ranks';rrRankSelectedId=old.editorFocus||ids[0];rrRankNearCount=6;rrRender();return;}
   if(ids.length!==3){rrCycleManualReview(old.id);return;}
   rrOpenConflict(ids,[[ids[0],ids[1]],[ids[1],ids[2]],[ids[0],ids[2]]]);
  });
  root.querySelectorAll('[data-rr-mode]').forEach(btn=>btn.onclick=()=>{
   r.mode=btn.dataset.rrMode;save(false);rrSetTriad(rrChooseTriad(r,r.mode));rrRender();
  });
  root.querySelectorAll('[data-rr-cycle]').forEach(btn=>btn.onclick=()=>{
    const ids=m.stats.cycles[Number(btn.dataset.rrCycle)];
    if(ids&&r.events.length){
     const key='manual-cycle:'+ids.slice().sort().join('|');
     r.cycleReviewQueue=r.cycleReviewQueue.filter(item=>item.key!==key);
     r.cycleReviewQueue.unshift({key,manual:true,eventId:r.events.at(-1).id,ids:ids.slice()});
     rrCycleActiveKey=null;rrCycleFromRank=false;rrLogOpen=false;rrRender();
    }
   });
  root.querySelectorAll('[data-rr-held]').forEach(btn=>btn.onclick=()=>{
   const edge=m.replay?.held?.[Number(btn.dataset.rrHeld)];if(!edge)return;
   const third=m.order.find(id=>id!==edge.better&&id!==edge.worse);
   if(third)rrOpenConflict([edge.better,edge.worse,third],[[edge.better,edge.worse]]);
  });
  root.querySelectorAll('[data-rr-pair]').forEach(btn=>btn.onclick=()=>{
   const p=m.stats.contradictions[Number(btn.dataset.rrPair)];if(!p)return;
   const third=m.order.find(x=>x!==p.a&&x!==p.b);if(third)rrOpenConflict([p.a,p.b,third],[[p.a,p.b]]);
  });
  bind('#rrBackfill',rrBackfillHistory);
   bind('#rrNew',rrNew);
 }else if(activeCycle&&!rrCycleUndoToTriad){
  root.querySelectorAll('[data-rr-cycle-edit]').forEach(btn=>btn.onclick=()=>
   rrCycleEdit(btn.dataset.rrCycleEdit,btn.dataset.action));
  bind('#rrCycleCommit',()=>rrCycleCommit(r,activeCycle));
  bind('#rrCycleUndo',rrCycleUndoPick);
  bind('#rrCycleUndoTriad',rrCycleUndoPreviousTriad);
  bind('#rrCycleReset',()=>{
   rrCycleEditUndo.push(rrCycleGroups.map(g=>g.slice()));
   const positions=new Map(m.order.map((id,i)=>[id,i]));
   rrCycleGroups=activeCycle.ids.slice().sort((a,b)=>positions.get(a)-positions.get(b)).map(id=>[id]);rrRender();
  });
  bind('#rrCycleDefer',rrCycleDefer);
 }else{
  root.querySelectorAll('[data-rr-pick]').forEach(btn=>{
   const id=decodeURIComponent(btn.dataset.rrPick);
   btn.onclick=e=>{
    if(btn.dataset.rrLongPressed==='1'){
     const recent=Date.now()-Number(btn.dataset.rrDetailOpenedAt||0)<850;
     btn.dataset.rrLongPressed='';btn.dataset.rrDetailOpenedAt='';
     if(recent){e.preventDefault();return}
    }
    rrPick(id);
   };
   // Long press opens the app's existing film details, without selecting a rank.
   let pressTimer=null,startX=0,startY=0,opened=false;
   const cancel=()=>{if(pressTimer!==null){clearTimeout(pressTimer);pressTimer=null}};
   const openDetail=()=>{
    cancel();opened=true;btn.dataset.rrLongPressed='1';
    btn.dataset.rrDetailOpenedAt=String(Date.now());
    if(typeof openSheet==='function')openSheet(id);
   };
   btn.addEventListener('pointerdown',e=>{
    if(e.button!==0||rrLogOpen)return;
    opened=false;startX=e.clientX;startY=e.clientY;
    cancel();pressTimer=setTimeout(openDetail,520);
   });
   btn.addEventListener('pointermove',e=>{
    if(Math.abs(e.clientX-startX)>14||Math.abs(e.clientY-startY)>14)cancel();
   });
   btn.addEventListener('pointerup',cancel);
   btn.addEventListener('pointercancel',cancel);
   btn.addEventListener('pointerleave',cancel);
   btn.addEventListener('contextmenu',e=>{e.preventDefault();if(!opened)openDetail()});
  });
  bind('#rrTieRest',rrTieRest);
  bind('#rrTieFirst',()=>{if(rrTiePartner){rrTiePartner=false;rrPaintSelection()}else rrTieWithFirst()});
  bind('#rrTieAll',rrTieAll);
  bind('#rrHold',()=>rrCommit('hold'));
  bind('#rrSkip',rrSkip);
  bind('#rrUndo',rrUndoEvent);
  rrPaintSelection();
  for(const id of rrTriad){
   const f=filmById(id);if(!f)continue;
   rrPosterQueue(f);
   // Display cached posters even when the remote credential has been removed.
   const img=root.querySelector('[data-rr-pick="'+encodeURIComponent(id)+'"] img.movie30-poster84');
   const url=rrPosterSource(f,rrPosterSize());
   if(img&&url&&img.getAttribute('src')!==url)img.src=url;
  }
  rrWarmNext(r);
 }
}
function rrInstall(){
 if(document.getElementById('page-rerank'))return;
 const tabs=document.querySelector('.tabs'),rankTab=tabs?.querySelector('[data-page="rank"]');
 if(!tabs||!rankTab)return;
 const tab=document.createElement('button');tab.className='tab';tab.dataset.page='rerank';tab.textContent='新ランキング';
 rankTab.insertAdjacentElement('afterend',tab);
 const page=document.createElement('section');page.id='page-rerank';page.className='page';
 page.innerHTML='<main id="rerankRoot"></main>';
 const rankPage=document.getElementById('page-rank');rankPage.insertAdjacentElement('afterend',page);
 tab.onclick=()=>{view.page='rerank';save(false);renderHeader()};
 const baseHeader=renderHeader;
 renderHeader=function(...args){
  const value=baseHeader.apply(this,args);
  const open=view.page==='rerank';
  document.body.classList.toggle('rr-immersive-on',open);
  if(open)rrRender();
  return value;
 };
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||view.page!=='rerank')return;
  if(rrTiePartner){rrTiePartner=false;rrRender()}
  else if(rrLogOpen){rrLogOpen=false;rrRender()}
  else rrExit();
 });
 window.__movie30RerankV120={build:BUILD,render:rrRender,model:()=>rrModel(rrState()),
    newSession:rrNew,choose:rrPick,undo:rrUndoEvent};
}


const rrStyle=document.createElement('style');
rrStyle.id='movie30-rerank-fast-v101-style';
rrStyle.textContent=`
body.rr-immersive-on{overflow:hidden}
body.rr-immersive-on #sheetBg{z-index:16000!important}
body.rr-immersive-on .rr-fast-card,body.rr-immersive-on .rr-fast-poster img{
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;
}
body.rr-immersive-on .rr-fast-poster img{pointer-events:none}

body.rr-immersive-on #page-rerank{position:fixed!important;inset:0!important;display:block!important;z-index:11000;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#090f19;color:#f1f5fa;padding:calc(env(safe-area-inset-top,0px) + 7px) max(9px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 6px) max(9px,env(safe-area-inset-left,0px))}
#rerankRoot{height:100%;min-height:100%;max-width:860px;margin:0 auto;box-sizing:border-box}
.rr-fast-shell{min-height:100%;display:flex;flex-direction:column;position:relative;gap:8px}
.rr-fast-top{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:8px;align-items:center;padding:5px 1px 10px;border-bottom:1px solid #2a3d55;position:relative;z-index:2}
.rr-fast-brand{text-align:center;line-height:1.2}.rr-fast-brand b{display:block;font-size:17px;white-space:nowrap}.rr-fast-brand small{display:block;font-size:10px;color:#9aaec9;margin-top:4px}
.rr-top-button{border:1px solid #435976;background:#17283e;color:#e8eff8;border-radius:9px;padding:10px 5px;font-size:12px;white-space:nowrap;min-height:40px}
.rr-fast-top .rr-top-button:last-child{background:#244575;font-weight:700}
.rr-fast-stage{flex:1;display:flex;flex-direction:column;justify-content:center;gap:9px;padding:12px 0}
.rr-fast-progress{display:flex;justify-content:space-between;gap:12px;color:#afbdd1;font-size:12px}
.rr-fast-progress strong{color:#edf4ff;font-size:15px}
.rr-fast-instruction{text-align:center;font-weight:850;font-size:clamp(19px,5.1vw,29px);line-height:1.25;margin-top:3px}
.rr-fast-sub{text-align:center;color:#a7bbd5;font-size:12px;margin-top:-4px}
.rr-fast-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:7px;margin:7px 0;width:100%}
.rr-fast-film{min-width:0;width:100%;max-width:280px;justify-self:center}
.rr-fast-rank{margin-top:4px;color:#b8cbe3;font-size:12px;text-align:center}
.rr-fast-rank summary{min-height:44px;align-content:center;cursor:pointer;touch-action:manipulation}
.rr-fast-rank-value{padding:4px 2px 8px;color:#f5f8ff;font-weight:700}
.rr-star-select{max-width:100%;width:100%;min-height:38px;padding:5px;border:1px solid #39516e;border-radius:8px;background:#132238;color:#e8f0fa;font-size:16px}
.rr-star-controls{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:5px}.rr-star-controls button{min-height:40px}
#rrStarBoundaryStatus:empty{display:none}
.rr-fast-card{display:flex;flex-direction:column;text-align:left;min-width:0;width:100%;padding:0 0 11px;overflow:hidden;background:#142034;border:2px solid #3a4e69;color:#f5f8ff;border-radius:12px;cursor:pointer;appearance:none;-webkit-appearance:none;touch-action:manipulation;transition:transform .09s,border-color .09s,background .09s}
.rr-fast-card:active{transform:scale(.974)}
.rr-fast-card.rr-picked-first{border-color:#f7d16a;background:#293049;box-shadow:0 0 0 2px rgba(247,209,106,.25)}
.rr-fast-card.rr-picked-second{border-color:#98c7ff}
.rr-fast-poster{display:block;position:relative;aspect-ratio:2/3;width:100%;overflow:hidden;background:linear-gradient(145deg,#263954,#0d1828)}
.rr-fast-poster img{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rr-fast-poster img:not([src]){display:none}
.rr-placeholder{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;letter-spacing:.12em;color:#6f83a0}
.rr-fast-badge{position:absolute;left:5px;top:5px;padding:5px 7px;min-width:33px;border-radius:7px;background:rgba(4,10,21,.82);color:#e9f1ff;font-weight:800;font-size:12px;text-align:center}
.rr-picked-first .rr-fast-badge{color:#1c1b10;background:#f4d267}
.rr-fast-title{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:45px;font-size:clamp(11px,2.9vw,15px);font-weight:750;line-height:1.35;overflow-wrap:anywhere;padding:9px 6px 0}
.rr-fast-year{margin-top:auto;padding:3px 6px 0;font-size:10px;color:#9dafc8}
.rr-fast-caption{text-align:center;font-size:11px;line-height:1.5;color:#7f91ad;margin-top:2px}
.rr-fast-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px;padding:12px 0 3px;border-top:1px solid #243752;position:sticky;bottom:0;background:#090f19;z-index:2}
 .rr-fast-bottom button{flex:1 1 auto;min-height:43px;border:1px solid #3c4c62;border-radius:9px;padding:7px 3px;font-size:11px;font-weight:700;color:#e2eefa;background:#18283b;white-space:nowrap}
.rr-fast-bottom button[hidden]{display:none!important}.rr-fast-bottom button:disabled{opacity:.38}.rr-fast-bottom button.active{background:#315b8e;border-color:#9cc8ff}
.rr-drawer{flex:1;min-height:0;padding-bottom:30px}
.rr-drawer-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:10px 0 15px;position:sticky;top:0;background:#090f19;padding:6px 0;z-index:2}
.rr-drawer-tabs button{background:#14253b;border:1px solid #394e6a;color:#b8c7db;border-radius:9px;padding:11px 5px;font-size:12px}
.rr-drawer-tabs button.active{background:#2a4c81;color:#fff;border-color:#689af4;font-weight:800}
.rr-drawer-inner{padding:0 3px 20px}.rr-drawer-inner h3{font-size:17px;margin:8px 0 12px}
.rr-muted{color:#a6b6cd;line-height:1.55;font-size:12px}
.rr-hrow{display:flex;align-items:center;gap:8px;padding:10px 3px;border-bottom:1px solid #2b3c55;font-size:12px}
.rr-hrow b{color:#7397cb;flex:none;min-width:25px}.rr-hrow span{flex:1;overflow-wrap:anywhere}
.rr-hrow button,.rr-settings button{border-radius:8px;border:1px solid #405c7a;background:#192c45;color:#edf5ff;padding:8px;font-size:11px}
.rr-settings p{font-size:12px;color:#aabbcf;line-height:1.7;margin:15px 0}.rr-settings .rr-mode{display:flex;flex-wrap:wrap;gap:6px}
.rr-settings .rr-mode button.active{background:#28558b;border-color:#78b3ff}
.rr-settings .rr-danger{border-color:#95545b;background:#4e252b;margin-top:20px}
.rr-rank-scroll{overflow:visible;max-height:none;margin-top:12px;border-top:1px solid #394351}
.rr-rank-row{display:grid;grid-template-columns:32px minmax(0,1fr) 65px;gap:9px;padding:10px 3px;border-bottom:1px solid #283a4d;align-items:center;font-size:12px}
.rr-rank-row b{color:#a6beeb}.rr-rank-row small{color:#8b9ab0;text-align:right;font-size:10px}
.rr-rank-star{display:inline-block;color:#ffe2a3;background:#30291c;border:1px solid #665233;border-radius:5px;padding:1px 5px;font-size:11px;white-space:nowrap}
.rr-rank-star-unset{color:#aabbd0;background:transparent;border-color:transparent}
.rr-tie-backdrop{position:fixed;z-index:11010;inset:0;background:rgba(2,6,13,.76);display:flex;align-items:center;justify-content:center;padding:15px}
.rr-tie-dialog{background:#17263d;border:1px solid #53729d;border-radius:15px;width:min(100%,560px);max-height:84dvh;overflow-y:auto;padding:14px}
.rr-tie-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:12px;font-size:15px}
.rr-tie-head button,.rr-tie-options button{border:1px solid #3b587c;color:#edf4ff;background:#203958;border-radius:8px;padding:10px}
.rr-tie-options{display:flex;flex-direction:column;gap:7px}
.rr-tie-options button{text-align:left;font-size:12px;line-height:1.4;white-space:normal}

.rr-progress-summary{width:100%;background:#15263b;color:#e9f2ff;border:1px solid #3c587b;border-radius:9px;padding:9px 11px;text-align:left;margin:0;cursor:pointer}
.rr-progress-intro{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px}
.rr-progress-intro strong{color:#e5efff}.rr-progress-intro span{font-size:11px;color:#c5d9fb;font-weight:750}
.rr-progress-meter{height:5px;overflow:hidden;background:#2b3c52;border-radius:8px;margin:8px 0 4px}
.rr-progress-meter>span{height:100%;display:block;background:#759fe4;border-radius:8px}
.rr-progress-sublabel{color:#a9bbd3;font-size:10px}
.rr-progress-big{font-size:19px;font-weight:750;color:#d3e4ff}
.rr-progress-details>p{font-size:12px;line-height:1.6;color:#aabbd2;margin:11px 0}
.rr-progress-figures{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:17px 0}
.rr-progress-figures>div{padding:12px;background:#15263b;border:1px solid #2d415b;border-radius:10px}
.rr-progress-figures strong{display:block;font-size:18px}.rr-progress-figures small{display:block;font-size:10px;color:#aebbd0;line-height:1.45;margin-top:5px}
.rr-progress-drift{display:flex;flex-direction:column;gap:7px;margin:11px 0;color:#adc2da;font-size:12px;line-height:1.5}

.rr-delta-trend{border:1px solid #344b67;border-radius:9px;padding:11px;margin:12px 0;display:flex;flex-direction:column;gap:6px}
.rr-delta-trend strong{font-size:12px;color:#e5eeff}
.rr-delta-bars{height:76px;display:flex;align-items:end;gap:3px;border-bottom:1px solid #496180}
.rr-delta-bars>div{flex:1;min-width:2px;background:#83ace6;border-radius:2px 2px 0 0}
.rr-delta-axis{display:flex;justify-content:space-between;color:#90a9c7;font-size:10px}
.rr-delta-trend small{color:#abc1db;font-size:11px;line-height:1.5}

.rr-triad-moves{border:1px solid #405879;border-radius:9px;padding:9px 10px;background:#121e2e;display:flex;flex-direction:column;gap:7px}
.rr-triad-moves>strong{font-size:11px;color:#dceaff}.rr-triad-moves>small{color:#829bb9;font-size:9px}
.rr-triad-pos-list{display:flex;flex-direction:column;gap:5px}
.rr-triad-pos-row{display:grid;grid-template-columns:minmax(0,1fr) auto 38px;gap:8px;align-items:center;font-size:11px;line-height:1.35}
.rr-triad-pos-row>span{color:#d2e1f6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rr-triad-pos-row>b{font-size:11px;font-weight:750;white-space:nowrap;color:#eff5ff}
.rr-triad-pos-row>small{text-align:right;color:#b4c5dc;font-size:10px;white-space:nowrap}
.rr-triad-pos-row>small.rr-triad-rise{color:#8fd4a6}.rr-triad-pos-row>small.rr-triad-fall{color:#f1b7a8}
.rr-triad-unrecorded{color:#98afca;font-size:11px;padding:4px 1px}
.rr-hrow .rr-triad-moves{margin-top:9px;padding:8px;background:#102238}
.rr-hrow .rr-triad-pos-row{grid-template-columns:minmax(0,1fr) auto 34px}
@media(max-width:390px){.rr-triad-pos-row{gap:5px;grid-template-columns:minmax(0,1fr) auto 30px}.rr-triad-pos-row>b{font-size:10px}}

.rr-genre-log{display:block;color:#90b9d4;font-size:10px;margin-top:4px}
.rr-genre-scope{text-align:center;color:#93badc;font-size:11px;line-height:1.4;font-weight:700}
.rr-genre-progress{margin:12px 0 15px}
.rr-genre-row{display:flex;justify-content:space-between;gap:7px;border-bottom:1px solid #2e4058;padding:9px 2px;align-items:center}
.rr-genre-row strong{font-size:12px;flex:0 0 28%;color:#dce7f8}
.rr-genre-row span{font-size:10px;color:#97acc8;text-align:right;line-height:1.45}
.rr-delta-summary{border:1px solid #3c587b;background:#112235;border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:4px;font-size:11px;line-height:1.4}
.rr-delta-summary strong{font-size:12px;color:#dce9fc}.rr-delta-summary span{color:#b4cae6}.rr-delta-summary small{color:#91a7bf;font-size:10px}
.rr-delta-line{display:block;margin-top:5px;color:#95b9ed;font-size:10px;line-height:1.5}
.rr-backfill{width:100%;border:1px solid #49628a;color:#d8e9ff;background:#182b47;border-radius:9px;padding:11px;font-size:12px;margin:11px 0}
.rr-rank-divider{padding:12px 7px;font-size:12px;font-weight:750;color:#a8beda;border-top:1px solid #3a526d;background:#142337}.rr-rank-unseen{opacity:.65}@media(min-width:700px){.rr-fast-shell{min-height:calc(100dvh - 45px)}.rr-fast-stage{padding:18px 20px}.rr-fast-grid{gap:15px}.rr-fast-card{max-width:280px;justify-self:center}.rr-fast-title{padding:12px 10px 0;min-height:64px}.rr-fast-bottom button{font-size:13px}}
@media(max-width:365px){.rr-drawer-tabs button{font-size:9px}.rr-fast-grid{gap:4px}.rr-fast-title{font-size:10px;padding:7px 4px 0}.rr-fast-bottom button{font-size:10px}.rr-fast-brand b{font-size:15px}}
`;
rrStyle.textContent += '\n#rerankRoot .rr-detail-link{border:0;background:transparent;color:inherit;font:inherit;text-align:inherit;padding:2px 0;cursor:pointer;text-decoration:underline;text-decoration-color:#6b859e;text-underline-offset:3px;overflow-wrap:anywhere}.rr-detail-link:focus-visible{outline:2px solid #91d5ff;outline-offset:2px}.rr-fast-title .rr-detail-link{display:block;padding:4px 0}.rr-rank-filters{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.rr-rank-filters input{flex:1 1 100%;min-width:0;font-size:16px}.rr-rank-filters select{flex:1 1 calc(50% - 8px);min-width:0;font-size:16px}.rr-rank-filters button{border:1px solid #6686b5;border-radius:8px;background:#284568;color:#eef7ff;padding:9px;font-size:12px}\n';
rrStyle.textContent += "\n.rr-rank-row{grid-template-columns:32px minmax(0,1fr) 88px;gap:7px}\n.rr-rank-title-button{background:transparent;border:0;text-align:left;color:#f3f8ff;font-size:13px;font-weight:700;padding:4px;min-width:0;overflow-wrap:anywhere}\n.rr-rank-title-button small{display:block;color:#9eb5d1;font-size:10px;font-weight:400;text-align:left;margin-top:4px}\n.rr-rank-edit-button{background:#284568;border:1px solid #6686b5;color:#eef7ff;border-radius:8px;font-size:11px;font-weight:700;padding:9px 3px;min-height:38px}\n.rr-rank-workbench{margin:14px 0 18px;padding:12px 10px;border:1px solid #6383ad;border-radius:13px;background:#15263d}\n.rr-rank-work-header{display:flex;justify-content:space-between;align-items:center;gap:10px}\n.rr-rank-work-header strong{font-size:15px;color:#ffe1b0}\n.rr-rank-work-header button,.rr-rank-work-feature button,.rr-rank-workbench #rrRankUndoPair,.rr-rank-workbench #rrRankMoreNearby{background:#284875;border:1px solid #6085bb;color:#f1f8ff;border-radius:8px;padding:10px 8px;font-size:11px;font-weight:750}\n.rr-rank-work-feature{display:flex;align-items:center;gap:13px;margin:15px 1px 12px}\n.rr-rank-work-feature img,.rr-rank-work-placeholder{height:106px;width:72px;object-fit:cover;border-radius:7px;background:#30445e;flex:none}\n.rr-rank-work-feature>div:last-child{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0}\n.rr-rank-work-feature strong{font-size:18px;overflow-wrap:anywhere;line-height:1.35}\n.rr-rank-work-feature small{font-size:11px;color:#b2c9e7}\n.rr-rank-workbench #rrRankUndoPair{display:block;width:100%;margin:8px 0;color:#ffe9bc;border-color:#a27b48;background:#433927}\n.rr-rank-work-section{border-top:1px solid #3b5877;padding:12px 0 7px}\n.rr-rank-work-section h4{font-size:14px;margin:1px 0 8px;color:#ebf3ff}\n.rr-rank-work-section h5{font-size:12px;color:#bdd4ef;margin:12px 0 7px}\n.rr-rank-work-section .rr-muted{font-size:11px}\n.rr-rank-work-row{border-bottom:1px solid #31465f;padding:10px 4px}\n.rr-rank-work-item{display:flex;align-items:flex-start;gap:7px}\n.rr-rank-work-pos{color:#a7c4e4;font-size:11px;min-width:46px;font-weight:800;margin-top:4px}\n.rr-rank-work-name{border:0;background:transparent;color:#f4f8ff;text-align:left;font-size:13px;line-height:1.4;font-weight:750;padding:2px 0;overflow-wrap:anywhere;flex:1}\n.rr-rank-work-meta{display:block;font-size:10px;color:#abbfda;padding:3px 0 7px 53px}\n.rr-inline-pair-controls{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px}\n.rr-inline-pair-controls button{background:#263d58;color:#f2f6ff;border:1px solid #5279a4;border-radius:9px;min-height:40px;padding:9px 3px;font-size:11px;font-weight:750}\n.rr-inline-pair-controls button.current{background:#284a3b;color:#e0ffe9;border-color:#608d71}\n.rr-rank-workbench #rrRankMoreNearby{display:block;width:100%;margin-top:12px}\n.rr-rank-title-button:focus-visible,.rr-rank-edit-button:focus-visible,.rr-inline-pair-controls button:focus-visible{outline:2px solid #7ab1ff;outline-offset:2px}\n@media(max-width:365px){.rr-rank-row{grid-template-columns:28px minmax(0,1fr) 78px;gap:5px}.rr-inline-pair-controls button{font-size:10px}.rr-rank-work-pos{min-width:36px}.rr-rank-work-meta{padding-left:43px}}\n";
rrStyle.textContent += "\n.rr-studio-filter{width:100%;min-width:0;border:1px solid #526983;border-radius:10px;background:#132438;padding:11px;margin-top:2px}\n.rr-studio-filter summary{font-size:13px;color:#d8e9fc;font-weight:750;cursor:pointer;line-height:1.5;overflow-wrap:anywhere}\n.rr-studio-filter label{font-size:11px;color:#a9bfd9;display:block;margin:12px 0 5px}\n.rr-studio-filter input{width:100%;font-size:16px;box-sizing:border-box;min-width:0}\n.rr-studio-filter small{display:block;margin-top:9px;font-size:10px;color:#aabbd3;line-height:1.55}\n.rr-studio-favorites{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0}\n.rr-rank-filters .rr-studio-favorites button{padding:6px 8px;font-size:10px;color:#d0e4f9;background:#223a56}\n.rr-studio-actions{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0 0}\n.rr-rank-filters .rr-studio-actions button{padding:9px 8px;font-size:11px}\n#rrStudioStats{line-height:1.55;font-size:11px}\n";
rrStyle.textContent += "\n.rr-fixedness{margin:10px 0 16px;padding:12px;border:1px solid #475f7d;border-radius:10px;background:#152237}.rr-fixedness h3{font-size:15px;margin:0 0 8px;color:#f3f6ff}.rr-fixedness p{font-size:11px;line-height:1.6;margin:8px 0}.rr-fixedness-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.rr-fixedness-stats>div{border:1px solid #3b5271;background:#112034;border-radius:8px;padding:10px 7px}.rr-fixedness-stats strong{display:block;font-size:23px;color:#e9f5ff}.rr-fixedness-stats small{display:block;color:#a9bfda;font-size:10px;margin-top:3px}";
rrStyle.textContent += "\n.rr-pending-banner{display:block;width:100%;padding:11px 10px;border-radius:9px;\n border:1px solid #bd9550;color:#fff2d7;background:#3d3022;\n font-size:12px;font-weight:800;text-align:center}\n.rr-review-intro{padding:12px;margin:6px 0 12px;background:#18273b;\n border:1px solid #526a8a;border-radius:10px}\n.rr-review-intro strong{font-size:16px}\n.rr-review-intro p{font-size:12px;line-height:1.65;margin:8px 0;color:#d6e4f5}\n.rr-review-intro small{font-size:11px;color:#b4c7db}\n.rr-held-row{display:flex;flex-direction:column;align-items:stretch;gap:9px}\n.rr-held-row span{min-width:0;overflow-wrap:anywhere}\n.rr-held-row small{display:block;margin-top:4px;color:#b7c6d9;font-size:11px}\n.rr-held-buttons{display:flex;gap:7px;justify-content:flex-end}\n.rr-held-buttons button{padding:9px 13px;border-radius:8px;min-height:36px;\n border:1px solid #56739a;background:#1d395c;color:#eff7ff;font-size:12px}\n.rr-held-buttons button:last-child{background:#304132;border-color:#718675}\n";
rrStyle.textContent += "\n.rr-cycle-screen{display:flex;flex-direction:column;gap:12px;padding:10px 4px 18px;max-width:740px;margin:0 auto}\n.rr-cycle-heading{background:#1c2d43;border:1px solid #57718f;border-radius:12px;padding:14px}\n.rr-cycle-heading strong{color:#ffdb9e;font-size:19px}\n.rr-cycle-heading p{font-size:13px;line-height:1.65;color:#e1eaf4;margin:9px 0}\n.rr-cycle-heading small{display:block;color:#a8bdd1;font-size:11px;line-height:1.65}\n.rr-cycle-picked{display:grid;gap:5px;min-height:35px}\n.rr-cycle-choice{padding:9px 12px;border:1px solid #476d99;border-radius:8px;background:#163355;\nfont-size:13px;line-height:1.4}\n.rr-cycle-choice b{display:inline-block;min-width:36px;color:#9cceff}\n.rr-cycle-instruction{font-size:13px;font-weight:800;color:#fff4dc;text-align:center}\n.rr-cycle-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n.rr-cycle-card{display:flex;align-items:center;gap:10px;padding:8px;border:1px solid #59749a;\nborder-radius:10px;background:#15263d;color:#eff7ff;min-height:74px;text-align:left;font-size:13px;\nfont-weight:750;min-width:0;overflow-wrap:anywhere}\n.rr-cycle-card img,.rr-cycle-no-poster{width:43px;height:60px;object-fit:cover;border-radius:5px;\nbackground:#31435b;flex:none}\n.rr-cycle-card small{display:block;margin-top:4px;color:#a8bcd3;font-weight:400}\n.rr-cycle-actions{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}\n.rr-cycle-actions button{border:1px solid #5c7596;border-radius:8px;background:#244366;\ncolor:#eaf4ff;font-size:12px;padding:10px 12px;min-height:40px}\n.rr-cycle-actions button.active{background:#6c4e20;color:#fff7db;border-color:#f1c36e}\n.rr-cycle-actions button:disabled{opacity:.3}\n.rr-cycle-actions #rrCycleDefer{background:#24303c;color:#c4ceda}\n@media(max-width:400px){.rr-cycle-cards{grid-template-columns:1fr}.rr-cycle-card{min-height:62px}\n.rr-cycle-card img,.rr-cycle-no-poster{width:36px;height:50px}}\n";
rrStyle.textContent += "\n.rr-cycle-prev-triad{width:100%;background:#19375c!important;border:1px solid #7098c9!important;font-weight:800!important;margin-top:4px}.rr-cycle-prev-triad:disabled{opacity:.35;cursor:default}.rr-cycle-longpress-note{text-align:center;font-size:11px;margin-top:-7px}body.rr-immersive-on .rr-cycle-card{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}body.rr-immersive-on .rr-cycle-card img{pointer-events:none;user-select:none;-webkit-user-select:none}";
rrStyle.textContent += "\n.rr-cycle-explain{margin:12px 0 4px;border:1px solid #627c9b;border-radius:10px;\n background:#122c47;padding:11px 12px;min-width:0}\n.rr-cycle-explain>strong{display:block;font-size:13px;color:#f5d6a3;margin-bottom:7px}\n.rr-cycle-chain{font-size:14px;font-weight:800;color:#f9f7ea;line-height:1.75;\n overflow-wrap:anywhere;white-space:normal}\n.rr-cycle-explain-note{font-size:11px;color:#a9c5df;margin-top:8px;line-height:1.55}\n.rr-cycle-details{margin-top:10px}\n.rr-cycle-details summary{cursor:pointer;padding:6px 0;font-size:12px;color:#add6ff;\n font-weight:750}\n.rr-cycle-evidences{display:flex;flex-direction:column;gap:6px;padding-top:8px}\n.rr-cycle-evidence{display:flex;align-items:flex-start;gap:9px;padding:7px;\n border-radius:7px;background:#203a56}\n.rr-cycle-evidence-held{background:#4c3026;border:1px solid #bc8059}\n.rr-cycle-evidence-index{display:flex;align-items:center;justify-content:center;\n border-radius:50%;background:#365b80;color:#eef7ff;min-width:22px;height:22px;\n font-size:11px;font-weight:800}\n.rr-cycle-evidence-held .rr-cycle-evidence-index{background:#98633e}\n.rr-cycle-evidence-text{flex:1;min-width:0;overflow-wrap:anywhere;font-size:12px;\n line-height:1.45;color:#f1f6ff}\n.rr-cycle-evidence-text small{display:block;color:#aec9df;font-size:10px;\n margin-top:4px}\n.rr-cycle-evidence-held .rr-cycle-evidence-text small{color:#ffddb8}\n.rr-cycle-heading .rr-cycle-explain{background:#10263a}\n";
rrStyle.textContent += '\n.rr-cycle-order{display:flex;flex-direction:column;gap:8px}.rr-cycle-order-row{display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;gap:8px;border:1px solid #496b94;border-radius:10px;padding:10px;background:#162a43}.rr-cycle-order-row>b{font-size:13px;color:#a9cdf4}.rr-cycle-order-names{font-size:14px;font-weight:700}.rr-cycle-order-controls{grid-column:2;display:flex;flex-wrap:wrap;gap:7px}.rr-cycle-order-controls button{min-width:42px;min-height:38px;border:1px solid #6489b5;border-radius:8px;background:#29496f;color:#eff7ff;font-size:12px;padding:7px 9px}.rr-cycle-order-controls button:disabled{opacity:.3}#rrCycleCommit{background:#29563e;border-color:#80c698;font-weight:800}\n';
rrStyle.textContent += '\n.rr-fast-top{position:sticky;top:-7px;background:#090f19;z-index:12;padding-top:10px}.rr-primary-nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;position:sticky;top:58px;z-index:11;background:#090f19;padding:4px 0 10px;border-bottom:1px solid #293e58}.rr-primary-nav button{border:1px solid #39516e;border-radius:9px;color:#bbcee4;background:#132238;min-height:42px;font-size:12px;font-weight:700;padding:8px 2px;white-space:nowrap}.rr-primary-nav button.active{background:#284f7a;color:white;border-color:#8cc6ff}.rr-drawer{border:0;background:transparent;border-radius:0}.rr-drawer-inner{padding:9px 2px}.rr-drawer-inner>h3{font-size:19px;margin:6px 0 10px}.rr-optional{border:1px solid #344e6e;border-radius:10px;padding:10px;margin:10px 0;color:#bed0e5}.rr-optional>summary,.rr-rank-work-section>summary{cursor:pointer;font-size:12px;font-weight:750;padding:3px 0}.rr-status-card{margin:12px 0;padding:13px;border:1px solid #385775;border-radius:12px;background:#122238}.rr-status-card h3{font-size:15px;margin:0 0 8px}.rr-status-card p{font-size:12px;line-height:1.65}.rr-rank-workbench{margin-top:10px}.rr-rank-work-header button{font-size:11px}.rr-rank-work-section[open]>summary{margin-bottom:10px}.rr-progress-summary{margin-bottom:3px}.rr-progress-figures strong{font-size:25px!important}@media(max-width:365px){.rr-primary-nav button{font-size:11px}.rr-primary-nav{gap:3px}}\n';
window.addEventListener('movie30-studio-update',()=>{
 const root=document.getElementById('rerankRoot');
 const badge=root?.querySelector('#rrStudioStats');
 if(badge)badge.textContent=rrStudioStatsHtml();
 if(rrLogOpen&&rrLogTab==='ranks'){
  const r=rrState(),m=rrModel(r),results=root?.querySelector('#rrRankResults');
  if(results)results.innerHTML=rrPreviewHtml(r,m);
  if(results)root.querySelectorAll('[data-rr-rank-edit]').forEach(btn=>btn.onclick=()=>{
   const page=document.getElementById('page-rerank');
   rrRankListScroll=page?.scrollTop||0;rrRankSelectedId=decodeURIComponent(btn.dataset.rrRankEdit);
   rrRankNearCount=6;rrRender();if(page)page.scrollTop=0;
  });
 }
});
document.head.appendChild(rrStyle);
rrInstall();
Promise.resolve(window.__movie30StorageReady).then(()=>{if(state.rerankV2&&!window.__movie30RecoveryBlocked&&!window.__movie30TabConflict)save(false)}).catch(()=>{});
})();
