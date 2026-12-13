/* ---------- helpers ---------- */
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fmtYmd=s=>{const p=String(s).split('-').map(Number);return (MON[p[1]-1]||'')+' '+p[2]};
const fmtTs=t=>{const d=new Date(t);return MON[d.getMonth()]+' '+d.getDate()};
const num=v=>{const x=parseFloat(v);return isFinite(x)?x:0};
const r1=x=>Math.round(x*10)/10;
const clone=o=>JSON.parse(JSON.stringify(o));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const roundInc=(v,inc)=>Math.max(0,Math.round(v/inc)*inc);
const rng=(x)=>{const ex=EX[x.id];const u=ex.k==='time'?' s':'';return (x.lo===x.hi?x.lo:x.lo+'–'+x.hi)+u+(x.per?' '+x.per:'')};
const setStr=(s,ex)=>ex.k==='time'?s.r+'s':ex.k==='reps'?s.r+' reps':ex.k==='bw'?(s.w>0?'+'+s.w:'BW')+'×'+s.r:(r1(s.w))+'×'+s.r;
const wStr=(w,ex)=>{const u=' '+WU();return ex.k==='bw'?(w>0?'+'+w+u:'bodyweight'):ex.assist?w+u+' assist':w+u};
function score(s,ex){if(ex.k==='reps'||ex.k==='time')return s.r;if(ex.k==='bw')return s.w*(1+s.r/30)+s.r;if(ex.assist)return s.r*10-s.w;return s.w*(1+s.r/30)}
const best=(sets,ex)=>sets.reduce((b,s)=>!b||score(s,ex)>score(b,ex)?s:b,null);
const TIER=[null,{s:'#3A7BE0',d:'#2A5CB0',b:'#D93A30'},{s:'#4CB65A',d:'#2F8A43',b:'#D93A30'},{s:'#E04848',d:'#B03030',b:'#FFFFFF'}];
function skySvg(pose,w,label,tierIdx){const t=TIER[tierIdx||Math.min(3,P().block)],N='#24304A',SK='#F5B98A',SD='#D8875E';
 let r=[[6,3,4,1,'#3B2416'],[5,4,6,1,'#3B2416'],[5,5,6,1,t.b],[5,6,6,2,SK],[6,6,1,1,N],[9,6,1,1,N],[7,7,2,1,SD],[4,8,8,3,t.s],[4,8,1,3,t.d],[10,9,2,2,t.d],[4,11,8,1,N],[4,12,3,3,'#2E3A5C'],[9,12,3,3,'#2E3A5C'],[3,15,4,1,'#D93A30'],[9,15,4,1,'#D93A30']];
 if(pose==='lift')r=r.concat([[0,0,3,3,N],[13,0,3,3,N],[1,0,1,3,'#4A5878'],[14,0,1,3,'#4A5878'],[3,1,10,1,'#B8C2D4'],[4,1,1,2,SK],[11,1,1,2,SK],[4,3,1,3,SK],[11,3,1,3,SK],[4,6,1,2,SD],[11,6,1,2,SD]]);
 else if(pose==='cheer')r=r.concat([[2,2,1,2,SK],[3,4,1,2,SK],[4,6,1,2,SD],[13,2,1,2,SK],[12,4,1,2,SK],[11,6,1,2,SD],[7,0,2,1,'#FFFFFF'],[1,0,1,1,'#FFFFFF'],[14,0,1,1,'#FFFFFF']]);
 else r=r.concat([[3,8,1,3,SK],[12,8,1,3,SK],[3,11,1,1,SD],[12,11,1,1,SD]]);
 return `<svg ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'} width="${w}" height="${w}" viewBox="0 0 16 16" shape-rendering="crispEdges" style="display:block">${r.map(a=>`<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" fill="${a[4]}"/>`).join('')}</svg>`}
function hills(b,h,big){const st=`position:absolute;left:0;bottom:${b}px;width:100%;height:${h}px`;
 return big?`<svg class="hl" aria-hidden="true" style="${st}" viewBox="0 0 130 32" preserveAspectRatio="none" shape-rendering="crispEdges"><g fill="#A8DE92"><rect x="0" y="16" width="130" height="16"/><rect x="60" y="10" width="50" height="6"/><rect x="68" y="6" width="32" height="4"/><rect x="76" y="3" width="16" height="3"/><rect x="0" y="12" width="40" height="4"/><rect x="6" y="9" width="22" height="3"/></g><g fill="#6CC24A"><rect x="0" y="24" width="130" height="8"/><rect x="20" y="20" width="56" height="4"/><rect x="30" y="17" width="34" height="3"/><rect x="96" y="21" width="34" height="3"/></g><g fill="#3F9D4A"><rect x="64" y="15" width="6" height="6"/><rect x="65" y="13" width="4" height="2"/><rect x="10" y="19" width="5" height="5"/><rect x="11" y="17" width="3" height="2"/></g><g fill="#7A4E2D"><rect x="66" y="21" width="2" height="3"/><rect x="12" y="24" width="1" height="2"/></g><g fill="#8ED16E"><rect x="30" y="17" width="34" height="1"/><rect x="20" y="20" width="10" height="1"/><rect x="96" y="21" width="12" height="1"/></g></svg>`
 :`<svg class="hl" aria-hidden="true" style="${st}" viewBox="0 0 130 20" preserveAspectRatio="none" shape-rendering="crispEdges"><g fill="#A8DE92"><rect x="0" y="10" width="130" height="10"/><rect x="70" y="6" width="44" height="4"/><rect x="80" y="3" width="24" height="3"/><rect x="0" y="8" width="30" height="2"/></g><g fill="#6CC24A"><rect x="0" y="15" width="130" height="5"/><rect x="14" y="12" width="40" height="3"/></g><g fill="#3F9D4A"><rect x="6" y="8" width="5" height="5"/><rect x="7" y="6" width="3" height="2"/></g><rect x="8" y="13" width="1" height="2" fill="#7A4E2D"/></svg>`}
