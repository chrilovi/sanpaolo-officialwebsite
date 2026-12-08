import Link from "next/link";
import { fmt, inCasa, mappa, NOI, prossima, squadra, turno, type Partita } from "@/lib/dati";
import { Stemma } from "./Stemma";
import { IconaAereo, IconaCasa, IconaSu } from "./icone";

/**
 * Una partita su una riga, come nel post "Calendario": a sinistra il giorno, al centro le due squadre,
 * a destra il risultato (giocata) oppure l'ora con la casetta / l'aereo (da giocare).
 * Le partite giocate portano alla scheda; la prossima ha il bordo giallo, come la nostra riga in classifica.
 */
export function RigaPartita({ p, dettagli = false }: { p: Partita; dettagli?: boolean }) {
  const giocata = p.gol !== null;
  const eProssima = prossima?.slug === p.slug;
  const casa = inCasa(p);
  const campo = `${p.campo.nome}${p.campo.nome !== p.campo.citta ? `, ${p.campo.citta}` : ""}`;
  const etichetta = `${squadra(p.casa).nome} - ${squadra(p.ospite).nome}${giocata ? ` ${p.gol![0]}-${p.gol![1]}` : `, ${fmt.giornoTesto(p.data)} alle ${fmt.ora(p.data)}`}`;

  const corpo = (
    <>
      <span className="flex w-[46px] shrink-0 flex-col gap-1 md:w-[58px]">
        <span className="cifra text-[17px] md:text-[20px]">{fmt.breve(p.data)}</span>
        <span className="didascalia text-[12px] capitalize">{fmt.settimana(p.data).toLowerCase()}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        {[p.casa, p.ospite].map((id) => {
          const s = squadra(id);
          return (
            <span key={id} className="flex items-center gap-2.5">
              <Stemma squadra={s} size={22} />
              <span className={`squadra min-w-0 truncate pt-px text-[15px] md:text-[17px] ${id === NOI ? "text-white" : "text-white/90"}`}>
                <span className="md:hidden">{s.breve}</span>
                <span className="hidden md:inline">{s.nome}</span>
              </span>
            </span>
          );
        })}
        {dettagli && (
          <span className="didascalia mt-1 text-[12px] md:text-[13px]">
            {turno(p)} | {campo}
            {!giocata && <IconaSu size={9} className="ml-1.5 inline-block text-oro" />}
          </span>
        )}
      </span>
      {giocata ? (
        <span className="flex shrink-0 items-center gap-3">
          <span className="flex flex-col items-end gap-1.5">
            {p.gol!.map((g, i) => (
              <span key={i} className={`cifra text-[19px] leading-[22px] md:text-[21px] ${(i === 0) === casa ? "" : "!text-white/75"}`}>
                {g}
              </span>
            ))}
          </span>
          <IconaSu className="text-oro" size={11} />
        </span>
      ) : (
        <span className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="cifra text-[17px] leading-[22px] md:text-[19px]">{fmt.ora(p.data)}</span>
          <span className="didascalia flex h-[22px] items-center gap-1.5 text-[12px]">
            {casa ? <IconaCasa size={13} /> : <IconaAereo size={13} />}
            {casa ? "In casa" : "Fuori"}
          </span>
        </span>
      )}
    </>
  );

  const classi = `barra flex items-start gap-3 px-3.5 py-3.5 md:gap-5 md:px-5 md:py-4 ${eProssima ? "barra-nostra" : ""}`;
  if (giocata) {
    return (
      <Link href={`/partite/${p.slug}`} aria-label={`${etichetta}. Apri la scheda`} className={classi}>
        {corpo}
      </Link>
    );
  }
  // da giocare: nell'elenco completo la riga porta alla mappa del campo, altrove è solo informazione
  return dettagli ? (
    <a href={mappa(p.campo.nome, p.campo.citta)} target="_blank" rel="noreferrer" aria-label={`${etichetta}, ${campo}. Apri la mappa`} className={classi}>
      {corpo}
    </a>
  ) : (
    <div className={classi}>{corpo}</div>
  );
}

/** Elenco di partite, una sotto l'altra */
export function ElencoPartite({ partite, dettagli = false, className = "" }: { partite: Partita[]; dettagli?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-col gap-1.5 ${className}`}>
      {partite.map((p) => (
        <li key={p.slug}>
          <RigaPartita p={p} dettagli={dettagli} />
        </li>
      ))}
    </ul>
  );
}
