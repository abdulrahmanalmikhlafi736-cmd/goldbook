/* Beta only. Numeric counters; no event interception, page text, URLs or network. */
(()=>{'use strict';if(window.__fproTouchDiagnostic)return;
const counts={},late={},pending=new Set();let sequence=0,last=null;
const trace=[],errors=[],stages={};
const push=(list,value,limit=96)=>{list.push(value);if(list.length>limit)list.shift();};
const stamp=()=>Math.round(performance.now());
const api=window.__fproTouchDiagnostic={mark:(name)=>{stages[name]=stamp();}};
const tracked=new Set(['pointerdown','pointerup','pointercancel','touchstart','touchend','touchcancel','click']);
function origin(){const stack=new Error().stack||'';return /reel_gestures/.test(stack)?'reel':/home-swipe-guard/.test(stack)?'home':/facebook\.js/.test(stack)?'engine':'unknown';}
// Preserve receiver, arguments, return and exceptions. Never retain Event/DOM objects.
for(const method of ['preventDefault','stopPropagation','stopImmediatePropagation']){
 const original=Event.prototype[method];
 Event.prototype[method]=function(...args){
  if(tracked.has(this.type)&&!this.composedPath?.().some(n=>n?.id==='fpro-beta-report'||n?.id==='fpro-beta-panel'))
   push(trace,{at:stamp(),kind:method,type:this.type,phase:this.eventPhase,cancelable:this.cancelable,before:this.defaultPrevented,source:origin()});
  return Reflect.apply(original,this,args);
 };
}
window.addEventListener('error',e=>push(errors,{at:stamp(),kind:'error',line:Number(e.lineno)||0,column:Number(e.colno)||0},16));
window.addEventListener('unhandledrejection',()=>push(errors,{at:stamp(),kind:'rejection'},16));
for(const type of ['blur','focus','pagehide','pageshow','online','offline'])window.addEventListener(type,()=>push(trace,{at:stamp(),kind:type}));
const bodyCapture={},documentBubble={},windowBubble={};
function tally(target,phase,map){for(const type of tracked)target.addEventListener(type,e=>{
 map[type]=(map[type]||0)+1;
 if(type!=='pointerdown'&&type!=='touchstart')push(trace,{at:stamp(),kind:phase,type,prevented:e.defaultPrevented});
},{capture:phase==='bodyCapture',passive:true});}
tally(document,'documentBubble',documentBubble);tally(window,'windowBubble',windowBubble);
const events=['pointerdown','pointerup','pointercancel','touchstart','touchend','touchcancel','click'];
for(const type of events){
 window.addEventListener(type,e=>{counts[type]=(counts[type]||0)+1;
  if(type==='pointerdown'){if(pending.size>=32)pending.clear();pending.add(e.pointerId);}
  if(type==='pointerup'||type==='pointercancel')pending.delete(e.pointerId);
  if(type==='pointerdown'||type==='touchstart'){
   const point=e.touches?.[0]||e;const el=document.elementFromPoint(point.clientX,point.clientY);
   last={n:++sequence,at:Math.round(performance.now()),button:!!el?.closest('button,[role="button"]'),video:el?.tagName==='VIDEO',input:!!el?.closest('input,textarea,[contenteditable="true"]'),captured:!!(e.pointerId!=null&&el?.hasPointerCapture?.(e.pointerId))};
  }
 },{capture:true,passive:true});
 document.addEventListener(type,()=>{late[type]=(late[type]||0)+1;},{capture:true,passive:true});
}
function snapshot(){return {schema:2,build:'2.18.48-beta2',time:Math.round(performance.now()),early:{...counts},document:{...late},pendingPointers:pending.size,last,engine:api.engine?.()||null,gesture:api.gesture?.()||null,hidden:document.hidden,online:navigator.onLine,ready:document.readyState,stages:{...stages},settings:api.settings||null,scriptFlags:{bundle:!!window._mbBundleInjected,reel:!!window.__mbReelGestures,reelConfig:!!window.__mbReel},home:window.__fproHomeSwipeGuard?.report?.()||null,bodyCapture:{...bodyCapture},documentBubble:{...documentBubble},windowBubble:{...windowBubble},trace:trace.slice(),errors:errors.slice()};}
api.snapshot=snapshot;
function mount(){if(document.body)tally(document.body,'bodyCapture',bodyCapture);if(document.getElementById('fpro-beta-report'))return;
 const button=document.createElement('button');button.id='fpro-beta-report';button.textContent='تقرير Beta';
 button.style.cssText='position:fixed!important;right:8px!important;top:120px!important;z-index:2147483647!important;padding:8px!important;background:#542e89!important;color:white!important;border-radius:16px!important;font:14px sans-serif!important;';
 button.addEventListener('click',()=>{
  const report=snapshot(),box=document.createElement('div');box.id='fpro-beta-panel';box.setAttribute('data-fpro-owned','true');
  box.style.cssText='position:fixed;inset:10%;z-index:2147483647;background:#fff;color:#111;padding:16px;display:flex;flex-direction:column;gap:12px;';
  const title=document.createElement('div');title.textContent='تقرير محلي — انسخ النص أو التقط صورة. لا يعيد تشغيل الصفحة.';
  const text=document.createElement('textarea');text.readOnly=true;text.value=JSON.stringify(report,null,2);text.style.cssText='flex:1;direction:ltr;background:white;color:black;font:13px monospace;';
  const close=document.createElement('button');close.textContent='إغلاق';close.onclick=()=>box.remove();
  box.append(title,text,close);document.documentElement.append(box);text.focus();text.select();
 });document.documentElement.append(button);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
