/* Üretim Gücümüz: who we are (rewritten from the alina.com.tr about page), then the production line, station by station. */
import { $, $$, chrome, watch, lang } from './site.js?v=6';

const ST = [
  { id: 'tasarim', img: ['fab/kit.jpg'], kat: [4, 'İçindekiler: bütün seriler', 'Contents: every series'],
    tr: ['Tasarım ve kartela', 'Her ürün bir ihtiyaçla başlar: sahada ne olacak, kim giyecek, hangi standart gerekiyor? Grafik tasarım ekibimiz kurumun kimliğini kumaşa, renge ve logoya çevirir.',
      ['Kullanım alanının ve sahadaki risklerin belirlenmesi', 'Renk kartelası ve kumaş seçimi', 'Logo, nakış ve baskı yerleşiminin planlanması', 'Kurum kimliğine uygun teknik çizim'], ['Teknik çizim', 'Renk ve kumaş kartı', 'Logo yerleşim planı']],
    en: ['Design and swatches', 'Every garment starts with a need: what happens on site, who wears it, which standard applies? Our graphic design team turns a company’s identity into fabric, colour and logo.',
      ['Defining the use and the risks on site', 'Choosing colours and fabric from the swatch book', 'Planning logo, embroidery and print placement', 'A technical drawing that fits the corporate identity'], ['Technical drawing', 'Colour and fabric card', 'Logo placement plan']] },
  { id: 'kalip', img: ['fab/kalip.jpg'], kat: [180, 'Beden ölçü tabloları', 'Size charts'],
    tr: ['Kalıp ve modelleme', 'Onaylanan çizim kalıp masasında ölçüye dönüşür. Kalıp önce ana bedende hazırlanır, sonra bütün bedenlere serilir; numune dikilir, denenir ve düzeltilir.',
      ['Ana bedende kalıp hazırlığı', 'Kalıbın bütün bedenlere serilmesi', 'Numune dikimi ve prova', 'Düzeltmelerin kalıba işlenmesi'], ['Onaylı kalıp seti', 'Beden tablosu', 'Onay numunesi']],
    en: ['Patterns and modelling', 'The approved drawing becomes measurements on the pattern table. The pattern is made in a base size, then graded to every size; a sample is sewn, tried on and corrected.',
      ['Pattern in the base size', 'Grading to every size', 'Sample sewing and fitting', 'Corrections carried back to the pattern'], ['Approved pattern set', 'Size chart', 'Approval sample']] },
  { id: 'kumas', img: ['fab/p1-fabric.jpg', 'fab/f1-fabric.jpg'], kat: [181, 'Ürün detay sembolleri', 'Product detail symbols'],
    tr: ['Kumaş kabulü', 'Kesime girmeden önce kumaş kabulden geçer. Her rulo partisiyle kaydedilir; renk, en ve doku kontrol edilir, dokuya önce elle bakılır.',
      ['Rulo ve parti kaydı', 'Test raporlarının kontrolü', 'Renk, en ve doku kontrolü', 'Uygun olmayan rulonun ayrılması'], ['Kayıtlı parti', 'Kesime hazır kumaş']],
    en: ['Fabric intake', 'Before cutting, every fabric goes through intake. Each roll is logged with its batch; colour, width and weave are checked, the weave by hand first.',
      ['Roll and batch logging', 'Checking the test reports', 'Colour, width and weave checks', 'Setting aside any roll that fails'], ['Logged batch', 'Fabric ready to cut']] },
  { id: 'kesim', img: ['fab/p2-cutting.jpg', 'fab/f2-cutting.jpg'],
    tr: ['Kesim', 'Kumaş kat kat serilir ve kalıp planına göre kesilir. Bütün bedenler aynı onaylı kalıptan çıkar; böylece yüzüncü parça da ilk parça gibi olur.',
      ['Kalıpların kumaşa yerleşim planı', 'Kumaşın kat kat serilmesi', 'Kesim ve parçaların numaralanması', 'Parçaların bedene göre demetlenmesi'], ['Numaralı kesim demetleri']],
    en: ['Cutting', 'Fabric is laid in layers and cut to the marker plan. Every size comes from the same approved pattern, so the hundredth piece matches the first.',
      ['Marker plan: placing the patterns on the fabric', 'Laying the fabric in layers', 'Cutting and numbering the pieces', 'Bundling the pieces by size'], ['Numbered cut bundles']] },
  { id: 'dikim', img: ['fab/p3-sewing.jpg', 'fab/f3-sewing.jpg'],
    tr: ['Dikim', 'Kesilen parçalar dikim bandında birleşir. Her istasyon tek bir işe odaklanır; çift dikiş ve sağlamlaştırılmış zorlanma noktaları iş kıyafetini sahada ayakta tutar.',
      ['Bant düzeni: her istasyonda tek bir operasyon', 'Çift dikiş ve zorlanma noktalarında sağlamlaştırma', 'Fermuar, cep ve kapama montajı', 'Bant içinde ara kontroller'], ['Dikimi tamamlanmış ürün']],
    en: ['Sewing', 'Cut pieces come together on the sewing line. Each station focuses on one job; double seams and reinforced stress points keep workwear going on site.',
      ['Line layout: one operation per station', 'Double seams and reinforced stress points', 'Zips, pockets and closures', 'In-line checks along the way'], ['Fully sewn garment']] },
  { id: 'bant', img: ['fab/nakis.jpg|74% 50%', 'fab/p4-tape.jpg'], kat: [11, 'Yüksek görünürlük standartları', 'High-visibility standards'],
    tr: ['Reflektör bant, baskı ve nakış', 'Yüksek görünürlük ürünlerinde retroreflektif bant ısıyla yapıştırılır ve standardın öngördüğü yere yerleştirilir. Kurum logoları nakış ya da baskıyla eklenir.',
      ['Bant yerleşiminin ölçüyle kontrolü', 'Bandın ısıyla yapıştırılması', 'Logo nakışı', 'Logo ve yazı baskısı'], ['Kuruma özel ürün']],
    en: ['Reflective tape, print and embroidery', 'On high-visibility garments, retroreflective tape is heat-bonded exactly where the standard places it. Company logos are added by embroidery or print.',
      ['Measuring the tape placement', 'Heat-bonding the tape', 'Logo embroidery', 'Logo and lettering print'], ['Garment made for your company']] },
  { id: 'kontrol', img: ['fab/p5-qc.jpg', 'fab/f5-qc.jpg'], kat: [12, 'Koruyucu giysi standartları', 'Protective clothing standards'],
    tr: ['Kalite kontrol', 'Her partiden numune alınır ve ölçülür. Ölçüsü, dikişi ya da bant yerleşimi tutmayan ürün sevkiyata çıkmaz.',
      ['Beden tablosuna göre ölçüm', 'Dikiş ve kapama kontrolü', 'Bant ve logo yerleşim kontrolü', 'Son ütü ve göz kontrolü'], ['Onaylı parti']],
    en: ['Quality control', 'Samples from every batch are measured. A garment whose size, seams or tape placement are off does not ship.',
      ['Measuring against the size chart', 'Checking seams and closures', 'Checking tape and logo placement', 'Final press and visual check'], ['Approved batch']] },
  { id: 'sevkiyat', img: ['fab/sevkiyat.jpg'], kat: [8, 'Tesisimiz: sevkiyat ve mal kabul', 'Our facility: dispatch and intake'],
    tr: ['Paketleme ve sevkiyat', 'Ürünler bedene ve gerekirse kişiye göre paketlenir, etiketlenir ve belgeleriyle birlikte yola çıkar.',
      ['Beden ve kişi bazında paketleme', 'Etiket ve koli listesi', 'Sevk belgelerinin hazırlanması', 'Yurt içi ve yurt dışı gönderim'], ['Teslimata hazır koli']],
    en: ['Packing and dispatch', 'Garments are packed by size and, when needed, by person, labelled, and sent on their way with their paperwork.',
      ['Packing by size and by person', 'Labels and packing list', 'Preparing the shipping documents', 'Shipping in Türkiye and abroad'], ['Boxes ready for delivery']] },
];
const T = {
  tr: { title: 'Üretim Gücümüz · Alina İş Elbiseleri', home: 'Ana sayfa', crumb: 'Üretim Gücümüz', h1: 'Üretim<br>gücümüz.',
    lead: 'Konya’daki tesisimizde, 21 yıldır kumaştan koliye. Bir iş elbisesi sekiz istasyondan geçer; tasarımdan paketlemeye her adım kendi ekibimizle yapılır.',
    abK: 'Biz kimiz?', abH: '21 yıldır<br>üretiyoruz.',
    ab: ['Concept Alina, 21 yıldır iş kıyafeti ve promosyon tekstili üreten bir firmadır. Alanında deneyimli ekibimiz müşterilerinin ihtiyacını önceden görür ve beklentinin ötesinde hizmet vermeyi hedefler.',
      'Teknolojideki gelişmeleri yakından izliyor, işimizi kısa sürede teslim ediyoruz. Her adımda “kalite” ve “müşteri memnuniyeti” ilkesiyle ilerliyoruz.'],
    imgCap: 'Concept Alina üretim tesisi, Karatay / Konya',
    pil: [['Kalite politikamız', 'Her müşterinin sektörüne ve işine uygun kumaşları özenle seçiyoruz. Uzman ekibimiz bu kumaşları rahat ve konforlu modellere dönüştürüyor. Nakış ve baskıdan ütü ve kalite kontrole kadar üretimin her aşamasını kendimiz denetliyoruz.'],
      ['Zamanında teslimat', 'Siparişleri zamanında ve taşıma sırasında zarar görmeden ulaştırmak en çok önem verdiğimiz konulardan biri. Uygun fiyat ve kolay ödeme seçenekleriyle beklediğinizden fazlasını sunmayı amaçlıyoruz.'],
      ['Misyonumuz', 'Etik değerlerinden ödün vermeyen Concept Alina, “daha kaliteli iş” ve “daha kaliteli ürün” anlayışıyla çalışır; ürün ve hizmetlerini her seferinde beklentiyi aşarak sunar.'],
      ['Vizyonumuz', 'Müşterisine ve çalışanına değer katan, kaliteli ürün ve hizmetleriyle geniş kitlelere ulaşan, toplumsal sorumluluğunun bilincinde ve değerlerine bağlı; güvenilirliği, kalite yönetimi, uzman kadrosu ve müşteri odaklı hizmetiyle ilk akla gelen ve tercih edilen firma olmak.']],
    kat: 'Katalogdan', inKat: 'Katalogda', pg: 's.', pages: 'sayfa', serOpen: 'Seriyi katalogda açın',
    fig: [['21', 'yıl', 'Kumaştan koliye üretim'], ['8.000', 'm²', 'Üretim alanı'], ['236+', 'çeşit', 'Ürün'], ['12', 'ay', 'Güçlü stok']], figSrc: 'E-katalog, s. 06–07',
    q: 'Detaycıyım ve kalitenin detaylarda gizli olduğuna inanırım.', qBy: 'Alime Dolapoğlu · Concept Alina Kurucu Başkanı',
    stK: 'Depomuz', stH: '12 ay<br>güçlü stok.', stP: '“12 ay güçlü stok” anlayışıyla 200’ün üzerinde model ve birçok renk seçeneği stokta. Logo baskı ve nakış, stoktaki ürüne hızla eklenir.', stCap: 'Alina kumaş ve ürün deposu, Konya',
    serK: 'E-katalogdan', serH: 'Bu hattan çıkan<br>dokuz seri.', serP: 'Sekiz istasyondan geçen her ürün katalogda. Bir seriyi seçin, katalog o sayfada açılsın.',
    ekK: 'E-katalog', ekH: 'Kataloğun<br>tamamı.', ekP: '192 sayfa: dokuz seri, ürün kodları, standartlar ve beden tabloları.', ek1: 'E-kataloğu açın', ek2: 'PDF olarak indirin', cover: 'Alina e-katalog kapağı',
    lineK: 'Üretim hattı', lineH: 'Kumaştan koliye,<br>sekiz istasyon.',
    idx: 'Üretim adımları', steps: 'Adımlar', out: 'Bu istasyondan çıkan', of: 'Adım',
    ctaH: 'Ekibiniz için üretelim.', ctaP: 'Logolu iş kıyafeti, toplu sipariş ya da kurumunuza özel bir koleksiyon için teklif alın.', cta1: 'Üretim teklifi alın', cta2: 'Ürünleri inceleyin' },
  en: { title: 'Production · Alina Workwear', home: 'Home', crumb: 'Production', h1: 'Our production<br>strength.',
    lead: 'From fabric to box in our Konya facility, for 21 years. A garment passes through eight stations; every step, from design to packing, is done by our own team.',
    abK: 'Who we are', abH: 'Making it<br>for 21 years.',
    ab: ['Concept Alina has been producing workwear and promotional textiles for 21 years. Our experienced team anticipates what customers need and aims to deliver beyond their expectations.',
      'We follow new technology closely and deliver quickly, guided at every step by two principles: quality and customer satisfaction.'],
    imgCap: 'Concept Alina production facility, Karatay / Konya',
    pil: [['Quality policy', 'We carefully choose fabrics that suit each customer’s sector and work. Our specialist team turns them into comfortable, easy-wearing designs. From embroidery and print to pressing and quality control, we supervise every stage of production ourselves.'],
      ['On-time delivery', 'Delivering orders on time and undamaged in transit is one of our highest priorities. We aim to give you more than you expect, with fair prices and easy payment options.'],
      ['Our mission', 'Concept Alina never compromises on ethics and works to a simple idea: better work and better products, exceeding expectations every time.'],
      ['Our vision', 'To be the first company that comes to mind and the one people choose: adding value for customers and employees, reaching many with quality products and services, aware of our social responsibility, true to our values, and known for reliability, quality management, expert staff and customer focus.']],
    kat: 'From the catalogue', inKat: 'In the catalogue', pg: 'p.', pages: 'pages', serOpen: 'Open the series in the catalogue',
    fig: [['21', 'years', 'Making, fabric to box'], ['8,000', 'm²', 'Production area'], ['236+', 'kinds', 'Of product'], ['12', 'months', 'Of strong stock']], figSrc: 'E-catalogue, pp. 06–07',
    q: 'I am detail-oriented and believe that quality is hidden in the details.', qBy: 'Alime Dolapoğlu · Founder, Concept Alina',
    stK: 'Our warehouse', stH: '12 months<br>of strong stock.', stP: 'With our “12 months of strong stock” approach, more than 200 models in many colours are held in stock. Logo print and embroidery are added to stock garments quickly.', stCap: 'Alina fabric and product warehouse, Konya',
    serK: 'From the e-catalogue', serH: 'Nine series<br>off this line.', serP: 'Everything that passes through the eight stations is in the catalogue. Pick a series and the catalogue opens on that page.',
    ekK: 'E-catalogue', ekH: 'The whole<br>catalogue.', ekP: '192 pages: nine series, product codes, standards and size charts.', ek1: 'Open the e-catalogue', ek2: 'Download the PDF', cover: 'Alina e-catalogue cover',
    lineK: 'Production line', lineH: 'From fabric to box,<br>eight stations.',
    idx: 'Production steps', steps: 'Steps', out: 'What leaves this station', of: 'Step',
    ctaH: 'Let us make it for your crew.', ctaP: 'Get a quote for logo workwear, a bulk order or a collection built for your company.', cta1: 'Get a production quote', cta2: 'Browse products' },
};
const t = k => T[lang][k];
const PDF = 'assets/ekatalog/alina-e-katalog.pdf';
const kat = p => `${PDF}#page=${p}`;
const SER = [[15, 10, 51, 'Alaska Hi-Vis', 'Alaska Hi-Vis'], [52, 52, 67, 'Maxima FR', 'Maxima FR'], [69, 68, 91, 'Softshell & Fleece', 'Softshell & Fleece'],
  [93, 92, 105, 'Kot', 'Denim'], [106, 106, 119, 'Teknik İş', 'Technical Work'], [121, 120, 135, 'T-shirt & Sweatshirt', 'T-shirt & Sweatshirt'],
  [137, 136, 159, 'Mutfak & Restoran', 'Kitchen & Restaurant'], [168, 160, 170, 'Özel Güvenlik', 'Security'], [171, 171, 179, 'Plus', 'Plus']];
/* catalogue cutouts: models photographed for the e-catalogue, id = page-xref, value = width at 1000px tall */
const FW = { '016-60': 275, '018-82': 324, '063-411': 346, '102-724': 513, '111-792': 494, '032-205': 280, '174-1300': 409, '033-215': 346, '050-347': 324, '064-418': 311, '096-675': 512, '098-692': 536, '123-882': 352, '125-895': 439, '156-1155': 296, '169-1265': 467, '176-1315': 392, '172-1284': 404, '020-100': 357, '023-124': 274, '154-1137': 239, '141-1024': 306, '034-223': 272, '028-164': 298, '061-394': 428, '113-811': 336, '117-843': 324, '085-595': 380, '091-654': 426, '155-1146': 277, '167-1251': 399 };
const CROP = new Set(['096-675', '098-692', '102-724', '111-792', '123-882', '125-895', '174-1300', '176-1315', '085-595', '091-654', '167-1251']);
const STF = { tasarim: '141-1024', kalip: '063-411', kumas: '102-724', kesim: '034-223', dikim: '111-792', bant: '032-205', kontrol: '028-164', sevkiyat: '174-1300' };
const HERO = ['020-100', '018-82', '023-124', '154-1137', '016-60'];
const CAS = [['033-215', '050-347'], ['061-394', '064-418'], ['085-595', '091-654'], ['096-675', '098-692'], ['113-811', '117-843'],
  ['125-895', '123-882'], ['155-1146', '156-1155'], ['169-1265', '167-1251'], ['176-1315', '172-1284']];
const serName = p => { const s = SER.find(x => p >= x[1] && p <= x[2]); return s ? (lang === 'en' ? s[4] : s[3]) : ''; };
const fig = (id, cls = '', par = 0) => {
  const p = parseInt(id, 10), n = serName(p);
  return `<a class="kf ${cls}${CROP.has(id) ? ' crop' : ''}" href="${kat(p)}" target="_blank" rel="noopener" style="--ar:${(FW[id] / 1000).toFixed(3)}"${par ? ` data-par="${par}"` : ''}>`
    + `<img src="assets/ekatalog/fig/p${id}.webp?v=1" alt="${n}, ${t('inKat').toLowerCase()} ${t('pg')} ${p}" width="${FW[id]}" height="1000" loading="lazy" decoding="async">`
    + `<span>${t('pg')} ${pad(p)} · ${n}</span></a>`;
};
const img = (src, alt, load) => { const [f, pos] = src.split('|'); return `<img src="assets/${f}?v=3" alt="${alt}" loading="${load}"${pos ? ` style="object-position:${pos}"` : ''}>`; };
const pad = n => String(n).padStart(2, '0');

function render() {
  document.title = t('title');
  $('#main').innerHTML = `
  <section class="ph-hero">
    <img src="assets/fab/tesis-on.jpg?v=1" alt="${t('imgCap')}" fetchpriority="high">
    <div class="hl">${HERO.map((id, k) => fig(id, `hl-${k}`)).join('')}</div>
    <div class="wrap">
      <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">${t('crumb')}</li></ol>
      <a class="kat-tag" href="${kat(8)}" target="_blank" rel="noopener">${t('kat')} · ${t('pg')} 08</a>
      <h1 class="h1">${t('h1')}</h1>
      <p class="lead">${t('lead')}</p>
    </div>
  </section>
  <section class="figs" aria-label="${t('figSrc')}"><div class="wrap">
    <ol>${t('fig').map(([n, u, l], k) => `<li class="rv" style="--i:${k}"><b>${n}<small>${u}</small></b><span>${l}</span></li>`).join('')}</ol>
    <a class="kat-link" href="${kat(6)}" target="_blank" rel="noopener">${t('figSrc')} <svg class="ico"><use href="#i-r"/></svg></a>
  </div></section>
  <section class="band" id="biz">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('abK')}</span><h2 class="h2">${t('abH')}</h2></header>
      <div class="prose rv">${t('ab').map(p => `<p>${p}</p>`).join('')}</div>
    </div>
    <figure class="wrap fq-row rv">
      <img src="assets/fab/alime.webp?v=1" alt="Alime Dolapoğlu" loading="lazy" width="425" height="533">
      <blockquote class="fq"><p class="quote">${t('q')}</p><figcaption class="cite">${t('qBy')} · <a href="${kat(6)}" target="_blank" rel="noopener">${t('inKat')} ${t('pg')} 06</a></figcaption></blockquote>
    </figure>
    <div class="wrap"><ol class="pillars">${t('pil').map(([h, p], k) => `<li class="rv" style="--i:${k}"><i>${pad(k + 1)}</i><b>${h}</b><p>${p}</p></li>`).join('')}</ol></div>
  </section>
  <section class="depo" aria-labelledby="h-depo">
    <img src="assets/fab/depo.jpg?v=1" alt="${t('stCap')}" loading="lazy">
    <div class="wrap">
      <a class="kat-tag" href="${kat(9)}" target="_blank" rel="noopener">${t('kat')} · ${t('pg')} 09</a>
      <span class="kick rv">${t('stK')}</span><h2 id="h-depo" class="h2 rv">${t('stH')}</h2><p class="lead rv">${t('stP')}</p>
    </div>
  </section>
  <section class="band white line-head"><div class="wrap" style="display:grid;gap:14px"><span class="kick rv">${t('lineK')}</span><h2 class="h2 rv">${t('lineH')}</h2></div></section>
  <div class="line">
  <nav class="fx-index" aria-label="${t('idx')}"><ol>${ST.map((s, k) => `<li><a href="#${s.id}"><small>${pad(k + 1)}</small>${s[lang][0]}</a></li>`).join('')}</ol></nav>
  <div class="wrap">${ST.map((s, k) => { const [h, lead, checks, outs] = s[lang]; return `
    <section class="station" id="${s.id}" aria-labelledby="h-${s.id}">
      <div class="st-media rv">${s.img.map((src, j) => `<figure>${img(src, j ? '' : h, k < 2 ? 'eager' : 'lazy')}</figure>`).join('')}${STF[s.id] ? fig(STF[s.id], 'st-fig', -0.12) : ''}</div>
      <div class="st-body">
        <span class="st-no rv">${t('of')} ${pad(k + 1)} <span>/ ${pad(ST.length)}</span></span>
        <h2 id="h-${s.id}" class="rv">${h}</h2>
        <p class="lead rv">${lead}</p>
        <ol class="st-checks rv">${checks.map((c, j) => `<li><i>${pad(j + 1)}</i>${c}</li>`).join('')}</ol>
        <div class="rv" style="display:grid;gap:10px"><span class="kick">${t('out')}</span><div class="st-out">${outs.map(o => `<span>${o}</span>`).join('')}</div></div>
        ${s.kat ? `<a class="kat-link rv" href="${kat(s.kat[0])}" target="_blank" rel="noopener">${t('inKat')} · ${t('pg')} ${pad(s.kat[0])} · ${lang === 'en' ? s.kat[2] : s.kat[1]} <svg class="ico"><use href="#i-r"/></svg></a>` : ''}
      </div>
    </section>`; }).join('')}
  </div>
  </div>
  <section class="band white ser" aria-labelledby="h-ser">
    <div class="wrap ser-head"><span class="kick rv">${t('serK')}</span><h2 id="h-ser" class="h2 rv">${t('serH')}</h2><p class="lead rv">${t('serP')}</p></div>
    <ol class="cas wrap">${SER.map(([p, a, b, tr, en], k) => `<li class="cas-row${k % 2 ? ' flip' : ''}">
      <div class="cas-stage">
        <a class="cas-page" href="${kat(p)}" target="_blank" rel="noopener" data-par="0.06"><img src="assets/ekatalog/pg/p${String(p).padStart(3, '0')}.webp?v=1" alt="${lang === 'en' ? en : tr}: ${t('pg')} ${p}" loading="lazy" width="968" height="1157"></a>
        ${fig(CAS[k][0], 'c1', -0.1)}${fig(CAS[k][1], 'c2', -0.18)}
      </div>
      <div class="cas-txt rv">
        <span class="cas-no">${pad(k + 1)} <small>/ ${pad(SER.length)}</small></span>
        <h3>${(lang === 'en' ? en : tr).replace('-', '‑')}</h3>
        <p>${t('pg')} ${pad(a)}–${b} · ${b - a + 1} ${t('pages')}</p>
        <a class="kat-link" href="${kat(a)}" target="_blank" rel="noopener">${t('serOpen')} <svg class="ico"><use href="#i-r"/></svg></a>
      </div>
    </li>`).join('')}</ol>
  </section>
  <section class="band ek-end"><div class="wrap ek-end-in">
    <a class="ek-book rv" href="${PDF}" target="_blank" rel="noopener"><img src="assets/ekatalog/cover.jpg" alt="${t('cover')}" loading="lazy"></a>
    <div class="rv" style="display:grid;gap:18px;align-content:center"><span class="kick">${t('ekK')}</span><h2 class="h2">${t('ekH')}</h2><p class="lead">${t('ekP')}</p>
      <div class="row"><a class="btn" href="ekatalog.html">${t('ek1')} <svg class="ico"><use href="#i-r"/></svg></a><a class="btn ghost" href="${PDF}" download="Alina-E-Katalog.pdf">${t('ek2')}</a></div></div>
  </div></section>
  <section class="band dark"><div class="wrap cta-band">
    <div class="rv" style="display:grid;gap:16px;max-width:56ch"><h2 class="h2">${t('ctaH')}</h2><p class="lead">${t('ctaP')}</p></div>
    <div class="row rv"><a class="btn" href="kurumsal.html#teklif">${t('cta1')} <svg class="ico"><use href="#i-r"/></svg></a><a class="btn ghost" href="urunler.html">${t('cta2')}</a></div>
  </div></section>`;
  watch(); spy(); par();
}

/* light scroll parallax on catalogue pages and models; off for reduced motion */
let parEls = [], parOn = false;
function par() {
  parEls = $$('[data-par]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tick = () => {
    const vh = innerHeight;
    for (const el of parEls) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * +el.dataset.par).toFixed(1) + 'px');
    }
  };
  tick();
  if (parOn) return; parOn = true;
  let q = 0;
  addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; tick(); }); }, { passive: true });
  addEventListener('resize', tick);
}

/* the index follows the station in view */
let ob = null;
function spy() {
  ob?.disconnect();
  const links = Object.fromEntries($$('.fx-index a').map(a => [a.hash.slice(1), a]));
  ob = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    Object.values(links).forEach(a => a.removeAttribute('aria-current'));
    const a = links[e.target.id]; a.setAttribute('aria-current', 'true');
    a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.station').forEach(s => ob.observe(s));
}

chrome('uretim', render);
render();
if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
