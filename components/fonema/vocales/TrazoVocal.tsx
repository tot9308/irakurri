"use client";

import {
  GLIFOS_EDELFONTMED,
  type LetraEdelfontmed,
} from "@/lib/glifos-edelfontmed";
import type { Vocal } from "@/lib/vocales";

export type CasoLetra = "minuscula" | "mayuscula";

interface TrazoVocalProps {
  vocal: Vocal;
  caso?: CasoLetra;
  /** Glifo tenue para repasar encima en la pizarra. */
  atenuado?: boolean;
  className?: string;
}

/**
 * Glifo real de Edelfontmed, sin orden de trazo ni animacion.
 * La letra se ve tal cual; el orden lo ensena un adulto.
 */
export function TrazoVocal({
  vocal,
  caso = "minuscula",
  atenuado = false,
  className,
}: TrazoVocalProps) {
  const letra = (caso === "mayuscula"
    ? vocal.toUpperCase()
    : vocal) as LetraEdelfontmed;

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${letra} letra`}
      className={className}
    >
      <path
        d={GLIFOS_EDELFONTMED[letra]}
        fill={atenuado ? "#e4e4e7" : "#bae6fd"}
      />
    </svg>
  );
}
