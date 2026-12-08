"use client";

import { useState, type ReactNode } from "react";

/** Due classifiche, una alla volta: si sceglie con i due pulsanti in alto */
export function SchedeClassifica({ schede }: { schede: { nome: string; nota: string; contenuto: ReactNode }[] }) {
  const [attiva, setAttiva] = useState(0);
  const s = schede[attiva];
  return (
    <>
      <div role="tablist" aria-label="Competizione" className="mb-6 flex gap-2 md:mb-8">
        {schede.map((x, i) => (
          <button
            key={x.nome}
            type="button"
            role="tab"
            aria-selected={i === attiva}
            onClick={() => setAttiva(i)}
            className={`h-11 rounded-md px-4 text-[14px] font-bold transition-colors md:text-[15px] ${i === attiva ? "bg-oro text-blu" : "bg-blu/60 text-white hover:bg-blu"}`}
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
