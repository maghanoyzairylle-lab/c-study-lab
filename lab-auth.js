'use strict';

const LabAuth = (() => {
  const config = window.STUDY_LAB_AUTH || {};
  const hosted = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url || '');
  const client = hosted && /^sb_publishable_[A-Za-z0-9_-]+$/.test(config.key || '') && window.supabase
    ? window.supabase.createClient(config.url, config.key, {
      auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:true,
        flowType:'pkce', storageKey:'c-study-lab-auth-v1' }
    }) : null;

  function requireClient() {
    if (!client) throw new Error('Real accounts haven’t been connected yet.');
    return client;
  }
  async function user() {
    const api = requireClient();
    const {data: local, error: sessionError} = await api.auth.getSession();
    if (sessionError) throw new Error('Could not restore your session. Please try again.');
    if (!local.session) return null;
    const {data, error} = await api.auth.getUser();
    if (error?.status === 401 || error?.status === 403) {
      await api.auth.signOut({scope:'local'});
      return null;
    }
    if (error) throw new Error('Could not verify your session. Check your connection and reload.');
    return data.user;
  }
  async function sendLink(email) {
    const target = new URL('welcome.html', location.href);
    const {error} = await requireClient().auth.signInWithOtp({
      email, options: { emailRedirectTo:target.href, shouldCreateUser:true }
    });
    if (error) throw new Error('Could not send the sign-in link. Check the address or try again later.');
  }
  async function providers() {
    if (!client) return {github:false,google:false};
    try {
      const response=await fetch(config.url+'/auth/v1/settings',{headers:{apikey:config.key},cache:'no-store'});
      if (!response.ok) throw new Error('Could not read provider settings');
      const settings=await response.json();
      return {github:settings.external?.github===true,google:settings.external?.google===true};
    } catch { return {github:true,google:false}; }
  }
  async function signInWithProvider(provider) {
    if (!['github','google'].includes(provider)) throw new Error('Unsupported sign-in provider.');
    const label=provider==='github'?'GitHub':'Google';
    const target = new URL('welcome.html', location.href);
    try {sessionStorage.setItem('codezario-auth-return','1');} catch {}
    const {error}=await requireClient().auth.signInWithOAuth({
      provider, options:{redirectTo:target.href}
    });
    if(error) {try {sessionStorage.removeItem('codezario-auth-return');} catch {} throw new Error(label+' sign-in could not start. Try again.');}
  }
  async function signInWithGitHub() {
    const target = new URL('welcome.html', location.href);
    const {error}=await requireClient().auth.signInWithOAuth({
      provider:'github', options:{ redirectTo:target.href }
    });
    if(error) throw new Error('GitHub sign-in could not start. Try again.');
  }
  async function profile(id) {
    const {data,error} = await requireClient().from('study_profiles')
      .select('theme,language').eq('user_id',id).maybeSingle();
    if (error) throw new Error('Could not load preferences. Check your connection and reload.');
    return data;
  }
  async function saveProfile(id, theme, language) {
    const { error } = await requireClient().from('study_profiles')
      .upsert({user_id:id,theme,language},{onConflict:'user_id'});
    if (error) throw new Error('Could not save your choices. Try again.');
  }
  async function signOut() {
    const {error} = await requireClient().auth.signOut({scope:'local'});
    if (error) throw new Error('Could not sign out. Try again.');
  }
  return Object.freeze({ configured:!!client, user, sendLink, signInWithGitHub, signInWithProvider, providers, profile, saveProfile, signOut });
})();

