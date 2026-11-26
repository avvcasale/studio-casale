import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-20 text-neutral-950">
      <div className="w-full max-w-xl text-center">
        <p className="font-serif text-lg tracking-wide text-neutral-900">
          Studio Legale <span className="text-[#781826]">Casale</span>
        </p>
        <div
          aria-hidden="true"
          className="mx-auto my-8 h-px w-12 bg-[#781826]"
        />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#A62436]">
          Errore 404
        </p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
          Pagina non trovata
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-neutral-600">
          La pagina che cerchi non esiste o è stata spostata.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center rounded-full bg-[#781826] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#5f121d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#781826]"
        >
          Torna alla home
        </Link>
      </div>
    </main>
  );
}
