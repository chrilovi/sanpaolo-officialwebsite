"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Foto a tutto schermo che si alternano con una dissolvenza e uno zoom lento.
 * Funziona con qualsiasi numero di foto; con le animazioni ridotte resta ferma sulla prima.
 */
export function Diapositive({ foto, intervallo = 6000, className = "absolute inset-0" }: { foto: string[]; intervallo?: number; className?: string }) {
  const [attiva, setAttiva] = useState(0);
  // a ogni visita si parte da una foto diversa e l'ordine cambia: la hero non è mai uguale
  const [ordine, setOrdine] = useState(foto);
  useEffect(() => {
    const mescolate = [...foto];
    for (let i = mescolate.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mescolate[i], mescolate[j]] = [mescolate[j], mescolate[i]];
    }
    setOrdine(mescolate);
  }, [foto]);

  useEffect(() => {
    if (foto.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setAttiva((i) => (i + 1) % foto.length), intervallo);
    return () => window.clearInterval(t);
  }, [ordine.length, intervallo]);

  // precarica la foto successiva
  useEffect(() => {
    const dopo = ordine[(attiva + 1) % ordine.length];
    if (dopo?.startsWith("https://")) {
      const img = new window.Image();
      img.referrerPolicy = "no-referrer";
      img.src = dopo;
    }
  }, [attiva, ordine]);

  return (
    <div aria-hidden="true" className={`overflow-hidden bg-navy ${className}`}>
      {ordine.map((src, i) => {
        const qui = i === attiva;
        const classi = `absolute inset-0 size-full object-cover object-[center_35%] transition-[opacity,transform] ease-out ${qui ? "scale-100 opacity-100 duration-[1600ms,7000ms]" : "scale-[1.08] opacity-0 duration-[1600ms,0ms]"}`;
        return src.startsWith("https://") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt=""
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            referrerPolicy="no-referrer"
            className={classi}
            // la copertina YouTube in alta risoluzione non esiste per tutti i video: si ripiega su quella standard
            onError={(e) => {
              if (src.includes("maxresdefault")) e.currentTarget.src = src.replace("maxresdefault", "hqdefault");
            }}
          />
        ) : (
          <Image key={src} src={src} alt="" fill priority={i === 0} quality={85} sizes="100vw" className={classi} />
        );
      })}
    </div>
  );
}
