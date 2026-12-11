import Link from "@/components/Link";

type ArrowLinkVariant = "onLight" | "onCrimson";

interface ArrowLinkProps {
  linkName: string;
  linkUrl: string;
  variant?: ArrowLinkVariant;
  className?: string;
}

const variantStyles: Record<ArrowLinkVariant, string> = {
  onLight:
    "border-[#A62436] bg-[#A62436] text-white hover:border-[#A62436] hover:bg-white hover:text-[#A62436]",
  onCrimson:
    "border-white bg-white text-[#A62436] hover:border-white hover:bg-transparent hover:text-white",
};

export default function ArrowLink({
  linkName,
  linkUrl,
  variant = "onLight",
  className = "",
}: ArrowLinkProps) {
  return (
    <Link
      href={linkUrl}
      className={`group inline-flex w-full items-center justify-center gap-3.5 border px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62436] sm:w-auto sm:px-8 ${variantStyles[variant]} ${className}`}
    >
      <span>{linkName}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5"
      >
        →
      </span>
    </Link>
  );
}
