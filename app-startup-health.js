// A bounded, allowlisted trace. Never collect free-form messages, URLs, or movie data.
(() => {
  'use strict';
  const build = document.currentScript?.src ? new URL(document.currentScript.src).searchParams.get('v') : 'snapshot';
  const started = performance.now();
  const trace = [];
  const stages = new Set(('start restore-core-v5 lock reading validating archive restore-resumed restore-complete restored verified ready recovered blocked slow '+
    'db-read-failed restore-failed lock-failed lock-completion-failed warning write-failed idb-saved local-saved render-failed '+
    'github-start github-ok github-failed github-conflict lb-auto lb-manual lb-ok lb-stopped lb-failed '+
    'js-error conflict foreground local-unavailable history-failed rank-failed rank-reference-failed rank-repair-skipped archive-read-failed read-previous archive-startup select-state state-selected check-ranks').split(' '));
  const errors = new Set(['AbortError','InvalidStateError','TransactionInactiveError','QuotaExceededError',
    'UnknownError','SecurityError','TimeoutError','NetworkError','TypeError','ReferenceError','RangeError','SyntaxError']);
  const optIn = 'movie30_health_opt_in_v1';
  const blockReasons=new Set(['archive-read','primary-read','state-selection','startup-backup','primary-format','partial-state',
    'no-valid-state','public-fallback','legacy-rank-reference','startup-exception','unspecified']);
  const endpoint = 'https://api.github.com/repos/gjbkic/movie-ratings/contents/startup-health.json';
  let ready = false, busy = false, sent = false, timer, firstFailure, remember;
  const lastKey='movie30_health_last_v1';
  const setting = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  function report(){
    return {
      kind:'movie30-startup-v1', build:/^[a-z0-9-]{1,64}$/.test(build)?build:'unknown',
      standalone:!!navigator.standalone || matchMedia('(display-mode: standalone)').matches,
      locks:!!navigator.locks?.request, online:navigator.onLine, ready,
      blocked:!!window.__movie30RecoveryBlocked, conflict:!!window.__movie30TabConflict,
      blockReason:blockReasons.has(window.__movie30StartupBlockReason)?window.__movie30StartupBlockReason:undefined,
      failed:!!window.__movie30SaveFailed, uncertain:!!window.__movie30DbReadUncertain,
      firstFailure:firstFailure?.slice(), trace:trace.map(row=>row.slice())
    };
  }
  function mark(stage,error){
    if(!stages.has(stage))return;
    const row = [stage,Math.round(performance.now()-started)];
    if(error)row.push(errors.has(error.name)?error.name:'Error',Number.isInteger(error.httpStatus)?error.httpStatus:0);
    if(trace.length>=48)trace.splice(10,1);
    trace.push(row);
    if(stage==='ready'){
      ready=true;
      // Close the last reported startup incident after a successful launch.
      // Only a local flag is read here. Prior report contents are never sent.
      if(setting(optIn)==='1')setTimeout(()=>{
        let last;
        try{last=JSON.parse(setting(lastKey))}catch{}
        if(last?.kind!=='movie30-startup-v1'||last.blocked!==true||last.build===build||
           setting(optIn)!=='1'||firstFailure||window.__movie30SaveFailed||window.__movie30TabConflict||
           window.__movie30RecoveryBlocked||window.__movie30DbReadUncertain||
           !trace.some(row=>row[0]==='restore-complete'))return;
        mark('recovered');
        send().then(()=>{
          if(sent&&!firstFailure){try{localStorage.setItem(lastKey,JSON.stringify(report()))}catch{}}
        });
      },2500);
    }
    if(stage==='blocked'||stage==='render-failed'||stage==='slow'){
      const mask=document.querySelector('#movie30-startup-mask > div');
      if(mask)attach(mask);
    }
    if(stage.endsWith('-failed')||['warning','blocked','slow','conflict','github-conflict','lb-stopped','js-error'].includes(stage)){
      firstFailure??=row;
      // One local incident only. Never upload values read from this slot.
      clearTimeout(remember);
      remember=setTimeout(()=>{try{localStorage.setItem(lastKey,JSON.stringify(report()))}catch{}},300);
      if(!sent&&!timer&&setting(optIn)==='1')timer=setTimeout(()=>{
        timer=null;
        if(setting(optIn)==='1'&&!sent)send();
      },3500);
    }
  }
  function feedback(message){
    document.querySelectorAll('[data-health-result]').forEach(el=>el.textContent=message);
  }
  async function send(){
    if(busy)return;
    const token=setting('movie30_github_sync_token_v1').trim();
    if(!token){feedback('GitHub未設定。診断コードをコピーできます。');return}
    busy=true;
    feedback('診断を送信中…');
    const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
    const request=options=>fetch(endpoint,{headers,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000),...options});
    try{
      const response=await request({method:'GET'});
      let sha;
      if(response.ok){
        const file=await response.json();
        if(!file.sha||file.encoding!=='base64'||JSON.parse(atob(file.content)).kind!=='movie30-startup-v1')throw Error();
        sha=file.sha;
      }else if(response.status!==404)throw Error();
      const content=btoa(JSON.stringify(report()));
      const result=await request({method:'PUT',headers:{...headers,'Content-Type':'application/json'},
        body:JSON.stringify({message:'Record movie app startup diagnostic',content,sha,branch:'main'})});
      if(!result.ok||!(await result.json()).content?.sha)throw Error();
      sent=true;feedback('起動診断を送信しました。');
    }catch{feedback('診断を送信できません。診断コードをコピーできます。')}
    finally{busy=false}
  }
  function attach(parent){
    if(!parent||parent.querySelector('[data-health-panel]'))return;
    const box=document.createElement('details');
    box.dataset.healthPanel='';
    box.open=true;
    box.style.cssText='margin:8px 0;max-width:90vw;font-size:13px;line-height:1.5;border:1px solid #58768f;background:#101923;color:#fff;border-radius:12px;padding:10px;overflow-wrap:anywhere';
    box.innerHTML='<summary>起動・保存・同期の診断</summary>'+
      '<small data-health-build></small>'+
      '<label style="display:block;padding:8px 0;font-size:15px"><input style="width:20px;height:20px;vertical-align:middle" type="checkbox"> 起動・保存・同期の異常時に自動送信する</label>'+
      '<div style="margin-bottom:8px">異常時と、更新後に起動が復帰した時の診断は公開GitHubの履歴に残ります。送るのは版・処理順・時間・エラー種別・動作状態のみです。</div>'+
      '<button type="button" class="btn" data-send>今回の診断を送る</button> '+
      '<button type="button" class="btn" data-copy>診断コードをコピー</button> '+
      '<button type="button" class="btn" data-last>直近の異常記録をコピー</button>'+
      '<div role="status" data-health-result></div><textarea readonly hidden aria-label="起動診断コード"></textarea>';
    box.querySelector('summary').style.cssText='font-size:16px;font-weight:700;color:#b3e1ff';
    box.querySelector('[data-health-build]').textContent=report().build;
    const check=box.querySelector('input');
    check.checked=setting(optIn)==='1';
    check.onchange=()=>{
      try{localStorage.setItem(optIn,check.checked?'1':'0')}catch{}
      if((setting(optIn)==='1')!==check.checked){check.checked=!check.checked;feedback('自動送信設定を保存できませんでした。');return}
      document.querySelectorAll('[data-health-panel] input').forEach(input=>input.checked=check.checked);
      if(check.checked&&firstFailure)send();
      else if(check.checked)feedback('異常時の自動送信をオンにしました。');
      else feedback('自動送信をオフにしました。');
    };
    box.querySelector('[data-send]').onclick=send;
    const copy=async value=>{
      if(!value){feedback('端末に異常記録がありません。');return}
      try{await navigator.clipboard.writeText(value);feedback('診断コードをコピーしました。')}
      catch{const area=box.querySelector('textarea');area.hidden=false;area.value=value;area.select()}
    };
    box.querySelector('[data-copy]').onclick=()=>copy(JSON.stringify(report()));
    box.querySelector('[data-last]').onclick=()=>copy(setting(lastKey));
    if(parent.id==='page-data')parent.prepend(box);
    else parent.append(box);
  }
  window.Movie30Health=Object.freeze({mark,report,attach});
  mark('start');
  attach(document.getElementById('page-data'));
  document.addEventListener('DOMContentLoaded',()=>{
    const page=document.getElementById('page-data');
    if(page){attach(page);page.prepend(page.querySelector('[data-health-panel]'))}
  },{once:true});
  window.addEventListener('error',e=>{if(e.error)mark('js-error',e.error)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)mark('foreground')});
  setTimeout(()=>{if(!ready)mark('slow')},8000);
})();
