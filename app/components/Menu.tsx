"use client";
import React, { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { nav } from "@/lib/data";
import Link from "next/link";

export const menuSlide: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

export const itemSlide: Variants = {
  initial: { y: 14, opacity: 0 },
  enter: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: 8,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

type MenuProps = {
  onNavigate: (href: string) => void;
  onClose: () => void;
};

const Menu: React.FC<MenuProps> = ({ onNavigate, onClose }) => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <motion.nav
      aria-label="Navigazione principale"
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed inset-0 z-[999] flex h-dvh w-full flex-col overflow-y-auto bg-white text-neutral-950 shadow-2xl backdrop-blur-2xl sm:bg-[#0a0a0a] sm:text-white"
    >
      <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-24 md:px-12 md:pt-32">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-5 sm:border-white/15">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-700 sm:text-white">
            Navigazione
          </p>
        </div>

        <div className="grid flex-1 content-center gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {nav.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemSlide}
                className="group border-b border-neutral-200 sm:border-white/15"
              >
                <Link
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="flex min-h-[76px] items-center gap-4 text-neutral-950 transition-colors duration-300 hover:text-[#A62436] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62436] sm:min-h-[88px] sm:text-white"
                >
                  <span className="min-w-0 flex-1 font-serif text-[1.35rem] font-extralight leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl lg:text-[1.65rem]">
                    {item.title}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0 text-neutral-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#A62436] sm:text-white/35"
                  >
                    <path
                      d="M3.5 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.aside
            variants={itemSlide}
            className="flex flex-row items-center justify-between gap-4 border-t-0 border-l-0 border-neutral-200 py-5 sm:border-white/15 lg:flex-col lg:items-start lg:justify-center lg:border-l lg:py-0 lg:pl-10"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A62436]">
                Studio Legale
              </p>
              <h2 className="mt-1 font-serif text-2xl font-light tracking-tight sm:text-3xl lg:mt-3 lg:text-5xl">
                Casale
              </h2>
              <p className="mt-1 text-xs text-neutral-600 sm:text-sm sm:text-white/60">
                Avvocato Penalista
              </p>
            </div>
            <a
              href="tel:+393492574658"
              onClick={onClose}
              className="mt-0 inline-flex shrink-0 items-center gap-2 border-b border-neutral-400 pb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-950 transition-colors hover:border-[#A62436] hover:text-[#A62436] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62436] sm:border-white/25 sm:text-xs sm:tracking-[0.16em] sm:text-white sm:hover:text-[#e3b2b8] lg:mt-8 lg:gap-3"
            >
              Contatta lo studio
              <span aria-hidden="true">→</span>
            </a>
          </motion.aside>
        </div>
      </div>
    </motion.nav>
  );
};

export default Menu;
