import AreeDiAttivitaHome from "../components/AreeDiAttivitaHome";
import { CollaboratorsAndNews } from "../components/CollaboratorsAndNews";
import Hero from "../components/Hero";
import { ModernizedImageText } from "../components/ModernizedImageText";
import PhilosophyAndServices from "../components/PhilosophyAndServices";
import { createPageMetadata } from "@/lib/seo";
import TutelaDirittiDonneHome from "../components/TutelaDirittiDonneHome";
import HomeApprofondimentiSection from "../components/HomeApprofondimentiSection";

const homeTitle = "Studio Legale a Salerno | Studio legale Casale";

export const dynamic = "force-dynamic";

export const metadata = {
  ...createPageMetadata({
    title: homeTitle,
    description:
      "Consulenza e assistenza legale per privati e imprese a Salerno. Diritto penale, civile, del lavoro, tributario e previdenziale.",
    path: "/",
  }),
  title: { absolute: homeTitle },
  keywords: [
    "studio legale a Salerno",
    "avvocato a Salerno",
    "Studio legale Casale",
    "avvocato penalista a Salerno",
    "consulenza legale a Salerno",
    "assistenza legale per privati e imprese",
    "diritto penale",
    "diritto civile",
    "diritto del lavoro",
    "diritto tributario",
    "diritto previdenziale",
  ],
};

export default function Home() {
  return (
    <>
      <Hero />
      <PhilosophyAndServices />
      <HomeApprofondimentiSection />
      <AreeDiAttivitaHome />
      <TutelaDirittiDonneHome />
      {/* <ModernizedImageText /> */}
    </>
  );
}
