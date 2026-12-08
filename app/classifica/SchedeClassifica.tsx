"use client";

import { useState, type ReactNode } from "react";

/** Due classifiche, una alla volta: si sceglie con le schede in alto */
export function SchedeClassifica({ schede }: { schede: { nome: string; nota: string; contenuto: ReactNode }[] }) {
  const [attiva, setAttiva] = useState(0);
  const s = schede[attiva];
  return (
    <>
      <div role="tablist" aria-label="Competizione" className="mb-6 flex gap-7 border-b border-white/12 md:mb-8 md:gap-12">
        {schede.map((x, i) => (
          <button
            key={x.nome}
            type="button"
            role="tab"
            aria-selected={i === attiva}
            aria-current={i === attiva ? "page" : undefined}
            onClick={() => setAttiva(i)}
            className={`voce-nav squadra h-[52px] text-[14px] tracking-[.1em] md:h-[60px] md:text-lg ${i === attiva ? "text-oro" : "text-white/70 hover:text-white"}`}
          >
            {x.nome}
          </button>
        ))}
      </div>
      <div key={attiva} role="tabpanel" className="flex flex-col gap-4">
        <p className="didascalia">{s.nota}</p>
        {s.contenuto}
      </div>
    </>
  );
}
