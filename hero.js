/* Alina — "İşinin arkasında".
   Each set is one sealed layer: its world, the ALINA wordmark, and its person (cut from that same photo, so the
   wordmark passes behind them). Switching sets is a directional wipe of whole layers — nothing moves on its own,
   so nothing is ever duplicated. Opening a set eases one camera in and slides the product panel. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
const DUR = reduce ? 1 : 1150;
document.documentElement.classList.add('js');

const RAW = await (await fetch('assets/sets/sets.json?v=53')).json();
RAW.forEach(s => { for (const k of ['world', 'worldSm', 'fig']) s[k] += '?v=51'; s.items.forEach(x => { x.img += '?v=51'; }); });
/* running order of the sets: Field Work (the dam, her foot on the block) opens the show. Data keeps its build order; ix() maps it. */
const ORDER = [2, 0, 1, 3, 4, 5, 6], SETS = ORDER.map(k => RAW[k]), ix = k => ORDER.indexOf(k);
const N = SETS.length;
let active = 0, open = false, busy = false, queued = null, lang = 'tr', heroInView = true;
const cam = $('#cam'), scenesEl = $('#scenes'), spotsEl = $('#spots'), heroEl = $('#hero');

/* ---------- language ---------- */
const T = {
  tr: {
    nSets: 'Setler', nProducts: 'Ürünler', nCorp: 'Kurumsal', nWorld: 'Bayilik', nSearch: 'Ara', phSearch: 'Ürün veya standart ara: EN ISO 20471',
    aBag: 'Sepet', aPrev: 'Önceki set', aNext: 'Sonraki set', aClose: 'Kapat', aPause: 'Otomatik geçişi durdur', aPlay: 'Otomatik geçişi başlat',
    h: 'İŞİNİN<br>ARKASINDA.', sub: 'Her işin kendi dünyası var. Yedi set, yedi saha.', cta: 'Koleksiyonu keşfet', view: 'Seti incele',
    inSet: 'Bu sette', team: 'Ekip için çoğalt', teamSub: 'Kişi sayısını girin, set fiyatı kademeye göre düşer.', total: 'Set toplamı', add: 'Tüm seti sepete ekle',
    sizeNote: 'Bedenleri sepette, parça parça seçersiniz.', sizeGuide: 'Beden tablosu', vat: 'KDV dahil', people: 'kişi', inBag: 'parça sepette', addOne: 'sepete ekle',
    p1: 'Kendi üretimimiz', p1s: 'Türkiye\'de kesilir, dikilir', p2: 'Stoktan sevk', p2s: 'Set parçaları hemen kargoda', p3: 'Kuruma özel', p3s: 'Renk, beden ve logo siparişe göre', p4s: 'Maxima FR serisinde',
    catH: 'İşin neyse,<br>kıyafeti burada.', catP: 'Alev almazdan yüksek görünürlüğe, mutfaktan güvenliğe: sahada sınanmış serilerin tamamı.',
    railH: 'Setlerden parçalar',
    wbK: 'Türkiye\'de üretildi', wbH: 'Dünyanın her<br>şantiyesi için.',
    wb1: 'Avrupa standartları', wb1p: 'Koruyucu serilerimiz EN ISO 20471, EN ISO 11612 ve IEC 61482-2\'ye göre tasarlanır; aynı etiket her ülkede aynı anlama gelir.',
    wb2: 'Tek çatı altında üretim', wb2p: 'Kumaş seçiminden son dikişe kendi atölyemizde. Özel renk, özel beden ve logolu üretim aynı hatta.',
    wb3: 'Bayilik ve ihracat', wb3p: 'Kendi pazarınızda Alina\'yı temsil etmek ya da ekibinizi yurt dışına sevkle giydirmek için bize yazın.', wbCta: 'Bayilik başvurusu',
    corpH: 'Ekibinizi<br>biz giydirelim.', corpP: '10 kişiden 1.000 kişiye: bedenden logoya, kurumunuza özel teklif.',
    st1: 'Seti seçin', st1p: 'Sektörünüze uygun seti ya da tek tek ürünleri.', st2: 'Logonuzu ekleyin', st2p: 'Nakış veya baskı; yaka, göğüs ya da sırt.', st3: 'Teslim alın', st3p: 'Bedenlere göre paketlenmiş, kişi başı etiketli.',
    qH: 'Teklif isteyin', qT1: 'Ekip siparişi', qT2: 'Bayilik / ihracat', qCo: 'Firma adı', qMail: 'İş e-postası', qCountry: 'Ülke', qN: 'Kişi sayısı', qSetL: 'Set', qTel: 'Telefon (isteğe bağlı)', qSend: 'Teklif iste',
    qConsent: 'Gönderdiğinizde bilgileriniz yalnızca teklif hazırlamak için kullanılır.', qMixed: 'Karma / henüz bilmiyorum',
    qErrCo: 'Firma adını yazın, size özel teklif hazırlayalım.', qErrMail: 'Size dönebilmemiz için geçerli bir iş e-postası yazın.', qOk: n => `Teşekkürler, ${n}. Bu bir konsept: gerçek sitede talebiniz satış ekibine iletilir.`,
    fabH: 'Kumaştan<br>son dikişe.', fabP: 'Alina kıyafetleri Türkiye\'de üretilir. Kumaşı seçer, kesip diker, toplu siparişlerde kurumunuza özel üretiriz. Bu yüzden özel renk, özel beden ve logolu siparişte esneğiz.', fabL: 'Biz kimiz?',
    stdH: 'Hangi standart ne anlama geliyor?', stdP: 'Satın almadan önce bilmeniz gerekenler. Bir standarda dokunun, onu karşılayan seti görün.',
    fTag: 'Türkiye\'de üretilen iş kıyafetleri. Tek kişiden bin kişilik ekibe.', fTel: 'Sipariş, teklif ve destek', nL: 'Yeni seriler ve kampanyalar', phMail: 'e-posta adresiniz', nBtn: 'Kaydol',
    nOk: 'Kaydoldunuz. Yeni seriler önce size gelecek.', nErr: 'Geçerli bir e-posta adresi yazın.',
    fSetsH: 'Setler', fCatsH: 'Kategoriler', fCorpH: 'Kurumsal', fHelpH: 'Yardım', fSocH: 'Takip edin', fQuote: 'Teklif iste', fDealer: 'Bayilik ve ihracat', fRefs: 'Referanslar',
    fTrack: 'Sipariş takibi', fReturn: 'İade ve değişim', fContact: 'İletişim', fConcept: 'Tasarım konsepti', fPriv: 'Gizlilik ve çerezler', fTerms: 'Mesafeli satış',
    tgCap: 'Türkiye’de dikildi. Her dilde aynı söz.', dayH: 'Saat kaç<br>olursa olsun.', dayP: 'Birileri her an işinin arkasında. Yedi saha, yirmi dört saat, tek marka.',
    fNote: 'EN ISO 20471 · EN ISO 11612 · IEC 61482 · CE',
    countries: ['Türkiye', 'Almanya', 'Birleşik Krallık', 'Hollanda', 'Fransa', 'Birleşik Arap Emirlikleri', 'Suudi Arabistan', 'Diğer'],
  },
  en: {
    nSets: 'Sets', nProducts: 'Products', nCorp: 'Corporate', nWorld: 'Distributors', nSearch: 'Search', phSearch: 'Search a product or standard: EN ISO 20471',
    aBag: 'Bag', aPrev: 'Previous set', aNext: 'Next set', aClose: 'Close', aPause: 'Pause autoplay', aPlay: 'Start autoplay',
    h: 'BEHIND<br>YOUR WORK.', sub: 'Every job has its own world. Seven sets, seven sites.', cta: 'Explore the collection', view: 'View set',
    inSet: 'In this set', team: 'Outfit the team', teamSub: 'Enter headcount; the set price drops by tier.', total: 'Set total', add: 'Add full set to bag',
    sizeNote: 'You choose sizes per piece in the bag.', sizeGuide: 'Size guide', vat: 'VAT incl.', people: 'people', inBag: 'items in bag', addOne: 'add to bag',
    p1: 'Our own production', p1s: 'Cut and sewn in Türkiye', p2: 'Ships from stock', p2s: 'Set pieces dispatched right away', p3: 'Made for your company', p3s: 'Colour, size and logo to order', p4s: 'On the Maxima FR line',
    catH: 'Whatever the job,<br>the gear is here.', catP: 'From flame-resistant to high-visibility, from kitchen to security: every field-tested line.',
    railH: 'Pieces from the sets',
    wbK: 'Made in Türkiye', wbH: 'Built for every<br>site in the world.',
    wb1: 'European standards', wb1p: 'Our protective lines are designed to EN ISO 20471, EN ISO 11612 and IEC 61482-2; the same label means the same thing in every country.',
    wb2: 'Production under one roof', wb2p: 'From fabric selection to the last stitch in our own workshop. Custom colours, custom sizing and logo production on the same line.',
    wb3: 'Distribution and export', wb3p: 'Write to us to represent Alina in your market, or to outfit your crew with shipping abroad.', wbCta: 'Apply as a distributor',
    corpH: 'We outfit<br>your whole crew.', corpP: 'From 10 people to 1,000: a quote built around your company, from sizing to logo.',
    st1: 'Pick the set', st1p: 'The set for your sector, or individual pieces.', st2: 'Add your logo', st2p: 'Embroidery or print; collar, chest or back.', st3: 'Take delivery', st3p: 'Packed by size, labelled per person.',
    qH: 'Request a quote', qT1: 'Team order', qT2: 'Distribution / export', qCo: 'Company name', qMail: 'Work email', qCountry: 'Country', qN: 'Headcount', qSetL: 'Set', qTel: 'Phone (optional)', qSend: 'Request quote',
    qConsent: 'When you send this, your details are used only to prepare your quote.', qMixed: 'Mixed / not sure yet',
    qErrCo: 'Enter your company name so we can prepare your quote.', qErrMail: 'Enter a valid work email so we can reply.', qOk: n => `Thank you, ${n}. This is a concept: on the live site your request goes to the sales team.`,
    fabH: 'From fabric<br>to final stitch.', fabP: 'Alina workwear is made in Türkiye. We choose the fabric, cut and sew it, and produce to order for bulk customers. That is why custom colours, custom sizes and logo orders are easy for us.', fabL: 'About us',
    stdH: 'What does each standard mean?', stdP: 'What to know before you buy. Tap a standard to see the set that meets it.',
    fTag: 'Workwear made in Türkiye. From one person to a crew of a thousand.', fTel: 'Orders, quotes and support', nL: 'New lines and offers', phMail: 'your email address', nBtn: 'Sign up',
    nOk: 'You are signed up. New lines reach you first.', nErr: 'Enter a valid email address.',
    fSetsH: 'Sets', fCatsH: 'Categories', fCorpH: 'Corporate', fHelpH: 'Help', fSocH: 'Follow', fQuote: 'Request a quote', fDealer: 'Distribution and export', fRefs: 'References',
    fTrack: 'Order tracking', fReturn: 'Returns and exchanges', fContact: 'Contact', fConcept: 'Design concept', fPriv: 'Privacy and cookies', fTerms: 'Distance sales',
    tgCap: 'Sewn in Türkiye. The same promise in every language.', dayH: 'Whatever<br>the hour.', dayP: 'Someone is always behind their work. Seven sites, twenty-four hours, one brand.',
    fNote: 'EN ISO 20471 · EN ISO 11612 · IEC 61482 · CE',
    countries: ['Türkiye', 'Germany', 'United Kingdom', 'Netherlands', 'France', 'United Arab Emirates', 'Saudi Arabia', 'Other'],
  },
};
const t = k => T[lang][k];
const tl = n => lang === 'en' ? '₺' + Math.round(n).toLocaleString('en-US') : Math.round(n).toLocaleString('tr-TR') + ' ₺';
const price$ = n => `<span class="nw">${tl(n)}</span>`;
/* a set in the current language */
const LS = i => {
  const s = SETS[i]; if (lang !== 'en' || !s.en) return s;
  return { ...s, ...s.en, items: s.items.map((x, k) => ({ ...x, ...s.en.items[k] })), spots: s.spots.map((p, k) => ({ ...p, ...s.en.spots[k] })) };
};

/* ---------- sealed scene layers ---------- */
const SC = SETS.map((s, i) => {
  const el = document.createElement('div'); el.className = 'scene'; el.dataset.i = i;
  el.setAttribute('role', 'group'); el.setAttribute('aria-roledescription', 'slide');
  el.innerHTML = `<div class="s-bg"><img class="world" alt="" decoding="async"><div class="s-shade"></div></div>
    <div class="wordmark" aria-hidden="true"><span>A</span><span>L</span><span>I</span><span>N</span><span>A</span></div>
    <div class="s-fg"><img class="person" alt="" decoding="async"></div>`;
  scenesEl.append(el);
  const c = { el, bg: el.querySelector('.s-bg'), fg: el.querySelector('.s-fg'), world: el.querySelector('.world'), person: el.querySelector('.person'),
    loaded: false };
  return c;
});
function load(i) { // small world first, sharp one swaps in; only for the sets the visitor can reach next
  const s = SETS[i], c = SC[i]; if (c.loaded) return; c.loaded = true;
  c.world.src = s.worldSm; c.person.src = s.fig;
  const full = new Image(); full.onload = () => { c.world.src = s.world; }; full.src = s.world;
}
const mobile = () => innerWidth < 900;
function geom(s) {
  const W = heroEl.clientWidth, H = heroEl.clientHeight, [iw, ih] = s.size;
  const k = Math.max(W / iw, H / ih), dw = iw * k, dh = ih * k;
  const target = mobile() ? W * .5 : W * .56, pcx = (s.box.x + s.box.w / 2) * dw;
  /* centred vertically, unless that would crop the head: on wide, short screens the image drops so the head clears the nav */
  const head = 92 - s.box.y * dh, top = Math.min(0, Math.max(H - dh, (H - dh) / 2, head));
  const left = Math.min(0, Math.max(W - dw, target - pcx));
  return { dw, dh, left, top, person: { x: left + s.box.x * dw, y: top + s.box.y * dh, w: s.box.w * dw, h: s.box.h * dh } };
}
function place(i) {
  const g = geom(SETS[i]), c = SC[i];
  Object.assign(c.world.style, { width: g.dw + 'px', height: g.dh + 'px', transform: `translate(${g.left}px,${g.top}px)` });
  Object.assign(c.person.style, { width: g.person.w + 'px', height: g.person.h + 'px', transform: `translate(${g.person.x}px,${g.person.y}px)` });
}

function camFor(g) {
  const W = heroEl.clientWidth, H = heroEl.clientHeight, p = g.person, right = g.left + g.dw;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  if (mobile()) { // keep the world full-bleed: slide the head and torso into the space above the sheet
    const z = 1, tx = clamp(W / 2 - (p.x + p.w / 2), W - right, -g.left);
    return { z, tx, ty: clamp(H * .1 - p.y, H - (g.top + g.dh), -g.top) };
  }
  // push the figure left of the panel, zooming just enough that the world still covers the frame; the head stays in frame
  const ax = p.x + p.w / 2, Tg = W * .36;
  const z = Math.min(1.12, Math.max(1.04, (W - Tg) / Math.max(1, right - ax)));
  const tx = clamp(Tg - z * ax, W - z * right, -z * g.left);
  const ty = clamp(H * .09 - z * p.y, H - z * (g.top + g.dh), -z * g.top);
  return { z, tx, ty };
}
function layout() {
  SC.forEach((_, i) => place(i));
  if (open) { const c = camFor(geom(SETS[active])); cam.style.transform = `translate(${c.tx}px,${c.ty}px) scale(${c.z})`; }
  else cam.style.transform = '';
  placeSpots();
}
function showOnly(i) { SC.forEach((c, k) => { c.el.classList.toggle('on', k === i); c.el.style.zIndex = k === i ? 2 : 0; c.el.setAttribute('aria-hidden', k !== i); }); }

/* ---------- the transition: five shutters ----------
   The frame splits into five columns, one under each letter of ALINA. They open one after another from the side
   the next set arrives from, each with a hairline of light on its leading edge, while the new world settles out of a
   slight push-in and the old one sinks into the dark. The wordmark is identical in every world and never moves:
   only the place and the person around it change. */
const COLS = 5, SDUR = .58, STAG = (1 - SDUR) / (COLS - 1);
const eIO = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
const eOut = t => 1 - (1 - t) ** 3;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seams = document.createElement('div'); seams.className = 'seams'; seams.setAttribute('aria-hidden', 'true');
seams.innerHTML = '<i></i>'.repeat(COLS); scenesEl.append(seams);
const seamEls = [...seams.children];
function render(inc, out, dir, p) {
  const W = scenesEl.clientWidth, cw = W / COLS, rects = [];
  for (let j = 0; j < COLS; j++) {
    const k = dir > 0 ? COLS - 1 - j : j, t = cl((p - j * STAG) / SDUR), e = eIO(t), x0 = k * cw, x1 = x0 + cw;
    const a = dir > 0 ? x1 - e * cw : x0, b = dir > 0 ? x1 : x0 + e * cw;
    rects[k] = e > 0 ? [a - .6, b + .6] : [a, a];
    const sl = seamEls[k]; sl.style.transform = `translateX(${dir > 0 ? a : b}px)`; sl.style.opacity = t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0;
  }
  inc.el.style.clipPath = 'polygon(' + rects.map(([a, b]) => `${a}px 100%,${a}px 0,${b}px 0,${b}px 100%`).join(',') + ')';
  const ei = eOut(p), eo = eIO(p);
  inc.bg.style.transform = inc.fg.style.transform = `scale(${1.09 - .09 * ei})`;
  out.bg.style.transform = out.fg.style.transform = `scale(${1 + .05 * eo})`;
  out.bg.style.filter = out.fg.style.filter = `brightness(${1 - .62 * eo})`;
}
function clearT(...cs) { cs.forEach(c => { c.el.style.clipPath = ''; [c.bg, c.fg].forEach(x => { x.style.transform = ''; x.style.filter = ''; }); }); seamEls.forEach(s => { s.style.opacity = 0; }); }
function tween(fn, a, b, ms) {
  return new Promise(res => {
    if (ms <= 1 || document.hidden) { fn(b); return res(); }
    const t0 = performance.now();
    const step = now => { const t = cl((now - t0) / ms); fn(a + (b - a) * t); t < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step);
  });
}
async function go(n, dir) {
  n = (n + N) % N; if (n === active) return;
  if (busy) { queued = [n, dir]; return; } // a fast second press is remembered, not swallowed
  dir = dir || (((n - active + N) % N) <= N / 2 ? 1 : -1);
  busy = true; stopTimer(); closeTip(); load(n); load((n + 1) % N); load((n - 1 + N) % N);
  const inc = SC[n], out = SC[active];
  inc.el.classList.add('on'); inc.el.style.zIndex = 3; out.el.style.zIndex = 2; render(inc, out, dir, 0);
  active = n; syncChrome(); placeSpots(); if (open) { fillPanel(); layout(); }
  await tween(p => render(inc, out, dir, p), 0, 1, queued ? DUR * .7 : DUR);
  clearT(inc, out); showOnly(active); busy = false;
  if (queued) { const [qn, qd] = queued; queued = null; go(qn, qd); } else restartTimer();
}

/* live drag: the shutters follow the finger, then complete or fold back */
let drag = null;
scenesEl.addEventListener('pointerdown', e => { if (!open && !busy && e.button === 0) drag = { x: e.clientX, id: e.pointerId, dir: 0, p: 0 }; });
scenesEl.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!drag.dir) { if (Math.abs(dx) < 8) return; drag.dir = dx < 0 ? 1 : -1; scenesEl.setPointerCapture(drag.id); scenesEl.classList.add('drag'); stopTimer();
    drag.n = (active + drag.dir + N) % N; load(drag.n); SC[drag.n].el.classList.add('on'); SC[drag.n].el.style.zIndex = 3; SC[active].el.style.zIndex = 2; }
  drag.p = cl(-dx * drag.dir / (innerWidth * .7));
  render(SC[drag.n], SC[active], drag.dir, drag.p);
});
async function endDrag() {
  if (!drag) return; const d = drag; drag = null; scenesEl.classList.remove('drag');
  if (!d.dir) return;
  const inc = SC[d.n], out = SC[active], done = d.p > .22;
  busy = true;
  await tween(p => render(inc, out, d.dir, p), d.p, done ? 1 : 0, reduce ? 1 : 160 + 620 * (done ? 1 - d.p : d.p));
  clearT(inc, out); busy = false;
  if (done) { active = d.n; syncChrome(); placeSpots(); }
  showOnly(active); restartTimer();
}
scenesEl.addEventListener('pointerup', e => { const tap = drag && !drag.dir; endDrag(); if (tap && !busy) openSet(); });
scenesEl.addEventListener('pointercancel', endDrag);

/* ---------- autoplay: the sets roll on their own; a ring on the pause button shows the time left ---------- */
const AUTO = 6500;
let autoOn = !reduce, hold = false, timer = 0;
const autoBtn = $('#auto');
heroEl.style.setProperty('--auto', AUTO + 'ms');
const canAuto = () => autoOn && !open && !busy && !drag && !hold && heroInView && !document.hidden;
function stopTimer() { clearTimeout(timer); heroEl.classList.remove('ticking'); }
function restartTimer() {
  stopTimer(); if (!canAuto()) return;
  void heroEl.offsetWidth; heroEl.classList.add('ticking');
  timer = setTimeout(() => { if (canAuto()) go(active + 1, 1); }, AUTO);
}
function syncAuto() {
  autoBtn.setAttribute('aria-pressed', String(!autoOn));
  autoBtn.setAttribute('aria-label', t(autoOn ? 'aPause' : 'aPlay'));
  autoBtn.querySelector('use').setAttribute('href', autoOn ? '#i-pause' : '#i-play');
}
autoBtn.onclick = () => { autoOn = !autoOn; syncAuto(); restartTimer(); };
$$('.pill,.rail').forEach(el => {
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hold = true; stopTimer(); } });
  el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hold = false; restartTimer(); } });
});
heroEl.addEventListener('focusin', e => { if (e.target.closest('.pill,.rail') && e.target.matches(':focus-visible')) { hold = true; stopTimer(); } });
heroEl.addEventListener('focusout', e => { if (e.target.closest('.pill,.rail')) { hold = false; restartTimer(); } });
document.addEventListener('visibilitychange', restartTimer);

/* ---------- chrome: rail, pill, menu ---------- */
const rail = $('#rail');
function syncChrome() {
  const s = LS(active);
  $$('#rail button').forEach(b => { const on = +b.dataset.i === active; b.toggleAttribute('aria-current', on); if (on) b.setAttribute('aria-current', 'true'); });
  $('#openName').textContent = s.name; $('#openThumb').src = s.fig;
  $('#dNo').textContent = `${pad(active + 1)} / ${pad(N)} · ${s.env}`;
  $('#dName').textContent = s.name; $('#dLine').textContent = s.line;
}
$('#prev').onclick = () => go(active - 1, -1);
$('#next').onclick = () => go(active + 1, 1);
$('#open').onclick = () => openSet();
rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });

/* keys and horizontal swipes only steer the sets while the hero is on screen; vertical scroll scrolls the page */
new IntersectionObserver(es => { const was = heroInView; heroInView = es[0].intersectionRatio > .35; if (was !== heroInView) restartTimer(); $('.nav').classList.toggle('solid', es[0].intersectionRatio < .08); }, { threshold: [0, .08, .35, .6, 1] }).observe(heroEl);
let wheelLock = 0;
addEventListener('wheel', e => {
  if (!heroInView || open || Date.now() < wheelLock) return;
  if (Math.abs(e.deltaX) < 18 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
  wheelLock = Date.now() + 800; go(active + Math.sign(e.deltaX), Math.sign(e.deltaX));
}, { passive: true });
addEventListener('keydown', e => {
  if (e.target.matches('input,select,textarea')) return;
  if (e.key === 'Escape') { if (open) closeSet(); closeMenus(); return; }
  if (!heroInView) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, -1); }
  if ((e.key === 'Enter' || e.key === ' ') && !open && document.activeElement === scenesEl) { e.preventDefault(); openSet(); }
});
addEventListener('resize', () => layout());
document.fonts?.ready.then(() => layout());

/* ---------- open / close ---------- */
function openSet() {
  if (open) return; open = true; stopTimer(); fillPanel();
  document.body.classList.add('is-detail'); $('#detail').setAttribute('aria-hidden', 'false');
  layout(); setTimeout(() => $('#close').focus({ preventScroll: true }), reduce ? 0 : 700);
}
function closeSet() {
  if (!open) return; open = false; closeTip();
  document.body.classList.remove('is-detail'); $('#detail').setAttribute('aria-hidden', 'true');
  layout(); scenesEl.focus({ preventScroll: true }); restartTimer();
}
$('#close').onclick = closeSet;
$('#dPrev').onclick = () => go(active - 1, -1);
$('#dNext').onclick = () => go(active + 1, 1);
function fillPanel() {
  const s = LS(active);
  $('#pName').textContent = s.name; $('#pEnv').textContent = s.env;
  $('#pItems').innerHTML = s.items.map((x, k) => `<li style="transition-delay:${.3 + k * .07}s"><img src="${x.img}" alt=""><div><b>${x.name}</b><small>${x.spec}</small></div><span class="pr">${tl(x.price)}</span></li>`).join('');
  $('#dPrevName').textContent = LS((active - 1 + N) % N).name; $('#dNextName').textContent = LS((active + 1) % N).name;
  price();
}

/* ---------- hotspots ---------- */
let openSpot = null;
function placeSpots() {
  const s = LS(active), g = geom(s);
  spotsEl.innerHTML = (s.spots || []).map((p, k) => `<button class="spot" style="left:${g.left + p.x * g.dw}px;top:${g.top + p.y * g.dh}px;transition-delay:${.55 + k * .08}s" data-k="${k}" aria-expanded="false" aria-label="${p.t}"><svg class="ico"><use href="#i-plus"/></svg></button>`).join('');
}
spotsEl.addEventListener('click', e => {
  const b = e.target.closest('.spot'); if (!b) return;
  const k = +b.dataset.k, was = openSpot === k; closeTip(); if (was) return;
  const p = LS(active).spots[k]; openSpot = k; b.setAttribute('aria-expanded', 'true');
  const tp = document.createElement('div'); tp.className = 'tip'; tp.id = 'tip'; tp.setAttribute('role', 'note');
  const x = parseFloat(b.style.left), y = parseFloat(b.style.top), right = x < innerWidth * .45;
  tp.style.setProperty('--to', right ? 'left center' : 'right center');
  tp.style.left = (right ? x + 24 : x - 254) + 'px'; tp.style.top = (y - 26) + 'px'; tp.style.pointerEvents = 'auto';
  tp.innerHTML = `<b>${p.t}</b>${p.d}`; spotsEl.append(tp);
});
function closeTip() { $('#tip')?.remove(); $$('.spot').forEach(b => b.setAttribute('aria-expanded', 'false')); openSpot = null; }
document.addEventListener('pointerdown', e => { if (!e.target.closest('.spot,.tip')) closeTip(); });

/* ---------- panel pricing + bag ---------- */
const qty = $('#qty');
const tier = n => n >= 50 ? .82 : n >= 20 ? .88 : n >= 10 ? .93 : 1;
function price() {
  const s = SETS[active], n = Math.max(1, Math.min(999, +qty.value || 1)), per = s.items.reduce((a, x) => a + x.price, 0) * tier(n);
  $('#pTotal').textContent = tl(per * n);
  $('#pPer').textContent = n > 1 ? `· ${n} ${t('people')} × ${tl(per)}${tier(n) < 1 ? ` (−${lang === 'tr' ? '%' : ''}${Math.round((1 - tier(n)) * 100)}${lang === 'en' ? '%' : ''})` : ''}` : `· ${t('vat')}`;
}
qty.addEventListener('input', price);
$('#qMinus').onclick = () => { qty.value = Math.max(1, (+qty.value || 1) - 1); price(); };
$('#qPlus').onclick = () => { qty.value = Math.min(999, (+qty.value || 1) + 1); price(); };
let bag = 0;
function addToBag(n) { bag += n; const c = $('#count'); c.textContent = bag; c.classList.add('on'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
$('#addSet').onclick = () => {
  const s = SETS[active], n = Math.max(1, +qty.value || 1); addToBag(s.items.length * n);
  const b = $('#addSet'), lbl = b.querySelector('span');
  b.classList.add('done'); lbl.textContent = `${s.items.length * n} ${t('inBag')}`;
  setTimeout(() => { b.classList.remove('done'); lbl.textContent = t('add'); }, 1800);
};

/* ================= rest of the homepage ================= */
const ALINA = 'https://www.alina.com.tr/';
const item = (si, k) => SETS[ix(si)].items[k];
/* the first two categories are shown in the field (their set's world); the rest are packshots */
const CATS = [
  { n: ['Yüksek Görünürlük', 'High Visibility'], d: ['EN ISO 20471 · parka, mont, yelek', 'EN ISO 20471 · parkas, jackets, vests'], world: 3, u: 'y%C3%BCksek-g%C3%B6r%C3%BCn%C3%BCrl%C3%BCkl%C3%BC-%C3%BCr%C3%BCnler' },
  { n: ['Alev Almaz · Maxima FR', 'Flame Resistant · Maxima FR'], d: ['EN ISO 11612 · IEC 61482-2', 'EN ISO 11612 · IEC 61482-2'], world: 1, u: 'elektrik%C3%A7i-k%C4%B1yafetleri' },
  { n: ['Softshell ve Outdoor', 'Softshell and Outdoor'], d: ['Rüzgâr ve yağmura karşı', 'Against wind and rain'], img: item(2, 0).img, u: 'Softshell-Outdoor-urunler' },
  { n: ['Polar', 'Fleece'], d: ['Katmanın sıcak tarafı', 'The warm side of layering'], img: item(6, 1).img, u: 'polar-i%C5%9F-elbiseleri' },
  { n: ['İş Pantolonları', 'Work Trousers'], d: ['Kargo, kot, reflektörlü', 'Cargo, denim, reflective'], img: item(5, 1).img, u: 'i%C5%9F-pantolonu' },
  { n: ['Yelek', 'Vests'], d: ['Çok cepli, reflektör biyeli', 'Multi-pocket, reflective piping'], img: item(6, 0).img, u: 'sektorel-is-elbiseleri' },
  { n: ['Yağmurluk', 'Rainwear'], d: ['Panço ve takımlar', 'Ponchos and suits'], img: item(5, 2).img, u: 'ya%C4%9Fmurluk' },
  { n: ['Mutfak ve Servis', 'Kitchen and Service'], d: ['Önlük, gömlek, pantolon', 'Aprons, shirts, trousers'], img: item(4, 0).img, u: 'a%C5%9F%C3%A7%C4%B1-garson-k%C4%B1yafetleri' },
];
CATS.forEach(c => { if (c.world != null) c.world = ix(c.world); });
const li = lang => lang === 'en' ? 1 : 0;
function renderAll() {
  const L = li(lang);
  rail.innerHTML = SETS.map((_, i) => `<li><button data-i="${i}"><small>${pad(i + 1)}</small>${LS(i).name}</button></li>`).join('');
  $('#mega').innerHTML = SETS.map((_, i) => `<a href="#hero" data-i="${i}"><small>${pad(i + 1)}</small>${LS(i).name}</a>`).join('');
  SC.forEach((c, i) => { const s = LS(i); c.el.setAttribute('aria-label', `${s.name}: ${s.items.map(x => x.name).join(', ')}`); c.person.alt = s.alt; });
  $('#cats').innerHTML = CATS.map((c, k) => `<a class="cat rv-clip${c.world != null ? ' cat-world' : ''}" style="--i:${k % 3}" href="${ALINA}${c.u}" target="_blank" rel="noopener"><img src="${c.world != null ? SETS[c.world].world : c.img}" alt="" loading="lazy"${c.world != null ? ` style="object-position:${Math.round((SETS[c.world].box.x + SETS[c.world].box.w / 2) * 100)}% 30%"` : ''}><span class="cat-meta"><span><b>${c.n[L]}</b><small>${c.d[L]}</small></span><span class="go"><svg class="ico"><use href="#i-ne"/></svg></span></span></a>`).join('');
  $('#fCats').innerHTML = CATS.slice(0, 6).map(c => `<li><a href="${ALINA}${c.u}" target="_blank" rel="noopener">${c.n[L]}</a></li>`).join('');
  const PRODUCTS = SETS.flatMap((_, si) => LS(si).items.map(x => ({ ...x, set: LS(si).name, si }))).sort((a, b) => b.price - a.price);
  $('#prail').innerHTML = PRODUCTS.map(p => `<article class="pcard"><div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy"><button class="tag" data-i="${p.si}">${p.set}</button>
    <button class="add" aria-label="${p.name}: ${t('addOne')}"><svg class="ico"><use href="#i-plus"/></svg></button></div>
    <b>${p.name}</b><small>${p.spec}</small><span class="pr">${tl(p.price)}</span></article>`).join('');
  $('#qSet').innerHTML = SETS.map((_, i) => `<option value="${i}">${LS(i).name}</option>`).join('') + `<option value="x">${t('qMixed')}</option>`;
  const cSel = $('#qUlke'), cv = cSel.selectedIndex; cSel.innerHTML = t('countries').map(c => `<option>${c}</option>`).join(''); cSel.selectedIndex = Math.max(0, cv);
  $('#fSets').innerHTML = SETS.map((_, i) => `<li><a href="#hero" data-i="${i}">${LS(i).name}</a></li>`).join('');
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v != null) el.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  syncChrome(); placeSpots(); if (open) fillPanel(); syncAuto(); if (typeof renderMoments === 'function') renderMoments(); watch();
}
$('#prail').addEventListener('click', e => {
  const tag = e.target.closest('.tag'); if (tag) return showSet(+tag.dataset.i);
  const b = e.target.closest('.add'); if (!b) return; addToBag(1);
  b.classList.add('ok'); b.innerHTML = '<svg class="ico"><use href="#i-check"/></svg>';
  setTimeout(() => { b.classList.remove('ok'); b.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg>'; }, 1400);
});
const pr = $('#prail'), cardStep = () => pr.querySelector('.pcard').getBoundingClientRect().width + 16;
$('#rPrev').onclick = () => pr.scrollBy({ left: -cardStep() * 2, behavior: reduce ? 'auto' : 'smooth' });
$('#rNext').onclick = () => pr.scrollBy({ left: cardStep() * 2, behavior: reduce ? 'auto' : 'smooth' });
const railEnds = () => { $('#rPrev').disabled = pr.scrollLeft < 8; $('#rNext').disabled = pr.scrollLeft > pr.scrollWidth - pr.clientWidth - 8; };
pr.addEventListener('scroll', railEnds, { passive: true });

$('#quote').addEventListener('submit', e => {
  e.preventDefault(); const f = $('#qFirma'), m = $('#qMail'), note = $('#qNote');
  const okCo = !!f.value.trim(), okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
  f.toggleAttribute('aria-invalid', !okCo); m.toggleAttribute('aria-invalid', okCo && !okMail);
  if (!okCo) { f.setAttribute('aria-invalid', 'true'); note.className = 'q-note err'; note.textContent = t('qErrCo'); f.focus(); return; }
  if (!okMail) { m.setAttribute('aria-invalid', 'true'); note.className = 'q-note err'; note.textContent = t('qErrMail'); m.focus(); return; }
  note.className = 'q-note ok'; note.textContent = t('qOk')(f.value.trim());
});
async function showSet(i) { closeMenus(); if (open) closeSet(); heroEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); await new Promise(r => setTimeout(r, reduce ? 0 : 650)); await go(i); setTimeout(openSet, 200); }
$('#fSets').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); showSet(+a.dataset.i); });

/* ---------- scroll reveals: content is visible by default; .js arms them, the observer plays each once ---------- */
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: .01 }) : null;
function watch() { $$('.rv,.rv-clip').forEach(el => { if (!io) el.classList.add('in'); else if (!el.classList.contains('in')) io.observe(el); }); }

/* ================= memorable moments ================= */
const clamp01 = v => Math.min(1, Math.max(0, v));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const eio3 = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const lerp = (a, b, t) => a + (b - a) * t;

Object.assign(T.tr, {
  nFab: 'Fabrika', netH: 'Türkiye’den<br>dünyaya.', nsTr: 'il · Türkiye’nin her köşesi', nsW: 'ülke · dört kıtaya sevkiyat', netCta: 'Ağa katılın', netNote: 'Ağ görselleştirmesi ve rakamlar temsilidir.',
  dsH: 'Dünyanın her<br>şantiyesi için.', dsP: 'Alina, 46 ülkede distribütör ve Türkiye’nin 81 ilinde bayi ağıyla sahaya ulaşıyor. Kendi pazarınızda Alina’nın adresi olun.',
  dsWhyH: 'Bayi olunca ne değişir?', dsHowH: 'Dört adımda ağın içinde.', apH: 'Bayilik başvurusu', apRole: 'Başvuru türü', apCity: 'Şehir / bölge', apNote: 'Satış kanalınız (isteğe bağlı)', apSend: 'Başvuruyu gönder',
  apOk: n => `Teşekkürler, ${n}. Bu bir konsept: gerçek sitede başvurunuz ihracat ekibine iletilir.`,
  fabH: 'Mağaza değil,<br>fabrika.', fabP: 'Alina iş kıyafetini kendi tesisinde, kumaştan sevkiyata üreten bir üretici ve tedarikçidir. Kurumlara, bayilere ve markalara aracısız, doğrudan fabrikadan.',
  capH: 'Tedarikçiniz olarak', capCta1: 'Üretim teklifi alın', capCta2: 'Fabrikayı ziyaret edin',
  stdH: 'Güven,<br>belgeyle başlar.', stdP: 'Koruyucu serilerimiz Avrupa standartlarına göre test edilir ve belgelendirilir. Her etiket, bir laboratuvar raporunun özetidir. Bir belgeye dokunun, onu taşıyan seti görün.',
  certDoc: 'Belgeyi görüntüle', certSets: 'Bu belgeyi taşıyan setler',
  finName: 'İş elbisesi, koruyucu giyim ve kurumsal tekstil. Türkiye’de tasarlanır ve üretilir, dünyaya gönderilir.',
  fNote: 'EN ISO 20471 · EN ISO 11612 · IEC 61482 · CE',
});
Object.assign(T.en, {
  nFab: 'Factory', netH: 'From Türkiye<br>to the world.', nsTr: 'provinces · every corner of Türkiye', nsW: 'countries · shipping to four continents', netCta: 'Join the network', netNote: 'Network visualisation and figures are illustrative.',
  dsH: 'Built for every<br>site in the world.', dsP: 'Alina reaches the field through distributors in 46 countries and dealers in all 81 provinces of Türkiye. Become Alina’s address in your market.',
  dsWhyH: 'What changes when you join?', dsHowH: 'Four steps into the network.', apH: 'Distributor application', apRole: 'Application type', apCity: 'City / region', apNote: 'Your sales channel (optional)', apSend: 'Send application',
  apOk: n => `Thank you, ${n}. This is a concept: on the live site your application goes to the export team.`,
  fabH: 'Not a shop.<br>A factory.', fabP: 'Alina is a manufacturer and supplier that makes workwear in its own facility, from fabric to dispatch. For companies, distributors and brands: direct from the factory, no middlemen.',
  capH: 'As your supplier', capCta1: 'Get a production quote', capCta2: 'Visit the factory',
  stdH: 'Trust starts<br>with a certificate.', stdP: 'Our protective lines are tested and certified to European standards. Every label is the summary of a laboratory report. Tap a certificate to see the set that carries it.',
  certDoc: 'View certificate', certSets: 'Sets carrying this certificate',
  finName: 'Workwear, protective clothing and corporate textiles. Designed and made in Türkiye, shipped worldwide.',
  fNote: 'EN ISO 20471 · EN ISO 11612 · IEC 61482 · CE',
});

/* ---------- 1 · the network: Türkiye's 81 provinces, then the world ---------- */
const TRC = [['İstanbul',41.01,28.98,1],['Ankara',39.93,32.86,1],['İzmir',38.42,27.14,1],['Bursa',40.19,29.06,1],['Antalya',36.89,30.71,1],['Konya',37.87,32.48,1],['Adana',37.0,35.32,1],['Gaziantep',37.07,37.38,1],['Kayseri',38.73,35.49],['Samsun',41.29,36.33,1],['Trabzon',41.0,39.72,1],['Erzurum',39.9,41.27,1],['Diyarbakır',37.91,40.24,1],['Van',38.5,43.38,1],['Kocaeli',40.77,29.92],['Tekirdağ',40.98,27.51],['Edirne',41.68,26.56],['Kırklareli',41.73,27.22],['Çanakkale',40.15,26.41],['Balıkesir',39.65,27.88],['Manisa',38.61,27.43],['Aydın',37.85,27.85],['Muğla',37.22,28.36],['Denizli',37.78,29.09],['Uşak',38.68,29.41],['Kütahya',39.42,29.98],['Bilecik',40.14,29.98],['Sakarya',40.78,30.4],['Yalova',40.65,29.27],['Düzce',40.84,31.16],['Bolu',40.74,31.61],['Zonguldak',41.45,31.79],['Bartın',41.64,32.34],['Karabük',41.2,32.62],['Kastamonu',41.38,33.78],['Sinop',42.03,35.15],['Çankırı',40.6,33.62],['Çorum',40.55,34.95],['Amasya',40.65,35.83],['Tokat',40.31,36.55],['Ordu',40.98,37.88],['Giresun',40.91,38.39],['Rize',41.02,40.52],['Artvin',41.18,41.82],['Ardahan',41.11,42.7],['Kars',40.6,43.1],['Iğdır',39.92,44.04],['Ağrı',39.72,43.05],['Gümüşhane',40.46,39.48],['Bayburt',40.26,40.23],['Erzincan',39.75,39.49],['Sivas',39.75,37.02],['Yozgat',39.82,34.81],['Kırıkkale',39.85,33.51],['Kırşehir',39.15,34.16],['Nevşehir',38.62,34.71],['Aksaray',38.37,34.03],['Niğde',37.97,34.68],['Karaman',37.18,33.22],['Mersin',36.8,34.64],['Osmaniye',37.07,36.25],['Hatay',36.2,36.16],['Kilis',36.72,37.12],['Kahramanmaraş',37.58,36.94],['Malatya',38.35,38.31],['Adıyaman',37.76,38.28],['Şanlıurfa',37.16,38.79],['Mardin',37.31,40.74],['Batman',37.88,41.13],['Siirt',37.93,41.94],['Şırnak',37.52,42.46],['Hakkari',37.58,43.74],['Bitlis',38.4,42.11],['Muş',38.75,41.5],['Bingöl',38.88,40.5],['Tunceli',39.11,39.55],['Elazığ',38.67,39.22],['Eskişehir',39.78,30.52],['Afyonkarahisar',38.76,30.54],['Isparta',37.76,30.55],['Burdur',37.72,30.29]];
const WD = [['Hamburg',53.55,9.99,'Almanya','Germany',1],['Münih',48.14,11.58,'Almanya','Germany'],['Rotterdam',51.92,4.48,'Hollanda','Netherlands',1],['Anvers',51.22,4.4,'Belçika','Belgium'],['Paris',48.86,2.35,'Fransa','France',1],['Londra',51.51,-.13,'Birleşik Krallık','United Kingdom',1],['Dublin',53.35,-6.26,'İrlanda','Ireland'],['Madrid',40.42,-3.7,'İspanya','Spain',1],['Lizbon',38.72,-9.14,'Portekiz','Portugal'],['Milano',45.46,9.19,'İtalya','Italy',1],['Viyana',48.21,16.37,'Avusturya','Austria'],['Zürih',47.37,8.54,'İsviçre','Switzerland'],['Prag',50.08,14.44,'Çekya','Czechia'],['Varşova',52.23,21.01,'Polonya','Poland',1],['Budapeşte',47.5,19.04,'Macaristan','Hungary'],['Bükreş',44.43,26.1,'Romanya','Romania'],['Sofya',42.7,23.32,'Bulgaristan','Bulgaria'],['Atina',37.98,23.73,'Yunanistan','Greece'],['Belgrad',44.79,20.45,'Sırbistan','Serbia'],['Stockholm',59.33,18.07,'İsveç','Sweden',1],['Oslo',59.91,10.75,'Norveç','Norway'],['Kopenhag',55.68,12.57,'Danimarka','Denmark'],['Helsinki',60.17,24.94,'Finlandiya','Finland'],['Tiflis',41.72,44.79,'Gürcistan','Georgia'],['Bakü',40.41,49.87,'Azerbaycan','Azerbaijan',1],['Almatı',43.24,76.95,'Kazakistan','Kazakhstan',1],['Taşkent',41.3,69.24,'Özbekistan','Uzbekistan'],['Dubai',25.2,55.27,'BAE','UAE',1],['Riyad',24.71,46.68,'Suudi Arabistan','Saudi Arabia',1],['Doha',25.29,51.53,'Katar','Qatar'],['Kuveyt',29.38,47.99,'Kuveyt','Kuwait'],['Erbil',36.19,44.01,'Irak','Iraq'],['Kahire',30.04,31.24,'Mısır','Egypt',1],['Kazablanka',33.57,-7.59,'Fas','Morocco',1],['Cezayir',36.75,3.06,'Cezayir','Algeria'],['Tunus',36.81,10.18,'Tunus','Tunisia'],['Lagos',6.52,3.38,'Nijerya','Nigeria',1],['Nairobi',-1.29,36.82,'Kenya','Kenya',1],['Johannesburg',-26.2,28.05,'Güney Afrika','South Africa',1],['New York',40.71,-74.0,'ABD','USA',1],['Houston',29.76,-95.37,'ABD','USA'],['Toronto',43.65,-79.38,'Kanada','Canada',1],['Meksiko',19.43,-99.13,'Meksika','Mexico',1],['São Paulo',-23.55,-46.63,'Brezilya','Brazil',1],['Mumbai',19.08,72.88,'Hindistan','India',1],['Singapur',1.35,103.82,'Singapur','Singapore',1],['Sidney',-33.87,151.21,'Avustralya','Australia',1],['Tokyo',35.68,139.69,'Japonya','Japan',1]];
const HUB = TRC.find(c => c[0] === 'Konya'); // Alina's HQ and factory
const dkm = (a, b) => Math.hypot(a[1] - b[1], (a[2] - b[2]) * Math.cos(39 * Math.PI / 180));
TRC.forEach(c => { c.d = dkm(HUB, c); }); const TRo = [...TRC].sort((a, b) => a.d - b.d);
WD.forEach(c => { c.d = dkm(HUB, c); }); const WDo = [...WD].sort((a, b) => a.d - b.d);
const NCOUNTRY = new Set(WD.map(w => w[4])).size;
const netEl = $('#ag'), netCv = $('#netMap'), nctx = netCv.getContext('2d');
let LAND = null, netP = -1;
const LW = 2880, LH = 1440;
(async () => {
  const img = new Image(); img.src = 'assets/vendor/land.png?v=2'; await img.decode();
  const c = document.createElement('canvas'); c.width = LW; c.height = LH;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, LW, LH).data; LAND = new Uint8Array(LW * LH);
  for (let i = 0; i < LAND.length; i++) LAND[i] = d[i * 4];
  netP = -1; kick();
})();
function sizeNet() {
  const dpr = Math.min(2, devicePixelRatio || 1), w = netCv.clientWidth, h = netCv.clientHeight;
  netCv.width = Math.round(w * dpr); netCv.height = Math.round(h * dpr); nctx.setTransform(dpr, 0, 0, dpr, 0, 0); netP = -1;
}
function drawNet(p) {
  const W = netCv.clientWidth, H = netCv.clientHeight, mob = W < 900, ctx = nctx;
  ctx.clearRect(0, 0, W, H);
  const cityP = seg(p, .05, .32), e = eio3(seg(p, .34, .6)), arcP = seg(p, .5, .93);
  const TV = { lon: 35.2, lat: 38.9, span: 20.5, cx: mob ? .5 : .63, cy: mob ? .6 : .5, w: mob ? 1.02 : .6 };
  const WV = { lon: mob ? 32 : 12, lat: mob ? 30 : 20, span: mob ? 150 : 310, cx: mob ? .5 : .6, cy: mob ? .62 : .54, w: 1 };
  const zT = W * TV.w / TV.span, zW = W * WV.w / WV.span, z = Math.exp(lerp(Math.log(zT), Math.log(zW), e));
  const lon0 = lerp(TV.lon, WV.lon, e), lat0 = lerp(TV.lat, WV.lat, e), cx = W * lerp(TV.cx, WV.cx, e), cy = H * lerp(TV.cy, WV.cy, e), kx = lerp(.8, .86, e);
  const P = (lat, lon) => [cx + (lon - lon0) * z * kx, cy - (lat - lat0) * z];
  /* faint graticule */
  ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let lo = -180; lo <= 180; lo += 15) { const [x] = P(0, lo); if (x > -2 && x < W + 2) { ctx.moveTo(x, 0); ctx.lineTo(x, H); } }
  for (let la = -75; la <= 75; la += 15) { const [, y] = P(la, 0); if (y > -2 && y < H + 2) { ctx.moveTo(0, y); ctx.lineTo(W, y); } }
  ctx.stroke();
  /* the land, as a dot matrix */
  if (LAND) {
    const s = mob ? 5 : 6, r = mob ? 1.5 : 1.7, paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    for (let y = s / 2; y < H; y += s) {
      const lat = lat0 - (y - cy) / z; if (lat > 84 || lat < -60) continue;
      const iy = Math.floor((90 - lat) / 180 * LH) * LW;
      for (let x = s / 2; x < W; x += s) {
        let lon = lon0 + (x - cx) / (z * kx); lon = ((lon + 180) % 360 + 360) % 360 - 180;
        const v = LAND[iy + Math.floor((lon + 180) / 360 * LW)];
        if (v) paths[v].rect(x - r / 2, y - r / 2, r, r);
      }
    }
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill(paths[1]);
    ctx.fillStyle = `rgba(255,255,255,${.12 + .3 * arcP})`; ctx.fill(paths[2]);
    ctx.fillStyle = `rgba(255,122,48,${.32 + .25 * cityP})`; ctx.fill(paths[3]);
  }
  /* provinces light up in a wave from the hub */
  const shown = Math.round(cityP * TRo.length), cr = lerp(mob ? 2.6 : 3.2, 1.1, e);
  ctx.fillStyle = '#fff';
  for (let k = 0; k < shown; k++) { const c = TRo[k], [x, y] = P(c[1], c[2]); ctx.beginPath(); ctx.arc(x, y, cr, 0, 7); ctx.fill(); }
  const la = (1 - e * 2.4) * Math.min(1, cityP * 3);
  if (la > 0 && !mob) {
    ctx.font = '600 11px "JetBrains Mono",monospace'; ctx.fillStyle = `rgba(255,255,255,${.78 * la})`;
    for (let k = 0; k < shown; k++) { const c = TRo[k]; if (!c[3]) continue; const [x, y] = P(c[1], c[2]); ctx.fillText(c[0].toLocaleUpperCase('tr'), x + 7, y + 4); }
  }
  /* the hub */
  const [hx, hy] = P(HUB[1], HUB[2]);
  ctx.strokeStyle = '#ff7a30'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 7 + 3 * e, 0, 7); ctx.stroke();
  ctx.fillStyle = '#ff7a30'; ctx.beginPath(); ctx.arc(hx, hy, 3, 0, 7); ctx.fill();
  /* routes, stitched outward */
  let live = null; const n = WDo.length;
  ctx.setLineDash([4, 4]); ctx.lineWidth = 1.3;
  WDo.forEach((w, j) => {
    const s0 = j / n * .68, t = seg(arcP, s0, s0 + .32); if (t <= 0) return;
    const [bx, by] = P(w[1], w[2]), mx = (hx + bx) / 2, my = (hy + by) / 2, dx = bx - hx, dy = by - hy, L = Math.hypot(dx, dy);
    let nx = -dy / L, ny = dx / L; if (ny > 0) { nx = -nx; ny = -ny; }
    const qx = mx + nx * L * .22, qy = my + ny * L * .22, te = 1 - (1 - t) ** 2;
    ctx.strokeStyle = 'rgba(255,150,90,.85)'; ctx.beginPath(); ctx.moveTo(hx, hy);
    for (let i = 1; i <= 36; i++) { const u = te * i / 36, a = (1 - u) ** 2, b = 2 * (1 - u) * u, c = u * u; ctx.lineTo(a * hx + b * qx + c * bx, a * hy + b * qy + c * by); }
    ctx.stroke();
    if (t < 1) live = w;
    else {
      ctx.setLineDash([]); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx, by, 2.4, 0, 7); ctx.fill();
      if (w[5] && (!mob || j % 3 === 0)) { ctx.font = '600 10.5px "JetBrains Mono",monospace'; ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.fillText(w[0].toLocaleUpperCase(lang === 'en' ? 'en' : 'tr'), bx + 6, by - 6); }
      ctx.setLineDash([4, 4]);
    }
  });
  ctx.setLineDash([]);
  /* copy */
  $('#nsTrN').textContent = shown; $('#nsW').classList.toggle('on', arcP > 0); $('#nsTr').classList.toggle('on', cityP > 0);
  $('#nsWN').textContent = Math.round(seg(arcP, 0, .92) * NCOUNTRY);
  const L = lang === 'en' ? 4 : 3, HUBN = 'KONYA';
  $('#netLine').textContent = live ? `${HUBN} → ${live[0].toLocaleUpperCase(lang)} · ${live[L].toLocaleUpperCase(lang)}` :
    arcP >= 1 ? (lang === 'en' ? `${NCOUNTRY} COUNTRIES · ${TRC.length} PROVINCES · ONE FACTORY` : `${NCOUNTRY} ÜLKE · ${TRC.length} İL · TEK FABRİKA`) :
    shown ? `TÜRKİYE · ${TRo[Math.max(0, shown - 1)][0].toLocaleUpperCase('tr')}` : '';
}

/* ---------- 2 · distributors ---------- */
const DSTATS = [['46', ['ülkede distribütör', 'countries with distributors']], ['320+', ['bayi ve satış noktası', 'dealers and points of sale']], ['81', ['ilde teslimat', 'provinces served in Türkiye']], ['48', ['saatte stoktan sevk', 'hours to dispatch from stock']]];
/* the box a new distributor opens on day one: every object in it stands for something the network gives you */
const PERKS = [
  { x: 0.8, y: 0.36, h: ['Kuruma özel renk ve kumaş', 'Custom colour and fabric'], d: ['Kartelada gördüğünüz her renk, müşteriniz için üretilebilir.', 'Every colour in the swatch book can be made for your customer.'] },
  { x: 0.25, y: 0.3, h: ['Stoktan 48 saatte sevk', 'Dispatch from stock in 48 hours'], d: ['Çok satanlar fabrikanın deposunda; siparişiniz iki günde yolda.', 'Bestsellers wait in the factory store; your order is on the road in two days.'] },
  { x: 0.53, y: 0.62, h: ['Özel etiket ve logo', 'Private label and logo'], d: ['Kendi markanızla ya da ortak etiketle; nakış ve baskı aynı hatta.', 'Your own brand or a co-brand, embroidered or printed on the same line.'] },
  { x: 0.36, y: 0.6, h: ['Belgeli koruma', 'Certified protection'], d: ['Her pazar için CE belgeleri, test raporları ve teknik föyler.', 'CE certificates, test reports and technical sheets for every market.'] },
  { x: 0.17, y: 0.72, h: ['Satış kiti ve eğitim', 'Sales kit and training'], d: ['Katalog, görseller, numune seti ve ürün eğitimi.', 'Catalogue, imagery, sample set and product training.'] },
  { x: 0.81, y: 0.76, h: ['Bölge ve fabrika fiyatı', 'Territory and factory pricing'], d: ['Bölgenizde tek adres sizsiniz; fiyat listesi aracısız, fabrikadan.', 'You are the one address in your territory, priced straight from the factory.'] },
];
const PATH = [
  [['1. gün', 'Day 1'], ['Başvuru', 'Apply'], ['İki dakikalık form: pazarınızı ve satış kanallarınızı anlatın.', 'A two-minute form: tell us about your market and channels.']],
  [['1. hafta', 'Week 1'], ['Tanışma', 'Meet'], ['İhracat ekibiyle görüntülü görüşme ya da fabrikada buluşma.', 'A video call with the export team, or a visit to the factory.']],
  [['2. hafta', 'Week 2'], ['Bölge ve koşullar', 'Territory and terms'], ['Fiyat listesi, bölgeniz, ilk sipariş ve teslim şartları.', 'Price list, your territory, first order and delivery terms.']],
  [['3. hafta', 'Week 3'], ['İlk sevkiyat', 'First shipment'], ['Kutunuz ve açılış stoğunuz fabrikadan yola çıkar.', 'Your box and opening stock leave the factory.']],
];
const ROLES = [['Distribütör', 'Distributor'], ['Bayi / mağaza', 'Dealer / store'], ['İhracat alıcısı', 'Export buyer'], ['Kurumsal tedarik', 'Corporate procurement']];
Object.assign(T.tr, { kitH: 'Kutuyu açtığınız gün.', kitP: 'Bayi olduğunuz hafta fabrikadan size bir kutu yola çıkar. İçindeki her şey, ağın size sağladığı bir şeydir.', dsHowH: 'Başvurudan ilk sevkiyata, dört durak.', joinH: 'Haritadaki bir<br>sonraki nokta<br>siz olun.' });
Object.assign(T.en, { kitH: 'The day you open the box.', kitP: 'The week you join, a box leaves the factory for you. Everything in it stands for something the network gives you.', dsHowH: 'From application to first shipment, four stops.', joinH: 'Be the next<br>point on<br>the map.' });
$('#apply').addEventListener('submit', e => {
  e.preventDefault(); const f = $('#aFirma'), m = $('#aMail'), note = $('#aNote');
  const okCo = !!f.value.trim(), okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
  f.toggleAttribute('aria-invalid', !okCo); m.toggleAttribute('aria-invalid', okCo && !okMail);
  if (!okCo) { note.className = 'q-note err'; note.textContent = t('qErrCo'); f.focus(); return; }
  if (!okMail) { note.className = 'q-note err'; note.textContent = t('qErrMail'); m.focus(); return; }
  note.className = 'q-note ok'; note.textContent = t('apOk')(f.value.trim());
});

/* ---------- 3 · the factory: six stations on one line ---------- */
const MSTATS = [['18.000 m²', ['kapalı üretim alanı', 'covered production floor']], ['420', ['dikiş makinesi', 'sewing machines']], ['2,4 M', ['parça / yıl', 'pieces a year']], ['7 gün', ['içinde numune', 'sample turnaround']]];
const MSTEPS = [
  ['p1-fabric', ['Kumaş', 'Fabric'], ['Her rulo test raporuyla gelir, partisi kaydedilir. Dokuyu önce elle kontrol ederiz.', 'Every roll arrives with its test report and batch number. We check the weave by hand first.']],
  ['p2-cutting', ['Kesim', 'Cutting'], ['Kat kat serilen kumaş, kalıp çizgisinden kesilir. Her beden aynı kalıptan çıkar.', 'Layered fabric is cut along the marker line. Every size comes from the same pattern.']],
  ['p3-sewing', ['Dikim', 'Sewing'], ['Çift dikiş, sağlam bir iş kıyafetinin imzasıdır. Her istasyon tek bir işin ustasıdır.', 'A double seam is the signature of workwear that lasts. Each station masters one job.']],
  ['p4-tape', ['Reflektör bant', 'Reflective tape'], ['Retroreflektif bant ısıyla kaynatılır; yerleşimi standardın çizdiği yerdedir.', 'Retroreflective tape is heat-bonded exactly where the standard places it.']],
  ['p5-qc', ['Kontrol', 'Inspection'], ['Her partiden numune ölçülür. Dikiş payı tutmuyorsa parti çıkmaz.', 'Samples from every batch are measured. If the seam allowance is off, the batch stays.']],
  ['p6-dispatch', ['Sevkiyat', 'Dispatch'], ['Bedene ve kişiye göre paketlenir; belgeleriyle birlikte 81 ile ve dünyaya.', 'Packed by size and person, with its paperwork, for 81 provinces and the world.']],
];
const CAPS = [['Fason ve özel etiket üretim', 'Contract and private-label production'], ['Kuruma özel renk, kumaş ve kalıp', 'Custom colour, fabric and pattern'], ['Logo nakış ve baskı', 'Logo embroidery and print'], ['Çerçeve anlaşma ve toplu sipariş', 'Framework agreements and bulk orders'], ['Numune ve onay süreci', 'Sampling and approval'], ['İhracat belgeleri ve lojistik', 'Export documents and logistics']];
function renderFab(L) {
  $('#mfgStats').innerHTML = MSTATS.map(([n, l]) => `<div class="rv"><dt>${n}</dt><dd>${l[L]}</dd></div>`).join('');
  $('#mfgSteps').innerHTML = MSTEPS.map(([f, h, d], k) => `<li class="ls" style="--c:${k % 3}"><small class="ls-no rv" style="--i:${k % 3}"><span>${pad(k + 1)}</span><span>/ ${pad(MSTEPS.length)}</span></small><figure class="rv-clip" style="--i:${k % 3}"><img src="assets/fab/${f}.jpg?v=2" alt="${h[L]}" loading="lazy"></figure><div class="ls-meta rv" style="--i:${k % 3}"><b>${h[L]}</b><p>${d[L]}</p></div></li>`).join('');
  $('#capList').innerHTML = CAPS.map((c, k) => `<li class="rv" style="--i:${k % 3}"><i>${pad(k + 1)}</i>${c[L]}</li>`).join('');
}
/* ---------- 4 · certificates ---------- */
const SHIELD = 'M50 4 92 17v40c0 27-17 45-42 55C25 102 8 84 8 57V17Z';
const PICTO = {
  hv: '<path d="M33 33l12-6h10l12 6 7 26-9 3-1 29H36l-1-29-9-3z" class="pl"/><path d="M36 58h28M36 70h28" class="pt"/>',
  fl: '<path d="M50 26c9 15 21 22 15 43-3 12-10 19-15 19-9 0-17-8-15-21 2-11 10-13 8-26 9 7 11 13 9 20 7-7 5-21-2-35z" class="pl"/>',
  ar: '<path d="M57 25 38 61h13l-9 30 24-41H53l9-25z" class="pl"/><path d="M28 50a24 24 0 0 1 8-16M72 50a24 24 0 0 0-8-16" class="pt2"/>',
  ce: '<text x="50" y="74" text-anchor="middle" class="px">III</text>',
};
const CERTS = [
  { c: ['EN ISO', '20471'], ico: 'hv', t: ['Yüksek görünürlük', 'High visibility'], d: ['Floresan kumaş ve retroreflektif bant miktarına göre üç sınıf. Trafikte ve şantiyede sürücünün sizi görmesi için.', 'Three classes by the amount of fluorescent fabric and retroreflective tape, so drivers see you in traffic and on site.'], s: [0, 3] },
  { c: ['EN ISO', '11612'], ico: 'fl', t: ['Isı ve alev', 'Heat and flame'], d: ['Alevle temas, konvektif ve radyan ısıya karşı test edilir. Kaynak, döküm ve enerji sahaları için.', 'Tested against flame contact, convective and radiant heat. For welding, foundry and energy sites.'], s: [1] },
  { c: ['IEC', '61482-2'], ico: 'ar', t: ['Elektrik arkı', 'Electric arc'], d: ['Ark parlamasının termal etkisine karşı sınıflandırılır. Pano ve trafo bakım ekipleri için.', 'Classified against the thermal effect of an arc flash. For switchgear and substation crews.'], s: [1] },
  { c: ['CE', 'Kat. III'], ico: 'ce', t: ['En yüksek risk sınıfı', 'Highest risk category'], d: ['Ölümcül riske karşı koruyan KKD, onaylanmış kuruluşça denetlenir. Maxima FR serisi bu kategoride.', 'PPE against fatal risk is audited by a notified body. The Maxima FR line is in this category.'], s: [1] },
];
/* ---------- the partner programme as a datasheet: what you get, and what it consists of ---------- */
Object.assign(T.tr, { kitH: 'Bayilikle<br>birlikte gelenler.', kitP: 'Bir bayiye ürün vermekle yetinmiyoruz. Renkten belgeye, stoktan bölgeye kadar işinizi büyütecek her şey programın içinde.', });
Object.assign(T.en, { kitH: 'What comes with<br>the partnership.', kitP: 'We do more than supply a distributor. From colour to certification, stock to territory, everything that grows your business is part of the programme.', });
const SPEC = [ // what each benefit actually consists of, set as datasheet tags
  [['Kartela renkleri', 'Özel renk', 'Özel kumaş'], ['Swatch-book colours', 'Custom colour', 'Custom fabric']],
  [['Stok ürünler', '48 saatte sevk'], ['Stock items', 'Dispatched in 48 h']],
  [['Özel etiket', 'Ortak etiket', 'Nakış', 'Baskı'], ['Private label', 'Co-branding', 'Embroidery', 'Print']],
  [['EN ISO 20471', 'EN ISO 11612', 'IEC 61482-2', 'CE Kat. III'], ['EN ISO 20471', 'EN ISO 11612', 'IEC 61482-2', 'CE Cat. III']],
  [['Katalog', 'Ürün görselleri', 'Numune seti', 'Eğitim'], ['Catalogue', 'Product imagery', 'Sample set', 'Training']],
  [['Bölge güvencesi', 'Fabrika fiyat listesi'], ['Territory protection', 'Factory price list']],
];
function renderDist(L) {
  $('#distStats').innerHTML = DSTATS.map(([n, l]) => `<div class="rv"><dt>${n}</dt><dd>${l[L]}</dd></div>`).join('');
  $('#perks').innerHTML = PERKS.map((p, k) => `<li class="sp rv" style="--i:${k % 3}"><i>${pad(k + 1)}</i><b>${p.h[L]}</b><p>${p.d[L]}</p><ul>${SPEC[k][L].map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('');
  $('#path').innerHTML = PATH.map(([w, h, d], k) => `<li class="rv" style="--i:${k}"><small>${w[L]}</small><b>${h[L]}</b><span>${d[L]}</span></li>`).join('');
  const r = $('#aRole'), rv = r.selectedIndex; r.innerHTML = ROLES.map(x => `<option>${x[L]}</option>`).join(''); r.selectedIndex = Math.max(0, rv);
  const u = $('#aUlke'), uv = u.selectedIndex;
  const names = [...new Set(['Türkiye', ...WD.map(w => w[L ? 4 : 3]).sort((a, b) => a.localeCompare(b, lang)), lang === 'en' ? 'Other' : 'Diğer'])];
  u.innerHTML = names.map(c => `<option>${c}</option>`).join(''); u.selectedIndex = Math.max(0, uv);
}

CERTS.forEach(c => { c.s = c.s.map(ix); });
function renderCerts(L) {
  $('#stds').innerHTML = CERTS.map((x, k) => `<li class="cert rv" style="--i:${k}"><article class="c-${x.ico}">
    <svg class="cert-ico" viewBox="0 0 100 116" aria-hidden="true"><path d="${SHIELD}" class="ps"/>${PICTO[x.ico]}</svg>
    <code>${x.c[0]}<b>${x.c[1]}</b></code>
    <h3>${x.t[L]}</h3><p>${x.d[L]}</p>
    <div class="cert-sets"><small>${t('certSets')}</small>${x.s.map(i => `<button data-i="${i}"><img src="${SETS[i].fig}" alt="">${LS(i).name}</button>`).join('')}</div>
    <a class="cert-doc" href="https://www.alina.com.tr/" target="_blank" rel="noopener">${t('certDoc')} <svg class="ico"><use href="#i-ne"/></svg></a>
    <span class="sheen" aria-hidden="true"></span></article></li>`).join('');
}
$('#stds').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) showSet(+b.dataset.i); });

/* ---------- 5 · the sign-off: five people stepping out of five letters ---------- */
const FIN = [0, 1, 3, 5, 2].map(ix);
const finMark = $('#finMark');
/* the L is a woman engineer from the same substation (footer only; the hero set keeps its own model) */
let FIN_L = null; try { FIN_L = await (await fetch('assets/fin/l.json?v=1')).json(); } catch {}
const FS = k => (k === 1 && FIN_L) ? FIN_L : SETS[FIN[k]];
finMark.innerHTML = 'ALINA'.split('').map((ch, k) => `<div class="fl" style="--i:${k}"><span class="fl-g">${ch}</span><img class="fl-p" src="${FS(k).fig}" alt=""><span class="fl-s">${ch}</span></div>`).join('');
function layoutFin() {
  fitFinMark();
  [...finMark.children].forEach((fl, k) => {
    /* the crew at full height in front of their letters, feet on the baseline; each letter shows that person's own scene,
       and a hairline outline on top keeps every letter readable where someone stands across it */
    const s = FS(k), g = fl.querySelector('.fl-g'), im = fl.querySelector('.fl-p'), gw = g.offsetWidth, gh = g.offsetHeight; if (!gh) return;
    const [iw, ih] = s.size, b = s.box, ph = gh * 1.55, ws = ph / (b.h * ih), pw = b.w * iw * ws;
    const left = gw / 2 - pw / 2, top = gh * .99 - ph;
    Object.assign(im.style, { width: pw + 'px', height: ph + 'px', left: left + 'px', top: top + 'px' });
    Object.assign(g.style, { backgroundImage: `url(${s.world})`, backgroundSize: `${iw * ws}px ${ih * ws}px`, backgroundPosition: `${left - b.x * iw * ws}px ${top - b.y * ih * ws}px` });
  });
}
new IntersectionObserver(es => { if (es[0].isIntersecting) { finMark.classList.add('in'); } }, { threshold: .25 }).observe(finMark);

/* ---------- 6 · twenty-four hours (unchanged idea) ---------- */
const DAY = [[3, '02:30'], [6, '04:10'], [0, '06:40'], [2, '11:20'], [1, '18:10'], [4, '20:30'], [5, '23:45']].map(([i, tm]) => [ix(i), tm]);
const mins = s => +s.slice(0, 2) * 60 + +s.slice(3);
const dayEl = $('#gun'), dayTrack = $('#dayTrack'), clk = $('#clk'), dayDot = $('#dayDot');
function renderDay() {
  dayTrack.innerHTML = DAY.map(([i, tm], k) => { const s = LS(i), b = SETS[i].box;
    return `<li class="dcard" data-k="${k}"><img src="${SETS[i].world}" alt="" loading="lazy" style="object-position:${Math.round((b.x + b.w / 2) * 100)}% 40%">
      <div class="dc-top"><b>${tm}</b><span>${s.env}</span></div>
      <div class="dc-bot"><h3>${s.name}</h3><p>${s.line}</p><button class="dc-go" data-i="${i}">${t('view')} <svg class="ico"><use href="#i-ne"/></svg></button></div></li>`; }).join('');
  $('#dayBar').querySelectorAll('b').forEach(x => x.remove());
  DAY.forEach(([, tm]) => { const m = document.createElement('b'); m.style.left = mins(tm) / 14.4 + '%'; $('#dayBar').append(m); });
  sizeDay();
}
dayTrack.addEventListener('click', e => { const b = e.target.closest('.dc-go'); if (b) showSet(+b.dataset.i); });
let dayShift = 0;
function sizeDay() {
  if (reduce) { dayEl.classList.add('static'); return; }
  dayShift = Math.max(0, dayTrack.scrollWidth - innerWidth);
  dayEl.style.height = (innerHeight + dayShift) + 'px';
}

function renderMoments() { const L = li(lang); renderColors(L); renderDist(L); renderFab(L); renderCerts(L); renderDay(); layoutFin(); netP = -1; kick(); }

/* ---------- native Turkish: written as a Turkish brand would say it, not translated ---------- */
Object.assign(T.tr, {
  sub: 'Her işin kendi sahası var. Yedi saha, yedi set.', cta: 'Koleksiyonu inceleyin',
  team: 'Ekibiniz için', teamSub: 'Kişi sayısını girin; adet arttıkça set fiyatı düşer.', add: 'Seti sepete ekle',
  sizeNote: 'Bedenleri sepette her parça için ayrı seçersiniz.', inBag: 'parça sepete eklendi',
  p1: 'Kendi fabrikamızda', p1s: 'Türkiye’de kesip kendimiz dikiyoruz', p2: 'Stoktan hızlı teslim', p2s: 'Stoktaki ürünler hemen kargoda', p3: 'Kurumunuza özel', p3s: 'Renk, beden ve logo isteğinize göre',
  catH: 'İşin neyse,<br>kıyafeti burada.', catP: 'Alev almaz kıyafetten reflektörlü ürünlere, mutfaktan güvenliğe kadar bütün serilerimiz.',
  railH: 'Setlerdeki ürünler',
  dayH: 'Saat kaç<br>olursa olsun.', dayP: 'Gece yarısı yolda, şafakta şantiyede, akşam mutfakta. Alina giyenler günün her saatinde iş başında.',
  cwH: 'Serinin en<br>iddialıları.', cwP: '5’i 1 arada sistemler, alev almaz katmanlar, laboratuvarda test edilen kumaşlar. En zorlu sahalar için tasarladığımız parçalar.', cwKind: ['5’i 1 arada parka', 'Alev almaz ceket', 'Softshell mont', 'Alev almaz yelek', 'İş ceketi', 'Softshell kaban'],
  netH: 'Türkiye’den<br>dünyaya.', nsTr: 'ilde satış ve teslimat', nsW: 'ülkeye ihracat', netCta: 'Bayimiz olun', netNote: 'Harita ve rakamlar temsilidir.',
  dsH: 'Dünyanın her<br>şantiyesi için.', dsP: 'Bugün 46 ülkede distribütörümüz, Türkiye’nin 81 ilinde bayimiz var. Kendi bölgenizde Alina’yı siz temsil edin.',
  dsHowH: 'Başvurudan ilk sevkiyata dört adım.', joinH: 'Haritadaki yeni<br>nokta <em>siz</em> olun.',
  apOk: n => `Teşekkürler, ${n}. Bu bir tasarım konsepti; gerçek sitede başvurunuz ihracat ekibimize ulaşır.`,
  corpP: '10 kişilik ekipten 1.000 kişilik kadroya kadar: bedenden logoya, kurumunuza özel teklif.',
  st1: 'Setinizi seçin', st1p: 'Sektörünüze uygun bir set ya da tek tek ürünler.', st2: 'Logonuzu ekleyin', st2p: 'Nakış ya da baskı; yaka, göğüs veya sırt.', st3: 'Teslim alın', st3p: 'Her şey beden beden paketlenir, kişi adına etiketlenir.',
  qH: 'Teklif alın', qConsent: 'Bilgileriniz yalnızca teklif hazırlamak için kullanılır.', qMixed: 'Karma / henüz karar vermedim',
  qErrCo: 'Teklif hazırlayabilmemiz için firma adını yazın.', qOk: n => `Teşekkürler, ${n}. Bu bir tasarım konsepti; gerçek sitede talebiniz satış ekibimize ulaşır.`,
  fabP: 'Alina bir üretici. İş kıyafetlerimizi kumaştan sevkiyata kadar kendi tesisimizde üretiyor; kurumlara, bayilere ve markalara aracısız, doğrudan fabrikadan tedarik ediyoruz.',
  capCta2: 'Fabrikamızı ziyaret edin',
  stdP: 'Koruyucu serilerimiz Avrupa standartlarına göre test edilip belgelendirilir. Her etiket, bir laboratuvar raporunun özetidir. Bir belgeye tıklayın, o belgeye sahip seti görün.',
  certSets: 'Bu belgeye sahip setler',
  finName: 'İş elbisesi, koruyucu giyim ve kurumsal tekstil. Türkiye’de tasarlanır ve üretilir, dünyaya gönderilir.',
  fTel: 'Sipariş, teklif ve destek hattı',
});
Object.assign(T.en, {
  cwH: 'Our flagship<br>pieces.', cwP: '5-in-1 systems, flame-resistant layers, lab-tested fabrics. The pieces we design for the hardest sites.', cwKind: ['5-in-1 parka', 'Flame-resistant jacket', 'Softshell jacket', 'Flame-resistant vest', 'Work jacket', 'Softshell coat'],
  joinH: 'Be the next<br>point on <em>the map</em>.', nsTr: 'provinces served in Türkiye', nsW: 'countries we export to', netCta: 'Become a distributor', netNote: 'Map and figures are illustrative.',
});
const trSet = (arr, key, vals) => vals.forEach((v, k) => { if (v) arr[k][key][0] = v; });
trSet(PERKS, 'h', ['Kurumunuza özel renk ve kumaş', 'Stoktan 48 saatte sevkiyat', 'Özel etiket ve logo', 'Belgeli koruma', 'Satış kiti ve eğitim', 'Bölge güvencesi ve fabrika fiyatı']);
trSet(PERKS, 'd', ['Kartelada gördüğünüz her rengi müşteriniz için üretebiliriz.', 'Çok satan ürünler depomuzda hazır; siparişiniz iki gün içinde yola çıkar.', 'Kendi markanızla ya da ortak etiketle üretim; nakış ve baskı aynı hatta yapılır.', 'Her pazar için CE belgeleri, test raporları ve teknik föyler.', 'Katalog, ürün görselleri, numune seti ve ürün eğitimi.', 'Bölgenizde tek yetkili bayi siz olursunuz; fiyatlar doğrudan fabrikadan.']);
[['Başvuru', 'İki dakikalık formla pazarınızı ve satış kanallarınızı anlatın.'], ['Tanışma', 'İhracat ekibimizle görüntülü görüşme ya da fabrikada yüz yüze toplantı.'], ['Bölge ve koşullar', 'Fiyat listesi, bölgeniz, ilk sipariş ve teslimat şartları netleşir.'], ['İlk sevkiyat', 'Kutunuz ve açılış stoğunuz fabrikadan yola çıkar.']].forEach(([h, d], k) => { PATH[k][1][0] = h; PATH[k][2][0] = d; });
[['Kumaş', 'Her top kumaş test raporuyla gelir ve parti numarasıyla kaydedilir. Dokusunu önce elimizle kontrol ederiz.'], ['Kesim', 'Kat kat serilen kumaş pastal çizgisinden kesilir. Bütün bedenler aynı kalıptan çıkar.'], ['Dikim', 'Çift dikiş, dayanıklı iş kıyafetinin imzasıdır. Dikim bandında her makineci kendi işinin ustasıdır.'], ['Reflektör bant', 'Reflektör bant ısıyla yapıştırılır ve standardın öngördüğü yere yerleştirilir.'], ['Kontrol', 'Her partiden numune alınıp ölçülür. Dikiş payı tutmayan parti sevk edilmez.'], ['Sevkiyat', 'Ürünler beden ve kişi bazında paketlenir; belgeleriyle birlikte 81 ile ve dünyaya gönderilir.']].forEach(([h, d], k) => { MSTEPS[k][1][0] = h; MSTEPS[k][2][0] = d; });
MSTATS[2][1][0] = 'adet / yıl'; MSTATS[3][1][0] = 'içinde numune';
['Fason ve özel etiketli üretim', 'Kurumunuza özel renk, kumaş ve kalıp', 'Logo nakışı ve baskı', 'Çerçeve sözleşme ve toplu sipariş', 'Numune ve onay süreci', 'İhracat evrakı ve lojistik'].forEach((v, k) => { CAPS[k][0] = v; });
DSTATS[3][0] = '48'; DSTATS[3][1][0] = 'saatte stoktan sevk';
[['Yüksek görünürlük', 'Floresan kumaş ve reflektör bant miktarına göre üç sınıfa ayrılır. Trafikte ve şantiyede sürücülerin sizi görmesini sağlar.'], ['Isı ve alev', 'Alevle temasa, konvektif ve radyan ısıya karşı test edilir. Kaynak, döküm ve enerji sahaları için.'], ['Elektrik arkı', 'Ark parlamasının ısıl etkisine karşı sınıflandırılır. Pano ve trafo bakım ekipleri için.'], ['En yüksek risk kategorisi', 'Ölümcül riske karşı koruyan KKD’ler onaylanmış kuruluş denetiminden geçer. Maxima FR serisi bu kategoridedir.']].forEach(([h, d], k) => { CERTS[k].t[0] = h; CERTS[k].d[0] = d; });

/* ---------- colourways: real Alina products in colours the sets don't show ---------- */
const COLW = [ // the flagship pieces: the most technical, most expensive items in the catalogue
  { f: 't1', n: ['Alaska Hi-Vis 5\'i 1 Arada Parka Turuncu', 'Alaska Hi-Vis 5-in-1 Parka Orange'], k: 0, p: 7100 },
  { f: 't2', n: ['Alaska 5\'i 1 Arada Parka Lacivert', 'Alaska 5-in-1 Parka Navy'], k: 0, p: 7000 },
  { f: 't3', n: ['Maxima FR Ceket', 'Maxima FR Jacket'], k: 1, p: 4600 },
  { f: 't4', n: ['Arrowstar Softshell Mont Siyah', 'Arrowstar Softshell Jacket Black'], k: 2, p: 3500 },
  { f: 't5', n: ['Maxima FR Yelek', 'Maxima FR Vest'], k: 3, p: 3300 },
  { f: 't6', n: ['Master Ceket', 'Master Jacket'], k: 4, p: 2900 },
  { f: 't7', n: ['Tork Softshell Kaban', 'Tork Softshell Coat'], k: 5, p: 2500 },
  { f: 't8', n: ['Rubi Softshell Mont Gri', 'Rubi Softshell Jacket Grey'], k: 2, p: 2300 },
];
function renderColors(L) {
  $('#cwGrid').innerHTML = COLW.map((c, k) => `<li class="cw rv" style="--i:${k % 4};--k:${k}"><img src="assets/top/${c.f}.webp?v=1" alt="${c.n[L]}" loading="lazy"><i class="cw-edge" aria-hidden="true"></i><i class="cw-orbit" aria-hidden="true"></i>
    <div class="cw-top"><span>${t('cwKind')[c.k]}</span><span>${pad(k + 1)}</span></div>
    <div class="cw-bot"><div><b>${c.n[L]}</b><span>${tl(c.p)}</span></div><button class="add" aria-label="${c.n[L]}: ${t('addOne')}"><svg class="ico"><use href="#i-plus"/></svg></button></div></li>`).join('');
}
$('#cwGrid').addEventListener('click', e => { const b = e.target.closest('.add'); if (!b) return; addToBag(1); b.innerHTML = '<svg class="ico"><use href="#i-check"/></svg>'; setTimeout(() => { b.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg>'; }, 1400); });
/* categories pick up the colour too */
CATS[3].img = 'assets/col/c6.webp?v=1'; CATS[3].d = ['Kırmızı, saks, lacivert, gri', 'Red, royal, navy, grey'];
CATS[5] = { n: ['Tişört ve Sweatshirt', 'Polos and Sweatshirts'], d: ['Polo, bisiklet yaka; 10 renk', 'Polo, crew neck; 10 colours'], img: 'assets/col/c1.webp?v=1', u: 't-shirt' };

/* ---------- the footer wordmark grows into the space above it (two-thirds of the gap) ---------- */
function fitFinMark() { // size the letters so the tallest head sits ~36px under the legal row, on any screen height; desktop only
  const fm = finMark; fm.style.fontSize = ''; fm.style.fontStretch = ''; fm.style.paddingTop = '';
  if (innerWidth < 900) return;
  const baseEl = $('.foot .foot-base'), g0 = fm.querySelector('.fl-g'); if (!g0) return;
  const pad2 = parseFloat(getComputedStyle(fm).paddingLeft) * 2, room = fm.clientWidth - pad2;
  let size = parseFloat(getComputedStyle(fm).fontSize);
  for (let it = 0; it < 6; it++) { // converges in one step when the footer is exactly one screen tall, a few when it starts out taller
    const r = g0.getBoundingClientRect(), want = (r.bottom - baseEl.getBoundingClientRect().bottom - 36) / 1.56;
    const next = Math.max(140, size * want / r.height); if (Math.abs(next - size) < 1) break;
    size = next; fm.style.fontSize = size + 'px';
  }
  for (const st of [125, 116, 108, 100, 92, 84, 76, 68]) {
    fm.style.fontStretch = st + '%';
    const sum = [...fm.querySelectorAll('.fl-g')].reduce((a, g) => a + g.offsetWidth, 0);
    if (sum < room * .86) break;
  }
  /* very short screens hit the size floor: then the footer grows instead, with room above the letters */
  const g = g0.getBoundingClientRect(), need = baseEl.getBoundingClientRect().bottom + 36 - (g.top - .56 * g.height);
  if (need > 1) fm.style.paddingTop = (parseFloat(getComputedStyle(fm).paddingTop) + need) + 'px';
}


/* ---------- one scroll loop drives every scroll-linked moment ---------- */
let tick = 0;
function frame() {
  tick = 0; const H = innerHeight;
  const nr = netEl.getBoundingClientRect();
  if (nr.bottom > 0 && nr.top < H) {
    const p = reduce ? 1 : clamp01(-nr.top / Math.max(1, nr.height - H));
    if (Math.abs(p - netP) > .0005) { netP = p; drawNet(p); }
  }
  if (reduce) return;
  const r = dayEl.getBoundingClientRect();
  if (r.bottom > 0 && r.top < H) {
    const p = clamp01(-r.top / Math.max(1, r.height - H)), f = p * (DAY.length - 1), k = Math.min(DAY.length - 2, Math.floor(f));
    dayTrack.style.transform = `translate3d(${-p * dayShift}px,0,0)`;
    const m = mins(DAY[k][1]) + (mins(DAY[k + 1][1]) - mins(DAY[k][1])) * (f - k);
    clk.textContent = pad(Math.floor(m / 60)) + ':' + pad(Math.floor(m % 60));
    dayDot.style.left = m / 14.4 + '%';
    const now = Math.round(f); dayTrack.querySelectorAll('.dcard').forEach((c, j) => c.classList.toggle('now', j === now));
    dayEl.style.setProperty('--sky', (Math.cos((m / 1440) * 2 * Math.PI) * -.5 + .5).toFixed(3));
  }
}
const kick = () => { if (!tick) tick = requestAnimationFrame(frame); };
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', () => { sizeDay(); sizeNet(); layoutFin(); kick(); });
document.fonts?.ready.then(() => { layoutFin(); netP = -1; kick(); });
sizeNet();
if (reduce) { thReveal.style.strokeDashoffset = 0; netEl.classList.add('static'); }

/* ---------- menus, search, language ---------- */
const prodBtn = $('#prodBtn'), mega = $('#mega'), sb = $('#searchbar'), sBtn = $('#searchBtn');
function closeMenus() { mega.hidden = true; prodBtn.setAttribute('aria-expanded', 'false'); sb.hidden = true; }
prodBtn.onclick = e => { e.stopPropagation(); const o = mega.hidden; mega.hidden = !o; prodBtn.setAttribute('aria-expanded', o); };
mega.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); showSet(+a.dataset.i); });
document.addEventListener('click', e => { if (!e.target.closest('.menu')) { mega.hidden = true; prodBtn.setAttribute('aria-expanded', 'false'); } });
sBtn.onclick = () => { const o = sb.hidden; sb.hidden = !o; sBtn.setAttribute('aria-expanded', o); if (o) setTimeout(() => $('#q').focus(), 50); };
$('#searchClose').onclick = () => { sb.hidden = true; sBtn.focus(); };
sb.addEventListener('submit', e => e.preventDefault());
function setLang(l) {
  lang = l; document.documentElement.lang = l;
  $$('.lang button').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === l));
  renderAll(); requestAnimationFrame(layout);
}
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ---------- boot (+ debug: ?set=3 starts on a set, ?open=3 opens it, ?en starts in English, ?tall for captures) ---------- */
const q = new URLSearchParams(location.search);
if (q.has('tall')) { document.documentElement.classList.add('tall'); autoOn = false; }
active = q.has('set') ? +q.get('set') : q.has('open') ? +q.get('open') : 0;
if (q.has('en') || q.get('lang') === 'en' || location.hash === '#en') { lang = 'en'; document.documentElement.lang = 'en'; $$('.lang button').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === 'en')); }
load(active); load((active + 1) % N); load((active - 1 + N) % N);
showOnly(active); renderAll(); layout(); railEnds(); restartTimer();
setTimeout(() => SETS.forEach((_, i) => load(i)), 2500); // the rest load quietly once the first view is up
if (q.has('open')) setTimeout(openSet, 400);
if (q.has('tr')) { stopTimer(); autoOn = false; const n = (active + 1) % N; load(n); setTimeout(() => { SC[n].el.classList.add('on'); SC[n].el.style.zIndex = 3; render(SC[n], SC[active], 1, +q.get('tr')); }, 1500); } // debug: freeze a transition frame
if (q.has('y')) { autoOn = false; stopTimer(); setTimeout(() => { scrollTo({ top: +q.get('y'), behavior: 'instant' }); }, 1200); } // debug: start scrolled to y
if (q.has('sec')) { autoOn = false; stopTimer(); setTimeout(() => { const [id, f] = q.get('sec').split('.'); const el = document.getElementById(id); scrollTo({ top: el.offsetTop + (+('0.' + (f || 0))) * Math.max(0, el.offsetHeight - innerHeight), behavior: 'instant' }); }, 1200); } // debug: ?sec=gun.5 = halfway through #gun
