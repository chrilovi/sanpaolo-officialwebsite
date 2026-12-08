import { classifica, NOI, squadra, zona, type DatiClassifica } from "@/lib/dati";
import { Stemma } from "./Stemma";

const coloreZona = { promozione: "bg-promo", playoff: "bg-playoff" } as const;
const segno = (n: number) => (n > 0 ? `+${n}` : `${n}`);

/** completa = con vittorie, pareggi e sconfitte; altrimenti solo G, DR e punti */
export function Classifica({ completa = false, dati = classifica }: { completa?: boolean; dati?: DatiClassifica }) {
  const colonne = completa
    ? "grid-cols-[3px_16px_1fr_26px_20px_20px_20px_30px] md:grid-cols-[4px_28px_1fr_repeat(6,52px)]"
    : "grid-cols-[4px_22px_1fr_30px_38px_34px] md:grid-cols-[4px_28px_1fr_48px_48px_56px]";
  return (
    <div className="flex flex-col gap-4">
      <div role="table" aria-label={`Classifica ${dati.girone}`} className="flex flex-col bg-notte/55 text-[13px] md:text-[15px]">
        <div role="row" className={`grid ${colonne} gap-1.5 py-2.5 md:gap-2 pr-2.5 text-[11px] font-semibold tracking-[.1em] text-white/75 md:text-xs`}>
          <span />
          <span role="columnheader">#</span>
          <span role="columnheader">SQUADRA</span>
          {completa ? (
            <>
              <span role="columnheader" className="text-center">PT</span>
              <span role="columnheader" className="text-center">V</span>
              <span role="columnheader" className="text-center">N</span>
              <span role="columnheader" className="text-center">P</span>
              <span role="columnheader" className="text-right md:text-center">DR</span>
              <span role="columnheader" className="hidden text-center md:block">G</span>
            </>
          ) : (
            <>
              <span role="columnheader" className="text-center">G</span>
              <span role="columnheader" className="text-center">DR</span>
              <span role="columnheader" className="text-right">PT</span>
            </>
          )}
        </div>
        {dati.righe.map((r, i) => {
          const pos = i + 1;
          const z = zona(pos, dati);
          const noi = r.squadra === NOI;
          const s = squadra(r.squadra);
          return (
            <div
              role="row"
              key={r.squadra}
              className={`grid ${colonne} items-center gap-1.5 border-t md:gap-2 border-white/9 py-3 pr-2.5 md:py-3.5 ${noi ? "bg-royal/25 font-semibold text-white" : "font-normal text-white/86"}`}
            >
              <span className={`self-stretch ${z ? coloreZona[z] : ""}`} />
              <span role="cell">{pos}</span>
              <span role="cell" className="flex min-w-0 items-center gap-2 md:gap-3">
                <Stemma squadra={s} size={22} className={completa ? "max-[379px]:hidden" : ""} />
                <span className="truncate leading-tight md:hidden">{s.breve}</span>
                <span className="hidden line-clamp-2 leading-tight md:block">{s.nome}</span>
              </span>
              {completa ? (
                <>
                  <span role="cell" className="text-center font-bold text-oro">{r.pt}</span>
                  <span role="cell" className="text-center">{r.v}</span>
                  <span role="cell" className="text-center">{r.n}</span>
                  <span role="cell" className="text-center">{r.p}</span>
                  <span role="cell" className="text-right md:text-center">{segno(r.dr)}</span>
                  <span role="cell" className="hidden text-center md:block">{r.g}</span>
                </>
              ) : (
                <>
                  <span role="cell" className="text-center">{r.g}</span>
                  <span role="cell" className="text-center">{segno(r.dr)}</span>
                  <span role="cell" className="text-right font-bold text-oro">{r.pt}</span>
                </>
              )}
            </div>
          );
        })}
      </div>
      {(dati.zone.promozione.length > 0 || dati.zone.playoff.length > 0) && (
        <p className="flex flex-col gap-2.5 text-[13px] font-normal text-white/82 md:text-sm">
          {dati.zone.promozione.length > 0 && <span className="flex items-center gap-2.5"><span className="h-3 w-[3px] bg-promo" />Promozione in Seconda Categoria</span>}
          {dati.zone.playoff.length > 0 && <span className="flex items-center gap-2.5"><span className="h-3 w-[3px] bg-playoff" />Playoff</span>}
        </p>
      )}
    </div>
  );
}
