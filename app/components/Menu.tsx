"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { nav } from "@/lib/data";

const emptySubscribe = () => () => {};

type MenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function Menu({ open, onClose }: MenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useLayoutEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;
    const previousBodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };
    const htmlOverflow = html.style.overflow;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    html.style.overflow = "hidden";

    return () => {
      Object.assign(body.style, previousBodyStyles);
      html.style.overflow = htmlOverflow;
      window.scrollTo(window.scrollX, scrollY);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) {
      if (wasOpen.current)
        document.getElementById("site-menu-trigger")?.focus();
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ) ?? [],
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!isClient) return null;

  return createPortal(
    <>
      <button
        type="button"
        aria-label="Chiudi il menu cliccando sullo sfondo"
        aria-hidden={!open}
        tabIndex={-1}
        inert={!open}
        onClick={onClose}
        className={`fixed inset-y-0 left-0 z-[1000] hidden w-1/2 cursor-default bg-[#121010]/40 transition-opacity duration-700 motion-reduce:transition-none md:block ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        ref={dialogRef}
        id="site-navigation"
        role="dialog"
        aria-modal={open || undefined}
        aria-hidden={!open}
        aria-label="Menu di navigazione"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[1001] h-dvh w-full overflow-y-auto overscroll-contain bg-[#A62436]/95 text-[#F7F4EE] backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none md:w-1/2 ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="relative flex min-h-dvh flex-col pb-5">
          <div className="sticky top-0 z-10 flex h-[4.8rem] shrink-0 items-center px-6 sm:px-10 md:px-12">
            <Link
              href="/"
              onNavigate={onClose}
              className="max-w-[calc(100%-5rem)] font-serif text-[11px] uppercase tracking-[0.16em] sm:text-sm md:text-base"
            >
              Avv. Alessandra Casale
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi menu"
              className="absolute right-[max(1.5rem,calc((100vw-80rem)/2))] cursor-pointer rounded-full border border-white/10 bg-white/5 p-2.5 hover:bg-white/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#F7F4EE]"
            >
              <span
                className="relative flex h-6 w-6 items-center justify-center"
                aria-hidden="true"
              >
                <span className="absolute h-px w-5 rotate-45 bg-[#F7F4EE]" />
                <span className="absolute h-px w-5 -rotate-45 bg-[#F7F4EE]" />
              </span>
            </button>
          </div>

          <nav
            aria-label="Navigazione principale"
            className="my-auto flex flex-col gap-3 px-6 py-12 sm:px-10 md:gap-4 md:px-12"
          >
            {nav.map((item, index) => (
              <div key={item.id} className="overflow-hidden">
                <Link
                  href={item.href}
                  onNavigate={onClose}
                  className={`block w-fit font-serif text-[clamp(1.7rem,5.2vh,2.7rem)] leading-[1.05] tracking-[-0.035em] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#F7F4EE] md:text-[clamp(2rem,3.3vw,3.4rem)] ${open ? "site-menu-link-enter" : ""}`}
                  style={{ animationDelay: `${0.18 + index * 0.08}s` }}
                >
                  {item.title}
                </Link>
              </div>
            ))}
          </nav>

          <div className="mx-6 grid grid-cols-2 items-end gap-5 border-t border-[#F7F4EE]/20 pt-4 font-mono text-[9px] uppercase tracking-[0.14em] sm:mx-10 sm:text-[10px] md:mx-12">
            <div className="flex items-center gap-3">
              <a
                href="tel:+393492574658"
                className="inline-flex items-center gap-2 rounded-2xl border border-white bg-white px-3 py-1.5 text-[#A62436] transition-colors hover:bg-transparent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                Chiamaci
              </a>
              <a
                href="mailto: alessandra.casale95@gmail.com"
                aria-label="Invia una email allo studio"
                className="inline-flex h-7 w-7 items-center justify-center rounded-2xl border border-white bg-white text-[#A62436] transition-colors hover:bg-transparent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="text-right leading-relaxed text-[#F7F4EE]/80">
              <p>Salerno</p>
              <p>Su appuntamento</p>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
}
