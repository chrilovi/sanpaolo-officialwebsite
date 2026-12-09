import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Intestazione } from "@/components/Intestazione";
import { PiePagina } from "@/components/PiePagina";
import { AUTORE, JsonLd, LUOGO, NOME, SITO, datiClub, datiSito } from "@/lib/seo";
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

const DESCRIZIONE =
  "Sito ufficiale dell’ASD Atletico San Paolo, la squadra di calcio di Solarino (SR): calendario, risultati, classifica di Terza Categoria Siracusa, rosa, foto delle partite e partner.";

export const metadata: Metadata = {
  metadataBase: new URL(SITO),
  title: { default: `${NOME} | Calcio a Solarino (SR)`, template: `%s | ${NOME}` },
  description: DESCRIZIONE,
  applicationName: NOME,
  keywords: [
    "ASD Atletico San Paolo", "Atletico San Paolo", "San Paolo Solarino", "calcio Solarino", "Solarino",
    "Terza Categoria Siracusa", "Girone A", "Trofeo delle Province", "Stadio Pippo Scatà", "squadra di calcio Siracusa", "FIGC LND Sicilia",
  ],
  authors: [{ name: AUTORE.nome, url: AUTORE.url }],
  creator: AUTORE.nome,
  publisher: NOME,
  category: "sport",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "it_IT", siteName: NOME, url: "/", title: NOME, description: DESCRIZIONE },
  twitter: { card: "summary_large_image", title: NOME, description: DESCRIZIONE },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: [{ url: "/img/stemmi/san-paolo.svg", type: "image/svg+xml" }, { url: "/icona-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  // SEO locale: dove si trova il club
  other: {
    "geo.region": `IT-${LUOGO.provincia}`,
    "geo.placename": `${LUOGO.citta}, ${LUOGO.regione}`,
    "geo.position": `${LUOGO.lat};${LUOGO.lng}`,
    ICBM: `${LUOGO.lat}, ${LUOGO.lng}`,
  },
};

export const viewport: Viewport = { themeColor: "#04123A", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${zolina.variable} ${vanguard.variable}`}>
      <body className="relative overflow-x-hidden font-sans">
        <JsonLd dati={[datiClub(), datiSito()]} />
        <Intestazione />
        <main>{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
