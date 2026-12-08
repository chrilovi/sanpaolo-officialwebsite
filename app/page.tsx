import Image from "next/image";
import Link from "next/link";
import { Contenitore, SPAZIO_SEZIONE, TitoloSezione } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { CartaGiocatore } from "@/components/Giocatore";
import { Instagram } from "@/components/Instagram";
import { NastroPartner } from "@/components/Partner";
import { SchedaPartita } from "@/components/partite";
import { Stemma } from "@/components/Stemma";
import { ContoAllaRovescia } from "@/components/ContoAllaRovescia";
import { VideoYouTube } from "@/components/VideoYouTube";
import { IconaCalendario, IconaPin } from "@/components/icone";
import { galleriaPartita } from "@/lib/drive";
import { FOTO_HERO, FUOCO_HERO, RUOLI, classifica, fmt, mappa, giocate, partner, perCalendario, prossima, rosa, squadra, turno, ultimaConFoto } from "@/lib/dati";


export default async function Home() {
  const casa = prossima ? squadra(prossima.casa) : null;
  const ospite = prossima ? squadra(prossima.ospite) : null;
  // La squadra in home: otto ritratti, alternando i ruoli (da PC se ne vedono quattro, uno per ruolo)
  const conRitratto = RUOLI.map((r) => rosa.giocatori.filter((g) => g.ruolo === r.id && g.foto));
  const inEvidenza = [0, 1].flatMap((i) => conRitratto.map((gruppo) => gruppo[i])).filter(Boolean);
  // Dal campo: quattro foto dell'ultima partita con foto, prese a distanza (inizio, metà, fine)
  // se Drive non risponde, si ripiega sulla partita più recente con foto salvate nel sito
  let conFoto = ultimaConFoto;
  let tutte = conFoto ? (await galleriaPartita(conFoto)).foto : [];
  if (tutte.length < 3) {
    conFoto = giocate.slice().reverse().find((p) => (p.galleria?.length ?? 0) >= 3) ?? null;
    tutte = conFoto?.galleria ?? [];
  }
  // Highlights dell'ultima partita che ha un video
  const conVideo = giocate.slice().reverse().find((p) => p.video?.some((v) => v.tipo !== "intervista")) ?? null;
  const highlights = conVideo?.video?.find((v) => v.tipo !== "intervista");
  const passo = tutte.length > 8 ? Math.floor(tutte.length / 4) : 1;
  const foto = [0, 1, 2, 3].map((i) => tutte[i * passo]).filter(Boolean);

  return (
    <>
      {/* Hero a tutto schermo: prossima partita su foto che si alternano.
          Da telefono la foto occupa la parte alta e sfuma nel blu: i soggetti restano sopra i testi, che stanno sul blu e non sulle maglie */}
      <section aria-label="Prossima partita" className="relative isolate flex h-[100lvh] min-h-[600px] flex-col justify-end bg-navy">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-[75%] overflow-hidden md:h-full">
          {FOTO_HERO.map((src, i) => (
            <div key={src} className="diapositiva absolute inset-0" style={{ animationDelay: `${i * 6}s` }}>
              <Image src={src} alt="" fill priority={i === 0} quality={85} sizes="(min-width: 768px) 100vw, 150vw" className="object-cover object-[var(--fuoco)] md:object-[center_35%]" style={{ "--fuoco": FUOCO_HERO[src] ?? "center" } as React.CSSProperties} />
            </div>
          ))}
        </div>
        <span aria-hidden="true" className="velo-hero absolute inset-0 -z-10" />
        {prossima && casa && ospite && (
          <Contenitore className="ombra-testo flex flex-col gap-4 pb-[calc(4.5rem+100lvh-100svh)] md:gap-7 md:pb-32">
            <p className="occhiello entra font-semibold tracking-[.22em] md:tracking-[.3em]">Next match | {turno(prossima)}</p>
            <h1 className="flex flex-col gap-2.5 md:gap-4">
              {[casa, ospite].map((s, i) => (
                <span key={s.id} className="entra flex items-center gap-3.5 md:gap-6" style={{ "--r": i + 1 } as React.CSSProperties}>
                  <Stemma squadra={s} size={48} className="md:!size-[84px]" />
                  <span className="squadra text-balance text-[clamp(26px,7.7vw,34px)] leading-none md:text-[64px] md:leading-[1.05]">{s.nome}</span>
                </span>
              ))}
            </h1>
            <p className="entra flex flex-col gap-1 uppercase md:gap-1.5" style={{ "--r": 3 } as React.CSSProperties}>
              <span className="text-[14px] font-semibold leading-snug tracking-[.08em] text-white md:text-[17px] md:tracking-[.1em]">
                {fmt.giornoLungo(prossima.data)} | {fmt.ora(prossima.data)}
              </span>
              <span className="text-[12px] font-normal leading-snug tracking-[.08em] text-white/85 md:text-[14px] md:tracking-[.12em]">
                {prossima.campo.nome}, {prossima.campo.citta}
              </span>
            </p>
            <div className="entra flex flex-col gap-5 md:gap-7" style={{ "--r": 4 } as React.CSSProperties}>
              <ContoAllaRovescia data={prossima.data} />
              <div className="flex gap-2 [text-shadow:none] min-[380px]:gap-2.5 md:gap-3">
                <a href={`/ics/${prossima.slug}`} className="flex h-12 items-center gap-2 whitespace-nowrap bg-oro px-3.5 text-[11px] font-bold uppercase tracking-[.1em] text-navy transition-colors hover:bg-[#ffd23d] min-[380px]:px-4 min-[380px]:tracking-[.14em] md:px-5">
                  <IconaCalendario />
                  Salva la data
                </a>
                <a href={mappa(prossima.campo.nome, prossima.campo.citta)} target="_blank" rel="noreferrer" className="flex h-12 items-center gap-2 whitespace-nowrap border border-white/60 px-3.5 text-[11px] font-bold uppercase tracking-[.1em] text-white transition-colors hover:border-white min-[380px]:px-4 min-[380px]:tracking-[.14em] md:bg-navy/30 md:px-5">
                  <IconaPin />
                  Come arrivare
                </a>
              </div>
            </div>
          </Contenitore>
        )}
        <a href="#calendario" aria-label="Scorri ai contenuti" className="freccia-giu absolute bottom-[calc(1.25rem+100lvh-100svh)] left-1/2 flex size-11 -translate-x-1/2 items-center justify-center text-white md:bottom-9">
          <svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 1v24M2 17l9 9 9-9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
        </a>
      </section>

      {/* Calendario */}
      <section id="calendario" aria-label="Calendario" className={`scroll-mt-4 ${SPAZIO_SEZIONE}`}>
        <Contenitore>
          <TitoloSezione titolo="Calendario" link="Tutte" linkLungo="Tutte le partite" href="/calendario" className="mb-8 md:mb-10" />
        </Contenitore>
        {/* Telefono: scorre di lato. PC: una riga con la prossima e gli ultimi due risultati */}
        <div className="scorrevole flex gap-3 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-3 md:gap-4 md:[&>*:nth-child(n+4)]:hidden">
          {perCalendario.slice(0, 6).map((p, i) => (
            <SchedaPartita key={p.slug} p={p} ordine={i} />
          ))}
        </div>
      </section>

      {/* Classifica */}
      <section aria-label="Classifica" className={`relative isolate ${SPAZIO_SEZIONE}`}>
        <Contenitore>
          <TitoloSezione titolo="Classifica" link="Completa" linkLungo="Classifica completa" href="/classifica" className="mb-3" />
          <p data-rivela className="didascalia mb-6 md:mb-10">{classifica.girone}, dopo la {classifica.dopoGiornata}ª giornata</p>
          <div data-rivela>
            <Classifica />
          </div>
        </Contenitore>
      </section>

      {/* Highlights dell'ultima partita con video */}
      {conVideo && highlights && (
        <section aria-label="Highlights" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Highlights" link="Scheda partita" href={`/partite/${conVideo.slug}`} className="mb-3" />
            <p data-rivela className="didascalia mb-6 md:mb-10">
              {squadra(conVideo.casa).breve}-{squadra(conVideo.ospite).breve} {conVideo.gol?.join("-")}, {fmt.giornoMese(conVideo.data)}
            </p>
            <div data-rivela className="md:max-w-[880px]">
              <VideoYouTube v={highlights} />
            </div>
          </Contenitore>
        </section>
      )}

      {/* La squadra: su foto a tutta larghezza, per cambiare ritmo rispetto alle altre sezioni */}
      {inEvidenza.length > 0 && (
      <section aria-label="La squadra" className="relative isolate mt-20 overflow-hidden py-20 md:mt-32 md:py-32">
        <Image src="/img/foto/club-squadra.jpg" alt="" fill quality={85} sizes="100vw" className="-z-20 object-cover object-[center_30%]" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#04123a_0%,rgb(4_18_58/.55)_22%,rgb(4_18_58/.35)_50%,rgb(4_18_58/.7)_80%,#04123a_100%)]" />
        <Contenitore>
          <TitoloSezione titolo="La squadra" link="Tutti" linkLungo="Tutta la rosa" href="/squadra" className="mb-8 md:mb-12" />
        </Contenitore>
        <div className="scorrevole flex gap-3 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-4 md:gap-4 md:[&>*:nth-child(n+5)]:hidden">
          {inEvidenza.map((g, i) => (
            <Link key={i} href="/squadra" data-rivela style={{ "--r": i } as React.CSSProperties} className="w-[200px] shrink-0 shadow-[0_20px_50px_rgb(2_11_38/.45)] md:w-auto">
              <CartaGiocatore g={g} />
            </Link>
          ))}
        </div>
      </section>
      )}

      {/* Dal campo: le foto dell'ultima partita */}
      {conFoto && foto.length >= 3 && (
        <section aria-label="Dal campo" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Dal campo" link="Tutte le foto" href="/foto" className="mb-8 md:mb-10" />
            <Link data-rivela href={`/partite/${conFoto.slug}#galleria`} className="grid auto-rows-[120px] grid-cols-2 gap-1.5 md:auto-rows-[220px] md:grid-cols-4 md:gap-3">
              {foto.slice(0, 4).map((f, i) => (
                <span key={f.src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "hidden md:col-span-2 md:block" : ""}`}>
                  {f.esterna ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i === 0 ? (f.srcGrande ?? f.src) : f.src} alt={f.alt} loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
                  ) : (
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  )}
                </span>
              ))}
            </Link>
            <p className="didascalia mt-4 flex justify-between gap-4">
              <span>
                {squadra(conFoto.casa).breve}-{squadra(conFoto.ospite).breve} {conFoto.gol?.join("-")}
              </span>
              {conFoto.fotografo && <span>Foto di {conFoto.fotografo}</span>}
            </p>
          </Contenitore>
        </section>
      )}

      {/* Ultimi post Instagram */}
      <Instagram />

      {/* Partner */}
      <section aria-label="Partner" className={`${SPAZIO_SEZIONE} pb-16 md:pb-28`}>
        <Contenitore>
          <TitoloSezione titolo="Partner" link="Tutti" linkLungo="Tutti i partner" href="/partner" className="mb-14 md:mb-20" />
        </Contenitore>
        <div data-rivela>
          <NastroPartner partner={partner} />
        </div>
      </section>
    </>
  );
}
