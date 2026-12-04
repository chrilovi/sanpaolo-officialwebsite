import type { Metadata } from "next";
import Image from "next/image";
import { Banner, Contenitore } from "@/components/blocchi";
import { club, mappa } from "@/lib/dati";

export const metadata: Metadata = { title: "Il club", description: "Storia, organigramma, campo e contatti dell’ASD Atletico San Paolo di Solarino." };

const Titolo = ({ children }: { children: React.ReactNode }) => <h2 className="titolo text-[34px] md:text-[52px]">{children}</h2>;

export default function PaginaClub() {
  const { contatti, campo } = club;
  const righeContatti = [
    { valore: contatti.email, tipo: "Email", href: `mailto:${contatti.email}` },
    { valore: contatti.instagram.nome, tipo: "Instagram", href: contatti.instagram.url },
    { valore: contatti.facebook.nome, tipo: "Facebook", href: contatti.facebook.url },
  ];
  return (
    <>
      <Banner foto="/img/foto/dirigenza.jpg" occhiello="Il club" titolo={<>Atletico<br />San Paolo</>}>
        <p className="text-[13px] font-semibold tracking-[.1em] text-white/85 md:text-[15px]">
          {club.sede.toUpperCase()} | DAL {club.fondazione}
        </p>
      </Banner>

      <Contenitore className="flex flex-col gap-14 pb-14 pt-11 md:grid md:grid-cols-2 md:gap-x-20 md:gap-y-24 md:pb-24 md:pt-20">
        <section aria-label="La storia" className="flex flex-col gap-[18px] md:col-span-2 md:grid md:grid-cols-2 md:gap-20">
          <div className="flex flex-col gap-[18px]">
            <h2 className="titolo text-[40px] md:text-[64px]">
              {club.motto[0]} <span className="text-oro">{club.motto[1]}</span>
            </h2>
            <p className="text-base leading-[1.7] text-white/88 md:text-lg">{club.intro}</p>
          </div>
          <div className="mt-2 border-b border-white/10 md:mt-0">
            {club.tappe.map((t) => (
              <div key={t.quando} className="grid grid-cols-[92px_1fr] gap-4 border-t border-white/10 py-5 md:grid-cols-[120px_1fr]">
                <span className="num pt-0.5 text-xl font-normal text-oro md:text-2xl">{t.quando}</span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-[15px] font-bold">{t.titolo}</span>
                  <span className="text-sm leading-relaxed text-white/78">{t.testo}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Organigramma" className="flex flex-col gap-4">
          <Titolo>Organigramma</Titolo>
          <div>
            {club.organigramma.map((o) => (
              <div key={o.ruolo} className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4 last:border-b">
                <span className="text-[15px] font-semibold">{o.nome}</span>
                <span className="etichetta">{o.ruolo}</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Il campo" className="flex flex-col gap-4">
          <Titolo>Il campo</Titolo>
          <a href={mappa(campo.nome, campo.citta)} target="_blank" rel="noreferrer" className="relative isolate flex h-[220px] flex-col justify-end gap-1.5 p-[18px] md:h-[260px]">
            <Image src="/img/foto/hero.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_18_58/.1),rgb(4_18_58/.8))]" />
            <span className="text-lg font-bold">{campo.nome}</span>
            <span className="flex items-center justify-between text-[13px] text-white/85">
              <span>{campo.indirizzo}, {campo.citta}</span>
              <span className="link-oro">Mappa →</span>
            </span>
          </a>
        </section>

        <section aria-label="Contatti" className="flex flex-col gap-4 md:col-span-2 md:max-w-[620px]">
          <Titolo>Contatti</Titolo>
          <div>
            {righeContatti.map((c) => (
              <a key={c.tipo} href={c.href} className="flex justify-between gap-3 border-t border-white/10 py-4 text-[15px] last:border-b hover:text-oro">
                <span>{c.valore}</span>
                <span className="etichetta">{c.tipo}</span>
              </a>
            ))}
          </div>
        </section>
      </Contenitore>
    </>
  );
}
