"use client";

import { useEffect, useState } from "react";
import { traQuanto } from "@/lib/tempo";

/** "Tra 12 giorni", "Domani", "Oggi": scritto dal server e poi ricalcolato sul telefono di chi guarda */
export function TraQuanto({ data, iniziale }: { data: string; iniziale: string | null }) {
  const [testo, setTesto] = useState(iniziale);
  useEffect(() => setTesto(traQuanto(data)), [data]);
  return testo ? <span suppressHydrationWarning>{testo}</span> : null;
}
