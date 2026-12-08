import { club } from "@/lib/dati";
import { Contenitore, SPAZIO_SEZIONE, TitoloSezione } from "./blocchi";

type Post = { id: string; link: string; immagine: string; didascalia: string };

/**
 * Ultimi post Instagram del club.
 * Fonte, in ordine di preferenza (variabili d'ambiente su Vercel):
 *  - INSTAGRAM_FEED_URL: feed JSON di Behold (behold.so), che rinnova da solo il collegamento
 *  - INSTAGRAM_TOKEN: token dell'API di Instagram (va rinnovato ogni 60 giorni)
 * I post vengono riletti al massimo una volta all'ora.
 */
async function ultimiPost(quanti: number): Promise<{ posts: Post[]; utente?: string }> {
  const feed = process.env.INSTAGRAM_FEED_URL;
  const token = process.env.INSTAGRAM_TOKEN;
  try {
    if (feed) {
      const r = await fetch(feed, { next: { revalidate: 3600 } });
      if (!r.ok) return { posts: [] };
      const dati = await r.json();
      const posts: Record<string, any>[] = Array.isArray(dati) ? dati : (dati.posts ?? []);
      const utente: string | undefined = Array.isArray(dati) ? undefined : dati.username;
      return { utente, posts: posts.slice(0, quanti).map((p) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.sizes?.medium?.mediaUrl ?? (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl),
        didascalia: p.prunedCaption ?? p.caption ?? "",
      })) };
    }
    if (token) {
      const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${quanti}&access_token=${token}`;
      const r = await fetch(url, { next: { revalidate: 3600 } });
      if (!r.ok) return { posts: [] };
      const dati = await r.json();
      return { posts: (dati.data ?? []).map((p: Record<string, any>) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url,
        didascalia: p.caption ?? "",
      })) };
    }
  } catch {
    return { posts: [] };
  }
  return { posts: [] };
}

export async function Instagram() {
  const feed = await ultimiPost(12);
  // Nome dell'account: quello del feed, se c'è, altrimenti quello in data/club.json
  const instagram = feed.utente
    ? { nome: `@${feed.utente}`, url: `https://www.instagram.com/${feed.utente}/` }
    : club.contatti.instagram.url
      ? { nome: club.contatti.instagram.nome.startsWith("[") ? "Seguici" : club.contatti.instagram.nome, url: club.contatti.instagram.url }
      : null;
  const tutti = feed.posts.filter((p) => p.immagine && p.link);
  // Griglia da 3 come il profilo Instagram: sei post nitidi e una riga di tre che sfuma nella sfocatura,
  // con l'invito a seguire. Con meno di 9 post (il piano gratuito di Behold ne dà 6) i nitidi sono 3.
  const nitidi = tutti.length >= 9 ? 6 : tutti.length >= 6 ? 3 : tutti.length - (tutti.length % 3);
  const posts = tutti.slice(0, nitidi);
  const altri = tutti.length >= 6 ? tutti.slice(nitidi, nitidi + 3) : [];

  // senza post e senza l'indirizzo dell'account la sezione inviterebbe a seguire un profilo che non si può aprire: non si mostra
  if (posts.length === 0 && !instagram) return null;

  return (
    <section aria-label="Instagram" className={SPAZIO_SEZIONE}>
      {/* da PC: titolo a sinistra, griglia a destra, come un profilo; da telefono uno sotto l'altro */}
      <Contenitore className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,720px)] md:items-start md:gap-16">
        <div className="mb-8 flex flex-col gap-3 md:sticky md:top-10 md:mb-0 md:gap-5">
          <TitoloSezione titolo="Instagram" />
          <p className="didascalia max-w-[340px]">Formazioni, risultati e dietro le quinte di ogni partita.</p>
          {instagram && altri.length === 0 && (
            <a href={instagram.url} target="_blank" rel="noreferrer" className="link-oro normal-case tracking-[.06em] md:text-sm">
              {instagram.nome} →
            </a>
          )}
        </div>
        {posts.length > 0 ? (
          // una sola griglia per tutti i post, così gli spazi tra le righe sono uguali; la sfocatura parte
          // sopra l'ultima riga e cresce verso il basso, senza un taglio netto
          <div className="relative">
            <div className="grid grid-cols-3 gap-1 md:gap-1.5">
              {[...posts, ...(instagram ? altri : [])].map((p, i) => {
                const sfocato = i >= posts.length;
                const immagine = (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.immagine} alt={sfocato ? "" : p.didascalia.slice(0, 120) || "Post Instagram del San Paolo"} loading="lazy" className="size-full object-cover" />
                );
                return sfocato ? (
                  <div key={p.id} aria-hidden="true" className="aspect-[4/5] overflow-hidden bg-carta">
                    {immagine}
                  </div>
                ) : (
                  <a key={p.id} href={p.link} target="_blank" rel="noreferrer" className="group relative block aspect-[4/5] overflow-hidden bg-carta">
                    {immagine}
                    <span aria-hidden="true" className="absolute inset-0 hidden items-end bg-gradient-to-t from-navy/85 via-navy/10 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100 md:flex">
                      <span className="line-clamp-3 text-xs font-light leading-relaxed text-white">{p.didascalia}</span>
                    </span>
                  </a>
                );
              })}
            </div>
            {instagram && altri.length > 0 && (
              <a href={instagram.url} target="_blank" rel="noreferrer" className="group absolute inset-x-0 bottom-0 flex h-[54%] flex-col items-center justify-end gap-3 pb-6 md:pb-10">
                <span aria-hidden="true" className="absolute inset-0 backdrop-blur-[12px] [mask-image:linear-gradient(180deg,transparent_0%,rgb(0_0_0/.7)_28%,#000_50%)]" />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgb(2_11_38/.15)_22%,rgb(2_11_38/.6)_55%,rgb(2_11_38/.92)_85%,#020b26_100%)]" />
                <span className="squadra relative text-[17px] tracking-[.08em] text-white md:text-[22px]">Seguici su Instagram</span>
                <span className="relative flex h-11 items-center border border-oro px-5 text-[13px] font-semibold tracking-[.04em] text-oro transition-colors group-hover:bg-oro group-hover:text-navy">
                  {instagram.nome.toLowerCase()}
                </span>
              </a>
            )}
          </div>
        ) : (
          <p className="max-w-[520px] text-[15px] font-normal leading-[1.7] text-white/85 md:text-lg">
            Risultati, formazioni e dietro le quinte di ogni partita sono sul profilo del club.
          </p>
        )}
      </Contenitore>
    </section>
  );
}
