/* Shared product search: by code (SW2147, 2147, sw 2147) or by name, Turkish-aware, keyboard-driven.
   mountSearch({ form, input, list, products, lang: () => 'tr'|'en', href: p => url, all: q => url }) */
const fold = s => (s || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, ' ').trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const tl = (n, lang) => lang === 'en' ? '₺' + Math.round(n).toLocaleString('en-US') : Math.round(n).toLocaleString('tr-TR') + ' ₺';

export function rank(products, q) {
  const f = fold(q); if (!f) return [];
  const digits = f.replace(/\D/g, ''), words = f.split(' ');
  return products.map(p => {
    const code = fold(p.code).replace(/ /g, ''), name = fold(p.name), en = fold(p.en);
    let s = 0;
    if (code === f.replace(/ /g, '')) s = 100;
    else if (digits.length >= 2 && code.replace(/\D/g, '').startsWith(digits)) s = 80 - code.length;
    else if (code.includes(f.replace(/ /g, ''))) s = 60;
    if (words.every(w => name.includes(w) || en.includes(w))) s = Math.max(s, (name.startsWith(f) || en.startsWith(f) ? 50 : 35) - name.length / 100);
    return [s, p];
  }).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).map(([, p]) => p);
}

function mark(text, q) {
  const f = fold(q); if (!f) return esc(text);
  const words = f.split(' ').filter(w => w.length > 1); if (!words.length) return esc(text);
  // map folded positions back onto the original string, character by character
  const src = [...text], low = src.map(c => fold(c) || ' ');
  const hit = new Array(src.length).fill(false), flat = low.join('');
  words.forEach(w => { let i = flat.indexOf(w); while (i > -1) { for (let k = i; k < i + w.length; k++) hit[k] = true; i = flat.indexOf(w, i + w.length); } });
  let out = '', on = false;
  src.forEach((c, k) => { if (hit[k] !== on) { out += hit[k] ? '<mark>' : '</mark>'; on = hit[k]; } out += esc(c); });
  return out + (on ? '</mark>' : '');
}

export function mountSearch({ form, input, list, products, lang, href, all, max = 7 }) {
  let res = [], sel = -1;
  const L = () => lang();
  const txt = { none: { tr: 'Sonuç yok. Kodu ya da ürün adını kontrol edin.', en: 'No results. Check the code or product name.' }, all: { tr: 'Tüm sonuçları gör', en: 'See all results' } };
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-activedescendant', ''); sel = -1; };
  function draw() {
    const q = input.value.trim();
    if (!q) return close();
    res = rank(products, q);
    const name = p => L() === 'en' ? p.en : p.name;
    list.innerHTML = res.length ? res.slice(0, max).map((p, k) => `<li role="presentation"><a role="option" id="${list.id}-${k}" href="${href(p)}" aria-selected="${k === sel}">
        <img src="${p.images[0]?.img || ''}" alt="" loading="lazy"><span><b>${mark(name(p), q)}</b><small>${mark(p.code, q)}</small></span><span class="pr">${tl(p.price, L())}</span></a></li>`).join('')
      + (res.length > max ? `<li role="presentation"><a role="option" class="more" href="${all(q)}">${txt.all[L()]} (${res.length})</a></li>` : '')
      : `<li class="none" role="presentation">${txt.none[L()]}</li>`;
    list.hidden = false; input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-activedescendant', sel > -1 ? `${list.id}-${sel}` : '');
  }
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-controls', list.id); input.setAttribute('aria-expanded', 'false');
  list.setAttribute('role', 'listbox');
  input.addEventListener('input', () => { sel = -1; draw(); });
  input.addEventListener('focus', () => { if (input.value.trim()) draw(); });
  input.addEventListener('keydown', e => {
    const n = Math.min(res.length, max);
    if (e.key === 'ArrowDown' && n) { e.preventDefault(); sel = (sel + 1) % n; draw(); }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); sel = (sel - 1 + n) % n; draw(); }
    else if (e.key === 'Escape') { close(); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault(); const q = input.value.trim(); if (!q) { input.focus(); return; }
    const r = rank(products, q);
    location.href = sel > -1 && r[sel] ? href(r[sel]) : r.length === 1 || (r[0] && fold(r[0].code) === fold(q).replace(/ /g, '')) ? href(r[0]) : all(q);
  });
  document.addEventListener('pointerdown', e => { if (!form.contains(e.target)) close(); });
  return { close, redraw: () => { if (!list.hidden) draw(); } };
}
