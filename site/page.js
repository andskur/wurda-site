// Word lookup, the field of dots, the tree lines and the copy button.
{
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const link = id => 'https://app.wurda.net/entry/' + encodeURIComponent('gem-pro/' + id);
// Source Serif 4 has no ready-made ǫ, so show it as o plus a combining hook.
const show = s => s.normalize('NFC').replace(/[ǫǭǪǬ]/g, c => c.normalize('NFD'));
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f*]/g, '').toLowerCase().replace(/þ/g, 'th').replace(/ð/g, 'd');
const star = w => (w[5] ? '' : '*') + show(w[1]);

const words = fetch('data/words.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

// Lookup
function search(list, q) {
  const raw = q.trim().toLowerCase(), p = plain(q.trim());
  if (!raw) return [];
  const hits = [];
  for (const w of list) {
    if (/^-|-$/.test(w[1])) continue;
    const parts = w[2].toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map(s => s.trim().replace(/^(to|an?|the) /, ''));
    const lem = plain(w[1]), i = parts.indexOf(raw.replace(/^to /, ''));
    let s = 0;
    if (lem === p) s = 100;
    else if (i > -1) s = 90 - i * 6;
    else if (p.length > 2 && lem.startsWith(p)) s = 40;
    else if (raw.length > 2 && parts.some(x => x.split(/[^\p{L}]+/u).includes(raw))) s = 30;
    // A word that still looks like the English one comes first: hand, *handuz
    const key = plain(raw); let k = 0; while (k < key.length && key[k] === lem[k]) k++;
    if (s) hits.push([s + k * 3 + w[5] * 2 + (/^\p{Lu}/u.test(w[1]) ? -8 : 0) - w[1].length * .05, w]);
  }
  return hits.sort((a, b) => b[0] - a[0]).map(h => h[1]);
}
function pick(w, rest) {
  film.carve(w[3]);
  const hit = $('hit'), src = $('hitsrc'), more = $('more');
  hit.replaceChildren(el('i', star(w)), ' “' + w[2] + '”');
  const a = el('a', 'Open the full entry'); a.href = link(w[0]);
  src.replaceChildren(el('span', w[3], 'r'), ` ${w[4]}, Elder Futhark, ${w[6] ? 'attested' : 'reconstructed'} spelling. The word is ${w[5] ? 'attested' : 'reconstructed'}. `, a);
  more.replaceChildren();
  const others = rest.filter(x => x !== w).slice(0, 4);
  if (others.length) more.append('Also');
  for (const o of others) { const b = el('button', star(o)); b.type = 'button'; b.title = o[2]; b.onclick = () => pick(o, rest); more.append(b); }
}
async function find(q) {
  try {
    const got = search(await words, q);
    if (got.length) return pick(got[0], got);
    $('hit').textContent = 'No word for that yet';
    $('hitsrc').textContent = 'Try a plain, old thing: a tool, an animal, the weather, the family.';
    $('more').replaceChildren();
  } catch { $('hit').textContent = 'The word list did not load'; $('hitsrc').textContent = 'Reload the page, or open the dictionary at app.wurda.net.'; $('more').replaceChildren(); }
}
$('find').addEventListener('submit', e => { e.preventDefault(); find($('q').value); });
for (const c of ['raven', 'fire', 'sea', 'friend', 'gold', 'winter', 'sister', 'stone']) {
  const b = el('button', c); b.type = 'button'; b.onclick = () => { $('q').value = c; find(c); }; $('chips').append(b);
}

// Dots
words.then(list => {
  const cv = $('dots'), info = $('dotinfo'), carved = list.filter(w => w[5]);
  const tip = $('dottip'), go = $('dotlink'), base = document.createElement('canvas'), ctx = cv.getContext('2d');
  let cols = 0, step = 0, on = -1, dpr = 1;
  const dot = (x, i, r, c) => { x.fillStyle = c; x.beginPath(); x.arc((i % cols + .5) * step, (Math.floor(i / cols) + .5) * step, r, 0, 7); x.fill(); };
  const paint = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(base, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (on > -1) dot(ctx, on, step * .62, '#1e1d1a');
  };
  // The dots themselves are drawn once per size, so following the mouse stays cheap.
  const draw = () => {
    const W = cv.clientWidth; if (!W) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    cols = Math.max(62, Math.round(Math.sqrt(list.length * (W > 700 ? 2.9 : .85)))); step = W / cols;
    const H = Math.ceil(list.length / cols) * step; cv.style.height = H + 'px';
    cv.width = base.width = W * dpr; cv.height = base.height = H * dpr;
    const x = base.getContext('2d'); x.scale(dpr, dpr);
    list.forEach((w, i) => { if (!w[5]) dot(x, i, step * .2, '#b9b2a4'); });
    list.forEach((w, i) => { if (w[5]) dot(x, i, step * .5, '#9a3324'); });
    paint();
  };
  const about = w => [el('i', star(w)), ' ', el('span', w[3], 'r'), ` ${w[4]}, ${w[2].length > 60 ? w[2].split(';')[0] : w[2]}. `, w[5] ? 'Attested. ' : 'Reconstructed. '];
  const clamp = (v, hi) => Math.min(hi, Math.max(0, v));
  const at = e => {
    const b = cv.getBoundingClientRect(), cx = (e.clientX - b.left) / step - .5, cy = (e.clientY - b.top) / step - .5;
    let near = -1, d = 9; // a red dot nearby wins, since those are what people aim for
    list.forEach((w, i) => { if (!w[5]) return; const q = Math.hypot(i % cols - cx, Math.floor(i / cols) - cy); if (q < d) { d = q; near = i; } });
    return d < 1.1 ? near : Math.min(list.length - 1, clamp(Math.round(cx), cols - 1) + Math.max(0, Math.round(cy)) * cols);
  };
  const off = () => { tip.hidden = true; if (on > -1) { on = -1; paint(); } };
  const label = i => {
    on = i; paint(); go.href = link(list[i][0]); tip.replaceChildren(...about(list[i])); tip.hidden = false;
    const x = cv.offsetLeft + (i % cols + .5) * step, y = cv.offsetTop + (Math.floor(i / cols) + .5) * step;
    tip.style.transform = `translate(${Math.round(clamp(x - tip.offsetWidth / 2, cv.offsetLeft + cv.clientWidth - tip.offsetWidth))}px,${Math.round(y - tip.offsetHeight - 14)}px)`;
  };
  // Older Safari versions send clicks without a pointer type, so remember the last one seen.
  const touch = matchMedia('(hover: none)').matches;
  let kind = touch ? 'touch' : 'mouse';
  const seen = e => { if (e.pointerType) kind = e.pointerType; };
  // A mouse gets a label next to the dot, and a click follows the link around the field.
  const move = e => { seen(e); if (kind !== 'mouse') return; const i = at(e); if (i !== on || tip.hidden) label(i); };
  for (const t of ['pointerdown', 'pointermove', 'mousemove']) cv.addEventListener(t, move);
  cv.addEventListener('mouseleave', () => { if (kind === 'mouse') off(); });
  // A tap is less exact, so it shows the word below with a link to open it.
  cv.addEventListener('click', e => {
    seen(e); if (kind === 'mouse') return;
    e.preventDefault(); const i = at(e);
    on = i; paint(); const a = el('a', 'Open'); a.href = link(list[i][0]); info.replaceChildren(...about(list[i]), a);
  });
  if (touch) info.textContent = 'Tap a dot to see its word.';
  // Until someone points at a dot, one carved word shows its label as an example.
  const first = list.findIndex(w => w[0] === 'hurna-1');
  let width = 0;
  const fit = () => {
    if (cv.clientWidth === width) return;
    width = cv.clientWidth; draw(); if (touch) return;
    if (first > -1) label(first); else off();
  };
  new ResizeObserver(fit).observe(cv); fit(); document.fonts.ready.then(() => { if (on === first && !tip.hidden) label(first); });
  for (const w of carved) { const a = el('a', show(w[1])); a.href = link(w[0]); a.title = w[2]; $('carved').append(a); }
}).catch(() => { $('dotinfo').textContent = 'The word list did not load. Reload the page to see it.'; });

// Lines from *handuz to its branches
const tree = $('tree'), svg = tree.querySelector('svg');
const lines = () => {
  const b = tree.getBoundingClientRect(), r = tree.querySelector('.root').getBoundingClientRect();
  const x0 = r.left + r.width / 2 - b.left, y0 = r.bottom - b.top + 6;
  svg.innerHTML = [...tree.querySelectorAll('.kin h3')].map(h => {
    const c = h.getBoundingClientRect(), x = c.left - b.left + 8, y = c.top - b.top - 8, m = (y0 + y) / 2;
    return `<path d="M${x0} ${y0}C${x0} ${m + 6} ${x} ${m - 6} ${x} ${y}" fill="none" stroke="#f6f4ef" stroke-opacity=".55" stroke-width="1.5"/>`;
  }).join('');
};
const treeRO = new ResizeObserver(lines); treeRO.observe(tree); document.fonts.ready.then(lines);

$('copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('cmd').textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('cmd')); b.textContent = 'Selected'; }
  setTimeout(() => b.textContent = 'Copy', 1800);
});
}
