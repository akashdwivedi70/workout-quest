/* ---------- model ---------- */
const st={more:null,go:false,view:'today',ei:0,ck:null,modal:null,draft:{},statsEx:null,planWeek:null,clear:null,timer:null,flash:-1,toast:null,hop:false,show:0,q:null,ed:null,demo:null};
const P=()=>S.profile;
const pos=()=>{const p=P(),D=days(),AD=activeDays();const day=p.pick&&D.includes(p.pick)&&!p.doneDays.includes(p.pick)?p.pick:(AD.find(d=>!p.doneDays.includes(d))||D.find(d=>!p.doneDays.includes(d))||D[0]);return{week:p.week,day,n:AD.length,di:D.indexOf(day),done:p.doneDays}};
const cur=()=>{const id=P().current;const s=id&&S.sessions[id];return s&&!s.done?s:null};
const sorted=()=>Object.values(S.sessions).sort((a,b)=>a.startedAt-b.startedAt);
function slots(day,s){const dd=dayOf(day);return(dd?dd.slots:[]).map((a,i)=>{const key=day+'.'+i,sw=P().swaps[key];let id=a[0];
 if(s&&s.alt&&s.alt[key])id=s.alt[key];else if(sw&&sw.block===P().block&&EX[sw.id])id=sw.id;
 return{key,i,base:a[0],id,ex:EX[id],sets:a[1],lo:a[2],hi:a[3],per:a[4]||'',note:a[5]||'',swapped:id!==a[0]}})}
const setsFor=(x,week)=>WEEKS[week].sets(x.sets,x.i);
function lastFor(id,exclude){const all=sorted();for(let j=all.length-1;j>=0;j--){const s=all[j];if(s.id!==exclude&&s.ex&&s.ex[id]&&s.ex[id].length)return{s,sets:s.ex[id]}}return null}
function firstOpen(s){const sl=slots(s.day,s);for(const x of sl){if(((s.ex[x.id]||[]).length)<setsFor(x,s.week))return x.i}return sl.length-1}
function suggest(ex,x,week,last){
 if(!last)return{kind:'new'};
 const sets=last.sets;
 if(ex.k==='reps'||ex.k==='time')return sets.every(s=>s.r>=x.hi)?{kind:'up',msg:ex.k==='time'?'Hold 5 s longer per side today.':'Add a rep or slow the tempo today.'}:{kind:'same'};
 const topW=Math.max(...sets.map(s=>num(s.w)));
 if(week===4){const w=ex.k==='bw'?topW:ex.assist?roundInc(topW*1.1,incU(ex)):roundInc(topW*.9,incU(ex));return{kind:'deload',w}}
 if(sets.length>=2&&sets.every(s=>s.r>=x.hi)){const w=ex.assist?Math.max(0,topW-incU(ex)):topW+incU(ex);return{kind:'up',w}}
 return{kind:'same',w:topW,low:sets.some(s=>s.r<x.lo)}
}
function draftFor(s,x,logged,last,sug){const k=s.id+':'+x.id;if(st.draft[k])return st.draft[k];const ex=x.ex;
 let w=0;if(sug&&sug.w!=null)w=sug.w;else if(logged.length)w=num(logged[logged.length-1].w);else if(last)w=Math.max(...last.sets.map(z=>num(z.w)));
 let r=logged.length?logged[logged.length-1].r:last?last.sets[0].r:(ex.k==='time'?x.lo:x.hi);
 if(sug&&sug.kind==='up'&&!logged.length&&ex.k!=='reps'&&ex.k!=='time')r=x.lo;
 return st.draft[k]={w,r}}
function newSession(){const p=pos();const id='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const s={id,day:p.day,dn:dayName(p.day),week:p.week,block:P().block,startedAt:Date.now(),date:ymd(),done:false,ex:{},alt:{},warm:{},cool:{}};
 S.sessions[id]=s;P().current=id;saveSession(s);saveProfile();return s}
function summary(s){let sets=0,vol=0,reps=0,incr=0;const recs=[],moves=[];const prev=sorted().filter(z=>z.done&&z.id!==s.id&&z.startedAt<s.startedAt);
 Object.keys(s.ex).forEach(id=>{const ex=EX[id];if(!ex)return;const arr=s.ex[id];sets+=arr.length;if((ex.k==='load'||ex.k==='bw')&&!ex.assist)arr.forEach(z=>vol+=num(z.w)*z.r);if(ex.k!=='time')arr.forEach(z=>reps+=num(z.r));
  if((ex.k==='load'||ex.k==='bw')&&!ex.assist&&arr.length){const tb=topBefore(id,s.id,s.startedAt);if(tb!=null&&Math.max(...arr.map(z=>num(z.w)))>tb)incr++}
  const b=best(arr,ex);if(!b)return;let pb=null;prev.forEach(z=>{if(z.ex&&z.ex[id]){const q=best(z.ex[id],ex);if(q&&(!pb||score(q,ex)>score(pb,ex)))pb=q}});
  const rec=!!(pb&&score(b,ex)>score(pb,ex));if(rec)recs.push({n:ex.n,set:setStr(b,ex)});moves.push({n:ex.n,set:setStr(b,ex),k:arr.length,rec})});
 return{sets,vol:Math.round(vol),reps,moves,incr,mins:Math.max(1,Math.round(((s.finishedAt||Date.now())-s.startedAt)/60000)),recs}}
function finish(){const s=cur();if(!s)return;const X0=xpInfo();s.done=true;s.finishedAt=Date.now();const sm=summary(s);const p=P();p.stars=(p.stars||0)+1;let blockClear=false;const ob=p.block;
 if(!p.doneDays.includes(s.day))p.doneDays.push(s.day);p.pick=null;
 if(activeDays().every(d=>p.doneDays.includes(d))){p.doneDays=[];p.week+=1;if(p.week>4){p.week=1;p.block+=1;blockClear=true}}p.current=null;saveSession(s);saveProfile();
 const X1=xpInfo();const xpGain=sm.sets*10+sm.incr*50+(X1.weeks-X0.weeks)*100;const before=lvlFrom(Math.max(0,X1.xp-xpGain)).L;
 const B=lvlFrom(Math.max(0,X1.xp-xpGain));st.clear=Object.assign({sid:s.id,day:s.day,dn:dayName(s.day,s),blockClear,ob,xpGain,lvUp:X1.L>before,lvTo:X1.L,from:Math.floor(B.cur/B.need*10),played:false,shown:false},sm);st.modal=null;go('clear')}

