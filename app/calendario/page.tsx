import type { Metadata } from "next";
import { Contenitore, Testata } from "@/components/blocchi";
import { SchedaPartita } from "@/components/partite";
import { partite } from "@/lib/dati";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({ titolo: "Calendario", descrizione: "Calendario e risultati dell’ASD Atletico San Paolo di Solarino: tutte le partite di Terza Categoria Siracusa Girone A e del Trofeo delle Province, con date, orari e campi.", percorso: "/calendario" });

export default function PaginaCalendario() {
  return (
    <>
      <Testata occhiello="Stagione 2026/2027" titolo="Calendario" />
      {/* tutte le partite in ordine: giocate (blu pieno), la prossima (blu acceso), poi quelle da giocare (contorno) */}
      <Contenitore className="pb-20 md:pb-32">
        <section aria-label="Calendario" className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 [&>*]:min-w-0">
          {partite.map((p) => (
            <SchedaPartita key={p.slug} p={p} className="w-full" />
          ))}
        </section>
      </Contenitore>
    </>
  );
}
