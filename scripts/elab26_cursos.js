// ELAB-26 · «Cursos» (página 1113) con el mismo patrón que Ruta, portada y Nosotros.
// Se conserva el encabezado (7b35fb5) y el listado de Tutor LMS (mismo shortcode, se toma de la página).
// Cambios: el listado va en una sección con título sobre gris claro; el bloque final pasa a ser la banda azul de
// llamado a la acción con la pregunta y el botón de WhatsApp que ya existen. Se retira el texto repetido de
// «¿Qué es EmprendeLab?» (ya está en la portada y en Nosotros) — para aprobar.
// Uso local: node scripts/elab26_cursos.js actual.json salida.json
// Uso en el editor: cargar el archivo; queda window.ELAB26C.buildCursos(elementosActuales).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e2c' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });

  const T = { cursosDisponibles: 'Cursos disponibles' }; // [E]

  function seccion(fondo, hijos, extra) {
    return { id: id(), elType: 'container', isInner: false, settings: Object.assign({
      content_width: 'boxed', flex_direction: 'column', flex_align_items: 'center', flex_gap: gap(28),
      padding: px(72, 24, 72, 24), padding_tablet: px(56, 24, 56, 24), padding_mobile: px(44, 16, 44, 16),
      background_background: 'classic', background_color: HEX[fondo], __globals__: { background_color: gl(fondo) }
    }, extra || {}), elements: hijos };
  }
  function titulo(texto, color) {
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: {
      title: texto, header_size: 'h2', align: 'center', title_color: HEX[color || 'primary'], typography_typography: 'custom', typography_font_weight: '700',
      typography_font_size: size(36), typography_font_size_tablet: size(32), typography_font_size_mobile: size(28),
      typography_line_height: size(1.2, 'em'), __globals__: { title_color: gl(color || 'primary') }
    } };
  }
  function filete(color) {
    return { id: id(), elType: 'widget', widgetType: 'divider', isInner: false, elements: [], settings: {
      style: 'solid', weight: size(3), width: size(64), align: 'center', gap: size(2), color: HEX[color || 'secondary'], __globals__: { color: gl(color || 'secondary') }
    } };
  }

  function buscar(els, ident) { for (const e of els || []) { if (e.id === ident) return e; const r = buscar(e.elements, ident); if (r) return r; } return null; }
  function S(els, ident) { const e = buscar(els, ident); if (!e) throw new Error('Cursos: falta el elemento ' + ident); return e.settings; }

  function buildCursos(actuales) {
    n = 0;
    const encab = (actuales || []).find(x => x.id === '7b35fb5');
    if (!encab) throw new Error('Cursos: falta el encabezado 7b35fb5');
    const sc = S(actuales, 'c1dafd0').shortcode;
    const pregunta = S(actuales, '10867ac').title;
    const wa = S(actuales, '9d6588c');
    const s1 = seccion('e8grisc', [
      titulo(T.cursosDisponibles), filete(),
      { id: id(), elType: 'widget', widgetType: 'shortcode', isInner: false, elements: [], settings: { shortcode: sc, _element_width: 'initial', _element_custom_width: size(100, '%') } }
    ]);
    const s2 = seccion('primary', [
      titulo(pregunta, 'e8blanco'), filete('e8blanco'),
      { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: {
        text: wa.title_text, link: wa.link, selected_icon: wa.selected_icon, icon_align: 'left', icon_indent: size(10),
        size: 'md', align: 'center', typography_typography: 'custom', typography_font_size: size(17), typography_font_weight: '700', typography_text_decoration: 'none',
        background_color: HEX.secondary, button_text_color: HEX.e8blanco, button_background_hover_color: HEX.e8blanco, hover_color: HEX.primary,
        border_radius: px(30, 30, 30, 30, true), text_padding: px(16, 34, 16, 34),
        __globals__: { background_color: gl('secondary'), button_text_color: gl('e8blanco'), button_background_hover_color: gl('e8blanco'), hover_color: gl('primary') }
      } }
    ], { background_background: 'classic' });
    return [JSON.parse(JSON.stringify(encab)), s1, s2];
  }

  const PENDIENTES_APROBACION = [
    ['Etiqueta de sección', T.cursosDisponibles],
    ['Se retira', 'El texto repetido de «¿Qué es EmprendeLab?» del bloque final (ya está en la portada y en Nosotros; aquí aparecía con saltos a mitad de frase)'],
    ['Formato', 'La pregunta «¿Quieres conocer más sobre alguna de nuestras ofertas?» y el botón de WhatsApp «Solicita más información» pasan a una banda azul de llamado a la acción (mismo texto, mismo enlace)'],
    ['Sin cambiar (fuera de alcance)', 'El listado de cursos de Tutor LMS: sigue mostrando «By [usuario administrador]» (ELAB-19) y el curso «Introducción a la fotografía digital» no tiene imagen (hace falta la foto real)']
  ];

  const api = { buildCursos, T, PENDIENTES_APROBACION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26C = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp] = process.argv.slice(2);
    const out = buildCursos(JSON.parse(fs.readFileSync(inp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(out));
    console.log('secciones:', out.map(e => e.id).join(','), '| elementos nuevos:', n);
  }
})(typeof window !== 'undefined' ? window : globalThis);
