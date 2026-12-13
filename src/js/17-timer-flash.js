/* ---------- timer flash: a visual cue when the phone is on silent ---------- */
function ding(){const d=document.createElement('div');d.className='ding';d.setAttribute('aria-hidden','true');document.body.appendChild(d);setTimeout(()=>d.remove(),900)}

