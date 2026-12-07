import type { Metadata } from "next";
import Image from "next/image";
import { Banner, Contenitore, Sottotitolo } from "@/components/blocchi";
import { club, mappa } from "@/lib/dati";

export const metadata: Metadata = { title: "Il club", description: "Storia, organigramma, campo e contatti dell’ASD Atletico San Paolo di Solarino." };

const Titolo = ({ children }: { children: React.ReactNode }) => <h2 data-rivela className="titolo sfumato text-[40px] md:text-[64px]">{children}</h2>;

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
        <Sottotitolo>{club.sede} | dal {club.fondazione}</Sottotitolo>
      </Banner>

      <Contenitore className="flex flex-col gap-16 pb-20 pt-14 md:grid md:grid-cols-2 md:gap-x-20 md:gap-y-28 md:pb-32 md:pt-24">
        <section aria-label="La storia" className="flex flex-col gap-[18px] md:col-span-2 md:grid md:grid-cols-2 md:gap-20">
          <div className="flex flex-col gap-[18px]">
            <h2 data-rivela className="titolo sfumato text-[40px] md:text-[64px]">
              {club.motto[0]} {club.motto[1]}
            </h2>
            <p data-rivela className="text-base font-light leading-[1.8] text-white/90 md:text-lg">{club.intro}</p>
          </div>
          <div data-rivela className="mt-2 border-b border-white/10 md:mt-0">
            {club.tappe.map((t) => (
              <div key={t.quando} className="grid grid-cols-[92px_1fr] gap-4 border-t border-white/10 py-5 md:grid-cols-[120px_1fr]">
                <span className="pt-0.5 text-sm font-semibold tracking-[.06em] text-oro md:text-base">{t.quando}</span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-[15px] font-bold">{t.titolo}</span>
                  <span className="text-sm font-light leading-relaxed text-white/80">{t.testo}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Organigramma" className="flex flex-col gap-6 md:gap-8">
          <Titolo>Organigramma</Titolo>
          <div data-rivela>
            {club.organigramma.map((o) => (
              <div key={o.ruolo} className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4 last:border-b">
                <span className="text-[15px] font-semibold">{o.nome}</span>
                <span className="etichetta">{o.ruolo}</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Il campo" className="flex flex-col gap-6 md:gap-8">
          <Titolo>Il campo</Titolo>
          <a href={mappa(campo.nome, campo.citta)} target="_blank" rel="noreferrer" data-rivela className="relative isolate flex h-[220px] flex-col justify-end gap-1.5 p-5 md:h-[280px] md:p-6">
            <Image src="/img/foto/hero.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_18_58/.1),rgb(4_18_58/.8))]" />
            <span className="text-lg font-bold">{campo.nome}</span>
            <span className="flex items-center justify-between text-[13px] text-white/85">
              <span>{campo.indirizzo}, {campo.citta}</span>
              <span className="link-oro">Mappa →</span>
            </span>
          </a>
        </section>

        <section aria-label="Contatti" className="flex flex-col gap-6 md:col-span-2 md:max-w-[620px] md:gap-8">
          <Titolo>Contatti</Titolo>
          <div data-rivela>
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
