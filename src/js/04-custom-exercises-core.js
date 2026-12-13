/* ---------- your own exercises (core: runs before saved profiles are read) ---------- */
const CMUS=['back','chest','shoulders','arms','quads','hams','calves','core'];
function normCustom(r){const o={};if(!r||typeof r!=='object'||Array.isArray(r))return o;
 Object.keys(r).slice(0,150).forEach(id=>{const c=r[id];if(!/^c_[a-z0-9]{4,14}$/.test(id)||!c||typeof c!=='object'||typeof c.n!=='string'||!c.n.trim())return;
  o[id]={n:c.n.trim().slice(0,30),k:['load','bw','reps','time'].includes(c.k)?c.k:'load',m:CMUS.includes(c.m)?c.m:'core',inc:[2.5,5,10].includes(+c.inc)?+c.inc:5,
   per:['','per side','per arm','per leg'].includes(c.per)?c.per:'',cue:typeof c.cue==='string'?c.cue.trim().slice(0,140):'',arch:!!c.arch}});return o}
function applyCustom(o){Object.keys(EX).forEach(id=>{if(id.startsWith('c_'))delete EX[id]});
 Object.keys(o||{}).forEach(id=>{const c=o[id];EX[id]={n:c.n,k:c.k,m:c.m,inc:c.k==='load'||c.k==='bw'?c.inc:undefined,per:c.per,cue:c.cue||'Your own exercise.',eq:'any',pt:'',av:[],custom:true,arch:c.arch}})}
const usedInHistory=id=>Object.values(S.sessions).some(s=>s&&s.ex&&Array.isArray(s.ex[id])&&s.ex[id].length);
const activeDays=()=>{const a=days().filter(d=>{const x=dayOf(d);return x&&x.slots.length});return a.length?a:days()};
const newDayId=()=>{const ids=days();let i=ids.length+1;while(ids.includes('D'+i))i++;return'D'+i};
function ensurePlan(){const p=P();if(p.plan)return;
 if(Object.keys(S.sessions).length||p.stars>0||p.week>1||p.block>1||p.doneDays.length||p.bw.length){p.plan=presetPlan();if(!p.wu)p.wu='lb';if(!p.bwu)p.bwu='kg';saveProfile()}}

