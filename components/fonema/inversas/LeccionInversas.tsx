"use client";

import { useEffect, useMemo, useState } from "react";
import { Estrellas } from "@/components/ui/Estrellas";
import { SelectorFormato } from "@/components/ui/SelectorFormato";
import {
  ETIQUETAS_INVERSAS,
  VISTAS_INVERSAS,
  VISTAS_INVERSAS_PUNTUABLES,
  clavePasoInversa,
  type VistaInversa,
} from "@/lib/leccion/inversas";
import {
  contrastesDeLetra,
  hayAudioInversas,
  palabrasConImagenDeLetra,
  type LetraInversa,
} from "@/lib/inversas";
import {
  formatearTexto,
  guardarFormatoTexto,
  leerFormatoTexto,
  type FormatoTexto,
} from "@/lib/formato-texto";
import { marcarPasoCompletado, pasosDeFonema, registrarResultado, resultadosDeFonema } from "@/lib/progreso";
import { promedioEstrellas, type ResultadoEjercicio } from "@/lib/leccion/resultado";
import { tieneResultadosCompletos } from "@/lib/progreso";
import { PasoElegirInversa } from "./PasoElegirInversa";
import { PasoElegirPalabraInversa } from "./PasoElegirPalabraInversa";
import { PasoPresentacionInversa } from "./PasoPresentacionInversa";
import { SelectorInversas } from "./SelectorInversas";

interface LeccionInversasProps {
  /** Si falta, se muestra primero el selector global de letras. */
  letra?: LetraInversa;
  /** Permite abrir directamente una actividad desde el cuarto modulo. */
  vistaInicial?: VistaInversa;
  onAtras: () => void;
}

type Vista = "selector" | "menu" | VistaInversa;

/**
 * Modulo independiente de silabas inversas. No forma parte de los 10 pasos
 * de la letra: se abre desde el cuarto modulo o desde el modulo global.
 */
export function LeccionInversas({
  letra,
  vistaInicial,
  onAtras,
}: LeccionInversasProps) {
  const [letraSeleccionada, setLetraSeleccionada] =
    useState<LetraInversa | null>(letra ?? null);
  const [vista, setVista] = useState<Vista>(
    letra ? (vistaInicial ?? "menu") : "selector"
  );
  const [formato, setFormato] = useState<FormatoTexto>("nahasia");
  const [hechos, setHechos] = useState<string[]>([]);
  const [intento, setIntento] = useState(0);

  const letraActual = letra ?? letraSeleccionada;
  const resultados = letraActual ? resultadosDeFonema(letraActual) : {};

  useEffect(() => {
    setFormato(leerFormatoTexto());
  }, []);

  useEffect(() => {
    setHechos(letraActual ? pasosDeFonema(letraActual) : []);
  }, [letraActual, vista]);

  const cambiarFormato = (nuevo: FormatoTexto) => {
    setFormato(nuevo);
    guardarFormatoTexto(nuevo);
  };

  const completar = (vistaCompletada: VistaInversa) => {
    if (letraActual) {
      marcarPasoCompletado(letraActual, clavePasoInversa(vistaCompletada));
      setHechos(pasosDeFonema(letraActual));
    }
    setVista("menu");
  };

  const volver = () => {
    if (vista === "selector") {
      onAtras();
      return;
    }
    if (vista !== "menu") {
      setVista("menu");
      return;
    }
    if (letra) {
      onAtras();
      return;
    }
    setLetraSeleccionada(null);
    setVista("selector");
  };

  const elegirLetra = (elegida: LetraInversa) => {
    setLetraSeleccionada(elegida);
    setVista("menu");
  };

  const registrar = (vistaCompletada: VistaInversa) => (
    resultado: ResultadoEjercicio
  ) => {
    if (letraActual) {
      registrarResultado(letraActual, clavePasoInversa(vistaCompletada), resultado);
    }
  };

  const empezar = (siguiente: VistaInversa) => {
    setIntento((n) => n + 1);
    setVista(siguiente);
  };

  const clave = (vistaCompletada: VistaInversa) =>
    hechos.includes(clavePasoInversa(vistaCompletada));

  const contenido = useMemo(() => {
    if (!letraActual) return null;
    const imagenes = palabrasConImagenDeLetra(letraActual);
    const audio = hayAudioInversas(letraActual);
    return { imagenes, audio };
  }, [letraActual]);

  if (vista === "selector" || !letraActual || !contenido) {
    return (
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col gap-4 p-4 sm:p-6">
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={volver}
            className="touch-target flex items-center gap-1 rounded-xl px-2 text-sm font-semibold text-neutral-600"
          >
            <span aria-hidden="true">←</span> Atzera
          </button>
          <h1 className="text-lg font-semibold text-neutral-700">Inbertsak</h1>
          <span className="w-16" />
        </header>
        <main className="flex flex-1 flex-col">
          <SelectorInversas onElegir={elegirLetra} onAtras={onAtras} />
        </main>
      </div>
    );
  }

  const contrastes = contrastesDeLetra(letraActual);
  const actividades = [
    {
      id: "presentacion" as const,
      descripcion: `${contrastes[0]?.inversa ?? ""} / ${contrastes[0]?.directa ?? ""}: ordena eta ahoskera`,
      habilitada: true,
      motivo: "",
    },
    {
      id: "entzun" as const,
      descripcion: "Entzun silaba eta aukeratu grafia",
      habilitada: contenido.audio,
      motivo: "Grabazioak falta dira",
    },
    {
      id: "irudia" as const,
      descripcion: "Ikusi irudia eta aukeratu hitza",
      habilitada: contenido.imagenes.length > 0,
      motivo: "Irudiak falta dira",
    },
  ];

  const actividadesPuntuables = actividades.filter(
    (actividad) =>
      actividad.habilitada &&
      (VISTAS_INVERSAS_PUNTUABLES as readonly string[]).includes(actividad.id)
  );
  const resultadosCompletos = tieneResultadosCompletos(
    resultados,
    actividadesPuntuables.map((actividad) =>
      clavePasoInversa(actividad.id)
    )
  );
  const media = promedioEstrellas(
    Object.values(resultados).map((resultado) => resultado.estrellas)
  );

  const renderActividad = () => {
    if (vista === "presentacion") {
      return (
        <PasoPresentacionInversa
          key={`presentacion-${intento}`}
          letra={letraActual}
          formato={formato}
          onSiguiente={() => completar("presentacion")}
        />
      );
    }
    if (vista === "entzun") {
      return (
        <PasoElegirInversa
          key={`entzun-${intento}`}
          contrastes={contrastes}
          formato={formato}
          onSiguiente={() => completar("entzun")}
          onMenu={() => completar("entzun")}
          onRepetir={() => setIntento((n) => n + 1)}
          onResultado={registrar("entzun")}
        />
      );
    }
    return (
      <PasoElegirPalabraInversa
        key={`irudia-${intento}`}
        objetivos={contenido.imagenes}
        formato={formato}
        onSiguiente={() => completar("irudia")}
        onMenu={() => completar("irudia")}
        onRepetir={() => setIntento((n) => n + 1)}
        onResultado={registrar("irudia")}
      />
    );
  };


  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col gap-3 p-4 sm:p-6">
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={volver}
          className="touch-target flex items-center gap-1 rounded-xl px-2 text-sm font-semibold text-neutral-600"
        >
          <span aria-hidden="true">←</span> Atzera
        </button>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-neutral-700">Inbertsak</h1>
          <p className="font-lectura text-xl font-bold text-violet-700">
            {letraActual}
          </p>
        </div>
        <span className="w-16" />
      </header>

      <div className="flex justify-center">
        <SelectorFormato formato={formato} onCambiar={cambiarFormato} />
      </div>

      <main className="flex flex-1 flex-col">
        {vista === "menu" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-neutral-800">
                Aukeratu ariketa
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                {formatearTexto(contrastes[0]?.inversa ?? "", formato)} /{" "}
                {formatearTexto(contrastes[0]?.directa ?? "", formato)}
              </p>
              {resultadosCompletos && (
                <div className="mt-2 flex justify-center">
                  <Estrellas valor={media} className="h-5 w-5" />
                </div>
              )}
            </div>

            <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
              {VISTAS_INVERSAS.map((id, indice) => {
                const actividad = actividades.find((a) => a.id === id);
                if (!actividad) return null;
                const hecho = clave(id);
                const resultado = resultados[clavePasoInversa(id)];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => empezar(id)}
                    disabled={!actividad.habilitada}
                    aria-label={`${indice + 1}. ${ETIQUETAS_INVERSAS[id]}`}
                    className={`flex min-h-[132px] flex-col items-center justify-center gap-1 rounded-3xl border-2 p-3 text-center transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${
                      hecho
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-violet-200 bg-violet-50"
                    }`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-sm font-bold text-white">
                      {indice + 1}
                    </span>
                    <span className="text-sm font-semibold leading-tight text-violet-900">
                      {ETIQUETAS_INVERSAS[id]}
                    </span>
                    <span className="text-xs text-neutral-600">
                      {actividad.descripcion}
                    </span>
                    {hecho && (
                      <span className="text-[11px] font-semibold text-emerald-700">
                        Eginda
                      </span>
                    )}
                    {resultado && (
                      <Estrellas valor={resultado.estrellas} className="h-4 w-4" />
                    )}
                    {!actividad.habilitada && (
                      <span className="text-[11px] font-semibold text-neutral-500">
                        {actividad.motivo}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          renderActividad()
        )}
      </main>
    </div>
  );
}
