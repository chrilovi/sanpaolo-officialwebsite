import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contenitore, Testata } from "@/components/blocchi";
import { galleriaPartita } from "@/lib/drive";
import { fmt, giocate, squadra, turno } from "@/lib/dati";

export const metadata: Metadata = { title: "Foto", description: "Le gallerie fotografiche delle partite dell’ASD Atletico San Paolo." };

/** Tutte le gallerie: una copertina per partita, dalla più recente */
export default async function PaginaFoto() {
  const gallerie = (
    await Promise.all(
      giocate
        .slice()
        .reverse()
        .filter((p) => p.drive || p.galleria?.length)
        .map(async (p) => ({ p, ...(await galleriaPartita(p)) })),
    )
  ).filter((g) => g.foto.length > 0);

  return (
    <>
      <Testata righe={["Dal", "campo"]} sinistra="Le foto delle partite" />
      <Contenitore className="pb-20 md:pb-32">
        {gallerie.length > 0 ? (
          <ul className="grid gap-8 md:grid-cols-2 md:gap-x-6 md:gap-y-12">
            {gallerie.map(({ p, foto, copertina }, i) => {
              const cop = copertina ?? foto[0].src;
              return (
                <li key={p.slug}>
                  <Link href={`/partite/${p.slug}#galleria`} className="group flex flex-col gap-3">
                    <span className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-blu">
                      {cop.startsWith("https://") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={cop} alt="" loading={i < 2 ? "eager" : "lazy"} referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
                      ) : (
                        <Image src={cop} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                      )}
                    </span>
                    <span className="flex items-start justify-between gap-4">
                      <span className="flex flex-col gap-1">
                        <span className="squadra text-[18px] group-hover:text-oro md:text-[21px]">
                          {squadra(p.casa).breve} {p.gol?.[0]}-{p.gol?.[1]} {squadra(p.ospite).breve}
                        </span>
                        <span className="didascalia">
                          {turno(p)} | {fmt.breve(p.data)}
                        </span>
                      </span>
                      <span className="cifra shrink-0 pt-0.5 text-[17px]">{foto.length} foto</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="max-w-[46ch]">Le foto delle partite arrivano qui appena il fotografo le carica.</p>
        )}
      </Contenitore>
    </>
  );
}
