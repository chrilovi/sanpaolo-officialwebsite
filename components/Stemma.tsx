import { iniziali, type Squadra } from "@/lib/dati";

/** Stemma della squadra; se manca, un cerchio tratteggiato con le iniziali */
export function Stemma({ squadra, size = 26, className = "" }: { squadra: Squadra; size?: number; className?: string }) {
  if (squadra.stemma) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={squadra.stemma} alt="" width={size} height={size} className={`shrink-0 object-contain ${className}`} style={{ width: size, height: size }} />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border border-dashed border-white/35 font-bold tracking-wide text-white/70 ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.3) }}
    >
      {iniziali(squadra.breve)}
    </span>
  );
}
