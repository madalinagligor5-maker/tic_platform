'use strict';
// Panoul profesorului pentru escape room cu cod. Folosește sesiunea de profesor din edudigi (aceeași origine).
(() => {
  const R = document.getElementById('radacina');
  const ORIGINE = location.origin;
  let sesiune = null;
  try { sesiune = JSON.parse(localStorage.getItem('edudigi_cont') || 'null'); } catch (e) { /* fără stocare */ }

  const el = (tag, atr, ...copii) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(atr || {})) { if (k === 'text') e.textContent = v; else if (v != null && v !== false) e.setAttribute(k, v === true ? '' : v); }
    for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  };
  async function api(metoda, url, corp) {
    const r = await fetch(url, { method: metoda, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sesiune.token}` }, body: corp ? JSON.stringify(corp) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const er = new Error(d.error || 'Eroare'); er.status = r.status; throw er; }
    return d;
  }
  const link = (cod) => `${ORIGINE}/joc/craciun/?cod=${cod}`;
  async function copiaza(text, buton) {
    const v = buton.textContent;
    try { await navigator.clipboard.writeText(text); buton.textContent = 'Copiat ✔'; } catch (e) { buton.textContent = 'Selectează și copiază'; }
    setTimeout(() => { buton.textContent = v; }, 1800);
  }

  // ---------- Model: întrebări despre informatică și siguranță online ----------
  const MODEL = [
    { q: 'Care dintre aceste parole este cea mai sigură?', o: ['parola123', 'Ana2012', 'Brad&Fulgi!Zapada-47', '12345678'], c: 2, e: 'O parolă lungă, cu litere mari și mici, cifre și simboluri e greu de ghicit.' },
    { q: 'Primești un mesaj „Ai câștigat un telefon! Apasă aici și scrie parola contului”. Ce faci?', o: ['Apăs și scriu parola', 'Nu apăs, îl șterg și spun unui adult', 'Îl trimit prietenilor', 'Răspund cu datele mele'], c: 1, e: 'Este phishing: încearcă să-ți fure datele. Nu apeși și anunți un adult.' },
    { q: 'Ce înseamnă lacățul din dreptul adresei unui site?', o: ['Site-ul este gratuit', 'Conexiunea este criptată (HTTPS)', 'Site-ul nu are reclame', 'Site-ul e făcut de școală'], c: 1, e: 'Lacățul arată că datele dintre tine și site sunt criptate, dar nu garantează că site-ul e de încredere.' },
    { q: 'Ce informație NU ai voie să o postezi public online?', o: ['Desenul tău preferat', 'Adresa de acasă și numărul de telefon', 'Numele unui film', 'O poză cu un peisaj'], c: 1, e: 'Datele personale pot fi folosite de persoane rău intenționate.' },
    { q: 'Ce face un program antivirus?', o: ['Mărește viteza internetului', 'Caută și blochează programe periculoase', 'Face copii ale pozelor', 'Încarcă bateria'], c: 1, e: 'Antivirusul detectează și elimină programele malițioase.' },
    { q: 'Un coleg te jignește într-un grup online. Ce este cel mai bine să faci?', o: ['Îi răspund la fel de urât', 'Nu răspund, salvez dovezi și spun unui adult', 'Șterg contul prietenilor', 'Postez ceva despre el'], c: 1, e: 'Cyberbullying-ul se oprește prin dovezi și ajutor de la adulți, nu prin răzbunare.' },
  ];

  // ---------- Ecran: nu ești conectat ----------
  function nelogat() {
    R.replaceChildren(el('div', { class: 'card' },
      el('h2', { text: 'Conectează-te ca profesor' }),
      el('p', { text: 'Ca să creezi un escape room, trebuie să fii conectat cu contul de profesor de pe edudigi.' }),
      el('div', { class: 'rand' }, el('a', { class: 'btn', href: '/', text: 'Mergi la edudigi și conectează-te' }))));
  }

  // ---------- Formular ----------
  function cardIntrebare(date) {
    const nume = 'c' + Math.random().toString(36).slice(2);
    const q = el('textarea', { maxlength: 300, placeholder: 'Scrie întrebarea…' });
    q.value = date?.q || '';
    const vars = [0, 1, 2, 3].map((i) => {
      const t = el('input', { type: 'text', maxlength: 120, placeholder: `Varianta ${'ABCD'[i]}${i > 1 ? ' (opțional)' : ''}`, 'aria-label': `Varianta ${'ABCD'[i]}` });
      t.value = date?.o?.[i] || '';
      const r = el('input', { type: 'radio', name: nume, 'aria-label': `Varianta ${'ABCD'[i]} este corectă` });
      if ((date?.c ?? 0) === i) r.checked = true;
      return { t, r, rand: el('div', { class: 'var' }, r, t) };
    });
    const e = el('input', { type: 'text', maxlength: 300, placeholder: 'Explicație afișată după răspuns (opțional)' });
    e.value = date?.e || '';
    const sterge = el('button', { class: 'btn mic gol', type: 'button', text: 'Șterge' });
    const titlu = el('h3', {}, el('span', { class: 'nr' }), sterge);
    const box = el('div', { class: 'camera' }, titlu, q, el('p', { class: 'indiciu', text: 'Bifează cercul din dreptul răspunsului corect.' }), vars.map((v) => v.rand), e);
    box.citeste = () => {
      const ocupate = vars.map((v, i) => ({ i, text: v.t.value.trim(), ok: v.r.checked })).filter((v) => v.text);
      const corect = ocupate.findIndex((v) => v.ok);
      return { q: q.value.trim(), o: ocupate.map((v) => v.text), c: corect, e: e.value.trim() };
    };
    sterge.addEventListener('click', () => { box.remove(); renumeroteaza(); });
    return box;
  }
  let lista;
  function renumeroteaza() {
    [...lista.children].forEach((b, i) => { b.querySelector('.nr').textContent = `Întrebarea ${i + 1}`; });
    document.getElementById('nr-total').textContent = `${lista.children.length} întrebări (minimum 6, maximum 25)`;
  }
  function adauga(date) {
    if (lista.children.length >= 25) return;
    lista.append(cardIntrebare(date)); renumeroteaza();
  }

  function formular(dupa) {
    lista = el('div');
    const titlu = el('input', { type: 'text', id: 'titlu', maxlength: 80, placeholder: 'ex. Siguranța pe internet – clasa a VII-a' });
    const er = el('p', { class: 'eroare', role: 'alert' });
    const salveaza = el('button', { class: 'btn verde', type: 'button', text: 'Salvează și generează codul 🎁' });
    const adaug = el('button', { class: 'btn gol', type: 'button', text: '+ Adaugă o întrebare' });
    const model = el('button', { class: 'btn gol', type: 'button', text: 'Începe de la un model (siguranță pe internet)' });
    adaug.addEventListener('click', () => adauga());
    model.addEventListener('click', () => { lista.replaceChildren(); MODEL.forEach((m) => adauga(m)); if (!titlu.value) titlu.value = 'Siguranța pe internet'; });
    salveaza.addEventListener('click', async () => {
      er.textContent = '';
      const intrebari = [...lista.children].map((b) => b.citeste());
      const nr = intrebari.findIndex((x) => !x.q || x.o.length < 2 || x.c < 0);
      if (titlu.value.trim().length < 3) { er.textContent = 'Scrie un titlu.'; titlu.focus(); return; }
      if (intrebari.length < 6) { er.textContent = 'Un escape room are nevoie de cel puțin 6 întrebări (câte una pentru fiecare stație).'; return; }
      if (nr >= 0) { er.textContent = `Întrebarea ${nr + 1}: scrie enunțul, cel puțin două variante și bifează răspunsul corect.`; return; }
      salveaza.disabled = true;
      try { const r = await api('POST', '/api/profesor/escape', { titlu: titlu.value.trim(), intrebari }); dupa(r); }
      catch (x) { er.textContent = x.message; salveaza.disabled = false; }
    });
    R.replaceChildren(el('div', { class: 'card' },
      el('h2', { text: 'Escape room nou' }),
      el('label', { for: 'titlu', text: 'Titlul escape room-ului' }), titlu,
      el('p', { id: 'nr-total', class: 'indiciu' }),
      lista,
      el('div', { class: 'rand' }, adaug, model),
      er, el('div', { class: 'rand' }, salveaza)));
    for (let i = 0; i < 6; i++) adauga();
  }

  // ---------- Cod creat ----------
  function arataCod(r) {
    const cp1 = el('button', { class: 'btn mic', type: 'button', text: 'Copiază codul' });
    const cp2 = el('button', { class: 'btn mic', type: 'button', text: 'Copiază linkul' });
    cp1.addEventListener('click', () => copiaza(r.cod, cp1)); cp2.addEventListener('click', () => copiaza(link(r.cod), cp2));
    R.replaceChildren(el('div', { class: 'card' },
      el('h2', { text: '🎉 Escape room-ul este gata!' }),
      el('p', { text: `„${r.titlu}” – ${r.nrIntrebari} întrebări. Dă elevilor acest cod:` }),
      el('div', { class: 'cod-mare', text: r.cod }),
      el('p', { text: 'Ei deschid jocul, scriu numele sau al echipei, apoi codul. Nu au nevoie de cont. Sau le dai direct linkul:' }),
      el('p', {}, el('b', { text: link(r.cod) })),
      el('div', { class: 'rand' }, cp1, cp2, el('button', { class: 'btn mic gol', type: 'button', text: 'Înapoi la lista mea' }))));
    R.querySelector('.btn.gol').addEventListener('click', listare);
  }

  // ---------- Lista mea ----------
  async function listare() {
    let camere;
    try { camere = await api('GET', '/api/profesor/escape'); }
    catch (x) { if (x.status === 401) { nelogat(); return; } R.replaceChildren(el('p', { class: 'mesaj eroare', text: x.message })); return; }
    const nou = el('button', { class: 'btn verde', type: 'button', text: '+ Escape room nou' });
    nou.addEventListener('click', () => formular(arataCod));
    const ul = el('ul', { class: 'lista' }, camere.map((c) => {
      const deschide = el('button', { class: 'btn mic gol', type: 'button', text: c.deschis ? 'Închide' : 'Redeschide' });
      const rez = el('button', { class: 'btn mic', type: 'button', text: `Rezultate (${c.jucatori})` });
      const cp = el('button', { class: 'btn mic gol', type: 'button', text: 'Copiază linkul' });
      const del = el('button', { class: 'btn mic gol', type: 'button', text: 'Șterge' });
      cp.addEventListener('click', () => copiaza(link(c.cod), cp));
      deschide.addEventListener('click', async () => { await api('POST', `/api/profesor/escape/${c.id}/stare`, { deschis: !c.deschis }); listare(); });
      rez.addEventListener('click', () => detaliu(c.id));
      del.addEventListener('click', async () => { if (confirm(`Ștergi escape room-ul „${c.titlu}”? Codul nu va mai funcționa.`)) { await api('DELETE', `/api/profesor/escape/${c.id}`); listare(); } });
      return el('li', {},
        el('div', { class: 'titlu-r', text: c.titlu }),
        el('div', {}, el('span', { class: 'cod-mic', text: c.cod }), ' ', el('span', { class: 'pil', text: `${c.nrIntrebari} întrebări` }),
          el('span', { class: c.deschis ? 'pil' : 'pil inchis', text: c.deschis ? 'deschis' : 'închis' }),
          c.jucatori ? el('span', { class: 'pil', text: `medie ${c.medie}%` }) : null),
        el('div', { class: 'rand' }, rez, cp, deschide, del));
    }));
    R.replaceChildren(el('div', { class: 'card' }, el('h2', { text: 'Escape room-urile mele' }),
      camere.length ? ul : el('p', { text: 'Încă nu ai niciun escape room. Creează unul și primești un cod pentru elevi.' }),
      el('div', { class: 'rand' }, nou)));
  }

  async function detaliu(id) {
    const d = await api('GET', `/api/profesor/escape/${id}`);
    const rows = d.rezultate.map((r) => el('tr', {}, el('td', { text: r.nume }), el('td', { text: `${r.corecte} / ${r.total}` }), el('td', { text: `${Math.round(r.corecte * 100 / r.total)}%` }), el('td', { text: new Date(r.la).toLocaleString('ro-RO') })));
    const inapoi = el('button', { class: 'btn mic gol', type: 'button', text: '← Înapoi' });
    inapoi.addEventListener('click', listare);
    const tipar = el('button', { class: 'btn mic', type: 'button', text: 'Tipărește' });
    tipar.addEventListener('click', () => window.print());
    R.replaceChildren(el('div', { class: 'card' },
      el('h2', { text: d.titlu }), el('p', {}, 'Cod: ', el('span', { class: 'cod-mic', text: d.cod })),
      el('p', { class: 'indiciu', text: 'Scorurile sunt trimise de joc la finalul fiecărei partide, deci sunt orientative.' }),
      d.rezultate.length ? el('table', {}, el('thead', {}, el('tr', {}, ['Nume / echipă', 'Scor', 'Procent', 'Când'].map((t) => el('th', { text: t })))), el('tbody', {}, rows)) : el('p', { text: 'Încă nu a jucat nimeni.' }),
      el('div', { class: 'rand' }, inapoi, tipar)));
  }

  if (!sesiune || !sesiune.token || sesiune.rol !== 'profesor') nelogat(); else listare();
})();
