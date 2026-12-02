"use client";

import { useEffect, useState } from "react";
import { Articulema } from "@/components/fonema/Articulema";
import { Escenario } from "@/components/fonema/Escenario";
import { PizarraTrazo } from "@/components/fonema/vocales/PizarraTrazo";
import { Button } from "@/components/ui/Button";
import { IconoSoinua } from "@/components/ui/Iconos";
import { claveAudio, FONEMAS_CON_AUDIO_AISLADO } from "@/lib/audio-provider/manifest";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { indiceGlobal } from "@/lib/leccion/etapas";
import { Puntos } from "./MarcoPaso";

interface PasoGrafemaProps {
  fonema: string;
  onSiguiente: () => void;
}

/**
 * Paso 1: letra, sonido aislado y pizarra libre, como en Bokalek.
 * El orden del trazo no se muestra: lo ensena un adulto.
 */
export function PasoGrafema({ fonema, onSiguiente }: PasoGrafemaProps) {
  const proveedor = useProveedorAudio();
  const [fase, setFase] = useState<"letra" | "trazo">("letra");

  const mayuscula = fonema.toUpperCase();
  const minuscula = fonema;
  const clave = claveAudio(fonema, fonema);
  const disponible =
    FONEMAS_CON_AUDIO_AISLADO.has(fonema) && proveedor.disponible(clave);

  useEffect(() => {
    if (fase !== "letra" || !disponible) return;
    const temporizador = setTimeout(() => {
      void proveedor.play(clave);
    }, 500);
    return () => clearTimeout(temporizador);
  }, [fase, disponible, clave, proveedor]);

  const avanzar = () => {
    if (fase === "letra") {
      setFase("trazo");
      return;
    }
    onSiguiente();
  };

  return (
    <div className="flex w-full flex-1 flex-col items-center gap-4">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
          {indiceGlobal("grafema")} · Grafema
        </p>
        <p className="text-lg text-neutral-700">
          {fase === "letra"
            ? "Ikusi maiuskula eta minuskula, eta entzun soinua."
            : "Traza ezazu hatzarekin edo sagua."}
        </p>
      </div>

      <Escenario>
        {fase === "letra" ? (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              <div className="aspect-square w-[min(30vw,130px)] shrink-0 overflow-hidden rounded-3xl border-2 border-neutral-200 bg-white">
                <Articulema fonema={fonema} />
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="trazo-entrada font-lectura text-[clamp(4.5rem,15vw,9rem)] font-bold leading-none text-primary-700">
                  {mayuscula}
                </span>
                <span className="trazo-entrada font-lectura text-[clamp(4.5rem,15vw,9rem)] font-bold leading-none text-primary-700">
                  {minuscula}
                </span>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (disponible) void proveedor.play(clave);
              }}
              disabled={!disponible}
            >
              <IconoSoinua className="mr-2 h-5 w-5" /> Entzun
            </Button>
            <p className="max-w-xs text-center text-xs text-neutral-500">
              Heldu batek lagundu dezake trazoa egiten.
            </p>
          </div>
        ) : (
          <PizarraTrazo
            letra={fonema}
            guia={
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center font-lectura font-bold leading-none text-neutral-200">
                <span className="text-[clamp(5rem,17vw,11rem)]">{mayuscula}</span>
                <span className="text-[clamp(5rem,17vw,11rem)]">{minuscula}</span>
              </div>
            }
          />
        )}
      </Escenario>

      <div className="flex flex-wrap justify-center gap-3">
        {fase === "letra" ? (
          <Button size="lg" onClick={avanzar}>
            Traza ezazu
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={() => setFase("letra")}>
              Ikusi letra
            </Button>
            <Button size="lg" onClick={avanzar}>
              Jarraitu
            </Button>
          </>
        )}
      </div>

      <Puntos hechos={fase === "trazo" ? 1 : 0} total={1} />
      <p className="sr-only" role="status" aria-live="polite">
        {fase === "letra"
          ? `${mayuscula} maiuskula eta ${minuscula} minuskula`
          : `${minuscula} letra trazatzea`}
      </p>
    </div>
  );
}
