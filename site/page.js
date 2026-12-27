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
fetch('data/map.json?v=16').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(map => {
  const svg = $('map'), cv = $('dots'), ctx = cv.getContext('2d'), panel = $('find-panel'), tag = $('maptag'), holder = $('mapbox');
  const draw = (t, attrs, parent = svg) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.append(n); return n; };
  draw('path', {class: 'land', d: map.land}); draw('path', {class: 'lake', d: map.lakes});
  const countries = Object.entries(map.names).map(([n, [x, y]]) => { const t = draw('text', {class: 'country', x, y}); t.textContent = n; return t; });
  $('total').textContent = map.total.toLocaleString('en');
  const ages = map.ages, loaded = ages.map(() => null);
  let view = map.views.all, asked = 0, age = -1, shown = 0, since = 0, chosen = null, moving = 0, played = false, hand = false;
  const load = i => loaded[i] || (loaded[i] = fetch(`data/finds-${ages[i].key}.json?v=16`).then(r => r.json()).then(d => {
    d.spots = d.spots.map(([x, y, finds, near]) => ({x, y, finds, near, age: i})); return ages[i].data = d; }));

  // Map units to pixels of the canvas
  const size = () => {
    const w = holder.clientWidth, h = holder.clientHeight, k = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    return [w, h, k];
  };
  const paint = now => {
    const [w, h, k] = size(), s = w / view[2];
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, w, h);
    const zoom = map.views.all[2] / view[2], grow = calm ? 1 : Math.min(1, (now - since) / 1400);
    for (let i = 0; i <= age; i++) {
      const d = ages[i].data; if (!d) continue;
      const old = i < age, many = d.spots.length > 600, base = (many ? 1.7 : 3.4) * Math.sqrt(zoom) * (w < 500 ? .8 : 1);
      ctx.fillStyle = old ? '#1e1d1a' : '#9a3324'; ctx.strokeStyle = old ? '#1e1d1a' : '#9a3324'; ctx.lineWidth = 1.4;
      d.spots.forEach((p, n) => {
        const x = (p.x - view[0]) * s, y = (p.y - view[1]) * s; if (x < -9 || y < -9 || x > w + 9 || y > h + 9) return;
        // The points of an age come up one after another, not all at once
        const t = old ? 1 : Math.max(0, Math.min(1, grow * 2.4 - (n / d.spots.length) * 1.4));
        if (!t) return;
        ctx.globalAlpha = (old ? .3 : .88) * t; ctx.beginPath(); ctx.arc(x, y, base + Math.min(2.2, (p.finds.length - 1) * .5), 0, 7);
        if (p.near) ctx.stroke(); else ctx.fill();
      });
    }
    ctx.globalAlpha = 1;
    if (chosen && chosen.x !== undefined) { ctx.strokeStyle = '#9a3324'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc((chosen.x - view[0]) * s, (chosen.y - view[1]) * s, 11, 0, 7); ctx.stroke(); }
    if (grow < 1) requestAnimationFrame(paint);
  };
  const fit = () => {
    svg.setAttribute('viewBox', view.join(' ')); const unit = view[2] / (holder.clientWidth || 1);
    for (const t of countries) t.setAttribute('font-size', 15 * unit);
    paint(performance.now());
  };
  const go = (name, now) => {
    const to = map.views[name], from = view, start = performance.now(); cancelAnimationFrame(moving);
    for (const b of $('views').children) b.setAttribute('aria-pressed', b.dataset.view === name);
    if (now || calm) { view = to; return fit(); }
    const step = t => { const k = Math.min(1, Math.max(0, (t - start) / 700)), e = k * k * (3 - 2 * k); view = to.map((v, i) => from[i] + (v - from[i]) * e); fit(); if (k < 1) moving = requestAnimationFrame(step); };
    moving = requestAnimationFrame(step);
  };

  // One find, as a card
  const card = f => {
    const [id, sig, , what, when, runes, says, linked, photo] = f, item = el('article');
    item.append(el('p', [what && what[0].toUpperCase() + what.slice(1), when].filter(Boolean).join(' · '), 'what'));
    if (runes) item.append(el('p', runes, 'runes r'));
    if (says) item.append(el('p', '“' + says + '”'));
    if (linked.length) {
      const p = el('p', 'Words in Wurda: ', 'what');
      linked.forEach(([wid, lemma, starred], i) => { const a = el('a', (starred ? '*' : '') + show(lemma)); a.href = entry(wid); p.append(i ? ', ' : '', a); });
      item.append(p);
    }
    if (photo) {
      const fig = el('figure'), img = el('img'); img.loading = 'lazy'; img.alt = 'The find ' + sig; img.src = 'https://app.wurda.net/photos/' + photo[0];
      img.onerror = () => fig.remove(); fig.append(img, el('figcaption', `${photo[1]} · ${photo[2]}`)); item.append(fig);
    }
    const a = el('a', 'Open inscription ' + sig); a.href = 'https://app.wurda.net/inscription/' + id; item.append(a);
    return item;
  };
  const list = (title, finds, where) => {
    const more = finds.length - 4, cards = finds.slice(0, 4).map(f => { const c = card(f); if (where) c.prepend(el('h4', f[2])); return c; });
    panel.replaceChildren(el('h3', title), ...cards);
    if (more > 0) panel.append(el('p', `And ${more} more ${more === 1 ? 'find' : 'finds'} here. The dictionary lists them all under Inscriptions.`, 'what'));
  };
  const title = p => { const names = [...new Set(p.finds.map(f => f[2]).filter(Boolean))]; return names.length > 2 ? `${names[0]} and ${names.length - 1} more places` : names.join(' and ') || 'Place unknown'; };
  const choose = (p, first) => { chosen = p; if (first) p = {finds: [...p.finds].sort((a, b) => (b[0] === first) - (a[0] === first))}; list(title(p), p.finds, new Set(p.finds.map(f => f[2])).size > 1); paint(performance.now()); };
  const nearest = e => {
    const b = holder.getBoundingClientRect(), s = view[2] / b.width, x = view[0] + (e.clientX - b.left) * s, y = view[1] + (e.clientY - b.top) * s;
    let got = null, d = 16 * s;
    for (let i = age; i >= 0; i--) { const data = ages[i].data; if (!data) continue; for (const p of data.spots) { const q = Math.hypot(p.x - x, p.y - y); if (q < d) { d = q; got = p; } } if (got) break; }
    return got;
  };
  holder.addEventListener('mousemove', e => {
    const p = nearest(e); holder.style.cursor = p ? 'pointer' : ''; tag.hidden = !p; if (!p) return;
    const b = holder.getBoundingClientRect(); tag.textContent = title(p) + (p.finds.length > 1 ? ` · ${p.finds.length} finds` : '');
    tag.style.left = Math.min(b.width - 12, Math.max(12, e.clientX - b.left)) + 'px'; tag.style.top = (e.clientY - b.top) + 'px';
  });
  holder.addEventListener('mouseleave', () => { tag.hidden = true; });
  holder.addEventListener('click', e => { const p = nearest(e); if (p) { hand = true; choose(p); if (panel.getBoundingClientRect().top > innerHeight - 80) panel.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'}); } });

  // The ages
  const note = i => {
    const a = ages[i], n = $('agenote');
    n.replaceChildren(el('p', a.row, 'row r'), el('p', `${a.script}. ${a.text}`), el('p', `${a.count.toLocaleString('en')} finds in Wurda from this age.`, 'what'));
    const far = $('far'); far.replaceChildren();
    load(i).then(d => {
      if (asked !== i || !d.far.length) return;
      far.append('Beyond this map, or without a known place: ');
      for (const [where, finds] of d.far.slice(0, 9)) { const b = el('button', `${where} (${finds.length})`); b.type = 'button'; b.onclick = () => { hand = true; chosen = {}; list(where, finds, true); paint(performance.now()); }; far.append(b); }
    });
  };
  const setAge = async i => {
    for (const b of $('ages').children) b.setAttribute('aria-pressed', +b.dataset.age === i);
    asked = i; note(i); await Promise.all(ages.slice(0, i + 1).map((_, n) => load(n)));
    if (asked !== i) return;
    age = i; since = performance.now(); paint(since);
    if (!hand) { const want = ['dr-12', 'sg-97', 'u-344', 'n-b149'][i], p = ages[i].data.spots.find(s => s.finds.some(f => f[0] === want)); if (p) choose(p, want); }
  };
  ages.forEach((a, i) => {
    const b = el('button'); b.type = 'button'; b.dataset.age = i; b.append(el('b', a.years), el('span', a.name));
    b.onclick = () => { played = true; setAge(i); }; $('ages').append(b);
  });
  for (const [name, text] of [['all', 'Everything'], ['north', 'Scandinavia'], ['west', 'Britain and Ireland'], ['south', 'The continent'], ['east', 'The east']]) {
    const b = el('button', text); b.type = 'button'; b.dataset.view = name; b.onclick = () => go(name); $('views').append(b);
  }
  go('all', true); setAge(0);
  new ResizeObserver(fit).observe(holder);
  // Once the map is on the screen, walk through the ages by itself, until someone takes over
  new IntersectionObserver((seen, io) => {
    if (!seen.some(x => x.isIntersecting)) return; io.disconnect();
    if (calm) return;
    let i = 0; const next = () => { if (played || ++i >= ages.length) return; setAge(i).then(() => setTimeout(next, 3200)); };
    since = performance.now(); paint(since); setTimeout(next, 3200);
  }, {threshold: .35}).observe(holder);
}).catch(() => { $('find-panel').textContent = 'The map did not load. Reload the page to see it.'; });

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
