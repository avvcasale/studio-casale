import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { sentenze } from "@/db/schema";
import { eq } from "drizzle-orm";
import { updateSentenza } from "@/app/admin/actions";
import SentenzaForm from "@/app/admin/sentenze/SentenzaForm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditSentenzaPage({ params }: Props) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    notFound();
  }

  const [sentenza] = await db.select().from(sentenze).where(eq(sentenze.id, id)).limit(1);
  if (!sentenza) notFound();

  return (
    <main className="min-h-screen bg-white text-stone-900 px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Layout Asimmetrico a Due Colonne */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">

          {/* Colonna di Sinistra: Navigazione, Titolo & Info Sticky */}
          <aside className="lg:col-span-4 lg:sticky lg:top-12 space-y-6">

            {/* Pulsante Torna Indietro */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 hover:text-blue-600 font-medium transition-colors duration-200 group"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> Torna alle sentenze
            </Link>

            {/* Header / Titolo Sezione */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">
                  Studio Legale Attardi
                </p>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-stone-950">
                Modifica Sentenza
              </h1>
              <p className="text-xs text-stone-500 leading-relaxed font-normal pt-1">
                Aggiorna i dettagli o il testo del commento per questa sentenza. Le modifiche saranno applicate immediatamente alla banca dati.
              </p>
            </div>

            {/* Box Informativo con Metadati Correnti */}
            <div className="hidden lg:block rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-800">
                Scheda Provvedimento
              </p>
              <div className="space-y-2 text-xs text-stone-500">
                <div>
                  <span className="block text-[10px] text-stone-400 uppercase tracking-wide">ID Unico</span>
                  <span className="font-mono text-stone-700">{sentenza.id}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-stone-400 uppercase tracking-wide">Materia</span>
                  <span className="font-medium text-stone-800">{sentenza.category}</span>
                </div>
              </div>
            </div>

          </aside>

          {/* Colonna di Destra: Form Principale */}
          <section className="lg:col-span-8 rounded-2xl border border-stone-200/80 bg-white p-6 md:p-10 shadow-sm">
            <SentenzaForm
              action={updateSentenza.bind(null, sentenza.id)}
              sentenza={sentenza}
              submitLabel="Salva modifiche"
            />
          </section>

        </div>

      </div>
    </main>
  );
}
