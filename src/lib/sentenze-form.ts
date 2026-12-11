export type SentenzaValues = {
  title: string;
  slug: string;
  referendum: string;
  category: string;
  date: string;
  highlight: string;
  comment: unknown;
};

export type SentenzaFormResult =
  | { error: string; values: Record<string, string> }
  | { data: SentenzaValues; values: Record<string, string> };

export function parseSentenza(formData: FormData): SentenzaFormResult {
  const title = getText(formData, "title");
  const slug = getText(formData, "slug");
  const referendum = getText(formData, "referendum");
  const category = getText(formData, "category");
  const date = getText(formData, "date");
  const highlight = getText(formData, "highlight");
  const commentText = getText(formData, "comment");
  const values = {
    title,
    slug,
    referendum,
    category,
    date,
    highlight,
    comment: commentText,
  };

  if (title.length < 5 || title.length > 160) {
    return { error: "Il titolo deve avere da 5 a 160 caratteri.", values };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 96) {
    return {
      error:
        "Lo slug deve contenere solo lettere minuscole, numeri e trattini (max 96 caratteri).",
      values,
    };
  }
  if (referendum.length < 1 || referendum.length > 120) {
    return { error: "Il riferimento deve avere al massimo 120 caratteri.", values };
  }
  if (category.length < 1 || category.length > 80) {
    return { error: "La materia deve avere al massimo 80 caratteri.", values };
  }
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T00:00:00Z`)
    : null;
  if (
    !parsedDate ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    return { error: "Inserisci una data valida.", values };
  }
  if (!highlight || highlight.length > 1000) {
    return {
      error: "La sintesi è obbligatoria e deve avere al massimo 1000 caratteri.",
      values,
    };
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

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}
