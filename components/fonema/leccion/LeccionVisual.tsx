"use client";

import { useMemo, useState } from "react";
import { Articulema } from "@/components/fonema/Articulema";
import { Button } from "@/components/ui/Button";
import { IconoImagen } from "@/components/ui/Iconos";
import { tieneInversas } from "@/lib/inversas";
import { palabrasConImagen, palabrasIrakurriConImagenPermitidas } from "@/lib/palabras";
import { PasoElegirImagen } from "./PasoElegirImagen";
import { PasoElegirPalabra } from "./PasoElegirPalabra";
import { PasoHitzak } from "./PasoHitzak";

interface LeccionVisualProps {
  fonema: string;
  onAtras: () => void;
  onInversas?: () => void;
}

type Vista = "menu" | "hitzak" | "irudia" | "irudiaHitza";

/**
 * Vista previa sin audio: solo palabra + imagen.
 * No marca pasos de la leccion completa ni escribe en el progreso.
 */
export function LeccionVisual({ fonema, onAtras, onInversas }: LeccionVisualProps) {
  const palabras = useMemo(
    () => palabrasIrakurriConImagenPermitidas(fonema),
    [fonema]
  );
  /**
   * La lectura visual no compite con la progresion: mostramos hasta seis
   * palabras con foto para que el ejercicio no se quede en una sola.
   */
  const palabrasHitzak = useMemo(
    () => palabrasConImagen(fonema),
    [fonema]
  );
  const puedeElegirPalabra = palabras.length >= 3;
  const [vista, setVista] = useState<Vista>("menu");

  const volver = () => setVista("menu");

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
          <h1 className="text-lg font-semibold text-neutral-700">Irudia eta hitza</h1>
          <p className="font-lectura text-2xl font-bold text-primary-700">{fonema}</p>
        </div>
        <span className="rounded-full bg-amber-100 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
          Audioa gabe
        </span>
      </header>

      <main className="flex flex-1 flex-col">
        {vista === "menu" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-5">
            <div className="flex items-center justify-center gap-3 rounded-3xl border-2 border-neutral-200 bg-white p-3">
              <div className="aspect-square w-[min(28vw,110px)] shrink-0 overflow-hidden rounded-2xl">
                <Articulema fonema={fonema} />
              </div>
              <div className="text-left">
                <p className="font-lectura text-4xl font-bold text-primary-700">{fonema}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Ahoskera
                </p>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-neutral-800">Aukeratu ariketa</h2>
              <p className="mt-1 max-w-sm text-sm text-neutral-600">
                Audioa falta da oraindik. Hitzak irakurri eta irudiarekin lotu ditzakezu.
              </p>
            </div>

            <div className="grid w-full max-w-md grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setVista("hitzak")}
                className="flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-primary-300 bg-primary-50 p-3 text-center transition-colors active:scale-95"
              >
                <span className="font-lectura text-3xl font-bold text-primary-800">{fonema}</span>
                <span className="text-sm font-semibold leading-tight text-primary-800">
                  Irakurri hitzak
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">
                  {Math.min(palabrasHitzak.length, 6)} hitz
                </span>
              </button>

              <button
                type="button"
                onClick={() => setVista("irudia")}
                className="flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-3 text-center transition-colors active:scale-95"
              >
                <IconoImagen className="h-8 w-8 text-emerald-800" />
                <span className="text-sm font-semibold leading-tight text-emerald-900">
                  Aukeratu irudia
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">6 txanda</span>
              </button>

              <button
                type="button"
                onClick={() => setVista("irudiaHitza")}
                disabled={!puedeElegirPalabra}
                className="col-span-2 flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-sky-300 bg-sky-50 p-3 text-center transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-50"
              >
                <IconoImagen className="h-8 w-8 text-sky-800" />
                <span className="text-sm font-semibold leading-tight text-sky-900">
                  Aukeratu hitza
                </span>
                <span className="text-[11px] font-semibold text-neutral-500">
                  {puedeElegirPalabra
                    ? `${palabras.length} hitz: irudia eta 3 aukera`
                    : "Hitzak falta dira oraindik"}
                </span>
              </button>

              {tieneInversas(fonema) && onInversas && (
                <button
                  type="button"
                  onClick={onInversas}
                  className="col-span-2 flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-violet-300 bg-violet-50 p-3 text-center transition-colors active:scale-95"
                >
                  <span className="font-lectura text-2xl font-bold text-violet-800">
                    {`${fonema}a`} / {`a${fonema}`}
                  </span>
                  <span className="text-sm font-semibold leading-tight text-violet-900">
                    Inbertsak
                  </span>
                  <span className="text-[11px] font-semibold text-neutral-500">
                    Silaba inbertsak lantzeko
                  </span>
                </button>
              )}
            </div>

            <Button variant="ghost" onClick={onAtras}>
              Atzera
            </Button>
          </div>
        )}

        {vista === "hitzak" && (
          <PasoHitzak
            palabras={palabrasHitzak}
            soloVisual
            onSiguiente={() => setVista("irudia")}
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