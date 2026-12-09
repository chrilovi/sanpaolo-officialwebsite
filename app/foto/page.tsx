import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contenitore, Testata } from "@/components/blocchi";
import { galleriaPartita } from "@/lib/drive";
import { fmt, giocate, squadra, turno } from "@/lib/dati";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({ titolo: "Foto", descrizione: "Le foto delle partite dell’ASD Atletico San Paolo allo Stadio Pippo Scatà di Solarino e in trasferta: tutte le gallerie della stagione 2026/2027.", percorso: "/foto" });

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
      <Testata occhiello="Stagione 2026/2027" titolo="Foto" />
      <Contenitore className="pb-20 md:pb-32">
        {gallerie.length > 0 ? (
          <section aria-label="Gallerie" className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {gallerie.map(({ p, foto, copertina }, i) => {
              const cop = copertina ?? foto[0].src;
              return (
                <Link
                  key={p.slug}
                  href={`/partite/${p.slug}#galleria`}
                  className="group relative block aspect-[4/3] overflow-hidden bg-carta"
                >
                  {cop.startsWith("https://") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cop} alt="" loading={i < 2 ? "eager" : "lazy"} referrerPolicy="no-referrer" className="assesta absolute inset-0 size-full object-cover" />
                  ) : (
                    <Image src={cop} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="assesta object-cover" />
                  )}
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(4_18_58/.92))]" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                    <span className="flex flex-col gap-1.5">
                      <span className="etichetta !text-white/80">
                        {turno(p)} | {fmt.breve(p.data)}
                      </span>
                      <span className="squadra text-[17px] leading-tight md:text-[19px]">
                        {squadra(p.casa).breve} {p.gol?.[0]}-{p.gol?.[1]} {squadra(p.ospite).breve}
                      </span>
                    </span>
                    <span className="etichetta shrink-0 !text-oro">{foto.length} foto</span>
                  </span>
                </Link>
              );
            })}
          </section>
        ) : (
          <p className="text-[15px] font-light text-white/85">Le foto delle partite arrivano qui appena il fotografo le carica.</p>
        )}
      </Contenitore>
    </>
  );
}
