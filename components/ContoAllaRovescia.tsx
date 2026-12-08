"use client";

import { useEffect, useState } from "react";

const DUE_ORE = 2 * 60 * 60 * 1000;

/** Quanto manca alla partita: giorni, ore, minuti e secondi, nella sfumatura gialla dei titoli */
export function ContoAllaRovescia({ data }: { data: string }) {
  const [ora, setOra] = useState<number | null>(null);

  useEffect(() => {
    setOra(Date.now());
    const t = window.setInterval(() => setOra(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  // prima che la pagina sia attiva sul telefono non si mostra nulla, così non c'è un numero sbagliato per un istante
  if (ora === null) return <div aria-hidden="true" className="h-[clamp(62px,19vw,84px)] md:h-[112px]" />;

  const manca = new Date(data).getTime() - ora;
  if (manca <= -DUE_ORE) return null;
  if (manca <= 0) return <p className="titolo sfumato text-[40px] [text-shadow:none] md:text-[64px]">Si gioca!</p>;

  const secondi = Math.floor(manca / 1000);
  const unita = [
    { n: Math.floor(secondi / 86400), nome: ["giorno", "giorni"] },
    { n: Math.floor((secondi % 86400) / 3600), nome: ["ora", "ore"] },
    { n: Math.floor((secondi % 3600) / 60), nome: ["minuto", "minuti"] },
    { n: secondi % 60, nome: ["secondo", "secondi"] },
  ];

  return (
    <div className="flex items-stretch">
      {/* per chi usa il lettore di schermo basta una frase, che non cambia ogni secondo */}
      <span className="sr-only">
        Mancano {unita[0].n} giorni e {unita[1].n} ore alla partita
      </span>
      {unita.map((u, i) => (
        <span
          key={u.nome[1]}
          aria-hidden="true"
          className={`flex flex-col gap-1.5 md:gap-2 ${i > 0 ? "relative ml-[clamp(10px,3.6vw,18px)] pl-[clamp(10px,3.6vw,18px)] md:ml-8 md:pl-8" : ""}`}
        >
          {/* divisorio sottile che sfuma in oro */}
          {i > 0 && <span className="absolute inset-y-1 left-0 w-px bg-[linear-gradient(180deg,rgb(255_196_0/.7),rgb(193_175_116/.15))]" />}
          <span className="cifra sfumato text-[clamp(38px,12.4vw,58px)] leading-[.9] [text-shadow:none] md:text-[84px]">{String(u.n).padStart(2, "0")}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#e9d38a] md:text-[11px] md:tracking-[.26em]">{u.nome[u.n === 1 ? 0 : 1]}</span>
        </span>
      ))}
    </div>
  );
}
