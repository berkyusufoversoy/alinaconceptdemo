/* E-katalog: the Alina product catalogue (PDF from alina.com.tr), the series it holds with their pages, a viewer and a download. */
import { $, $$, chrome, watch, lang } from './site.js?v=4';

const PDF = 'assets/ekatalog/alina-e-katalog.pdf';
const SER = [ // from the catalogue's contents page; page numbers match the PDF
  [6, 9, 'Alina İş Elbiseleri hakkında', 'About Alina Workwear'],
  [10, 51, 'Alaska Hi-Vis serisi', 'Alaska Hi-Vis series'],
  [52, 67, 'Maxima FR serisi', 'Maxima FR series'],
  [68, 91, 'Softshell & Fleece Outdoor serisi', 'Softshell & Fleece Outdoor series'],
  [92, 105, 'Kot serisi', 'Denim series'],
  [106, 119, 'Teknik İş serisi', 'Technical Work series'],
  [120, 135, 'T-shirt & Sweatshirt serisi', 'T-shirt & Sweatshirt series'],
  [136, 159, 'Mutfak & Restoran serisi', 'Kitchen & Restaurant series'],
  [160, 170, 'Özel Güvenlik serisi', 'Security series'],
  [171, 179, 'Plus serisi', 'Plus series'],
  [180, 181, 'Beden tabloları ve semboller', 'Size charts and symbols'],
];
const T = {
  tr: { title: 'E-katalog · Alina İş Elbiseleri', home: 'Ana sayfa', kick: 'E-katalog', h1: 'Ürün<br>kataloğu.', lead: 'Bütün seriler tek dosyada: ürün kodları, kumaş bilgileri, standartlar ve beden tabloları.',
    facts: [['192', 'sayfa'], ['9', 'seri'], ['PDF', '32 MB']], dl: 'PDF olarak indir', open: 'Yeni sekmede aç', inH: 'Katalogda neler var', page: 'Sayfa', go: 'Bu sayfayı aç',
    vH: 'Kataloğu burada görüntüleyin', vP: 'Dosya 32 MB. Görüntüleyiciyi açtığınızda yüklenir.', vBtn: 'Görüntüleyiciyi aç', vMob: 'Telefonda kataloğu yeni sekmede açmanız ya da indirmeniz daha rahat olur.',
    cover: 'Alina ürün kataloğu kapağı', src: 'Kaynak: alina.com.tr', ctaH: 'Kataloğu beğendiniz mi?', ctaP: 'Ekibiniz için logolu, toplu sipariş teklifi alın.', cta1: 'Teklif alın', cta2: 'Ürünleri inceleyin' },
  en: { title: 'E-catalogue · Alina Workwear', home: 'Home', kick: 'E-catalogue', h1: 'Product<br>catalogue.', lead: 'Every series in one file: product codes, fabric details, standards and size charts.',
    facts: [['192', 'pages'], ['9', 'series'], ['PDF', '32 MB']], dl: 'Download the PDF', open: 'Open in a new tab', inH: 'What’s inside', page: 'Page', go: 'Open this page',
    vH: 'Read the catalogue here', vP: 'The file is 32 MB. It loads when you open the viewer.', vBtn: 'Open the viewer', vMob: 'On a phone it is easier to open the catalogue in a new tab or download it.',
    cover: 'Cover of the Alina product catalogue', src: 'Source: alina.com.tr', ctaH: 'Like what you see?', ctaP: 'Get a quote for logo workwear and bulk orders for your crew.', cta1: 'Get a quote', cta2: 'Browse products' },
};
const t = k => T[lang][k];
const pad3 = n => String(n).padStart(3, '0');

function render() {
  document.title = t('title');
  $('#main').innerHTML = `
  <section class="ek-hero"><div class="wrap ek-grid">
    <div class="ek-copy">
      <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">${t('kick')}</li></ol>
      <span class="kick">${t('kick')}</span>
      <h1 class="h1">${t('h1')}</h1>
      <p class="lead">${t('lead')}</p>
      <dl class="ek-facts">${t('facts').map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <div class="row"><a class="btn" href="${PDF}" download="Alina-E-Katalog.pdf">${t('dl')} <svg class="ico" style="transform:rotate(90deg)"><use href="#i-r"/></svg></a><a class="btn ghost" href="${PDF}" target="_blank" rel="noopener">${t('open')} <svg class="ico"><use href="#i-ne"/></svg></a></div>
    </div>
    <a class="ek-cover" href="${PDF}" target="_blank" rel="noopener" aria-label="${t('open')}"><img src="assets/ekatalog/cover.jpg" alt="${t('cover')}" fetchpriority="high"></a>
  </div></section>
  <section class="band white"><div class="wrap ek-in">
    <h2 class="h2 rv">${t('inH')}</h2>
    <ol class="ek-list">${SER.map(([a, b, tr, en], k) => `<li class="rv" style="--i:${k % 4}"><a href="${PDF}#page=${a}" target="_blank" rel="noopener"><i>${String(k + 1).padStart(2, '0')}</i><b>${lang === 'en' ? en : tr}</b><span class="mono">${t('page')} ${pad3(a)}–${pad3(b)}</span><svg class="ico" aria-label="${t('go')}"><use href="#i-ne"/></svg></a></li>`).join('')}</ol>
  </div></section>
  <section class="wrap ek-view" id="goruntule">
    <div class="ek-vh"><div><h2 class="h3">${t('vH')}</h2><p>${t('vP')}</p><p class="ek-mob">${t('vMob')}</p></div><button class="btn" id="ekOpen">${t('vBtn')}</button></div>
    <div class="ek-frame" id="ekFrame" hidden></div>
    <p class="src">${t('src')}</p>
  </section>
  <section class="band dark"><div class="wrap cta-band">
    <div class="rv" style="display:grid;gap:16px;max-width:56ch"><h2 class="h2">${t('ctaH')}</h2><p class="lead">${t('ctaP')}</p></div>
    <div class="row rv"><a class="btn" href="kurumsal.html#teklif">${t('cta1')} <svg class="ico"><use href="#i-r"/></svg></a><a class="btn ghost" href="urunler.html">${t('cta2')}</a></div>
  </div></section>`;
  $('#ekOpen').onclick = () => { const f = $('#ekFrame'); f.hidden = false; f.innerHTML = `<iframe src="${PDF}#view=FitH" title="${t('kick')}"></iframe>`; $('#ekOpen').hidden = true; f.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  watch();
}
chrome('katalog', render);
render();
