import SimplePageHeader from "@/app/components/SimplePageHeader";
import { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import {
  FileText,
  Briefcase,
  ShieldAlert,
  Landmark,
  Scale,
  Receipt,
  Building2,
  Users,
  Handshake,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = createPageMetadata({
  title: "Assistenza legale per aziende",
  description:
    "Consulenza e assistenza legale per imprese a Salerno: contratti, lavoro, diritto tributario, recupero crediti e tutela aziendale.",
  path: "/servizi-per-le-aziende",
});

const companyServices = [
  {
    icon: FileText,
    title: "Contrattualistica d'Impresa",
    description:
      "Redazione e revisione di contratti commerciali, accordi di partnership e forniture aziendali.",
  },
  {
    icon: Users,
    title: "Diritto del Lavoro & Previdenziale",
    description:
      "Gestione completa dei rapporti con i dipendenti, contestazioni e controversie previdenziali.",
  },
  {
    icon: Receipt,
    title: "Diritto Tributario",
    description:
      "Assistenza e impugnazione cartelle esattoriali, accertamenti tributari e contenzioso fiscale.",
  },
  {
    icon: Landmark,
    title: "Diritto Bancario",
    description:
      "Tutela del credito e gestione dei rapporti con istituti bancari e finanziari.",
  },
  {
    icon: ShieldAlert,
    title: "Tutela d'Impresa & Gestione Crisi",
    description:
      "Supporto per la risoluzione di criticità e controversie con clienti, fornitori e banche.",
  },
  {
    icon: Scale,
    title: "Recupero Crediti",
    description:
      "Azione tempestiva ed efficace per la salvaguardia dei crediti aziendali insoluti.",
  },
  {
    icon: Building2,
    title: "Materia Locatizia",
    description:
      "Consulenza e gestione dei contratti di locazione ad uso commerciale e contenziosi locativi.",
  },
  {
    icon: Briefcase,
    title: "Risarcimento Danni",
    description:
      "Assistenza legale per la quantificazione e il recupero di danni patrimoniali e d'immagine.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <SimplePageHeader
        title="Servizi per le Aziende"
        subtitle="Un approccio sartoriale e rigoroso per la tutela dei tuoi interessi legali."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
        {/* Intro Section */}
        <div className="mb-16 max-w-5xl space-y-4">
          <div className="pl-6 border-l-2 border-[#566b8f] space-y-2">
            <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 tracking-tight leading-none">
              Competenze specialistiche
            </h2>
            <p className="text-lg md:text-2xl font-sans font-light tracking-wide text-neutral-500 uppercase">
              Attenzione al caso concreto
            </p>
          </div>

          <p className="text-lg md:text-xl leading-relaxed text-neutral-600 pt-2">
            Ogni impresa ha bisogno di una veste sartoriale ai fini di una
            tutela legale efficiente. Lo Studio Legale Attardi offre
            un&apos;assistenza continua, flessibile e dedicata per affrontare
            ogni sfida societaria e commerciale.
          </p>
        </div>

        {/* Grid dei Servizi Aziendali */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {companyServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-lg border border-neutral-200 bg-neutral-50  shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-md bg-[#566b8f]/10 flex items-center justify-center text-[#566b8f] mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-neutral-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Convenzioni Annuali */}
        <div className="bg-neutral-900 text-white rounded-2xl p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#566b8f]/30 text-[#8ba3cc] text-xs font-semibold uppercase tracking-wider">
              <Handshake className="w-4 h-4" /> Assistenza Continuativa
            </div>
            <h3 className="text-2xl md:text-4xl font-serif tracking-tight">
              Convenzioni Annuali per Imprese
            </h3>
            <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
              Per le aziende proponiamo vantaggiose convenzioni annuali
              personalizzate da concordare in base alle specifiche esigenze
              operative e dimensionali.
            </p>
          </div>
          <Link
            href="/contatti"
            className="inline-flex items-center justify-center gap-2 bg-[#566b8f] hover:bg-[#435573] text-white px-8 py-4 rounded-md text-base font-medium transition-colors whitespace-nowrap"
          >
            Richiedi una Convenzione <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Call to Action Finale */}
        <div className="text-center max-w-3xl mx-auto space-y-6 pt-8 border-t border-neutral-200">
          <h3 className="text-2xl md:text-3xl font-serif text-neutral-900">
            Hai bisogno di consulenza per la tua azienda?
          </h3>
          <p className="text-neutral-600 text-lg">
            Siamo a disposizione per esaminare la tua posizione aziendale e
            definire la strategia ideale.
          </p>
          <div>
            <Link
              href="/contatti"
              className="inline-block bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-8 py-3.5 rounded-md transition-colors"
            >
              Contatta lo Studio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
