"use client";

import Image from "next/image";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";

const assiStudio = [
  { label: "DIRITTO PENALE" },
  { label: "ASCOLTO E TUTELA" },
  { label: "CHIAREZZA E TRASPARENZA" },
  { label: "PRESENZA IN OGNI FASE" },
  { label: "COLLABORAZIONI DEDICATE" },
];

export default function Hero() {
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        id="home"
        className="relative w-full min-h-svh bg-[#121010] text-[#F7F4EE] overflow-hidden flex flex-col justify-between"
      >
        {/* Immagine più luminosa con sfumatura leggera per preservare la lettura */}
        <div className="absolute inset-0 z-0">
          <picture className="absolute inset-0">
            <source
              type="image/webp"
              sizes="100vw"
              srcSet="/hero-640.webp 640w, /hero-960.webp 960w, /hero-1440.webp 1440w, /hero-1920.webp 1920w"
            />
            <Image
              src="/hero-1440.webp"
              fill
              unoptimized
              fetchPriority="high"
              loading="eager"
              alt="Studio Legale Casale - Diritto Penale"
              className="object-cover object-bottom brightness-105 contrast-[1.03]"
            />
          </picture>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/55"
          />
        </div>

        {/* Contenuto */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 md:px-12 my-auto pt-24 sm:pt-28 md:pt-32 pb-8 flex flex-col gap-8 sm:gap-11 md:gap-14">
          {/* Blocco centrale: centralità del diritto penale e identità dello studio */}
          <m.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
            className="w-full max-w-4xl mx-auto text-center flex flex-col items-center"
          >
            <m.h1
              variants={fadeIn}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[4.85rem] font-normal tracking-[-0.015em] leading-[1.04] text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.95)]"
            >
              <span className="italic font-medium text-[0.66em] text-[#F7F2EA]">
                Studio Legale Casale
              </span>
            </m.h1>

            <m.p
              variants={fadeIn}
              className="mt-2 font-serif italic text-lg sm:text-2xl md:text-[1.65rem] font-normal tracking-normal text-[#F7F4EE] drop-shadow-[0_2px_14px_rgba(0,0,0,0.98)]"
            >
              Avv. Alessandra Casale
            </m.p>

            <m.p
              variants={fadeIn}
              className="mt-2.5 sm:mt-3.5 font-sans text-[11px] sm:text-sm md:text-[15px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
            >
              STUDIO PENALISTICO CON RETE DI COLLABORAZIONI DEDICATE
            </m.p>
          </m.div>

          {/* Parte sottostante: filosofia e descrizione a sinistra + assi a destra (solo da md in su) */}
          <m.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.11, delayChildren: 0.2 }}
            className="flex flex-col md:flex-row md:items-start justify-between gap-7 sm:gap-10 md:gap-14"
          >
            <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
              <m.div
                variants={fadeIn}
                className="w-12 h-[2.5px] bg-[#B8293D] mb-4 sm:mb-5 mx-auto md:mx-0"
              />

              <m.p
                variants={fadeIn}
                className="font-serif italic text-lg sm:text-2xl md:text-[1.65rem] font-medium text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.98)] leading-snug sm:leading-relaxed"
              >
                «Ogni storia merita ascolto. Ogni persona merita tutela.»
              </m.p>

              <m.p
                variants={fadeIn}
                className="mt-3 w-full text-justify font-sans text-sm leading-relaxed font-medium text-[#FAF7F2] drop-shadow-[0_2px_14px_rgba(0,0,0,0.98)] sm:mt-4 sm:text-base md:text-[17px]"
              >
                Il diritto penale è il centro del nostro lavoro. Ascoltiamo con
                attenzione, spieghiamo con chiarezza ogni passaggio e ti
                seguiamo in ogni fase del procedimento. Quando serve, ci
                affianchiamo a professionisti scelti per gli altri ambiti del
                diritto.
              </m.p>
            </div>

            {/* Nascosto su mobile, visibile da md in su */}
            <m.div
              variants={fadeIn}
              className="hidden md:flex items-stretch gap-7 pt-1 shrink-0"
            >
              <div
                aria-hidden="true"
                className="w-[2px] bg-[#B8293D] self-stretch min-h-[165px]"
              />

              <ul className="flex flex-col justify-between gap-3.5 py-0.5">
                {assiStudio.map((voce) => (
                  <li
                    key={voce.label}
                    className="font-mono text-sm md:text-[15px] font-semibold uppercase tracking-[0.16em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)] "
                  >
                    {voce.label}
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>

          <m.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="w-full flex flex-col items-center gap-3 pt-1 sm:pt-2"
          >
            <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a
                href="tel:+393492574658"
                aria-label="Richiedi una consulenza telefonica"
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-3.5 border border-[#A62436] bg-[#A62436] px-6 sm:px-9 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white shadow-lg transition-all duration-300 hover:bg-white hover:border-white hover:text-[#A62436]"
              >
                <span>RICHIEDI UNA CONSULENZA</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </a>
              <a
                href="https://wa.me/393492574658?text=Buongiorno%2C%20vorrei%20richiedere%20una%20consulenza."
                className="inline-flex w-full items-center justify-center border border-white bg-[#121010]/80 px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg transition-colors hover:bg-white hover:text-[#121010] sm:w-auto sm:px-9 sm:text-sm sm:tracking-[0.2em]"
              >
                Scrivici su WhatsApp
              </a>
            </div>
            <p className="text-center font-sans text-xs text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.98)]">
              Su WhatsApp, evita di inviare dati sensibili o dettagli sul caso.
            </p>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
