// ELAB-8 · Paleta y fuentes institucionales para Elementor.
// Una sola lógica para la copia local (Node) y para producción (editor de Elementor, en el navegador).
//
// Uso en local:
//   node scripts/elab8_mapeo.js entrada.json salida.json informe.json
//   (entrada.json = {"kit_id": n, "kit": {...ajustes del kit...}, "docs": {"<id>": [elementos]}}; lo genera WP-CLI)
// Uso en el navegador: cargar el archivo; queda window.ELAB8 con transformDoc() y kitPatch().
(function (root) {
  'use strict';

  // Globales institucionales (provisionales hasta el manual de marca; ver docs/ELAB-7).
  const G = {
    primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', accent: '#DAF050',
    e8violet: '#5453E5', e8azulm: '#286798', e8azulp: '#001748', e8grisc: '#F2F2F2', e8gris: '#494948', e8blanco: '#FFFFFF'
  };
  const TITLES = {
    primary: 'Azul institucional', secondary: 'Rojo institucional', text: 'Texto', accent: 'Lima EmprendeLab (solo sobre azul)',
    e8violet: 'Violeta EmprendeLab (enlaces sobre claro)', e8azulm: 'Azul medio (hover)', e8azulp: 'Azul profundo',
    e8grisc: 'Gris claro', e8gris: 'Gris EmprendeLab', e8blanco: 'Blanco'
  };

  const KEEP = new Set(['#E4405F', '#25D366']);                       // colores de marca de Instagram y WhatsApp
  const LIGHT_BG = new Set(['#F3F5F8', '#F2F0EC']);
  const DARK_NEUTRAL = new Set(['#272727', '#514242', '#544E4E', '#635252', '#000000', '#020101']);
  const TITLEISH = new Set(['#2C3E50', '#1C244B', '#324A6D', '#204CAB', '#FF8C00', '#FE8C00', '#DBA860', '#CA9A57', '#467FF7']);
  const GRAY_TEXT = new Set(['#000000', '#272727', '#464646', '#353535']);
  const SOFT_TEXT = new Set(['#8C8C8C', '#7F8C8D']);
  const BOXES = ['container', 'section', 'column'];

  // Luminancia media medida (0 = negro, 1 = blanco) de las imágenes de fondo del sitio (11 nov 2026).
  const BG_LUM = {
    'Diseno-sin-titulo.webp': 0.11, 'hands-of-small-girl-and-her-senior-grandparents-EKH9UTX.jpg': 0.214,
    'photo-1480185660311-81671f39489c.jpg': 0.193, 'photo-1507874457470-272b3c8d8ee2.jpeg': 0.101,
    'RONyPwknRQOO3ag4xf3R_Kinsey.jpg': 0.314, '1920x844.jpg': 0.913, 'Emprendimiento_Imagen_Pagina.png': 0.356,
    'Slide-pagina-facultad.png': 0.08, 'cursos.png': 0.182, 'Fondo-sitio-web-1.png': 0.867,
    'Fondo-sitio-web-2.png': 0.654, 'Fondo-sitio-web.png': 0.112,
    'Fondo-sitio-web-azul.jpg': 0.05, 'Fondo-sitio-web-azulprofundo.jpg': 0.01
  };
  // Texturas que se cambian por su versión en colores institucionales (opts.imageMap da url e id de cada entorno).
  const IMAGE_SWAP = { 'Fondo-sitio-web-2.png': 'Fondo-sitio-web-azul.jpg', 'Fondo-sitio-web.png': 'Fondo-sitio-web-azulprofundo.jpg' };
  const fname = u => String(u || '').split('?')[0].split('/').pop();

  function norm(v) {
    if (typeof v !== 'string') return null;
    const m = v.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
    if (!m) return null;
    let h = m[1].toUpperCase();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return { hex: '#' + h.slice(0, 6), alpha: h.length === 8 ? h.slice(6) : null };
  }
  function lum(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(x => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const isDark = hex => lum(hex) < 0.3;

  // Devuelve el id del global para un color, o null para dejarlo como está.
  function mapColor(hex, key, type, ctx) {
    if (KEEP.has(hex)) return null;
    // Íconos de redes: «primary» es el círculo y «secondary» el dibujo.
    if (type === 'social-icons' && /icon_(primary|secondary)_color/.test(key)) {
      const onDarkS = ctx.ownBgDark !== null ? ctx.ownBgDark : ctx.bgDark;
      if (/primary/.test(key)) return onDarkS ? 'accent' : 'primary';
      return onDarkS ? 'e8azulp' : 'e8blanco';
    }
    const isBg = /background|_bg_|bg_color|overlay/i.test(key);
    const isBorder = /border/i.test(key);
    const isHover = /hover/i.test(key);
    const isBtn = type === 'button' || /button|btn/i.test(key);
    const isTitle = type === 'heading' || /title|heading/i.test(key);
    const isIcon = /icon/i.test(key) || ['icon', 'icon-box', 'icon-list', 'social-icons'].includes(type);
    const isDivider = type === 'divider' || /divider|separator/i.test(key);
    if (hex === '#FFFFFF') {
      // Blanco como texto dentro de una caja con fondo claro explícito (p. ej. héroe del blog, que era lima y pasa a gris claro).
      const explicitLight = !isBg && !isBorder && ((ctx.ownBgDark === false) || (ctx.ownBgDark === null && ctx.bgDark === false && ctx.explicit));
      if (explicitLight) return (isTitle || isIcon) ? 'primary' : 'text';
      return 'e8blanco';
    }
    if (isBg) {
      if (LIGHT_BG.has(hex)) return 'e8grisc';
      if (/overlay/i.test(key) && hex === '#DAF050') return 'e8grisc';   // velo lima sobre fotos claras -> gris claro
      if (isBtn) return isHover ? 'primary' : 'secondary';
      if (hex === '#5453E5' || DARK_NEUTRAL.has(hex)) return 'e8azulp';
      return 'primary';
    }
    if (isBorder) return (DARK_NEUTRAL.has(hex) || GRAY_TEXT.has(hex) || SOFT_TEXT.has(hex)) ? 'e8gris' : 'secondary';
    const onDark = ctx.ownBgDark !== null ? ctx.ownBgDark : ctx.bgDark;
    if (isDivider) return onDark ? 'accent' : 'secondary';
    if (isBtn) return onDark ? 'e8blanco' : 'primary';
    if (hex === '#DAF050') return onDark ? 'accent' : 'primary';             // nunca lima sobre claro
    if (hex === '#5453E5') return onDark ? 'e8blanco' : ((isTitle || isIcon || /nav|menu/.test(type)) ? 'primary' : 'e8violet');
    if (TITLEISH.has(hex)) return onDark ? 'e8blanco' : ((isTitle || isIcon) ? 'primary' : 'text');
    if (GRAY_TEXT.has(hex)) return onDark ? 'e8blanco' : (isIcon ? 'primary' : 'text');
    if (SOFT_TEXT.has(hex)) return onDark ? 'e8blanco' : 'e8gris';
    return onDark ? 'e8blanco' : 'text';
  }

  function mapFont(key, type) {
    if (/title|heading|button|btn|menu|nav|number|counter/i.test(key)) return 'Montserrat';
    if (['heading', 'button', 'nav-menu', 'navigation-menu', 'animated-headline'].includes(type)) return 'Montserrat';
    return 'Roboto';
  }

  function globalsOf(s) {
    if (!s.__globals__ || Array.isArray(s.__globals__) || typeof s.__globals__ !== 'object') s.__globals__ = {};
    return s.__globals__;
  }

  // Fondo propio de un color de texto: busca su pareja (color_menu_item <-> bg_color_menu_item,
  // button_text_color <-> background_color, hover_color <-> button_background_hover_color, ...).
  // Devuelve true/false si la encuentra, o null para usar el fondo de la caja que lo contiene.
  function pairedBgDark(s, key, type, bgDark) {
    const c = [];
    if (/^color_/.test(key)) { const suf = key.replace(/^color_/, ''); c.push('background_color_' + suf, 'bg_color_' + suf); }
    if (/_color_/.test(key)) { c.push(key.replace(/_color_/, '_background_color_'), key.replace(/_color_/, '_bg_color_')); }
    if (/text_color$/.test(key)) { const pre = key.replace(/text_color$/, ''); c.push(pre + 'background_color', pre + 'bg_color'); }
    if (/_color$/.test(key)) { const pre = key.replace(/_color$/, ''); c.push(pre + '_background_color', pre + '_bg_color'); }
    if (type === 'button' || /button|btn/i.test(key)) {
      if (/hover/i.test(key)) c.push('button_background_hover_color', 'background_hover_color', 'button_hover_background_color');
      else c.push('background_color', 'button_background_color', 'button_bg_color');
    }
    for (const ck of c) {
      if (ck === key || !(ck in s)) continue;
      const n = norm(s[ck]);
      if (n && (!n.alpha || n.alpha === 'FF')) {
        const g = mapColor(n.hex, ck, type, { bgDark, ownBgDark: null });
        return isDark(g ? G[g] : n.hex);
      }
    }
    return null;
  }

  function applySettings(s, type, ctx, rep, docId) {
    for (const k of Object.keys(s)) {
      const v = s[k];
      if (k === '__globals__' || k === '__dynamic__') continue;
      if (Array.isArray(v)) {                                          // repetidores (diapositivas, ítems)
        v.forEach(it => { if (it && typeof it === 'object' && !Array.isArray(it)) applySettings(it, type, ctx, rep, docId); });
        continue;
      }
      if (/color/i.test(k)) {
        const n = norm(v);
        if (!n || (n.alpha && n.alpha !== 'FF')) continue;              // transparentes y rgba() se dejan
        if (s.__globals__ && !Array.isArray(s.__globals__) && s.__globals__[k]) continue;
        const own = BOXES.includes(type) ? ctx.ownBgDark : pairedBgDark(s, k, type, ctx.bgDark);
        const g = mapColor(n.hex, k, type, { bgDark: ctx.bgDark, ownBgDark: own, explicit: ctx.explicit });
        if (!g) { rep.kept[n.hex] = (rep.kept[n.hex] || 0) + 1; continue; }
        globalsOf(s)[k] = 'globals/colors?id=' + g;
        s[k] = G[g];
        const kk = n.hex + ' -> ' + g;
        if (rep.detail) rep.detail.push({ doc: docId, type, key: k, from: n.hex, to: g, own, boxDark: ctx.bgDark });
        rep.colors[kk] = (rep.colors[kk] || 0) + 1;
        rep.total++;
        rep.byDoc[docId] = (rep.byDoc[docId] || 0) + 1;
      } else if (/font_family$/.test(k) && typeof v === 'string' && v) {
        const f = mapFont(k, type);
        if (v !== f) { s[k] = f; const kk = v + ' -> ' + f; rep.fonts[kk] = (rep.fonts[kk] || 0) + 1; }
      }
    }
  }

  // Luminancia del fondo de una caja: color + foto + velo (overlay), ya con los colores nuevos. null = sin fondo propio.
  function boxLum(s, bgDark) {
    let L = null;
    // «video» sin video muestra la imagen de respaldo (background_image): se trata como clásico.
    if (['classic', 'gradient', 'video'].includes(s.background_background)) {
      const n = norm(s.background_color);
      if (n && (!n.alpha || n.alpha === 'FF')) {
        const g = mapColor(n.hex, 'background_color', 'container', { bgDark, ownBgDark: null });
        L = lum(g ? G[g] : n.hex);
      }
      const img = s.background_image && s.background_image.url;
      if (img) { const f = fname(img); L = (f in BG_LUM) ? BG_LUM[f] : 0.2; }   // foto desconocida: oscura
    }
    if (s.background_overlay_background === 'classic') {
      const n = norm(s.background_overlay_color);
      if (n) {
        const g = mapColor(n.hex, 'background_overlay_color', 'container', { bgDark, ownBgDark: null });
        const op = s.background_overlay_opacity && s.background_overlay_opacity.size;
        const a = (op === '' || op === undefined || op === null) ? 0.5 : Number(op);
        const base = L === null ? (bgDark ? 0.05 : 1) : L;
        L = base * (1 - a) + lum(g ? G[g] : n.hex) * a;
      }
    }
    return L;
  }

  let opts = {};

  // explicit = alguna caja contenedora tiene fondo propio (color, foto o velo); sin eso no se sabe sobre qué va el texto.
  function walk(els, rep, docId, bgDark, explicit) {
    for (const e of els || []) {
      const type = e.widgetType || e.elType;
      if (!e.settings || Array.isArray(e.settings)) e.settings = {};
      const s = e.settings;
      // Solo las cajas (contenedor/sección/columna) cambian el fondo de lo que tienen dentro.
      let ownBgDark = null;
      if (BOXES.includes(type)) {
        const img = s.background_image && s.background_image.url;
        if (img && ['classic', 'gradient'].includes(s.background_background) && IMAGE_SWAP[fname(img)] && opts.imageMap) {
          const target = opts.imageMap[IMAGE_SWAP[fname(img)]];
          if (target) {
            s.background_image = { url: target.url, id: target.id, size: '', alt: '', source: 'library' };
            rep.images[fname(img) + ' -> ' + fname(target.url)] = (rep.images[fname(img) + ' -> ' + fname(target.url)] || 0) + 1;
          }
        }
        const L = boxLum(s, bgDark);
        if (L !== null) ownBgDark = L < 0.3;
      }
      applySettings(s, type, { bgDark, ownBgDark, explicit: !!explicit }, rep, docId);
      const own = BOXES.includes(type) && ownBgDark !== null;
      const childBg = own ? ownBgDark : bgDark;
      if (e.elements && e.elements.length) walk(e.elements, rep, docId, childBg, explicit || own);
    }
  }

  // Ajustes puntuales por elemento (mismos ids en local y producción).
  // d3e8f45 = menú de la cabecera: Montserrat es más ancha; a 18 px el submenú de «Comunidad» desborda 40 px a 1440 px.
  // ae74d92 = banda «Nosotros» (fondo video + imagen de respaldo + velo naranja): velo opaco para que quede banda azul sólida.
  // Títulos que en celular (375 px) desbordaban su caja con Montserrat, más ancha que la fuente anterior
  // (medido en producción el 11 nov tras aplicar ELAB-8; el desborde además empujaba fuera de pantalla el botón de OneTap):
  // tamaño solo para celular, el de escritorio no cambia.
  const M = size => ({ typography_font_size_mobile: { unit: 'px', size, sizes: [] } });
  // Títulos sin tipografía propia (heredan la del tema): hay que activar «custom» para que el tamaño en celular aplique.
  const MC = size => Object.assign({ typography_typography: 'custom' }, M(size));
  const OVERRIDES = {
    d3e8f45: { menu_typography_font_size: { unit: 'px', size: 16, sizes: [] } },
    ae74d92: { background_overlay_opacity: { unit: 'px', size: 1, sizes: [] } },
    e7281a1: M(34),   // plantilla 1421 · «Ruta de Emprendimiento» (portada), 48 px
    '122f511': M(36), // portada · «¿Qué es EmprendeLab?», 48 px
    '962f25d': M(28), // portada · «Facultad de Ciencias Administrativas», 32 px
    '18e533a': MC(24), // portada · programas: «Administración de Empresas», 32 px heredado
    '194d292': MC(24), // portada · programas: «Marketing Digital y Comunicación Estratégica»
    '1bc1bf8': MC(24), // portada · programas: «Gestión del Turismo Cultural y de Naturaleza» (cabe, se iguala a los otros dos)
    '8d203aa': M(32), // Nosotros · «Nosotros», 50 px en columna de 155 px
    '428440c': M(34), // Ruta de Emprendimiento · título, 48 px
    c5ec786: M(34),   // Ruta de Emprendimiento · «Periodicidad Semestral…», 45 px
    '78cb1ce': M(34)  // Alianzas Empresariales · título, 48 px
  };
  function applyOverrides(els, rep) {
    for (const e of els || []) {
      const o = OVERRIDES[e.id];
      if (o) for (const [k, v] of Object.entries(o)) {
        if (JSON.stringify(e.settings[k]) !== JSON.stringify(v)) { e.settings[k] = v; rep.overrides = (rep.overrides || 0) + 1; }
      }
      applyOverrides(e.elements, rep);
    }
  }

  function newReport() { return { total: 0, colors: {}, fonts: {}, kept: {}, byDoc: {}, images: {} }; }

  // options.imageMap = { 'Fondo-sitio-web-azul.jpg': {url, id}, 'Fondo-sitio-web-azulprofundo.jpg': {url, id} } del entorno.
  function transformDoc(elements, docId, rep, options) {
    opts = options || {};
    const out = JSON.parse(JSON.stringify(elements));
    applyOverrides(out, rep);                 // antes de recorrer: el velo opaco cambia qué fondo «ven» los textos
    walk(out, rep, String(docId), false, false);
    return out;
  }

  // identity = { site_name, site_description, site_logo, site_favicon } tal como está HOY en WordPress.
  // OJO 3 (11 nov, producción): al guardar el kit, Elementor copia su «Identidad del sitio» a WordPress (título del sitio,
  // ícono y logo). Este kit guardaba la de antes de la migración («FACUADMINISTRATIVAS», logoCUE, logo.webp) y el sitio
  // quedó con ese nombre e ícono hasta corregirlo. Por eso es obligatoria.
  function kitPatch(settings, identity) {
    if (!identity || !identity.site_name || !identity.site_logo || !identity.site_favicon) throw new Error('kitPatch: falta identity (nombre, logo e ícono actuales del sitio)');
    const s = (settings && !Array.isArray(settings)) ? JSON.parse(JSON.stringify(settings)) : {};
    Object.assign(s, identity);
    s.system_colors = ['primary', 'secondary', 'text', 'accent'].map(id => ({ _id: id, title: TITLES[id], color: G[id] }));
    s.custom_colors = ['e8violet', 'e8azulm', 'e8azulp', 'e8grisc', 'e8gris', 'e8blanco'].map(id => ({ _id: id, title: TITLES[id], color: G[id] }));
    s.system_typography = [
      { _id: 'primary', title: 'Títulos', typography_typography: 'custom', typography_font_family: 'Montserrat', typography_font_weight: '700' },
      { _id: 'secondary', title: 'Subtítulos', typography_typography: 'custom', typography_font_family: 'Montserrat', typography_font_weight: '600' },
      { _id: 'text', title: 'Texto', typography_typography: 'custom', typography_font_family: 'Roboto', typography_font_weight: '400' },
      { _id: 'accent', title: 'Énfasis', typography_typography: 'custom', typography_font_family: 'Roboto', typography_font_weight: '500' }
    ];
    s.body_typography_typography = 'custom';
    s.body_typography_font_family = 'Roboto';
    for (const h of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']) {
      s[h + '_typography_typography'] = 'custom';
      s[h + '_typography_font_family'] = 'Montserrat';
    }
    const g = globalsOf(s);
    Object.assign(g, {
      body_color: 'globals/colors?id=text', link_normal_color: 'globals/colors?id=e8violet', link_hover_color: 'globals/colors?id=e8azulm',
      h1_color: 'globals/colors?id=primary', h2_color: 'globals/colors?id=primary', h3_color: 'globals/colors?id=primary',
      h4_color: 'globals/colors?id=primary', h5_color: 'globals/colors?id=primary', h6_color: 'globals/colors?id=primary',
      button_background_color: 'globals/colors?id=secondary', button_text_color: 'globals/colors?id=e8blanco',
      button_hover_background_color: 'globals/colors?id=primary', button_hover_text_color: 'globals/colors?id=e8blanco'
    });
    return s;
  }

  const api = { G, TITLES, mapColor, mapFont, transformDoc, kitPatch, newReport };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB8 = api;

  // Ejecución directa en Node (copia local).
  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp, repp, imgp] = process.argv.slice(2);
    const data = JSON.parse(fs.readFileSync(inp, 'utf8'));
    const options = { imageMap: imgp ? JSON.parse(fs.readFileSync(imgp, 'utf8')) : null };
    const rep = newReport();
    if (process.env.ELAB8_DEBUG === '1') rep.detail = [];
    const docs = {};
    for (const [id, els] of Object.entries(data.docs)) docs[id] = transformDoc(els, id, rep, options);
    // Identidad: la debe exportar WP-CLI junto al kit (data.identity, desde blogname/blogdescription/custom_logo/site_icon).
    // No se toma del kit: en la exportación original el kit traía la de antes de la migración.
    fs.writeFileSync(outp, JSON.stringify({ kit_id: data.kit_id, kit: kitPatch(data.kit, data.identity), docs }));
    fs.writeFileSync(repp, JSON.stringify(rep, null, 1));
    console.log('colores reconectados:', rep.total, '| documentos:', Object.keys(rep.byDoc).length, '| fuentes cambiadas:', Object.values(rep.fonts).reduce((a, b) => a + b, 0));
  }
})(typeof window !== 'undefined' ? window : globalThis);
