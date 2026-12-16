// ELAB-26 · Portada (página 10) con el mismo patrón que «Ruta de Emprendimiento»:
// encabezado de sección (título + filete + introducción corta) → bloques en tarjetas → llamado a la acción.
// NO se inventa contenido: textos, imágenes, enlaces e incrustaciones se toman de la propia página actual (por id),
// así el mismo script sirve en local y en producción. Lo que no es literal está en PENDIENTES_APROBACION.
// Se conservan tal cual: el slider (78644b6) y la sección «Equipo» oculta (7726e95, ELAB-11).
// Uso local: node scripts/elab26_portada.js actual.json salida.json activos.json
//   activos.json = { texturaAzul:{url,id}, texturaAzulProfunda:{url,id}, ruta:"url de /ruta-de-emprendimiento/" }
// Uso en el editor: cargar el archivo; queda window.ELAB26P.buildPortada(elementosActuales, activos).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e2p' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', accent: '#DAF050', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2', e8azulp: '#001748' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });
  const sombra = { horizontal: 0, vertical: 6, blur: 24, spread: 0, color: 'rgba(0,23,72,0.10)' };
  const limpio = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

  // ---------- Etiquetas y textos que no están en la portada actual ----------
  // [E] etiqueta nueva · [R] reutilizado de otra página del sitio · [A] adaptado
  const T = {
    seccionContenidos: 'Podcast y revista', // [E]
    botonPodcast: 'Escucha nuestros capítulos', // [A] «escucha nuestros capitulos» (tilde y mayúscula inicial)
    seccionProgramas: 'Programas académicos', // [E]
    cierreTitulo: 'El mejor momento para emprender es ahora.', // [R] de «Ruta de Emprendimiento»
    cierreTexto: 'Da el primer paso.', // [R]
    cierreBoton: 'Inicia tu ruta' // [R]
  };

  // ---------- Piezas (mismas que en elab26_ruta.js) ----------
  function seccion(fondo, hijos, extra) {
    const s = Object.assign({
      content_width: 'boxed', flex_direction: 'column', flex_align_items: 'center', flex_gap: gap(28),
      padding: px(80, 24, 80, 24), padding_tablet: px(64, 24, 64, 24), padding_mobile: px(48, 16, 48, 16),
      background_background: 'classic', background_color: HEX[fondo], __globals__: { background_color: gl(fondo) }
    }, extra || {});
    return { id: id(), elType: 'container', isInner: false, settings: s, elements: hijos };
  }
  function fila(hijos, g, extra) {
    return { id: id(), elType: 'container', isInner: true, settings: Object.assign({
      content_width: 'full', flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center',
      flex_align_items: 'stretch', flex_gap: gap(g || 24), width: size(100, '%')
    }, extra || {}), elements: hijos };
  }
  function tarjeta(hijos, ancho, anchoTableta, extra) {
    return { id: id(), elType: 'container', isInner: true, settings: Object.assign({
      content_width: 'full', flex_direction: 'column', flex_gap: gap(12), flex_justify_content: 'flex-start',
      width: size(ancho, '%'), width_tablet: size(anchoTableta, '%'), width_mobile: size(100, '%'),
      padding: px(28, 24, 28, 24), padding_mobile: px(24, 20, 24, 20),
      background_background: 'classic', background_color: HEX.e8blanco, __globals__: { background_color: gl('e8blanco') },
      border_radius: px(12, 12, 12, 12, true),
      box_shadow_box_shadow_type: 'yes', box_shadow_box_shadow: sombra
    }, extra || {}), elements: hijos };
  }
  function titulo(texto, tag, opts) {
    const o = Object.assign({ tam: 36, tamT: 32, tamM: 28, color: 'primary', align: 'center', peso: '700', link: null }, opts || {});
    const s = {
      title: texto, header_size: tag || 'h2', align: o.align, align_mobile: o.alignM || o.align,
      title_color: HEX[o.color], typography_typography: 'custom', typography_font_weight: o.peso,
      typography_font_size: size(o.tam), typography_font_size_tablet: size(o.tamT), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.2, 'em'), __globals__: { title_color: gl(o.color) }
    };
    if (o.link) { s.link = o.link; s.typography_text_decoration = 'none'; } // el tema subraya los enlaces
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: s };
  }
  function filete(color) {
    return { id: id(), elType: 'widget', widgetType: 'divider', isInner: false, elements: [], settings: {
      style: 'solid', weight: size(3), width: size(64), align: 'center', gap: size(2),
      color: HEX[color || 'secondary'], __globals__: { color: gl(color || 'secondary') }
    } };
  }
  function texto(html, opts) {
    const o = Object.assign({ tam: 17, tamM: 16, color: 'text', align: 'left', ancho: null }, opts || {});
    const s = {
      editor: html.startsWith('<') ? html : '<p>' + html + '</p>', align: o.align, align_mobile: o.alignM || o.align,
      text_color: HEX[o.color], typography_typography: 'custom', typography_font_size: size(o.tam), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.6, 'em'), __globals__: { text_color: gl(o.color) }
    };
    if (o.ancho) { s._element_width = 'initial'; s._element_custom_width = size(o.ancho, '%'); s._element_width_tablet = 'inherit'; s._element_width_mobile = 'inherit'; }
    return { id: id(), elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [], settings: s };
  }
  function encabezado(tit, intro, oscuro) {
    const out = [titulo(tit, 'h2', { color: oscuro ? 'e8blanco' : 'primary' }), filete(oscuro ? 'accent' : 'secondary')];
    if (intro) out.push(texto(intro, { align: 'center', tam: 19, tamM: 17, ancho: 72, color: oscuro ? 'e8blanco' : 'text' }));
    return out;
  }
  function boton(textoB, link, estilo) {
    const blanco = estilo === 'blanco';
    return { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: {
      text: textoB, link: Object.assign({ is_external: '', nofollow: '', custom_attributes: '' }, link), size: 'md', align: 'center',
      typography_typography: 'custom', typography_font_size: size(16), typography_font_weight: '700', typography_text_decoration: 'none',
      background_color: blanco ? HEX.e8blanco : HEX.secondary, button_text_color: blanco ? HEX.primary : HEX.e8blanco,
      button_background_hover_color: blanco ? HEX.e8grisc : HEX.primary, hover_color: blanco ? HEX.primary : HEX.e8blanco,
      border_radius: px(30, 30, 30, 30, true), text_padding: px(14, 32, 14, 32),
      __globals__: { background_color: gl(blanco ? 'e8blanco' : 'secondary'), button_text_color: gl(blanco ? 'primary' : 'e8blanco'),
        button_background_hover_color: gl(blanco ? 'e8grisc' : 'primary'), hover_color: gl(blanco ? 'primary' : 'e8blanco') }
    } };
  }
  function cajaIcono(icono, tit) {
    return { id: id(), elType: 'widget', widgetType: 'icon-box', isInner: false, elements: [], settings: {
      selected_icon: icono, view: 'default', position: 'top', position_mobile: 'top',
      title_text: tit, description_text: '', title_size: 'h3', text_align: 'center',
      primary_color: HEX.secondary, icon_size: size(36), icon_space: size(14), title_color: HEX.primary,
      title_typography_typography: 'custom', title_typography_font_size: size(20), title_typography_font_weight: '700',
      __globals__: { primary_color: gl('secondary'), title_color: gl('primary') }
    } };
  }
  function html(codigo) { return { id: id(), elType: 'widget', widgetType: 'html', isInner: false, elements: [], settings: { html: codigo } }; }

  // ---------- Página ----------
  function buscar(els, ident) { for (const e of els || []) { if (e.id === ident) return e; const r = buscar(e.elements, ident); if (r) return r; } return null; }
  function S(els, ident) { const e = buscar(els, ident); if (!e) throw new Error('Portada: falta el elemento ' + ident); return e.settings; }

  function buildPortada(actuales, a) {
    n = 0;
    const tomar = ident => { const e = (actuales || []).find(x => x.id === ident); if (!e) throw new Error('Portada: falta la sección ' + ident); return JSON.parse(JSON.stringify(e)); };
    const slider = tomar('78644b6');
    const equipo = tomar('7726e95');

    // 1) ¿Qué es EmprendeLab? — mismo texto, sin los saltos de línea a mitad de frase [A: solo formato]
    const qeTxt = limpio(S(actuales, 'f1bea61').editor);
    const corte = qeTxt.indexOf('Somos el punto');
    const qeHtml = corte > 0 ? '<p>' + qeTxt.slice(0, corte).trim() + '</p><p>' + qeTxt.slice(corte).trim() + '</p>' : '<p>' + qeTxt + '</p>';
    const pilares = ['f6b554b', '89d154e', '1a41845'].map(k => S(actuales, k));
    const botonNos = S(actuales, '7cd205c');
    const s1 = seccion('primary', [
      ...encabezado(S(actuales, '122f511').title, qeHtml, true),
      fila(pilares.map(p => tarjeta([cajaIcono(p.selected_icon, p.title_text)], 31, 31, { flex_justify_content: 'center' }))),
      boton(botonNos.text, { url: botonNos.link.url }, 'blanco')
    ], { background_image: { url: a.texturaAzul.url, id: a.texturaAzul.id, size: '', alt: '', source: 'library' }, background_position: 'center center', background_size: 'cover' });

    // 2) Podcast y revista — dos tarjetas con su incrustación y su botón
    const podTxt = limpio(S(actuales, '487bcdf0').editor), revTxt = limpio(S(actuales, 'f20c255').editor);
    const podBtn = S(actuales, '7d39b9bb'), revBtn = S(actuales, '31d7918');
    const spotify = String(S(actuales, '187dcdf').html || '').replace(/height="352"/, 'height="232"');
    const flip = String(S(actuales, '5e013a7').html || '');
    const s2 = seccion('e8grisc', [
      ...encabezado(T.seccionContenidos, null),
      fila([
        tarjeta([titulo(S(actuales, '75281d94').title, 'h3', { tam: 24, tamT: 22, tamM: 22, align: 'left' }), texto(podTxt, { tam: 16 }), html(spotify), boton(T.botonPodcast, { url: podBtn.link.url, is_external: 'on' })], 48, 100),
        tarjeta([titulo(S(actuales, '59b963f').title, 'h3', { tam: 24, tamT: 22, tamM: 22, align: 'left' }), texto(revTxt, { tam: 16 }), html(flip), boton(revBtn.text, { url: revBtn.link.url, is_external: 'on' })], 48, 100)
      ])
    ]);

    // 3) Casos de Éxito — mismas imágenes, más grandes y ampliables
    const car = S(actuales, '3d7b880');
    const s3 = seccion('e8blanco', [
      ...encabezado(S(actuales, '818a918').title, null),
      { id: id(), elType: 'widget', widgetType: 'image-carousel', isInner: false, elements: [], settings: {
        carousel: car.carousel, thumbnail_size: 'large', slides_to_show: '3', slides_to_show_tablet: '2', slides_to_show_mobile: '1',
        slides_to_scroll: '1', navigation: 'both', link_to: 'file', open_lightbox: 'yes', image_stretch: 'no',
        autoplay: 'yes', autoplay_speed: 5000, infinite: 'yes', pause_on_hover: 'yes', image_spacing: 'custom', image_spacing_custom: size(24),
        arrows_color: HEX.primary, dots_color: HEX.primary, __globals__: { arrows_color: gl('primary'), dots_color: gl('primary') },
        _element_width: 'initial', _element_custom_width: size(100, '%')
      } }
    ]);

    // 4) Programas académicos — la franja de las facultades pasa a ser la introducción
    const bandaTxt = limpio(S(actuales, '61a8b48').editor)
      .replace('Facultad de Ciencias Administrativas', '<strong>Facultad de Ciencias Administrativas</strong>')
      .replace('Facultad de Ingenierías y Ciencias Básicas', '<strong>Facultad de Ingenierías y Ciencias Básicas</strong>');
    const programa = (img, tit) => {
      const im = S(actuales, img), h = S(actuales, tit);
      return tarjeta([
        { id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: {
          image: im.image, image_size: 'medium', width: size(160), width_mobile: size(150), align: 'center',
          link_to: 'custom', link: Object.assign({ is_external: 'on', nofollow: '', custom_attributes: '' }, im.link || {})
        } },
        // Sin enlace en el nombre: el tema subraya el <a> interno y Elementor (sin Pro) no lo deja quitar.
        // El enlace al programa queda en el logo, como estaba.
        titulo(h.title, 'h4', { tam: 19, tamT: 18, tamM: 19 })
      ], 31, 31, { flex_align_items: 'center', flex_justify_content: 'flex-start' });
    };
    const facultad = (tit, pares) => [titulo(S(actuales, tit).title, 'h3', { tam: 24, tamT: 22, tamM: 22 }), fila(pares.map(([i, t]) => programa(i, t)))];
    const s4 = seccion('e8grisc', [
      ...encabezado(T.seccionProgramas, '<p>' + bandaTxt + '</p>'),
      ...facultad('962f25d', [['456ae23', '18e533a'], ['3039152', '194d292'], ['96e5bef', '1bc1bf8']]),
      ...facultad('d7246d1', [['03e5966', '0cd9e33'], ['a49edde', 'b3b55c9'], ['e5422d0', 'b46c3b7']])
    ]);

    // 5) Cierre — mismo llamado que en «Ruta de Emprendimiento»
    const s5 = seccion('primary', [
      titulo(T.cierreTitulo, 'h2', { color: 'e8blanco' }),
      texto(T.cierreTexto, { color: 'e8blanco', align: 'center', tam: 20, tamM: 18 }),
      boton(T.cierreBoton, { url: a.ruta })
    ], { background_image: { url: a.texturaAzulProfunda.url, id: a.texturaAzulProfunda.id, size: '', alt: '', source: 'library' }, background_position: 'center center', background_size: 'cover' });

    return [slider, s1, equipo, s2, s3, s4, s5];
  }

  // Botón de la diapositiva «Ruta de Emprendimiento» (plantilla 1421): iba a /conexion-empresarial/.
  function arreglarSlide1(elementos, urlRuta) {
    const out = JSON.parse(JSON.stringify(elementos));
    const b = buscar(out, 'bc82a10');
    if (!b) throw new Error('Plantilla 1421: falta el botón bc82a10');
    const antes = b.settings.link && b.settings.link.url;
    b.settings.link = Object.assign({}, b.settings.link || {}, { url: urlRuta });
    return { elements: out, antes };
  }

  const PENDIENTES_APROBACION = [
    ['Etiqueta de sección', T.seccionContenidos], ['Botón (tilde y mayúscula)', T.botonPodcast], ['Etiqueta de sección', T.seccionProgramas],
    ['Reutilizado de Ruta de Emprendimiento', T.cierreTitulo + ' ' + T.cierreTexto + ' · botón «' + T.cierreBoton + '» → /ruta-de-emprendimiento/'],
    ['Solo formato', '«¿Qué es EmprendeLab?» y la franja de las facultades: mismos textos, sin los saltos de línea a mitad de frase'],
    ['Enlace corregido', 'Diapositiva «Ruta de Emprendimiento»: el botón «Inicia Tu Ruta» iba a /conexion-empresarial/; pasa a /ruta-de-emprendimiento/'],
    ['Sin cambiar (para decidir)', 'Diapositiva «Academia en Acción»: «Descubre Oportunidades» va a /conexion-empresarial/ (¿debería ir a /academia-empresarial/?)']
  ];

  const api = { buildPortada, arreglarSlide1, T, PENDIENTES_APROBACION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26P = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp, actp] = process.argv.slice(2);
    const out = buildPortada(JSON.parse(fs.readFileSync(inp, 'utf8')), JSON.parse(fs.readFileSync(actp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(out));
    const palabras = s => String(s || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    let max = 0; const walk = l => l.forEach(e => { const s = e.settings || {}; if (!['html', 'image-carousel', 'sina_content_slider'].includes(e.widgetType)) max = Math.max(max, palabras([s.editor, s.title].filter(Boolean).join(' '))); walk(e.elements || []); });
    walk(out.filter(e => !['78644b6', '7726e95'].includes(e.id)));
    console.log('secciones:', out.length, '| elementos nuevos:', n, '| máx. palabras por módulo visible:', max);
  }
})(typeof window !== 'undefined' ? window : globalThis);
