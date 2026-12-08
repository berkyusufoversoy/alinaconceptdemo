/* İletişim: how to reach Alina (from alina.com.tr and the catalogue's back page), a map of the factory and a message form (concept: nothing is sent). */
import { $, $$, chrome, watch, lang } from './site.js?v=3';

const FAB = 'Başak Mah. Konya-Ereğli Cad. Zensan Sanayi Sitesi F Blok 46FB-F3 ve 46FC-F4 Karatay / KONYA';
const SHOP = 'Modesa San. Sitesi, Fevzi Çakmak Mh. 10721. Sk. No:24 Karatay / KONYA';
const MAP = q => `https://www.google.com/maps?q=${encodeURIComponent(q)}`;
const T = {
  tr: { title: 'İletişim · Alina İş Elbiseleri', home: 'Ana sayfa', crumb: 'İletişim', h1: 'Bize<br>ulaşın.', lead: 'Sipariş, teklif, beden ya da üretim: sorunuz ne olursa olsun, Konya’dan yanıtlıyoruz.',
    call: 'Sipariş ve destek hattı', wa: 'WhatsApp', waP: 'Mesajla yazın', mail: 'E-posta', mailP: 'Teklif ve genel sorular',
    fab: 'Fabrika', shop: 'Fabrika satış mağazası', dir: 'Yol tarifi al', company: 'Ünvan',
    fH: 'Mesaj gönderin', fName: 'Ad soyad', fMail: 'E-posta', fTel: 'Telefon (isteğe bağlı)', fTopic: 'Konu', topics: ['Sipariş', 'Kurumsal teklif', 'Beden ve değişim', 'Bayilik', 'Diğer'], fMsg: 'Mesajınız', fSend: 'Gönder',
    fConsent: 'Formu göndererek bilgilerinizin talebinizi yanıtlamak için kullanılmasını kabul edersiniz.',
    eName: 'Adınızı yazın.', eMail: 'Geçerli bir e-posta adresi yazın.', eMsg: 'Mesajınızı yazın.', ok: n => `Teşekkürler ${n}. Bu bir tasarım konsepti olduğu için mesajınız gönderilmedi; gerçek sitede ekibimize iletilir.`,
    mapT: 'Alina fabrikasının haritadaki konumu', src: 'Adres ve numaralar: alina.com.tr ve Alina ürün kataloğu' },
  en: { title: 'Contact · Alina Workwear', home: 'Home', crumb: 'Contact', h1: 'Get in<br>touch.', lead: 'Orders, quotes, sizing or production: whatever you need, we answer from Konya.',
    call: 'Orders and support', wa: 'WhatsApp', waP: 'Send us a message', mail: 'Email', mailP: 'Quotes and general questions',
    fab: 'Factory', shop: 'Factory outlet store', dir: 'Get directions', company: 'Company',
    fH: 'Send a message', fName: 'Full name', fMail: 'Email', fTel: 'Phone (optional)', fTopic: 'Topic', topics: ['Order', 'Corporate quote', 'Sizing and exchanges', 'Distribution', 'Other'], fMsg: 'Your message', fSend: 'Send',
    fConsent: 'By sending the form you agree that your details are used to answer your request.',
    eName: 'Enter your name.', eMail: 'Enter a valid email address.', eMsg: 'Write your message.', ok: n => `Thank you, ${n}. This is a design concept, so your message was not sent; on the live site it goes to our team.`,
    mapT: 'Location of the Alina factory on the map', src: 'Address and numbers: alina.com.tr and the Alina product catalogue' },
};
const t = k => T[lang][k];

function render() {
  document.title = t('title');
  $('#main').innerHTML = `
  <section class="ct-hero"><div class="wrap">
    <ol class="crumbs"><li><a href="index.html">${t('home')}</a></li><li aria-current="page">${t('crumb')}</li></ol>
    <h1 class="h1">${t('h1')}</h1>
    <p class="lead">${t('lead')}</p>
  </div></section>
  <section class="wrap ct-cards">
    <a class="ct-card big rv" href="tel:+904440518"><span class="kick">${t('call')}</span><b>444 05 18</b><svg class="ico"><use href="#i-ne"/></svg></a>
    <a class="ct-card rv" style="--i:1" href="https://wa.me/905397733966" target="_blank" rel="noopener"><span class="kick">${t('wa')}</span><b>0539 773 39 66</b><span>${t('waP')}</span><svg class="ico"><use href="#i-ne"/></svg></a>
    <a class="ct-card rv" style="--i:2" href="mailto:info@alina.com.tr"><span class="kick">${t('mail')}</span><b>info@alina.com.tr</b><span>${t('mailP')}</span><svg class="ico"><use href="#i-ne"/></svg></a>
  </section>
  <section class="wrap ct-main">
    <div class="ct-left">
      <div class="ct-map rv"><iframe title="${t('mapT')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent('Zensan Sanayi Sitesi, Karatay, Konya')}&output=embed"></iframe></div>
      <div class="ct-addr">
        <div class="rv"><span class="kick">${t('fab')}</span><p>${FAB}</p><a href="${MAP(FAB)}" target="_blank" rel="noopener">${t('dir')} <svg class="ico"><use href="#i-ne"/></svg></a></div>
        <div class="rv"><span class="kick">${t('shop')}</span><p>${SHOP}</p><a href="${MAP(SHOP)}" target="_blank" rel="noopener">${t('dir')} <svg class="ico"><use href="#i-ne"/></svg></a></div>
        <div class="rv"><span class="kick">${t('company')}</span><p>ALİNA PROM. REK. ORG. VE TEKS. İMLT. SAN. TİC. LTD. ŞTİ.</p></div>
      </div>
    </div>
    <form class="form ct-form rv" id="cf" novalidate>
      <h3>${t('fH')}</h3>
      <div class="two"><label>${t('fName')}<input name="name" autocomplete="name" required></label><label>${t('fMail')}<input name="mail" type="email" autocomplete="email" required></label></div>
      <div class="two"><label>${t('fTel')}<input name="tel" type="tel" autocomplete="tel"></label><label>${t('fTopic')}<select name="topic">${t('topics').map(o => `<option>${o}</option>`).join('')}</select></label></div>
      <label>${t('fMsg')}<textarea name="msg" rows="6" required></textarea></label>
      <p class="note" id="cfNote" role="status" aria-live="polite"></p>
      <button class="btn" type="submit">${t('fSend')} <svg class="ico"><use href="#i-r"/></svg></button>
      <p class="consent">${t('fConsent')}</p>
    </form>
  </section>
  <div class="wrap"><p class="src">${t('src')}</p></div>`;
  const f = $('#cf'), note = $('#cfNote');
  f.onsubmit = e => {
    e.preventDefault(); const bad = [];
    const check = (el, ok, msg) => { el.setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push([el, msg]); };
    check(f.name, f.name.value.trim().length > 1, t('eName'));
    check(f.mail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.mail.value.trim()), t('eMail'));
    check(f.msg, f.msg.value.trim().length > 2, t('eMsg'));
    if (bad.length) { note.className = 'note err'; note.textContent = bad.map(b => b[1]).join(' '); bad[0][0].focus(); return; }
    note.className = 'note ok'; note.textContent = t('ok')(f.name.value.trim().split(/\s+/)[0]);
    f.querySelector('button[type=submit]').disabled = true;
  };
  $$('#cf input,#cf textarea').forEach(i => i.addEventListener('input', () => i.removeAttribute('aria-invalid')));
  watch();
}
chrome('iletisim', render);
render();
