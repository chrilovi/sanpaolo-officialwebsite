import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Intestazione } from "@/components/Intestazione";
import { PiePagina } from "@/components/PiePagina";
import { fmt, prossima, squadra } from "@/lib/dati";
import "./globals.css";

// Font ospitati nel sito (niente richieste a Google).
// Inter: testi e numeri, come nei template dei post
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
});
// Zolina: i nomi delle squadre, come nei Next Match
const zolina = localFont({ src: "./fonts/zolina-regular.ttf", weight: "400", variable: "--font-zolina" });
// Vanguard CF è la versione demo: serve la licenza prima di andare online
const vanguard = localFont({ src: "./fonts/vanguard-xbi.otf", weight: "800", style: "italic", variable: "--font-vanguard" });

// Indirizzo del sito, per le anteprime dei link su WhatsApp e Instagram: su Vercel lo dà la piattaforma
const SITO = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITO),
  title: { default: "ASD Atletico San Paolo", template: "%s | ASD Atletico San Paolo" },
  description: "Sito ufficiale dell’ASD Atletico San Paolo di Solarino: prossima partita, risultati, classifica, rosa e partner.",
  icons: { icon: "/img/stemmi/san-paolo.svg" },
};

export const viewport: Viewport = { themeColor: "#081a48", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const rigaProssima = prossima
    ? `${squadra(prossima.casa).breve} - ${squadra(prossima.ospite).breve}, ${fmt.giornoTesto(prossima.data)} alle ${fmt.ora(prossima.data)}`
    : undefined;
  return (
    <html lang="it" className={`${inter.variable} ${zolina.variable} ${vanguard.variable}`}>
      <body className="relative overflow-x-hidden font-sans">
        <Intestazione prossima={rigaProssima} />
        <main className="overflow-x-clip">{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
