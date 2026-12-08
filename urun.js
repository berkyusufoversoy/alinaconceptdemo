/* Product detail: packshots only (no models), colour, size, quantity, the facts, and what else sits in its category. */
import { $, $$, CAT, PRODUCTS, CATS, byCode, chrome, card, watch, lang, cn, pn, tl, addToBag, catHref, prodHref } from './site.js?v=4';

const T = {
  tr: { home: 'Ana sayfa', prod: 'Ürünler', vat: 'KDV dahil', colour: 'Renk', size: 'Beden', sizeGuide: 'Beden tablosu', qty: 'Adet', add: 'Sepete ekle', added: n => `${n} adet sepete eklendi`,
    pickSize: 'Önce bedeninizi seçin.', oneSize: 'Standart beden', facts: 'Ürün bilgileri', code: 'Ürün kodu', cat: 'Kategori', fabric: 'Kumaş ve detaylar', sizes: 'Bedenler', colours: 'Renkler',
    feats: 'Öne çıkanlar', inSet: 'Bu ürün şu sette', corp: 'Ekibiniz için logolu ve toplu sipariş', corpCta: 'Kurumsal teklif alın', onSite: 'alina.com.tr’de görüntüle',
    rel: 'Aynı kategoride', nf: 'Bu kodla bir ürün bulamadık.', nfCta: 'Tüm ürünlere dönün', setCta: 'Setin tamamını görün' },
  en: { home: 'Home', prod: 'Products', vat: 'VAT incl.', colour: 'Colour', size: 'Size', sizeGuide: 'Size guide', qty: 'Quantity', add: 'Add to bag', added: n => `${n} added to bag`,
    pickSize: 'Choose your size first.', oneSize: 'One size', facts: 'Product details', code: 'Product code', cat: 'Category', fabric: 'Fabric and details', sizes: 'Sizes', colours: 'Colours',
    feats: 'Highlights', inSet: 'Part of this set', corp: 'Logo and bulk orders for your crew', corpCta: 'Request a corporate quote', onSite: 'View on alina.com.tr',
    rel: 'In the same category', nf: 'We could not find a product with this code.', nfCta: 'Back to all products', setCta: 'See the whole set' },
};
const t = k => T[lang][k];
const COLHEX = { 'Siyah': '#16171a', 'Lacivert': '#1d2a44', 'Gri': '#8a8d92', 'Antrasit': '#3c3f44', 'Beyaz': '#f4f4f1', 'Kırmızı': '#c4232b', 'Neon Sarı': '#d8f21c', 'Neon Turuncu': '#ff6a13',
  'Turuncu': '#f07b1f', 'Saks Mavi': '#2747c9', 'Turkuaz': '#21b3b0', 'Bordo': '#7a1d2a', 'Mavi': '#4767a8', 'Bej': '#cdbb9a', 'Füme': '#55585e', 'Krem Rengi': '#ece3cf', 'Sarı': '#f2c919', 'Haki Yeşil': '#5d6b3f', 'Sax Mavi': '#2747c9', 'Yeşil': '#2f8f4e', 'Mavi - Beyaz': '#4767a8' };
const hexOf = c => c.split(/\s*-\s*/).map(x => COLHEX[x.trim()] || '#9a9a96');
const swatch = c => { const h = hexOf(c); return h.length > 1 ? `linear-gradient(135deg,${h[0]} 50%,${h[1]} 50%)` : h[0]; };

const code = new URLSearchParams(location.search).get('kod') || '';
const p = byCode[code.toUpperCase()] || PRODUCTS.find(x => x.code.toLowerCase() === code.toLowerCase());
let img = 0, colour = 0, size = '', qty = 1;
if (p) {
  const rk = new URLSearchParams(location.search).get('renk'), k = rk ? p.images.findIndex(x => x.color === rk) : -1;
  if (k > -1) img = k;
  colour = Math.max(0, p.colors.indexOf(p.images[img].color));
}

function features(desc) { // the catalogue line, split into readable points
  return desc.split(/;\s*/).flatMap((part, k) => k === 0 ? [part] : part.split(/,\s*(?![^()]*\))/)).map(s => s.trim()).filter(Boolean).map(s => s[0].toLocaleUpperCase('tr') + s.slice(1));
}
function render() {
  if (!p) {
    $('#crumbs').innerHTML = `<li><a href="index.html">${t('home')}</a></li><li><a href="urunler.html">${t('prod')}</a></li>`;
    $('#pd').innerHTML = `<div style="grid-column:1/-1;padding:80px 0;display:grid;gap:20px;justify-items:start"><h1 class="h2">${t('nf')}</h1><p class="code">${code}</p><a class="btn" href="urunler.html">${t('nfCta')}</a></div>`;
    $('.related').hidden = true; return;
  }
  const cat = CATS.find(c => c.slug === p.cats[0]), set = CAT.seasons.find(s => s.items.includes(p.code));
  document.title = `${pn(p)} (${p.code}) · Alina`;
  $('#crumbs').innerHTML = `<li><a href="index.html">${t('home')}</a></li><li><a href="urunler.html">${t('prod')}</a></li><li><a href="${catHref(cat)}">${cn(cat)}</a></li><li aria-current="page">${pn(p)}</li>`;
  const sizes = p.sizes.length ? p.sizes : [t('oneSize')];
  if (!p.sizes.length) size = sizes[0];
  const facts = [[t('code'), p.code], [t('cat'), p.cats.map(c => `<a href="${catHref(c)}">${cn(CATS.find(x => x.slug === c))}</a>`).join(', ')],
    [t('fabric'), lang === 'en' ? p.descEn : p.desc], [t('sizes'), sizes.join(' · ')], ...(p.colors.length ? [[t('colours'), p.colors.join(', ')]] : [])];
  $('#pd').innerHTML = `
    <div class="pd-gal">
      <div class="pd-thumbs" ${p.images.length < 2 ? 'hidden' : ''}>${p.images.map((x, k) => `<button data-img="${k}" aria-pressed="${k === img}" aria-label="${x.color || pn(p)}"><img src="${x.img}" alt=""></button>`).join('')}</div>
      <div class="pd-main" id="pdMain"><img src="${p.images[img].img}" alt="${pn(p)}${p.images[img].color ? ', ' + p.images[img].color : ''}"></div>
    </div>
    <div class="pd-info">
      <div><span class="code">${p.code}</span><h1>${pn(p)}</h1></div>
      <div class="pd-price"><b>${tl(p.price)}</b><small>${t('vat')}</small></div>
      <p class="pd-desc">${lang === 'en' ? p.descEn : p.desc}</p>
      ${p.colors.length ? `<div class="opt"><h2>${t('colour')} <span>${p.colors[colour] || ''}</span></h2><div class="colors-pick">${p.colors.map((c, k) => `<button data-col="${k}" aria-pressed="${k === colour}" aria-label="${c}" title="${c}" style="background:${swatch(c)}"></button>`).join('')}</div></div>` : ''}
      <div class="opt"><h2>${t('size')} <span><a href="https://www.alina.com.tr/" target="_blank" rel="noopener">${t('sizeGuide')}</a></span></h2><div class="sizes">${sizes.map(s => `<button data-size="${s}" aria-pressed="${s === size}">${s.split('/')[0]}</button>`).join('')}</div></div>
      <div class="buy"><div class="qty"><button data-q="-1" aria-label="−"><svg class="ico"><use href="#i-minus"/></svg></button><input id="qty" inputmode="numeric" value="${qty}" aria-label="${t('qty')}"><button data-q="1" aria-label="+"><svg class="ico"><use href="#i-plus"/></svg></button></div>
        <button class="btn" id="add">${t('add')} <svg class="ico"><use href="#i-plus"/></svg></button></div>
      <p class="pd-note" id="note" role="status"></p>
      <div class="opt"><h2>${t('feats')}</h2><ul class="feat">${features(lang === 'en' ? p.descEn : p.desc).map(f => `<li>${f}</li>`).join('')}</ul></div>
      <dl class="facts">${facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      ${set ? `<a class="btn ghost" href="urunler.html?set=${set.key}">${t('inSet')}: ${set[lang][0]} <svg class="ico"><use href="#i-r"/></svg></a>` : ''}
      <p class="pd-note" style="margin:0">${t('corp')}: <a href="kurumsal.html#teklif">${t('corpCta')}</a> · <a href="${p.url}" target="_blank" rel="noopener">${t('onSite')}</a></p>
    </div>`;
  const rel = PRODUCTS.filter(x => x !== p && x.cats.some(c => p.cats.includes(c))).sort((a, b) => (b.cats[0] === p.cats[0]) - (a.cats[0] === p.cats[0])).slice(0, 4);
  $('#relH').textContent = t('rel'); $('#rel').innerHTML = rel.map((x, k) => card(x, k)).join('');
  watch();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-img],[data-col],[data-size],[data-q],#add'); if (!b || !p) return;
  if (b.dataset.img) { img = +b.dataset.img; const c = p.colors.indexOf(p.images[img].color); if (c > -1) colour = c; render(); }
  else if (b.dataset.col) { colour = +b.dataset.col; const k = p.images.findIndex(x => x.color === p.colors[colour]); if (k > -1) img = k; render(); }
  else if (b.dataset.size) { size = b.dataset.size; render(); }
  else if (b.dataset.q) { qty = Math.max(1, Math.min(999, (+$('#qty').value || 1) + +b.dataset.q)); $('#qty').value = qty; }
  else if (b.id === 'add') {
    const note = $('#note');
    if (!size) { note.textContent = t('pickSize'); $('.sizes button')?.focus(); return; }
    qty = Math.max(1, +$('#qty').value || 1); addToBag(qty); note.textContent = t('added')(qty);
    b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1600);
  }
});
/* hover zoom on the packshot, following the pointer */
document.addEventListener('pointermove', e => { const m = e.target.closest('#pdMain'); if (!m || e.pointerType !== 'mouse') return; const r = m.getBoundingClientRect(); m.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); m.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); });
document.addEventListener('click', e => { const m = e.target.closest('#pdMain'); if (m) m.classList.toggle('zoom'); });
document.addEventListener('pointerleave', e => { $('#pdMain')?.classList.remove('zoom'); }, true);

chrome('prod', render);
render();
