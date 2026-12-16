# Plan del MVP de emprendelab.co por fases (actualizado 11 nov 2026)

Entrega: **6 dic 2026**. Lo que no entre va al backlog del siguiente trimestre (ELAB-25).

## Fase 1 · Bases e institucionalidad (S1, 9–15 nov): casi cerrada

Objetivo: que el sitio sea seguro de tocar, que no tenga nada roto ni de relleno, y que se vea de la universidad.

| Historia | Estado |
|---|---|
| ELAB-6 Respaldo y copia local (Docker) | ✅ Listo |
| ELAB-10 Enlaces rotos al dominio viejo `.local` | ✅ Listo |
| ELAB-11 Texto de relleno (lorem ipsum) | ✅ Listo |
| ELAB-8 Paleta y fuentes institucionales en Elementor | ✅ Listo (11 nov) |
| ELAB-9 Logos en cabecera y pie, pie institucional | ✅ Listo (11 nov) |
| ELAB-7 Colores y tipografía oficiales | ⏳ Espera el manual de marca y la licencia de Neutra Text (universidad) |

Esta fase **no reorganiza** las páginas: cambia colores, fuentes, logos y pie, y arregla lo roto.

## Fase 2 · Orden y legibilidad de las 28 pantallas (S2–S3, 16–29 nov)

Origen: la profesora revisó el sitio el 11 nov. No le gustaron los módulos con textos muy largos. Además, cada pantalla debe estar ordenada y ser coherente con lo que dice su texto, agradable para el usuario.

**Criterios (medibles, se comprueban con scripts en cada cierre de sprint):**

1. **Misma estructura en todas las páginas:**
    - encabezado con el título y una frase que diga para qué sirve la página;
    - introducción corta;
    - contenido en bloques;
    - llamado a la acción.
2. **Coherencia:** cada página muestra lo que su título promete. Las páginas sin contenido real pasan a borrador o salen del menú (ELAB-18); nunca se borran.
3. **Ningún módulo con más de ~60 palabras a la vista.** El texto largo se reparte en pasos, tarjetas, pestañas o acordeones («Ver más»). Medición del 11 nov (`scripts/textos_largos.js`):
    - **Ruta de Emprendimiento:** 4 bloques de 91 a 185 palabras. En celular el más largo mide 2.312 px, casi 3 pantallas de texto seguido. Es la peor página.
    - **Blog:** tarjetas con extractos largos, que además muestran «By [usuario administrador]».
    - **Inspírate:** slider con 80 palabras.
4. **Nada desborda** a 375, 768 ni 1440 px (`scripts/capture.js`).
5. **Lectura cómoda:**
    - líneas de máximo ~75 caracteres en escritorio;
    - texto de 16 px o más;
    - contraste AA, sin lima sobre claro ni violeta sobre oscuro (`scripts/check_lima.js`).

**Método:**

1. Plantilla de secciones reutilizable en la copia local.
2. **Prototipo de una página** (Ruta de Emprendimiento) para aprobación de Sua y de la profesora.
3. Aplicar a las demás por lotes, cada una con captura antes/después.

Reglas de contenido:
- No se inventa texto. Se reorganiza el que existe.
- Si hay que resumir o reescribir, la nueva redacción la aprueba Sua (o el coordinador).

**Relación con Jira:**
- ELAB-17 (portada, Nosotros, Cursos, Tienda) y ELAB-18 (páginas vacías y menú) cubren parte de esta fase.
- **ELAB-26 «Orden y legibilidad de las 28 pantallas»** (creada el 11 nov, épica ELAB-4, sprint S2, prioridad alta) recoge estos criterios. Fija el patrón que ELAB-17 aplica a sus 4 páginas.
- **Avance al 12 nov:**
    - Ruta de Emprendimiento publicada con la nueva estructura.
    - Fondo de demostración «1920x844.jpg» quitado de 10 encabezados.
    - Autor oculto en la rejilla del blog.
    - Con la medición corregida (sin contar copias de carruseles, por tarjeta en rejillas): **0 módulos de más de 60 palabras en las 28 páginas**.
    - Portada, Nosotros, Cursos y Tienda publicadas el 12 nov con el mismo patrón (ELAB-17).
- **Avance al 15 nov:** lote 2 publicado (Conexión, Academia, Alianzas, Inspírate, Blog, Contacto). **Las 12 páginas con contenido real ya tienen el orden encabezado → introducción → bloques → llamado a la acción.** Las 16 vacías dependen de ELAB-18; Mi Perfil es la pantalla de Tutor. Detalle: `docs/ELAB-26_prototipo_lote2.md`.

## Fase 3 · Legal y funcional (S2–S3, en paralelo)

Depende de datos de la universidad:
- política y términos (ELAB-12);
- PQRSF única (ELAB-13);
- autorización de datos en formularios (ELAB-14);
- redes y WhatsApp (ELAB-15);
- «Conoce el catálogo» y Revista Movere (ELAB-16).

Sin dependencia:
- usuario expuesto (ELAB-19);
- correos de rol (ELAB-20);
- SEO básico (ELAB-21);
- flujo de cursos y carrito, probado en local sin pedidos reales (ELAB-22).

## Fase 4 · QA y entrega (S4, 30 nov–6 dic)

- QA de las 28 páginas (ELAB-23).
- Informe antes/después y demo para la decana (ELAB-24).

## Cómo se trabaja en cada cambio

1. Copia de seguridad.
2. Prueba en la copia local.
3. Producción, desde una sola sesión del editor.
4. Verificación automática de las 28 páginas en escritorio y celular.
5. Capturas antes/después.
6. Comentario y cierre en Jira.

Lecciones del 11 nov: en `docs/ELAB-8_plan_paleta_y_fuentes.md`. La más importante: el kit de Elementor se guarda siempre por `kitPatch()`.
