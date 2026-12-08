import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenitore } from "@/components/blocchi";
import { Diapositive } from "@/components/Diapositive";
import { Galleria } from "@/components/Galleria";
import { Stemma } from "@/components/Stemma";
import { VideoYouTube } from "@/components/VideoYouTube";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { FOTO_HERO, fmt, giocate, turno, partita, squadra, vicine, type Video } from "@/lib/dati";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return giocate.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = partita((await params).slug);
  if (!p?.gol) return {};
  return { title: `${squadra(p.casa).nome}-${squadra(p.ospite).nome} ${p.gol.join("-")}` };
}

export default async function SchedaPartita({ params }: Props) {
  const p = partita((await params).slug);
  if (!p || !p.gol) notFound();
  const casa = squadra(p.casa);
  const ospite = squadra(p.ospite);
  const { prima, dopo } = vicine(p.slug);
  const { foto, copertina } = await galleriaPartita(p);
  const highlights = (p.video ?? []).filter((v) => v.tipo !== "intervista");
  const interviste = (p.video ?? []).filter((v) => v.tipo === "intervista");
  // senza foto della partita, la hero usa le stesse foto della home
  const fotoPartita = await heroPartita(p, copertina);
  const hero = fotoPartita.length ? fotoPartita : FOTO_HERO;

  // invito a scorrere: verso la prima sezione che c'è
  const primaSezione = highlights.length
    ? { id: "highlights", testo: "Scorri per gli highlights" }
    : foto.length
      ? { id: "galleria", testo: "Scorri per vedere la galleria" }
      : interviste.length
        ? { id: "interviste", testo: "Scorri per le interviste" }
        : null;

  return (
    <>
      {/* Hero a tutto schermo con le foto della partita */}
      <section aria-label="Risultato" className="relative isolate flex h-[100lvh] min-h-[560px] flex-col justify-center text-center">
        {hero.length > 0 && <Diapositive foto={hero} />}
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(2_11_38/.62)_0%,rgb(2_11_38/.18)_26%,rgb(4_18_58/.22)_55%,rgb(4_18_58/.55)_82%,#04123a_100%)]" />
        {/* ombra morbida solo dietro al risultato, perché si legga anche sulle foto chiare */}
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_32%_at_50%_50%,rgb(2_11_38/.5),transparent)] md:bg-[radial-gradient(45%_35%_at_50%_50%,rgb(2_11_38/.45),transparent)]" />
        <h1 className="sr-only">
          {casa.nome} {p.gol[0]} – {p.gol[1]} {ospite.nome}
        </h1>
        <Contenitore className="ombra-testo flex flex-col items-center gap-7 pb-[calc(4rem+100lvh-100svh)] pt-20 md:gap-12 md:pb-16 md:pt-24">
          <p className="occhiello entra">{p.competizione ? `${p.competizione}${p.fase ? ` | ${p.fase}` : ""}` : `${p.giornata}ª giornata`}</p>
          <div className="entra grid w-full max-w-[1040px] grid-cols-[1fr_auto_1fr] items-start gap-2 md:gap-8" style={{ "--r": 1 } as React.CSSProperties}>
            {[casa, ospite].map((s, i) => (
              <div key={s.id} className={`flex flex-col items-center gap-3 md:gap-5 ${i === 1 ? "order-3" : ""}`}>
                <Stemma squadra={s} size={64} className="md:!size-[130px]" />
                <span className="squadra max-w-[14ch] text-sm leading-tight md:hidden">{s.breve}</span>
                <span className="squadra hidden max-w-[14ch] text-[22px] md:block">{s.nome}</span>
                {p.marcatori && (
                  <ul className="flex flex-col gap-1 whitespace-nowrap text-[11px] font-light text-white/90 md:text-[15px]">
                    {p.marcatori
                      .filter((m) => m.squadra === (i === 0 ? "casa" : "ospite"))
                      .map((m, j) => (
                        <li key={j}>{m.nome} {m.minuto}’</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="order-2 flex items-center gap-3.5 pt-1.5 md:gap-7 md:pt-0">
              <span className="cifra text-[68px] md:text-[150px]">{p.gol[0]}</span>
              <span className="h-0.5 w-4 bg-oro md:w-8" />
              <span className="cifra text-[68px] text-oro md:text-[150px]">{p.gol[1]}</span>
            </div>
          </div>
          <p className="entra text-xs font-light leading-[1.8] tracking-[.14em] text-white/90 md:text-sm" style={{ "--r": 2 } as React.CSSProperties}>
            {fmt.giornoLungo(p.data)}
            <br className="md:hidden" />
            <span className="hidden md:inline"> | </span>
            {p.campo.nome.toUpperCase()}
          </p>
        </Contenitore>
        {primaSezione && (
          <a
            href={`#${primaSezione.id}`}
            className="group absolute bottom-[calc(1.5rem+100lvh-100svh)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 whitespace-nowrap text-white md:bottom-9"
          >
            <span className="text-[11px] font-light uppercase tracking-[.22em] text-white/85 transition-colors group-hover:text-oro md:text-xs">{primaSezione.testo}</span>
            <svg className="freccia-giu" width="18" height="24" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 1v24M2 17l9 9 9-9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
          </a>
        )}
      </section>

      {highlights.length > 0 && <SezioneVideo id="highlights" titolo="Highlights" video={highlights} />}

      {foto.length > 0 && (
        <section id="galleria" aria-label="Galleria fotografica" className="scroll-mt-6 pt-16 md:pt-28">
          <Contenitore>
            <div data-rivela className="mb-6 flex items-end justify-between gap-3 md:mb-10">
              <h2 className="titolo sfumato text-[46px] md:text-[72px]">Galleria</h2>
              <span className="etichetta">{foto.length} foto</span>
            </div>
            <Galleria foto={foto} />
            {p.fotografo && <p className="etichetta mt-6 md:mt-8">Foto di {p.fotografo}</p>}
          </Contenitore>
        </section>
      )}

      {interviste.length > 0 && <SezioneVideo id="interviste" titolo="Interviste" video={interviste} />}

      <Contenitore className="grid grid-cols-2 gap-3 pb-20 pt-16 md:gap-4 md:pb-32 md:pt-24">
        {prima ? <PartitaVicina p={prima} verso="prima" /> : <span />}
        {dopo ? <PartitaVicina p={dopo} verso="dopo" /> : <span />}
      </Contenitore>
    </>
  );
}

function SezioneVideo({ id, titolo, video }: { id: string; titolo: string; video: Video[] }) {
  return (
    <section id={id} aria-label={titolo} className="scroll-mt-6 pt-16 md:pt-28">
      <Contenitore>
        <div data-rivela className="mb-6 md:mb-10">
          <h2 className="titolo sfumato text-[46px] md:text-[72px]">{titolo}</h2>
        </div>
        <div className={`grid gap-8 md:gap-6 ${video.length > 1 ? "md:grid-cols-2" : "md:max-w-[880px]"}`}>
          {video.map((v, i) => (
            <div key={i} data-rivela style={{ "--r": i } as React.CSSProperties}>
              <VideoYouTube v={v} />
            </div>
          ))}
        </div>
      </Contenitore>
    </section>
  );
}

function PartitaVicina({ p, verso }: { p: NonNullable<ReturnType<typeof partita>>; verso: "prima" | "dopo" }) {
  const destra = verso === "dopo";
  return (
    <Link href={`/partite/${p.slug}`} className={`flex flex-col gap-2.5 border border-white/16 p-4 hover:border-white/40 md:p-6 ${destra ? "items-end text-right" : ""}`}>
      <span className="etichetta">{destra ? `${turno(p)} →` : `← ${turno(p)}`}</span>
      <span className="squadra text-[13px] leading-snug md:text-lg">
        <span className="md:hidden">{squadra(p.casa).breve}</span>
        <span className="hidden md:inline">{squadra(p.casa).nome}</span> {p.gol?.[0]}
        <br />
        <span className="md:hidden">{squadra(p.ospite).breve}</span>
        <span className="hidden md:inline">{squadra(p.ospite).nome}</span> {p.gol?.[1]}
      </span>
    </Link>
  );
}
