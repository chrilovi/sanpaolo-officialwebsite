/**
 * Foto di Drive servite dal sito stesso, a piena risoluzione: così il telefono può passarla
 * al menu di condivisione ("Salva immagine" / "Salva nel rullino") senza aprire un'altra pagina.
 */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!/^[\w-]{20,}$/.test(id)) return new Response("Foto non valida", { status: 400 });
  const r = await fetch(`https://lh3.googleusercontent.com/d/${id}=s0`, { next: { revalidate: 86400 } });
  if (!r.ok || !r.body) return new Response("Foto non trovata", { status: 404 });
  return new Response(r.body, {
    headers: {
      "Content-Type": r.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
