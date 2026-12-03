/* Inner pages: one header, one footer, language, bag count and search, shared by products, product, corporate and factory. */
import { mountSearch } from './search.js?v=1';
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const pad = n => String(n).padStart(2, '0');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

export const CAT = await (await fetch('assets/catalog.json?v=1')).json();
export const PRODUCTS = CAT.products, CATS = CAT.cats;
export const byCode = Object.fromEntries(PRODUCTS.map(p => [p.code, p]));
export const prodHref = p => `urun.html?kod=${encodeURIComponent(p.code)}`;
export const catHref = c => `urunler.html?kat=${c.slug || c}`;

export let lang = localStorage.getItem('alinaLang') || (new URLSearchParams(location.search).has('en') ? 'en' : 'tr');
export const L = () => lang === 'en' ? 1 : 0;
export const tl = n => lang === 'en' ? '₺' + Math.round(n).toLocaleString('en-US') : Math.round(n).toLocaleString('tr-TR') + ' ₺';
export const pn = p => lang === 'en' ? p.en : p.name;
export const cn = c => lang === 'en' ? c.en : c.tr;

const UI = {
  tr: { prod: 'Ürünler', sets: 'Mevsim setleri', corp: 'Kurumsal', fab: 'Fabrika', search: 'Ara', bag: 'Sepet', close: 'Kapat', ph: 'Ürün kodu ya da ismi girerek arama yapabilirsiniz', go: 'Ara',
    fTel: 'Sipariş, teklif ve destek hattı', fCats: 'Kategoriler', fMore: 'Diğer kategoriler', fCorp: 'Kurumsal', fHelp: 'Yardım', fSoc: 'Takip edin', about: 'Hakkımızda', quote: 'Teklif alın', dealer: 'Bayilik ve ihracat', factory: 'Fabrika',
    track: 'Sipariş takibi', ret: 'İade ve değişim', contact: 'İletişim', concept: 'Tasarım konsepti', priv: 'Gizlilik ve çerezler', terms: 'Mesafeli satış', allProd: 'Tüm ürünler', skip: 'İçeriğe geç' },
  en: { prod: 'Products', sets: 'Seasonal sets', corp: 'Corporate', fab: 'Factory', search: 'Search', bag: 'Bag', close: 'Close', ph: 'Search by product code or name', go: 'Search',
    fTel: 'Orders, quotes and support', fCats: 'Categories', fMore: 'More categories', fCorp: 'Corporate', fHelp: 'Help', fSoc: 'Follow', about: 'About us', quote: 'Request a quote', dealer: 'Distribution and export', factory: 'Factory',
    track: 'Order tracking', ret: 'Returns and exchanges', contact: 'Contact', concept: 'Design concept', priv: 'Privacy and cookies', terms: 'Distance sales', allProd: 'All products', skip: 'Skip to content' },
};
export const ui = k => UI[lang][k];
const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>
  <symbol id="i-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="i-ne" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="i-r" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7"/></symbol>
  <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></symbol>
</svg>`;

/* ---------- bag: shared with the homepage through localStorage ---------- */
export function bagCount() { return +localStorage.getItem('alinaBag') || 0; }
export function addToBag(n = 1) {
  const v = bagCount() + n; localStorage.setItem('alinaBag', v);
  const c = $('#count'); if (!c) return; c.textContent = v; c.classList.add('on');
}

let page = '';
function header() {
  return `<a class="sr" href="#main">${ui('skip')}</a><header class="nav">
  <nav class="nav-l" aria-label="${lang === 'en' ? 'Main menu' : 'Ana menü'}">
    <div class="menu"><button class="nl" id="prodBtn" aria-expanded="false" aria-controls="mega">${ui('prod')} <svg class="ico"><use href="#i-down"/></svg></button>
      <div class="mega" id="mega" hidden><a href="urunler.html"><small>—</small>${ui('allProd')}</a>${CATS.map((c, k) => `<a href="${catHref(c)}"><small>${pad(k + 1)}</small>${cn(c)}</a>`).join('')}</div></div>
    <a class="nl hide-sm" href="index.html#setler">${ui('sets')}</a>
    <a class="nl hide-sm" href="kurumsal.html"${page === 'corp' ? ' aria-current="page"' : ''}>${ui('corp')}</a>
    <a class="nl hide-sm" href="fabrika.html"${page === 'fab' ? ' aria-current="page"' : ''}>${ui('fab')}</a>
  </nav>
  <a class="brand" href="index.html" aria-label="Alina">ALINA</a>
  <div class="nav-r">
    <button class="nl" id="searchBtn" aria-expanded="false" aria-controls="navFind"><svg class="ico"><use href="#i-search"/></svg><span class="hide-sm">${ui('search')}</span></button>
    <span class="sep" aria-hidden="true"></span>
    <div class="lang" role="group" aria-label="Dil / Language"><button aria-pressed="${lang === 'tr'}" data-l="tr" lang="tr">TR</button><span aria-hidden="true">/</span><button aria-pressed="${lang === 'en'}" data-l="en" lang="en">EN</button></div>
    <span class="sep" aria-hidden="true"></span>
    <button class="nl bag" aria-label="${ui('bag')}"><svg class="ico"><use href="#i-bag"/></svg><span class="count${bagCount() ? ' on' : ''}" id="count">${bagCount()}</span></button>
  </div>
</header>
<div class="nav-find" id="navFind" hidden><div class="wrap"><form class="find" id="nfForm" role="search"><div class="find-box"><svg class="ico"><use href="#i-search"/></svg>
  <input id="nfQ" placeholder="${ui('ph')}" aria-label="${ui('ph')}" autocomplete="off"><button type="submit">${ui('go')}</button></div><ul class="find-list" id="nfList" hidden></ul></form></div></div>`;
}
function footer() {
  const A = 'https://www.alina.com.tr/', ext = 'target="_blank" rel="noopener"';
  return `<footer class="foot"><div class="wrap">
  <div class="foot-top"><a class="foot-mark" href="index.html" aria-label="Alina">ALINA</a>
    <div class="foot-contact"><a href="tel:+904440518">444 05 18</a><a href="mailto:info@alina.com.tr">info@alina.com.tr</a><span>${ui('fTel')}</span></div></div>
  <div class="foot-cols">
    <div><h4>${ui('fCats')}</h4><ul>${CATS.slice(0, 7).map(c => `<li><a href="${catHref(c)}">${cn(c)}</a></li>`).join('')}</ul></div>
    <div><h4>${ui('fMore')}</h4><ul>${CATS.slice(7).map(c => `<li><a href="${catHref(c)}">${cn(c)}</a></li>`).join('')}</ul></div>
    <div><h4>${ui('fCorp')}</h4><ul><li><a href="kurumsal.html">${ui('about')}</a></li><li><a href="fabrika.html">${ui('factory')}</a></li><li><a href="kurumsal.html#teklif">${ui('quote')}</a></li><li><a href="kurumsal.html#bayilik">${ui('dealer')}</a></li></ul></div>
    <div><h4>${ui('fHelp')}</h4><ul><li><a href="${A}siparistakip" ${ext}>${ui('track')}</a></li><li><a href="${A}iade-ve-de%C4%9Fi%C5%9Fim-kosullari" ${ext}>${ui('ret')}</a></li><li><a href="${A}Iletisim" ${ext}>${ui('contact')}</a></li>
      <li><a href="https://www.instagram.com/alinaiselbiseleri/" ${ext}>Instagram</a> · <a href="https://www.linkedin.com/company/alina-concept/" ${ext}>LinkedIn</a></li></ul></div>
  </div>
  <div class="foot-base"><span>© 2026 Alina · ${ui('concept')}</span><span class="foot-legal"><a href="${A}kvkk" ${ext}>KVKK</a><a href="${A}gizlilik-cerez-politikasi" ${ext}>${ui('priv')}</a><a href="${A}mesafeli-satislar-sozlesmesi" ${ext}>${ui('terms')}</a></span></div>
</div></footer>`;
}

let onLang = () => {}, bound = false;
export function chrome(which, rerender) {
  page = which; onLang = rerender || onLang;
  document.documentElement.lang = lang;
  $('#siteHead').innerHTML = ICONS + header();
  $('#siteFoot').innerHTML = footer();
  const pb = $('#prodBtn'), mega = $('#mega'), sb = $('#searchBtn'), nf = $('#navFind');
  pb.onclick = e => { e.stopPropagation(); const o = mega.hidden; mega.hidden = !o; pb.setAttribute('aria-expanded', o); };
  if (!bound) { bound = true;
    document.addEventListener('click', e => { if (!e.target.closest('.menu')) { $('#mega').hidden = true; $('#prodBtn').setAttribute('aria-expanded', 'false'); } });
    addEventListener('keydown', e => { if (e.key === 'Escape') { $('#mega').hidden = true; $('#navFind').hidden = true; } }); }
  sb.onclick = () => { const o = nf.hidden; nf.hidden = !o; sb.setAttribute('aria-expanded', o); if (o) setTimeout(() => $('#nfQ').focus(), 30); };
  mountSearch({ form: $('#nfForm'), input: $('#nfQ'), list: $('#nfList'), products: PRODUCTS, lang: () => lang, href: prodHref, all: q => `urunler.html?q=${encodeURIComponent(q)}` });
  $$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; localStorage.setItem('alinaLang', lang); chrome(page); onLang(); watch(); });
}

/* ---------- reveals ---------- */
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .01 }) : null;
export function watch() { $$('.rv').forEach(el => { if (!io) el.classList.add('in'); else if (!el.classList.contains('in')) io.observe(el); }); }

/* a product card, the same on every page */
export function card(p, k = 0, img = 0) {
  const im = p.images[img] || p.images[0];
  return `<li class="pc rv" style="--i:${k % 4}"><a class="pc-link" href="${prodHref(p)}" aria-label="${pn(p)}, ${p.code}"></a>
    <div class="ph"><img src="${im.img}" alt="" loading="lazy"></div>
    <button class="add" data-code="${p.code}" aria-label="${pn(p)}: ${lang === 'en' ? 'add to bag' : 'sepete ekle'}"><svg class="ico"><use href="#i-plus"/></svg></button>
    <span class="code">${p.code}</span><b>${pn(p)}</b>
    ${p.images.length > 1 || p.colors.length > 1 ? `<span class="sw" aria-label="${p.colors.length} ${lang === 'en' ? 'colours' : 'renk'}">${p.images.filter(x => x.hex).map(x => `<i style="background:${x.hex}"></i>`).join('')}${p.colors.length > p.images.length ? `<small class="meta">+${p.colors.length - p.images.length}</small>` : ''}</span>` : ''}
    <span class="pr">${tl(p.price)}</span></li>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pc .add'); if (!b) return; e.preventDefault(); addToBag(1);
  b.classList.add('ok'); b.innerHTML = '<svg class="ico"><use href="#i-check"/></svg>';
  setTimeout(() => { b.classList.remove('ok'); b.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg>'; }, 1400);
});
