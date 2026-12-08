"use client";

import { useState } from "react";
import type { Video } from "@/lib/dati";
import { idYoutube } from "@/lib/youtube";

/**
 * Video YouTube "leggero": mostra la copertina e carica il lettore solo quando lo tocchi,
 * così la pagina resta veloce e YouTube non traccia chi non guarda (youtube-nocookie).
 */
export function VideoYouTube({ v }: { v: Video }) {
  const [attivo, setAttivo] = useState(false);
  const id = idYoutube(v.youtube);
  return (
    <figure className="flex flex-col gap-3">
      <div className="relative aspect-video overflow-hidden bg-carta">
        {attivo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={v.titolo ?? v.tipo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setAttivo(true)} aria-label={`Guarda: ${v.titolo ?? v.tipo}`} className="group absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-oro text-navy transition group-hover:scale-110 md:size-20">
              <svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 2l18 10L2 22z" fill="currentColor" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-col gap-1">
        <span className="etichetta text-oro">{v.tipo}</span>
        {v.titolo && <span className="text-[15px] font-light text-white/90">{v.titolo}</span>}
      </figcaption>
    </figure>
  );
}
