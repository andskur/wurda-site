// Word lookup in five scripts, the map of finds, the real photos, the tree lines and the copy button.
{
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const entry = id => 'https://app.wurda.net/entry/' + encodeURIComponent(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Source Serif 4 has no ready-made ǫ, so show it as o plus a combining hook.
const show = s => s.normalize('NFC').replace(/[ǫǭǪǬ]/g, c => c.normalize('NFD'));
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f*]/g, '').toLowerCase().replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae').replace(/ƿ/g, 'w');
const star = w => (w[5] ? '' : '*') + show(w[1]);

const words = fetch('data/words.json?v=16').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

// The five languages: name, script, and the surface the film cuts the word into
const LANGS = [
  ['gem-pro', 'Proto-Germanic', 'Elder Futhark', {m: 0, y: .25, h: .27, glow: 1, paint: 0, up: 0, x: 0}],
  ['non', 'Old Norse', 'Younger Futhark', {m: 2, y: .25, h: .27, glow: 0, paint: 2, up: 0, x: 0}],
  ['ang', 'Old English', 'Anglo-Saxon runes', {m: 5, y: .25, h: .25, glow: 0, paint: 0, up: 0, x: 0}],
  ['ofs', 'Old Frisian', 'Anglo-Frisian runes', {m: 6, y: .25, h: .25, glow: 0, paint: 0, up: 0, x: 0}],
  ['got', 'Gothic', 'Gothic alphabet', {m: 4, y: .27, h: .27, glow: 0, paint: 0, up: 0, x: 0}],
];
// A word in language n: [entry id or "", word, script, transliteration]
const form = (w, n) => n ? w[7][n - 1] || null : ['gem-pro/' + w[0], star(w), w[3], w[4]];

// Lookup
function search(list, q) {
  const raw = q.trim().toLowerCase(), p = plain(q.trim());
  if (!raw) return [];
  const hits = [];
  for (const w of list) {
    if (/^-|-$/.test(w[1])) continue;
    const parts = w[2].toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map(s => s.trim().replace(/^(to|an?|the) /, ''));
    const lem = plain(w[1]), i = parts.indexOf(raw.replace(/^to /, ''));
    let s = 0, lang = 0;
    if (lem === p) s = 100;
    else if (i > -1) s = 90 - i * 6;
    else if (p.length > 2 && lem.startsWith(p)) s = 40;
    else if (raw.length > 2 && parts.some(x => x.split(/[^\p{L}]+/u).includes(raw))) s = 30;
    // An old word of one of the daughters: ulfr, wulfs
    if (s < 80 && p.length > 1) { const n = w[7].findIndex(k => k && plain(k[1]) === p); if (n > -1) { s = 84; lang = n + 1; } }
    // A word that still looks like the English one comes first: hand, *handuz
    const key = plain(raw); let k = 0; while (k < key.length && key[k] === lem[k]) k++;
    if (s) hits.push([s + k * 3 + w[5] * 2 + w[7].filter(Boolean).length * 1.5 + (/^\p{Lu}/u.test(w[1]) ? -8 : 0) - w[1].length * .05, w, lang]);
  }
  return hits.sort((a, b) => b[0] - a[0]);
}
let current = null;
function carve(w, n) {
  const f = form(w, n), [, name, script, look] = LANGS[n], src = $('hitsrc');
  film.carve(f[2], 'carve', look);
  for (const b of $('five').querySelectorAll('button')) b.setAttribute('aria-pressed', +b.dataset.n === n);
  src.replaceChildren(`${name}: ${f[3]}, ${script}. `);
  if (f[0]) { const a = el('a', 'Open the full entry'); a.href = entry(f[0]); src.append(a); }
  else src.append('It has no entry of its own in Wurda yet.');
}
function pick(w, rest, lang = 0) {
  current = w;
  $('hit').replaceChildren(el('i', star(w)), ' “' + w[2] + '”');
  const five = $('five'); five.replaceChildren();
  LANGS.forEach(([, name], n) => {
    const f = form(w, n), li = el('li');
    if (!f) { li.append(el('span', name, 'lang'), el('span', 'no linked word in Wurda yet', 'none')); five.append(li); return; }
    const b = el('button'); b.type = 'button'; b.dataset.n = n;
    b.append(el('span', name, 'lang'), el('span', f[2], n === 4 ? 'g' : 'r'), el('i', n ? show(f[1]) : f[1]));
    b.onclick = () => carve(w, n); li.append(b); five.append(li);
  });
  carve(w, form(w, lang) ? lang : 0);
  $('today').textContent = w[8] ? 'Still said today: ' + w[8].split('|').map(t => { const i = t.lastIndexOf(' '); return `${t.slice(i + 1)} (${t.slice(0, i)})`; }).join(', ') + '.' : '';
  const more = $('more'); more.replaceChildren();
  const others = rest.filter(x => x[1] !== w).slice(0, 4);
  if (others.length) more.append('Also');
  for (const o of others) { const b = el('button', star(o[1])); b.type = 'button'; b.title = o[1][2]; b.onclick = () => pick(o[1], rest, o[2]); more.append(b); }
}
async function find(q) {
  try {
    const got = search(await words, q);
    if (got.length) return pick(got[0][1], got, got[0][2]);
    $('hit').textContent = 'No word for that yet';
    $('five').replaceChildren(); $('today').textContent = '';
    $('hitsrc').textContent = 'Try a plain, old thing: a tool, an animal, the weather, the family.';
    $('more').replaceChildren();
  } catch { $('hit').textContent = 'The word list did not load'; $('hitsrc').textContent = 'Reload the page, or open the dictionary at app.wurda.net.'; $('more').replaceChildren(); }
}
$('find').addEventListener('submit', e => { e.preventDefault(); find($('q').value); });
for (const c of ['raven', 'fire', 'ship', 'friend', 'gold', 'winter', 'sister', 'stone']) {
  const b = el('button', c); b.type = 'button'; b.onclick = () => { $('q').value = c; find(c); }; $('chips').append(b);
}
// The first word is on the stone before anyone types
words.then(list => { const w = list.find(x => x[0] === 'wulfaz-1'); if (w) { pick(w, []); } }).catch(() => {});

// The real things: a photo with the name of who made it
const REAL = {
  'dr-207': ['The comb from Vimose.', 'Photo: Roberto Fortuna and Kira Ursem, National Museum of Denmark', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://samlinger.natmus.dk/do/asset/4148', 1000, 809],
  'n-kj63': ['The Einang stone.', 'Photo: Museum of Cultural History, University of Oslo, via Wikimedia Commons', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Einangsteinen.jpg', 818, 1000],
  'dr-12': ['A modern copy of the shorter horn from Gallehus. The horn itself was melted down in 1802.', 'Photo: Arnold Mikkelsen, National Museum of Denmark', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://samlinger.natmus.dk/do/asset/14770', 1000, 667],
  'kj41': ['The ring from Pietroasele in two pieces, drawn in the 19th century.', 'Drawing: Henric Trenk (1818–1892), via Wikimedia Commons', 'Public domain', 'https://creativecommons.org/publicdomain/mark/1.0/', 'https://commons.wikimedia.org/wiki/File:Fragmente_de_colan_cu_inscrip%C8%9Bie_runic%C4%83.jpg', 960, 430],
  'sg-97': ['The two lines on the buckle from Pforzen.', 'Drawing: Varoon Arya, via Wikimedia Commons', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Pforzen_Inschrift.JPG', 250, 86],
  'oe-f-3': ['The front of the Franks Casket. The words “hronæs ban” run down its left edge.', 'Photo: Wilhelm Viëtor, via Wikimedia Commons', 'Public domain', 'https://creativecommons.org/publicdomain/mark/1.0/', 'https://commons.wikimedia.org/wiki/File:Franks_Casket_-_Front_side.jpg', 500, 288],
  'dr-42': ['The great stone at Jelling, seen from the side with the animal.', 'Photo: Roberto Fortuna, National Museum of Denmark', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://samlinger.natmus.dk/dmr/asset/146717', 750, 1000],
};
const box = $('realbox');
for (const b of document.querySelectorAll('[data-real]')) b.addEventListener('click', () => {
  const id = b.dataset.real, [text, who, licence, licenceUrl, page, w, h] = REAL[id], img = $('realimg'), credit = $('realcredit');
  img.width = w; img.height = h; img.src = `real/${id}-1.webp`; img.alt = text; $('realname').textContent = text;
  const a = el('a', licence), s = el('a', 'Source'); a.href = licenceUrl; s.href = page;
  credit.replaceChildren(who + '. ', a, '. ', s, '. Made smaller.');
  if (box.showModal) box.showModal(); else box.setAttribute('open', '');
});
box.addEventListener('click', e => { if (e.target === box) box.close(); });

// The rail of years: mark the carving that is on the screen
const rail = [...document.querySelectorAll('#rail a')], stops = rail.map(a => document.querySelector(a.getAttribute('href')));
if (rail.length) {
  const seen = () => {
    const mid = innerHeight / 2; let on = -1;
    stops.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) on = i; });
    rail.forEach((a, i) => a.classList.toggle('on', i === on));
    $('rail').classList.toggle('in', on > -1 || stops[0].getBoundingClientRect().top < innerHeight);
  };
  addEventListener('scroll', seen, {passive: true}); seen();
}

// Map of the finds, age by age
Promise.all(['map', 'dots'].map(n => fetch(`data/${n}.json?v=17`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }))).then(([map, dots]) => {
  const svg = $('map'), cv = $('dots'), ctx = cv.getContext('2d'), holder = $('mapbox'), story = $('story');
  const draw = (t, attrs, parent = svg) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.append(n); return n; };
  draw('path', {class: 'land', d: map.land}); draw('path', {class: 'lake', d: map.lakes});
  const countries = Object.entries(map.names).map(([n, [x, y]]) => { const t = draw('text', {class: 'country', x, y}); t.textContent = n; return t; });
  $('total').textContent = map.total.toLocaleString('en');
  const ages = map.ages, view = map.views.all;
  let age = 0, since = 0, played = false;

  const paint = now => {
    const w = holder.clientWidth, h = holder.clientHeight, k = Math.min(devicePixelRatio || 1, 2), s = w / view[2];
    if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, w, h);
    const grow = calm ? 1 : Math.min(1, (now - since) / 1400);
    for (let i = 0; i <= age; i++) {
      const spots = dots[i].spots, old = i < age, base = (spots.length > 600 ? 1.7 : 3.4) * (w < 500 ? .8 : 1);
      ctx.fillStyle = ctx.strokeStyle = old ? '#1e1d1a' : '#9a3324'; ctx.lineWidth = 1.4;
      spots.forEach(([x, y, n, near], at) => {
        // The points of an age come up one after another, not all at once
        const t = old ? 1 : Math.max(0, Math.min(1, grow * 2.4 - (at / spots.length) * 1.4));
        if (!t) return;
        ctx.globalAlpha = (old ? .3 : .88) * t; ctx.beginPath(); ctx.arc((x - view[0]) * s, (y - view[1]) * s, base + Math.min(2.2, (n - 1) * .5), 0, 7);
        if (near) ctx.stroke(); else ctx.fill();
      });
    }
    // The find this age is known for
    const [x, y] = dots[age].story; ctx.globalAlpha = 1; ctx.strokeStyle = '#9a3324'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc((x - view[0]) * s, (y - view[1]) * s, 10, 0, 7); ctx.stroke();
    if (grow < 1) requestAnimationFrame(paint);
  };
  const fit = () => {
    const w = holder.clientWidth || 1, s = w / view[2], [x, y] = dots[age].story;
    for (const t of countries) t.setAttribute('font-size', 15 / s);
    // The label sits beside its ring, on the side with more room
    const px = (x - view[0]) * s, left = px > w * .55;
    story.style.top = (y - view[1]) * s + 'px'; story.style.left = left ? '' : px + 18 + 'px'; story.style.right = left ? w - px + 18 + 'px' : '';
    paint(performance.now());
  };
  const setAge = i => {
    for (const b of $('ages').children) b.setAttribute('aria-pressed', +b.dataset.age === i);
    const a = ages[i], [, , id, name, line] = dots[i].story;
    $('agenote').replaceChildren(el('p', a.row, 'row r'), el('p', `${a.script}. ${a.text}`), el('p', `${a.count.toLocaleString('en')} finds in Wurda from this age.`, 'what'));
    story.href = 'https://app.wurda.net/inscription/' + id; story.replaceChildren(el('b', name), el('span', line));
    age = i; since = performance.now(); fit();
  };
  svg.setAttribute('viewBox', view.join(' '));
  ages.forEach((a, i) => {
    const b = el('button'); b.type = 'button'; b.dataset.age = i; b.append(el('b', a.years), el('span', a.name));
    b.onclick = () => { played = true; setAge(i); }; $('ages').append(b);
  });
  setAge(0); story.hidden = false;
  new ResizeObserver(fit).observe(holder);
  // Once the map is on the screen, walk through the ages by itself, until someone takes over
  new IntersectionObserver((seen, io) => {
    if (!seen.some(x => x.isIntersecting)) return; io.disconnect();
    if (calm) return;
    let i = 0; const next = () => { if (played || ++i >= ages.length) return; setAge(i); setTimeout(next, 3600); };
    since = performance.now(); paint(since); setTimeout(next, 3600);
  }, {threshold: .35}).observe(holder);
}).catch(() => { $('mapnote').textContent = 'The map did not load. Reload the page to see it.'; });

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

// An open menu closes after a choice, a tap beside it or the Escape key
const menus = [...document.querySelectorAll('nav details')];
addEventListener('click', e => menus.forEach(m => { if (m.open && (!m.contains(e.target) || e.target.closest('a'))) m.open = false; }));
addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } }); });
}
