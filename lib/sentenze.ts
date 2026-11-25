import "server-only";

import { cache } from "react";
import { db } from "@/db";
import { sentenze } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function getSentenzePubbliche() {
  return db
    .select({
      id: sentenze.id,
      title: sentenze.title,
      slug: sentenze.slug,
      referendum: sentenze.referendum,
      category: sentenze.category,
      date: sentenze.date,
      highlight: sentenze.highlight,
      updatedAt: sentenze.updatedAt,
    })
    .from(sentenze)
    .orderBy(desc(sentenze.date), desc(sentenze.createdAt));
}

export const getSentenzaPubblicaBySlug = cache(async (slug: string) => {
  const [sentenza] = await db
    .select()
    .from(sentenze)
    .where(eq(sentenze.slug, slug))
    .limit(1);

  return sentenza ?? null;
});
