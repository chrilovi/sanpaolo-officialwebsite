"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

/** Tab Calendario / Classifica del telefono; la scelta resta nell'indirizzo (?vista=classifica) */
export function SchedePartite({ calendario, classifica }: { calendario: ReactNode; classifica: ReactNode }) {
  const parametri = useSearchParams();
  const router = useRouter();
  const vista = parametri.get("vista") === "classifica" ? "classifica" : "calendario";
  const scegli = (v: string) => router.replace(v === "calendario" ? "/partite" : `/partite?vista=${v}`, { scroll: false });

  return (
    <>
      <div role="tablist" aria-label="Partite e classifica" className="sticky top-0 z-20 grid grid-cols-2 border-b border-white/14 bg-navy/90 backdrop-blur">
        {(["calendario", "classifica"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={vista === v}
            onClick={() => scegli(v)}
            className={`h-[52px] text-xs font-bold tracking-[.18em] uppercase ${vista === v ? "text-oro shadow-[inset_0_-2px_0_#FFC400]" : "text-white/70"}`}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="pt-7">{vista === "calendario" ? calendario : classifica}</div>
      {vista === "calendario" && <p className="mt-6 text-[13px] leading-relaxed text-white/60">[Dalla 7ª giornata in poi: da inserire dal calendario ufficiale]</p>}
    </>
  );
}
