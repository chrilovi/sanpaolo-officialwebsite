import { iniziali, type Squadra } from "@/lib/dati";

/** Stemma della squadra; se manca, un cerchio con le iniziali */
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
      className={`flex shrink-0 items-center justify-center rounded-full border border-white/40 font-bold text-white/80 ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.32) }}
    >
      {iniziali(squadra.breve)}
    </span>
  );
}
