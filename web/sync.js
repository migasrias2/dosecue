/* Saves progress on the built-in cases to the signed-in person's account, and brings it back.
   app.html hands over the cases through window.DoseCueCases; profile.js says who is signed in.
   Patients people add, and built-in cases whose note was edited, never leave this tab. */
window.DoseCueSync = (() => {
  const A = window.DoseCueAuth, Cases = window.DoseCueCases;
  // the account this tab's work belongs to, so the next person never inherits it
  const OWNER = 'dosecue_owner', PAUSE = 700, RETRY = 15000, STALE = 30000;
  let user = null, guest = false, pulled = false, late = false, settled = !A?.hasSession(), lastPull = 0;
  let pause = 0, retry = 0, queue = Promise.resolve();
  const known = new Map(); // case id -> what it looked like when last checked

  const pack = c => ({ view: c.view, sel: c.sel, dec: c.dec, practice: c.practice });
  const look = c => JSON.stringify(pack(c));
  // taken as the page opens, so anything typed before the account answers still counts as a change
  for (const c of Cases.all()) if (c.edited) known.set(c.id, look(c));

  const owner = () => { try { return sessionStorage.getItem(OWNER) } catch { return null } };
  const setOwner = id => { try { if (id) sessionStorage.setItem(OWNER, id); else sessionStorage.removeItem(OWNER) } catch { /* storage is blocked, so nothing is left behind either */ } };
  const notice = Object.assign(document.createElement('p'), { id: 'sync', hidden: true });
  notice.setAttribute('role', 'status'); document.body.append(notice);
  const warn = on => { notice.hidden = !on; notice.textContent = on ? "Can't reach your account. Your answers are kept in this tab, and we'll keep trying." : '' };

  // saved answers come from the network: keep only the shapes the app knows
  const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max ? n : 0;
  const texts = x => Object.fromEntries(Object.entries(isObject(x) ? x : {}).filter(([, v]) => typeof v === 'string'));
  const clean = s => {
    const p = isObject(s?.practice) ? s.practice : {};
    const dec = Object.entries(isObject(s?.dec) ? s.dec : {}).filter(([, d]) => ['accept', 'reject', 'change'].includes(d?.k)).map(([k, d]) => [k, { k: d.k, t: typeof d.t === 'string' ? d.t : '' }]);
    return {
      view: ['practice', 'review', 'note'].includes(s?.view) ? s.view : 'practice', sel: whole(s?.sel, 200), dec: Object.fromEntries(dec),
      practice: { stage: whole(p.stage, 3), priority: typeof p.priority === 'string' ? p.priority : '', risks: texts(p.risks), actions: texts(p.actions), notes: texts(p.notes), revealed: p.revealed === true, sel: whole(p.sel, 200), noteOpen: p.noteOpen === true },
      edited: Number.isFinite(s?.edited) ? s.edited : 0,
    };
  };

  // give every case that changed since the last look a new time
  const stamp = () => {
    for (const c of Cases.all()) {
      const now = look(c);
      if (known.get(c.id) === now || (!known.has(c.id) && !Cases.started(c.id))) continue;
      c.edited = Math.max(Date.now(), (c.edited || 0) + 1); known.set(c.id, now);
    }
  };
  const unsaved = () => Cases.all().filter(c => (c.edited || 0) > (c.sent || 0));
  const again = () => { clearTimeout(retry); retry = setTimeout(() => (pulled ? flush() : pull()), RETRY) };

  const send = async () => {
    if (!user) return true;
    stamp();
    const list = unsaved().map(c => ({ c, edited: c.edited })), id = user.id;
    if (!list.length) return true;
    if (!pulled) return false;
    try {
      const { error } = await (await A.client()).from('case_progress')
        .upsert(list.map(({ c, edited }) => ({ user_id: id, case_id: c.id, state: { ...pack(c), edited } })), { onConflict: 'user_id,case_id' });
      if (error) throw error;
      list.forEach(({ c, edited }) => { c.sent = edited });
      if (user?.id === id) warn(false);
      return true;
    } catch { if (user?.id === id) { warn(true); again() } return false }
  };
  const inTurn = job => { const run = queue.then(job); queue = run.catch(() => {}); return run };
  const flush = () => inTurn(send);

  // which copy wins: normally the newer one. Work from before signing in never replaces the account's
  const merge = rows => {
    let changed = false; const saved = new Set();
    for (const row of rows) {
      const theirs = clean(row.state), mine = Cases.get(row.case_id); saved.add(row.case_id);
      if (!Cases.known(row.case_id) || (mine && !mine.saved)) continue;
      const mayWin = mine?.edited && (mine.sent || (late && !guest));
      if (mine && mine.edited === theirs.edited) { mine.sent = theirs.edited; continue }
      if (mayWin && mine.edited > theirs.edited) continue;
      const next = Cases.put(row.case_id, { ...theirs, sent: theirs.edited }); known.set(next.id, look(next)); changed = true;
    }
    // saved before but gone from the account: it was cleared on another device
    for (const c of Cases.all()) if (c.sent && !saved.has(c.id) && c.edited <= c.sent) { Cases.drop(c.id); known.delete(c.id); changed = true }
    if (changed) Cases.redraw();
  };
  const settle = () => { if (settled) return; settled = true; dispatchEvent(new Event('dosecue:settled')) };
  const pull = () => inTurn(async () => {
    if (!user) return;
    const id = user.id; lastPull = Date.now();
    try {
      const { data, error } = await (await A.client()).from('case_progress').select('case_id,state').eq('user_id', id);
      if (error) throw error;
      if (user?.id !== id) return;
      stamp(); merge(data); pulled = true; guest = false; warn(false);
    } catch { if (user?.id === id) { late = true; warn(true); again() } }
    settle();
    if (pulled) await send();
  });

  const reset = () => { clearTimeout(pause); clearTimeout(retry); user = null; pulled = late = guest = false; warn(false) };
  const wipe = () => { dispatchEvent(new Event('dosecue:clear')); known.clear() };
  // row: the person's profile, or null when it could not be read
  const start = (next, row) => {
    const before = owner();
    if (before && before !== next.id) wipe();
    reset(); guest = before !== next.id; user = next; setOwner(next.id);
    if (row?.tutorial) dispatchEvent(new CustomEvent('dosecue:tutorial-load', { detail: row.tutorial }));
    else if (row) window.DoseCueTutorial && saveTutorial(window.DoseCueTutorial());
    return pull();
  };
  const stop = () => { const had = owner() || user; reset(); setOwner(null); if (had) { wipe(); Cases.leave() } settle() };
  const clear = () => inTurn(async () => {
    if (user) {
      const { error } = await (await A.client()).from('case_progress').delete().eq('user_id', user.id);
      if (error) throw error;
    }
    wipe();
  });
  // tips are a nicety: if this fails they are still remembered in this browser
  const saveTutorial = async value => {
    if (!user) return;
    try { await (await A.client()).from('profiles').update({ tutorial: value }).eq('id', user.id) } catch { /* see above */ }
  };

  const soon = () => { if (!user) return; clearTimeout(pause); pause = setTimeout(flush, PAUSE) };
  for (const name of ['click', 'input', 'keyup']) document.addEventListener(name, soon);
  addEventListener('hashchange', soon);
  addEventListener('dosecue:tutorial', e => saveTutorial(e.detail));
  addEventListener('online', () => { if (user) (pulled ? flush : pull)() });
  addEventListener('dosecue:saving', () => { if (user || owner()) stamp() }); // app.html is about to store the tab
  document.addEventListener('visibilitychange', () => {
    if (!user) return;
    if (document.visibilityState === 'hidden') flush(); else if (Date.now() - lastPull > STALE) pull();
  });
  setTimeout(settle, 4000); // the tutorial waits for the account, but not for long

  return Object.freeze({ start, stop, flush, clear, isSettled: () => settled });
})();
