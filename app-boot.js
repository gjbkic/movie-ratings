(() => {
  const start = async () => {
    try {
      if(await window.__movie30StorageReady!==true&&!movie30Startup.complete)window.__movie30RecoveryBlocked=true;
    } catch (error) {
      window.Movie30Health?.mark('restore-failed',error);
      movie30BlockStartup('startup-exception','保存記録の確認中にエラーが発生しました');
    }
    if(window.__movie30RecoveryBlocked){
      window.__movie30StartupBlockReason||='unspecified';
      const mask=document.getElementById('movie30-startup-mask');
      if(mask)mask.innerHTML='<div><strong>保存データの復元を停止しました</strong><span>元の保存記録は上書きしていません。</span><a href="./recovery-check.html">保存データの確認・バックアップ</a></div>';
      if(mask){
        const reason=document.createElement('p');
        const status=document.getElementById('saveState')?.textContent;
        if(status&&!status.includes('読み込み中')){
          reason.textContent=status;
          mask.firstElementChild.insertBefore(reason,mask.firstElementChild.querySelector('a'));
        }
        if(window.__movie30StartupBlockReason==='startup-memory-changed'){
          const backup=document.createElement('button');
          backup.className='btn';backup.textContent='起動中の編集をJSONに退避';
          backup.onclick=()=>movie30DownloadConflictBackup();
          mask.firstElementChild.append(backup);
        }
        const retry=document.createElement('button');
        retry.className='btn';retry.textContent='起動を再試行';
        retry.onclick=()=>location.reload();
        mask.firstElementChild.append(retry);
      }
      window.Movie30Health?.mark('blocked');
      if(typeof movie30InspectBlockedStartup==='function')movie30InspectBlockedStartup();
      return;
    }
    window.__movie30BulkBoot = false;
    window.Movie30Health?.mark('restored');
    window.__movie30CloudAdoptStartupState?.();
    if(!window.__movie30TabConflict){
      const repairedHistory=window.movie30RepairWatchHistory?.(state);
      const backfilledLikes=window.__movie30ApplyLetterboxdLikesBackfill?.();
      if(repairedHistory||backfilledLikes)save();
      else movie30PersistStartup();
    }

    document.querySelectorAll(".tab").forEach(button => {
      button.onclick = () => {
        view.page = button.dataset.page;
        if(!window.__movie30TabConflict)save();
        render();
      };
    });

    const build = document.getElementById('movie30BuildV29');
    if (build) build.textContent = 'app build 20261222b-iphone-diagnostics';

    try {
      // All saved candidates have been read and raw local records archived.
      render();
      document.documentElement.classList.add('movie30-ready');
      document.getElementById('movie30-startup-mask')?.remove();
      window.Movie30Health?.mark('ready');
      setTimeout(() => window.__movie30AutoSyncPending?.(), 1500);
      window.__movie30ScheduleCloudSync?.();
    } catch (error) {
      console.error('Movie app startup failed', error);
      const mask = document.getElementById('movie30-startup-mask');
      if (mask) {
        mask.innerHTML = '<div><strong>画面を開けませんでした</strong><span>保存データは変更していません。別ページで状態を確認できます。</span><a href="./recovery-check.html" style="display:inline-block;margin-top:16px;color:#9bc7ff">保存データの確認・バックアップ</a></div>';
      }
      window.Movie30Health?.mark('render-failed',error);
    }
  };

  // Give Safari one paint opportunity to show the loading screen before the
  // first full-library render.
  requestAnimationFrame(() => requestAnimationFrame(start));
})();
