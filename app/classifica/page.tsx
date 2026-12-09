import type { Metadata } from "next";
import { Contenitore, Testata } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { classifica, classificaTrofeo, fmt, partite } from "@/lib/dati";
import { SchedeClassifica } from "./SchedeClassifica";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({ titolo: "Classifica", descrizione: "Classifica aggiornata della Terza Categoria Siracusa Girone A e del Trofeo delle Province, con la posizione dell’ASD Atletico San Paolo di Solarino.", percorso: "/classifica" });

export default function PaginaClassifica() {
  // se il Trofeo non è ancora iniziato, si dice quando parte
  const primaTrofeo = partite.find((p) => p.competizione && !p.gol);
  return (
    <>
      <Testata occhiello="Stagione 2026/2027" titolo="Classifica" />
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
