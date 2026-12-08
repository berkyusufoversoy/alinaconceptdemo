/* Allime: Alina's everyday clothing brand, sold straight to the wearer. A small online store: the real Allime pieces from alina.com.tr,
   colours of one model listed side by side, a quick view with gallery, colour, size and quantity. */
import { $, $$, chrome, watch, lang, tl, addToBag, swatch } from './site.js?v=6';

const DESC = {
  lina: ['Çift taraflı yelek: iki renk, tek parça. Dış kumaş %100 polyester, iç kumaş %100 polyester.', 'Reversible vest: two colours in one piece. Outer fabric 100% polyester, inner fabric 100% polyester.'],
  cool: ['Gündelik kullanım için yelek. Dış kumaş %100 polyester, iç kumaş %100 polyester.', 'An everyday vest. Outer fabric 100% polyester, inner fabric 100% polyester.'],
  eso: ['Çift taraflı polar ceket, kapüşonlu. %100 polyester anti-pilling polar, 400 gsm.', 'Reversible hooded fleece jacket. 100% polyester anti-pilling fleece, 400 gsm.'],
  paul: ['Klasik yelek. Dış kumaş %100 polyester, iç kumaş %100 polyester.', 'A classic vest. Outer fabric 100% polyester, inner fabric 100% polyester.'],
};
const FAM = { lina: ['Lina Yelek', 'Lina Vest', 'yelek'], cool: ['Cool Lina Yelek', 'Cool Lina Vest', 'yelek'], eso: ['Eso Deep Polar Ceket', 'Eso Deep Fleece Jacket', 'polar'], paul: ['Paul Yelek', 'Paul Vest', 'yelek'] };
const CEN = { 'Kırmızı': 'Red', 'Sarı': 'Yellow', 'Sax Mavi': 'Saxe Blue', 'Haki Yeşil': 'Khaki Green', 'Gri': 'Grey', 'Gri - Turuncu': 'Grey - Orange', 'Lacivert - Mavi': 'Navy - Blue', 'Siyah - Kırmızı': 'Black - Red', 'Siyah - Yeşil': 'Black - Green', 'Siyah': 'Black' };
const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];
const SRC = 'https://www.alina.com.tr/';
// lead photo first: for the reversible Lina vests, the side that shows the colour
const LEAD = { a00: [3, 0, 1, 2], a01: [1, 0, 3, 2], a02: [2, 0, 1, 3], a03: [3, 0, 1, 2] };
const P = [
  ['a00', 'lina', 'Kırmızı', 1600, 'lina-yelek-kırmızı'], ['a01', 'lina', 'Sarı', 1600, 'lina-yelek-sarı'], ['a02', 'lina', 'Sax Mavi', 1600, 'lina-yelek-çift-taraflı---içi-sax-mavi'], ['a03', 'lina', 'Haki Yeşil', 1600, 'lina-yelek-haki-yeşil'],
  ['a04', 'cool', '', 1800, 'cool-lina-yelek'],
  ['a05', 'eso', 'Gri - Turuncu', 1250, 'eso-deep-polar-ceket-gri---turuncu-'], ['a06', 'eso', 'Lacivert - Mavi', 1250, 'eso-deep-polar-ceket-lacivert---mavi-'], ['a07', 'eso', 'Siyah - Kırmızı', 1250, 'eso-deep-polar-ceket-siyah---kırmızı-'], ['a08', 'eso', 'Siyah - Yeşil', 1250, 'eso-deep-polar-ceket-siyah---yeşil'],
  ['a09', 'paul', 'Siyah', 950, 'paul-yelek-siyah'],
].map(([id, fam, col, price, url], k) => ({ id, fam, col, price, url: SRC + url, k, imgs: (LEAD[id] || [0, 1, 2, 3]).map(j => `assets/allime/${id}-${j}.jpg`) }));
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const sibs = p => P.filter(x => x.fam === p.fam);

const T = {
  tr: { title: 'Allime · Günlük giyim · Alina', home: 'Ana sayfa', kick: 'Alina’nın günlük giyim markası', lead: 'Her gün giyilecek yelekler ve polar ceketler. Doğrudan Alina’dan size, S’den 4XL’e.',
    shop: 'Koleksiyonu gör', u: [['Çift taraflı', 'Lina yelek ve Eso Deep polar tersine çevrilip iki renk giyilir.'], ['S – 4XL', 'Bütün modellerde yedi beden.'], ['400 gsm polar', 'Tüylenmeye karşı anti-pilling polar.']],
    all: 'Tümü', yelek: 'Yelekler', polar: 'Polar ceketler', sort: 'Sırala', sorts: [['rec', 'Önerilen'], ['asc', 'Fiyat: artan'], ['desc', 'Fiyat: azalan']], n: n => `${n} ürün`,
    colours: n => `${n} renk`, colour: 'Renk', size: 'Beden', qty: 'Adet', add: 'Sepete ekle', added: n => `${n} adet sepete eklendi`, pick: 'Önce bedeninizi seçin.', vat: 'KDV dahil',
    details: 'Ürün bilgisi', on: 'alina.com.tr’de görüntüle', quick: 'Hızlı bak', close: 'Kapat', prev: 'Önceki fotoğraf', next: 'Sonraki fotoğraf',
    bandH: 'İşte Alina,<br>günlükte allime.', bandP: 'Alina 21 yıldır iş kıyafeti üretiyor. Allime ise Alina’nın günlük giyim markası: sahada değil, her gün giymek için.', bandCta: 'İş kıyafetlerine geçin' },
  en: { title: 'Allime · Everyday wear · Alina', home: 'Home', kick: 'Alina’s everyday clothing brand', lead: 'Vests and fleece jackets to wear every day. Straight from Alina to you, S to 4XL.',
    shop: 'Shop the collection', u: [['Reversible', 'The Lina vest and Eso Deep fleece turn inside out: two colours in one.'], ['S – 4XL', 'Seven sizes in every style.'], ['400 gsm fleece', 'Anti-pilling fleece that stays smooth.']],
    all: 'All', yelek: 'Vests', polar: 'Fleece jackets', sort: 'Sort', sorts: [['rec', 'Recommended'], ['asc', 'Price: low to high'], ['desc', 'Price: high to low']], n: n => `${n} products`,
    colours: n => `${n} colours`, colour: 'Colour', size: 'Size', qty: 'Quantity', add: 'Add to bag', added: n => `${n} added to bag`, pick: 'Choose your size first.', vat: 'VAT incl.',
    details: 'Details', on: 'View on alina.com.tr', quick: 'Quick view', close: 'Close', prev: 'Previous photo', next: 'Next photo',
    bandH: 'Alina at work,<br>allime every day.', bandP: 'Alina has made workwear for 21 years. Allime is Alina’s everyday brand: made to be worn every day, not just on site.', bandCta: 'See the workwear' },
};
const t = k => T[lang][k];
const nm = p => FAM[p.fam][lang === 'en' ? 1 : 0] + (p.col ? ' ' + (lang === 'en' ? CEN[p.col] : p.col) : '');
const cl = c => lang === 'en' ? CEN[c] || c : c;

let tab = 'all', sort = 'rec', cur = null, img = 0, size = '', qty = 1;

function cardHtml(p, k) {
  const s = sibs(p);
  return `<li class="ac rv" style="--i:${k % 4}">
    <button class="ac-hit" data-id="${p.id}" aria-label="${nm(p)}, ${t('quick')}"></button>
    <div class="ac-ph"><img src="${p.imgs[0]}" alt="" loading="lazy"><img class="alt" src="${p.imgs[1]}" alt="" loading="lazy"><span class="ac-q">${t('quick')}</span></div>
    <b>${nm(p)}</b>
    ${s.length > 1 ? `<span class="sw">${s.map(x => `<i style="background:${swatch(x.col)}"${x === p ? ' class="on"' : ''} title="${cl(x.col)}"></i>`).join('')}<small>${t('colours')(s.length)}</small></span>` : '<span class="sw"></span>'}
    <span class="pr">${tl(p.price)}</span></li>`;
}
function list() {
  let l = P.filter(p => tab === 'all' || FAM[p.fam][2] === tab);
  // colours of one model always stay together: sort whole families, keep their order inside
  if (sort !== 'rec') { const fams = [...new Set(l.map(p => p.fam))].sort((a, b) => (sort === 'asc' ? 1 : -1) * (byFam(a) - byFam(b))); l = fams.flatMap(f => l.filter(p => p.fam === f)); }
  return l;
}
const byFam = f => P.find(p => p.fam === f).price;

function render() {
  document.title = t('title');
  const cnt = k => P.filter(p => k === 'all' || FAM[p.fam][2] === k).length;
  $('#main').innerHTML = `
  <section class="al-hero">
    <div class="wrap al-grid">
      <div class="al-copy">
        <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">Allime</li></ol>
        <span class="kick">${t('kick')}</span>
        <h1 class="al-word" aria-label="Allime">allime</h1>
        <p class="lead">${t('lead')}</p>
        <a class="btn" href="#magaza">${t('shop')} <svg class="ico"><use href="#i-r"/></svg></a>
      </div>
      <div class="al-pics" aria-hidden="true">
        <img class="p1" src="assets/allime/a00-1.jpg" alt="" fetchpriority="high"><img class="p2" src="assets/allime/a05-0.jpg" alt=""><img class="p3" src="assets/allime/a02-0.jpg" alt="">
      </div>
    </div>
    <div class="wrap"><ul class="al-usp">${t('u').map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul></div>
  </section>
  <section class="wrap al-shop" id="magaza" aria-label="Allime">
    <div class="al-bar">
      <div class="al-tabs" role="tablist">${['all', 'yelek', 'polar'].map(k => `<button role="tab" aria-selected="${tab === k}" data-tab="${k}">${t(k)} <small>${cnt(k)}</small></button>`).join('')}</div>
      <label class="al-sort">${t('sort')}<select id="alSort">${t('sorts').map(([v, l]) => `<option value="${v}"${v === sort ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    </div>
    <ul class="al-grid-p" id="alGrid"></ul>
  </section>
  <section class="band dark"><div class="wrap cta-band">
    <div class="rv" style="display:grid;gap:16px;max-width:56ch"><h2 class="h2">${t('bandH')}</h2><p class="lead">${t('bandP')}</p></div>
    <div class="row rv"><a class="btn" href="urunler.html">${t('bandCta')} <svg class="ico"><use href="#i-r"/></svg></a></div>
  </div></section>
  <dialog class="qv" id="qv" aria-labelledby="qvH"></dialog>`;
  grid();
  $$('.al-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; $$('.al-tabs button').forEach(x => x.setAttribute('aria-selected', x === b)); grid(); });
  $('#alSort').onchange = e => { sort = e.target.value; grid(); };
}
function grid() {
  $('#alGrid').innerHTML = list().map(cardHtml).join('');
  watch();
}

/* ---------- quick view ---------- */
function open(id, keep) {
  cur = byId[id]; if (!keep) { img = 0; qty = 1; }
  const d = $('#qv'), s = sibs(cur);
  d.innerHTML = `<form method="dialog" class="qv-x"><button aria-label="${t('close')}"><svg class="ico"><use href="#i-x"/></svg></button></form>
  <div class="qv-gal">
    <div class="qv-main"><img id="qvImg" src="${cur.imgs[img]}" alt="${nm(cur)}">
      <button class="qv-nav l" data-d="-1" aria-label="${t('prev')}"><svg class="ico" style="transform:scaleX(-1)"><use href="#i-r"/></svg></button><button class="qv-nav r" data-d="1" aria-label="${t('next')}"><svg class="ico"><use href="#i-r"/></svg></button></div>
    <div class="qv-th">${cur.imgs.map((src, j) => `<button aria-pressed="${j === img}" data-j="${j}"><img src="${src}" alt=""></button>`).join('')}</div>
  </div>
  <div class="qv-info">
    <span class="kick">Allime</span>
    <h2 id="qvH">${nm(cur)}</h2>
    <div class="pd-price"><b>${tl(cur.price)}</b><small>${t('vat')}</small></div>
    ${s.length > 1 ? `<div class="opt"><h2>${t('colour')} <span>${cl(cur.col)}</span></h2><div class="colors-pick">${s.map(x => `<button type="button" data-sib="${x.id}" aria-pressed="${x === cur}" aria-label="${cl(x.col)}" title="${cl(x.col)}" style="background:${swatch(x.col)}"></button>`).join('')}</div></div>` : ''}
    <div class="opt"><h2>${t('size')} <span id="qvSz">${size || ''}</span></h2><div class="sizes">${SIZES.map(z => `<button type="button" data-z="${z}" aria-pressed="${z === size}">${z}</button>`).join('')}</div></div>
    <div class="buy"><div class="qty"><button type="button" data-q="-1" aria-label="-"><svg class="ico"><use href="#i-minus"/></svg></button><input id="qvQty" type="number" min="1" max="99" value="${qty}" aria-label="${t('qty')}"><button type="button" data-q="1" aria-label="+"><svg class="ico"><use href="#i-plus"/></svg></button></div>
      <button class="btn" type="button" id="qvAdd">${t('add')} <svg class="ico"><use href="#i-bag"/></svg></button></div>
    <p class="note" id="qvNote" role="status" aria-live="polite"></p>
    <div class="qv-desc"><h3>${t('details')}</h3><p>${DESC[cur.fam][lang === 'en' ? 1 : 0]}</p><p>${t('size')}: S · M · L · XL · 2XL · 3XL · 4XL</p>
      <a href="${cur.url}" target="_blank" rel="noopener">${t('on')} <svg class="ico"><use href="#i-ne"/></svg></a></div>
  </div>`;
  if (!d.open) d.showModal();
  history.replaceState(null, '', `?u=${cur.id}`);
}
const setImg = j => { img = (j + 4) % 4; $('#qvImg').src = cur.imgs[img]; $$('.qv-th button').forEach((b, k) => b.setAttribute('aria-pressed', k === img)); };
document.addEventListener('click', e => {
  const hit = e.target.closest('.ac-hit'); if (hit) { open(hit.dataset.id); return; }
  const d = $('#qv'); if (!d || !d.open) return;
  if (e.target === d) { d.close(); return; }
  const th = e.target.closest('[data-j]'); if (th) return setImg(+th.dataset.j);
  const nv = e.target.closest('.qv-nav'); if (nv) return setImg(img + +nv.dataset.d);
  const sb = e.target.closest('[data-sib]'); if (sb) return open(sb.dataset.sib, true);
  const z = e.target.closest('[data-z]'); if (z) { size = z.dataset.z; $$('[data-z]').forEach(b => b.setAttribute('aria-pressed', b === z)); $('#qvSz').textContent = size; $('#qvNote').textContent = ''; return; }
  const q = e.target.closest('[data-q]'); if (q) { qty = Math.min(99, Math.max(1, qty + +q.dataset.q)); $('#qvQty').value = qty; return; }
  if (e.target.closest('#qvAdd')) {
    const n = $('#qvNote');
    if (!size) { n.className = 'note err'; n.textContent = t('pick'); $('.sizes button').focus(); return; }
    qty = Math.min(99, Math.max(1, +$('#qvQty').value || 1)); addToBag(qty); n.className = 'note ok'; n.textContent = t('added')(qty);
  }
});
document.addEventListener('close', e => { if (e.target.id === 'qv') history.replaceState(null, '', location.pathname); }, true);
document.addEventListener('keydown', e => { const d = $('#qv'); if (d?.open && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.matches('input')) setImg(img + (e.key === 'ArrowLeft' ? -1 : 1)); });

chrome('allime', () => { const o = cur && $('#qv')?.open; render(); if (o) open(cur.id, true); });
render();
const u = new URLSearchParams(location.search).get('u'); if (byId[u]) open(u);
