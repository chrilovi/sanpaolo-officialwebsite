import Link from "next/link";

export default function NonTrovata() {
  return (
    <section className="flex min-h-[70vh] flex-col items-start justify-end gap-5 px-5 pb-16 md:mx-auto md:max-w-[1240px] md:px-8">
      <p className="occhiello">Errore 404</p>
      <h1 className="titolo sfumato text-[58px] md:text-[96px]">Fuori gioco</h1>
      <p className="text-white/80">Questa pagina non esiste.</p>
      <Link href="/" className="link-oro">Torna alla home →</Link>
    </section>
  );
}
