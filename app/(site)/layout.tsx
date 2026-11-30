import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageTransition from "../components/PageTransition";
import { SITE_URL } from "@/lib/seo";

const legalServiceStructuredData = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${SITE_URL}/#studio-legale`,
  name: "Studio Legale Casale",
  url: SITE_URL,
  image: `${SITE_URL}/logo.jpeg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Corso Vittorio Emanuele, 74",
    addressLocality: "Salerno",
    addressRegion: "Campania",
    postalCode: "84123",
    addressCountry: "IT",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Provincia di Salerno",
  },
  provider: {
    "@type": "Person",
    name: "Studio legale Casale",
    jobTitle: "Avvocato",
  },
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(legalServiceStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <NavBar />
      <main className="min-h-screen shadow-2xl">
        <PageTransition>{children}</PageTransition>
      </main>
      {/*  <Footer /> */}
    </>
  );
}
