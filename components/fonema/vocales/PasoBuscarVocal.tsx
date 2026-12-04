"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconoSoinua } from "@/components/ui/Iconos";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { rondasDeBusqueda } from "@/lib/leccion/vocales";
import { VOCALES, claveAudioVocal } from "@/lib/vocales";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoBuscarVocalProps {
  formato: FormatoTexto;
  onSalir: () => void;
}

const TOTAL_RONDAS = 5;
const ESPERA_ACIERTO_MS = 1200;
const ESPERA_ERROR_MS = 550;

/**
 * Actividad 5: cuadricula de 25 letras con cinco copias de la vocal que suena.
 * Al acertar una copia se resaltan todas las iguales, para reforzar la letra.
 */
export function PasoBuscarVocal({ formato, onSalir }: PasoBuscarVocalProps) {
  const proveedor = useProveedorAudio();
  const [rondas] = useState(() => rondasDeBusqueda(71, TOTAL_RONDAS));
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];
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
    setElegida(null);
    setAcierto(null);
    setFalloEnRonda(false);
    if (indice + 1 >= rondas.length) setTerminado(true);
    else setIndice(indice + 1);
  };

  const elegir = (posicion: number) => {
    if (!ronda || acierto) return;
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    const vocal = ronda.letras[posicion];
    setElegida(posicion);
    const correcto = vocal === ronda.objetivo;
    setAcierto(correcto);
    if (correcto) {
      if (!falloEnRonda) setAciertos((total) => total + 1);
      temporizadorRef.current = setTimeout(avanzar, ESPERA_ACIERTO_MS);
    } else {
      setFalloEnRonda(true);
      temporizadorRef.current = setTimeout(() => {
        setElegida(null);
        setAcierto(null);
      }, ESPERA_ERROR_MS);
    }
  };

  const reiniciar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setIndice(0);
    setElegida(null);
    setAcierto(null);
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
      indicacion="Entzun bokala eta sakatu hura. Gero, berdinak direnak argituko dira."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (acierto ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-4">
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
          className="grid w-full max-w-md grid-cols-5 gap-1.5"
          role="group"
          aria-label="Bokalen aurkitzea"
        >
          {ronda.letras.map((vocal, posicion) => {
            const esObjetivo = vocal === ronda.objetivo;
            const estado =
              esObjetivo && acierto
                ? "correcta"
                : elegida === posicion
                  ? "incorrecta"
                  : "neutra";
            return (
              <button
                key={`${ronda.objetivo}-${posicion}`}
                type="button"
                onClick={() => elegir(posicion)}
                disabled={acierto === true}
                aria-label={`${vocal} letra ${posicion + 1}`}
                aria-pressed={elegida === posicion}
                className={`flex aspect-square items-center justify-center rounded-xl border-2 font-lectura text-[clamp(1.35rem,5vw,2.2rem)] font-bold leading-none transition-colors active:scale-95 ${
                  estado === "correcta"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : estado === "incorrecta"
                      ? "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-neutral-300 bg-white text-neutral-800"
                }`}
              >
                {formatearTexto(vocal, formato, VOCALES.indexOf(vocal))}
              </button>
            );
          })}
        </div>

        <p role="status" aria-live="polite" className="min-h-6 text-center text-lg font-semibold">
          {acierto === true ? (
            <span className="text-emerald-700">Oso ondo! {ronda.objetivo} aurkitu duzu.</span>
          ) : acierto === false ? (
            <span className="text-rose-700">Saiatu berriro</span>
          ) : (
            <span className="sr-only">Entzun eta aurkitu {ronda.objetivo} bokala.</span>
          )}
        </p>
      </div>
    </MarcoPaso>
  );
}

