import type { Metadata } from "next";
import { Banner, Contenitore } from "@/components/blocchi";
import { CartaGiocatore } from "@/components/Giocatore";
import { rosa, RUOLI } from "@/lib/dati";

export const metadata: Metadata = { title: "La squadra", description: "La rosa e lo staff dell’ASD Atletico San Paolo, stagione 2026/2027." };

export default function PaginaSquadra() {
  return (
    <>
      <Banner foto="/img/foto/squadra.jpg" occhiello="Stagione 2026/2027" titolo="La squadra">
        <p className="text-[13px] font-semibold tracking-[.1em] text-white/85 md:text-[15px]">ALLENATORE {rosa.allenatore.toUpperCase()}</p>
      </Banner>
      {RUOLI.map((r) => {
        const giocatori = rosa.giocatori.filter((g) => g.ruolo === r.id);
        if (!giocatori.length) return null;
        return (
          <section key={r.id} aria-label={r.titolo} className="pt-9 md:pt-16">
            <Contenitore className="flex flex-col gap-4 md:gap-7">
              <h2 className="titolo sfumato text-[34px] md:text-[52px]">{r.titolo}</h2>
              <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
                {giocatori.map((g, i) => (
                  <CartaGiocatore key={i} g={g} />
                ))}
              </div>
            </Contenitore>
          </section>
        );
      })}
      <section aria-label="Lo staff" className="py-14 md:py-24">
        <Contenitore className="flex flex-col gap-4 md:max-w-[820px] md:gap-7">
          <h2 className="titolo sfumato text-[34px] md:text-[52px]">Lo staff</h2>
          <div>
            {rosa.staff.map((s, i) => (
              <div key={i} className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4 last:border-b">
                <span className="text-[15px] font-semibold md:text-lg">{s.nome}</span>
                <span className="etichetta text-right">{s.ruolo}</span>
              </div>
            ))}
          </div>
        </Contenitore>
      </section>
    </>
  );
}
