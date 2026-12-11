# Studio Legale Casale

Sito Astro renderizzato su Cloudflare Workers, con contenuti e pannello
amministrativo su Cloudflare D1.

## Avvio locale

```bash
npm install
cp .dev.vars.example .dev.vars
# Sostituire i valori di esempio in .dev.vars
npm run db:migrate:local
npm run dev
```

Il database locale D1 è gestito da Wrangler in `.wrangler/`. Per accedere al
pannello serve un account amministratore: configurare le variabili indicate in
[README-ADMIN.md](./README-ADMIN.md) e creare l'account locale con
`npm run db:seed-admin:local`.

## Cloudflare e D1

1. Creare il database con `npx wrangler d1 create studio-casale`.
2. Copiare l'ID restituito in `wrangler.jsonc`, nel campo `database_id`.
3. Eseguire `npm run db:migrate:remote` per creare lo schema D1 remoto.
4. Configurare i segreti Cloudflare e pubblicare con `npm run build` e
   `npx wrangler deploy`.

Le migrazioni creano lo schema; non copiano automaticamente i dati già presenti
nel database PostgreSQL precedente. Prima di dismetterlo, esportare e importare
in D1 le sentenze esistenti, preservando `id` e `slug`; `date` deve essere
`YYYY-MM-DD`, `comment` JSON valido e i campi `created_at`/`updated_at` sono
timestamp Unix in millisecondi.

## SEO

`src/lib/seo.ts` contiene l'URL canonico (`https://avvocatoattardi.com`) e i
metadati condivisi. Il sito pubblica `/robots.txt`, `/sitemap.xml` e
`/manifest.webmanifest`; la sitemap legge le sentenze da D1.

## Verifiche

```bash
npm test
npm run lint
npm run build
```
