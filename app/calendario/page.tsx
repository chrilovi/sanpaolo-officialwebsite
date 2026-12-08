import type { Metadata } from "next";
import { Contenitore, Sottotitolo, Testata } from "@/components/blocchi";
import { SchedaPartita } from "@/components/partite";
import { partite } from "@/lib/dati";

export const metadata: Metadata = { title: "Calendario", description: "Calendario e risultati dell’ASD Atletico San Paolo: Terza Categoria e Trofeo delle Province." };

export default function PaginaCalendario() {
  return (
    <>
      <Testata occhiello="Stagione 2026/2027" titolo="Calendario">
        <Sottotitolo>Terza Categoria e Trofeo delle Province</Sottotitolo>
      </Testata>
      {/* tutte le partite in ordine: giocate (sfumatura gialla), la prossima (blu), poi quelle da giocare (contorno) */}
      <Contenitore className="pb-20 md:pb-32">
        <section aria-label="Calendario" className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 [&>*]:min-w-0">
          {partite.map((p, i) => (
            <SchedaPartita key={p.slug} p={p} ordine={i % 3} className="w-full" />
          ))}
        </section>
      </Contenitore>
    </>
  );
}
