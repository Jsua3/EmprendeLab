<div align="center">

<img src="assets/readme/banner.png" alt="EmprendeLab · Reestructuración de emprendelab.co" width="100%">

<br><br>

[![Sitio](https://img.shields.io/badge/sitio-emprendelab.co-003F70?style=for-the-badge)](https://emprendelab.co/)
[![Estado](https://img.shields.io/badge/MVP-dic%202026-DAF050?style=for-the-badge&labelColor=001748)](#-estado)
[![WordPress](https://img.shields.io/badge/WordPress-Elementor%20%C2%B7%20WooCommerce%20%C2%B7%20Tutor%20LMS-286798?style=for-the-badge&logo=wordpress&logoColor=white)](#%EF%B8%8F-c%C3%B3mo-est%C3%A1-hecho)
[![Jira](https://img.shields.io/badge/Jira-proyecto%20ELAB-5453E5?style=for-the-badge&logo=jira&logoColor=white)](#-qu%C3%A9-se-hizo)

**EmprendeLab** es el ecosistema empresarial de la Corporación Universitaria Empresarial Alexander von Humboldt (Armenia, Quindío).<br>
Este repositorio documenta cómo su sitio web pasó de verse roto e inconsistente a tener la identidad de la universidad.

</div>

---

## 👀 Antes y después

<p align="center">
  <img src="assets/readme/escritorio.jpg" alt="Portada en computador: antes (9 nov) y después (16 nov)" width="100%">
</p>

<table>
<tr>
<td width="50%"><img src="assets/readme/celular.jpg" alt="Portada en celular: antes y después"></td>
<td width="50%">

**Qué cambió a simple vista**

- 🎨 El título blanco sobre lima (contraste 1,27:1, ilegible) pasó a blanco sobre el azul de la universidad (10,8:1).
- 🔴 Los botones usan el rojo institucional en vez de un azul genérico.
- 🧱 Los bloques de texto largo se volvieron tarjetas cortas y fáciles de leer.
- 🧹 Desapareció el texto de relleno *lorem ipsum* (la sección «Equipo» de plantilla).
- 🔗 Ningún botón lleva ya a un sitio de pruebas inexistente.

</td>
</tr>
</table>

## 📊 En cifras

<p align="center">
  <img src="assets/readme/cifras.png" alt="72 → 0 enlaces a un sitio de pruebas · 313 colores · 12 páginas · 11 arreglos de compra · 0 lorem ipsum · 28 páginas revisadas" width="100%">
</p>

## ✅ Qué se hizo

| Historia | Qué | Estado |
|---|---|---|
| **ELAB-6** | Respaldo completo del sitio y copia local con Docker para probar antes de publicar | ✅ |
| **ELAB-7 · 8 · 9** | Identidad medida y aplicada: paleta de la universidad, Montserrat/Roboto, logos en cabecera y pie, franja legal | ✅ |
| **ELAB-10** | El dominio de pruebas `facuadministrativas.local` aparecía 8.050 veces; hoy hay 0 enlaces rotos en las 28 páginas | ✅ |
| **ELAB-11** | Texto de relleno retirado (0 *lorem ipsum* a la vista) | ✅ |
| **ELAB-17 · 26** | Portada, Nosotros, Cursos, Tienda, Ruta de Emprendimiento y el resto de páginas con contenido (12 en total) reordenadas: ningún módulo pasa de 60 palabras | ✅ |
| **ELAB-19** | El usuario de administración ya no aparece en ninguna página pública | ✅ |
| **ELAB-22** | Compra de cursos probada de punta a punta en la copia local; 11 arreglos publicados | ✅ |

Cada cambio se probó primero en la copia local, se publicó con una copia de seguridad previa y quedó con capturas antes/después.

## 🖼️ Galería

Comparaciones del 9 de noviembre (antes) y el 16 de noviembre (después), en computador y en celular:

| Página | Computador | Celular |
|---|---|---|
| Portada | [ver](galeria/home_computador.jpg) | [ver](galeria/home_celular.jpg) |
| Ruta de Emprendimiento | [ver](galeria/ruta-de-emprendimiento_computador.jpg) | [ver](galeria/ruta-de-emprendimiento_celular.jpg) |
| Conexión Empresarial | [ver](galeria/conexion-empresarial_computador.jpg) | [ver](galeria/conexion-empresarial_celular.jpg) |
| Alianzas Empresariales | [ver](galeria/alianzas-empresariales_computador.jpg) | [ver](galeria/alianzas-empresariales_celular.jpg) |
| Inspírate | [ver](galeria/inspirate_computador.jpg) | [ver](galeria/inspirate_celular.jpg) |
| Contacto | [ver](galeria/contacto_computador.jpg) | [ver](galeria/contacto_celular.jpg) |

<p align="center">
  <img src="galeria/ruta-de-emprendimiento_computador.jpg" alt="Ruta de Emprendimiento en computador: antes y después" width="100%">
</p>

## 🎨 Identidad visual

<p align="center">
  <img src="assets/readme/paleta.png" alt="Paleta: azul #003F70, rojo #D10013, azul medio #286798, azul profundo #001748, lima #DAF050, violeta #5453E5" width="100%">
</p>

- **Azul y rojo de la universidad** estructuran el sitio.
- **Lima y violeta** (del logo de EmprendeLab) solo como acentos: lima solo sobre azul, violeta solo sobre fondo claro.
- Contrastes medidos según WCAG 2.1 (detalle en [`docs/ELAB-7_identidad_medida_2026-11-11.md`](docs/ELAB-7_identidad_medida_2026-11-11.md)).

## 🎤 Presentación del balance

<p align="center">
  <img src="assets/readme/presentacion.jpg" alt="Portada de la presentación «emprendelab.co: así estaba y así quedó»" width="100%">
</p>

Presentación animada de 22 diapositivas para coordinadores y decanatura: antes y después de cada parte del sitio, lo que quedó pendiente y por qué, y el plan para 2027.

➡️ [`presentacion_publica/EmprendeLab_antes_y_despues.html`](presentacion_publica/EmprendeLab_antes_y_despues.html): descárgala y ábrela con doble clic (GitHub no muestra archivos HTML). Avanza con <kbd>→</kbd> y usa <kbd>F</kbd> para pantalla completa. En esta versión pública la lista de actualizaciones pendientes muestra solo cuántas hay de cada tipo.

## 🗂️ Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| [`docs/`](docs/) | Plan por fases, identidad visual medida, plan de paleta y fuentes, y prototipos de texto de cada página |
| [`scripts/`](scripts/) | Scripts de Node/Playwright: capturas, rastreo de enlaces, medición de textos largos y cambios en Elementor |
| [`galeria/`](galeria/) | Comparaciones antes/después por página |
| [`presentacion_publica/`](presentacion_publica/) | Presentación del balance (versión pública) |
| [`local/`](local/) | Configuración de la copia local con Docker |
| [`assets/`](assets/) | Texturas institucionales e imágenes de este README |

Las imágenes de `assets/readme/` y `galeria/` se generan con `node scripts/readme_imagenes.js`, y la presentación pública con `python scripts/presentacion_publica.py`.

## 🛠️ Cómo está hecho

- **Sitio:** WordPress + Elementor, WooCommerce, Tutor LMS y pasarela ePayco.
- **Copia local:** Docker (WordPress PHP 8.2 + MariaDB 10.11) en `http://localhost:8088`. Ver [`local/README.md`](local/README.md).
- **Pruebas y evidencia:** Playwright en [`scripts/`](scripts/) (`npm install` dentro de esa carpeta).
- **Seguimiento:** Jira, proyecto ELAB, en sprints de una semana.

> 🔒 **Qué no está en este repositorio:** las copias de seguridad del sitio y las credenciales de la copia local (contienen datos personales, Ley 1581 de 2012), la evidencia completa de cada historia y los documentos con detalles técnicos del servidor y de los pagos. Se conservan en privado.

## 📌 Estado

**MVP cerrado en diciembre de 2026.** Queda pendiente, a la espera de información de la universidad:

- Textos legales (privacidad y términos) y PQRSF.
- Cuenta de ePayco fuera del modo de pruebas.
- Contenido de los cursos, equipo y cargos, redes y WhatsApp oficiales.
- Manual de marca y licencia de la tipografía Neutra Text.
- Qué hacer con las 16 páginas que siguen vacías.

**Plan 2027:** rediseño completo de la vista en celular, sitio de pruebas aparte y estudio de la migración a una aplicación propia en PHP.

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo_blanco.png">
  <img src="assets/readme/logo_gris.png" alt="EmprendeLab" width="220">
</picture>

### Juan José Sua Gómez

Monitor de proyección social · EmprendeLab<br>
Corporación Universitaria Empresarial Alexander von Humboldt

[![Instagram](https://img.shields.io/badge/Instagram-@suaa__35-D10013?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/suaa_35/)
[![GitHub](https://img.shields.io/badge/GitHub-Jsua3-001748?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Jsua3)

<sub>Las marcas EmprendeLab y Universidad Alexander von Humboldt pertenecen a la Corporación Universitaria Empresarial Alexander von Humboldt. Fotos institucionales tomadas de unihumboldt.edu.co.</sub>

</div>
