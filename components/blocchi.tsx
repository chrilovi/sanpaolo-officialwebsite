import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Testata delle pagine interne: foto, velo blu e titolo in Vanguard */
export function Banner({ foto, occhiello, titolo, children }: { foto: string; occhiello: string; titolo: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate flex h-[340px] flex-col justify-end gap-3.5 px-5 pb-8 md:h-[460px] md:px-8 md:pb-14">
      <Image src={foto} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_30%]" />
      <span aria-hidden="true" className="velo absolute inset-0 -z-10" />
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3.5 md:gap-5">
        <p className="occhiello">{occhiello}</p>
        <h1 className="titolo sfumato text-[58px] md:text-[96px]">{titolo}</h1>
        {children}
      </div>
    </section>
  );
}

/** Titolo di sezione con link testuale a destra */
export function TitoloSezione({ titolo, link, href, className = "" }: { titolo: ReactNode; link?: string; href?: string; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-3 ${className}`}>
      <h2 className="titolo sfumato text-[46px] md:text-[64px]">{titolo}</h2>
      {link && href && (
        <Link href={href} className="link-oro md:text-xs">
          {link} →
        </Link>
      )}
    </div>
  );
}

export function Contenitore({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;
}
