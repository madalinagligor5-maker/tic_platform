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


  // ---------- Seturi gata făcute ----------
  // m(enunț, răspuns corect, [greșite], explicație, poziția răspunsului corect)
  const m = (q, corect, gresite, e, poz) => { const o = gresite.slice(); o.splice(Math.min(poz, o.length), 0, corect); return { q, o, c: poz, e }; };
  const SETURI = [
    { id: 'v30', titlu: 'Clasa a V-a – calculator, internet și siguranță online', intrebari: [
      // Stația 1 – Atelierul elfilor: calculatorul și programele
      m('Care parte a calculatorului este „creierul” lui și execută instrucțiunile programelor?', 'Procesorul', ['Mouse-ul', 'Monitorul', 'Boxele'], 'Procesorul (CPU) execută instrucțiunile. Fără el, calculatorul nu ar ști ce să facă.', 0),
      m('Care dintre acestea este un dispozitiv de intrare, adică trimite informații calculatorului?', 'Tastatura', ['Monitorul', 'Imprimanta', 'Boxele'], 'Tastatura, mouse-ul și microfonul trimit informații calculatorului. Monitorul, imprimanta și boxele le afișează sau le redau.', 2),
      m('Ce este sistemul de operare (de exemplu Windows)?', 'Programul care pornește calculatorul și conduce celelalte programe', ['Un joc cu mașini', 'Un cablu special', 'Un tip de monitor'], 'Sistemul de operare (Windows, Linux, Android, macOS) face legătura dintre părțile calculatorului și programele tale.', 1),
      m('Unde rămân fișierele tale salvate chiar și după ce oprești calculatorul?', 'Pe hard disk sau pe SSD', ['În memoria RAM', 'În boxe', 'În tastatură'], 'Hard disk-ul și SSD-ul păstrează datele pe termen lung. Memoria RAM le ține doar cât timp calculatorul este pornit.', 0),
      m('Ce înseamnă „software”?', 'Programele și aplicațiile calculatorului', ['Părțile pe care le poți atinge, ca monitorul', 'Cablul de la priză', 'Mouse-ul fără fir'], 'Software înseamnă programele (Word, Paint, un joc). Părțile pe care le poți atinge se numesc hardware.', 3),
      m('Ce extensie are, de obicei, un document scris în Word?', '.docx', ['.mp3', '.jpg', '.exe'], '.docx este documentul Word. .mp3 este un sunet, .jpg o imagine, iar .exe un program.', 1),
      // Stația 2 – Biblioteca fermecată: internetul
      m('Ce este un browser (de exemplu Chrome sau Edge)?', 'Programul cu care deschidem pagini de pe internet', ['Un cablu de rețea', 'Un program de desen', 'O imprimantă'], 'Browserul ne arată paginile web. Cu el intrăm pe site-uri, căutăm și învățăm online.', 0),
      m('Ce este un motor de căutare, de exemplu Google?', 'Un site care te ajută să găsești pagini după cuvintele scrise de tine', ['Un tip de antivirus', 'Un joc online', 'O rețea de cabluri'], 'Scrii câteva cuvinte, iar motorul de căutare îți arată paginile care se potrivesc cel mai bine.', 2),
      m('Ce înseamnă să „descarci” un fișier de pe internet?', 'Îl copiezi de pe internet pe calculatorul sau pe telefonul tău', ['Îl ștergi de pe internet', 'Îl tipărești la imprimantă', 'Îl faci mai mic'], 'Descărcarea aduce o copie a fișierului la tine. Descarcă doar din surse de încredere.', 1),
      m('Ce simbol se află, obligatoriu, într-o adresă de e-mail?', '@ („arond”)', ['#', '%', '&'], 'Simbolul @ desparte numele utilizatorului de numele serverului, de exemplu elev@scoala.ro.', 3),
      m('Ce este Wi-Fi?', 'O conexiune la internet fără cabluri', ['Un tip de monitor', 'Un program de desen', 'O baterie specială'], 'Wi-Fi trimite informațiile prin unde radio, de la router la telefonul sau la laptopul tău.', 0),
      m('Ce este un link (hyperlink) pe o pagină web?', 'Un text sau o imagine pe care apeși ca să ajungi în altă parte', ['O poză care nu se poate deschide', 'Un tip de virus', 'Un buton care oprește calculatorul'], 'Linkurile leagă paginile între ele. Înainte să apeși, uită-te la cine îl trimite și unde duce.', 2),
      // Stația 3 – Laboratorul de zăpadă: siguranță pe internet
      m('Care dintre aceste parole este cea mai sigură?', 'Fulg!Brad#Ren84', ['parola123', '12345678', 'Ana2014'], 'O parolă lungă, cu litere mari și mici, cifre și simboluri, este greu de ghicit. Parolele scurte sau cu numele tău se sparg repede.', 0),
      m('Cui îți poți spune parola de la contul tău?', 'Nimănui; este secretul tău (doar părinților, dacă e nevoie)', ['Celui mai bun prieten', 'Oricărui coleg care o cere', 'Oricui îți scrie amabil pe chat'], 'Parola păzește contul tău. Dacă o afli cineva, poate face lucruri în numele tău.', 1),
      m('Un necunoscut îți cere pe chat adresa de acasă. Ce faci?', 'Nu o dau și îi spun unui adult', ['I-o dau, dacă pare amabil', 'O postez ca s-o vadă și prietenii', 'Îi dau doar numărul de telefon'], 'Datele personale (adresă, telefon, școală) nu se dau necunoscuților. Spune imediat unui adult de încredere.', 0),
      m('Primești un mesaj: „Ai câștigat un telefon! Apasă aici!”. Ce faci?', 'Nu apăs, îl șterg și spun unui adult', ['Apăs repede, ca să nu pierd premiul', 'Îl trimit tuturor prietenilor', 'Scriu parola mea ca să primesc premiul'], 'Astfel de mesaje încearcă să-ți fure datele sau să-ți instaleze programe periculoase. Premiile „gratis” sunt o păcăleală.', 3),
      m('Ai terminat tema pe un calculator din școală. Ce faci cu contul tău?', 'Mă deconectez (log out)', ['Las pagina deschisă', 'Închid doar monitorul', 'Scriu parola pe birou'], 'Dacă nu te deconectezi, următorul elev poate intra în contul tău. Deconectarea durează o secundă.', 1),
      m('Vezi pe internet o imagine care te sperie sau te supără. Ce faci?', 'Închid pagina și spun unui adult', ['O trimit prietenilor', 'Caut încă una la fel', 'O postez pe contul meu'], 'Nu ești vinovat că ai văzut-o. Un adult de încredere te poate ajuta și poate raporta conținutul.', 2),
      // Stația 4 – Camera ghicitorilor: ghicitori și logică
      m('„Am litere, cifre și un spațiu lung, dar nu cânt la pian. Cu mine scrii pe calculator.” Ce sunt?', 'Tastatura', ['Monitorul', 'Boxele', 'Camera web'], 'Tastatura este dispozitiv de intrare: prin ea trimiți litere, cifre și comenzi calculatorului.', 0),
      m('„Sunt mic, am două butoane și o rotiță, locuiesc lângă tastatură și mă mișc pe birou.” Ce sunt?', 'Mouse-ul', ['Telefonul', 'Imprimanta', 'Laptopul'], 'Mouse-ul mută săgeata de pe ecran. Cu butoanele lui dai clic și dublu clic.', 1),
      m('„Sunt plat și luminos, îți arăt tot ce face calculatorul, dar nu pot gândi singur.” Ce sunt?', 'Monitorul', ['Procesorul', 'Mouse-ul', 'Cablul de priză'], 'Monitorul este dispozitiv de ieșire: ne arată imaginile și textele.', 2),
      m('Ce număr urmează în șirul: 2, 4, 6, 8, ...?', '10', ['9', '12', '7'], 'Fiecare număr este cu 2 mai mare decât cel dinainte, deci după 8 urmează 10.', 0),
      m('Care este ordinea corectă pentru a scrie o temă în Word?', 'Pornesc calculatorul → deschid Word → scriu → salvez', ['Salvez → scriu → pornesc calculatorul → deschid Word', 'Deschid Word → pornesc calculatorul → salvez → scriu', 'Scriu → salvez → pornesc calculatorul → deschid Word'], 'Mai întâi pornești calculatorul, apoi deschizi programul, scrii și, la final, salvezi.', 3),
      m('Care dintre acestea NU se potrivește în grup: tastatura, mouse-ul, microfonul, monitorul?', 'Monitorul', ['Tastatura', 'Mouse-ul', 'Microfonul'], 'Tastatura, mouse-ul și microfonul sunt dispozitive de intrare. Monitorul este de ieșire: afișează imaginea.', 1),
      // Stația 5 – Depozitul cadourilor: cadoul-surpriză
      m('Primul SMS din lume, trimis în 1992, avea textul:', '„Merry Christmas”', ['„Hello World”', '„La mulți ani”', '„Ajutor!”'], 'Pe 3 decembrie 1992, Neil Papworth a trimis primul SMS, cu textul „Merry Christmas”.', 2),
      // Stația 6 – Bradul magic: provocarea finală
      m('Ce este un antivirus?', 'Un program care detectează și elimină programele periculoase', ['Un virus mai mic și mai simpatic', 'Un tip de monitor', 'Un joc de cărți'], 'Antivirusul caută programe periculoase și te avertizează. Trebuie ținut actualizat.', 0),
      m('Ce este un virus informatic?', 'Un program rău intenționat care strică sau fură date', ['Un program care curăță calculatorul', 'Un joc nou pentru telefon', 'O boală care vine prin cablul de rețea'], 'Virușii informatici sunt programe periculoase. Antivirusul, actualizările și atenția ta te ajută să te protejezi.', 1),
      m('Un prieten îți trimite un mesaj ciudat, cu un link la care nu te așteptai. Ce faci?', 'Îl întreb altfel dacă l-a trimis el și nu apăs pe link', ['Apăs imediat, e prietenul meu', 'Îl trimit la toată clasa', 'Scriu parola mea pe pagina deschisă'], 'Contul prietenului poate fi spart. Linkurile neașteptate se verifică înainte să le deschizi.', 3),
      m('Un coleg te jignește într-un grup online. Ce este cel mai bine să faci?', 'Nu răspund la fel, salvez mesajele și spun unui adult', ['Îi răspund și mai urât', 'Șterg toate mesajele și nu spun nimănui', 'Îl jignesc în alt grup'], 'Cyberbullying-ul se oprește cu ajutorul adulților. Mesajele salvate sunt dovezi.', 2),
      m('Ce faci când calculatorul sau telefonul îți propune o actualizare (update)?', 'O instalez, pentru că repară greșeli și probleme de securitate', ['O ignor mereu', 'O șterg și nu o mai instalez niciodată', 'O trimit unui prieten'], 'Actualizările repară erori și închid „găuri” prin care ar putea intra viruși. Cere ajutorul unui adult dacă nu ești sigur.', 0),
    ] },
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
    document.getElementById('nr-total').textContent = `${lista.children.length} întrebări (minimum 6, maximum 30)`;
  }
  function adauga(date) {
    if (lista.children.length >= 30) return;
    lista.append(cardIntrebare(date)); renumeroteaza();
  }

  function formular(dupa) {
    lista = el('div');
    const titlu = el('input', { type: 'text', id: 'titlu', maxlength: 80, placeholder: 'ex. Siguranța pe internet – clasa a VII-a' });
    const er = el('p', { class: 'eroare', role: 'alert' });
    const salveaza = el('button', { class: 'btn verde', type: 'button', text: 'Salvează și generează codul 🎁' });
    const adaug = el('button', { class: 'btn gol', type: 'button', text: '+ Adaugă o întrebare' });
    const model = el('button', { class: 'btn gol', type: 'button', text: 'Începe de la un model (siguranță pe internet)' });
    const seturi = SETURI.map((set) => {
      const b = el('button', { class: 'btn gol', type: 'button', text: `Set gata făcut: ${set.titlu.split(' – ')[0]} (${set.intrebari.length} întrebări)` });
      b.addEventListener('click', () => { lista.replaceChildren(); set.intrebari.forEach((x) => adauga(x)); titlu.value = set.titlu; });
      return b;
    });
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
      el('div', { class: 'rand' }, adaug, model, seturi),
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
          c.jucatori ? el('span', { class: 'pil', text: `medie ${c.medie}%` }) : null,
          c.zece ? el('span', { class: 'pil zece', text: `🏆 ${c.zece} cu nota 10` }) : null),
        el('div', { class: 'rand' }, rez, cp, deschide, del));
    }));
    R.replaceChildren(el('div', { class: 'card' }, el('h2', { text: 'Escape room-urile mele' }),
      camere.length ? ul : el('p', { text: 'Încă nu ai niciun escape room. Creează unul și primești un cod pentru elevi.' }),
      el('div', { class: 'rand' }, nou)));
  }

  async function detaliu(id, doarZece) {
    const d = await api('GET', `/api/profesor/escape/${id}`);
    const zece = (r) => r.corecte * 100 / r.total > 90;
    const nrZece = d.rezultate.filter(zece).length;
    const afisate = (doarZece ? d.rezultate.filter(zece) : d.rezultate).slice().sort((x, y) => (y.corecte / y.total) - (x.corecte / x.total) || new Date(y.la) - new Date(x.la));
    const rows = afisate.map((r) => el('tr', { class: zece(r) ? 'rand-zece' : null }, el('td', { text: r.nume }), el('td', { text: `${r.corecte} / ${r.total}` }), el('td', { text: `${Math.round(r.corecte * 100 / r.total)}%` }), el('td', { text: zece(r) ? '🏆 Nota 10' : '' }), el('td', { text: new Date(r.la).toLocaleString('ro-RO') })));
    const inapoi = el('button', { class: 'btn mic gol', type: 'button', text: '← Înapoi' });
    inapoi.addEventListener('click', listare);
    const tipar = el('button', { class: 'btn mic', type: 'button', text: 'Tipărește' });
    tipar.addEventListener('click', () => window.print());
    const filtru = el('button', { class: doarZece ? 'btn mic verde' : 'btn mic gol', type: 'button', text: doarZece ? `Arată toți (${d.rezultate.length})` : `🏆 Doar nota 10 (${nrZece})` });
    filtru.addEventListener('click', () => detaliu(id, !doarZece));
    R.replaceChildren(el('div', { class: 'card' },
      el('h2', { text: d.titlu }), el('p', {}, 'Cod: ', el('span', { class: 'cod-mic', text: d.cod })),
      el('p', {}, el('span', { class: 'pil', text: `${d.rezultate.length} partide` }), el('span', { class: 'pil zece', text: `🏆 ${nrZece} cu nota 10` })),
      el('p', { class: 'indiciu', text: 'Nota 10 = peste 90% răspunsuri corecte, ca în joc. Scorurile sunt trimise de joc la finalul fiecărei partide, deci sunt orientative.' }),
      el('div', { class: 'rand' }, filtru),
      afisate.length ? el('table', {}, el('thead', {}, el('tr', {}, ['Nume / echipă', 'Scor', 'Procent', 'Nota', 'Când'].map((t) => el('th', { text: t })))), el('tbody', {}, rows)) : el('p', { text: doarZece ? 'Încă nu a luat nimeni nota 10.' : 'Încă nu a jucat nimeni.' }),
      el('div', { class: 'rand' }, inapoi, tipar)));
  }

  if (!sesiune || !sesiune.token || sesiune.rol !== 'profesor') nelogat(); else listare();
})();
