"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Logo from "./Logo";

const NavBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const isNavigatingRef = useRef(false);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    isNavigatingRef.current = false;
    setOpenMenu(false);
  }, [pathname]);

  const handleToggleMenu = () => {
    if (isNavigatingRef.current) return;
    setOpenMenu((prev) => !prev);
  };

  const handleNavigate = (href: string) => {
    if (isNavigatingRef.current) return;

    const destination = new URL(href, window.location.href);
    if (destination.pathname === pathname) {
      setOpenMenu(false);
      return;
    }

    isNavigatingRef.current = true;
    router.push(href);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/45 px-6 py-3.5 text-[#fafafa] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-4 focus:outline-none"
          >
            <div className="relative overflow-hidden p-1 transition-transform duration-200 group-hover:scale-105">
              <Logo />
            </div>
          </Link>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label={openMenu ? "Chiudi menu" : "Apri menu"}
            aria-expanded={openMenu}
            className={`relative z-[1010] cursor-pointer rounded-full border p-2.5 transition-colors duration-200 focus:outline-none ${
              openMenu
                ? "border-[#121010]/20 bg-[#121010]/5 hover:bg-[#121010]/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <MenuSvg openNavigation={openMenu} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {openMenu && (
          <Menu
            onNavigate={handleNavigate}
            onClose={() => {
              if (!isNavigatingRef.current) setOpenMenu(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
