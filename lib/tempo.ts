/** Calcoli sui giorni, nel fuso di Roma. Senza dipendenze dai dati, così si può usare anche nei componenti lato browser. */
const TZ = "Europe/Rome";
const giornoIso = (x: string | Date) => new Date(x).toLocaleDateString("sv-SE", { timeZone: TZ });

/** Quanti giorni mancano: 0 = oggi, 1 = domani */
export function giorniA(iso: string, adesso: Date = new Date()) {
  const giorno = (x: string) => Date.parse(`${x}T00:00:00Z`);
  return Math.round((giorno(giornoIso(iso)) - giorno(giornoIso(adesso))) / 86400000);
}

export function traQuanto(iso: string, adesso: Date = new Date()) {
  const n = giorniA(iso, adesso);
  if (n < 0) return null;
  return n === 0 ? "Oggi" : n === 1 ? "Domani" : `Tra ${n} giorni`;
}
