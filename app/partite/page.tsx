import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner, Contenitore } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { RigaPartita } from "@/components/partite";
import { classifica, daGiocare, giocate } from "@/lib/dati";
import { SchedePartite } from "./SchedePartite";

export const metadata: Metadata = { title: "Partite", description: "Calendario, risultati e classifica dell’ASD Atletico San Paolo." };

export default function PaginaPartite() {
  const calendario = (
    <section aria-label="Calendario" className="flex flex-col">
      {daGiocare.length > 0 && <p className="etichetta pb-1">Da giocare</p>}
      {daGiocare.map((p) => (
        <RigaPartita key={p.slug} p={p} />
      ))}
      <p className="etichetta pb-1 pt-10">Risultati</p>
      {giocate.slice().reverse().map((p) => (
        <RigaPartita key={p.slug} p={p} />
      ))}
    </section>
  );
  const tabella = (
    <section aria-label="Classifica" className="flex flex-col gap-4">
      <p className="etichetta">Dopo la {classifica.dopoGiornata}ª giornata</p>
      <Classifica completa />
    </section>
  );

  return (
    <>
      <Banner foto="/img/foto/g2.jpg" occhiello="Stagione 2026/2027" titolo="Partite">
        <p className="text-[13px] font-semibold tracking-[.1em] text-white/85 md:text-[15px]">TERZA CATEGORIA | GIRONE A</p>
      </Banner>
      <Contenitore className="pb-14 md:pb-24">
        {/* Telefono: due tab. Desktop: calendario e classifica affiancati */}
        <div className="lg:hidden">
          <Suspense fallback={calendario}>
            <SchedePartite calendario={calendario} classifica={tabella} />
          </Suspense>
        </div>
        <div className="hidden gap-16 pt-14 lg:grid lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-6">
            <h2 className="titolo sfumato text-[64px]">Calendario</h2>
            {calendario}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="titolo sfumato text-[64px]">Classifica</h2>
            {tabella}
          </div>
        </div>
      </Contenitore>
    </>
  );
}
