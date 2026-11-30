"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Logo from "./Logo";

const NavBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const pendingNavigation = useRef(false);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    pendingNavigation.current = false;

    const timer = window.setTimeout(() => {
      setIsNavigating(false);
      setOpenMenu(false);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  const handleClick = () => {
    if (pendingNavigation.current || isNavigating) return;
    setOpenMenu((isOpen) => !isOpen);
  };

  const handleNavigate = (href: string) => {
    if (pendingNavigation.current) return;

    const destination = new URL(href, window.location.href);
    if (destination.pathname === pathname) {
      setOpenMenu(false);
      return;
    }

    pendingNavigation.current = true;
    setIsNavigating(true);
    router.push(href);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/45 px-6 py-3.5 text-[#fafafa] backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Brand / Logo */}
          <Link
            href="/"
            className="group flex items-center gap-4 focus:outline-none"
          >
            <div className="relative overflow-hidden p-1 transition-transform duration-300 group-hover:scale-105">
              <Logo />
            </div>
          </Link>

          {/* Menu Trigger Button */}
          <button
            type="button"
            onClick={handleClick}
            aria-label={openMenu ? "Chiudi menu" : "Apri menu"}
            aria-expanded={openMenu}
            className={`relative z-[1010] cursor-pointer rounded-full border p-2.5 transition-all duration-300 focus:outline-none ${
              openMenu
                ? "border-[#121010]/20 bg-[#121010]/5 hover:bg-[#121010]/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <MenuSvg openNavigation={openMenu} />
          </button>
        </div>
      </nav>

      {/* Velo editoriale durante il cambio rotta per evitare il flash della pagina precedente */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            key="route-transition-veil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[1005] flex flex-col items-center justify-center bg-white text-[#121010]"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#A62436]">
                Studio Legale
              </span>
              <span className="font-serif text-3xl font-light italic tracking-tight text-[#121010]">
                Casale
              </span>
              <span className="mt-1 h-[2px] w-10 bg-[#A62436]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fuori dalla nav così fixed è sempre relativo al viewport */}
      <AnimatePresence>
        {openMenu && (
          <Menu
            onNavigate={handleNavigate}
            onClose={() => {
              if (!isNavigating) setOpenMenu(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
