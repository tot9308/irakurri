"use client";

import {
  LETRAS_INVERSAS,
  contrastesDeLetra,
  hayAudioInversas,
  palabrasConImagenDeLetra,
  type LetraInversa,
} from "@/lib/inversas";

interface SelectorInversasProps {
  onElegir: (letra: LetraInversa) => void;
  onAtras: () => void;
}

/** Selector comun del modulo global de inversas. */
export function SelectorInversas({
  onElegir,
  onAtras,
}: SelectorInversasProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-5">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">Aukeratu letra</h2>
        <p className="mt-1 max-w-md text-sm text-neutral-600">
          Silaba inbertsak lantzeko: bokala lehenengo, kontsonantea gero.
        </p>
      </div>

      <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
        {LETRAS_INVERSAS.map((letra) => {
          const contrastes = contrastesDeLetra(letra);
          const palabras = palabrasConImagenDeLetra(letra);
          return (
            <button
              key={letra}
              type="button"
              onClick={() => onElegir(letra)}
              aria-label={`${letra}: ${contrastes[0]?.inversa} / ${contrastes[0]?.directa}`}
              className="flex min-h-[132px] flex-col items-center justify-center gap-1 rounded-3xl border-2 border-violet-300 bg-violet-50 p-4 text-center transition-colors active:scale-95 hover:bg-violet-100"
            >
              <span className="font-lectura text-4xl font-bold leading-none text-violet-800">
                {letra}
              </span>
              <span className="text-sm font-semibold text-violet-900">
                {contrastes[0]?.inversa} / {contrastes[0]?.directa}
              </span>
              <span className="text-xs text-neutral-600">
                {palabras.length > 0
                  ? `${palabras.length} hitz irudirekin`
                  : "Irudia falta da"}
                {!hayAudioInversas(letra) ? " · audioa falta da" : ""}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onAtras}
        className="touch-target rounded-xl px-4 text-sm font-semibold text-neutral-600"
      >
        ← Atzera
      </button>
    </div>
  );
}
