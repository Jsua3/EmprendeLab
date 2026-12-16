// ELAB-26 · «Nosotros» (página 848) con el mismo patrón que «Ruta de Emprendimiento» y la portada.
// Se toman de la propia página (por id): encabezado, fotos, nombres, cargos, correos e ícono de correo.
// Cambios: introducción «¿Quiénes somos?» (texto de «¿Qué es EmprendeLab?» de la portada), Dirección primero,
// tarjetas legibles (los correos se parten si no caben) y llamado a la acción. Los correos siguen como texto (ELAB-20).
// Uso local: node scripts/elab26_nosotros.js actual.json salida.json activos.json
//   activos.json = { texturaAzulProfunda:{url,id}, ruta:"url de /ruta-de-emprendimiento/" }
// Uso en el editor: cargar el archivo; queda window.ELAB26N.buildNosotros(elementosActuales, activos).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e2n' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2', e8gris: '#494948' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });
  const sombra = { horizontal: 0, vertical: 6, blur: 24, spread: 0, color: 'rgba(0,23,72,0.10)' };
  const limpio = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

  // [R] reutilizado de la portada · [E] etiqueta nueva
  const T = {
    quienes: '¿Quiénes somos?', // [E]
    // [R] texto de «¿Qué es EmprendeLab?» de la portada (widget f1bea61), sin cambios
    intro: '<p>EmprendeLab es el ecosistema empresarial de la U von Humboldt. Aquí, emprender no significa solo crear empresas: es iniciar un camino de aprendizaje, innovar, conectar con otros y transformar ideas en realidades.</p><p>Somos el punto de encuentro donde la academia y el sector productivo se unen para dar vida a proyectos, talentos y negocios que impactan a la región.</p>',
    direccion: 'Dirección', // [E]
    equipoTrabajo: 'Equipo de trabajo', // [E]
    cierreTitulo: 'El mejor momento para emprender es ahora.', // [R] Ruta y portada
    cierreTexto: 'Da el primer paso.', // [R]
    cierreBoton: 'Inicia tu ruta' // [R]
  };
  // Personas: [imagen, nombre, cargo, correo] (ids de la página actual). Dirección primero.
  const DIRECCION = [['981570a', '2ad3efd', '6c0383b', 'a4dadd1'], ['98421ff', 'be4f65b', '14be386', 'd9a9e04']];
  const EQUIPO = [['b678754', '6f503f5', '6ddbf63', 'c07fead'], ['246a336', '9209669', '8f09127', '5429a9f'],
    ['ad107e2', '41c6f6f', '9272a4f', 'ff07735'], ['adb71d6', '7735b72', '6254e57', 'b5d884e'], ['70faaf9', '3fa7247', '3e2b78e', '38f9c00']];

  function seccion(fondo, hijos, extra) {
    const s = Object.assign({
      content_width: 'boxed', flex_direction: 'column', flex_align_items: 'center', flex_gap: gap(28),
      padding: px(72, 24, 72, 24), padding_tablet: px(56, 24, 56, 24), padding_mobile: px(44, 16, 44, 16),
      background_background: 'classic', background_color: HEX[fondo], __globals__: { background_color: gl(fondo) }
    }, extra || {});
    return { id: id(), elType: 'container', isInner: false, settings: s, elements: hijos };
  }
  function fila(hijos, g) {
    return { id: id(), elType: 'container', isInner: true, settings: {
      content_width: 'full', flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center',
      flex_align_items: 'stretch', flex_gap: gap(g || 24), width: size(100, '%')
    }, elements: hijos };
  }
  function tarjeta(hijos, ancho, anchoTableta) {
    return { id: id(), elType: 'container', isInner: true, settings: {
      content_width: 'full', flex_direction: 'column', flex_gap: gap(10), flex_align_items: 'center', flex_justify_content: 'flex-start',
      width: size(ancho, '%'), width_tablet: size(anchoTableta, '%'), width_mobile: size(100, '%'),
      padding: px(28, 20, 28, 20), background_background: 'classic', background_color: HEX.e8blanco, __globals__: { background_color: gl('e8blanco') },
      border_radius: px(12, 12, 12, 12, true), box_shadow_box_shadow_type: 'yes', box_shadow_box_shadow: sombra
    }, elements: hijos };
  }
  function titulo(texto, tag, opts) {
    const o = Object.assign({ tam: 36, tamT: 32, tamM: 28, color: 'primary', align: 'center' }, opts || {});
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: {
      title: texto, header_size: tag || 'h2', align: o.align, title_color: HEX[o.color], typography_typography: 'custom', typography_font_weight: '700',
      typography_font_size: size(o.tam), typography_font_size_tablet: size(o.tamT), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.2, 'em'), __globals__: { title_color: gl(o.color) }
    } };
  }
  function filete() {
    return { id: id(), elType: 'widget', widgetType: 'divider', isInner: false, elements: [], settings: {
      style: 'solid', weight: size(3), width: size(64), align: 'center', gap: size(2), color: HEX.secondary, __globals__: { color: gl('secondary') }
    } };
  }
  function texto(html, opts) {
    const o = Object.assign({ tam: 17, tamM: 16, color: 'text', align: 'center', ancho: null }, opts || {});
    const s = {
      editor: html.startsWith('<') ? html : '<p>' + html + '</p>', align: o.align, text_color: HEX[o.color],
      typography_typography: 'custom', typography_font_size: size(o.tam), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.6, 'em'), __globals__: { text_color: gl(o.color) }
    };
    if (o.ancho) { s._element_width = 'initial'; s._element_custom_width = size(o.ancho, '%'); s._element_width_tablet = 'inherit'; s._element_width_mobile = 'inherit'; }
    return { id: id(), elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [], settings: s };
  }
  function boton(textoB, url) {
    return { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: {
      text: textoB, link: { url, is_external: '', nofollow: '', custom_attributes: '' }, size: 'md', align: 'center',
      typography_typography: 'custom', typography_font_size: size(16), typography_font_weight: '700', typography_text_decoration: 'none',
      background_color: HEX.secondary, button_text_color: HEX.e8blanco, button_background_hover_color: HEX.primary, hover_color: HEX.e8blanco,
      border_radius: px(30, 30, 30, 30, true), text_padding: px(14, 32, 14, 32),
      __globals__: { background_color: gl('secondary'), button_text_color: gl('e8blanco'), button_background_hover_color: gl('primary'), hover_color: gl('e8blanco') }
    } };
  }

  function buscar(els, ident) { for (const e of els || []) { if (e.id === ident) return e; const r = buscar(e.elements, ident); if (r) return r; } return null; }
  function S(els, ident) { const e = buscar(els, ident); if (!e) throw new Error('Nosotros: falta el elemento ' + ident); return e.settings; }

  function buildNosotros(actuales, a) {
    n = 0;
    const encab = (actuales || []).find(x => x.id === 'ae74d92');
    if (!encab) throw new Error('Nosotros: falta el encabezado ae74d92');
    const icono = S(actuales, '5cc5605').selected_icon;
    const persona = ([img, nom, cargo, correo], ancho, anchoT) => {
      const im = S(actuales, img);
      return tarjeta([
        { id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: {
          image: im.image, image_size: 'medium', width: size(140), align: 'center',
          image_border_radius: { unit: '%', top: '50', right: '50', bottom: '50', left: '50', isLinked: true }
        } },
        titulo(S(actuales, nom).title, 'h3', { tam: 20, tamT: 20, tamM: 20 }),
        texto(limpio(S(actuales, cargo).editor), { tam: 15, tamM: 15 }),
        { id: id(), elType: 'widget', widgetType: 'icon', isInner: false, elements: [], settings: {
          selected_icon: icono, primary_color: HEX.primary, size: size(22), align: 'center', __globals__: { primary_color: gl('primary') }
        } },
        texto('<p style="overflow-wrap:anywhere">' + limpio(S(actuales, correo).editor) + '</p>', { tam: 14, tamM: 14, color: 'e8gris' })
      ], ancho, anchoT);
    };
    const s1 = seccion('e8blanco', [titulo(T.quienes, 'h2'), filete(), texto(T.intro, { tam: 19, tamM: 17, ancho: 72 })]);
    const s2 = seccion('e8grisc', [
      titulo(S(actuales, 'f606af7').title, 'h2'), filete(),
      titulo(T.direccion, 'h3', { tam: 24, tamT: 22, tamM: 22 }),
      fila(DIRECCION.map(p => persona(p, 31, 48))),
      titulo(T.equipoTrabajo, 'h3', { tam: 24, tamT: 22, tamM: 22 }),
      fila(EQUIPO.map(p => persona(p, 31, 48)))
    ]);
    const s3 = seccion('primary', [
      titulo(T.cierreTitulo, 'h2', { color: 'e8blanco' }),
      texto(T.cierreTexto, { color: 'e8blanco', tam: 20, tamM: 18 }),
      boton(T.cierreBoton, a.ruta)
    ], { background_image: { url: a.texturaAzulProfunda.url, id: a.texturaAzulProfunda.id, size: '', alt: '', source: 'library' }, background_position: 'center center', background_size: 'cover' });
    return [JSON.parse(JSON.stringify(encab)), s1, s2, s3];
  }

  const PENDIENTES_APROBACION = [
    ['Etiqueta de sección', T.quienes], ['Reutilizado de la portada', 'Introducción = texto de «¿Qué es EmprendeLab?» (2 párrafos, sin cambios)'],
    ['Etiquetas de grupo', T.direccion + ' (Decana y Coordinadora Académica) · ' + T.equipoTrabajo + ' (las otras 5 personas, en el orden actual)'],
    ['Orden', 'La Decana y la Coordinadora Académica pasan al inicio; antes la Decana estaba sola al final'],
    ['Reutilizado de Ruta y portada', T.cierreTitulo + ' ' + T.cierreTexto + ' · botón «' + T.cierreBoton + '» → /ruta-de-emprendimiento/'],
    ['Sin cambiar', 'Fotos, nombres, cargos y correos: los actuales. Los correos personales siguen visibles como texto (se deciden en ELAB-20)']
  ];

  const api = { buildNosotros, T, PENDIENTES_APROBACION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26N = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp, actp] = process.argv.slice(2);
    const out = buildNosotros(JSON.parse(fs.readFileSync(inp, 'utf8')), JSON.parse(fs.readFileSync(actp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(out));
    console.log('secciones:', out.map(e => e.id).join(','), '| elementos nuevos:', n);
  }
})(typeof window !== 'undefined' ? window : globalThis);
