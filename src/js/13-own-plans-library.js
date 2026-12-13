/* ---------- build-your-own plans, your own exercises, exercise library ---------- */
const OSTEPS=['hello','buddy','unit','owndays'];
const qsteps=()=>st.q&&st.q.own?OSTEPS:QSTEPS;
const CTYPES=[['load','Weights (reps × weight)'],['bw','Bodyweight (+ optional weight)'],['reps','Reps only'],['time','Timed hold (seconds)']];
const CPER=[['','Both sides together'],['per side','Per side'],['per arm','Per arm'],['per leg','Per leg']];
EQN.any='Your own';
function finishOwn(){const q=st.q;if(!q)return;readBuddy();const p=P(),s=cur();
 if(s){if(Object.keys(s.ex).length)return;dropSession(s.id);p.current=null}
 const n=Math.min(7,Math.max(1,+q.a.odays||3)),unit=q.a.unit==='kg'?'kg':'lb';
 p.plan={v:1,name:'My plan',preset:'own',days:Array.from({length:n},(_,i)=>({id:'D'+(i+1),n:'Day '+(i+1),slots:[]}))};
 p.setup={goal:'muscle',days:n,eq:'gym',bar:true,exp:'some',aches:[],unit,own:true};p.buddy=q.a.buddy||'Sky';p.wu=unit;p.bwu=unit;
 p.doneDays=[];p.pick=null;p.swaps={};p.week=1;saveProfile();st.q=null;st.planWeek=null;st.ed={day:'D1',n:'Day 1',slots:[],fresh:true};
 ensureAC();beep(523,90);setTimeout(()=>beep(784,160),110);go('edit')}
function cxModal(m){const c=m.id?(P().custom||{})[m.id]:null,v=c||{n:'',k:'load',m:m.mus&&m.mus!=='all'?m.mus:'chest',inc:5,per:'',cue:''},used=!!(m.id&&usedInHistory(m.id)),U=WU();
 const sel=(id,opts,cur0,dis)=>`<select id="${id}"${dis?' disabled':''}>${opts.map(([val,l])=>`<option value="${esc(val)}"${String(cur0)===String(val)?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
 const incs=[[2.5,U==='kg'?'1 kg':'2.5 lb'],[5,U==='kg'?'2.5 kg':'5 lb'],[10,U==='kg'?'5 kg':'10 lb']];
 return`<h3>${c?'Edit exercise':'Create your own exercise'}</h3>
 <label class="fld">Name<input id="cx-n" type="text" maxlength="30" value="${esc(v.n)}" placeholder="e.g. Cable crunch" style="font:400 var(--t3) var(--fb)"></label>
 <label class="fld">Muscle${sel('cx-m',MUSALL,v.m)}</label>
 <label class="fld">Type${sel('cx-k',CTYPES,v.k,used)}</label>${used?'<p class="note" style="margin:-4px 0 0">The type is locked because you’ve already logged this exercise.</p>':''}
 <label class="fld">Sides${sel('cx-p',CPER,v.per)}</label>
 <label class="fld">Weight step${sel('cx-i',incs,v.inc)}</label>
 <label class="fld">Form tip (optional)<input id="cx-c" type="text" maxlength="140" value="${esc(v.cue)}" placeholder="e.g. Slow on the way down" style="font:400 var(--t3) var(--fb)"></label>
 <div id="cx-err" class="warn" role="alert" style="font-size:var(--t1)"></div>
 <button class="btn" type="button" data-a="cxsave">${c?'Save changes ✓':m.ret==='pick'?'Create and add ✓':'Create exercise ✓'}</button>
 ${c?`<button class="btn w sm" type="button" data-a="cxdel">Remove from my exercises</button>`:''}
 <button class="btn w sm" type="button" data-a="${m.ret==='pick'?'cxback':'close'}">Cancel</button>`}
const musRank=m=>MUSALL.findIndex(z=>z[0]===m);
function libList(){const mus=st.libm||'all',q=(st.libq||'').trim().toLowerCase();
 const l=Object.keys(EX).filter(id=>!EX[id].arch&&(mus==='all'||EX[id].m===mus)&&(!q||EX[id].n.toLowerCase().includes(q)||musName(EX[id].m).toLowerCase().includes(q)))
  .sort((x,y)=>musRank(EX[x].m)-musRank(EX[y].m)||EX[x].n.localeCompare(EX[y].n));
 return l.map(libRow).join('')||'<li class="empty">No moves match. Try another word, or create your own above.</li>'}
const libRow=id=>{const e=EX[id];return`<li><button type="button" class="mv mvb" data-a="libcard" data-id="${id}"><span>${esc(e.n)}${e.custom?' <span class="tag">Yours</span>':''}</span><span class="mute" style="font-size:var(--t1);text-align:right;line-height:1.1">${esc(musName(e.m))}<br>${esc(EQN[e.eq]||'Gym')}</span></button></li>`};
function vLib(){const mus=st.libm||'all',mine=Object.keys(EX).filter(id=>EX[id].custom&&!EX[id].arch).sort((x,y)=>EX[x].n.localeCompare(EX[y].n));
 return mini('LIBRARY','Exercises','',`<button class="cbtn" type="button" data-a="libback" aria-label="Back to plan">◀</button>`,`<span class="pill">${Object.keys(EX).filter(id=>!EX[id].arch).length} moves</span>`,'jacks')+
 `<div class="wrap"><section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row"><h2>My exercises</h2><span class="lbl">${mine.length}</span></div>${mine.length?`<ul class="plain">${mine.map(libRow).join('')}</ul>`:'<p class="note" style="margin:0">Exercises you create show up here.</p>'}<button class="btn" type="button" data-a="cxnew">+ Create your own exercise</button></section>
 <label class="fld">Search all moves<input id="lib-q" type="search" value="${esc(st.libq||'')}" placeholder="e.g. row, squat, curl" autocomplete="off" style="font:400 var(--t3) var(--fb)"></label>
 <div class="tabs" role="tablist" aria-label="Muscle">${[['all','All']].concat(MUSALL).map(([v,t])=>`<button type="button" role="tab" class="tab" aria-selected="${mus===v}" data-a="libmus" data-m="${v}">${t}</button>`).join('')}</div>
 <ul class="card plain" id="lib-list" style="padding:4px 12px">${libList()}</ul>
 <p class="note" style="margin:0">Tap a move to see ${esc(buddy())} do it and add it to any day of your plan.</p></div>`+navBar()}
const CUSTOM_A={
 qquiz:()=>{readBuddy();if(!st.q)return;st.q.own=false;st.q.step=1;go('setup')},
 qown:()=>{readBuddy();if(!st.q)return;st.q.own=true;st.q.step=1;go('setup')},
 qownmake:()=>finishOwn(),
 redoown:()=>{const s=cur();if(s&&Object.keys(s.ex).length){st.modal={t:'info',h:'Finish your workout first',p:'You have a workout in progress. Finish or end it, then start a new plan.'};render();return}st.q={step:1,a:defAns(),redo:true,own:true};go('setup')},
 addday:()=>{const p=P();if(!p.plan)p.plan=presetPlan();if(p.plan.days.length>=7)return;const id=newDayId(),n='Day '+(p.plan.days.length+1);
  p.plan.days.push({id,n,slots:[]});if(p.plan.preset!=='own')p.plan.preset='custom';saveProfile();st.ed={day:id,n,slots:[],fresh:true};go('edit')},
 deldayask:()=>{const n=document.getElementById('ed-name');if(n&&st.ed)st.ed.n=n.value;st.modal={t:'delday'};render()},
 deldaygo:()=>{const e=st.ed,p=P();if(!e||!p.plan||p.plan.days.length<=1)return;const s=cur();if(s&&s.day===e.day)return;
  p.plan.days=p.plan.days.filter(d=>d.id!==e.day);p.doneDays=p.doneDays.filter(d=>d!==e.day);if(p.pick===e.day)p.pick=null;
  Object.keys(p.swaps).forEach(k=>{if(k.split('.')[0]===e.day)delete p.swaps[k]});if(p.plan.preset!=='own')p.plan.preset='custom';saveProfile();st.ed=null;st.modal=null;go('plan')},
 lib:()=>{st.libm=st.libm||'all';go('lib')},
 libback:()=>{go('plan')},
 libmus:d=>{st.libm=d.m;render()},
 libcard:d=>{if(!EX[d.id])return;st.modal={t:'demo',id:d.id,lib:true};render()},
 libadd:d=>{const m=st.modal,p=P();if(!m||!EX[m.id])return;if(!p.plan)p.plan=presetPlan();const dd=p.plan.days.find(z=>z.id===d.d);if(!dd)return;const s=cur();
  if(s&&s.day===d.d){m.added='';m.msg=dayName(d.d)+' is in progress. Finish it first.';render();return}
  if(dd.slots.some(a=>a[0]===m.id)||dd.slots.length>=12)return;dd.slots.push(rx(m.id,dd.slots.length,Object.assign({goal:'muscle',exp:'some'},p.setup||{})));
  if(p.plan.preset!=='own')p.plan.preset='custom';saveProfile();m.added=d.d;m.msg='';render()},
 cxnew:()=>{const m=st.modal,fromPick=!!(m&&m.t==='pick');st.cxRet=fromPick?{row:m.row,mus:m.mus,all:m.all}:null;st.modal={t:'cx',ret:fromPick?'pick':'lib',mus:fromPick?m.mus:st.libm};render()},
 cxedit:d=>{if(!(P().custom||{})[d.id])return;st.modal={t:'cx',id:d.id,ret:'card'};render()},
 cxback:()=>{const r=st.cxRet;st.modal=r?{t:'pick',row:r.row,mus:r.mus,all:r.all}:null;st.cxRet=null;render()},
 cxsave:()=>{const m=st.modal,g=x=>document.getElementById(x),err=g('cx-err');if(!m||!g('cx-n'))return;const n=g('cx-n').value.trim();if(!n){err.textContent='Give your exercise a name.';return}
  const p=P();p.custom=p.custom||{};const id=m.id||('c_'+Date.now().toString(36).slice(-6)+Math.random().toString(36).slice(2,5)),old=p.custom[id];
  const k=old&&usedInHistory(id)?old.k:g('cx-k').value;
  p.custom[id]=normCustom({[id]:{n,k,m:g('cx-m').value,per:g('cx-p').value,inc:+g('cx-i').value,cue:g('cx-c').value}})[id];applyCustom(p.custom);saveProfile();
  if(m.ret==='pick'&&st.ed){const r=st.cxRet||{row:-1},a=Object.assign({goal:'muscle',exp:'some'},p.setup||{}),x=rx(id,r.row>=0?r.row:st.ed.slots.length,a);
   if(r.row>=0){const o=st.ed.slots[r.row];st.ed.slots[r.row]=[id,o[1],x[2],x[3],EX[id].per||'','']}else st.ed.slots.push(x)}
  st.cxRet=null;st.modal=m.ret==='card'||m.ret==='lib'?{t:'demo',id,lib:true}:null;render()},
 cxdel:()=>{const m=st.modal,p=P();if(!m||!m.id||!p.custom||!p.custom[m.id])return;const inPlan=plan().days.filter(d=>d.slots.some(a=>a[0]===m.id)).map(d=>d.n);
  if(inPlan.length){const e=document.getElementById('cx-err');if(e)e.textContent='It’s in '+inPlan.join(', ')+'. Remove it from there first.';return}
  if(usedInHistory(m.id))p.custom[m.id].arch=true;else delete p.custom[m.id];applyCustom(p.custom);saveProfile();st.modal=null;render()}
};

