// ELAB-8 · Verifica en el sitio publicado que ningún texto lima (#DAF050) quede sobre fondo claro
// y que no queden colores viejos del sitio en textos visibles.
// Para cada texto visible en lima busca el primer fondo propio hacia arriba (color sólido o imagen).
// Uso: BASE=https://emprendelab.co PW_CHANNEL=chrome NODE_PATH=scripts/node_modules node scripts/check_lima.js [salida.json]
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = (process.env.BASE || 'https://emprendelab.co').replace(/\/$/, '');
const OUT = process.argv[2] || null;
const PAGES = ['', 'cursos', 'mi-perfil', 'conexion-empresarial', 'contacto', 'inspirate', 'nosotros', 'ruta-de-emprendimiento', 'academia-empresarial', 'alianzas-empresariales', 'blog', 'tienda-humboldt', 'labs-proyectos', 'observatorio-regional-de-estudios-empresariales', 'iniciativas', 'formacion-a-la-medida', 'consultorias', 'talento-en-practica', 'historias-blog', 'historias-de-impacto', 'voces-que-inspiran', 'comunidad', 'preguntas-frecuentes', 'recursos-y-plantillas', 'pqrsf', 'pqrsf-2', 'terminos-y-condiciones', 'politica-de-privacidad'];
(async () => {
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-CO' });
  const rows = [];
  // (opcional) PAGES=",nosotros" -> solo esas páginas (coma = portada), igual que capture.js
  for (const p of (process.env.PAGES !== undefined ? process.env.PAGES.split(',') : PAGES)) {
    const page = await ctx.newPage();
    const url = BASE + '/' + p + (p ? '/' : '');
    try {
      // WAIT=load para páginas que nunca quedan «quietas» (la portada sin caché, 12 nov); por defecto networkidle.
      await page.goto(url, { waitUntil: process.env.WAIT || 'networkidle', timeout: 90000 });
      if (process.env.WAIT) await page.waitForTimeout(3000);
      const r = await page.evaluate(() => {
        const rgb = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(',').map(x => parseFloat(x)); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
        const lum = c => { const f = x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
        const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase();
        const OLD = new Set(['#2C3E50', '#DBA860', '#CA9A57', '#467FF7', '#FE8C00', '#FF8C00', '#1C244B', '#204CAB', '#324A6D', '#CC3366']);
        const bgOf = el => {
          for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
            const cs = getComputedStyle(e);
            if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return { kind: 'imagen', where: e.className && String(e.className).slice(0, 60) };
            const c = rgb(cs.backgroundColor);
            if (c && c.a > 0.5) return { kind: 'color', hex: hex(c), lum: lum(c) };
          }
          return { kind: 'color', hex: '#FFFFFF', lum: 1 };
        };
        const limaClaro = [], violetaOscuro = [], viejos = {};
        let lima = 0, violeta = 0;
        for (const el of document.querySelectorAll('body *')) {
          if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none' || el.getClientRects().length === 0) continue;
          const c = rgb(cs.color); if (!c) continue;
          const h = hex(c);
          if (OLD.has(h)) viejos[h] = (viejos[h] || 0) + 1;
          if (h === '#DAF050') {
            lima++;
            const bg = bgOf(el);
            if (bg.kind === 'color' && bg.lum > 0.3) limaClaro.push({ text: el.textContent.trim().slice(0, 50), tag: el.tagName, bg: bg.hex });
          }
          if (h === '#5453E5') {                       // violeta: permitido solo sobre claro (decisión Opción A)
            violeta++;
            const bg = bgOf(el);
            if (bg.kind === 'imagen' || bg.lum < 0.3) violetaOscuro.push({ text: el.textContent.trim().slice(0, 50), tag: el.tagName, bg: bg.hex || 'imagen' });
          }
        }
        // Títulos h1–h3 de Elementor a 16 px = señal de tipografía global rota (pasó el 11 nov al reguardar el kit con
        // campos vacíos de tamaño: Elementor genera var(--e-global-typography-primary-font-size) sin valor).
        const titulos16 = [...document.querySelectorAll('h1.elementor-heading-title, h2.elementor-heading-title, h3.elementor-heading-title')]
          .filter(h => h.getClientRects().length && getComputedStyle(h).fontSize === '16px').map(h => h.textContent.trim().slice(0, 30));
        return { lima, limaClaro, violeta, violetaOscuro, viejos, titulos16 };
      });
      rows.push({ slug: p || 'home', ...r });
    } catch (e) { rows.push({ slug: p || 'home', error: String(e).slice(0, 150) }); }
    await page.close();
  }
  await browser.close();
  if (OUT) fs.writeFileSync(OUT, JSON.stringify(rows, null, 1));
  const bad = rows.filter(r => r.limaClaro && r.limaClaro.length);
  const old = rows.filter(r => r.viejos && Object.keys(r.viejos).length);
  console.log('páginas:', rows.length, '| errores:', rows.filter(r => r.error).length, '| textos lima:', rows.reduce((a, r) => a + (r.lima || 0), 0));
  console.log('lima sobre claro:', bad.length ? bad.map(r => r.slug + ' ' + JSON.stringify(r.limaClaro)).join('\n') : 'ninguno');
  const vio = rows.filter(r => r.violetaOscuro && r.violetaOscuro.length);
  console.log('textos violeta:', rows.reduce((a, r) => a + (r.violeta || 0), 0), '| violeta sobre oscuro:', vio.length ? vio.map(r => r.slug + ' ' + JSON.stringify(r.violetaOscuro)).join('\n') : 'ninguno');
  const t16 = rows.filter(r => r.titulos16 && r.titulos16.length);
  console.log('títulos h1–h3 a 16 px (tipografía global rota):', t16.length ? t16.map(r => r.slug + ' ' + JSON.stringify(r.titulos16)).join(' | ') : 'ninguno');
  console.log('colores viejos en texto:', old.length ? old.map(r => r.slug + ' ' + JSON.stringify(r.viejos)).join(' | ') : 'ninguno');
})();
