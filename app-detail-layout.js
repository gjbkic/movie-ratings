/* Film detail presentation cleanup: 20261014h.
 * Keeps existing editing handlers, save schema, ranks, notes and API data intact. */
(() => {
  'use strict';
  const sheet=document.querySelector('#sheetBg .sheet');
  if(!sheet || typeof openSheet!=='function')return;

  const css=document.createElement('style');
  css.id='movie30-detail-unified-style';
  css.textContent=[
    '#sheetBg{z-index:180;}',
    '#sheetBg .sheet{--detail-accent:#a9e8bd;}',
    '#sheetBg .sheet-meta{font-size:12px;line-height:1.4;color:#aeb7c4;margin-top:5px;margin-bottom:12px;}',
    '#sheetBg .edit-title-grid{margin:10px 0 13px;}',
    '#sheetBg .sheetgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:7px 0 13px;}',
    '#sheetBg .movie30-detail-score-title{font-size:13px;font-weight:850;color:#eef6fb;margin:13px 0 0;padding-left:1px;}',
    '#sheetBg #detail66 .v66-lbl{font-size:12px;font-weight:800;color:#e6eef6;margin:15px 0 7px;}',
    '#sheetBg #detail66 .v66-note{background:#101720;border:1px solid #2b3947;border-radius:11px;padding:11px;min-height:76px;}',
    '#sheetBg .sheetgrid label:not([hidden]){min-width:0;font-size:11px;color:#aeb7c4;}',
    '#sheetBg .sheetgrid .field{width:100%;min-height:39px;margin-top:5px;}',
    '#sheetBg label:has(#editMediaType),#sheetBg label:has(#editCategory){display:none!important;}',
    '#sheetBg #detail66{background:transparent;border:0;padding:0;margin:10px 0;}',
    '#sheetBg #detail66 .v66-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0 10px;}',
    '#sheetBg #detail66 .v66-stat{background:#141d27;border:1px solid #2d3a47;border-radius:12px;padding:11px 8px;}',
    '#sheetBg #detail66 .v66-stat strong{font-size:20px;}',
    '#sheetBg #detail66 .v66-stat span{font-size:10px;}',
    '#sheetBg #detail66 .v66-nei{display:none!important;}',
    '#sheetBg #detail66 .v66-actions{margin:8px 0 0;}',
    '#sheetBg #detail66 .v66-actions:empty{display:none;}',
    '#sheetBg #detail66 .tip{font-size:10px;margin:4px 0 12px;color:#91a0b0;}',
    '#sheetBg #directorPanel84 #getDirector84,#sheetBg #directorPanel84 #directorStatus84{display:none!important;}',
    '#sheetBg .movie30-legacy-genre-head{display:none!important;}',
    '#sheetBg #movie30-detail-classification{border:1px solid #2c3744;border-radius:13px;background:#101720;overflow:hidden;margin:12px 0 16px;}',
    '#sheetBg #movie30-detail-classification>summary{cursor:pointer;list-style:none;display:flex;flex-direction:column;gap:7px;padding:12px 14px;position:relative;user-select:none;}',
    '#sheetBg #movie30-detail-classification>summary::-webkit-details-marker{display:none;}',
    '#sheetBg #movie30-detail-classification>summary::after{content:"⌄";position:absolute;right:12px;top:11px;color:#a9e8bd;font-size:19px;}',
    '#sheetBg #movie30-detail-classification[open]>summary::after{content:"⌃";}',
    '#sheetBg #movie30-detail-classification>summary:focus-visible{outline:2px solid #a9e8bd;outline-offset:-2px;}',
    '#sheetBg .movie30-detail-class-head{font-size:13px;font-weight:850;color:#eef6fb;padding-right:25px;}',
    '#sheetBg .movie30-detail-class-preview{display:flex;flex-wrap:wrap;gap:5px;padding-right:10px;}',
    '#sheetBg .movie30-detail-class-token{display:inline-flex;align-items:center;gap:5px;background:#182936;border:1px solid #324653;border-radius:7px;padding:5px 7px;color:#e1eaf3;font-size:10px;line-height:1.25;}',
    '#sheetBg .movie30-detail-class-token b{font-weight:600;color:#9bafc0;}',
    '#sheetBg #editGenrePicker{margin:0;border-top:1px solid #2b3744;padding:4px 12px 12px;}',
    '#sheetBg #editGenrePicker .struct-row{margin:11px 0;}',
    '#sheetBg #editGenrePicker .struct-label{font-size:11px;margin-bottom:7px;}',
    '#sheetBg #editGenrePicker .struct-options{gap:6px;}',
    '#sheetBg #editGenrePicker .struct-chip{min-height:32px;padding:7px 10px;}',
    '@media(max-width:520px){#sheetBg .sheetgrid{grid-template-columns:repeat(2,minmax(0,1fr));}#sheetBg .sheetgrid label:has(#editRuntime){grid-column:1/-1;}#sheetBg .sheetgrid label{font-size:10px;}#sheetBg #detail66 .v66-stats{grid-template-columns:repeat(2,minmax(0,1fr));}}'
  ].join('\n');
  document.head.appendChild(css);

  const editor=document.getElementById('editGenrePicker');
  let classification=document.getElementById('movie30-detail-classification');
  if(editor && !classification){
    const preceding=editor.previousElementSibling;
    if(preceding && preceding.classList.contains('tip') && /ジャンル/.test(preceding.textContent||'')){
      preceding.classList.add('movie30-legacy-genre-head');
    }
    classification=document.createElement('details');
    classification.id='movie30-detail-classification';
    const summary=document.createElement('summary');
    summary.innerHTML='<span class="movie30-detail-class-head">分類・ジャンル <span style="color:#97a8b7;font-weight:500;font-size:11px">タップして編集</span></span><span class="movie30-detail-class-preview" id="movie30-detail-class-preview"></span>';
    classification.appendChild(summary);
    editor.before(classification);
    classification.appendChild(editor);
  }
  const type=document.getElementById('editMediaType');
  if(type?.closest('label'))type.closest('label').style.display='none';
  const scoreGrid=document.querySelector('#sheetBg .sheetgrid');
  if(scoreGrid && !document.getElementById('movie30-detail-score-title')){
    const heading=document.createElement('div');
    heading.id='movie30-detail-score-title';
    heading.className='movie30-detail-score-title';
    heading.textContent='評価・上映時間';
    scoreGrid.before(heading);
  }

  function preview(){
    const target=document.getElementById('movie30-detail-class-preview');
    if(!target)return;
    const fragment=document.createDocumentFragment();
    const rows=[...document.querySelectorAll('#editGenrePicker .struct-row')];
    const display=[];
    const labels={ '種別':'種別','制作区分':'制作','形式':'形式','TV区分':'TV区分','ジャンル（複数選択可）':'ジャンル'};
    const film=selectedId?filmById(selectedId):null;
    for(const row of rows){
      if(getComputedStyle(row).display==='none')continue;
      const raw=row.querySelector('.struct-label')?.textContent?.trim()||'';
      const label=labels[raw]||(/ジャンル/.test(raw)?'ジャンル':raw);
      if(!label)continue;
      const buttons=[...row.querySelectorAll('.struct-chip')].filter(b=>getComputedStyle(b).display!=='none');
      let chosen=null;
      if(film&&raw==='種別')chosen=state.mediaTypeOverrides?.[film.id]||film.mediaType||'movie';
      if(film&&raw==='制作区分')chosen=state.originOverrides?.[film.id]||'';
      if(film&&raw==='形式')chosen=state.formatOverrides?.[film.id]||'live';
      if(film&&/ジャンル/.test(raw))chosen=state.genreOverrides?.[film.id]||[];
      if(film&&raw==='TV区分')chosen=row.querySelector('.struct-chip.on')?.dataset.tvSubtype||'';
      let values=[];
      if(raw==='形式'&&chosen==='hybrid')values=['実写','アニメ'];
      else if(Array.isArray(chosen)&&chosen.length)values=chosen.map(v=>buttons.find(b=>b.dataset.structValue===v||b.dataset.genre===v)?.textContent.trim()||v);
      else if(typeof chosen==='string'&&chosen){
        const match=buttons.find(b=>b.dataset.structValue===chosen||b.dataset.tvSubtype===chosen);
        if(match)values=[match.textContent.trim()];
        else if(raw==='制作区分')values=[chosen];
      }
      if(!values.length)values=buttons.filter(b=>b.classList.contains('on')).map(b=>b.textContent.trim());
      values=[...new Set(values.filter(Boolean))];
      if(values.length)display.push([label,values.join('・')]);
    }
    const classification=film&&window.__movie30Classification?.get(film);
    if(classification){
      const c=classification;display.length=0;
      display.push(['種別',c.mediaLabel],['会社',c.companies.map(x=>x.name).join('・')||'未取得'],
        ['制作',c.countryNames.join('・')||'未取得'],['言語',c.languageNames.join('・')||'未取得'],
        ['形式',c.formatLabel],['ジャンル',c.genres.join('・')||'未設定']);
    }
    const seen=new Set();
    for(const [label,value] of display){
      if(seen.has(label))continue;
      seen.add(label);
      const chip=document.createElement('span');chip.className='movie30-detail-class-token';
      const title=document.createElement('b');title.textContent=label;
      const val=document.createElement('span');val.textContent=value;
      chip.append(title,val);fragment.append(chip);
    }
    if(!display.length){
      const blank=document.createElement('span');blank.className='movie30-detail-class-token';blank.textContent='分類は未設定';fragment.append(blank);
    }
    const current=[...target.childNodes],next=[...fragment.childNodes];
    if(current.length!==next.length||current.some((node,i)=>!node.isEqualNode(next[i])))target.replaceChildren(fragment);
  }

  function ranks(f){
    return window.Movie30RankQueries.detailRank(f,{allFilms,effectiveScore,rankSorted});
  }

  // Called at the original v66 construction point, before v77 binds the review editor.
  // tidy owns rank/date presentation after the intervening openSheet decorators finish.
  // Keep fresh note/jump nodes: their handlers are attached by those existing decorators.
  function buildSummary(f){
    const m=state.letterboxdMeta?.[f.id]||{};
    return '<div class="v66-stats"><div class="v66-stat"><strong></strong><span></span></div><div class="v66-stat"><strong></strong><span></span></div></div>'+
      '<div class="tip"></div><div class="v66-lbl">一言メモ</div>'+
      '<textarea id="note66" class="v66-note" placeholder="この点数にした理由、印象、再鑑賞メモなど">'+esc(m.note||'')+'</textarea>'+
      '<div class="v66-actions"><button class="btn" id="detailJump66">全体順位の位置へ</button></div>';
  }

  function setPlainText(node,value){
    if(node.textContent!==value||node.childNodes.length!==1||node.firstChild?.nodeType!==3)node.textContent=value;
  }
  function setHidden(node,value){
    if(node.hidden!==value)node.hidden=value;
  }
  function tidy(id){
    if(selectedId!==id)return;
    const f=filmById(id);if(!f)return;
    // Category metadata is in the collapsible classification preview; runtime has one editable field.
    const meta=document.getElementById('sheetMeta');
    if(meta)setPlainText(meta,f.year?String(f.year):'公開年未設定');
    const detail=document.getElementById('detail66');
    // Show editable values before the corresponding rank and review summary.
    if(scoreGrid&&detail&&detail.previousElementSibling!==scoreGrid){
      scoreGrid.insertAdjacentElement('afterend',detail);
    }
    const score=effectiveScore(f);
    if(detail){
      const stats=detail.querySelector('.v66-stats');
      if(stats){
        const old=[...stats.children];
        if(old.length>=4){
          old[0].remove();old[3].remove(); // Duplicate score and duplicate runtime.
        }
        setHidden(stats,score==null);
        if(score==null)stats.style.display='none';else stats.style.display='';
        const rank=score!=null?ranks(f):null;
        const cells=[...stats.querySelectorAll('.v66-stat')];
        if(rank&&cells.length===2){
          setPlainText(cells[0].querySelector('strong'),rank.overall?rank.overall+'位':'—');
          setPlainText(cells[0].querySelector('span'),'全体 '+rank.total+'本');
          setPlainText(cells[1].querySelector('strong'),rank.same?rank.same+'位':'—');
          setPlainText(cells[1].querySelector('span'),rank.score+'点内 '+rank.tied+'本');
        }
      }
      const near=detail.querySelector('.v66-nei');if(near)near.remove();
      const jump=detail.querySelector('#detailJump66');
      if(jump){
        setHidden(jump,score==null);
        setPlainText(jump,window.__movie30IsRankFiltered?.()?'全体順位へ移動して入れ替える':'全体順位の位置へ');
        const actions=jump.closest('.v66-actions');
        if(score!=null&&stats&&actions&&actions.previousElementSibling!==stats)stats.insertAdjacentElement('afterend',actions);
      }
      const tip=detail.querySelector('.tip');
      if(tip){
        const m=state.letterboxdMeta?.[id]||{};
        const bits=[];
        if(m.reportedWatchedDate)bits.push('鑑賞日：'+m.reportedWatchedDate);
        if(m.addedDate)bits.push('Letterboxd追加：'+m.addedDate);
        setPlainText(tip,bits.join(' · '));
        setHidden(tip,!bits.length);
      }
    }
    const director=document.getElementById('getDirector84');
    if(director)setHidden(director,true);
    const dstatus=document.getElementById('directorStatus84');
    if(dstatus)setHidden(dstatus,true);
    preview();
  }

  // Preserve the previous expanded state only when editing the same item.
  let lastId=null;
  openSheet=window.Movie30RenderLifecycle.decorate(openSheet,{
    before(id){if(classification&&id!==lastId)classification.open=false;},
    after(result,id){lastId=id;tidy(id);}
  });
  const rating=document.getElementById('editScore');
  const runtime=document.getElementById('editRuntime');
  for(const control of [rating,runtime]){
    control?.addEventListener('change',()=>{
      const id=selectedId;
      setTimeout(()=>{if(id===selectedId)tidy(id)},0);
    });
  }
  // Capture before older chip handlers stop propagation, then refresh after their writes.
  editor?.addEventListener('click',()=>{
    const id=selectedId;
    setTimeout(()=>{if(id===selectedId)tidy(id)},0);
    setTimeout(()=>{if(id===selectedId)tidy(id)},120);
  },true);
  window.__movie30DetailUnified={version:'20261019summary',buildSummary,refresh:()=>selectedId&&tidy(selectedId)};
})();
