/* MythOS lock screen. Three clock layouts, your own clock font, placement, an owner note and wallpaper dimming.
   Settings live in sysConfig: lockStyle (classic | stacked | analog), lockFont, lockAlign, lockPos, lockNote, lockDim. */
(function(){
var DEF={lockStyle:'classic',lockFont:'os',lockAlign:'center',lockPos:'top',lockNote:'',lockDim:0};
var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pad(n){return(n<10?'0':'')+n}
function conf(over){var base=window.sysConfig||{},o={},k;for(k in base)o[k]=base[k];for(k in DEF)if(o[k]==null||(k==='lockStyle'&&['classic','stacked','analog'].indexOf(o[k])<0))o[k]=DEF[k];if(over)for(k in over)o[k]=over[k];return o}
function dial(){var t='',i,a;for(i=0;i<12;i++){a=i*30*Math.PI/180;var x1=50+Math.sin(a)*41,y1=50-Math.cos(a)*41,x2=50+Math.sin(a)*46,y2=50-Math.cos(a)*46;t+='<line x1="'+x1.toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+x2.toFixed(2)+'" y2="'+y2.toFixed(2)+'" stroke="#fff" stroke-width="'+(i%3?1.6:2.6)+'" stroke-linecap="round"/>'}
 t+='<g class="hand" id="ls-hh"><rect x="48.2" y="27" width="3.6" height="27" rx="1.8" fill="#fff"/></g><g class="hand" id="ls-mh"><rect x="48.6" y="15" width="2.8" height="39" rx="1.4" fill="#fff"/></g><g class="hand" id="ls-sh"><rect x="49.5" y="11" width="1" height="46" rx=".5" fill="var(--accent,#4cc2ff)"/></g><circle cx="50" cy="50" r="2.6" fill="var(--accent,#4cc2ff)"/>';
 return'<svg class="ls-dial" viewBox="0 0 100 100" aria-hidden="true">'+t+'</svg>'}
var WIFI='<svg viewBox="0 0 24 24"><path d="M12 19.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM12 4.5c-3.7 0-7.1 1.4-9.6 3.9l1.5 1.5A11.9 11.9 0 0 1 12 6.6c3.2 0 6.2 1.2 8.1 3.3l1.5-1.5A13.9 13.9 0 0 0 12 4.5zm0 4.8c-2.4 0-4.6.9-6.2 2.5l1.5 1.5a6.7 6.7 0 0 1 9.4 0l1.5-1.5A8.8 8.8 0 0 0 12 9.3z"/></svg>';
var VOL='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5zM15 8.6a4.8 4.8 0 0 1 0 6.8l-1.1-1.1a3.2 3.2 0 0 0 0-4.6zM17.4 6.2a8.2 8.2 0 0 1 0 11.6l-1.1-1.1a6.6 6.6 0 0 0 0-9.4z"/></svg>';
function batt(p){var w=Math.max(0,Math.min(15,Math.round(15*p/100)));return'<svg viewBox="0 0 24 24"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h11A2.5 2.5 0 0 1 19 7.5V9h.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H19v1.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 3 16.5zm2.5-.9a.9.9 0 0 0-.9.9v9c0 .5.4.9.9.9h11c.5 0 .9-.4.9-.9v-9a.9.9 0 0 0-.9-.9z"/><rect x="5.2" y="8.2" width="'+w+'" height="7.6" rx=".8"/></svg>'}

function mount(root,opts){opts=opts||{};var inst={root:root,over:opts.cfg||null,timer:0,bat:null};
 function build(){var c=conf(inst.over),d=new Date();
  root.className='ls';root.setAttribute('data-style',c.lockStyle);root.setAttribute('data-al',c.lockAlign);root.setAttribute('data-pos',c.lockPos);root.setAttribute('data-font',c.lockFont);
  root.style.setProperty('--ls-dim',(Math.max(0,Math.min(80,+c.lockDim||0))/100).toFixed(2));
  var date='<div class="ls-date">'+DAYS[d.getDay()]+', '+MON[d.getMonth()]+' '+d.getDate()+'</div>',time;
  if(c.lockStyle==='analog')time=dial();
  else if(c.lockStyle==='stacked')time='<div class="ls-time"><span class="h"></span><span class="m"></span><span class="ap"></span></div>';
  else time='<div class="ls-time"><span class="tt"></span><sup class="ap"></sup></div>';
  var note=c.lockNote?'<div class="ls-note">'+esc(String(c.lockNote).slice(0,90))+'</div>':'';
  root.innerHTML=(opts.live?'<div class="ls-cover" aria-hidden="true"><i></i></div>':'')+'<div class="ls-scrim"></div><div class="ls-block">'+time+date+note+'</div>'
   +(opts.live?'<div class="ls-media"><div class="lm-in"><div class="lm-art"><img alt=""><span class="lm-ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/></svg></span></div><div class="lm-card"><div class="lm-eq"><i></i><i></i><i></i><i></i><i></i></div><div class="lm-meta"><b class="lm-t"></b><span class="lm-a"></span></div><div class="lm-time"><span class="lm-c">0:00</span><div class="lm-bar" role="slider" aria-label="Playback position"><div class="lm-fill"></div></div><span class="lm-r">-0:00</span></div><div class="lm-ctl"><button class="lm-sk" data-a="back" aria-label="Previous"><svg viewBox="0 0 48 32"><path d="M23 4.5v23a1.6 1.6 0 0 1-2.6 1.2L6.8 17.2a1.6 1.6 0 0 1 0-2.4L20.4 3.3A1.6 1.6 0 0 1 23 4.5zM44 4.5v23a1.6 1.6 0 0 1-2.6 1.2L27.8 17.2a1.6 1.6 0 0 1 0-2.4L41.4 3.3A1.6 1.6 0 0 1 44 4.5z"/></svg></button><button class="lm-pp" data-a="pp" aria-label="Play or pause"><svg class="i-pause" viewBox="0 0 44 44"><rect x="9" y="5" width="9" height="34" rx="2.5"/><rect x="26" y="5" width="9" height="34" rx="2.5"/></svg><svg class="i-play" viewBox="0 0 44 44"><path d="M10 6.5v31a2 2 0 0 0 3 1.7l26-15.5a2 2 0 0 0 0-3.4L13 4.8a2 2 0 0 0-3 1.7z"/></svg></button><button class="lm-sk" data-a="fwd" aria-label="Next"><svg style="transform:scaleX(-1)" viewBox="0 0 48 32"><path d="M23 4.5v23a1.6 1.6 0 0 1-2.6 1.2L6.8 17.2a1.6 1.6 0 0 1 0-2.4L20.4 3.3A1.6 1.6 0 0 1 23 4.5zM44 4.5v23a1.6 1.6 0 0 1-2.6 1.2L27.8 17.2a1.6 1.6 0 0 1 0-2.4L41.4 3.3A1.6 1.6 0 0 1 44 4.5z"/></svg></button></div></div></div></div>':'')
   +'<div class="ls-tray">'+WIFI+VOL+'<span class="bt"><span class="bp"></span><span class="bn"></span></span></div>';
  if(opts.live){var ls=document.getElementById('lock-screen');if(ls)ls.style.setProperty('--ls-dim',root.style.getPropertyValue('--ls-dim'))}
  if(opts.live)bindMedia(root);
  tick(true)}
 function tick(force){var c=conf(inst.over),d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds(),h24=!!(window.sysConfig&&window.sysConfig.clock24),q=function(x){return root.querySelector(x)};
  var ap=h24?'':(h>=12?'PM':'AM');
  if(c.lockStyle==='analog'){var a=q('#ls-hh'),b=q('#ls-mh'),z=q('#ls-sh');if(a)a.style.transform='rotate('+(((h%12)+m/60)*30)+'deg)';if(b)b.style.transform='rotate('+((m+s/60)*6)+'deg)';if(z)z.style.transform='rotate('+(s*6)+'deg)'}
  else if(c.lockStyle==='stacked'){q('.h').textContent=h24?pad(h):pad(h%12||12);q('.m').textContent=pad(m);q('.ap').textContent=ap}
  else{q('.tt').textContent=(h24?pad(h):String(h%12||12))+':'+pad(m);q('.ap').textContent=ap}
  var dk=d.getDate();if(inst.dk!==dk){var was=inst.dk;inst.dk=dk;if(was!=null&&!force)build()}
  var bp=q('.bp'),bn=q('.bn');if(bp){bp.innerHTML=batt(inst.bat!=null?inst.bat:100);bn.textContent=inst.bat!=null?inst.bat+'%':''}}
 inst.build=build;
 try{if(navigator.getBattery)navigator.getBattery().then(function(b){function u(){inst.bat=Math.round(b.level*100);tick(true)}u();b.addEventListener('levelchange',u)}).catch(function(){})}catch(e){}
 build();inst.timer=setInterval(function(){if(root.isConnected)tick(false);else clearInterval(inst.timer)},1000);
 return inst}

var live=null;
/* ---------- now playing card: reads and controls Myth Music through window.MythMedia ---------- */
function mm(){try{return window.MythMedia&&window.MythMedia.get()}catch(e){return null}}
function mc(a,x){try{var m=window.MythMedia;if(!m)return;if(a==='pp')m.toggle();else if(a==='back')m.step(-1);else if(a==='fwd')m.step(1);else if(a==='seek')m.seek(x)}catch(e){}}
function ft(n){n=Math.max(0,Math.floor(n||0));return Math.floor(n/60)+':'+pad(n%60)}
var drag=false,scrub=0,lastCover=null;
function bindMedia(root){
 var card=root.querySelector('.ls-media');if(!card)return;
 ['click','mousedown','pointerdown','dblclick','contextmenu'].forEach(function(ev){card.addEventListener(ev,function(e){e.stopPropagation()})});
 card.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){mc(b.getAttribute('data-a'));mediaTick()})});
 var bar=card.querySelector('.lm-bar');
 function fr(e){var r=bar.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))}
 bar.addEventListener('pointerdown',function(e){var m=mm();if(!m||!m.dur)return;drag=true;bar.classList.add('drag');try{bar.setPointerCapture(e.pointerId)}catch(x){}scrub=fr(e)*m.dur});
 bar.addEventListener('pointermove',function(e){if(drag){var m=mm();if(m&&m.dur)scrub=fr(e)*m.dur}});
 function up(){if(!drag)return;drag=false;bar.classList.remove('drag');mc('seek',scrub)}
 bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
 lastCover=null;akey=null;mediaTick()}
/* blurred song cover behind the lock screen, shown only while playing. Waits for the picture to load so a broken link keeps the wallpaper */
function coverBg(root,url){var bg=root.querySelector('.ls-cover');if(!bg)return;bg.classList.remove('on');if(!url)return;
 var p=new Image();p.onload=function(){if(url!==lastCover)return;bg.firstChild.style.backgroundImage='url("'+String(url).replace(/["\\\n]/g,encodeURIComponent)+'")';bg.classList.add('on')};p.src=url}
function mediaTick(){
 if(!live)return;var root=live.root,m=mm(),card=root.querySelector('.ls-media');if(!card)return;
 var has=!!m;root.classList.toggle('has-media',has);if(!has)return;
 var q=function(x){return card.querySelector(x)},p=drag?scrub:m.pos;
 root.classList.toggle('lm-paused',!m.playing);
 var t=q('.lm-t'),a=q('.lm-a');if(t.textContent!==m.title)t.textContent=m.title;var an=m.artist||'Unknown artist';if(a.textContent!==an)a.textContent=an;
 var img=q('.lm-art img');if(m.cover!==lastCover){lastCover=m.cover;coverBg(root,m.cover);if(m.cover){img.src=m.cover;img.style.display='block';card.classList.remove('noart')}else{img.removeAttribute('src');img.style.display='none';card.classList.add('noart')}}
 animFor(m);
 q('.lm-fill').style.width=(m.dur?Math.min(100,p/m.dur*100):0)+'%';q('.lm-c').textContent=ft(p);q('.lm-r').textContent='-'+ft(m.dur?m.dur-p:0)}
(function loop(){var ls=document.getElementById('lock-screen'),on=!!(ls&&ls.classList.contains('active'));if(on)mediaTick();
 var v=live&&live.root.querySelector('.lm-art video');if(v){if(on&&v.paused)v.play().catch(function(){});else if(!on&&!v.paused)v.pause()}
 requestAnimationFrame(loop)})();

/* ---------- animated covers (artwork.m8tec.top) ---------- */
var AAPI='https://artwork.m8tec.top/api/v1/artwork/',acache={},akey=null,enc=encodeURIComponent;
function tj(u,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||8000);return fetch(u,{signal:c.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error('http');return r})}
function pickSet(j){if(!j)return null;if(j.square||j.tall)return j;var arr=Array.isArray(j)?j:(j.results||j.data||j.items||j.artwork);
 if(arr&&!Array.isArray(arr)&&(arr.square||arr.tall))return arr;
 if(arr&&arr.length)for(var i=0;i<arr.length;i++)if(arr[i]&&(arr[i].square||arr[i].tall))return arr[i];return null}
function appleLink(j){var m=/https?:\/\/(?:embed\.)?music\.apple\.com\/[^"\\\s]+/.exec(JSON.stringify(j||''));return m?m[0]:''}
function resolveAnim(m){
 return tj(AAPI+'search?artist='+enc(m.artist)+'&album='+enc(m.album||m.title)).then(function(r){return r.json()}).then(function(j){
  var l=pickSet(j);if(l)return l;var a=appleLink(j);if(!a)throw new Error('none');
  return tj(AAPI+'url?url='+enc(a)).then(function(r){return r.json()}).then(pickSet)})
 .then(function(l){if(!l)throw new Error('none');var list=(l.square&&l.square.length)?l.square:l.tall;if(!list||!list.length)throw new Error('none');var master=list[0].url;
  return tj(master).then(function(r){return r.text()}).then(function(txt){var best=null,area=0,re=/RESOLUTION=(\d+)x(\d+)[^\n]*\n([^\n]+)/g,x;
   while((x=re.exec(txt))){var ar=x[1]*x[2];if(ar>area){area=ar;best=x[3]}}
   if(!best)throw new Error('none');return new URL(best.trim(),master).href.replace(/\.m3u8$/,'.mp4')})})}
function setAnim(url){
 if(!live)return;var art=live.root.querySelector('.lm-art');if(!art)return;
 var old=art.querySelector('video');if(old){old.pause();old.removeAttribute('src');old.remove()}
 if(!url)return;var v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
 v.onerror=function(){v.remove()};v.oncanplay=function(){v.classList.add('on')};v.src=url;art.appendChild(v);v.play().catch(function(){})}
function animFor(m){
 if(window.sysConfig&&window.sysConfig.animCovers===false)return;
 var key=m.artist+'|'+(m.album||'')+'|'+m.title;if(key===akey)return;akey=key;setAnim(null);
 if(!m.artist)return;var c=acache[key];
 if(c){if(c!=='p'&&c!=='x')setAnim(c);return}
 acache[key]='p';
 resolveAnim(m).then(function(u){acache[key]=u;if(akey===key)setAnim(u)},function(){acache[key]='x'})}

/* ---------- lock on idle or tab switch, with the wake-up animation ---------- */
function canLock(){var scr=document.getElementById('lock-screen'),oo=document.getElementById('oobe');
 if(!scr||scr.classList.contains('active'))return false;
 if(typeof isDesktopActive!=='undefined'&&!isDesktopActive)return false;
 if(typeof bootActive!=='undefined'&&bootActive)return false;
 if(oo&&getComputedStyle(oo).display!=='none')return false;
 return typeof window.lockNow==='function'}
window.softLock=function(why){if(!canLock())return false;var scr=document.getElementById('lock-screen'),b=document.body;
 b.classList.add('ls-waking');scr.classList.add('lock-in');try{window.lockNow()}catch(e){}
 setTimeout(function(){b.classList.remove('ls-waking');scr.classList.remove('lock-in')},1150);return true};
var away=false;
document.addEventListener('visibilitychange',function(){
 if(document.hidden){away=!!(window.sysConfig&&window.sysConfig.lockOnTab!==false)&&canLock()}
 else if(away){away=false;setTimeout(function(){window.softLock('tab')},140)}});

function init(){var root=document.getElementById('lock-ui');if(!root||live)return;live=mount(root,{live:true});window.LockScreen.live=live}
window.LockScreen={mount:mount,conf:conf,DEF:DEF,live:null,refresh:function(){if(live)live.build()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

/* redraw whenever a lock setting changes */
var _u=window.updateSysSetting;
if(typeof _u==='function')window.updateSysSetting=function(k){var r=_u.apply(this,arguments);if(/^lock|^accent$|^userName$|^avatarImg$|^clock24$/.test(k)&&live)live.build();return r};

/* a controller button signs in */
var seen=0,was=false;
function poll(){var ls=document.getElementById('lock-screen'),on=!!(ls&&ls.classList.contains('active')&&!ls.classList.contains('slide-up'));if(on&&!was)seen=performance.now();was=on;
 if(on){var pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}
  for(var i=0;i<pads.length;i++){var g=pads[i];if(!g)continue;if(live&&!live.pad){live.pad=1;live.build()}
   if(g.buttons.some(function(b){return b&&b.pressed})&&performance.now()-seen>900){seen=performance.now();try{unlockSystem()}catch(e){}}}}
 requestAnimationFrame(poll)}
poll();
})();
