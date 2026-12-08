import type { Metadata } from "next";
import { Contenitore, Testata } from "@/components/blocchi";
import { ElencoPartite } from "@/components/partite";
import { IconaAereo, IconaCasa } from "@/components/icone";
import { fmt, giocate, partite, type Partita } from "@/lib/dati";

export const metadata: Metadata = { title: "Calendario", description: "Calendario e risultati dell’ASD Atletico San Paolo: Terza Categoria e Trofeo delle Province." };

export default function PaginaCalendario() {
  // tutte le partite della stagione, mese per mese
  const mesi: { chiave: string; nome: string; partite: Partita[] }[] = [];
  for (const p of partite) {
    const chiave = fmt.chiaveMese(p.data);
    const mese = mesi.at(-1)?.chiave === chiave ? mesi.at(-1)! : mesi[mesi.push({ chiave, nome: fmt.meseAnno(p.data), partite: [] }) - 1];
    mese.partite.push(p);
  }
  return (
    <>
      <Testata righe={["Il", "calendario"]} sinistra="Terza Categoria | Trofeo delle Province" />
      <Contenitore className="pb-20 md:pb-32">
        <p className="didascalia mb-9 flex flex-wrap gap-x-6 gap-y-2 md:mb-12">
          <span>
            {giocate.length} giocate su {partite.length}
          </span>
          <span className="flex items-center gap-1.5">
            <IconaCasa size={13} /> In casa
          </span>
          <span className="flex items-center gap-1.5">
            <IconaAereo size={13} /> Fuori
          </span>
        </p>
        <div className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
          {mesi.map((m) => (
            <section key={m.chiave} aria-label={m.nome}>
              <h2 className="gruppo mb-3.5">{m.nome}</h2>
              <ElencoPartite partite={m.partite} dettagli />
            </section>
          ))}
        </div>
      </Contenitore>
    </>
  );
}
