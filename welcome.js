'use strict';

const stage = document.querySelector('#stage');
const steps = [...document.querySelectorAll('.setup-steps li')];
const stepsList = document.querySelector('.setup-steps');
const welcomeExit = document.querySelector('#welcomeExit');
const previewCaption = document.querySelector('#preview-caption');
const allowed = new Map(LAB_THEMES.map(([id, name]) => [id, name]));
let theme = 'pine';
let step = 0;
let language;
let account;
let accountMode = 'signin';
let authProviders={github:true,google:false};

function showTheme(id) {
  if (!allowed.has(id)) return;
  theme = id;
  document.body.dataset.theme = id;
  previewCaption.textContent = 'Previewing ' + allowed.get(id) + '.';
}

function setupThemeCards() {
  const picker = document.querySelector('#themeOptions');
  for (const [id, name, group] of LAB_THEMES) {
    const label = document.createElement('label');
    label.className = 'theme-tile';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'setup-theme';
    input.value = id;
    input.checked = id === theme;
    input.addEventListener('change', () => showTheme(id));
    const card = document.createElement('span');
    card.className = 'theme-tile-body';
    const sample = document.createElement('span');
    sample.setAttribute('aria-hidden','true');
    sample.className = 'theme-sample';
    sample.dataset.theme = id;
    sample.innerHTML = '<i></i><i></i><i></i>';
    const nameLabel = document.createElement('strong');
    nameLabel.textContent = name;
    const groupLabel = document.createElement('small');
    groupLabel.textContent = group;
    card.append(sample, nameLabel, groupLabel);
    label.append(input, card);
    picker.append(label);
  }
}

function render(focusHeading = false) {
  stepsList.hidden = step === 0;
  welcomeExit.href = account && language === 'c' ? './?v=lounge-v1#study' : 'about.html?v=entrance-20261223-r7';
  welcomeExit.textContent = account && language === 'c' ? 'Back to workspace' : 'About CodeZario';
  steps.forEach((entry,index) => {
    if (step === index) entry.setAttribute('aria-current','step');
    else entry.removeAttribute('aria-current');
    entry.classList.toggle('step-complete', index < step);
  });
  if (step === 0) {
    const isSignup=accountMode==='signup';
    stage.innerHTML = '<div class="auth-tabs" role="group" aria-label="Account action"><button id="authSignin" type="button" aria-pressed="'+(!isSignup)+'">Sign in</button><button id="authSignup" type="button" aria-pressed="'+isSignup+'">Create account</button></div>' +
      '<h1 id="stage-title" tabindex="-1">'+(isSignup?'Start learning to code':'Welcome back')+'</h1>' +
      '<p class="setup-intro">'+(isSignup?'Create a free account to practise C. Choose a theme and get started.':'Sign in to return to your programming workspace.')+'</p>' +
      '<div class="login-panel account-login">'+
      (authProviders.github?'<button id="githubLogin" class="auth-provider" type="button"><svg aria-hidden="true" class="auth-provider-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>'+ (isSignup?'Sign up':'Sign in')+' with GitHub</button>':'')+
      (authProviders.google?'<button id="googleLogin" class="auth-provider" type="button"><svg aria-hidden="true" class="auth-provider-icon google-icon" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.67-.35-3.93H24v7.44h11a9.4 9.4 0 0 1-4.08 6.17v4.86h6.61c3.87-3.57 6.08-8.83 6.08-14.54z"/><path fill="#34A853" d="M24 44c5.51 0 10.13-1.83 13.51-4.97l-6.61-4.86c-1.83 1.23-4.18 1.95-6.9 1.95-5.32 0-9.84-3.59-11.45-8.42H5.73v5.01A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.55 27.7a12 12 0 0 1 0-7.4v-5.01H5.73a20 20 0 0 0 0 17.42z"/><path fill="#EA4335" d="M24 11.88c3 0 5.69 1.04 7.8 3.06l5.85-5.85C34.12 5.81 29.51 4 24 4A20 20 0 0 0 5.73 15.29l6.82 5.01c1.61-4.83 6.13-8.42 11.45-8.42z"/></svg>'+ (isSignup?'Sign up':'Sign in')+' with Google</button>':'')+
      '<p id="loginStatus" role="status" aria-live="polite"></p></div>'+
      '<p class="auth-help">No separate password is needed. New members choose a workspace theme and language after signing in.</p>';
    const status=document.querySelector('#loginStatus');
    document.querySelector('#authSignin').onclick=()=>{accountMode='signin';render(true);};
    document.querySelector('#authSignup').onclick=()=>{accountMode='signup';render(true);};
    const buttons=[...stage.querySelectorAll('.auth-provider')];
    if(!LabAuth.configured||!buttons.length){buttons.forEach(button=>button.disabled=true);status.textContent='Account sign-in is currently unavailable.';return;}
    for(const [id,provider,label] of [['githubLogin','github','GitHub'],['googleLogin','google','Google']]){
      const button=document.querySelector('#'+id);
      if(!button)continue;
      button.onclick=async()=>{
        buttons.forEach(b=>b.disabled=true);
        status.textContent='Opening '+label+'…';
        try {await LabAuth.signInWithProvider(provider);}
        catch(error){status.textContent=error.message;buttons.forEach(b=>b.disabled=false);}
      };
    }
  } else if (step === 1) {
    stage.innerHTML = '<p class="setup-kicker">APPEARANCE</p><h1 id="stage-title" tabindex="-1">Pick your workspace colors</h1><p class="setup-intro">Every choice updates the preview. You can change your theme later.</p>' +
      '<fieldset class="theme-picks"><legend class="sr-only">Workspace theme</legend><div id="themeOptions"></div></fieldset>' +
      '<p id="setup-error" class="setup-error" role="alert"></p><div class="setup-actions"><button class="quiet" id="setupBack">Back</button><button class="primary" id="setupContinue">Enter study area</button></div>';
    setupThemeCards();
    document.querySelector('#setupBack').hidden = !language;
    document.querySelector('#setupBack').onclick = () => { location.assign('./?v=lounge-v1#study'); };
    document.querySelector('#setupContinue').onclick = async () => {
      if(!account)return;
      const button=document.querySelector('#setupContinue');
      button.disabled=true;
      try {
        await LabAuth.saveProfile(account.id,theme,'c');
        location.assign('./?v=lounge-v1#study');
      }catch(error){
        document.querySelector('#setup-error').textContent=error.message;
        button.disabled=false;
      }
    };
  } else {
    stage.innerHTML = '<p class="setup-kicker">LANGUAGE</p><h1 id="stage-title" tabindex="-1">What do you want to learn?</h1><p class="setup-intro">C is the only language in CodeZario for now.</p>' +
      '<fieldset class="theme-picks"><legend class="sr-only">Programming language</legend><label class="language-choice"><input type="radio" name="program-language" value="c"><span class="language-icon" aria-hidden="true">C</span><span><strong>C programming</strong><small>CSIT 121 review and CSIT 122 practice</small></span></label></fieldset>' +
      '<p id="setup-error" class="setup-error" role="alert"></p><div class="setup-actions"><button class="quiet" id="setupBack">Back</button><button class="primary" id="enterLab" disabled>Enter CodeZario</button></div>';
    const option = document.querySelector('[name="program-language"]');
    const enter = document.querySelector('#enterLab');
    option.checked = language === 'c';
    enter.disabled = !option.checked;
    option.onchange = () => { language = 'c'; enter.disabled = false; };
    document.querySelector('#setupBack').onclick = () => { step = 1; render(true); };
    enter.onclick = async () => {
      if (!account || language !== 'c') return;
      enter.disabled = true;
      try {
        await LabAuth.saveProfile(account.id, theme, language);
        location.assign('./?v=lounge-v1#study');
      } catch(error) {
        document.querySelector('#setup-error').textContent = error.message;
        enter.disabled = false;
      }
    };
  }
  if (focusHeading) document.querySelector('#stage-title').focus();
}

showTheme(theme);
(async()=>{
  if (!LabAuth.configured) { render(); return; }
  stage.textContent = 'Checking your session…';
  try {
    account = await LabAuth.user();
    if (account) {
      const profile = await LabAuth.profile(account.id);
      let returned=false;
      try {returned=sessionStorage.getItem('codezario-auth-return')==='1';sessionStorage.removeItem('codezario-auth-return');} catch {}
      if (returned && profile && allowed.has(profile.theme) && profile.language==='c') {location.replace('./?v=lounge-v1#study');return;}
      if (profile && allowed.has(profile.theme)) showTheme(profile.theme);
      language = profile?.language;
      step = 1;
    }
    if (!account) {
      authProviders=await LabAuth.providers();
      const params=new URLSearchParams(location.search);
      const returned=params.has('error')||params.has('error_code')||new URLSearchParams(location.hash.slice(1)).has('error');
      if (returned) {
        history.replaceState(null,'',location.pathname);
        try {sessionStorage.removeItem('codezario-auth-return');} catch {}
      }
      render();
      if(returned) document.querySelector('#loginStatus').textContent='Sign-in was cancelled or could not finish. Please try again.';
      return;
    }
    render();
  } catch(error) {
    const heading=document.createElement('h1'); heading.textContent='Could not load your workspace';
    const message=document.createElement('p'); message.textContent=error.message; message.className='setup-intro';
    const retry=document.createElement('button'); retry.className='primary'; retry.textContent='Try again'; retry.onclick=()=>location.reload();
    stage.replaceChildren(heading,message,retry);
  }
})();

