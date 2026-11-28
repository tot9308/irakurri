"use client";

import { useEffect, useState } from "react";
import { Escenario } from "@/components/fonema/Escenario";
import { PizarraTrazo } from "@/components/fonema/vocales/PizarraTrazo";
import type { CasoLetra } from "@/components/fonema/vocales/TrazoVocal";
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
  const [caso, setCaso] = useState<CasoLetra>("minuscula");

  const letra = caso === "mayuscula" ? fonema.toUpperCase() : fonema;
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

  const cambiarCaso = (nuevo: CasoLetra) => {
    if (nuevo === caso) return;
    setCaso(nuevo);
    setFase("letra");
  };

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
            ? "Ikusi letra eta entzun soinua."
            : "Traza ezazu hatzarekin edo sagua."}
        </p>
        <div
          role="group"
          aria-label="Letra mota"
          className="mt-2 inline-flex rounded-xl border-2 border-neutral-200 bg-white p-1"
        >
          <button
            type="button"
            onClick={() => cambiarCaso("minuscula")}
            aria-pressed={caso === "minuscula"}
            className={`touch-target rounded-lg px-4 text-sm font-semibold transition-colors ${
              caso === "minuscula"
                ? "bg-primary-700 text-white"
                : "text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            Minuskula
          </button>
          <button
            type="button"
            onClick={() => cambiarCaso("mayuscula")}
            aria-pressed={caso === "mayuscula"}
            className={`touch-target rounded-lg px-4 text-sm font-semibold transition-colors ${
              caso === "mayuscula"
                ? "bg-primary-700 text-white"
                : "text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            Maiuskula
          </button>
        </div>
      </div>

      <Escenario>
        {fase === "letra" ? (
          <div className="flex flex-col items-center gap-3">
            <span className="trazo-entrada font-lectura text-[clamp(6rem,22vw,14rem)] font-bold leading-none text-primary-700">
              {letra}
            </span>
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
            caso={caso}
            guia={
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-lectura text-[clamp(9rem,30vw,20rem)] font-bold leading-none text-neutral-200">
                {letra}
              </span>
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
        {fase === "letra" ? `${letra} letra` : `${letra} letra trazatzea`}
      </p>
    </div>
  );
}
