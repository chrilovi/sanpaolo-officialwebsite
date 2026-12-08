import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenitore } from "@/components/blocchi";
import { Galleria } from "@/components/Galleria";
import { Stemma } from "@/components/Stemma";
import { VideoYouTube } from "@/components/VideoYouTube";
import { galleriaPartita } from "@/lib/drive";
import { classifica, fmt, giocate, partita, rosa, squadra, vicine } from "@/lib/dati";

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
  const esterna = copertina?.startsWith("https://");
  const info = [
    ["Competizione", classifica.girone],
    ["Campo", p.campo.nome],
    ["Allenatore", rosa.allenatore],
    ...(p.fotografo ? [["Foto", p.fotografo]] : []),
  ];

  return (
    <>
      <section aria-label="Risultato" className="relative isolate pb-12 pt-[124px] text-center md:pb-24 md:pt-48">
        {copertina &&
          (esterna ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={copertina} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_35%]" />
          ) : (
            <Image src={copertina} alt="" fill priority quality={85} sizes="100vw" className="-z-20 object-cover object-[center_35%]" />
          ))}
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_18_58/.62),rgb(4_18_58/.5)_55%,#04123a)]" />
        <Contenitore className="flex flex-col items-center gap-7 md:gap-12">
          <p className="occhiello entra">{p.giornata}ª giornata</p>
          <div className="entra grid w-full max-w-[1040px] grid-cols-[1fr_auto_1fr] items-start gap-2 md:gap-8" style={{ "--r": 1 } as React.CSSProperties}>
            {[casa, ospite].map((s, i) => (
              <div key={s.id} className={`flex flex-col items-center gap-3 md:gap-5 ${i === 1 ? "order-3" : ""}`}>
                <Stemma squadra={s} size={78} className="md:!size-[130px]" />
                <span className="squadra max-w-[14ch] text-sm md:text-[22px]">{s.nome}</span>
                {p.marcatori && (
                  <ul className="flex flex-col gap-1 whitespace-nowrap text-[11px] font-light text-white/85 md:text-[15px]">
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
              <span className="cifra text-[76px] md:text-[150px]">{p.gol[0]}</span>
              <span className="h-0.5 w-4 bg-oro md:w-8" />
              <span className="cifra text-[76px] text-oro md:text-[150px]">{p.gol[1]}</span>
            </div>
          </div>
          <p className="entra text-xs font-light leading-[1.8] tracking-[.14em] text-white/90 md:text-sm" style={{ "--r": 2 } as React.CSSProperties}>
            {fmt.giornoLungo(p.data)}
            <br className="md:hidden" />
            <span className="hidden md:inline"> | </span>
            {p.campo.nome.toUpperCase()}
          </p>
        </Contenitore>
      </section>

      <Contenitore className="flex flex-col gap-10 pt-12 md:grid md:grid-cols-[2fr_1fr] md:gap-16 md:pt-24">
        <section data-rivela aria-label="Il racconto" className="flex flex-col gap-5 md:gap-7">
          {p.racconto ? (
            <>
              <h1 className="titolo sfumato text-[50px] md:text-[72px]">
                {p.racconto.titolo[0]}
                <br />
                {p.racconto.titolo[1]}
              </h1>
              {p.racconto.paragrafi.map((t, i) => (
                <p key={i} className="max-w-[680px] text-base font-light leading-[1.8] text-white/90 md:text-lg">{t}</p>
              ))}
            </>
          ) : (
            <h1 className="flex flex-col gap-1">
              <span className="squadra text-[32px] md:text-[48px]">{casa.nome}</span>
              <span className="titolo sfumato self-start text-[26px] normal-case md:text-[36px]">Vs</span>
              <span className="squadra text-[32px] md:text-[48px]">{ospite.nome}</span>
            </h1>
          )}
        </section>
        <aside data-rivela aria-label="La partita" className="font-light self-start border-b border-white/10 text-sm md:border md:border-white/14 md:p-7">
          {info.map(([a, b]) => (
            <div key={a} className="flex justify-between gap-3 border-t border-white/10 py-3.5 first:md:border-t-0 first:md:pt-0">
              <span className="text-white/62">{a}</span>
              <span className="text-right">{b}</span>
            </div>
          ))}
        </aside>
      </Contenitore>

      {p.video && p.video.length > 0 && (
        <section id="video" aria-label="Video" className="scroll-mt-6 pt-16 md:pt-28">
          <Contenitore>
            <div data-rivela className="mb-6 md:mb-10">
              <h2 className="titolo sfumato text-[46px] md:text-[72px]">Video</h2>
            </div>
            <div className={`grid gap-8 md:gap-6 ${p.video.length > 1 ? "md:grid-cols-2" : "md:max-w-[880px]"}`}>
              {p.video.map((v, i) => (
                <div key={i} data-rivela style={{ "--r": i } as React.CSSProperties}>
                  <VideoYouTube v={v} />
                </div>
              ))}
            </div>
          </Contenitore>
        </section>
      )}

      {foto.length > 0 && (
        <section id="galleria" aria-label="Galleria fotografica" className="scroll-mt-6 pt-16 md:pt-28">
          <Contenitore>
            <div data-rivela className="mb-6 flex items-end justify-between gap-3 md:mb-10">
              <h2 className="titolo sfumato text-[46px] md:text-[72px]">Galleria</h2>
              <span className="etichetta">{foto.length} foto</span>
            </div>
            <Galleria foto={foto} />
          </Contenitore>
        </section>
      )}

      <Contenitore className="grid grid-cols-2 gap-3 pb-20 pt-16 md:gap-4 md:pb-32 md:pt-24">
        {prima ? <PartitaVicina p={prima} verso="prima" /> : <span />}
        {dopo ? <PartitaVicina p={dopo} verso="dopo" /> : <span />}
      </Contenitore>
    </>
  );
}

function PartitaVicina({ p, verso }: { p: NonNullable<ReturnType<typeof partita>>; verso: "prima" | "dopo" }) {
  const destra = verso === "dopo";
  return (
    <Link href={`/partite/${p.slug}`} className={`flex flex-col gap-2.5 border border-white/16 p-4 hover:border-white/40 md:p-6 ${destra ? "items-end text-right" : ""}`}>
      <span className="etichetta">{destra ? `${p.giornata}ª giornata →` : `← ${p.giornata}ª giornata`}</span>
      <span className="squadra text-[13px] leading-snug md:text-lg">
        {squadra(p.casa).nome} {p.gol?.[0]}
        <br />
        {squadra(p.ospite).nome} {p.gol?.[1]}
      </span>
    </Link>
  );
}
