import type { Metadata } from "next";
import { Contenitore, Testata } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { classifica, classificaTrofeo, fmt, partite } from "@/lib/dati";
import { SchedeClassifica } from "./SchedeClassifica";

export const metadata: Metadata = { title: "Classifica", description: "Classifiche dell’ASD Atletico San Paolo: Terza Categoria Siracusa Girone A e Trofeo delle Province." };

export default function PaginaClassifica() {
  // se il Trofeo non è ancora iniziato, si dice quando parte
  const primaTrofeo = partite.find((p) => p.competizione && !p.gol);
  return (
    <>
      <Testata righe={["La", "classifica"]} sinistra={classifica.girone} />
      <Contenitore className="pb-20 md:pb-32">
        <div className="md:max-w-[860px]">
        <SchedeClassifica
          schede={[
            {
              nome: "Terza Categoria",
              nota: `Girone A | Dopo la ${classifica.dopoGiornata}ª giornata`,
              contenuto: <Classifica completa dati={classifica} />,
            },
            {
              nome: "Trofeo delle Province",
              nota:
                classificaTrofeo.dopoGiornata > 0
                  ? `Fase a gironi | Dopo la ${classificaTrofeo.dopoGiornata}ª giornata`
                  : `Fase a gironi${primaTrofeo ? ` | Si parte ${fmt.giornoTesto(primaTrofeo.data)}` : ""}`,
              contenuto: <Classifica completa dati={classificaTrofeo} />,
            },
          ]}
        />
        </div>
      </Contenitore>
    </>
  );
}
