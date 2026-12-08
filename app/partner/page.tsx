import type { Metadata } from "next";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { LogoPartner } from "@/components/Partner";
import { club, partner } from "@/lib/dati";

export const metadata: Metadata = { title: "Partner", description: "Le attività che sostengono l’ASD Atletico San Paolo nella stagione 2026/2027." };

export default function PaginaPartner() {
  const { email, instagram } = club.contatti;
  const contatto = email
    ? { invito: "Scrivici e ti raccontiamo come.", href: `mailto:${email}`, testo: email, esterno: false }
    : instagram.url
      ? { invito: "Scrivici su Instagram e ti raccontiamo come.", href: instagram.url, testo: "Scrivici su Instagram", esterno: true }
      : null;
  return (
    <>
      <Banner foto="/img/foto/banner-partner.jpg" occhiello="Stagione 2026/2027" titolo="Partner">
        <Sottotitolo>Le attività che credono nel San Paolo</Sottotitolo>
      </Banner>
      <Contenitore className="pb-20 pt-14 md:pb-32 md:pt-24">
        <section aria-label="I nostri partner" className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10 md:gap-y-16">
          {partner.map((p, i) => {
            const contenuto = (
              <>
                <span className="flex h-28 items-center justify-center text-[13px] md:h-40 md:text-[19px]">
                  <LogoPartner p={p} className="opacity-95 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
                <span className="text-center text-[13px] font-normal leading-snug text-white/82 md:text-sm">{p.nome}</span>
              </>
            );
            return p.url ? (
              <a key={p.nome} href={p.url} target="_blank" rel="noreferrer" data-rivela style={{ "--r": i % 4 } as React.CSSProperties} className="group flex flex-col gap-3 hover:text-oro">{contenuto}</a>
            ) : (
              <div key={p.nome} data-rivela style={{ "--r": i % 4 } as React.CSSProperties} className="group flex flex-col gap-3">{contenuto}</div>
            );
          })}
        </section>
        {/* l'invito a diventare partner compare solo quando c'è un modo per scrivere al club (email o Instagram in data/club.json) */}
        {contatto && (
          <section aria-label="Sostieni il San Paolo" data-rivela className="flex flex-col gap-4 pt-16 md:max-w-[620px] md:pt-28">
            <h2 className="titolo sfumato text-[40px] md:text-[64px]">
              Sostieni il San Paolo
            </h2>
            <p className="text-[15px] font-normal leading-[1.7] text-white/90 md:text-lg">Il tuo marchio sulla maglia, nei post della settimana e allo Scatà. {contatto.invito}</p>
            <a href={contatto.href} {...(contatto.esterno ? { target: "_blank", rel: "noreferrer" } : {})} className="link-oro normal-case tracking-[.04em] md:text-sm">
              {contatto.testo}
            </a>
          </section>
        )}
      </Contenitore>
    </>
  );
}
