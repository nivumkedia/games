window.__errs=[]; addEventListener('error', e=>__errs.push(e.message+' @'+e.lineno)); addEventListener('unhandledrejection', e=>__errs.push('rej '+(e.reason&&e.reason.message||e.reason)));
addEventListener('load', () => {
  document.getElementById('playBtn').click();
  const log=[]; for (const t of [3000,6000,9000,12000,16000,20000,25000]) setTimeout(()=>{ log.push(t+': fadeOp='+getComputedStyle(fade).opacity+' ship3d='+getComputedStyle(document.getElementById('ship3d')).display+' tut='+document.getElementById('tutorial').className+' errs='+__errs.join('|')); document.body.dataset.r=log.join(' ;; '); }, t);
});
