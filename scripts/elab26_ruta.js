// ELAB-26 · Prototipo «Ruta de Emprendimiento» (página 1417): misma información, ordenada en secciones cortas.
// Reglas (pedido de la profesora, 11 nov): ningún módulo con más de ~60 palabras a la vista, texto de cuerpo alineado
// a la izquierda, misma estructura que tendrán las demás páginas (encabezado → introducción → bloques → llamado a la acción).
// NO se inventa contenido: los textos son los de la página actual. Lo que se recortó o adaptó está en PENDIENTES_APROBACION.
//
// Uso en local (Node):  node scripts/elab26_ruta.js actual.json salida.json activos.json
//   actual.json  = elementos actuales de la página 1417 (se conserva el encabezado 633dab0)
//   activos.json = { textura:{url,id}, infografia:{url,id}, pdf:"url", formulario:"url" } del entorno
// Uso en el editor (producción): cargar el archivo; queda window.ELAB26.buildRuta(elementosActuales, activos).
(function (root) {
  'use strict';

  let n = 0;
  const id = () => 'e26' + (++n).toString(16).padStart(4, '0');
  const gl = c => 'globals/colors?id=' + c;
  const HEX = { primary: '#003F70', secondary: '#D10013', text: '#1D1D1B', e8blanco: '#FFFFFF', e8grisc: '#F2F2F2', e8gris: '#494948' };
  const px = (t, r, b, l, linked) => ({ unit: 'px', top: String(t), right: String(r), bottom: String(b), left: String(l), isLinked: !!linked });
  const size = (s, unit) => ({ unit: unit || 'px', size: s, sizes: [] });
  const gap = g => ({ unit: 'px', size: g, column: String(g), row: String(g), isLinked: true });
  const sombra = { horizontal: 0, vertical: 6, blur: 24, spread: 0, color: 'rgba(0,23,72,0.10)' };

  // ---------- Textos (de la página actual) ----------
  // [V] = literal · [A] = adaptado (recorte o concordancia) · [E] = etiqueta nueva de sección o tarjeta
  const T = {
    queEs: {
      titulo: '¿Qué es la Ruta de Emprendimiento?', // [E]
      intro: 'El EmprendeLab se centra en lo esencial, brindar un espacio de orientación y formación práctica que permita a los estudiantes, egresados y demás actores de la comunidad universitaria transformar sus ideas en proyectos viables.', // [V]
      puntos: [
        { icono: 'fas fa-users', titulo: 'Habilidades y redes', // [E]
          texto: 'Desarrollo de habilidades blandas para el liderazgo y la creación de redes de apoyo iniciales dentro y fuera de la universidad.' }, // [V]
        { icono: 'fas fa-lightbulb', titulo: 'Validación de la idea', // [E]
          texto: 'Apoyo en aspectos básicos como la validación de la idea y la elaboración de un plan de negocio sencillo.' }, // [A] «Apoyarlos en…»
        { icono: 'fas fa-seedling', titulo: 'Cultura emprendedora', // [E]
          texto: 'Más que grandes inversiones, sembrar la cultura emprendedora, ofrecer acompañamiento cercano y generar pequeñas victorias que motiven a dar los primeros pasos con seguridad.' } // [A] recorte
      ]
    },
    fases: {
      titulo: 'Las 5 fases de la ruta', // [E]
      intro: 'Un camino práctico y progresivo para que las ideas de los participantes evolucionen hacia iniciativas sólidas: de la validación inicial a la consolidación en el ecosistema emprendedor.', // [A] une las 2 primeras frases
      lista: [
        { nombre: 'Captación Inteligente', texto: 'Identificación de ideas y prototipos mediante formularios, curso introductorio y sesión informativa.' }, // [V] sin «Corresponde a la»
        { nombre: 'Asesoría de Alto Impacto', texto: 'Talleres prácticos y acompañamiento estratégico para fortalecer el modelo de negocio.' }, // [V] sin «El desarrollo de»
        { nombre: 'Pitch de Madurez', texto: 'Presentación final ante equipo docente participante de la Ruta con retroalimentación y rutas de salida (crecimiento o re-asesoría).' }, // [V]
        { nombre: 'Ecosistema y Oportunidades', texto: 'Vinculación a otras rutas como el CINNE de la Cámara de Comercio de Armenia y del Quindío u otras de la red de Universidades. Proyección a ruedas de negocio y redes de expertos para ampliar contactos.' }, // [A] recorte leve
        { nombre: 'Medición y Mejora Continua', texto: 'Seguimiento de las iniciativas de emprendimiento a través de KPIs que den validación de avances (ventas, inversión, prototipos) y retroalimentación constante.' } // [V]
      ],
      pieInfografia: 'La ruta completa en una imagen. Toca o haz clic para ampliarla.' // [E]
    },
    beneficios: {
      titulo: 'Beneficios', // [V] (título actual)
      intro: 'Los participantes de la Ruta de Emprendimiento obtienen beneficios claros y alcanzables que fortalecen tanto sus proyectos como sus habilidades personales.', // [V] sin «- EmprendeLab»
      lista: [
        { icono: 'fas fa-search', titulo: 'Diagnóstico inicial', texto: 'Para validar en términos básicos si la idea tiene potencial real de negocio.' }, // [V]
        { icono: 'fas fa-chalkboard-teacher', titulo: 'Formación práctica', texto: 'En herramientas clave como el modelo Canvas, finanzas básicas y desarrollo de prototipos.' }, // [V]
        { icono: 'fas fa-hands-helping', titulo: 'Acompañamiento cercano', texto: 'Con docentes expertos que ayudan a tomar decisiones estratégicas.' }, // [V]
        { icono: 'fas fa-bullhorn', titulo: 'Visibilidad y conexiones', texto: 'Al presentar sus proyectos en pitchs, ruedas de negocio y ante posibles aliados o inversionistas.' }, // [V]
        { icono: 'fas fa-project-diagram', titulo: 'Acceso a redes', texto: 'De emprendedores, empresarios y egresados que potencian las oportunidades de crecimiento.' }, // [V]
        { icono: 'fas fa-chart-line', titulo: 'Seguimiento y retroalimentación', texto: 'Con métricas claras que permiten medir avances (primeras ventas, prototipos funcionales, captación de inversión).' } // [V]
      ],
      banda: 'Como el EmprendeLab hace parte de la <strong>Red Regional de Emprendimiento del Quindío</strong>, los participantes podrán tener acceso a un sin número de servicios y redes de apoyo profesional.', // [A] sujeto explícito
      cierre: 'En suma, cada participante gana confianza, conocimientos aplicables y contactos valiosos para dar pasos firmes hacia la consolidación de su emprendimiento.' // [V]
    },
    convocatorias: {
      titulo: 'Periodicidad semestral de la convocatoria', // [A] título actual recortado
      intro: 'Cada cohorte de emprendedores cuenta con un ciclo completo de formación, asesoría y pitch final por semestre, garantizando continuidad, aprendizaje constante y la posibilidad de evaluar y mejorar el proceso entre cohortes.', // [A] «De esta forma cada cohorte… cuente»
      lista: [
        { nombre: 'Convocatoria 1', fechas: 'Febrero – Junio', texto: 'Apertura de inscripciones durante el primer mes del semestre, proceso de selección en las semanas siguientes y desarrollo de las fases de la ruta hasta finalizar en junio.' }, // [V]
        { nombre: 'Convocatoria 2', fechas: 'Agosto – Diciembre', texto: 'Inicio de inscripciones en agosto, selección en septiembre y ejecución de las fases de la ruta hasta diciembre.' } // [V]
      ],
      calendarioTitulo: 'Ver el calendario mes a mes', // [E]
      // [V] transcripción literal de la imagen «EmprendeLab2.png» (tabla Mes / Actividad principal / Fase de la ruta)
      calendario: [
        ['Febrero', 'Apertura # 1: convocatoria e inscripciones', 'Captación Inteligente'],
        ['Marzo', 'Selección de proyectos y diagnóstico inicial', 'Captación Inteligente'],
        ['Abril', 'Fase de Asesoría de Alto Impacto', 'Asesoría de Alto Impacto'],
        ['Mayo', 'Talleres de validación y prototipado', 'Asesoría de Alto Impacto'],
        ['Junio', 'Pitch final y cierre de semestre', 'Pitch de Madurez'],
        ['Agosto', 'Apertura # 2: convocatoria e inscripciones', 'Captación Inteligente'],
        ['Septiembre', 'Selección de proyectos y diagnóstico inicial', 'Captación Inteligente'],
        ['Octubre', 'Fase de Asesoría de Alto Impacto', 'Asesoría de Alto Impacto'],
        ['Noviembre', 'Talleres de validación y prototipado', 'Asesoría de Alto Impacto'],
        ['Diciembre', 'Pitch final y cierre de semestre', 'Pitch de Madurez']
      ]
    },
    cierre: {
      titulo: 'El mejor momento para emprender es ahora.', // [V]
      texto: 'Da el primer paso.', // [V]
      boton: 'Inicia tu ruta', // [V]
      botonPdf: 'Guía PDF de la ruta' // [A] «Guía PDF de la ruta de emprendimiento» + botón «PDF»
    }
  };

  // ---------- Piezas ----------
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
    const o = Object.assign({ tam: 36, tamT: 32, tamM: 28, color: 'primary', align: 'center', peso: '700' }, opts || {});
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: {
      title: texto, header_size: tag || 'h2', align: o.align, align_mobile: o.alignM || o.align,
      title_color: HEX[o.color], typography_typography: 'custom', typography_font_weight: o.peso,
      typography_font_size: size(o.tam), typography_font_size_tablet: size(o.tamT), typography_font_size_mobile: size(o.tamM),
      typography_line_height: size(1.2, 'em'), __globals__: { title_color: gl(o.color) }
    } };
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
    if (o.peso) s.typography_font_weight = o.peso;
    if (o.ancho) { s._element_width = 'initial'; s._element_custom_width = size(o.ancho, '%'); s._element_width_tablet = 'inherit'; s._element_width_mobile = 'inherit'; }
    return { id: id(), elType: 'widget', widgetType: 'text-editor', isInner: false, elements: [], settings: s };
  }
  function encabezado(tit, intro, claro) {
    return [titulo(tit, 'h2', { color: claro ? 'e8blanco' : 'primary' }), filete(claro ? 'e8blanco' : 'secondary'),
      texto(intro, { align: 'center', tam: 19, tamM: 17, ancho: 72, color: claro ? 'e8blanco' : 'text' })];
  }
  function cajaIcono(icono, tit, desc) {
    return { id: id(), elType: 'widget', widgetType: 'icon-box', isInner: false, elements: [], settings: {
      selected_icon: { value: icono, library: 'fa-solid' }, view: 'default', position: 'top', position_mobile: 'top',
      title_text: tit, description_text: desc, title_size: 'h3', text_align: 'left',
      primary_color: HEX.secondary, icon_size: size(34), icon_space: size(14),
      title_color: HEX.primary, description_color: HEX.text,
      title_typography_typography: 'custom', title_typography_font_size: size(20), title_typography_font_weight: '700',
      description_typography_typography: 'custom', description_typography_font_size: size(16), description_typography_line_height: size(1.6, 'em'),
      __globals__: { primary_color: gl('secondary'), title_color: gl('primary'), description_color: gl('text') }
    } };
  }
  function numero(k) {
    return { id: id(), elType: 'widget', widgetType: 'heading', isInner: false, elements: [], settings: {
      title: String(k), header_size: 'div', align: 'center', title_color: HEX.e8blanco,
      typography_typography: 'custom', typography_font_size: size(20), typography_font_weight: '700', typography_line_height: size(44),
      _element_width: 'initial', _element_custom_width: size(44), _background_background: 'classic', _background_color: HEX.primary,
      _border_radius: { unit: '%', top: '50', right: '50', bottom: '50', left: '50', isLinked: true },
      __globals__: { title_color: gl('e8blanco'), _background_color: gl('primary') }
    } };
  }
  function boton(textoB, url, estilo) {
    const blanco = estilo === 'blanco';
    return { id: id(), elType: 'widget', widgetType: 'button', isInner: false, elements: [], settings: {
      text: textoB, link: { url, is_external: 'on', nofollow: '', custom_attributes: '' }, size: 'md', align: 'center',
      typography_typography: 'custom', typography_font_size: size(16), typography_font_weight: '700',
      typography_text_decoration: 'none', // el tema subraya los enlaces; un botón no va subrayado
      background_color: blanco ? HEX.e8blanco : HEX.secondary, button_text_color: blanco ? HEX.primary : HEX.e8blanco,
      button_background_hover_color: blanco ? HEX.e8grisc : HEX.primary, hover_color: blanco ? HEX.primary : HEX.e8blanco,
      border_radius: px(30, 30, 30, 30, true), text_padding: px(14, 32, 14, 32),
      __globals__: { background_color: gl(blanco ? 'e8blanco' : 'secondary'), button_text_color: gl(blanco ? 'primary' : 'e8blanco'),
        button_background_hover_color: gl(blanco ? 'e8grisc' : 'primary'), hover_color: gl(blanco ? 'primary' : 'e8blanco') }
    } };
  }
  function tablaCalendario(filas) {
    const td = 'style="border:1px solid #D9D9D9;padding:8px 10px;text-align:left;vertical-align:top"';
    const th = 'style="border:1px solid #D9D9D9;padding:8px 10px;text-align:left;background:#F2F2F2;color:#003F70"';
    return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.4">' +
      '<thead><tr><th ' + th + '>Mes</th><th ' + th + '>Actividad principal</th><th ' + th + '>Fase de la ruta</th></tr></thead><tbody>' +
      filas.map(f => '<tr>' + f.map(c => '<td ' + td + '>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  function acordeon(tit, html) {
    return { id: id(), elType: 'widget', widgetType: 'toggle', isInner: false, elements: [], settings: {
      tabs: [{ _id: id(), tab_title: tit, tab_content: html }],
      selected_icon: { value: 'fas fa-plus', library: 'fa-solid' }, selected_active_icon: { value: 'fas fa-minus', library: 'fa-solid' },
      title_html_tag: 'div', title_color: HEX.primary, tab_active_color: HEX.secondary, icon_color: HEX.primary, icon_active_color: HEX.secondary,
      title_background: HEX.e8blanco, content_background_color: HEX.e8blanco, content_color: HEX.text, border_color: '#D9D9D9',
      title_typography_typography: 'custom', title_typography_font_size: size(17), title_typography_font_weight: '600',
      title_typography_text_decoration: 'none',
      _element_width: 'initial', _element_custom_width: size(80, '%'), _element_width_tablet: 'inherit', _element_width_mobile: 'inherit',
      __globals__: { title_color: gl('primary'), tab_active_color: gl('secondary'), icon_color: gl('primary'), icon_active_color: gl('secondary'),
        title_background: gl('e8blanco'), content_background_color: gl('e8blanco'), content_color: gl('text') }
    } };
  }

  // ---------- Página ----------
  function buildRuta(actuales, a) {
    n = 0;
    const heroOrig = (actuales || []).find(e => e.id === '633dab0');
    if (!heroOrig) throw new Error('No está el encabezado 633dab0 de la página 1417');
    const hero = JSON.parse(JSON.stringify(heroOrig));
    // Se rehace siempre el botón del encabezado (si ya estaba de una pasada anterior, se reemplaza).
    hero.elements = hero.elements.filter(e => !String(e.id).startsWith('e26'));
    const b = boton(T.cierre.boton, a.formulario);
    b.id = 'e26hero';
    b.settings._margin = px(12, 0, 0, 0);
    hero.elements.push(b);

    const s1 = seccion('e8blanco', [
      ...encabezado(T.queEs.titulo, T.queEs.intro),
      fila(T.queEs.puntos.map(p => tarjeta([cajaIcono(p.icono, p.titulo, p.texto)], 31, 48)))
    ]);

    const s2 = seccion('e8grisc', [
      ...encabezado(T.fases.titulo, T.fases.intro),
      fila(T.fases.lista.map((f, i) => tarjeta([
        numero(i + 1),
        titulo(f.nombre, 'h3', { tam: 19, tamT: 19, tamM: 20, align: 'left' }),
        texto(f.texto, { tam: 15, tamM: 16 })
      ], 18, 31)), 20),
      { id: id(), elType: 'widget', widgetType: 'image', isInner: false, elements: [], settings: {
        image: { url: a.infografia.url, id: a.infografia.id, source: 'library', alt: 'Infografía de la Ruta de Emprendimiento: cinco fases, de Captación Inteligente a Medición y Mejora Continua' },
        image_size: 'full', width: size(80, '%'), width_tablet: size(100, '%'), width_mobile: size(100, '%'), align: 'center',
        link_to: 'file', open_lightbox: 'yes', caption_source: 'custom', caption: T.fases.pieInfografia,
        _margin: px(16, 0, 0, 0)
      } }
    ]);

    const s3 = seccion('e8blanco', [
      ...encabezado(T.beneficios.titulo, T.beneficios.intro),
      fila(T.beneficios.lista.map(b => tarjeta([cajaIcono(b.icono, b.titulo, b.texto)], 31, 48))),
      { id: id(), elType: 'container', isInner: true, settings: {
        content_width: 'full', flex_direction: 'column', flex_gap: gap(12), width: size(80, '%'), width_tablet: size(100, '%'), width_mobile: size(100, '%'),
        padding: px(32, 40, 32, 40), padding_mobile: px(24, 20, 24, 20), border_radius: px(12, 12, 12, 12, true),
        background_background: 'classic', background_color: HEX.primary, __globals__: { background_color: gl('primary') }
      }, elements: [
        texto(T.beneficios.banda, { color: 'e8blanco', align: 'center', tam: 18, tamM: 16 }),
        texto(T.beneficios.cierre, { color: 'e8blanco', align: 'center', tam: 18, tamM: 16, peso: '600' })
      ] }
    ]);

    const s4 = seccion('e8grisc', [
      ...encabezado(T.convocatorias.titulo, T.convocatorias.intro),
      fila(T.convocatorias.lista.map(c => tarjeta([
        titulo(c.nombre, 'h3', { tam: 20, tamT: 20, tamM: 20, align: 'left' }),
        titulo(c.fechas, 'div', { tam: 26, tamT: 24, tamM: 22, align: 'left', color: 'secondary' }),
        texto(c.texto, { tam: 16, tamM: 16 })
      ], 39, 48))),
      acordeon(T.convocatorias.calendarioTitulo, tablaCalendario(T.convocatorias.calendario))
    ]);

    const s5 = seccion('primary', [
      titulo(T.cierre.titulo, 'h2', { color: 'e8blanco' }),
      texto(T.cierre.texto, { color: 'e8blanco', align: 'center', tam: 20, tamM: 18 }),
      fila([boton(T.cierre.boton, a.formulario), boton(T.cierre.botonPdf, a.pdf, 'blanco')], 16, { width: size(100, '%') })
    ], {
      background_image: { url: a.textura.url, id: a.textura.id, size: '', alt: '', source: 'library' },
      background_position: 'center center', background_size: 'cover'
    });

    return [hero, s1, s2, s3, s4, s5];
  }

  // Lista para aprobación de Sua: textos que no son literales.
  const PENDIENTES_APROBACION = [
    ['Etiqueta de sección', T.queEs.titulo], ['Etiqueta de tarjeta', 'Habilidades y redes · Validación de la idea · Cultura emprendedora'],
    ['Adaptado', T.queEs.puntos[1].texto], ['Recortado', T.queEs.puntos[2].texto],
    ['Etiqueta de sección', T.fases.titulo], ['Adaptado (une 2 frases)', T.fases.intro], ['Recorte leve', T.fases.lista[3].texto],
    ['Texto bajo la infografía', T.fases.pieInfografia], ['Adaptado (sujeto explícito)', T.beneficios.banda.replace(/<[^>]+>/g, '')],
    ['Título recortado', T.convocatorias.titulo], ['Adaptado («cuente» → «cuenta»)', T.convocatorias.intro],
    ['Etiqueta del acordeón', T.convocatorias.calendarioTitulo], ['Botón', T.cierre.botonPdf]
  ];

  const api = { buildRuta, T, PENDIENTES_APROBACION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26 = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp, actp] = process.argv.slice(2);
    const out = buildRuta(JSON.parse(fs.readFileSync(inp, 'utf8')), JSON.parse(fs.readFileSync(actp, 'utf8')));
    fs.writeFileSync(outp, JSON.stringify(out));
    const palabras = s => s.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    let max = 0; const walk = l => l.forEach(e => { const s = e.settings || {}; const t = [s.editor, s.description_text, s.title].filter(Boolean).join(' '); if (e.widgetType !== 'toggle') max = Math.max(max, palabras(t)); walk(e.elements || []); });
    walk(out);
    console.log('secciones:', out.length, '| elementos:', n, '| máx. palabras por módulo visible:', max);
  }
})(typeof window !== 'undefined' ? window : globalThis);
