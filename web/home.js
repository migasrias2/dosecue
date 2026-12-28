/* Home and Cases pages for app.html. app.html owns the case data; only the catalog's search and topic live here.
   A case is { id, title, about, topic, image, plan (has a draft), status, step (0-4), started, done } */
window.DoseCueHome = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ARROW = icon('M5 12h14M13 6l6 6-6 6'), PLUS = icon('M12 5v14M5 12h14'), GRID = icon('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z');
  const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
  const FLOW = [
    ['First priority', "Read the note, then write what you'd deal with first."],
    ['Reflection', 'Pause on a few prompts before you go through the list.'],
    ['Medications', 'Rate the risk and pick an action, one drug at a time.'],
    ['Compare', 'See your calls beside the automatic rules. Some cases have an AI draft too.'],
  ];

  const nextCard = next => next
    ? `<section class="next" id="h-next" aria-labelledby="h-next-t"><div><p>${next.started ? 'Pick up where you left off' : 'Start here'}</p><h2 id="h-next-t">${esc(next.title)}</h2><p>${esc(next.about)}${next.started ? `<br>${esc(next.status)}` : ''}</p>
       <a class="go-btn" href="#${esc(next.id)}">${next.started ? 'Continue case' : 'Start case'}<i>${ARROW}</i></a></div><img src="img/${next.image}.webp" alt="" width="720" height="470"></section>`
    : `<section class="next" id="h-next" aria-labelledby="h-next-t"><div><p>Every practice case has a finished note</p><h2 id="h-next-t">Try a patient of your own</h2><p>Write a made-up note and see what the rules flag.</p>
       <a class="go-btn" href="#new">New patient<i>${ARROW}</i></a></div><img src="img/missing.webp" alt="" width="720" height="470"></section>`;

  const home = ({ next, samples, own }) => {
    const started = samples.filter(c => c.started).length;
    return `<header class="v-head"><h1>Practice a medication review</h1><p>Fictional patients only. For training, not real care.</p></header>
    ${nextCard(next)}
    <div class="tiles"><a class="tile" href="#cases">${GRID}<span><b>Cases</b><span class="small">${count(samples.length, 'practice case')}, ${started} started${own.length ? `. ${count(own.length, 'patient')} of your own` : ''}</span></span>${ARROW}</a>
    <a class="tile" href="#new">${PLUS}<span><b>New patient</b><span class="small">Write or paste a made-up note</span></span>${ARROW}</a></div>
    <section class="v-sec" id="h-flow" aria-labelledby="h-flow-t"><h2 id="h-flow-t">How a practice case works</h2><ol class="flow">${FLOW.map(([t, d], i) => `<li><i aria-hidden="true">${i + 1}</i><b>${t}</b><span class="small">${d}</span></li>`).join('')}</ol></section>`;
  };

  const card = c => `<a class="ccard" href="#${esc(c.id)}"><img src="img/${c.image}.webp" alt="" width="720" height="470" loading="lazy"><div><h3>${esc(c.title)}</h3><p class="small">${esc(c.about)}${c.plan ? '<br>With an AI draft' : ''}</p>
    <div class="st"><span>${esc(c.status)}</span>${ARROW}</div>${c.step === null ? '' : `<div class="bars" aria-hidden="true">${FLOW.map((_, i) => `<i class="${i < c.step ? 'on' : ''}"></i>`).join('')}</div>`}</div></a>`;

  // the catalog keeps its search and topic while the learner moves around the app
  const PAGE = 24;
  let view = { topic: '', words: '', limit: PAGE };
  const matches = c => (!view.topic || c.topic === view.topic) && `${c.title} ${c.about} ${c.topic}`.toLowerCase().includes(view.words.trim().toLowerCase());

  const results = samples => {
    const found = samples.filter(matches), left = found.length - view.limit;
    return `<p class="small" id="c-count" role="status">${count(found.length, 'case')}</p>
    ${found.length ? `<div class="grid" id="c-grid">${found.slice(0, view.limit).map(card).join('')}</div>` : '<p>No case matches. Try another word or topic.</p>'}
    ${left > 0 ? `<button type="button" id="c-more">Show ${Math.min(left, PAGE)} more</button>` : ''}`;
  };

  const ownCases = own => `<section class="v-sec" aria-labelledby="c-own"><div class="v-row"><h2 id="c-own">Your made-up patients</h2><p class="small">Kept in this tab only. Gone when you close it.</p></div>
    <div class="grid">${own.map(card).join('')}<a class="ccard add" href="#new"><div>${PLUS}<h3>New patient</h3><p class="small">Write or paste a made-up note. The rules check it in this browser or on your own server.</p></div></a></div></section>`;

  const drawCases = (box, { samples, own }) => {
    const topics = [...new Set(samples.map(c => c.topic))].sort();
    box.innerHTML = `<header class="v-head"><h1>Cases</h1><p>Every patient here is fictional. No doctor or pharmacist has checked the cases yet.</p></header>
    ${own.length ? ownCases(own) : ''}
    <section class="v-sec" aria-labelledby="c-t"><h2 id="c-t">Practice cases</h2>
      <div id="c-tools"><input type="search" id="c-find" placeholder="Search cases" aria-label="Search cases" value="${esc(view.words)}">
      <div class="c-topics" role="group" aria-label="Topic">${['', ...topics].map(t => `<button type="button" data-topic="${esc(t)}" aria-pressed="${t === view.topic}">${esc(t || 'All')}</button>`).join('')}</div></div>
      <div class="v-sec" id="c-found">${results(samples)}</div></section>
    ${own.length ? '' : ownCases(own)}`;
    const found = box.querySelector('#c-found');
    const change = next => { view = { ...view, ...next }; found.innerHTML = results(samples) };
    box.querySelector('#c-find').oninput = e => change({ words: e.target.value, limit: PAGE });
    box.querySelector('.c-topics').onclick = e => {
      const b = e.target.closest('[data-topic]'); if (!b) return;
      change({ topic: b.dataset.topic, limit: PAGE });
      box.querySelectorAll('[data-topic]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    };
    found.onclick = e => {
      if (!e.target.closest('#c-more')) return;
      const from = view.limit; change({ limit: from + PAGE });
      found.querySelectorAll('.ccard')[from]?.focus({ preventScroll: true });
    };
  };

  return Object.freeze({ home, drawCases });
})();
