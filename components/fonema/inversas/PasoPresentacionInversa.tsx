"use client";

import { useCallback, useEffect, useState } from "react";
import { Articulema } from "@/components/fonema/Articulema";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import {
  audioInversaDisponible,
  claveAudioInversa,
  contrastesDeLetra,
  type LetraInversa,
} from "@/lib/inversas";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { MarcoPaso } from "../leccion/MarcoPaso";

interface PasoPresentacionInversaProps {
  letra: LetraInversa;
  formato: FormatoTexto;
  onSiguiente: () => void;
}

function LetraConBoca({
  sonido,
  formato,
}: {
  sonido: string;
  formato: FormatoTexto;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="aspect-square w-[clamp(52px,12vw,76px)] overflow-hidden rounded-2xl border-2 border-neutral-200 bg-white">
        <Articulema fonema={sonido} />
      </div>
      <span className="font-lectura text-4xl font-bold leading-none text-neutral-800">
        {formatearTexto(sonido, formato)}
      </span>
    </div>
  );
}

/** Ejercicio 1 de Inbertsak: presentacion del par inversa/directa. */
export function PasoPresentacionInversa({
  letra,
  formato,
  onSiguiente,
}: PasoPresentacionInversaProps) {
  const proveedor = useProveedorAudio();
  const [indice, setIndice] = useState(0);
  const contrastes = contrastesDeLetra(letra);
  const actual = contrastes[indice];

  const reproducir = useCallback(
    (silaba: string) => {
      const clave = claveAudioInversa(silaba);
      if (proveedor.disponible(clave)) void proveedor.play(clave);
    },
    [proveedor]
  );

  useEffect(() => {
    if (!actual || !audioInversaDisponible(actual.inversa)) return;
    const temporizador = setTimeout(
      () => reproducir(actual.inversa),
      350
    );
    return () => clearTimeout(temporizador);
  }, [actual, reproducir]);

  if (!actual) {
    return (
      <MarcoPaso
        titulo="Inbertsak · Aurkezpena"
        indicacion="Oraindik ez dago kontraste honetarako edukirik."
        onSiguiente={onSiguiente}
      >
        <p className="max-w-sm text-center text-neutral-500">
          Gehitu silabak eta hitzak eta hemen agertuko dira.
        </p>
      </MarcoPaso>
    );
  }

  const avanzar = () => {
    if (indice + 1 >= contrastes.length) onSiguiente();
    else setIndice(indice + 1);
  };

  return (
    <MarcoPaso
      titulo="Inbertsak · Aurkezpena"
      indicacion="Begiratu letren ordena eta entzun silaba bakoitza."
      onSiguiente={avanzar}
      textoBoton={
        indice + 1 >= contrastes.length ? "Inbertsak amaituta" : "Hurrengo bikotea"
      }
      hechos={indice + 1}
      total={contrastes.length}
    >
      <div className="flex w-full flex-col items-center gap-4">
        <p className="text-sm font-semibold text-neutral-600">
          {formatearTexto(actual.inversa, formato)} /{" "}
          {formatearTexto(actual.directa, formato)}
        </p>

        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
          <section className="rounded-3xl border-2 border-primary-200 bg-primary-50 p-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary-700">
              Bokala + kontsonantea
            </p>
            <div className="mt-2 flex items-end justify-center gap-1.5">
              <LetraConBoca sonido={actual.vocal} formato={formato} />
              <span className="pb-1 text-2xl text-neutral-400">+</span>
              <LetraConBoca sonido={actual.letra} formato={formato} />
            </div>
            <p className="mt-2 font-lectura text-[clamp(2.2rem,7vw,3.5rem)] font-bold leading-none text-primary-800">
              {formatearTexto(actual.inversa, formato)}
            </p>
            {audioInversaDisponible(actual.inversa) ? (
              <button
                type="button"
                onClick={() => reproducir(actual.inversa)}
                className="mt-2 text-sm font-semibold text-primary-700"
              >
                Entzun
              </button>
            ) : (
              <p className="mt-2 text-xs text-neutral-500">Audioa falta da</p>
            )}
          </section>

          <section className="rounded-3xl border-2 border-emerald-200 bg-emerald-50 p-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
              Kontsonantea + bokala
            </p>
            <div className="mt-2 flex items-end justify-center gap-1.5">
              <LetraConBoca sonido={actual.letra} formato={formato} />
              <span className="pb-1 text-2xl text-neutral-400">+</span>
              <LetraConBoca sonido={actual.vocal} formato={formato} />
            </div>
            <p className="mt-2 font-lectura text-[clamp(2.2rem,7vw,3.5rem)] font-bold leading-none text-emerald-800">
              {formatearTexto(actual.directa, formato)}
            </p>
            {audioInversaDisponible(actual.directa) ? (
              <button
                type="button"
                onClick={() => reproducir(actual.directa)}
                className="mt-2 text-sm font-semibold text-emerald-700"
              >
                Entzun
              </button>
            ) : (
              <p className="mt-2 text-xs text-neutral-500">Audioa falta da</p>
            )}
          </section>
        </div>

        <p className="text-center text-sm text-neutral-600">
          Lehenengoa bokala da; bigarrena, kontsonantea.
        </p>
      </div>
    </MarcoPaso>
  );
}
