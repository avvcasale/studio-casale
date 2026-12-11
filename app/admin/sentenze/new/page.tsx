import Link from "next/link";
import { createSentenza } from "@/app/admin/actions";
import SentenzaForm from "@/app/admin/sentenze/SentenzaForm";

export const runtime = "nodejs";

export default function NewSentenzaPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-[#121010] md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">

        {/* Layout a due colonne asymmetrical per una fruizione più moderna */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">

          {/* Colonna di Sinistra: Context & Sticky Header */}
          <aside className="lg:col-span-4 lg:sticky lg:top-12 space-y-6">
            <Link
              href="/admin"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-stone-700 transition-colors duration-200 hover:text-[#A62436]"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> Torna alle sentenze
            </Link>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#A62436]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-600">
                  Studio Legale Casale
                </p>
              </div>
              <h1 className="font-serif text-3xl font-light tracking-tight text-[#121010] md:text-4xl">
                Nuova Sentenza
              </h1>
              <p className="pt-1 text-sm font-light leading-relaxed text-neutral-700">
                Compila i dettagli e le note per aggiungere un nuovo documento alla banca dati. Il testo verrà salvato secondo lo standard editoriale.
              </p>
            </div>

            {/* Micro Card Informativa / Guida */}
            <div className="hidden space-y-2 rounded-sm border border-neutral-900/15 bg-white p-5 shadow-sm lg:block">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A62436]">
                Note di Redazione
              </p>
              <p className="text-xs leading-relaxed text-neutral-600">
                Assicurati che lo <span className="font-mono text-neutral-800">slug</span> sia unico e che il testo del commento contenga le righe vuote per dividere correttamente i paragrafi.
              </p>
            </div>
          </aside>

          {/* Colonna di Destra: Form Principale */}
          <section className="rounded-sm border border-neutral-900/15 bg-white p-6 shadow-sm lg:col-span-8 md:p-10">
            <SentenzaForm action={createSentenza} submitLabel="Salva sentenza" />
          </section>

        </div>

      </div>
    </main>
  );
}
