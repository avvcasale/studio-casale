interface Props {
  title: string;
}

export default function SimplePageHeader({ title }: Props) {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#F7F4EE]/12 bg-[#121010] pt-28 pb-14 text-[#F7F4EE] md:pt-36 md:pb-20">
      {/* Grana sottile per matericità editoriale */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Bagliore radiale caldo bordeaux */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 z-0 h-[280px] w-[680px] -translate-x-1/2 rounded-full bg-[#A62436]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        <div className="inline-block">
          <h1 className="font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#F7F4EE] sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <div className="mt-4 h-[2px] w-full bg-[#A62436]" />
        </div>
      </div>
    </section>
  );
}
