import type { Metadata } from "next";
import { Contenitore, Testata } from "@/components/blocchi";
import { CartaGiocatore } from "@/components/Giocatore";
import { club, rosa, RUOLI } from "@/lib/dati";

export const metadata: Metadata = { title: "La rosa", description: "La rosa e lo staff dell’ASD Atletico San Paolo, stagione 2026/2027." };

export default function PaginaSquadra() {
  const elenchi = [
    { titolo: "Staff", righe: rosa.staff },
    { titolo: "Società", righe: club.organigramma },
  ].filter((b) => b.righe.length > 0);
  return (
    <>
      <Testata righe={["La", "rosa"]} sinistra="Terza Categoria | Girone A" foto="/img/foto/schierati.jpg" posizione="center 60%">
        <p className="didascalia">
          {rosa.giocatori.length} giocatori | Allenatore {rosa.allenatore}
        </p>
      </Testata>
      <Contenitore className="flex flex-col gap-12 pt-6 md:gap-20 md:pt-10">
        {RUOLI.map((r) => {
          const giocatori = rosa.giocatori.filter((g) => g.ruolo === r.id);
          if (!giocatori.length) return null;
          return (
            <section key={r.id} aria-label={r.titolo}>
              <h2 className="gruppo mb-4 md:mb-6 md:text-[26px]">{r.titolo}</h2>
              <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3 lg:grid-cols-5">
                {giocatori.map((g) => (
                  <li key={`${g.numero}-${g.cognome}`}>
                    <CartaGiocatore g={g} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Contenitore>
      {elenchi.length > 0 && (
        <Contenitore className="grid gap-12 pb-20 pt-14 md:grid-cols-2 md:gap-16 md:pb-32 md:pt-24">
          {elenchi.map((b) => (
            <section key={b.titolo} aria-label={b.titolo}>
              <h2 className="gruppo mb-4 md:mb-6 md:text-[26px]">{b.titolo}</h2>
              <ul className="flex flex-col gap-1.5">
                {b.righe.map((r) => (
                  <li key={`${r.nome}-${r.ruolo}`} className="barra flex min-h-[52px] items-center justify-between gap-4 px-4 py-2.5">
                    <span className="squadra text-[16px] md:text-[18px]">{r.nome}</span>
                    <span className="didascalia text-right">{r.ruolo}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Contenitore>
      )}
    </>
  );
}
