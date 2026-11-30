"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Logo from "./Logo";

const NavBar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    setOpenMenu(false);
  }, [pathname]);

  const handleToggleMenu = () => {
    setOpenMenu((prev) => !prev);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/45 px-6 py-3.5 text-[#fafafa] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-4 focus:outline-none"
          >
            <div className="relative overflow-hidden p-1">
              <Logo />
            </div>
          </Link>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label={openMenu ? "Chiudi menu" : "Apri menu"}
            aria-expanded={openMenu}
            className={`relative z-[1010] cursor-pointer rounded-full border p-2.5 focus:outline-none ${
              openMenu
                ? "border-[#121010]/20 bg-[#121010]/5 hover:bg-[#121010]/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <MenuSvg openNavigation={openMenu} />
          </button>
        </div>
      </nav>

      <Menu open={openMenu} onClose={() => setOpenMenu(false)} />
    </>
  );
};

export default NavBar;
