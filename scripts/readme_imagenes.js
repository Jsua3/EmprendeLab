// Genera las imágenes del README (assets/readme/) con la marca de EmprendeLab.
// Uso: cd scripts && node readme_imagenes.js   (necesita internet para las fuentes de Google)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const OUT = path.join(RAIZ, 'assets', 'readme');
const url = (p) => 'file:///' + path.join(RAIZ, p).replace(/\\/g, '/');

const ANTES = 'EmprendeLab_evidencia_2026-11-09/shots';
const DESPUES = 'evidencia/presentacion/2026-11-16_produccion_despues';

const BASE = `
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root{--azul:#003F70;--rojo:#D10013;--azulm:#286798;--prof:#001748;--lima:#DAF050;--violeta:#5453E5;--texto:#1D1D1B;--gris:#F2F2F2}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Roboto,sans-serif;color:var(--texto)}
  h1,h2,h3,.num{font-family:Montserrat,sans-serif}
  .textura{background:var(--azul) url('${url('assets/texturas/Fondo-sitio-web-azul.jpg')}') center/cover}
  .chip{display:inline-block;font:600 15px Montserrat;padding:7px 16px;border-radius:999px}
</style>`;

const piezas = {
  banner: {
    w: 1280, h: 400, tipo: 'png',
    html: `<div class="textura" style="width:1280px;height:400px;position:relative;overflow:hidden;padding:64px 72px">
      <div style="position:absolute;right:-120px;top:-160px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(218,240,80,.28),transparent 65%)"></div>
      <img src="${url('assets/readme/logo_blanco.png')}" style="height:62px;display:block">
      <div style="width:84px;height:5px;background:var(--lima);border-radius:3px;margin:34px 0 22px"></div>
      <h1 style="color:#fff;font-size:44px;font-weight:800;line-height:1.1">Reestructuración de emprendelab.co</h1>
      <p style="color:#dfe8f2;font-size:21px;margin-top:14px;max-width:900px">De un sitio roto a un sitio institucional: identidad, orden, enlaces y compra de cursos.</p>
      <div style="position:absolute;left:72px;bottom:40px;display:flex;gap:10px">
        <span class="chip" style="background:var(--lima);color:var(--prof)">MVP · dic 2026</span>
        <span class="chip" style="background:rgba(255,255,255,.14);color:#fff">Corporación Universitaria Empresarial Alexander von Humboldt</span>
      </div>
    </div>`,
  },
  escritorio: {
    w: 1600, h: 990, tipo: 'jpeg',
    html: comparar('home__desktop.jpg', 1440, 740, 1500, 'Portada en computador'),
  },
  celular: {
    w: 1000, h: 1080, tipo: 'jpeg',
    html: comparar('home__mobile.jpg', 375, 330, 1240, 'Portada en celular', true),
  },
  cifras: {
    w: 1600, h: 470, tipo: 'png',
    html: (() => {
      const c = [
        ['72 → 0', 'enlaces a un sitio de pruebas en páginas publicadas'],
        ['313', 'colores conectados a la paleta institucional'],
        ['12', 'páginas reordenadas, sin módulos de más de 60 palabras'],
        ['11', 'arreglos en el flujo de compra de cursos'],
        ['0', 'textos de relleno (lorem ipsum) a la vista'],
        ['28', 'páginas revisadas en computador y celular'],
      ];
      return `<div class="textura" style="width:1600px;height:470px;padding:56px 64px">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
        ${c.map(([n, t]) => `<div style="background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border-radius:18px;padding:30px 32px;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 18px 40px -18px rgba(0,0,0,.6)">
          <div class="num" style="color:var(--lima);font-size:54px;font-weight:800;line-height:1">${n}</div>
          <div style="color:#e8eef5;font-size:21px;margin-top:12px;line-height:1.35">${t}</div></div>`).join('')}
        </div></div>`;
    })(),
  },
  paleta: {
    w: 1600, h: 300, tipo: 'png',
    html: (() => {
      const p = [
        ['#003F70', 'Azul universidad', '#fff'], ['#D10013', 'Rojo universidad', '#fff'],
        ['#286798', 'Azul medio', '#fff'], ['#001748', 'Azul profundo', '#fff'],
        ['#DAF050', 'Lima EmprendeLab', '#001748'], ['#5453E5', 'Violeta EmprendeLab', '#fff'],
      ];
      return `<div style="width:1600px;height:300px;background:#fff;padding:40px 48px;display:flex;gap:18px">
        ${p.map(([hex, n, t]) => `<div style="flex:1;background:${hex};border-radius:16px;padding:22px;color:${t};display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 14px 30px -16px ${hex}">
          <div style="font:700 20px Montserrat">${n}</div><div style="font:500 18px Roboto;opacity:.9;margin-top:4px">${hex}</div></div>`).join('')}
      </div>`;
    })(),
  },
  presentacion: {
    w: 1600, h: 900, tipo: 'jpeg',
    html: `<div style="width:1600px;height:900px;background:url('${url('evidencia/presentacion/pasos/1920x1080/001_d01_p01.jpg')}') center/cover"></div>`,
  },
};

function comparar(archivo, ancho, vista, recorte, titulo, celular = false) {
  const esc = vista / ancho;
  const marco = (src, etiqueta, color) => `
    <div style="display:flex;flex-direction:column;align-items:center;gap:16px">
      <span class="chip" style="background:${color};color:#fff">${etiqueta}</span>
      <div style="width:${vista}px;height:${Math.round(recorte * esc)}px;overflow:hidden;border-radius:${celular ? 28 : 12}px;background:#fff;
        box-shadow:0 2px 6px rgba(0,23,72,.12),0 30px 60px -24px ${color === 'var(--rojo)' ? 'rgba(209,0,19,.45)' : 'rgba(0,63,112,.5)'};${celular ? 'border:8px solid #1D1D1B' : ''}">
        <img src="${url(src)}" style="width:${vista}px;display:block"></div></div>`;
  return `<div style="width:${celular ? 1000 : 1600}px;height:${celular ? 1080 : 990}px;background:var(--gris);padding:40px 0;display:flex;flex-direction:column;align-items:center">
    <h2 style="color:var(--azul);font-size:30px;font-weight:800;margin-bottom:6px">${titulo}</h2>
    <div style="width:64px;height:4px;background:var(--rojo);border-radius:2px;margin-bottom:24px"></div>
    <div style="display:flex;gap:${celular ? 80 : 40}px">
      ${marco(ANTES + '/' + archivo, 'Antes · 9 nov 2026', 'var(--rojo)')}
      ${marco(DESPUES + '/' + archivo, 'Después · 16 nov 2026', 'var(--azul)')}
    </div></div>`;
}

// Galería pública: solo páginas revisadas con OCR (sin el usuario administrador ni el panel de WordPress).
// No se incluyen Cursos, Academia Empresarial, Blog ni Mi Perfil: sus capturas del 9 nov muestran el usuario.
// Tampoco Nosotros: muestra fotos, nombres y correos del personal de la universidad.
const GALERIA = path.join(RAIZ, 'galeria');
const PAGINAS = {
  home: 'Portada', 'ruta-de-emprendimiento': 'Ruta de Emprendimiento',
  'conexion-empresarial': 'Conexión Empresarial', 'alianzas-empresariales': 'Alianzas Empresariales',
  inspirate: 'Inspírate', contacto: 'Contacto',
};
for (const [slug, nombre] of Object.entries(PAGINAS)) {
  piezas[`${slug}_computador`] = { dir: GALERIA, w: 1600, h: 990, tipo: 'jpeg', html: comparar(`${slug}__desktop.jpg`, 1440, 740, 1500, `${nombre} en computador`) };
  piezas[`${slug}_celular`] = { dir: GALERIA, w: 1000, h: 1080, tipo: 'jpeg', html: comparar(`${slug}__mobile.jpg`, 375, 330, 1240, `${nombre} en celular`, true) };
}

(async () => {
  fs.mkdirSync(GALERIA, { recursive: true });
  const navegador = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
  const tmp = path.join(OUT, '_tmp.html');
  for (const [nombre, p] of Object.entries(piezas)) {
    const pagina = await navegador.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: 1 });
    fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8">${BASE}<body>${p.html}</body>`);
    await pagina.goto(url('assets/readme/_tmp.html'));
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForLoadState('networkidle');
    const destino = path.join(p.dir || OUT, `${nombre}.${p.tipo === 'png' ? 'png' : 'jpg'}`);
    await pagina.screenshot({ path: destino, type: p.tipo, ...(p.tipo === 'jpeg' ? { quality: 86 } : {}) });
    console.log(nombre, Math.round(fs.statSync(destino).size / 1024) + ' KB');
    await pagina.close();
  }
  fs.unlinkSync(tmp);
  await navegador.close();
})();
