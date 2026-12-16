import SmallTitleSection from "@/app/components/SmallTitleSection";
import SimplePageHeader from "../../components/SimplePageHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contatti",
  description:
    "Contatta lo studio legale Casale per informazioni sui servizi giuridici offerti nel Foro di Salerno.",
  path: "/contatti",
});

function page() {
  return (
    <main className="min-h-screen bg-[#fcfcfc] text-neutral-950">
      <SimplePageHeader title="Contatti" />
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        <div className="mb-3 max-w-5xl">
          <div className="flex items-center gap-4">
            <SmallTitleSection smallTitleSection="Recapiti e Ricevimento" />
          </div>
        </div>

        <div className="mb-12 max-w-3xl">
          <h2 className="font-serif text-3xl font-light tracking-tight text-neutral-950 sm:text-4xl">
            Ricevimento su appuntamento
          </h2>
          <p className="mt-4 max-w-4xl text-base font-light leading-relaxed text-neutral-700 md:text-lg">
            Per fissare un colloquio conoscitivo, richiedere una consulenza o
            avere informazioni sulle modalità di assistenza, puoi contattare
            direttamente lo studio tramite i recapiti indicati.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-neutral-900/15 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Colonna recapiti diretti */}
          <div className="divide-y divide-neutral-900/15 border-b border-neutral-900/15">
            <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:py- items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A62436]">
                Telefono
              </span>
              <div>
                <a
                  href="tel:+393492574658"
                  className="font-serif text-xl text-neutral-950 transition-colors hover:text-[#A62436]"
                >
                  +39 349 257 4658
                </a>
                <p className="mt-1 text-sm text-neutral-600">
                  Contatto diretto per richieste di appuntamento e informazioni.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:py-7 items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A62436]">
                Posta Elettronica
              </span>
              <div>
                <a
                  href="mailto:alessandra.casale95@gmail.com"
                  className="font-serif text-xl text-neutral-950 transition-colors hover:text-[#A62436]"
                >
                  alessandra.casale95@gmail.com
                </a>
                <p className="mt-1 text-sm text-neutral-600">
                  Per inviare una sintesi della questione o documentazione
                  preliminare.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:py-7 items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A62436]">
                PEC
              </span>
              <div>
                <a
                  href="mailto:alessandra.casale@pec.it"
                  className="font-serif text-xl text-neutral-950 transition-colors hover:text-[#A62436]"
                >
                  alessandra.casale@pec.it
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:py-7 items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A62436]">
                Sede
              </span>
              <div>
                <p className="font-serif text-xl text-neutral-950">
                  Corso Vittorio Emanuele 104, 84123 Salerno (SA)
                </p>
                <p className="mt-4 font-serif text-xl text-neutral-950">
                  Via Capo Teora 1, 83056 Teora (AV)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:py-7 items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A62436]">
                Orari
              </span>
              <div className="space-y-1 text-sm text-neutral-700">
                <p>Lunedì – Venerdì: 09:00 – 13:00 / 15:30 – 19:30</p>
                <p className="text-[#A62436]">Sabato e domenica: chiuso</p>
              </div>
            </div>
          </div>

          {/* Riquadro informativo / chiamata all'azione */}
          <aside className="flex flex-col justify-between rounded-2xl border border-neutral-900/15 bg-white p-7 sm:p-9">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-600">
                  Studio Legale Casale
                </p>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-light text-neutral-950">
                Riservatezza e primo inquadramento
              </h3>

              <p className="mt-3 text-sm leading-[1.75] text-neutral-600 text-justify">
                Ogni richiesta viene esaminata con attenzione e riservatezza.
                Durante il primo contatto telefonico o via email è possibile
                verificare la disponibilità per un appuntamento in studio o da
                remoto, ove consentito.
              </p>
            </div>

            <div className="mt-8 border-t border-neutral-900/10 pt-6">
              <a
                href="tel:+393492574658"
                className="inline-flex w-full items-center justify-between rounded-full bg-[#A62436] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F4EE] transition-colors hover:bg-[#A62436]"
              >
                <span>Chiama lo studio</span>
                <span aria-hidden="true">→</span>
              </a>

              <p className="mt-3 text-xs leading-relaxed text-[#A62436]">
                L&apos;invio di un messaggio o di una telefonata non costituisce
                di per sé conferimento di incarico professionale.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default page;
