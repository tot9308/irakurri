"use client";

import { useState } from "react";
import { IconoImagen } from "@/components/ui/Iconos";
import {
  EXTENSIONES_ARTICULEMA,
  rutaArticulema,
  tieneArticulema,
} from "@/lib/articulemas";

interface ArticulemaProps {
  fonema: string;
  alt?: string;
  className?: string;
}

/**
 * Imagen de la posicion de la boca. Si el articulema no existe, deja un
 * placeholder neutro; nunca rompe la pantalla ni oculta la letra.
 */
export function Articulema({ fonema, alt, className }: ArticulemaProps) {
  const [intento, setIntento] = useState(0);

  if (
    !tieneArticulema(fonema) ||
    intento >= EXTENSIONES_ARTICULEMA.length
  ) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-neutral-400 ${className ?? ""}`}
      >
        <IconoImagen className="h-8 w-8" />
        <span className="text-[10px] font-semibold">Ahoskera laster</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={rutaArticulema(fonema, EXTENSIONES_ARTICULEMA[intento])}
      alt={alt ?? `${fonema.toUpperCase()} ahoskera`}
      className={`h-full w-full object-contain ${className ?? ""}`}
      draggable={false}
      onError={() => setIntento((actual) => actual + 1)}
    />
  );
}
