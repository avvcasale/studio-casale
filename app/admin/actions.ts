"use server";

import { auth } from "@/auth";
import { getDb } from "@/db";
import { sentenze } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type SentenzaFormState = {
  error?: string;
  values?: Record<string, string>;
};

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseSentenza(formData: FormData):
  | { error: string; values: Record<string, string>; data?: never }
  | { values: Record<string, string>; data: {
      title: string;
      slug: string;
      referendum: string;
      category: string;
      date: string;
      highlight: string;
      comment: object;
    }; error?: never } {
  const title = getText(formData, "title");
  const slug = getText(formData, "slug");
  const referendum = getText(formData, "referendum");
  const category = getText(formData, "category");
  const date = getText(formData, "date");
  const highlight = getText(formData, "highlight");
  const commentText = getText(formData, "comment");
  const values = { title, slug, referendum, category, date, highlight, comment: commentText };

  if (title.length < 5 || title.length > 160) {
    return { error: "Il titolo deve avere da 5 a 160 caratteri.", values };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 96) {
    return {
      error: "Lo slug deve contenere solo lettere minuscole, numeri e trattini (max 96 caratteri).",
      values,
    };
  }
  if (referendum.length < 1 || referendum.length > 120) {
    return { error: "Il riferimento deve avere al massimo 120 caratteri.", values };
  }
  if (category.length < 1 || category.length > 80) {
    return { error: "La materia deve avere al massimo 80 caratteri.", values };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    return { error: "Inserisci una data valida.", values };
  }
  if (!highlight || highlight.length > 1000) {
    return { error: "La sintesi è obbligatoria e deve avere al massimo 1000 caratteri.", values };
  }

  let comment: unknown;
  if (!commentText) {
    comment = [];
  } else {
    try {
      comment = JSON.parse(commentText);
    } catch {
      comment = commentText
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph) => ({
          _type: "block",
          children: [{ _type: "span", text: paragraph, marks: [] }],
          markDefs: [],
          style: "normal",
        }));
    }
  }

  if (comment === null || typeof comment !== "object") {
    return { error: "Il commento JSON deve essere un oggetto o un array.", values };
  }

  return {
    values,
    data: { title, slug, referendum, category, date, highlight, comment },
  };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return false;
  }
  return true;
}

export async function createSentenza(
  _previousState: SentenzaFormState,
  formData: FormData,
): Promise<SentenzaFormState> {
  if (!(await requireAdmin())) return { error: "Sessione non valida. Accedi di nuovo." };
  const parsed = parseSentenza(formData);
  if (parsed.error || !parsed.data) return { error: parsed.error ?? "Dati non validi.", values: parsed.values };

  const db = getDb();
  const now = new Date();
  try {
    await db.insert(sentenze).values({
      ...parsed.data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: "Questo slug è già utilizzato. Scegline uno diverso.", values: parsed.values };
    }
    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/approfondimenti");
  redirect("/admin");
}

export async function updateSentenza(
  id: string,
  _previousState: SentenzaFormState,
  formData: FormData,
): Promise<SentenzaFormState> {
  if (!(await requireAdmin())) return { error: "Sessione non valida. Accedi di nuovo." };
  const parsed = parseSentenza(formData);
  if (parsed.error || !parsed.data) return { error: parsed.error ?? "Dati non validi.", values: parsed.values };

  const db = getDb();
  try {
    const [updated] = await db
      .update(sentenze)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(sentenze.id, id))
      .returning({ id: sentenze.id });

    if (!updated) return { error: "Sentenza non trovata.", values: parsed.values };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: "Questo slug è già utilizzato. Scegline uno diverso.", values: parsed.values };
    }
    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/approfondimenti");
  revalidatePath(`/approfondimenti/${parsed.data.slug}`);
  redirect("/admin");
}

export async function deleteSentenza(id: string) {
  if (!(await requireAdmin())) return;
  const db = getDb();
  await db.delete(sentenze).where(eq(sentenze.id, id));
  revalidatePath("/admin");
  revalidatePath("/approfondimenti");
}

function isUniqueViolation(error: unknown) {
  return error instanceof Error &&
    /UNIQUE constraint failed:\s*sentenze\.slug/i.test(error.message);
}
