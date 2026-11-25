import Link from "next/link";

interface ArrowLinkProps {
  linkName: string;
  linkUrl: string;
}

export default function ArrowLink({ linkName, linkUrl }: ArrowLinkProps) {
  return (
    <Link
      href={linkUrl}
      className="group inline-flex items-center gap-3 text-slate-600 text-sm uppercase tracking-widest font-mono font-medium"
    >
      {/* Testo con leggera variazione di colore al passaggio */}
      <span className="transition-colors duration-300 group-hover:text-black">
        {linkName}
      </span>

      {/* Linea sottile ad allungamento progressivo */}
      <div className="relative w-8 h-px bg-slate-300 overflow-hidden">
        <div className="absolute inset-0 -translate-x-full bg-blue-800 transition-transform duration-300 ease-out group-hover:translate-x-0" />
      </div>

      {/* Freccia minimale con translate X legato all'hover del gruppo */}
      <span className="inline-block text-xs text-slate-500 transition-all duration-300 group-hover:translate-x-[3px] group-hover:text-black">
        →
      </span>
    </Link>
  );
}
