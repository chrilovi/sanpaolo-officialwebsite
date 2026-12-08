import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Contenitore, Didascalie, SPAZIO_SEZIONE, Titolo, TitoloSezione } from "@/components/blocchi";
import { Galleria } from "@/components/Galleria";
import { RigaPartita } from "@/components/partite";
import { Stemma } from "@/components/Stemma";
import { VideoYouTube } from "@/components/VideoYouTube";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { fmt, giocate, NOI, partita, perTitolo, squadra, turno, vicine, type Partita, type Video } from "@/lib/dati";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return giocate.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = partita((await params).slug);
  if (!p?.gol) return {};
  return { title: `${squadra(p.casa).nome}-${squadra(p.ospite).nome} ${p.gol.join("-")}` };
}

/** Marcatori di una squadra, con i minuti raggruppati per giocatore: "P. Serrantino 3’, 38’" */
function marcatori(p: Partita, lato: "casa" | "ospite") {
  const perNome = new Map<string, string[]>();
  for (const m of p.marcatori ?? []) {
    if (m.squadra !== lato) continue;
    perNome.set(m.nome, [...(perNome.get(m.nome) ?? []), m.minuto]);
  }
  return [...perNome].map(([nome, minuti]) => `${nome} ${minuti.map((m) => m.replace(/^(\S+)/, "$1’")).join(", ")}`);
}

export default async function SchedaPartita({ params }: Props) {
  const p = partita((await params).slug);
  if (!p || !p.gol) notFound();
  const { prima, dopo } = vicine(p.slug);
  const { foto, copertina } = await galleriaPartita(p);
  const highlights = (p.video ?? []).filter((v) => v.tipo !== "intervista");
  const interviste = (p.video ?? []).filter((v) => v.tipo === "intervista");
  // sfondo: una foto della partita, se c'è, "lavata" di blu; altrimenti la tribuna dello Scatà
  const sfondo = (await heroPartita(p, copertina))[0] ?? "/img/foto/scata-polvere.jpg";
  // il racconto: si mostrano solo i paragrafi completi (senza segnaposto tra parentesi quadre)
  const paragrafi = (p.racconto?.paragrafi ?? []).filter((t) => !/\[[^\]]*\]/.test(t));
  const titoloRacconto = p.racconto?.titolo.length === 2 ? ([perTitolo(p.racconto.titolo[0]), perTitolo(p.racconto.titolo[1])] as const) : null;

  return (
    <>
      <section aria-label="Risultato" className="relative isolate">
        <div aria-hidden="true" className="lavata -z-20">
          {sfondo.startsWith("https://") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={sfondo} alt="" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
          ) : (
            <Image src={sfondo} alt="" fill priority sizes="100vw" className="object-cover" />
          )}
        </div>
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_26_72/.6),rgb(8_26_72/.35)_30%,rgb(8_26_72/.8)_70%,#081a48)]" />
        <Contenitore className="flex flex-col gap-10 pb-10 pt-24 md:gap-16 md:pb-16 md:pt-32">
          <Didascalie sinistra={`${turno(p)}${p.fase ? ` | ${p.fase}` : ""}`} destra={<span className="capitalize">{fmt.giornoTesto(p.data)}</span>} />
          <div className="flex flex-col gap-6 md:max-w-[820px] md:gap-8">
            <h1 className="flex flex-col gap-4 md:gap-6">
              {(["casa", "ospite"] as const).map((lato, i) => {
                const s = squadra(p[lato]);
                const reti = marcatori(p, lato);
                return (
                  <span key={lato} className="flex items-center gap-3.5 md:gap-6">
                    <Stemma squadra={s} size={52} className="md:!size-[84px]" />
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="squadra text-[21px] leading-[1.05] md:text-[40px]">{s.nome}</span>
                      {reti.length > 0 && <span className="didascalia text-[12.5px] md:text-[15px]">{reti.join(" | ")}</span>}
                    </span>
                    <span className={`cifra text-[60px] md:text-[112px] ${p[lato] === NOI ? "" : "!text-white"}`}>{p.gol![i]}</span>
                  </span>
                );
              })}
            </h1>
            <p className="didascalia border-t border-white/20 pt-4">
              {p.campo.nome}
              {p.campo.nome !== p.campo.citta && `, ${p.campo.citta}`} | Ore {fmt.ora(p.data)}
            </p>
          </div>
        </Contenitore>
      </section>

      {p.racconto && paragrafi.length > 0 && (
        <section aria-label="Il racconto" className={SPAZIO_SEZIONE}>
          <Contenitore className="flex flex-col gap-6 md:gap-9">
            {titoloRacconto?.[0] && titoloRacconto[1] ? (
              <Titolo righe={[titoloRacconto[0], titoloRacconto[1]]} className="[--max:4.25rem] md:[--max:7rem]" />
            ) : (
              <TitoloSezione titolo="Il racconto" />
            )}
            <div className="flex max-w-[62ch] flex-col gap-4 md:text-[18px]">
              {paragrafi.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Contenitore>
        </section>
      )}

      {highlights.length > 0 && <SezioneVideo id="highlights" titolo="Highlights" video={highlights} />}

      {foto.length > 0 && (
        <section id="galleria" aria-label="Galleria fotografica" className={`scroll-mt-6 ${SPAZIO_SEZIONE}`}>
          <Contenitore>
            <div className="mb-7 flex items-end justify-between gap-4 md:mb-10">
              <TitoloSezione titolo="Le foto" />
              <span className="cifra pb-1.5 text-[17px] md:pb-3 md:text-[20px]">{foto.length} foto</span>
            </div>
            <Galleria foto={foto} />
            {p.fotografo && <p className="didascalia mt-5">Foto di {p.fotografo}</p>}
          </Contenitore>
        </section>
      )}

      {interviste.length > 0 && <SezioneVideo id="interviste" titolo="Interviste" video={interviste} />}

      {(prima || dopo) && (
        <Contenitore className={`grid gap-8 pb-20 md:grid-cols-2 md:pb-32 ${SPAZIO_SEZIONE}`}>
          {prima && (
            <div>
              <h2 className="gruppo mb-3.5">La partita prima</h2>
              <RigaPartita p={prima} dettagli />
            </div>
          )}
          {dopo && (
            <div>
              <h2 className="gruppo mb-3.5">La partita dopo</h2>
              <RigaPartita p={dopo} dettagli />
            </div>
          )}
        </Contenitore>
      )}
    </>
  );
}

function SezioneVideo({ id, titolo, video }: { id: string; titolo: string; video: Video[] }) {
  return (
    <section id={id} aria-label={titolo} className={`scroll-mt-6 ${SPAZIO_SEZIONE}`}>
      <Contenitore>
        <TitoloSezione titolo={titolo} className="mb-7 md:mb-10" />
        <div className={`grid gap-8 md:gap-6 ${video.length > 1 ? "md:grid-cols-2" : "md:max-w-[880px]"}`}>
          {video.map((v, i) => (
            <VideoYouTube key={i} v={v} />
          ))}
        </div>
      </Contenitore>
    </section>
  );
}
