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
    return <img src={src} alt={f.alt} loading={grande ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" className={`absolute inset-0 size-full ${grande ? "object-contain" : "assesta object-cover"}`} />;
  }
  return <Image src={src} alt={f.alt} fill sizes={sizes} className={grande ? "object-contain" : "assesta object-cover"} />;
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
  // finché non si apre tutto, l'ultima cella è la foto successiva sfocata con "+N foto": si vede che è un bottone
  const chiusa = !tutte && n > PRIME;
  const visibili = chiusa ? foto.slice(0, PRIME - 1) : foto;
  const anteprima = chiusa ? foto[PRIME - 1] : null;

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

  const [salvando, setSalvando] = useState(false);
  const salva = async (f: Foto, i: number) => {
    const indirizzo = f.scarica ?? f.srcGrande ?? f.src;
    const nome = `san-paolo-foto-${i + 1}.jpg`;
    setSalvando(true);
    try {
      const blob = await fetch(indirizzo).then((r) => {
        if (!r.ok) throw new Error();
        return r.blob();
      });
      const file = new File([blob], nome, { type: blob.type || "image/jpeg" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] }).catch(() => {});
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = nome;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }
    } catch {
      // se qualcosa va storto, la foto si apre in una nuova scheda: da lì si tiene premuto per salvarla
      window.open(indirizzo, "_blank", "noopener");
    } finally {
      setSalvando(false);
    }
  };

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
        {anteprima && (
          <button
            type="button"
            onClick={() => setTutte(true)}
            aria-label={`Mostra tutte le ${n} foto`}
            className="group relative col-span-2 overflow-hidden bg-carta md:col-span-2"
          >
            <span aria-hidden="true" className="absolute inset-0 scale-110 blur-[6px]">
              <Immagine f={anteprima} sizes="(min-width: 768px) 50vw, 100vw" />
            </span>
            <span aria-hidden="true" className="absolute inset-0 bg-navy/55 transition-colors group-hover:bg-navy/45" />
            <span className="relative flex h-full flex-col items-center justify-center gap-1 text-white">
              <span className="cifra text-[34px] text-oro md:text-[44px]">+{n - (PRIME - 1)}</span>
              <span className="text-[12px] font-semibold uppercase md:text-[13px]">Mostra tutte le foto</span>
            </span>
          </button>
        )}
      </div>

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
          {/* da telefono apre il menu di condivisione (Salva immagine / Salva nel rullino), da PC scarica il file.
              In entrambi i casi si resta sulla stessa foto */}
          <button
            type="button"
            onClick={() => salva(corrente, aperta)}
            disabled={salvando}
            className="absolute left-4 top-4 flex h-11 items-center gap-2.5 px-1 text-[12px] font-semibold uppercase text-white transition-colors hover:text-oro disabled:opacity-60"
          >
            <IconaScarica />
            {salvando ? "Un attimo…" : "Salva"}
          </button>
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
            <span className="text-sm font-light">{aperta + 1} / {n}</span>
            <button type="button" onClick={() => vai(1)} aria-label="Foto successiva" className="flex size-12 items-center justify-center">
              <IconaFreccia />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
