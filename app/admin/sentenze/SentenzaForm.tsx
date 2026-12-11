"use client";

import { useActionState } from "react";
import type { sentenze } from "@/db/schema";
import type { InferSelectModel } from "drizzle-orm";
import type { SentenzaFormState } from "@/app/admin/actions";

type Sentenza = InferSelectModel<typeof sentenze>;
type FormAction = (
  previousState: SentenzaFormState,
  formData: FormData,
) => Promise<SentenzaFormState>;

const initialState: SentenzaFormState = {};
const portableTextExample =
  "Inserisci qui il testo della sentenza.\n\nPer iniziare un nuovo paragrafo, lascia una riga vuota.";

type SentenzaFormProps = {
  action: FormAction;
  sentenza?: Sentenza;
  submitLabel: string;
};

export default function SentenzaForm({
  action,
  sentenza,
  submitLabel,
}: SentenzaFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const values = state.values;

  return (
    <form action={formAction} className="space-y-10">
      {/* Alert Errore */}
      {state.error ? (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-sm border border-red-200 bg-red-50/80 p-4 text-xs font-medium text-red-900 shadow-sm"
        >
          <span className="flex h-2 w-2 shrink-0 rounded-full bg-red-600" />
          <span>{state.error}</span>
        </div>
      ) : null}

      {/* Sezione 1: Metadati Principali */}
      <div className="space-y-5">
        <div className="border-b border-stone-100 pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#121010]">
            1. Informazioni generali
          </h2>
          <p className="text-[11px] text-stone-400">
            Dati identificativi della sentenza per la classificazione e la ricerca.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Titolo"
            name="title"
            required
            maxLength={160}
            minLength={5}
            defaultValue={values?.title ?? sentenza?.title}
            placeholder="es. Sentenza TAR Lazio n. 1234/2026"
          />
          <Field
            label="Slug URL"
            name="slug"
            required
            maxLength={96}
            defaultValue={values?.slug ?? sentenza?.slug}
            hint="esempio-sentenza-2026"
            placeholder="esempio-sentenza-2026"
          />
          <Field
            label="Riferimento / Organo"
            name="referendum"
            required
            maxLength={120}
            defaultValue={values?.referendum ?? sentenza?.referendum}
            placeholder="es. Cassazione Civile, Sez. V"
          />
          <Field
            label="Materia"
            name="category"
            required
            maxLength={80}
            defaultValue={values?.category ?? sentenza?.category}
            placeholder="es. Diritto Amministrativo"
          />
          <Field
            label="Data di pubblicazione"
            name="date"
            type="date"
            required
            defaultValue={values?.date ?? sentenza?.date}
          />
        </div>
      </div>

      {/* Sezione 2: Estratto & Sintesi */}
      <div className="space-y-5">
        <div className="border-b border-stone-100 pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
            2. Sintesi della decisione
          </h2>
          <p className="text-[11px] text-stone-400">
            Breve abstract che apparirà nelle anteprime e nelle schede riassuntive.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="highlight"
            className="flex items-center justify-between text-xs font-medium text-stone-700"
          >
            <span>Sommario / Massima</span>
            <span className="text-[10px] text-stone-400">max 1000 caratteri</span>
          </label>
          <textarea
            id="highlight"
            name="highlight"
            required
            maxLength={1000}
            rows={3}
            defaultValue={values?.highlight ?? sentenza?.highlight}
            placeholder="Riassumi il principio di diritto o l'esito principale..."
            className="w-full rounded-sm border border-stone-200 bg-stone-50/30 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 outline-none transition duration-200 focus:border-[#A62436] focus:bg-white focus:ring-4 focus:ring-[#A62436]/10"
          />
        </div>
      </div>

      {/* Sezione 3: Commento & Testo esteso */}
      <div className="space-y-5">
        <div className="border-b border-stone-100 pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
            3. Testo del commento
          </h2>
          <p className="text-[11px] text-stone-400">
            Analisi approfondita. Formattazione automatica in paragrafi con righe vuote.
          </p>
        </div>

        <div className="space-y-2">
          <textarea
            id="comment"
            name="comment"
            rows={10}
            spellCheck={false}
            defaultValue={
              values?.comment ??
              (sentenza
                ? formatComment(sentenza.comment)
                : portableTextExample)
            }
            className="w-full rounded-sm border border-stone-200 bg-stone-50/30 p-4 font-mono text-xs leading-relaxed text-stone-800 placeholder:text-stone-300 outline-none transition duration-200 focus:border-[#A62436] focus:bg-white focus:ring-4 focus:ring-[#A62436]/10"
          />
        </div>
      </div>

      {/* Pulsante di Salvataggio sticky / in evidenza */}
      <div className="flex items-center justify-between border-t border-stone-100 pt-6">
        <p className="text-xs text-stone-400">
          I campi contrassegnati con           <span className="text-[#A62436]">*</span> sono obbligatori.
        </p>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-sm bg-[#A62436] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#8F1D2D] hover:shadow-[#A62436]/20 active:scale-[0.98] disabled:cursor-wait disabled:opacity-50"
        >
          {isPending ? (
            <>
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Salvataggio…</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              <span className="text-white/70">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function formatComment(comment: unknown) {
  if (typeof comment === "string") return comment;
  if (!Array.isArray(comment)) return JSON.stringify(comment, null, 2);

  return comment
    .map((block) => {
      if (!block || typeof block !== "object" || !("children" in block))
        return "";
      const children = block.children;
      if (!Array.isArray(children)) return "";
      return children
        .map((child) =>
          child &&
          typeof child === "object" &&
          "text" in child &&
          typeof child.text === "string"
            ? child.text
            : "",
        )
        .join("");
    })
    .filter(Boolean)
    .join("\n\n");
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  minLength?: number;
  defaultValue?: string;
  hint?: string;
  placeholder?: string;
};

function Field({
  label,
  name,
  type = "text",
  required,
  maxLength,
  minLength,
  defaultValue,
  hint,
  placeholder,
}: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-xs font-medium text-stone-700"
      >
        {label} {required ? <span className="text-[#A62436]">*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-sm border border-stone-200 bg-stone-50/30 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-300 outline-none transition duration-200 focus:border-[#A62436] focus:bg-white focus:ring-4 focus:ring-[#A62436]/10"
      />
      {hint ? <p className="text-[10px] text-stone-400">{hint}</p> : null}
    </div>
  );
}
