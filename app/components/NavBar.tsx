"use client";
import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Image from "next/image";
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
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/45 backdrop-blur-md border-b border-white/10 text-[#fafafa] py-3.5 px-6 transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-4 group focus:outline-none"
        >
          <div className="relative overflow-hidden p-1 transition-transform duration-300 group-hover:scale-105">
            <Logo />
          </div>
        </Link>

        {/* Menu Trigger Button */}
        <button
          type="button"
          disabled={isNavigating}
          className={`cursor-pointer z-[1000] relative p-2.5 rounded-full border transition-all duration-300 focus:outline-none disabled:cursor-wait disabled:opacity-50 ${
            openMenu
              ? "border-neutral-300 bg-neutral-900/5 hover:bg-neutral-900/10 sm:border-white/10 sm:bg-white/5 sm:hover:bg-white/10"
              : "border-white/10 bg-white/5 hover:bg-white/10"
          }`}
          onClick={handleClick}
          aria-label={openMenu ? "Chiudi menu" : "Apri menu"}
          aria-expanded={openMenu}
        >
          <MenuSvg openNavigation={openMenu} />
        </button>

        {/* Animated Menu */}
        <AnimatePresence mode="wait" onExitComplete={handleMenuExitComplete}>
          {openMenu && (
            <Menu
              onNavigate={handleNavigate}
              onClose={() => setOpenMenu(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NavBar;
