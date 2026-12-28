/* Accounts, through Supabase Auth. Used by login.html and app.html.
   Both values below are meant to be public. Empty them to switch accounts off;
   never put a secret or service_role key in this folder. */
window.DoseCueAuth = (() => {
  const URL_ = 'https://pjcfjnoiercmqdjdiouf.supabase.co';
  const PUBLISHABLE_KEY = 'sb_publishable_9asv52dU6fL-AQaqTvDH9g_MgsxViZD';

  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
  const LIB_HASH = 'sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p';
  const SESSION = 'dosecue_session', LEARNER = 'dosecue_learner';
  const ROLES = ['Doctor', 'Doctor in training', 'Medical student', 'Other clinician'];
  // pictures people can choose from, by file name in img/. Nothing is uploaded
  const AVATARS = ['keep', 'sedatives', 'interactions', 'falls', 'kidney', 'names', 'cascades', 'tapers', 'bleeding', 'long-lists'];
  const ready = Boolean(URL_ && PUBLISHABLE_KEY);

  const loadLibrary = () => new Promise((resolve, reject) => {
    const tag = Object.assign(document.createElement('script'), { src: LIB, integrity: LIB_HASH, crossOrigin: 'anonymous' });
    tag.onload = resolve;
    tag.onerror = () => { tag.remove(); reject(new Error('Sign-in could not load')) };
    document.head.append(tag);
  });

  let pending = null;
  // readLink: only login.html takes sign-in tokens from the address. app.html uses the # for case ids
  const client = ({ readLink = false } = {}) => {
    if (!ready) return Promise.reject(new Error('Accounts are not switched on'));
    pending ??= loadLibrary()
      .then(() => window.supabase.createClient(URL_, PUBLISHABLE_KEY, {
        auth: { storageKey: SESSION, flowType: 'implicit', detectSessionInUrl: readLink, persistSession: true, autoRefreshToken: true },
        // a save started while the page is closing should still arrive. Browsers cap these at 64 KB
        global: { fetch: (url, options) => fetch(url, { ...options, keepalive: document.visibilityState === 'hidden' && (options?.body?.length ?? 0) < 30000 }) },
      }))
      .catch(error => { pending = null; throw error });
    return pending;
  };

  const hasSession = () => { try { return ready && localStorage.getItem(SESSION) !== null } catch { return false } };

  // name, role and picture are for display only. People can edit them, so never use them to decide access
  const learnerOf = user => {
    const { name, role, avatar } = user?.user_metadata ?? {};
    return { name: typeof name === 'string' ? name.trim().slice(0, 60) : '', role: ROLES.includes(role) ? role : '', avatar: AVATARS.includes(avatar) ? avatar : '' };
  };
  const remember = user => {
    try {
      if (user) sessionStorage.setItem(LEARNER, JSON.stringify(learnerOf(user)));
      else sessionStorage.removeItem(LEARNER);
    } catch { /* storage is blocked: the note just leaves the reviewer out */ }
  };

  const signOut = async () => {
    const { error } = await (await client()).auth.signOut({ scope: 'local' });
    if (error) throw error;
    remember(null);
    // whoever uses this tab next must not find the last person's work
    try { ['dosecue_tab', 'dosecue_owner'].forEach(key => sessionStorage.removeItem(key)) } catch { /* nothing was stored */ }
  };

  return Object.freeze({ ready, ROLES, AVATARS, client, hasSession, learnerOf, remember, signOut });
})();
