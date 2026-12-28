const narrow=matchMedia('(max-width:960px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
function focusIn(selector){
 const el=$(selector);if(!el)return;
 if(el.tabIndex<0)el.tabIndex=-1;
 el.focus({preventScroll:true})
}
// Analytic critically damped spring. Keep current velocity when the target changes.
function spring(response,paint,rest,epsilon=.1){
 const w=2*Math.PI/response;
 let frame=0,stamp=0;
 const s={value:0,target:0,speed:0,stop(){cancelAnimationFrame(frame);frame=0},
  to(dest,instant=false){
   s.target=dest;
   if(instant||reduce.matches||(s.value===dest&&!s.speed)){settle();return}
   paint(s.value);if(!frame){stamp=performance.now();frame=requestAnimationFrame(tick)}
  }};
 function settle(){s.stop();s.value=s.target;s.speed=0;paint(s.value);rest?.()}
 function tick(now){
  const t=Math.max(0,(now-stamp)/1000), d=s.value-s.target, b=s.speed+w*d, exp=Math.exp(-w*t);
  stamp=now;s.value=s.target+(d+b*t)*exp;s.speed=(s.speed-w*b*t)*exp;
  if(reduce.matches||(Math.abs(s.value-s.target)<epsilon&&Math.abs(s.speed)<epsilon*w))return settle();
  paint(s.value);frame=requestAnimationFrame(tick)
 }
 return s
}
let indicator=null;
const navX=spring(.29,x=>indicator.style.transform='translate3d('+x+'px,0,0)'),
navW=spring(.29,x=>indicator.style.width=x+'px');
function placeNavigation(immediate=false){
 const active=$('nav [aria-current]');if(!active)return;
 immediate=immediate||!indicator;indicator=$('nav .selection');
 navX.to(active.offsetLeft,immediate);navW.to(active.offsetWidth,immediate)
}
const drawer=spring(.30,v=>{
 $('#side').style.setProperty('--dx',Math.min(0,v*100-100)+'%');
 $('#veil').style.opacity=String(Math.max(0,v))
},()=>{if(!drawer.target)document.body.classList.remove('menu')},.001);
function syncOverlay(){
 const menu=narrow.matches&&!!drawer.target;
 $('#head').inert=menu||expanded;$('#main').inert=menu;
 $('#side').inert=expanded||(narrow.matches&&!menu);
 for(const el of $$('#body > :not(#visual), .open-side'))el.inert=expanded;
 $('.showmenu')?.setAttribute('aria-expanded',String(menu))
}
function moveDrawer(show,instant=false){
 const open=show&&narrow.matches;
 if(open)document.body.classList.add('menu');
 drawer.to(+open,instant);syncOverlay();
 if(open){focusIn('.side-title button');$('#sections [aria-current]')?.scrollIntoView({block:'nearest'})}
 else if(narrow.matches)focusIn('.showmenu')
}
let panelFx;
function materialize(el){
 panelFx?.cancel();panelFx=null;el.scrollTop=0;
 if(reduce.matches)return;
 const phone=matchMedia('(max-width:690px)').matches;
 panelFx=el.animate([{opacity:.05,transform:phone?'translateY(36px)':'translateY(9px) scale(.96)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.18,.86,.25,1)',fill:'both'})
}
function hidePanel(){
 if(!panelFx||reduce.matches){panelFx?.cancel();dlg.close();return}
 if(panelFx.playbackRate<0)return;
 panelFx.updatePlaybackRate(-1.45);panelFx.play();
 panelFx.onfinish=()=>{panelFx.cancel();panelFx=null;dlg.close()}
}
function initMotion(){
 const side=$('#side');
 side.setAttribute('aria-label','章节目录');
 // Some touch browsers suppress the next click after a horizontal pan.
 // Activate a short tap on release, preserving normal keyboard and mouse clicks.
 let menuTap;
 const topbar=$('#head');
 topbar.addEventListener('touchstart',e=>{
  const t=e.touches[0];
  menuTap=e.touches.length===1&&e.target.closest('.showmenu')?{x:t.clientX,y:t.clientY}:null
 },{passive:true});
 topbar.addEventListener('touchend',e=>{
  const t=e.changedTouches[0],start=menuTap;menuTap=null;
  if(!start||e.touches.length||!e.cancelable||Math.hypot(t.clientX-start.x,t.clientY-start.y)>10)return;
  e.preventDefault();moveDrawer(true)
 },{passive:false});
 topbar.addEventListener('touchcancel',()=>{menuTap=null});
 narrow.addEventListener('change',()=>{drawer.to(0,true);syncOverlay();placeNavigation(true)});
 document.fonts.ready.then(()=>placeNavigation(true));
 dlg.addEventListener('cancel',e=>{e.preventDefault();hidePanel()});
 let drag=null;
 side.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button||!narrow.matches||!drawer.target)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 });
 side.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  let x=e.clientX,now=e.timeStamp,dx=x-drag.x,dy=e.clientY-drag.y;
  if(!drag.active){
   if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
   if(dx>-10)return;
   drawer.stop();side.setPointerCapture(e.pointerId);
   Object.assign(drag,{active:true,w:side.offsetWidth,base:drawer.value,last:drag.x,time:now-24,speed:0})
  }
  let dt=now-drag.time;
  if(dt>0){drag.speed=drag.speed*.3+.7*(x-drag.last)/dt*1000/drag.w;drag.last=x;drag.time=now}
  const pos=Math.min(1,Math.max(0,drag.base+dx/drag.w));
  drawer.value=pos;side.style.setProperty('--dx',(pos*100-100)+'%');$('#veil').style.opacity=pos
 });
 function end(e){
  // Touch starts on a lesson button. Its implicit capture is released when the drawer takes over.
  if(e.type==='lostpointercapture'&&e.target!==side)return;
  if(!drag||e.pointerId!==drag.id)return;
  if(drag.active){
   drawer.speed=e.type==='pointerup'&&e.timeStamp-drag.time<80?Math.max(-5,Math.min(5,drag.speed)):0;
   moveDrawer(e.type!=='pointerup'||drawer.value+.2*drawer.speed>.5)
  }
  drag=null
 }
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])side.addEventListener(ev,end);
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||dlg.open||(!drawer.target&&!expanded))return;
  const items=$$('button:not(:disabled),input,[tabindex="0"]',drawer.target?side:$('#visual')).filter(el=>el.getClientRects().length);
  if(items.length&&document.activeElement===items[e.shiftKey?0:items.length-1]){
   e.preventDefault();items[e.shiftKey?items.length-1:0].focus()
  }
 });
}
