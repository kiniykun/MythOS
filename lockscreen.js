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
  var av=c.avatarImg?'<span class="ls-av" style="background-image:url(&quot;'+esc(c.avatarImg)+'&quot;)"></span>':'<span class="ls-av">'+esc((c.userName||'U').charAt(0).toUpperCase())+'</span>';
  root.innerHTML='<div class="ls-scrim"></div><div class="ls-block">'+time+date+note+'</div>'
   +'<div class="ls-sign">'+av+'<span class="nm">'+esc(c.userName||'User')+'</span><span class="ls-hint">'+(inst.pad?'Press A to sign in':'Click or press any key to sign in')+'</span></div>'
   +'<div class="ls-tray">'+WIFI+VOL+'<span class="bt"><span class="bp"></span><span class="bn"></span></span></div>';
  if(opts.live){var ls=document.getElementById('lock-screen');if(ls)ls.style.setProperty('--ls-dim',root.style.getPropertyValue('--ls-dim'))}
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
