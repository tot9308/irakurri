"use client";

import { useEffect, useState } from "react";
import { IconoSoinua } from "@/components/ui/Iconos";
import { ImagenPalabra } from "@/components/fonema/ImagenPalabra";
import { reproducirPalabra } from "@/lib/audio-provider/reproduccion";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { indiceGlobal } from "@/lib/leccion/etapas";
import {
  partesDePalabraConSilaba,
  silabaClavePalabra,
} from "@/lib/leccion/pasos";
import { textoPalabra, type Palabra } from "@/lib/palabras";
import { MarcoPaso } from "./MarcoPaso";

interface PasoPalabrasPresProps {
  fonema: string;
  palabras: readonly Palabra[];
  formato: FormatoTexto;
  onSiguiente: () => void;
}

/**
 * Etapa Hasi, ejercicio 6: presenta palabras reales de `pres`.
 * La silaba que se esta trabajando aparece en rojo dentro de la palabra.
 */
export function PasoPalabrasPres({
  fonema,
  palabras,
  formato,
  onSiguiente,
}: PasoPalabrasPresProps) {
  const proveedor = useProveedorAudio();
  const [indice, setIndice] = useState(0);
  const palabra = palabras[indice];

  useEffect(() => {
    if (!palabra) return;
    const temporizador = setTimeout(() => {
      void reproducirPalabra(proveedor, palabra);
    }, 350);
    return () => clearTimeout(temporizador);
  }, [palabra, proveedor]);

  const avanzar = () => {
    if (indice + 1 >= palabras.length) onSiguiente();
    else setIndice(indice + 1);
  };

  if (!palabra) {
    return (
      <MarcoPaso
        titulo={`${indiceGlobal("pres")} · Silaba hitzetan`}
        indicacion="Oraindik ez dago hitzik silaba hau aurkezteko."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Gehitu hitz bat bere audio eta argazkiarekin eta hemen agertuko da.
        </p>
      </MarcoPaso>
    );
  }

  const clave = silabaClavePalabra(palabra, fonema);
  const partes = clave ? partesDePalabraConSilaba(palabra, clave) : null;

  return (
    <MarcoPaso
      titulo={`${indiceGlobal("pres")} · Silaba hitzetan`}
      indicacion="Entzun hitza eta begiratu silaba gorria."
      onSiguiente={avanzar}
      hechos={indice + 1}
      total={palabras.length}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="aspect-square w-[min(44vw,220px)] overflow-hidden rounded-[28px] border-4 border-neutral-200 bg-white">
          <ImagenPalabra id={palabra.id} alt={textoPalabra(palabra)} />
        </div>

        <p
          data-testid="palabra-pres"
          data-palabra={palabra.id}
          data-silaba-clave={clave ?? ""}
          className="font-lectura text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-none tracking-tight text-neutral-800"
        >
          {partes ? (
            <>
              <span>{formatearTexto(partes.antes, formato, indice)}</span>
              <span className="text-rose-600">
                {formatearTexto(partes.clave, formato, indice)}
              </span>
              <span>{formatearTexto(partes.despues, formato, indice)}</span>
            </>
          ) : (
            formatearTexto(textoPalabra(palabra), formato, indice)
          )}
        </p>

        <button
          type="button"
          onClick={() => void reproducirPalabra(proveedor, palabra)}
          aria-label={`Entzun hitza ${textoPalabra(palabra)}`}
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-300 bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-800"
        >
          <IconoSoinua className="h-6 w-6" />
          Entzun
        </button>

        <p className="sr-only" role="status" aria-live="polite">
          {textoPalabra(palabra)}. Silaba: {clave ?? ""}.
        </p>
      </div>
    </MarcoPaso>
  );
}
