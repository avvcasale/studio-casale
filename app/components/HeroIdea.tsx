"use client";

import Image from "next/image";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import Link from "next/link";

function HeroIdea() {
  const blurReveal: Variants = {
    hidden: { opacity: 0, y: 35, filter: "blur(12px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const trackingReveal: Variants = {
    hidden: { opacity: 0, y: 20, letterSpacing: "0.1em", filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      letterSpacing: "0.3em",
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
    },
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  return (
    <LazyMotion features={domAnimation} strict>
      {/* ⚠️ NOTA: Aggiunto sticky top-0 e z-10 qui */}
      <main className="sticky top-0 z-10 w-full h-svh md:h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-center items-center">
        {/* Background Section */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <m.div
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: [0.25, 1, 0.5, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src="/att.webp"
              fill
              className="object-cover opacity-85 grayscale-[0.3]"
              alt="Studio Legale Attardi"
              sizes="100vw"
              preload
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          </m.div>
        </div>

        {/* Brand Accent */}

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <m.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <div className="pt-20">
              <m.h1
                variants={blurReveal}
                className="text-5xl sm:text-7xl md:text-7xl font-serif text-white leading-[0.90] tracking-tighter"
              >
                Studio legale Casale
              </m.h1>
            </div>

            <m.p
              variants={blurReveal}
              className="mt-8 max-w-xl text-white text-lg md:text-[22px] font-light leading-relaxed font-sans italic"
            >
              Chiarezza, visione e tutela per il tuo futuro
            </m.p>

            <m.div
              variants={blurReveal}
              className="mt-12 flex items-center gap-4 text-white"
            >
              <a
                href="tel:+393493648906"
                className="group flex items-center gap-4"
              >
                <m.div
                  className="w-12 h-px bg-white transition-all duration-300 group-hover:w-20 group-hover:bg-blue-200"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
                <span className="text-lg uppercase tracking-[0.1em] transition-colors duration-300 group-hover:text-blue-100">
                  Contatta ora
                </span>
              </a>
            </m.div>
          </m.div>
        </div>
      </main>
    </LazyMotion>
  );
}

export default HeroIdea;
