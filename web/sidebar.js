/* Collapses the sidebar to a strip of icons, on wide screens. Loaded right after it, so it never flashes open. */
{
const KEY = 'dosecue_sidebar', root = document.documentElement, button = document.getElementById('side-toggle');
const set = closed => {
  root.classList.toggle('side-closed', closed);
  const label = closed ? 'Show sidebar' : 'Collapse sidebar';
  button.setAttribute('aria-expanded', String(!closed)); button.setAttribute('aria-label', label); button.title = label;
  // icons need a name on hover once their words are hidden
  document.querySelectorAll('#nav [data-nav],#tour-open').forEach(x => { if (closed) x.title = x.textContent.trim(); else x.removeAttribute('title') });
};
let closed = false;
try { closed = localStorage.getItem(KEY) === 'closed' } catch { /* storage is blocked: it starts open */ }
set(closed);
button.onclick = () => { closed = !closed; set(closed); try { localStorage.setItem(KEY, closed ? 'closed' : 'open') } catch { /* it just starts open next time */ } };
}
