"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconoSoinua } from "@/components/ui/Iconos";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { VOCALES, claveAudioVocal } from "@/lib/vocales";
import { Escenario } from "../Escenario";
import { Puntos } from "../leccion/MarcoPaso";
import { PizarraTrazo } from "./PizarraTrazo";
import { TrazoVocal, type CasoLetra } from "./TrazoVocal";

interface PasoLetrasVocalesProps {
  onSiguiente: () => void;
}

/**
 * Actividad 1: se ve la letra, se escucha y se repasa libremente en la pizarra.
 * No se muestra un orden de trazo automatico: eso lo ensena un adulto.
 */
export function PasoLetrasVocales({ onSiguiente }: PasoLetrasVocalesProps) {
  const proveedor = useProveedorAudio();
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<"letra" | "trazo">("letra");
  const [caso, setCaso] = useState<CasoLetra>("minuscula");

  const vocal = VOCALES[indice] ?? "a";
  const letra = caso === "mayuscula" ? vocal.toUpperCase() : vocal;
  const clave = claveAudioVocal(vocal);
  const disponible = proveedor.disponible(clave);
  const esUltima = indice === VOCALES.length - 1;

  const cambiarCaso = (nuevo: CasoLetra) => {
    if (nuevo === caso) return;
    setCaso(nuevo);
    setFase("letra");
  };

  useEffect(() => {
    if (fase !== "letra") return;
    const temporizador = setTimeout(() => {
      if (disponible) void proveedor.play(clave);
    }, 500);
    return () => clearTimeout(temporizador);
  }, [vocal, fase, disponible, clave, proveedor]);

  const avanzar = () => {
    if (fase === "letra") {
      setFase("trazo");
      return;
    }
    if (esUltima) {
      onSiguiente();
      return;
    }
    setIndice((n) => n + 1);
    setFase("letra");
  };

  return (
    <div className="flex w-full flex-1 flex-col items-center gap-4">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
          1 · Bokalek: letra eta trazoa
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
            <div className="aspect-square w-[min(54vw,300px)]">
              <TrazoVocal vocal={vocal} caso={caso} className="h-full w-full" />
            </div>
            <p className="font-lectura text-4xl font-normal text-primary-700">{letra}</p>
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
            letra={vocal}
            caso={caso}
            guia={
              <TrazoVocal
                vocal={vocal}
                caso={caso}
                atenuado
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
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
              {esUltima ? "Amaitu" : "Hurrengo bokala"}
            </Button>
          </>
        )}
      </div>

      <Puntos hechos={fase === "trazo" ? indice + 1 : indice} total={VOCALES.length} />
      <p className="sr-only" role="status" aria-live="polite">
        {fase === "letra" ? `${letra} letra` : `${letra} letra trazatzea`}
      </p>
    </div>
  );
}
