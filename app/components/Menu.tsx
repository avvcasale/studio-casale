"use client";
import React, { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { nav } from "@/lib/data";

export const menuSlide: Variants = {
  initial: { x: "100%" },
  enter: {
    x: "0",
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
      when: "beforeChildren",
      staggerChildren: 0.05,
    },
  },
  exit: {
    x: "100%",
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

export const itemSlide: Variants = {
  initial: { x: 60, opacity: 0 },
  enter: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    x: 60,
    opacity: 0,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
};

const Menu: React.FC = () => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <motion.nav
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed right-0 top-0 z-[999] flex h-screen w-full flex-col justify-between border-l border-white/10 bg-[#0a0a0a]/60 shadow-2xl backdrop-blur-2xl md:w-[500px]"
    >
      <div className="h-full flex flex-col justify-between px-8 md:px-14 pt-32 pb-12">
        {/* Navigation Section */}
        <div className="flex flex-col space-y-10">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#781826] animate-pulse" />
            <p className="text-stone-400 uppercase text-[9px] tracking-[0.35em] font-medium">
              Menu Navigation
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {nav.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemSlide}
                className="overflow-hidden group"
              >
                <a
                  href={item.href}
                  className="flex items-baseline gap-4 text-stone-200 hover:text-white transition-colors duration-300"
                >
                  {/* Numera in formato 01, 02... */}
                  <span className="text-xs font-mono text-stone-500 group-hover:text-[#781826] transition-colors">
                    0{index + 1}
                  </span>

                  <span className="text-3xl md:text-4xl font-serif font-extralight tracking-tight group-hover:translate-x-3 transition-transform duration-300">
                    {item.title}
                  </span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer / Brand Details */}
        <motion.div
          variants={itemSlide}
          className="border-t border-white/10 pt-8 mt-auto flex flex-col gap-6"
        >
          <div className="flex justify-between items-end">
            <div>
              <p className="text-white font-serif text-sm tracking-wide">
                Studio Legale Casale
              </p>
              <p className="text-stone-400 text-[10px] uppercase tracking-[0.2em] mt-0.5">
                Avvocato Penalista
              </p>
            </div>

            <a
              href="tel:+393493648906"
              className="text-xs text-stone-300 hover:text-[#781826] transition-colors border-b border-stone-700 hover:border-[#781826] pb-0.5 font-light"
            >
              Contatta Lo Studio
            </a>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Menu;
