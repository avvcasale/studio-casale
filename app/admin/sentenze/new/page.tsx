import Link from "next/link";
import { createSentenza } from "@/app/admin/actions";
import SentenzaForm from "@/app/admin/sentenze/SentenzaForm";

export const runtime = "nodejs";

export default function NewSentenzaPage() {
  return (
    <main className="min-h-screen bg-white text-stone-900 px-6 py-12 md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">

        {/* Layout a due colonne asymmetrical per una fruizione più moderna */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">

          {/* Colonna di Sinistra: Context & Sticky Header */}
          <aside className="lg:col-span-4 lg:sticky lg:top-12 space-y-6">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-stone-800 hover:text-blue-600 font-medium transition-colors duration-200 group"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> Torna alle sentenze
            </Link>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-800">
                  Studio Legale Attardi
                </p>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-stone-950">
                Nuova Sentenza
              </h1>
              <p className="text-xs text-stone-800 leading-relaxed font-normal pt-1">
                Compila i dettagli e le note per aggiungere un nuovo documento alla banca dati. Il testo verrà salvato secondo lo standard editoriale.
              </p>
            </div>

            {/* Micro Card Informativa / Guida */}
            <div className="hidden lg:block rounded-xl border border-stone-200/60 bg-white p-5 shadow-sm space-y-2">
              <p className="text-xs font-semibold text-stone-800 uppercase tracking-wider">
                Note di Redazione
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Assicurati che lo <span className="font-mono text-stone-700">slug</span> sia unico e che il testo del commento contenga le righe vuote per dividere correttamente i paragrafi.
              </p>
            </div>
          </aside>

          {/* Colonna di Destra: Form Principale */}
          <section className="lg:col-span-8 rounded-2xl border border-stone-200/80 bg-white p-6 md:p-10 shadow-sm">
            <SentenzaForm action={createSentenza} submitLabel="Salva sentenza" />
          </section>

        </div>

      </div>
    </main>
  );
}
