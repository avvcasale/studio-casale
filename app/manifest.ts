import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Studio Legale Studio legale Casale",
    short_name: "Studio Attardi",
    description:
      "Studio Legale Studio legale Casale, avvocato a Salerno. Informazioni, aree di competenza e approfondimenti giuridici.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    lang: "it",
    icons: [
      {
        src: "/Logo.png",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
