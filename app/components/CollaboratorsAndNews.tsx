import Image from "next/image";
import Link from "next/link";
import ArrowLink from "./ArrowLink";

interface NewsItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
}

const articles: NewsItem[] = [
  {
    id: "1",
    category: "Diritto Civile",
    title:
      "Quando la legge consente di sposarsi a distanza: la validità dei matrimoni per procura",
    excerpt:
      "Analisi delle condizioni giuridiche e dei requisiti necessari per la validità della celebrazione del matrimonio per procura nell'ordinamento italiano.",
    image: "/matrimonio.jpg",
    slug: "/news/matrimonio-per-procura",
  },
  {
    id: "2",
    category: "Diritto Tributario",
    title:
      "Omesso pagamento della tassa auto: il termine per la notifica dell'avviso di accertamento",
    excerpt:
      "La pronuncia di legittimità in esame ha avuto origine dal fatto che l'Agenzia delle Entrate notified la cartella di pagamento oltre i termini prescritti.",
    image: "/diritto-tributario.avif",
    slug: "/news/tassa-auto-accertamento",
  },
  {
    id: "3",
    category: "Diritto Civile",
    title:
      "Distanze legali tra edifici: i balconi sostenuti da solette aggettanti nel calcolo",
    excerpt:
      "In tema di distanze legali fra edifici, le sporgenze esterne che non hanno funzione meramente ornamentale rientrano nel calcolo delle distanze.",
    image: "/distanze-legali.jpg",
    slug: "/news/distanze-legali-balconi",
  },
  {
    id: "4",
    category: "Responsabilità Medica / Penale",
    title:
      "Responsabilità medica: necessario l'elevato grado di credibilità razionale",
    excerpt:
      "L'accertamento della responsabilità del medico per reato colposo omissivo improprio richiede un giudizio di elevata probabilità logica.",
    image: "/diritto-penale.avif",
    slug: "/news/responsabilita-medica-credibilita",
  },
];

const practiceAreas = [
  "Diritto Civile",
  "Diritto del Lavoro",
  "Diritto Previdenziale",
  "Diritto Tributario & Bancario",
  "Diritto Penale",
];

export const CollaboratorsAndNews = () => {
  return (
      <div className="bg-black w-full relative z-20">
        <section className="relative z-20 bg-slate-50 text-slate-900 py-16 md:py-20 px-6 md:px-16 border-t border-slate-200/80 rounded-b-[2.5rem]">
          <div className="max-w-7xl mx-auto">
            {/* Intestazione e Rete di Collaboratori */}
            <div
              className="pb-16 border-b border-slate-200"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold font-mono block mb-3">
                Network e Sinergie
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-black leading-tight max-w-5xl">
                Lo studio si avvale di collaboratori validi ed efficienti
              </h2>

              {/* Badges Aree d'Assistenza */}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase font-mono tracking-wider text-slate-700 font-semibold mr-2">
                  Materia di consulenza:
                </span>
                {practiceAreas.map((area, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-700 font-medium shadow-2xs"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Header Sezione News / Articoli */}
            <div
              className="mt-20 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold font-mono block mb-3">
                  Focus & Approfondimenti
                </span>
                <h3 className="text-2xl md:text-4xl font-serif text-black">
                  Ultimi articoli e novità giurisprudenziali
                </h3>
              </div>

              <ArrowLink linkName="Tutte le news" linkUrl="/news" />
            </div>

            {/* Griglia Articoli */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {articles.map((item) => (
                <article
                  key={item.id}
                  className="cursor-pointer group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200/80 shadow-2xs hover:shadow-md transition-all duration-300"
                >
                  {/* Immagine articolo */}
                  <div className="relative w-full aspect-16/10 bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-white tracking-wider uppercase">
                      {item.category}
                    </div>
                  </div>

                  {/* Contenuto Scheda */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <h4 className="font-serif text-base text-black font-medium leading-snug mb-3 group-hover:text-black transition-colors line-clamp-3">
                        <Link href={item.slug}>{item.title}</Link>
                      </h4>

                      <p className="text-slate-600 text-xs leading-relaxed font-light line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>

                    {/* Link Dettaglio */}
                    <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-700 font-medium group-hover:text-black transition-colors">
                      <span>Leggi articolo</span>
                      <span className="transform group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
  );
};
