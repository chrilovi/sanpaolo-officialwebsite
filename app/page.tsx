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
import { CarosselloHighlights } from "@/components/CarosselloHighlights";
import { Fila } from "@/components/Fila";
import { FrecciaGiu } from "@/components/FrecciaGiu";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { FOTO_HERO, FUOCO_HERO, RUOLI, classifica, fmt, giocate, partner, perCalendario, prossima, rosa, squadra, turno, ultimaConFoto } from "@/lib/dati";


export default async function Home() {
  const casa = prossima ? squadra(prossima.casa) : null;
  const ospite = prossima ? squadra(prossima.ospite) : null;
  // La squadra in home: tutta la rosa in ordine di ruolo (portieri, difensori, centrocampisti, attaccanti), poi di numero
  const inEvidenza = RUOLI.flatMap((r) =>
    rosa.giocatori
      .filter((g) => g.ruolo === r.id)
      .sort((a, b) => (a.numero ?? 999) - (b.numero ?? 999))
      .map((g, i) => ({ g, ruolo: i === 0 ? r.titolo : null })),
  );
  // Dal campo: quattro foto dell'ultima partita con foto, prese a distanza (inizio, metà, fine)
  // se Drive non risponde, si ripiega sulla partita più recente con foto salvate nel sito
  let conFoto = ultimaConFoto;
  let tutte = conFoto ? (await galleriaPartita(conFoto)).foto : [];
  if (tutte.length < 3) {
    conFoto = giocate.slice().reverse().find((p) => (p.galleria?.length ?? 0) >= 3) ?? null;
    tutte = conFoto?.galleria ?? [];
  }
  // Highlights di tutte le partite che ne hanno, dalla più recente. Copertina: quella scelta nel video,
  // altrimenti la prima foto della partita, altrimenti una delle foto della home
  const highlights = await Promise.all(
    giocate
      .slice()
      .reverse()
      .flatMap((p) => (p.video ?? []).filter((v) => v.tipo !== "intervista").map((v) => ({ p, v })))
      .map(async ({ p, v }, i) => {
        const fotoPartita = v.copertina ? [] : await heroPartita(p, (await galleriaPartita(p)).copertina);
        return {
          slug: p.slug,
          video: v,
          copertina: v.copertina ?? fotoPartita[0] ?? FOTO_HERO[(i + 1) % FOTO_HERO.length],
          casa: squadra(p.casa),
          ospite: squadra(p.ospite),
          gol: p.gol ?? [0, 0],
          quando: `${turno(p)} | ${fmt.giornoMese(p.data)}`,
        };
      }),
  );
  const passo = tutte.length > 8 ? Math.floor(tutte.length / 4) : 1;
  const foto = [0, 1, 2, 3].map((i) => tutte[i * passo]).filter(Boolean);

  return (
    <>
      {/* Hero a tutto schermo: prossima partita su foto che si alternano.
          Da telefono la foto occupa la parte alta e sfuma nel blu: i soggetti restano sopra i testi, che stanno sul blu e non sulle maglie */}
      <section aria-label="Prossima partita" className="relative isolate flex h-[100lvh] min-h-[560px] flex-col justify-end">
        <div aria-hidden="true" className="sfuma-giu absolute inset-0 -z-10 bg-navy">
          <div className="absolute inset-x-0 top-0 h-[75%] overflow-hidden md:h-full">
            {FOTO_HERO.map((src, i) => (
              <div key={src} className="diapositiva absolute inset-0" style={{ animationDelay: `${i * 6}s` }}>
                <Image src={src} alt="" fill priority={i === 0} quality={85} sizes="(min-width: 768px) 100vw, 150vw" className="object-cover object-[var(--fuoco)] md:object-[center_35%]" style={{ "--fuoco": FUOCO_HERO[src] ?? "center" } as React.CSSProperties} />
              </div>
            ))}
          </div>
          <span className="velo-hero absolute inset-0" />
        </div>
        {prossima && casa && ospite && (
          <Contenitore className="ombra-testo flex flex-col gap-4 pb-[calc(4.5rem+100lvh-100svh)] md:gap-7 md:pb-32">
            {/* Chi gioca, quanto manca, dove. Tre stili: Zolina per le squadre, numeri oro per il conto alla rovescia,
                testo normale per il resto */}
            <p className="occhiello entra font-semibold tracking-[.22em] md:tracking-[.3em]">Next match</p>
            <h1 className="entra flex items-center gap-2.5 min-[380px]:gap-3 md:gap-5" style={{ "--r": 1 } as React.CSSProperties}>
              <Stemma squadra={casa} size={38} className="max-[379px]:!size-[30px] md:!size-[64px]" />
              <span className="squadra flex items-baseline gap-x-2 whitespace-nowrap text-[clamp(16px,5.4vw,24px)] leading-tight min-[380px]:gap-x-2.5 md:gap-x-4 md:text-[46px]">
                <span>{casa.breve}</span>
                <span aria-hidden="true" className="text-white/50">–</span>
                <span className="sr-only">contro</span>
                <span>{ospite.breve}</span>
              </span>
              <Stemma squadra={ospite} size={38} className="max-[379px]:!size-[30px] md:!size-[64px]" />
            </h1>
            <div className="entra mt-1 md:mt-0" style={{ "--r": 2 } as React.CSSProperties}>
              <ContoAllaRovescia data={prossima.data} />
            </div>
            <p className="entra flex flex-col gap-0.5 text-[15px] leading-snug text-white/90 md:text-[17px]" style={{ "--r": 3 } as React.CSSProperties}>
              <span className="font-medium text-white">
                {fmt.giornoFrase(prossima.data)}, ore {fmt.ora(prossima.data)}
              </span>
              <span>
                {prossima.campo.nome}, {prossima.campo.citta} <span className="whitespace-nowrap">· {turno(prossima)}</span>
              </span>
            </p>
          </Contenitore>
        )}
        <FrecciaGiu href="#calendario" className="absolute bottom-[calc(0.25rem+100lvh-100svh)] left-1/2 -translate-x-1/2 md:bottom-6" />
      </section>

      {/* Calendario */}
      {/* la hero lascia già spazio sotto il conto alla rovescia: qui ne serve meno, così la distanza è uguale alle altre sezioni */}
      <section id="calendario" aria-label="Calendario" className="scroll-mt-4 pt-10 md:pt-20">
        <Contenitore>
          <TitoloSezione titolo="Calendario" link="Tutte" linkLungo="Tutte le partite" href="/calendario" className="mb-8 md:mb-10" />
        </Contenitore>
        {/* Telefono: scorre di lato. PC: una riga con la prossima e gli ultimi due risultati */}
        <div className="scorrevole flex gap-3 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-3 md:gap-4 md:[&>*:nth-child(n+4)]:hidden">
          {perCalendario.slice(0, 6).map((p) => (
            <SchedaPartita key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Classifica */}
      <section aria-label="Classifica" className={`relative isolate ${SPAZIO_SEZIONE}`}>
        <Contenitore>
          <TitoloSezione titolo="Classifica" link="Completa" linkLungo="Classifica completa" href="/classifica" className="mb-3" />
          <p className="didascalia mb-6 md:mb-10">{classifica.girone}, dopo la {classifica.dopoGiornata}ª giornata</p>
          <Classifica />
        </Contenitore>
      </section>

      {/* Highlights di tutte le partite: scorrono di lato */}
      {highlights.length > 0 && (
        <section aria-label="Highlights" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Highlights" className="mb-8 md:mb-10" />
          </Contenitore>
          <CarosselloHighlights video={highlights} />
        </section>
      )}

      {/* La squadra: su foto a tutta larghezza, per cambiare ritmo rispetto alle altre sezioni */}
      {inEvidenza.length > 0 && (
      <section aria-label="La squadra" className="relative isolate mt-28 overflow-hidden py-24 md:mt-40 md:py-36">
        <div aria-hidden="true" className="sfuma-su-giu absolute inset-0 -z-10">
          <Image src="/img/foto/club-squadra.jpg" alt="" fill quality={85} sizes="100vw" className="object-cover object-[center_30%]" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_18_58/.8)_0%,rgb(4_18_58/.55)_22%,rgb(4_18_58/.35)_50%,rgb(4_18_58/.7)_80%,rgb(4_18_58/.85)_100%)]" />
        </div>
        <Contenitore>
          <TitoloSezione titolo="La squadra" link="Tutti" linkLungo="Tutta la rosa" href="/squadra" className="mb-8 md:mb-12" />
        </Contenitore>
        <Fila etichetta="La rosa" className="gap-3 md:gap-4">
          {inEvidenza.map(({ g, ruolo }, i) => (
            <div key={i} className={`flex w-[200px] flex-col gap-3 md:w-[260px] ${ruolo && i > 0 ? "ml-4 md:ml-6" : ""}`}>
              {/* il nome del ruolo sopra il primo giocatore di ogni reparto */}
              <span className={`etichetta h-4 ${ruolo ? "!text-oro" : ""}`}>{ruolo ?? ""}</span>
              <Link href="/squadra" className="shadow-[0_20px_50px_rgb(2_11_38/.45)]">
                <CartaGiocatore g={g} />
              </Link>
            </div>
          ))}
        </Fila>
      </section>
      )}

      {/* Dal campo: le foto dell'ultima partita */}
      {conFoto && foto.length >= 3 && (
        <section aria-label="Dal campo" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Dal campo" link="Tutte le foto" href="/foto" className="mb-8 md:mb-10" />
            <Link href={`/partite/${conFoto.slug}#galleria`} className="grid auto-rows-[120px] grid-cols-2 gap-1.5 md:auto-rows-[220px] md:grid-cols-4 md:gap-3">
              {foto.slice(0, 4).map((f, i) => (
                <span key={f.src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "hidden md:col-span-2 md:block" : ""}`}>
                  {f.esterna ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i === 0 ? (f.srcGrande ?? f.src) : f.src} alt={f.alt} loading="lazy" referrerPolicy="no-referrer" className="assesta absolute inset-0 size-full object-cover" />
                  ) : (
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="assesta object-cover" />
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
      <section aria-label="Partner" className={`${SPAZIO_SEZIONE} pb-24 md:pb-36`}>
        <Contenitore>
          <TitoloSezione titolo="Partner" link="Tutti" linkLungo="Tutti i partner" href="/partner" className="mb-14 md:mb-20" />
        </Contenitore>
        <NastroPartner partner={partner} />
      </section>
    </>
  );
}
