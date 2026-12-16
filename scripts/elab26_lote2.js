// ELAB-26 · Lote 2 (14 nov): Conexión Empresarial (1388), Academia Empresarial (1401), Alianzas Empresariales (1408),
// Inspírate (1384), Blog (15) y Contacto (13), con el patrón de Ruta, portada, Nosotros, Cursos y Tienda:
// encabezado → introducción → bloques con título → llamado a la acción.
// Todo el texto sale de la propia página (por id). Lo nuevo va marcado [E] (etiqueta de sección) o [N] (texto nuevo)
// y está en PENDIENTES_APROBACION. También limpia los carruseles de testimonios de la portada y la Tienda.
// Uso local:  node scripts/elab26_lote2.js lote2_antes.json cursos1113.json inspirate1584.json portada10.json tienda1695.json salida.json BASE
// Uso en el editor: cargar el archivo; queda window.ELAB26L2 con build(nombre, actuales, comun) y limpiarTestimonios(els).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e2l' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });
  const sombra = { horizontal: 0, vertical: 6, blur: 24, spread: 0, color: 'rgba(0,23,72,0.10)' };
  const limpio = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const conPunto = t => (/[.!?…]$/.test(t) ? t : t + '.');
  const copia = o => JSON.parse(JSON.stringify(o));

  // Textos nuevos (todos en PENDIENTES_APROBACION).
  const T = {
    lineas: 'Líneas de trabajo', // [E] Conexión
    formas: 'Formas de alianza', // [E] Alianzas
    contenidos: 'Nuestros contenidos', // [E] Inspírate
    cursosDisponibles: 'Cursos disponibles', // [E] Academia (ya aprobada en Cursos)
    publicaciones: 'Últimas publicaciones', // [E] Blog
    escribenos: 'Escríbenos', // [E] Contacto
    blogFrase: 'Artículos sobre emprendimiento, educación y vida universitaria', // [N] Blog
    contacto: 'Contacto' // título del encabezado nuevo de Contacto (es el nombre de la página)
  };
  // Correcciones de ortografía sobre el texto existente.
  const CORRIGE = [[/estapas/g, 'etapas'], [/apreden/g, 'aprenden'], [/inspiran a transforman/g, 'inspiran a transformar'], [/Emprendelab/g, 'EmprendeLab']];
  const corrige = t => CORRIGE.reduce((s, [a, b]) => s.replace(a, b), String(t));

  // ---------- Piezas ----------
  function seccion(fondo, hijos, extra) {
    return { id: id(), elType: 'container', isInner: false, settings: Object.assign({
      content_width: 'boxed', flex_direction: 'column', flex_align_items: 'center', flex_gap: gap(28),
      padding: px(72, 24, 72, 24), padding_tablet: px(56, 24, 56, 24), padding_mobile: px(44, 16, 44, 16),
      background_background: 'classic', background_color: HEX[fondo], __globals__: { background_color: gl(fondo) }
    }, extra || {}), elements: hijos };
  }
  function fila(hijos, extra) {
    return { id: id(), elType: 'container', isInner: true, settings: Object.assign({
      content_width: 'full', flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center',
      flex_align_items: 'stretch', flex_gap: gap(24), width: size(100, '%')
    }, extra || {}), elements: hijos };
  }
  function tarjeta(hijos, ancho, anchoT, extra) {
    return { id: id(), elType: 'container', isInner: true, settings: Object.assign({
      content_width: 'full', flex_direction: 'column', flex_gap: gap(12), flex_align_items: 'center', flex_justify_content: 'flex-start',
      width: size(ancho, '%'), width_tablet: size(anchoT, '%'), width_mobile: size(100, '%'),
      padding: px(28, 22, 28, 22), padding_mobile: px(24, 18, 24, 18),
      background_background: 'classic', background_color: HEX.e8blanco, __globals__: { background_color: gl('e8blanco') },
      border_radius: px(12, 12, 12, 12, true), box_shadow_box_shadow_type: 'yes', box_shadow_box_shadow: sombra
    }, extra || {}), elements: hijos };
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
    const o = Object.assign({ tam: 16, tamM: 16, color: 'text', ancho: null, crece: false }, opts || {});
    const s = {
      editor: '<p>' + t + '</p>', align: 'center', text_color: HEX[o.color], typography_typography: 'custom',
      typography_font_size: size(o.tam), typography_font_size_mobile: size(o.tamM), typography_line_height: size(1.6, 'em'), __globals__: { text_color: gl(o.color) }
    };
    if (o.ancho) { s._element_width = 'initial'; s._element_custom_width = size(o.ancho, '%'); s._element_width_tablet = 'inherit'; s._element_width_mobile = 'inherit'; }
    if (o.crece) s._flex_size = 'grow'; // empuja el botón al fondo de la tarjeta: botones alineados entre tarjetas
    return { id: id(), elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [], settings: s };
  }
  function icono(sel) {
    return { id: id(), elType: 'widget', widgetType: 'icon', isInner: false, elements: [], settings: {
      selected_icon: sel, align: 'center', primary_color: HEX.secondary, size: size(40), __globals__: { primary_color: gl('secondary') }
    } };
  }
  function boton(textoB, link, extra) {
    const s = Object.assign({
      text: textoB, link, size: 'md', align: 'center',
      typography_typography: 'custom', typography_font_size: size(16), typography_font_weight: '700', typography_text_decoration: 'none',
      background_color: HEX.secondary, button_text_color: HEX.e8blanco, button_background_hover_color: HEX.primary, hover_color: HEX.e8blanco,
      border_radius: px(30, 30, 30, 30, true), text_padding: px(14, 30, 14, 30),
      __globals__: { background_color: gl('secondary'), button_text_color: gl('e8blanco'), button_background_hover_color: gl('primary'), hover_color: gl('e8blanco') }
    }, extra || {});
    return { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: s };
  }
  // Enlace interno: misma pestaña (antes «abrir en pestaña nueva» en enlaces del propio sitio).
  const interno = url => ({ url, is_external: '', nofollow: '', custom_attributes: '' });
  const esInterno = (url, base) => url.startsWith(base) || url.startsWith('/');
  function imagen(img, opts) {
    const o = Object.assign({ alto: 200, ancho: 100 }, opts || {});
    return { id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: {
      image: img, image_size: 'large', align: 'center', width: size(o.ancho, '%'), height: size(o.alto), 'object-fit': 'contain',
      image_border_radius: px(8, 8, 8, 8, true)
    } };
  }

  // Encabezado: mismo estilo que el de Conexión (gris, título grande y frase). Se clona con ids nuevos.
  function ajustaFrase(h) { // la frase medía 14 px en tableta; criterio de lectura: 16 px o más
    h.settings.typography_font_size_tablet = size(18);
    h.settings.typography_font_size_mobile = size(17);
    return h;
  }
  function encabezado(base, tit, frase) {
    const e = copia(base);
    e.id = id();
    e.settings._title = 'Encabezado';
    const [h1, h5] = e.elements;
    h1.id = id(); h1.settings.title = tit;
    h5.id = id(); h5.settings.title = frase;
    ajustaFrase(h5);
    e.elements = [h1, h5];
    return e;
  }
  // Cierre azul con la pregunta y el botón de WhatsApp que ya están en Cursos (mismo texto, mismo enlace).
  function cierre(comun) {
    return seccion('primary', [
      titulo(comun.pregunta, 'h2', { color: 'e8blanco' }), filete('e8blanco'),
      boton(comun.wa.text, comun.wa.link, {
        selected_icon: comun.wa.selected_icon, icon_align: 'left', icon_indent: size(10), typography_font_size: size(17), text_padding: px(16, 34, 16, 34),
        button_background_hover_color: HEX.e8blanco, hover_color: HEX.primary,
        __globals__: { background_color: gl('secondary'), button_text_color: gl('e8blanco'), button_background_hover_color: gl('e8blanco'), hover_color: gl('primary') }
      })
    ]);
  }

  function buscar(els, ident) { for (const e of els || []) { if (e.id === ident) return e; const r = buscar(e.elements, ident); if (r) return r; } return null; }
  function W(els, ident, pag) { const e = buscar(els, ident); if (!e) throw new Error(pag + ': falta el elemento ' + ident); return e; }
  const S = (els, ident, pag) => W(els, ident, pag).settings;
  const raiz = (a, ident, pag) => { const e = a.find(x => x.id === ident); if (!e) throw new Error(pag + ': falta la sección ' + ident); return copia(e); };

  // ---------- Páginas ----------
  function conexion(a, comun) {
    const P = 'Conexión';
    const encab = raiz(a, 'ba53f36', P);
    ajustaFrase(encab.elements.find(e => e.id === 'd7fb00e'));
    const intro = seccion('e8blanco', [texto(conPunto(limpio(S(a, '2f2ca38', P).editor)), { tam: 19, tamM: 17, ancho: 72 })], { padding: px(56, 24, 56, 24) });
    // [caja, botón] en el orden actual. «Recibe Practicantes» iba a /talento-en-practica/ (página vacía, ELAB-18): pasa a Contacto.
    const pares = [['caeaee2', 'bf7128b'], ['4d19fd5', '3e5cc88'], ['b4d90a6', '0c3c81f'], ['aa329bc', '9c9768c']];
    const tarjetas = pares.map(([caja, bot]) => {
      const c = S(a, caja, P), b = S(a, bot, P);
      let url = b.link.url;
      if (/talento-en-practica/.test(url)) url = comun.base + '/contacto/';
      return tarjeta([icono(c.selected_icon), titulo(c.title_text, 'h3', { tam: 21, tamT: 20, tamM: 21 }),
        texto(corrige(c.description_text), { crece: true }), boton(b.text, interno(url))], 23, 48);
    });
    const bloques = seccion('e8grisc', [titulo(T.lineas), filete(), fila(tarjetas)]);
    return [encab, intro, bloques, cierre(comun)];
  }

  function academia(a, comun) {
    const P = 'Academia';
    const encab = raiz(a, 'f6369e2', P);
    const frase = encab.elements.find(e => e.id === '01b13bc');
    // La frase del encabezado tenía 2 oraciones (45 palabras); queda la primera. La segunda repetía lo que dice la introducción.
    frase.settings.title = limpio(frase.settings.title).split(/(?<=\.)\s+/)[0];
    ajustaFrase(frase);
    const intro = seccion('e8blanco', [texto(conPunto(corrige(limpio(S(a, '1294530', P).editor))), { tam: 19, tamM: 17, ancho: 72 })], { padding: px(56, 24, 56, 24) });
    const sc = S(a, '3e957ca', P).shortcode.trim();
    const listado = { id: id(), elType: 'widget', widgetType: 'shortcode', isInner: false, elements: [], settings: { shortcode: sc, _element_width: 'initial', _element_custom_width: size(100, '%') } };
    // Esta página usa la plantilla por defecto del tema, que subraya los enlaces de .page-content (Cursos usa «Elementor ancho
    // completo» y no los subraya). Sin Elementor Pro no hay CSS por widget: un bloque HTML con la regla solo para este listado.
    const estilo = { id: id(), elType: 'widget', widgetType: 'html', isInner: false, elements: [], settings: {
      html: '<style>.elementor-element-' + listado.id + ' a{text-decoration:none}</style>', _element_width: 'initial', _element_custom_width: size(0) } };
    const bloques = seccion('e8grisc', [titulo(T.cursosDisponibles), filete(), listado, estilo]);
    return [encab, intro, bloques, cierre(comun)];
  }

  function alianzas(a, comun) {
    const P = 'Alianzas';
    const encab = raiz(a, 'd9da3dd', P);
    const sub = encab.elements.find(e => e.id === '1db3bf7');
    const partes = limpio(sub.settings.title).split(/(?<=\.)\s+/);
    sub.settings.title = partes[0]; // «Conectamos con empresas, gremios e instituciones que apuestan por el talento y la innovación.»
    for (const k of Object.keys(sub.settings)) if (/^_border/.test(k)) delete sub.settings[k]; // sin el recuadro blanco
    ajustaFrase(sub);
    const intro = seccion('e8blanco', [texto(conPunto(partes.slice(1).join(' ')), { tam: 19, tamM: 17, ancho: 72 })], { padding: px(56, 24, 56, 24) });
    const trios = [['77698ba', '58e4060', '407dc4d'], ['daa4d43', '89a3cf6', '29032a1'], ['88a877b', '23e9816', '448ec84']];
    const tarjetas = trios.map(([ic, ti, tx]) => tarjeta([icono(S(a, ic, P).selected_icon), titulo(S(a, ti, P).title, 'h3', { tam: 21, tamT: 20, tamM: 21 }),
      texto(limpio(S(a, tx, P).editor))], 31, 48));
    const bloques = seccion('e8grisc', [titulo(T.formas), filete(), fila(tarjetas)]);
    // «Quienes ya se han unido»: el logo de Café Quindío (blanco; sobre blanco no se veía) en un recuadro azul.
    // Los testimonios de estudiantes salen de esta página (no son aliados; uno repetido y otro de plantilla).
    const logo = (S(a, '9755e90', P).carousel || []).find(x => Number(x.id) === 1933);
    if (!logo) throw new Error(P + ': no está el logo 1933 en el carrusel');
    const aliados = seccion('e8blanco', [titulo(limpio(S(a, 'cdb079b', P).editor)), filete(),
      fila([{ id: id(), elType: 'container', isInner: true, settings: {
        content_width: 'full', flex_direction: 'column', flex_align_items: 'center', flex_justify_content: 'center',
        width: size(280), width_mobile: size(100, '%'), min_height: size(140), padding: px(28, 28, 28, 28, true),
        background_background: 'classic', background_color: HEX.primary, __globals__: { background_color: gl('primary') }, border_radius: px(12, 12, 12, 12, true)
      }, elements: [{ id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: {
        image: { id: 1933, url: logo.url, alt: 'Café Quindío', source: 'library', size: '' }, image_size: 'medium', width: size(210), align: 'center' } }] }])]);
    return [encab, intro, bloques, aliados, cierre(comun)];
  }

  function inspirate(a, comun) {
    const P = 'Inspírate';
    if (!buscar(a, '147d126')) throw new Error(P + ': falta el carrusel del encabezado 147d126');
    // El encabezado era un carrusel de 1 sola diapositiva (plantilla 1584, con un «Lorem ipsum» guardado aunque no se viera).
    // Pasa a encabezado fijo con el mismo título y frase (los de la plantilla 1584).
    const encab = encabezado(comun.encabezadoBase, comun.inspirate.titulo, corrige(comun.inspirate.frase));
    const trios = [['bdd885f', 'df71377', 'f5ff152', '9738499'], ['8742f2d', 'dad133a', 'f043355', '9ff092a'], ['d4e638d', '91c4c1e', '1e3d5ab', 'c63f394']];
    const tarjetas = trios.map(([im, ti, tx, bo]) => {
      const b = S(a, bo, P);
      let link = b.link;
      // «Conoce el catálogo» (Tienda Humboldt) enlazaba al podcast de Spotify: pasa a la página Tienda Humboldt del sitio (ELAB-16).
      if (/cat[aá]logo/i.test(b.text)) link = interno(comun.base + '/tienda-humboldt/');
      return tarjeta([imagen(S(a, im, P).image), titulo(S(a, ti, P).title, 'h3', { tam: 21, tamT: 20, tamM: 21 }),
        texto(corrige(limpio(S(a, tx, P).editor)), { crece: true }), boton(b.text, link)], 31, 48);
    });
    // Fondo blanco: sin introducción, una sección gris quedaría pegada al encabezado gris.
    const bloques = seccion('e8blanco', [titulo(T.contenidos), filete(), fila(tarjetas)]);
    return [encab, bloques, cierre(comun)];
  }

  function blog(a, comun) {
    const P = 'Blog';
    const enc = raiz(a, '5a3f7e4', P);
    // El encabezado del blog solo tenía título: se le pone la frase [N] con el mismo estilo que los demás.
    const h5 = copia(comun.encabezadoBase.elements[1]); h5.id = id(); h5.settings.title = T.blogFrase; ajustaFrase(h5);
    enc.elements = [enc.elements[0], h5];
    Object.assign(enc.settings, { flex_direction: 'column', flex_justify_content: 'center', flex_align_items: 'center', flex_gap: gap(20) });
    const grid = copia(W(a, 'ba7d3da', P));
    Object.assign(grid.settings, { no_posts_found_text: 'No hay publicaciones.', load_more_button_text: 'Cargar más', read_more_label: 'Leer más', author_prefix: 'Por',
      comment_count_label_singular: 'comentario', comment_count_label_plural: 'comentarios', _element_width: 'initial', _element_custom_width: size(100, '%') });
    const bloques = seccion('e8blanco', [titulo(T.publicaciones), filete(), grid]);
    return [enc, bloques, cierre(comun)];
  }

  function contacto(a, comun) {
    const P = 'Contacto';
    // La página no tenía encabezado: la frase destacada pasa a ser la del encabezado nuevo.
    const encab = encabezado(comun.encabezadoBase, T.contacto, limpio(S(a, 'f1dee7f', P).title));
    const form = copia(W(a, 'e9ea10d', P)); // mismo formulario (WPForms #564, con reCAPTCHA)
    form.settings._element_width = 'initial'; form.settings._element_custom_width = size(100, '%');
    const tarjetaForm = tarjeta([form], 70, 90, { flex_align_items: 'stretch', padding: px(36, 36, 36, 36, true), padding_mobile: px(24, 18, 24, 18) });
    const bloques = seccion('e8blanco', [titulo(T.escribenos), filete(),
      texto(limpio(S(a, '3c5f128', P).editor), { tam: 18, tamM: 16, ancho: 72 }), tarjetaForm]);
    return [encab, bloques];
  }

  // ---------- Testimonios (portada y Tienda) ----------
  // Fuera: 1774/1775 «Margaret Jordan, De Colombia» (tarjeta de plantilla con foto de banco), 1922 (copia exacta de 1916)
  // y 1933 (logo blanco de Café Quindío: en un carrusel blanco no se ve; va a Alianzas).
  const FUERA_TESTIMONIOS = [1774, 1775, 1922, 1933];
  function limpiarTestimonios(els) {
    let quitadas = 0;
    const out = copia(els);
    const rec = list => { for (const e of list || []) {
      if (e.widgetType === 'image-carousel' && Array.isArray(e.settings.carousel)) {
        const antes = e.settings.carousel.length;
        e.settings.carousel = e.settings.carousel.filter(x => !FUERA_TESTIMONIOS.includes(Number(x.id)));
        quitadas += antes - e.settings.carousel.length;
      }
      rec(e.elements);
    } };
    rec(out);
    return { elementos: out, quitadas };
  }

  // Lo común se saca de páginas ya publicadas: cierre de Cursos (1113), encabezado de Conexión (1388) y la plantilla 1584.
  function comunDesde(cursos, conexionEls, plantilla1584, base) {
    const last = cursos[cursos.length - 1];
    const h = last.elements.find(e => e.widgetType === 'heading');
    const b = last.elements.find(e => e.widgetType === 'button');
    if (!h || !b || !/wa\.me/.test(b.settings.link.url)) throw new Error('Cursos: no está la banda de cierre con WhatsApp');
    const hs = []; const rec = l => { for (const e of l || []) { if (e.widgetType === 'heading') hs.push(e.settings.title); rec(e.elements); } }; rec(plantilla1584);
    if (hs.length < 2) throw new Error('Plantilla 1584: faltan título y frase');
    const encabezadoBase = (conexionEls || []).find(x => x.id === 'ba53f36');
    if (!encabezadoBase) throw new Error('Conexión: falta el encabezado ba53f36');
    return { base, pregunta: h.settings.title, wa: { text: b.settings.text, link: b.settings.link, selected_icon: b.settings.selected_icon },
      encabezadoBase: copia(encabezadoBase), inspirate: { titulo: hs[0], frase: hs[1] } };
  }

  const BUILD = { conexion, academia, alianzas, inspirate, blog, contacto };
  function build(nombre, actuales, comun) { n = 0; return BUILD[nombre](actuales || [], comun); }
  const IDS = { conexion: 1388, academia: 1401, alianzas: 1408, inspirate: 1384, blog: 15, contacto: 13 };

  const PENDIENTES_APROBACION = [
    ['Todas', 'Orden', 'Encabezado → introducción → bloques con título → banda azul de cierre con «¿Quieres conocer más sobre alguna de nuestras ofertas?» y el botón de WhatsApp «Solicita más información» (los de Cursos). Contacto no lleva banda de cierre: el formulario es el llamado a la acción'],
    ['Todas', 'Etiquetas de sección [E]', 'Conexión: «' + T.lineas + '» · Alianzas: «' + T.formas + '» · Inspírate: «' + T.contenidos + '» · Academia: «' + T.cursosDisponibles + '» · Blog: «' + T.publicaciones + '» · Contacto: «' + T.escribenos + '»'],
    ['Conexión', 'Formato', 'Las 4 líneas (Academia, Ruta, Alianzas, Talento en Práctica) en una sola fila de tarjetas (antes 3 + 1 suelta). La franja azul con «Desde EmprendeLab fortalecemos…» pasa a ser la introducción'],
    ['Conexión', 'Enlace', '«Recibe Practicantes» llevaba a «Talento en Práctica», que está vacía (ELAB-18): pasa a Contacto hasta que esa página tenga contenido'],
    ['Academia', 'Se retira (repetido)', 'La segunda oración del encabezado («Ofrecemos cursos y programas de actualización profesional…»): la introducción dice lo mismo con más detalle'],
    ['Alianzas', 'Formato', 'La frase larga del encabezado (50 palabras, en un recuadro blanco) se parte: la primera oración queda en el encabezado y el resto pasa a la introducción'],
    ['Alianzas', 'Se retira', 'El carrusel de testimonios de «Quienes ya se han unido»: son estudiantes, no aliados; «Carlos Ramírez» salía dos veces y «Margaret Jordan, De Colombia» es una tarjeta de plantilla. En su lugar, el logo de Café Quindío (estaba en el carrusel pero no se veía: es blanco sobre blanco)'],
    ['Inspírate', 'Formato', 'El encabezado era un carrusel de una sola diapositiva: pasa a encabezado fijo con el mismo título y frase. Las imágenes de las tarjetas se ven completas (antes recortadas en círculo)'],
    ['Inspírate', 'Enlace roto', '«Conoce el catálogo» (Tienda Humboldt) llevaba al podcast de Spotify: pasa a la página Tienda Humboldt del sitio (ELAB-16)'],
    ['Blog', 'Texto nuevo [N]', 'Frase del encabezado: «' + T.blogFrase + '» (sale de las categorías de los artículos)'],
    ['Blog', 'Formato', 'Etiquetas del listado en español («Leer más», «Cargar más», «No hay publicaciones.»)'],
    ['Contacto', 'Formato', 'Encabezado nuevo («Contacto» + «Consulta con nosotros la información que sea de tu interés»). El mismo formulario va en una tarjeta blanca: antes los nombres de los campos eran negros sobre azul y casi no se leían. Se retiran la foto decorativa y las ondas'],
    ['Todas', 'Correcciones', '«estapas» → «etapas» (Conexión) · «apreden» → «aprenden» (Academia) · «inspiran a transforman» → «inspiran a transformar» y «Emprendelab» → «EmprendeLab» (Inspírate). Los enlaces internos abren en la misma pestaña'],
    ['Portada y Tienda', 'Se retira', 'Del carrusel de testimonios: «Margaret Jordan» (plantilla), la copia repetida de «Carlos Ramírez» y el logo de Café Quindío (no se veía). Pregunta: ¿los testimonios de Carlos Ramírez, Andrés Herrera y Laura Gómez son reales? Si no, también salen'],
    ['Mi Perfil', 'Sin cambiar', 'Es la pantalla de acceso de Tutor LMS']
  ];

  const api = { build, comunDesde, limpiarTestimonios, IDS, T, PENDIENTES_APROBACION, FUERA_TESTIMONIOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26L2 = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, cursosF, plantillaF, portadaF, tiendaF, outp, base] = process.argv.slice(2);
    const leer = f => JSON.parse(fs.readFileSync(f, 'utf8'));
    const antes = leer(inp);
    const comun = comunDesde(leer(cursosF), antes.conexion.data, leer(plantillaF), base || 'http://localhost:8088');
    const out = {};
    for (const k of Object.keys(IDS)) { out[IDS[k]] = build(k, antes[k].data, comun); console.log(k, IDS[k], 'secciones:', out[IDS[k]].length, '| elementos nuevos:', n); }
    for (const [pid, f] of [[10, portadaF], [1695, tiendaF]]) { const r = limpiarTestimonios(leer(f)); out[pid] = r.elementos; console.log('testimonios', pid, 'quitadas:', r.quitadas); }
    fs.writeFileSync(outp, JSON.stringify(out));
  }
})(typeof window !== 'undefined' ? window : globalThis);
