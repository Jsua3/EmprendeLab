// ELAB-26 · Ajustes de relleno detectados al ordenar las pantallas (12 nov 2026).
// 1) Fondo «1920x844.jpg»: es una imagen de demostración (gris claro con el ícono de «imagen» en la esquina) usada como
//    fondo de los encabezados de Blog, Conexión Empresarial, Academia, Tienda, Inspírate y de los sliders 2 y 3 de la
//    portada. Se quita la imagen y queda el gris claro institucional (#F2F2F2, global e8grisc): mismo aspecto, sin ícono.
// 2) Rejillas de entradas de «The Post Grid» (tpg-*): se oculta el autor. Mostraba «By [usuario administrador]», que además expone
//    el nombre de usuario de WordPress (ver ELAB-19).
// Uso local: node scripts/elab26_relleno.js entrada.json salida.json   (entrada = {"<id>": [elementos], ...})
// Uso en el editor: cargar el archivo; queda window.ELAB26R.transform(elementos).
(function (root) {
  'use strict';
  const PLACEHOLDER = '1920x844.jpg';
  const fname = u => String(u || '').split('?')[0].split('/').pop();

  function transform(elements) {
    const out = JSON.parse(JSON.stringify(elements));
    const cambios = [];
    const walk = list => {
      for (const e of list || []) {
        const s = e.settings || {};
        if (s.background_image && fname(s.background_image.url) === PLACEHOLDER) {
          s.background_image = { url: '', id: '', size: '', alt: '', source: 'library' };
          if (!s.background_color) {
            s.background_color = '#F2F2F2';
            if (!s.__globals__ || Array.isArray(s.__globals__)) s.__globals__ = {};
            s.__globals__.background_color = 'globals/colors?id=e8grisc';
          }
          cambios.push(e.id + ': fondo de demostración quitado');
        }
        if (String(e.widgetType || '').startsWith('tpg-') && s.show_author !== '') {
          s.show_author = '';
          cambios.push(e.id + ': autor oculto en la rejilla de entradas');
        }
        walk(e.elements);
      }
    };
    walk(out);
    return { elements: out, cambios };
  }

  const api = { transform };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ELAB26R = api;

  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const [inp, outp] = process.argv.slice(2);
    const docs = JSON.parse(fs.readFileSync(inp, 'utf8'));
    const res = {};
    for (const [id, els] of Object.entries(docs)) {
      const r = transform(els);
      if (r.cambios.length) { res[id] = r.elements; console.log(id, '→', r.cambios.join(' · ')); }
    }
    fs.writeFileSync(outp, JSON.stringify(res));
    console.log('documentos con cambios:', Object.keys(res).length);
  }
})(typeof window !== 'undefined' ? window : globalThis);
