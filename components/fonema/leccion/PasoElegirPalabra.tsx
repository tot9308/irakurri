"use client";

import { useEffect, useRef, useState } from "react";
import { ImagenPalabra } from "@/components/fonema/ImagenPalabra";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { rondasDePalabras } from "@/lib/leccion/pasos";
import { textoPalabra, type Palabra } from "@/lib/palabras";
import { indiceGlobal } from "@/lib/leccion/etapas";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "./MarcoPaso";
import { PasoResultado } from "./PasoResultado";

interface PasoElegirPalabraProps {
  palabras: readonly Palabra[];
  esUltimo: boolean;
  formato: FormatoTexto;
  onSiguiente: () => void;
  onMenu: () => void;
  onRepetir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
  /** Vista previa sin audio: titulo propio, misma mecanica visual. */
  soloVisual?: boolean;
}

const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 500;

/** Paso 10: imagen -> elegir la palabra correcta entre tres. */
export function PasoElegirPalabra({
  palabras,
  esUltimo,
  formato,
  onSiguiente,
  onMenu,
  onRepetir,
  onResultado,
  soloVisual = false,
}: PasoElegirPalabraProps) {
  const [rondas] = useState(() => rondasDePalabras(palabras, 6, 53));
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];
  const titulo = soloVisual
    ? "Irudia eta hitza · Aukeratu hitza"
    : `${indiceGlobal("irudiaHitza")} · Aukeratu hitza`;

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

  const elegir = (id: string) => {
    if (!ronda || acierto) return;
    setElegida(id);
    const correcto = id === ronda.objetivo.id;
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
        titulo={titulo}
        aciertos={aciertos}
        total={rondas.length}
        esUltimo={esUltimo}
        onSiguiente={onSiguiente}
        onMenu={onMenu}
        onRepetir={onRepetir}
        onResultado={onResultado}
      />
    );
  }

  if (!ronda) {
    return (
      <MarcoPaso
        titulo={titulo}
        indicacion="Oraindik ez dago argazkirik fonema honetarako."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Gehitu hitz bat bere argazkiarekin eta hemen agertuko da.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo={titulo}
      indicacion="Ikusi irudia eta aukeratu zein den hitza."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (acierto ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-5">
        <div
          data-testid="imagen-objetivo"
          data-palabra={ronda.objetivo.id}
          className="aspect-square w-[min(42vw,190px)] overflow-hidden rounded-3xl border-4 border-neutral-200 bg-white"
        >
          <ImagenPalabra
            id={ronda.objetivo.id}
            alt={textoPalabra(ronda.objetivo)}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {ronda.opciones.map((opcion, posicion) => {
            const estado =
              elegida === opcion.id ? (acierto ? "correcta" : "incorrecta") : "neutra";
            return (
              <button
                key={opcion.id}
                type="button"
                onClick={() => elegir(opcion.id)}
                aria-label={`Hitza ${opcion.id}`}
                className={`flex min-h-[72px] min-w-[clamp(100px,20vw,160px)] items-center justify-center rounded-2xl border-[3px] px-4 font-lectura text-[clamp(1.3rem,4vw,2rem)] font-bold leading-none transition-colors active:scale-95 ${
                  estado === "correcta"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : estado === "incorrecta"
                      ? "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-neutral-300 bg-white text-neutral-800"
                }`}
              >
                {formatearTexto(textoPalabra(opcion), formato, posicion)}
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
