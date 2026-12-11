This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## SEO

- `lib/seo.ts` defines the canonical public domain, shared page metadata, Open Graph and Twitter metadata. Keep `SITE_URL` set to the primary production domain, not a Vercel preview URL.
- The root metadata emits Google's site verification tag with the token configured in `lib/seo.ts`.
- Public pages declare their canonical URL using the shared metadata helper. The site also publishes `/robots.txt`, `/sitemap.xml` and `/manifest.webmanifest`.
- The sitemap includes published legal insights from the database, so `DATABASE_URL` must be configured in the production environment.
- After deployment, verify the domain in Google Search Console and submit `https://avvocatoattardi.com/sitemap.xml`.

## Checks

Run `npm test` to execute unit tests and `npm run lint` to check code style.

## Contact form

The `/contatti` form sends messages through Resend. Configure `RESEND_API_KEY`,
in the deployment environment. The sender and recipient addresses are set in
`app/(site)/contatti/actions.ts`; Resend requires the sender domain to be
verified. The API key must remain server-side and must not use a `NEXT_PUBLIC_`
prefix.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
