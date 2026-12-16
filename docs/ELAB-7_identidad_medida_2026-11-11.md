# ELAB-7 · Identidad visual medida (11 nov 2026)

Valores provisionales mientras llega el manual de marca. Salen de tres fuentes que coinciden entre sí; el manual tiene la última palabra.

## Fuentes revisadas

| Fuente | Qué aportó |
|---|---|
| CSS público de unihumboldt.edu.co (tema HubSpot `Humboldt-Theme`: `template_main`, `template_theme`, `template_theme-overrides`) | Variables oficiales de la web: `--primary-color`, `--secondary-color`, etc. y la fuente `Neutra Text` |
| `Membrete-Humboldt-2026.docx` | El membrete es **una sola imagen** (900×1165) con logo + Cámara, marca de agua «H» gris, filete azul en degradado y pie legal. El tema de Word es el genérico de Office (no aporta). |
| `Presentación 2024_.pptx` | Plantilla de 2 diapositivas («Titular presentación / Nombre del expositor / Área o dependencia» y «Título»). Usa azul `#004074` y gris `#888888`; fuentes Arial/Calibri (genéricas, no de marca). Banner del logo con Cámara de Comercio. |

## Colores

| Token propuesto | Hex | Origen | Uso en el sitio (Opción A) |
|---|---|---|---|
| `--uh-azul` | **`#003F70`** | CSS `--primary-color` y `--button_bg_color` (28 usos). Coincide con `#004074` del pptx y `#004070` de los PNG | Cabecera/hero, títulos, pie |
| `--uh-rojo` | **`#D10013`** | CSS `--secondary-color` | Botón principal, filetes de tarjeta |
| `--uh-azul-medio` | `#286798` | CSS (9 usos, estados hover) | Hover de botones/enlaces sobre claro |
| `--uh-azul-profundo` | `#001748` | CSS (5 usos) | Fondos muy oscuros, pie |
| `--uh-texto` | `#1D1D1B` | CSS `--dark-color` | Texto de cuerpo |
| `--uh-gris-claro` | `#F2F2F2` | CSS `--light-color` | Fondos de sección |
| `--el-lima` | `#DAF050` | Logo EmprendeLab | Acento **solo sobre azul** |
| `--el-violeta` | `#5453E5` | Logo EmprendeLab | Acento **solo sobre claro** |
| `--el-gris` | `#494948` | Logo EmprendeLab | Texto secundario |

Los valores aproximados de antes (`#103868`, `#B81820`) se reemplazan por `#003F70` y `#D10013`. La diferencia viene de medir PNG con antialias en vez de leer el CSS.

Otros colores vistos y descartados como marca: `#0BB2CE` (CSS `--success-color`, para mensajes) y `#EF6B51` (`--error-color`). Del membrete: filete en degradado `#1070B0` → `#30A8E0` y marca de agua `#E8E8E8` (decorativos, por confirmar en el manual).

## Contraste (WCAG 2.1, texto normal ≥ 4,5:1)

| Combinación | Contraste | ¿Pasa? |
|---|---|---|
| Azul `#003F70` sobre blanco | 10,80:1 | ✓ |
| Azul `#003F70` sobre gris `#F2F2F2` | 9,64:1 | ✓ |
| Rojo `#D10013` sobre blanco | 5,64:1 | ✓ |
| Blanco sobre rojo `#D10013` (botón) | 5,64:1 | ✓ |
| Blanco sobre azul medio `#286798` | 6,03:1 | ✓ |
| Texto `#1D1D1B` sobre blanco | 16,88:1 | ✓ |
| Lima `#DAF050` sobre azul `#003F70` | 8,51:1 | ✓ |
| Lima sobre azul profundo `#001748` | 13,62:1 | ✓ |
| Violeta `#5453E5` sobre blanco | 5,61:1 | ✓ |
| Violeta `#5453E5` sobre azul `#003F70` | 1,93:1 | ✗ no usar |
| Rojo `#D10013` sobre azul `#003F70` | 1,91:1 | ✗ no usar (solo como filete/forma, nunca texto) |
| Cian `#0BB2CE` sobre blanco | 2,54:1 | ✗ no usar para texto |

## Tipografía

- **Oficial web: `Neutra Text`** (Book 400 y Bold 700), servida desde HubSpot (`.../Humboldt-Theme/fonts/neutratext-{book,bold}-webfont.woff2`). Es la única familia del CSS de la universidad. El pie del membrete parece usar la misma (comparación visual, no verificada).
- **Neutra Text es comercial (House Industries).** No conviene enlazar los archivos de la universidad desde emprendelab.co sin confirmar que la licencia cubre ese dominio. → **Pregunta para la universidad:** ¿la licencia web de Neutra Text incluye emprendelab.co?
- Mientras tanto: Montserrat (provisional, como en la propuesta) o una geométrica libre más parecida a Neutra. Se decide al aplicar en Elementor (ELAB-8).

## Datos para el pie (de la plantilla del membrete)

«Institución Universitaria vigilada por el Ministerio de Educación Nacional | SNIES 2840 | Personería Jurídica, resolución 439 del 14 de marzo de 2001». El logo ya trae «Vigilada MinEducación». Confirmar con la universidad si el pie de EmprendeLab debe llevar esta línea.

## Pendiente para cerrar ELAB-7

- [ ] Manual de marca: confirmar `#003F70`, `#D10013` y el uso de los azules del degradado.
- [ ] Licencia de Neutra Text para emprendelab.co (o fuente sustituta aprobada).
- [ ] Ajustar la propuesta visual (artifact 2DkQCriCv73dvrnEKN3bLJ) a `#003F70` / `#D10013`.
