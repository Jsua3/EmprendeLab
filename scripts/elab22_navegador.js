// ELAB-22 · Ayudas para probar cursos y carrito SOLO en la copia local (http://localhost:8088).
// - Se niega a abrir cualquier sitio que no sea localhost (nunca toca emprendelab.co).
// - En el navegador bloquea todo dominio externo (ePayco, Google, YouTube, Spotify…) y anota lo bloqueado;
//   solo deja pasar las fuentes de Google para que la página se vea igual.
// - El servidor local tampoco sale a internet ni envía correos (mu-plugin local/mu-plugins/elab-local-seguridad.php).
// Uso: const L = require('./elab22_navegador'); const s = await L.abrir({ movil: false }); await L.entrar(s.page); ...
//      await L.captura(s.page, 'carpeta', 'nombre'); const salida = L.wp('<?php echo 1;'); await s.cerrar();
// Ejecutar con: PW_CHANNEL=chrome NODE_PATH=scripts/node_modules node <tu-script>.js (desde la raíz del proyecto)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const LOCAL = path.join(RAIZ, 'local');
const BASE = 'http://localhost:8088';
if (process.env.BASE && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/i.test(process.env.BASE)) {
  throw new Error('elab22_navegador: solo se prueba en la copia local; BASE=' + process.env.BASE + ' no está permitido');
}
const PERMITIDOS = /^(localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)$/i;

function env() {
  const out = {};
  for (const l of fs.readFileSync(path.join(LOCAL, '.env'), 'utf8').split(/\r?\n/)) {
    const m = l.match(/^([A-Z_]+)=(.*)$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}

async function abrir({ movil = false, usuario = null } = {}) {
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const context = await browser.newContext(movil
    ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, locale: 'es-CO' }
    : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'es-CO' });
  const bloqueadas = [];
  const errores = [];
  await context.route('**/*', route => {
    let host = '';
    try { host = new URL(route.request().url()).hostname; } catch (e) { return route.abort(); }
    if (PERMITIDOS.test(host)) return route.continue();
    bloqueadas.push(route.request().method() + ' ' + route.request().url().slice(0, 200));
    return route.abort('blockedbyclient');
  });
  const page = await context.newPage();
  page.on('pageerror', e => errores.push('JS: ' + String(e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errores.push('consola: ' + m.text().slice(0, 200)); });
  // Cualquier navegación a otro dominio queda anotada (y la ruta ya la bloqueó antes de salir).
  page.on('framenavigated', f => {
    try { const h = new URL(f.url()).hostname; if (h && !PERMITIDOS.test(h) && f === page.mainFrame()) errores.push('NAVEGACIÓN EXTERNA INTENTADA: ' + f.url().slice(0, 200)); } catch (e) {}
  });
  const s = { browser, context, page, bloqueadas, errores, cerrar: () => browser.close() };
  if (usuario === 'estudiante') await entrar(page);
  return s;
}

async function ir(page, ruta) {
  const url = ruta.startsWith('http') ? ruta : BASE + (ruta.startsWith('/') ? ruta : '/' + ruta);
  if (!url.startsWith(BASE)) throw new Error('elab22_navegador: ruta fuera de la copia local: ' + url);
  const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(1500);
  return r;
}

// Inicia sesión con el estudiante de prueba (credenciales solo en local/.env; nunca se imprimen).
async function entrar(page) {
  const e = env();
  if (!e.LOCAL_TEST_STUDENT_USER || !e.LOCAL_TEST_STUDENT_PASSWORD) throw new Error('Falta el estudiante de prueba en local/.env');
  await ir(page, '/wp-login.php');
  await page.fill('#user_login', e.LOCAL_TEST_STUDENT_USER);
  await page.fill('#user_pass', e.LOCAL_TEST_STUDENT_PASSWORD);
  await Promise.all([page.waitForLoadState('domcontentloaded'), page.click('#wp-submit')]);
  await page.waitForTimeout(1500);
  const dentro = await page.evaluate(() => document.body.classList.contains('logged-in') || !!document.querySelector('#wpadminbar'));
  if (!dentro) {
    await ir(page, '/');
    const ok = await page.evaluate(() => document.body.classList.contains('logged-in'));
    if (!ok) throw new Error('No se pudo iniciar sesión con el estudiante de prueba');
  }
  return true;
}

async function captura(page, carpeta, nombre, completa = true) {
  const dir = path.join(RAIZ, 'evidencia', 'ELAB-22', carpeta);
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, nombre.replace(/[^a-z0-9_\-]+/gi, '_') + '.jpg');
  await page.screenshot({ path: f, fullPage: completa, type: 'jpeg', quality: 70 });
  return path.relative(RAIZ, f).replace(/\\/g, '/');
}

// Ejecuta PHP con WP-CLI en la copia local (wp eval-file -). Devuelve la salida como texto.
function wp(php) {
  const codigo = php.trim().startsWith('<?php') ? php : '<?php\n' + php;
  const out = execFileSync('docker', ['compose', 'run', '--rm', '-T', 'cli', 'wp', 'eval-file', '-'], {
    cwd: LOCAL, input: codigo, encoding: 'utf8', env: Object.assign({}, process.env, { MSYS_NO_PATHCONV: '1' }), maxBuffer: 32 * 1024 * 1024,
    stdio: ['pipe', 'pipe', 'pipe'] // los avisos de Docker («Container … Created») van a stderr y no se mezclan
  });
  return out.split(/\r?\n/).filter(l => !/^\s*Container /.test(l)).join('\n');
}

// Correos y salidas bloqueadas registradas por el mu-plugin desde una fecha ISO (para ver qué intentó hacer el sitio).
function registros(desdeIso) {
  const leer = f => wp(`$f = WP_CONTENT_DIR . '/uploads/elab-local/${f}'; echo file_exists($f) ? file_get_contents($f) : '';`)
    .split(/\r?\n/).filter(Boolean).map(l => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean)
    .filter(x => !desdeIso || x.fecha >= desdeIso);
  return { correos: leer('correos.jsonl'), http: leer('http_bloqueado.jsonl') };
}

module.exports = { BASE, abrir, ir, entrar, captura, wp, registros, env };
