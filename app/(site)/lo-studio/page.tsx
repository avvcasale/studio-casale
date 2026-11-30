import SmallTitleSection from "@/app/components/SmallTitleSection";
import SimplePageHeader from "../../components/SimplePageHeader";
import StudioInDepth from "../../components/StudioInDepth";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Studio legale Casale: profilo professionale",
  description:
    "Scopri il profilo dell'Avvocata Alessandra Casale, la sua formazione e il suo approccio alla professione forense nel Foro di Salerno.",
  path: "/il-professionista",
});

function page() {
  return (
    <main className="bg-[#fcfcfc] min-h-screen">
      <SimplePageHeader title="Il Professionista" />
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-0">
        <div className="mb-3 max-w-5xl">
          <div className="flex items-center gap-4">
            <SmallTitleSection smallTitleSection="Profilo Professionale" />
          </div>
        </div>
        <StudioInDepth />
      </section>
    </main>
  );
}

export default page;
