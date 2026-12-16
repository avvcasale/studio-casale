# Studio Legale Casale

Sito realizzato con Next.js e distribuito su Cloudflare Workers tramite
OpenNext. Il database applicativo è Cloudflare D1.

## Sviluppo locale

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run cf:typegen
npm run db:migrate:local
npm run dev
```

Il sito è disponibile su [http://localhost:3000](http://localhost:3000).
Completa `.dev.vars` con i valori locali necessari; non committare questo file.

## Cloudflare

Il progetto è già configurato per il database D1 `studio-casale`. Per verificare
le migrazioni locali e applicarle al database Cloudflare:

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

Accedi prima a Wrangler con `npx wrangler login`. Configura i segreti di
produzione da terminale, senza inserirli nel repository:

```bash
npx wrangler secret put AUTH_SECRET
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put RESEND_API_KEY
```

Comandi per Cloudflare Workers:

- Build (include il packaging OpenNext): `npm run build`
- Deploy: `npm run deploy`
- Preview locale della build Cloudflare: `npm run preview`

Se Cloudflare separa build e deploy, usa `npm run build` come build command e
`opennextjs-cloudflare deploy` come deploy command. `npm run deploy` esegue
entrambi in sequenza.

Il deploy non applica automaticamente le migrazioni D1.

## SEO e contatti

- `lib/seo.ts` definisce il dominio canonico e i metadati condivisi. `SITE_URL`
  è configurato per la build in `.env.production` e per il Worker in
  `wrangler.jsonc`. Variabili d'ambiente o file locali con priorità superiore
  possono sovrascrivere il valore della build.
- La sitemap include gli approfondimenti pubblicati in D1.
- Il form contatti usa Resend; `RESEND_API_KEY` deve restare un segreto server-side.

## Verifiche

```bash
npm test
npm run lint
```
