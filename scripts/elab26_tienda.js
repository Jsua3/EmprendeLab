// ELAB-26 · «Tienda Humboldt» (página 1695) con el mismo patrón que Ruta, portada, Nosotros y Cursos.
// Se toman de la propia página (por id): encabezado, productos (foto, nombre, material), testimonios, botón de WhatsApp.
// Cambios: los 4 productos en una sola fila de tarjetas (antes 3 + 1 suelta), testimonios como en la portada,
// cierre azul con la frase existente y el botón de WhatsApp. Se retira «Ver en Instagram» (enlazaba a WhatsApp) y la
// frase «Síguenos en Instagram…» hasta tener la URL oficial (ELAB-15) — para aprobar.
// Uso local: node scripts/elab26_tienda.js actual.json salida.json
// Uso en el editor: cargar el archivo; queda window.ELAB26T.buildTienda(elementosActuales).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e2t' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });
  const sombra = { horizontal: 0, vertical: 6, blur: 24, spread: 0, color: 'rgba(0,23,72,0.10)' };
  const limpio = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

  // Productos: [imagen, nombre, material] (ids de la página actual), en el orden actual.
  const PRODUCTOS = [['cffb57d', '19e94c1', 'fe4a2c5'], ['3be6df3', 'dc47bbd', '3a5a81b'], ['7be1066', '0017ace', '760c641'], ['347a60e', '086df94', '12e3105']];

  function seccion(fondo, hijos, extra) {
    return { id: id(), elType: 'container', isInner: false, settings: Object.assign({
      content_width: 'boxed', flex_direction: 'column', flex_align_items: 'center', flex_gap: gap(28),
      padding: px(72, 24, 72, 24), padding_tablet: px(56, 24, 56, 24), padding_mobile: px(44, 16, 44, 16),
      background_background: 'classic', background_color: HEX[fondo], __globals__: { background_color: gl(fondo) }
    }, extra || {}), elements: hijos };
  }
  function fila(hijos) {
    return { id: id(), elType: 'container', isInner: true, settings: {
      content_width: 'full', flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center',
      flex_align_items: 'stretch', flex_gap: gap(24), width: size(100, '%')
    }, elements: hijos };
  }
  function tarjeta(hijos) {
    return { id: id(), elType: 'container', isInner: true, settings: {
      content_width: 'full', flex_direction: 'column', flex_gap: gap(10), flex_align_items: 'center', flex_justify_content: 'flex-start',
      width: size(23, '%'), width_tablet: size(48, '%'), width_mobile: size(100, '%'),
      padding: px(24, 18, 24, 18), background_background: 'classic', background_color: HEX.e8blanco, __globals__: { background_color: gl('e8blanco') },
      border_radius: px(12, 12, 12, 12, true), box_shadow_box_shadow_type: 'yes', box_shadow_box_shadow: sombra
    }, elements: hijos };
  }
  function titulo(texto, tag, opts) {
    const o = Object.assign({ tam: 36, tamT: 32, tamM: 28, color: 'primary' }, opts || {});
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: {
      title: texto, header_size: tag || 'h2', align: 'center', title_color: HEX[o.color], typography_typography: 'custom', typography_font_weight: '700',
      typography_font_size: size(o.tam), typography_font_size_tablet: size(o.tamT), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.2, 'em'), __globals__: { title_color: gl(o.color) }
    } };
  }
  function filete(color) {
    return { id: id(), elType: 'widget', widgetType: 'divider', isInner: false, elements: [], settings: {
      style: 'solid', weight: size(3), width: size(64), align: 'center', gap: size(2), color: HEX[color || 'secondary'], __globals__: { color: gl(color || 'secondary') }
    } };
  }
  function texto(t, opts) {
    const o = Object.assign({ tam: 15, tamM: 15, color: 'text' }, opts || {});
    return { id: id(), elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [], settings: {
      editor: '<p>' + t + '</p>', align: 'center', text_color: HEX[o.color], typography_typography: 'custom',
      typography_font_size: size(o.tam), typography_font_size_mobile: size(o.tamM), typography_line_height: size(1.6, 'em'), __globals__: { text_color: gl(o.color) }
    } };
  }

  function buscar(els, ident) { for (const e of els || []) { if (e.id === ident) return e; const r = buscar(e.elements, ident); if (r) return r; } return null; }
  function S(els, ident) { const e = buscar(els, ident); if (!e) throw new Error('Tienda: falta el elemento ' + ident); return e.settings; }

  function buildTienda(actuales) {
    n = 0;
    const encab = (actuales || []).find(x => x.id === 'a2c8e9f');
    if (!encab) throw new Error('Tienda: falta el encabezado a2c8e9f');
    const wa = S(actuales, '69658a8');
    const car = S(actuales, 'b817ed6');
    const frase = limpio(S(actuales, '9b3de17').editor).split(/(?<=\.)\s+/)[0]; // «Apóyanos y descubre los productos creados desde nuestra comunidad.»
    const s1 = seccion('e8grisc', [
      titulo(S(actuales, '8c38927').title), filete(),
      fila(PRODUCTOS.map(([img, nom, mat]) => tarjeta([
        { id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: { image: S(actuales, img).image, image_size: 'medium', width: size(170), align: 'center' } },
        titulo(S(actuales, nom).title, 'h3', { tam: 19, tamT: 19, tamM: 20 }),
        texto(limpio(S(actuales, mat).editor))
      ])))
    ]);
    const s2 = seccion('e8blanco', [
      titulo(S(actuales, '5d69686').title), filete(),
      { id: id(), elType: 'widget', widgetType: 'image-carousel', isInner: false, elements: [], settings: {
        carousel: car.carousel, thumbnail_size: 'large', slides_to_show: '3', slides_to_show_tablet: '2', slides_to_show_mobile: '1',
        slides_to_scroll: '1', navigation: 'both', link_to: 'file', open_lightbox: 'yes', image_stretch: 'no',
        autoplay: 'yes', autoplay_speed: 5000, infinite: 'yes', pause_on_hover: 'yes', image_spacing: 'custom', image_spacing_custom: size(24),
        arrows_color: HEX.primary, dots_color: HEX.primary, __globals__: { arrows_color: gl('primary'), dots_color: gl('primary') },
        _element_width: 'initial', _element_custom_width: size(100, '%')
      } }
    ]);
    const s3 = seccion('primary', [
      titulo(frase, 'h2', { tam: 30, tamT: 28, tamM: 24, color: 'e8blanco' }), filete('e8blanco'),
      { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: {
        text: wa.title_text, link: wa.link, selected_icon: wa.selected_icon, icon_align: 'left', icon_indent: size(10),
        size: 'md', align: 'center', typography_typography: 'custom', typography_font_size: size(17), typography_font_weight: '700', typography_text_decoration: 'none',
        background_color: HEX.secondary, button_text_color: HEX.e8blanco, button_background_hover_color: HEX.e8blanco, hover_color: HEX.primary,
        border_radius: px(30, 30, 30, 30, true), text_padding: px(16, 34, 16, 34),
        __globals__: { background_color: gl('secondary'), button_text_color: gl('e8blanco'), button_background_hover_color: gl('e8blanco'), hover_color: gl('primary') }
      } }
    ]);
    return [JSON.parse(JSON.stringify(encab)), s1, s2, s3];
  }

  const PENDIENTES_APROBACION = [
    ['Orden', 'Los 4 productos en una sola fila (2 por fila en tableta, 1 en celular); antes 3 + 1 suelta. Fotos, nombres y materiales: los actuales'],
    ['Formato', 'Testimonios: las mismas imágenes, 3 por fila y ampliables (como en la portada); antes 5 por fila y cortadas en los bordes'],
    ['Formato', 'El botón de WhatsApp «Solicita más información» (mismo enlace) pasa del recuadro grande a la banda azul de cierre, con la frase «Apóyanos y descubre los productos creados desde nuestra comunidad.»'],
    ['Se retira (enlace roto)', '«Ver en Instagram» llevaba a WhatsApp (wa.me/573158595979), no a Instagram. Se quita junto con la frase «Síguenos en Instagram y haz parte de la Tienda Humboldt.» hasta tener la URL oficial (ELAB-15)'],
    ['Sin cambiar', 'Encabezado con video y el título «© Tienda Humboldt»']
  ];

  const api = { buildTienda, PENDIENTES_APROBACION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26T = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp] = process.argv.slice(2);
    const out = buildTienda(JSON.parse(fs.readFileSync(inp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(out));
    console.log('secciones:', out.map(e => e.id).join(','), '| elementos nuevos:', n);
  }
})(typeof window !== 'undefined' ? window : globalThis);
