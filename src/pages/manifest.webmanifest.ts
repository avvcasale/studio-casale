export function GET() {
  return new Response(
    JSON.stringify({
      name: "Studio Legale Casale",
      short_name: "Studio Casale",
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#121010",
      icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
    }),
    {
      headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
    },
  );
}
