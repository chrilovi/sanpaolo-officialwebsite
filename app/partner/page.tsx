import type { Metadata } from "next";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { LogoPartner } from "@/components/Partner";
import { club, partner } from "@/lib/dati";

export const metadata: Metadata = { title: "Partner", description: "Le attività che sostengono l’ASD Atletico San Paolo nella stagione 2026/2027." };

export default function PaginaPartner() {
  return (
    <>
      <Banner foto="/img/foto/banner-partner.jpg" occhiello="Stagione 2026/2027" titolo="Partner">
        <Sottotitolo>Le attività che credono nel San Paolo</Sottotitolo>
      </Banner>
      <Contenitore className="pt-14 md:pt-24">
        <section aria-label="I nostri partner" className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-4 md:gap-y-10">
          {partner.map((p, i) => {
            const contenuto = (
              <>
                <LogoPartner p={p} className="h-24 md:h-36" />
                <span className="text-xs font-light leading-snug text-white/85 md:text-sm">{p.nome}</span>
              </>
            );
            return p.url ? (
              <a key={p.nome} href={p.url} target="_blank" rel="noreferrer" data-rivela style={{ "--r": i % 4 } as React.CSSProperties} className="flex flex-col gap-2.5 hover:text-oro">{contenuto}</a>
            ) : (
              <div key={p.nome} data-rivela style={{ "--r": i % 4 } as React.CSSProperties} className="flex flex-col gap-2.5">{contenuto}</div>
            );
          })}
        </section>
        <section aria-label="Sostieni il San Paolo" data-rivela className="flex flex-col gap-4 pb-20 pt-16 md:max-w-[620px] md:pb-32 md:pt-28">
          <h2 className="titolo sfumato text-[40px] md:text-[64px]">
            Sostieni il San Paolo
          </h2>
          <p className="text-[15px] font-light leading-[1.8] text-white/90 md:text-lg">Il tuo marchio sulla maglia, nei post della settimana e allo Scatà. Scrivici e ti raccontiamo come.</p>
          <a href={`mailto:${club.contatti.email}`} className="link-oro">{club.contatti.email} →</a>
        </section>
      </Contenitore>
    </>
  );
}
