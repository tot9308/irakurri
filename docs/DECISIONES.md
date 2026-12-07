# Irakurri — decisiones, pendientes y fases

> Documento de referencia del proyecto. Si algo aquí contradice `.clinerules`, manda `.clinerules`.
> Última actualización: 4 de diciembre de 2026.

## 1. Estado actual

- **Modo invitado**: letras `m, b, k, l, t` con audio y lección de 12 pasos + `Segida` + `Hitzak`. Las pseudopalabras de `b` y `l` ya están completas y se generan uniendo sus sílabas grabadas.
- **Vocales**: audio de `a, e, i, o, u` listo; sección `Bokalak`, con selector de formato de letra y **seis actividades**: letra/trazo, repetir letra + palabra, escuchar letra, vocal inicial, buscar la vocal y memoria de secuencia. Pendientes las grabaciones completas de las 20 palabras (ver `docs/AUDIO-VOCALES.md`); la cuarta de `i` es `ilargia`. La lista completa de grabación, con lo que ya existe y lo que falta, está en `docs/AUDIO-GRABACION.md`.
- **Inbertsak**: módulo visual de sílabas inversas para `n`, `l`, `r` y `s`, con presentación, discriminación auditiva preparada e imagen + palabra. La discriminación queda pendiente de las grabaciones humanas; el ejercicio de imagen de `l` queda pendiente de vocabulario con imagen.
- **Vista previa sin audio**: letras y grupos que todavía no tienen lección completa (`p, d, n, f, g, r, rr, j, sxz, tstxtz, ar, asaz, trabadak-r, trabadak-l`) con tres ejercicios visuales (`Irakurri hitzak`, `Aukeratu irudia` y `Aukeratu hitza`). `Aukeratu irudia` y `Aukeratu hitza` filtran por progresión; `Irakurri hitzak` usa hasta seis palabras con imagen para no quedarse en una sola. La presentación de la letra y los articulemas tampoco pasan por ese filtro. No marca progreso de la lección completa.
- **Modo Gela**: no implementado. El esquema SQL (`supabase/migrations/0001_initial_schema.sql`) y las políticas RLS existen, pero **Supabase no está conectado** y `/login` todavía no existe.
- **Tests**: 130 unitarios (Vitest) y 32 e2e (Playwright).

## 2. Decisiones cerradas

### Producto

| Decisión | Detalle |
|---|---|
| Idioma de la UI | Euskera batua. Castellano solo para orientación a adultos si hiciera falta. |
| Evaluación | Sin notas numéricas, sin rankings, sin comparaciones sociales. Feedback neutro (`Oso ondo!` / `Saiatu berriro`). |
| Cuentas | Solo el adulto tiene cuenta. El niño no tiene email. |
| Progreso en invitado | Anónimo en `localStorage`, clave versionada `irakurri:invitado:v1`. |
| Orden fonológico | `m, k, t, l, b, p, d, n, f, g, r, rr, j, s, x, z, ts, tx, tz`. |
| Vocales | Sección propia antes de la `m`; palabras grabadas completas, nunca concatenadas (ver `docs/AUDIO-VOCALES.md`). |
| Alcance actual | `m`, `b`, `k`, `l` y `t` tienen audio y lección de 12 pasos, con pseudopalabras completas generadas desde sus sílabas. Las demás letras y grupos pueden tener **vista previa visual** (palabra + imagen) sin audio, pero no lección completa hasta que existan sus grabaciones. |

### Vocales

- **Seis actividades**, en este orden: `Letra eta trazoa`, `Errepikatu: letra + hitza`, `Entzun letra eta aukeratu`, `Entzun hitza eta aukeratu bokala`, `Aurkitu bokala` y `Gogoratu bokalak`.
- **Aurkitu bokala:** cuadrícula de **25 letras** (5×5) con **5 copias** de la vocal objetivo, repartidas entre las otras cuatro vocales. Son **5 rondas**, una por vocal. Hay que pulsar **las cinco copias**: cada acierto se queda marcado y, al completarlas todas, avanza sola. Si falla, se marca y se permite reintentar. La cuadrícula usa más separación entre letras para facilitar el toque.
- **Gogoratu bokalak:** primero aparece `Hasi`; al pulsarlo se muestran las vocales con una **cuenta atrás** (3 s, 3,5 s o 4 s) y después se ocultan. Hay **2 rondas de 2 vocales**, **4 rondas de 3 vocales** y **6 rondas de 4 vocales**. Las vocales de una ronda **no se repiten**, para centrar la tarea en el orden. Los botones de respuesta están siempre en orden `a e i o u`; `Berriz ikusi` repite la presentación.
- Ninguna de las dos actividades usa TTS: la primera reutiliza las grabaciones humanas de las vocales; la segunda es visual y no necesita audio.

### Resultados y estrellas

- Los ejercicios evaluables guardan en el progreso local `resultados[actividad]` con la **mejor** estrella histórica, la última, los aciertos y el total. Repetir un ejercicio no baja la mejor marca.
- La media de una letra se calcula solo con los ejercicios evaluables y **solo se muestra cuando están completados todos los puntuables disponibles de esa sección**. Se representa con estrellas (incluida media estrella), nunca con una nota numérica ni un ranking. Las estrellas individuales de cada ejercicio sí se ven en cuanto termina ese ejercicio.
- `Errepikatu`, `Segida` y las presentaciones no generan estrellas: no tienen corrección automática. `Hitzak` sí cierra con estrellas al completar la lectura de sus seis palabras; no hay respuesta incorrecta que penalizar.
- La vista previa visual sin audio no escribe resultados; cuando la letra tenga audio se activará su progreso completo.
- La capa `registrarResultado` está separada del almacenamiento para poder sustituir `localStorage` por Supabase en Modo Gela.

### Pedagogía de una letra

Orden de la lección (12 pasos), con `Segida` como práctica tras las sílabas:

1. **Grafema**: letra + sonido aislado + pizarra libre, como en `Bokalak`; se muestran **primero la mayúscula y después la minúscula**, sin selector. El orden del trazo lo enseña un adulto.
2. **Silabak**: `m + a = ma` explícito, vocal a vocal. El audio suena **`m` → `a` → `ma`**, no solo la sílaba completa.
3. **Errepikatu**: primero las 5 sílabas en orden (`ma…mu`) y después las mismas desordenadas; el niño repite en voz alta.
4. **Hitza**: palabra-ancla que empieza por la sílaba (imagen + palabra escrita + audio de palabra; la sílaba se puede escuchar con un toque).
5. **Silaba hitzetan**: palabras reales de `pres`; suena la palabra, se ve la imagen y la sílaba clave aparece en rojo. Es el sexto botón de `Hasi` porque `Segida` también ocupa un botón.
6. **Entzun eta aukeratu**: suena una sílaba y se elige entre las 5 (`ma…mu`). 12 rondas; **no hay botón de avance**: al acertar se muestra `Oso ondo!` y avanza solo tras un segundo.
7. **Aukeratu lehen silaba**: suena una palabra de `pres`, se ve su imagen y se elige su sílaba inicial entre las sílabas que se están trabajando.
8. **Entzun pseudohitzak**: una pseudopalabra cada vez; se escucha, se lee y se repite; avanza sola.
9. **Aukeratu pseudohitza**: suena una pseudopalabra y se elige cómo se escribe entre 4 opciones (6 rondas); avanza sola al acertar.
10. **Irakurri hitzak**: hasta seis palabras de `irakurri` con audio; si hay foto se muestra y, si no, queda solo la palabra. El niño lee en voz alta y el ejercicio cierra con estrellas al completar las seis.
11. **Aukeratu irudia**: palabra escrita + 3 fotos; elige la correcta; avanza sola al acertar.
12. **Aukeratu hitza**: aparece una foto y se elige la palabra correcta entre 3 opciones; avanza sola al acertar.

`Segida` (secuencia acumulativa) se practica **después del paso 2**, cuando ya se conocen las sílabas.

Reglas:

- Un error **nunca** bloquea: se marca y se limpia solo.
- En `Hitzak` (constructor), la palabra objetivo **no se escribe** hasta acertar.
- El niño puede repetir audio tantas veces como quiera.
- Los pasos completados se guardan y la lección **retoma en el primer paso pendiente**.
- El menú permite **entrar a cualquier paso** para repetirlo suelto.
- **Resultado con estrellas** en los pasos con corrección (6, 7, 9, 11 y 12) y en `Hitzak` (10) al completar la lectura: 3 estrellas si todo bien, 2 si se acierta la mitad o más, 1 si menos de la mitad. Nunca se muestran notas numéricas ni rankings.
- La pantalla de resultado ofrece `Hurrengo ariketa` y `Menua`; en el último paso, `Berriz hasi` y `Menua`.
- Al terminar `Segida`, `Hurrengo ariketa` continúa en el paso 3 (`Errepikatu`).
- En el constructor `Hitzak`, la palabra objetivo **suena sola al entrar y al cambiar de palabra** (1,5 s de margen), siempre con la **grabación real**; si el niño ya ha tocado una sílaba, no se pisa su audio.
- **Vocabulario por progresión:** los ejercicios de discriminación (`Aukeratu irudia`, `Aukeratu hitza`, sílaba inicial, etc.) usan solo grafemas ya trabajados. `Hitzak` y la vista previa visual de lectura usan la lista completa disponible para no quedarse con una sola palabra; la presentación de la letra y los articulemas tampoco pasan por ese filtro.
- Los pasos **Errepikatu**, **Hitza** y **Entzun pseudohitzak** usan el reproductor de `Segida`: play/pausa, stop, repetir, saltar y velocidad (la velocidad solo cambia la pausa entre audios). El avance es **automático**; `Hurrengo ariketa` se habilita al completar la secuencia.
- En esas prácticas, `Errepikatu` reinicia **toda la serie** desde el primer elemento, no solo el último; `Aurrekoa` retrocede un elemento de la serie.
- En `Errepikatu` no hay cajas azules: la sílaba activa **crece** y se colorea; las demás quedan neutras. La fase 2 usa una mezcla determinista de las mismas 5 sílabas. Entre la fase ordenada y la desordenada **se detiene** y espera a que el adulto pulse `Jarraitu`; no encadena sola.
- En `Hitza` y `Entzun pseudohitzak` solo se muestra el elemento que suena; al terminar, aparece el siguiente.
- En `Errepikatu`, `Hitza` y `Entzun pseudohitzak`, la velocidad **1x** se ha calibrado para que suene como antes sonaba **0,75x**. La velocidad sigue cambiando solo la pausa, nunca el audio.
- En el constructor `Hitzak` hay selector de velocidad con **0,75x por defecto**; ajusta la espera de entrada, la pausa entre sílabas cuando no hay grabación completa y la espera tras acertar. Tampoco ralentiza el audio.
- Al terminar: pantalla de cierre sin notas (`Berriz hasi` / `Menua`).

### Inversas

- **Letras:** `n`, `l`, `r` y `s`.
- **Acceso doble:** cuarto bloque dentro de esas letras + módulo global `Inbertsak` junto a todas las letras.
- **No se añaden a los 12 pasos:** la lección de la letra sigue intacta; el módulo tiene su propio progreso.
- **Tres ejercicios:** `Aurkezpena`, `Entzun eta aukeratu` e `Irudia eta hitza`.
- **Sin cuarto ejercicio** por ahora.
- **Sin trabadas:** quedan fuera de este módulo.
- El ejercicio auditivo no se abre hasta que existan las grabaciones humanas de `inversas/{silaba}.mp3`.
- Contenido y estado: `docs/INVERSAS.md`.

### Menú de ejercicios (por etapas)

Estructura elegida (**opción C, por dificultad**), con todos los botones visibles y color por etapa:

| Etapa | Color | Botones |
|---|---|---|
| **1 · Hasi** | azul | Grafema · Silabak · **Segida** · Errepikatu · Hitza · **Silaba hitzetan** |
| **2 · Finkatu** | ámbar | Entzun eta aukeratu · **Lehen silaba** · Entzun pseudohitzak · Aukeratu pseudohitza |
| **3 · Erabili** | verde | Irakurri hitzak · Aukeratu irudia · **Aukeratu hitza** · **Hitzak** (constructor) |

- Los pasos conservan su **numeración global 1..12** (Hasi 1-5, Finkatu 6-9, Erabili 10-12).
- La cabecera muestra el total `n/12 ikasita`; cada etapa muestra su propio `n/m`.
- El paso `Hitza` (singular) no debe confundirse con el nivel `Hitzak` (plural).
- La estructura vive en `lib/leccion/etapas.ts` (datos + helpers testeables).

### Categorías de palabras y repasos

- **`pres`**: palabras reales para presentar la sílaba dentro de la palabra. Alimenta `Silaba hitzetan` y `Aukeratu lehen silaba`.
- **`irakurri`**: palabras para el bloque `Erabili` (`Irakurri hitzak`, `Aukeratu irudia`, `Aukeratu hitza` y el constructor). Una palabra puede estar en las dos categorías.
- Los repasos cada tres letras (`mtk`, `lbp`, `dnf`, `grj`) se construyen uniendo las listas `irakurri` de sus letras, sin duplicados. `sxz` y `tstxtz` funcionan además como grupos de lectura propios. Cada repaso incluye `Irakurri hitzak` (hasta seis palabras), `Aukeratu irudia` y `Aukeratu hitza`; el cierre es local, sin persistir progreso.
- Las listas editoriales viven en `PALABRAS_PRES` y `PALABRAS_IRAKURRI` (`lib/palabras.ts`); no se mezclan con la vista previa visual.


| Decisión | Detalle |
|---|---|
| Stack | Next.js App Router + TypeScript + Tailwind v4 (CSS-first, `@theme` en `app/globals.css`; sin `tailwind.config`). |
| UI | Sin librerías de UI ni de animación. Iconos SVG propios (`components/ui/Iconos.tsx`). Animaciones con CSS y Web Animations API. |
| Audio | **Nunca TTS en runtime.** Audio estático, versionado e inmutable. |
| Reproducción | Un `HTMLAudioElement` por clave, precargado y reutilizado. La secuencia encadena por `onended`. |
| Velocidad | 0,5 / 0,75 / 1 / 1,25 / 1,5. Afecta **solo a la pausa**, nunca a `playbackRate`. |
| Táctil | Un toque para elegir y colocar; sin drag&drop. Objetivos ≥64 px (acciones 88 px). Sin depender de `hover`. |
| Accesibilidad | Botones nativos, `aria-live` para la sílaba actual, `prefers-reduced-motion`. |
| Persistencia | Lectura segura en SSR, saneado de JSON corrupto, tolerancia a cuota llena. |
| Nomenclatura del código | Español (archivos, tipos, comentarios). |
| Tipografía de lectura | **Edelfontmed** (`font-lectura`) para grafemas, sílabas, palabras y pseudopalabras; UI en la sans del sistema. El archivo va en `public/fonts/edelfontmed.woff2` (o `.ttf`), con `local()` como respaldo. En palabras y pseudopalabras se usa `tracking-tight` (−0,025em) para acercar las letras sin romper las uniones; el espaciado amplio se reserva para listas de letras. |

### Vocales (F1.5)

Sección `Bokalak`, antes de la `m`, con seis actividades:

1. **Letra eta trazoa**: se muestran la mayúscula y la minúscula reales de **Edelfontmed**, seguidas y sin elegir, con su sonido; después se repasa libremente en una pizarra. **No se muestra un orden de trazo automático**: el orden lo enseña un adulto. No hay corrección automática del trazo.
2. **Errepikatu: letra + hitza**: suena la letra y la palabra ancla de esa vocal; el niño repite en voz alta. Usa el reproductor de práctica (play/pausa, stop, repetir, saltar, velocidad).
3. **Entzun letra eta aukeratu**: suena una vocal y se elige su grafía entre las cinco.
4. **Entzun hitza eta aukeratu bokala**: suenan las palabras y se elige la vocal inicial; 20 rondas, una por palabra.
5. **Aurkitu bokala**: cuadrícula de 25 letras con cinco copias de la vocal que suena; se deben encontrar las cinco.
6. **Gogoratu bokalak**: secuencias de 2, 3 y 4 vocales que se muestran con cuenta atrás y después se reproducen con los botones fijos.

- Las actividades 2 y 4 se habilitan cuando existen las **20 grabaciones completas** de palabras en `public/audio/v2/palabras/`. Hasta entonces aparecen deshabilitadas con `Grabazioak falta dira`.
- En la pizarra se ve el glifo en gris para repasar; no se muestran flechas, números ni animación. La nota `Heldu batek lagundu dezake trazoa egiten` recuerda que el orden lo puede enseñar un adulto.
- **La visualización automática del orden de trazo queda pospuesta.** Edelfontmed es una fuente de lectura con rabitos y espirales; extraer el orden del esqueleto no da un orden pedagógico fiable. Cuando se retome, habrá que usar tarjetas revisadas por un docente, un vídeo real o una fuente de trazo específica, no el esqueleto del glifo.
- **Formato de lectura** en `Bokalak` y en la lección de consonantes: `Minuskula`, `Maiuskula` y `Nahasia`, persistido en `localStorage` con la clave `irakurri:formato:v1`. Por defecto se usa **`Nahasia`**. En `Nahasia` se mezclan **palabras completas**, no letras dentro de una palabra (`ma ME mi MO`, no `mU`); la mezcla es pseudoaleatoria y determinista, y la semilla permite variarla en listas y cuadrículas. La actividad 1 de `Bokalak` muestra mayúscula y minúscula seguidas, sin selector propio.
- Ninguna palabra de vocales se genera ni se monta con sílabas.
- Palabras: `atea, arraina, armiarma, astoa`; `elefantea, erlea, etxea, eskua`; `igela, iglu, izarra, ilargia`; `oilarra, otsoa, ogia, oina`; `untxia, urdina, ura, usoa`.
- Anclas de la actividad 2: `atea`, `elefantea`, `igela`, `oilarra`, `untxia`.

### Vista previa sin audio (F2.0)

Mientras no existan las grabaciones, las letras y grupos sin audio tienen una vista previa **solo visual**:

- En `/invitado`, sección `Irudia eta hitza · Audioa gabe`, con las letras y grupos que tienen **al menos 3 palabras con foto**.
- Tres ejercicios: `Irakurri hitzak` (palabra + imagen, sin botón `Entzun`), `Aukeratu irudia` (palabra escrita → elegir entre 3 fotos) y `Aukeratu hitza` (foto → elegir palabra).
- No se marcan pasos de la lección completa ni se escribe en `localStorage`; al llegar el audio, la lección de 12 pasos se activa sin tocar estos datos.
- `Palabra.imagenKey` marca que la foto existe en `public/img/v1/palabras`. `palabrasConImagen(fonema)` y `fonemasConImagen()` son la base de esta vista.
- Actualmente hay 93 palabras con `imagenKey` real. Quedan sin foto `bikotea`, `jarabea` y `polita`; no se ofrecen en la vista visual.
- La lección completa usa `irakurri` para `Erabili` y `pres` para las dos presentaciones nuevas.

### Audio y assets

| Recurso | Ruta | Nota |
|---|---|---|
| Sílabas | `public/audio/v2/{fonema}/{silaba}.mp3` | p. ej. `m/ma.mp3` |
| Fonema aislado | `public/audio/v2/{fonema}/{fonema}.mp3` | `m/m.mp3` |
| Vocales | `public/audio/v2/vocales/{vocal}.mp3` | compartidas entre fonemas |
| Palabras | `public/audio/v2/{fonema}/{palabra}.mp3` | grabación completa; **nunca** concatenada |
| Palabras nuevas | `public/audio/v2/palabras/{palabra}.mp3` | **una sola grabación compartida** por palabra, aunque aparezca en varias lecciones |
| Pseudopalabras | `public/audio/v2/pseudohitzak/{pseudopalabra}.mp3` | grabación completa o TTS pregenerado; normalizado |
| Fotos | `public/img/v1/palabras/{palabra}.png` | también se aceptan webp/jpg/jpeg/svg |
| Articulemas | `public/img/v1/articulemas/{fonema}.png` | una imagen por sonido; `x`/`z` usan `s`, `ts`/`tz` usan `tx` |
| Manifest | `lib/audio-provider/manifest.ts` | duraciones reales medidas con `ffprobe` |
| Verificación | `npm run audio:check` | claves ↔ archivos, duración, silencios, formato |
| Lista de grabación | `docs/AUDIO-GRABACION.md` | inventario completo de fonemas, sílabas, pseudopalabras y palabras, con estado actual |
| Generación | `npm run audio:generar` | pseudopalabras de `m`, `b`, `k`, `l` y `t` uniendo sus sílabas; las palabras nunca se generan, se graban |
| Normalización | `node scripts/normalizar-audio.mjs` | recorta y unifica todo el audio; guarda copia en `originales/` |

- **Versión activa:** `VERSION_AUDIO = "v2"`. Las URLs son `/audio/v2/...`; la `v1` queda como histórica para no romper cachés antiguas.
- **Todo el audio de producción está normalizado**: mono 44,1 kHz, sin silencio inicial ni cola (sílabas 261–387 ms, palabras 286–692 ms, vocales 129–201 ms, pseudopalabras 513–952 ms). Las pseudopalabras llevan una separación de 200 ms entre sílabas para que se distingan bien.
- La fuente **Edelfontmed** está en `public/fonts/edelfontmed.ttf` y se sirve por `@font-face`.
- Las palabras se ofrecen en la lección si existe su audio completo. En el **constructor** se ofrecen seis palabras por letra, ordenadas primero las que tienen más fichas con audio; si una sílaba no tiene grabación propia, se usa la misma sílaba grabada en otra letra y, como último recurso, suena la palabra completa.

- **Las 8 palabras son grabaciones reales** (`ama`, `amama`, `mamua`, `mimo`, `momia`, `umea`, `meloi`, `musu`), normalizadas a 44,1 kHz y sin silencios de cola. Las tomas nuevas del 1/12/2026 están normalizadas; las versiones anteriores quedan en `public/audio/v1/m/originales/`.
- **Ninguna palabra se construye uniendo sílabas**. Si falta la grabación completa, la palabra no se ofrece; se pide la grabación al equipo. El runtime tampoco hace fallback a sílabas para palabras.
- Las **pseudopalabras** son la excepción: se generan offline uniendo las sílabas grabadas de la letra (`npm run audio:generar`) y quedan como audio estático en `public/audio/v2/pseudohitzak/`. La lista única está en `lib/leccion/pseudopalabras.json`; `m`, `b`, `k`, `l` y `t` tienen seis cada una. El runtime usa el archivo generado y solo recurre a la concatenación de sílabas como respaldo si faltara.
- Las **pseudopalabras actuales** están normalizadas (mono 44,1 kHz). El lote anterior era TTS y queda como histórico; el orden de referencia era `memi, memu, mumo, mimu, moma, mume` + un séptimo `mume` duplicado descartado en `pruebas/pseudohitzak/extra-7-mume.mp3`.
- Las **vocales actuales** son grabación humana entregada el 1/12/2026; sustituyen al TTS anterior y están normalizadas. Los recortes antiguos quedan en `vocales/originales/`.
- **Contenido de las consonantes**: las listas normalizadas están en `docs/VOCABULARIO.md` (109 entradas, 106 palabras únicas). No se cargan en la UI hasta que existan audio e imagen.
- La cuarta palabra de la `i` es **`ilargia`**.
- Las palabras nuevas compartidas entre lecciones (`atea`, `arraina`, `ura`) usan **una sola grabación** `palabras/{id}.mp3` y una sola imagen.
- En `r` y `rr` **no se salta** el paso `Hitza`: se buscará la sílaba en cualquier posición de la palabra, no solo al inicio.
- Los grupos de repaso `mtk`, `lbp`, `dnf`, `grj`, `sxz` y `tstxtz` están concretados a partir de las listas `irakurri`; `h` no tiene palabras por ahora.
- **Audio de `t`, `k`, `l` y `b`**: ya están integrados letra, sílabas, palabras y pseudopalabras; por eso las cinco letras aparecen en el selector de fonemas.
- **Imágenes de `b` y `p`**: están subidas las palabras base y asociadas en `PALABRAS`; `p` sigue sin audio, así que solo tiene vista previa visual. `bikotea`, `jarabea`, `tipula`, `potolo` y `polita` siguen pendientes de imagen.

#### Requisitos de una sílaba para concatenar

| Parámetro | Objetivo |
|---|---|
| Silencio inicial | 0–30 ms |
| Silencio final | 0–50 ms |
| Duración útil | 250–400 ms |
| Formato | mono, 44,1 kHz, MP3 96–128 kbps |
| Volumen | homogéneo entre sílabas (~−16 LUFS) |
| Voz | misma persona y tono en todas las sílabas |

- El generador recorta **ambos extremos** de cada sílaba y las une con un **silencio de separación** (200 ms por defecto, configurable con `--gap=<ms>`). No se usa `acrossfade`: las sílabas deben oírse separadas.
- Herramientas: `node scripts/analizar-audio.mjs` (mide silencios) y `node scripts/probar-concatenacion.mjs` (genera variantes en `public/audio/v1/pruebas/`, excluida de la validación).

### Datos y privacidad

- RLS obligatoria desde la primera migración.
- Nombres reales permitidos en Gela; sin datos sensibles más allá de lo necesario.
- El modo invitado no envía datos a ningún servidor.


## 3. Inventario de la letra `m`

- Sílabas: `ma, me, mi, mo, mu` + fonema aislado `m`.
- Palabras validadas (con foto): `mamua`, `umea`, `mimo`, `ama`, `amama`, `momia`, `meloi`, `musu`.
- Palabras-ancla por sílaba: `ma → mamua`, `me → meloi`, `mi → mimo`, `mo → momia`, `mu → musu`.
- Pseudopalabras: `memi, mimu, mumo, moma, memu, mume`.

## 4. Pendientes

| # | Tipo | Pendiente | Responsable |
|---|---|---|---|
| 1 | Contenido | Audios de las sílabas `loi` y `su` para poder construir `meloi` y `musu` en `Hitzak` | Equipo |
| 2 | Decisión | ¿`Hurrengo ariketa` de `Segida` al terminar debe ir al paso 3 o al menú? (ahora va al paso 3) | Equipo |
| 3 | Calidad | Revisar de oído las pseudopalabras generadas desde sílabas y ajustar el crossfade si alguna unión suena artificial | Equipo |
| 4 | Producto | Completar `Bokalak`: integrar las grabaciones de palabras y validar el trazo con niños | Equipo |
| 5 | Producto | Extender el selector de formato a más ejercicios si se detecta necesidad; en `Bokalak` y en la `m` ya está integrado y persiste | Equipo |
| 6 | Deuda | `/login` no existe (el botón de la landing da 404) | Dev |
| 7 | Deuda | Conectar Supabase, auth adulto, alumnos sin email y progreso en base de datos (Gela) | Dev |
| 8 | Deuda | e2e del flujo Gela completo (requisito del proyecto) | Dev |
| 9 | Futuro | Método de trazo validado por un docente (tarjetas, vídeo real o fuente de trazo), no generado desde el esqueleto de Edelfontmed | Equipo |
| 10 | Contenido | Grabaciones completas de las 20 palabras de vocales en `public/audio/v2/palabras/` (incluida `ilargia.mp3`) | Equipo |
| 11 | Futuro | Kinestemas (gestos asociados a fonemas), después de cerrar las vocales | Equipo |
| 12 | Contenido | Grabar una vez cada palabra de `docs/VOCABULARIO.md` en `public/audio/v2/palabras/{id}.mp3`. Faltan las fotos de `bikotea`, `jarabea` y `polita` | Equipo |
| 13 | Contenido | Validar con docentes los grupos de repaso y decidir qué palabras nuevas entran al constructor | Equipo |
| 14 | Producto | Sustituir la vista previa visual por la lección completa de 12 pasos cuando exista el audio de cada letra | Equipo |
| 15 | Contenido | Grabar `public/audio/v2/inversas/{silaba}.mp3` para n, l, r y s; añadir palabras con imagen para `l` y completar el ejercicio de imagen | Equipo |
| 16 | Producto | Validar el módulo Inbertsak con docente antes de ampliarlo a más letras o añadir trabadas | Equipo |

## 5. Fases

| Fase | Contenido | Estado |
|---|---|---|
| **F0** | Esqueleto, catálogo, modo invitado con la `m`, audio estático, tests base | Hecho |
| **F1 (actual)** | Refinar `m`, `b`, `k`, `l` y `t`: lección de 12 pasos, menú por etapas, audio de calidad, vocabulario validado | En curso |
| **F1.5** | Sección de **vocales** previa a la `m` (`Bokalak`) | En curso |
| **F2** | Escalar a `p, d, n, f, g, r, rr, j, s, x, z, ts, tx, tz`. `m`, `b`, `k`, `l` y `t` ya tienen audio; faltan audios y pseudopalabras completas en las demás letras | En curso |
| **F3** | Modo **Gela**: Supabase, auth del adulto, alumnos, progreso en base de datos | Pendiente |
| **F4** | Familia/informes cualitativos (sin notas ni rankings) | Pendiente |

## 6. Cómo trabajar en este repo

```
npm run dev           # http://localhost:3000/invitado
npm test              # lógica (Vitest)
npm run test:e2e      # flujo real (Playwright, usa Chrome instalado, puerto 3100)
npm run audio:check   # valida audios contra el manifest
npm run audio:generar # regenera solo pseudopalabras
node scripts/normalizar-audio.mjs  # recorta y unifica todo el audio de producción
node scripts/analizar-audio.mjs   # mide silencios inicial/final de cada audio
node scripts/probar-concatenacion.mjs  # variantes de unión en public/audio/v1/pruebas/
npm run build
```

Regla de trabajo: cualquier decisión nueva se añade a este documento en el mismo cambio que la implementa.
