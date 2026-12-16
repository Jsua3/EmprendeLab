// Módulos con demasiado texto (observación de la profesora, 11 nov): por página, bloques de texto visibles con
// más de LIMITE palabras y lo que miden en celular (un bloque de más de una pantalla es un «muro de texto»).
// Uso: BASE=http://localhost:8088 NODE_PATH=scripts/node_modules node scripts/textos_largos.js salida.json
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = (process.env.BASE || 'http://localhost:8088').replace(/\/$/, '');
const LIMITE = Number(process.env.LIMITE || 60);
const PAGES = ['', 'cursos', 'mi-perfil', 'conexion-empresarial', 'contacto', 'inspirate', 'nosotros', 'ruta-de-emprendimiento', 'academia-empresarial', 'alianzas-empresariales', 'blog', 'tienda-humboldt', 'labs-proyectos', 'observatorio-regional-de-estudios-empresariales', 'iniciativas', 'formacion-a-la-medida', 'consultorias', 'talento-en-practica', 'historias-blog', 'historias-de-impacto', 'voces-que-inspiran', 'comunidad', 'preguntas-frecuentes', 'recursos-y-plantillas', 'pqrsf', 'pqrsf-2', 'terminos-y-condiciones', 'politica-de-privacidad'];
(async () => {
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, deviceScaleFactor: 1, locale: 'es-CO' });
  const rows = [];
  for (const p of PAGES) {
    const page = await ctx.newPage();
    try {
      await page.goto(BASE + '/' + p + (p ? '/' : ''), { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.waitForTimeout(2500);
      const r = await page.evaluate(lim => {
        const out = [];
        const vw = document.documentElement.clientWidth;
        // Palabras realmente visibles dentro de un elemento: se ignora el texto fuera de pantalla o recortado
        // (p. ej. las copias que un carrusel crea para dar la vuelta, 12 nov: el slider de Inspírate contaba 5 veces la misma frase).
        const visibles = el => {
          const r0 = el.getBoundingClientRect();
          const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          let txt = '';
          for (let n = tw.nextNode(); n; n = tw.nextNode()) {
            const p = n.parentElement; if (!p || !n.textContent.trim()) continue;
            const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
            const r = p.getBoundingClientRect();
            if (!r.width || r.right <= Math.max(0, r0.left) + 1 || r.left >= Math.min(vw, r0.right) - 1) continue;
            txt += ' ' + n.textContent;
          }
          return txt.replace(/\s+/g, ' ').trim();
        };
        const cuenta = t => (t ? t.split(' ').length : 0);
        // Un «módulo» = widget de Elementor. Si el widget es una rejilla o lista de tarjetas (varios hijos iguales con
        // texto), cada tarjeta es un módulo: se mide la más larga (12 nov: el blog sumaba sus 3 tarjetas).
        const items = w => {
          const cola = [w];
          while (cola.length) {
            const el = cola.shift();
            const hijos = [...el.children].filter(c => c.getClientRects().length);
            const grupos = {};
            // Clave del grupo: etiqueta + primera clase (las rejillas añaden a cada tarjeta clases propias de su entrada:
            // id, categorías, etiquetas; la primera clase es la común, p. ej. «rt-col-md-4»).
            for (const c of hijos) { const k = c.tagName + '.' + (String(c.className).trim().split(/\s+/)[0] || ''); (grupos[k] = grupos[k] || []).push(c); }
            const g = Object.values(grupos).find(arr => arr.length >= 2 && arr.filter(c => cuenta(visibles(c)) > 10).length >= 2);
            if (g) return g;
            cola.push(...hijos);
          }
          return null;
        };
        for (const w of document.querySelectorAll('.elementor-widget')) {
          if (w.closest('[data-elementor-type="header"], [data-elementor-type="footer"], [data-elementor-id="199"], [data-elementor-id="221"]')) continue;
          if (!w.getClientRects().length) continue;
          const grupo = items(w);
          const bloques = grupo ? grupo.map(visibles) : [visibles(w)];
          const mayor = bloques.reduce((a, b) => (cuenta(b) > cuenta(a) ? b : a), '');
          const words = cuenta(mayor);
          if (words <= lim) continue;
          out.push({ id: w.dataset.id, tipo: (w.dataset.widget_type || '').replace('.default', '') + (grupo ? ' (tarjeta)' : ''), palabras: words, altoCelular: Math.round(w.getBoundingClientRect().height), inicio: mayor.slice(0, 70) });
        }
        const total = (document.querySelector('main, .elementor[data-elementor-type="wp-page"], body').innerText || '').split(/\s+/).length;
        return { out, total };
      }, LIMITE);
      rows.push({ pagina: p || 'home', palabrasPagina: r.total, modulosLargos: r.out });
    } catch (e) { rows.push({ pagina: p || 'home', error: String(e).slice(0, 120) }); }
    await page.close();
  }
  await b.close();
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(rows, null, 1));
  const largos = rows.flatMap(r => (r.modulosLargos || []).map(m => ({ pagina: r.pagina, ...m })));
  console.log('módulos con más de', LIMITE, 'palabras:', largos.length, '| más altos que una pantalla de celular (812 px):', largos.filter(m => m.altoCelular > 812).length);
  for (const m of largos.sort((a, b) => b.palabras - a.palabras).slice(0, 25)) console.log(String(m.palabras).padStart(4), 'pal |', String(m.altoCelular).padStart(5), 'px |', m.pagina.padEnd(30), m.tipo.padEnd(14), m.id, '|', m.inicio);
})();
