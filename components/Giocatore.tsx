import Image from "next/image";
import type { Giocatore, MembroStaff } from "@/lib/dati";

/** Carta del giocatore: ritratto scontornato (o stemma in filigrana), numero grande a contorno dietro la testa, nome e cognome */
export function CartaGiocatore({ g, className = "" }: { g: Giocatore; className?: string }) {
  return (
    <div className={`relative isolate block aspect-[3/4] overflow-hidden bg-[radial-gradient(110%_80%_at_50%_28%,#1a56e0_0%,#0c2f9a_42%,#061a55_78%,#04123a_100%)] ${className}`}>
      {g.numero !== null && (
        <span aria-hidden="true" className="cifra contorno absolute right-2.5 top-2.5 -z-10 text-[84px] md:right-4 md:top-4 md:text-[150px]">{g.numero}</span>
      )}
      {g.foto ? (
        <Image src={g.foto} alt={`Ritratto di ${g.nome ? `${g.nome} ` : ""}${g.cognome}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/img/stemmi/san-paolo.svg" alt="" className="absolute left-1/2 top-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      )}
      <span className="absolute inset-x-0 bottom-0 z-10 flex items-end gap-2 bg-gradient-to-b from-navy/0 via-navy/80 to-navy px-3 pb-3 pt-12 md:gap-3 md:px-5 md:pb-5 md:pt-16">
        {g.numero !== null && <span className="cifra text-[26px] text-oro md:text-[38px]">{g.numero}</span>}
        <span className="flex min-w-0 flex-col pb-px">
          {g.nome && <span className="truncate text-xs font-normal leading-tight text-white/85 md:text-sm">{g.nome}</span>}
          {/* i cognomi lunghi (Buonconsiglio) scendono di un punto per stare nella carta anche sugli schermi stretti */}
          <span className={`font-semibold leading-tight uppercase md:text-[15px] ${g.cognome.length > 11 ? "text-[10px]" : "text-[11.5px]"}`}>{g.cognome}</span>
        </span>
      </span>
    </div>
  );
}

/** Carta dello staff: fondo notte con un alone d'oro dietro la testa, così la polo blu si stacca;
    il ruolo in oro dove i giocatori hanno il numero */
export function CartaStaff({ m, className = "" }: { m: MembroStaff; className?: string }) {
  const [nome, ...resto] = m.nome.split(" ");
  return (
    <div className={`relative isolate block aspect-[3/4] overflow-hidden bg-[radial-gradient(70%_45%_at_62%_26%,rgb(255_196_0/.38)_0%,rgb(255_196_0/.12)_45%,transparent_75%),linear-gradient(180deg,#0a1d55_0%,#04123a_55%,#020b26_100%)] ${className}`}>
      {m.foto ? (
        <Image src={m.foto} alt={`Ritratto di ${m.nome}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/img/stemmi/san-paolo.svg" alt="" className="absolute left-1/2 top-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      )}
      <span className="absolute inset-x-0 bottom-0 z-10 flex flex-col bg-gradient-to-b from-notte/0 via-notte/85 to-notte px-3 pb-3 pt-12 text-white md:px-5 md:pb-5 md:pt-16">
        <span className="text-[10px] font-semibold uppercase leading-tight text-oro md:text-xs">{m.ruolo}</span>
        <span className="mt-1 truncate text-xs leading-tight text-white/85 md:text-sm">{nome}</span>
        <span className="truncate text-[12px] font-bold uppercase leading-tight md:text-[15px]">{resto.join(" ")}</span>
      </span>
    </div>
  );
}
