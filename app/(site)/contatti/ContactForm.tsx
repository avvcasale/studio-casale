"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendContactMessage } from "./actions";
import type { ContactFormState } from "./contact-form-state";

const initialState: ContactFormState = {};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="p-8 md:p-10 border border-neutral-200/80 bg-neutral-50/30 rounded-sm space-y-6"
      aria-describedby="contact-form-note"
    >
      <div className="border-b border-neutral-200/60 pb-4 mb-6">
        <h3 className="font-serif text-xl font-medium text-neutral-900">
          Richiesta Contatto
        </h3>
        <p className="text-xs font-light text-neutral-500 mt-1">
          Compila il modulo per inviare un messaggio alla segreteria dello
          studio.
        </p>
      </div>

      {state.error ? (
        <p
          role="alert"
          className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p
          role="status"
          className="rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          {state.success}
        </p>
      ) : null}

      <div className="space-y-2">
        <label
          htmlFor="contact-name"
          className="block text-xs font-mono uppercase tracking-wider text-neutral-600"
        >
          Nome e cognome
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          defaultValue={state.values?.name}
          placeholder="Nome Cognome"
          className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#566b8f] focus:outline-none focus:ring-2 focus:ring-[#566b8f]/15"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-email"
          className="block text-xs font-mono uppercase tracking-wider text-neutral-600"
        >
          Indirizzo Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          defaultValue={state.values?.email}
          placeholder="Indirizzo Email"
          className="w-full rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#566b8f] focus:outline-none focus:ring-2 focus:ring-[#566b8f]/15"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-xs font-mono uppercase tracking-wider text-neutral-600"
        >
          Oggetto o messaggio
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          defaultValue={state.values?.message}
          placeholder="Descrivi brevemente la tua richiesta..."
          className="w-full resize-y rounded-sm border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#566b8f] focus:outline-none focus:ring-2 focus:ring-[#566b8f]/15"
        />
      </div>

      <div className="pt-2 space-y-4">
        <p
          id="contact-form-note"
          className="text-xs font-light text-neutral-500"
        >
          I dati saranno trattati secondo la nostra{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-2 hover:text-neutral-900"
          >
            informativa sulla privacy
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-sm bg-[#566b8f] py-3.5 text-xs font-mono uppercase tracking-widest text-white transition-colors hover:bg-[#435675] disabled:cursor-wait disabled:opacity-60 cursor-pointer"
        >
          {isPending ? "Invio in corso..." : "Invia messaggio"}
        </button>
      </div>
    </form>
  );
}
