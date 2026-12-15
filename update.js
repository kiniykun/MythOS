/* ===== MythOS Update: tells the user when their copy of this OS is outdated =====
   How it works: this file knows its own build number (OS_VERSION.build). It downloads
   version.json from the server (or from the "Update source" URL in Settings) and
   compares. When you publish a new version, bump BOTH the build in version.json and
   OS_VERSION below. Anyone still running an older copy sees an "update available" notice. */
(function(){
var CUR={version:'1.4.41',build:49};
window.OS_VERSION=CUR;
function diskVersion(base){return new Promise(function(ok,no){delete window.OS_DISK_VERSION;var s=document.createElement('script');s.src=(base||'')+'version.js?t='+Date.now();s.onload=function(){s.remove();window.OS_DISK_VERSION?ok(window.OS_DISK_VERSION):no(new Error('version.js is empty.'))};s.onerror=function(){s.remove();no(new Error('Couldn’t read version.js next to index.html. Put the whole MythOS folder together, or set an Update source in Settings.'))};document.head.appendChild(s)})}
var FILES=['index.html','style.css','script.js','extras.js','inline-apps.js','update.js','sysupdate.js','winx.js','windope-config.js','lockscreen.js','lockscreen.css','version.json','version.js','app-rev.js','app-rev.json','Icons/feedback.png','Icons/favicon.png','Icons/boot/ball.gif','Icons/ai.png','Icons/favicon.png','Icons/ai.png','Icons/favicon.png','script/Apps/Browser/index.html'];
function inst(){try{return Number(localStorage.getItem('mythos_installed'))||0}catch(e){return 0}}
var S={state:'idle',remote:null,checked:0,error:''},notified=false,busy=null;
function url(){var u=(window.sysConfig&&sysConfig.updateUrl||'').trim()||'version.json';return u+(u.indexOf('?')<0?'?':'&')+'t='+Date.now()}
function getJSON(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok){var e=new Error('The update server answered '+r.status+'.');e.http=1;throw e}return r.json()})}
function done(){try{window.dispatchEvent(new Event('osupdate'))}catch(e){}return S}
window.OSUpdate={current:CUR,state:S,
 check:function(manual){
  if(busy)return busy;S.state='checking';S.error='';done();
  var isFile=location.protocol==='file:',custom=(window.sysConfig&&sysConfig.updateUrl||'').trim();
  var src=(isFile&&!custom)?diskVersion():getJSON(url()).catch(function(e){
    if(e&&e.http)throw e;
    /* network-level failure (server waking up, brief drop): wait, try again, then fall back to version.js loaded as a script */
    var shown=url().replace(/[?&]t=\d+$/,''),abs=shown;try{abs=new URL(shown,location.href).href}catch(x){}
    var bad=new Error('Couldn’t reach '+abs+'. The server may be asleep or offline. Wait a minute and press Check for updates again.');
    return new Promise(function(r){setTimeout(r,1500)}).then(function(){return getJSON(url())}).catch(function(e2){
      if(e2&&e2.http)throw e2;if(custom)throw bad;return diskVersion().catch(function(){
        /* last resort: ask the MythOS server directly (works even if this copy is hosted somewhere else) */
        var sv=String(window.WINDOPE_SERVER||'https://windope.onrender.com').replace(/\/+$/,'')+'/';
        return diskVersion(sv).catch(function(){throw bad})})})});
  busy=src.then(function(j){
    var b=Number(j&&j.build);if(!isFinite(b))throw new Error('That update source doesn’t look right (no build number).');
    S.remote=j;S.checked=Date.now();S.fromDisk=isFile&&!custom;
    if(b>Math.max(CUR.build,inst())){S.state='available';if(!notified){notified=true;try{showNotification('MythOS Update','Version '+(j.version||b)+' is available. Open Settings → Software update to install it.')}catch(e){}}}
    else S.state='latest';
    try{localStorage.setItem('win_upd_last',String(S.checked))}catch(e){}
  }).catch(function(e){S.state='error';S.checked=Date.now();
    S.error=navigator.onLine===false&&!isFile?'You’re offline.':(e&&e.message)||'Couldn’t reach the update server.'
  }).then(function(){busy=null;return done()});
  return busy},
 install:function(){if(S.installing)return busy;S.installing=true;var r=S.remote||{};done();
  var rb=Number(r.build)||CUR.build,go=function(){try{localStorage.setItem('mythos_installed',String(rb))}catch(e){}
    var l=location,q=l.search.replace(/([?&])_u=\d+&?/,'$1').replace(/[?&]$/,'');
    l.replace(l.pathname+q+(q?'&':'?')+'_u='+Date.now()+l.hash)};
  return window.OSInstall({from:CUR.version,to:r.version||CUR.version,files:FILES,local:!!S.fromDisk}).then(go,go)},
 restart:function(){return this.install()}
};
function start(){var cfg=window.sysConfig||{};if(cfg.pauseUpdates)return;window.OSUpdate.check(false)}
window.addEventListener('load',function(){setTimeout(function(){var iv=setInterval(function(){if(window.oobeDone&&window.oobeDone()){clearInterval(iv);start()}},1500);setTimeout(function(){clearInterval(iv)},120000)},4000)});
window.addEventListener('online',function(){if(!(window.sysConfig&&sysConfig.pauseUpdates))window.OSUpdate.check(false)});
setInterval(function(){if(!(window.sysConfig&&sysConfig.pauseUpdates))window.OSUpdate.check(false)},6*3600*1000);
})();
