"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VOCI } from "@/lib/navigazione";
import { IconaFreccia } from "./icone";

// la voce è attiva anche sulle sue sottopagine (es. il dettaglio di una partita sotto "Calendario")
const attiva = (v: (typeof VOCI)[number], percorso: string) =>
  v.href === "/" ? percorso === "/" : percorso.startsWith(v.href) || (v.anche ?? []).some((a) => percorso.startsWith(a));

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
        {/* niente stemma in alto: c'è già nella hero. Voci al centro (PC), solo il menu a destra (telefono) */}
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 md:justify-center md:px-8 md:py-8">
          {/* da telefono, fuori dalla home, una via veloce per tornarci */}
          {percorso !== "/" ? (
            <Link href="/" className="-ml-1 flex h-11 items-center gap-2 px-1 text-[12px] font-semibold uppercase tracking-[.12em] text-white md:hidden">
              <IconaFreccia verso="sinistra" />
              Torna alla home
            </Link>
          ) : (
            <span className="md:hidden" />
          )}
          <nav aria-label="Menu principale" className="squadra hidden gap-10 text-[15px] tracking-[.12em] md:flex">
            {VOCI.map((v) => {
              const qui = attiva(v, percorso);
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
        <div role="dialog" aria-modal="true" aria-label="Menu" className="menu-aperto fixed inset-0 z-50 flex flex-col bg-navy bg-[radial-gradient(90%_55%_at_100%_0%,rgb(0_71_217/.75),transparent_70%),radial-gradient(80%_50%_at_0%_100%,rgb(0_71_217/.55),transparent_70%),linear-gradient(180deg,#04123a,#020b26)] md:hidden">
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
              const qui = attiva(v, percorso);
              return (
                <Link key={v.href} href={v.href} aria-current={qui ? "page" : undefined} className="entra flex flex-col gap-1 border-b border-white/10 py-4" style={{ "--r": i } as React.CSSProperties}>
                  <span className={`squadra text-[32px] leading-none ${qui ? "text-oro" : "text-white"}`}>{v.nome}</span>
                  {v.descrizione && <span className="text-[13px] font-light leading-snug text-white/70">{v.descrizione}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
