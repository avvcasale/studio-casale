"use client";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/data";
import Link from "next/link";
import MenuSvg from "./MenuSvg";

const emptySubscribe = () => () => {};

type MenuProps = {
  open: boolean;
  onClose: () => void;
};

const Menu: React.FC<MenuProps> = ({ open, onClose }) => {
  const pathname = usePathname();
  const [navigatingHref, setNavigatingHref] = useState<string | null>(null);
  const [prevOpen, setPrevOpen] = useState(open);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevOpen !== open || prevPathname !== pathname) {
    setPrevOpen(open);
    setPrevPathname(pathname);
    if (!open || prevPathname !== pathname) {
      setNavigatingHref(null);
    }
  }

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!isClient || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu di navigazione"
      className="fixed inset-0 z-[1000] block sm:grid sm:place-items-center sm:p-8 lg:p-12"
    >
      {/* Backdrop su desktop (cliccabile per chiudere) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-0 hidden bg-[#121010]/65 transition-opacity duration-200 ease-out motion-reduce:transition-none sm:block"
      />

      <div className="relative z-10 flex h-dvh w-full flex-col bg-white text-[#121010] transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none sm:h-auto sm:max-h-[88vh] sm:min-h-[560px] sm:w-full sm:max-w-6xl sm:overflow-hidden sm:rounded-3xl sm:border sm:border-[#121010]/15 sm:bg-white sm:shadow-[0_35px_90px_-20px_rgba(18,16,16,0.5)] lg:min-h-[620px]">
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

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Chiudi menu"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#121010]/15 bg-[#121010]/5 p-2 text-[#121010] hover:border-[#A62436] hover:bg-[#A62436]/10 hover:text-[#A62436] focus:outline-none"
                >
                  <MenuSvg openNavigation={true} />
                </button>
              </div>
            </div>

            <nav
              aria-label="Navigazione principale"
              className="my-auto grid grid-cols-1 py-4 sm:grid-cols-2 sm:gap-x-12 sm:py-8"
            >
              {nav.map((item, index) => {
                const isSelected = navigatingHref === item.href;
                const isDimmed = navigatingHref !== null && !isSelected;

                return (
                  <div
                    key={item.id}
                    className="group border-b border-[#121010]/10 hover:border-[#A62436]"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (item.href === pathname) {
                          onClose();
                        } else {
                          setNavigatingHref(item.href);
                        }
                      }}
                      className={`flex min-h-[64px] items-center justify-between gap-4 py-2 text-[#121010] transition-opacity hover:text-[#A62436] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62436] sm:min-h-[82px] lg:min-h-[88px] ${
                        isDimmed ? "opacity-40" : "opacity-100"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] tracking-wider text-[#A62436]/75 group-hover:text-[#A62436] sm:text-[11px]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-[1.35rem] font-light leading-tight tracking-tight sm:text-[1.65rem] lg:text-[1.8rem]">
                          {item.title}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#121010]/30 group-hover:text-[#A62436] sm:text-sm"
                      >
                        {isSelected ? "..." : "→"}
                      </span>
                    </Link>
                  </div>
                );
              })}
            </nav>

            <div className="hidden items-center justify-between pt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#121010] sm:flex">
              <span>Diritto Penale e Processuale</span>
              <span>Ricevimento su appuntamento</span>
            </div>
          </div>

          {/* Quinta bordeaux piena */}
          <aside className="relative flex flex-row items-center justify-between gap-4 bg-[#A62436] px-6 py-7 text-[#F7F4EE] sm:h-full sm:flex-col sm:items-start sm:justify-between sm:border-l sm:border-[#121010]/10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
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
                className="group inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white py-2 pl-4 pr-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A62436] shadow-sm hover:border-[#A62436]/40 hover:bg-[#FAF8F7] hover:shadow-md sm:w-full sm:justify-between sm:py-2.5 sm:pl-6 sm:pr-2.5 sm:text-xs"
              >
                <span>Contatta lo studio</span>

                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#A62436] text-white sm:h-8 sm:w-8"
                >
                  →
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Menu;
