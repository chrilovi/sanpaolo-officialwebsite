import Image from "next/image";
import type { Giocatore } from "@/lib/dati";

/**
 * Carta del giocatore: ritratto scontornato sul blu sfumato delle "Starting XI",
 * numero di maglia grande a contorno dietro la figura, nome e cognome sotto.
 * Senza foto resta lo stemma in filigrana.
 */
export function CartaGiocatore({ g, className = "" }: { g: Giocatore; className?: string }) {
  return (
    <div className={`relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-[radial-gradient(120%_85%_at_50%_28%,#0d42c9_0%,#00288f_48%,#061a57_100%)] ${className}`}>
      {g.numero !== null && (
        <span aria-hidden="true" className="cifra absolute right-2.5 top-2 -z-10 text-[76px] !text-transparent [-webkit-text-stroke:1.5px_rgb(255_196_0/.55)] md:text-[104px]">
          {g.numero}
        </span>
      )}
      {g.foto ? (
        <Image src={g.foto} alt="" fill sizes="(min-width: 1024px) 220px, (min-width: 768px) 25vw, 46vw" className="object-cover object-bottom" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/img/stemmi/san-paolo.svg" alt="" className="absolute left-1/2 top-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 opacity-20 grayscale" />
      )}
      <span className="absolute inset-x-0 bottom-0 flex items-end gap-2.5 bg-[linear-gradient(180deg,transparent,#051646_62%)] px-3 pb-3 pt-12 md:px-4 md:pb-4">
        {g.numero !== null && <span className="cifra pb-0.5 text-[24px] md:text-[30px]">{g.numero}</span>}
        <span className="flex min-w-0 flex-col">
          {g.nome && <span className="didascalia text-[12px] leading-tight md:text-[13px]">{g.nome}</span>}
          <span className="squadra truncate text-[15px] md:text-[18px]">{g.cognome}</span>
        </span>
      </span>
    </div>
  );
}
