/* The account block in the sidebar and the Profile page. Needs auth.js first.
   app.html shows and hides #profile, and listens for "dosecue:learner" and "dosecue:clear". */
{
const A = window.DoseCueAuth, Sync = window.DoseCueSync, $ = id => document.getElementById(id), page = $('profile'), who = $('who');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const LABELS = { 'long-lists': 'Rows of capsules', falls: 'Capsule and tablet', kidney: 'Split tablet', cascades: 'Falling tablets', bleeding: 'Three beads', names: 'Two capsules', interactions: 'Crossed capsules', keep: 'Lime tablet', tapers: 'Shrinking tablets', sedatives: 'Lime and black capsule' };
const PROBLEMS = {
  invalid_credentials: "That isn't your current password.",
  same_password: "That's already your password. Choose a different one.",
  weak_password: 'That password is too easy to guess. Try a longer one.',
  over_request_rate_limit: 'Too many tries. Wait a minute, then try again.',
  42501: 'You have been signed out. Sign in again to save this.',
  PGRST301: 'You have been signed out. Sign in again to save this.',
  session_not_found: 'You have been signed out. Sign in again to save this.',
};
const explain = error => PROBLEMS[error?.code] ?? "That didn't save. Check your connection and try again.";
let user = null;
// the profiles table holds name, role and picture. What was typed at sign-up is only the fallback
const FIELDS = 'name,role,avatar,tutorial';
const withProfile = (account, row) => row ? { ...account, user_metadata: { ...account.user_metadata, name: row.name, role: row.role, avatar: row.avatar } } : account;

const initials = text => text.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(w => [...w][0].toUpperCase()).join('') || '?';
const avatar = (key, text, big = '') => key
  ? `<span class="ava ${big}"><img src="img/${key}.webp" alt=""></span>`
  : `<span class="ava ${big}" aria-hidden="true">${esc(initials(text))}</span>`;
const me = () => { const l = A.learnerOf(user); return { ...l, shown: l.name || user.email } };

const drawBlock = () => {
  if (!A?.ready) { who.innerHTML = ''; return }
  if (!user) { who.innerHTML = '<a href="login.html">Sign in</a>'; return }
  const m = me();
  who.innerHTML = `<a class="acct" href="#profile" aria-label="Profile and settings, ${esc(m.shown)}">${avatar(m.avatar, m.shown)}<span class="acct-t"><b>${esc(m.shown)}</b><small>${esc(m.role || 'Profile and settings')}</small></span></a>`;
  mark();
};
const mark = () => {
  const link = who.querySelector('.acct');
  if (location.hash === '#profile') link?.setAttribute('aria-current', 'page'); else link?.removeAttribute('aria-current');
};

const accountCards = m => `
<form class="p-card" id="pf-form" novalidate><h2>Your profile</h2>
 <div class="pf-top"><span id="pf-now">${avatar(m.avatar, m.shown, 'big')}</span><div><b id="pf-name-now">${esc(m.shown)}</b><p class="small">${esc(user.email)}</p></div></div>
 <fieldset><legend>Picture</legend><div class="pf-pics"><label><input type="radio" name="avatar" value=""${m.avatar ? '' : ' checked'} aria-label="Your initials">${avatar('', m.shown)}</label>${A.AVATARS.map(k => `<label><input type="radio" name="avatar" value="${k}"${m.avatar === k ? ' checked' : ''} aria-label="${LABELS[k]}">${avatar(k, '')}</label>`).join('')}</div></fieldset>
 <div class="pf-side"><div class="p-grp"><label for="pf-name">Name</label><input class="p-ta" id="pf-name" name="name" autocomplete="name" maxlength="60" value="${esc(m.name)}" aria-describedby="pf-help"><p class="small" id="pf-help">Shown as the reviewer on your practice notes.</p></div>
 <fieldset><legend>I'm a</legend><div class="pf-roles">${A.ROLES.map(r => `<label><input type="radio" name="role" value="${r}"${m.role === r ? ' checked' : ''}><span>${r}</span></label>`).join('')}</div></fieldset></div>
 <div class="p-foot"><p class="small" id="pf-msg" role="status"></p><button class="lime" id="pf-save" disabled>Save changes</button></div></form>
<form class="p-card" id="pw-form" novalidate><h2>Password</h2>
 <input type="email" name="username" autocomplete="username" value="${esc(user.email)}" hidden>
 <div class="pf-two"><div class="p-grp"><label for="pw-old">Current password</label><input class="p-ta" id="pw-old" type="password" autocomplete="current-password" maxlength="72"></div>
 <div class="p-grp"><label for="pw-new">New password</label><input class="p-ta" id="pw-new" type="password" autocomplete="new-password" maxlength="72" aria-describedby="pw-help"><p class="small" id="pw-help">At least 8 characters.</p></div></div>
 <div class="p-foot"><p class="small" id="pw-msg" role="status"></p><button id="pw-save">Change password</button></div></form>`;
const guestCard = `<div class="p-card"><h2>You're not signed in</h2><p>Sign in to set your name, role and picture. You can practice without an account.</p><div class="p-acts"><a class="pf-link lime" href="login.html">Sign in</a><a class="pf-link" href="login.html#signup">Create an account</a></div></div>`;
const settings = () => `<section class="p-card" aria-labelledby="set-t"><h2 id="set-t">Settings</h2>
 <div class="pf-row"><div><b>Tutorial</b><p class="small">Start the tips again from Home.</p></div><button type="button" id="set-tour">Restart tutorial</button></div>
 <div class="pf-row"><div><b>Practice progress</b><p class="small" id="set-clear-t" role="status">${user ? 'Your answers on the practice cases are saved to your account. Patients you add stay in this tab.' : 'Kept in this tab only. Sign in to save your answers on the practice cases.'} Clearing resets every case and removes your made-up patients.</p></div><div class="p-acts"><button type="button" id="set-no" hidden>Keep it</button><button type="button" id="set-clear">Clear progress</button></div></div>
 ${user ? '<div class="pf-row"><div><b>Sign out</b><p class="small" id="set-out-t" role="status">Signs you out and clears this tab, including patients you added.</p></div><button type="button" id="set-out">Sign out</button></div>' : ''}</section>`;
const drawPage = () => { page.innerHTML = `<header class="v-head"><h1>Profile and settings</h1></header>${user ? accountCards(me()) : A?.ready ? guestCard : ''}${settings()}` };

const setUser = next => {
  user = next; A.remember(user); drawBlock(); drawPage();
  dispatchEvent(new Event('dosecue:learner'));
};
const values = () => { const f = $('pf-form').elements; return { name: f.name.value.trim().slice(0, 60), role: f.role.value, avatar: f.avatar.value } };
const tell = (id, text, bad = false) => { $(id).textContent = text; $(id).classList.toggle('bad', bad) };

const saveProfile = async () => {
  const next = values(), button = $('pf-save');
  if (!next.name) { tell('pf-msg', 'Add your name.', true); return $('pf-name').focus() }
  button.disabled = true; tell('pf-msg', 'Saving');
  try {
    const { data, error } = await (await A.client()).from('profiles').upsert({ id: user.id, ...next }).select(FIELDS).single();
    if (error) throw error;
    // keep the form in place, so focus and a half-typed password survive
    user = withProfile(user, data); A.remember(user); drawBlock(); dispatchEvent(new Event('dosecue:learner'));
    $('pf-name-now').textContent = me().shown; tell('pf-msg', 'Saved.');
  } catch (error) { button.disabled = false; tell('pf-msg', explain(error), true) }
};
const savePassword = async () => {
  const old = $('pw-old').value, fresh = $('pw-new').value, button = $('pw-save');
  if (!old) { tell('pw-msg', 'Enter your current password.', true); return $('pw-old').focus() }
  if (fresh.length < 8) { tell('pw-msg', 'Use at least 8 characters for the new one.', true); return $('pw-new').focus() }
  button.disabled = true; tell('pw-msg', 'Saving');
  try {
    const { auth } = await A.client(), check = await auth.signInWithPassword({ email: user.email, password: old });
    if (check.error) throw check.error;
    const { error } = await auth.updateUser({ password: fresh });
    if (error) throw error;
    $('pw-form').reset(); tell('pw-msg', 'Password changed.');
  } catch (error) { tell('pw-msg', explain(error), true) }
  button.disabled = false;
};
let leaving = false; // pressed again after hearing that some answers are not saved
const signOut = async button => {
  button.disabled = true;
  if (!leaving && !await Sync.flush()) {
    leaving = true; button.disabled = false; button.textContent = 'Sign out anyway';
    return tell('set-out-t', "Some answers haven't reached your account yet. If you sign out now, they're lost.", true);
  }
  leaving = false;
  try { await A.signOut(); current = null; leave(); page.querySelector('h1').tabIndex = -1; page.querySelector('h1').focus() }
  catch { button.disabled = false; tell('set-out-t', 'Could not sign out. Check your connection and try again.', true) }
};
const clearProgress = async () => {
  const button = $('set-clear'), no = $('set-no');
  if (no.hidden) { no.hidden = false; button.textContent = 'Yes, clear it'; return tell('set-clear-t', user ? "Clear every case, on all your devices? This can't be undone." : "Clear everything in this tab? This can't be undone.") }
  button.disabled = true;
  try { await Sync.clear(); keepProgress('Progress cleared.') }
  catch { keepProgress("That didn't clear. Check your connection and try again.", true) }
};
const keepProgress = (text, bad = false) => { $('set-clear').disabled = false; $('set-no').hidden = true; $('set-clear').textContent = 'Clear progress'; tell('set-clear-t', text, bad); $('set-clear').focus() };

page.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'pf-form') saveProfile(); else savePassword() });
page.addEventListener('input', e => {
  if (!e.target.closest('#pf-form')) return;
  const v = values(), m = me();
  $('pf-now').innerHTML = avatar(v.avatar, v.name || user.email, 'big');
  $('pf-save').disabled = v.name === m.name && v.role === m.role && v.avatar === m.avatar; tell('pf-msg', '');
});
page.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b?.id === 'set-tour') $('tour-open').click();
  else if (b?.id === 'set-clear') clearProgress();
  else if (b?.id === 'set-no') keepProgress('Nothing was cleared.');
  else if (b?.id === 'set-out') signOut(b);
});
addEventListener('hashchange', mark);

const leave = () => { Sync.stop(); setUser(null) };
const enter = async account => {
  const { data, error } = await (await A.client()).from('profiles').select(FIELDS).eq('id', account.id).maybeSingle();
  if (current !== account.id) return;
  setUser(withProfile(account, data)); Sync.start(account, error ? null : data ?? {});
};
let current = null; // the account being shown, or on its way
const follow = session => {
  const next = session?.user ?? null;
  if ((next?.id ?? null) === current) return;
  current = next?.id ?? null;
  if (next) enter(next).catch(() => { if (current === next.id) { setUser(next); Sync.start(next, null) } }); else leave();
};

drawBlock(); drawPage();
if (A?.ready && A.hasSession()) {
  who.innerHTML = '';
  A.client().then(async ({ auth }) => {
    const { data, error } = await auth.getSession();
    if (error && !data.session) throw error; // offline: keep this tab's work until we know
    if (data.session) follow(data.session); else leave();
    // signing out or switching account in another tab counts here too
    auth.onAuthStateChange((event, session) => { if (event !== 'INITIAL_SESSION') setTimeout(() => follow(session)) });
    addEventListener('pageshow', async e => { if (e.persisted) follow((await auth.getSession()).data.session) });
  }).catch(drawBlock);
} else Sync.stop();
}
