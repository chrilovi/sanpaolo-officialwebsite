/**
 * Larghezze dei caratteri di Vanguard CF ExtraBold Italic, in em.
 * Servono a calcolare quanto è largo un titolo prima di disegnarlo, così il corpo
 * si adatta da solo alla larghezza dello schermo (classe .titolo-adatto) senza mai uscire dai margini.
 */
const LARGHEZZE: Record<string, number> = { "A": 0.465, "B": 0.434, "C": 0.432, "D": 0.432, "E": 0.31, "F": 0.319, "G": 0.432, "H": 0.432, "I": 0.213, "J": 0.432, "K": 0.453, "L": 0.319, "M": 0.651, "N": 0.497, "O": 0.432, "P": 0.435, "Q": 0.432, "R": 0.439, "S": 0.434, "T": 0.398, "U": 0.431, "V": 0.465, "W": 0.767, "X": 0.468, "Y": 0.473, "Z": 0.383, "0": 0.432, "1": 0.307, "2": 0.443, "3": 0.436, "4": 0.498, "5": 0.43, "6": 0.429, "7": 0.402, "8": 0.432, "9": 0.43, " ": 0.133, ",": 0.238, ".": 0.233, ":": 0.235, ";": 0.235, "?": 0.432 };

export function larghezzaTitolo(testo: string) {
  let em = 0;
  for (const c of testo.toUpperCase()) em += LARGHEZZE[c] ?? 0.55;
  return em;
}

/** Larghezza in em di un titolo su due righe sfalsate (la seconda rientra di 0.5em), con un po' di margine */
export function larghezzaCoppia(righe: [string, string]) {
  return +(Math.max(larghezzaTitolo(righe[0]), larghezzaTitolo(righe[1]) + 0.5) * 1.04 + 0.12).toFixed(2);
}
