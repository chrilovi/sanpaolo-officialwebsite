import type { Metadata } from "next";
import { Banner, Contenitore } from "@/components/blocchi";
import { CartaGiocatore, CartaStaff } from "@/components/Giocatore";
import TitoloVuoto from "@/components/TitoloVuoto";
import { club, rosa, RUOLI } from "@/lib/dati";
import { JsonLd, datiClub, meta } from "@/lib/seo";

export const metadata: Metadata = meta({ titolo: "La rosa", descrizione: `La rosa 2026/2027 dell’ASD Atletico San Paolo di Solarino: giocatori, ruoli e numeri di maglia, lo staff tecnico guidato da mister ${rosa.allenatore}.`, percorso: "/rosa", immagine: "/img/foto/banner-squadra.jpg" });

export default function PaginaRosa() {
  return (
    <>
      <JsonLd dati={datiClub(true)} />
      <Banner foto="/img/foto/banner-squadra.jpg" occhiello="Stagione 2026/2027" titolo="La rosa" avanti={`#${RUOLI[0].id}`} />
      {RUOLI.map((r) => {
        const giocatori = rosa.giocatori.filter((g) => g.ruolo === r.id);
        if (!giocatori.length) return null;
        return (
          <section key={r.id} id={r.id} aria-label={r.titolo} className="scroll-mt-6 pt-14 md:pt-24">
            <Contenitore className="flex flex-col gap-6 md:gap-10">
              <TitoloVuoto className="text-[40px] md:text-[64px]">{r.titolo}</TitoloVuoto>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {giocatori.map((g, i) => (
                  <div key={i}>
                    <CartaGiocatore g={g} />
                  </div>
                ))}
              </div>
            </Contenitore>
          </section>
        );
      })}
      {/* Staff: carte come quelle dei giocatori */}
      {rosa.staff.length > 0 && (
        <section id="staff" aria-label="Lo staff" className="scroll-mt-6 pt-14 md:pt-24">
          <Contenitore className="flex flex-col gap-6 md:gap-10">
            <TitoloVuoto className="text-[40px] md:text-[64px]">Lo staff</TitoloVuoto>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {rosa.staff.map((m) => (
                <CartaStaff key={m.nome} m={m} />
              ))}
            </div>
          </Contenitore>
        </section>
      )}
      {/* Organigramma della società */}
      <section id="organigramma" aria-label="Organigramma" className="scroll-mt-6 pb-20 pt-16 md:pb-32 md:pt-28">
        {club.organigramma.length > 0 && (
          <Contenitore className="flex flex-col gap-6 md:max-w-[1240px] md:gap-10">
            <TitoloVuoto className="text-[40px] md:text-[64px]">Organigramma</TitoloVuoto>
            <div className="md:max-w-[640px]">
              {club.organigramma.map((r, i) => (
                <div key={i} className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4 last:border-b">
                  <span className="text-[15px] font-normal md:text-lg">{r.nome}</span>
                  <span className="etichetta text-right">{r.ruolo}</span>
                </div>
              ))}
            </div>
          </Contenitore>
        )}
      </section>
    </>
  );
}
