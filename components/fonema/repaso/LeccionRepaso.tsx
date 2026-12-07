"use client";

import { useMemo, useState } from "react";
import { IconoImagen } from "@/components/ui/Iconos";
import { palabrasDeRepaso, type Palabra } from "@/lib/palabras";
import { PasoElegirImagen } from "@/components/fonema/leccion/PasoElegirImagen";
import { PasoElegirPalabra } from "@/components/fonema/leccion/PasoElegirPalabra";
import { PasoHitzak } from "@/components/fonema/leccion/PasoHitzak";

interface LeccionRepasoProps {
  repasoId: string;
  onAtras: () => void;
}

type Vista = "menu" | "hitzak" | "irudia" | "irudiaHitza";

/**
 * Repaso cada tres letras: usa las palabras de `irakurri` de sus fonemas.
 * Incluye `Irakurri hitzak` como primer ejercicio. Es una vista de lectura
 * visual; puede mostrar el cierre con estrellas, pero no persiste progreso.
 */
export function LeccionRepaso({ repasoId, onAtras }: LeccionRepasoProps) {
  const palabras = useMemo(
    () => palabrasDeRepaso(repasoId).filter((palabra: Palabra) => palabra.imagenKey),
    [repasoId]
  );
  const [vista, setVista] = useState<Vista>("menu");
  const volver = () => setVista("menu");
  const puedeElegir = palabras.length >= 3;

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col gap-3 p-4 sm:p-6">
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={vista === "menu" ? onAtras : volver}
          className="touch-target flex items-center gap-1 rounded-xl px-2 text-sm font-semibold text-neutral-600"
        >
          <span aria-hidden="true">←</span> Atzera
        </button>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-neutral-700">Errepasoa</h1>
          <p className="font-lectura text-2xl font-bold text-violet-700">{repasoId}</p>
        </div>
        <span className="rounded-full bg-violet-100 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-violet-800">
          Irakurri
        </span>
      </header>

      <main className="flex flex-1 flex-col">
        {vista === "menu" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-5">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-neutral-800">Aukeratu ariketa</h2>
              <p className="mt-1 max-w-sm text-sm text-neutral-600">
                {Math.min(palabras.length, 6)} hitz irakurtzeko eta irudiarekin lotzeko.
              </p>
            </div>

            <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setVista("hitzak")}
                disabled={palabras.length === 0}
                className="flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-primary-300 bg-primary-50 p-3 text-center active:scale-95 disabled:opacity-50"
              >
                <span className="font-lectura text-2xl font-bold text-primary-800">{repasoId}</span>
                <span className="text-sm font-semibold text-primary-800">Irakurri hitzak</span>
              </button>

              <button
                type="button"
                onClick={() => setVista("irudia")}
                disabled={!puedeElegir}
                className="flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-3 text-center active:scale-95 disabled:opacity-50"
              >
                <IconoImagen className="h-8 w-8 text-emerald-800" />
                <span className="text-sm font-semibold text-emerald-900">Aukeratu irudia</span>
              </button>

              <button
                type="button"
                onClick={() => setVista("irudiaHitza")}
                disabled={!puedeElegir}
                className="flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-sky-300 bg-sky-50 p-3 text-center active:scale-95 disabled:opacity-50"
              >
                <IconoImagen className="h-8 w-8 text-sky-800" />
                <span className="text-sm font-semibold text-sky-900">Aukeratu hitza</span>
              </button>
            </div>
          </div>
        )}

        {vista === "hitzak" && (
          <PasoHitzak
            palabras={palabras}
            soloVisual
            esUltimo={false}
            onSiguiente={() => setVista("irudia")}
            onMenu={onAtras}
            onRepetir={volver}
            onResultado={() => {}}
          />
        )}
        {vista === "irudia" && (
          <PasoElegirImagen
            palabras={palabras}
            soloVisual
            esUltimo
            onSiguiente={volver}
            onMenu={onAtras}
            onRepetir={volver}
          />
        )}
        {vista === "irudiaHitza" && (
          <PasoElegirPalabra
            palabras={palabras}
            formato="minuskula"
            soloVisual
            esUltimo
            onSiguiente={volver}
            onMenu={onAtras}
            onRepetir={volver}
          />
        )}
      </main>
    </div>
  );
}
