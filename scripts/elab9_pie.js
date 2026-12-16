// ELAB-9 · Pie de página institucional (plantilla «Footer» #221 de Ultimate Addons / Elementor).
// - Franja blanca nueva arriba: logo de la universidad + Cámara de Comercio (incluye «Vigilada MinEducación»)
//   y la línea legal del membrete 2026; filete rojo abajo.
// - Logo de EmprendeLab en blanco (antes gris sobre foto oscura).
// - Fondo: textura azul profundo propia (antes una foto enlazada desde otro sitio, 180grados.digital).
// Uso local (Node): node scripts/elab9_pie.js entrada.json salida.json activos.json
// Uso en el editor: cargar el archivo; queda window.ELAB9.transformFooter(elements, assets).
// assets = { uhCamara: {url, id}, elabBlanco: {url, id}, texturaAzulProfundo: {url, id} }
(function (root) {
  'use strict';
  const LEGAL = 'Institución Universitaria vigilada por el Ministerio de Educación Nacional | SNIES 2840 | Personería Jurídica, resolución 439 del 14 de marzo de 2001.';
  const gl = id => 'globals/colors?id=' + id;
  const px = (t, r, b, l) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: false });

  function bandaUniversidad(a) {
    return {
      id: 'e9b0a01', elType: 'container', isInner: false,
      settings: {
        content_width: 'boxed', flex_direction: 'row', flex_direction_mobile: 'column',
        flex_justify_content: 'space-between', flex_align_items: 'center', flex_wrap: 'wrap',
        flex_gap: { unit: 'px', size: 24, column: '24', row: '16', isLinked: false },
        padding: px(28, 24, 28, 24), padding_mobile: px(24, 16, 24, 16),
        background_background: 'classic', background_color: '#FFFFFF',
        border_border: 'solid', border_width: px(0, 0, 4, 0), border_color: '#D10013',
        __globals__: { background_color: gl('e8blanco'), border_color: gl('secondary') }
      },
      elements: [
        {
          id: 'e9b0a02', elType: 'widget', widgetType: 'image', isInner: false, elements: [],
          settings: {
            image: { url: a.uhCamara.url, id: a.uhCamara.id, source: 'library', alt: 'Corporación Universitaria Empresarial Alexander von Humboldt, vigilada MinEducación, filial de la Cámara de Comercio de Armenia y del Quindío' },
            image_size: 'full', width: { unit: 'px', size: 520 }, width_mobile: { unit: '%', size: 100 },
            align: 'left', align_mobile: 'center',
            link_to: 'custom', link: { url: 'https://unihumboldt.edu.co/', is_external: 'on', nofollow: '', custom_attributes: '' }
          }
        },
        {
          id: 'e9b0a03', elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [],
          settings: {
            editor: '<p>' + LEGAL + '</p>',
            text_color: '#1D1D1B', align: 'right', align_mobile: 'center',
            typography_typography: 'custom', typography_font_family: 'Roboto',
            typography_font_size: { unit: 'px', size: 13 }, typography_line_height: { unit: 'em', size: 1.5 },
            _element_width: 'initial', _element_custom_width: { unit: '%', size: 42 },
            _element_width_mobile: 'inherit',
            __globals__: { text_color: gl('text') }
          }
        }
      ]
    };
  }

  function find(els, id) {
    for (const e of els || []) { if (e.id === id) return e; const r = find(e.elements, id); if (r) return r; }
    return null;
  }

  function transformFooter(elements, assets) {
    const out = JSON.parse(JSON.stringify(elements));
    const cambios = [];
    if (!find(out, 'e9b0a01')) { out.unshift(bandaUniversidad(assets)); cambios.push('franja blanca con logo universidad + línea legal'); }
    const main = find(out, 'c78ebac');
    if (main && main.settings) {
      const s = main.settings;
      s.background_background = 'classic';
      s.background_image = { url: assets.texturaAzulProfundo.url, id: assets.texturaAzulProfundo.id, size: '', alt: '', source: 'library' };
      s.background_color = '#001748';
      s.background_overlay_background = '';
      if (!s.__globals__ || Array.isArray(s.__globals__)) s.__globals__ = {};
      s.__globals__.background_color = gl('e8azulp');
      cambios.push('fondo: textura azul profundo propia (sin foto externa)');
    }
    const logo = find(out, '35563c7');
    if (logo && logo.settings) {
      logo.settings.image = { url: assets.elabBlanco.url, id: assets.elabBlanco.id, source: 'library', alt: 'EmprendeLab' };
      cambios.push('logo EmprendeLab en blanco');
    }
    // Celular y tableta (11 nov, segunda pasada): los menús del pie («Navegación Rápida», «Redes y Legal») ya no se
    // colapsan en un botón «≡» negro casi invisible sobre el azul; muestran sus enlaces abiertos en todos los tamaños.
    for (const id of ['36bd773', '942eb04']) {
      const m = find(out, id);
      if (m && m.settings && m.settings.dropdown !== 'none') { m.settings.dropdown = 'none'; cambios.push('menú ' + id + ' abierto en celular y tableta'); }
    }
    // Tableta: las 4 columnas no caben en 768 px con los menús abiertos; pasan a cuadrícula de 2 x 2.
    if (main && main.settings && main.settings.flex_wrap_tablet !== 'wrap') {
      main.settings.flex_wrap_tablet = 'wrap';
      main.settings.flex_gap_tablet = { unit: 'px', size: 0, column: '0', row: '40', isLinked: false };
      for (const id of ['c2acb20', 'b6f6636', '6d3c061', '4b39ca7']) {
        const c = find(out, id);
        if (c && c.settings) c.settings.width_tablet = { unit: '%', size: 50, sizes: [] };
      }
      cambios.push('tableta: columnas del pie en 2 x 2');
    }
    return { elements: out, cambios };
  }

  const api = { transformFooter, LEGAL };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB9 = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp, assetsp] = process.argv.slice(2);
    const r = transformFooter(JSON.parse(fs.readFileSync(inp, 'utf8')), JSON.parse(fs.readFileSync(assetsp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(r.elements));
    console.log('pie:', r.cambios.join(' | '));
  }
})(typeof window !== 'undefined' ? window : globalThis);
