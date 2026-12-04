"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { rondasDeMemoria } from "@/lib/leccion/vocales";
import { VOCALES, type Vocal } from "@/lib/vocales";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import { MarcoPaso } from "../leccion/MarcoPaso";
import { PasoResultado } from "../leccion/PasoResultado";

interface PasoMemoriaVocalProps {
  formato: FormatoTexto;
  onSalir: () => void;
  onResultado?: (resultado: ResultadoEjercicio) => void;
}

type FaseMemoria = "preparado" | "mostrando" | "respondiendo" | "correcto" | "error";

const ESPERA_ACIERTO_MS = 1000;
const ESPERA_ERROR_MS = 700;

/**
 * Actividad 6: primero se pulsa Hasi; entonces se muestran 2, 3 o 4 vocales
 * con una cuenta atras. Despues desaparecen y el nino las reproduce en orden
 * con los botones fijos a e i o u.
 */
export function PasoMemoriaVocal({ formato, onSalir, onResultado }: PasoMemoriaVocalProps) {
  const [rondas] = useState(() => rondasDeMemoria(83));
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<FaseMemoria>("preparado");
  const [cuentaAtras, setCuentaAtras] = useState(0);
  const [respuesta, setRespuesta] = useState<Vocal[]>([]);
  const [aciertos, setAciertos] = useState(0);
  const [falloEnRonda, setFalloEnRonda] = useState(false);
  const [terminado, setTerminado] = useState(false);
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ronda = rondas[indice];

  useEffect(() => {
    setFase("preparado");
    setCuentaAtras(0);
    setRespuesta([]);
    setFalloEnRonda(false);
  }, [indice]);

  useEffect(() => {
    if (!ronda || fase !== "mostrando") return;
    const inicio = Date.now();
    setCuentaAtras(Math.ceil(ronda.duracionMs / 1000));
    const intervalo = setInterval(() => {
      const restante = Math.max(0, ronda.duracionMs - (Date.now() - inicio));
      setCuentaAtras(Math.ceil(restante / 1000));
    }, 100);
    const temporizador = setTimeout(() => {
      setCuentaAtras(0);
      setFase("respondiendo");
    }, ronda.duracionMs);
    return () => {
      clearInterval(intervalo);
      clearTimeout(temporizador);
    };
  }, [fase, ronda]);

  useEffect(
    () => () => {
      if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    },
    []
  );

  const iniciarPresentacion = () => {
    if (fase !== "preparado" || !ronda) return;
    setRespuesta([]);
    setFalloEnRonda(false);
    setCuentaAtras(Math.ceil(ronda.duracionMs / 1000));
    setFase("mostrando");
  };

  const avanzar = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setRespuesta([]);
    setFalloEnRonda(false);
    setCuentaAtras(0);
    if (indice + 1 >= rondas.length) setTerminado(true);
    else setIndice(indice + 1);
  };

  const repetirPresentacion = () => {
    if (temporizadorRef.current) clearTimeout(temporizadorRef.current);
    setRespuesta([]);
    setFalloEnRonda(false);
    if (ronda) setCuentaAtras(Math.ceil(ronda.duracionMs / 1000));
    setFase("mostrando");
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
    setFase("preparado");
    setCuentaAtras(0);
    setRespuesta([]);
    setAciertos(0);
    setFalloEnRonda(false);
    setTerminado(false);
  };

  if (terminado) {
    return (
      <PasoResultado
        titulo="6 · Gogoratu bokalak"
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
        titulo="6 · Gogoratu bokalak"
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
      titulo="6 · Gogoratu bokalak"
      indicacion={
        fase === "preparado"
          ? "Sakatu Hasi bokalak ikusteko."
          : fase === "mostrando"
            ? "Begiratu bokalak ondo. Kontagailua zero denean desagertuko dira."
            : "Sakatu bokalak ikusi dituzun orden berean."
      }
      onSiguiente={avanzar}
      mostrarBotonSiguiente={false}
      hechos={indice + (fase === "correcto" ? 1 : 0)}
      total={rondas.length}
    >
      <div className="flex flex-col items-center gap-4">
        {fase === "preparado" ? (
          <div
            role="group"
            aria-label="Bokalak ezkutuan"
            className="flex flex-wrap justify-center gap-2"
          >
            {ronda.secuencia.map((_, posicion) => (
              <span
                key={`prest-${posicion}`}
                className="flex h-[clamp(54px,14vw,88px)] w-[clamp(54px,14vw,88px)] items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 font-lectura text-[clamp(1.7rem,5.5vw,3rem)] font-bold leading-none text-neutral-300"
              >
                ?
              </span>
            ))}
          </div>
        ) : fase === "mostrando" ? (
          <div className="flex flex-col items-center gap-3">
            <div
              role="group"
              aria-label={`Gogoratu: ${ronda.secuencia.join(" ")}`}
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
            <div className="flex flex-col items-center gap-1" aria-hidden="true">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Desagertu arte
              </p>
              <p className="flex h-[clamp(72px,18vw,96px)] w-[clamp(72px,18vw,96px)] items-center justify-center rounded-full border-2 border-primary-300 bg-white text-[clamp(2.5rem,9vw,3.5rem)] font-bold tabular-nums leading-none text-primary-700">
                {cuentaAtras}
              </p>
            </div>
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

        {fase === "preparado" && (
          <Button size="lg" onClick={iniciarPresentacion}>
            Hasi
          </Button>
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

        {(fase === "respondiendo" || fase === "error") && (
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
            <span className="sr-only">Gogoratu eta osatu segida.</span>
          )}
        </p>
      </div>
    </MarcoPaso>
  );
}
