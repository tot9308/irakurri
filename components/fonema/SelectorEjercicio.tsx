"use client";

import { Estrellas } from "@/components/ui/Estrellas";
import { IconoCheck, IconoImagen, IconoRepetir } from "@/components/ui/Iconos";
import { ETAPAS, indiceGlobal, type ColorEtapa } from "@/lib/leccion/etapas";
import { promedioEstrellas } from "@/lib/leccion/resultado";
import type { ResultadoProgreso } from "@/lib/progreso";
import { tieneResultadosCompletos } from "@/lib/progreso";
import {
  ETIQUETAS_INVERSAS,
  VISTAS_INVERSAS,
  clavePasoInversa,
  type VistaInversa,
} from "@/lib/leccion/inversas";
import {
  hayAudioInversas,
  palabrasConImagenDeLetra,
  tieneInversas,
} from "@/lib/inversas";
import { ETIQUETAS_CORTAS, PASOS, PASOS_PUNTUABLES, type PasoId } from "@/lib/leccion/pasos";
interface SelectorEjercicioProps {
  fonema: string;
  pasosCompletados: string[];
  secuenciaCompletada: boolean;
  palabrasHechas: number;
  totalPalabras: number;
  resultados?: Record<string, ResultadoProgreso>;
  onLeccion: (paso: PasoId) => void;
  onSecuencia: () => void;
  onPalabras: () => void;
  onInversas?: (vista: VistaInversa) => void;
  onAtras: () => void;
}

const ESTILOS: Record<
  ColorEtapa,
  { borde: string; fondo: string; texto: string; insignia: string }
> = {
  primary: {
    borde: "border-primary-300",
    fondo: "bg-primary-50",
    texto: "text-primary-800",
    insignia: "bg-primary-700",
  },
  amber: {
    borde: "border-amber-300",
    fondo: "bg-amber-50",
    texto: "text-amber-900",
    insignia: "bg-amber-600",
  },
  emerald: {
    borde: "border-emerald-300",
    fondo: "bg-emerald-50",
    texto: "text-emerald-900",
    insignia: "bg-emerald-600",
  },
  violet: {
    borde: "border-violet-300",
    fondo: "bg-violet-50",
    texto: "text-violet-900",
    insignia: "bg-violet-700",
  },
};

/**
 * Menu por etapas (opcion C: por dificultad): Hasi, Finkatu, Erabili.
 * En n, l, r y s se anade un cuarto bloque independiente: Inbertsak.
 * Los pasos conservan su numeracion global 1..10.
 */
export function SelectorEjercicio({
  fonema,
  pasosCompletados,
  secuenciaCompletada,
  palabrasHechas,
  totalPalabras,
  resultados = {},
  onLeccion,
  onSecuencia,
  onPalabras,
  onInversas,
  onAtras,
}: SelectorEjercicioProps) {
  const sinPalabras = totalPalabras === 0;
  const pasosLetraCompletados = PASOS.filter((paso) =>
    pasosCompletados.includes(paso)
  ).length;
  const mediaEstrellas = promedioEstrellas(
    Object.values(resultados).map((resultado) => resultado.estrellas)
  );
  const resultadosCompletos = tieneResultadosCompletos(
    resultados,
    PASOS_PUNTUABLES
  );
  const letraInversa = tieneInversas(fonema) ? fonema : null;
  const inversasDisponibles: Record<VistaInversa, boolean> = {
    presentacion: true,
    entzun: letraInversa ? hayAudioInversas(letraInversa) : false,
    irudia: letraInversa
      ? palabrasConImagenDeLetra(letraInversa).length > 0
      : false,
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col justify-center gap-5 p-4 sm:p-6">
      <header className="relative text-center">
        <button
          type="button"
          onClick={onAtras}
          className="touch-target absolute left-0 top-0 flex items-center gap-1 rounded-xl px-2 text-sm font-semibold text-neutral-600"
        >
          <span aria-hidden="true">←</span> Atzera
        </button>
        <h1 className="text-lg font-semibold text-neutral-600">Aukeratu ariketa</h1>
        <p className="mt-1 font-lectura text-4xl font-bold text-primary-700">{fonema}</p>
        <p className="mt-1 text-xs font-semibold text-neutral-500">
          {pasosLetraCompletados}/{PASOS.length} ikasita
        </p>
        {resultadosCompletos && (
          <div className="mt-1 flex justify-center">
            <Estrellas valor={mediaEstrellas} className="h-5 w-5" />
          </div>
        )}
      </header>

      {ETAPAS.map((etapa, indiceEtapa) => {
        const estilos = ESTILOS[etapa.color];
        const pasosEtapa = etapa.items.flatMap((item) =>
          item.tipo === "paso" ? [item.paso] : []
        );
        const hechos = pasosEtapa.filter((paso) => pasosCompletados.includes(paso)).length;

        return (
          <section key={etapa.id} aria-labelledby={`etapa-${etapa.id}`}>
            <h2
              id={`etapa-${etapa.id}`}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wide ${estilos.texto}`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs text-white ${estilos.insignia}`}
              >
                {indiceEtapa + 1}
              </span>
              {etapa.nombre}
              <span className="ml-auto text-xs font-semibold normal-case text-neutral-500">
                {hechos}/{pasosEtapa.length}
              </span>
            </h2>
            <p className="mb-2 text-xs text-neutral-500">{etapa.descripcion}</p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {etapa.items.map((item) => {
                if (item.tipo === "practica" && item.practica === "segida") {
                  return (
                    <button
                      key="practica-segida"
                      type="button"
                      onClick={onSecuencia}
                      className={`flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-center transition-colors active:scale-95 ${estilos.borde} ${estilos.fondo}`}
                    >
                      <IconoRepetir className={`h-7 w-7 ${estilos.texto}`} />
                      <span className={`text-sm font-semibold leading-tight ${estilos.texto}`}>
                        Segida
                      </span>
                      {secuenciaCompletada && (
                        <span className="text-[10px] font-semibold text-emerald-700">
                          Eginda
                        </span>
                      )}
                    </button>
                  );
                }

                if (item.tipo === "practica") {
                  return (
                    <button
                      key="practica-hitzak"
                      type="button"
                      onClick={onPalabras}
                      disabled={sinPalabras}
                      className={`flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-center transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${estilos.borde} ${estilos.fondo}`}
                    >
                      <IconoImagen className={`h-7 w-7 ${estilos.texto}`} />
                      <span className={`text-sm font-semibold leading-tight ${estilos.texto}`}>
                        Hitzak
                      </span>
                      {!sinPalabras && (
                        <span className="text-[10px] font-semibold text-neutral-500">
                          {palabrasHechas}/{totalPalabras}
                        </span>
                      )}
                    </button>
                  );
                }

                const paso = item.paso;
                const hecho = pasosCompletados.includes(paso);
                const resultado = resultados[paso];
                return (
                  <button
                    key={paso}
                    type="button"
                    onClick={() => onLeccion(paso)}
                    aria-label={`${indiceGlobal(paso)}. ${ETIQUETAS_CORTAS[paso]}`}
                    className={`flex min-h-[88px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 p-2 text-center transition-colors active:scale-95 ${estilos.borde} ${estilos.fondo} ${
                      hecho ? "ring-1 ring-emerald-400" : ""
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                        hecho ? "bg-emerald-600" : estilos.insignia
                      }`}
                    >
                      {hecho ? <IconoCheck className="h-4 w-4" /> : indiceGlobal(paso)}
                    </span>
                    <span className={`text-sm font-semibold leading-tight ${estilos.texto}`}>
                      {ETIQUETAS_CORTAS[paso]}
                    </span>
                    {resultado ? (
                      <Estrellas valor={resultado.estrellas} className="h-4 w-4" />
                    ) : hecho ? (
                      <span className="text-[10px] font-semibold text-emerald-700">
                        Eginda
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {tieneInversas(fonema) && onInversas && (
        <section aria-labelledby="etapa-inbertsak">
          <h2
            id="etapa-inbertsak"
            className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wide ${ESTILOS.violet.texto}`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs text-white ${ESTILOS.violet.insignia}`}
            >
              {ETAPAS.length + 1}
            </span>
            Inbertsak
            <span className="ml-auto text-xs font-semibold normal-case text-neutral-500">
              {VISTAS_INVERSAS.filter((vista) =>
                pasosCompletados.includes(clavePasoInversa(vista))
              ).length}/{VISTAS_INVERSAS.length}
            </span>
          </h2>
          <p className="mb-2 text-xs text-neutral-500">
            Bokala lehenengo, kontsonantea gero: {`${fonema}a`} / {`a${fonema}`}.
          </p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {VISTAS_INVERSAS.map((vista, indice) => {
              const hecho = pasosCompletados.includes(clavePasoInversa(vista));
              const disponible = inversasDisponibles[vista];
              const resultado = resultados[clavePasoInversa(vista)];
              return (
                <button
                  key={vista}
                  type="button"
                  onClick={() => onInversas(vista)}
                  disabled={!disponible}
                  className={`flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-center transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${ESTILOS.violet.borde} ${ESTILOS.violet.fondo} ${
                    hecho ? "ring-1 ring-emerald-400" : ""
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                      hecho ? "bg-emerald-600" : ESTILOS.violet.insignia
                    }`}
                  >
                    {hecho ? <IconoCheck className="h-4 w-4" /> : indice + 1}
                  </span>
                  <span className={`text-sm font-semibold leading-tight ${ESTILOS.violet.texto}`}>
                    {ETIQUETAS_INVERSAS[vista]}
                  </span>
                  {resultado ? (
                    <Estrellas valor={resultado.estrellas} className="h-4 w-4" />
                  ) : hecho ? (
                    <span className="text-[10px] font-semibold text-emerald-700">
                      Eginda
                    </span>
                  ) : null}
                  {!disponible && (
                    <span className="text-[10px] font-semibold text-neutral-500">
                      {vista === "entzun" ? "Audioa falta da" : "Irudiak falta dira"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

