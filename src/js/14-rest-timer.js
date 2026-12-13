/* ---------- rest timer: starts after each logged set ---------- */
let restH=null;
const restSecs=(x,i)=>x.ex.k==='time'?45:i<2?150:75;
function restStart(sid,secs){if(P().rest==='off')return;st.rest={sid,end:Date.now()+secs*1000,total:secs};if(!restH)restH=setInterval(restTick,250)}
function restStop(){st.rest=null;if(restH){clearInterval(restH);restH=null}}
function restLeft(){return st.rest?Math.max(0,st.rest.end-Date.now()):0}
function restTick(){const R=st.rest;if(!R){restStop();return}const left=restLeft();
 if(left<=0){restStop();ensureAC();tune([[988,140],[0,40],[1175,220]]);ding();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}if(st.view==='log'&&!st.modal){st.go=true;render()}return}
 const t=document.getElementById('rest-t');if(t)t.textContent=fmtT(left);const b=document.getElementById('rest-b');if(b)b.style.width=Math.max(0,Math.min(100,left/(R.total*1000)*100))+'%'}
const restPanel=()=>{const R=st.rest;if(!R)return'';const left=restLeft();
 return`<section class="rest" aria-label="Rest timer"><div class="rest-tm"><span class="lbl">REST</span><span class="px" id="rest-t" role="timer" aria-live="off">${fmtT(left)}</span></div><span class="rest-btns"><button type="button" class="ob" data-a="restadj" data-d="-15" aria-label="15 seconds less">−15</button><button type="button" class="ob" data-a="restadj" data-d="15" aria-label="15 seconds more">+15</button><button type="button" class="ob sk" data-a="restskip" aria-label="Skip rest">Skip ▶</button></span><div class="rest-track" aria-hidden="true"><i id="rest-b" style="width:${Math.max(0,Math.min(100,left/(R.total*1000)*100))}%"></i></div></section>`};
