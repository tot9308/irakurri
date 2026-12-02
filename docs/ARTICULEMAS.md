# Articulemas

> Imágenes de la posición de la boca para cada fonema/vocal.
> Los archivos reales todavía no están subidos; esta ficha fija la ruta y el uso previsto.

## Ubicación

```
public/img/v1/articulemas/{fonema}.png
```

Ejemplos:

```
public/img/v1/articulemas/m.png
public/img/v1/articulemas/a.png
public/img/v1/articulemas/rr.png
public/img/v1/articulemas/tx.png
```

- **Un archivo por sonido**, no por sílaba.
- Para `m + a = ma` se usan `m.png` y `a.png`; **no** se crea `ma.png`.
- El nombre debe coincidir exactamente con el fonema que usa el código: `m`, `k`, `rr`, `ts`, `tx`, `tz`…
- Sin tildes, sin espacios y siempre en minúsculas.
- Se aceptan `png`, `webp`, `jpg`, `jpeg` y `svg`; actualmente las imágenes están en **png**.

## Alias actuales

Hay grafemas que comparten la misma posición de boca y no necesitan archivo propio:

| Grafemas | Articulema que cargan |
|---|---|
| `x`, `z` | `s.png` |
| `ts`, `tz` | `tx.png` |

El mapa está en `lib/articulemas.ts` (`claveArticulema`). Si más adelante se graba un articulema específico para `x`, `z`, `ts` o `tz`, basta con añadir el archivo y quitar o ajustar su alias.

## Inventario actual

Archivos disponibles:

`a, b, d, e, f, g, i, j, k, l, m, n, o, p, r, rr, s, t, tx, u`

Pendientes de audio o de futuras lecciones: `x`, `z`, `ts`, `tz` (usan alias), y `h`/grafemas que aún no forman parte de la progresión.

## Inventario de sonidos

- Vocales: `a`, `e`, `i`, `o`, `u`.
- Consonantes de la progresión: `m`, `k`, `t`, `l`, `b`, `p`, `d`, `n`, `f`, `g`, `r`, `rr`, `j`, `s`, `x`, `z`, `ts`, `tx`, `tz`.
- `x`/`z` reutilizan `s.png`; `ts`/`tz` reutilizan `tx.png`.
- Si más adelante hace falta una variante contextual, se añade un sufijo explícito: `{fonema}-{contexto}.png`. De momento, una imagen base por sonido.

## Uso previsto

| Pantalla | Articulemas |
|---|---|
| `PasoGrafema` | El fonema de la lección, junto a la letra mayúscula/minúscula. |
| `LeccionVisual` | Portada del fonema en las letras que aún no tienen audio. |
| `PasoLetrasVocales` | La vocal actual, junto a la letra. |
| `PasoSilabak` | El fonema y la vocal de la combinación (`m` + `a`), no la sílaba completa. |
| `PasoEscucharVocal` | La vocal objetivo para apoyar la conciencia fonológica. |
| `PasoElegirVocalInicial` | La vocal inicial que se está trabajando. |
| `PasoRepetirVocalPalabra` | La vocal de la actividad, si se decide mostrarla. |

## Requisitos de las imágenes

- Fondo transparente y boca centrada.
- Misma escala, encuadre y estilo en toda la serie.
- Cuadrado, preferiblemente 1024 × 1024 px; si pesa mucho, 512 × 512 px.
- Sin texto dentro de la imagen: el texto lo pone la interfaz en euskera.
- No sustituir un archivo ya publicado con el mismo nombre si puede quedar en caché; para cambios grandes, crear `public/img/v2/articulemas/` y actualizar la ruta en el código.

## Integración actual

Ya existe el helper `lib/articulemas.ts` y el componente `components/fonema/Articulema.tsx`. Están integrados en:

- `PasoGrafema`: presentación de la letra del fonema.
- `LeccionVisual`: portada del fonema sin audio.
- `PasoLetrasVocales`: presentación de cada vocal.
- `PasoSilabak`: articulema del fonema y de la vocal en `m + a = ma`.
- `PasoRepetirVocalPalabra`: apoyo visual de la vocal en la práctica.

Queda pendiente decidir si se muestran también en las actividades de discriminación auditiva (`PasoEscucharVocal` y `PasoElegirVocalInicial`). No se muestran antes de responder para no revelar la respuesta; si se añaden, debería ser como refuerzo después del acierto.
