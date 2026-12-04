import type { Metadata } from "next";
import { Banner, Contenitore } from "@/components/blocchi";
import { LogoPartner } from "@/components/Partner";
import { club, partner } from "@/lib/dati";

export const metadata: Metadata = { title: "Partner", description: "Le attività che sostengono l’ASD Atletico San Paolo nella stagione 2026/2027." };

export default function PaginaPartner() {
  return (
    <>
      <Banner foto="/img/foto/g1.jpg" occhiello="Stagione 2026/2027" titolo="Partner">
        <p className="max-w-[520px] text-[15px] leading-relaxed text-white/88 md:text-lg">Le attività che credono nel San Paolo e lo sostengono in questa stagione.</p>
      </Banner>
      <Contenitore className="pt-9 md:pt-16">
        <section aria-label="I nostri partner" className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-4 md:gap-x-4 md:gap-y-8">
          {partner.map((p) => {
            const contenuto = (
              <>
                <LogoPartner p={p} className="h-24 md:h-36" />
                <span className="text-xs font-semibold leading-snug text-white/80 md:text-sm">{p.nome}</span>
              </>
            );
            return p.url ? (
              <a key={p.nome} href={p.url} target="_blank" rel="noreferrer" className="flex flex-col gap-2 hover:text-oro">{contenuto}</a>
            ) : (
              <div key={p.nome} className="flex flex-col gap-2">{contenuto}</div>
            );
          })}
        </section>
        <section aria-label="Sostieni il San Paolo" className="flex flex-col gap-3.5 py-14 md:max-w-[620px] md:py-24">
          <h2 className="titolo text-[34px] md:text-[52px]">
            Sostieni il <span className="text-oro">San Paolo</span>
          </h2>
          <p className="text-[15px] leading-[1.7] text-white/85 md:text-lg">Il tuo marchio sulla maglia, nei post della settimana e allo Scatà. Scrivici e ti raccontiamo come.</p>
          <a href={`mailto:${club.contatti.email}`} className="link-oro">{club.contatti.email} →</a>
        </section>
      </Contenitore>
    </>
  );
}
