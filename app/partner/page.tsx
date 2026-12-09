import type { Metadata } from "next";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { LogoPartner } from "@/components/Partner";
import { club, partner } from "@/lib/dati";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({ titolo: "Partner", descrizione: "Le aziende e le attività di Solarino e dintorni che sostengono l’ASD Atletico San Paolo nella stagione 2026/2027. Diventa partner del club.", percorso: "/partner" });

export default function PaginaPartner() {
  const { email, instagram } = club.contatti;
  const contatto = email
    ? { invito: "Scrivici e ti raccontiamo come.", href: `mailto:${email}`, testo: email, esterno: false }
    : instagram.url
      ? { invito: "Scrivici su Instagram e ti raccontiamo come.", href: instagram.url, testo: "Scrivici su Instagram", esterno: true }
      : null;
  return (
    <>
      <Banner foto="/img/foto/banner-partner.jpg" occhiello="Stagione 2026/2027" titolo="Partner" avanti="#elenco">
        <Sottotitolo>Le attività che credono nel San Paolo</Sottotitolo>
      </Banner>
      <Contenitore className="pb-20 pt-14 md:pb-32 md:pt-24">
        <section id="elenco" aria-label="I nostri partner" className="scroll-mt-20 md:scroll-mt-28 grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 md:gap-x-6 md:gap-y-8">
          {partner.map((p, i) => {
            // le tessere affiorano mentre si scorre, sfalsate per colonna; al passaggio del mouse il logo cresce
            // e dietro si accende un alone d'oro
            const contenuto = (
              <>
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_42%,rgb(255_196_0/.16),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="flex h-36 items-center justify-center text-[15px] md:h-48 md:text-[22px]">
                  <LogoPartner p={p} className="transition-transform duration-500 ease-out group-hover:scale-[1.07]" />
                </span>
                <span className="text-center text-[13px] font-normal leading-snug text-white/75 transition-colors duration-300 group-hover:text-oro md:text-sm">{p.nome}</span>
              </>
            );
            const classi = "tessera group relative isolate flex flex-col items-center gap-4 px-2 py-5 md:py-8";
            const stile = { "--c": i % 4 } as React.CSSProperties;
            return p.url ? (
              <a key={p.nome} href={p.url} target="_blank" rel="noreferrer" className={classi} style={stile}>{contenuto}</a>
            ) : (
              <div key={p.nome} className={classi} style={stile}>{contenuto}</div>
            );
          })}
        </section>
        {/* l'invito a diventare partner compare solo quando c'è un modo per scrivere al club (email o Instagram in data/club.json) */}
        {contatto && (
          <section aria-label="Sostieni il San Paolo" className="flex flex-col gap-4 pt-16 md:max-w-[620px] md:pt-28">
            <h2 className="titolo sfumato text-[40px] md:text-[64px]">
              Sostieni il San Paolo
            </h2>
            <p className="text-[15px] font-normal leading-[1.7] text-white/90 md:text-lg">Il tuo marchio sulla maglia, nei post della settimana e allo Scatà. {contatto.invito}</p>
            <a href={contatto.href} {...(contatto.esterno ? { target: "_blank", rel: "noreferrer" } : {})} className="link-oro normal-case md:text-sm">
              {contatto.testo}
            </a>
          </section>
        )}
      </Contenitore>
    </>
  );
}
