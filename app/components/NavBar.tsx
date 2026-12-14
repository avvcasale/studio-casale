"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Logo from "./Logo";

const NavBar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (openMenu) {
      setOpenMenu(false);
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/45 px-6 py-3.5 text-[#fafafa] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-4 focus:outline-none">
            <div className="relative overflow-hidden p-1">
              <Logo />
            </div>
          </Link>

          {!openMenu && (
            <button
              type="button"
              id="site-menu-trigger"
              onClick={() => setOpenMenu(true)}
              aria-label="Apri menu"
              aria-expanded={openMenu}
              aria-controls="site-navigation"
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-2.5 hover:bg-white/10 focus:outline-none"
            >
              <MenuSvg openNavigation={false} />
            </button>
          )}
        </div>
      </header>

      <Menu open={openMenu} onClose={() => setOpenMenu(false)} />
    </>
  );
};

export default NavBar;
