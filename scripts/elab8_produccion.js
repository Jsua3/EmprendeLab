// ELAB-8 · Aplicación en PRODUCCIÓN desde una sesión del editor de Elementor (sin WP-CLI).
// Requisitos: copia WPvivid previa; editor de Elementor abierto en cualquier página; window.ELAB8 cargado
// (pegar antes el contenido de scripts/elab8_mapeo.js); texturas subidas a Medios (sus id/url en IMAGE_MAP).
// Usa las mismas peticiones internas que el editor: get_document_config (leer) y save_builder (guardar, con revisión).
// Llamada: await ELAB8_RUN({ ids: [...], kitId: 5, imageMap: {...}, dryRun: true })
// OJO: Elementor decide QUÉ documento guarda por la constante global `editor_post_id` de la sesión del editor,
// no por el `editor_post_id` que vaya dentro de `data` (probado en local el 11 nov: guardó sobre la Home).
// Por eso se fija la constante al documento destino justo antes de cada petición, se envía de inmediato y se restaura.
window.ELAB8_REQ = function (action, data, docId) {
  const ajax = elementorCommon.ajax;
  return new Promise((ok, ko) => {
    const prev = ajax.requestConstants.editor_post_id;
    if (docId) ajax.requestConstants.editor_post_id = docId;
    const done = f => r => { ajax.requestConstants.editor_post_id = prev; f(r); };
    ajax.addRequest(action, { data, success: done(ok), error: done(ko) }, true);
  });
};
// OJO 3: con kitId hay que pasar `identity` = { site_name, site_description, site_logo:{url,id,...}, site_favicon:{url,id,...} }
// con los valores ACTUALES del sitio (Ajustes → Generales y Personalizar). Guardar el kit los copia a WordPress.
// Desde el 11 nov el kit de producción ya los tiene bien (EmprendeLab, logo 2414, ícono 2422).
// OJO 4: nunca guardar el kit con k.settings.settings tal cual: el editor lo devuelve con campos vacíos de tamaño/interlineado
// en cada tipografía global, y Elementor genera var(--e-global-typography-*-font-size) sin valor → títulos a 16 px.
// kitPatch() reescribe system_typography limpio (solo familia y peso); siempre pasar por ahí.
window.ELAB8_RUN = async function ({ ids, kitId, imageMap, dryRun, identity }) {
  const req = (action, data) => window.ELAB8_REQ(action, data, action === 'save_builder' ? data.editor_post_id : null);
  const rep = ELAB8.newReport();
  const results = [];
  for (const id of ids) {
    try {
      const cfg = await req('get_document_config', { id });
      const before = JSON.stringify(cfg.elements);
      const els = ELAB8.transformDoc(cfg.elements, id, rep, { imageMap });
      if (JSON.stringify(els) === before) { results.push(id + ': sin cambios'); continue; }
      // OJO 2: save_builder sin `settings` BORRA los ajustes de página (p. ej. «Ocultar título»); probado en local.
      // Se envían los ajustes actuales del documento, como hace el propio editor.
      const pageSettings = (cfg.settings && cfg.settings.settings) || {};
      if (!dryRun) await req('save_builder', { editor_post_id: id, status: 'publish', elements: els, settings: pageSettings });
      results.push(id + (dryRun ? ': cambiaría' : ': guardado'));
    } catch (e) {
      results.push(id + ': ERROR ' + String((e && (e.message || e.statusText)) || e).slice(0, 120));
    }
  }
  if (kitId) {
    const k = await req('get_document_config', { id: kitId });
    const ks = ELAB8.kitPatch(k.settings && k.settings.settings, identity);
    if (!dryRun) await req('save_builder', { editor_post_id: kitId, status: 'publish', settings: ks });
    results.push('kit ' + kitId + (dryRun ? ': cambiaría' : ': guardado'));
  }
  return { colores: rep.total, fuentes: Object.values(rep.fonts).reduce((a, b) => a + b, 0), imagenes: rep.images, results };
};
