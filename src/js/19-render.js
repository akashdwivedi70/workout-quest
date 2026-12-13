/* ---------- render ---------- */
const app=document.getElementById('app');
let lastModalT=null;
function render(){document.body.classList.toggle('clearfont',P().font==='clear');{const nt=isNight();document.body.classList.toggle('night',nt);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=nt?'#141C38':'#74C3FF'}if(st.view==='music')st.view='today';if(!P().plan){st.view='setup';if(!st.q)st.q={step:0,a:defAns()}}else if(st.view==='setup'&&!(st.q&&st.q.redo))st.view='today';const v=st.view;let h='';
 try{h=v==='setup'?vSetup():v==='edit'?vEdit():v==='lib'?vLib():v==='check'?vCheck():v==='log'?vLog():v==='clear'?vClear():v==='stats'?vStats():v==='plan'?vPlan():v==='sky'?vSky():vToday()}catch(e){console.error(e);st.view='today';h=vToday()}
 app.innerHTML=h+vModal();st.flash=-1;st.toast=null;st.hop=false;st.go=false;
 const mt=st.modal?st.modal.t:null;if(mt&&mt!==lastModalT&&!RM()){const md=app.querySelector('.modal');if(md)md.classList.add('in')}lastModalT=mt;
 if(v==='clear')clearFx()}
function go(v){const moved=st.view!==v;st.view=v;const run=()=>{render();try{window.scrollTo(0,0)}catch(e){}};
 if(!moved||RM()){run();return}
 if(document.startViewTransition){try{document.startViewTransition(run);return}catch(e){}}
 run();app.classList.remove('enter');void app.offsetWidth;app.classList.add('enter')}
function fmtT(ms){const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+pad(t%60)}
function phaseText(T){return T.t.type==='reps'?'rep '+T.phase+' of '+T.phases:T.t.type==='sides'?'side '+T.phase+' of 2':(T.run?'running':'paused')}
let tickH=null;
function tick(){const T=st.timer;if(!T||!T.run){clearInterval(tickH);tickH=null;return}
 if(T.end-Date.now()<=0){if(T.phase<T.phases){T.phase++;T.end=Date.now()+T.t.secs*1000;beep(660,90);ding()}else{beep(988,220);ding();const k=T.k;st.timer=null;markCk(k,true);render();return}}
 const a=document.getElementById('tmr');if(a)a.textContent=fmtT(T.end-Date.now());const b=document.getElementById('tph');if(b)b.textContent=phaseText(T)}
function markCk(k,val){const c=st.ck;const s=c&&S.sessions[c.sid];if(!s)return;s[c.mode]=s[c.mode]||{};if(val)s[c.mode][k]=true;else delete s[c.mode][k];saveSession(s)}
function stopTimer(){st.timer=null;if(tickH){clearInterval(tickH);tickH=null}}

