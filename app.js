(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = n => `img/${n}.webp`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad2 = n => String(n).padStart(2, '0');
const EASE = 'cubic-bezier(.2,.8,.2,1)';

/* ------------------------------------------------------------------
   Drinks. Prices are in rupees: change `price` to whatever you like.
   items: [image, x, y, width, depth, {r: turn, b: blur, f: in front, k: behind, fx: -1 to mirror}]
   x and y are measured from the middle of a 1600 x 1000 screen.
------------------------------------------------------------------- */
const MILK = ['Milk', [['Whole', 0], ['Oat', 10], ['Almond', 10], ['Coconut', 10]], 0];
const ICE = ['Ice', [['Light', 0], ['Regular', 0], ['Extra', 0]], 1];
const BLEND = ['Texture', [['Regular', 0], ['Extra thick', 0]], 1];
const SWEET = ['Sweetness', [['0%', 0], ['50%', 0], ['100%', 0]], 2];
const SIZE = ['Size', [['S 12oz', 0], ['M 16oz', 15], ['L 20oz', 30]], 1];

const D = [
  { id: 'matcha', word: 'Matcha', name: 'Matcha Ritual', kind: 'Iced matcha latte', tag: 'Find your green moment.', desc: 'Earthy matcha meets silky milk in a beautifully balanced iced creation.', chips: ['Whisked matcha', 'Silky milk', 'Over ice'], price: 120, group: 'Creamy',
    c: { bg: '#2f6045', deep: '#234735', glow: '#8f9d4c', word: '#4d9067', accent: '#c3d46b', on: '#243d2a', ink: '#f4f1e1' }, card: '#1f5a36', hdr: '#1d3527',
    opts: [SIZE, MILK, ICE, SWEET], extras: [['Vanilla cold foam', 20], ['Extra matcha', 25], ['Honey drizzle', 15]],
    items: [['sp-matcha-l', -205, -45, 190, 30, { k: 1, r: 8 }], ['sp-matcha-r', 232, -70, 196, 34, { k: 1, r: 4 }], ['sp-matcha-b', -105, 262, 190, 26, { k: 1 }],
      ['sprig', -262, -262, 152, 60, { r: 4 }], ['ice', 278, -300, 128, 70, { r: 22 }], ['leaf', -296, 152, 176, 95, { r: 6 }], ['ice', 322, 138, 128, 85, { r: 8 }],
      ['milkdrop', 232, 352, 62, 60, { r: -48 }], ['leaf', -556, 436, 246, 150, { f: 1, r: 8 }], ['leaf', 640, 396, 182, 140, { f: 1, r: 58 }],
      ['leaf', -425, -373, 72, 40, { b: 2, r: 60 }], ['leaf', 20, -425, 62, 34, { b: 3, r: 30 }], ['ice', 470, -402, 60, 44, { b: 2, r: 30 }], ['milkdrop', -738, -118, 26, 60, { b: 3, r: 40 }], ['leaf', 676, -208, 130, 130, { b: 10, r: 20 }]] },
  { id: 'caramel', word: 'Caramel', name: 'Caramel Cloud', kind: 'Iced caramel coffee', tag: 'Sweet meets bold.', desc: 'Rich espresso, golden caramel and silky cream in every indulgent sip.', chips: ['Espresso', 'Golden caramel', 'Silky cream'], price: 125, group: 'Coffee',
    c: { bg: '#4c2c1e', deep: '#2f1910', glow: '#865636', word: '#703f29', accent: '#f0b76c', on: '#4a2813', ink: '#fbeee0' }, card: '#4a2a1c', hdr: '#2b1810',
    opts: [SIZE, MILK, ICE, SWEET], extras: [['Caramel cold foam', 20], ['Extra espresso shot', 25], ['Whipped cream', 15]],
    items: [['sp-caramel-l', -38, -230, 268, 28, { k: 1, r: 12 }], ['sp-caramel-r', 222, -20, 190, 34, { k: 1, r: 12 }], ['sp-caramel-b', -190, 268, 220, 34, { k: 1, r: -12 }],
      ['bean-a', -252, -255, 92, 64, { r: 22 }], ['caramel-cubes', 285, -302, 120, 70, { r: -12 }], ['bean-a', -284, 168, 110, 96, { r: -14 }], ['ice', 322, 128, 126, 85, { r: 10 }],
      ['caramel-ball', 224, 350, 104, 80, {}], ['bean-b', -572, 440, 232, 150, { f: 1, r: 12 }], ['caramel-cubes', 640, 396, 164, 140, { f: 1, r: 6 }],
      ['bean-b', -422, -390, 64, 40, { b: 2, r: -50 }], ['caramel-ball', 22, -428, 46, 34, { b: 3 }], ['bean-a', 470, -402, 56, 44, { b: 2, r: 60 }], ['bean-b', -738, -118, 60, 60, { b: 4, r: 20 }], ['ice', 676, -208, 130, 130, { b: 11 }]] },
  { id: 'strawberry', word: 'Strawberry', name: 'Strawberry Crush', kind: 'Strawberry cream frappé', tag: 'Fall for the flavour.', desc: 'Juicy strawberries blended with velvety vanilla cream.', chips: ['Strawberry', 'Vanilla cream', 'Blended'], price: 130, group: 'Fruity', light: 1, br: 1,
    c: { bg: '#e591be', deep: '#d675a9', glow: '#fbe2f0', word: '#f7cbe3', accent: '#b4163f', on: '#fff1f4', ink: '#4a1a30' }, card: '#dd7f9f', hdr: '#5a1d33',
    opts: [SIZE, MILK, BLEND, SWEET], extras: [['Whipped cream', 15], ['Strawberry sauce', 15], ['Fresh strawberries', 25]],
    items: [['sp-strawberry-l', -196, 70, 176, 28, { k: 1 }], ['sp-strawberry-r', 222, -95, 186, 34, { k: 1, r: 12 }], ['sp-strawberry-b', -142, 258, 176, 30, { k: 1 }],
      ['strawberry-half', -258, -246, 118, 64, { r: -16 }], ['strawberry', 285, -292, 104, 70, { r: 28 }], ['strawberry-half', -286, 206, 126, 96, { r: 12 }], ['strawberry', 322, 140, 112, 85, { r: -12 }],
      ['strawberry-wedge', 232, 368, 104, 80, { r: 10 }], ['mint', -566, 424, 112, 150, { f: 1, r: 66 }], ['strawberry', 650, 396, 184, 140, { f: 1, r: -18 }],
      ['strawberry-wedge', -420, -372, 64, 40, { b: 2, r: 30 }], ['mint', 22, -428, 32, 34, { b: 2, r: -30 }], ['strawberry-wedge', 470, -402, 62, 44, { b: 2, r: 90 }], ['strawberry', -738, -118, 44, 60, { b: 4, r: 20 }], ['mint', 676, -208, 88, 130, { b: 10, r: 60 }]] },
  { id: 'mango', word: 'Mango', name: 'Tropical Escape', kind: 'Mango passion fruit refresher', tag: 'A little taste of paradise.', desc: 'Sun-ripened mango and vibrant passion fruit in an ice-cold tropical escape.', chips: ['Mango', 'Passion fruit', 'Ice-cold'], price: 115, group: 'Fruity', light: 1,
    c: { bg: '#f0bd3c', deep: '#e0a125', glow: '#fff4c4', word: '#fbe192', accent: '#e66f2b', on: '#fff5e6', ink: '#3a2a12' }, card: '#f7b500', hdr: '#4a3208',
    opts: [SIZE, ICE, SWEET], extras: [['Passion fruit seeds', 15], ['Mango cubes', 20], ['Mint and lime', 15]],
    items: [['sp-mango-l', -196, 30, 118, 28, { k: 1, r: -16 }], ['sp-mango-r', 240, -40, 206, 34, { k: 1, r: 6 }], ['sp-mango-b', -138, 262, 200, 30, { k: 1 }],
      ['passionfruit', -242, -254, 134, 64, { r: -14 }], ['mango-cube', 285, -298, 92, 70, { r: 20 }], ['mango-slice', -276, 198, 172, 96, { r: 14 }], ['mango-cube', 322, 142, 112, 85, { r: -10 }],
      ['passionfruit', 224, 362, 72, 80, { r: 30 }], ['mango-slice', -558, 448, 230, 150, { f: 1, r: 18 }], ['mango-hedgehog', 628, 396, 220, 140, { f: 1, r: -8 }],
      ['passionfruit', -428, -374, 46, 40, { b: 3 }], ['mango-cube', 22, -426, 44, 34, { b: 3, r: 20 }], ['mango-slice', 470, -402, 64, 44, { b: 2 }], ['mint', -700, -108, 40, 60, { b: 3, r: 20 }], ['mint', 676, -208, 86, 130, { b: 11, r: 60 }]] },
  { id: 'berry', word: 'Berry', name: 'Berry Dream', kind: 'Blueberry lavender cream cooler', tag: 'Sip into something dreamy.', desc: 'A delightful combination of juicy blueberries, delicate lavender and creamy indulgence.', chips: ['Blueberry', 'Lavender', 'Cream'], price: 125, group: 'Creamy',
    c: { bg: '#4c3f98', deep: '#392d78', glow: '#7767c2', word: '#6152cb', accent: '#d4c6f6', on: '#352a6e', ink: '#f5f1ff' }, card: '#473a92', hdr: '#2a2158',
    opts: [SIZE, MILK, ICE, SWEET], extras: [['Lavender cold foam', 20], ['Fresh blueberries', 25], ['Whipped cream', 15]],
    items: [['lavender', 148, -262, 84, 28, { k: 1, r: 16 }], ['sp-berry-r', 196, -40, 290, 34, { k: 1, r: 4 }], ['sp-berry-b', -196, 226, 270, 30, { k: 1, r: 14 }],
      ['blueberry', -246, -258, 142, 64, { r: -16 }], ['lavender', 318, -268, 46, 70, { r: 24, b: 1 }], ['blueberry-half', -288, 162, 148, 96, { r: -10 }], ['blueberry', 322, 138, 122, 85, { r: 110 }],
      ['flower', 232, 372, 96, 80, { r: 14 }], ['blueberry-pair', -560, 428, 256, 150, { f: 1, r: -12 }], ['blueberry-cluster', 640, 392, 190, 140, { f: 1, r: 28 }],
      ['ice', -422, -372, 72, 40, { b: 2, r: 20 }], ['ice', 22, -422, 50, 34, { b: 3, r: 10 }], ['leaf', 470, -402, 60, 44, { b: 2, r: 30 }], ['flower', -738, -112, 52, 60, { b: 4 }], ['flower', 676, -208, 110, 130, { b: 10 }]] },
  { id: 'mocha', word: 'Mocha', name: 'Midnight Mocha', kind: 'Dark chocolate espresso frappé', tag: 'Dark. Bold. Irresistible.', desc: 'Intense espresso and rich dark chocolate blended into a decadent creation.', chips: ['Espresso', 'Dark chocolate', 'Blended'], price: 135, group: 'Coffee', br: 1,
    c: { bg: '#2a1b16', deep: '#140c0a', glow: '#573c2e', word: '#463126', accent: '#dcc5a4', on: '#2b1b13', ink: '#f6ede3' }, card: '#17100e', hdr: '#1a110e',
    opts: [SIZE, MILK, BLEND, SWEET], extras: [['Extra espresso shot', 25], ['Chocolate drizzle', 15], ['Whipped cream', 15]],
    items: [['sp-mocha-l', -210, 30, 170, 28, { k: 1, r: -10 }], ['sp-mocha-r', 232, -58, 210, 34, { k: 1, r: 14 }], ['sp-mocha-b', -166, 262, 240, 30, { k: 1, fx: -1, r: 20 }],
      ['choc-chunk', -262, -262, 132, 64, { r: -14 }], ['bean-b', 285, -296, 112, 70, { r: -24 }], ['choc-curl', -282, 156, 158, 96, { r: -8 }], ['bean-a', 322, 138, 92, 85, { r: 8 }],
      ['choc-chunk', 228, 366, 62, 80, { r: 40 }], ['choc-tangle', -568, 430, 224, 150, { f: 1, r: -16 }], ['choc-chunk', 650, 396, 186, 140, { f: 1, r: 70 }],
      ['bean-b', -424, -386, 62, 40, { b: 2, r: 40 }], ['choc-chunk', 22, -426, 50, 34, { b: 3 }], ['choc-curl', 470, -402, 62, 44, { b: 2 }], ['bean-a', -738, -112, 40, 60, { b: 4, r: 30 }], ['bean-a', 676, -208, 90, 130, { b: 10, r: 40 }]] },
];
const INGS = [
  ['Matcha Leaves', 'The earthy, grassy heart of Matcha Ritual.', 'sprig', 'leaf', 'leaf', '#1f6b4c', '#f3f5ea', 0],
  ['Roasted Coffee Beans', 'Deep espresso backbone for our coffee universes.', 'bean-b', 'caramel-cubes', 'bean-a', '#553422', '#fbeee0', 18],
  ['Fresh Strawberries', 'Picked red and ripe, crushed for every cup.', 'strawberry', 'mint', 'strawberry-wedge', '#e08ac0', '#5a1535', 22],
  ['Tropical Mangoes', 'Sun-ripened, golden and impossible to rush.', 'mango-hedgehog', 'mango-cube', 'passionfruit', '#f2b828', '#4a3006', 0],
  ['Blueberries', 'Small, dusky and bursting with juice.', 'blueberry-pair', 'flower', 'lavender', '#4a3fc0', '#f2efff', 0],
  ['Dark Chocolate', 'Melted slowly, for a long, dark finish.', 'choc-chunk', 'choc-curl', 'choc-tangle', '#2a1a1c', '#f5e9e2', -10],
];

/* ---------- Small helpers ---------- */
const inr = n => '₹' + n;
const anim = (el, kf, o) => el.animate(kf, calm ? { ...o, duration: 1, delay: 0 } : o);
const U = () => parseFloat(getComputedStyle(probe).width);
const probe = document.createElement('i');
probe.style.cssText = 'position:absolute;visibility:hidden;width:calc(1px * 1);width:var(--u);height:0';
// var(--u) is a length, so the element's width is one design pixel
document.body.append(probe);

const hero = $('#home'), bgs = $('.bgs'), words = $('.words'), stage = $('#stage'), info = $('#info'), panel = $('#panel');
let cur = 0, busy = false, queued = null, scene = null, wordEl = null, bgEl = null;

/* ---------- Building one world ---------- */
const colours = (el, d) => { for (const k in d.c) el.style.setProperty('--' + k, d.c[k]); };
function makeBg(d) { const e = document.createElement('div'); e.className = 'bg'; colours(e, d); bgs.append(e); return e; }

const cv = document.createElement('canvas').getContext('2d');
function fitWord(w, text) {
  const u = U(), phone = innerWidth <= 900;
  cv.font = '1000px Anton, Impact, sans-serif';
  const m = cv.measureText('H'), cap = m.actualBoundingBoxAscent / 1000;
  const wide = cv.measureText(text.toUpperCase()).width / 1000;
  const fs = Math.min((phone ? 360 : 430) * u / cap, (innerWidth * (phone ? .94 : .955)) / wide);
  const L = cap * fs, A = m.fontBoundingBoxAscent * fs / 1000, B = m.fontBoundingBoxDescent * fs / 1000;
  w.style.cssText = `font-size:${fs}px;line-height:${L}px;height:${L}px;transform:translate(-50%,-50%)`;
  $$('i', w).forEach(i => (i.style.top = (L / 2 - (A - B) / 2) + 'px'));
}
function makeWord(d) {
  const e = document.createElement('div'); e.className = 'word'; colours(e, d);
  e.innerHTML = `<div class="word-in">${[...d.word].map(c => `<span><i>${c}</i></span>`).join('')}</div>`;
  words.append(e); fitWord(e.firstChild, d.word); return e;
}
function makeScene(d) {
  const s = document.createElement('div'); s.className = 'scene';
  let h = '';
  d.items.forEach(([n, x, y, w, z, o], i) => {
    h += `<div class="it ${n.startsWith('sp-') ? 'sp' : ''} ${o.f ? 'front' : ''} ${o.k ? 'back' : ''}" data-z="${z}" data-x="${x}" data-y="${y}"><div class="it-float" style="--t:${6 + (i * 1.700) % 4}s;--dl:${-(i * 1.300) % 6}s"><img alt="" draggable="false" src="${IMG(n)}" style="width:calc(${w} * var(--u));--r:${o.r || 0}deg;--b:${o.b || 0}px;--fx:${o.fx || 1}"></div></div>`;
  });
  h += `<div class="cup"><div class="floor"></div><div class="cup-rig"><div class="cup-float"><div class="cup-wrap"><img class="cup-img" draggable="false" alt="${d.name} in a Havesome cup" src="${IMG('cup-' + d.id)}"><i class="gloss" style="--m:url(${IMG('cup-' + d.id)})"></i></div></div></div></div>`;
  s.innerHTML = h; stage.append(s); return s;
}
function showInfo(d, i) {
  info.innerHTML = `<p class="ey"><span>${pad2(i + 1)}</span><i></i><span>${d.kind}</span></p><h1>${d.br ? d.name.replace(' ', '<br>') : d.name}</h1><p class="tag">${d.tag}</p><p class="desc">${d.desc}</p><p class="chips">${d.chips.map(c => `<span>${c}</span>`).join('')}</p><p class="price"><small>FROM</small>${inr(d.price)}</p>`;
}

/* ---------- Make it yours ---------- */
const pick = D.map(d => ({ o: d.opts.map(o => o[2]), x: new Set(), q: 1 }));
const unit = i => D[i].price + D[i].opts.reduce((s, o, k) => s + o[1][pick[i].o[k]][1], 0) + [...pick[i].x].reduce((s, e) => s + D[i].extras[e][1], 0);
function showPanel(i) {
  const d = D[i], p = pick[i];
  panel.dataset.i = i; // the drink these buttons belong to, which can lag behind `cur` mid-switch
  panel.innerHTML = `<div class="panel-in"><header>Make it yours<small>${d.name}</small></header>` +
    d.opts.map((o, k) => `<fieldset><legend>${o[0]}</legend><div class="opts">${o[1].map((v, n) => `<button type="button" data-o="${k}" data-n="${n}" aria-pressed="${p.o[k] === n}">${v[0]}${v[1] && k ? ' +' + inr(v[1]) : ''}</button>`).join('')}</div></fieldset>`).join('') +
    `<fieldset class="ext"><legend>Extras</legend>${d.extras.map((e, n) => `<button type="button" data-x="${n}" aria-pressed="${p.x.has(n)}"><i></i>${e[0]}<span>+${inr(e[1])}</span></button>`).join('')}</fieldset>
    <div class="buy"><div class="qty"><button type="button" data-q="-1" aria-label="One less">−</button><output>${p.q}</output><button type="button" data-q="1" aria-label="One more">+</button></div><button class="add" type="button">Add to bag · <span class="sum">${inr(unit(i) * p.q)}</span></button></div></div>`;
}
panel.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +panel.dataset.i, p = pick[i], ds = b.dataset;
  if (ds.o) { p.o[ds.o] = +ds.n; $$(`[data-o="${ds.o}"]`, panel).forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (ds.x) { const n = +ds.x; p.x.has(n) ? p.x.delete(n) : p.x.add(n); b.setAttribute('aria-pressed', p.x.has(n)); }
  else if (ds.q) { p.q = Math.min(12, Math.max(1, p.q + +ds.q)); $('output', panel).textContent = p.q; }
  else if (b.classList.contains('add')) {
    const d = D[i];
    addBag(i, unit(i), p.q, d.opts.map((o, k) => o[1][p.o[k]][0]).concat([...p.x].map(n => d.extras[n][0])).join(', '));
    const c = $('.cup-wrap', scene);
    anim(c, [{ transform: 'translate(-50%,-50%)' }, { transform: 'translate(-50%,-54%) scale(1.05) rotate(3deg)' }, { transform: 'translate(-50%,-50%)' }], { duration: 650, easing: EASE });
  }
  const s = $('.sum', panel); if (s) s.textContent = inr(unit(i) * p.q);
});
panel.addEventListener('submit', e => e.preventDefault());

/* ---------- Pictures are fetched when a drink is about to be needed ---------- */
const fetched = new Map();
const picture = n => {
  if (!fetched.has(n)) fetched.set(n, new Promise(done => { const img = new Image(); img.onload = img.onerror = done; img.src = IMG(n); }));
  return fetched.get(n);
};
const worldPictures = i => Promise.all(['cup-' + D[i].id, ...D[i].items.map(x => x[0])].map(picture));
/* Fetch the drinks on either side while the browser is idle */
const loadNear = i => (window.requestIdleCallback || setTimeout)(() => [1, D.length - 1].forEach(k => worldPictures((i + k) % D.length)));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Switching worlds ---------- */
// Logo arrow shades for each drink: [on the drink's own background, on dark surfaces]
const SHADES = {
  matcha: [['#eef5a8', '#c3d46b', '#98b83a']],
  caramel: [['#ffdca3', '#f0b76c', '#dc8c38']],
  strawberry: [['#d9304f', '#b4163f', '#860c2e'], ['#ffd3de', '#ff93ac', '#f4658a']],
  mango: [['#d9560c', '#b83d06', '#8c2c04'], ['#ffe49a', '#ffc04a', '#ff9a24']],
  berry: [['#efe8ff', '#d4c6f6', '#aa96ee']],
  mocha: [['#f8e8cf', '#dcc5a4', '#bc9568']],
};
function shadeLogo(id) {
  const [on, dark = on] = SHADES[id], s = document.documentElement.style;
  on.forEach((c, k) => { s.setProperty('--b' + (k + 1), c); s.setProperty('--d' + (k + 1), dark[k]); });
}
function paint(i) {
  const d = D[i], r = document.documentElement; colours(r, d);
  shadeLogo(d.id); r.style.setProperty('--hdr', d.hdr); r.style.setProperty('--tag', d.c.accent);
  hero.classList.toggle('light', !!d.light); document.documentElement.classList.toggle('on-light', !!d.light);
  $('meta[name=theme-color]').content = d.c.bg;
  $('#now').textContent = pad2(i + 1); $('#bar').style.width = (i + 1) / D.length * 100 + '%';
  $$('#thumbs button').forEach((b, n) => b.setAttribute('aria-current', n === i));
}
function enterText(el, delay) {
  [...el.children].forEach((c, k) => anim(c, [{ opacity: 0, transform: 'translateY(26px)', filter: 'blur(7px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 750, delay: delay + k * 70, easing: EASE, fill: 'backwards' }));
}
function go(to, dir) {
  to = (to + D.length) % D.length;
  if (busy) { queued = [to, dir]; return; } // always remember the latest choice
  if (to === cur) return;
  busy = true;
  dir = dir || (to > cur ? 1 : -1);
  const d = D[to], oldS = scene, oldW = wordEl, oldB = bgEl, w = innerWidth;

  // Old text and panel contents leave
  [...info.children].forEach((c, k) => anim(c, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-46 * dir}px)`, filter: 'blur(6px)' }], { duration: 300, delay: k * 22, easing: 'ease-in', fill: 'forwards' }));
  if (panel.firstElementChild) anim(panel.firstElementChild, [{ opacity: 1 }, { opacity: 0, filter: 'blur(8px)' }], { duration: 280, fill: 'forwards' });

  // Old drink tilts, slides away and its ingredients scatter
  const oc = $('.cup', oldS);
  anim(oc, [{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: `translate(${-.1 * w * dir}px,0) rotate(${-5 * dir}deg)`, opacity: .9, filter: 'blur(0)', offset: .35 }, { transform: `translate(${-.42 * w * dir}px,30px) rotate(${-17 * dir}deg) scale(.86)`, opacity: 0, filter: 'blur(9px)' }], { duration: 820, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' });
  $$('.it', oldS).forEach((e, k) => {
    const x = +e.dataset.x, y = +e.dataset.y;
    anim(e, [{ opacity: 1, translate: '0 0', rotate: '0deg' }, { opacity: 0, translate: `${(-.3 - (k % 4) * .07) * w * dir + x * .25}px ${y * .4}px`, rotate: `${-60 * dir * (k % 2 ? 1 : -1)}deg` }], { duration: 620 + (k % 5) * 70, delay: 60 + k * 12, easing: 'cubic-bezier(.5,0,.75,.5)', fill: 'forwards' });
  });
  // Old word slides off
  $$('i', oldW).forEach((e, k) => anim(e, [{ transform: 'none', opacity: 1 }, { transform: `translateX(${-110 * dir}%) skewX(${12 * dir}deg)`, opacity: 0 }], { duration: 520, delay: k * 26, easing: 'ease-in', fill: 'forwards' }));
  anim(oldW, [{ opacity: 1 }, { opacity: 0 }], { duration: 620, delay: 120, fill: 'forwards' });

  // Wait for the old drink to leave and the new pictures to arrive, but never for long
  Promise.all([wait(calm ? 0 : 230), Promise.race([worldPictures(to), wait(1200)])]).then(() => {
    cur = to; paint(to); loadNear(to);
    bgEl = makeBg(d); wordEl = makeWord(d); scene = makeScene(d);
    const at = dir > 0 ? '104% 46%' : '-4% 46%';
    // New colour grows across the screen as a circle
    anim(bgEl, [{ clipPath: `circle(0% at ${at})` }, { clipPath: `circle(150% at ${at})` }], { duration: 1050, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'backwards' }).onfinish = () => oldB.remove();
    // New word climbs in letter by letter
    $$('i', wordEl).forEach((e, k) => anim(e, [{ transform: 'translateY(112%)' }, { transform: 'none' }], { duration: 900, delay: 70 + k * 45, easing: EASE, fill: 'backwards' }));
    // New drink swings in with a soft overshoot
    anim($('.cup', scene), [{ transform: `translate(${.62 * w * dir}px,20px) rotate(${20 * dir}deg) scale(.86)`, opacity: 0, filter: 'blur(14px)' }, { transform: `translate(${.14 * w * dir}px,4px) rotate(${6 * dir}deg) scale(.96)`, opacity: 1, filter: 'blur(3px)', offset: .5 }, { transform: `translate(${-.008 * w * dir}px,0) rotate(${-2 * dir}deg) scale(1.02)`, filter: 'blur(0)', offset: .8 }, { transform: 'none', filter: 'blur(0)' }], { duration: 1150, delay: 60, easing: 'ease-out', fill: 'backwards' });
    $$('.it', scene).forEach((e, k) => {
      const x = +e.dataset.x, y = +e.dataset.y, sp = e.classList.contains('sp');
      anim(e, sp ? [{ opacity: 0, scale: .2, translate: `${-x * .6}px ${-y * .4}px` }, { opacity: 1, scale: 1.08, offset: .7 }, { opacity: 1, scale: 1, translate: '0 0' }]
        : [{ opacity: 0, translate: `${(.3 + (k % 4) * .08) * w * dir}px ${(k % 2 ? -1 : 1) * 90}px`, rotate: `${110 * dir}deg`, scale: .5 }, { opacity: 1, offset: .5 }, { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1 }],
        { duration: sp ? 800 : 1050 + (k % 4) * 90, delay: sp ? 560 + k * 60 : 180 + k * 34, easing: EASE, fill: 'backwards' });
    });
    setTimeout(() => { showInfo(d, to); showPanel(to); enterText(info, 0); enterText(panel.firstElementChild, 60); }, calm ? 0 : 360);
    setTimeout(() => { oldS.remove(); oldW.remove(); }, calm ? 20 : 700);
    setTimeout(() => { busy = false; if (queued) { const q = queued; queued = null; go(...q); } }, calm ? 30 : 1000);
  });
}

/* ---------- Dock, keys, dragging ---------- */
D.forEach((d, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', d.light ? d.c.bg : d.card === '#17100e' ? '#2b1c17' : d.card);
  b.setAttribute('aria-label', d.name); b.innerHTML = `<img alt="" draggable="false" src="${IMG('cup-' + d.id)}">`; b.onclick = () => go(i); $('#thumbs').append(b);
});
$('#next').onclick = () => go(cur + 1, 1);
$('#prev').onclick = () => go(cur - 1, -1);
$('[data-next]').addEventListener('click', () => go(cur + 1, 1));
addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return; // leave browser shortcuts alone
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || scrollY > innerHeight * .6 || bag.classList.contains('open')) return;
  if (e.key === 'ArrowRight') go(cur + 1, 1);
  if (e.key === 'ArrowLeft') go(cur - 1, -1);
});
let dn = null, dx = 0, dxS = 0;
hero.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.panel,.dock')) return; dn = { x: e.clientX, t: e.timeStamp, id: e.pointerId }; });
addEventListener('pointermove', e => {
  if (!dn || e.pointerId !== dn.id) return;
  dx = e.clientX - dn.x;
  if (Math.abs(dx) > 6 && !hero.classList.contains('drag')) hero.classList.add('drag');
});
const up = e => {
  if (!dn || e.pointerId !== dn.id) return;
  const fast = Math.abs(dx) / Math.max(1, e.timeStamp - dn.t) > .45;
  if (e.type === 'pointerup' && (Math.abs(dx) > innerWidth * .11 || (fast && Math.abs(dx) > 34))) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  dn = null; dx = 0; hero.classList.remove('drag');
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);

/* ---------- 3D depth that follows the pointer ---------- */
let tx = 0, ty = 0, mx = 0, my = 0;
hero.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
hero.addEventListener('pointerleave', () => { tx = ty = 0; });
function place() {
  const u = U(), phone = innerWidth <= 900, k = phone ? .8 : 1;
  if (!scene) return;
  $$('.scene', stage).forEach(s => {
    $$('.it', s).forEach(e => {
      const z = +e.dataset.z / 100;
      e.style.transform = `translate3d(${(+e.dataset.x * (phone ? .62 : 1) - mx * z * 34) * u + dxS * (.3 + z * .5)}px,${(+e.dataset.y * k - my * z * 24) * u}px,${(e.classList.contains('back') ? -75 : 45 + z * 45) * u}px)`;
    });
    const rig = $('.cup-rig', s);
    rig.style.transform = `translate3d(${mx * -8 * u + dxS * .75}px,${(24 + my * -6) * u * k}px,${30 * u}px) rotateY(${mx * 13 + dxS * .02}deg) rotateX(${my * -7}deg) rotateZ(${dxS * .022}deg)`;
    rig.parentNode.firstChild.style.marginLeft = dxS * .75 + 'px';
    $('.gloss', s).style.setProperty('--gx', 50 - mx * 46 + '%');
  });
  if (wordEl) wordEl.style.transform = `translate(${mx * 16 * u + dxS * .22}px,${my * 8 * u}px)`;
  panel.style.setProperty('--ry', mx * -4 + 'deg'); panel.style.setProperty('--rx', my * 3 + 'deg');
}
function tick() {
  if (scrollY < innerHeight * 1.600) {
    const e = calm ? 1 : .075;
    mx += ((calm ? 0 : tx) - mx) * e; my += ((calm ? 0 : ty) - my) * e; dxS += (dx - dxS) * .18; place();
  }
  requestAnimationFrame(tick);
}
addEventListener('resize', () => { if (wordEl) fitWord(wordEl.firstChild, D[cur].word); fitCards(); });

/* ---------- Menu ---------- */
const CARD_ART = [['sprig', 'ice'], ['bean-b', 'ice'], ['strawberry-half', 'strawberry'], ['passionfruit', 'mango-cube'], ['blueberry', 'blueberry'], ['choc-curl', 'bean-a']];
$('#cards').innerHTML = D.map((d, i) => `<article class="card reveal" data-g="${d.group}" style="--c:${d.card};--k:${d.c.ink};--a:${d.c.accent};--o:${d.c.on}"><div class="card-word">${d.word}</div><img class="card-cup" alt="${d.name}" loading="lazy" src="${IMG('cup-' + d.id)}"><img class="card-a" alt="" loading="lazy" src="${IMG(CARD_ART[i][0])}"><img class="card-b" alt="" loading="lazy" src="${IMG(CARD_ART[i][1])}"><div class="card-txt"><span class="k">${d.kind}</span><div class="card-row"><h3>${d.name}</h3><b>${inr(d.price)}</b></div><p>${d.desc}</p><div class="card-btns"><button class="ex" type="button" data-i="${i}">Explore universe</button><button class="ad" type="button" data-i="${i}">Add +</button></div></div></article>`).join('');
function fitCards() { $$('.card').forEach((c, i) => { cv.font = '1000px Anton, Impact, sans-serif'; const w = cv.measureText(D[i].word.toUpperCase()).width / 1000; if (c.clientWidth) $('.card-word', c).style.fontSize = Math.min(c.clientWidth * .98 / w, c.clientWidth * .46) + 'px'; }); }
$('#cards').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i;
  if (b.classList.contains('ex')) { hero.scrollIntoView(); setTimeout(() => go(i), calm ? 0 : 650); }
  else addBag(i, D[i].price, 1, 'S 12oz');
});
const groups = ['All', 'Coffee', 'Creamy', 'Fruity'];
$('#tabs').innerHTML = groups.map((g, i) => `<button type="button" aria-pressed="${!i}">${g}</button>`).join('');
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; let n = 0;
  $$('#tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.card').forEach(c => { const on = b.textContent === 'All' || c.dataset.g === b.textContent; c.classList.toggle('off', !on); if (on) { c.classList.remove('reveal'); anim(c, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: n++ * 70, easing: EASE, fill: 'backwards' }); } });
  $('#menuCount').textContent = n + (n === 1 ? ' drink' : ' drinks'); fitCards();
});

/* ---------- Ingredients, banner, footer ---------- */
$('#ings').innerHTML = INGS.map((g, i) => `<article class="ing reveal" style="--c:${g[5]};--k:${g[6]};--r:${g[7]}deg"><span class="no">${pad2(i + 1)}</span><img class="s2" alt="" loading="lazy" src="${IMG(g[4])}"><img class="m" alt="" loading="lazy" src="${IMG(g[2])}"><img class="s1" alt="" loading="lazy" src="${IMG(g[3])}"><div><h3>${g[0]}</h3><p>${g[1]}</p></div></article>`).join('');
const star = c => `<svg viewBox="0 0 24 24" style="color:${c}"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z"/></svg>`;
const mq = [['Matcha', '#8fe0b5'], ['Caramel', ''], ['Strawberry', '#f0417f'], ['Mango', ''], ['Berry', '#9b8cf5'], ['Mocha', '']].map(([t, c]) => `<span class="${c ? '' : 'o'}" style="color:${c}">${t}</span><span>${star(c || '#f0c9a0')}</span>`).join('');
$('#marquee').innerHTML = mq + mq;
$('#footDrinks').innerHTML = D.map((d, i) => `<li><button type="button" data-i="${i}">${d.name}</button></li>`).join('');
$('#footDrinks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { hero.scrollIntoView(); setTimeout(() => go(+b.dataset.i), calm ? 0 : 900); } });
$('#news').addEventListener('submit', e => { e.preventDefault(); $('#newsMsg').textContent = 'Demo form: your email was not sent anywhere.'; e.target.reset(); });

/* Cards tilt in 3D under the pointer */
$$('.card,.ing').forEach(c => {
  c.addEventListener('pointermove', e => {
    if (calm || e.pointerType === 'touch') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = c.style;
    s.setProperty('--ry', (x - .5) * 11 + 'deg'); s.setProperty('--rx', (.5 - y) * 9 + 'deg'); s.setProperty('--mx', x * 2 - 1); s.setProperty('--my', y * 2 - 1); s.setProperty('--px', x * 100 + '%'); s.setProperty('--py', y * 100 + '%');
  });
  c.addEventListener('pointerleave', () => ['--rx', '--ry', '--mx', '--my'].forEach(v => c.style.removeProperty(v)));
});

/* ---------- Things that appear while scrolling ---------- */
$$('.rise').forEach(h => {
  const text = h.innerText.trim();
  h.setAttribute('aria-label', text.replace(/\n/g, ' '));
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(l => `<span class="ln" aria-hidden="true">${l.trim().split(' ').map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ')}</span>`).join('');
});
$$('blockquote').forEach(q => { q.innerHTML = q.textContent.split(' ').map(w => `<span class="w">${w} </span>`).join(''); });
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; seen.unobserve(e.target);
  const t = e.target;
  if (t.classList.contains('rise')) $$('.ch', t).forEach((c, k) => { anim(c, [{ transform: 'translateY(110%) rotate(7deg)' }, { transform: 'none' }], { duration: 900, delay: k * 26, easing: EASE, fill: 'both' }); });
  else {
    const k = [...t.parentNode.children].filter(x => !x.classList.contains('off')).indexOf(t) % 3;
    t.classList.remove('reveal');
    anim(t, t.classList.contains('ing')
      ? [{ clipPath: 'inset(100% 0 0 0 round 30px)', translate: '0 60px' }, { clipPath: 'inset(0 0 0 0 round 30px)', translate: '0 0' }]
      : [{ opacity: 0, translate: '0 110px', filter: 'blur(10px)', scale: .95 }, { opacity: 1, translate: '0 0', filter: 'blur(0)', scale: 1 }], { duration: 1050, delay: k * 120, easing: EASE, fill: 'backwards' });
  }
}), { threshold: .12 });
$$('.rise,.card,.ing').forEach(e => seen.observe(e));
const bq = $('blockquote'), bw = $$('.w', bq);
function onScroll() {
  $('#top').classList.toggle('solid', scrollY > innerHeight * .12);
  const r = bq.getBoundingClientRect(), p = (innerHeight * .92 - r.top) / (innerHeight * .5);
  bw.forEach((w, i) => w.classList.toggle('on', i / bw.length < p));
}
addEventListener('scroll', onScroll, { passive: true });

/* ---------- Bag ---------- */
const bag = $('#bag'), shade = $('#shade');
const BAG_KEY = 'havesome-bag';
/* The saved bag, keeping only lines that still make sense. Storage can be blocked or hold old data. */
function savedBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY)).filter(l => D[l.i] && l.each > 0 && Number.isInteger(l.q) && l.q > 0 && /^[^<>&]*$/.test(l.note));
  } catch { return []; }
}
let lines = savedBag();
function addBag(i, each, q, note) {
  const same = lines.find(l => l.i === i && l.note === note); same ? (same.q += q) : lines.push({ i, each, q, note });
  drawBag(); const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); openBag(true);
}
function drawBag() {
  try { localStorage.setItem(BAG_KEY, JSON.stringify(lines)); } catch { /* the bag still works for this visit */ }
  const n = lines.reduce((s, l) => s + l.q, 0), c = $('#bagCount'); c.textContent = n; c.hidden = !n;
  $('#bagList').innerHTML = lines.length ? lines.map((l, k) => `<li style="--c:${D[l.i].card}"><span class="pic"><img alt="" src="${IMG('cup-' + D[l.i].id)}"></span><div><h3>${D[l.i].name} × ${l.q}</h3><small>${l.note}</small><button class="rm" type="button" data-k="${k}">Remove</button></div><b>${inr(l.each * l.q)}</b></li>`).join('') : '<li class="empty">Your bag is empty.</li>';
  $('#bagTotal').textContent = inr(lines.reduce((s, l) => s + l.each * l.q, 0)); $('#checkout').disabled = !lines.length; $('#bagMsg').textContent = '';
}
function openBag(o) { bag.classList.toggle('open', o); bag.inert = !o; shade.hidden = !o; if (o) $('#bagClose').focus({ preventScroll: true }); else $('#bagBtn').focus({ preventScroll: true }); }
$('#bagBtn').onclick = () => openBag(true); $('#bagClose').onclick = shade.onclick = () => openBag(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && bag.classList.contains('open')) openBag(false); });
$('#bagList').addEventListener('click', e => { const b = e.target.closest('.rm'); if (b) { lines.splice(+b.dataset.k, 1); drawBag(); } });
$('#checkout').onclick = () => { $('#bagMsg').textContent = 'Demo shop: checkout is not connected yet.'; };

/* ---------- Social links: fill in your own; empty ones are not shown ---------- */
const SOCIAL = {
  Instagram: '',
  TikTok: '',
  Pinterest: '',
};
const links = Object.entries(SOCIAL).filter(([, url]) => url);
$('#follow ul').innerHTML = links.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${name} ↗</a></li>`).join('');
$('#follow').hidden = !links.length;

/* ---------- Opening ---------- */
const intro = $('#intro');
/* The logo plays on load, hover and tap, and always finishes */
const playLogo = l => { if (calm || l.classList.contains('play')) return; l.classList.add('play'); setTimeout(() => l.classList.remove('play'), 1500); };
$$('.hs').forEach(l => ['pointerenter', 'focus', 'click'].forEach(n => l.addEventListener(n, () => playLogo(l))));
$('.intro-items').innerHTML = [['strawberry', 18, 30, 5], ['leaf', 62, 18, 4], ['ice', 46, 72, 7], ['strawberry', 72, 76, 8], ['leaf', 27, 66, 4], ['blueberry', 88, 36, 5], ['bean-b', 8, 80, 5]].map(([n, x, y, w]) => `<img alt="" src="${IMG(n)}" style="left:${x}%;top:${y}%;width:${w}vw">`).join('');
function start() {
  bgEl = makeBg(D[0]); wordEl = makeWord(D[0]); scene = makeScene(D[0]); paint(0); showInfo(D[0], 0); showPanel(0); drawBag(); fitCards(); onScroll(); tick();
}
let opened = false;
function open() {
  if (opened) return; opened = true;
  document.body.classList.remove('loading');
  anim(intro, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 950, easing: 'cubic-bezier(.75,0,.2,1)', fill: 'forwards' }).onfinish = () => intro.remove();
  anim($('.intro-mark'), [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-90px)', opacity: .2 }], { duration: 900, easing: 'ease-in', fill: 'forwards' });
  $$('i', wordEl).forEach((e, k) => anim(e, [{ transform: 'translateY(112%)' }, { transform: 'none' }], { duration: 1000, delay: 250 + k * 55, easing: EASE, fill: 'backwards' }));
  anim($('.cup', scene), [{ transform: 'translateY(26vh) scale(.8) rotate(-8deg)' }, { transform: 'none' }], { duration: 1300, delay: 150, easing: EASE, fill: 'backwards' });
  $$('.it', scene).forEach((e, k) => anim(e, [{ opacity: 0, scale: .2, translate: `${-e.dataset.x * .7}px ${-e.dataset.y * .7}px`, rotate: '-60deg' }, { opacity: 1, scale: 1, translate: '0 0', rotate: '0deg' }], { duration: 1200, delay: 620 + k * 45, easing: EASE, fill: 'backwards' }));
  enterText(info, 950); anim(panel, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, delay: 1000, fill: 'backwards' }); enterText(panel.firstElementChild, 1100);
  anim($('.dock'), [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: 1150, easing: EASE, fill: 'backwards' });
  anim($('#top'), [{ opacity: 0, translate: '0 -30px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: 800, easing: EASE, fill: 'backwards' });
}
$('#skip').onclick = open;
// The first drink loads behind the curtain, its neighbours when the browser has time
worldPictures(0).then(() => loadNear(0));
const fonts = document.fonts ? Promise.all(['400 40px Anton', 'italic 400 40px Lora', '500 14px Sora'].map(f => document.fonts.load(f))).catch(() => 0) : Promise.resolve();
Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]).then(() => {
  start();
  if (calm) return open();
  playLogo($('.intro-logo'));
  anim($('.intro-line'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 900, delay: 500, easing: EASE, fill: 'backwards' });
  anim($('.intro p'), [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 800, fill: 'backwards' });
  $$('.intro-items img').forEach((e, k) => anim(e, [{ transform: `translate(${k % 2 ? 60 : -60}px,60px) rotate(0deg)` }, { transform: `translate(${k % 2 ? -50 : 70}px,-60px) rotate(${k % 2 ? -70 : 80}deg)` }], { duration: 4200, easing: 'linear', fill: 'both' }));
  setTimeout(open, 2300);
});
})();
