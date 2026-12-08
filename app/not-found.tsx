import { Contenitore, Didascalie, LinkFreccia, Titolo } from "@/components/blocchi";

export default function NonTrovata() {
  return (
    <Contenitore className="flex min-h-[78vh] flex-col gap-9 pb-20 pt-24 md:gap-14 md:pt-32">
      <Didascalie sinistra="Pagina non trovata" destra="404" />
      <div className="flex flex-col gap-5">
        <Titolo come="h1" righe={["Fuori", "gioco"]} entra className="[--max:5rem] md:[--max:9rem]" />
        <p className="max-w-[40ch]">Questa pagina non esiste, o è stata spostata.</p>
        <LinkFreccia href="/">Torna alla prossima partita</LinkFreccia>
        <LinkFreccia href="/calendario" className="-mt-4">
          Vai al calendario
        </LinkFreccia>
      </div>
    </Contenitore>
  );
}
