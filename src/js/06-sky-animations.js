/* ---------- Sky animations: 22x24 pixel canvas, feet on row 23 ---------- */
const SPW=22,SPH=24,OX=3,OY=8;
const palette=t=>({N:'#24304A',SK:'#F5B98A',SD:'#D8875E',H:'#3B2416',P:'#2E3A5C',SH:'#D93A30',s:t.s,d:t.d,b:t.b,BAR:'#B8C2D4',PL:'#4A5878',PH:'#6B7A99',W:'#FFFFFF'});
const off=(r,x,y)=>r.map(a=>[a[0]+x,a[1]+y,a[2],a[3],a[4]]);
function pHead(c,shut){return[[6,3,4,1,c.H],[5,4,6,1,c.H],[5,5,6,1,c.b],[5,6,6,2,c.SK],[6,6,1,1,shut?c.SD:c.N],[9,6,1,1,shut?c.SD:c.N],[7,7,2,1,c.SD]]}
const pTorso=c=>[[4,8,8,3,c.s],[4,8,1,3,c.d],[10,9,2,2,c.d],[4,11,8,1,c.N]];
function pLegs(c,k){return({
 stand:[[4,12,3,3,c.P],[9,12,3,3,c.P],[3,15,4,1,c.SH],[9,15,4,1,c.SH]],
 walkA:[[4,12,3,2,c.P],[3,14,4,1,c.SH],[9,12,3,3,c.P],[9,15,4,1,c.SH]],
 walkB:[[4,12,3,3,c.P],[3,15,4,1,c.SH],[9,12,3,2,c.P],[9,14,4,1,c.SH]],
 apart:[[3,12,3,3,c.P],[10,12,3,3,c.P],[2,15,4,1,c.SH],[10,15,4,1,c.SH]],
 hang:[[4,12,3,3,c.P],[9,12,3,3,c.P],[4,15,3,1,c.SH],[9,15,3,1,c.SH]],
 sq1:[[3,13,4,2,c.P],[9,13,4,2,c.P],[2,15,4,1,c.SH],[10,15,4,1,c.SH]],
 sq2:[[2,14,5,1,c.P],[9,14,5,1,c.P],[2,15,4,1,c.SH],[10,15,4,1,c.SH]],
 toe:[[4,11,3,4,c.P],[9,11,3,4,c.P],[4,15,3,1,c.SH],[9,15,3,1,c.SH]],
 lunge:[[4,13,3,2,c.P],[3,15,4,1,c.SH],[9,14,3,1,c.P],[9,15,3,1,c.P]],
 lunge1:[[4,12,3,3,c.P],[3,15,4,1,c.SH],[9,13,3,2,c.P],[10,15,3,1,c.SH]]})[k]}
const armsSide=c=>[[3,8,1,3,c.SK],[12,8,1,3,c.SK],[3,11,1,1,c.SD],[12,11,1,1,c.SD]];
const armsV=c=>[[3,7,1,1,c.SK],[2,5,1,2,c.SK],[1,4,1,1,c.SK],[12,7,1,1,c.SK],[13,5,1,2,c.SK],[14,4,1,1,c.SK]];
/* one standing frame. o: legs, d (upper-body drop), hx (upper-body x shift), hd (extra head drop), td (extra torso drop), shut, a (arms/gear relative to upper body), b (behind body, absolute), f (in front, absolute) */
function stand(c,o){const L=o.legs||'stand',d=o.d||0,hx=o.hx||0,y=OY+d;
 let r=[].concat(o.b||[]);
 r=r.concat(off(pLegs(c,L),OX,OY));
 r=r.concat(off(pTorso(c),OX+hx,y+(o.td||0)));
 r=r.concat(off(pHead(c,o.shut),OX+hx,y+(o.hd||0)));
 r=r.concat(off(o.a||armsSide(c),OX+hx,y));
 return r.concat(o.f||[])}
const plate=(x,y,w,h,c)=>[[x,y,w,h,c.N],[x+1,y+1,Math.max(1,w-2),Math.max(1,h-2),c.PL]];
const dbell=(x,y,c)=>[[x,y,3,2,c.N],[x+1,y,1,1,c.PL]];
/* side view, lying on a bench, face up, head on the left */
function benchFrame(c,py,armTop){const r=[[4,19,2,5,c.N],[13,19,2,5,c.N],[2,17,14,2,c.PL],[2,17,14,1,c.PH],
 [16,16,2,6,c.P],[16,22,4,2,c.SH],[13,13,4,3,c.P],[12,13,1,4,c.N],
 [6,13,6,4,c.s],[6,16,6,1,c.d],
 [2,12,4,4,c.SK],[1,13,1,4,c.H],[2,16,3,1,c.H],[2,12,1,4,c.b],[4,13,1,1,c.N],[5,11,1,1,c.SK],[3,15,1,1,c.SD]];
 if(armTop<13)r.push([7,armTop,2,13-armTop,c.SK]);r.push([7,12,2,1,c.s]);
 return r.concat([[5,py,6,6,c.N],[6,py+1,4,4,c.PL],[7,py+2,2,2,c.BAR]])}
function pullFrame(c,dy,arms){const posts=[[0,4,2,1,c.N],[20,4,2,1,c.N],[0,5,1,19,c.N],[21,5,1,19,c.N],[1,5,20,1,c.BAR]];
 const r=[].concat(posts);
 r.push(...off(pLegs(c,'hang'),OX,dy),...off(pTorso(c),OX,dy),...off(pHead(c),OX,dy));
 r.push([6,4,1,2,c.SK],[15,4,1,2,c.SK]);arms.forEach(a=>r.push([a[0],a[1],1,a[2],c.SK],[a[0]+9,a[1],1,a[2],c.SK]));return r}
const ANIM={
 idle:{dur:2.6,fr:c=>[stand(c,{}),stand(c,{shut:1}),stand(c,{d:1})],seq:[[0,.42],[2,.42],[0,.09],[1,.07]]},
 walk:{dur:.6,fr:c=>[stand(c,{legs:'walkA',a:[[3,8,1,3,c.SK],[3,11,1,1,c.SD],[12,8,1,2,c.SK],[12,10,1,1,c.SD]]}),stand(c,{legs:'walkB',a:[[3,8,1,2,c.SK],[3,10,1,1,c.SD],[12,8,1,3,c.SK],[12,11,1,1,c.SD]]})],seq:[[0,.5],[1,.5]]},
 jump:{dur:1.2,fr:c=>[stand(c,{legs:'hang',a:armsV(c),f:[[3,2,1,1,c.W],[18,3,1,1,c.W],[10,1,2,1,c.W]]}),stand(c,{legs:'sq1',d:1,a:[[2,8,1,3,c.SK],[13,8,1,3,c.SK]]})],seq:[[1,.2],[0,.56],[1,.24]]},
 bench:{dur:2.4,fr:c=>[benchFrame(c,1,7),benchFrame(c,4,10),benchFrame(c,7,13)],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 pullup:{dur:2.6,fr:c=>[pullFrame(c,4,[[6,6,6]]),pullFrame(c,1,[[6,6,3]]),pullFrame(c,-3,[[6,6,2]])],seq:[[0,.34],[1,.12],[2,.3],[1,.12],[0,.12]]},
 ohp:{dur:2.4,fr:c=>[
  stand(c,{a:[...plate(0,6,3,3,c),...plate(13,6,3,3,c),[3,7,10,1,c.BAR],[4,7,1,2,c.SK],[11,7,1,2,c.SK]]}),
  stand(c,{a:[...plate(0,3,3,3,c),...plate(13,3,3,3,c),[3,4,10,1,c.BAR],[4,4,1,2,c.SK],[11,4,1,2,c.SK],[4,6,1,2,c.SD],[11,6,1,2,c.SD]]}),
  stand(c,{a:[...plate(0,0,3,3,c),...plate(13,0,3,3,c),[3,1,10,1,c.BAR],[4,1,1,2,c.SK],[11,1,1,2,c.SK],[4,3,1,3,c.SK],[11,3,1,3,c.SK],[4,6,1,2,c.SD],[11,6,1,2,c.SD]]})],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 curl:{dur:2.2,fr:c=>[
  stand(c,{a:[[3,8,1,3,c.SK],[12,8,1,3,c.SK],...dbell(2,11,c),...dbell(11,11,c)]}),
  stand(c,{a:[[3,8,1,2,c.SK],[12,8,1,2,c.SK],...dbell(2,9,c),...dbell(11,9,c)]}),
  stand(c,{a:[[3,8,1,1,c.SK],[12,8,1,1,c.SK],...dbell(2,6,c),...dbell(11,6,c),[3,8,1,1,c.SD],[12,8,1,1,c.SD]]})],seq:[[0,.32],[1,.12],[2,.28],[1,.12],[0,.16]]},
 raise:{dur:2.4,fr:c=>[
  stand(c,{a:[[3,8,1,3,c.SK],[12,8,1,3,c.SK],...dbell(2,11,c),...dbell(11,11,c)]}),
  stand(c,{a:[[2,9,1,1,c.SK],[1,10,1,1,c.SK],[13,9,1,1,c.SK],[14,10,1,1,c.SK],[-1,10,2,2,c.N],[15,10,2,2,c.N]]}),
  stand(c,{a:[[-1,8,4,1,c.SK],[13,8,4,1,c.SK],[-3,7,2,3,c.N],[17,7,2,3,c.N],[-3,8,2,1,c.PL],[17,8,2,1,c.PL]]})],seq:[[0,.32],[1,.12],[2,.28],[1,.12],[0,.16]]},
 squat:{dur:2.4,fr:c=>[0,1,2].map(i=>stand(c,{legs:['stand','sq1','sq2'][i],d:i,a:[[-2,8,20,1,c.BAR],...plate(-3,6,2,5,c),...plate(17,6,2,5,c),[2,8,1,1,c.SK],[13,8,1,1,c.SK],[2,9,1,2,c.SK],[13,9,1,2,c.SK]]})),seq:[[0,.28],[1,.12],[2,.3],[1,.12],[0,.18]]},
 hinge:{dur:2.6,fr:c=>[
  stand(c,{a:[[3,8,1,4,c.SK],[12,8,1,4,c.SK],[-1,12,18,1,c.BAR],...plate(-3,10,2,5,c),...plate(17,10,2,5,c),[3,12,1,1,c.SD],[12,12,1,1,c.SD]]}),
  stand(c,{td:1,hd:1,a:[[3,9,1,4,c.SK],[12,9,1,4,c.SK],[-1,13,18,1,c.BAR],...plate(-3,10,2,5,c),...plate(17,10,2,5,c)]}),
  stand(c,{td:2,hd:3,a:[[3,11,1,3,c.SK],[12,11,1,3,c.SK],[-1,14,18,1,c.BAR],...plate(-3,10,2,5,c),...plate(17,10,2,5,c)]})],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 calf:{dur:1.6,fr:c=>[stand(c,{}),stand(c,{legs:'toe',d:-1})],seq:[[0,.45],[1,.55]]},
 jacks:{dur:1,fr:c=>[stand(c,{}),stand(c,{legs:'apart',a:armsV(c)})],seq:[[0,.5],[1,.5]]},
 stretch:{dur:4.4,fr:c=>{const up=[[4,2,1,6,c.SK],[11,2,1,6,c.SK],[5,1,6,1,c.SK]];return[stand(c,{a:up}),stand(c,{hx:-1,a:up}),stand(c,{hx:1,a:up})]},seq:[[0,.12],[1,.38],[0,.12],[2,.38]]}
};
/* Today: walk left, hop, walk back, hop. 16.8 s; wrapper keyframes patx/paty match these timings */
ANIM.patrol={dur:16.8,fr:c=>{const w=ANIM.walk.fr(c),j=ANIM.jump.fr(c);return[stand(c,{}),w[0],w[1],j[1],j[0]]},
 seq:(()=>{const walk=[];for(let i=0;i<21;i++)walk.push([1+i%2,.3]);const pause=[[0,.4],[3,.2],[4,.6],[3,.2],[0,.7]];return walk.concat(pause,walk,pause)})()};
const MOVE_ANIM={pullup:'pullup',apu:'pullup',latpd:'pullup',sacp:'pullup',csrow:'pullup',cablerow:'pullup',sadbrow:'pullup',
 dbbench:'bench',machpress:'bench',floorpress:'bench',inclpress:'bench',machincl:'bench',fly:'bench',
 latraise:'raise',machlat:'raise',facepull:'raise',revpec:'raise',
 inclcurl:'curl',cablecurl:'curl',hammer:'curl',pushdown:'curl',ohext:'curl',
 landmine:'ohp',machshoulder:'ohp',
 legpress:'squat',hack:'squat',beltsq:'squat',goblet:'squat',revlunge:'squat',stepup:'squat',legext:'squat',
 dbrdl:'hinge',hipext:'hinge',hipthrust:'hinge',glutebridge:'hinge',seatcurl:'hinge',lyingcurl:'hinge',
 lpcalf:'calf',seatcalf:'calf',deadbug:'jacks',sideplank:'jacks',pallof:'jacks',birddog:'jacks'};
const SHOW=['bench','pullup','curl','raise','squat','hinge','ohp','jacks','jump'];
const SHOWN={bench:'Bench press',pullup:'Pull-ups',curl:'Curls',raise:'Lateral raises',squat:'Squats',hinge:'Deadlifts',ohp:'Overhead press',jacks:'Jumping jacks',jump:'Victory jump'};
/* more moves: rows, push-ups, planks, dead bugs, triceps pushdowns, lunges */
const sideHead=(c,x,y)=>[[x,y,4,1,c.H],[x,y+1,4,1,c.b],[x,y+2,4,2,c.SK],[x,y+2,1,1,c.N]];
function rowFrame(c,arm){const r=[[3,22,18,2,c.PL],[3,19,7,2,c.PL],[5,21,2,1,c.N],[19,15,2,7,c.N],[20,13,1,2,c.N],
 [6,17,12,2,c.P],[18,16,1,3,c.SH],
 [4,11,4,6,c.s],[4,11,1,6,c.d],[4,17,3,1,c.N],
 [4,6,5,1,c.H],[4,7,1,3,c.H],[5,7,4,1,c.b],[5,8,4,3,c.SK],[7,8,1,1,c.N],[9,9,1,1,c.SK]];
 return r.concat(arm)}
function pushFrame(c,dy,hy,arm){return[[0,23,22,1,'#9DB0CF'],
 ...sideHead(c,1,14+dy),[5,15+dy,7,3,c.s],[5,17+dy,7,1,c.d],[12,17+hy,4,2,c.P],[16,19+Math.round(hy/2),3,2,c.P],[19,21,2,2,c.SH]].concat(arm)}
function plankFrame(c,up,drop){return[[0,23,22,1,'#9DB0CF'],[3,21,5,2,c.SK],[6,17-up,2,4+up,c.SK],
 ...sideHead(c,1,14-up),[5,16-up,7,3,c.s],[5,18-up,7,1,c.d],[12,17-up,4,2,c.P],[16,18,3,2,c.P],[19,19,2,3,c.SH]].concat(drop?[[0,drop,1,2,'#8FC8FF']]:[])}
function bugFrame(c,ext){const r=[[0,22,22,2,'#9DB0CF'],
 [2,17,4,4,c.SK],[1,18,1,4,c.H],[2,21,3,1,c.H],[2,17,1,4,c.b],[4,18,1,1,c.N],[5,16,1,1,c.SK],
 [6,18,6,4,c.s],[6,21,6,1,c.d],[12,18,1,4,c.N]];
 if(ext)r.push([1,15,6,1,c.SK],[9,11,1,7,c.SK],[13,19,8,2,c.P],[21,18,1,2,c.SH],[13,14,3,4,c.P],[16,14,3,2,c.P],[19,13,1,3,c.SH]);
 else r.push([7,11,1,7,c.SK],[9,11,1,7,c.SK],[13,14,3,5,c.P],[16,14,3,2,c.P],[19,13,1,3,c.SH]);
 return r}
const pdCable=(c,y)=>[[9,0,4,2,c.N],[10,2,1,y-2,c.BAR]];
Object.assign(ANIM,{
 row:{dur:2.4,fr:c=>[
  rowFrame(c,[[8,12,7,1,c.SK],[15,11,1,3,c.N],[16,13,1,1,c.BAR],[17,14,1,1,c.BAR],[18,15,1,1,c.BAR]]),
  rowFrame(c,[[8,12,4,1,c.SK],[12,11,1,3,c.N],[13,13,3,1,c.BAR],[16,14,2,1,c.BAR],[18,15,1,1,c.BAR]]),
  rowFrame(c,[[3,12,1,2,c.SK],[8,13,2,1,c.SK],[10,12,1,3,c.N],[11,14,4,1,c.BAR],[15,15,3,1,c.BAR],[18,16,1,1,c.BAR]])],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 pushup:{dur:2.2,fr:c=>[
  pushFrame(c,0,0,[[5,17,2,6,c.SK],[4,22,3,1,c.SD]]),
  pushFrame(c,2,1,[[5,19,2,4,c.SK],[4,22,3,1,c.SD],[7,18,1,1,c.SK]]),
  pushFrame(c,5,3,[[4,22,3,1,c.SD],[5,21,1,1,c.SK],[7,19,1,2,c.SK]])],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 plank:{dur:3,fr:c=>[plankFrame(c,0,0),plankFrame(c,1,12),plankFrame(c,0,14)],seq:[[0,.42],[1,.12],[0,.34],[2,.12]]},
 deadbug:{dur:2.6,fr:c=>[bugFrame(c,0),bugFrame(c,1)],seq:[[0,.36],[1,.4],[0,.24]]},
 pushdown:{dur:2.2,fr:c=>[
  stand(c,{b:pdCable(c,16),a:[[4,8,8,1,c.N],[3,8,1,2,c.SK],[12,8,1,2,c.SK],[4,9,1,1,c.SK],[11,9,1,1,c.SK],[3,10,1,1,c.SD],[12,10,1,1,c.SD]]}),
  stand(c,{b:pdCable(c,18),a:[[4,10,8,1,c.N],[3,8,1,2,c.SK],[12,8,1,2,c.SK],[4,10,1,1,c.SK],[11,10,1,1,c.SK]]}),
  stand(c,{b:pdCable(c,20),a:[[3,12,10,1,c.N],[3,8,1,4,c.SK],[12,8,1,4,c.SK]]})],seq:[[0,.3],[1,.12],[2,.3],[1,.12],[0,.16]]},
 lunge:{dur:2.4,fr:c=>[
  stand(c,{a:[[3,8,1,3,c.SK],[12,8,1,3,c.SK],...dbell(2,11,c),...dbell(11,11,c)]}),
  stand(c,{legs:'lunge1',d:1,a:[[3,8,1,3,c.SK],[12,8,1,3,c.SK],...dbell(2,11,c),...dbell(11,11,c)]}),
  stand(c,{legs:'lunge',d:2,a:[[3,8,1,3,c.SK],[12,8,1,3,c.SK],...dbell(2,11,c),...dbell(11,11,c)]})],seq:[[0,.28],[1,.12],[2,.3],[1,.12],[0,.18]]}
});
Object.assign(MOVE_ANIM,{csrow:'row',cablerow:'row',sadbrow:'row',dbrow2:'row',bbrow:'row',invrow:'row',doorrow:'row',facepull:'row',
 pushup:'pushup',inclpush:'pushup',declpush:'pushup',diamond:'pushup',plank:'plank',sideplank:'plank',pallof:'plank',deadbug:'deadbug',birddog:'deadbug',
 pushdown:'pushdown',ohext:'pushdown',dbtri:'pushdown',benchdip:'pushdown',revlunge:'lunge',stepup:'lunge',bulgsplit:'lunge',splitsq:'lunge',wallsit:'squat'});
SHOW.splice(0,SHOW.length,'bench','pullup','row','pushup','curl','pushdown','raise','ohp','squat','lunge','hinge','calf','plank','deadbug','jacks','jump');
Object.assign(SHOWN,{row:'Rows',pushup:'Push-ups',plank:'Planks',deadbug:'Dead bugs',pushdown:'Triceps pushdowns',lunge:'Lunges',calf:'Calf raises'});
/* keyframes: one per frame of each animation, opacity snaps between frames */
function animCSS(){let css='';Object.keys(ANIM).forEach(k=>{const A=ANIM[k],tot=A.seq.reduce((s,x)=>s+x[1],0),nf=A.fr(palette(TIER[1])).length;
 for(let f=0;f<nf;f++){let t=0,kf='';A.seq.forEach(([fi,w])=>{kf+=`${(t/tot*100).toFixed(2)}%{opacity:${fi===f?1:0}}`;t+=w});kf+=`100%{opacity:${A.seq[0][0]===f?1:0}}`;css+=`@keyframes s_${k}_${f}{${kf}}`}});return css}
const phase=dur=>(-(Date.now()%Math.round(dur*1000))/1000).toFixed(3)+'s';
function skyAnim(k,sc,label){const A=ANIM[k]||ANIM.idle,c=palette(TIER[Math.min(3,P().block)]),frs=A.fr(c),dl=phase(A.dur),
 rect=a=>`<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" fill="${a[4]}"/>`;
 return`<svg class="spr" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'} width="${SPW*sc}" height="${SPH*sc}" viewBox="0 0 ${SPW} ${SPH}" shape-rendering="crispEdges" style="display:block;overflow:visible">${frs.map((fr,i)=>`<g style="${i?'opacity:0;':''}animation:s_${k}_${i} ${A.dur}s steps(1,end) ${dl} infinite">${fr.map(rect).join('')}</g>`).join('')}</svg>`}

