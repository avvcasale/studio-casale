# Database D1 e pannello admin

## Configurazione

Copia `.dev.vars.example` in `.dev.vars` per lo sviluppo locale e valorizza:

- `AUTH_SECRET`: segreto casuale per la sessione JWT (almeno 32 caratteri).
- `AUTH_TRUST_HOST=true`: necessario dietro il proxy Cloudflare.
- `SITE_URL`: URL canonico; ora è configurato sul Worker `workers.dev`. Quando
  colleghi un dominio personalizzato, aggiorna la variabile nel Worker e nella
  build.
- `ADMIN_EMAIL`: email autorizzata al login.
- `ADMIN_NAME` e `ADMIN_PASSWORD`: usati solo per creare l'admin; password
  minima di 12 caratteri.
- `RESEND_API_KEY`: chiave server-side per il form contatti.

Non aggiungere segreti al file `wrangler.jsonc` o al repository. In produzione,
configura `AUTH_SECRET`, `ADMIN_EMAIL` e `RESEND_API_KEY` con `wrangler secret`.

## Migrazioni

Il binding D1 `DB` è configurato in `wrangler.jsonc`. Applica le migrazioni
locali prima di avviare l'app:

```bash
npm run db:migrate:local
npm run dev
```

Per il database Cloudflare:

```bash
npx wrangler login
npm run db:migrate:remote
```

Le migrazioni versionate in `db/migrations` vengono applicate esplicitamente;
non vengono eseguite dal build o dal deploy.

## Primo amministratore

Inserisci `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` nel file `.dev.vars` o
`.env.local`, quindi esegui una sola volta il comando corrispondente:

```bash
npm run db:seed-admin:local
npm run db:seed-admin:remote
```

Il seed salva solo un hash bcrypt. In produzione, esegui il seed remoto da una
macchina fidata dopo aver configurato Wrangler. Rimuovi `ADMIN_PASSWORD` dopo
aver creato l'account.

## Pannello

- Login: `/admin/login`
- Gestione sentenze: `/admin`
- Auth.js usa sessioni JWT.
- `proxy.ts` controlla il JWT; pagina e Server Actions verificano nuovamente il
  ruolo admin lato server.
- I tentativi di login sono limitati per IP; viene memorizzato solo un digest
  HMAC dell'indirizzo.
