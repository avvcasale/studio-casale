import SmallTitleSection from "@/app/components/SmallTitleSection";
import SimplePageHeader from "../../components/SimplePageHeader";
import { createPageMetadata } from "@/lib/seo";
import TutelaDirittiDonne from "@/app/components/TutelaDirittiDonne";

export const metadata = createPageMetadata({
  title: "Tutela dei diritti delle donne",
  description:
    "Ascolto, consulenza e tutela legale per le donne che vivono situazioni di violenza, controllo o stalking, con informazioni sugli strumenti di protezione.",
  path: "/tutela-dei-diritti-delle-donne",
});

function page() {
  return (
    <main className="min-h-screen bg-white">
      <SimplePageHeader title="Tutela dei Diritti delle Donne" />
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        <div className="mb-3 max-w-5xl">
          <div className="flex items-center gap-4">
            <SmallTitleSection smallTitleSection="Area Principale" />
          </div>
          <TutelaDirittiDonne />
        </div>
      </section>
    </main>
  );
}

export default page;
