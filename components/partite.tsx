import Link from "next/link";
import { fmt, mappa, prossima, squadra, turno, type Partita } from "@/lib/dati";
import { Stemma } from "./Stemma";
import { ContoAllaRovescia } from "./ContoAllaRovescia";
import { IconaPin } from "./icone";

/**
 * Tre aspetti per le schede del calendario:
 * - giocata: blu pieno, col risultato in giallo
 * - prossima: sfumatura blu acceso, con giorno e ora in giallo
 * - da giocare: solo contorno
 */
type Stato = "giocata" | "prossima" | "futura";
const stato = (p: Partita): Stato => (p.gol ? "giocata" : prossima?.slug === p.slug ? "prossima" : "futura");

const STILE: Record<Stato, { scheda: string; etichetta: string; testo: string; gol: string; linea: string; pin: string; azione: string }> = {
  giocata: {
    scheda: "border-transparent bg-[linear-gradient(135deg,#123583_0%,#0a2460_55%,#071b4d_100%)] hover:brightness-110",
    etichetta: "",
    testo: "text-white",
    gol: "text-oro",
    linea: "border-white/12 text-white/75",
    pin: "text-oro",
    azione: "text-oro",
  },
  prossima: {
    scheda: "border-transparent bg-[radial-gradient(130%_120%_at_100%_0%,#1f63ff_0%,#0047D9_30%,#0a2a8a_65%,#04123A_100%)] hover:brightness-110",
    etichetta: "!text-oro",
    testo: "text-white",
    gol: "text-oro",
    linea: "border-white/20 text-white/90",
    pin: "text-oro",
    azione: "text-oro",
  },
  futura: {
    scheda: "border-white/18 bg-navy/40 hover:border-white/40",
    etichetta: "",
    testo: "text-white",
    gol: "text-oro",
    linea: "border-white/10 text-white/75",
    pin: "text-oro",
    azione: "text-oro",
  },
};

function href(p: Partita) {
  return p.gol ? `/partite/${p.slug}` : mappa(p.campo.nome, p.campo.citta);
}
const esterno = (p: Partita) => (p.gol ? {} : { target: "_blank", rel: "noreferrer" });

function RigaSquadra({ id, gol, s }: { id: string; gol: number | null | undefined; s: (typeof STILE)[Stato] }) {
  const sq = squadra(id);
  return (
    <span className="flex items-center gap-2.5">
      <Stemma squadra={sq} />
      <span className={`squadra min-w-0 flex-1 pt-0.5 text-[14px] leading-snug md:text-[15px] ${s.testo}`}>{sq.nome}</span>
      <span className={`cifra text-2xl md:text-[28px] ${s.gol}`}>{gol ?? ""}</span>
    </span>
  );
}

/** Scheda del calendario: in home scorre di lato sul telefono; nella pagina Partite è in griglia */
export function SchedaPartita({ p, className = "w-[260px] shrink-0 md:w-auto", conto = false }: { p: Partita; className?: string; conto?: boolean }) {
  const st = stato(p);
  const s = STILE[st];
  // giocata: la scheda porta al tabellino, basta la città. Da giocare: serve il campo per intero, e porta alla mappa
  const azione = p.gol ? "Scheda partita" : "Mappa";
  const dove = p.gol ? p.campo.citta : p.campo.nome === p.campo.citta ? p.campo.citta : `${p.campo.nome}, ${p.campo.citta}`;
  return (
    <Link
      href={href(p)}
      {...esterno(p)}
      className={`flex flex-col gap-4 border bg-origin-border p-4 transition-colors md:p-6 ${s.scheda} ${className}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className={`etichetta min-w-0 ${s.etichetta}`}>{st === "prossima" ? (p.competizione ? `Prossima | ${p.competizione}` : "Prossima") : turno(p)}</span>
        <span className={`etichetta shrink-0 whitespace-nowrap ${s.etichetta}`}>{st === "giocata" ? fmt.breve(p.data) : `${fmt.settimana(p.data)} ${fmt.breve(p.data)} | ${fmt.ora(p.data)}`}</span>
      </span>
      <span className="flex flex-col gap-2.5">
        <RigaSquadra id={p.casa} gol={p.gol?.[0]} s={s} />
        <RigaSquadra id={p.ospite} gol={p.gol?.[1]} s={s} />
      </span>
      {/* in home la prossima partita ha anche il conto alla rovescia */}
      {conto && st === "prossima" && (
        <span className="flex flex-col gap-1.5 border-t border-white/20 pt-3">
          <span className="text-[12px] text-white/70">Al fischio d’inizio</span>
          <ContoAllaRovescia data={p.data} compatto />
        </span>
      )}
      <span className={`mt-auto flex items-start justify-between gap-3 border-t pt-3 text-[12.5px] font-normal leading-snug md:text-[13px] ${s.linea}`}>
        <span className="flex min-w-0 items-start gap-1.5">
          <IconaPin className={`mt-0.5 shrink-0 ${s.pin}`} />
          <span className="text-pretty">{dove}</span>
        </span>
        <span className={`pt-px text-[11px] font-bold uppercase leading-[1.5] whitespace-nowrap md:text-xs ${s.azione}`}>{azione}</span>
      </span>
    </Link>
  );
}
