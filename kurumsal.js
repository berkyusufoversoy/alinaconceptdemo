/* Kurumsal: about us and corporate, in one page. The story is paraphrased from a 10LAR Dergisi interview published by Konya Yenigün. */
import { $, $$, chrome, watch, lang } from './site.js?v=3';

const SRC = 'https://www.konyayenigun.com/hedefi-ulusal-marka-olmak';
const T = {
  tr: {
    title: 'Kurumsal · Alina İş Elbiseleri', home: 'Ana sayfa', crumb: 'Kurumsal',
    kick: 'Kurumsal', h1: 'Konya’dan,<br>işinin arkasında.',
    lead: 'Alina Concept İş Elbiseleri, tasarımdan paketlemeye kadar bütün üretimi kendi çatısı altında yapan Konyalı bir aile şirketi. Hedefi açık: ulusal bir marka olmak.',
    jump: [['#hikaye', 'Hikâyemiz'], ['#hedefler', 'Hedefler'], ['#teklif', 'Kurumsal teklif'], ['#bayilik', 'Bayilik']],
    stK: 'Hikâyemiz', stH: 'Promosyondan<br>iş elbisesine.',
    st: ['Alina’nın hikâyesi, kurucusu Alime Dolapoğlu’nun henüz 21 yaşındayken iş hayatına atıldığı 2000 yılında başlıyor. Altı yıl sonra, 2006’da Alina Concept kuruluyor.',
      'İlk yıllarda promosyon tekstili üreten firma, sanayiden gelen talep büyüdükçe rotasını iş elbisesine çeviriyor. Bugün kurumların kimliğine uygun iş kıyafetlerini tasarlayıp üretiyor ve pek çok büyük markanın ana tedarikçileri arasında yer alıyor.',
      'Alina bir aile işi: Alime Dolapoğlu şirketi üç kardeşiyle birlikte yürütüyor.'],
    tlK: 'Kilometre taşları', tlH: '2006’dan bugüne: 21. yıl.',
    tl: [['2000', 'İlk adım', 'Alime Dolapoğlu 21 yaşında iş hayatına başlıyor.'],
      ['2006', 'Alina Concept', 'Şirket kuruluyor; ilk ürünler promosyon tekstili.'],
      ['Sonra', 'İş elbisesine geçiş', 'Sanayinin talebi büyüdükçe üretim iş kıyafetine yöneliyor.'],
      ['Bugün', 'Ana tedarikçi', 'Kurum kimliğine uygun üretimle büyük markaların ana tedarikçilerinden biri.'],
      ['12 ay', 'Güçlü stok', '200’ü aşkın renk ve modelden oluşan stok koleksiyonu; isteğe göre baskı ve nakış, hızlı teslim.']],
    chK: 'Tek çatı altında', chH: 'Tasarımdan pakete,<br>her adım bizde.',
    chP: 'Bir iş elbisesi Alina’da çizim masasında başlar ve kolisine girene kadar tesisten çıkmaz. Grafik tasarım, kalıp, modelleme, kesim, dikim, baskı ve nakış, kalite kontrol ve paketleme aynı çatı altında yapılır. Böylece kumaştan dikişe kadar her kararın sahibi biziz.',
    chain: ['Grafik tasarım', 'Kalıp', 'Modelleme', 'Kesim', 'Dikim', 'Baskı ve nakış', 'Kalite kontrol', 'Paketleme'],
    chCta: 'Üretimi adım adım görün',
    q: 'İşim hayalim değildi fakat bir iş kadını olmak en büyük hayalimdi.', qBy: 'Alime Dolapoğlu · Kurucu',
    fdK: 'Kurucu', fdH: 'Alime Dolapoğlu',
    fd: ['Konya’da doğan Alime Dolapoğlu, ilkeli çalışmayı, mükemmeliyetçiliği, disiplini ve kaliteyi işinin temeli sayıyor.',
      'Erkeklerin ağırlıkta olduğu sanayide daha çok kadın görmekten gurur duyduğunu, kadınların ekonomik bağımsızlığına önem verdiğini anlatıyor.'],
    goK: 'Hedefler', goH: 'Hedef:<br>ulusal marka.',
    go: [['Ulusal marka', 'Türkiye’nin dört bir yanında adıyla tanınan bir iş elbisesi markası olmak.'],
      ['Avrupa’nın önünde', 'Uluslararası fuarlarda bir Türk markası olarak başarılı olmak; Avrupa’nın önde gelen iş elbisesi firmaları arasına girmek.'],
      ['Daha fazla ihracat', 'İş güvenliğini destekleyen modern tasarımlarla ihracatı büyütmek.']],
    prK: 'İlkeler', prH: 'Nasıl çalışıyoruz?',
    pr: [['İlkeli çalışma', 'Verilen sözü, kumaşın cinsinden teslim gününe kadar tutmak.'],
      ['Mükemmeliyet ve disiplin', 'Her parçayı, sahada ilk günkü gibi duracak şekilde bitirmek.'],
      ['Kalite', 'Üretimin her adımında kontrol; kalite son masaya bırakılmaz.'],
      ['Yenilenen koleksiyon', 'Koleksiyonu sürekli güncellemek; daha yüksek kalite ve seri üretim için teknolojiyi yakından izlemek.']],
    tfK: 'Kurumsal teklif', tfH: 'Ekibiniz için<br>teklif alın.',
    tfP: 'Logolu iş kıyafeti, toplu sipariş ya da kurum kimliğinize özel bir koleksiyon. Talebinizi yazın, size dönelim.',
    steps: [['Talebinizi iletin', 'Ürün, adet, beden dağılımı ve logo bilgisi.'], ['Numune ve kartela', 'Renk, kumaş ve baskıyı birlikte seçelim.'], ['Üretim ve teslim', 'Onaydan sonra kendi tesisimizde üretip gönderelim.']],
    fH: 'Teklif formu', fName: 'Ad soyad', fCo: 'Firma', fMail: 'E-posta', fTel: 'Telefon (isteğe bağlı)', fType: 'Talep türü',
    types: [['teklif', 'Kurumsal teklif'], ['bayilik', 'Bayilik başvurusu'], ['numune', 'Numune talebi']],
    fQty: 'Tahmini adet', fMsg: 'Mesajınız', fMsgPh: 'Hangi ürünler, hangi renkler, logo baskı ya da nakış…', fSend: 'Gönder',
    fConsent: 'Formu göndererek bilgilerinizin talebinizi yanıtlamak için kullanılmasını kabul edersiniz.',
    eName: 'Adınızı yazın.', eCo: 'Firma adını yazın.', eMail: 'Geçerli bir e-posta adresi yazın.',
    ok: n => `Teşekkürler, ${n}. Bu bir tasarım konsepti: gerçek sitede talebiniz satış ekibine iletilir.`,
    dlK: 'Bayilik ve ihracat', dlH: 'Yurt içinde ve dışında<br>bayilerle büyüyoruz.',
    dlP: 'Alina, yurt içinde ve yurt dışında bayilik ağı kurdu ve markayı tanıtmak için reklam çalışmalarına yatırım yapıyor. Bölgenizde Alina’yı temsil etmek istiyorsanız başvurun.',
    dlCta: 'Bayilik başvurusu yapın', dlMail: 'info@alina.com.tr’ye yazın',
    src: 'Hikâye, Konya Yenigün’de yayımlanan 10LAR Dergisi röportajından özetlenerek yeniden yazılmıştır:', srcA: 'Hedefi ulusal marka olmak',
  },
  en: {
    title: 'Corporate · Alina Workwear', home: 'Home', crumb: 'Corporate',
    kick: 'Corporate', h1: 'From Konya,<br>behind your work.',
    lead: 'Alina Concept Workwear is a family company from Konya that keeps every step of production under its own roof, from design to packing. Its goal is clear: to become a national brand.',
    jump: [['#hikaye', 'Our story'], ['#hedefler', 'Goals'], ['#teklif', 'Corporate quote'], ['#bayilik', 'Distribution']],
    stK: 'Our story', stH: 'From promotional<br>textiles to workwear.',
    st: ['Alina’s story begins in 2000, when its founder Alime Dolapoğlu started her working life at just 21. Six years later, in 2006, Alina Concept was founded.',
      'In its first years the company made promotional textiles. As demand from industry grew, it turned to workwear. Today it designs and produces workwear that matches each company’s corporate identity, and it is a main supplier to many large brands.',
      'Alina is a family business: Alime Dolapoğlu runs the company together with her three siblings.'],
    tlK: 'Milestones', tlH: 'From 2006 to today: our 21st year.',
    tl: [['2000', 'First step', 'Alime Dolapoğlu starts her working life at 21.'],
      ['2006', 'Alina Concept', 'The company is founded; its first products are promotional textiles.'],
      ['Then', 'Into workwear', 'As industry asks for more, production turns to workwear.'],
      ['Today', 'Main supplier', 'A main supplier to large brands, producing to their corporate identity.'],
      ['12 months', 'Strong stock', 'A stock collection of more than 200 colours and models, with optional print or embroidery and fast delivery.']],
    chK: 'Under one roof', chH: 'From design to the box,<br>every step is ours.',
    chP: 'At Alina a garment starts on the drawing table and does not leave the building until it is packed. Graphic design, pattern making, modelling, cutting, sewing, print and embroidery, quality control and packing all happen under one roof, so every decision from fabric to seam is ours.',
    chain: ['Graphic design', 'Patterns', 'Modelling', 'Cutting', 'Sewing', 'Print and embroidery', 'Quality control', 'Packing'],
    chCta: 'See production step by step',
    q: 'My job was not my dream, but being a businesswoman was my biggest dream.', qBy: 'Alime Dolapoğlu · Founder',
    fdK: 'Founder', fdH: 'Alime Dolapoğlu',
    fd: ['Born in Konya, Alime Dolapoğlu sees principles, perfectionism, discipline and quality as the foundation of her work.',
      'She says she is proud to see more women in male-dominated industry and that she values women’s economic independence.'],
    goK: 'Goals', goH: 'The goal:<br>a national brand.',
    go: [['A national brand', 'To be a workwear brand known by name in every corner of Türkiye.'],
      ['Among Europe’s best', 'To succeed as a Turkish brand at international fairs and rank among Europe’s leading workwear companies.'],
      ['More exports', 'To grow exports with modern designs that support occupational safety.']],
    prK: 'Principles', prH: 'How we work.',
    pr: [['Principles', 'Keeping our word, from the type of fabric to the delivery date.'],
      ['Perfection and discipline', 'Finishing every piece so it holds up on site like on day one.'],
      ['Quality', 'Checks at every step of production; quality is never left to the last table.'],
      ['A collection that keeps moving', 'Updating the collection constantly and following technology closely for higher quality and serial production.']],
    tfK: 'Corporate quote', tfH: 'Get a quote<br>for your crew.',
    tfP: 'Logo workwear, a bulk order or a collection built around your corporate identity. Tell us what you need and we will get back to you.',
    steps: [['Send your request', 'Products, quantities, size split and logo details.'], ['Samples and swatches', 'We choose colour, fabric and print together.'], ['Production and delivery', 'Once approved, we make it in our own facility and ship it.']],
    fH: 'Quote form', fName: 'Full name', fCo: 'Company', fMail: 'Email', fTel: 'Phone (optional)', fType: 'Request type',
    types: [['teklif', 'Corporate quote'], ['bayilik', 'Distributor application'], ['numune', 'Sample request']],
    fQty: 'Estimated quantity', fMsg: 'Your message', fMsgPh: 'Which products, which colours, logo print or embroidery…', fSend: 'Send',
    fConsent: 'By sending the form you agree that your details are used to answer your request.',
    eName: 'Enter your name.', eCo: 'Enter your company name.', eMail: 'Enter a valid email address.',
    ok: n => `Thank you, ${n}. This is a design concept: on the live site your request goes to the sales team.`,
    dlK: 'Distribution and export', dlH: 'Growing with distributors<br>at home and abroad.',
    dlP: 'Alina has built a distributor network in Türkiye and abroad and invests in advertising to build the brand. If you would like to represent Alina in your region, apply below.',
    dlCta: 'Apply as a distributor', dlMail: 'Write to info@alina.com.tr',
    src: 'The story is paraphrased from a 10LAR Dergisi interview published by Konya Yenigün (in Turkish):', srcA: 'Hedefi ulusal marka olmak',
  },
};
const t = k => T[lang][k];
const pad = n => String(n).padStart(2, '0');
let form = { type: 'teklif' };

function render() {
  document.title = t('title');
  const qtys = ['1–49', '50–199', '200–999', '1000+'];
  $('#main').innerHTML = `
  <section class="ph-hero">
    <img src="assets/atolye-konya.jpg" alt="" fetchpriority="high">
    <div class="wrap">
      <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">${t('crumb')}</li></ol>
      <h1 class="h1">${t('h1')}</h1>
      <p class="lead">${t('lead')}</p>
      <nav class="chain jump" aria-label="${t('crumb')}">${t('jump').map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</nav>
    </div>
  </section>

  <section class="band" id="hikaye">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('stK')}</span><h2 class="h2">${t('stH')}</h2></header>
      <div class="prose rv">${t('st').map(p => `<p>${p}</p>`).join('')}</div>
    </div>
  </section>

  <section class="band dark">
    <div class="wrap">
      <header class="rv" style="display:grid;gap:14px"><span class="kick">${t('tlK')}</span><h2 class="h2">${t('tlH')}</h2></header>
      <ol class="tl">${t('tl').map(([y, b, p], k) => `<li class="rv" style="--i:${k}"><time>${y}</time><b>${b}</b><p>${p}</p></li>`).join('')}</ol>
    </div>
  </section>

  <section class="band white">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('chK')}</span><h2 class="h2">${t('chH')}</h2></header>
      <div class="rv" style="display:grid;gap:22px;justify-items:start">
        <div class="prose"><p>${t('chP')}</p></div>
        <ol class="chain">${t('chain').map((c, k) => `<li>${pad(k + 1)} · ${c}</li>`).join('')}</ol>
        <a class="btn" href="uretim.html">${t('chCta')} <svg class="ico"><use href="#i-r"/></svg></a>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap founder">
      <blockquote class="fq rv"><p class="quote">${t('q')}</p><footer class="cite">${t('qBy')}</footer></blockquote>
      <div class="rv" style="display:grid;gap:18px"><span class="kick">${t('fdK')}</span><h2 class="h2">${t('fdH')}</h2>
        <div class="prose">${t('fd').map(p => `<p>${p}</p>`).join('')}</div></div>
    </div>
  </section>

  <section class="band dark" id="hedefler">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('goK')}</span><h2 class="h2">${t('goH')}</h2></header>
      <ol class="nlist rv">${t('go').map(([b, p], k) => `<li><i>${pad(k + 1)}</i><b>${b}</b><p>${p}</p></li>`).join('')}</ol>
    </div>
  </section>

  <section class="band">
    <div class="wrap split">
      <header class="rv"><span class="kick">${t('prK')}</span><h2 class="h2">${t('prH')}</h2></header>
      <ol class="nlist rv">${t('pr').map(([b, p], k) => `<li><i>${pad(k + 1)}</i><b>${b}</b><p>${p}</p></li>`).join('')}</ol>
    </div>
  </section>

  <section class="band dark" id="teklif">
    <div class="wrap corp">
      <div class="rv" style="display:grid;gap:18px;align-content:start"><span class="kick">${t('tfK')}</span><h2 class="h2">${t('tfH')}</h2><p class="lead">${t('tfP')}</p>
        <ol class="steps3">${t('steps').map(([b, s], k) => `<li><i>${pad(k + 1)}</i><b>${b}</b><span>${s}</span></li>`).join('')}</ol></div>
      <form class="form rv" id="qf" novalidate>
        <h3>${t('fH')}</h3>
        <label>${t('fType')}<select name="type">${t('types').map(([v, l]) => `<option value="${v}"${v === form.type ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        <div class="two"><label>${t('fName')}<input name="name" autocomplete="name" required></label><label>${t('fCo')}<input name="co" autocomplete="organization" required></label></div>
        <div class="two"><label>${t('fMail')}<input name="mail" type="email" autocomplete="email" required></label><label>${t('fTel')}<input name="tel" type="tel" autocomplete="tel"></label></div>
        <label>${t('fQty')}<select name="qty">${qtys.map(q => `<option>${q}</option>`).join('')}</select></label>
        <label>${t('fMsg')}<textarea name="msg" rows="4" placeholder="${t('fMsgPh')}"></textarea></label>
        <p class="note" id="qfNote" role="status" aria-live="polite"></p>
        <button class="btn" type="submit">${t('fSend')} <svg class="ico"><use href="#i-r"/></svg></button>
        <p class="consent">${t('fConsent')}</p>
      </form>
    </div>
  </section>

  <section class="band white" id="bayilik">
    <div class="wrap cta-band">
      <div class="rv" style="display:grid;gap:18px;max-width:62ch"><span class="kick">${t('dlK')}</span><h2 class="h2">${t('dlH')}</h2><p class="lead">${t('dlP')}</p></div>
      <div class="row rv"><a class="btn" href="#teklif" data-type="bayilik">${t('dlCta')} <svg class="ico"><use href="#i-r"/></svg></a><a class="btn ghost" href="mailto:info@alina.com.tr">${t('dlMail')}</a></div>
    </div>
    <div class="wrap"><p class="src">${t('src')} <a href="${SRC}" target="_blank" rel="noopener">${t('srcA')}</a></p></div>
  </section>`;
  bindForm(); watch();
}

function bindForm() {
  const f = $('#qf'), note = $('#qfNote');
  f.type.onchange = () => { form.type = f.type.value; };
  f.onsubmit = e => {
    e.preventDefault();
    const bad = [];
    const check = (el, ok, msg) => { el.setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push([el, msg]); };
    check(f.name, f.name.value.trim().length > 1, t('eName'));
    check(f.co, f.co.value.trim().length > 1, t('eCo'));
    check(f.mail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.mail.value.trim()), t('eMail'));
    if (bad.length) { note.className = 'note err'; note.textContent = bad.map(b => b[1]).join(' '); bad[0][0].focus(); return; }
    note.className = 'note ok'; note.textContent = t('ok')(f.name.value.trim().split(/\s+/)[0]);
    f.querySelector('button[type=submit]').disabled = true;
  };
  $$('#qf input').forEach(i => i.addEventListener('input', () => i.removeAttribute('aria-invalid')));
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-type]'); if (!a) return;
  form.type = a.dataset.type; const s = $('#qf select[name=type]'); if (s) s.value = form.type;
  setTimeout(() => $('#qf input[name=name]')?.focus({ preventScroll: true }), 500);
});

chrome('corp', render);
render();
if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
