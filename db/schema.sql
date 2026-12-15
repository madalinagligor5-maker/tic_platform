-- Schema edudigi (Neon / Lakebase Postgres). Idempotentă: se poate rula de mai multe ori.
-- Rulare: npm run db:migrate (rulează automat și la `npm run build`, dacă există DATABASE_URL).
-- Date minime despre elevi: doar pseudonimul și progresul agregat, fără e-mail sau nume complet.

CREATE TABLE IF NOT EXISTS profesori (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  utilizator    text NOT NULL UNIQUE,
  nume          text NOT NULL,
  parola_hash   text NOT NULL,
  esecuri       int  NOT NULL DEFAULT 0,
  blocat_pana   timestamptz,
  creat_la      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS clase (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profesor_id         uuid NOT NULL REFERENCES profesori(id) ON DELETE CASCADE,
  nume                text NOT NULL,
  clasa               smallint NOT NULL CHECK (clasa BETWEEN 5 AND 12),
  cod                 text NOT NULL UNIQUE,
  inscriere_deschisa  boolean NOT NULL DEFAULT true,
  creat_la            timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS clase_profesor_idx ON clase (profesor_id);

CREATE TABLE IF NOT EXISTS elevi (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clasa_id       uuid NOT NULL REFERENCES clase(id) ON DELETE CASCADE,
  pseudonim      text NOT NULL,
  pin_hash       text NOT NULL,
  esecuri        int  NOT NULL DEFAULT 0,
  blocat_pana    timestamptz,
  ultima_logare  timestamptz,
  creat_la       timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS elevi_pseudonim_idx ON elevi (clasa_id, lower(pseudonim));

CREATE TABLE IF NOT EXISTS sesiuni (
  token_hash      text PRIMARY KEY,
  rol             text NOT NULL CHECK (rol IN ('profesor', 'elev')),
  utilizator_id   uuid NOT NULL,
  expira_la       timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sesiuni_utilizator_idx ON sesiuni (utilizator_id);
CREATE INDEX IF NOT EXISTS sesiuni_expira_idx ON sesiuni (expira_la);

-- Sesiunile se șterg odată cu profesorul sau elevul lor (și când profesorul e șters, prin clase → elevi).
-- utilizator_id indică fie un profesor, fie un elev, așa că cheile străine stau pe două coloane generate din rol.
-- Mai întâi se șterg sesiunile rămase fără utilizator, altfel cheile străine nu s-ar putea adăuga.
DELETE FROM sesiuni s
WHERE (s.rol = 'profesor' AND NOT EXISTS (SELECT 1 FROM profesori p WHERE p.id = s.utilizator_id))
   OR (s.rol = 'elev' AND NOT EXISTS (SELECT 1 FROM elevi e WHERE e.id = s.utilizator_id));
ALTER TABLE sesiuni ADD COLUMN IF NOT EXISTS profesor_id uuid
  GENERATED ALWAYS AS (CASE WHEN rol = 'profesor' THEN utilizator_id END) STORED
  REFERENCES profesori(id) ON DELETE CASCADE;
ALTER TABLE sesiuni ADD COLUMN IF NOT EXISTS elev_id uuid
  GENERATED ALWAYS AS (CASE WHEN rol = 'elev' THEN utilizator_id END) STORED
  REFERENCES elevi(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS sesiuni_profesor_idx ON sesiuni (profesor_id);
CREATE INDEX IF NOT EXISTS sesiuni_elev_idx ON sesiuni (elev_id);

-- Un singur rând pe elev și material: progresul agregat, nu fiecare clic.
CREATE TABLE IF NOT EXISTS progres (
  elev_id        uuid NOT NULL REFERENCES elevi(id) ON DELETE CASCADE,
  material_id    text NOT NULL,
  stare          text NOT NULL CHECK (stare IN ('inceput', 'terminat')),
  rezolvate      int  NOT NULL DEFAULT 0,   -- aplicații rezolvate
  din_prima      int  NOT NULL DEFAULT 0,   -- aplicații rezolvate din prima încercare (punctajul)
  total          int  NOT NULL DEFAULT 0,   -- aplicații în material
  incercari      int  NOT NULL DEFAULT 0,   -- apăsări pe „Verifică” (cumulat)
  secunde        int  NOT NULL DEFAULT 0,   -- timp aproximativ petrecut (cumulat)
  inceput_la     timestamptz NOT NULL DEFAULT now(),
  actualizat_la  timestamptz NOT NULL DEFAULT now(),
  terminat_la    timestamptz,
  PRIMARY KEY (elev_id, material_id)
);

-- Teste lansate de profesor unei clase. Testul (cu răspunsuri) stă în lib/generated/teste.json, nu în bază.
CREATE TABLE IF NOT EXISTS lansari (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clasa_id          uuid NOT NULL REFERENCES clase(id) ON DELETE CASCADE,
  test_id           text NOT NULL,
  titlu             text NOT NULL,
  timp_minute       int,                          -- NULL = fără limită de timp
  arata_rezultate   boolean NOT NULL DEFAULT true, -- elevul își vede punctajul după predare
  deschisa          boolean NOT NULL DEFAULT true,
  creat_la          timestamptz NOT NULL DEFAULT now(),
  oprit_la          timestamptz
);
CREATE INDEX IF NOT EXISTS lansari_clasa_idx ON lansari (clasa_id);

-- Un rând pe elev și lansare: răspunsurile și punctajul.
CREATE TABLE IF NOT EXISTS rezultate (
  lansare_id   uuid NOT NULL REFERENCES lansari(id) ON DELETE CASCADE,
  elev_id      uuid NOT NULL REFERENCES elevi(id) ON DELETE CASCADE,
  inceput_la   timestamptz NOT NULL DEFAULT now(),
  predat_la    timestamptz,
  raspunsuri   jsonb,
  manual       jsonb NOT NULL DEFAULT '{}',        -- punctajele date de profesor (eseu): { "indexItem": puncte }
  detalii      jsonb,
  punctaj      numeric,
  total        numeric,
  PRIMARY KEY (lansare_id, elev_id)
);

-- Prezentările făcute de elevi în Atelier. Conținutul (diapozitive, imagini mici) e verificat de API înainte de salvare.
CREATE TABLE IF NOT EXISTS prezentari (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  elev_id        uuid NOT NULL REFERENCES elevi(id) ON DELETE CASCADE,
  titlu          text NOT NULL,
  continut       jsonb NOT NULL,
  creat_la       timestamptz NOT NULL DEFAULT now(),
  actualizat_la  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS prezentari_elev_idx ON prezentari (elev_id);

-- Sarcini de lucru date de profesor unei clase: o lecție de parcurs și/sau o lucrare făcută într-o aplicație.
CREATE TABLE IF NOT EXISTS sarcini (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clasa_id      uuid NOT NULL REFERENCES clase(id) ON DELETE CASCADE,
  titlu         text NOT NULL,
  instructiuni  text NOT NULL DEFAULT '',
  material_id   text,                 -- lecția de parcurs (opțional)
  aplicatie     text,                 -- aplicația în care se lucrează (opțional): desen, posta, audio, cpp, html, text, tabel
  termen        timestamptz,          -- NULL = fără termen
  deschisa      boolean NOT NULL DEFAULT true,
  creat_la      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sarcini_clasa_idx ON sarcini (clasa_id);

-- Ce a predat elevul la o sarcină și cum a evaluat-o profesorul.
CREATE TABLE IF NOT EXISTS predari (
  sarcina_id    uuid NOT NULL REFERENCES sarcini(id) ON DELETE CASCADE,
  elev_id       uuid NOT NULL REFERENCES elevi(id) ON DELETE CASCADE,
  raspuns       text NOT NULL DEFAULT '',
  lucrare       jsonb,                -- { aplicatie, titlu, tip, date, ... } verificată de API
  predat_la     timestamptz NOT NULL DEFAULT now(),
  nota          numeric(4,2),
  feedback      text,
  evaluat_la    timestamptz,
  PRIMARY KEY (sarcina_id, elev_id)
);

-- Escape room-uri create de profesor: elevii intră cu un cod scurt, fără cont.
CREATE TABLE IF NOT EXISTS escape_room (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profesor_id  uuid NOT NULL REFERENCES profesori(id) ON DELETE CASCADE,
  cod          text NOT NULL UNIQUE,
  titlu        text NOT NULL,
  intrebari    jsonb NOT NULL,          -- [{ q, o:[2-4 variante], c:indexul corect, e:explicație }]
  deschis      boolean NOT NULL DEFAULT true,
  creat_la     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS escape_room_prof_idx ON escape_room (profesor_id);

-- Rezultatele jucătorilor (nume sau echipă, fără cont). Scorul e raportat de joc, deci orientativ.
CREATE TABLE IF NOT EXISTS escape_rezultat (
  id        bigserial PRIMARY KEY,
  room_id   uuid NOT NULL REFERENCES escape_room(id) ON DELETE CASCADE,
  nume      text NOT NULL,
  corecte   integer NOT NULL,
  total     integer NOT NULL,
  la        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS escape_rezultat_room_idx ON escape_rezultat (room_id);
