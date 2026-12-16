# ELAB-8 · Plan para aplicar la paleta y las fuentes institucionales

Propuesta visual (Opción A, colores medidos el 11 nov): maqueta interna, pendiente de aprobación final.

## Diagnóstico (copia local restaurada, 11 nov 2026)

- **El sitio no usa los colores globales de Elementor**: 0 elementos enlazados a globales y **209 colores fijos** (`#hex`) en 30 documentos publicados (páginas, cabecera, pie y plantillas).
- Los «globales» actuales del Kit son de una plantilla y nada los usa: Lavender `#C5D1EB`, Powder blue `#92AFD7`, Payne's gray `#5A7684`, Feldgrau `#395B50`, `#1F2F16`, `#FE8C00`; fuentes Roboto / Open Sans / Georgia.
- **Fuentes fijadas bloque por bloque**: Roboto 65 · Poppins 22 · Playfair Display 16 · Montserrat 9 · Barlow Semi Condensed 8 · Source Sans Pro 3 · Georgia 3.
- Cabecera y pie: plantillas de Ultimate Addons («Header» #199, «Footer» #221), activas en todo el sitio.

**Consecuencia:** cambiar solo los globales no cambia nada visible. Hay que **reconectar cada bloque a los globales**. Así, cuando llegue el manual de marca con los hex definitivos, se cambian en un solo lugar (Elementor → Ajustes del sitio) y se actualiza todo el sitio.

## Globales nuevos (Kit de Elementor)

| Global | Hex | Uso |
|---|---|---|
| Principal (sistema) | `#003F70` | Títulos, cabecera, fondos de sección oscuros |
| Secundario (sistema) | `#D10013` | Botón principal, filetes |
| Texto (sistema) | `#1D1D1B` | Texto de cuerpo |
| Acento (sistema) | `#DAF050` | Lima, solo sobre azul |
| Violeta EmprendeLab | `#5453E5` | Enlaces sobre fondo claro |
| Azul medio | `#286798` | Hover |
| Azul profundo | `#001748` | Fondos muy oscuros / pie |
| Gris claro | `#F2F2F2` | Fondos de sección claros |
| Gris EmprendeLab | `#494948` | Texto secundario |
| Blanco | `#FFFFFF` | Texto sobre azul, fondos |

Tipografía (globales): **Títulos: Montserrat 700** (provisional; la oficial es Neutra Text, pendiente de licencia) · **Texto: según tu decisión** (recomendado Roboto 400, que ya es la más usada en el sitio).

## Mapa de colores actuales → globales (por uso)

| Color actual | Usos | Dónde aparece | Pasa a |
|---|---|---|---|
| `#FFFFFF` | 110 | texto sobre fondos de color, fondos blancos | Blanco (sin cambio visual) |
| `#2C3E50` | 37 | títulos, iconos, texto | Títulos e iconos → **Principal `#003F70`**; texto → **Texto `#1D1D1B`** |
| `#DAF050` lima | 30 | fondos de botones (14) y de secciones (7), algunos títulos | Botones → **Secundario `#D10013`**; secciones → **Principal `#003F70`** con texto blanco; títulos sobre azul → Acento lima |
| `#000000` | 22 | iconos, títulos | **Texto `#1D1D1B`** |
| `#5453E5` violeta | 21 | menú, títulos, botones, secciones (podcast/Movere) | Menú y títulos → **Principal**; botones → **Secundario**; fondos de sección → **Azul profundo `#001748`**; enlaces sobre claro → Violeta |
| `#DBA860` dorado | 19 | títulos, divisores (2 páginas) | Títulos → Principal; divisores → Secundario |
| `#F3F5F8` | 13 | fondos de sección | **Gris claro `#F2F2F2`** |
| `#467FF7`, `#CA9A57`, `#FE8C00` | 17 | botones / fondos | **Secundario `#D10013`** |
| `#1C244B`, `#204CAB`, `#324A6D` | 18 | títulos, fondos | **Principal** / Azul medio |
| `#272727`, `#464646`, `#353535`, `#8C8C8C`, `#7F8C8D` | 18 | texto | **Texto** o **Gris EmprendeLab** (`#8C8C8C` no pasa contraste: 3,36:1) |
| `#E4405F`, `#25D366` | 3 | iconos de Instagram y WhatsApp | Sin cambio (colores de cada red) |

Regla de seguridad: **nada de lima como texto sobre fondo claro** (1,27:1) ni violeta o rojo sobre azul (1,9:1).

## Ajustes tras la prueba en local (11 nov)

- **Aprobado por Sua el 11 nov**: Opción A con el mapa de colores; **Montserrat** en títulos y **Roboto** en texto.
- **Texturas de fondo de la portada**: la banda lima («¿Qué es EmprendeLab?») y la violeta (podcast y Movere) toman su color de imágenes (`Fondo-sitio-web-2.png`, `Fondo-sitio-web.png`), no de un color. Se generaron versiones con el mismo grano en azul `#003F70` y azul profundo `#001748` (`assets/texturas/Fondo-sitio-web-azul.jpg`, 57 KB, y `Fondo-sitio-web-azulprofundo.jpg`, 318 KB), que reemplazan a las originales en los fondos.
- **Fondo real de cada caja** = color + foto (luminancia medida de cada imagen) + velo (overlay). Las tarjetas blancas de la portada son un velo blanco al 100 %. El velo lima sobre fotos claras (sliders) pasa a gris claro, así los títulos quedan en azul sobre claro.
- **Cada texto se compara con su propio fondo**: menú con menú, desplegable con desplegable, botón con botón. Íconos de redes: círculo lima y dibujo azul profundo sobre fondo oscuro.
- Resultado en local: **313 colores** reconectados a globales en 26 documentos, **109 fuentes** unificadas, 6 fondos con textura nueva; 29 documentos guardados sin fallos. Informe: `evidencia/ELAB-8/2026-11-11_informe_mapeo_local.json`.

## Lecciones de la prueba (11 nov, tarde)

- **Guardar otro documento desde el editor:** Elementor decide qué documento guarda por la constante global `editor_post_id` de la sesión, no por el `editor_post_id` que va en los datos. La primera prueba guardó el contenido de la página 590 sobre la Home **de la copia local** (producción no se tocó). `scripts/elab8_produccion.js` (`ELAB8_REQ`) fija la constante al documento destino, envía de inmediato y la restaura. Se probó con un guardado vacío en la 590: Home sin cambios (mismas 447 revisiones y mismo md5) y 590 con revisión nueva.
- **`save_builder` sin `settings` borra los ajustes de página** (p. ej. «Ocultar título»): le pasó a la Home y a la 590 en local; se restauraron con los valores de la copia del 11 nov (`hide_title: yes`). El script de producción ahora envía los ajustes actuales de cada documento (`cfg.settings.settings`), como el editor. Efecto secundario aceptado: Elementor guarda también los valores por defecto (mismo resultado visual).
- **Banda «Nosotros»** (fondo «video» + imagen de respaldo + velo naranja): el fondo «video» se trata como clásico y el velo se deja opaco (azul sólido, título blanco).
- **Texto blanco sobre fondo claro explícito** (héroe del blog, que era lima): pasa a azul. Afecta a 6 títulos (blog ×2, Nosotros, Tienda, plantilla 2153).
- **Menú de la cabecera a 16 px**: Montserrat a 18 px hacía desbordar 40 px el submenú de «Comunidad» a 1440 px.
- La copia local se **rehízo desde la exportación original** (antes de ELAB-8) con todas las reglas, y luego el pie de ELAB-9: es el mismo punto de partida de producción.

## Cómo se aplica

1. **Copia local:** script que crea los globales y reconecta cada bloque según el mapa; revisión visual de las 28 páginas (escritorio y celular), con ajustes a mano donde el contexto lo pida.
2. **Producción:** sin cPanel ni WP-CLI. Se abre **una sola vez** el editor de Elementor (~45 s) y desde ahí se leen y guardan los 29 documentos y el kit con las mismas peticiones internas del editor (`get_document_config` / `save_builder`, que dejan revisión), con `scripts/elab8_mapeo.js` + `scripts/elab8_produccion.js`. Antes se hace una copia WPvivid completa y se suben las dos texturas a Medios (sus id y url van en `imageMap`). Probado en local: lectura y guardado de otro documento desde la misma sesión del editor.
3. **Evidencia:** capturas antes/después de portada y una página interior (criterio de ELAB-8) y rastreo de las 28 páginas.

Riesgo: medio. Toca muchos bloques, pero cada documento queda con su historial de revisiones en Elementor, y está la copia completa para volver atrás.

## Aplicado en producción (11 nov 2026, 21:25–22:00 hora de Colombia)

1. **Copia completa WPvivid** (BD + archivos, 209,92 MB, en el servidor): «Nov-12-2026 02:25» en hora del servidor (UTC).
2. **Medios subidos:** `Fondo-sitio-web-azul.jpg` (id 2433), `Fondo-sitio-web-azulprofundo.jpg` (2434), `uh_camara.png` (2435), `elab_horizontal_blanco.png` (2436). Mapa en `evidencia/ELAB-8/2026-11-11_medios_produccion.json`.
3. **Editor abierto una sola vez** en la plantilla borrador «Header chevere» (#195, fuera de los 29 documentos, para no guardar encima del documento abierto).
4. **Simulación (dryRun) en producción = resultado de la copia local, documento por documento:** 313 colores, 109 fuentes, 6 fondos con textura nueva, 2 ajustes puntuales.
5. **Guardado:** 28 documentos guardados + 1 sin cambios (#1317) + kit #5. Verificado releyendo cada documento: los 313 enlaces a globales quedaron guardados, ningún documento perdió ajustes de página (p. ej. «Ocultar título») y la #195 no cambió.
6. **Pie (ELAB-9)** en la plantilla #221: franja blanca con logo de la universidad + Cámara de Comercio y línea legal, logo EmprendeLab blanco, textura azul profundo propia (ya no usa la foto de 180grados.digital).
7. **Caché:** Elementor «Clear Files & Data» (petición AJAX con su nonce) y LiteSpeed «Purgar todo». El CSS público del kit ya publica `--e-global-color-primary:#003F70` y las familias Montserrat / Roboto.

8. **Corrección de títulos en celular (encontrada al verificar):** con Montserrat, más ancha, 10 títulos grandes desbordaban su caja a 375 px («Ruta de Emprendimiento», «Alianzas Empresariales», «¿Qué es EmprendeLab?», los 3 programas de la portada, «Nosotros», «Periodicidad Semestral…»). La página quedaba más ancha que la pantalla y el botón flotante de OneTap (accesibilidad) se salía por la derecha (ruta +76 px, alianzas +6 px, portada +26 px). Se fijó **solo el tamaño en celular** (34/36/32/28/24 px; escritorio sin cambios), primero en local y luego en producción (13 valores en 5 documentos: 10, 848, 1408, 1417, 1421). Quedan en `OVERRIDES` de `scripts/elab8_mapeo.js`. Lección: los títulos sin tipografía propia (heredan la del tema) necesitan `typography_typography: custom` para que el tamaño en celular aplique. Resultado: las 28 páginas miden 375 px en celular.
9. **Verificación de colores en el sitio publicado** (`scripts/check_lima.js`): ningún texto lima sobre fondo claro, ningún violeta sobre fondo oscuro, ningún color viejo en textos visibles.

10. **Regresión encontrada y corregida (22:36–22:50):** al guardar el kit, Elementor copia su «Identidad del sitio» a WordPress. El kit guardaba la de antes de la migración, así que el sitio quedó con título **«FACUADMINISTRATIVAS»** (pestaña del navegador y Google), ícono `logo.webp` (33) y logo de tema `logoCUE-1.png` (39). Se restauró lo de antes de ELAB-8 (copia local del 11 nov): **EmprendeLab**, ícono `cropped-icono.png` (2422), logo `cropped-Logo-EmprendeLab-01-01.png` (2414), guardando esos valores en el propio kit (así no se repite). Copia previa: WPvivid solo BD, 03:36 hora del servidor. `kitPatch()` ahora exige la identidad actual del sitio y falla sin ella.
10b. **Segunda regresión, causada por esa corrección (22:45–23:05):** para restaurar la identidad se reguardó el kit con los ajustes tal como los devuelve el editor (`get_document_config`). El editor los devuelve «expandidos»: cada tipografía global trae campos vacíos de tamaño, interlineado y espaciado. Con eso Elementor generó en cada página `font-size: var(--e-global-typography-primary-font-size)` sin valor, y **todos los títulos sin tamaño propio cayeron a 16 px** (p. ej. los títulos del pie y los 3 programas de la portada). Se reguardó el kit con las 4 tipografías limpias (solo familia y peso, igual que `kitPatch()`), conservando la identidad. Verificado: la regla vuelve a ser solo familia, peso y color, y los títulos del pie miden 32 px otra vez. **Lección: el kit se guarda siempre pasando por `kitPatch()`, nunca con los ajustes tal cual los devuelve el editor.** `scripts/check_lima.js` ahora también avisa si hay títulos h1–h3 a 16 px.
11. **Pie en celular y tableta (ELAB-9, segunda pasada):** los menús del pie dejan de colapsarse en un botón «≡» negro casi invisible y muestran sus enlaces; en tableta las 4 columnas pasan a 2 × 2. El «espacio vacío» bajo «Contacto» es un mapa de Google que carga al llegar a él (las capturas automáticas lo muestran en blanco); se mantiene.

Copia en memoria de cada documento antes del cambio: solo durante la sesión del editor; para volver atrás, usar el historial de revisiones de Elementor de cada documento o la copia WPvivid.
