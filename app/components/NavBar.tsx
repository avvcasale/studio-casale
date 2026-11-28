"use client";
import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Logo from "./Logo";

const NavBar = () => {
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const pendingNavigation = useRef<string | null>(null);

  const handleClick = () => {
    if (isNavigating) return;
    setOpenMenu((isOpen) => !isOpen);
  };

  const handleNavigate = (href: string) => {
    if (pendingNavigation.current) return;
    pendingNavigation.current = href;
    setIsNavigating(true);
    setOpenMenu(false);
  };

  const handleMenuExitComplete = () => {
    const href = pendingNavigation.current;
    if (!href) return;
    pendingNavigation.current = null;
    router.push(href);
    setIsNavigating(false);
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
      <AnimatePresence mode="wait" onExitComplete={handleMenuExitComplete}>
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
