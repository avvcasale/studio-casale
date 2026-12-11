import { Geist, Geist_Mono, Lora } from "next/font/google";
import "./globals.css";
import { rootMetadata } from "@/lib/seo";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-black text-slate-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
