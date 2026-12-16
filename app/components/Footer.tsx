"use client";

import Link from "next/link";
import { nav } from "@/lib/data";
import ArrowLink from "./ArrowLink";

type ContactDetail =
  | {
      label: string;
      value: string;
      labelClassName: string;
      kind: "text";
    }
  | {
      label: string;
      value: string;
      href: string;
      labelClassName: string;
      linkClassName: string;
      kind: "link";
    };

const contactDetails: ContactDetail[] = [
  {
    label: "Sede Salerno",
    value:
      "Corso Vittorio Emanuele 104, 84123 Salerno (SA) — Ricevimento su appuntamento",
    labelClassName: "text-[#F7F4EE] font-semibold",
    kind: "text",
  },
  {
    label: "Sede Teora",
    value: "Via Capo Teora 1, 83056 Teora (AV)",
    labelClassName: "text-[#F7F4EE] font-semibold",
    kind: "text",
  },
  {
    label: "Telefono",
    value: "+39 349 257 4658",
    href: "tel:+393492574658",
    labelClassName: "text-[#F7F4EE] font-semibold",
    linkClassName: "font-medium text-white transition-opacity hover:opacity-85",
    kind: "link",
  },
  {
    label: "Posta Elettronica",
    value: "alessandra.casale95@gmail.com",
    href: "mailto:alessandra.casale95@gmail.com",
    labelClassName: "text-[#F7F4EE] font-semibold",
    linkClassName: "text-[#F7F4EE] transition-colors hover:text-white",
    kind: "link",
  },
  {
    label: "PEC",
    value: "alessandra.casale@pec.it",
    href: "mailto:alessandra.casale@pec.it",
    labelClassName: "text-[#F7F4EE] font-semibold",
    linkClassName: "text-[#F7F4EE] transition-colors hover:text-white",
    kind: "link",
  },
  {
    label: "P. IVA",
    value: "03168360646",
    labelClassName: "text-[#F7F4EE] font-semibold",
    kind: "text",
  },
];

export default function Footer() {
  const annoCorrente = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#A62436] px-6 pt-16 pb-10 text-[#F7F4EE] md:px-16 md:pt-20 md:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 border-b border-white/75 pb-12 md:grid-cols-12 md:gap-8 md:pb-14">
          {/* Colonna 1: Identità dello studio */}
          <div className="space-y-4 md:col-span-5">
            <div>
              <h2 className="font-serif text-3xl font-light tracking-tight text-[#F7F4EE] sm:text-4xl">
                Avv. Alessandra Casale
              </h2>
            </div>

            <p className="max-w-sm text-sm font-normal leading-relaxed text-[#F7F4EE]">
              Studio penalistico con rete di collaborazioni dedicate. Ascolto,
              chiarezza e tutela legale in ogni fase del procedimento.
            </p>

            <div className="pt-1">
              <ArrowLink
                linkName="Richiedi una consulenza"
                linkUrl="/contatti"
                variant="onCrimson"
              />
            </div>
          </div>

          {/* Colonna 2: Navigazione */}
          <div className="space-y-4 md:col-span-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F7F4EE]">
              Navigazione
            </p>

            <ul className="space-y-2.5 text-sm font-normal">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-block text-[#F7F4EE] transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonna 3: Recapiti e ricevimento */}
          <div className="space-y-4 md:col-span-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F7F4EE]">
              Recapiti e Studio
            </p>

            <div className="space-y-3 text-sm font-normal text-[#F7F4EE]">
              {contactDetails.map((detail) => (
                <p key={detail.label}>
                  <span
                    className={`mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] ${detail.labelClassName}`}
                  >
                    {detail.label}
                  </span>
                  {detail.kind === "link" ? (
                    <a href={detail.href} className={detail.linkClassName}>
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Barra inferiore privacy e copyright */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 font-mono text-[11px] text-[#F7F4EE] sm:flex-row sm:items-center">
          <p>
            © {annoCorrente} Studio Legale Casale — Avv. Alessandra Casale.
            Tutti i diritti riservati.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
