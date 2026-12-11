/* Save failure controls; never restore or replace state. */
(() => {
  'use strict';
  const status=document.getElementById('saveState');
  const updateDetail=()=>{
    const detail=document.getElementById('movie30-save-failure-detail');
    if(!detail)return;
    const current=document.getElementById('saveState')?.textContent||'';
    detail.textContent=current.includes('読み込み中')?'保存確認が完了していません。起動診断を確認できます。':current;
    if(window.__movie30LastDbError)detail.textContent+=' / IndexedDB: '+window.__movie30LastDbError;
  };
  if(status)new MutationObserver(updateDetail).observe(status,{childList:true,characterData:true,subtree:true});
  const previous=movie30StorageWarning;
  let checkingStartup=true,pendingWarning=null,deadline;
  const finishStartup=()=>{
    checkingStartup=false;
    clearTimeout(deadline);
    const pending=pendingWarning;pendingWarning=null;
    if(pending)renderWarning(...pending);
  };
  document.addEventListener('pointerdown',finishStartup,{capture:true,once:true});
  document.addEventListener('keydown',finishStartup,{capture:true,once:true});
  function renderWarning(failed,fallback,historyOnly){
    const result=previous.call(this,failed,fallback,historyOnly);
    const panel=document.getElementById('movie30-storage-warning');
    panel?.setAttribute('role','alert');
    if(failed&&panel){
      const detail=document.createElement('div');
      detail.id='movie30-save-failure-detail';
      panel.append(detail);
      updateDetail();
      const retry=document.createElement('button');retry.id='movie30-save-retry';
      retry.textContent='現在のデータの保存を再試行';
      retry.onclick=()=>{movie30InvalidateDb(movie30DbConnection);save()};
      panel.append(retry);
      window.Movie30Health?.mark('warning');
      window.Movie30Health?.attach(panel);
    }
    return result;
  }
  movie30StorageWarning=function(failed,fallback,historyOnly){
    const actionable=window.__movie30RecoveryBlocked||!navigator.locks?.request||
      (window.__movie30DbReadUncertain&&!window.__movie30DbReadRetryable)||
      document.getElementById('movie30-tab-conflict');
    if(checkingStartup&&failed&&!historyOnly&&!actionable){
      if(!pendingWarning){
        deadline=setTimeout(finishStartup,4000);
        previous.call(this,false,false);
        const panel=document.getElementById('movie30-storage-warning');
        panel.setAttribute('role','status');
        panel.textContent='保存状態を確認中…';
        panel.hidden=false;
      }
      pendingWarning=[failed,fallback,historyOnly];
      return;
    }
    pendingWarning=null;
    finishStartup();
    return renderWarning(failed,fallback,historyOnly);
  };
  if(window.__movie30SaveFailed)movie30StorageWarning(true,false);
})();
