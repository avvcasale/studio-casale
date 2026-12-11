import { useState } from "react";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "@/components/Link";
import Logo from "./Logo";

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState(false);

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
              onClick={() => setOpenMenu(true)}
              aria-label="Apri menu"
              aria-expanded={openMenu}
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
