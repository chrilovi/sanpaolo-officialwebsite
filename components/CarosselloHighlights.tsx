"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Squadra, Video } from "@/lib/dati";
import { idYoutube } from "@/lib/youtube";
import { Stemma } from "./Stemma";
import { IconaFreccia } from "./icone";

export type VoceHighlights = {
  slug: string;
  video: Video;
  copertina: string;
  casa: Squadra;
  ospite: Squadra;
  gol: [number, number] | number[];
  quando: string;
};

/**
 * Highlights di tutte le partite, uno accanto all'altro: da telefono si scorrono col dito,
 * da PC anche con le frecce. Ogni video ha la sua copertina (foto della partita) con stemmi e risultato,
 * e il lettore YouTube si carica solo quando lo tocchi.
 */
export function CarosselloHighlights({ video }: { video: VoceHighlights[] }) {
  const fila = useRef<HTMLDivElement>(null);
  const [attivo, setAttivo] = useState<string | null>(null);
  const [frecce, setFrecce] = useState({ prima: false, dopo: false });

  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    const aggiorna = () =>
      setFrecce({ prima: el.scrollLeft > 8, dopo: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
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
    const scheda = el?.firstElementChild as HTMLElement | null;
    if (el && scheda) el.scrollBy({ left: verso * (scheda.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        ref={fila}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] scroll-px-5 md:gap-4 md:px-[max(2rem,calc((100vw-1240px)/2+2rem))] md:scroll-px-[max(2rem,calc((100vw-1240px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {video.map((h) => {
          const chiave = `${h.slug}-${h.video.youtube}`;
          const id = idYoutube(h.video.youtube);
          const titolo = h.video.titolo ?? `Highlights ${h.casa.breve}-${h.ospite.breve}`;
          return (
            <figure key={chiave} className="flex w-[86vw] max-w-[640px] shrink-0 snap-start flex-col gap-3 md:w-[600px]">
              <div className="relative aspect-video overflow-hidden bg-carta">
                {attivo === chiave ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                    title={titolo}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 size-full"
                  />
                ) : (
                  <button type="button" onClick={() => setAttivo(chiave)} aria-label={`Guarda: ${titolo}`} className="group absolute inset-0 text-left">
                    {h.copertina.startsWith("https://") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={h.copertina} alt="" loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
                    ) : (
                      <Image src={h.copertina} alt="" fill sizes="(min-width: 768px) 600px, 86vw" className="object-cover" />
                    )}
                    <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_18_58/.15)_0%,rgb(4_18_58/.1)_40%,rgb(4_18_58/.9)_100%)]" />
                    <span aria-hidden="true" className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-oro text-navy transition-transform duration-300 group-hover:scale-105 md:right-5 md:top-5 md:size-14">
                      <svg width="16" height="18" viewBox="0 0 22 24"><path d="M3 2l17 10L3 22z" fill="currentColor" /></svg>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                      <span className="flex items-center gap-2.5 md:gap-3">
                        <Stemma squadra={h.casa} size={30} className="md:!size-9" />
                        <span className="cifra text-[30px] text-white md:text-[38px]">{h.gol[0]}</span>
                        <span className="h-0.5 w-3 bg-oro" />
                        <span className="cifra text-[30px] text-oro md:text-[38px]">{h.gol[1]}</span>
                        <Stemma squadra={h.ospite} size={30} className="md:!size-9" />
                      </span>
                      <span className="etichetta hidden !text-white/85 min-[400px]:block">Guarda</span>
                    </span>
                  </button>
                )}
              </div>
              <figcaption className="flex items-baseline justify-between gap-3">
                <Link href={`/partite/${h.slug}`} className="squadra text-[15px] text-white hover:text-oro md:text-[17px]">
                  {h.casa.breve} – {h.ospite.breve}
                </Link>
                <span className="etichetta shrink-0">{h.quando}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {(frecce.prima || frecce.dopo) && (
        <div className="mx-auto hidden w-full max-w-[1240px] justify-end gap-2 px-8 md:flex">
          <button type="button" onClick={() => sposta(-1)} disabled={!frecce.prima} aria-label="Video precedenti" className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-white disabled:opacity-30">
            <IconaFreccia verso="sinistra" />
          </button>
          <button type="button" onClick={() => sposta(1)} disabled={!frecce.dopo} aria-label="Video successivi" className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-white disabled:opacity-30">
            <IconaFreccia />
          </button>
        </div>
      )}
    </div>
  );
}
