import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Colonna unica del sito: stessa larghezza massima e stessi margini laterali
 * della navbar, così testi e blocchi partono tutti dalla stessa linea.
 */
export function Contenitore({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;
}

/** Spaziatura verticale standard tra le sezioni */
export const SPAZIO_SEZIONE = "pt-20 md:pt-32";

/** Testata delle pagine interne: foto, velo blu e titolo in Vanguard */
export function Banner({ foto, occhiello, titolo, children }: { foto: string; occhiello: string; titolo: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate flex h-[380px] flex-col justify-end md:h-[520px]">
      <Image src={foto} alt="" fill priority quality={85} sizes="100vw" className="-z-20 object-cover object-[center_35%]" />
      <span aria-hidden="true" className="velo absolute inset-0 -z-10" />
      {/* leggera ombra dietro al titolo, in basso */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(4_18_58/.5),rgb(4_18_58/.35)_45%,transparent_70%)]" />
      <Contenitore className="ombra-testo flex flex-col gap-4 pb-10 md:gap-6 md:pb-16">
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

/** Sottotitolo delle testate: Montserrat Light */
export function Sottotitolo({ children }: { children: ReactNode }) {
  return <p className="max-w-[560px] text-[13px] font-light leading-relaxed tracking-[.12em] text-white/90 uppercase md:text-[15px]">{children}</p>;
}

/** Titolo di sezione con link testuale a destra */
export function TitoloSezione({ titolo, link, href, className = "" }: { titolo: ReactNode; link?: string; href?: string; className?: string }) {
  return (
    <div data-rivela className={`flex items-end justify-between gap-3 ${className}`}>
      <h2 className="titolo sfumato text-[46px] md:text-[72px]">{titolo}</h2>
      {link && href && (
        <Link href={href} className="link-oro pb-1.5 md:text-xs">
          {link} →
        </Link>
      )}
    </div>
  );
}
