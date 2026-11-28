import SmallTitleSection from "@/app/components/SmallTitleSection";
import SimplePageHeader from "../../components/SimplePageHeader";
import { createPageMetadata } from "@/lib/seo";
import AreeDiAttivita from "@/app/components/AreeDiAttivita";

export const metadata = createPageMetadata({
  title: "Studio legale Casale: profilo professionale",
  description:
    "Scopri il profilo dell'Avvocata Alessandra Casale, la sua formazione e il suo approccio alla professione forense nel Foro di Salerno.",
  path: "/il-professionista",
});

function page() {
  return (
    <main className="bg-[#fafafa] min-h-screen">
      <SimplePageHeader title="Aree di Attività" />
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-0">
        <div className="mb-3 max-w-5xl">
          <div className="flex items-center gap-4">
            <SmallTitleSection smallTitleSection="Area Principale" />
          </div>
        </div>
        <AreeDiAttivita />
      </section>
    </main>
  );
}

export default page;
