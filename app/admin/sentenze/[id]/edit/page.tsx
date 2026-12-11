import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/db";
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

  const db = getDb();
  const [sentenza] = await db.select().from(sentenze).where(eq(sentenze.id, id)).limit(1);
  if (!sentenza) notFound();

  return (
    <main className="min-h-screen bg-white px-6 py-12 text-[#121010] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Layout Asimmetrico a Due Colonne */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">

          {/* Colonna di Sinistra: Navigazione, Titolo & Info Sticky */}
          <aside className="lg:col-span-4 lg:sticky lg:top-12 space-y-6">

            {/* Pulsante Torna Indietro */}
            <Link
              href="/admin"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-stone-600 transition-colors duration-200 hover:text-[#A62436]"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> Torna alle sentenze
            </Link>

            {/* Header / Titolo Sezione */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#A62436]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">
                  Studio Legale Casale
                </p>
              </div>
              <h1 className="font-serif text-3xl font-light tracking-tight text-[#121010] md:text-4xl">
                Modifica Sentenza
              </h1>
              <p className="pt-1 text-sm font-light leading-relaxed text-neutral-700">
                Aggiorna i dettagli o il testo del commento per questa sentenza. Le modifiche saranno applicate immediatamente alla banca dati.
              </p>
            </div>

            {/* Box Informativo con Metadati Correnti */}
            <div className="hidden space-y-3 rounded-sm border border-neutral-900/15 bg-white p-6 shadow-sm lg:block">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A62436]">
                Scheda Provvedimento
              </p>
              <div className="space-y-2 text-xs text-neutral-600">
                <div>
                  <span className="block text-[10px] uppercase tracking-wide text-neutral-400">ID Unico</span>
                  <span className="font-mono text-neutral-700">{sentenza.id}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wide text-neutral-400">Materia</span>
                  <span className="font-medium text-neutral-800">{sentenza.category}</span>
                </div>
              </div>
            </div>

          </aside>

          {/* Colonna di Destra: Form Principale */}
          <section className="rounded-sm border border-neutral-900/15 bg-white p-6 shadow-sm lg:col-span-8 md:p-10">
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
