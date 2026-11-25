# Drizzle, Neon e pannello admin

## Variabili d'ambiente

Crea `.env.local` (non committarlo) a partire da `.env.example` e valorizza:

- `DATABASE_URL`: connection string Neon, preferibilmente pooled per l'applicazione.
- `AUTH_SECRET`: segreto casuale per firmare la sessione JWT. Genera con `openssl rand -base64 32`.
- `ADMIN_EMAIL`: email dell'unico amministratore autorizzato all'accesso.
- `ADMIN_NAME` e `ADMIN_PASSWORD`: usate solo per il seed iniziale; password minima 12 caratteri.

## Database

Dopo aver impostato `DATABASE_URL`:

```bash
npm run db:generate
npm run db:migrate
```

`npm run db:push` è disponibile per prototipazione locale; per ambienti condivisi è preferibile generare e versionare migrazioni.

Prima di distribuire il rate limit del login o modifiche allo schema, applica le migrazioni al database usato in produzione (`DATABASE_URL` Production) con `npm run db:migrate`. Le migrazioni non vengono eseguite automaticamente dal build Vercel.

Il login blocca temporaneamente gli ulteriori tentativi provenienti dallo stesso IP dopo 10 accessi in 15 minuti. Per applicare il limite in modo condiviso fra istanze serverless, il deploy richiede la tabella `admin_login_attempts` creata dalla migrazione versionata. Gli indirizzi IP sono memorizzati solo come digest HMAC, non in chiaro.

## Primo amministratore

La tabella `admins` non abilita registrazioni pubbliche. Inserisci `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` in `.env.local` (la password deve avere almeno 12 caratteri), poi crea l'account una sola volta:

```bash
npm run db:seed-admin
```

Lo script salva nel database soltanto un hash bcrypt e si rifiuta di duplicare un'email già esistente. Rimuovi `ADMIN_PASSWORD` da `.env.local` dopo il seed; mantieni `ADMIN_EMAIL` e `AUTH_SECRET` per il funzionamento dell'app.

## Pannello

- Login: `/admin/login`
- CRUD delle sentenze: `/admin`
- La sessione Auth.js usa JWT.
- `proxy.ts` fa il controllo rapido del JWT; pagina e Server Actions ripetono il controllo admin lato server.
- L'elenco admin è paginato a 20 sentenze per pagina.
- Il campo `comment` viene salvato come JSONB e nel form viene editato come JSON valido (compatibile con la rappresentazione JSON di Portable Text).
