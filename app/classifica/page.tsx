import type { Metadata } from "next";
import { Contenitore, Sottotitolo, Testata } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { classifica, classificaTrofeo, fmt, partite } from "@/lib/dati";
import { SchedeClassifica } from "./SchedeClassifica";

export const metadata: Metadata = { title: "Classifica", description: "Classifiche dell’ASD Atletico San Paolo: Terza Categoria Siracusa Girone A e Trofeo delle Province." };

export default function PaginaClassifica() {
  // se il Trofeo non è ancora iniziato, si dice quando parte
  const primaTrofeo = partite.find((p) => p.competizione && !p.gol);
  return (
    <>
      <Testata occhiello="Stagione 2026/2027" titolo="Classifica">
        <Sottotitolo>Campionato e Trofeo delle Province</Sottotitolo>
      </Testata>
      <Contenitore className="pb-20 md:pb-32">
        <SchedeClassifica
          schede={[
            {
              nome: "Terza Categoria",
              nota: `Girone A, dopo la ${classifica.dopoGiornata}ª giornata`,
              contenuto: <Classifica completa dati={classifica} />,
            },
            {
              nome: "Trofeo",
              nota:
                classificaTrofeo.dopoGiornata > 0
                  ? `Trofeo delle Province, dopo la ${classificaTrofeo.dopoGiornata}ª giornata`
                  : `Trofeo delle Province, fase a gironi${primaTrofeo ? `. Si parte ${fmt.giornoLungo(primaTrofeo.data).toLowerCase()}` : ""}`,
              contenuto: <Classifica completa dati={classificaTrofeo} />,
            },
          ]}
        />
      </Contenitore>
    </>
  );
}
