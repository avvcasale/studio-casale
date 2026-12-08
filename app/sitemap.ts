import type { MetadataRoute } from "next";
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
    url: getCanonical("/aree-di-attivita"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: getCanonical("/tutela-dei-diritti-delle-donne"),
    changeFrequency: "monthly",
    priority: 0.7,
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
