"use client";
import { useState } from "react";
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
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null,
  );

  const handleClick = () => {
    setOpenMenu(!openMenu);
  };

  const handleNavigate = (href: string) => {
    setPendingNavigation(href);
    setOpenMenu(false);
  };

  const handleMenuExitComplete = () => {
    if (!pendingNavigation) return;
    router.push(pendingNavigation);
    setPendingNavigation(null);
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
          className="cursor-pointer z-[1000] relative p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 focus:outline-none"
          onClick={handleClick}
          aria-label="Toggle Menu"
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
