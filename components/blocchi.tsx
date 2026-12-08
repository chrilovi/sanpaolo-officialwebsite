import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { larghezzaCoppia } from "@/lib/titoli";
import { IconaSu } from "./icone";

/**
 * Colonna unica del sito: stessa larghezza massima e stessi margini laterali
 * dell'intestazione, così testi e blocchi partono tutti dalla stessa linea.
 */
export function Contenitore({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>;
}

/** Spaziatura verticale standard tra le sezioni */
export const SPAZIO_SEZIONE = "pt-16 md:pt-28";

/**
 * Il titolo dei post: due righe sfalsate, la prima a contorno e la seconda piena.
 * Il corpo si adatta alla larghezza disponibile (mai oltre --max).
 * Vanguard in versione demo non ha accenti né il 4: i testi che arrivano dai dati vanno passati da perTitolo().
 */
export function Titolo({
  righe,
  come: Tag = "h2",
  className = "",
  entra = false,
}: {
  righe: [string, string];
  come?: "h1" | "h2" | "p";
  className?: string;
  entra?: boolean;
}) {
  return (
    <Tag className={`titolo titolo-adatto ${entra ? "entra" : ""} ${className}`} style={{ "--em": larghezzaCoppia(righe) } as CSSProperties}>
      <span className="vuoto">{righe[0]}</span> <span className="pieno sfalsata">{righe[1]}</span>
    </Tag>
  );
}

/** Le due scritte piccole negli angoli in alto dei post: a sinistra la competizione, a destra la stagione */
export function Didascalie({ sinistra, destra, className = "" }: { sinistra: ReactNode; destra?: ReactNode; className?: string }) {
  return (
    <p className={`didascalia flex items-baseline justify-between gap-4 ${className}`}>
      <span>{sinistra}</span>
      {destra && <span className="text-right">{destra}</span>}
    </p>
  );
}

/** Testata delle pagine interne: didascalie negli angoli e titolo su due righe, come l'apertura di un post */
export function Testata({
  righe,
  sinistra = "ASD Atletico San Paolo",
  destra = "2026/2027",
  foto,
  posizione = "center 35%",
  children,
}: {
  righe: [string, string];
  sinistra?: ReactNode;
  destra?: ReactNode;
  /** foto di sfondo, "lavata" di blu come nei post */
  foto?: string;
  posizione?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`relative isolate ${foto ? "pb-10 md:pb-16" : "pb-8 md:pb-12"}`}>
      {foto && (
        <>
          <div aria-hidden="true" className="lavata -z-20">
            <Image src={foto} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: posizione }} />
          </div>
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_26_72/.55),transparent_30%,transparent_55%,#081a48)]" />
        </>
      )}
      <Contenitore className={`flex flex-col ${foto ? "gap-24 pt-24 md:gap-40 md:pt-32" : "gap-9 pt-24 md:gap-14 md:pt-32"}`}>
        <Didascalie sinistra={sinistra} destra={destra} />
        <div className="flex flex-col gap-5 md:gap-7">
          <Titolo come="h1" righe={righe} entra className="[--max:5rem] md:[--max:9rem]" />
          {children}
        </div>
      </Contenitore>
    </section>
  );
}

/** Titolo di sezione: Vanguard pieno su una riga, con il link a destra */
export function TitoloSezione({ titolo, link, href, className = "" }: { titolo: string; link?: string; href?: string; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-4 ${className}`}>
      <h2 className="titolo text-[44px] md:text-[68px]">
        <span className="pieno">{titolo}</span>
      </h2>
      {link && href && (
        <LinkFreccia href={href} className="-mb-2 shrink-0 md:-mb-1">
          {link}
        </LinkFreccia>
      )}
    </div>
  );
}

/** Link con la freccia gialla dei post; i link esterni si aprono in una nuova scheda */
export function LinkFreccia({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const contenuto = (
    <>
      <IconaSu />
      <span>{children}</span>
    </>
  );
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`link-freccia ${className}`}>
        {contenuto}
      </a>
    );
  }
  // i file .ics non sono pagine: niente navigazione "interna"
  if (href.startsWith("/ics/")) {
    return (
      <a href={href} className={`link-freccia ${className}`}>
        {contenuto}
      </a>
    );
  }
  return (
    <Link href={href} className={`link-freccia ${className}`}>
      {contenuto}
    </Link>
  );
}
