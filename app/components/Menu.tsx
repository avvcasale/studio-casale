"use client";
import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, Variants } from "framer-motion";
import { nav } from "@/lib/data";
import Link from "next/link";
import MenuSvg from "./MenuSvg";

const emptySubscribe = () => () => {};

export const menuSlide: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 0.25,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

export const itemSlide: Variants = {
  initial: { y: 12, opacity: 0 },
  enter: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: 6,
    opacity: 0,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

type MenuProps = {
  onNavigate: (href: string) => void;
  onClose: () => void;
};

const Menu: React.FC<MenuProps> = ({ onNavigate, onClose }) => {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  if (!isClient) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1000] block sm:grid sm:place-items-center sm:p-8 lg:p-12">
      {/* Backdrop su desktop (cliccabile per chiudere) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-0 hidden bg-[#121010]/60 backdrop-blur-sm sm:block"
      />

      <motion.nav
        aria-label="Navigazione principale"
        variants={menuSlide}
        initial="initial"
        animate="enter"
        exit="exit"
        className="relative z-10 flex h-dvh w-full flex-col bg-white text-[#121010] sm:h-auto sm:max-h-[88vh] sm:min-h-[560px] sm:w-full sm:max-w-6xl sm:overflow-hidden sm:rounded-3xl sm:border sm:border-[#121010]/15 sm:bg-white/[0.97] sm:shadow-[0_35px_90px_-20px_rgba(18,16,16,0.5)] lg:min-h-[620px]"
      >
        {/* Grana carta cotone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.055]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Contenitore interno */}
        <div className="relative z-10 flex h-full w-full flex-1 flex-col justify-between overflow-y-auto sm:grid sm:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Colonna sinistra (Link di navigazione) */}
          <div className="flex flex-1 flex-col justify-between px-6 pt-6 pb-6 sm:px-12 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex items-center justify-between border-b border-[#121010]/15 pb-4 sm:pb-5">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#121010]/70 sm:text-[11px]">
                  Menu
                </p>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#121010] sm:text-[11px]">
                  Salerno
                </span>

                {/* Pulsante di chiusura con MenuSvg su mobile e desktop */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Chiudi menu"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#121010]/15 bg-[#121010]/5 p-2 text-[#121010] transition-colors duration-300 hover:border-[#A62436] hover:bg-[#A62436]/10 hover:text-[#A62436] focus:outline-none"
                >
                  <MenuSvg openNavigation={true} />
                </button>
              </div>
            </div>

            <div className="my-auto grid grid-cols-1 py-4 sm:grid-cols-2 sm:gap-x-12 sm:py-8">
              {nav.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={itemSlide}
                  className="group border-b border-[#121010]/10 transition-colors duration-300 hover:border-[#A62436]"
                >
                  <Link
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="flex min-h-[64px] items-center justify-between gap-4 py-2 text-[#121010] transition-colors duration-300 hover:text-[#A62436] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62436] sm:min-h-[82px] lg:min-h-[88px]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-wider text-[#A62436]/75 transition-colors group-hover:text-[#A62436] sm:text-[11px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[1.35rem] font-light leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-[1.65rem] lg:text-[1.8rem]">
                        {item.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-[#121010]/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#A62436] sm:text-sm"
                    >
                      →
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="hidden items-center justify-between pt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#121010] sm:flex">
              <span>Diritto Penale e Processuale</span>
              <span>Ricevimento su appuntamento</span>
            </div>
          </div>

          {/* Quinta bordeaux piena */}
          <motion.aside
            variants={itemSlide}
            className="relative flex flex-row items-center justify-between gap-4 bg-[#A62436] px-6 py-7 text-[#F7F4EE] sm:h-full sm:flex-col sm:items-start sm:justify-between sm:border-l sm:border-[#121010]/10 sm:px-10 sm:py-12 lg:px-12 lg:py-14"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#F7F4EE]/45 sm:w-8"
                />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#F7F4EE]/80 sm:text-[11px]">
                  Studio Legale
                </p>
              </div>

              <h2 className="mt-2 font-serif text-3xl font-light tracking-[-0.01em] text-[#F7F4EE] sm:mt-3.5 sm:text-4xl lg:text-5xl">
                Casale
              </h2>

              <div
                aria-hidden="true"
                className="mt-3 h-px w-12 bg-gradient-to-r from-[#F7F4EE]/50 to-transparent sm:mt-4 sm:w-16"
              />
            </div>

            <div className="flex shrink-0 flex-col items-end gap-3 sm:w-full sm:items-start">
              <a
                href="tel:+393492574658"
                onClick={onClose}
                className="group inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white py-2 pl-4 pr-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#781826] shadow-sm transition-all duration-300 ease-out hover:border-[#A62436]/40 hover:bg-[#FAF8F7] hover:shadow-md active:scale-[0.98] sm:w-full sm:justify-between sm:py-2.5 sm:pl-6 sm:pr-2.5 sm:text-xs"
              >
                <span>Contatta lo studio</span>

                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#A62436] text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 sm:h-8 sm:w-8"
                >
                  →
                </span>
              </a>
            </div>
          </motion.aside>
        </div>
      </motion.nav>
    </div>,
    document.body,
  );
};

export default Menu;
