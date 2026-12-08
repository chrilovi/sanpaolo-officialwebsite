"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VOCI } from "@/lib/navigazione";
import { IconaChiudi } from "./icone";

// la voce è attiva anche sulle sue sottopagine (es. la scheda di una partita sotto "Calendario")
const attiva = (v: (typeof VOCI)[number], percorso: string) =>
  v.href === "/" ? percorso === "/" : percorso.startsWith(v.href) || (v.anche ?? []).some((a) => percorso.startsWith(a));

/**
 * Intestazione: stemma a sinistra, voci in linea su PC, "Menu" da telefono.
 * Il menu del telefono è il giallo pieno dei post del sorteggio, con le voci in Vanguard blu:
 * la pagina in cui ti trovi è scritta a contorno.
 * prossima = una riga sulla prossima partita, in fondo al menu.
 */
export function Intestazione({ prossima }: { prossima?: string }) {
  const [aperto, setAperto] = useState(false);
  const percorso = usePathname();
  // la pagina Partner è tutta gialla: lì l'intestazione diventa blu
  const suGiallo = percorso.startsWith("/partner");

  useEffect(() => setAperto(false), [percorso]);
  useEffect(() => {
    document.body.style.overflow = aperto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAperto(false);
    if (aperto) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aperto]);

  return (
    <>
      <header className={`absolute inset-x-0 top-0 z-30 ${suGiallo ? "su-giallo text-blu" : "text-white"}`}>
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3.5 md:px-8 md:py-6">
          <Link href="/" aria-label="ASD Atletico San Paolo, home" className="-ml-1 flex items-center p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/stemmi/san-paolo.svg" alt="" className="h-[46px] w-auto md:h-[58px]" />
          </Link>
          <nav aria-label="Menu principale" className="hidden items-center gap-9 text-[15px] font-semibold md:flex">
            {VOCI.filter((v) => v.href !== "/").map((v) => {
              const qui = attiva(v, percorso);
              return (
                <Link
                  key={v.href}
                  href={v.href}
                  aria-current={qui ? "page" : undefined}
                  className={`border-b-2 py-1.5 transition-colors ${qui ? (suGiallo ? "border-blu" : "border-oro text-oro") : `border-transparent ${suGiallo ? "hover:border-blu/50" : "hover:text-oro"}`}`}
                >
                  {v.nome}
                </Link>
              );
            })}
          </nav>
          <button type="button" onClick={() => setAperto(true)} aria-expanded={aperto} aria-controls="menu" className="-mr-2 flex h-11 items-center gap-2.5 px-2 text-[15px] font-semibold md:hidden">
            Menu
            <span aria-hidden="true" className="flex w-[22px] flex-col items-end gap-[5px]">
              <span className="h-[2px] w-full bg-current" />
              <span className="h-[2px] w-[14px] bg-current" />
            </span>
          </button>
        </div>
      </header>

      {aperto && (
        <div id="menu" role="dialog" aria-modal="true" aria-label="Menu" className="su-giallo menu-aperto fixed inset-0 z-50 flex flex-col overflow-y-auto bg-oro text-blu md:hidden">
          <div className="flex items-center justify-between px-5 py-3.5">
            <Link href="/" aria-label="ASD Atletico San Paolo, home" className="-ml-1 p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/stemmi/san-paolo.svg" alt="" className="h-[46px] w-auto" />
            </Link>
            <button type="button" autoFocus onClick={() => setAperto(false)} className="-mr-2 flex h-11 items-center gap-2.5 px-2 text-[15px] font-semibold">
              Chiudi
              <IconaChiudi size={16} />
            </button>
          </div>
          <nav aria-label="Menu principale" className="flex flex-1 flex-col justify-center gap-2.5 px-5 py-6">
            {VOCI.map((v) => {
              const qui = attiva(v, percorso);
              return (
                <Link key={v.href} href={v.href} aria-current={qui ? "page" : undefined} className="titolo text-[clamp(50px,17.5vw,76px)] leading-[.9]">
                  <span className={qui ? "vuoto" : "pieno"}>{v.nome}</span>
                </Link>
              );
            })}
          </nav>
          {prossima && (
            <p className="border-t-2 border-blu px-5 pb-7 pt-4 text-[14px] leading-snug">
              <span className="font-bold">Prossima partita</span>
              <br />
              {prossima}
            </p>
          )}
        </div>
      )}
    </>
  );
}
