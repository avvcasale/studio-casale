# Gestione amministrativa

## Configurazione locale

Copiare `.dev.vars.example` in `.dev.vars` e impostare:

- `AUTH_SECRET`: segreto casuale di almeno 32 byte, usato per firmare le
  sessioni. Generare con `openssl rand -base64 32`.
- `ADMIN_EMAIL`: email autorizzata per il login.
- `ADMIN_NAME` e `ADMIN_PASSWORD`: usati soltanto per creare il primo account;
  la password deve avere almeno 12 caratteri.
- `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID` e
  `CLOUDFLARE_API_TOKEN`: necessari solo per il comando di seed amministratore.
  Il token deve avere permessi Cloudflare D1 in scrittura.

Applicare lo schema al database locale o remoto:

```bash
npm run db:migrate:local
# oppure, dopo aver configurato wrangler.jsonc:
npm run db:migrate:remote
```

Creare l'amministratore nel database D1 locale:

```bash
npm run db:seed-admin:local
```

Per creare l'amministratore nel database D1 remoto, impostare anche
`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID` e
`CLOUDFLARE_API_TOKEN`, quindi eseguire:

```bash
npm run db:seed-admin
```

Lo script si rifiuta di duplicare l'email e salva esclusivamente un hash bcrypt
della password. Rimuovere `ADMIN_PASSWORD` e `CLOUDFLARE_API_TOKEN` da `.dev.vars`
dopo il seed.

## Produzione

Impostare i segreti con Wrangler, senza inserirli in `wrangler.jsonc` o nel
repository:

```bash
npx wrangler secret put AUTH_SECRET
npx wrangler secret put ADMIN_EMAIL
```

Il login usa un cookie di sessione firmato HMAC, `HttpOnly`, `SameSite=Lax` e
protetto da HTTPS in produzione. Dopo 10 tentativi falliti in 15 minuti,
l'indirizzo IP viene temporaneamente bloccato; D1 conserva solo il digest HMAC
dell'indirizzo, non l'IP in chiaro.

- Login: `/admin/login`
- Gestione e paginazione sentenze: `/admin`
- Creazione e modifica: `/admin/sentenze/...`

Le operazioni amministrative verificano la sessione e l'origine delle richieste
POST lato server.
