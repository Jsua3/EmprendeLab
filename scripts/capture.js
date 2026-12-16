// Capturas de página completa de las 28 páginas (escritorio 1440 px y celular 375 px), mismo método que el 9 nov
// (EmprendeLab_evidencia_2026-11-09/scripts/capture.js). Escribe <slug>__<vista>.jpg y report.json.
// Uso: BASE=https://emprendelab.co OUT=evidencia/capturas/2026-11-11_antes node scripts/capture.js
//      (opcional) PAGES=",nosotros"  -> solo esas páginas (coma = portada)
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = (process.env.BASE || 'https://emprendelab.co').replace(/\/$/, '');
const OUT = process.env.OUT || './shots';
const ALL = ['', 'cursos', 'mi-perfil', 'conexion-empresarial', 'contacto', 'inspirate', 'nosotros', 'ruta-de-emprendimiento', 'academia-empresarial', 'alianzas-empresariales', 'blog', 'tienda-humboldt', 'labs-proyectos', 'observatorio-regional-de-estudios-empresariales', 'iniciativas', 'formacion-a-la-medida', 'consultorias', 'talento-en-practica', 'historias-blog', 'historias-de-impacto', 'voces-que-inspiran', 'comunidad', 'preguntas-frecuentes', 'recursos-y-plantillas', 'pqrsf', 'pqrsf-2', 'terminos-y-condiciones', 'politica-de-privacidad'];
const pages = process.env.PAGES !== undefined ? process.env.PAGES.split(',') : ALL;
const views = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 375, height: 812, mobile: true }];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  // PW_CHANNEL=chrome usa el Google Chrome instalado si el Chromium de Playwright no está descargado.
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const report = [];
  for (const v of views) {
    const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: !!v.mobile, deviceScaleFactor: 1, locale: 'es-CO' });
    for (const p of pages) {
      const slug = p || 'home';
      const page = await ctx.newPage();
      const url = BASE + '/' + p + (p ? '/' : '');
      const row = { slug, view: v.name, url };
      try {
        const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
        row.status = resp ? resp.status() : null;
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < h; y += 500) { await page.evaluate(yy => window.scrollTo(0, yy), y); await page.waitForTimeout(120); }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(600);
        const info = await page.evaluate(() => ({
          title: document.title,
          height: document.documentElement.scrollHeight,
          overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          localLinks: [...document.querySelectorAll('a[href]')].filter(a => /\.local(\/|$|:)/.test(a.href)).map(a => a.href).slice(0, 10),
          brokenImgs: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length,
          lorem: /lorem ipsum/i.test(document.body.innerText)
        }));
        Object.assign(row, info);
        await page.screenshot({ path: `${OUT}/${slug}__${v.name}.jpg`, fullPage: true, type: 'jpeg', quality: 70 });
      } catch (e) { row.error = String(e).slice(0, 200); }
      report.push(row);
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(OUT + '/report.json', JSON.stringify(report, null, 1));
  console.log('done', report.length, 'errors:', report.filter(r => r.error).length, 'overflowX:', report.filter(r => r.overflowX).map(r => r.slug + '/' + r.view).join(' ') || 'ninguno');
})();
