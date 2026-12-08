/* Products: categories on the left, the grid on the right; the URL keeps the state (?kat= &set= &renk= &fiyat= &q= &sira=). */
import { $, $$, CAT, PRODUCTS, CATS, chrome, card, variants, watch, lang, cn, tl, prodHref } from './site.js?v=3';
import { mountSearch, rank } from './search.js?v=1';

const T = {
  tr: { home: 'Ana sayfa', prod: 'Ürünler', go: 'Ara', filters: 'Filtreler', cats: 'Kategoriler', sets: 'Mevsim setleri', colour: 'Renk', price: 'Fiyat', clear: 'Filtreleri temizle', sort: 'Sırala',
    all: 'Tüm ürünler', n: n => `${n} ürün`, ph: 'Ürün kodu ya da ismi girerek arama yapabilirsiniz', none: 'Bu seçime uyan ürün yok. Bir filtreyi kaldırmayı deneyin.',
    sorts: [['onerilen', 'Önerilen'], ['artan', 'Fiyat: düşükten yükseğe'], ['azalan', 'Fiyat: yüksekten düşüğe'], ['ad', 'Ada göre (A–Z)']], q: q => `“${q}” araması`,
    prices: [['0-1000', '1.000 ₺ altı'], ['1000-2500', '1.000 – 2.500 ₺'], ['2500-5000', '2.500 – 5.000 ₺'], ['5000-', '5.000 ₺ üzeri']] },
  en: { home: 'Home', prod: 'Products', go: 'Search', filters: 'Filters', cats: 'Categories', sets: 'Seasonal sets', colour: 'Colour', price: 'Price', clear: 'Clear filters', sort: 'Sort',
    all: 'All products', n: n => `${n} products`, ph: 'Search by product code or name', none: 'Nothing matches this selection. Try removing a filter.',
    sorts: [['onerilen', 'Recommended'], ['artan', 'Price: low to high'], ['azalan', 'Price: high to low'], ['ad', 'Name (A–Z)']], q: q => `Search: “${q}”`,
    prices: [['0-1000', 'Under ₺1,000'], ['1000-2500', '₺1,000 – 2,500'], ['2500-5000', '₺2,500 – 5,000'], ['5000-', 'Over ₺5,000']] },
};
const t = k => T[lang][k];
const COLOURS = [['Siyah', '#16171a', 'Black'], ['Lacivert', '#1d2a44', 'Navy'], ['Gri', '#8a8d92', 'Grey'], ['Antrasit', '#3c3f44', 'Anthracite'], ['Beyaz', '#f4f4f1', 'White'], ['Kırmızı', '#c4232b', 'Red'],
  ['Neon Sarı', '#d8f21c', 'Neon yellow'], ['Neon Turuncu', '#ff6a13', 'Neon orange'], ['Turuncu', '#f07b1f', 'Orange'], ['Saks Mavi', '#2747c9', 'Royal blue'], ['Turkuaz', '#21b3b0', 'Turquoise'], ['Bordo', '#7a1d2a', 'Burgundy']];
const base = p => new Set(p.colors.flatMap(c => c.split(/\s*-\s*/).map(x => x.trim())));

const qs = new URLSearchParams(location.search);
const S = { kat: qs.get('kat') || '', set: qs.get('set') || '', renk: new Set((qs.get('renk') || '').split(',').filter(Boolean)), fiyat: new Set((qs.get('fiyat') || '').split(',').filter(Boolean)), q: qs.get('q') || '', sira: qs.get('sira') || 'onerilen' };
const ORDER = Object.fromEntries(PRODUCTS.map((p, k) => [p.code, k]));

function list() {
  let r = S.q ? rank(PRODUCTS, S.q) : [...PRODUCTS];
  if (S.kat) r = r.filter(p => p.cats.includes(S.kat));
  if (S.set) { const s = CAT.seasons.find(x => x.key === S.set); r = r.filter(p => s?.items.includes(p.code)); }
  if (S.renk.size) r = r.filter(p => { const b = base(p); return [...S.renk].some(c => b.has(c)); });
  if (S.fiyat.size) r = r.filter(p => [...S.fiyat].some(f => { const [a, b] = f.split('-').map(Number); return p.price >= a && (!b || p.price < b); }));
  if (S.sira === 'artan') r.sort((a, b) => a.price - b.price);
  else if (S.sira === 'azalan') r.sort((a, b) => b.price - a.price);
  else if (S.sira === 'ad') r.sort((a, b) => (lang === 'en' ? a.en : a.name).localeCompare(lang === 'en' ? b.en : b.name, lang));
  else if (!S.q) r.sort((a, b) => ORDER[a.code] - ORDER[b.code]);
  return r;
}
function sync() {
  const u = new URLSearchParams();
  if (S.kat) u.set('kat', S.kat); if (S.set) u.set('set', S.set); if (S.renk.size) u.set('renk', [...S.renk].join(','));
  if (S.fiyat.size) u.set('fiyat', [...S.fiyat].join(',')); if (S.q) u.set('q', S.q); if (S.sira !== 'onerilen') u.set('sira', S.sira);
  history.replaceState(null, '', 'urunler.html' + (u.toString() ? '?' + u : ''));
}
function render() {
  const cat = CATS.find(c => c.slug === S.kat), set = CAT.seasons.find(s => s.key === S.set);
  const title = cat ? cn(cat) : set ? set[lang][0] : S.q ? t('q')(S.q) : t('prod');
  $('#shopH').textContent = title; document.title = `${title} · Alina`;
  $('#crumbCat').innerHTML = cat || set || S.q ? `<a href="urunler.html">${t('prod')}</a>` : t('prod');
  $$('.crumbs li:not(:first-child):not(#crumbCat)').forEach(x => x.remove());
  if (cat || set || S.q) $('#crumbCat').insertAdjacentHTML('afterend', `<li aria-current="page">${title}</li>`);
  $$('[data-t]').forEach(el => { const v = t(el.dataset.t); if (typeof v === 'string') el.textContent = v; });
  $('#shopQ').placeholder = t('ph'); $('#shopQ').setAttribute('aria-label', t('ph'));
  const n = (fn) => PRODUCTS.filter(fn).length;
  $('#fCats').innerHTML = `<li><button data-kat="" aria-pressed="${!S.kat}">${t('all')} <span>${PRODUCTS.length}</span></button></li>` +
    CATS.map(c => `<li><button data-kat="${c.slug}" aria-pressed="${S.kat === c.slug}">${cn(c)} <span>${c.n}</span></button></li>`).join('');
  $('#fSets').innerHTML = CAT.seasons.map(s => `<li><button data-set="${s.key}" aria-pressed="${S.set === s.key}">${s[lang][0]} <span>${s.items.length}</span></button></li>`).join('');
  const present = new Set(PRODUCTS.flatMap(p => [...base(p)]));
  $('#fColors').innerHTML = COLOURS.filter(c => present.has(c[0])).map(([k, h, en]) => `<button data-renk="${k}" aria-pressed="${S.renk.has(k)}" style="background:${h}" title="${lang === 'en' ? en : k}" aria-label="${lang === 'en' ? en : k}"></button>`).join('');
  $('#fPrice').innerHTML = t('prices').map(([k, l]) => `<label><input type="checkbox" data-fiyat="${k}"${S.fiyat.has(k) ? ' checked' : ''}> ${l} <span class="meta">(${n(p => { const [a, b] = k.split('-').map(Number); return p.price >= a && (!b || p.price < b); })})</span></label>`).join('');
  $('#sort').innerHTML = t('sorts').map(([k, l]) => `<option value="${k}"${S.sira === k ? ' selected' : ''}>${l}</option>`).join('');
  const chips = [...[...S.renk].map(c => ['renk', c, lang === 'en' ? COLOURS.find(x => x[0] === c)?.[2] : c]), ...[...S.fiyat].map(f => ['fiyat', f, t('prices').find(x => x[0] === f)?.[1]]), ...(S.q ? [['q', S.q, `“${S.q}”`]] : [])];
  $('#chips').innerHTML = chips.map(([k, v, l]) => `<button data-chip="${k}" data-v="${v}">${l}<svg class="ico"><use href="#i-x"/></svg></button>`).join('');
  const r = list();
  $('#resCount').textContent = t('n')(r.length);
  // every colour with its own photo gets a card, and a product's colours always sit next to each other
  const cards = r.flatMap(p => { const v = variants(p); const keep = S.renk.size ? v.filter(x => [...S.renk].some(c => x.color.includes(c))) : v; return keep.length ? keep : [v[colourImage(p)] || v[0]]; });
  $('#grid').innerHTML = cards.map((x, k) => card(x.p, k, x.img)).join('');
  $('#empty').hidden = !!r.length; $('#empty').textContent = t('none');
  sync(); watch();
}
/* with a colour filter on, show the matching colour's packshot when the product has one */
function colourImage(p) { if (!S.renk.size) return 0; const k = p.images.findIndex(x => x.color && [...S.renk].some(c => x.color.includes(c))); return Math.max(0, k); }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-kat],[data-set],[data-renk],[data-chip]'); if (!b) return;
  if (b.dataset.kat != null) { S.kat = b.dataset.kat; S.set = ''; }
  else if (b.dataset.set) { S.set = S.set === b.dataset.set ? '' : b.dataset.set; S.kat = ''; }
  else if (b.dataset.renk) { S.renk.has(b.dataset.renk) ? S.renk.delete(b.dataset.renk) : S.renk.add(b.dataset.renk); }
  else if (b.dataset.chip) { const k = b.dataset.chip, v = b.dataset.v; if (k === 'q') { S.q = ''; $('#shopQ').value = ''; } else S[k].delete(v); }
  render(); if (innerWidth > 980 && (b.dataset.kat != null || b.dataset.set)) scrollTo({ top: 0, behavior: 'smooth' });
});
document.addEventListener('change', e => {
  if (e.target.dataset.fiyat) { const f = e.target.dataset.fiyat; e.target.checked ? S.fiyat.add(f) : S.fiyat.delete(f); render(); }
  if (e.target.id === 'sort') { S.sira = e.target.value; render(); }
});
$('#fReset').onclick = () => { Object.assign(S, { kat: '', set: '', q: '' }); S.renk.clear(); S.fiyat.clear(); $('#shopQ').value = ''; render(); };
const fl = $('#filters'), scrim = $('#scrim');
const drawer = o => { fl.classList.toggle('open', o); scrim.classList.toggle('on', o); if (o) $('#fClose').focus(); };
$('#fOpen').onclick = () => drawer(true); $('#fClose').onclick = () => drawer(false); scrim.onclick = () => drawer(false);
addEventListener('keydown', e => { if (e.key === 'Escape') drawer(false); });

/* the search box filters the grid on Enter and offers matches as you type */
$('#shopQ').value = S.q;
const srch = mountSearch({ form: $('#shopFind'), input: $('#shopQ'), list: $('#shopList'), products: PRODUCTS, lang: () => lang, href: prodHref, all: q => `urunler.html?q=${encodeURIComponent(q)}` });
$('#shopFind').addEventListener('submit', e => { // Enter on a highlighted suggestion opens it; otherwise the grid filters in place
  if ($('#shopQ').getAttribute('aria-activedescendant')) return;
  e.preventDefault(); e.stopImmediatePropagation(); S.q = $('#shopQ').value.trim(); S.kat = ''; S.set = ''; srch.close(); render();
}, true);

chrome('prod', render);
render();
