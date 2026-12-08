import Link from "next/link";
import { club, mappa } from "@/lib/dati";
import { VOCI } from "@/lib/navigazione";
import { LinkFreccia, Titolo } from "./blocchi";

export function PiePagina() {
  const { contatti, campo, credito, motto } = club;
  // il motto del club, senza la virgola finale della prima riga
  const righe: [string, string] = [motto[0].replace(/,\s*$/, ""), motto[1]];
  return (
    <footer className="bg-notte">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-5 pb-8 pt-14 md:gap-16 md:px-8 md:pt-20">
        <Titolo come="p" righe={righe} className="[--max:2.6rem] md:[--max:5.5rem]" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 text-[15px] md:grid-cols-[auto_1fr_1fr_1fr] md:gap-x-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/stemmi/san-paolo.svg" alt="Stemma dell’ASD Atletico San Paolo" className="col-span-2 h-[84px] w-auto md:col-span-1 md:h-[104px]" />
          <div className="flex flex-col gap-1">
            <p className="gruppo mb-2 text-[17px]">Il campo</p>
            <p>
              {campo.nome}
              <br />
              {campo.citta}
            </p>
            <LinkFreccia href={mappa(campo.nome, campo.citta)}>Come arrivare</LinkFreccia>
          </div>
          <nav aria-label="Pagine del sito" className="flex flex-col gap-1">
            <p className="gruppo mb-2 text-[17px]">Il sito</p>
            {VOCI.map((v) => (
              <Link key={v.href} href={v.href} className="py-1 hover:text-oro">
                {v.nome}
              </Link>
            ))}
          </nav>
          {(contatti.instagram.url || contatti.facebook.url || contatti.email) && (
            <div className="col-span-2 flex flex-col gap-1 md:col-span-1">
              <p className="gruppo mb-2 text-[17px]">Seguici</p>
              {contatti.instagram.url && <LinkFreccia href={contatti.instagram.url}>Instagram</LinkFreccia>}
              {contatti.facebook.url && <LinkFreccia href={contatti.facebook.url}>Facebook</LinkFreccia>}
              {contatti.email && <a href={`mailto:${contatti.email}`} className="break-all py-1 hover:text-oro">{contatti.email}</a>}
            </div>
          )}
        </div>
        <p className="didascalia flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-5">
          <span>ASD Atletico San Paolo | Solarino, dal {club.fondazione}</span>
          {credito && (
            <a href={credito.url} className="hover:text-oro">
              Sito di {credito.nome}
            </a>
          )}
        </p>
      </div>
    </footer>
  );
}
