"use client";

import { useEffect, useState } from "react";

const DUE_ORE = 2 * 60 * 60 * 1000;

/** Quanto manca alla partita: giorni, ore e minuti. Si aggiorna ogni minuto (niente secondi che corrono) */
export function ContoAllaRovescia({ data }: { data: string }) {
  const [ora, setOra] = useState<number | null>(null);

  useEffect(() => {
    setOra(Date.now());
    const t = window.setInterval(() => setOra(Date.now()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  // prima che la pagina sia attiva sul telefono non si mostra nulla, così non c'è un numero sbagliato per un istante
  if (ora === null) return <div aria-hidden="true" className="h-[68px] md:h-[96px]" />;

  const manca = new Date(data).getTime() - ora;
  if (manca <= -DUE_ORE) return null;
  if (manca <= 0) return <p className="etichetta !text-oro">Si gioca ora</p>;

  const minuti = Math.floor(manca / 60_000);
  const unita = [
    { n: Math.floor(minuti / 1440), nome: ["giorno", "giorni"] },
    { n: Math.floor((minuti % 1440) / 60), nome: ["ora", "ore"] },
    { n: minuti % 60, nome: ["minuto", "minuti"] },
  ];

  return (
    <p className="flex items-stretch" aria-label={`Mancano ${unita.map((u) => `${u.n} ${u.nome[u.n === 1 ? 0 : 1]}`).join(", ")}`}>
      {unita.map((u, i) => (
        <span key={u.nome[1]} aria-hidden="true" className={`flex flex-col gap-1.5 md:gap-2 ${i > 0 ? "ml-5 border-l border-white/25 pl-5 md:ml-8 md:pl-8" : ""}`}>
          <span className="cifra sfumato text-[46px] [text-shadow:none] leading-[.9] md:text-[72px]">{String(u.n).padStart(2, "0")}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[.22em] text-white/80 md:text-[11px] md:tracking-[.26em]">{u.nome[u.n === 1 ? 0 : 1]}</span>
        </span>
      ))}
    </p>
  );
}
