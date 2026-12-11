import { env } from "cloudflare:workers";
import { createDb } from "@/db";
import { SITE_URL } from "@/lib/seo";
import { getSentenzePubbliche } from "@/lib/sentenze";

const publicPaths = [
  ["/", "monthly", "1.0"],
  ["/il-professionista", "yearly", "0.7"],
  ["/aree-di-attivita", "monthly", "0.8"],
  ["/tutela-dei-diritti-delle-donne", "monthly", "0.7"],
  ["/approfondimenti", "weekly", "0.8"],
  ["/contatti", "yearly", "0.8"],
  ["/privacy", "yearly", "0.2"],
] as const;

export async function GET() {
  const entries = await getSentenzePubbliche(createDb(env.DB));
  const urls = [
    ...publicPaths.map(
      ([path, frequency, priority]) =>
        `<url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc><changefreq>${frequency}</changefreq><priority>${priority}</priority></url>`,
    ),
    ...entries.map(
      (entry) =>
        `<url><loc>${escapeXml(`${SITE_URL}/approfondimenti/${entry.slug}`)}</loc><lastmod>${entry.updatedAt.toISOString()}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    ),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
