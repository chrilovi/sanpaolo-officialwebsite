import { squadra, type Foto, type Partita } from "./dati";

/**
 * Foto delle partite lette direttamente da Google Drive.
 *
 * Per ogni partita basta indicare in data/partite.json l'id della cartella Drive con le foto
 * ("drive"). La cartella deve essere condivisa come "Chiunque abbia il link".
 * Il sito legge l'elenco dei file al momento della pubblicazione e lo riaggiorna ogni ora:
 * se aggiungi foto nella cartella, compaiono da sole.
 * Le immagini sono servite da Google già ridimensionate (=w800 per la griglia, =w2400 ingrandite).
 * Vanno richieste senza "referrer" (referrerPolicy="no-referrer" sui tag img): con certi indirizzi di provenienza
 * Google risponde con un errore al posto della foto.
 */

type FileDrive = { id: string; nome: string };

const IMMAGINE = /\.(jpe?g|png|webp|heic|heif)$/i;

export async function fileCartella(cartella: string): Promise<FileDrive[]> {
  try {
    const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(cartella)}`, {
      next: { revalidate: 3600 },
    });
    if (!r.ok) return [];
    const html = await r.text();
    const file: FileDrive[] = [];
    const visti = new Set<string>();
    for (const m of html.matchAll(/id="entry-([\w-]{20,})"[\s\S]*?flip-entry-title">([^<]*)</g)) {
      const [, id, nome] = m;
      if (visti.has(id) || !IMMAGINE.test(nome)) continue;
      visti.add(id);
      file.push({ id, nome });
    }
    return file;
  } catch {
    return [];
  }
}

export const urlDrive = (id: string, larghezza: number) => `https://lh3.googleusercontent.com/d/${id}=w${larghezza}`;

/** Galleria della partita: da Drive se c'è la cartella, altrimenti le foto nel sito */
export async function galleriaPartita(p: Partita): Promise<{ foto: Foto[]; copertina?: string }> {
  if (p.drive) {
    const file = await fileCartella(p.drive);
    if (file.length) {
      const titolo = `${squadra(p.casa).nome}-${squadra(p.ospite).nome}`;
      const foto: Foto[] = file.map((f, i) => ({
        src: urlDrive(f.id, 800),
        srcGrande: urlDrive(f.id, 2400),
        scarica: `https://drive.google.com/uc?export=download&id=${f.id}`,
        alt: `${titolo}, foto ${i + 1}`,
        esterna: true,
      }));
      // copertina: il file indicato in copertinaDrive, altrimenti quella nel sito, altrimenti la prima foto
      const scelta = p.copertinaDrive ? file.find((f) => f.nome === p.copertinaDrive) : undefined;
      const copertina = scelta ? urlDrive(scelta.id, 2400) : (p.copertina ?? urlDrive(file[0].id, 2400));
      return { foto, copertina };
    }
  }
  return { foto: p.galleria ?? [], copertina: p.copertina };
}

/**
 * Foto della hero della partita, a rotazione (massimo 6):
 * 1. la cartella "driveHero" (le foto scelte per il post Instagram)
 * 2. i file "heroFoto" della cartella della galleria
 * 3. le foto "hero" salvate nel sito
 * 4. la copertina
 */
export async function heroPartita(p: Partita, copertina?: string): Promise<string[]> {
  if (p.driveHero) {
    const file = await fileCartella(p.driveHero);
    if (file.length) return file.slice(0, 6).map((f) => urlDrive(f.id, 2400));
  }
  if (p.heroFoto?.length && p.drive) {
    const file = await fileCartella(p.drive);
    const scelti = p.heroFoto.map((n) => file.find((f) => f.nome === n)).filter((f): f is FileDrive => !!f);
    if (scelti.length) return scelti.slice(0, 6).map((f) => urlDrive(f.id, 2400));
  }
  if (p.hero?.length) return p.hero.slice(0, 6);
  return copertina ? [copertina] : [];
}
