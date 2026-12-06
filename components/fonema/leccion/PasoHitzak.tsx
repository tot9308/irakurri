"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconoSoinua } from "@/components/ui/Iconos";
import { ImagenPalabra } from "@/components/fonema/ImagenPalabra";
import { reproducirPalabra } from "@/lib/audio-provider/reproduccion";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { textoPalabra, type Palabra } from "@/lib/palabras";
import { indiceGlobal } from "@/lib/leccion/etapas";
import { MarcoPaso } from "./MarcoPaso";

interface PasoHitzakProps {
  palabras: readonly Palabra[];
  onSiguiente: () => void;
  formato?: FormatoTexto;
  /** Vista previa sin audio: muestra palabra + foto y oculta "Entzun". */
  soloVisual?: boolean;
}

/** Paso 8: palabra escrita + foto + audio; el nino la lee en voz alta. */
export function PasoHitzak({
  palabras,
  onSiguiente,
  formato = "minuskula",
  soloVisual = false,
}: PasoHitzakProps) {
  const proveedor = useProveedorAudio();
  const [indice, setIndice] = useState(0);
  const palabra = palabras[indice];
  const titulo = soloVisual
    ? "Irudia eta hitza · Irakurri"
    : `${indiceGlobal("hitzak")} · Irakurri hitzak`;

  useEffect(() => {
    if (soloVisual || !palabra) return;
    const temporizador = setTimeout(() => {
      void reproducirPalabra(proveedor, palabra);
    }, 350);
    return () => clearTimeout(temporizador);
  }, [palabra, proveedor, soloVisual]);

  const avanzar = () => {
    if (indice + 1 >= palabras.length) onSiguiente();
    else setIndice(indice + 1);
  };

  if (!palabra) {
    return (
      <MarcoPaso
        titulo={titulo}
        indicacion="Oraindik ez dago hitzik fonema honetarako."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          {soloVisual
            ? "Gehitu hitz bat bere argazkiarekin eta hemen agertuko da."
            : "Gehitu hitz bat bere audioarekin eta hemen agertuko da."}
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo={titulo}
      indicacion={
        soloVisual
          ? "Irakurri hitza ozen. Irudia lagungarri duzu."
          : "Irakurri hitza ozen. Gero entzun eta egiaztatu."
      }
      onSiguiente={avanzar}
      hechos={indice + 1}
      total={palabras.length}
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
        <div className="aspect-square w-[min(42vw,180px)] overflow-hidden rounded-3xl border-4 border-neutral-200 bg-white">
          <ImagenPalabra id={palabra.id} alt={textoPalabra(palabra)} />
        </div>
        <div className="flex flex-col items-center gap-3">
          <p
            data-testid="palabra-lectura"
            data-palabra={palabra.id}
            className="font-lectura text-[clamp(2rem,6vw,3.5rem)] font-bold tracking-tight text-neutral-800"
          >
            {formatearTexto(textoPalabra(palabra), formato, indice)}
          </p>
          {!soloVisual && (
            <Button variant="secondary" onClick={() => void reproducirPalabra(proveedor, palabra)}>
              <IconoSoinua className="mr-2 h-5 w-5" />
              Entzun
            </Button>
          )}
        </div>
      </div>
    </MarcoPaso>
  );
}
