import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Animazioni } from "@/components/Animazioni";
import { Intestazione } from "@/components/Intestazione";
import { PiePagina } from "@/components/PiePagina";
import "./globals.css";

// Font ospitati nel sito (niente richieste a Google): Montserrat per i testi, come nei post
const montserrat = localFont({ src: "./fonts/montserrat-latin-wght-normal.woff2", weight: "100 900", variable: "--font-montserrat" });
// Zolina: solo per i nomi delle squadre, come nei Next Match
const zolina = localFont({ src: "./fonts/zolina-regular.ttf", weight: "400", variable: "--font-zolina" });
// Vanguard CF è la versione demo: serve la licenza prima di andare online
const vanguard = localFont({ src: "./fonts/vanguard-xbi.otf", weight: "800", style: "italic", variable: "--font-vanguard" });

export const metadata: Metadata = {
  title: { default: "ASD Atletico San Paolo", template: "%s | ASD Atletico San Paolo" },
  description: "Sito ufficiale dell’ASD Atletico San Paolo di Solarino: partite, risultati, classifica, squadra e partner.",
  icons: { icon: "/img/stemmi/san-paolo.svg" },
};

export const viewport: Viewport = { themeColor: "#04123A", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning className={`${montserrat.variable} ${zolina.variable} ${vanguard.variable}`}>
      <head>
        {/* Attiva le animazioni allo scroll solo se JavaScript funziona: senza, tutto resta visibile */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-anim')" }} />
      </head>
      <body className="relative overflow-x-hidden font-sans">
        <Intestazione />
        <main>{children}</main>
        <PiePagina />
        <Animazioni />
      </body>
    </html>
  );
}
