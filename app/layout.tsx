import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Intestazione } from "@/components/Intestazione";
import { PiePagina } from "@/components/PiePagina";
import "./globals.css";

// Font ospitati nel sito (niente richieste a Google): Inter Tight per i testi
const inter = localFont({ src: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter" });
// Josefin Sans fa le veci di Zolina (font dei Next Match) finché non abbiamo il file
const josefin = localFont({
  src: [
    { path: "./fonts/josefin-sans-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/josefin-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/josefin-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-josefin",
});
// Vanguard CF è la versione demo: serve la licenza prima di andare online
const vanguard = localFont({ src: "./fonts/vanguard-xbi.otf", weight: "800", style: "italic", variable: "--font-vanguard" });

export const metadata: Metadata = {
  title: { default: "ASD Atletico San Paolo", template: "%s | ASD Atletico San Paolo" },
  description: "Sito ufficiale dell’ASD Atletico San Paolo di Solarino: partite, risultati, classifica, squadra e partner.",
  icons: { icon: "/img/stemmi/san-paolo.svg" },
};

export const viewport: Viewport = { themeColor: "#04123A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${josefin.variable} ${vanguard.variable}`}>
      <body className="relative overflow-x-hidden font-sans">
        <Intestazione />
        <main>{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
