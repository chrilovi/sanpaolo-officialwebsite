"use client";

import type { Squadra, Video } from "@/lib/dati";
import { Stemma } from "./Stemma";
import { Fila } from "./Fila";
import { VideoYouTube } from "./VideoYouTube";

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
  return (
    <Fila etichetta="Highlights" className="gap-3 md:gap-4">
      {video.map((h) => {
          const chiave = `${h.slug}-${h.video.youtube}`;
          return (
            <div key={chiave} className="w-[86vw] max-w-[640px] md:w-[600px]">
              <VideoYouTube
                v={h.video}
                copertina={h.copertina}
                sizes="(min-width: 768px) 600px, 86vw"
                sopra={<span className="etichetta !text-white">{h.quando}</span>}
                sotto={
                  <span className="flex flex-col gap-2.5">
                    <span className="squadra text-[15px] leading-tight text-white md:text-[18px]">
                      {h.casa.breve} – {h.ospite.breve}
                    </span>
                    <span className="flex items-center gap-2.5 md:gap-3">
                      <Stemma squadra={h.casa} size={30} className="md:!size-9" />
                      <span className="cifra text-[30px] text-white md:text-[38px]">{h.gol[0]}</span>
                      <span className="h-0.5 w-3 bg-oro" />
                      <span className="cifra text-[30px] text-oro md:text-[38px]">{h.gol[1]}</span>
                      <Stemma squadra={h.ospite} size={30} className="md:!size-9" />
                    </span>
                  </span>
                }
              />
            </div>
          );
      })}
    </Fila>
  );
}
