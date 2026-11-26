import Link from "next/link";
import FooterLogo from "./FooterLogo";

const googleMapsLink =
  "https://www.google.com/maps/dir//Studio+Legale+Alfonso+Attardi,+Corso+Vittorio+Emanuele,+74,+84123+Salerno+SA/@40.6781952,14.761984,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x133bc36ccb493153:0x9266bfe0e910e43e!2m2!1d14.7694048!2d40.6759767?entry=ttu&g_ep=EgoyMDI2MDkyMC4wIKXMDSoASAFQAw%3D%3D";

const footerData = {
  pages: {
    title: "Navigazione",
    links: [
      { title: "Home", href: "/", id: 1 },
      { title: "Il professionista", href: "/il-professionista", id: 2 },
      { title: "Aree di competenza", href: "/servizi-per-i-clienti", id: 3 },
      {
        title: "Servizi per le aziende",
        href: "/servizi-per-le-aziende",
        id: 4,
      },
      { title: "Approfondimenti", href: "/approfondimenti", id: 5 },
      { title: "Contatti", href: "/contatti", id: 6 },
    ],
  },
  locations: [
    {
      city: "Salerno (SA)",
      address: "Corso Vittorio Emanuele, 74 - 84123",
      mapUrl: googleMapsLink,
    },
  ],
};

export default function Footer() {
  const { pages, locations } = footerData;

  return (
    <footer className=" bg-black text-slate-100 py-16 md:py-20 pb-5 px-6 md:px-16 ">
      <div className="max-w-7xl mx-auto">
        {/* Sezione Superiore Footer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-slate-800/60">
          {/* Colonna Brand Logo */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <FooterLogo />
              <p className="text-white text-xs font-light leading-relaxed max-w-sm pt-2">
                Tutela legale attenta e specifica, fondata sulla trasparenza,
                sul rispetto del codice deontologico e sull&apos;aggiornamento
                costante.
              </p>
            </div>
          </div>

          {/* Colonna Navigazione & Sedi */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            {/* Navigazione */}
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.25em] font-mono text-white font-semibold mb-6">
                {pages.title}
              </h3>
              <ul className="space-y-3">
                {pages.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-xs font-light text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sedi */}
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.25em] font-mono text-white font-semibold mb-6">
                Sede Principale
              </h3>
              <ul className="space-y-5">
                {locations.map((loc, idx) => (
                  <li key={idx} className="flex flex-col text-xs">
                    <span className="font-medium text-slate-200 mb-1">
                      {loc.city}
                    </span>
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-light text-white hover:text-white transition-colors underline underline-offset-4 decoration-[#781826] cursor-pointer"
                    >
                      {loc.address} —{" "}
                      <span className="italic">Google Maps</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Note Legali & Contatti Rapidi */}
        <div className="pt-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 text-xs font-light text-white">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-300">
              <a
                href="avvalfonsoattardi@gmail.com"
                className="hover:text-white transition-colors"
              >
                avvalfonsoattardi@gmail.com
              </a>
              <span className="text-[#781826]">|</span>
              <a
                href="mailto:avv.alfonsoattardi@pec.it"
                className="hover:text-white transition-colors"
              >
                avv.alfonsoattardi@pec.it
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              <span>Studio Legale Attardi © {new Date().getFullYear()}</span>
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-slate-800/70 pt-5 lg:max-w-md lg:items-end">
            <div className="max-w-md border-l-2 border-[#566b8f] pl-4 text-left">
              <p className="mb-1.5 text-[9px] font-mono font-semibold uppercase tracking-[0.2em] text-slate-300">
                Nota legale
              </p>
              <p className="text-[11px] leading-relaxed text-slate-400">
                I contenuti del sito hanno scopo informativo e non costituiscono
                consulenza legale.
              </p>
            </div>
            <Link
              href="/privacy"
              className="group inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-slate-300 transition-colors hover:text-white"
            >
              Privacy Policy
              <span
                aria-hidden="true"
                className="text-[#8da2c4] transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
