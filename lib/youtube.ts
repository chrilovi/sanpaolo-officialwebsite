/** Estrae l'id di un video YouTube da un link (youtu.be, watch?v=, shorts, embed) o lo restituisce se è già un id */
export function idYoutube(valore: string) {
  const m = valore.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : valore.trim();
}
