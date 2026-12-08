"use client";

import { useEffect } from "react";

/**
 * Fa entrare gli elementi con data-rivela quando arrivano nello schermo.
 * Segue anche gli elementi aggiunti dopo (cambio pagina, cambio tab).
 */
export function Animazioni() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-rivela]").forEach((el) => el.classList.add("visibile"));
      return;
    }
    const osservatore = new IntersectionObserver(
      (voci) => {
        for (const v of voci) {
          if (v.isIntersecting) {
            v.target.classList.add("visibile");
            osservatore.unobserve(v.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const segui = (radice: ParentNode) => radice.querySelectorAll("[data-rivela]:not(.visibile)").forEach((el) => osservatore.observe(el));
    segui(document);
    const mutazioni = new MutationObserver((elenco) => {
      for (const m of elenco) {
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches("[data-rivela]:not(.visibile)")) osservatore.observe(n);
            segui(n);
          }
        });
      }
    });
    mutazioni.observe(document.body, { childList: true, subtree: true });
    return () => {
      osservatore.disconnect();
      mutazioni.disconnect();
    };
  }, []);
  return null;
}
