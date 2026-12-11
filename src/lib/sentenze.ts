import type { AppDatabase } from "@/db";
import { sentenze } from "@/db/schema";
import { count, desc, eq } from "drizzle-orm";

export type PublicSentenza = Pick<
  typeof sentenze.$inferSelect,
  | "id"
  | "title"
  | "slug"
  | "referendum"
  | "category"
  | "date"
  | "highlight"
  | "updatedAt"
>;

export async function getSentenzePubbliche(db: AppDatabase) {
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

export async function getSentenzePubblichePage(
  db: AppDatabase,
  page: number,
  pageSize: number,
) {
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

export async function getSentenzaPubblicaBySlug(db: AppDatabase, slug: string) {
  const [sentenza] = await db
    .select()
    .from(sentenze)
    .where(eq(sentenze.slug, slug))
    .limit(1);

  return sentenza ?? null;
}
