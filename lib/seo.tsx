import type { Metadata } from "next";
import { club, rosa, squadra, NOI, type Partita } from "@/lib/dati";

/** Indirizzo ufficiale del sito: serve per canonical, sitemap, Open Graph e dati strutturati */
export const SITO = "https://asdatleticosanpaolo.it";
export const NOME = "ASD Atletico San Paolo";
export const AUTORE = { nome: club.credito?.nome ?? "Christian Lo Vetere", url: club.credito?.url && club.credito.url !== "#" ? club.credito.url : undefined };

/** Lo stadio di Solarino (SR), come sulla scheda Google del club: per la SEO locale */
export const LUOGO = { citta: "Solarino", provincia: "SR", regione: "Sicilia", cap: "96010", via: "Via Magenta, 168", lat: 37.10505, lng: 15.12462 };

/** Profili social compilati in data/club.json (servono a Google per collegare sito e pagine del club) */
export const SOCIAL = [club.contatti.instagram.url, club.contatti.facebook.url].filter(Boolean) as string[];

/** Metadati di una pagina: titolo, descrizione, indirizzo canonico e anteprima per i social */
export function meta({ titolo, descrizione, percorso, immagine = "/opengraph-image.jpg" }: { titolo: string; descrizione: string; percorso: string; immagine?: string }): Metadata {
  const titoloSocial = `${titolo} | ${NOME}`;
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: percorso },
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: NOME,
      url: percorso,
      title: titoloSocial,
      description: descrizione,
      images: [{ url: immagine, alt: titolo }],
    },
    twitter: { card: "summary_large_image", title: titoloSocial, description: descrizione, images: [immagine] },
  };
}

const assoluto = (p: string) => (p.startsWith("http") ? p : `${SITO}${p}`);

const stadio = {
  "@type": "StadiumOrArena",
  name: club.campo.nome.replace(/[“”"]/g, ""),
  address: { "@type": "PostalAddress", streetAddress: LUOGO.via, addressLocality: LUOGO.citta, addressRegion: LUOGO.provincia, postalCode: LUOGO.cap, addressCountry: "IT" },
  geo: { "@type": "GeoCoordinates", latitude: LUOGO.lat, longitude: LUOGO.lng },
};

/** Il club: squadra di calcio dilettantistica di Solarino */
export function datiClub(conRosa = false) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    "@id": `${SITO}/#club`,
    name: NOME,
    alternateName: ["Atletico San Paolo", "San Paolo Solarino"],
    url: SITO,
    logo: `${SITO}/icona-512.png`,
    image: `${SITO}/opengraph-image.jpg`,
    description: `Squadra di calcio di ${LUOGO.citta} (${LUOGO.provincia}), fondata nel ${club.fondazione}. Gioca in Terza Categoria Siracusa, Girone A (FIGC LND Sicilia), allo ${club.campo.nome.replace(/[“”"]/g, "")}.`,
    sport: "Calcio",
    foundingDate: String(club.fondazione),
    slogan: club.motto.join(" "),
    location: stadio,
    address: stadio.address,
    areaServed: { "@type": "City", name: LUOGO.citta },
    memberOf: { "@type": "SportsOrganization", name: "FIGC LND Sicilia, Terza Categoria Siracusa Girone A" },
    ...(SOCIAL.length ? { sameAs: SOCIAL } : {}),
    ...(club.contatti.email ? { email: club.contatti.email } : {}),
    ...(conRosa
      ? {
          coach: { "@type": "Person", name: rosa.allenatore, jobTitle: "Allenatore" },
          athlete: rosa.giocatori.map((g) => ({
            "@type": "Person",
            name: [g.nome, g.cognome].filter(Boolean).join(" "),
            ...(g.foto ? { image: assoluto(g.foto) } : {}),
          })),
        }
      : {}),
  };
}

/** Il sito, con l'autore */
export function datiSito() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITO}/#sito`,
    name: NOME,
    url: SITO,
    inLanguage: "it-IT",
    publisher: { "@id": `${SITO}/#club` },
    creator: { "@type": "Person", name: AUTORE.nome, ...(AUTORE.url ? { url: AUTORE.url } : {}) },
  };
}

/** Una partita, come evento sportivo con il risultato */
export function datiPartita(p: Partita, immagine?: string) {
  const casa = squadra(p.casa);
  const ospite = squadra(p.ospite);
  const team = (s: ReturnType<typeof squadra>) => (s.id === NOI ? { "@id": `${SITO}/#club`, "@type": "SportsTeam", name: NOME } : { "@type": "SportsTeam", name: s.completo || s.nome });
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${casa.nome} - ${ospite.nome}`,
    description: `${p.competizione ?? "Terza Categoria Siracusa, Girone A"}${p.competizione ? "" : `, ${p.giornata}ª giornata`}${p.gol ? `: ${casa.nome} ${p.gol[0]}-${p.gol[1]} ${ospite.nome}` : ""}`,
    startDate: p.data,
    sport: "Calcio",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${SITO}/partite/${p.slug}`,
    homeTeam: team(casa),
    awayTeam: team(ospite),
    competitor: [team(casa), team(ospite)],
    location: { "@type": "Place", name: p.campo.nome.replace(/[“”"]/g, ""), address: { "@type": "PostalAddress", addressLocality: p.campo.citta.replace(/\s*\(.*\)/, ""), addressCountry: "IT" } },
    organizer: { "@type": "SportsOrganization", name: "FIGC LND Sicilia" },
    ...(immagine ? { image: assoluto(immagine) } : {}),
  };
}

/** Script JSON-LD da mettere nella pagina */
export function JsonLd({ dati }: { dati: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dati).replace(/</g, "\\u003c") }} />;
}
