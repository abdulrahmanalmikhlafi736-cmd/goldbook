/* Beta only. Numeric counters; no event interception, page text, URLs or network. */
(()=>{'use strict';if(window.__fproTouchDiagnostic)return;
const counts={},late={},pending=new Set();let sequence=0,last=null;
const api=window.__fproTouchDiagnostic={};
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
function snapshot(){return {schema:1,build:'2.18.48-beta1',time:Math.round(performance.now()),early:{...counts},document:{...late},pendingPointers:pending.size,last,engine:api.engine?.()||null,gesture:api.gesture?.()||null,hidden:document.hidden};}
api.snapshot=snapshot;
function mount(){if(document.getElementById('fpro-beta-report'))return;
 const button=document.createElement('button');button.id='fpro-beta-report';button.textContent='تقرير Beta';
 button.style.cssText='position:fixed!important;right:8px!important;top:120px!important;z-index:2147483647!important;padding:8px!important;background:#542e89!important;color:white!important;border-radius:16px!important;font:14px sans-serif!important;';
 button.addEventListener('click',()=>{
  const report=snapshot(),box=document.createElement('div');box.setAttribute('data-fpro-owned','true');
  box.style.cssText='position:fixed;inset:10%;z-index:2147483647;background:#fff;color:#111;padding:16px;display:flex;flex-direction:column;gap:12px;';
  const title=document.createElement('div');title.textContent='تقرير محلي — انسخ النص أو التقط صورة. لا يعيد تشغيل الصفحة.';
  const text=document.createElement('textarea');text.readOnly=true;text.value=JSON.stringify(report,null,2);text.style.cssText='flex:1;direction:ltr;background:white;color:black;font:13px monospace;';
  const close=document.createElement('button');close.textContent='إغلاق';close.onclick=()=>box.remove();
  box.append(title,text,close);document.documentElement.append(box);text.focus();text.select();
 });document.documentElement.append(button);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
