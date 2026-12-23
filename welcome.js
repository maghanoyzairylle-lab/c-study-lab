'use strict';

const stage = document.querySelector('#stage');
const steps = [...document.querySelectorAll('.setup-steps li')];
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
  steps.forEach((entry,index) => {
    if (step === index) entry.setAttribute('aria-current','step');
    else entry.removeAttribute('aria-current');
    entry.classList.toggle('step-complete', index < step);
  });
  if (step === 0) {
    const isSignup=accountMode==='signup';
    stage.innerHTML = '<div class="auth-tabs" role="group" aria-label="Account action"><button id="authSignin" type="button" aria-pressed="'+(!isSignup)+'">Sign in</button><button id="authSignup" type="button" aria-pressed="'+isSignup+'">Create account</button></div>' +
      '<h1 id="stage-title" tabindex="-1">'+(isSignup?'Create your CodeZario account':'Welcome back to CodeZario')+'</h1>' +
      '<p class="setup-intro">'+(isSignup?'Start learning with an account. New members choose a theme and their first language.':'Continue learning right where you left off.')+'</p>' +
      '<div class="login-panel account-login">'+
      (authProviders.github?'<button id="githubLogin" class="auth-provider" type="button"><span aria-hidden="true" class="auth-provider-icon">G</span>'+ (isSignup?'Sign up':'Sign in')+' with GitHub</button>':'')+
      (authProviders.google?'<button id="googleLogin" class="auth-provider" type="button"><span aria-hidden="true" class="auth-provider-icon google-icon">G</span>'+ (isSignup?'Sign up':'Sign in')+' with Google</button>':'')+
      '<p id="loginStatus" role="status" aria-live="polite"></p></div>'+
      '<p class="auth-help">Social sign-in securely connects your account. First-time users complete setup automatically.</p>';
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
      '<div class="setup-actions"><button class="quiet" id="setupBack">Back</button><button class="primary" id="setupContinue">Continue</button></div>';
    setupThemeCards();
    document.querySelector('#setupBack').hidden = !language;
    document.querySelector('#setupBack').onclick = () => { location.assign('./#study'); };
    document.querySelector('#setupContinue').onclick = () => { step = 2; render(true); };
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
        location.assign('./#csit122');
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
      if (returned && profile && allowed.has(profile.theme) && profile.language==='c') {location.replace('./#study');return;}
      if (profile && allowed.has(profile.theme)) showTheme(profile.theme);
      language = profile?.language;
      step = 1;
    }
    if (!account) authProviders=await LabAuth.providers();
    render();
  } catch(error) { stage.textContent = error.message; }
})();

