import type { Metadata } from "next";
import { Contenitore, Sottotitolo, Testata } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { classifica, classificaTrofeo, fmt, partite } from "@/lib/dati";

export const metadata: Metadata = { title: "Classifica", description: "Classifiche dell’ASD Atletico San Paolo: Terza Categoria Siracusa Girone A e Trofeo delle Province." };

export default function PaginaClassifica() {
  // se il Trofeo non è ancora iniziato, si dice quando parte
  const primaTrofeo = partite.find((p) => p.competizione && !p.gol);
  const blocchi = [
    { titolo: "Terza Categoria", sotto: `Girone A, dopo la ${classifica.dopoGiornata}ª giornata`, dati: classifica },
    {
      titolo: "Trofeo delle Province",
      sotto:
        classificaTrofeo.dopoGiornata > 0
          ? `Fase a gironi, dopo la ${classificaTrofeo.dopoGiornata}ª giornata`
          : `Fase a gironi${primaTrofeo ? `, si parte ${fmt.giornoLungo(primaTrofeo.data).toLowerCase()}` : ""}`,
      dati: classificaTrofeo,
    },
  ];
  return (
    <>
      <Testata occhiello="Stagione 2026/2027" titolo="Classifica">
        <Sottotitolo>Campionato e Trofeo delle Province</Sottotitolo>
      </Testata>
      <Contenitore className="flex flex-col gap-16 pb-20 md:gap-24 md:pb-32">
        {blocchi.map((b) => (
          <section key={b.titolo} aria-label={b.titolo} className="flex flex-col gap-4 md:gap-6">
            <div data-rivela className="flex flex-col gap-2">
              <h2 className="titolo sfumato text-[40px] md:text-[64px]">{b.titolo}</h2>
              <p className="etichetta">{b.sotto}</p>
            </div>
            <div data-rivela>
              <Classifica completa dati={b.dati} />
            </div>
          </section>
        ))}
      </Contenitore>
    </>
  );
}
