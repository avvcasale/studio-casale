"use server";

import { Resend } from "resend";
import type { ContactFormState } from "./contact-form-state";

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = getText(formData, "name");
  const email = getText(formData, "email");
  const message = getText(formData, "message");
  const values = { name, email, message };

  if (name.length < 2 || name.length > 120) {
    return {
      error: "Inserisci un nome valido (da 2 a 120 caratteri).",
      values,
    };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Inserisci un indirizzo email valido.", values };
  }
  if (message.length < 10 || message.length > 5000) {
    return {
      error: "Il messaggio deve contenere da 10 a 5000 caratteri.",
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Contact form is unavailable: RESEND_API_KEY is missing.");
    return {
      error: "Il servizio non è al momento disponibile. Riprova più tardi.",
      values,
    };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Studio legale Casale <info@avvocatoattardi.com>",
      to: "avvalfonsoattardi@gmail.com",
      replyTo: email,
      subject: "Richiesta di contatto dal sito",
      text: `Nome: ${name}\nEmail: ${email}\n\nMessaggio:\n${message}`,
    });

    if (error) {
      console.error("Contact email delivery failed:", error);
      return {
        error: "Non è stato possibile inviare il messaggio. Riprova più tardi.",
        values,
      };
    }
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return {
      error: "Non è stato possibile inviare il messaggio. Riprova più tardi.",
      values,
    };
  }

  return {
    success:
      "Messaggio inviato correttamente. Ti risponderemo appena possibile.",
  };
}
