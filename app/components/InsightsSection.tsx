export const InsightsSection = () => {
  const articles = [
    {
      date: "Gennaio 2024",
      category: "Diritto Civile",
      title: "Nuove riforme nel processo civile: cosa cambia per le imprese.",
    },
    {
      date: "Dicembre 2023",
      category: "Diritto Bancario",
      title:
        "La gestione del rischio nelle operazioni di credito transfrontaliere.",
    },
    {
      date: "Novembre 2023",
      category: "Commerciale",
      title:
        "Responsabilità limitata e nuovi modelli di governance societaria.",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-[#0047AB] tracking-[0.2em] uppercase text-xs font-bold block mb-4">
              Journal
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a]">
              Approfondimenti <span className="text-neutral-300">&</span> News
            </h2>
          </div>
          <a
            href="/news"
            className="text-xs uppercase tracking-widest font-bold border-b-2 border-[#0047AB] pb-1 hover:text-[#0047AB] transition-colors"
          >
            Vedi tutto
          </a>
        </div>

        {/* Articles List */}
        <div className="border-t border-neutral-200">
          {articles.map((article, index) => (
            <div
              key={index}
              className="group relative border-b border-neutral-200 py-10 md:py-14 flex flex-col md:grid md:grid-cols-12 md:items-center gap-6 cursor-pointer"
            >
              {/* Category & Date */}
              <div className="md:col-span-3 flex flex-col gap-1">
                <span className="text-[#0047AB] text-[10px] uppercase tracking-widest font-bold">
                  {article.category}
                </span>
                <span className="text-neutral-400 text-sm font-light">
                  {article.date}
                </span>
              </div>

              {/* Title */}
              <div className="md:col-span-8">
                <h3 className="text-2xl md:text-3xl font-serif text-[#1a1a1a] group-hover:translate-x-2 transition-transform duration-500 ease-out">
                  {article.title}
                </h3>
              </div>

              {/* Arrow Indicator */}
              <div className="md:col-span-1 flex justify-end">
                <div className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:border-[#1a1a1a] transition-all">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-neutral-400 group-hover:text-white transition-colors"
                  >
                    <path
                      d="M1 11L11 1M11 1H1M11 1V11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
