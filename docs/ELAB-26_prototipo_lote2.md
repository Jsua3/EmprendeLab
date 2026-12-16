# ELAB-26 · Prototipo del lote 2 (copia local, 14 nov 2026)

**Estado:** ✅ **publicado en producción el 14 nov 2026 (noche)** con visto bueno de Sua a todo lo de abajo. Copia previa: WPvivid de la base de datos («Nov-15-2026 02:08», hora del servidor, 3,85 MB). Guardado desde una sola sesión del editor, abierta en la plantilla borrador #195.

**Verificación:**
- Portada y Tienda: lo guardado es idéntico al prototipo. Entre antes y después solo cambió la lista del carrusel.
- Conexión, Academia, Alianzas e Inspírate: lo guardado es igual a lo enviado. Elementor solo quita el campo interno `isInner` de los widgets.
- Las 8 páginas publicadas muestran los mismos bloques, textos, enlaces e imágenes de carrusel que el prototipo local.
- Evidencia: `evidencia/ELAB-26/2026-11-15_lote2_produccion_despues/`.

**Pregunta abierta:** ¿son reales los testimonios de Carlos Ramírez, Andrés Herrera y Laura Gómez? Siguen publicados en la Portada y la Tienda.

**Páginas del lote:**
- Conexión Empresarial (1388)
- Academia Empresarial (1401)
- Alianzas Empresariales (1408)
- Inspírate (1384)
- Blog (15)
- Contacto (13)

Además se limpian los carruseles de testimonios de la Portada (10) y de la Tienda (1695).

**Con este lote quedan ordenadas las 12 páginas con contenido real.** Las otras 16 están vacías y van por ELAB-18. Mi Perfil es la pantalla de acceso de Tutor LMS y no cambia.

## Qué cambia

Todas siguen el patrón de Ruta, Portada, Nosotros, Cursos y Tienda:

1. Encabezado.
2. Introducción corta.
3. Bloques con título.
4. Banda azul de cierre con «¿Quieres conocer más sobre alguna de nuestras ofertas?» y el botón de WhatsApp «Solicita más información» (los mismos de Cursos).

Contacto no lleva banda de cierre: su llamado a la acción es el formulario.

| Página | Antes | Después |
|---|---|---|
| Conexión | Franja azul de texto; 3 tarjetas + 1 suelta | Introducción; las 4 líneas en una fila de tarjetas con su botón; cierre |
| Academia | Encabezado de 45 palabras; recuadro «Cursos» con texto y listado | Encabezado de una frase; introducción; «Cursos disponibles» sobre gris; cierre |
| Alianzas | Frase de 50 palabras en un recuadro; testimonios de estudiantes | Encabezado con la primera oración; introducción; «Formas de alianza»; «Quienes ya se han unido» con el logo de Café Quindío; cierre |
| Inspírate | Encabezado en carrusel de 1 diapositiva; imágenes recortadas en círculo | Encabezado fijo; «Nuestros contenidos» con imágenes completas; cierre |
| Blog | Encabezado sin frase | Encabezado con frase; «Últimas publicaciones»; cierre |
| Contacto | Sin encabezado; campos negros sobre azul (casi ilegibles) | Encabezado; «Escríbenos»; el mismo formulario en una tarjeta blanca |

**Medición en la copia local (28 páginas):**
- 0 módulos de más de 60 palabras.
- Ninguna página más ancha que la pantalla, en escritorio ni en celular.
- Colores verificados: sin lima sobre claro ni violeta sobre oscuro.
- Todos los botones probados.

## Para aprobar

| Página | Tipo | Detalle |
|---|---|---|
| Todas | Etiquetas de sección | Conexión: «Líneas de trabajo» · Alianzas: «Formas de alianza» · Inspírate: «Nuestros contenidos» · Academia: «Cursos disponibles» · Blog: «Últimas publicaciones» · Contacto: «Escríbenos» |
| Todas | Cierre | Banda azul con la pregunta y el botón de WhatsApp de Cursos (mismo texto, mismo enlace), en todas menos Contacto |
| Conexión | Enlace | «Recibe Practicantes» llevaba a «Talento en Práctica», que está vacía (ELAB-18). Pasa a Contacto hasta que esa página tenga contenido |
| Academia | Se retira (repetido) | La segunda oración del encabezado («Ofrecemos cursos y programas de actualización profesional…»): la introducción dice lo mismo con más detalle |
| Alianzas | Formato | La frase de 50 palabras del encabezado se parte: la primera oración queda en el encabezado y el resto pasa a la introducción. Se quita el recuadro blanco |
| Alianzas | Se retira | El carrusel de testimonios de «Quienes ya se han unido». Son estudiantes, no aliados; «Carlos Ramírez» salía dos veces y «Margaret Jordan, De Colombia» es una tarjeta de plantilla. En su lugar va el logo de Café Quindío, que estaba en el carrusel pero no se veía (es blanco sobre blanco) |
| Inspírate | Enlace roto | «Conoce el catálogo» (Tienda Humboldt) llevaba al podcast de Spotify. Pasa a la página Tienda Humboldt del sitio (ELAB-16) |
| Inspírate | Formato | El encabezado era un carrusel de una sola diapositiva, con un «Lorem ipsum» guardado aunque no se veía. Pasa a encabezado fijo con el mismo título y frase. Las imágenes de las tarjetas se ven completas (antes, recortadas en círculo) |
| Blog | **Texto nuevo** | Frase del encabezado: «Artículos sobre emprendimiento, educación y vida universitaria» (sale de las categorías de los artículos) |
| Blog | Formato | Etiquetas del listado en español: «Leer más», «Cargar más», «No hay publicaciones.» |
| Contacto | Formato | Encabezado nuevo: «Contacto» + «Consulta con nosotros la información que sea de tu interés». El mismo formulario (WPForms #564, con reCAPTCHA) va en una tarjeta blanca. Se retiran la foto decorativa y las ondas |
| Todas | Correcciones | «estapas» → «etapas» (Conexión) · «apreden» → «aprenden» (Academia) · «inspiran a transforman» → «inspiran a transformar» y «Emprendelab» → «EmprendeLab» (Inspírate). Los enlaces internos abren en la misma pestaña |
| Portada y Tienda | Se retira | Del carrusel de testimonios: «Margaret Jordan» (tarjeta de plantilla, 2 archivos idénticos), la copia repetida de «Carlos Ramírez» y el logo de Café Quindío (no se veía). Quedan 3 testimonios: Carlos Ramírez, Andrés Herrera y Laura Gómez |
| Portada, Tienda y Alianzas | **Pregunta** | ¿Los testimonios de Carlos Ramírez, Andrés Herrera y Laura Gómez son reales? Tienen fotos de banco de imágenes y el mismo diseño que la tarjeta de plantilla. Si no lo son, también salen y la sección de testimonios se oculta hasta tener testimonios reales |

## Sin cambiar (fuera de alcance)

- Listado de cursos de Tutor LMS: sigue mostrando «By [usuario administrador]» (ELAB-19). El curso «Introducción a la fotografía digital» no tiene imagen.
- Academia y Cursos muestran el mismo listado de cursos. Decidir cuál queda en el menú es parte de ELAB-18.
- El formulario de Contacto no tiene la casilla de autorización de datos (ELAB-14).

## Producción (cuando haya visto bueno)

1. Copia WPvivid de la base de datos.
2. Una sola sesión del editor, abierta en la plantilla borrador #195.
3. Por cada página:
   - `get_document_config`;
   - `ELAB26L2.build(...)` (o `limpiarTestimonios` para la Portada y la Tienda);
   - `save_builder` con `editor_post_id` fijado y los `settings` actuales de la página.
4. Para lo común:
   - el cierre se toma de Cursos (1113);
   - el encabezado, de Conexión (1388);
   - el título y la frase de Inspírate, de la plantilla 1584;
   - la base es `https://emprendelab.co`.
5. Verificar:
   - huellas iguales al prototipo;
   - `textos_largos.js`, `check_lima.js` y `capture.js` en producción.

## Archivos

- Generador: `scripts/elab26_lote2.js`
- Copias antes del cambio (local):
  - `evidencia/ELAB-26/2026-11-14_lote2_antes_local.json`
  - `evidencia/ELAB-26/2026-11-14_portada_10_antes_local.json`
  - `evidencia/ELAB-26/2026-11-14_tienda_1695_antes_local.json`
- Capturas:
  - producción antes: `evidencia/ELAB-26/2026-11-14_produccion_antes/`
  - prototipo: `evidencia/ELAB-26/2026-11-14_lote2_prototipo_local/`
- Antes/después: `evidencia/ELAB-26/2026-11-14_<página>_antes_despues_escritorio.jpg` y `_celular.jpg`
- Mediciones:
  - `evidencia/ELAB-26/2026-11-14_textos_largos_local_lote2.json`
  - `evidencia/ELAB-26/2026-11-14_colores_local_lote2.json`
