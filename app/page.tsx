import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Contenitore, Didascalie, LinkFreccia, SPAZIO_SEZIONE, Titolo, TitoloSezione } from "@/components/blocchi";
import { Biglietto } from "@/components/Biglietto";
import { Classifica } from "@/components/Classifica";
import { CartaGiocatore } from "@/components/Giocatore";
import { Instagram } from "@/components/Instagram";
import { GrigliaPartner, Nastro } from "@/components/Partner";
import { ElencoPartite, RigaPartita } from "@/components/partite";
import { TraQuanto } from "@/components/TraQuanto";
import { VideoYouTube } from "@/components/VideoYouTube";
import { IconaSu } from "@/components/icone";
import { galleriaPartita, heroPartita } from "@/lib/drive";
import { classifica, daGiocare, fmt, giocate, inCasa, mappa, partner, perTitolo, prossima, prossimaInCasa, rosa, squadra, ultimaConFoto, type Foto, type Partita } from "@/lib/dati";
import { traQuanto } from "@/lib/tempo";

// "Tra N giorni" e le foto di Drive si aggiornano da soli
export const revalidate = 3600;

/** Il titolo della hero dice dove si gioca: "SI GIOCA / IN CASA" oppure "SI VA A / SORTINO" */
function titoloProssima(p: Partita): [string, string] {
  if (inCasa(p)) return ["Si gioca", "in casa"];
  const citta = perTitolo(p.campo.citta);
  return citta && citta.length <= 11 ? ["Si va a", citta] : ["Si gioca", "fuori casa"];
}

export default async function Home() {
  // Dal campo: tre foto dell'ultima partita con foto. Prima quelle scelte a mano (heroFoto / driveHero),
  // altrimenti tre prese a distanza nella galleria; se Drive non risponde, l'ultima partita con foto salvate nel sito
  let conFoto = ultimaConFoto;
  let galleria = conFoto ? await galleriaPartita(conFoto) : { foto: [] as Foto[] };
  if (galleria.foto.length < 3) {
    conFoto = giocate.slice().reverse().find((p) => (p.galleria?.length ?? 0) >= 3) ?? null;
    galleria = { foto: conFoto?.galleria ?? [] };
  }
  const scelte = conFoto ? await heroPartita(conFoto) : [];
  const passo = galleria.foto.length > 6 ? Math.floor(galleria.foto.length / 3) : 1;
  const foto: Foto[] =
    scelte.length >= 3
      ? scelte.slice(0, 3).map((src, i) => ({ src: src.replace(/=w\d+$/, "=w1200"), srcGrande: src.replace(/=w\d+$/, "=w1600"), alt: `Foto ${i + 1} della partita`, esterna: src.startsWith("https://") }))
      : [0, 1, 2].map((i) => galleria.foto[i * passo]).filter(Boolean);

  // Highlights dell'ultima partita che ha un video
  const conVideo = giocate.slice().reverse().find((p) => p.video?.some((v) => v.tipo !== "intervista")) ?? null;
  const highlights = conVideo?.video?.find((v) => v.tipo !== "intervista");

  const conRitratto = rosa.giocatori.filter((g) => g.foto && g.numero !== null).sort((a, b) => a.numero! - b.numero!);
  const ultimi = giocate.slice(-3).reverse();
  const prossime = daGiocare.slice(0, 3);

  const { props: { srcSet: sfondoPc } } = getImageProps({ src: "/img/foto/scata-tribuna.jpg", alt: "", width: 2000, height: 1333, sizes: "100vw" });
  const { props: sfondoTelefono } = getImageProps({ src: "/img/foto/scata-tribuna-v.jpg", alt: "", width: 1400, height: 2100, sizes: "100vw", loading: "eager" });

  return (
    <>
      {/* Hero: la prossima partita, sulla tribuna dello Scatà */}
      <section aria-label="Prossima partita" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="lavata -z-20">
          {/* una foto verticale per il telefono e una orizzontale per il PC: il browser scarica solo la sua */}
          <picture>
            <source media="(min-width: 768px)" srcSet={sfondoPc} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img {...sfondoTelefono} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[center_42%]" />
          </picture>
        </div>
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_26_72/.5),transparent_22%,transparent_42%,rgb(8_26_72/.85)_72%,#081a48_94%)] md:bg-[linear-gradient(180deg,rgb(8_26_72/.72),rgb(8_26_72/.45)_30%,rgb(8_26_72/.8)_66%,#081a48_92%)]" />
        {prossima ? (
          <Contenitore className="flex flex-col gap-8 pb-4 pt-24 md:gap-14 md:pb-10 md:pt-36">
            <Didascalie
              sinistra={prossima.competizione ? `${prossima.competizione}${prossima.fase ? ` | ${prossima.fase}` : ""}` : `Terza Categoria | ${prossima.giornata}ª giornata`}
              destra={<TraQuanto data={prossima.data} iniziale={traQuanto(prossima.data)} />}
            />
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,560px)] md:items-end md:gap-14 lg:gap-20">
              <div className="flex flex-col gap-8 md:gap-12 md:pb-3">
                <h1 className="sr-only">ASD Atletico San Paolo</h1>
                <Titolo come="p" righe={titoloProssima(prossima)} entra className="[--max:5rem] md:[--spazio:42vw] md:[--max:9.5rem]" />
                <div className="hidden gap-3 md:flex">
                  <Azioni p={prossima} />
                </div>
              </div>
              <Biglietto p={prossima} className="md:[--matrice:5.25rem]" />
              <div className="grid grid-cols-2 gap-2.5 md:hidden">
                <Azioni p={prossima} />
              </div>
            </div>
          </Contenitore>
        ) : (
          <Contenitore className="flex flex-col gap-8 pb-10 pt-24 md:pt-36">
            <Didascalie sinistra="ASD Atletico San Paolo" destra="Solarino" />
            <Titolo come="h1" righe={["Ci vediamo", "al campo"]} entra className="[--max:5rem] md:[--max:9.5rem]" />
            <p className="max-w-[46ch]">La stagione è finita. Il calendario della prossima arriva qui appena esce.</p>
          </Contenitore>
        )}
      </section>

      {/* Calendario: le prossime e gli ultimi risultati */}
      <section aria-label="Calendario" className={SPAZIO_SEZIONE}>
        <Contenitore>
          <TitoloSezione titolo="Calendario" link="Tutte le partite" href="/calendario" className="mb-7 md:mb-10" />
          <div className="grid gap-9 md:grid-cols-2 md:gap-8">
            {prossime.length > 0 && (
              <div>
                <h3 className="gruppo mb-3.5">Prossime partite</h3>
                <ElencoPartite partite={prossime} />
              </div>
            )}
            {ultimi.length > 0 && (
              <div>
                <h3 className="gruppo mb-3.5">Ultimi risultati</h3>
                <ElencoPartite partite={ultimi} />
              </div>
            )}
          </div>
        </Contenitore>
      </section>

      {/* Classifica */}
      <section aria-label="Classifica" className={SPAZIO_SEZIONE}>
        <Contenitore className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div className="mb-7 flex flex-col gap-2 md:mb-0">
            <TitoloSezione titolo="Classifica" />
            <p className="didascalia">
              {classifica.girone} | Dopo la {classifica.dopoGiornata}ª giornata
            </p>
            <LinkFreccia href="/classifica" className="mt-3 hidden md:inline-flex">
              Classifica completa
            </LinkFreccia>
          </div>
          <div>
            <Classifica limite={5} />
            <LinkFreccia href="/classifica" className="mt-4 md:hidden">
              Classifica completa
            </LinkFreccia>
          </div>
        </Contenitore>
      </section>

      {/* I tifosi: la foto è a colori, per stacco con il resto */}
      <section aria-label="I tifosi" className={`${SPAZIO_SEZIONE}`}>
        <div className="relative isolate mx-auto max-w-[1200px] md:px-8">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[16/8] md:rounded-lg">
            <Image src="/img/foto/tifosi-applauso.jpg" alt="Un giocatore del San Paolo applaude i tifosi dietro lo striscione Ultras San Paolo" fill sizes="(min-width: 1200px) 1136px, 100vw" className="object-cover object-[52%_center]" />
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_14_44/.1)_35%,rgb(4_14_44/.92))]" />
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 md:px-10 md:pb-9">
              <p>
                <span className="titolo block text-[clamp(46px,14.5vw,60px)] md:text-[104px]">
                  <span className="pieno">Siete stati</span>
                </span>
                <span className="squadra block pl-[1.3em] text-[clamp(27px,8.4vw,36px)] normal-case leading-none md:text-[60px]">uno spettacolo</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-5 px-5 pt-6 md:grid md:grid-cols-2 md:items-start md:gap-14 md:px-0 md:pt-8">
            <p className="max-w-[44ch] md:text-[17px]">In casa e in trasferta, dal primo all’ultimo minuto: il dodicesimo uomo siete voi. Vi aspettiamo allo Scatà.</p>
            {prossimaInCasa && (
              <div>
                <h3 className="gruppo mb-3.5">La prossima in casa</h3>
                <RigaPartita p={prossimaInCasa} dettagli />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* La rosa */}
      {conRitratto.length > 0 && (
        <section aria-label="La rosa" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="La rosa" link="Tutta la squadra" href="/squadra" className="mb-7 md:mb-10" />
          </Contenitore>
          <div className="scorrevole mx-auto flex max-w-[1200px] gap-2.5 md:gap-3 md:px-8 md:[scroll-padding-inline:2rem]">
            {conRitratto.map((g) => (
              <Link key={`${g.numero}-${g.cognome}`} href="/squadra" aria-label={`${g.nome ?? ""} ${g.cognome}, numero ${g.numero}`} className="w-[44vw] max-w-[200px] shrink-0 md:w-[200px]">
                <CartaGiocatore g={g} />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Highlights dell'ultima partita con video */}
      {conVideo && highlights && (
        <section aria-label="Highlights" className={SPAZIO_SEZIONE}>
          <Contenitore className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
            <div className="mb-7 flex flex-col gap-2 md:mb-0">
              <TitoloSezione titolo="Highlights" />
              <p className="didascalia">
                {squadra(conVideo.casa).breve} {conVideo.gol?.join("-")} {squadra(conVideo.ospite).breve} | {fmt.breve(conVideo.data)}
              </p>
              <LinkFreccia href={`/partite/${conVideo.slug}`} className="mt-1 md:mt-3">
                La scheda della partita
              </LinkFreccia>
            </div>
            <VideoYouTube v={highlights} />
          </Contenitore>
        </section>
      )}

      {/* Dal campo: le foto dell'ultima partita */}
      {conFoto && foto.length >= 3 && (
        <section aria-label="Foto" className={SPAZIO_SEZIONE}>
          <Contenitore>
            <TitoloSezione titolo="Dal campo" link="Tutte le foto" href="/foto" className="mb-7 md:mb-10" />
            <Link href={`/partite/${conFoto.slug}#galleria`} aria-label={`Le foto di ${squadra(conFoto.casa).nome} - ${squadra(conFoto.ospite).nome}`} className="grid grid-cols-2 gap-1.5 md:grid-cols-4 md:gap-2.5">
              {foto.map((f, i) => (
                <span key={f.src} className={`relative overflow-hidden rounded-md bg-blu ${i === 0 ? "col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto" : "aspect-[4/3] md:col-span-2 md:aspect-[2/1]"}`}>
                  {f.esterna ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i === 0 ? (f.srcGrande ?? f.src) : f.src} alt={f.alt} loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
                  ) : (
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  )}
                </span>
              ))}
            </Link>
            <p className="didascalia mt-3.5 flex justify-between gap-4">
              <span>
                {squadra(conFoto.casa).breve} {conFoto.gol?.join("-")} {squadra(conFoto.ospite).breve} | {fmt.breve(conFoto.data)}
              </span>
              {conFoto.fotografo && <span>Foto di {conFoto.fotografo}</span>}
            </p>
          </Contenitore>
        </section>
      )}

      {/* Ultimi post Instagram: la sezione compare solo quando il feed è collegato */}
      <Instagram />

      {/* Partner: il giallo pieno del post degli sponsor */}
      <section aria-label="Partner" className="su-giallo mt-16 bg-oro pb-12 pt-9 text-blu md:mt-28 md:pb-20 md:pt-14">
        <h2 className="sr-only">I nostri partner</h2>
        <Nastro />
        <Contenitore className="mt-8 flex flex-col gap-6 md:mt-12 md:gap-9">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1">
            <p className="max-w-[40ch] font-medium md:text-[18px]">Le attività che credono nel San Paolo e lo portano in campo ogni settimana.</p>
            <LinkFreccia href="/partner">Tutti i partner</LinkFreccia>
          </div>
          <GrigliaPartner partner={partner} />
        </Contenitore>
      </section>
    </>
  );
}

/** Le due azioni sulla prossima partita */
function Azioni({ p }: { p: Partita }) {
  return (
    <>
      <a href={`/ics/${p.slug}`} className="bottone">
        <IconaSu size={12} />
        Salva la data
      </a>
      <a href={mappa(p.campo.nome, p.campo.citta)} target="_blank" rel="noreferrer" className="bottone bottone-vuoto">
        <IconaSu size={12} className="text-oro" />
        Come arrivare
      </a>
    </>
  );
}
