import { fmt, squadra, type Partita } from "@/lib/dati";
import { Stemma } from "./Stemma";

/**
 * Il biglietto del "Next Match" (post delle partite in casa): le due squadre, il "Vs" tra due righe gialle,
 * la fascia gialla con giorno e ora, il campo, e la matrice da strappare con "Il dodicesimo uomo sei tu".
 */
export function Biglietto({ p, className = "" }: { p: Partita; className?: string }) {
  const squadre = [squadra(p.casa), squadra(p.ospite)];
  return (
    <article aria-label={`${squadre[0].nome} - ${squadre[1].nome}, ${fmt.giornoTesto(p.data)} alle ${fmt.ora(p.data)}`} className={`biglietto ${className}`}>
      <div className="biglietto-corpo flex flex-col">
        <div className="flex flex-1 flex-col justify-center gap-3 px-6 py-6 md:gap-5 md:px-10 md:py-9">
          <RigaSquadra s={squadre[0]} />
          <p aria-hidden="true" className="flex items-center gap-3 md:gap-5">
            <span className="h-[2px] flex-1 bg-oro" />
            <span className="titolo text-[24px] normal-case md:text-[36px]">
              <span className="pieno !inline-block">Vs</span>
            </span>
            <span className="h-[2px] flex-1 bg-oro" />
          </p>
          <RigaSquadra s={squadre[1]} />
        </div>
        <p className="bg-[#fbbc02] px-3 py-2 text-center text-[11.5px] font-extrabold uppercase leading-tight text-blu min-[380px]:text-[13px] md:py-3 md:text-[17px]">
          {fmt.giornoLungo(p.data)} | {fmt.ora(p.data)}
        </p>
        <p className="text-balance px-5 py-2.5 text-center text-[11px] uppercase leading-snug tracking-[.03em] text-white/85 md:py-4 md:text-[14px]">
          {p.campo.nome}
          {p.campo.nome !== p.campo.citta && <> | {p.campo.citta}</>}
        </p>
      </div>
      <div className="biglietto-matrice flex items-center justify-center">
        <p className="titolo text-[19px] leading-[.95] text-blu [writing-mode:vertical-rl] [rotate:180deg] md:text-[29px]">
          Il dodicesimo
          <br />
          uomo sei tu
        </p>
      </div>
    </article>
  );
}

function RigaSquadra({ s }: { s: ReturnType<typeof squadra> }) {
  return (
    <p className="flex items-center gap-3.5 md:gap-6">
      <Stemma squadra={s} size={46} className="md:!size-[76px]" />
      <span aria-hidden="true" className="h-11 w-[2px] shrink-0 bg-oro md:h-[72px]" />
      <span className="squadra text-balance text-[19px] leading-[1.08] min-[380px]:text-[21px] md:text-[34px]">{s.nome}</span>
    </p>
  );
}
