'use strict';

(async()=>{
  const content = document.querySelector('#protectedLab');
  const hold = document.querySelector('#launchStatus');
  const fail = message => { hold.textContent=message; content.hidden=true; };
  if (!LabAuth.configured) return fail('Study Lab accounts are not connected yet. This release is not available.');
  try {
    const account=await LabAuth.user();
    if (!account) return location.replace(new URL('welcome.html',location.href));
    const profile=await LabAuth.profile(account.id);
    if (!profile) return location.replace(new URL('welcome.html',location.href));
    window.studyLabAccountId = account.id;
    const prefix='account:'+account.id+':';
    try { localStorage.setItem(prefix+'csit121-theme',profile.theme); } catch {}
    document.querySelector('#accountExit').onclick=async ()=>{
      try { await LabAuth.signOut(); location.replace(new URL('welcome.html',location.href)); }
      catch(error) { document.querySelector('#announcement').textContent=error.message; }
    };
    hold.hidden=true;
    content.hidden=false;
    await window.studyLabIsolation;
    window.studyLabBrowserRunner=import('./study-c-runner.mjs');
    await window.studyLabBrowserRunner;
    const app=document.createElement('script');
    app.src='app.js?v=public-auth-staging-v1';
    app.onerror=()=>{hold.hidden=false;fail('The Study Lab could not load. Please reload.');};
    document.head.append(app);
  } catch(error) { fail(error.message); }
})();

