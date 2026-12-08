import type { Metadata } from "next";
import { Contenitore, Didascalie, LinkFreccia, Titolo } from "@/components/blocchi";
import { Nastro, TarghettaPartner } from "@/components/Partner";
import { club, partner } from "@/lib/dati";

export const metadata: Metadata = { title: "Partner", description: "Le attività che sostengono l’ASD Atletico San Paolo nella stagione 2026/2027." };

/** Pagina tutta gialla, come il post degli sponsor: titoli e testi in blu, loghi sulle targhette chiare */
export default function PaginaPartner() {
  return (
    <div className="su-giallo bg-oro text-blu">
      <Contenitore className="flex flex-col gap-9 pb-10 pt-24 md:gap-14 md:pb-16 md:pt-32">
        <Didascalie sinistra="Stagione 2026/2027" destra={`${partner.length} partner`} className="!text-blu" />
        <div className="flex flex-col gap-5 md:gap-7">
          <Titolo come="h1" righe={["I nostri", "partner"]} entra className="[--max:5rem] md:[--max:9rem]" />
          <p className="max-w-[40ch] font-medium md:text-[19px]">Le attività che credono nel San Paolo e lo portano in campo ogni settimana.</p>
        </div>
      </Contenitore>
      <Contenitore>
        <ul className="grid grid-cols-2 gap-x-2.5 gap-y-6 md:grid-cols-4 md:gap-x-4 md:gap-y-10">
          {partner.map((p) => (
            <li key={p.nome} className="flex flex-col gap-2">
              <TarghettaPartner p={p} grande />
              <span className="text-[13px] font-semibold leading-snug md:text-[15px]">{p.nome}</span>
            </li>
          ))}
        </ul>
      </Contenitore>
      <Nastro parole={["Sostieni", "il San Paolo"]} className="mt-16 md:mt-28" />
      <Contenitore className="flex flex-col gap-3 pb-16 pt-6 md:pb-24 md:pt-10">
        <h2 className="sr-only">Sostieni il San Paolo</h2>
        <p className="max-w-[44ch] font-medium md:text-[19px]">Il tuo marchio sulla maglia, nei post della settimana e allo Scatà. {club.contatti.email ? "Scrivici e ti raccontiamo come." : "Parlane con la società: ti raccontiamo come."}</p>
        {club.contatti.email && <LinkFreccia href={`mailto:${club.contatti.email}`}>{club.contatti.email}</LinkFreccia>}
      </Contenitore>
    </div>
  );
}
