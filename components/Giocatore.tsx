import Image from "next/image";
import type { Giocatore } from "@/lib/dati";

/** Carta del giocatore: foto (o stemma in filigrana), numero grande a contorno e cognome */
export function CartaGiocatore({ g, className = "" }: { g: Giocatore; className?: string }) {
  const numero = g.numero ?? "00";
  return (
    <div className={`relative block aspect-[3/4] overflow-hidden bg-carta ${className}`}>
      <span aria-hidden="true" className="cifra contorno absolute right-3 top-3 z-10 text-[92px] md:text-[150px]">{numero}</span>
      {g.foto ? (
        <Image src={g.foto} alt={`Ritratto di ${g.cognome}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/img/stemmi/san-paolo.svg" alt="" className="absolute left-1/2 top-[42%] w-[46%] -translate-x-1/2 -translate-y-1/2 opacity-15" />
      )}
      <span className="absolute inset-x-0 bottom-0 z-10 flex items-baseline gap-2 bg-gradient-to-b from-navy/0 to-navy px-3 pb-3 pt-8 md:gap-3 md:px-5 md:pb-5 md:pt-14">
        <span className="cifra text-2xl text-oro md:text-[38px]">{numero}</span>
        <span className="text-[11px] font-semibold leading-tight tracking-[.08em] uppercase md:text-[15px]">{g.cognome}</span>
      </span>
    </div>
  );
}
