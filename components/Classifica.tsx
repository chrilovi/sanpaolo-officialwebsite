import { classifica, NOI, squadra, zona, type DatiClassifica } from "@/lib/dati";
import { Stemma } from "./Stemma";

const coloreZona = { promozione: "bg-promo", playoff: "bg-playoff" } as const;
const segno = (n: number) => (n > 0 ? `+${n}` : `${n}`);

/**
 * La classifica nel formato del post del club: una barra per squadra, la tacca a sinistra per le zone
 * (verde promozione, azzurro playoff), la nostra riga col bordo giallo, i punti per primi in giallo.
 * completa = con vittorie, pareggi e sconfitte; limite = solo le prime righe (più la nostra, se resta fuori).
 */
export function Classifica({ completa = false, dati = classifica, limite }: { completa?: boolean; dati?: DatiClassifica; limite?: number }) {
  const colonne = completa
    ? "grid-cols-[4px_15px_1fr_26px_20px_20px_20px_20px_28px] md:grid-cols-[5px_30px_1fr_repeat(6,56px)]"
    : "grid-cols-[4px_18px_1fr_30px_26px_32px] md:grid-cols-[5px_30px_1fr_repeat(3,56px)]";
  const tutte = dati.righe.map((r, i) => ({ r, pos: i + 1 }));
  const righe = limite ? tutte.filter(({ r, pos }) => pos <= limite || r.squadra === NOI) : tutte;
  const intestazioni = completa ? ["PT", "G", "V", "N", "P", "DR"] : ["PT", "G", "DR"];
  const nomi: Record<string, string> = { PT: "Punti", G: "Giocate", V: "Vinte", N: "Pareggiate", P: "Perse", DR: "Differenza reti" };
  return (
    <div className="flex flex-col gap-5">
      <div role="table" aria-label={`Classifica ${dati.girone}`} className="flex flex-col gap-1.5 text-[14px] md:text-[16px]">
        <div role="row" className={`grid ${colonne} gap-x-1.5 pr-3 text-[11px] font-semibold text-sabbia md:gap-x-2 md:pr-5 md:text-[13px]`}>
          <span />
          <span />
          <span role="columnheader"><span className="sr-only">Squadra</span></span>
          {intestazioni.map((c) => (
            <abbr key={c} role="columnheader" title={nomi[c]} className="text-center no-underline">
              {c}
            </abbr>
          ))}
        </div>
        {righe.map(({ r, pos }) => {
          const z = zona(pos, dati);
          const noi = r.squadra === NOI;
          const s = squadra(r.squadra);
          const valori = completa ? [r.g, r.v, r.n, r.p, segno(r.dr)] : [r.g, segno(r.dr)];
          return (
            <div role="row" key={r.squadra} className={`barra grid ${colonne} min-h-[46px] items-center gap-x-1.5 overflow-hidden pr-3 md:min-h-[54px] md:gap-x-2 md:pr-5 ${noi ? "barra-nostra font-semibold" : ""}`}>
              <span aria-hidden="true" className={`self-stretch ${z ? coloreZona[z] : ""}`} />
              <span role="cell" className="text-center text-[13px] text-white/80 md:text-[15px]">{pos}</span>
              <span role="cell" className="flex min-w-0 items-center gap-2 pl-1 md:gap-3">
                <Stemma squadra={s} size={22} className={completa ? "max-[379px]:hidden" : ""} />
                <span className="truncate md:hidden">{s.breve}</span>
                <span className="hidden truncate md:block">{s.nome}</span>
              </span>
              <span role="cell" className="cifra text-center text-[16px] md:text-[18px]">{r.pt}</span>
              {valori.map((v, i) => (
                <span key={i} role="cell" className="text-center tabular-nums text-white/90">{v}</span>
              ))}
            </div>
          );
        })}
      </div>
      {(dati.zone.promozione.length > 0 || dati.zone.playoff.length > 0) && (
        <p className="didascalia flex flex-wrap gap-x-6 gap-y-2">
          {dati.zone.promozione.length > 0 && <span className="flex items-center gap-2"><span className="h-3.5 w-1 rounded-full bg-promo" />Promozione in Seconda Categoria</span>}
          {dati.zone.playoff.length > 0 && <span className="flex items-center gap-2"><span className="h-3.5 w-1 rounded-full bg-playoff" />Playoff</span>}
        </p>
      )}
    </div>
  );
}
