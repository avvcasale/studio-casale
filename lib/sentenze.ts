import "server-only";

import { cache } from "react";
import { getDb } from "@/db";
import { sentenze } from "@/db/schema";
import { count, desc, eq } from "drizzle-orm";

export async function getSentenzePubbliche() {
  const db = getDb();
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

export async function getSentenzePubblichePage(page: number, pageSize: number) {
  const db = getDb();
  const [countResult, entries] = await Promise.all([
    db.select({ total: count() }).from(sentenze),
    db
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
      .orderBy(desc(sentenze.date), desc(sentenze.createdAt))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
  ]);
  const [{ total }] = countResult;

  return { entries, total };
}

export const getSentenzaPubblicaBySlug = cache(async (slug: string) => {
  const db = getDb();
  const [sentenza] = await db
    .select()
    .from(sentenze)
    .where(eq(sentenze.slug, slug))
    .limit(1);

  return sentenza ?? null;
});
