// Shared by the pages for the engine, the apps and the command line.
{
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const text = b.dataset.copy || b.closest('.run').querySelector('code').textContent, was = b.textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { const code = b.closest('.run')?.querySelector('code'); if (code) getSelection().selectAllChildren(code); b.textContent = code ? 'Selected' : 'Not copied'; }
  setTimeout(() => b.textContent = was, 1800);
});

// A row of phones, moved with buttons
const row = document.getElementById('phones');
if (row) for (const b of document.querySelectorAll('[data-move]')) b.addEventListener('click', () =>
  row.scrollBy({left: b.dataset.move * (row.children[1].offsetLeft - row.children[0].offsetLeft), behavior: calm ? 'auto' : 'smooth'}));

// The terminal: it types a command, prints the real answer and the stone takes its runes
const tty = document.getElementById('tty');
if (tty) {
  const runs = [...document.querySelectorAll('#runs template')], chips = document.getElementById('ttychips');
  let turn = 0, auto = true;
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  const seen = () => !document.hidden && tty.getBoundingClientRect().bottom > 0;
  async function play(i) {
    const me = ++turn, t = runs[i], cmd = document.createElement('b');
    buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    cmd.className = 'on'; cmd.textContent = '$ '; tty.replaceChildren(cmd);
    for (const ch of t.dataset.cmd) { await wait(ch === ' ' ? 90 : 42); if (me !== turn) return; cmd.textContent += ch; }
    await wait(260); if (me !== turn) return;
    cmd.className = ''; tty.append('\n', t.content.cloneNode(true));
    film.carve(t.dataset.runes, 'shell');
    if (!auto || calm) return;
    do { await wait(7000); if (me !== turn) return; } while (!seen());
    play((i + 1) % runs.length);
  }
  const buttons = runs.map((t, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t.dataset.name;
    b.addEventListener('click', () => { auto = false; play(i); }); chips.append(b); return b;
  });
  play(0);
}

// An open menu closes after a choice, a tap beside it or the Escape key
const menus = [...document.querySelectorAll('nav details')];
addEventListener('click', e => menus.forEach(m => { if (m.open && (!m.contains(e.target) || e.target.closest('a'))) m.open = false; }));
addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } }); });
}
