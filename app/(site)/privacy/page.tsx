import ArrowLink from "@/app/components/ArrowLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Informativa sulla privacy",
  description:
    "Informativa sul trattamento dei dati personali da parte dello Studio Legale Casale, ai sensi del Regolamento generale sulla protezione dei dati (GDPR).",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="bg-[#fcfcfc] min-h-screen pt-24 md:pt-36 pb-16 md:pb-24 px-6 md:px-16">
      <div className="max-w-3xl mx-auto">
        {/* Intestazione della pagina */}
        <div className="mb-12 md:mb-16 border-b border-neutral-400 pb-8">
          <span className="text-black tracking-[0.2em] uppercase text-[10px] font-bold block mb-3">
            Privacy
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[#1a1a1a] tracking-tight">
            Informativa sulla Privacy
          </h1>
          <p className="text-neutral-800 text-xs tracking-wider uppercase mt-4 font-light">
            Ai sensi degli artt. 13-14 del Regolamento Europeo (GDPR)
          </p>
        </div>

        {/* Corpo del testo */}
        <div className="space-y-6 text-neutral-800 text-base md:text-lg leading-relaxed font-light">
          <p>
            I dati personali da Lei inseriti sono trattati dallo{" "}
            <strong className="font-medium text-black">
              Studio Legale Casale
            </strong>
            , con recapiti in Corso Vittorio Emanuele 104, 84123 Salerno (SA)
            e in Via Capo Teora 1, 83056 Teora (AV), in qualità di Titolare del
            trattamento, per finalità connesse alla fornitura dei servizi da Lei
            richiesti.
          </p>

          <p>
            P. IVA: 03168360646. Email:{" "}
            <a className="underline" href="mailto:alessandra.casale95@gmail.com">
              alessandra.casale95@gmail.com
            </a>
            . PEC:{" "}
            <a className="underline" href="mailto:alessandra.casale@pec.it">
              alessandra.casale@pec.it
            </a>
            .
          </p>

          <p>
            A titolo esemplificativo, il trattamento viene effettuato per:
            richiedere informazioni, ottenere preventivi, scambiare documenti o
            pianificare sessioni di consulenza. Nel primo caso, la base
            giuridica del trattamento è l’esecuzione di un accordo; nel secondo
            caso è il consenso espresso.
          </p>

          <blockquote className="border-l-2 border-neutral-900 pl-4 my-6 italic text-neutral-800 text-base">
            I trattamenti avverranno con modalità elettroniche e verranno messi
            a disposizione di terze parti (Responsabili Esterni del trattamento)
            nell’ambito dell’Unione Europea o in Paesi extra UE, regolarmente
            contrattualizzate e che offrono adeguate garanzie di sicurezza.
          </blockquote>

          <p>
            Tali Responsabili Esterni, il cui elenco è disponibile dietro
            esplicita richiesta, appartengono a categorie di soggetti che
            supportano il Titolare nell’erogazione dei servizi offerti tramite
            il presente sito (quali sviluppatori software, gestori di siti web e
            infrastrutture di comunicazione).
          </p>

          <p>
            Le informazioni inserite nei moduli di contatto (compreso il Suo
            indirizzo email) potranno essere comunicate a società terze che
            agiscono in qualità di Responsabili esterni per supportare
            l’evasione della Sua richiesta. Nel caso di richiesta di
            cancellazione dei dati, La informiamo che potrebbe non essere più
            possibile continuare a fornirLe il servizio richiestoci.
          </p>

          <p className="pt-4 border-t border-neutral-400 text-neutral-800  text-sm md:text-base">
            La informiamo, infine, che potrà proporre reclamo all’Autorità
            Garante per la Protezione dei Dati Personali, qualora ritenesse
            siano stati violati i Suoi diritti.
          </p>
        </div>

        {/* Pulsante di Navigazione */}
        <div className="mt-16 pt-6 border-t border-neutral-200 flex justify-start">
          <ArrowLink linkName="Torna alla Home" linkUrl="/" />
        </div>
      </div>
    </main>
  );
}
