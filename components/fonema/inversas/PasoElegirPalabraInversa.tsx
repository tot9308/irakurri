"use client";

import { useEffect, useRef, useState } from "react";
import { ImagenPalabra } from "@/components/fonema/ImagenPalabra";
import {
  PALABRAS_INVERSAS,
  type PalabraInversa,
} from "@/lib/inversas";
import { rondasDePalabrasInversas } from "@/lib/leccion/inversas";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoElegirPalabraInversaProps {
  objetivos: readonly PalabraInversa[];
  formato: FormatoTexto;
  onSiguiente: () => void;
  onMenu: () => void;
  onRepetir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 500;

/** Ejercicio 3 de Inbertsak: imagen -> elegir la palabra correcta. */
export function PasoElegirPalabraInversa({
  objetivos,
  formato,
  onSiguiente,
  onMenu,
  onRepetir,
  onResultado,
}: PasoElegirPalabraInversaProps) {
  const [rondas] = useState(() =>
    rondasDePalabrasInversas(objetivos, PALABRAS_INVERSAS, 6, 73)
  );
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];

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
        titulo="Inbertsak · Irudia eta hitza"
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

  if (!ronda) {
    return (
      <MarcoPaso
        titulo="Inbertsak · Irudia eta hitza"
        indicacion="Oraindik ez dago argazkirik kontraste honetarako."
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
      titulo="Inbertsak · Irudia eta hitza"
      indicacion="Ikusi irudia eta aukeratu zein den hitza."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (acierto ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-5">
        <div
          data-testid="imagen-objetivo-inversa"
          data-palabra={ronda.objetivo.id}
          className="aspect-square w-[min(42vw,190px)] overflow-hidden rounded-3xl border-4 border-neutral-200 bg-white"
        >
          <ImagenPalabra
            id={ronda.objetivo.id}
            alt={ronda.objetivo.texto}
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
                {formatearTexto(opcion.texto, formato, posicion)}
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
