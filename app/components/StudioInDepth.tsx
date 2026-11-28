import Image from "next/image";
import PageTitleSection from "./PageTitleSection";

const StudioInDepth = () => {
  return (
    <section className="w-full text-[#121010]">
      <div className="space-y-20 md:space-y-28">
        {/* BLOCCO 1: Foto a sinistra + Presentazione a destra */}
        <div className="grid items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-neutral-100">
              <Image
                src="/casale.jpeg"
                fill
                alt="Avvocata iscritta all'Ordine degli Avvocati di Salerno"
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 340px"
                priority
              />
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Ordine degli Avvocati di Salerno
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
            </div>
          </div>

          <div className="space-y-6 text-base leading-[1.85] text-neutral-700 md:text-[1.0625rem]">
            <PageTitleSection title="Chi sono" />

            <p className="font-serif text-2xl font-light leading-[1.45] tracking-tight text-[#121010] md:text-[1.75rem]">
              Sono l&apos;Avvocata Alessandra Casale, esercito la professione
              forense nell&apos;ambito del Foro di Salerno.
            </p>

            <p>
              Ho scelto di interpretare la professione di avvocato come un
              impegno che va oltre la dimensione strettamente giuridica. Credo,
              infatti, che dietro ogni controversia, ogni procedimento e ogni
              richiesta di assistenza ci sia una persona con una storia,
              esigenze e aspettative che meritano attenzione.
            </p>

            <p>
              Il mio lavoro parte dall&apos;ascolto: comprendere a fondo la
              situazione di chi si rivolge a me è il primo passo per individuare
              il percorso giuridico più adeguato.
            </p>

            <p>
              Mi occupo di assistenza e consulenza legale in diversi ambiti, con
              particolare attenzione al diritto penale, alla tutela della
              persona e al diritto di famiglia.
            </p>
          </div>
        </div>

        {/* BLOCCO 2: Metodo professionale a sinistra + Sede di Salerno a destra */}
        <div className="grid items-center gap-10 border-t border-neutral-200 pt-16 md:pt-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="order-2 space-y-6 text-base leading-[1.85] text-neutral-700 md:text-[1.0625rem] lg:order-1">
            <p>
              Nel mio esercizio professionale cerco di coniugare preparazione
              giuridica, determinazione e sensibilità umana, nella convinzione
              che la competenza debba sempre accompagnarsi alla capacità di
              comprendere le esigenze concrete dell&apos;assistito.
            </p>

            <p>
              Ritengo fondamentale che ogni cliente sia informato, coinvolto e
              consapevole delle scelte da compiere. Per questo motivo, il mio
              impegno non si esaurisce nella gestione della singola pratica, ma
              si traduce in un accompagnamento costante durante le diverse fasi
              del percorso e, quando necessario, anche successivamente.
            </p>

            <p>
              Credo in una professione fatta di responsabilità, presenza e
              dedizione, nella quale il rapporto con il cliente si costruisce
              attraverso la fiducia e si alimenta con la trasparenza.
            </p>

            <blockquote className="border-l-2 border-[#A62436] py-1 pl-5 font-serif text-lg font-normal leading-relaxed text-[#121010] md:text-xl">
              Perché il mio compito non è soltanto affrontare una questione
              giuridica, ma offrire alle persone un riferimento professionale al
              quale affidare la propria storia.
            </blockquote>
          </div>

          <figure className="order-1 mx-auto w-full max-w-md lg:order-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-100">
              <Image
                src="/studio.jpeg"
                fill
                alt='Sede a Salerno, "indirizzo indicativo"'
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 380px"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2.5 text-xs tracking-wide text-neutral-500">
              <span className="h-px w-5 bg-[#A62436]" />
              <span>Sede a Salerno, &quot;indirizzo indicativo&quot;</span>
            </figcaption>
          </figure>
        </div>

        {/* BLOCCO 3: Sede di Avellino a sinistra + Formazione e abilitazioni a destra */}
        <div className="grid items-center gap-10 border-t border-neutral-200 pt-16 md:pt-20 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16">
          <figure className="mx-auto w-full max-w-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-100">
              <Image
                src="/studio.jpeg"
                fill
                alt='Sede ad Avellino, "indirizzo indicativo"'
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 380px"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2.5 text-xs tracking-wide text-neutral-500">
              <span className="h-px w-5 bg-[#A62436]" />
              <span>Sede ad Avellino, &quot;indirizzo indicativo&quot;</span>
            </figcaption>
          </figure>

          <div className="space-y-6 text-base leading-[1.85] text-neutral-700 md:text-[1.0625rem]">
            <p>
              Ho conseguito la laurea in Giurisprudenza presso l&apos;Università
              degli Studi di Salerno, con sede a Fisciano, discutendo una tesi
              in materia di esecuzione penale dal titolo
              <span className="font-serif italic text-[#121010]">
                {" "}
                “Le garanzie dell&apos;individuo nell&apos;esecuzione penale”
              </span>
              .
            </p>

            <p>
              Nel corso della mia formazione professionale ho approfondito la
              materia penalistica, frequentando il corso di formazione per
              difensori d&apos;ufficio e quello specifico per la difesa
              d&apos;ufficio davanti agli organi giudiziari minorili.
            </p>

            <p className="border-l-2 border-[#A62436] py-0.5 pl-5 font-medium text-[#121010]">
              Sono inoltre iscritta negli elenchi degli avvocati ammessi al
              patrocinio a spese dello Stato in materia penale.
            </p>

            <p>
              Dedico particolare attenzione alla formazione e
              all&apos;aggiornamento professionale, attraverso la partecipazione
              a corsi e percorsi di approfondimento, nella consapevolezza che lo
              studio costante sia parte integrante dell&apos;esercizio della
              professione forense.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioInDepth;
