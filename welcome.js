'use strict';

const stage = document.querySelector('#stage');
const steps = [...document.querySelectorAll('.setup-steps li')];
const previewCaption = document.querySelector('#preview-caption');
const allowed = new Map(LAB_THEMES.map(([id, name]) => [id, name]));
let theme = 'pine';
let step = 0;
let language;
let account;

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
    stage.innerHTML = '<h1 id="stage-title" tabindex="-1">Welcome to Study Lab</h1>' +
      '<p class="setup-intro">Sign in with GitHub. Study Lab does not need a GitHub password or repository access.</p>' +
      '<div class="login-panel"><h2>Sign in</h2><button id="githubLogin" class="primary" type="button">Continue with GitHub</button>' +
      '<p id="loginStatus" role="status"></p></div>';
    const button = document.querySelector('#githubLogin');
    const status = document.querySelector('#loginStatus');
    if (!LabAuth.configured) {
      button.disabled=true;
      status.textContent='Real accounts are not configured. This is a private release build.';
      return;
    }
    button.onclick = async () => {
      button.disabled=true;
      status.textContent='Opening GitHub…';
      try { await LabAuth.signInWithGitHub(); }
      catch(error) { status.textContent=error.message;button.disabled=false; }
    };
  } else if (step === 1) {
    stage.innerHTML = '<p class="setup-kicker">APPEARANCE</p><h1 id="stage-title" tabindex="-1">Pick your workspace colors</h1><p class="setup-intro">Every choice updates the preview. You can change your theme later.</p>' +
      '<fieldset class="theme-picks"><legend class="sr-only">Workspace theme</legend><div id="themeOptions"></div></fieldset>' +
      '<div class="setup-actions"><button class="quiet" id="setupBack">Back</button><button class="primary" id="setupContinue">Continue</button></div>';
    setupThemeCards();
    document.querySelector('#setupBack').hidden = !language;
    document.querySelector('#setupBack').onclick = () => { location.assign('./#study'); };
    document.querySelector('#setupContinue').onclick = () => { step = 2; render(true); };
  } else {
    stage.innerHTML = '<p class="setup-kicker">LANGUAGE</p><h1 id="stage-title" tabindex="-1">What do you want to learn?</h1><p class="setup-intro">C is the only language in Study Lab for now.</p>' +
      '<fieldset class="theme-picks"><legend class="sr-only">Programming language</legend><label class="language-choice"><input type="radio" name="program-language" value="c"><span class="language-icon" aria-hidden="true">C</span><span><strong>C programming</strong><small>CSIT 121 review and CSIT 122 practice</small></span></label></fieldset>' +
      '<p id="setup-error" class="setup-error" role="alert"></p><div class="setup-actions"><button class="quiet" id="setupBack">Back</button><button class="primary" id="enterLab" disabled>Enter Study Lab</button></div>';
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
      if (profile && allowed.has(profile.theme)) showTheme(profile.theme);
      language = profile?.language;
      step = 1;
    }
    render();
  } catch(error) { stage.textContent = error.message; }
})();

