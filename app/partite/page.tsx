import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { SchedaPartita } from "@/components/partite";
import { classifica, partite } from "@/lib/dati";
import { SchedePartite } from "./SchedePartite";

export const metadata: Metadata = { title: "Partite", description: "Calendario, risultati e classifica dell’ASD Atletico San Paolo." };

export default function PaginaPartite() {
  const calendario = (
    // tutte le partite in ordine: giocate (gialle), la prossima (blu), poi quelle da giocare (contorno)
    <section aria-label="Calendario" className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 [&>*]:min-w-0">
      {partite.map((p, i) => (
        <SchedaPartita key={p.slug} p={p} ordine={i % 3} className="w-full" />
      ))}
    </section>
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
