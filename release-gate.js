'use strict';

(async()=>{
  function renderAccount(account) {
    const menu=document.querySelector('#accountMenu');
    if (!menu) return;
    const el=id=>document.getElementById(id);
    const meta=account.user_metadata || {};
    const provider=account.app_metadata?.provider || account.identities?.[0]?.provider || '';
    const names=[meta.full_name,meta.name,meta.user_name,meta.preferred_username,meta.login,account.email?.split('@')[0]];
    const name=names.find(v=>typeof v==='string' && v.trim())?.trim() || 'CodeZario member';
    const username=[meta.user_name,meta.preferred_username,meta.login].find(v=>typeof v==='string' && v.trim());
    const identity=typeof account.email==='string' && account.email ? account.email : username ? '@'+username : '';
    const providerName=provider==='github'?'GitHub':provider==='email'?'Email':provider==='google'?'Google':provider ? provider.charAt(0).toUpperCase()+provider.slice(1) : '';
    el('accountName').textContent=name;
    el('accountTriggerName').textContent=name;
    el('accountIdentity').textContent=identity;
    el('accountIdentity').hidden=!identity;
    el('accountProvider').textContent=providerName ? 'Signed in with '+providerName : 'Signed in';
    el('accountInitials').textContent=name.split(/\s+/).slice(0,2).map(part=>Array.from(part)[0]?.toUpperCase()||'').join('') || '?';
    const avatar=el('accountAvatar');
    // Only use the OAuth identity's provider-hosted avatar; initials are always available.
    try {
      const url=new URL(meta.avatar_url || meta.picture || '');
      if (url.protocol==='https:' && ((provider==='github' && url.hostname==='avatars.githubusercontent.com') || (provider==='google' && url.hostname==='lh3.googleusercontent.com'))) {
        avatar.onload=()=>{avatar.hidden=false;};
        avatar.onerror=()=>{avatar.hidden=true;};
        avatar.src=url.href;
      }
    } catch {}
    document.addEventListener('click',event=>{if(menu.open && !menu.contains(event.target)) menu.open=false;});
    menu.addEventListener('keydown',event=>{
      if(event.key==='Escape' && menu.open){event.preventDefault();menu.open=false;menu.querySelector('summary').focus();}
    });
  }
  const content = document.querySelector('#protectedLab');
  const hold = document.querySelector('#launchStatus');
  const fail = message => { hold.hidden=false; content.hidden=true; const p=document.createElement('span');p.textContent=message;const retry=document.createElement('button');retry.className='quiet';retry.textContent='Try again';retry.style.marginLeft='12px';retry.onclick=()=>location.reload();hold.replaceChildren(p,retry); };
  if (!LabAuth.configured) return fail('CodeZario accounts are not connected yet. This release is not available.');
  try {
    const account=await LabAuth.user();
    if (!account) return location.replace(new URL('welcome.html?v=first-theme-v1',location.href));
    const profile=await LabAuth.profile(account.id);
    const hasTheme=Boolean(profile&&LAB_THEMES.some(([id])=>id===profile.theme));
    const savedSetup=hasTheme&&profile.language==='c';
    const selectedTheme=hasTheme?profile.theme:'pine';
    window.studyLabNeedsThemePicker=!savedSetup;
    if (!savedSetup) {
      // A verified first-time account lands in the real language lounge.
      const target=new URL(location.href);target.hash='study';
      history.replaceState(null,'',target.href);
    }
    window.studyLabAccountId = account.id;
    renderAccount(account);
    const prefix='account:'+account.id+':';
    try { localStorage.setItem(prefix+'csit121-theme',selectedTheme); } catch {}
    document.querySelector('#accountExit').onclick=async ()=>{
      try { await LabAuth.signOut(); location.replace(new URL('welcome.html?v=first-theme-v1',location.href)); }
      catch(error) { document.querySelector('#announcement').textContent=error.message; }
    };
    document.body.dataset.theme=selectedTheme;
    hold.textContent='Loading your workspace…';
    await window.studyLabIsolation;
    window.studyLabBrowserRunner=import('./study-c-runner.mjs?v=tutorial-pointers-v1');
    await window.studyLabBrowserRunner;
    const app=document.createElement('script');
    app.src='app.js?v=tutorial-pointers-v1';
    app.onerror=()=>{hold.hidden=false;fail('CodeZario could not load. Please reload.');};
    // The workspace needs a visible editor container before Ace measures it.
    content.hidden=false;
    app.onload=()=>{
      if (!document.querySelector('#view').childElementCount) return fail('CodeZario could not load the workspace.');
      hold.hidden=true;
    };
    document.head.append(app);
  } catch(error) { fail(error.message); }
})();



