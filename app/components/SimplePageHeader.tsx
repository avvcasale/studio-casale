interface Props {
  title: string;
  subtitle?: string;
}

export default function SimplePageHeader({ title, subtitle }: Props) {
  return (
    <section className="relative w-full pt-30 pb-10 md:py-36 bg-[#090a0f] overflow-hidden border-b border-neutral-800/60">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
        <div className="w-[600px] h-[200px] bg-[#566b8f]/15 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
        {/* Title */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-serif text-neutral-100 tracking-tight leading-tight"
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            className="text-base md:text-xl text-white font-light max-w-2xl mx-auto leading-relaxed pt-2"
          >
            {subtitle}
          </p>
        )}

        {/* Decorative Divider */}
        <div className="h-0.5 w-12 bg-[#566b8f] mx-auto pt-2" />
      </div>
    </section>
  );
}
