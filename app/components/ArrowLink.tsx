import Link from "next/link";

interface ArrowLinkProps {
  linkName: string;
  linkUrl: string;
}

export default function ArrowLink({ linkName, linkUrl }: ArrowLinkProps) {
  return (
    <Link
      href={linkUrl}
      className="group w-full sm:w-auto justify-center inline-flex items-center gap-3.5 border border-[#A62436] bg-[#A62436] px-6 sm:px-9 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white shadow-lg transition-all duration-300 hover:bg-white hover:border-white hover:text-[#A62436]"
    >
      <span>{linkName}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
      >
        →
      </span>
    </Link>
  );
}
