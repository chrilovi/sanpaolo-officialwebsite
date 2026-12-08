"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { Video } from "@/lib/dati";
import { idYoutube } from "@/lib/youtube";

/**
 * Video YouTube "leggero": mostra una copertina scelta da noi (una foto della partita) e carica il lettore
 * solo quando lo tocchi, così la pagina resta veloce e YouTube non traccia chi non guarda (youtube-nocookie).
 * Le informazioni stanno dentro la copertina: "sopra" in alto a sinistra, "sotto" in basso.
 */
export function VideoYouTube({
  v,
  copertina,
  sopra,
  sotto,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  v: Video;
  copertina?: string;
  sopra?: ReactNode;
  sotto?: ReactNode;
  sizes?: string;
}) {
  const [attivo, setAttivo] = useState(false);
  const id = idYoutube(v.youtube);
  const titolo = v.titolo ?? (v.tipo === "intervista" ? "Interviste post partita" : "Highlights");
  const foto = copertina ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return (
    <div className="relative aspect-video overflow-hidden bg-carta">
      {attivo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={titolo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setAttivo(true)} aria-label={`Guarda: ${titolo}`} className="group absolute inset-0 text-left">
          {foto.startsWith("https://") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt="" loading="lazy" referrerPolicy="no-referrer" className="assesta absolute inset-0 size-full object-cover" />
          ) : (
            <Image src={foto} alt="" fill sizes={sizes} className="assesta object-cover" />
          )}
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_18_58/.55)_0%,rgb(4_18_58/.05)_30%,rgb(4_18_58/.1)_50%,rgb(4_18_58/.92)_100%)]" />
          {sopra && <span className="absolute left-4 top-4 pr-20 md:left-5 md:top-5">{sopra}</span>}
          <span aria-hidden="true" className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-oro text-navy transition-transform duration-300 group-hover:scale-105 md:right-5 md:top-5 md:size-14">
            <svg width="16" height="18" viewBox="0 0 22 24"><path d="M3 2l17 10L3 22z" fill="currentColor" /></svg>
          </span>
          {sotto && <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">{sotto}</span>}
        </button>
      )}
    </div>
  );
}
