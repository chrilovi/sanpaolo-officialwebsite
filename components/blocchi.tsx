import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FrecciaGiu } from "@/components/FrecciaGiu";

/**
 * Colonna unica del sito: stessa larghezza massima e stessi margini laterali
 * della navbar, così testi e blocchi partono tutti dalla stessa linea.
 */
export function Contenitore({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;
}

/** Spaziatura verticale standard tra le sezioni */
export const SPAZIO_SEZIONE = "pt-28 md:pt-40";

/** Testata delle pagine interne a tutto schermo, come la hero della home: foto, velo blu, titolo in Vanguard e freccia per scorrere.
 *  Da telefono la foto sta nella parte alta e sfuma nel blu: il titolo giallo sta sul blu e non sulle maglie gialle */
export function Banner({ foto, occhiello, titolo, avanti, children }: { foto: string; occhiello: string; titolo: ReactNode; avanti: string; children?: ReactNode }) {
  return (
    <section className="relative isolate flex h-[100lvh] min-h-[560px] flex-col justify-end">
      <div aria-hidden="true" className="sfuma-giu absolute inset-0 -z-10 bg-navy">
        <div className="absolute inset-x-0 top-0 h-[75%] md:h-full">
          <Image src={foto} alt="" fill priority quality={85} sizes="100vw" className="object-cover object-[center_35%]" />
        </div>
        <span className="velo-testata absolute inset-0" />
      </div>
      <Contenitore className="ombra-testo flex flex-col gap-3.5 pb-[calc(4.5rem+100lvh-100svh)] md:gap-6 md:pb-24">
        <p className="occhiello entra font-semibold">{occhiello}</p>
        <h1 className="titolo sfumato entra text-[58px] md:text-[104px]" style={{ "--r": 1 } as React.CSSProperties}>
          {titolo}
        </h1>
        {children && (
          <div className="entra" style={{ "--r": 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </Contenitore>
      <FrecciaGiu href={avanti} className="absolute bottom-[calc(0.25rem+100lvh-100svh)] left-1/2 -translate-x-1/2 md:bottom-6" />
    </section>
  );
}

/** Testata semplice, senza foto: per le pagine di dati (calendario, classifica) si va dritti al contenuto */
export function Testata({ occhiello, titolo, children }: { occhiello: string; titolo: ReactNode; children?: ReactNode }) {
  return (
    <Contenitore className="flex flex-col gap-4 pb-10 pt-28 md:gap-6 md:pb-14 md:pt-40">
      <p className="occhiello entra">{occhiello}</p>
      <h1 className="titolo sfumato entra text-[58px] md:text-[104px]" style={{ "--r": 1 } as React.CSSProperties}>
        {titolo}
      </h1>
      {children && (
        <div className="entra" style={{ "--r": 2 } as React.CSSProperties}>
          {children}
        </div>
      )}
    </Contenitore>
  );
}

/** Sottotitolo delle testate: una frase in minuscolo, come le didascalie dei post */
export function Sottotitolo({ children }: { children: ReactNode }) {
  return <p className="max-w-[560px] text-[15px] font-normal leading-normal text-white/90 md:text-lg">{children}</p>;
}

/** Titolo di sezione con link testuale a destra.
 *  Da telefono accanto al titolo c'è posto per una o due parole (link); su PC il link dice per intero dove porta (linkLungo) */
export function TitoloSezione({ titolo, link, linkLungo, href, className = "" }: { titolo: ReactNode; link?: string; linkLungo?: string; href?: string; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-3 ${className}`}>
      <h2 className="titolo sfumato text-[46px] md:text-[72px]">{titolo}</h2>
      {link && href && (
        <Link href={href} aria-label={linkLungo ?? link} className="link-oro pb-1.5 md:text-[13px]">
          <span className={linkLungo ? "md:hidden" : ""}>{link}</span>
          {linkLungo && <span className="hidden md:inline">{linkLungo}</span>} →
        </Link>
      )}
    </div>
  );
}
