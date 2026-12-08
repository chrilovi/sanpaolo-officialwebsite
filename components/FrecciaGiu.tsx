"use client";

import { useEffect, useState } from "react";

/** Freccia in fondo alla hero: invita a scorrere e sparisce appena si comincia a farlo */
export function FrecciaGiu({ href, className = "" }: { href: string; className?: string }) {
  const [via, setVia] = useState(false);
  useEffect(() => {
    const controlla = () => setVia(window.scrollY > 24);
    controlla();
    window.addEventListener("scroll", controlla, { passive: true });
    return () => window.removeEventListener("scroll", controlla);
  }, []);
  return (
    <a
      href={href}
      aria-label="Scorri ai contenuti"
      className={`freccia-giu flex size-11 items-center justify-center text-white transition-opacity duration-500 ${via ? "pointer-events-none !opacity-0" : ""} ${className}`}
    >
      <svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 1v24M2 17l9 9 9-9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
    </a>
  );
}
