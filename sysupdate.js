/* ===== MythOS update installer =====
   Updates are installed from Settings > Software update. Nothing here interrupts you when MythOS opens.
   window.OSInstall({from, to, files}) shows the installer, downloads the new files for real
   (the bar follows the actual downloads), and resolves when it is finished. update.js then reloads MythOS.
   Loaded before update.js, so it only needs to be ready by the time somebody presses Install. */
(function(){
var CUR=window.OS_VERSION||{version:'1.3.0',build:5},KEY='mythos_build',VK='mythos_ver';
/* remember which build this browser last ran (no prompt, no screen) */
try{localStorage.setItem(KEY,String(CUR.build));localStorage.setItem(VK,CUR.version)}catch(e){}

var CSS='#osi{position:fixed;inset:0;z-index:2147483000;background:#000;color:#eceef0;display:flex;align-items:center;justify-content:center;'
+'font-family:"Segoe UI Variable Text","Segoe UI",system-ui,-apple-system,sans-serif;opacity:0;transition:opacity .35s ease;cursor:default;-webkit-user-select:none;user-select:none}'
+'#osi.on{opacity:1}'
+'#osi .bx{position:absolute;inset:0}'
+'#osi img{position:absolute;left:50%;top:50%;width:130px;height:130px;transform:translate(-50%,-50%)}'
+'#osi h1,#osi .sb,#osi .rw,#osi .ft{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'
+'#osi .tr{position:absolute;left:50%;bottom:10vh;width:min(234px,60vw);height:6px;transform:translateX(-50%);border-radius:3px;background:#2a2a2a;overflow:hidden}'
+'#osi .fl{height:100%;width:0;background:#d6d6d6;transition:width .25s ease}'
;

function make(){
 var st=document.createElement('style');st.id='osi-css';st.textContent=CSS;document.head.appendChild(st);
 var o=document.createElement('div');o.id='osi';o.setAttribute('role','alertdialog');o.setAttribute('aria-label','Installing MythOS update');
 o.innerHTML='<div class="bx"><img src="Icons/boot/ball.gif" alt=""><h1 id="osiT">Updating MythOS</h1><p class="sb" id="osiS"></p>'
  +'<div class="tr"><div class="fl" id="osiF"></div></div><div class="rw"><span id="osiD">Getting ready</span><span id="osiP">0%</span></div>'
  +'<p class="ft">Keep this tab open. Your files, apps and settings are kept.</p></div>';
 document.body.appendChild(o);
 /* while installing, keys and clicks must not reach the desktop underneath */
 var kh=function(e){e.stopImmediatePropagation();e.preventDefault()};document.addEventListener('keydown',kh,true);
 requestAnimationFrame(function(){o.classList.add('on')});
 return{o:o,st:st,kh:kh}}

function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}

window.OSInstall=function(opt){
 opt=opt||{};
 var ui=make(),$=function(i){return document.getElementById(i)},files=(opt.files||[]).slice(),web=/^https?:$/.test(location.protocol),shown=0,t0=Date.now();
 $('osiS').textContent=(opt.from&&opt.to&&opt.from!==opt.to)?'Version '+opt.from+' to '+opt.to:(opt.to?'Version '+opt.to:'');
 function set(p,label){p=Math.max(shown,Math.min(100,Math.round(p)));shown=p;$('osiF').style.width=p+'%';$('osiP').textContent=p+'%';if(label)$('osiD').textContent=label}
 var n=0,total=1;
 function pull(f){return fetch(f+(f.indexOf('?')<0?'?':'&')+'t='+Date.now(),{cache:'reload'}).catch(function(){})}
 var work=web?Promise.resolve().then(function(){set(4,'Checking files');return fetch('index.html',{cache:'reload'}).then(function(r){return r.text()}).catch(function(){return''})}).then(function(html){
   /* index.html loads scripts like update.js?v=5: those exact URLs are what the browser caches, so refresh them too */
   var extra=[],re=/(?:src|href)=["']([^"':]+?\.(?:js|css)(?:\?[^"']*)?)["']/g,m;while((m=re.exec(html)))extra.push(m[1]);
   var all=files.concat(extra).filter(function(f,i,a){return a.indexOf(f)===i});total=Math.max(1,all.length);
   return all.reduce(function(chain,f){return chain.then(function(){return pull(f.replace(/[?&]t=\d+/,'')).then(function(){n++;set(8+n/total*84,'Downloading '+f.split('?')[0])})})},Promise.resolve())})
  :Promise.resolve().then(function(){set(40,'Applying update')});
 /* never flash by: the installer stays up for at least a couple of seconds */
 return work.then(function(){return wait(Math.max(0,2200-(Date.now()-t0)))}).then(function(){set(96,'Installing');return wait(700)}).then(function(){
   set(100,'Finished');$('osiT').textContent='MythOS is up to date';$('osiS').textContent='Restarting…';return wait(1100)});
};
})();
