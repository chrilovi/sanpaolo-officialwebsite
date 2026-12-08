/** Le pagine del sito, nell'ordine del menu. "anche" = percorsi che tengono accesa la voce (es. la scheda di una partita) */
export const VOCI: { href: string; nome: string; anche?: string[] }[] = [
  { href: "/", nome: "Home" },
  { href: "/calendario", nome: "Calendario", anche: ["/partite/"] },
  { href: "/classifica", nome: "Classifica" },
  { href: "/squadra", nome: "Squadra" },
  { href: "/foto", nome: "Foto" },
  { href: "/partner", nome: "Partner" },
];
