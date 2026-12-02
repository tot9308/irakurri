# Articulemas

> Imágenes de la posición de la boca para cada fonema/vocal.
> Los archivos reales todavía no están subidos; esta ficha fija la ruta y el uso previsto.

## Ubicación

```
public/img/v1/articulemas/{fonema}.webp
```

Ejemplos:

```
public/img/v1/articulemas/m.webp
public/img/v1/articulemas/a.webp
public/img/v1/articulemas/rr.webp
public/img/v1/articulemas/ts.webp
```

- **Un archivo por sonido**, no por sílaba.
- Para `m + a = ma` se usan `m.webp` y `a.webp`; **no** se crea `ma.webp`.
- El nombre debe coincidir exactamente con el fonema que usa el código: `m`, `k`, `rr`, `ts`, `tx`, `tz`…
- Sin tildes, sin espacios y siempre en minúsculas.
- Se aceptan `webp`, `png`, `jpg`, `jpeg` y `svg`, igual que en las fotos de palabras; se recomienda **webp** o **png**.

## Inventario de sonidos

- Vocales: `a`, `e`, `i`, `o`, `u`.
- Consonantes de la progresión: `m`, `k`, `t`, `l`, `b`, `p`, `d`, `n`, `f`, `g`, `r`, `rr`, `j`, `s`, `x`, `z`, `ts`, `tx`, `tz`.
- Si más adelante hace falta una variante contextual, se añade un sufijo explícito: `{fonema}-{contexto}.webp`. De momento, una imagen base por sonido.

## Uso previsto

| Pantalla | Articulemas |
|---|---|
| `PasoGrafema` | El fonema de la lección, junto a la letra mayúscula/minúscula. |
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

## Integración pendiente

Cuando estén los archivos, hace falta:

1. Un helper de rutas con fallback de extensión, similar a `rutaImagenPalabra`.
2. Un componente `Articulema` con placeholder si falta el archivo.
3. Colocarlo en las pantallas de la tabla anterior sin tapar la letra ni el audio.
