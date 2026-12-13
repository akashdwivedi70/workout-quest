/* ---------- library: equipment (g gym, d dumbbells, b bodyweight, p pull-up bar), pattern, aches to avoid ---------- */
Object.assign(EX,{
 bbsquat:{n:'Barbell back squat',k:'load',inc:10,m:'quads',cue:'Brace hard, sit between your hips, knees track over your toes.'},
 bbbench:{n:'Barbell bench press',k:'load',inc:5,m:'chest',cue:'Shoulder blades pinched, feet planted, bar to mid-chest.'},
 deadlift:{n:'Deadlift',k:'load',inc:10,m:'hams',cue:'Bar over mid-foot, flat back, push the floor away.'},
 bbrdl:{n:'Barbell Romanian deadlift',k:'load',inc:10,m:'hams',cue:'Soft knees, hips back, bar close to your legs.'},
 bbrow:{n:'Barbell row',k:'load',inc:5,m:'back',cue:'Hinge to about 45°, pull to your belly, no jerking.'},
 ohp:{n:'Overhead press',k:'load',inc:5,m:'shoulders',cue:'Glutes tight, ribs down, press straight up.'},
 dbohp:{n:'Seated DB shoulder press',k:'load',inc:5,m:'shoulders',cue:'Back against the bench, press without shrugging.'},
 dbrow2:{n:'Bent-over DB row',k:'load',inc:5,m:'back',cue:'Flat back, pull the dumbbells to your hips.'},
 dbfly:{n:'Dumbbell fly',k:'load',inc:5,m:'chest',cue:'Soft elbows, stop when you feel a stretch.'},
 dbtri:{n:'Lying DB triceps extension',k:'load',inc:5,m:'arms',cue:'Elbows point up and stay still.'},
 dbrevfly:{n:'Bent-over reverse fly',k:'load',inc:2.5,m:'shoulders',neck:1,cue:'Chest on an incline bench if you have one. Light weight, squeeze.'},
 dbcalf:{n:'Single-leg DB calf raise',k:'load',inc:5,m:'calves',cue:'Hold a wall for balance, full range.'},
 dbbridge:{n:'DB hip thrust',k:'load',inc:5,m:'hams',neck:1,cue:'Upper back on a bench, dumbbell on your hips, squeeze at the top.'},
 bulgsplit:{n:'Bulgarian split squat',k:'load',inc:5,m:'quads',cue:'Back foot on a bench, drop straight down.'},
 pushup:{n:'Push-up',k:'reps',m:'chest',cue:'Body in one straight line. Too hard? Hands on a bench.'},
 inclpush:{n:'Incline push-up',k:'reps',m:'chest',cue:'Hands on a bench or counter, body straight.'},
 declpush:{n:'Feet-up push-up',k:'reps',m:'chest',cue:'Feet on a step or chair, body straight.'},
 pikepush:{n:'Pike push-up',k:'reps',m:'shoulders',cue:'Hips high, lower your head toward the floor in front of your hands.'},
 invrow:{n:'Inverted row',k:'reps',m:'back',neck:1,cue:'Under a sturdy table or low bar, body straight, chest to the edge.'},
 doorrow:{n:'Doorframe row',k:'reps',m:'back',neck:1,cue:'Hold the frame, lean back, pull your chest to your hand.'},
 chinup:{n:'Chin-up',k:'bw',inc:5,m:'arms',cue:'Palms facing you, chest to the bar, no swinging.'},
 bwsquat:{n:'Tempo squat',k:'reps',m:'quads',cue:'3 s down, 1 s pause, stand up fast.'},
 splitsq:{n:'Split squat',k:'reps',m:'quads',cue:'Long stance, back knee to just above the floor.'},
 bwbridge:{n:'Single-leg glute bridge',k:'reps',m:'hams',neck:1,cue:'Drive through the heel, squeeze at the top.'},
 slrdl:{n:'Single-leg RDL',k:'reps',m:'hams',cue:'Reach back with the free leg, hips square.'},
 hamwalk:{n:'Hamstring walkout',k:'reps',m:'hams',neck:1,cue:'From a bridge, walk your heels out and back.'},
 wallsit:{n:'Wall sit',k:'time',m:'quads',neck:1,cue:'Thighs parallel, back flat on the wall.'},
 calfraise:{n:'Single-leg calf raise',k:'reps',m:'calves',cue:'On a step, full stretch at the bottom.'},
 plank:{n:'Plank',k:'time',m:'core',cue:'Squeeze your glutes, ribs down, head neutral.'},
 benchdip:{n:'Bench dip',k:'reps',m:'arms',cue:'Elbows back, stop at 90°.'},
 diamond:{n:'Close-grip push-up',k:'reps',m:'arms',cue:'Hands under your shoulders, elbows brush your ribs.'},
 yraise:{n:'Prone Y-raise',k:'reps',m:'shoulders',neck:1,cue:'Face down, thumbs up, lift your arms in a Y. Neck long.'}
});
/* id: [equipment, pattern, aches to avoid, per] */
const META={pullup:['p','vpull'],sacp:['g','vpull','','per arm'],latpd:['g','vpull'],apu:['g','vpull'],dbbench:['d','hpush'],machpress:['g','hpush'],floorpress:['d','hpush'],
 csrow:['d','hpull'],cablerow:['g','hpull'],sadbrow:['d','hpull','','per arm'],latraise:['d','side'],machlat:['g','side'],facepull:['g','rear'],revpec:['g','rear'],
 inclcurl:['d','bi'],cablecurl:['g','bi'],pushdown:['g','tri'],legpress:['g','squat'],hack:['g','squat','knees'],beltsq:['g','squat'],goblet:['d','squat'],
 dbrdl:['d','hinge','lowback'],hipext:['g','hinge'],revlunge:['d','lunge','knees','per leg'],stepup:['d','lunge','knees','per leg'],seatcurl:['g','hamcurl'],lyingcurl:['g','hamcurl'],
 legext:['g','quadiso','knees'],lpcalf:['g','calf'],seatcalf:['g','calf'],deadbug:['b','core1','','per side'],sideplank:['b','core2','','per side'],inclpress:['d','ipush'],
 machincl:['g','ipush'],landmine:['g','vpush','','per arm'],machshoulder:['g','vpush','neck shoulders'],fly:['g','fly'],hammer:['d','bi'],ohext:['g','tri','neck shoulders'],
 hipthrust:['g','glute'],glutebridge:['g','glute'],pallof:['g','core2','','per side'],birddog:['b','core2','','per side'],
 bbsquat:['g','squat','neck lowback knees'],bbbench:['g','hpush','shoulders'],deadlift:['g','hinge','lowback midback'],bbrdl:['g','hinge','lowback'],bbrow:['g','hpull','lowback'],
 ohp:['g','vpush','neck shoulders lowback'],dbohp:['d','vpush','neck shoulders'],dbrow2:['d','hpull','lowback'],dbfly:['d','fly','shoulders'],dbtri:['d','tri'],dbrevfly:['d','rear'],
 dbcalf:['d','calf','','per leg'],dbbridge:['d','glute'],bulgsplit:['d','lunge','knees','per leg'],pushup:['b','hpush'],inclpush:['b','hpush'],declpush:['b','ipush','shoulders'],
 pikepush:['b','vpush','neck shoulders'],invrow:['b','hpull'],doorrow:['b','hpull','','per arm'],chinup:['p','bi'],bwsquat:['b','squat'],splitsq:['b','lunge','knees','per leg'],
 bwbridge:['b','glute','','per leg'],slrdl:['b','hinge','','per leg'],hamwalk:['b','hamcurl'],wallsit:['b','quadiso','knees'],calfraise:['b','calf','','per leg'],plank:['b','core1'],
 benchdip:['b','tri','shoulders'],diamond:['b','tri'],yraise:['b','rear']};
Object.keys(META).forEach(id=>{const m=META[id],e=EX[id];if(!e)return;e.eq=m[0];e.pt=m[1];e.av=m[2]?m[2].split(' '):[];e.per=m[3]||''});
const ROLES={hpush:['dbbench','machpress','bbbench','floorpress','pushup','inclpush'],ipush:['inclpress','machincl','declpush','pushup'],vpush:['landmine','machshoulder','dbohp','ohp','pikepush'],
 vpull:['pullup','latpd','sacp','apu','doorrow'],hpull:['csrow','cablerow','sadbrow','dbrow2','bbrow','invrow','doorrow'],squat:['legpress','hack','goblet','bbsquat','beltsq','bwsquat'],
 hinge:['dbrdl','hipext','bbrdl','deadlift','slrdl'],lunge:['revlunge','stepup','bulgsplit','splitsq'],glute:['hipthrust','glutebridge','dbbridge','bwbridge'],hamcurl:['seatcurl','lyingcurl','hamwalk'],
 quadiso:['legext','wallsit'],calf:['lpcalf','seatcalf','dbcalf','calfraise'],side:['latraise','machlat','yraise'],rear:['facepull','revpec','dbrevfly','yraise'],fly:['fly','dbfly','pushup'],
 bi:['inclcurl','cablecurl','hammer','chinup'],tri:['pushdown','ohext','dbtri','diamond','benchdip'],core1:['deadbug','plank'],core2:['sideplank','pallof','birddog']};
const HEAVY=['bbsquat','bbbench','deadlift','bbrow','ohp'];
const SPLITS={
 2:{name:'Full body',days:[['Full body A',['squat','hpush','hpull','hinge','side','bi','core1']],['Full body B',['hinge','vpull','ipush','lunge','rear','tri','core2']]]},
 3:{name:'Full body',days:[['Full body A',['squat','hpush','hpull','hinge','side','bi','core1']],['Full body B',['hinge','vpull','ipush','lunge','rear','tri','core2']],['Full body C',['squat','vpush','vpull','glute','fly','calf','core1']]]},
 4:{name:'Upper / Lower',days:[['Upper A',['vpull','hpush','hpull','side','rear','bi','tri']],['Lower A',['squat','hinge','lunge','hamcurl','quadiso','calf','core1','core2']],['Upper B',['ipush','hpull','vpush','vpull','fly','rear','bi','tri']],['Lower B',['squat','glute','hamcurl','quadiso','calf','core2','core1']]]},
 5:{name:'Upper / Lower + PPL',days:[['Upper',['vpull','hpush','hpull','side','rear','bi','tri']],['Lower',['squat','hinge','lunge','hamcurl','quadiso','calf','core1']],['Push',['ipush','vpush','hpush','side','fly','tri']],['Pull',['vpull','hpull','rear','bi','bi','core2']],['Legs',['squat','glute','lunge','hamcurl','calf','core1']]]},
 6:{name:'Push / Pull / Legs',days:[['Push A',['hpush','vpush','ipush','side','fly','tri']],['Pull A',['vpull','hpull','hpull','rear','bi','core1']],['Legs A',['squat','hinge','lunge','hamcurl','quadiso','calf','core2']],['Push B',['ipush','vpush','hpush','side','fly','tri']],['Pull B',['vpull','hpull','hpull','rear','bi','core2']],['Legs B',['squat','glute','lunge','hamcurl','quadiso','calf','core1']]]}};
const eqOK=(id,a)=>{const e=EX[id].eq;if(e==='any')return true;return a.eq==='gym'?true:a.eq==='db'?(e==='d'||e==='b'||(e==='p'&&a.bar)):(e==='b'||(e==='p'&&a.bar))};
const achesOK=(id,a)=>!(EX[id].av||[]).some(x=>(a.aches||[]).includes(x));
const RFB={vpush:['side'],ipush:['hpush'],fly:['ipush','hpush'],vpull:['hpull'],hpull:['vpull'],quadiso:['lunge','squat'],hamcurl:['hinge','glute'],glute:['hinge']};
function cands(role,a){let l=(ROLES[role]||[]).filter(id=>EX[id]&&eqOK(id,a)&&achesOK(id,a));
 if(role!=='core1'&&role!=='core2'&&a.eq!=='home'){const t0=l.filter(id=>EX[id].eq!=='b');if(t0.length)l=t0}
 if(a.goal==='strength')l=l.filter(id=>HEAVY.includes(id)).concat(l.filter(id=>!HEAVY.includes(id)));
 if((a.aches||[]).some(x=>x==='neck'||x==='midback'))l=l.filter(id=>EX[id].neck).concat(l.filter(id=>!EX[id].neck));
 return l}
function rx(id,idx,a){const e=EX[id],main=idx<2,sec=idx<4,g=a.goal;let lo,hi,sets=main||sec?3:2;
 if(e.k==='time'){lo=20;hi=40}
 else if(e.m==='core'){lo=8;hi=10;sets=2}
 else if(e.k==='reps')[lo,hi]=g==='strength'?[6,12]:g==='fit'?[12,20]:[8,15];
 else if(e.k==='bw')[lo,hi]=g==='strength'?[3,6]:[5,10];
 else if(['side','rear','calf'].includes(e.pt))[lo,hi]=g==='strength'?[10,12]:[12,15];
 else if(g==='strength')[lo,hi]=a.exp==='new'?(main?[6,8]:sec?[8,10]:[10,12]):(main?[4,6]:sec?[6,8]:[8,12]);
 else if(g==='fit')[lo,hi]=main?[10,12]:[12,15];
 else [lo,hi]=main||sec?[8,12]:[10,15];
 if(g==='fit'&&!main)sets=2;if(a.exp==='exp'&&main&&e.m!=='core')sets=4;
 const note=id==='pullup'||id==='chinup'?'Under '+lo+' reps? Use a band, or Swap to an easier pull.':'';
 return[id,sets,lo,hi,e.per||'',note]}
function genPlan(a){const sp=SPLITS[a.days]||SPLITS[4],used={},max=a.exp==='new'?5:a.exp==='exp'?8:7;
 const ds=sp.days.map(([n,roles],di)=>{const sl=[];roles.forEach(r=>{if(sl.length>=max)return;let id=null;
  for(const rr of [r].concat(RFB[r]||[])){const c=cands(rr,a);if(!c.length)continue;const k=used[rr]||0;
   for(let t=0;t<c.length;t++){const q=c[(k+t)%c.length];if(!sl.some(z=>z[0]===q)){id=q;break}}
   if(id){used[rr]=k+1;break}}
  if(id)sl.push(rx(id,sl.length,a))});
  return{id:'D'+(di+1),n,slots:sl}});
 return{v:1,name:sp.name,preset:'gen',days:ds}}
