import SmallTitleSection from "@/app/components/SmallTitleSection";
import SimplePageHeader from "../../components/SimplePageHeader";
import { createPageMetadata } from "@/lib/seo";
import AreeDiAttivita from "@/app/components/AreeDiAttivita";

export const metadata = createPageMetadata({
  title: "Aree di attività legali a Salerno",
  description:
    "Consulenza e assistenza legale a Salerno in diritto penale, responsabilità sanitaria e altri ambiti, con collaborazioni specialistiche.",
  path: "/aree-di-attivita",
});

function page() {
  return (
    <main className="bg-white min-h-screen">
      <SimplePageHeader title="Aree di Attività" />
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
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
