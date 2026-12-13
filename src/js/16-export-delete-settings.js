/* ---------- export, delete, settings ---------- */
const inFrame=()=>{try{return window.self!==window.top}catch(e){return true}};
function download(name,type,text){const b=new Blob([text],{type});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function csvOut(){const q=v=>{v=String(v==null?'':v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};const rows=[['date','workout','week','exercise','set','weight','unit','reps_or_seconds','note']];
 sorted().filter(s=>s.done||s.finishedAt||Object.keys(s.ex||{}).length).forEach(s=>Object.keys(s.ex||{}).forEach(id=>{const e=EX[id];(s.ex[id]||[]).forEach((z,j)=>rows.push([s.date||ymd(new Date(s.startedAt||Date.now())),dayName(s.day,s),s.week,e?e.n:id,j+1,e&&(e.k==='load'||e.k==='bw')?z.w:'',e&&(e.k==='load'||e.k==='bw')?WU():'',z.r,j===0&&s.notes&&s.notes[id]?s.notes[id]:''])) }));
 return rows.map(r=>r.map(q).join(',')).join('\n')}
const FAANG_A={
 restadj:d=>{if(!st.rest)return;st.rest.end=Math.max(Date.now()+1000,st.rest.end+(+d.d)*1000);st.rest.total=Math.max(st.rest.total,Math.ceil((st.rest.end-Date.now())/1000));restTick()},
 restskip:()=>{restStop();render()},
 resttog:d=>{P().rest=d.v==='off'?'off':'on';if(d.v==='off')restStop();saveProfile();render()},
 note:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];st.modal={t:'note',id:x.id};render()},
 notesave:()=>{const s=cur(),m=st.modal,i=document.getElementById('note-in');if(!s||!m||!i)return;s.notes=s.notes||{};const v=i.value.trim().slice(0,280);if(v)s.notes[m.id]=v;else delete s.notes[m.id];saveSession(s);st.modal=null;render()},
 font:d=>{P().font=d.v==='clear'?'clear':'pixel';saveProfile();render()},
 snd:d=>{P().sound=d.v==='off'?'off':'on';saveProfile();if(d.v==='on'){ensureAC();tune([[880,50],[1320,60]])}render()},
 theme:d=>{P().theme=['day','night'].includes(d.v)?d.v:'auto';saveProfile();render()},
 more:()=>{const s=cur();if(!s)return;const x=slots(s.day,s)[st.ei];st.more=st.more===x.id?null:x.id;render()},
 dlcsv:()=>download('workout-quest-'+ymd()+'.csv','text/csv',csvOut()),
 dljson:()=>download('workout-quest-backup-'+ymd()+'.json','application/json',JSON.stringify({app:'workout-quest',v:1,at:new Date().toISOString(),profile:S.profile,sessions:S.sessions},null,1)),
 wipe:()=>{st.modal={t:'wipe'};render()},
 wipego:()=>{const i=document.getElementById('wipe-in');if(!i||i.value.trim().toUpperCase()!=='DELETE'){const e=document.getElementById('wipe-err');if(e)e.textContent='Type DELETE to confirm.';return}
  restStop();stopTimer();Object.keys(S.sessions).forEach(dropSession);S.profile=defProfile();applyCustom({});saveProfile();
  st.modal=null;st.q=null;st.ed=null;st.draft={};st.ei=0;st.view='setup';render()}
};

