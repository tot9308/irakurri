"use client";

import { useEffect, useRef, useState } from "react";
import { ImagenPalabra } from "@/components/fonema/ImagenPalabra";
import { IconoSoinua } from "@/components/ui/Iconos";
import { reproducirPalabra } from "@/lib/audio-provider/reproduccion";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { indiceGlobal } from "@/lib/leccion/etapas";
import { rondasDePalabras, silabaClavePalabra } from "@/lib/leccion/pasos";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { textoPalabra, type Palabra } from "@/lib/palabras";
import { MarcoPaso } from "./MarcoPaso";
import { PasoResultado } from "./PasoResultado";

interface PasoElegirSilabaInicialProps {
  fonema: string;
  palabras: readonly Palabra[];
  silabas: readonly string[];
  formato: FormatoTexto;
  esUltimo: boolean;
  onSiguiente: () => void;
  onMenu: () => void;
  onRepetir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 500;

/**
 * Finkatu: suena una palabra de `pres`, se ve su imagen y se elige la
 * silaba inicial entre las silabas que se estan trabajando.
 */
export function PasoElegirSilabaInicial({
  fonema,
  palabras,
  silabas,
  formato,
  esUltimo,
  onSiguiente,
  onMenu,
  onRepetir,
  onResultado,
}: PasoElegirSilabaInicialProps) {
  const proveedor = useProveedorAudio();
  const [rondas] = useState(() => rondasDePalabras(palabras, palabras.length, 67));
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];
  const objetivo = ronda ? silabaClavePalabra(ronda.objetivo, fonema) : undefined;
  const opciones = objetivo
    ? [...new Set([...silabas, objetivo])]
    : [...silabas];

  useEffect(() => {
    if (!ronda) return;
    const temporizador = setTimeout(() => {
      void reproducirPalabra(proveedor, ronda.objetivo);
    }, 350);
    return () => clearTimeout(temporizador);
  }, [proveedor, ronda]);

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
    if (!objetivo || elegida !== null || acierto) return;
    setElegida(silaba);
    const correcto = silaba === objetivo;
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
        titulo={`${indiceGlobal("silabaInicial")} · Aukeratu lehen silaba`}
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

  if (!ronda || !objetivo) {
    return (
      <MarcoPaso
        titulo={`${indiceGlobal("silabaInicial")} · Aukeratu lehen silaba`}
        indicacion="Oraindik ez dago hitzik silaba hau lantzeko."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Gehitu hitz bat bere audio eta argazkiarekin eta hemen agertuko da.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo={`${indiceGlobal("silabaInicial")} · Aukeratu lehen silaba`}
      indicacion="Entzun hitza eta aukeratu zein silabarekin hasten den."
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (acierto ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-5">
        <div
          data-testid="imagen-silaba-inicial"
          data-palabra={ronda.objetivo.id}
          data-silaba-clave={objetivo}
          className="aspect-square w-[min(42vw,190px)] overflow-hidden rounded-3xl border-4 border-neutral-200 bg-white"
        >
          <ImagenPalabra
            id={ronda.objetivo.id}
            alt={textoPalabra(ronda.objetivo)}
          />
        </div>

        <button
          type="button"
          onClick={() => void reproducirPalabra(proveedor, ronda.objetivo)}
          aria-label={`Berriz entzun ${textoPalabra(ronda.objetivo)}`}
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-300 bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-800"
        >
          <IconoSoinua className="h-6 w-6" />
          Entzun
        </button>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
          {opciones.map((silaba, posicion) => {
            const estado =
              elegida === silaba ? (acierto ? "correcta" : "incorrecta") : "neutra";
            return (
              <button
                key={silaba}
                type="button"
                onClick={() => elegir(silaba)}
                aria-label={`Silaba ${silaba}`}
                className={`flex h-[clamp(64px,12vw,104px)] w-[clamp(64px,12vw,104px)] items-center justify-center rounded-2xl border-[3px] font-lectura text-[clamp(1.6rem,5vw,3rem)] font-bold leading-none transition-colors active:scale-95 ${
                  estado === "correcta"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : estado === "incorrecta"
                      ? "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-neutral-300 bg-white text-neutral-800"
                }`}
              >
                {formatearTexto(silaba, formato, posicion)}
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
