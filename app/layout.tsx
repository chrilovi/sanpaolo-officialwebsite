import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Intestazione } from "@/components/Intestazione";
import { PiePagina } from "@/components/PiePagina";
import "./globals.css";

// Font ospitati nel sito (niente richieste a Google).
// Inter: testi e numeri, come nei template dei post (il corsivo serve per i numeri)
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
});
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
    <html lang="it" className={`${inter.variable} ${zolina.variable} ${vanguard.variable}`}>
      <body className="relative overflow-x-hidden font-sans">
        <Intestazione />
        <main>{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
