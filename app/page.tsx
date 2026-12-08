import Image from "next/image";
import Link from "next/link";
import { Contenitore, SPAZIO_SEZIONE, TitoloSezione } from "@/components/blocchi";
import { Classifica } from "@/components/Classifica";
import { CartaGiocatore } from "@/components/Giocatore";
import { Instagram } from "@/components/Instagram";
import { NastroPartner } from "@/components/Partner";
import { SchedaPartita } from "@/components/partite";
import { Stemma } from "@/components/Stemma";
import { CarosselloHighlights } from "@/components/CarosselloHighlights";
import { Fila } from "@/components/Fila";
import { FrecciaGiu } from "@/components/FrecciaGiu";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { FOTO_HERO, FUOCO_HERO, RUOLI, classifica, fmt, giocate, partner, perCalendario, prossima, rosa, squadra, turno, } from "@/lib/dati";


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
  // Dal campo: scatti misti da tutte le partite con foto, dalle più recenti. Per ogni partita si usano le foto
  // scelte per la hero (quelle del post Instagram), prendendone una a turno da ogni partita
  const conFotoTutte = giocate.slice().reverse().filter((p) => p.drive || p.galleria?.length || p.hero?.length);
  const perPartita = await Promise.all(
    conFotoTutte.map(async (p) => ({ p, foto: (await heroPartita(p, (await galleriaPartita(p)).copertina)).map((u) => u.replace(/=w2400$/, "=w1200")) })),
  );
  const scatti: { src: string; p: (typeof giocate)[number] }[] = [];
  for (let giro = 0; scatti.length < 5 && perPartita.some((x) => x.foto[giro]); giro++)
    for (const x of perPartita) if (x.foto[giro] && scatti.length < 5) scatti.push({ src: x.foto[giro], p: x.p });
  const fotografi = [...new Set(conFotoTutte.map((p) => p.fotografo).filter(Boolean))];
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
          <Contenitore className="ombra-testo flex flex-col gap-4 pb-[calc(4.5rem+100lvh-100svh)] md:gap-7 md:pb-24">
            <p className="occhiello entra font-semibold">Next match | {turno(prossima)}</p>
            <h1 className="flex flex-col gap-2.5 md:gap-4">
              {[casa, ospite].map((s, i) => (
                <span key={s.id} className="entra flex items-center gap-3.5 md:gap-6" style={{ "--r": i + 1 } as React.CSSProperties}>
                  <Stemma squadra={s} size={48} className="md:!size-[84px]" />
                  <span className="squadra text-balance text-[clamp(26px,7.7vw,34px)] leading-none md:text-[64px] md:leading-[1.05]">{s.nome}</span>
                </span>
              ))}
            </h1>
            <p className="entra flex flex-col gap-1 uppercase md:gap-1.5" style={{ "--r": 3 } as React.CSSProperties}>
              <span className="text-[14px] font-semibold leading-snug text-white md:text-[17px]">
                {fmt.giornoLungo(prossima.data)} | {fmt.ora(prossima.data)}
              </span>
              <span className="text-[12px] font-normal leading-snug text-white/85 md:text-[14px]">
                {prossima.campo.nome}, {prossima.campo.citta}
              </span>
            </p>
          </Contenitore>
        )}
        <FrecciaGiu href="#calendario" className="absolute bottom-[calc(0.25rem+100lvh-100svh)] left-1/2 -translate-x-1/2 md:bottom-6" />
      </section>

      {/* Calendario */}
      <section id="calendario" aria-label="Calendario" className="scroll-mt-4 pt-10 md:pt-14">
        <Contenitore>
          <TitoloSezione titolo="Calendario" link="Tutte" linkLungo="Tutte le partite" href="/calendario" className="mb-8 md:mb-10" />
        </Contenitore>
        {/* Telefono: scorre di lato. PC: una riga con la prossima e gli ultimi due risultati */}
        <div className="scorrevole flex gap-3 md:mx-auto md:grid md:max-w-[1240px] md:grid-cols-3 md:gap-4 md:[&>*:nth-child(n+4)]:hidden">
          {perCalendario.slice(0, 6).map((p) => (
            <SchedaPartita key={p.slug} p={p} conto />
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

      {/* Dal campo: scatti misti delle partite, la CTA porta alla pagina Foto */}
      {scatti.length >= 3 && (
        <section aria-label="Dal campo" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Dal campo" className="mb-3" />
            <p className="didascalia mb-6 max-w-[560px] md:mb-10">
              Gol, abbracci e spogliatoio: la stagione del San Paolo partita dopo partita{fotografi.length ? `, negli scatti di ${fotografi.join(" e ")}` : ""}.
            </p>
            <div className="grid auto-rows-[120px] grid-cols-2 gap-1.5 md:auto-rows-[210px] md:grid-cols-4 md:gap-3">
              {scatti.map(({ src, p }, i) => (
                <Link
                  key={src}
                  href={`/partite/${p.slug}#galleria`}
                  className={`group relative overflow-hidden bg-carta ${i === 0 ? "col-span-2 row-span-2" : ""}`}
                >
                  {src.startsWith("https://") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={`${squadra(p.casa).nome}-${squadra(p.ospite).nome}`} loading="lazy" referrerPolicy="no-referrer" className="assesta absolute inset-0 size-full object-cover" />
                  ) : (
                    <Image src={src} alt={`${squadra(p.casa).nome}-${squadra(p.ospite).nome}`} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="assesta object-cover" />
                  )}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-3 pb-2.5 pt-8 text-[12px] text-white/90 md:px-4 md:pb-3 md:text-[13px]">
                    {squadra(p.casa).breve}–{squadra(p.ospite).breve} {p.gol?.join("-")}
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 md:mt-8">
              <Link href="/foto" className="inline-flex h-12 items-center gap-2 border border-oro px-5 text-[12px] font-bold uppercase text-oro transition-colors hover:bg-oro hover:text-navy">
                Vai a tutte le foto →
              </Link>
            </div>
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
