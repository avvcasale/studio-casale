import SimplePageHeader from "@/app/components/SimplePageHeader";
import { createPageMetadata } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = createPageMetadata({
  title: "Contatti: avvocato a Salerno",
  description:
    "Contatta lo Studio Legale Studio legale Casale a Salerno. Ricevimento su appuntamento in Corso Vittorio Emanuele 74 e consulenze da remoto.",
  path: "/contatti",
});

function page() {
  return (
    <main className="bg-white min-h-screen text-neutral-900">
      <SimplePageHeader title="Contatti" />

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Intro Section */}
        <div className="mb-16 max-w-5xl space-y-4">
          <div className="pl-6 border-l-2 border-[#566b8f] space-y-2">
            <h1 className="text-3xl md:text-5xl font-serif text-neutral-900 tracking-tight leading-none">
              Consulenza Diretta
            </h1>
            <p className="text-lg md:text-2xl font-sans font-light tracking-wide text-neutral-500 uppercase">
              Assistenza dedicata e riservata
            </p>
          </div>
          <p className="text-lg md:text-xl font leading-relaxed text-neutral-600 pt-2">
            Ogni strategia difensiva di successo inizia con un ascolto rigoroso
            e tempestivo. Puoi richiedere un appuntamento presso le sedi di
            Salerno o Battipaglia, ovvero concordare una sessione digitale
            protetta.
          </p>
        </div>

        {/* Content Grid: Info & Form */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Info Side (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#566b8f]">
                Sede & Recapiti
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-neutral-900">
                Ricevimento su appuntamento
              </h2>
            </div>

            <div className="space-y-6 text-sm font-light leading-relaxed text-neutral-600 border-l border-neutral-200 pl-6">
              <div>
                <h3 className="font-serif text-lg font-medium text-neutral-900">
                  Studio Legale Attardi
                </h3>
                <p className="text-xs font-mono text-neutral-800 mt-1 uppercase tracking-wider">
                  Avvocato Penalista
                </p>
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-mono uppercase tracking-wider text-[#566b8f]">
                  Sede
                </span>
                <p className="text-neutral-800 font-normal">
                  Corso Vittorio Emanuele, 74 - 84123 - Salerno (SA)
                </p>
              </div>

              <div className="space-y-1 pt-2">
                <span className="block text-xs font-mono uppercase tracking-wider text-[#566b8f]">
                  Numero di telefono
                </span>

                <a
                  href="tel:+393493648906"
                  className="inline-block text-neutral-800 font-medium hover:text-blue-600 transition-colors"
                >
                  +39 349 364 8906
                </a>
              </div>

              <div className="space-y-1 pt-2">
                <span className="block text-xs font-mono uppercase tracking-wider text-[#566b8f]">
                  Modalità
                </span>
                <p className="text-neutral-800 font-normal">
                  In Studio · Consulenza da Remoto
                </p>
              </div>
            </div>

            <div className="p-6 bg-neutral-50/80 border border-neutral-200/80 rounded-sm">
              <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                Riservatezza
              </p>
              <p className="text-xs text-neutral-600 font-light leading-relaxed">
                Tutte le comunicazioni inviate tramite lo Studio Legale sono
                coperte dal massimo vincolo di segretezza professionale.
              </p>
            </div>
          </div>

          {/* Form Side (7 Cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

export default page;
