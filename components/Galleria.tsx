"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Foto } from "@/lib/dati";
import { IconaChiudi, IconaFreccia, IconaScarica } from "./icone";

const PRIME = 24;

/** Foto: quelle del sito passano dall'ottimizzazione di Next, quelle di Drive arrivano già ridimensionate da Google */
function Immagine({ f, grande = false, sizes }: { f: Foto; grande?: boolean; sizes: string }) {
  const src = grande ? (f.srcGrande ?? f.src) : f.src;
  if (f.esterna) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={f.alt} loading={grande ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" className={`absolute inset-0 size-full ${grande ? "object-contain" : "object-cover"}`} />;
  }
  return <Image src={src} alt={f.alt} fill sizes={sizes} className={grande ? "object-contain" : "object-cover"} />;
}

/** Forma della cella: per le foto di Drive un ritmo fisso (una grande ogni 10, una larga ogni 10) */
function forma(f: Foto, i: number) {
  if (f.grande ?? (f.esterna && i % 10 === 0)) return "col-span-2 row-span-2";
  if (f.largo ?? (f.esterna && i % 10 === 6)) return "col-span-2";
  return "";
}

/** Griglia di foto; toccandone una si apre a schermo intero e si scorre con frecce, tastiera o swipe */
export function Galleria({ foto }: { foto: Foto[] }) {
  const [aperta, setAperta] = useState<number | null>(null);
  const [tutte, setTutte] = useState(false);
  const n = foto.length;
  const vai = useCallback((d: number) => setAperta((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const [tocco, setTocco] = useState<number | null>(null);
  const visibili = tutte ? foto : foto.slice(0, PRIME);

  useEffect(() => {
    if (aperta === null) return;
    document.body.style.overflow = "hidden";
    const tasti = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAperta(null);
      if (e.key === "ArrowRight") vai(1);
      if (e.key === "ArrowLeft") vai(-1);
    };
    window.addEventListener("keydown", tasti);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tasti);
    };
  }, [aperta, vai]);

  // precarica la foto successiva, così lo scorrimento è immediato
  useEffect(() => {
    if (aperta === null) return;
    const dopo = foto[(aperta + 1) % n];
    if (dopo?.srcGrande) {
      const img = new window.Image();
      img.referrerPolicy = "no-referrer";
      img.src = dopo.srcGrande;
    }
  }, [aperta, foto, n]);

  const corrente = aperta === null ? null : foto[aperta];

  return (
    <>
      <div className="grid auto-rows-[132px] grid-flow-dense grid-cols-2 gap-1.5 md:auto-rows-[200px] md:grid-cols-4 md:gap-2.5">
        {visibili.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => setAperta(i)}
            aria-label={`Apri foto ${i + 1}: ${f.alt}`}
            className={`group relative cursor-zoom-in overflow-hidden bg-carta ${forma(f, i)}`}
          >
            <Immagine f={f} sizes="(min-width: 768px) 50vw, 100vw" />
          </button>
        ))}
      </div>
      {!tutte && n > PRIME && (
        <div className="mt-8 flex justify-center md:mt-10">
          <button type="button" onClick={() => setTutte(true)} className="voce-nav squadra text-[15px] tracking-[.1em] text-white hover:text-oro">
            Mostra tutte le {n} foto
          </button>
        </div>
      )}

      {corrente && aperta !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ingrandita"
          className="menu-aperto fixed inset-0 z-50 flex flex-col justify-center gap-4 bg-[#02091e]/96 p-5"
          onTouchStart={(e) => setTocco(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (tocco === null) return;
            const dx = e.changedTouches[0].clientX - tocco;
            if (Math.abs(dx) > 50) vai(dx < 0 ? 1 : -1);
            setTocco(null);
          }}
        >
          {/* scarica la foto: quelle del sito direttamente, quelle di Drive nel file originale a piena risoluzione */}
          <a
            href={corrente.scarica ?? corrente.srcGrande ?? corrente.src}
            download={`san-paolo-foto-${aperta + 1}.jpg`}
            target={corrente.esterna ? "_blank" : undefined}
            rel="noreferrer"
            className="absolute left-4 top-4 flex h-11 items-center gap-2.5 px-1 text-[12px] font-semibold uppercase tracking-[.12em] text-white transition-colors hover:text-oro"
          >
            <IconaScarica />
            Scarica
          </a>
          <button type="button" onClick={() => setAperta(null)} aria-label="Chiudi" className="absolute right-4 top-4 flex size-11 items-center justify-center text-white">
            <IconaChiudi />
          </button>
          <div className="relative mx-auto h-[72vh] w-full max-w-[1200px]">
            <Immagine key={corrente.src} f={corrente} grande sizes="100vw" />
          </div>
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between text-white">
            <button type="button" onClick={() => vai(-1)} aria-label="Foto precedente" className="flex size-12 items-center justify-center">
              <IconaFreccia verso="sinistra" />
            </button>
            <span className="text-sm font-light tracking-[.1em]">{aperta + 1} / {n}</span>
            <button type="button" onClick={() => vai(1)} aria-label="Foto successiva" className="flex size-12 items-center justify-center">
              <IconaFreccia />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
