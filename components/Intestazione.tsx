"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VOCI } from "@/lib/navigazione";

const attiva = (href: string, percorso: string) => (href === "/" ? percorso === "/" : percorso.startsWith(href));

export function Intestazione() {
  const [aperto, setAperto] = useState(false);
  const percorso = usePathname();

  useEffect(() => setAperto(false), [percorso]);
  useEffect(() => {
    document.body.style.overflow = aperto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAperto(false);
    if (aperto) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aperto]);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 md:px-8 md:py-7">
          <Link href="/" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/stemmi/san-paolo.svg" alt="Stemma ASD Atletico San Paolo" className="h-[50px] w-auto md:h-16" />
          </Link>
          <nav aria-label="Menu principale" className="squadra hidden gap-10 text-[15px] tracking-[.12em] md:flex">
            {VOCI.map((v) => {
              const qui = attiva(v.href, percorso);
              return (
                <Link key={v.href} href={v.href} aria-current={qui ? "page" : undefined} className={`voce-nav ${qui ? "text-oro" : "text-white hover:text-white"}`}>
                  {v.nome}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => setAperto(true)}
            aria-label="Apri il menu"
            aria-expanded={aperto}
            className="-mr-2.5 flex size-11 flex-col items-end justify-center gap-[7px] p-2.5 md:hidden"
          >
            <span className="block h-[1.5px] w-6 bg-white" />
            <span className="block h-[1.5px] w-4 bg-white" />
          </button>
        </div>
      </header>

      {aperto && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="menu-aperto fixed inset-0 z-50 flex flex-col bg-navy md:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <Link href="/" aria-label="Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/stemmi/san-paolo.svg" alt="Stemma ASD Atletico San Paolo" className="h-[50px] w-auto" />
            </Link>
            <button type="button" onClick={() => setAperto(false)} aria-label="Chiudi il menu" className="-mr-2.5 flex size-11 items-center justify-center p-2.5 text-white">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menu principale" className="flex flex-1 flex-col justify-center gap-1 px-5 pb-24">
            {VOCI.map((v, i) => {
              const qui = attiva(v.href, percorso);
              return (
                <Link key={v.href} href={v.href} aria-current={qui ? "page" : undefined} className="entra flex items-baseline justify-between border-b border-white/10 py-5" style={{ "--r": i } as React.CSSProperties}>
                  <span className={`squadra text-[34px] ${qui ? "text-oro" : "text-white"}`}>{v.nome}</span>
                  <span className="text-xs font-light text-white/55">{v.descrizione}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
