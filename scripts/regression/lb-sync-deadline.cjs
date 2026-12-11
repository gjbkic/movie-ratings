'use strict';
const {launch,ready,origin,assert}=require('./harness.cjs');
(async()=>{
 const browser=await launch();try{
  for(const mode of ['all-stalled','direct-stalled','put-stalled','different-trigger','old-unrated','cached-only','load-failed']){
   const page=await browser.newPage();await page.goto(origin);await ready(page);await page.waitForTimeout(1600);
   const result=await page.evaluate(async mode=>{
    const originalFetch=window.fetch,read=window.Movie30LbTransport.read;
    const deadlines=[];
    window.Movie30LbTransport={read:(url,opt,ms)=>{
     if(/^https:\/\/(?:letterboxd\.com|api\.allorigins\.win|corsproxy\.io|api\.codetabs\.com)\//.test(String(url)))deadlines.push(ms);
     return read(url,opt,Math.min(ms||15000,30));
    }};
    const calls=[];let trigger='',polls=0,enrichments=0;
    const rss='<rss xmlns:letterboxd="https://letterboxd.com"><channel></channel></rss>';
    const content=text=>new Response(JSON.stringify({content:btoa(text),sha:'synthetic'}),{status:200});
    const stalled=signal=>new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(new DOMException('synthetic abort','AbortError')),{once:true}));
    document.getElementById('lbUsername').value='gjbkic';
    if(mode==='put-stalled')localStorage.setItem('movie30_gpt_sync_token_v1','synthetic-not-a-credential');
    if(mode==='different-trigger'||mode==='load-failed'){
     localStorage.setItem('movie30_github_sync_token_v1','synthetic-current-setting');
     localStorage.setItem('movie30_gpt_sync_token_v1','synthetic-obsolete-setting');
    }
    if(mode==='old-unrated'){
     parseLbRss=()=>[{title:'Fictional old unrated title',year:'1998',watchedDate:'2000-01-01'}];
     enrichFromTmdb=async record=>{enrichments++;return record;};
    }
    window.fetch=async(url,opt={})=>{
     url=String(url);
     if(url.startsWith('https://api.github.com/')){
      if(mode==='different-trigger'&&opt.headers.Authorization!=='Bearer synthetic-current-setting')throw Error('Used stale credentials');
      const name=new URL(url).pathname.split('/').pop();calls.push((opt.method||'GET')+' '+name);
      if(name==='letterboxd-sync-trigger.txt'){
       if(mode==='load-failed'&&calls.length===1)throw new TypeError('Load failed');
       if(opt.method==='PUT'){
        trigger=atob(JSON.parse(opt.body).content).trim();
        if(mode==='put-stalled')return stalled(opt.signal);
        return new Response('{}',{status:200});
       }
       return content('synthetic');
      }
      if(name==='letterboxd-sync-result.json'){polls++;return content(JSON.stringify({trigger:polls===1&&mode!=='load-failed'?'another-tab-trigger':trigger,status:'ok'}))}
      if(name==='letterboxd-gjbkic.xml')return content(rss);
      throw Error('Unexpected synthetic GitHub request');
     }
     if(/letterboxd\.com|allorigins|corsproxy|codetabs/.test(url)){
      calls.push('rss-attempt');
      if(mode==='cached-only')return new Response('unavailable',{status:503});
      if(mode==='all-stalled'||(mode==='direct-stalled'&&url.startsWith('https://letterboxd.com/')))return stalled(opt.signal);
      return new Response(rss,{status:200});
     }
     return originalFetch(url,opt);
    };
    const before={scores:JSON.stringify(state.exactScores),ranks:JSON.stringify(state.rankOrder),meta:JSON.stringify(state.letterboxdMeta),count:state.customFilms.length};
    const ok=await syncLetterboxd(false);await window.__movie30PendingSave;
    const after={scores:JSON.stringify(state.exactScores),ranks:JSON.stringify(state.rankOrder),meta:JSON.stringify(state.letterboxdMeta),count:state.customFilms.length};
    return {ok,calls,deadlines,enrichments,polls,before,after,status:document.getElementById('lbStatus').textContent,disabled:document.getElementById('syncLetterboxd').disabled};
   },mode);
   assert.deepEqual(result.after,result.before,mode+' changed reviews/scores/ranks');assert.equal(result.disabled,false);
   if(mode==='all-stalled'){assert.equal(result.ok,false);assert.deepEqual(result.deadlines,[5000,5000,5000,5000]);assert.equal(result.calls.length,4);assert.match(result.status,/同期できませんでした/)}
   if(mode==='direct-stalled'){assert.equal(result.ok,true);assert.deepEqual(result.deadlines,[5000,5000]);assert.equal(result.calls.length,2)}
   if(mode==='old-unrated'){assert.equal(result.ok,true);assert.equal(result.enrichments,0);assert.match(result.status,/古い未評価 1件は保留/)}
   if(mode==='cached-only'){assert.equal(result.ok,true);assert.match(result.status,/最新版は取得できませんでした.*保存済みRSS/)}
   if(mode==='put-stalled'){assert.equal(result.ok,true);assert.equal(result.calls.filter(x=>x==='PUT letterboxd-sync-trigger.txt').length,1);assert.equal(result.calls.filter(x=>x==='rss-attempt').length,1)}
   if(mode==='different-trigger'){assert.equal(result.ok,true);assert.equal(result.polls,2);assert.equal(result.calls.filter(x=>x==='GET letterboxd-gjbkic.xml').length,1);assert.equal(result.calls.includes('rss-attempt'),false)}
   if(mode==='load-failed'){assert.equal(result.ok,true);assert.equal(result.calls.filter(x=>x==='GET letterboxd-sync-trigger.txt').length,2);assert.equal(result.calls.filter(x=>x==='PUT letterboxd-sync-trigger.txt').length,1)}
   console.log('LB_SYNC_DEADLINE_PASS '+mode);await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
