"use client";

import { VELOCIDADES, type Velocidad } from "@/lib/fonema/secuencia";

interface SelectorVelocidadProps {
  velocidad: Velocidad;
  onVelocidad: (velocidad: Velocidad) => void;
  etiquetaTartea?: string;
  className?: string;
}

export function textoVelocidad(v: number): string {
  return `${v.toString().replace(".", ",")}×`;
}

/** Selector comun de ritmo: solo cambia la pausa, nunca la velocidad del audio. */
export function SelectorVelocidad({
  velocidad,
  onVelocidad,
  etiquetaTartea = "Silaben arteko tartea",
  className = "",
}: SelectorVelocidadProps) {
  return (
    <section className={className}>
      <h2 className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
        Abiadura
      </h2>
      <div className="mt-2 grid grid-cols-5 gap-1.5 lg:grid-cols-3">
        {VELOCIDADES.map((v) => {
          const activa = v === velocidad;
          return (
            <button
              key={v}
              type="button"
              onClick={() => onVelocidad(v)}
              aria-pressed={activa}
              aria-label={`Abiadura ${textoVelocidad(v)}`}
              className={`min-h-[48px] rounded-xl border-2 text-sm font-semibold transition-colors active:scale-95 ${
                activa
                  ? "border-primary-700 bg-primary-700 text-white"
                  : "border-neutral-200 bg-white text-neutral-700"
              }`}
            >
              {textoVelocidad(v)}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 text-[11px] leading-tight text-neutral-500">
        {etiquetaTartea}
      </p>
    </section>
  );
}
