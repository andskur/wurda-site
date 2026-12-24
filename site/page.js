// Word lookup, the map of finds, the tree lines and the copy button.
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

// Map of the finds
const finds = fetch('data/map.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
Promise.all([words, finds]).then(([list, map]) => {
  const svg = $('map'), panel = $('find-panel'), byId = new Map(list.map(w => [w[0], w]));
  const draw = (tag, attrs, parent = svg) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.append(n); return n; };
  svg.setAttribute('viewBox', `0 0 ${map.w} ${map.h}`);
  draw('path', {class: 'land', d: map.land}); draw('path', {class: 'lake', d: map.lakes});
  for (const [name, x, y] of [['Norway', 330, 470], ['Sweden', 720, 480], ['Denmark', 150, 1010]]) draw('text', {class: 'country', x, y}).textContent = name;

  const place = s => [...new Set(s.finds.map(f => f.place.replace('engmose', 'Engmose')))].join(', ');
  const spots = map.spots.map(s => {
    const [cx, cy] = s.xy, near = s.finds.every(f => f.near);
    const dot = draw('circle', {class: near ? 'spot near' : 'spot', cx, cy, r: 8 + Math.min(3, s.finds.length - 1) * 2});
    // The points light up in the order the words were carved
    dot.style.transitionDelay = Math.round(((s.finds[0].from || 600) - 160) * 3.2) + 'ms';
    return {...s, dot, name: place(s), words: new Set(s.finds.flatMap(f => f.words.map(w => w[0])))};
  });
  const ring = draw('circle', {class: 'ring', r: 21}), tag = draw('g', {class: 'maptag'}), back = draw('rect', {rx: 8, height: 44}, tag), name = draw('text', {x: 14, y: 30}, tag);
  let chosen = null;
  const point = s => {
    tag.style.display = s ? '' : 'none'; if (!s) return;
    name.textContent = s.name; const w = name.getComputedTextLength() + 28, [x, y] = s.xy; back.setAttribute('width', w);
    // The map shrinks on a phone, so the label grows to stay readable
    const k = Math.max(1, Math.min(2, map.w / 1.6 / (svg.clientWidth || map.w)));
    tag.setAttribute('transform', `translate(${Math.min(map.w - w * k - 4, Math.max(4, x - w * k / 2))} ${y < 44 * k + 40 ? y + 30 : y - 44 * k - 30}) scale(${k})`);
  };
  const mark = id => {
    for (const s of spots) s.dot.classList.toggle('dim', !!id && !s.words.has(id));
    for (const b of document.querySelectorAll('[data-word]')) b.setAttribute('aria-pressed', b.dataset.word === id);
  };

  const cap = t => t[0].toUpperCase() + t.slice(1);
  const when = f => !f.from ? 'date uncertain' : f.from === f.to ? 'about ' + f.from : `${f.from}–${f.to}`;
  // “warrior” is the sense meant on the carvings and used on the rest of this page
  const sense = w => w[0] === 'harjaz-1' ? 'warrior; army' : w[2].length > 60 ? w[2].split(';')[0] : w[2];
  const inscription = (f, before = '') => { const a = el('a', before + f.sig); a.href = 'https://app.wurda.net/inscription/' + f.id; return a; };
  const card = f => {
    const box = el('article'), ul = el('ul');
    box.append(el('p', `${cap(f.what)}, ${f.what.includes(f.of) ? '' : f.of + ', '}${when(f)}`, 'what'), ul);
    for (const [id, text, runes, part] of f.words) {
      const w = byId.get(id), li = el('li'), say = el('p'), a = el('a', show(w[1]));
      a.href = link(id); say.append(el('b', text), part ? ', with the word ' : ', the word ', a, ` “${sense(w)}”`);
      li.append(el('span', runes, 'r'), say); ul.append(li);
    }
    box.append(inscription(f, 'Open inscription ')); return box;
  };
  const choose = s => {
    chosen = s; mark(null); point(s);
    ring.style.display = ''; ring.setAttribute('cx', s.xy[0]); ring.setAttribute('cy', s.xy[1]);
    const several = new Set(s.finds.map(f => f.place)).size > 1;
    panel.replaceChildren(el('h3', s.name), ...s.finds.map(f => { const c = card(f); if (several) c.prepend(el('h4', f.place)); return c; }));
  };
  const chooseWord = id => {
    const w = byId.get(id), on = spots.filter(s => s.words.has(id)), lost = map.nowhere.filter(f => f.words.some(x => x[0] === id));
    chosen = null; point(null); ring.style.display = 'none'; mark(id);
    const open = el('a', 'Open the word'); open.href = link(id);
    const where = el('p', on.length ? `Found at ${on.length === 1 ? 'one point' : on.length + ' points'} on the map` : 'The place where it was found is not known', 'what'), row = el('p', '', 'places');
    for (const s of on) { const b = el('button', s.name); b.type = 'button'; b.onclick = () => { choose(s); see(); }; row.append(b); }
    const more = el('p', '', 'what'); if (lost.length) more.append(...lost.flatMap((f, i) => [i ? ', ' : on.length ? 'Also, from an unknown place: ' : '', inscription(f)]));
    const line = el('p', '', 'gloss'); line.append(el('span', w[3], 'r'), ` ${w[4]}, “${sense(w)}”`);
    panel.replaceChildren(el('h3', show(w[1])), line, where, row, more, open);
  };

  // On a phone the words sit below the answer, so bring it back into view
  const see = () => { if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block: 'start'}); };
  const nearest = e => {
    const b = svg.getBoundingClientRect(), k = map.w / b.width, x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k;
    let got = null, d = Math.max(30, 26 * k); // at least a fingertip wide on a phone
    for (const s of spots) { const q = Math.hypot(s.xy[0] - x, s.xy[1] - y); if (q < d) { d = q; got = s; } }
    return got;
  };
  svg.addEventListener('mousemove', e => { const s = nearest(e); svg.style.cursor = s ? 'pointer' : ''; point(s || chosen); });
  svg.addEventListener('mouseleave', () => point(chosen));
  svg.addEventListener('click', e => { const s = nearest(e); if (s) choose(s); });

  const button = id => { const b = el('button', show(byId.get(id)[1])); b.type = 'button'; b.dataset.word = id; b.title = byId.get(id)[2]; b.onclick = () => { chooseWord(id); see(); }; return b; };
  for (const id of ['alu-1', 'runo-1', 'erlaz-1', 'laukaz-1', 'harjaz-1', 'hurna-1', 'swester-1', 'hrabnaz-1']) $('mapwords').append(button(id));
  for (const w of list) if (w[5]) $('carved').append(button(w[0]));
  choose(spots.find(s => s.finds.some(f => f.id === 'dr-12')));
  document.fonts.ready.then(() => point(chosen));
  new IntersectionObserver((seen, io) => { if (seen.some(x => x.isIntersecting)) { svg.classList.add('in'); io.disconnect(); setTimeout(() => { for (const s of spots) s.dot.style.transitionDelay = ''; }, 2600); } }, {threshold: .15}).observe(svg);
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
}
