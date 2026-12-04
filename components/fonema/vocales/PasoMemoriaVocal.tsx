"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { rondasDeMemoria } from "@/lib/leccion/vocales";
import { VOCALES, type Vocal } from "@/lib/vocales";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoMemoriaVocalProps {
  formato: FormatoTexto;
  onSalir: () => void;
}

type FaseMemoria = "mostrando" | "respondiendo" | "correcto" | "error";

const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 700;

/**
 * Actividad 6: se muestran 2, 3 o 4 vocales durante unos segundos y despues
 * desaparecen. El nino las reproduce en orden con los botones fijos a e i o u.
 */
export function PasoMemoriaVocal({ formato, onSalir }: PasoMemoriaVocalProps) {
  const [rondas] = useState(() => rondasDeMemoria(83));
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<FaseMemoria>("mostrando");
  const [respuesta, setRespuesta] = useState<Vocal[]>([]);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const [intento, setIntento] = useState(0);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];

  useEffect(() => {
    if (!ronda) return;
    setFase("mostrando");
    setRespuesta([]);
    const temporizador = setTimeout(() => setFase("respondiendo"), ronda.duracionMs);
    return () => clearTimeout(temporizador);
  }, [indice, intento, ronda]);

  useEffect(
    () => () => {
      if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    },
    []
  );

  const avanzar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setRespuesta([]);
    setFalloEnRonda(false);
    if (indice + 1 >= rondas.length) setTerminado(true);
    else setIndice(indice + 1);
  };

  const repetirPresentacion = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setRespuesta([]);
    setFalloEnRonda(false);
    setFase("mostrando");
    setIntento((n) => n + 1);
  };

  const elegir = (vocal: Vocal) => {
    if (!ronda || fase !== "respondiendo") return;
    const esperada = ronda.secuencia[respuesta.length];
    if (vocal !== esperada) {
      setFalloEnRonda(true);
      setFase("error");
      temporizadorRef.current = setTimeout(() => {
        setRespuesta([]);
        setFase("respondiendo");
      }, ESPERA_ERROR_MS);
      return;
    }

    const siguiente = [...respuesta, vocal];
    setRespuesta(siguiente);
    if (siguiente.length === ronda.secuencia.length) {
      if (!falloEnRonda) setAciertos((total) => total + 1);
      setFase("correcto");
      temporizadorRef.current = setTimeout(avanzar, ESPERA_ACIERTO_MS);
    }
  };

  const reiniciar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setIndice(0);
    setFase("mostrando");
    setRespuesta([]);
    setAciertos(0);
    setFalloEnRonda(false);
    setTerminado(false);
    setIntento(0);
  };

  if (terminado) {
    return (
      <PasoResultado
        titulo="6 · Memorizatu bokalak"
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
        titulo="6 · Memorizatu bokalak"
        indicacion="Oraindik ez dago bokalen segidarik."
        onSiguiente={onSalir}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Prestatu bokalak eta hemen agertuko dira.
        </p>
      </MarcoPaso>
    );
  }

  return (
    <MarcoPaso
      titulo="6 · Memorizatu bokalak"
      indicacion={
        fase === "mostrando"
          ? "Begiratu bokalak ondo. Laster desagertuko dira."
          : "Sakatu bokalak ikusi dituzun orden berean."
      }
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (fase === "correcto" ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-4">
        {fase === "mostrando" ? (
          <div
            role="group"
            aria-label={`Memorizatu: ${ronda.secuencia.join(" ")}`}
            className="flex flex-wrap justify-center gap-2"
          >
            {ronda.secuencia.map((vocal, posicion) => (
              <span
                key={`${vocal}-${posicion}`}
                className="flex h-[clamp(54px,14vw,88px)] w-[clamp(54px,14vw,88px)] items-center justify-center rounded-2xl border-2 border-primary-300 bg-primary-50 font-lectura text-[clamp(1.7rem,5.5vw,3rem)] font-bold leading-none text-primary-800"
              >
                {formatearTexto(vocal, formato, VOCALES.indexOf(vocal))}
              </span>
            ))}
          </div>
        ) : (
          <div
            role="group"
            aria-label="Osatu segida ikusi duzun ordenan"
            className="flex flex-wrap justify-center gap-2"
          >
            {ronda.secuencia.map((_, posicion) => {
              const valor = respuesta[posicion];
              return (
                <span
                  key={`hueco-${posicion}`}
                  className={`flex h-[clamp(54px,14vw,88px)] w-[clamp(54px,14vw,88px)] items-center justify-center rounded-2xl border-2 font-lectura text-[clamp(1.7rem,5.5vw,3rem)] font-bold leading-none ${
                    valor
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                      : "border-dashed border-neutral-300 bg-neutral-50 text-neutral-300"
                  }`}
                >
                  {valor ? formatearTexto(valor, formato, VOCALES.indexOf(valor)) : "?"}
                </span>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-5 gap-1.5">
          {VOCALES.map((vocal, posicion) => (
            <button
              key={vocal}
              type="button"
              onClick={() => elegir(vocal)}
              disabled={fase !== "respondiendo"}
              aria-label={`Bokala ${vocal}`}
              aria-pressed={respuesta.includes(vocal)}
              className={`flex h-[clamp(52px,13vw,88px)] w-[clamp(52px,13vw,88px)] items-center justify-center rounded-2xl border-[3px] font-lectura text-[clamp(1.6rem,5vw,2.8rem)] font-bold leading-none transition-colors active:scale-95 disabled:opacity-60 ${
                respuesta.includes(vocal)
                  ? "border-primary-400 bg-primary-50 text-primary-800"
                  : "border-neutral-300 bg-white text-neutral-800"
              }`}
            >
              {formatearTexto(vocal, formato, posicion)}
            </button>
          ))}
        </div>

        {fase !== "mostrando" && fase !== "correcto" && (
          <Button variant="secondary" size="sm" onClick={repetirPresentacion}>
            Berriz ikusi
          </Button>
        )}

        <p role="status" aria-live="polite" className="min-h-6 text-center text-lg font-semibold">
          {fase === "correcto" ? (
            <span className="text-emerald-700">Oso ondo! Segida osatu duzu.</span>
          ) : fase === "error" ? (
            <span className="text-rose-700">Saiatu berriro</span>
          ) : (
            <span className="sr-only">Memorizatu eta osatu segida.</span>
          )}
        </p>
      </div>
    </MarcoPaso>
  );
}

