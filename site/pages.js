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

// The app pages: real data from data/apps.js
if (typeof appsData !== 'undefined') {
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));

  // The descendants of hurną, two levels open
  const fam = document.getElementById('fam');
  if (fam) {
    const word = ([lang, term, roman]) => { const f = document.createDocumentFragment(), b = el('b', term); if (/[\u16a0-\u16ff]/.test(term)) b.className = 'r'; else if (/[\u{10330}-\u{1034f}]/u.test(term)) b.className = 'g'; f.append(el('small', lang), b); if (roman) f.append(el('i', roman)); return f; };
    const list = (nodes, depth) => {
      const ul = el('ul');
      for (const n of nodes) {
        const li = el('li');
        if (n[3].length) { const d = el('details'), s = el('summary'); s.append(word(n), el('em', n[3].length === 1 ? '1 word below' : n[3].length + ' words below')); d.open = depth < 1; d.append(s, list(n[3], depth + 1)); li.append(d); }
        else { const p = el('div', '', 'leaf'); p.append(word(n)); li.append(p); }
        ul.append(li);
      }
      return ul;
    };
    fam.replaceChildren(list(appsData.tree, 0));
  }

  // An English meaning, its Old Norse word and the runes in three rows
  const asks = document.getElementById('asks');
  if (asks) {
    const names = ['Long-branch', 'Short-twig', 'Medieval runes'], rows = document.getElementById('rows'), hit = document.getElementById('hit');
    const show = (w, b, first) => {
      press(buttons, b);
      hit.replaceChildren(el('i', w.word), ' “' + w.gloss + '”');
      rows.replaceChildren(...w.runes.map(([runes, letters], i) => { const li = el('li'); li.append(el('span', names[i], 'lang'), el('span', runes, 'r'), el('i', letters)); return li; }));
      if (!first) film.carve(w.runes[0][0], 'norse');
    };
    const buttons = appsData.norse.map(w => { const b = el('button', w.ask); b.type = 'button'; b.addEventListener('click', () => show(w, b)); asks.append(b); return b; });
    show(appsData.norse[0], buttons[0], true);
  }

  // A rune of the Younger Futhark and its verse in the Icelandic Rune Poem
  const pick = document.getElementById('runepick');
  if (pick) {
    const name = document.getElementById('runename'), text = document.getElementById('runetext'), en = document.getElementById('runeen'), src = document.getElementById('runesrc');
    const show = (r, i, b, first) => {
      press(buttons, b);
      name.replaceChildren(r.name, el('small', r.means));
      text.replaceChildren(el('i', r.text)); en.textContent = '“' + r.en + '”';
      src.textContent = 'Icelandic Rune Poem, stanza ' + (i + 1) + ', in normalised spelling. Translation by Wurda.' + (r.unsure ? ' The translation of this verse is uncertain.' : '') + (r.disputed ? ' Scholars dispute the meaning of this name.' : '');
      if (!first) film.carve(r.rune, 'pick');
    };
    const buttons = appsData.runes.map((r, i) => { const b = el('button', r.rune, 'r'); b.type = 'button'; b.setAttribute('aria-label', r.name); b.addEventListener('click', () => show(r, i, b)); pick.append(b); return b; });
    show(appsData.runes[0], 0, buttons[0], true);
  }
}

// An open menu closes after a choice, a tap beside it or the Escape key
const menus = [...document.querySelectorAll('nav details')];
addEventListener('click', e => menus.forEach(m => { if (m.open && (!m.contains(e.target) || e.target.closest('a'))) m.open = false; }));
addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } }); });
}
