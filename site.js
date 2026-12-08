/* Inner pages: one header, one footer, language, bag count and search, shared by products, product, corporate and factory. */
import { mountSearch } from './search.js?v=1';
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const pad = n => String(n).padStart(2, '0');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

export const CAT = await (await fetch('assets/catalog.json?v=2')).json();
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
    track: 'Sipariş takibi', ret: 'İade ve değişim', contact: 'İletişim', concept: 'Tasarım konsepti', priv: 'Gizlilik ve çerezler', terms: 'Mesafeli satış', allProd: 'Tüm ürünler', skip: 'İçeriğe geç', uretim: 'Üretim Gücümüz', katalog: 'E-katalog', iletisim: 'İletişim', menu: 'Menü', since: '2006’dan beri · 21. yıl' },
  en: { prod: 'Products', sets: 'Seasonal sets', corp: 'Corporate', fab: 'Factory', search: 'Search', bag: 'Bag', close: 'Close', ph: 'Search by product code or name', go: 'Search',
    fTel: 'Orders, quotes and support', fCats: 'Categories', fMore: 'More categories', fCorp: 'Corporate', fHelp: 'Help', fSoc: 'Follow', about: 'About us', quote: 'Request a quote', dealer: 'Distribution and export', factory: 'Factory',
    track: 'Order tracking', ret: 'Returns and exchanges', contact: 'Contact', concept: 'Design concept', priv: 'Privacy and cookies', terms: 'Distance sales', allProd: 'All products', skip: 'Skip to content', uretim: 'Production', katalog: 'E-catalogue', iletisim: 'Contact', menu: 'Menu', since: 'Since 2006 · our 21st year' },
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
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></symbol>
</svg>`;

/* ---------- bag: shared with the homepage through localStorage ---------- */
export function bagCount() { return +localStorage.getItem('alinaBag') || 0; }
export function addToBag(n = 1) {
  const v = bagCount() + n; localStorage.setItem('alinaBag', v);
  const c = $('#count'); if (!c) return; c.textContent = v; c.classList.add('on');
}

let page = '';
const NAV = () => [['allime.html', 'Allime', 'allime'], ['uretim.html', ui('uretim'), 'uretim'], ['outlet.html', 'Outlet', 'outlet'], ['ekatalog.html', ui('katalog'), 'katalog'], ['iletisim.html', ui('iletisim'), 'iletisim']];
function header() {
  return `<a class="sr" href="#main">${ui('skip')}</a><header class="nav">
  <button class="nl burger" id="burger" aria-expanded="false" aria-controls="drawer" aria-label="${ui('menu')}"><svg class="ico"><use href="#i-menu"/></svg></button>
  <a class="logo" href="index.html" aria-label="Alina"><img src="assets/brand/alina-logo-red.png" alt="alina" width="978" height="403"></a>
  <nav class="nav-l" aria-label="${lang === 'en' ? 'Main menu' : 'Ana menü'}">
    <div class="menu"><a class="nl" id="prodBtn" href="urunler.html" aria-haspopup="true"${page === 'prod' ? ' aria-current="page"' : ''}>${ui('prod')} <svg class="ico"><use href="#i-down"/></svg></a>
      <div class="mega" id="mega"><a href="urunler.html"><small>—</small>${ui('allProd')}</a>${CATS.map((c, k) => `<a href="${catHref(c)}"><small>${pad(k + 1)}</small>${cn(c)}</a>`).join('')}</div></div>
    ${NAV().map(([h, l, k]) => `<a class="nl" href="${h}"${page === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
  </nav>
  <div class="nav-r">
    <button class="nl" id="searchBtn" aria-expanded="false" aria-controls="navFind"><svg class="ico"><use href="#i-search"/></svg><span class="hide-sm">${ui('search')}</span></button>
    <span class="sep" aria-hidden="true"></span>
    <div class="lang" role="group" aria-label="Dil / Language"><button aria-pressed="${lang === 'tr'}" data-l="tr" lang="tr">TR</button><span aria-hidden="true">/</span><button aria-pressed="${lang === 'en'}" data-l="en" lang="en">EN</button></div>
    <span class="sep" aria-hidden="true"></span>
    <button class="nl bag" aria-label="${ui('bag')}"><svg class="ico"><use href="#i-bag"/></svg><span class="count${bagCount() ? ' on' : ''}" id="count">${bagCount()}</span></button>
  </div>
</header>
<div class="nav-find" id="navFind" hidden><div class="wrap"><form class="find" id="nfForm" role="search"><div class="find-box"><svg class="ico"><use href="#i-search"/></svg>
  <input id="nfQ" placeholder="${ui('ph')}" aria-label="${ui('ph')}" autocomplete="off"><button type="submit">${ui('go')}</button></div><ul class="find-list" id="nfList" hidden></ul></form></div></div>
<div class="drawer" id="drawer" hidden><nav aria-label="${ui('menu')}"><a href="urunler.html">${ui('prod')}</a>${NAV().map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</nav></div>`;
}
function footer() {
  const A = 'https://www.alina.com.tr/', ext = 'target="_blank" rel="noopener"';
  return `<footer class="foot"><div class="wrap">
  <div class="foot-top"><a class="foot-mark" href="index.html" aria-label="Alina"><img src="assets/brand/alina-logo-red.png" alt="alina" width="978" height="403" loading="lazy"></a>
    <div class="foot-contact"><a href="tel:+904440518">444 05 18</a><a href="mailto:info@alina.com.tr">info@alina.com.tr</a><span>${ui('fTel')}</span></div></div>
  <div class="foot-cols">
    <div><h4>${ui('fCats')}</h4><ul>${CATS.slice(0, 7).map(c => `<li><a href="${catHref(c)}">${cn(c)}</a></li>`).join('')}</ul></div>
    <div><h4>${ui('fMore')}</h4><ul>${CATS.slice(7).map(c => `<li><a href="${catHref(c)}">${cn(c)}</a></li>`).join('')}</ul></div>
    <div><h4>${ui('fCorp')}</h4><ul><li><a href="kurumsal.html">${ui('about')}</a></li><li><a href="uretim.html">${ui('uretim')}</a></li><li><a href="ekatalog.html">${ui('katalog')}</a></li><li><a href="kurumsal.html#teklif">${ui('quote')}</a></li><li><a href="kurumsal.html#bayilik">${ui('dealer')}</a></li></ul></div>
    <div><h4>${ui('fHelp')}</h4><ul><li><a href="${A}siparistakip" ${ext}>${ui('track')}</a></li><li><a href="${A}iade-ve-de%C4%9Fi%C5%9Fim-kosullari" ${ext}>${ui('ret')}</a></li><li><a href="iletisim.html">${ui('contact')}</a></li>
      <li><a href="https://www.instagram.com/alinaiselbiseleri/" ${ext}>Instagram</a> · <a href="https://www.linkedin.com/company/alina-concept/" ${ext}>LinkedIn</a></li></ul></div>
  </div>
  <div class="foot-base"><span>© 2026 Alina · ${ui('since')} · ${ui('concept')}</span><span class="foot-legal"><a href="${A}kvkk" ${ext}>KVKK</a><a href="${A}gizlilik-cerez-politikasi" ${ext}>${ui('priv')}</a><a href="${A}mesafeli-satislar-sozlesmesi" ${ext}>${ui('terms')}</a></span></div>
</div></footer>`;
}

let onLang = () => {}, bound = false;
export function chrome(which, rerender) {
  page = which; onLang = rerender || onLang;
  document.documentElement.lang = lang;
  $('#siteHead').innerHTML = ICONS + header();
  $('#siteFoot').innerHTML = footer();
  const pb = $('#prodBtn'), mega = $('#mega'), sb = $('#searchBtn'), nf = $('#navFind');
  const bg = $('#burger'), dr = $('#drawer');
  bg.onclick = e => { e.stopPropagation(); const o = dr.hidden; dr.hidden = !o; bg.setAttribute('aria-expanded', o); document.body.classList.toggle('drawer-open', o); };
  if (!bound) { bound = true;
    const shut = () => { $('#drawer').hidden = true; $('#burger').setAttribute('aria-expanded', 'false'); document.body.classList.remove('drawer-open'); };
    document.addEventListener('click', e => { if (!e.target.closest('#drawer,#burger') && !$('#drawer').hidden) shut(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); $('#navFind').hidden = true; } }); }
  sb.onclick = () => { const o = nf.hidden; nf.hidden = !o; sb.setAttribute('aria-expanded', o); if (o) setTimeout(() => $('#nfQ').focus(), 30); };
  mountSearch({ form: $('#nfForm'), input: $('#nfQ'), list: $('#nfList'), products: PRODUCTS, lang: () => lang, href: prodHref, all: q => `urunler.html?q=${encodeURIComponent(q)}` });
  $$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; localStorage.setItem('alinaLang', lang); chrome(page); onLang(); watch(); });
}

/* ---------- reveals ---------- */
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .01 }) : null;
export function watch() { $$('.rv').forEach(el => { if (!io) el.classList.add('in'); else if (!el.classList.contains('in')) io.observe(el); }); }

/* colour swatches: every colour name in the catalogue, two-tone ones split diagonally */
export const COLHEX = { 'Siyah': '#16171a', 'Lacivert': '#1d2a44', 'Gri': '#8a8d92', 'Antrasit': '#3c3f44', 'Beyaz': '#f4f4f1', 'Kırmızı': '#c4232b', 'Neon Sarı': '#d8f21c', 'Neon Turuncu': '#ff6a13',
  'Turuncu': '#f07b1f', 'Saks Mavi': '#2747c9', 'Turkuaz': '#21b3b0', 'Bordo': '#7a1d2a', 'Mavi': '#4767a8', 'Bej': '#cdbb9a', 'Füme': '#55585e', 'Krem Rengi': '#ece3cf', 'Sarı': '#f2c919', 'Haki Yeşil': '#5d6b3f', 'Sax Mavi': '#2747c9', 'Yeşil': '#2f8f4e', 'Mavi - Beyaz': '#4767a8' };
const hexOf = c => c.split(/\s*-\s*/).map(x => COLHEX[x.trim()] || '#9a9a96');
export const swatch = c => { const h = hexOf(c); return h.length > 1 ? `linear-gradient(135deg,${h[0]} 50%,${h[1]} 50%)` : h[0]; };
/* the colour variants a product can be listed as: one per colour that has its own packshot */
export function variants(p) {
  const seen = new Set(), out = [];
  p.images.forEach((im, k) => { const key = im.color || ''; if (seen.has(key)) return; seen.add(key); out.push({ p, img: k, color: im.color || '' }); });
  return out.length ? out : [{ p, img: 0, color: '' }];
}
/* a product card, the same on every page; one card per colour, with every colour of the product as dots below */
export function card(p, k = 0, img = 0) {
  const im = p.images[img] || p.images[0], col = im.color || '', many = variants(p).length > 1;
  const href = prodHref(p) + (col && many ? `&renk=${encodeURIComponent(col)}` : '');
  const dots = p.colors.length > 1 ? `<span class="sw" aria-label="${p.colors.length} ${lang === 'en' ? 'colours' : 'renk'}">${p.colors.slice(0, 8).map(c => `<i style="background:${swatch(c)}"${c === col ? ' class="on"' : ''} title="${c}"></i>`).join('')}${p.colors.length > 8 ? `<small class="meta">+${p.colors.length - 8}</small>` : ''}</span>` : '';
  return `<li class="pc rv${many ? ' var' : ''}" style="--i:${k % 4}"><a class="pc-link" href="${href}" aria-label="${pn(p)}${col ? ', ' + col : ''}, ${p.code}"></a>
    <div class="ph"><img src="${im.img}" alt="" loading="lazy"></div>
    <button class="add" data-code="${p.code}" aria-label="${pn(p)}: ${lang === 'en' ? 'add to bag' : 'sepete ekle'}"><svg class="ico"><use href="#i-plus"/></svg></button>
    <span class="code">${p.code}${col && many ? ` · ${col}` : ''}</span><b>${pn(p)}</b>
    ${dots}
    <span class="pr">${tl(p.price)}</span></li>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pc .add'); if (!b) return; e.preventDefault(); addToBag(1);
  b.classList.add('ok'); b.innerHTML = '<svg class="ico"><use href="#i-check"/></svg>';
  setTimeout(() => { b.classList.remove('ok'); b.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg>'; }, 1400);
});
