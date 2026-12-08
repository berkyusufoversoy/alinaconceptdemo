/* Outlet: twelve catalogue pieces with sample markdowns. The discounts are illustrative for this concept, and the page says so. */
import { $, $$, PRODUCTS, CATS, chrome, watch, lang, tl, pn, cn, prodHref, swatch } from './site.js?v=4';

const OFF = [30, 20, 40, 25, 35, 20, 30, 50, 25, 40, 20, 30];
// one product per category in turn, so the outlet spans the whole range
const pick = (() => {
  const by = CATS.map(c => PRODUCTS.filter(p => p.cats[0] === c.slug && p.images[0]?.img)), out = [];
  for (let r = 0; out.length < 12 && r < 6; r++) by.forEach(l => { if (out.length < 12 && l[r] && !out.includes(l[r])) out.push(l[r]); });
  return out.map((p, k) => ({ p, off: OFF[k], now: Math.round(p.price * (1 - OFF[k] / 100) / 10) * 10 }));
})();

const T = {
  tr: { title: 'Outlet · Alina İş Elbiseleri', home: 'Ana sayfa', h1: 'Outlet', lead: 'Seçili iş kıyafetlerinde indirimli fiyatlar. Bedeninizi bulduğunuzda kaçırmayın.',
    note: 'Konsept gösterimi: bu sayfadaki indirim oranları örnektir, Alina’nın güncel fiyatlarını ya da kampanyalarını yansıtmaz.',
    all: 'Tümü', sort: 'Sırala', sorts: [['off', 'En yüksek indirim'], ['asc', 'Fiyat: artan'], ['desc', 'Fiyat: azalan']], n: n => `${n} ürün`, add: 'sepete ekle', upto: n => `%${n}’ye varan indirim` },
  en: { title: 'Outlet · Alina Workwear', home: 'Home', h1: 'Outlet', lead: 'Reduced prices on selected workwear. When your size is here, take it.',
    note: 'Concept demo: the discounts on this page are examples and do not reflect Alina’s current prices or promotions.',
    all: 'All', sort: 'Sort', sorts: [['off', 'Biggest discount'], ['asc', 'Price: low to high'], ['desc', 'Price: high to low']], n: n => `${n} products`, add: 'add to bag', upto: n => `Up to ${n}% off` },
};
const t = k => T[lang][k];
let cat = 'all', sort = 'off';

function cardHtml({ p, off, now }, k) {
  const im = p.images[0];
  return `<li class="pc out rv" style="--i:${k % 4}"><a class="pc-link" href="${prodHref(p)}" aria-label="${pn(p)}, ${p.code}"></a>
    <div class="ph"><img src="${im.img}" alt="" loading="lazy"><span class="off">−%${off}</span></div>
    <button class="add" data-code="${p.code}" aria-label="${pn(p)}: ${t('add')}"><svg class="ico"><use href="#i-plus"/></svg></button>
    <span class="code">${p.code}</span><b>${pn(p)}</b>
    ${p.colors.length > 1 ? `<span class="sw">${p.colors.slice(0, 8).map(c => `<i style="background:${swatch(c)}" title="${c}"></i>`).join('')}</span>` : ''}
    <span class="pr"><s>${tl(p.price)}</s> <span class="now">${tl(now)}</span></span></li>`;
}
function render() {
  document.title = t('title');
  $('#main').innerHTML = `
  <section class="ol-hero"><div class="wrap">
    <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">Outlet</li></ol>
    <div class="ol-row"><h1 class="h1">${t('h1')}</h1><span class="ol-tag">${t('upto')(Math.max(...OFF))}</span></div>
    <p class="lead">${t('lead')}</p>
    <p class="ol-note" role="note">${t('note')}</p>
  </div></section>
  <section class="wrap al-shop">
    <div class="al-bar">
      <p class="ol-count" id="olN" aria-live="polite"></p>
      <label class="al-sort">${t('sort')}<select id="olSort">${t('sorts').map(([v, l]) => `<option value="${v}"${v === sort ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    </div>
    <ul class="pgrid" id="olGrid"></ul>
  </section>`;
  $('#olSort').onchange = e => { sort = e.target.value; grid(); };
  grid();
}
function grid() {
  const l = pick.filter(x => cat === 'all' || x.p.cats[0] === cat).sort((a, b) => sort === 'off' ? b.off - a.off : (sort === 'asc' ? 1 : -1) * (a.now - b.now));
  $('#olN').textContent = t('n')(l.length);
  $('#olGrid').innerHTML = l.map(cardHtml).join('');
  watch();
}
chrome('outlet', render);
render();
