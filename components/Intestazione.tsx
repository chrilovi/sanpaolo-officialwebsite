"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VOCI } from "@/lib/navigazione";
import { IconaChiudi, IconaMenu } from "./icone";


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
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3.5 md:px-8 md:py-6">
          <Link href="/" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/stemmi/san-paolo.svg" alt="Stemma ASD Atletico San Paolo" className="h-[50px] w-auto md:h-16" />
          </Link>
          <nav aria-label="Menu principale" className="hidden gap-10 text-[13px] font-semibold tracking-[.16em] md:flex">
            {VOCI.map((v) => (
              <Link key={v.href} href={v.href} className={percorso.startsWith(v.href) ? "text-oro" : "text-white hover:text-oro"}>
                {v.nome.toUpperCase()}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setAperto(true)}
            aria-label="Apri il menu"
            aria-expanded={aperto}
            className="flex size-11 items-center justify-center border border-white/35 bg-notte/35 text-white md:hidden"
          >
            <IconaMenu />
          </button>
        </div>
      </header>

      {aperto && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-navy md:hidden">
          <div className="flex items-center justify-between px-5 py-3.5">
            <Link href="/" aria-label="Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/stemmi/san-paolo.svg" alt="Stemma ASD Atletico San Paolo" className="h-[50px] w-auto" />
            </Link>
            <button type="button" onClick={() => setAperto(false)} aria-label="Chiudi il menu" className="flex size-11 items-center justify-center border border-white/35 text-white">
              <IconaChiudi />
            </button>
          </div>
          <nav aria-label="Menu principale" className="mx-5 mt-8 border-b border-white/12">
            {VOCI.map((v) => (
              <Link key={v.href} href={v.href} className="flex flex-col gap-2 border-t border-white/12 py-5">
                <span className={`titolo text-[50px] ${percorso.startsWith(v.href) ? "text-oro" : "text-white"}`}>{v.nome}</span>
                <span className="text-[13px] text-white/65">{v.descrizione}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
