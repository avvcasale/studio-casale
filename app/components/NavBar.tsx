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
  const pendingNavigation = useRef<string | null>(null);

  useEffect(() => {
    if (!pendingNavigation.current) return;

    pendingNavigation.current = null;
    setOpenMenu(false);
    setIsNavigating(false);
  }, [pathname]);

  const handleClick = () => {
    if (isNavigating) return;
    setOpenMenu((isOpen) => !isOpen);
  };

  const handleNavigate = (href: string) => {
    if (pendingNavigation.current) return;

    const destination = new URL(href, window.location.href);
    if (destination.pathname === pathname) {
      setOpenMenu(false);
      return;
    }

    pendingNavigation.current = destination.pathname;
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
            disabled={isNavigating}
            onClick={handleClick}
            aria-label={openMenu ? "Chiudi menu" : "Apri menu"}
            aria-expanded={openMenu}
            className={`relative z-[1010] cursor-pointer rounded-full border p-2.5 transition-all duration-300 focus:outline-none disabled:cursor-wait disabled:opacity-50 ${
              openMenu
                ? "border-[#121010]/20 bg-[#121010]/5 hover:bg-[#121010]/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <MenuSvg openNavigation={openMenu} />
          </button>
        </div>
      </nav>

      {/* Fuori dalla nav così fixed è sempre relativo al viewport */}
      <AnimatePresence initial={false}>
        {isNavigating && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-[1001] bg-[#121010]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {openMenu && (
          <Menu
            onNavigate={handleNavigate}
            onClose={() => setOpenMenu(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
