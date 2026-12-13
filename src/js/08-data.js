/* ---------- data ---------- */
const LS='workout-quest-v1';
const defProfile=()=>({v:2,block:1,week:1,doneDays:[],pick:null,stars:0,swaps:{},bw:[],current:null,buddy:'Sky',fx:'auto',created:Date.now()});
function normP(raw){const p=Object.assign(defProfile(),raw||{});
 p.custom=normCustom(raw&&raw.custom);applyCustom(p.custom);p.plan=normPlan(raw&&raw.plan)||undefined;delete p.music;p.setup=normSetup(raw&&raw.setup);if(!['lb','kg'].includes(p.wu))delete p.wu;if(!['lb','kg'].includes(p.bwu))delete p.bwu;const DS=p.plan?p.plan.days.map(d=>d.id):LEGACY_DAYS;
 if(raw&&raw.week==null){const n=Math.max(0,Math.floor(num(raw.n)));p.week=Math.min(4,Math.floor(n/4)+1);p.doneDays=LEGACY_DAYS.slice(0,n%4)}
 delete p.n;p.doneDays=Array.isArray(p.doneDays)?p.doneDays.filter((d,i,a)=>DS.includes(d)&&a.indexOf(d)===i):[];
 p.week=Math.min(4,Math.max(1,Math.floor(num(p.week))||1));p.block=Math.max(1,Math.floor(num(p.block))||1);p.stars=Math.max(0,Math.floor(num(p.stars)));
 if(!DS.includes(p.pick)||p.doneDays.includes(p.pick))p.pick=null;
 p.bw=Array.isArray(p.bw)?p.bw.filter(z=>z&&typeof z.d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(z.d)&&isFinite(+z.kg)).map(z=>({d:z.d,kg:+z.kg})):[];
 if(!p.swaps||typeof p.swaps!=='object')p.swaps={};if(typeof p.buddy!=='string'||!p.buddy.trim())p.buddy='Sky';p.buddy=p.buddy.trim().slice(0,16);if(!['auto','sun','rain'].includes(p.fx))p.fx='auto';if(!['on','off'].includes(p.sound))delete p.sound;if(!['auto','day','night'].includes(p.theme))delete p.theme;return p}
let S={profile:defProfile(),sessions:{}};
try{const raw=localStorage.getItem(LS);if(raw){const d=JSON.parse(raw);if(d&&d.profile&&d.sessions)S={profile:normP(d.profile),sessions:d.sessions}}}catch(e){}
let DB=null,UID=null,sync='local';
const saveLocal=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
const profRef=()=>DB.doc('data/users/'+UID+'/profile');
const sessRef=id=>profRef().collection('sessions').doc(id);
const Q={};
function put(key,refFn,data){saveLocal();if(!DB)return;const e=Q[key]||(Q[key]={busy:false,next:undefined});e.next={refFn,data:data===null?null:clone(data)};if(!e.busy)pump(e)}
async function pump(e){e.busy=true;while(e.next){const job=e.next;e.next=undefined;const run=()=>job.data===null?job.refFn().delete():job.refFn().set(job.data);
 try{await run();setSync('cloud')}catch(err){if(err&&err.code==='unavailable'){await sleep(700+Math.random()*800);try{await run();setSync('cloud')}catch(e2){setSync('error')}}else setSync(err&&err.code==='quota_exceeded'?'full':'error')}}
 e.busy=false}
const saveProfile=()=>put('p',profRef,S.profile);
const saveSession=s=>put('s:'+s.id,()=>sessRef(s.id),s);
const dropSession=id=>{delete S.sessions[id];put('s:'+id,()=>sessRef(id),null)};
function setSync(v){if(sync===v)return;sync=v;const el=document.getElementById('sync');if(el)el.textContent=syncText()}
const syncText=()=>({cloud:'Saved to your Claude account. Syncs across your devices.',local:(()=>{try{return window.self!==window.top}catch(e){return true}})()?'Saved on this device only (open it signed in to Claude to sync).':'Saved on this phone. Download a backup now and then to keep it safe.',error:"Couldn't reach your account. Saved on this device for now.",slow:'Still connecting to your account…',full:'Your account storage is full. Saved on this device.'})[sync]||'';
async function connect(){
 const c=window.claude;if(!c||typeof c.use!=='function')return;
 try{
  const [db,user]=await Promise.all([c.use('db'),c.use('user')]);
  if(!db||!user)return;
  const id=await user.id();if(!id)return;
  DB=db;UID=id;
  const tm=setTimeout(()=>{if(sync!=='cloud')setSync('slow')},10000);
  const ps=await profRef().get();
  if(ps.exists){
   const snap=await profRef().collection('sessions').limit(1000).get();
   const map={};snap.docs.forEach(d=>{const v=d.data();if(v&&v.id)map[v.id]=clone(v)});
   S={profile:normP(clone(ps.data())),sessions:map};saveLocal();ensurePlan();
  }else{saveProfile();Object.values(S.sessions).forEach(saveSession)}
  clearTimeout(tm);setSync('cloud');render();
 }catch(e){DB=null;setSync('error')}
}

