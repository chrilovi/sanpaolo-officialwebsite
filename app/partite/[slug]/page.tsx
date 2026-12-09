import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenitore, SPAZIO_SEZIONE } from "@/components/blocchi";
import { Diapositive } from "@/components/Diapositive";
import { Galleria } from "@/components/Galleria";
import { FrecciaGiu } from "@/components/FrecciaGiu";
import { Stemma } from "@/components/Stemma";
import { VideoYouTube } from "@/components/VideoYouTube";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { JsonLd, datiPartita, meta } from "@/lib/seo";
import { FOTO_HERO, NOI, fmt, giocate, turno, partita, squadra, vicine, type Video } from "@/lib/dati";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return giocate.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = partita((await params).slug);
  if (!p?.gol) return {};
  const casa = squadra(p.casa).nome;
  const ospite = squadra(p.ospite).nome;
  const marcatori = (p.marcatori ?? []).filter((m) => (m.squadra === "casa" ? p.casa : p.ospite) === NOI).map((m) => m.nome);
  const { foto, copertina } = await galleriaPartita(p);
  // anteprima social: la copertina della partita (quelle di Drive a 1200 px), altrimenti la prima foto
  const immagine = (copertina ?? foto[0]?.src)?.replace(/=w\d+$/, "=w1200");
  return meta({
    titolo: `${casa}-${ospite} ${p.gol.join("-")}`,
    descrizione:
      `${casa} ${p.gol[0]}-${p.gol[1]} ${ospite}, ${turno(p)} del ${fmt.giornoMese(p.data)}` +
      `${marcatori.length ? `. In gol per il San Paolo: ${[...new Set(marcatori)].join(", ")}` : ""}. Risultato, marcatori, highlights e foto della partita.`,
    percorso: `/partite/${p.slug}`,
    immagine,
  });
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
  const video = [...highlights, ...interviste];
  const primaSezione = video.length
    ? { id: "video", testo: highlights.length ? "Guarda gli highlights" : "Guarda le interviste" }
    : foto.length
      ? { id: "galleria", testo: "Guarda le foto" }
      : null;

  return (
    <>
      <JsonLd dati={datiPartita(p, copertina ?? foto[0]?.src ?? hero[0])} />
      {/* Hero a tutto schermo con le foto della partita. Il risultato sta in basso, sul blu:
          la foto resta libera e i marcatori non finiscono sopra maglie e facce */}
      <section aria-label="Risultato" className="relative isolate flex h-[100lvh] min-h-[600px] flex-col justify-end text-center">
        <div aria-hidden="true" className="sfuma-giu absolute inset-0 -z-10 bg-navy">
          {hero.length > 0 && <Diapositive foto={hero} className="absolute inset-x-0 top-0 h-[75%] md:h-full" />}
          <span className="velo-partita absolute inset-0" />
        </div>
        <h1 className="sr-only">
          {casa.nome} {p.gol[0]} – {p.gol[1]} {ospite.nome}
        </h1>
        <Contenitore className={`ombra-testo flex flex-col items-center gap-5 md:gap-9 ${primaSezione ? "pb-[calc(4.5rem+100lvh-100svh)] md:pb-28" : "pb-[calc(3rem+100lvh-100svh)] md:pb-20"}`}>
          <div className="entra flex flex-col items-center gap-2.5 md:gap-3">
            <p className="occhiello font-semibold">{p.competizione ? `${p.competizione}${p.fase ? ` | ${p.fase}` : ""}` : `${p.giornata}ª giornata`}</p>
            <p className="flex flex-col gap-0.5 uppercase md:flex-row md:gap-3">
              <span className="text-[13px] font-semibold md:text-[15px]">{fmt.giornoLungo(p.data)}</span>
              <span aria-hidden="true" className="hidden md:inline">|</span>
              <span className="text-[12px] font-normal text-white/85 md:text-[15px]">{p.campo.nome}</span>
            </p>
          </div>
          <div className="entra grid w-full max-w-[1040px] grid-cols-[1fr_auto_1fr] items-start gap-2 md:gap-8" style={{ "--r": 1 } as React.CSSProperties}>
            {[casa, ospite].map((s, i) => (
              <div key={s.id} className={`flex flex-col items-center gap-2.5 md:gap-4 ${i === 1 ? "order-3" : ""}`}>
                <Stemma squadra={s} size={60} className="md:!size-[112px]" />
                <span className="squadra max-w-[14ch] text-[15px] leading-tight md:hidden">{s.breve}</span>
                <span className="squadra hidden max-w-[14ch] text-[22px] md:block">{s.nome}</span>
                {p.marcatori && (
                  <ul className="flex max-w-[15ch] flex-col gap-1 text-balance text-[12px] font-normal leading-snug text-white/90 md:max-w-[26ch] md:text-[15px] md:font-light">
                    {perMarcatore(p.marcatori.filter((m) => m.squadra === (i === 0 ? "casa" : "ospite"))).map((m) => (
                      <li key={m.nome}>
                        {m.nome} {m.minuti.join(", ")}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {/* in giallo i gol del San Paolo, in bianco quelli degli avversari */}
            <div className="order-2 flex items-center gap-3.5 pt-0.5 md:gap-7 md:pt-0">
              <span className={`cifra text-[64px] md:text-[128px] ${p.casa === NOI ? "text-oro" : ""}`}>{p.gol[0]}</span>
              <span className="h-0.5 w-4 bg-white/70 md:w-8" />
              <span className={`cifra text-[64px] md:text-[128px] ${p.ospite === NOI ? "text-oro" : ""}`}>{p.gol[1]}</span>
            </div>
          </div>
        </Contenitore>
        {primaSezione && (
          <FrecciaGiu href={`#${primaSezione.id}`} className="absolute bottom-[calc(0.25rem+100lvh-100svh)] left-1/2 -translate-x-1/2 md:bottom-6" />
        )}
      </section>

      {video.length > 0 && <SezioneVideo video={video} foto={hero} spazio="pt-10 md:pt-20" />}

      {foto.length > 0 && (
        <section id="galleria" aria-label="Galleria fotografica" className={`scroll-mt-6 ${video.length ? SPAZIO_SEZIONE : "pt-10 md:pt-20"}`}>
          <Contenitore>
            <div className="mb-6 flex items-end justify-between gap-3 md:mb-10">
              <h2 className="titolo sfumato text-[46px] md:text-[72px]">Galleria</h2>
              <span className="etichetta">{foto.length} foto</span>
            </div>
            <Galleria foto={foto} />
            {p.fotografo && <p className="etichetta mt-6 md:mt-8">Foto di {p.fotografo}</p>}
          </Contenitore>
        </section>
      )}


      <Contenitore className={`grid grid-cols-2 gap-3 pb-24 md:gap-4 md:pb-36 ${SPAZIO_SEZIONE}`}>
        {prima ? <PartitaVicina p={prima} verso="prima" /> : <span />}
        {dopo ? <PartitaVicina p={dopo} verso="dopo" /> : <span />}
      </Contenitore>
    </>
  );
}

/** Un marcatore per riga, con tutti i suoi minuti: "P. Serrantino 3’, 38’, 40’" */
function perMarcatore(gol: { nome: string; minuto: string }[]) {
  const righe: { nome: string; minuti: string[] }[] = [];
  for (const g of gol) {
    // l'apice va subito dopo il numero: "45+5’ rig."
    const minuto = g.minuto.replace(/^(\d+(?:\+\d+)?)/, "$1’");
    const riga = righe.find((r) => r.nome === g.nome);
    if (riga) riga.minuti.push(minuto);
    else righe.push({ nome: g.nome, minuti: [minuto] });
  }
  return righe;
}

/** Highlights e interviste sulla stessa riga da PC, uno sotto l'altro da telefono.
    Ogni video ha per copertina una foto diversa della partita */
function SezioneVideo({ video, foto, spazio }: { video: Video[]; foto: string[]; spazio: string }) {
  return (
    <section id="video" aria-label="Video" className={`scroll-mt-6 ${spazio}`}>
      <Contenitore>
        <div className="mb-6 md:mb-10">
          <h2 className="titolo sfumato text-[46px] md:text-[72px]">Video</h2>
        </div>
        <div className={`grid gap-4 md:gap-6 ${video.length > 1 ? "md:grid-cols-2" : "md:max-w-[880px]"}`}>
          {video.map((v, i) => (
            <VideoYouTube
              key={i}
              v={v}
              copertina={v.copertina ?? foto[(i + 1) % foto.length]}
              sotto={
                <span className="flex flex-col gap-1">
                  <span className="titolo sfumato text-[30px] leading-none md:text-[40px]">{v.tipo === "intervista" ? "Interviste" : "Highlights"}</span>
                  <span className="etichetta !text-white/85">{v.titolo ?? (v.tipo === "intervista" ? "Post partita" : "La sintesi della partita")}</span>
                </span>
              }
            />
          ))}
        </div>
      </Contenitore>
    </section>
  );
}

function PartitaVicina({ p, verso }: { p: NonNullable<ReturnType<typeof partita>>; verso: "prima" | "dopo" }) {
  const destra = verso === "dopo";
  return (
    <Link href={`/partite/${p.slug}`} className="flex flex-col gap-3.5 border border-white/16 p-4 transition-colors hover:border-white/40 md:p-6">
      <span className={`etichetta ${destra ? "text-right" : ""}`}>{destra ? `${turno(p)} →` : `← ${turno(p)}`}</span>
      <span className="flex flex-col gap-2.5">
        {[p.casa, p.ospite].map((id, i) => (
          <span key={id} className="flex items-center gap-2.5 md:gap-3">
            <Stemma squadra={squadra(id)} size={24} className="md:!size-8" />
            <span className="squadra min-w-0 flex-1 truncate text-[13px] leading-snug md:text-lg">
              <span className="md:hidden">{squadra(id).breve}</span>
              <span className="hidden md:inline">{squadra(id).nome}</span>
            </span>
            <span className="cifra text-[20px] text-oro md:text-[26px]">{p.gol?.[i]}</span>
          </span>
        ))}
      </span>
    </Link>
  );
}
