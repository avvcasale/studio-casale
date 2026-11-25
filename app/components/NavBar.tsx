"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Menu from "./Menu";
import MenuSvg from "./MenuSvg";
import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const handleClick = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 text-[#fafafa] py-3.5 px-6 transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-4 group focus:outline-none"
        >
          <div className="relative overflow-hidden p-1 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={"/logo.jpeg"}
              width={793}
              height={644}
              alt="Studio Legale Attardi logo"
              priority
              style={{ width: "48px", height: "auto" }}
              className="w-12 h-auto object-contain brightness-95 group-hover:brightness-100 transition-all"
            />
            {/*  <Logo /> */}
          </div>

          <div className="flex flex-col justify-center border-l border-white/15 pl-4 py-0.5">
            <h2 className="text-white font-serif text-lg md:text-xl font-medium tracking-wide leading-tight group-hover:text-blue-200/90 transition-colors">
              Studio legale Casale
            </h2>
            <p className="text-stone-400 text-[10px] uppercase tracking-[0.25em] font-semibold mt-0.5">
              Studio legale
            </p>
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
        <AnimatePresence mode="wait">{openMenu && <Menu />}</AnimatePresence>
      </div>
    </nav>
  );
};

export default NavBar;
