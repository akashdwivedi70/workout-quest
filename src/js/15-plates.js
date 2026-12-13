/* ---------- plate calculator for barbell moves ---------- */
const BARBELL=['bbsquat','bbbench','deadlift','bbrdl','bbrow','ohp'];
function plateText(w){const kg=WU()==='kg',bar=kg?20:45,P0=kg?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5],u=kg?' kg':' lb';w=num(w);
 if(w<=0)return'Enter a weight to see the plates per side.';if(w<bar)return'Less than the '+bar+u+' bar.';let side=(w-bar)/2;const used=[];P0.forEach(p=>{while(side>=p-1e-9){used.push(p);side-=p}});
 return(used.length?'Per side: '+used.join(' + '):'Just the bar')+(side>0.01?' (≈)':'')+' · bar '+bar+u}
