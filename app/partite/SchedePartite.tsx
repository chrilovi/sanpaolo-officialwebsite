"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

const VISTE = ["calendario", "classifica"] as const;

/** Tab Calendario / Classifica; la scelta resta nell'indirizzo (?vista=classifica) */
export function SchedePartite({ calendario, classifica }: { calendario: ReactNode; classifica: ReactNode }) {
  const parametri = useSearchParams();
  const router = useRouter();
  const vista = parametri.get("vista") === "classifica" ? "classifica" : "calendario";
  const scegli = (v: string) => router.replace(v === "calendario" ? "/partite" : `/partite?vista=${v}`, { scroll: false });

  return (
    <>
      <div role="tablist" aria-label="Partite e classifica" className="mb-10 flex gap-8 border-b border-white/12 md:mb-14 md:gap-12">
        {VISTE.map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={vista === v}
            aria-current={vista === v ? "page" : undefined}
            onClick={() => scegli(v)}
            className={`voce-nav squadra h-[56px] text-[15px] tracking-[.12em] md:text-lg ${vista === v ? "text-oro" : "text-white/70 hover:text-white"}`}
          >
            {v}
          </button>
        ))}
      </div>
      <div key={vista}>{vista === "calendario" ? calendario : classifica}</div>
    </>
  );
}
