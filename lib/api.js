'use strict';
// API-ul edudigi: conturi de profesor, clase cu cod, elevi (cod clasă + pseudonim + PIN), progres și teste.
// Folosit de api/index.js (funcția Vercel) și de scripts/serve.js (local).
// Reguli: profesorul vede doar clasele lui; elevul vede și scrie doar propriul progres.
const crypto = require('crypto');
const { query } = require('./db');
const Teste = require('../public/js/teste-core');
const { curata } = require('../public/js/diapozitive');

const SESIUNE_PROFESOR_ORE = 24 * 7;
const SESIUNE_ELEV_ORE = 8; // calculatoarele din laborator sunt folosite de mai mulți elevi
const MAX_ESECURI = 5;
const BLOCARE_MIN = 15;
const MATERIAL_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// ---------- Utilitare ----------
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
function hashSecret(secret) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(secret, salt, 32).toString('hex')}`;
}
function checkSecret(secret, stored) {
  const [salt, hash] = stored.split(':');
  return crypto.timingSafeEqual(crypto.scryptSync(secret, salt, 32), Buffer.from(hash, 'hex'));
}
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
// Fără caractere ușor de confundat (0/O, 1/I/L).
const ALFABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const aleator = (n) => Array.from({ length: n }, () => ALFABET[crypto.randomInt(ALFABET.length)]).join('');
const pinNou = () => String(crypto.randomInt(0, 10000)).padStart(4, '0');

function text(v, nume, min, max) {
  if (typeof v !== 'string') throw new HttpError(400, `Câmpul „${nume}” lipsește`);
  const t = v.trim();
  if (t.length < min || t.length > max) throw new HttpError(400, `Câmpul „${nume}” trebuie să aibă ${min}–${max} caractere`);
  return t;
}
function intreg(v, min, max) {
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) throw new HttpError(400, 'Valoare numerică invalidă');
  return n;
}
const blocat = (rand) => rand.blocat_pana && new Date(rand.blocat_pana) > new Date();

function readBody(req, max = 32 * 1024) {
  if (req.body !== undefined) {
    let b;
    try {
      b = req.body; // pe Vercel poate arunca la JSON invalid
    } catch {
      return Promise.reject(new HttpError(400, 'JSON invalid'));
    }
    if (b && typeof b === 'object' && !Buffer.isBuffer(b)) return Promise.resolve(b);
    try {
      return Promise.resolve(b ? JSON.parse(b.toString()) : {});
    } catch {
      return Promise.reject(new HttpError(400, 'JSON invalid'));
    }
  }
  return new Promise((resolve, reject) => {
    const parts = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > max) {
        reject(new HttpError(413, 'Cerere prea mare'));
        req.destroy();
      } else parts.push(c);
    });
    req.on('end', () => {
      try {
        resolve(parts.length ? JSON.parse(Buffer.concat(parts).toString('utf8')) : {});
      } catch {
        reject(new HttpError(400, 'JSON invalid'));
      }
    });
    req.on('error', reject);
  });
}

// ---------- Sesiuni ----------
async function creeazaSesiune(rol, id) {
  const token = crypto.randomBytes(32).toString('hex');
  const ore = rol === 'profesor' ? SESIUNE_PROFESOR_ORE : SESIUNE_ELEV_ORE;
  await query(`INSERT INTO sesiuni (token_hash, rol, utilizator_id, expira_la) VALUES ($1, $2, $3, now() + make_interval(hours => $4))`, [sha256(token), rol, id, ore]);
  // Curățenie ocazională a sesiunilor expirate.
  if (crypto.randomInt(20) === 0) await query('DELETE FROM sesiuni WHERE expira_la < now()');
  return token;
}
function tokenDin(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
  return m ? m[1] : null;
}
async function cere(req, rol) {
  const token = tokenDin(req);
  if (!token) throw new HttpError(401, 'Autentificare necesară');
  const [s] = await query('SELECT rol, utilizator_id FROM sesiuni WHERE token_hash = $1 AND expira_la > now()', [sha256(token)]);
  if (!s || s.rol !== rol) throw new HttpError(401, 'Autentificare necesară');
  return s.utilizator_id;
}
async function clasaProfesorului(profesorId, clasaId) {
  if (!/^[0-9a-f-]{36}$/.test(clasaId)) throw new HttpError(404, 'Clasa nu există');
  const [c] = await query('SELECT * FROM clase WHERE id = $1 AND profesor_id = $2', [clasaId, profesorId]);
  if (!c) throw new HttpError(404, 'Clasa nu există');
  return c;
}
async function elevulProfesorului(profesorId, elevId) {
  if (!/^[0-9a-f-]{36}$/.test(elevId)) throw new HttpError(404, 'Elevul nu există');
  const [e] = await query('SELECT e.* FROM elevi e JOIN clase c ON c.id = e.clasa_id WHERE e.id = $1 AND c.profesor_id = $2', [elevId, profesorId]);
  if (!e) throw new HttpError(404, 'Elevul nu există');
  return e;
}
async function codUnic(clasa) {
  for (let i = 0; i < 10; i++) {
    const cod = `TIC${clasa}-${aleator(4)}`;
    const [exista] = await query('SELECT 1 FROM clase WHERE cod = $1', [cod]);
    if (!exista) return cod;
  }
  throw new HttpError(500, 'Nu am putut genera un cod unic');
}
async function inregistreazaEsec(tabel, rand) {
  // Numele tabelului vine doar din cod (profesori/elevi), nu de la utilizator.
  const esecuri = rand.esecuri + 1;
  if (esecuri >= MAX_ESECURI) await query(`UPDATE ${tabel} SET esecuri = 0, blocat_pana = now() + make_interval(mins => $2) WHERE id = $1`, [rand.id, BLOCARE_MIN]);
  else await query(`UPDATE ${tabel} SET esecuri = $2 WHERE id = $1`, [rand.id, esecuri]);
}
const clasaPublica = (c, elevi) => ({ id: c.id, nume: c.nume, clasa: c.clasa, cod: c.cod, inscriereDeschisa: c.inscriere_deschisa, ...(elevi !== undefined ? { elevi } : {}) });

// ---------- Rute ----------
const rute = [];
const ruta = (metoda, tipar, fn) => rute.push({ metoda, tipar, fn });

ruta('GET', /^\/api\/stare$/, async () => {
  await query('SELECT 1');
  return { ok: true, bazaDeDate: 'conectată' };
});

ruta('POST', /^\/api\/profesor\/inregistrare$/, async (req) => {
  const b = await readBody(req);
  // Dacă e setat TEACHER_SIGNUP_CODE, doar cine știe codul își poate face cont de profesor.
  if (process.env.TEACHER_SIGNUP_CODE && b.codInvitatie !== process.env.TEACHER_SIGNUP_CODE) throw new HttpError(403, 'Codul de invitație pentru profesori nu este corect');
  const nume = text(b.nume, 'nume', 2, 80);
  const utilizator = text(b.utilizator, 'utilizator', 3, 40).toLowerCase();
  const parola = text(b.parola, 'parolă', 8, 200);
  if (!/^[a-z0-9._-]+$/.test(utilizator)) throw new HttpError(400, 'Utilizatorul poate conține doar litere, cifre, . _ -');
  const rows = await query('INSERT INTO profesori (utilizator, nume, parola_hash) VALUES ($1, $2, $3) ON CONFLICT (utilizator) DO NOTHING RETURNING id', [utilizator, nume, hashSecret(parola)]);
  if (!rows.length) throw new HttpError(409, 'Utilizatorul există deja');
  return { token: await creeazaSesiune('profesor', rows[0].id), rol: 'profesor', nume };
});

ruta('POST', /^\/api\/profesor\/login$/, async (req) => {
  const b = await readBody(req);
  const utilizator = text(b.utilizator, 'utilizator', 1, 40).toLowerCase();
  const parola = text(b.parola, 'parolă', 1, 200);
  const [p] = await query('SELECT * FROM profesori WHERE utilizator = $1', [utilizator]);
  if (p && blocat(p)) throw new HttpError(429, 'Prea multe încercări. Încearcă din nou peste 15 minute.');
  if (!p || !checkSecret(parola, p.parola_hash)) {
    if (p) await inregistreazaEsec('profesori', p);
    throw new HttpError(401, 'Utilizator sau parolă greșite');
  }
  if (p.esecuri) await query('UPDATE profesori SET esecuri = 0 WHERE id = $1', [p.id]);
  return { token: await creeazaSesiune('profesor', p.id), rol: 'profesor', nume: p.nume };
});

// Parolă uitată: profesorul își alege o parolă nouă cu codul de resetare (variabila ADMIN_RESET_CODE din Vercel).
// Fără e-mail: codul îl știe doar cine administrează site-ul. Greșelile repetate blochează contul 15 minute.
ruta('POST', /^\/api\/profesor\/resetare-parola$/, async (req) => {
  const b = await readBody(req);
  const cod = process.env.ADMIN_RESET_CODE;
  if (!cod || cod.length < 8) throw new HttpError(403, 'Resetarea parolei nu este configurată. Administratorul site-ului trebuie să adauge variabila ADMIN_RESET_CODE în Vercel.');
  const utilizator = text(b.utilizator, 'utilizator', 1, 40).toLowerCase();
  const dat = text(b.codResetare, 'cod de resetare', 1, 200);
  const parola = text(b.parolaNoua, 'parolă nouă', 8, 200);
  const [p] = await query('SELECT * FROM profesori WHERE utilizator = $1', [utilizator]);
  if (p && blocat(p)) throw new HttpError(429, 'Prea multe încercări. Încearcă din nou peste 15 minute.');
  const bun = crypto.timingSafeEqual(Buffer.from(sha256(dat)), Buffer.from(sha256(cod)));
  if (!p || !bun) {
    if (p) await inregistreazaEsec('profesori', p);
    throw new HttpError(401, 'Utilizatorul sau codul de resetare nu sunt corecte');
  }
  await query('UPDATE profesori SET parola_hash = $2, esecuri = 0, blocat_pana = NULL WHERE id = $1', [p.id, hashSecret(parola)]);
  await query('DELETE FROM sesiuni WHERE utilizator_id = $1', [p.id]); // ieșire de pe toate dispozitivele
  return { token: await creeazaSesiune('profesor', p.id), rol: 'profesor', nume: p.nume };
});

ruta('POST', /^\/api\/logout$/, async (req) => {
  const token = tokenDin(req);
  if (token) await query('DELETE FROM sesiuni WHERE token_hash = $1', [sha256(token)]);
  return { ok: true };
});

ruta('GET', /^\/api\/profesor\/clase$/, async (req) => {
  const pid = await cere(req, 'profesor');
  const rows = await query(
    `SELECT c.*, (SELECT count(*) FROM elevi e WHERE e.clasa_id = c.id)::int AS nr_elevi
       FROM clase c WHERE c.profesor_id = $1 ORDER BY c.clasa, c.nume`,
    [pid],
  );
  return rows.map((c) => clasaPublica(c, c.nr_elevi));
});

ruta('POST', /^\/api\/profesor\/clase$/, async (req) => {
  const pid = await cere(req, 'profesor');
  const b = await readBody(req);
  const nume = text(b.nume, 'nume clasă', 1, 40);
  const clasa = intreg(b.clasa, 5, 12);
  const cod = await codUnic(clasa);
  const [c] = await query('INSERT INTO clase (profesor_id, nume, clasa, cod) VALUES ($1, $2, $3, $4) RETURNING *', [pid, nume, clasa, cod]);
  return clasaPublica(c, 0);
});

// Tot ce îi trebuie panoului: clasa, elevii și rândurile de progres (agregarea se face în browser).
ruta('GET', /^\/api\/profesor\/clase\/([\w-]+)$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const elevi = await query(
    `SELECT id, pseudonim, ultima_logare, creat_la, (blocat_pana IS NOT NULL AND blocat_pana > now()) AS blocat
       FROM elevi WHERE clasa_id = $1 ORDER BY lower(pseudonim)`,
    [c.id],
  );
  const progres = await query(
    `SELECT p.elev_id, p.material_id, p.stare, p.rezolvate, p.din_prima, p.total, p.incercari, p.secunde, p.actualizat_la, p.terminat_la
       FROM progres p JOIN elevi e ON e.id = p.elev_id WHERE e.clasa_id = $1`,
    [c.id],
  );
  return { clasa: clasaPublica(c), elevi, progres };
});

ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/cod$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const cod = await codUnic(c.clasa);
  await query('UPDATE clase SET cod = $2 WHERE id = $1', [c.id, cod]);
  return { cod };
});

ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/inscriere$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const b = await readBody(req);
  await query('UPDATE clase SET inscriere_deschisa = $2 WHERE id = $1', [c.id, Boolean(b.deschisa)]);
  return { inscriereDeschisa: Boolean(b.deschisa) };
});

// ---------- Conturi create de profesor (pentru etichete de lipit pe caiet) ----------
const ANIMALE = ['Vulpe', 'Iepure', 'Ursuleț', 'Bufniță', 'Veveriță', 'Delfin', 'Pisică', 'Cățel', 'Arici', 'Lebădă', 'Șoim', 'Fluture', 'Broscuță', 'Pinguin', 'Căprioară', 'Tigru', 'Koala', 'Panda', 'Leu', 'Zebră'];
const PSEUDONIM_OK = /^[\p{L}\p{N} ._-]+$/u;

ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/elevi-generare$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const b = await readBody(req);
  let nume;
  if (Array.isArray(b.pseudonime) && b.pseudonime.length) {
    if (b.pseudonime.length > 60) throw new HttpError(400, 'Cel mult 60 de conturi odată');
    nume = b.pseudonime.map((x) => text(String(x), 'pseudonim', 2, 24));
    for (const n of nume) if (!PSEUDONIM_OK.test(n)) throw new HttpError(400, `Pseudonimul „${n}” poate conține doar litere, cifre, spațiu, . _ -`);
  } else {
    const nr = intreg(b.nr, 1, 60);
    const luate = new Set((await query('SELECT lower(pseudonim) AS p FROM elevi WHERE clasa_id = $1', [c.id])).map((r) => r.p));
    nume = [];
    for (let i = 0; nume.length < nr && i < 2000; i++) {
      const n = `${ANIMALE[crypto.randomInt(ANIMALE.length)]} ${String(crypto.randomInt(1, 100)).padStart(2, '0')}`;
      if (!luate.has(n.toLowerCase())) { luate.add(n.toLowerCase()); nume.push(n); }
    }
  }
  const conturi = [];
  const omise = [];
  for (const pseudonim of nume) {
    const pin = pinNou();
    const rows = await query(
      `INSERT INTO elevi (clasa_id, pseudonim, pin_hash) VALUES ($1, $2, $3)
         ON CONFLICT (clasa_id, lower(pseudonim)) DO NOTHING RETURNING id`,
      [c.id, pseudonim, hashSecret(pin)],
    );
    if (rows.length) conturi.push({ id: rows[0].id, pseudonim, pin }); else omise.push(pseudonim);
  }
  return { cod: c.cod, clasa: c.nume, conturi, omise };
});

// PIN-uri noi pentru toți elevii clasei (sau doar pentru cei din `ids`): singura cale de a avea etichete
// pentru conturi existente, deoarece PIN-ul se păstrează doar sub formă de hash.
ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/elevi-pin-nou$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const b = await readBody(req);
  const ids = Array.isArray(b.ids) ? b.ids.filter((x) => typeof x === 'string' && /^[0-9a-f-]{36}$/.test(x)) : null;
  const elevi = await query('SELECT id, pseudonim FROM elevi WHERE clasa_id = $1 ORDER BY lower(pseudonim)', [c.id]);
  const conturi = [];
  for (const e of elevi) {
    if (ids && !ids.includes(e.id)) continue;
    const pin = pinNou();
    await query('UPDATE elevi SET pin_hash = $2, esecuri = 0, blocat_pana = NULL WHERE id = $1', [e.id, hashSecret(pin)]);
    await query('DELETE FROM sesiuni WHERE utilizator_id = $1', [e.id]);
    conturi.push({ id: e.id, pseudonim: e.pseudonim, pin });
  }
  return { cod: c.cod, clasa: c.nume, conturi, omise: [] };
});

ruta('POST', /^\/api\/profesor\/elevi\/([\w-]+)\/pin$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const e = await elevulProfesorului(pid, id);
  const pin = pinNou();
  await query('UPDATE elevi SET pin_hash = $2, esecuri = 0, blocat_pana = NULL WHERE id = $1', [e.id, hashSecret(pin)]);
  await query('DELETE FROM sesiuni WHERE utilizator_id = $1', [e.id]);
  return { pin };
});

ruta('DELETE', /^\/api\/profesor\/elevi\/([\w-]+)$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const e = await elevulProfesorului(pid, id);
  await query('DELETE FROM sesiuni WHERE utilizator_id = $1', [e.id]);
  await query('DELETE FROM elevi WHERE id = $1', [e.id]); // progresul se șterge în cascadă
  return { ok: true };
});

// „Resetarea unei teme”: elevul poate relua materialul de la zero.
ruta('DELETE', /^\/api\/profesor\/elevi\/([\w-]+)\/progres\/([a-z0-9-]+)$/, async (req, [, id, materialId]) => {
  const pid = await cere(req, 'profesor');
  const e = await elevulProfesorului(pid, id);
  await query('DELETE FROM progres WHERE elev_id = $1 AND material_id = $2', [e.id, materialId]);
  return { ok: true };
});

function dateElev(b) {
  const cod = text(b.cod, 'codul clasei', 4, 20).toUpperCase();
  const pseudonim = text(b.pseudonim, 'pseudonim', 2, 24);
  const pin = text(b.pin, 'PIN', 4, 6);
  if (!/^\d{4,6}$/.test(pin)) throw new HttpError(400, 'PIN-ul are 4–6 cifre');
  if (!/^[\p{L}\p{N} ._-]+$/u.test(pseudonim)) throw new HttpError(400, 'Pseudonimul poate conține doar litere, cifre, spațiu, . _ -');
  return { cod, pseudonim, pin };
}

ruta('POST', /^\/api\/elev\/inscriere$/, async (req) => {
  const { cod, pseudonim, pin } = dateElev(await readBody(req));
  const [c] = await query('SELECT * FROM clase WHERE cod = $1', [cod]);
  if (!c) throw new HttpError(404, 'Nu există o clasă cu acest cod');
  if (!c.inscriere_deschisa) throw new HttpError(403, 'Înscrierea în această clasă este închisă. Cere ajutorul profesorului.');
  const rows = await query(
    `INSERT INTO elevi (clasa_id, pseudonim, pin_hash, ultima_logare) VALUES ($1, $2, $3, now())
       ON CONFLICT (clasa_id, lower(pseudonim)) DO NOTHING RETURNING id`,
    [c.id, pseudonim, hashSecret(pin)],
  );
  if (!rows.length) throw new HttpError(409, 'Pseudonimul este deja folosit în această clasă. Alege altul sau intră în cont.');
  return { token: await creeazaSesiune('elev', rows[0].id), rol: 'elev', nume: pseudonim, clasa: c.clasa, numeClasa: c.nume };
});

ruta('POST', /^\/api\/elev\/login$/, async (req) => {
  const { cod, pseudonim, pin } = dateElev(await readBody(req));
  const [e] = await query(
    `SELECT e.*, c.clasa, c.nume AS nume_clasa FROM elevi e JOIN clase c ON c.id = e.clasa_id
      WHERE c.cod = $1 AND lower(e.pseudonim) = lower($2)`,
    [cod, pseudonim],
  );
  if (e && blocat(e)) throw new HttpError(429, 'Prea multe încercări greșite. Cere profesorului să-ți reseteze PIN-ul sau așteaptă 15 minute.');
  if (!e || !checkSecret(pin, e.pin_hash)) {
    if (e) await inregistreazaEsec('elevi', e);
    throw new HttpError(401, 'Codul clasei, pseudonimul sau PIN-ul nu sunt corecte');
  }
  await query('UPDATE elevi SET esecuri = 0, ultima_logare = now() WHERE id = $1', [e.id]);
  return { token: await creeazaSesiune('elev', e.id), rol: 'elev', nume: e.pseudonim, clasa: e.clasa, numeClasa: e.nume_clasa };
});

ruta('GET', /^\/api\/elev\/progres$/, async (req) => {
  const eid = await cere(req, 'elev');
  return query('SELECT material_id, stare, rezolvate, din_prima, total, incercari, secunde, actualizat_la FROM progres WHERE elev_id = $1', [eid]);
});

// Se apelează la deschiderea unui material și la fiecare aplicație rezolvată.
// rezolvate / dinPrima / total sunt valorile din pagina curentă; incercari și secunde sunt diferențe (de adunat).
ruta('POST', /^\/api\/elev\/progres$/, async (req) => {
  const eid = await cere(req, 'elev');
  const b = await readBody(req);
  const materialId = text(b.materialId, 'material', 1, 120);
  if (!MATERIAL_ID.test(materialId)) throw new HttpError(400, 'Material invalid');
  const total = intreg(b.total ?? 0, 0, 50);
  const rezolvate = Math.min(intreg(b.rezolvate ?? 0, 0, 50), total);
  const dinPrima = Math.min(intreg(b.dinPrima ?? 0, 0, 50), rezolvate);
  const incercari = intreg(b.incercari ?? 0, 0, 200);
  const secunde = intreg(b.secunde ?? 0, 0, 900);
  const stare = rezolvate >= total ? 'terminat' : 'inceput';
  // Punctajul (din_prima) se fixează la prima finalizare; profesorul poate reseta materialul.
  const [p] = await query(
    `INSERT INTO progres (elev_id, material_id, stare, rezolvate, din_prima, total, incercari, secunde, terminat_la)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CASE WHEN $3 = 'terminat' THEN now() END)
     ON CONFLICT (elev_id, material_id) DO UPDATE SET
       rezolvate     = GREATEST(progres.rezolvate, EXCLUDED.rezolvate),
       din_prima     = CASE WHEN progres.stare = 'terminat' THEN progres.din_prima ELSE GREATEST(progres.din_prima, EXCLUDED.din_prima) END,
       total         = EXCLUDED.total,
       incercari     = progres.incercari + EXCLUDED.incercari,
       secunde       = progres.secunde + EXCLUDED.secunde,
       stare         = CASE WHEN progres.stare = 'terminat' OR EXCLUDED.stare = 'terminat' THEN 'terminat' ELSE 'inceput' END,
       terminat_la   = COALESCE(progres.terminat_la, EXCLUDED.terminat_la),
       actualizat_la = now()
     RETURNING material_id, stare, rezolvate, din_prima, total, incercari, secunde`,
    [eid, materialId, stare, rezolvate, dinPrima, total, incercari, secunde],
  );
  return p;
});

// ---------- Teste lansate de profesor ----------
// Testele cu `mod: profesor` sunt generate la construire în lib/generated/teste.json (cu răspunsuri).
let TESTE = null;
function teste() {
  if (!TESTE) {
    try {
      TESTE = require('./generated/teste.json');
    } catch {
      TESTE = {};
    }
  }
  return TESTE;
}
const setTeste = (t) => { TESTE = t; }; // pentru teste automate
const GRATIE_MIN = 2; // minute în plus la predare (rețea lentă, ceas decalat)
const infoTestPublic = (t) => ({ id: t.id, titlu: t.titlu, descriere: t.descriere, clasa: t.clasa, timp: t.timp, puncte: t.puncte, nrItemi: t.nrItemi, unitate: t.unitate });
function testul(id) {
  const t = teste()[id];
  if (!t) throw new HttpError(404, 'Testul nu mai există pe platformă');
  return t;
}
async function lansareaProfesorului(profesorId, lid) {
  if (!/^[0-9a-f-]{36}$/.test(lid)) throw new HttpError(404, 'Lansarea nu există');
  const [l] = await query('SELECT l.* FROM lansari l JOIN clase c ON c.id = l.clasa_id WHERE l.id = $1 AND c.profesor_id = $2', [lid, profesorId]);
  if (!l) throw new HttpError(404, 'Lansarea nu există');
  return l;
}
const lansarePublica = (l) => ({ id: l.id, clasaId: l.clasa_id, testId: l.test_id, titlu: l.titlu, timp: l.timp_minute, arataRezultate: l.arata_rezultate, deschisa: l.deschisa, creatLa: l.creat_la, opritLa: l.oprit_la });
const num = (v) => (v == null ? null : Number(v));
async function salveazaNota(lansareId, elevId, test, raspunsuri, manual, predat) {
  const n = Teste.noteazaTest(test.itemi, raspunsuri || [], manual || {});
  await query(
    `UPDATE rezultate SET raspunsuri = $3, manual = $4, detalii = $5, punctaj = $6, total = $7, predat_la = COALESCE(predat_la, CASE WHEN $8 THEN now() END)
      WHERE lansare_id = $1 AND elev_id = $2`,
    [lansareId, elevId, JSON.stringify(raspunsuri || []), JSON.stringify(manual || {}), JSON.stringify(n.detalii), n.punctaj, n.total, predat],
  );
  return n;
}

ruta('GET', /^\/api\/profesor\/teste$/, async (req) => {
  await cere(req, 'profesor');
  return Object.values(teste()).map(infoTestPublic).sort((a, b) => a.clasa[0] - b.clasa[0] || a.titlu.localeCompare(b.titlu, 'ro'));
});

// Previzualizare pentru profesor: testul complet, cu răspunsuri.
ruta('GET', /^\/api\/profesor\/teste\/([a-z0-9-]+)$/, async (req, [, id]) => {
  await cere(req, 'profesor');
  const t = testul(id);
  return { ...infoTestPublic(t), itemi: t.itemi };
});

ruta('GET', /^\/api\/profesor\/clase\/([\w-]+)\/lansari$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const rows = await query(
    `SELECT l.*, count(r.elev_id)::int AS incepute, count(r.predat_la)::int AS predate, avg(r.punctaj / NULLIF(r.total, 0)) FILTER (WHERE r.predat_la IS NOT NULL) AS media
       FROM lansari l LEFT JOIN rezultate r ON r.lansare_id = l.id WHERE l.clasa_id = $1 GROUP BY l.id ORDER BY l.creat_la DESC`,
    [c.id],
  );
  return rows.map((l) => ({ ...lansarePublica(l), incepute: l.incepute, predate: l.predate, mediaNota: l.media == null ? null : Teste.nota(Number(l.media), 1) }));
});

ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/lansari$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const b = await readBody(req);
  const t = testul(text(b.testId, 'test', 1, 120));
  const timp = b.timp === null || b.timp === '' || b.timp === 0 ? null : b.timp === undefined ? t.timp : intreg(b.timp, 1, 240);
  const [l] = await query(
    'INSERT INTO lansari (clasa_id, test_id, titlu, timp_minute, arata_rezultate) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [c.id, t.id, t.titlu, timp, b.arataRezultate === true], // implicit, notele rămân ascunse până le publică profesorul
  );
  return lansarePublica(l);
});

ruta('GET', /^\/api\/profesor\/lansari\/([\w-]+)$/, async (req, [, lid]) => {
  const pid = await cere(req, 'profesor');
  const l = await lansareaProfesorului(pid, lid);
  const t = teste()[l.test_id];
  const elevi = await query(
    `SELECT e.id, e.pseudonim, r.inceput_la, r.predat_la, r.raspunsuri, r.manual, r.detalii, r.punctaj, r.total
       FROM elevi e LEFT JOIN rezultate r ON r.elev_id = e.id AND r.lansare_id = $2
      WHERE e.clasa_id = $1 ORDER BY lower(e.pseudonim)`,
    [l.clasa_id, l.id],
  );
  return {
    lansare: lansarePublica(l),
    test: t ? { ...infoTestPublic(t), itemi: t.itemi } : null,
    elevi: elevi.map((e) => ({ ...e, punctaj: num(e.punctaj), total: num(e.total), nota: e.predat_la ? Teste.nota(num(e.punctaj), num(e.total)) : null })),
  };
});

// Deschide / oprește testul. După oprire, cine lucrează mai are GRATIE_MIN minute să predea.
ruta('POST', /^\/api\/profesor\/lansari\/([\w-]+)\/stare$/, async (req, [, lid]) => {
  const pid = await cere(req, 'profesor');
  const l = await lansareaProfesorului(pid, lid);
  const b = await readBody(req);
  const deschisa = Boolean(b.deschisa);
  const arata = b.arataRezultate === undefined ? l.arata_rezultate : Boolean(b.arataRezultate);
  const [n] = await query(
    'UPDATE lansari SET deschisa = $2, arata_rezultate = $3, oprit_la = CASE WHEN $2 THEN NULL ELSE COALESCE(oprit_la, now()) END WHERE id = $1 RETURNING *',
    [l.id, deschisa, arata],
  );
  return lansarePublica(n);
});

ruta('DELETE', /^\/api\/profesor\/lansari\/([\w-]+)$/, async (req, [, lid]) => {
  const pid = await cere(req, 'profesor');
  const l = await lansareaProfesorului(pid, lid);
  await query('DELETE FROM lansari WHERE id = $1', [l.id]); // rezultatele se șterg în cascadă
  return { ok: true };
});

// Punctajul dat de profesor la un item cu răspuns deschis (eseu).
ruta('POST', /^\/api\/profesor\/lansari\/([\w-]+)\/elevi\/([\w-]+)\/punctaj$/, async (req, [, lid, eid]) => {
  const pid = await cere(req, 'profesor');
  const l = await lansareaProfesorului(pid, lid);
  const e = await elevulProfesorului(pid, eid);
  const t = testul(l.test_id);
  const b = await readBody(req);
  const index = intreg(b.index, 0, t.itemi.length - 1);
  const max = Teste.puncteItem(t.itemi[index]);
  const [r] = await query('SELECT * FROM rezultate WHERE lansare_id = $1 AND elev_id = $2', [l.id, e.id]);
  if (!r || !r.predat_la) throw new HttpError(409, 'Elevul nu a predat încă testul');
  const manual = { ...(r.manual || {}) };
  if (b.puncte === null || b.puncte === '') delete manual[index];
  else {
    const p = Number(String(b.puncte).replace(',', '.'));
    if (!Number.isFinite(p) || p < 0 || p > max) throw new HttpError(400, `Punctajul trebuie să fie între 0 și ${max}`);
    manual[index] = p;
  }
  const n = await salveazaNota(l.id, e.id, t, r.raspunsuri, manual, false);
  return { punctaj: n.punctaj, total: n.total, nota: n.nota, inAsteptare: n.inAsteptare, detalii: n.detalii, manual };
});

// Elevul poate relua testul (rezultatul se șterge).
ruta('DELETE', /^\/api\/profesor\/lansari\/([\w-]+)\/elevi\/([\w-]+)$/, async (req, [, lid, eid]) => {
  const pid = await cere(req, 'profesor');
  const l = await lansareaProfesorului(pid, lid);
  const e = await elevulProfesorului(pid, eid);
  await query('DELETE FROM rezultate WHERE lansare_id = $1 AND elev_id = $2', [l.id, e.id]);
  return { ok: true };
});

async function lansareaElevului(elevId, lid) {
  if (!/^[0-9a-f-]{36}$/.test(lid)) throw new HttpError(404, 'Testul nu există');
  const [l] = await query(
    `SELECT l.*, r.inceput_la, r.predat_la, r.punctaj, r.total, r.detalii, r.raspunsuri FROM lansari l JOIN elevi e ON e.clasa_id = l.clasa_id
       LEFT JOIN rezultate r ON r.lansare_id = l.id AND r.elev_id = e.id WHERE l.id = $1 AND e.id = $2`,
    [lid, elevId],
  );
  if (!l) throw new HttpError(404, 'Testul nu există');
  return l;
}
// Ce vede elevul despre rezultat: punctajul pe itemi, fără răspunsurile corecte.
const rezultatElev = (l) => {
  if (!l.predat_la) return null;
  if (!l.arata_rezultate) return { predat: true };
  const detalii = (l.detalii || []).map((d) => ({ titlu: d.titlu, tip: d.tip, max: d.max, punctaj: d.punctaj, manual: d.manual }));
  const inAsteptare = detalii.filter((d) => d.manual && d.punctaj == null).length;
  return { predat: true, punctaj: num(l.punctaj), total: num(l.total), nota: Teste.nota(num(l.punctaj), num(l.total)), inAsteptare, detalii };
};
const termen = (l) => (l.timp_minute && l.inceput_la ? new Date(new Date(l.inceput_la).getTime() + l.timp_minute * 60000) : null);

ruta('GET', /^\/api\/elev\/teste$/, async (req) => {
  const eid = await cere(req, 'elev');
  const rows = await query(
    `SELECT l.*, r.inceput_la, r.predat_la, r.punctaj, r.total, r.detalii FROM lansari l JOIN elevi e ON e.clasa_id = l.clasa_id
       LEFT JOIN rezultate r ON r.lansare_id = l.id AND r.elev_id = e.id
      WHERE e.id = $1 AND (l.deschisa OR r.elev_id IS NOT NULL) ORDER BY l.creat_la DESC`,
    [eid],
  );
  return rows.map((l) => {
    const t = teste()[l.test_id];
    return {
      id: l.id, titlu: l.titlu, timp: l.timp_minute, deschisa: l.deschisa, nrItemi: t?.nrItemi, puncte: t?.puncte,
      stare: l.predat_la ? 'predat' : l.inceput_la ? 'inceput' : 'nou', termen: termen(l), rezultat: rezultatElev(l),
    };
  });
});

// Începe (sau continuă) testul: elevul primește itemii fără răspunsuri și termenul de predare.
ruta('POST', /^\/api\/elev\/teste\/([\w-]+)\/start$/, async (req, [, lid]) => {
  const eid = await cere(req, 'elev');
  let l = await lansareaElevului(eid, lid);
  if (l.predat_la) throw new HttpError(409, 'Ai predat deja acest test');
  if (!l.deschisa) throw new HttpError(403, 'Testul a fost oprit de profesor');
  const t = testul(l.test_id);
  if (!l.inceput_la) {
    await query('INSERT INTO rezultate (lansare_id, elev_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [l.id, eid]);
    l = await lansareaElevului(eid, lid);
  }
  // raspunsuri = ultimele răspunsuri salvate automat (dacă elevul revine la test)
  return { id: l.id, titlu: l.titlu, timp: l.timp_minute, inceputLa: l.inceput_la, termen: termen(l), acum: new Date(), puncte: t.puncte, itemi: Teste.testPentruElev(t.itemi), raspunsuri: l.raspunsuri || null };
});

function raspunsuriDin(b) {
  const raspunsuri = Array.isArray(b.raspunsuri) ? b.raspunsuri.slice(0, 100) : [];
  // Textul eseurilor și documentele: limitate, ca rândul din bază să rămână mic.
  raspunsuri.forEach((r, i) => {
    if (typeof r === 'string') raspunsuri[i] = r.slice(0, 5000);
    else if (r && typeof r === 'object' && typeof r.html === 'string') r.html = r.html.slice(0, 50000);
  });
  return raspunsuri;
}
// Testul mai acceptă răspunsuri? (termenul elevului și oprirea de către profesor, cu GRATIE_MIN minute în plus)
function inTimp(l) {
  const gratie = GRATIE_MIN * 60000;
  if (!l.deschisa && l.oprit_la && Date.now() > new Date(l.oprit_la).getTime() + gratie) return false;
  const t = termen(l);
  return !(t && Date.now() > t.getTime() + gratie);
}

// Salvare automată în timpul testului: dacă elevul închide pagina sau expiră timpul, răspunsurile nu se pierd.
ruta('POST', /^\/api\/elev\/teste\/([\w-]+)\/salvare$/, async (req, [, lid]) => {
  const eid = await cere(req, 'elev');
  const l = await lansareaElevului(eid, lid);
  if (!l.inceput_la || l.predat_la) throw new HttpError(409, 'Testul nu este în lucru');
  if (!inTimp(l)) throw new HttpError(403, 'Timpul pentru acest test a expirat');
  await query('UPDATE rezultate SET raspunsuri = $3 WHERE lansare_id = $1 AND elev_id = $2 AND predat_la IS NULL', [l.id, eid, JSON.stringify(raspunsuriDin(await readBody(req, 512 * 1024)))]);
  return { ok: true };
});

ruta('POST', /^\/api\/elev\/teste\/([\w-]+)\/predare$/, async (req, [, lid]) => {
  const eid = await cere(req, 'elev');
  const l = await lansareaElevului(eid, lid);
  if (!l.inceput_la) throw new HttpError(409, 'Testul nu a fost început');
  if (l.predat_la) throw new HttpError(409, 'Ai predat deja acest test');
  const b = await readBody(req, 512 * 1024);
  const test = testul(l.test_id);
  let raspunsuri, intarziat = false;
  if (inTimp(l)) raspunsuri = raspunsuriDin(b);
  else {
    // După termen se notează ultimele răspunsuri salvate automat, nu cele trimise acum.
    const [r] = await query('SELECT raspunsuri FROM rezultate WHERE lansare_id = $1 AND elev_id = $2', [l.id, eid]);
    raspunsuri = r?.raspunsuri || [];
    intarziat = true;
  }
  await salveazaNota(l.id, eid, test, raspunsuri, {}, true);
  return { ...rezultatElev(await lansareaElevului(eid, lid)), intarziat };
});

// ---------- Atelierul de prezentări ----------
// Elevul își face prezentări; profesorul le vede pe ale elevilor din clasele lui.
const MAX_PREZENTARI = 30;
const PREZ_ID = /^[0-9a-f-]{36}$/;
async function prezentareDinCerere(req) {
  const b = await readBody(req, 4 * 1024 * 1024);
  const { prezentare, errors } = curata(b.prezentare);
  if (errors.length) throw new HttpError(400, errors[0][0].toUpperCase() + errors[0].slice(1));
  return prezentare;
}
const rezumat = `id, titlu, jsonb_array_length(continut->'diapozitive') AS diapozitive, creat_la, actualizat_la`;

ruta('GET', /^\/api\/elev\/prezentari$/, async (req) => {
  const eid = await cere(req, 'elev');
  return query(`SELECT ${rezumat} FROM prezentari WHERE elev_id = $1 ORDER BY actualizat_la DESC`, [eid]);
});

ruta('POST', /^\/api\/elev\/prezentari$/, async (req) => {
  const eid = await cere(req, 'elev');
  const p = await prezentareDinCerere(req);
  const [{ n }] = await query('SELECT count(*)::int AS n FROM prezentari WHERE elev_id = $1', [eid]);
  if (n >= MAX_PREZENTARI) throw new HttpError(409, `Poți avea cel mult ${MAX_PREZENTARI} de prezentări. Șterge una ca să faci alta.`);
  const [r] = await query(`INSERT INTO prezentari (elev_id, titlu, continut) VALUES ($1, $2, $3) RETURNING ${rezumat}`, [eid, p.titlu, p]);
  return r;
});

ruta('GET', /^\/api\/elev\/prezentari\/([\w-]+)$/, async (req, [, id]) => {
  const eid = await cere(req, 'elev');
  if (!PREZ_ID.test(id)) throw new HttpError(404, 'Prezentarea nu există');
  const [r] = await query('SELECT id, continut AS prezentare, actualizat_la FROM prezentari WHERE id = $1 AND elev_id = $2', [id, eid]);
  if (!r) throw new HttpError(404, 'Prezentarea nu există');
  return r;
});

ruta('PUT', /^\/api\/elev\/prezentari\/([\w-]+)$/, async (req, [, id]) => {
  const eid = await cere(req, 'elev');
  if (!PREZ_ID.test(id)) throw new HttpError(404, 'Prezentarea nu există');
  const p = await prezentareDinCerere(req);
  const [r] = await query(`UPDATE prezentari SET titlu = $3, continut = $4, actualizat_la = now() WHERE id = $1 AND elev_id = $2 RETURNING ${rezumat}`, [id, eid, p.titlu, p]);
  if (!r) throw new HttpError(404, 'Prezentarea nu există');
  return r;
});

ruta('DELETE', /^\/api\/elev\/prezentari\/([\w-]+)$/, async (req, [, id]) => {
  const eid = await cere(req, 'elev');
  if (!PREZ_ID.test(id)) throw new HttpError(404, 'Prezentarea nu există');
  await query('DELETE FROM prezentari WHERE id = $1 AND elev_id = $2', [id, eid]);
  return { ok: true };
});

ruta('GET', /^\/api\/profesor\/elevi\/([\w-]+)\/prezentari$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  await elevulProfesorului(pid, id);
  return query(`SELECT ${rezumat} FROM prezentari WHERE elev_id = $1 ORDER BY actualizat_la DESC`, [id]);
});

ruta('GET', /^\/api\/profesor\/elevi\/([\w-]+)\/prezentari\/([\w-]+)$/, async (req, [, id, prezId]) => {
  const pid = await cere(req, 'profesor');
  await elevulProfesorului(pid, id);
  if (!PREZ_ID.test(prezId)) throw new HttpError(404, 'Prezentarea nu există');
  const [r] = await query('SELECT id, continut AS prezentare, actualizat_la FROM prezentari WHERE id = $1 AND elev_id = $2', [prezId, id]);
  if (!r) throw new HttpError(404, 'Prezentarea nu există');
  return r;
});

// ---------- Sarcini de lucru (profesor → clasă) ----------
const APLICATII = ['blocuri', 'desen', 'animatie', 'posta', 'audio', 'cpp', 'python', 'html', 'text', 'tabel', 'atelier'];
const MAX_SARCINI = 300;
const MAX_LUCRARE = 3 * 1024 * 1024; // imagini, sunete și pagini web mici
const SARCINA_ID = /^[0-9a-f-]{36}$/;
const DATA_URL = { imagine: /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/, audio: /^data:audio\/(wav|x-wav|wave);base64,[A-Za-z0-9+/=]+$/ };
const sarcinaPublica = (s) => ({ id: s.id, clasaId: s.clasa_id, titlu: s.titlu, instructiuni: s.instructiuni, materialId: s.material_id, aplicatie: s.aplicatie, termen: s.termen, deschisa: s.deschisa, creatLa: s.creat_la });

function sarcinaDinCerere(b) {
  const termen = b.termen ? new Date(b.termen) : null;
  if (termen && Number.isNaN(termen.getTime())) throw new HttpError(400, 'Termen invalid');
  const material = b.materialId ? String(b.materialId) : null;
  if (material && !/^[a-z0-9-]{3,120}$/.test(material)) throw new HttpError(400, 'Lecție invalidă');
  const aplicatie = b.aplicatie ? String(b.aplicatie) : null;
  if (aplicatie && !APLICATII.includes(aplicatie)) throw new HttpError(400, 'Aplicație necunoscută');
  return {
    titlu: text(b.titlu, 'titlu', 2, 160),
    instructiuni: typeof b.instructiuni === 'string' ? b.instructiuni.trim().slice(0, 4000) : '',
    material, aplicatie, termen,
  };
}

// Lucrarea predată dintr-o aplicație: se păstrează doar câmpurile cunoscute, cu limite de mărime.
function lucrareDinCerere(l) {
  if (l == null) return null;
  if (typeof l !== 'object' || Array.isArray(l)) throw new HttpError(400, 'Lucrare invalidă');
  const tip = String(l.tip || '');
  const sir = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const out = { aplicatie: APLICATII.includes(l.aplicatie) ? l.aplicatie : null, titlu: sir(l.titlu, 160) || 'Lucrare', tip };
  if (tip === 'imagine' || tip === 'audio') {
    if (typeof l.date !== 'string' || !DATA_URL[tip].test(l.date)) throw new HttpError(400, tip === 'imagine' ? 'Imaginea trebuie să fie PNG sau JPG' : 'Sunetul trebuie să fie WAV');
    out.date = l.date;
    if (tip === 'audio' && Number.isFinite(Number(l.durata))) out.durata = Number(l.durata);
  } else if (tip === 'animatie') {
    const cadre = Array.isArray(l.cadre) ? l.cadre.slice(0, 120) : [];
    if (!cadre.length || !cadre.every((c) => typeof c === 'string' && DATA_URL.imagine.test(c))) throw new HttpError(400, 'Animația trebuie să aibă cadre PNG sau JPG');
    Object.assign(out, { cadre, fps: Math.min(30, Math.max(1, Number(l.fps) || 8)), ...(Number.isFinite(Number(l.durata)) ? { durata: Number(l.durata) } : {}) });
  } else if (tip === 'blocuri') {
    if (!l.proiect || typeof l.proiect !== 'object' || Array.isArray(l.proiect)) throw new HttpError(400, 'Proiectul cu blocuri lipsește');
    out.proiect = l.proiect; // se afișează doar ca imagine și se descarcă; nu se execută pe server
    if (typeof l.imagine === 'string' && DATA_URL.imagine.test(l.imagine)) out.imagine = l.imagine;
  } else if (tip === 'cod') {
    Object.assign(out, { limbaj: l.limbaj === 'python' ? 'python' : 'cpp', date: sir(l.date, 100000), intrare: sir(l.intrare, 20000), iesire: sir(l.iesire, 50000) });
    if (typeof l.imagine === 'string' && DATA_URL.imagine.test(l.imagine)) out.imagine = l.imagine; // desenul făcut cu turtle
  } else if (tip === 'html') {
    const pagini = Array.isArray(l.pagini) ? l.pagini.slice(0, 20).map((p) => ({ nume: sir(p?.nume, 80) || 'index.html', cod: sir(p?.cod, 200000) })) : [];
    const imagini = Array.isArray(l.imagini) ? l.imagini.slice(0, 30).filter((i) => typeof i?.date === 'string' && /^data:image\/(png|jpeg|gif|webp|svg\+xml)[;,]/.test(i.date)).map((i) => ({ nume: sir(i.nume, 80), date: i.date })) : [];
    Object.assign(out, { pagini: pagini.length ? pagini : [{ nume: 'index.html', cod: sir(l.date, 200000) }], imagini });
  } else if (tip === 'mesaje') {
    const m = Array.isArray(l.date) ? l.date.slice(0, 100) : [];
    out.date = m.map((x) => ({ catre: sir(x?.catre, 500), cc: sir(x?.cc, 500), cci: sir(x?.cci, 500), subiect: sir(x?.subiect, 300), text: sir(x?.text, 10000), atasamente: Array.isArray(x?.atasamente) ? x.atasamente.slice(0, 10).map((a) => sir(a, 120)) : [], trimisLa: sir(x?.trimisLa, 40), tipActiune: sir(x?.tipActiune, 30) }));
    if (l.misiuni && typeof l.misiuni === 'object') out.misiuni = { realizate: Number(l.misiuni.realizate) || 0, total: Number(l.misiuni.total) || 0 };
  } else if (tip === 'document') {
    out.date = sir(l.date, 1500000); // HTML din Laborator; se curăță la afișare (EduOffice.docSigur)
  } else if (tip === 'tabel') {
    out.date = Array.isArray(l.date) ? l.date.slice(0, 500).map((r) => (Array.isArray(r) ? r.slice(0, 60).map((c) => sir(String(c ?? ''), 500)) : [])) : [];
  } else if (tip === 'prezentare') {
    if (!SARCINA_ID.test(String(l.id || ''))) throw new HttpError(400, 'Prezentare invalidă');
    out.id = l.id;
  } else throw new HttpError(400, 'Tip de lucrare necunoscut');
  if (JSON.stringify(out).length > MAX_LUCRARE) throw new HttpError(413, 'Lucrarea este prea mare (maximum 3 MB). Micșorează imaginile sau scurtează sunetul.');
  return out;
}

async function sarcinaProfesorului(pid, sid) {
  if (!SARCINA_ID.test(sid)) throw new HttpError(404, 'Sarcina nu există');
  const [s] = await query('SELECT s.* FROM sarcini s JOIN clase c ON c.id = s.clasa_id WHERE s.id = $1 AND c.profesor_id = $2', [sid, pid]);
  if (!s) throw new HttpError(404, 'Sarcina nu există');
  return s;
}
async function sarcinaElevului(eid, sid) {
  if (!SARCINA_ID.test(sid)) throw new HttpError(404, 'Sarcina nu există');
  const [s] = await query('SELECT s.* FROM sarcini s JOIN elevi e ON e.clasa_id = s.clasa_id WHERE s.id = $1 AND e.id = $2', [sid, eid]);
  if (!s) throw new HttpError(404, 'Sarcina nu există');
  return s;
}
const evaluarePublica = (p) => (p ? { predatLa: p.predat_la, nota: num(p.nota), feedback: p.feedback, evaluatLa: p.evaluat_la } : null);

// ---------- Escape room cu cod (profesorul creează, elevii intră fără cont) ----------
const MAX_ESCAPE = 30;
const MAX_REZULTATE = 500;
const COD_ESCAPE = /^[A-Z2-9]{6}$/;
function intrebariEscape(v) {
  if (!Array.isArray(v) || v.length < 6 || v.length > 30) throw new HttpError(400, 'Un escape room are între 6 și 30 de întrebări');
  return v.map((x, i) => {
    const nr = `Întrebarea ${i + 1}`;
    if (!x || typeof x !== 'object') throw new HttpError(400, `${nr} este invalidă`);
    const q = text(x.q, `${nr} – enunț`, 5, 300);
    if (!Array.isArray(x.o) || x.o.length < 2 || x.o.length > 4) throw new HttpError(400, `${nr} trebuie să aibă 2–4 variante`);
    const o = x.o.map((t, j) => text(t, `${nr} – varianta ${j + 1}`, 1, 120));
    if (new Set(o.map((t) => t.toLowerCase())).size !== o.length) throw new HttpError(400, `${nr} are variante identice`);
    const c = intreg(x.c, 0, o.length - 1);
    const e = x.e == null || x.e === '' ? '' : text(x.e, `${nr} – explicație`, 1, 300);
    return { q, o, c, e };
  });
}
const escapePublic = (r) => ({ id: r.id, cod: r.cod, titlu: r.titlu, deschis: r.deschis, nrIntrebari: Array.isArray(r.intrebari) ? r.intrebari.length : undefined, creatLa: r.creat_la });
async function escapeAlProfesorului(pid, id) {
  if (!SARCINA_ID.test(id)) throw new HttpError(404, 'Escape room-ul nu există');
  const [r] = await query('SELECT * FROM escape_room WHERE id = $1 AND profesor_id = $2', [id, pid]);
  if (!r) throw new HttpError(404, 'Escape room-ul nu există');
  return r;
}

ruta('GET', /^\/api\/profesor\/escape$/, async (req) => {
  const pid = await cere(req, 'profesor');
  const rows = await query(
    `SELECT r.*, jsonb_array_length(r.intrebari) AS nr, count(z.id)::int AS jucatori, round(avg(z.corecte * 100.0 / z.total))::int AS medie,
            (count(z.id) FILTER (WHERE z.corecte * 100.0 / z.total > 90))::int AS zece
       FROM escape_room r LEFT JOIN escape_rezultat z ON z.room_id = r.id WHERE r.profesor_id = $1 GROUP BY r.id ORDER BY r.creat_la DESC`,
    [pid],
  );
  return rows.map((r) => ({ ...escapePublic(r), nrIntrebari: r.nr, jucatori: r.jucatori, medie: r.medie, zece: r.zece }));
});

ruta('POST', /^\/api\/profesor\/escape$/, async (req) => {
  const pid = await cere(req, 'profesor');
  const b = await readBody(req, 128 * 1024);
  const titlu = text(b.titlu, 'titlu', 3, 80);
  const intrebari = intrebariEscape(b.intrebari);
  const [{ n }] = await query('SELECT count(*)::int AS n FROM escape_room WHERE profesor_id = $1', [pid]);
  if (n >= MAX_ESCAPE) throw new HttpError(409, `Poți avea cel mult ${MAX_ESCAPE} de escape room-uri. Șterge câteva vechi.`);
  for (let incercare = 0; incercare < 8; incercare++) {
    const rows = await query('INSERT INTO escape_room (profesor_id, cod, titlu, intrebari) VALUES ($1, $2, $3, $4::jsonb) ON CONFLICT (cod) DO NOTHING RETURNING *', [pid, aleator(6), titlu, JSON.stringify(intrebari)]);
    if (rows.length) return escapePublic(rows[0]);
  }
  throw new HttpError(500, 'Nu am putut genera un cod. Încearcă din nou.');
});

ruta('GET', /^\/api\/profesor\/escape\/([\w-]+)$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const r = await escapeAlProfesorului(pid, id);
  const rezultate = await query('SELECT nume, corecte, total, la FROM escape_rezultat WHERE room_id = $1 ORDER BY la DESC LIMIT 200', [r.id]);
  return { ...escapePublic(r), intrebari: r.intrebari, rezultate };
});

ruta('POST', /^\/api\/profesor\/escape\/([\w-]+)\/stare$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const r = await escapeAlProfesorului(pid, id);
  const b = await readBody(req);
  if (typeof b.deschis !== 'boolean') throw new HttpError(400, 'Starea trebuie să fie true sau false');
  const [u] = await query('UPDATE escape_room SET deschis = $2 WHERE id = $1 RETURNING *', [r.id, b.deschis]);
  return escapePublic(u);
});

ruta('DELETE', /^\/api\/profesor\/escape\/([\w-]+)$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const r = await escapeAlProfesorului(pid, id);
  await query('DELETE FROM escape_room WHERE id = $1', [r.id]);
  return { ok: true };
});

// Public, fără cont: elevul scrie doar codul primit de la profesor.
async function escapeDupaCod(cod) {
  const c = String(cod || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!COD_ESCAPE.test(c)) throw new HttpError(404, 'Codul nu există sau escape room-ul este închis');
  const [r] = await query('SELECT * FROM escape_room WHERE cod = $1 AND deschis', [c]);
  if (!r) throw new HttpError(404, 'Codul nu există sau escape room-ul este închis');
  return r;
}
ruta('GET', /^\/api\/escape\/([\w-]+)$/, async (req, [, cod]) => {
  const r = await escapeDupaCod(cod);
  return { cod: r.cod, titlu: r.titlu, intrebari: r.intrebari };
});
ruta('POST', /^\/api\/escape\/([\w-]+)\/rezultat$/, async (req, [, cod]) => {
  const r = await escapeDupaCod(cod);
  const b = await readBody(req);
  const nume = text(b.nume, 'nume', 1, 40).replace(/[<>]/g, '');
  const total = r.intrebari.length;
  if (Number(b.total) !== total) throw new HttpError(400, 'Rezultat invalid');
  const corecte = intreg(b.corecte, 0, total);
  const [{ n }] = await query('SELECT count(*)::int AS n FROM escape_rezultat WHERE room_id = $1', [r.id]);
  if (n >= MAX_REZULTATE) throw new HttpError(409, 'S-a atins numărul maxim de rezultate pentru acest escape room');
  await query('INSERT INTO escape_rezultat (room_id, nume, corecte, total) VALUES ($1, $2, $3, $4)', [r.id, nume, corecte, total]);
  return { ok: true };
});

ruta('GET', /^\/api\/profesor\/clase\/([\w-]+)\/sarcini$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const rows = await query(
    `SELECT s.*, count(p.elev_id)::int AS predate, count(p.evaluat_la)::int AS evaluate,
            (SELECT count(*) FROM elevi e WHERE e.clasa_id = s.clasa_id)::int AS elevi
       FROM sarcini s LEFT JOIN predari p ON p.sarcina_id = s.id WHERE s.clasa_id = $1 GROUP BY s.id ORDER BY s.creat_la DESC`,
    [c.id],
  );
  return rows.map((s) => ({ ...sarcinaPublica(s), predate: s.predate, evaluate: s.evaluate, elevi: s.elevi }));
});

ruta('POST', /^\/api\/profesor\/clase\/([\w-]+)\/sarcini$/, async (req, [, id]) => {
  const pid = await cere(req, 'profesor');
  const c = await clasaProfesorului(pid, id);
  const d = sarcinaDinCerere(await readBody(req));
  const [{ n }] = await query('SELECT count(*)::int AS n FROM sarcini WHERE clasa_id = $1', [c.id]);
  if (n >= MAX_SARCINI) throw new HttpError(409, `O clasă poate avea cel mult ${MAX_SARCINI} de sarcini. Șterge câteva vechi.`);
  const [s] = await query(
    'INSERT INTO sarcini (clasa_id, titlu, instructiuni, material_id, aplicatie, termen) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [c.id, d.titlu, d.instructiuni, d.material, d.aplicatie, d.termen],
  );
  return sarcinaPublica(s);
});

ruta('GET', /^\/api\/profesor\/sarcini\/([\w-]+)$/, async (req, [, sid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  const elevi = await query(
    `SELECT e.id, e.pseudonim, p.raspuns, p.predat_la, p.nota, p.feedback, p.evaluat_la, p.lucrare->>'tip' AS tip_lucrare, p.lucrare->>'titlu' AS titlu_lucrare,
            pr.stare AS stare_lectie, pr.rezolvate, pr.total
       FROM elevi e LEFT JOIN predari p ON p.elev_id = e.id AND p.sarcina_id = $2
       LEFT JOIN progres pr ON pr.elev_id = e.id AND pr.material_id = $3
      WHERE e.clasa_id = $1 ORDER BY lower(e.pseudonim)`,
    [s.clasa_id, s.id, s.material_id || ''],
  );
  return { sarcina: sarcinaPublica(s), elevi: elevi.map((e) => ({ ...e, nota: num(e.nota) })) };
});

ruta('GET', /^\/api\/profesor\/sarcini\/([\w-]+)\/elevi\/([\w-]+)$/, async (req, [, sid, eid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  const e = await elevulProfesorului(pid, eid);
  if (e.clasa_id !== s.clasa_id) throw new HttpError(404, 'Elevul nu există');
  const [p] = await query('SELECT * FROM predari WHERE sarcina_id = $1 AND elev_id = $2', [s.id, e.id]);
  return { elev: { id: e.id, pseudonim: e.pseudonim }, predare: p ? { raspuns: p.raspuns, lucrare: p.lucrare, ...evaluarePublica(p) } : null };
});

ruta('POST', /^\/api\/profesor\/sarcini\/([\w-]+)\/elevi\/([\w-]+)\/evaluare$/, async (req, [, sid, eid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  const e = await elevulProfesorului(pid, eid);
  if (e.clasa_id !== s.clasa_id) throw new HttpError(404, 'Elevul nu există');
  const b = await readBody(req);
  const nota = b.nota === null || b.nota === '' || b.nota === undefined ? null : Number(b.nota);
  if (nota !== null && !(nota >= 1 && nota <= 10)) throw new HttpError(400, 'Nota trebuie să fie între 1 și 10');
  const feedback = typeof b.feedback === 'string' ? b.feedback.trim().slice(0, 2000) : '';
  const [p] = await query(
    `UPDATE predari SET nota = $3, feedback = NULLIF($4, ''), evaluat_la = CASE WHEN $3::numeric IS NULL AND $4 = '' THEN NULL ELSE now() END
      WHERE sarcina_id = $1 AND elev_id = $2 RETURNING *`,
    [s.id, e.id, nota === null ? null : Math.round(nota * 100) / 100, feedback],
  );
  if (!p) throw new HttpError(404, 'Elevul nu a predat încă');
  return evaluarePublica(p);
});

// Retrimite elevului lucrarea, ca s-o refacă (șterge evaluarea, păstrează lucrarea).
ruta('POST', /^\/api\/profesor\/sarcini\/([\w-]+)\/elevi\/([\w-]+)\/redeschide$/, async (req, [, sid, eid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  const e = await elevulProfesorului(pid, eid);
  await query('UPDATE predari SET nota = NULL, feedback = NULL, evaluat_la = NULL WHERE sarcina_id = $1 AND elev_id = $2', [s.id, e.id]);
  return { ok: true };
});

ruta('POST', /^\/api\/profesor\/sarcini\/([\w-]+)\/stare$/, async (req, [, sid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  const b = await readBody(req);
  const d = b.titlu !== undefined ? sarcinaDinCerere({ ...sarcinaPublica(s), ...b }) : null;
  const [n] = await query(
    `UPDATE sarcini SET deschisa = $2, titlu = COALESCE($3, titlu), instructiuni = COALESCE($4, instructiuni), termen = CASE WHEN $5 THEN $6::timestamptz ELSE termen END
      WHERE id = $1 RETURNING *`,
    [s.id, b.deschisa === undefined ? s.deschisa : Boolean(b.deschisa), d?.titlu ?? null, d?.instructiuni ?? null, Boolean(d), d?.termen ?? null],
  );
  return sarcinaPublica(n);
});

ruta('DELETE', /^\/api\/profesor\/sarcini\/([\w-]+)$/, async (req, [, sid]) => {
  const pid = await cere(req, 'profesor');
  const s = await sarcinaProfesorului(pid, sid);
  await query('DELETE FROM sarcini WHERE id = $1', [s.id]);
  return { ok: true };
});

ruta('GET', /^\/api\/elev\/sarcini$/, async (req) => {
  const eid = await cere(req, 'elev');
  const rows = await query(
    `SELECT s.*, p.predat_la, p.nota, p.feedback, p.evaluat_la FROM sarcini s JOIN elevi e ON e.clasa_id = s.clasa_id
       LEFT JOIN predari p ON p.sarcina_id = s.id AND p.elev_id = e.id
      WHERE e.id = $1 AND (s.deschisa OR p.predat_la IS NOT NULL) ORDER BY s.creat_la DESC`,
    [eid],
  );
  return rows.map((s) => ({ ...sarcinaPublica(s), predare: evaluarePublica(s.predat_la ? s : null) }));
});

ruta('GET', /^\/api\/elev\/sarcini\/([\w-]+)$/, async (req, [, sid]) => {
  const eid = await cere(req, 'elev');
  const s = await sarcinaElevului(eid, sid);
  const [p] = await query('SELECT * FROM predari WHERE sarcina_id = $1 AND elev_id = $2', [s.id, eid]);
  return { sarcina: sarcinaPublica(s), predare: p ? { raspuns: p.raspuns, lucrare: p.lucrare, ...evaluarePublica(p) } : null };
});

ruta('POST', /^\/api\/elev\/sarcini\/([\w-]+)\/predare$/, async (req, [, sid]) => {
  const eid = await cere(req, 'elev');
  const s = await sarcinaElevului(eid, sid);
  if (!s.deschisa) throw new HttpError(409, 'Sarcina a fost închisă de profesor');
  const b = await readBody(req, MAX_LUCRARE + 64 * 1024);
  const raspuns = typeof b.raspuns === 'string' ? b.raspuns.trim().slice(0, 10000) : '';
  const lucrare = lucrareDinCerere(b.lucrare);
  const [vechi] = await query('SELECT raspuns, lucrare, evaluat_la FROM predari WHERE sarcina_id = $1 AND elev_id = $2', [s.id, eid]);
  if (vechi?.evaluat_la) throw new HttpError(409, 'Profesorul a evaluat deja lucrarea. Dacă vrei s-o refaci, roagă-l să ți-o redeschidă.');
  if (!raspuns && !lucrare && !vechi) throw new HttpError(400, 'Scrie un răspuns sau trimite o lucrare');
  const [p] = await query(
    `INSERT INTO predari (sarcina_id, elev_id, raspuns, lucrare) VALUES ($1, $2, $3, $4)
     ON CONFLICT (sarcina_id, elev_id) DO UPDATE SET raspuns = CASE WHEN $3 = '' THEN predari.raspuns ELSE $3 END, lucrare = COALESCE($4, predari.lucrare), predat_la = now()
     RETURNING *`,
    [s.id, eid, raspuns, lucrare],
  );
  return { raspuns: p.raspuns, lucrare: p.lucrare, ...evaluarePublica(p), intarziat: Boolean(s.termen && new Date(p.predat_la) > new Date(s.termen)) };
});

// ---------- Handler ----------
function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body));
}

// ---------- Resurse pentru profesori (doar cu cont de profesor) ----------
// Lista și fișierele sunt generate la construire în lib/generated/resurse*; nu există nicio copie publică.
const fs = require('fs');
const path = require('path');
let RESURSE;
function resurse() {
  if (!RESURSE) {
    try { RESURSE = require('./generated/resurse.json'); } catch { RESURSE = []; }
  }
  return RESURSE;
}
ruta('GET', /^\/api\/profesor\/resurse$/, async (req) => {
  await cere(req, 'profesor');
  return resurse();
});
ruta('GET', /^\/api\/profesor\/resurse\/fisier\/([^/]+)$/, async (req, [, nume]) => {
  await cere(req, 'profesor');
  const n = decodeURIComponent(nume);
  if (!resurse().some((r) => r.fisiere.some((f) => f.nume === n))) throw new HttpError(404, 'Fișierul nu există');
  return { __fisier: path.join(__dirname, 'generated', 'resurse', n), nume: n };
});

const TIPURI_FISIER = { pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' };

async function handler(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');
  const r = rute.find((x) => x.metoda === req.method && x.tipar.test(pathname));
  if (!r) return send(res, 404, { error: 'Rută inexistentă' });
  try {
    const rez = await r.fn(req, pathname.match(r.tipar));
    if (rez && rez.__fisier) {
      const buf = fs.readFileSync(rez.__fisier);
      res.writeHead(200, { 'Content-Type': TIPURI_FISIER[path.extname(rez.nume).slice(1)] || 'application/octet-stream', 'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(rez.nume)}`, 'Content-Length': buf.length, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' });
      return void res.end(buf);
    }
    send(res, 200, rez);
  } catch (e) {
    if (e instanceof HttpError) return send(res, e.status, { error: e.message });
    if (e.code === 'NO_DB') return send(res, 503, { error: 'Baza de date nu este configurată (lipsește DATABASE_URL).' });
    console.error(e);
    send(res, 500, { error: 'Eroare internă' });
  }
}

module.exports = { handler, setTeste };
