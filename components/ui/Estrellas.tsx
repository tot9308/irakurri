import { IconoEstrella } from "@/components/ui/Iconos";

interface EstrellasProps {
  /** Puede ser una media con decimales; se redondea a media estrella. */
  valor: number;
  className?: string;
}

function EstrellaParcial({
  relleno,
  className,
}: {
  relleno: number;
  className: string;
}) {
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <IconoEstrella className="!h-full !w-full text-neutral-200" />
      {relleno > 0 && (
        <span
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${relleno * 100}%` }}
        >
          <IconoEstrella className="!h-full !w-full text-amber-400" />
        </span>
      )}
    </span>
  );
}

/**
 * Tres estrellas con relleno fraccionario. Se usa para una media y para
 * resultados completos, sin mostrar notas numericas al nino.
 */
export function Estrellas({ valor, className = "h-5 w-5" }: EstrellasProps) {
  const redondeado = Math.round(valor * 2) / 2;
  return (
    <span
      role="img"
      aria-label={`${redondeado} izar`}
      className="inline-flex items-center gap-0.5"
    >
      {[1, 2, 3].map((posicion) => {
        const relleno = Math.max(0, Math.min(1, redondeado - (posicion - 1)));
        return (
          <EstrellaParcial
            key={posicion}
            relleno={relleno}
            className={className}
          />
        );
      })}
    </span>
  );
}
