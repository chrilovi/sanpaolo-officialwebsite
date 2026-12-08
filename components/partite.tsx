import Link from "next/link";
import { fmt, mappa, prossima, squadra, turno, type Partita } from "@/lib/dati";
import { Stemma } from "./Stemma";
import { IconaPin } from "./icone";

/**
 * Tre aspetti per le schede del calendario:
 * - giocata: sfumatura gialla (come nei post), col risultato
 * - prossima: sfumatura blu, con giorno e ora in giallo
 * - da giocare: solo contorno
 */
type Stato = "giocata" | "prossima" | "futura";
const stato = (p: Partita): Stato => (p.gol ? "giocata" : prossima?.slug === p.slug ? "prossima" : "futura");

const STILE: Record<Stato, { scheda: string; etichetta: string; testo: string; gol: string; linea: string; pin: string; azione: string }> = {
  giocata: {
    scheda: "border-transparent bg-[linear-gradient(135deg,#FFC400_0%,#EDBE2A_45%,#C1AF74_100%)] text-navy hover:brightness-105",
    etichetta: "!text-navy/70",
    testo: "text-navy",
    gol: "text-navy",
    linea: "border-navy/15 text-navy/75",
    pin: "text-navy",
    azione: "text-navy",
  },
  prossima: {
    scheda: "border-royal/60 bg-[radial-gradient(130%_120%_at_100%_0%,#1f63ff_0%,#0047D9_30%,#0a2a8a_65%,#04123A_100%)] shadow-[0_18px_50px_rgb(0_71_217/.3)] hover:brightness-110",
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
      <span className={`squadra min-w-0 flex-1 pt-0.5 text-[13px] leading-snug md:text-[15px] ${s.testo}`}>{sq.nome}</span>
      <span className={`cifra text-2xl md:text-[28px] ${s.gol}`}>{gol ?? ""}</span>
    </span>
  );
}

/** Scheda del calendario: in home scorre di lato sul telefono; nella pagina Partite è in griglia */
export function SchedaPartita({ p, ordine = 0, className = "w-[260px] shrink-0 md:w-auto" }: { p: Partita; ordine?: number; className?: string }) {
  const st = stato(p);
  const s = STILE[st];
  const azione = p.gol ? "Scopri di più →" : "Mappa →";
  return (
    <Link
      href={href(p)}
      {...esterno(p)}
      data-rivela
      style={{ "--r": ordine } as React.CSSProperties}
      className={`flex flex-col gap-4 border p-4 transition-colors md:p-6 ${s.scheda} ${className}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className={`etichetta min-w-0 ${s.etichetta}`}>{st === "prossima" ? (p.competizione ? `Prossima | ${p.competizione}` : "Prossima") : turno(p)}</span>
        <span className={`etichetta shrink-0 whitespace-nowrap ${s.etichetta}`}>{st === "giocata" ? fmt.breve(p.data) : `${fmt.settimana(p.data)} ${fmt.breve(p.data)} | ${fmt.ora(p.data)}`}</span>
      </span>
      <span className="flex flex-col gap-2.5">
        <RigaSquadra id={p.casa} gol={p.gol?.[0]} s={s} />
        <RigaSquadra id={p.ospite} gol={p.gol?.[1]} s={s} />
      </span>
      <span className={`flex items-center justify-between gap-2 border-t pt-3 text-[11px] font-light tracking-[.04em] ${s.linea}`}>
        <span className="flex min-w-0 items-center gap-1.5">
          <IconaPin className={`shrink-0 ${s.pin}`} />
          <span className="truncate">{p.campo.nome}</span>
        </span>
        <span className={`text-[10px] font-bold uppercase tracking-[.16em] whitespace-nowrap ${s.azione}`}>{azione}</span>
      </span>
    </Link>
  );
}
