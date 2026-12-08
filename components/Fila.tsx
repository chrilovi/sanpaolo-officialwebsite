"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconaFreccia } from "./icone";

/**
 * Fila di schede che scorre di lato: col dito da telefono, anche con le frecce da PC.
 * Parte sempre dall'inizio, anche tornando indietro nella pagina.
 * I margini laterali sono quelli della colonna del sito, così la prima scheda è allineata ai titoli.
 */
export function Fila({ children, etichetta, className = "" }: { children: ReactNode; etichetta: string; className?: string }) {
  const fila = useRef<HTMLDivElement>(null);
  const [frecce, setFrecce] = useState({ prima: false, dopo: false });

  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    el.scrollLeft = 0;
    const aggiorna = () => setFrecce({ prima: el.scrollLeft > 8, dopo: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
    aggiorna();
    el.addEventListener("scroll", aggiorna, { passive: true });
    window.addEventListener("resize", aggiorna);
    return () => {
      el.removeEventListener("scroll", aggiorna);
      window.removeEventListener("resize", aggiorna);
    };
  }, []);

  const sposta = (verso: 1 | -1) => {
    const el = fila.current;
    if (el) el.scrollBy({ left: verso * Math.max(el.clientWidth * 0.8, 240), behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        ref={fila}
        role="region"
        aria-label={etichetta}
        tabIndex={0}
        className={`flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] scroll-px-5 md:px-[max(2rem,calc((100vw-1240px)/2+2rem))] md:scroll-px-[max(2rem,calc((100vw-1240px)/2+2rem))] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0 [&>*]:snap-start ${className}`}
      >
        {children}
      </div>
      {(frecce.prima || frecce.dopo) && (
        <div className="mx-auto hidden w-full max-w-[1240px] justify-end gap-2 px-8 md:flex">
          <button type="button" onClick={() => sposta(-1)} disabled={!frecce.prima} aria-label="Indietro" className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-white disabled:opacity-30">
            <IconaFreccia verso="sinistra" />
          </button>
          <button type="button" onClick={() => sposta(1)} disabled={!frecce.dopo} aria-label="Avanti" className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-white disabled:opacity-30">
            <IconaFreccia />
          </button>
        </div>
      )}
    </div>
  );
}
