import Image from "next/image";
import Link from "next/link";
import { Contenitore, TitoloSezione } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { CartaGiocatore } from "@/components/Giocatore";
import { NastroPartner } from "@/components/Partner";
import { SchedaPartita } from "@/components/partite";
import { classifica, club, fmt, partner, perCalendario, prossima, rosa, squadra, ultimaConFoto } from "@/lib/dati";

const DIAPOSITIVE = ["/img/foto/hero.jpg", "/img/foto/g4.jpg", "/img/foto/g5.jpg", "/img/foto/g6.jpg"];

export default function Home() {
  const casa = prossima ? squadra(prossima.casa) : null;
  const ospite = prossima ? squadra(prossima.ospite) : null;
  const inEvidenza = rosa.giocatori.filter((g) => g.foto).slice(0, 4);
  const foto = ultimaConFoto?.galleria ?? [];

  return (
    <>
      {/* Hero a tutto schermo: prossima partita su foto che si alternano */}
      <section aria-label="Prossima partita" className="relative isolate flex h-[100svh] min-h-[600px] flex-col justify-end">
        <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
          {DIAPOSITIVE.map((src, i) => (
            <div key={src} className="diapositiva absolute inset-0" style={{ animationDelay: `${i * 6}s` }}>
              <Image src={src} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-[center_30%]" />
            </div>
          ))}
        </div>
        <span aria-hidden="true" className="velo absolute inset-0 -z-10 md:bg-[linear-gradient(90deg,rgb(4_18_58/.92),rgb(4_18_58/.55)_55%,rgb(4_18_58/.2)),linear-gradient(180deg,rgb(4_18_58/.3),transparent_40%,#04123a)]" />
        {prossima && casa && ospite && (
          <Contenitore className="flex flex-col gap-5 pb-28 md:gap-7 md:pb-32">
            <p className="occhiello">Next match</p>
            <h1 className="flex flex-col gap-1 md:gap-2">
              <span className="squadra text-[40px] md:text-[64px]">{casa.nome}</span>
              <span className="titolo sfumato self-start text-[34px] normal-case md:text-[48px]">Vs</span>
              <span className="squadra text-[40px] md:text-[64px]">{ospite.nome}</span>
            </h1>
            <p className="text-[13px] font-medium leading-[1.7] tracking-[.1em] text-white/85 md:text-[15px]">
              {fmt.giornoLungo(prossima.data)} | {fmt.ora(prossima.data)}
              <br />
              {prossima.campo.nome.toUpperCase()}, {prossima.campo.citta.toUpperCase()}
            </p>
          </Contenitore>
        )}
        <a href="#calendario" aria-label="Scorri ai contenuti" className="freccia-giu absolute bottom-7 left-1/2 flex size-11 -translate-x-1/2 items-center justify-center text-white md:bottom-9">
          <svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 1v24M2 17l9 9 9-9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
        </a>
      </section>

      {/* Calendario */}
      <section id="calendario" aria-label="Calendario" className="scroll-mt-4 pt-10 md:pt-20">
        <Contenitore>
          <TitoloSezione titolo="Calendario" link="Partite" href="/partite" className="mb-5 md:mb-8" />
        </Contenitore>
        <div className="scorrevole flex gap-3 overflow-x-auto px-5 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-3 md:gap-3.5 md:overflow-visible md:px-8">
          {perCalendario.map((p) => (
            <SchedaPartita key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Classifica */}
      <section aria-label="Classifica" className="relative isolate pb-10 pt-14 md:py-24">
        <span aria-hidden="true" className="puntini absolute inset-0 -z-10" />
        <Contenitore className="flex flex-col gap-3.5 md:grid md:grid-cols-[1fr_2fr] md:gap-12">
          <div className="flex flex-col gap-3.5">
            <TitoloSezione titolo="Classifica" link="Completa" href="/partite?vista=classifica" />
            <p className="etichetta">{classifica.girone}, dopo la {classifica.dopoGiornata}ª giornata</p>
          </div>
          <Classifica />
        </Contenitore>
      </section>

      {/* La squadra */}
      <section aria-label="La squadra" className="pt-10 md:pt-12">
        <Contenitore>
          <TitoloSezione titolo="La squadra" link="Rosa" href="/squadra" className="mb-5 md:mb-8" />
        </Contenitore>
        <div className="scorrevole flex gap-3 overflow-x-auto px-5 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-4 md:gap-[18px] md:overflow-visible md:px-8">
          {inEvidenza.map((g, i) => (
            <Link key={i} href="/squadra" className="w-[230px] shrink-0 md:w-auto">
              <CartaGiocatore g={g} />
            </Link>
          ))}
        </div>
      </section>

      {/* Dal campo: le foto dell'ultima partita */}
      {ultimaConFoto && foto.length >= 3 && (
        <section aria-label="Dal campo" className="pt-14 md:pt-24">
          <Contenitore>
            <TitoloSezione titolo="Dal campo" link="Gallery" href={`/partite/${ultimaConFoto.slug}`} className="mb-5 md:mb-8" />
            <Link href={`/partite/${ultimaConFoto.slug}#galleria`} className="grid auto-rows-[120px] grid-cols-2 gap-1.5 md:auto-rows-[210px] md:grid-cols-4 md:gap-2.5">
              {foto.slice(0, 4).map((f, i) => (
                <span key={f.src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "hidden md:col-span-2 md:block" : ""}`}>
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.04]" />
                </span>
              ))}
            </Link>
            <p className="mt-3.5 flex justify-between text-xs text-white/70">
              <span>
                {squadra(ultimaConFoto.casa).nome}-{squadra(ultimaConFoto.ospite).nome} {ultimaConFoto.gol?.join("-")}
              </span>
              <span>Foto di {ultimaConFoto.fotografo}</span>
            </p>
          </Contenitore>
        </section>
      )}

      {/* Il club */}
      <section aria-label="Il club" className="relative isolate mt-14 md:mt-24">
        <Image src="/img/foto/squadra.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-top" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_18_58/.2),#04123a_78%)] md:bg-[linear-gradient(90deg,#04123a,rgb(4_18_58/.85)_45%,rgb(4_18_58/.25))]" />
        <Contenitore className="flex flex-col gap-[18px] pb-12 pt-[280px] md:gap-7 md:py-28">
          <p className="occhiello">Il club</p>
          <h2 className="titolo sfumato max-w-[760px] text-[42px] md:text-[76px]">
            {club.motto[0]} {club.motto[1]}
          </h2>
          <p className="max-w-[520px] text-[15px] leading-[1.7] text-white/85 md:text-[17px]">{club.intro}</p>
          <Link href="/club" className="link-oro md:text-xs">La storia →</Link>
        </Contenitore>
      </section>

      {/* Partner */}
      <section aria-label="Partner" className="py-12 md:py-20">
        <Contenitore>
          <TitoloSezione titolo="Partner" link="Tutti" href="/partner" className="mb-5 md:mb-10" />
        </Contenitore>
        <NastroPartner partner={partner} />
      </section>
    </>
  );
}
