import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { RigaPartita, SchedaPartita } from "@/components/partite";
import { classifica, daGiocare, giocate, type Partita } from "@/lib/dati";
import { SchedePartite } from "./SchedePartite";

export const metadata: Metadata = { title: "Partite", description: "Calendario, risultati e classifica dell’ASD Atletico San Paolo." };

/** Telefono: elenco con la data grande. PC: griglia di schede, tre per riga */
function Gruppo({ titolo, partite }: { titolo: string; partite: Partita[] }) {
  if (!partite.length) return null;
  return (
    <section aria-label={titolo} className="flex flex-col gap-4 md:gap-6">
      <h2 data-rivela className="etichetta">{titolo}</h2>
      <div className="flex flex-col md:hidden">
        {partite.map((p) => (
          <RigaPartita key={p.slug} p={p} />
        ))}
      </div>
      <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
        {partite.map((p, i) => (
          <SchedaPartita key={p.slug} p={p} ordine={i % 3} />
        ))}
      </div>
    </section>
  );
}

export default function PaginaPartite() {
  const calendario = (
    <div className="flex flex-col gap-12 md:gap-16">
      <Gruppo titolo="Da giocare" partite={daGiocare} />
      <Gruppo titolo="Risultati" partite={giocate.slice().reverse()} />
    </div>
  );
  const tabella = (
    <section aria-label="Classifica" className="flex flex-col gap-4 md:gap-6">
      <h2 data-rivela className="etichetta">Dopo la {classifica.dopoGiornata}ª giornata</h2>
      <div data-rivela>
        <Classifica completa />
      </div>
    </section>
  );

  return (
    <>
      <Banner foto="/img/foto/banner-partite.jpg" occhiello="Stagione 2026/2027" titolo="Partite">
        <Sottotitolo>Terza Categoria | {classifica.girone.replace("Terza Categoria ", "")}</Sottotitolo>
      </Banner>
      <Contenitore className="pb-20 md:pb-32">
        <Suspense fallback={calendario}>
          <SchedePartite calendario={calendario} classifica={tabella} />
        </Suspense>
      </Contenitore>
    </>
  );
}
