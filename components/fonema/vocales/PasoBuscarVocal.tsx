"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconoSoinua } from "@/components/ui/Iconos";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { rondasDeBusqueda } from "@/lib/leccion/vocales";
import { claveAudioVocal } from "@/lib/vocales";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoBuscarVocalProps {
  formato: FormatoTexto;
  onSalir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

const TOTAL_RONDAS = 5;
const ESPERA_ACIERTO_MS = 1200;
const ESPERA_ERROR_MS = 550;

/**
 * Actividad 5: cuadricula de 25 letras con cinco copias de la vocal que suena.
 * Cada copia acertada se queda marcada; la ronda termina al encontrar las cinco.
 */
export function PasoBuscarVocal({ formato, onSalir, onResultado }: PasoBuscarVocalProps) {
  const proveedor = useProveedorAudio();
  const [rondas] = useState(() => rondasDeBusqueda(71, TOTAL_RONDAS));
  const [indice, setIndice] = useState(0);
  const [encontradas, setEncontradas] = useState<number[]>([]);
  const [errorPosicion, setErrorPosicion] = useState<number | null>(null);
  const [completada, setCompletada] = useState(false);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];
  const objetivoTotal = ronda
    ? ronda.letras.filter((vocal) => vocal === ronda.objetivo).length
    : 0;
  const disponible = ronda ? proveedor.disponible(claveAudioVocal(ronda.objetivo)) : false;

  const reproducir = useCallback(() => {
    if (!ronda) return;
    const clave = claveAudioVocal(ronda.objetivo);
    if (proveedor.disponible(clave)) void proveedor.play(clave);
  }, [ronda, proveedor]);

  useEffect(() => {
    if (!ronda) return;
    const temporizador = setTimeout(reproducir, 350);
    return () => clearTimeout(temporizador);
  }, [reproducir, ronda]);

  useEffect(
    () => () => {
      if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    },
    []
  );

  const avanzar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setEncontradas([]);
    setErrorPosicion(null);
    setCompletada(false);
    setFalloEnRonda(false);
    if (indice + 1 >= rondas.length) setTerminado(true);
    else setIndice(indice + 1);
  };

  const elegir = (posicion: number) => {
    if (!ronda || completada || encontradas.includes(posicion)) return;
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    const vocal = ronda.letras[posicion];
    if (vocal !== ronda.objetivo) {
      setFalloEnRonda(true);
      setErrorPosicion(posicion);
      temporizadorRef.current = setTimeout(() => setErrorPosicion(null), ESPERA_ERROR_MS);
      return;
    }

    const siguientes = [...encontradas, posicion];
    setEncontradas(siguientes);
    setErrorPosicion(null);
    if (siguientes.length >= objetivoTotal) {
      if (!falloEnRonda) setAciertos((total) => total + 1);
      setCompletada(true);
      temporizadorRef.current = setTimeout(avanzar, ESPERA_ACIERTO_MS);
    }
  };

  const reiniciar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setIndice(0);
    setEncontradas([]);
    setErrorPosicion(null);
    setCompletada(false);
    setAciertos(0);
    setFalloEnRonda(false);
    setTerminado(false);
  };

  if (terminado) {
    return (
      <PasoResultado
        titulo="5 · Aurkitu bokala"
        aciertos={aciertos}
        total={rondas.length}
        esUltimo
        onSiguiente={onSalir}
        onMenu={onSalir}
        onRepetir={reiniciar}
        onResultado={onResultado}
      />
    );
  }

  if (!ronda) {
    return (
      <MarcoPaso
        titulo="5 · Aurkitu bokala"
        indicacion="Oraindik ez dago bokalen grabaziorik."
        onSiguiente={onSalir}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Grabatu bokalak eta hemen agertuko dira.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo="5 · Aurkitu bokala"
      indicacion="Entzun bokala eta sakatu letra berdin guztiak."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (completada ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex w-full max-w-lg flex-col items-center gap-4">
        <button
          type="button"
          onClick={reproducir}
          aria-label="Berriz entzun bokala"
          disabled={!disponible}
          className="touch-target-lg flex items-center gap-2 rounded-2xl border-2 border-primary-300 bg-primary-50 px-6 text-primary-800 disabled:pointer-events-none disabled:opacity-50"
        >
          <IconoSoinua className="h-8 w-8" /> Entzun
        </button>

        <div
          className="grid w-full max-w-lg grid-cols-5 gap-2.5 sm:gap-3"
          role="group"
          aria-label="Bokalen aurkitzea"
        >
          {ronda.letras.map((vocal, posicion) => {
            const encontrada = encontradas.includes(posicion);
            const estado = encontrada
              ? "correcta"
              : errorPosicion === posicion
                ? "incorrecta"
                : "neutra";
            return (
              <button
                key={`${ronda.objetivo}-${posicion}`}
                type="button"
                onClick={() => elegir(posicion)}
                disabled={completada || encontrada}
                aria-label={`${vocal} letra ${posicion + 1}`}
                aria-pressed={encontrada}
                className={`flex aspect-square items-center justify-center rounded-xl border-2 font-lectura text-[clamp(1.35rem,5vw,2.2rem)] font-bold leading-none transition-colors active:scale-95 ${
                  estado === "correcta"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : estado === "incorrecta"
                      ? "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-neutral-300 bg-white text-neutral-800"
                }`}
              >
                {formatearTexto(vocal, formato, posicion)}
              </button>
            );
          })}
        </div>

        <p className="text-base font-semibold text-neutral-600" aria-live="polite">
          Aurkituak: {encontradas.length}/{objetivoTotal}
        </p>

        <p role="status" aria-live="polite" className="min-h-6 text-center text-lg font-semibold">
          {completada ? (
            <span className="text-emerald-700">
              Oso ondo! {objetivoTotal} letra aurkitu dituzu.
            </span>
          ) : errorPosicion !== null ? (
            <span className="text-rose-700">Saiatu berriro</span>
          ) : (
            <span className="sr-only">
              Entzun eta aurkitu {ronda.objetivo} bokala. Sakatu {objetivoTotal} aldiz.
            </span>
          )}
        </p>
      </div>
    </MarcoPaso>
  );
}
