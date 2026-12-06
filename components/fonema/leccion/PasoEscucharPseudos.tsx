"use client";

import { useEffect } from "react";
import { claveAudio } from "@/lib/audio-provider/manifest";
import { reproducirSilabas } from "@/lib/audio-provider/reproduccion";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import {
  pseudopalabrasDeFonema,
  silabasDePseudopalabra,
} from "@/lib/leccion/pasos";
import { indiceGlobal } from "@/lib/leccion/etapas";
import { pausaBaseCalibrada } from "@/lib/leccion/reproductor";
import { useReproductorPractica } from "@/lib/leccion/useReproductorPractica";
import { MarcoPaso } from "./MarcoPaso";
import { MarcoPractica } from "./MarcoPractica";

interface PasoEscucharPseudosProps {
  fonema: string;
  formato: FormatoTexto;
  onSiguiente: () => void;
}

/** Paso 6: una pseudopalabra cada vez; suena, se lee y avanza sola. */
export function PasoEscucharPseudos({ fonema, formato, onSiguiente }: PasoEscucharPseudosProps) {
  const proveedor = useProveedorAudio();
  const pseudos = pseudopalabrasDeFonema(fonema);

  useEffect(() => {
    proveedor.precargar(pseudos.map((p) => claveAudio("pseudohitzak", p)));
  }, [proveedor, pseudos]);

  const reproductor = useReproductorPractica({
    elementos: pseudos,
    reproducir: async (p) => {
      const clave = claveAudio("pseudohitzak", p);
      if (proveedor.disponible(clave)) {
        await proveedor.play(clave);
        return;
      }
      await reproducirSilabas(proveedor, fonema, silabasDePseudopalabra(p));
    },
    proveedor,
    pausaBaseMs: pausaBaseCalibrada(1000),
  });

  const actual =
    reproductor.fase === "inactivo"
      ? pseudos[0]
      : (pseudos[reproductor.indice] ?? pseudos[0]);
  const hechos =
    reproductor.fase === "inactivo"
      ? 0
      : Math.min(reproductor.indice + 1, pseudos.length);

  if (!actual) {
    return (
      <MarcoPaso
        titulo={`${indiceGlobal("pseudo")} · Entzun pseudohitzak`}
        indicacion="Oraindik ez dago pseudohitzik fonema honetarako."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Gehitu pseudohitzen audioak eta hemen agertuko dira.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPractica
      titulo={`${indiceGlobal("pseudo")} · Entzun pseudohitzak`}
      indicacion="Entzun eta irakurri ozen. Ez da benetako hitza, baina silabak berdin irakurtzen dira."
      fase={reproductor.fase}
      velocidad={reproductor.velocidad}
      onVelocidad={reproductor.cambiarVelocidad}
      onIniciar={reproductor.iniciar}
      onPausar={reproductor.pausar}
      onReanudar={reproductor.reanudar}
      onAnterior={reproductor.anterior}
      onRepetir={reproductor.repetir}
      onSaltar={reproductor.saltar}
      onGelditu={reproductor.detener}
      onSiguiente={onSiguiente}
      puedeAnterior={reproductor.puedeAnterior}
      hechos={hechos}
      total={pseudos.length}
      etiquetaRepetir="pseudohitza"
      etiquetaSaltar="pseudohitzera"
      etiquetaTartea="Pseudohitzen arteko tartea"
    >
      <div className="flex flex-col items-center gap-4">
        <p
          key={actual}
          className="trazo-entrada font-lectura text-[clamp(3rem,10vw,6rem)] font-bold tracking-tight text-neutral-800"
        >
          {formatearTexto(actual, formato, reproductor.indice)}
        </p>
        {reproductor.fase === "inactivo" && (
          <p className="text-sm text-neutral-500">Sakatu Hasi entzuteko.</p>
        )}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Pseudohitza: {actual}
      </p>
    </MarcoPractica>
  );
}
