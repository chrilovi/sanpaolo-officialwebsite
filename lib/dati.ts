import squadreJson from "@/data/squadre.json";
import partiteJson from "@/data/partite.json";
import classificaJson from "@/data/classifica.json";
import trofeoJson from "@/data/classifica-trofeo.json";
import rosaJson from "@/data/rosa.json";
import partnerJson from "@/data/partner.json";
import clubJson from "@/data/club.json";

export const NOI = "atletico-san-paolo";

export type Squadra = { id: string; nome: string; completo: string; breve: string; stemma: string | null };
/** esterna = servita da Google Drive (niente ottimizzazione di Next); srcGrande = versione per la foto ingrandita */
export type Foto = { src: string; alt: string; grande?: boolean; largo?: boolean; srcGrande?: string; esterna?: boolean };
export type Video = { tipo: string; titolo?: string; youtube: string };
export type Partita = {
  slug: string;
  /** giornata del campionato, oppure turno della coppa */
  giornata: number;
  /** solo per le coppe: nome della competizione e fase (es. "Trofeo delle Province", "Fase a gironi") */
  competizione?: string;
  fase?: string;
  data: string;
  casa: string;
  ospite: string;
  gol: [number, number] | null;
  campo: { nome: string; citta: string };
  marcatori?: { nome: string; minuto: string; squadra: "casa" | "ospite" }[];
  racconto?: { titolo: string[]; paragrafi: string[] };
  copertina?: string;
  fotografo?: string;
  galleria?: Foto[];
  /** id della cartella Google Drive con le foto della partita */
  drive?: string;
  /** nome del file Drive da usare come copertina (es. "ANT06473.JPG") */
  copertinaDrive?: string;
  /** foto della hero (a rotazione): cartella Drive con le foto migliori (es. quelle del post Instagram) */
  driveHero?: string;
  /** in alternativa: nomi dei file della cartella "drive" da usare nella hero */
  heroFoto?: string[];
  /** in alternativa: foto salvate nel sito */
  hero?: string[];
  /** video YouTube: tipo "highlights" oppure "intervista" */
  video?: Video[];
};

const squadre = squadreJson as Record<string, Omit<Squadra, "id">>;

export function squadra(id: string): Squadra {
  const s = squadre[id];
  if (!s) throw new Error(`Squadra sconosciuta: ${id}`);
  return { id, ...s };
}

export function iniziali(nome: string) {
  return nome.replace(/[^A-Za-zÀ-ÿ ]/g, "").slice(0, 2).toUpperCase();
}

/** Testi ancora da compilare, scritti tra parentesi quadre (es. "[Cognome]"): sul sito non si mostrano */
export const segnaposto = (v?: string | null) => !v || /^\[.*\]$/.test(v.trim());
export const compilato = (v?: string | null) => (segnaposto(v) ? undefined : (v as string));

export const partite = (partiteJson as Partita[])
  .map((p) => ({
    ...p,
    // campo non ancora noto: si mostra la città
    campo: segnaposto(p.campo.nome) ? { ...p.campo, nome: p.campo.citta } : p.campo,
    fotografo: compilato(p.fotografo),
  }))
  .sort((a, b) => a.data.localeCompare(b.data));
/** Etichetta breve della partita: "3ª giornata" per il campionato, il nome della coppa per le coppe */
export const turno = (p: Partita) => (p.competizione ? p.competizione : `${p.giornata}ª giornata`);

export const giocate = partite.filter((p) => p.gol !== null);
export const prossima = partite.find((p) => p.gol === null) ?? null;
export const daGiocare = partite.filter((p) => p.gol === null);
/** Prossima partita in testa, poi i risultati dal più recente */
export const perCalendario = [...(prossima ? [prossima] : []), ...giocate.slice().reverse()];
export const ultimaConFoto = giocate.slice().reverse().find((p) => p.drive || p.galleria?.length) ?? null;

/** Giochiamo in casa? E contro chi */
export const inCasa = (p: Partita) => p.casa === NOI;
export const avversaria = (p: Partita) => squadra(inCasa(p) ? p.ospite : p.casa);
/** La prossima allo Scatà */
export const prossimaInCasa = daGiocare.find(inCasa) ?? null;
/** Esito visto da noi: V, N o P */
export function esito(p: Partita) {
  if (!p.gol) return null;
  const [nostri, loro] = inCasa(p) ? p.gol : [p.gol[1], p.gol[0]];
  return nostri > loro ? "V" : nostri < loro ? "P" : "N";
}

/**
 * Vanguard CF in versione demo ha solo lettere senza accento, cifre (tranne il 4) e , . : ; ?
 * I testi che arrivano dai dati passano di qui prima di finire in un titolo: se non si possono
 * scrivere, torna null e si usa un testo di riserva.
 */
export const perTitolo = (s: string) => (/^[A-Za-z0-35-9 ,.:;?]+$/.test(s) ? s.toUpperCase() : null);

export function partita(slug: string) {
  return partite.find((p) => p.slug === slug) ?? null;
}

/** Partita precedente e successiva, per la navigazione nella scheda */
export function vicine(slug: string) {
  const i = giocate.findIndex((p) => p.slug === slug);
  return { prima: i > 0 ? giocate[i - 1] : null, dopo: i >= 0 && i < giocate.length - 1 ? giocate[i + 1] : null };
}

const TZ = "Europe/Rome";
const d = (iso: string) => new Date(iso);
export const fmt = {
  giornoLungo: (iso: string) => d(iso).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).toUpperCase(),
  ora: (iso: string) => d(iso).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: TZ }),
  breve: (iso: string) => d(iso).toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", timeZone: TZ }).replace("/", "."),
  giorno: (iso: string) => d(iso).toLocaleDateString("it-IT", { day: "2-digit", timeZone: TZ }),
  mese: (iso: string) => d(iso).toLocaleDateString("it-IT", { month: "short", timeZone: TZ }).replace(".", "").toUpperCase(),
  settimana: (iso: string) => d(iso).toLocaleDateString("it-IT", { weekday: "short", timeZone: TZ }).replace(".", "").toUpperCase(),
  /** "domenica 20 dicembre" */
  giornoTesto: (iso: string) => d(iso).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }),
  /** "Dicembre 2026" */
  meseAnno: (iso: string) => {
    const t = d(iso).toLocaleDateString("it-IT", { month: "long", year: "numeric", timeZone: TZ });
    return t[0].toUpperCase() + t.slice(1);
  },
  /** chiave del mese, per raggruppare: "2026-12" */
  chiaveMese: (iso: string) => d(iso).toLocaleDateString("sv-SE", { year: "numeric", month: "2-digit", timeZone: TZ }).slice(0, 7),
};

export function mappa(nome: string, citta: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nome.replace(/[“”"]/g, "")} ${citta}`)}`;
}

export type Riga = { squadra: string; pt: number; g: number; v: number; n: number; p: number; gf?: number; gs?: number; dr: number };
export type DatiClassifica = { girone: string; dopoGiornata: number; fonte?: string; zone: { promozione: number[]; playoff: number[] }; righe: Riga[] };
/** Terza Categoria, Girone A */
export const classifica = classificaJson as DatiClassifica;
/** Trofeo delle Province, fase a gironi */
export const classificaTrofeo = trofeoJson as DatiClassifica;
export function zona(pos: number, dati: DatiClassifica = classifica) {
  if (dati.zone.promozione.includes(pos)) return "promozione" as const;
  if (dati.zone.playoff.includes(pos)) return "playoff" as const;
  return null;
}

export type Ruolo = "portiere" | "difensore" | "centrocampista" | "attaccante";
/** foto: ritratto scontornato (webp trasparente, 4:5) in public/img/rosa/ */
export type Giocatore = { numero: number | null; nome?: string | null; cognome: string; ruolo: Ruolo; foto: string | null };
const rosaDati = rosaJson as { allenatore: string; giocatori: Giocatore[]; staff: { nome: string; ruolo: string }[] };
/** Rosa senza i giocatori e lo staff ancora da compilare */
export const rosa = {
  ...rosaDati,
  giocatori: rosaDati.giocatori.filter((g) => !segnaposto(g.cognome)),
  staff: rosaDati.staff.filter((s) => !segnaposto(s.nome) && !segnaposto(s.ruolo)),
};
export const RUOLI: { id: Ruolo; titolo: string }[] = [
  { id: "portiere", titolo: "Portieri" },
  { id: "difensore", titolo: "Difensori" },
  { id: "centrocampista", titolo: "Centrocampisti" },
  { id: "attaccante", titolo: "Attaccanti" },
];

export type Partner = { nome: string; logo: string; bianco: string; colore: string; rapporto: number; sfondo: string; url: string | null };
export const partner = partnerJson as Partner[];
/** Dati del club; contatti e organigramma ancora da compilare restano nascosti */
export const club = {
  ...clubJson,
  organigramma: clubJson.organigramma.filter((r) => !segnaposto(r.nome)),
  contatti: {
    ...clubJson.contatti,
    email: compilato(clubJson.contatti.email),
    instagram: { ...clubJson.contatti.instagram, url: clubJson.contatti.instagram.url === "#" ? undefined : clubJson.contatti.instagram.url },
    facebook: { ...clubJson.contatti.facebook, url: clubJson.contatti.facebook.url === "#" ? undefined : clubJson.contatti.facebook.url },
  },
  credito: compilato(clubJson.credito.nome) ? clubJson.credito : null,
};

