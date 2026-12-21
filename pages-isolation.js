'use strict';
// A static host cannot send isolation headers itself. Install only on the deployed
// Study Lab path, not the site's other projects. Never store response bodies.
window.studyLabIsolation = (async()=>{
  if (window.crossOriginIsolated) return true;
  if (!window.isSecureContext || !navigator.serviceWorker) return false;
  try {
    await navigator.serviceWorker.register('study-lab-isolation-sw.js',{scope:'./'});
    await navigator.serviceWorker.ready;
    if (!window.crossOriginIsolated && !sessionStorage.getItem('study-lab-isolation-reloaded')) {
      sessionStorage.setItem('study-lab-isolation-reloaded','1');
      if (!navigator.serviceWorker.controller) await new Promise(resolve=>{
        const timer=setTimeout(resolve,4000);
        navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(timer);resolve();},{once:true});
      });
      if (navigator.serviceWorker.controller) {location.reload();return new Promise(()=>{});}
    }
  } catch {}
  return window.crossOriginIsolated;
})();

