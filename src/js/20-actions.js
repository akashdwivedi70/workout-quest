/* ---------- actions ---------- */
const A={
 nav:d=>{stopTimer();st.modal=null;st.demo=null;go(d.v)},
 start:()=>{st.demo=null;const s=newSession();st.ck={mode:'warm',sid:s.id};go('check')},
 skip:()=>{st.demo=null;newSession();st.ei=0;go('log')},
 resume:()=>{const s=cur();if(!s)return;st.modal=null;st.ei=firstOpen(s);go('log')},
 end:()=>{st.modal={t:'end'};render()},
 keep:()=>{st.modal=null;go('today')},
 discard:()=>{const m=st.modal;if(!m.confirm){m.confirm=true;render();return}restStop();const s=cur();if(s){dropSession(s.id);P().current=null;saveProfile()}st.modal=null;go('today')},
 finish:()=>{restStop();ensureAC();finish()},
 golift:()=>{stopTimer();const s=cur();if(!s){go('today');return}st.ei=firstOpen(s);go('log')},
 ckback:()=>{stopTimer();go('today')},
 ckdone:()=>{stopTimer();st.ck=null;go('today')},
 cktab:d=>{stopTimer();if(st.ck)st.ck.mode=d.m;render()},
 tmr:d=>{ensureAC();const it=WARM.concat(COOL).find(z=>z.k===d.k);if(!it||!it.t)return;const T=st.timer;
  if(T&&T.k===d.k){if(T.run){T.left=T.end-Date.now();T.run=false}else{T.end=Date.now()+T.left;T.run=true}}
  else st.timer={k:d.k,t:it.t,phase:1,phases:it.t.type==='reps'?it.t.reps:it.t.type==='sides'?2:1,left:it.t.secs*1000,end:Date.now()+it.t.secs*1000,run:true};
  if(st.timer.run&&!tickH)tickH=setInterval(tick,200);render()},
 step:d=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const k=s.id+':'+x.id;const dr=st.draft[k];if(!dr)return;const dir=+d.d;
  if(d.f==='w')dr.w=Math.max(0,r1(num(dr.w)+dir*incU(x.ex)));else dr.r=Math.max(0,Math.round(num(dr.r))+dir*(x.ex.k==='time'?5:1));
  const i=document.getElementById(d.f==='w'?'in-w':'in-r');if(!i){render();return}i.value=dr[d.f];i.classList.remove('bump');void i.offsetWidth;i.classList.add('bump');if(d.f==='w'){const p=document.getElementById('plates');if(p)p.textContent=plateText(dr.w)}},
 logset:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const k=s.id+':'+x.id;const dr=st.draft[k];if(!dr)return;const r=Math.round(num(dr.r));if(r<=0)return;
  const z={r};if(x.ex.k==='load'||x.ex.k==='bw')z.w=r1(num(dr.w));else z.w=0;
  const prevArr=s.ex[x.id]||[];const tb=(x.ex.k==='load'||x.ex.k==='bw')&&!x.ex.assist?topBefore(x.id,s.id,s.startedAt):null;const curTop=prevArr.length?Math.max(...prevArr.map(q=>num(q.w))):-1;const newTop=tb!=null&&z.w>tb&&curTop<=tb;
  (s.ex[x.id]=s.ex[x.id]||[]).push(z);saveSession(s);restStart(s.id,restSecs(x,st.ei));ensureAC();tune(newTop?[[880,50],[1320,60],[0,30],[1175,80],[1568,140]]:[[880,50],[1320,60]]);try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}st.flash=s.ex[x.id].length-1;st.toast=newTop?'+60 XP! New top':'+10 XP';
  const html=vLog();app.innerHTML=html+vModal();st.flash=-1;st.toast=null},
 next:()=>{st.more=null;const s=cur();if(!s)return;st.ei=Math.min(st.ei+1,slots(s.day,s).length-1);go('log')},
 prev:()=>{st.ei=Math.max(0,st.ei-1);go('log')},
 moves:()=>{st.modal={t:'moves'};render()},
 jump:d=>{st.ei=+d.i;st.modal=null;go('log')},
 swap:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const sw=P().swaps[x.key];st.modal={t:'swap',sel:x.id,scope:sw&&sw.block===P().block&&!s.alt[x.key]?'block':'today'};render()},
 swsel:d=>{st.modal.sel=d.id;render()},
 swscope:d=>{st.modal.scope=d.s;render()},
 swapgo:()=>{const s=cur();const m=st.modal;if(!s||!m)return;const x=slots(s.day,s)[st.ei];const p=P();
  if(m.scope==='block'){delete s.alt[x.key];if(m.sel===x.base)delete p.swaps[x.key];else p.swaps[x.key]={id:m.sel,block:p.block};saveProfile()}
  else{if(m.sel===x.base&&!(p.swaps[x.key]&&p.swaps[x.key].block===p.block))delete s.alt[x.key];else s.alt[x.key]=m.sel}
  saveSession(s);st.modal=null;render()},
 editset:d=>{st.modal={t:'set',j:+d.j};render()},
 setsave:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const z=(s.ex[x.id]||[])[st.modal.j];if(!z)return;const wi=document.getElementById('ed-w'),ri=document.getElementById('ed-r');
  if(wi)z.w=Math.max(0,r1(num(wi.value)));if(ri){const r=Math.round(num(ri.value));if(r>0)z.r=r}saveSession(s);st.modal=null;render()},
 setdel:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const arr=s.ex[x.id]||[];arr.splice(st.modal.j,1);if(!arr.length)delete s.ex[x.id];saveSession(s);st.modal=null;render()},
 close:()=>{st.modal=null;render()},
 backdrop:(d,e)=>{if(e.target.classList.contains('modal')){st.modal=null;render()}},
 bw:()=>{st.modal={t:'bw'};render();setTimeout(()=>{const i=document.getElementById('bw-in');if(i)i.focus()},50)},
 bwsave:()=>{const i=document.getElementById('bw-in');const v=Math.round(bwIn(num(i&&i.value))*100)/100;if(v<20||v>300){const e=document.getElementById('bw-err');if(e)e.textContent=BWU()==='lb'?'Enter a weight between 45 and 660 lb.':'Enter a weight between 20 and 300 kg.';return}
  const d=ymd();const p=P();p.bw=p.bw.filter(z=>z.d!==d);p.bw.push({d,kg:v});p.bw.sort((a,b)=>a.d<b.d?-1:1);saveProfile();st.modal=null;render()},
 bwdel:d=>{const p=P();p.bw=p.bw.filter(z=>z.d!==d.d);saveProfile();render()},
 stex:d=>{st.statsEx=d.id;render()},
 pw:d=>{st.planWeek=+d.w;render()},
 cool:()=>{if(!st.clear)return;st.ck={mode:'cool',sid:st.clear.sid};go('check')},
 copy:()=>{const txt=JSON.stringify(S);try{navigator.clipboard.writeText(txt).then(()=>{const el=document.getElementById('sync');if(el)el.textContent='Backup copied. Paste it somewhere safe.'},()=>{st.modal={t:'backup'};render()})}catch(e){st.modal={t:'backup'};render()}},
 restore:()=>{st.modal={t:'restore'};render()},
 restorego:()=>{const i=document.getElementById('rs-in');let d=null;try{d=JSON.parse(i.value)}catch(e){}
  if(!d||typeof d!=='object'||!d.profile||typeof d.profile!=='object'||!d.sessions||typeof d.sessions!=='object'){const e=document.getElementById('rs-err');if(e)e.textContent="That doesn't look like a Workout Quest backup.";return}
  const old=Object.keys(S.sessions);const ns={};Object.values(d.sessions).forEach(s=>{if(s&&typeof s.id==='string'&&/^[A-Za-z0-9_-]{1,60}$/.test(s.id)&&typeof s.day==='string'&&/^[A-Za-z0-9_-]{1,12}$/.test(s.day)&&s.ex&&typeof s.ex==='object')ns[s.id]=s});
  old.forEach(id=>{if(!ns[id])dropSession(id)});S={profile:normP(d.profile),sessions:ns};ensurePlan();st.q=null;if(typeof S.profile.swaps!=='object'||!S.profile.swaps)S.profile.swaps={};
  saveProfile();Object.values(ns).forEach(saveSession);st.modal=null;go('today')},
 newblock:()=>{st.modal={t:'block'};render()},
 newblockgo:()=>{const p=P();const s=cur();if(s&&!Object.keys(s.ex).length)dropSession(s.id);p.current=null;p.block+=1;p.week=1;p.doneDays=[];p.pick=null;saveProfile();st.modal=null;go('today')},
 pick:d=>{if(!days().includes(d.d))return;const p=P();const s=cur();
  if(s){const n=Object.values(s.ex).reduce((a,v)=>a+v.length,0);if(n){st.modal={t:'busy',to:d.d};render();return}
   s.day=d.d;s.alt={};s.warm={};saveSession(s)}
  p.pick=d.d;saveProfile();ensureAC();beep(660,60);render()},
 busyend:()=>{st.modal={t:'end'};render()},
 demo:d=>{st.demo=st.demo===d.id?null:d.id;if(st.demo){ensureAC();beep(660,50)}render()},
 undemo:()=>{st.demo=null;render()},
 movecard:d=>{if(!EX[d.id])return;st.modal={t:'demo',id:d.id};render()},
 skyhop:()=>{st.hop=true;ensureAC();beep(784,60);render()},
 show:()=>{st.show=(st.show+1)%SHOW.length;render()},
 fx:d=>{P().fx=['auto','sun','rain'].includes(d.v)?d.v:'auto';saveProfile();render()},
 rename:()=>{st.modal={t:'name'};render();setTimeout(()=>{const i=document.getElementById('nm-in');if(i){i.focus();i.select()}},50)},
 namesave:()=>{const i=document.getElementById('nm-in');const v=(i&&i.value||'').trim().slice(0,16);P().buddy=v||'Sky';saveProfile();st.modal=null;render()}
};
Object.assign(A,SETUP_A,CUSTOM_A,FAANG_A);
app.addEventListener('input',e=>{if(e.target&&e.target.id==='lib-q'){st.libq=e.target.value;const L=document.getElementById('lib-list');if(L)L.innerHTML=libList()}});
let holdT=0,holdI=0,held=false;const holdEnd=()=>{clearTimeout(holdT);clearInterval(holdI);holdT=holdI=0};
app.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=step]');if(!b||b.disabled)return;held=false;holdEnd();const d=Object.assign({},b.dataset);holdT=setTimeout(()=>{held=true;A.step(d);holdI=setInterval(()=>A.step(d),90)},420)});
['pointerup','pointercancel','blur'].forEach(n=>window.addEventListener(n,holdEnd));app.addEventListener('pointerout',e=>{if(e.target.closest&&e.target.closest('[data-a=step]'))holdEnd()});
app.addEventListener('focusin',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.in){t._fresh=true;setTimeout(()=>{try{t.select()}catch(_){}},0)}});
app.addEventListener('click',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.in&&t._fresh){t._fresh=false;try{t.select()}catch(_){}}});
app.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t&&t.dataset&&t.dataset.in){e.preventDefault();t.blur()}});
document.addEventListener('touchstart',()=>{},{passive:true});
app.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;if(t.dataset.a==='step'&&held){held=false;return}const f=A[t.dataset.a];if(f)f(t.dataset,e)});
app.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.ck){markCk(t.dataset.ck,t.checked);if(t.checked&&st.timer&&st.timer.k===t.dataset.ck)stopTimer();render()}});
app.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.in)return;{const v=t.value.replace(',','.').replace(t.dataset.in==='w'?/[^0-9.]/g:/[^0-9]/g,'');if(v!==t.value)t.value=v}const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];const dr=st.draft[s.id+':'+x.id];if(dr)dr[t.dataset.in]=t.value;if(t.dataset.in==='w'){const p=document.getElementById('plates');if(p)p.textContent=plateText(t.value)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&st.modal){st.modal=null;render()}});
document.head.insertAdjacentHTML('beforeend','<style id="sky-anim">'+animCSS()+'</style>');
ensurePlan();
render();
connect();
