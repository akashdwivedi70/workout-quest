/* ---------- plan editor ---------- */
const RANGES=[[3,5],[4,6],[5,8],[6,8],[6,10],[8,10],[8,12],[10,12],[10,15],[12,15],[15,20],[20,25]];
const TRANGES=[[10,20],[15,30],[20,30],[20,40],[30,45],[30,60],[45,60]];
const MUSALL=[['back','Back'],['chest','Chest'],['shoulders','Shoulders'],['arms','Arms'],['quads','Quads'],['hams','Hams & glutes'],['calves','Calves'],['core','Core']];
const musName=m=>(MUSALL.find(z=>z[0]===m)||[0,m])[1];
const EQN={g:'Gym',d:'Dumbbells',b:'Bodyweight',p:'Pull-up bar'};
function vEdit(){const e=st.ed,d=e&&dayOf(e.day);if(!e||!d){st.view='plan';return vPlan()}const nn=e.slots.length;
 const rows=e.slots.map((a,i)=>{const ex=EX[a[0]];const rg=a[2]===a[3]?a[2]:a[2]+'–'+a[3];return`<li class="er"><div class="er1"><div class="ord"><button type="button" class="ob" data-a="edmv" data-i="${i}" data-d="-1" aria-label="Move ${esc(ex.n)} up" ${i===0?'disabled':''}>▲</button><button type="button" class="ob" data-a="edmv" data-i="${i}" data-d="1" aria-label="Move ${esc(ex.n)} down" ${i===nn-1?'disabled':''}>▼</button></div>
  <button type="button" class="ern" data-a="edpick" data-i="${i}"><span>${esc(ex.n)}</span><span class="mute">${esc(musName(ex.m))} · tap to change</span></button><button type="button" class="ob x" data-a="eddel" data-i="${i}" aria-label="Remove ${esc(ex.n)}">✕</button></div>
  <div class="er2"><div class="eg"><span class="lbl">SETS</span><div><button type="button" class="ob" data-a="edset" data-i="${i}" data-d="-1" aria-label="Fewer sets for ${esc(ex.n)}">−</button><span class="px">${a[1]}</span><button type="button" class="ob" data-a="edset" data-i="${i}" data-d="1" aria-label="More sets for ${esc(ex.n)}">+</button></div></div>
  <div class="eg"><span class="lbl">${ex.k==='time'?'SECONDS':'REPS'}</span><div><button type="button" class="ob" data-a="edrng" data-i="${i}" data-d="-1" aria-label="Lower range for ${esc(ex.n)}">−</button><span class="px" style="min-width:60px">${rg}</span><button type="button" class="ob" data-a="edrng" data-i="${i}" data-d="1" aria-label="Higher range for ${esc(ex.n)}">+</button></div></div></div></li>`}).join('');
 return mini('EDIT · '+esc(d.n.toUpperCase()),'Edit day','',`<button class="cbtn" type="button" data-a="edcancel" aria-label="Cancel">✕</button>`,`<button class="pill" type="button" data-a="edsave">Save</button>`,'curl')+
 `<div class="wrap">${e.fresh&&!nn?`<section class="card" style="border-color:var(--green)"><h2 style="margin-bottom:4px">Build ${esc(e.n)}</h2><p style="margin:0;font-size:var(--t2);font-weight:400">Tap + Add a move to pick from the exercise library, or create your own exercise there. Set the sets and reps for each one, then Save.</p></section>`:''}<section class="card"><label class="fld">Day name<input id="ed-name" type="text" maxlength="20" value="${esc(e.n)}" style="font:400 var(--t3) var(--fh)"></label></section>
 <ul class="card plain" style="padding:4px 12px">${rows||'<li class="empty">No moves yet.</li>'}</ul>
 <button class="btn w" type="button" data-a="edadd" ${nn>=12?'disabled':''}>+ Add a move</button>
 <p class="note" style="margin:0">Sets are for week 2. Week 1 has one fewer, week 3 adds one on the first two moves, and week 4 halves them. Moves keep their history when you change the plan.</p>
 ${days().length>1?`<button class="btn w sm" type="button" data-a="deldayask">Delete this day</button>`:''}
 <div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:auto"><button class="btn g" type="button" data-a="edsave">Save ${esc(e.n)} ✓</button><button class="btn w sm" type="button" data-a="edcancel">Cancel</button></div></div>`}
function pickModal(m){const a=Object.assign({},eqAns(),{aches:aches()});const cur0=m.row>=0?st.ed.slots[m.row][0]:null;
 let l=Object.keys(EX).filter(id=>!EX[id].arch&&(m.mus==='all'||EX[id].m===m.mus)&&(m.all||eqOK(id,a)));
 l.sort((x,y)=>(achesOK(y,a)-achesOK(x,a))||MUSALL.findIndex(z=>z[0]===EX[x].m)-MUSALL.findIndex(z=>z[0]===EX[y].m));
 return`<h3>${m.row>=0?'Change move':'Add a move'}</h3><button type="button" class="btn w sm" data-a="cxnew">+ Create your own exercise</button><div class="tabs" role="tablist" aria-label="Muscle">${[['all','All']].concat(MUSALL).map(([v,t])=>`<button type="button" role="tab" class="tab" aria-selected="${m.mus===v}" data-a="pkmus" data-m="${v}">${t}</button>`).join('')}</div>
 <div role="radiogroup" aria-label="Moves">${l.map(id=>{const e=EX[id],bad=!achesOK(id,a);return`<button type="button" role="radio" class="opt" aria-checked="${id===cur0}" data-a="pksel" data-id="${id}"><span class="cur" aria-hidden="true">${id===cur0?'▶':''}</span><span style="flex:1;display:flex;flex-direction:column;gap:2px"><span>${esc(e.n)}</span><span class="mute" style="font-size:var(--t1)">${esc(musName(e.m))} · ${esc(EQN[e.eq]||'Gym')}${bad?' · may bother your '+esc(e.av.filter(x=>a.aches.includes(x)).map(x=>(ACHES.find(z=>z[0]===x)||[0,x])[1].toLowerCase()).join(', ')):''}</span></span>${e.custom?'<span class="tag">Yours</span>':e.neck&&backCare()?'<span class="tag">Neck-friendly</span>':''}</button>`}).join('')||'<div class="empty">No moves here for your gear.</div>'}</div>
 <button type="button" class="btn w sm" data-a="pkall">${m.all?'Only show moves for my gear':'Show moves for all gear'}</button><button class="btn w sm" type="button" data-a="close">Cancel</button>`}
function edNudge(i,dir){const a=st.ed.slots[i];const L=EX[a[0]].k==='time'?TRANGES:RANGES;let j=L.findIndex(r=>r[0]===a[2]&&r[1]===a[3]);
 if(j<0)j=L.reduce((b,r,k)=>Math.abs(r[0]-a[2])<Math.abs(L[b][0]-a[2])?k:b,0);else j=Math.min(L.length-1,Math.max(0,j+dir));a[2]=L[j][0];a[3]=L[j][1]}
const SETUP_A={
 qnext:()=>{readBuddy();const q=st.q;if(!q)return;q.step=Math.min(qsteps().length-1,q.step+1);go('setup')},
 qback:()=>{readBuddy();const q=st.q;if(!q)return;q.step=Math.max(0,q.step-1);go('setup')},
 qset:d=>{const a=st.q&&st.q.a;if(!a)return;if(d.k==='aches'){a.aches=a.aches.includes(d.v)?a.aches.filter(x=>x!==d.v):a.aches.concat(d.v)}else if(d.k==='bar')a.bar=!a.bar;else if(d.k==='days')a.days=+d.v;else if(d.k==='odays')a.odays=+d.v;else a[d.k]=d.v;render()},
 qdone:()=>finishSetup(),
 qcancel:()=>{st.q=null;go('plan')},
 redo:()=>{const s=cur();if(s&&Object.keys(s.ex).length){st.modal={t:'info',h:'Finish your workout first',p:'You have a workout in progress. Finish or end it, then redo your setup.'};render();return}st.q={step:1,a:defAns(),redo:true};go('setup')},
 edit:d=>{const dd=dayOf(d.d);if(!dd)return;const s=cur();if(s&&s.day===d.d){st.modal={t:'info',h:esc(dd.n)+' is in progress',p:'Finish or end this workout before you change its moves.'};render();return}
  st.ed={day:dd.id,n:dd.n,slots:clone(dd.slots)};go('edit')},
 edmv:d=>{const i=+d.i,j=i+(+d.d),l=st.ed.slots;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];render()},
 eddel:d=>{st.ed.slots.splice(+d.i,1);render()},
 edset:d=>{const a=st.ed.slots[+d.i];a[1]=Math.min(6,Math.max(1,a[1]+(+d.d)));render()},
 edrng:d=>{edNudge(+d.i,+d.d);render()},
 edpick:d=>{const n=document.getElementById('ed-name');if(n)st.ed.n=n.value;st.modal={t:'pick',row:+d.i,mus:EX[st.ed.slots[+d.i][0]].m,all:false};render()},
 edadd:()=>{const n=document.getElementById('ed-name');if(n)st.ed.n=n.value;st.modal={t:'pick',row:-1,mus:'all',all:false};render()},
 pkmus:d=>{st.modal.mus=d.m;render()},
 pkall:()=>{st.modal.all=!st.modal.all;render()},
 pksel:d=>{const m=st.modal,e=st.ed;if(!m||!e||!EX[d.id])return;const a=Object.assign({},P().setup||{goal:'muscle',exp:'some'});
  if(m.row>=0){const old=e.slots[m.row];const k0=EX[old[0]].k,k1=EX[d.id].k;if((k0==='time')!==(k1==='time')||(k0==='reps')!==(k1==='reps')){const r=rx(d.id,m.row,a);old[2]=r[2];old[3]=r[3]}old[0]=d.id;old[4]=EX[d.id].per||'';old[5]=''}
  else e.slots.push(rx(d.id,e.slots.length,a));st.modal=null;render()},
 edsave:()=>{const e=st.ed;if(!e)return;const n=document.getElementById('ed-name');const p=P();if(!p.plan)p.plan=presetPlan();const d=p.plan.days.find(z=>z.id===e.day);if(!d)return;
  d.n=((n?n.value:e.n)||'').trim().slice(0,20)||d.n;d.slots=e.slots;if(p.plan.preset!=='own')p.plan.preset='custom';Object.keys(p.swaps).forEach(k=>{if(k.split('.')[0]===e.day)delete p.swaps[k]});saveProfile();st.ed=null;go('plan')},
 edcancel:()=>{st.ed=null;go('plan')},
 wu:d=>{const p=P(),to=d.v==='kg'?'kg':'lb';if(WU()===to)return;const f=to==='kg'?0.45359237:2.20462262;
  Object.values(S.sessions).forEach(s=>{let ch=false;Object.keys(s.ex||{}).forEach(id=>{const e=EX[id];if(!e||(e.k!=='load'&&e.k!=='bw'))return;s.ex[id].forEach(z=>{z.w=Math.round(num(z.w)*f*2)/2;ch=true})});if(ch)saveSession(s)});
  p.wu=to;st.draft={};saveProfile();render()},
 bwu:d=>{P().bwu=d.v==='lb'?'lb':'kg';saveProfile();render()}
};

