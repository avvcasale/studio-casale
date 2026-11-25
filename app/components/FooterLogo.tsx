"use client";

import Image from "next/image";

export default function FooterLogo() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className="block transition-opacity hover:opacity-100 opacity-90 mb-8 cursor-pointer"
      aria-label="Torna all'inizio"
    >
      <Image
        src="/try.svg"
        width={793}
        height={644}
        alt="Studio Legale Attardi logo"
        className="h-auto w-[50px] object-contain"
      />
    </button>
  );
}
