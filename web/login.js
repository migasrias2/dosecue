/* The account page: sign in, create an account, reset a password. Needs auth.js first. */
{
const $ = id => document.getElementById(id), A = window.DoseCueAuth, APP = 'app.html';
const VIEWS = {
  signin: { title: 'Welcome back', lead: 'Sign in and pick up a case.', button: 'Sign in', fields: ['email', 'password'] },
  signup: { title: 'Create your account', lead: 'Free. Your progress is saved, and every patient is made up.', button: 'Create account', fields: ['role', 'name', 'email', 'password'] },
  forgot: { title: 'Reset your password', lead: "Enter your email and we'll send you a link.", button: 'Send the link', fields: ['email'] },
  reset: { title: 'Choose a new password', lead: "You'll be signed in once it's saved.", button: 'Save password', fields: ['password'] },
};
const PROBLEMS = {
  invalid_credentials: "That email and password don't match an account.",
  email_not_confirmed: 'Confirm your email first. The link is in the message we sent you.',
  user_already_exists: 'There is already an account with that email. Sign in instead.',
  email_exists: 'There is already an account with that email. Sign in instead.',
  weak_password: 'That password is too easy to guess. Try a longer one.',
  same_password: "That's your current password. Choose a different one.",
  email_address_invalid: "That email address doesn't look right.",
  email_address_not_authorized: "We can't send email to that address yet.",
  over_email_send_rate_limit: 'Too many emails sent just now. Try again in a little while.',
  over_request_rate_limit: 'Too many tries. Wait a minute, then try again.',
  signup_disabled: 'New accounts are closed right now.',
  otp_expired: 'That link has expired or was already used. Ask for a new one.',
};
const explain = error => PROBLEMS[error?.code]
  ?? (error?.name === 'AuthRetryableFetchError' || error?.message === 'Sign-in could not load'
    ? "We couldn't reach the sign-in service. Check your connection and try again."
    : 'Something went wrong on our side. Try again.');

let view = 'signin', busy = false;
const form = $('form'), box = name => form.elements[name];
const say = (text, kind = 'bad') => { $('msg').className = `msg ${kind}`; $('msg').textContent = text };
const fieldError = (name, text) => { $(`${name}-err`).textContent = text; box(name).setAttribute('aria-invalid', String(Boolean(text))) };

const show = (next, { focus = true } = {}) => {
  view = next; const v = VIEWS[next];
  $('title').textContent = v.title; $('lead').textContent = v.lead; $('go-label').textContent = v.button;
  document.title = `${v.title} | DoseCue`;
  for (const el of form.querySelectorAll('[data-field]')) {
    el.hidden = !v.fields.includes(el.dataset.field);
    el.querySelectorAll('input').forEach(i => { i.disabled = el.hidden });
  }
  for (const el of document.querySelectorAll('[data-on]')) el.hidden = !el.dataset.on.split(' ').includes(next);
  const fresh = next !== 'signin';
  box('password').autocomplete = fresh ? 'new-password' : 'current-password';
  $('password-help').hidden = !fresh;
  ['name', 'email', 'password'].forEach(n => fieldError(n, ''));
  say('');
  $('card').hidden = false; $('done').hidden = true;
  if (focus) form.querySelector('[data-field]:not([hidden]) input:not([type=radio])')?.focus();
};

// replaces the form with a short message and one next step
const finish = (title, text, { label, act }) => {
  $('card').hidden = true; $('done').hidden = false;
  $('done-title').textContent = title; $('done-text').textContent = text;
  $('done-label').textContent = label; $('done-go').onclick = act;
  $('done-title').focus();
};
const enter = user => { A.remember(user); location.assign(APP) };

const check = values => {
  const wants = VIEWS[view].fields, problems = {
    name: wants.includes('name') && !values.name ? 'Add your name.' : '',
    email: wants.includes('email') && !/^\S+@\S+\.\S+$/.test(values.email) ? 'Enter your email, like name@example.com.' : '',
    password: !wants.includes('password') ? '' : !values.password ? 'Enter your password.'
      : view !== 'signin' && values.password.length < 8 ? 'Use at least 8 characters.' : '',
  };
  Object.entries(problems).forEach(([name, text]) => fieldError(name, text));
  const firstBad = Object.keys(problems).find(name => problems[name]);
  if (firstBad) box(firstBad).focus();
  return !firstBad;
};

const ACTIONS = {
  async signin(auth, { email, password }) {
    const { data, error } = await auth.signInWithPassword({ email, password });
    if (error) throw error;
    enter(data.user);
  },
  async signup(auth, { email, password, name, role }) {
    const { data, error } = await auth.signUp({ email, password, options: { data: { name, role }, emailRedirectTo: here() } });
    if (error) throw error;
    if (data.session) return enter(data.user);
    // the same words whether or not the address is already registered
    finish('Check your email', `If ${email} is new here, a link to confirm it is on its way. Already have an account? Sign in instead.`, { label: 'Back to sign in', act: () => show('signin') });
  },
  async forgot(auth, { email }) {
    const { error } = await auth.resetPasswordForEmail(email, { redirectTo: here() });
    if (error) throw error;
    finish('Check your email', `If ${email} has an account, a link to reset the password is on its way.`, { label: 'Back to sign in', act: () => show('signin') });
  },
  async reset(auth, { password }) {
    const { data, error } = await auth.updateUser({ password });
    if (error) throw error;
    enter(data.user);
  },
};
const here = () => location.origin + location.pathname;

const setBusy = on => { busy = on; $('go').setAttribute('aria-disabled', String(on)); $('go').classList.toggle('busy', on) };
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !A.ready) return;
  const values = {
    email: box('email').value.trim(), password: box('password').value,
    name: box('name').value.trim().slice(0, 60), role: box('role').value,
  };
  say('');
  if (!check(values)) return;
  setBusy(true);
  try { await ACTIONS[view]((await A.client({ readLink: true })).auth, values) }
  catch (error) { say(explain(error)) }
  finally { setBusy(false) }
});
for (const name of ['name', 'email', 'password']) box(name).addEventListener('input', () => fieldError(name, ''));
document.addEventListener('click', event => { const b = event.target.closest('[data-view]'); if (b && !busy) show(b.dataset.view) });
$('peek').addEventListener('click', () => {
  const on = box('password').type === 'password';
  box('password').type = on ? 'text' : 'password';
  $('peek').textContent = on ? 'Hide' : 'Show'; $('peek').setAttribute('aria-pressed', String(on));
});

// email links come back here with their result after the #
const start = async () => {
  const link = new URLSearchParams(location.hash.slice(1)), recovery = link.get('type') === 'recovery';
  show(location.hash === '#signup' ? 'signup' : 'signin', { focus: false });
  if (!A.ready) { $('off').hidden = false; $('go').disabled = true; return }
  if (link.has('error')) {
    history.replaceState(null, '', location.pathname);
    return say(explain({ code: link.get('error_code') }));
  }
  if (!link.has('access_token') && !A.hasSession()) return;
  setBusy(true);
  try {
    const client = await A.client({ readLink: true });
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) { if (link.has('access_token')) say(PROBLEMS.otp_expired); return }
    if (recovery) return show('reset');
    if (link.has('access_token')) return enter(data.user);
    A.remember(data.user);
    finish("You're signed in", `As ${data.user.email}.`, { label: 'Open a case', act: () => location.assign(APP) });
    $('done-out').hidden = false;
  } catch (error) { say(explain(error)) }
  finally { setBusy(false) }
};
$('done-out').addEventListener('click', async () => {
  try { await A.signOut(); $('done-out').hidden = true; show('signin') }
  catch (error) { $('done-text').textContent = explain(error) }
});
start();
}
