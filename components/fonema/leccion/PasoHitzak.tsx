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
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "./MarcoPaso";
import { PasoResultado } from "./PasoResultado";

interface PasoHitzakProps {
  palabras: readonly Palabra[];
  onSiguiente: () => void;
  formato?: FormatoTexto;
  /** Vista previa sin audio: muestra palabra + foto y oculta "Entzun". */
  soloVisual?: boolean;
  esUltimo?: boolean;
  onMenu?: () => void;
  onRepetir?: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

/** Maximo de palabras por sesion: una lectura corta y repetible. */
const MAX_PALABRAS = 6;

/**
 * Paso 10: palabra escrita + foto opcional + audio; el nino la lee en voz alta.
 * Al recorrer las seis palabras el ejercicio se da por completado y cierra
 * con estrellas, igual que los demas pasos del bloque Erabili.
 */
export function PasoHitzak({
  palabras,
  onSiguiente,
  formato = "minuskula",
  soloVisual = false,
  esUltimo = false,
  onMenu,
  onRepetir,
  onResultado,
}: PasoHitzakProps) {
  const proveedor = useProveedorAudio();
  const visibles = palabras.slice(0, MAX_PALABRAS);
  const [indice, setIndice] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const palabra = visibles[indice];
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
    if (indice + 1 >= visibles.length) {
      // La vista previa visual no puntua. Los repasos pueden mostrar el
      // cierre con estrellas sin persistir progreso.
      if ((soloVisual && !onResultado) || !onMenu || !onRepetir) onSiguiente();
      else setTerminado(true);
    } else {
      setIndice(indice + 1);
    }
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

  if (terminado) {
    return (
      <PasoResultado
        titulo={titulo}
        aciertos={visibles.length}
        total={visibles.length}
        esUltimo={esUltimo}
        onSiguiente={onSiguiente}
        onMenu={onMenu ?? onSiguiente}
        onRepetir={onRepetir ?? onSiguiente}
        onResultado={onResultado}
      />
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
      total={visibles.length}
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
        {palabra.imagenKey && (
          <div className="aspect-square w-[min(42vw,180px)] overflow-hidden rounded-3xl border-4 border-neutral-200 bg-white">
            <ImagenPalabra id={palabra.id} alt={textoPalabra(palabra)} />
          </div>
        )}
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
