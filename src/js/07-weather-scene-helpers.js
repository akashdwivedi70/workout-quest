/* ---------- weather + scene helpers ---------- */
const WX_SLOT=12*60*1000;
function wet(){const f=P().fx;if(f==='sun')return false;if(f==='rain')return true;
 let h=Math.floor(Date.now()/WX_SLOT)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=(h^(h>>>16))>>>0;return h%100<28}
const cloudSvg=(w,g)=>`<svg aria-hidden="true" style="display:block" width="${w}" height="${Math.round(w*6/16)}" viewBox="0 0 16 6" shape-rendering="crispEdges"><g fill="${g?'#C3CDDC':'#FFFFFF'}"><rect x="5" y="0" width="5" height="1"/><rect x="3" y="1" width="9" height="1"/><rect x="2" y="2" width="12" height="2"/><rect x="0" y="4" width="16" height="1"/></g><rect x="0" y="5" width="16" height="1" fill="${g?'#97A5BD':'#D9EEFF'}"/></svg>`;
function clouds(h,g){const L=g?[[104,.05,54,0],[80,.2,46,.3],[120,.1,62,.55],[70,.32,40,.75],[92,.25,50,.12]]:[[72,.24,90,0],[52,.38,70,.4],[88,.1,110,.72],[44,.3,64,.2]];
 return L.map(([w,ty,dur,ph],i)=>`<div class="cl" style="--x:${[58,8,30,80,44][i]}%;top:${Math.round(h*ty)}px;animation-duration:${dur}s;animation-delay:${(-(Date.now()%(dur*1000))/1000-ph*dur).toFixed(2)}s">${cloudSvg(w,g)}</div>`).join('')}
function sceneOpen(h,bx,ht){const g=wet();let bolt='';if(g){const bh=ht-18,bw=Math.round(bh*8/19);bolt=`<svg class="bolt" aria-hidden="true" style="left:${bx}%;top:18px;animation-delay:${phase(11)}" width="${bw}" height="${bh}" viewBox="0 0 8 19" shape-rendering="crispEdges"><g fill="#FFF3A6">${BOLT.map(a=>`<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}"/>`).join('')}</g></svg>`}return`<section class="scene${g?' wet':''}" style="height:${h}px">${!g&&isNight()?starLayer(h):''}${clouds(h,g)}${bolt}`}
const BOLT=[[5,0,2,4],[4,4,2,2],[3,6,2,2],[3,8,5,1],[5,9,2,2],[4,11,2,2],[3,13,2,2],[2,15,2,2],[2,17,1,2]];
function wxLayer(g){if(!wet())return'';const L=phase(11),now=Date.now();
 const spl=[7,26,47,66,86].map((x,i)=>`<i class="spl" style="left:${x}%;bottom:${g-5}px;animation-delay:${(-(now%900)/1000-i*.37).toFixed(2)}s"></i>`).join('');
 return`<div class="wx" aria-hidden="true"><div class="tint"></div><div class="drops"></div><div class="drops b"></div>${spl}<div class="flashl" style="animation-delay:${L}"></div></div>`}
/* a sprite placed in a scene. o: label, hop (one jump now), act/aria (tap target) */
function spr(k,sc,pos,o){o=o||{};let inner=skyAnim(k,sc,o.act?'':o.label);const fs=`font-size:${sc}px`;
 if(k==='jump')inner=`<div class="jumpl" style="${fs};animation-delay:${phase(ANIM.jump.dur)}">${inner}</div>`;
 if(o.hop)inner=`<div class="hop" style="${fs}">${inner}</div>`;
 return o.act?`<button type="button" class="sp skyb" data-a="${o.act}" aria-label="${esc(o.aria||'')}" style="${pos};${fs}">${inner}</button>`:`<div class="sp" style="${pos};${fs}">${inner}</div>`}
function patrol(bn){const sc=5,fs=`font-size:${sc}px`,dl=phase(ANIM.patrol.dur);
 return`<div class="sp patx" style="right:6px;bottom:46px;${fs};animation-delay:${dl}"><div class="paty" style="${fs};animation-delay:${dl}"><button type="button" class="skyb" data-a="skyhop" aria-label="${esc(bn)}, your companion. Tap to make ${esc(bn)} jump." style="${fs}"><div${st.hop?' class="hop"':''} style="${fs}">${skyAnim('patrol',sc,'')}</div></button></div></div>`}
const icon={today:'<rect x="1" y="6" width="4" height="8"/><rect x="5" y="9" width="10" height="2"/><rect x="15" y="6" width="4" height="8"/>',sky:'<rect x="7" y="1" width="6" height="6"/><rect x="5" y="8" width="10" height="6"/><rect x="6" y="15" width="3" height="4"/><rect x="11" y="15" width="3" height="4"/>',stats:'<rect x="2" y="13" width="4" height="5"/><rect x="8" y="9" width="4" height="9"/><rect x="14" y="4" width="4" height="14"/>',plan:'<rect x="3" y="3" width="14" height="2"/><rect x="3" y="9" width="14" height="2"/><rect x="3" y="15" width="10" height="2"/>'};
const lvlFrom=xp=>{let L=1,need=100,cur=xp;while(cur>=need){cur-=need;L++;need+=50}return{L,cur,need}};
function xpInfo(){let xp=0,str=0,sets=0;const top={};
 sorted().forEach(s=>{Object.keys(s.ex||{}).forEach(id=>{const arr=s.ex[id]||[];xp+=arr.length*10;sets+=arr.length;const ex=EX[id];
  if(ex&&(ex.k==='load'||ex.k==='bw')&&!ex.assist&&arr.length){const t=Math.max(...arr.map(z=>num(z.w)));if(top[id]!=null&&t>top[id]){xp+=50;str++}top[id]=top[id]==null?t:Math.max(top[id],t)}})});
 const weeks=(P().block-1)*4+(P().week-1);xp+=weeks*100;const cleared=Object.values(S.sessions).filter(s=>s.done).length;
 return Object.assign({xp,str,sets,weeks,cleared},lvlFrom(xp))}
const xpBar=X=>`<div class="xp" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<Math.floor(X.cur/X.need*10)?'on':''}"></i>`).join('')}</div>`;
const buddy=()=>P().buddy||'Sky';
function topBefore(id,sid,startedAt){let t=null;Object.values(S.sessions).forEach(z=>{if(z.id!==sid&&z.startedAt<startedAt&&z.ex&&z.ex[id]&&z.ex[id].length){const m=Math.max(...z.ex[id].map(q=>num(q.w)));t=t==null?m:Math.max(t,m)}});return t}
let AC=null;
function ensureAC(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){AC=null}}
const sndOn=()=>P().sound!=='off';
function beep(f,ms){try{if(!AC||!sndOn())return;const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+ms/1000)}catch(e){}}

function tune(seq,vol){try{if(!AC||!sndOn())return;let t=AC.currentTime+.01;seq.forEach(([f,ms])=>{if(f){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol||.04,t);g.gain.setValueAtTime(0,t+ms/1000*.92);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+ms/1000)}t+=ms/1000})}catch(e){}}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* night sky: auto from 7 pm to 6 am */
const isNight=()=>{const t=P().theme||'auto';if(t==='night')return true;if(t==='day')return false;const h=new Date().getHours();return h>=19||h<6};
const STARS=[[6,.12,2],[14,.34,3],[22,.08,2],[31,.22,2],[38,.46,2],[47,.1,3],[55,.3,2],[63,.06,2],[70,.4,2],[78,.16,3],[86,.28,2],[93,.1,2],[18,.52,2],[60,.5,2],[90,.48,3],[42,.3,2]];
const starLayer=h=>`<div class="stars" aria-hidden="true">${STARS.map(([x,y,z],i)=>`<i class="star${z===3?' b':''}" style="left:${x}%;top:${Math.round(h*y)}px;animation-delay:${-(i*0.7).toFixed(1)}s"></i>`).join('')}</div>`;
