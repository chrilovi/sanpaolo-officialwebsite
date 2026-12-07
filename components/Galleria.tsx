"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Foto } from "@/lib/dati";
import { IconaChiudi, IconaFreccia } from "./icone";

/** Griglia di foto; toccandone una si apre a schermo intero e si scorre con frecce, tastiera o swipe */
export function Galleria({ foto }: { foto: Foto[] }) {
  const [aperta, setAperta] = useState<number | null>(null);
  const n = foto.length;
  const vai = useCallback((d: number) => setAperta((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const [tocco, setTocco] = useState<number | null>(null);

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

  const corrente = aperta === null ? null : foto[aperta];

  return (
    <>
      <div className="grid auto-rows-[132px] grid-flow-dense grid-cols-2 gap-1.5 md:auto-rows-[200px] md:grid-cols-4 md:gap-2.5">
        {foto.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => setAperta(i)}
            aria-label={`Apri foto ${i + 1}: ${f.alt}`}
            className={`relative cursor-zoom-in overflow-hidden bg-carta ${f.grande ? "col-span-2 row-span-2" : f.largo ? "col-span-2" : ""}`}
          >
            <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.03]" />
          </button>
        ))}
      </div>

      {corrente && aperta !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ingrandita"
          className="fixed inset-0 z-50 flex flex-col justify-center gap-4 bg-[#02091e]/96 p-5"
          onTouchStart={(e) => setTocco(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (tocco === null) return;
            const dx = e.changedTouches[0].clientX - tocco;
            if (Math.abs(dx) > 50) vai(dx < 0 ? 1 : -1);
            setTocco(null);
          }}
        >
          <button type="button" onClick={() => setAperta(null)} aria-label="Chiudi" className="absolute right-4 top-4 flex size-11 items-center justify-center border border-white/30 text-white">
            <IconaChiudi />
          </button>
          <div className="relative mx-auto h-[70vh] w-full max-w-[1100px]">
            <Image src={corrente.src} alt={corrente.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between text-white">
            <button type="button" onClick={() => vai(-1)} aria-label="Foto precedente" className="flex size-12 items-center justify-center border border-white/30">
              <IconaFreccia verso="sinistra" />
            </button>
            <span className="text-sm font-medium">{aperta + 1} / {n}</span>
            <button type="button" onClick={() => vai(1)} aria-label="Foto successiva" className="flex size-12 items-center justify-center border border-white/30">
              <IconaFreccia />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
