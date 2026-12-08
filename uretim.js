/* Üretim Gücümüz: who we are (rewritten from the alina.com.tr about page), then the production line, station by station. */
import { $, $$, chrome, watch, lang } from './site.js?v=6';

const ST = [
  { id: 'tasarim', img: ['fab/kit.jpg'],
    tr: ['Tasarım ve kartela', 'Her ürün bir ihtiyaçla başlar: sahada ne olacak, kim giyecek, hangi standart gerekiyor? Grafik tasarım ekibimiz kurumun kimliğini kumaşa, renge ve logoya çevirir.',
      ['Kullanım alanının ve sahadaki risklerin belirlenmesi', 'Renk kartelası ve kumaş seçimi', 'Logo, nakış ve baskı yerleşiminin planlanması', 'Kurum kimliğine uygun teknik çizim'], ['Teknik çizim', 'Renk ve kumaş kartı', 'Logo yerleşim planı']],
    en: ['Design and swatches', 'Every garment starts with a need: what happens on site, who wears it, which standard applies? Our graphic design team turns a company’s identity into fabric, colour and logo.',
      ['Defining the use and the risks on site', 'Choosing colours and fabric from the swatch book', 'Planning logo, embroidery and print placement', 'A technical drawing that fits the corporate identity'], ['Technical drawing', 'Colour and fabric card', 'Logo placement plan']] },
  { id: 'kalip', img: ['fab/kalip.jpg'],
    tr: ['Kalıp ve modelleme', 'Onaylanan çizim kalıp masasında ölçüye dönüşür. Kalıp önce ana bedende hazırlanır, sonra bütün bedenlere serilir; numune dikilir, denenir ve düzeltilir.',
      ['Ana bedende kalıp hazırlığı', 'Kalıbın bütün bedenlere serilmesi', 'Numune dikimi ve prova', 'Düzeltmelerin kalıba işlenmesi'], ['Onaylı kalıp seti', 'Beden tablosu', 'Onay numunesi']],
    en: ['Patterns and modelling', 'The approved drawing becomes measurements on the pattern table. The pattern is made in a base size, then graded to every size; a sample is sewn, tried on and corrected.',
      ['Pattern in the base size', 'Grading to every size', 'Sample sewing and fitting', 'Corrections carried back to the pattern'], ['Approved pattern set', 'Size chart', 'Approval sample']] },
  { id: 'kumas', img: ['fab/p1-fabric.jpg', 'fab/f1-fabric.jpg'],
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
  { id: 'bant', img: ['fab/p4-tape.jpg', 'fab/f4-tape.jpg'],
    tr: ['Reflektör bant, baskı ve nakış', 'Yüksek görünürlük ürünlerinde retroreflektif bant ısıyla yapıştırılır ve standardın öngördüğü yere yerleştirilir. Kurum logoları nakış ya da baskıyla eklenir.',
      ['Bant yerleşiminin ölçüyle kontrolü', 'Bandın ısıyla yapıştırılması', 'Logo nakışı', 'Logo ve yazı baskısı'], ['Kuruma özel ürün']],
    en: ['Reflective tape, print and embroidery', 'On high-visibility garments, retroreflective tape is heat-bonded exactly where the standard places it. Company logos are added by embroidery or print.',
      ['Measuring the tape placement', 'Heat-bonding the tape', 'Logo embroidery', 'Logo and lettering print'], ['Garment made for your company']] },
  { id: 'kontrol', img: ['fab/p5-qc.jpg', 'fab/f5-qc.jpg'],
    tr: ['Kalite kontrol', 'Her partiden numune alınır ve ölçülür. Ölçüsü, dikişi ya da bant yerleşimi tutmayan ürün sevkiyata çıkmaz.',
      ['Beden tablosuna göre ölçüm', 'Dikiş ve kapama kontrolü', 'Bant ve logo yerleşim kontrolü', 'Son ütü ve göz kontrolü'], ['Onaylı parti']],
    en: ['Quality control', 'Samples from every batch are measured. A garment whose size, seams or tape placement are off does not ship.',
      ['Measuring against the size chart', 'Checking seams and closures', 'Checking tape and logo placement', 'Final press and visual check'], ['Approved batch']] },
  { id: 'sevkiyat', img: ['fab/p6-dispatch.jpg', 'fab/f6-dispatch.jpg'],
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
    lineK: 'Production line', lineH: 'From fabric to box,<br>eight stations.',
    idx: 'Production steps', steps: 'Steps', out: 'What leaves this station', of: 'Step',
    ctaH: 'Let us make it for your crew.', ctaP: 'Get a quote for logo workwear, a bulk order or a collection built for your company.', cta1: 'Get a production quote', cta2: 'Browse products' },
};
const t = k => T[lang][k];
const pad = n => String(n).padStart(2, '0');

function render() {
  document.title = t('title');
  $('#main').innerHTML = `
  <section class="ph-hero">
    <img src="assets/fab/alina-tesis.jpg" alt="" fetchpriority="high">
    <div class="wrap">
      <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">${t('crumb')}</li></ol>
      <h1 class="h1">${t('h1')}</h1>
      <p class="lead">${t('lead')}</p>
    </div>
  </section>
  <section class="band" id="biz">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('abK')}</span><h2 class="h2">${t('abH')}</h2></header>
      <div class="prose rv">${t('ab').map(p => `<p>${p}</p>`).join('')}</div>
    </div>
    <figure class="wrap tesis rv"><img src="assets/fab/alina-tesis.jpg" alt="${t('imgCap')}" loading="lazy"><figcaption>${t('imgCap')}</figcaption></figure>
    <div class="wrap"><ol class="pillars">${t('pil').map(([h, p], k) => `<li class="rv" style="--i:${k}"><i>${pad(k + 1)}</i><b>${h}</b><p>${p}</p></li>`).join('')}</ol></div>
  </section>
  <section class="band white line-head"><div class="wrap" style="display:grid;gap:14px"><span class="kick rv">${t('lineK')}</span><h2 class="h2 rv">${t('lineH')}</h2></div></section>
  <nav class="fx-index" aria-label="${t('idx')}"><ol>${ST.map((s, k) => `<li><a href="#${s.id}"><small>${pad(k + 1)}</small>${s[lang][0]}</a></li>`).join('')}</ol></nav>
  <div class="wrap">${ST.map((s, k) => { const [h, lead, checks, outs] = s[lang]; return `
    <section class="station" id="${s.id}" aria-labelledby="h-${s.id}">
      <div class="st-media rv">${s.img.map((src, j) => `<figure><img src="assets/${src}?v=2" alt="${j ? '' : h}" loading="${k < 2 ? 'eager' : 'lazy'}"></figure>`).join('')}</div>
      <div class="st-body">
        <span class="st-no rv">${t('of')} ${pad(k + 1)} <span>/ ${pad(ST.length)}</span></span>
        <h2 id="h-${s.id}" class="rv">${h}</h2>
        <p class="lead rv">${lead}</p>
        <ol class="st-checks rv">${checks.map((c, j) => `<li><i>${pad(j + 1)}</i>${c}</li>`).join('')}</ol>
        <div class="rv" style="display:grid;gap:10px"><span class="kick">${t('out')}</span><div class="st-out">${outs.map(o => `<span>${o}</span>`).join('')}</div></div>
      </div>
    </section>`; }).join('')}
  </div>
  <section class="band dark"><div class="wrap cta-band">
    <div class="rv" style="display:grid;gap:16px;max-width:56ch"><h2 class="h2">${t('ctaH')}</h2><p class="lead">${t('ctaP')}</p></div>
    <div class="row rv"><a class="btn" href="kurumsal.html#teklif">${t('cta1')} <svg class="ico"><use href="#i-r"/></svg></a><a class="btn ghost" href="urunler.html">${t('cta2')}</a></div>
  </div></section>`;
  watch(); spy();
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
