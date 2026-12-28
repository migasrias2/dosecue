/* The guide for app.html. Tips point at the real controls and appear the first time each screen opens,
   so it follows the learner through a case. It never fills anything in or reveals flags early.
   app.html sends "dosecue:screen" whenever the screen changes. */
{
const KEY = 'dosecue_tutorial';
// each tip: what it points at, a heading, the text, and (last one only) a button that moves on
const TIPS = {
  home: [
    { at: '#nav', title: 'Find your way around', text: 'Home shows your next step. Cases holds every practice patient. New patient checks a made-up note of your own.' },
    { at: '#h-next', title: 'This is your next case', text: 'Open it and the tutorial carries on there, one screen at a time.', go: 'Open the case', act: () => document.querySelector('#h-next .go-btn').click() },
  ],
  cases: [{ at: '#c-tools', title: 'Find a case', text: 'Search, or pick a topic. The bar on each card has four parts, one for each step.', focus: '#c-grid a' }],
  new: [
    { at: '#ask', title: 'Write a made-up patient', text: "Never a real one. Include age, weight, kidney labs, and drugs with doses. The dots light up as they're found.", focus: '#new' },
    { at: '#tries', title: 'Or start from an example', text: 'These fill the box for you. Press Check to see the rules. It opens on the dashboard, with the flags showing.', focus: '#new' },
  ],
  'practice-0': [
    { at: '.p-steps', title: 'Every case has four steps', text: 'This row shows where you are. The safety flags stay hidden until step 4, so the thinking is yours. Opening Dashboard shows them early.' },
    { at: '.p-note', title: 'Read the note', text: "It's messy on purpose. Look for typos, brand names, and anything that's missing." },
    { at: '.p-ask', title: 'Write your first priority', text: "What would you deal with first? A few words will do. Then press Continue and I'll show you the next screen.", go: 'Start writing', focus: '#pr-priority' },
  ],
  'practice-1': [{ at: '.p-prompts', title: 'Pause before the list', text: "There's nothing to fill in here. Think these through, then press Review medications.", focus: '[data-pr=to-meds]' }],
  'practice-2': [
    { at: '.p-grp', upTo: '.p-grp + .p-grp', title: 'Judge one drug at a time', text: 'How risky is it for this patient, and what would you do about it? Pick one of each. Press again to clear it.' },
    { at: '.p-grp:has(#pr-note)', title: 'Say why', text: "It's optional, but you'll see your reasoning again in Compare." },
    { at: '.p-case-toggle', title: 'Need the note again?', text: 'Open it here at any point.' },
    { at: '.p-mednav', title: 'Move through the list', text: 'Lime numbers are drugs you have answered. On the last one, the main button changes to Compare.', focus: '#practice [data-risk]' },
  ],
  'practice-3': [
    { at: '.honest', title: "This isn't an answer key", text: 'The rules can be wrong or miss things, and so can the AI draft on cases that have one. Neither is clinically validated.' },
    { at: '.cmp-cols', title: 'Your call, and theirs', text: 'Yours is the white box. The grey box has what the rules flagged, and the draft if there is one.' },
    { at: '.cmp-acts', title: 'Choose what goes in your note', text: "Keep the drug as it is, or write your own plan in the dashboard. If there's a draft, you can use its line." },
    { at: '.p-bar', title: 'Then finish the note', text: 'Go to the dashboard to decide every line, or open the note to see what is left.', focus: '.p-bar .lime' },
  ],
  review: [
    { at: '#hero', title: 'The case at a glance', text: 'How many drugs the rules call high risk, the kidney function, and what to check before you accept anything.' },
    { at: '#medsec', title: 'Decide line by line', text: 'Pick a drug, read why it was flagged, then accept the draft, edit it or reject it.' },
    { at: '#tabs', title: 'Switch views here', text: 'Practice is the four steps, Dashboard has the flags, and Note is what you end up with.', focus: '#tabs [aria-pressed=true]' },
  ],
  note: [
    { at: '#n-empty', title: 'The note is locked for now', text: "It opens once you've compared, so the flags don't give the case away.", focus: '#n-empty button' },
    { at: '#n-review', title: 'Everything you decided', text: 'Edit takes you back to that drug on the dashboard.' },
    { at: '#n-copy', title: 'Copy it when it is complete', text: 'The button unlocks once every line has a decision. It is a practice note, never for a real chart.', focus: '#n-review button' },
  ],
};
const NAMES = { home: 'Home', cases: 'Cases', new: 'New patient', 'practice-0': 'Step 1, First priority', 'practice-1': 'Step 2, Reflection', 'practice-2': 'Step 3, Medications', 'practice-3': 'Step 4, Compare', review: 'Dashboard', note: 'Note' };

const style = document.createElement('style');
style.textContent = `
#tour-ring{position:fixed;left:0;top:0;z-index:50;pointer-events:none;box-shadow:0 0 0 2px #dff500,0 0 0 200vmax #0a0a0ac7;opacity:0;transition:opacity .24s ease}
#tour{position:fixed;z-index:60;display:flex;flex-direction:column;width:min(360px,calc(100vw - 24px));padding:22px;border-radius:26px;overflow:hidden;background:#1c1c1c;color:#fff;box-shadow:0 0 0 1px #ffffff24,0 30px 60px -20px #000;opacity:0;transition:opacity .24s ease}
#tour[hidden]{display:none}#tour.on,#tour-ring.on{opacity:1}#tour>*{flex:none}
#tour .t-k{font-size:13.5px;color:#b9b9b9}#tour h2{margin:8px 0 8px;font-size:24px;font-weight:500;outline:none}#tour .t-x{color:#e2e2e2;line-height:1.5}
#tour .t-f{display:flex;align-items:center;gap:8px;margin-top:auto;padding-top:18px}#tour button{box-shadow:none;text-shadow:none;background:none;color:#fff;font-weight:500;transform:none}
#tour #t-skip{margin-right:auto;padding:8px 0;border-radius:6px;font-weight:400;text-decoration:underline;text-underline-offset:4px}#tour #t-back{padding:8px 14px}#tour #t-back:hover{background:#ffffff1c}
#tour #t-next{background:#dff500;color:#000;padding:8px 20px}#tour #t-next:hover{background:#ecff3d}#tour button:focus-visible{outline:3px solid #8fb0ff;outline-offset:2px}
@media(max-width:1079px){#tour{left:12px!important;right:12px;top:auto!important;bottom:calc(92px + env(safe-area-inset-bottom));width:auto;max-width:520px;margin:auto;padding:18px}#tour h2{font-size:22px;margin:4px 0 6px}#tour .t-f{padding-top:12px}body.touring main{padding-bottom:380px}}`;
document.head.append(style);

const ring = Object.assign(document.createElement('div'), { id: 'tour-ring', hidden: true });
const box = Object.assign(document.createElement('section'), { id: 'tour', hidden: true });
box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 't-t'); box.setAttribute('aria-describedby', 't-x');
box.innerHTML = '<p class="t-k" id="t-k"></p><h2 id="t-t" tabindex="-1"></h2><p class="t-x" id="t-x"></p><div class="t-f"><button type="button" id="t-skip">Skip tutorial</button><button type="button" id="t-back">Back</button><button type="button" id="t-next"></button></div>';
document.body.append(ring, box);

const $ = id => document.getElementById(id);
// { off: true } once skipped, otherwise the screens already explained
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return memory } };
let memory = {};
const keep = value => { memory = value; try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* storage is blocked: remembered until the page closes */ } };
const write = value => { keep(value); dispatchEvent(new CustomEvent('dosecue:tutorial', { detail: value })) };

let screen = '', tips = [], at = 0, target = null, frame = 0, timer = 0, on = false, side = '', move = null, drawn = null;
const visible = el => el && el.getClientRects().length > 0;
const find = selector => [...document.querySelectorAll(selector)].find(visible) || null;
// the box to frame: the target, stretched to a second element when the tip covers both
const area = () => {
  const a = target.getBoundingClientRect(), end = tips[at].upTo && find(tips[at].upTo)?.getBoundingClientRect();
  return end ? new DOMRect(a.left, a.top, a.width, end.bottom - a.top) : a;
};
const small = () => innerWidth < 1080;

const PAD = 8, GAP = 22, TIME = 460;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
const mix = (a, b, k) => Object.fromEntries(Object.keys(b).map(key => [key, a[key] + (b[key] - a[key]) * k]));

// where the highlight belongs once the page has scrolled by `shift` more pixels
const ringAt = shift => {
  const t = area(), round = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0, h = t.height + PAD * 2;
  return { x: t.left - PAD, y: t.top - PAD - shift, w: t.width + PAD * 2, h, r: Math.min(h / 2, Math.max(18, round + PAD)) };
};
// the side is picked once per tip, so the card never hops around while someone scrolls
const pickSide = (ring, w, h) => innerWidth - ring.x - ring.w > w + GAP + 16 ? 'right'
  : innerHeight - ring.y - ring.h > h + GAP + 16 ? 'below'
  : ring.y > h + GAP + 16 ? 'above'
  : ring.x > w + GAP + 16 ? 'left' : 'corner';
const cardAt = (ring, w, h) => {
  const x = { right: ring.x + ring.w + GAP, left: ring.x - w - GAP, corner: innerWidth - w - 24 }[side] ?? ring.x + PAD;
  const y = { below: ring.y + ring.h + GAP, above: ring.y - h - GAP, corner: innerHeight - h - 24 }[side] ?? ring.y + PAD;
  return { x: Math.min(innerWidth - w - 16, Math.max(16, x)), y: Math.min(innerHeight - h - 16, Math.max(16, y)) };
};
const paint = ({ ring: g, card, height }) => {
  Object.assign(ring.style, { transform: `translate(${g.x}px,${g.y}px)`, width: `${g.w}px`, height: `${g.h}px`, borderRadius: `${g.r}px` });
  if (!small()) Object.assign(box.style, { left: `${card.x}px`, top: `${card.y}px` });
  box.style.height = height === null ? '' : `${height}px`;
};

// one clock moves the page, the highlight and the card, so they arrive together. Afterwards they follow the page
const tick = now => {
  if (!on) return;
  if (!visible(target)) { target = find(tips[at].at); if (!target) return close() }
  const m = move, k = m ? ease(Math.min(1, Math.max(0, (now - m.start) / m.time))) : 1;
  if (m?.scroll) scrollTo({ top: m.fromY + (m.toY - m.fromY) * k, behavior: 'instant' });
  const height = m ? m.height : box.offsetHeight, end = ringAt(m?.scroll ? m.toY - scrollY : 0), card = cardAt(end, box.offsetWidth, height);
  drawn = m && k < 1 ? { ring: mix(m.from.ring, end, k), card: mix(m.from.card, card, k), height: m.from.height + (height - m.from.height) * k } : { ring: end, card, height: null };
  paint(drawn);
  if (k === 1) move = null;
  frame = requestAnimationFrame(tick);
};
const close = () => {
  cancelAnimationFrame(frame); clearTimeout(timer);
  if (!on) return;
  on = false; move = drawn = null; box.inert = true;
  box.classList.remove('on'); ring.classList.remove('on'); document.body.classList.remove('touring');
  timer = setTimeout(() => { box.hidden = ring.hidden = true }, calm.matches ? 0 : 240);
};
// if the learner scrolls during a move, let them
for (const name of ['wheel', 'touchmove']) addEventListener(name, () => { if (move) move.scroll = false }, { passive: true });

const show = n => {
  at = n; const tip = tips[n], last = n === tips.length - 1, fresh = !on;
  target = find(tip.at); if (!target) return close();
  const before = fresh ? 0 : box.offsetHeight;
  $('t-k').textContent = `${NAMES[screen]}${tips.length > 1 ? ` · ${n + 1} of ${tips.length}` : ''}`;
  $('t-t').textContent = tip.title; $('t-x').textContent = tip.text;
  $('t-back').hidden = n === 0; $('t-next').textContent = last ? tip.go || 'Got it' : 'Next';
  clearTimeout(timer); on = true; box.inert = false; box.hidden = ring.hidden = false; box.style.height = '';
  document.body.classList.add('touring');
  const height = box.offsetHeight, rect = area(), beside = innerWidth - rect.right > box.offsetWidth + GAP + 24, both = rect.height + height + GAP + PAD * 2 + 32,
    room = small() ? innerHeight - height - 110 : !beside && both < innerHeight ? innerHeight - height - GAP - PAD : innerHeight, limit = document.documentElement.scrollHeight - innerHeight;
  const toY = target.closest('#nav,aside') ? scrollY : Math.min(limit, Math.max(0, scrollY + rect.top - Math.max(24, (room - rect.height) / 2)));
  const end = ringAt(toY - scrollY); side = pickSide(end, box.offsetWidth, height);
  const card = cardAt(end, box.offsetWidth, height);
  // the first tip eases in from slightly outside its target, later ones glide from the tip before
  const from = drawn && !fresh ? { ...drawn, height: before } : { ring: { x: end.x - 14, y: end.y - 14, w: end.w + 28, h: end.h + 28, r: end.r + 14 }, card: { x: card.x, y: card.y + 12 }, height };
  move = { from, height, fromY: scrollY, toY, scroll: toY !== scrollY, start: performance.now(), time: calm.matches ? 1 : TIME };
  cancelAnimationFrame(frame); paint(from); tick(performance.now());
  if (!calm.matches && !fresh) for (const id of ['t-k', 't-t', 't-x']) $(id).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 120, fill: 'backwards', easing: 'ease-out' });
  box.classList.add('on'); ring.classList.add('on');
  $('t-t').focus({ preventScroll: true });
};
const done = () => {
  const tip = tips[at]; if (!on) return; write({ ...read(), [screen]: 1 }); close();
  if (tip.act) return tip.act();
  const to = tip.focus && find(tip.focus); to?.focus({ preventScroll: true });
};
const skip = () => { write({ off: true }); close(); const h = find('main h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) } };
const begin = () => { tips = (TIPS[screen] || []).filter(t => find(t.at)); if (tips.length) show(0) };

$('t-next').onclick = () => at === tips.length - 1 ? done() : show(at + 1);
$('t-back').onclick = () => show(at - 1);
$('t-skip').onclick = skip;
addEventListener('keydown', e => { if (e.key === 'Escape' && on) { e.preventDefault(); e.stopPropagation(); skip() } }, true);
$('tour-open').onclick = () => { close(); write({}); if (TIPS[screen]) begin(); else location.hash = 'home' };

// wait for the screen's entrance animation, then explain it if it is new to this browser
const arrive = name => {
  if (on && !read().off) write({ ...read(), [screen]: 1 }); // moving on counts as having seen it
  close(); screen = name; if (!window.DoseCueSync.isSettled()) return; const seen = read(); if (!seen.off && !seen[name]) timer = setTimeout(() => { box.hidden = ring.hidden = true; begin() }, name === 'review' || name === 'note' ? 800 : 450);
};
addEventListener('dosecue:screen', e => arrive(e.detail));
// signed in: the account knows which tips were seen, on any device. Wait for it before showing one
window.DoseCueTutorial = read;
addEventListener('dosecue:tutorial-load', e => { keep(e.detail); if (on && (e.detail.off || e.detail[screen])) close() });
addEventListener('dosecue:settled', () => arrive(window.DoseCueScreen));
if (window.DoseCueScreen) arrive(window.DoseCueScreen);
}
