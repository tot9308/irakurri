"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconoSoinua } from "@/components/ui/Iconos";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { audioInversaDisponible, claveAudioInversa } from "@/lib/inversas";
import {
  opcionesDeSilabasInversas,
  rondasDeContrastes,
} from "@/lib/leccion/inversas";
import type { ContrasteInversa } from "@/lib/inversas";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoElegirInversaProps {
  contrastes: readonly ContrasteInversa[];
  formato: FormatoTexto;
  onSiguiente: () => void;
  onMenu: () => void;
  onRepetir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

const TOTAL_RONDAS = 10;
const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 500;

/** Ejercicio 2 de Inbertsak: escuchar una silaba y elegir su escritura. */
export function PasoElegirInversa({
  contrastes,
  formato,
  onSiguiente,
  onMenu,
  onRepetir,
  onResultado,
}: PasoElegirInversaProps) {
  const proveedor = useProveedorAudio();
  const [rondas] = useState(() =>
    rondasDeContrastes(contrastes, TOTAL_RONDAS, 61)
  );
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const objetivo = rondas[indice];
  const opciones = objetivo
    ? opcionesDeSilabasInversas(objetivo, contrastes, 4, indice + 61)
    : [];

  const reproducir = useCallback(() => {
    if (!objetivo) return;
    const clave = claveAudioInversa(objetivo.inversa);
    if (audioInversaDisponible(objetivo.inversa)) {
      void proveedor.play(clave);
    }
  }, [objetivo, proveedor]);

  useEffect(() => {
    if (!objetivo || !audioInversaDisponible(objetivo.inversa)) return;
    const temporizador = setTimeout(reproducir, 350);
    return () => clearTimeout(temporizador);
  }, [objetivo, reproducir]);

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

  const elegir = (silaba: string) => {
    if (elegida !== null && acierto) return;
    setElegida(silaba);
    const correcto = silaba === objetivo?.inversa;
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

  if (terminado) {
    return (
      <PasoResultado
        titulo="Inbertsak · Entzun eta aukeratu"
        aciertos={aciertos}
        total={rondas.length}
        esUltimo={false}
        onSiguiente={onSiguiente}
        onMenu={onMenu}
        onRepetir={onRepetir}
        onResultado={onResultado}
      />
    );
  }

  if (!objetivo) {
    return (
      <MarcoPaso
        titulo="Inbertsak · Entzun eta aukeratu"
        indicacion="Oraindik ez dago soinurik kontraste honetarako."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Grabatu silabak eta hemen agertuko dira.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo="Inbertsak · Entzun eta aukeratu"
      indicacion="Entzun silaba eta sakatu nola idazten den."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (acierto ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-5">
        <button
          type="button"
          onClick={reproducir}
          aria-label="Berriz entzun silaba"
          className="touch-target-lg flex items-center gap-2 rounded-2xl border-2 border-primary-300 bg-primary-50 px-6 text-primary-800"
        >
          <IconoSoinua className="h-8 w-8" />
          Entzun
        </button>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {opciones.map((opcion, posicion) => {
            const estado =
              elegida === opcion ? (acierto ? "correcta" : "incorrecta") : "neutra";
            return (
              <button
                key={opcion}
                type="button"
                onClick={() => elegir(opcion)}
                aria-label={`Silaba ${opcion}`}
                className={`flex h-[clamp(76px,15vw,112px)] w-[clamp(76px,15vw,112px)] items-center justify-center rounded-2xl border-[3px] font-lectura text-[clamp(1.5rem,5vw,2.6rem)] font-bold leading-none transition-colors active:scale-95 ${
                  estado === "correcta"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : estado === "incorrecta"
                      ? "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-neutral-300 bg-white text-neutral-800"
                }`}
              >
                {formatearTexto(opcion, formato, posicion)}
              </button>
            );
          })}
        </div>

        <p role="status" aria-live="polite" className="min-h-6 text-lg font-semibold">
          {acierto === true ? (
            <span className="text-emerald-700">Oso ondo!</span>
          ) : acierto === false ? (
            <span className="text-rose-700">Saiatu berriro</span>
          ) : null}
        </p>
      </div>
    </MarcoPaso>
  );
}
