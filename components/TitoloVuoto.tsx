import { useId } from "react";

/** Titolo "vuoto": solo il bordo giallo, come COMUNICATO nei post.
    Il bordo è disegnato in SVG e ritagliato sulla forma delle lettere, così cresce solo verso
    l'interno: le lettere restano della loro misura e il filo non si allarga fuori. */
export default function TitoloVuoto({ children, className = "" }: { children: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const testo = children.toUpperCase();
  return (
    <h2 className={`titolo titolo-vuoto ${className}`}>
      <span className="sr-only">{children}</span>
      <svg aria-hidden="true" className="block h-[0.9em] w-full overflow-visible">
        <defs>
          <clipPath id={`tv-${id}`}>
            <text x="0" y="0.78em">{testo}</text>
          </clipPath>
        </defs>
        <text x="0" y="0.78em" fill="none" stroke="var(--color-oro)" clipPath={`url(#tv-${id})`} className="titolo-vuoto-filo">
          {testo}
        </text>
      </svg>
    </h2>
  );
}
