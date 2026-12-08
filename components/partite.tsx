import Link from "next/link";
import { fmt, mappa, prossima, squadra, type Partita } from "@/lib/dati";
import { Stemma } from "./Stemma";
import { IconaPin } from "./icone";

function href(p: Partita) {
  return p.gol ? `/partite/${p.slug}` : mappa(p.campo.nome, p.campo.citta);
}

function RigaSquadra({ id, gol, grande = false }: { id: string; gol: number | null | undefined; grande?: boolean }) {
  const s = squadra(id);
  return (
    <span className="flex items-center gap-2.5">
      <Stemma squadra={s} />
      <span className={`squadra flex-1 pt-0.5 ${grande ? "text-sm md:text-base" : "text-[13px] md:text-[15px]"}`}>{s.nome}</span>
      <span className={`cifra text-oro ${grande ? "text-[26px] md:text-[30px]" : "text-2xl md:text-[28px]"}`}>{gol ?? ""}</span>
    </span>
  );
}

function RigaCampo({ p }: { p: Partita }) {
  const azione = p.gol ? (p.video?.length ? "Video →" : p.drive || p.galleria?.length ? "Foto →" : "") : "Mappa →";
  return (
    <span className="flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] font-light tracking-[.04em] text-white/80">
      <span className="flex min-w-0 items-center gap-1.5">
        <IconaPin className="shrink-0" />
        <span className="truncate">{p.campo.nome}</span>
      </span>
      {azione && <span className="link-oro text-[10px]">{azione}</span>}
    </span>
  );
}

const esterno = (p: Partita) => (p.gol ? {} : { target: "_blank", rel: "noreferrer" });

/** Scheda del calendario in home: scorre di lato sul telefono, griglia su desktop */
export function SchedaPartita({ p, ordine = 0 }: { p: Partita; ordine?: number }) {
  const ePross = prossima?.slug === p.slug;
  return (
    <Link
      href={href(p)}
      {...esterno(p)}
      data-rivela
      style={{ "--r": ordine } as React.CSSProperties}
      className={`flex w-[260px] shrink-0 flex-col gap-4 border p-4 transition-colors md:w-auto md:p-6 ${ePross ? "border-oro bg-oro/10" : "border-white/16 bg-navy/55 hover:border-white/35"}`}
    >
      <span className="flex justify-between gap-2">
        <span className={`etichetta ${ePross ? "text-oro" : ""}`}>{ePross ? "Prossima" : `${p.giornata}ª giornata`}</span>
        <span className={`etichetta ${ePross ? "text-oro" : ""}`}>{ePross ? `${fmt.settimana(p.data)} ${fmt.breve(p.data)} | ${fmt.ora(p.data)}` : fmt.breve(p.data)}</span>
      </span>
      <span className="flex flex-col gap-2.5">
        <RigaSquadra id={p.casa} gol={p.gol?.[0]} />
        <RigaSquadra id={p.ospite} gol={p.gol?.[1]} />
      </span>
      <RigaCampo p={p} />
    </Link>
  );
}

/** Riga del calendario completo, con la data grande a sinistra */
export function RigaPartita({ p }: { p: Partita }) {
  const ePross = prossima?.slug === p.slug;
  return (
    <Link href={href(p)} {...esterno(p)} data-rivela className="grid grid-cols-[48px_1fr] gap-4 border-b border-white/10 py-5">
      <span className="flex flex-col items-center gap-1.5 pt-0.5">
        <span className={`cifra text-[32px] ${ePross ? "text-oro" : ""}`}>{fmt.giorno(p.data)}</span>
        <span className="etichetta">{fmt.mese(p.data)}</span>
      </span>
      <span className="flex min-w-0 flex-col gap-3">
        <span className={`etichetta ${ePross ? "text-oro" : ""}`}>{ePross ? `Prossima | ${fmt.settimana(p.data)} ${fmt.ora(p.data)}` : p.gol ? `${p.giornata}ª giornata` : `${p.giornata}ª giornata | ${fmt.settimana(p.data)} ${fmt.ora(p.data)}`}</span>
        <RigaSquadra id={p.casa} gol={p.gol?.[0]} grande />
        <RigaSquadra id={p.ospite} gol={p.gol?.[1]} grande />
        <RigaCampo p={p} />
      </span>
    </Link>
  );
}
