/* ---------- plan + units ---------- */
const LEGACY_DAYS=['UA','LA','UB','LB'],LEGACY_N={UA:'Upper A',LA:'Lower A',UB:'Upper B',LB:'Lower B'};
const presetPlan=()=>({v:1,name:'Upper / Lower',preset:'ul-neck',rules:'neck',days:LEGACY_DAYS.map(id=>({id,n:LEGACY_N[id],slots:clone(PROG[id])}))});
const plan=()=>P().plan||presetPlan();
const days=()=>plan().days.map(d=>d.id);
const dayOf=id=>plan().days.find(d=>d.id===id);
const dayName=(id,s)=>{const d=dayOf(id);return d?d.n:(s&&s.dn)||LEGACY_N[id]||'Workout'};
const aches=()=>P().setup&&Array.isArray(P().setup.aches)?P().setup.aches:plan().rules==='neck'?['neck','midback']:[];
const backCare=()=>aches().some(x=>x==='neck'||x==='midback'||x==='lowback');
const eqAns=()=>P().setup?P().setup:{eq:'gym',bar:true,aches:aches()};
const isLower=id=>{const d=dayOf(id);return!!d&&d.slots.some(a=>EX[a[0]]&&['quads','hams','calves'].includes(EX[a[0]].m))};
const estMins=(id,wk)=>{const d=dayOf(id);if(!d)return 45;const n=d.slots.reduce((t,a,i)=>t+WEEKS[wk].sets(a[1],i),0);return Math.max(20,Math.round((10+n*2.4)/5)*5)};
const WU=()=>P().wu==='kg'?'kg':'lb',BWU=()=>P().bwu==='lb'?'lb':'kg';
const incU=ex=>WU()==='kg'?({2.5:1,5:2.5,10:5}[ex.inc]||2.5):(ex.inc||5);
const bwShow=kg=>BWU()==='lb'?kg*2.20462:kg,bwIn=v=>BWU()==='lb'?v/2.20462:v;
const PANIM={chest:'bench',back:'pullup',shoulders:'raise',arms:'curl',quads:'squat',hams:'hinge',calves:'calf',core:'jacks'};
const animFor=id=>MOVE_ANIM[id]||({ohp:'ohp',dbohp:'ohp',pikepush:'ohp',chinup:'pullup'})[id]||PANIM[EX[id]&&EX[id].m]||'curl';
function swapOpts(base){const a=Object.assign({},eqAns(),{aches:aches()}),e=EX[base];const l=[base].concat(e.alts||[]);
 Object.keys(EX).forEach(id=>{if(!EX[id].arch&&(e.pt?EX[id].pt===e.pt:EX[id].m===e.m)&&!l.includes(id))l.push(id)});
 return l.filter((id,i)=>i===0||(EX[id]&&eqOK(id,a)&&achesOK(id,a))).slice(0,6)}
function normPlan(r){if(!r||typeof r!=='object'||!Array.isArray(r.days)||!r.days.length||r.days.length>7)return null;const ids=[];
 const ds=r.days.map(d=>{if(!d||typeof d.id!=='string'||!/^[A-Za-z0-9_-]{1,12}$/.test(d.id)||ids.includes(d.id)||!Array.isArray(d.slots))return null;ids.push(d.id);
  const sl=d.slots.filter(a=>Array.isArray(a)&&EX[a[0]]).slice(0,12).map(a=>{const lo=Math.min(300,Math.max(1,Math.round(num(a[2]))||8));return[a[0],Math.min(8,Math.max(1,Math.round(num(a[1]))||3)),lo,Math.min(300,Math.max(lo,Math.round(num(a[3]))||lo)),typeof a[4]==='string'?a[4].slice(0,12):'',typeof a[5]==='string'?a[5].slice(0,160):'']});
  return{id:d.id,n:typeof d.n==='string'&&d.n.trim()?d.n.trim().slice(0,20):'Day',slots:sl}});
 if(ds.some(d=>!d))return null;return{v:1,name:typeof r.name==='string'?r.name.slice(0,40):'My plan',preset:typeof r.preset==='string'?r.preset.slice(0,12):'custom',rules:r.rules==='neck'?'neck':undefined,days:ds}}
