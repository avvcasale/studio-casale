import type { MetadataRoute } from "next";
import { expertises } from "@/lib/data";
import { getSentenzePubbliche } from "@/lib/sentenze";
import { getCanonical } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const publicPages: MetadataRoute.Sitemap = [
  { url: getCanonical(), changeFrequency: "monthly", priority: 1 },
  {
    url: getCanonical("/il-professionista"),
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    url: getCanonical("/servizi-per-i-clienti"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: getCanonical("/servizi-per-le-aziende"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: getCanonical("/approfondimenti"),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: getCanonical("/contatti"),
    changeFrequency: "yearly",
    priority: 0.8,
  },
  {
    url: getCanonical("/privacy"),
    changeFrequency: "yearly",
    priority: 0.2,
  },
  ...expertises.map((expertise) => ({
    url: getCanonical(expertise.url),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sentenze = await getSentenzePubbliche();

  return [
    ...publicPages,
    ...sentenze.map((sentenza) => ({
      url: getCanonical(`/approfondimenti/${sentenza.slug}`),
      lastModified: sentenza.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
