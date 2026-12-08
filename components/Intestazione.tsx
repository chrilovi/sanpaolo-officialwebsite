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

  // "Torna alla home" solo se ci si è arrivati da un contenuto della home (non dal menu, non da un link esterno).
  // L'origine si ricorda per la scheda del browser, così vale anche passando da una partita all'altra
  const [daHome, setDaHome] = useState(false);
  useEffect(() => {
    const leggi = () => {
      try {
        return sessionStorage.getItem("origine") === "home";
      } catch {
        return false;
      }
    };
    setDaHome(leggi());
    const clic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a || !a.getAttribute("href")?.startsWith("/")) return;
      const origine = a.closest("[data-menu]") ? "menu" : window.location.pathname === "/" ? "home" : null;
      if (!origine) return;
      try {
        sessionStorage.setItem("origine", origine);
      } catch {}
    };
    document.addEventListener("click", clic, true);
    return () => document.removeEventListener("click", clic, true);
  }, [percorso]);
  useEffect(() => {
    document.body.style.overflow = aperto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAperto(false);
    if (aperto) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aperto]);

  return (
    <>
      <header data-menu className="absolute inset-x-0 top-0 z-30">
        {/* Stemma e nome a sinistra (riportano alla home), voci a destra su PC, menu a destra da telefono */}
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-4 md:px-8 md:py-6">
          {percorso === "/" || !daHome ? (
            <Link href="/" aria-label="ASD Atletico San Paolo" className="-ml-0.5 flex items-center gap-3 md:gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/stemmi/san-paolo.svg" alt="" className="h-11 w-auto md:h-14" />
              <span className="squadra flex flex-col text-[13px] leading-[1.15] text-white md:text-[15px]">
                <span className="text-[10px] text-white/70 md:text-[11px]">ASD</span>
                Atletico San Paolo
              </span>
            </Link>
          ) : (
            // fuori dalla home, al posto dello stemma una via diretta per tornarci
            <Link href="/" className="-ml-1 flex h-11 items-center gap-2 px-1 text-[12px] font-semibold uppercase text-white transition-colors hover:text-oro md:h-14 md:text-[13px]">
              <IconaFreccia verso="sinistra" />
              Torna alla home
            </Link>
          )}
          <nav aria-label="Menu principale" className="squadra hidden gap-8 text-[14px] md:flex lg:gap-10 lg:text-[15px]">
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
        <div data-menu role="dialog" aria-modal="true" aria-label="Menu" className="menu-aperto sfondo-menu fixed inset-0 z-50 flex flex-col md:hidden">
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
