// ELAB-19 · Busca un nombre de usuario de acceso en todo lo público del sitio: 28 páginas, entradas del blog, cursos,
// feed, API REST de usuarios y entradas, oEmbed, páginas de autor y perfiles de Tutor. Solo lee (peticiones GET).
// Uso: BASE=https://emprendelab.co USUARIO=<usuario> node scripts/rastreo_usuario.js [salida.json]
// El usuario se pasa por variable de entorno para no dejarlo escrito en el repositorio.
const fs = require('fs');
const BASE = (process.env.BASE || 'https://emprendelab.co').replace(/\/$/, '');
const USUARIO = (process.env.USUARIO || '').toLowerCase();
if (!USUARIO) { console.error('Falta USUARIO'); process.exit(1); }
const PAGES = ['', 'cursos', 'mi-perfil', 'conexion-empresarial', 'contacto', 'inspirate', 'nosotros', 'ruta-de-emprendimiento', 'academia-empresarial', 'alianzas-empresariales', 'blog', 'tienda-humboldt', 'labs-proyectos', 'observatorio-regional-de-estudios-empresariales', 'iniciativas', 'formacion-a-la-medida', 'consultorias', 'talento-en-practica', 'historias-blog', 'historias-de-impacto', 'voces-que-inspiran', 'comunidad', 'preguntas-frecuentes', 'recursos-y-plantillas', 'pqrsf', 'pqrsf-2', 'terminos-y-condiciones', 'politica-de-privacidad'];
const UA = { 'User-Agent': 'Mozilla/5.0 (rastreo ELAB-19)' };
const get = async url => { try { const r = await fetch(url, { headers: UA, redirect: 'manual' }); return { status: r.status, loc: r.headers.get('location') || '', body: await r.text() }; } catch (e) { return { status: 0, loc: '', body: '', error: String(e).slice(0, 80) }; } };
(async () => {
  const urls = PAGES.map(p => BASE + '/' + p + (p ? '/' : ''));
  urls.push(BASE + '/feed/', BASE + '/wp-json/wp/v2/users?per_page=100', BASE + '/wp-json/wp/v2/posts?per_page=100&_fields=id,link,author');
  // Entradas del blog y cursos publicados (sus enlaces salen de la API pública)
  const posts = await get(BASE + '/wp-json/wp/v2/posts?per_page=100&_fields=link');
  try { for (const p of JSON.parse(posts.body)) urls.push(p.link); } catch (e) {}
  const cursos = await get(BASE + '/wp-json/wp/v2/courses?per_page=100&_fields=link');
  try { for (const c of JSON.parse(cursos.body)) urls.push(c.link); } catch (e) {}
  // oEmbed de la primera entrada, páginas de autor y perfiles (con el usuario viejo y con lo que diga la API)
  try { const p0 = JSON.parse(posts.body)[0]; if (p0) urls.push(BASE + '/wp-json/oembed/1.0/embed?url=' + encodeURIComponent(p0.link)); } catch (e) {}
  urls.push(BASE + '/author/' + USUARIO + '/', BASE + '/profile/' + USUARIO + '/?view=instructor', BASE + '/?author=1');
  const filas = [];
  for (const u of [...new Set(urls)]) {
    const r = await get(u);
    const txt = (r.body + ' ' + r.loc).toLowerCase();
    let n = 0, i = -1; while ((i = txt.indexOf(USUARIO, i + 1)) !== -1) n++;
    filas.push({ url: u.replace(BASE, '') || '/', status: r.status, apariciones: n, redirige: r.loc ? r.loc.replace(BASE, '') : '' });
  }
  const con = filas.filter(f => f.apariciones > 0);
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify({ base: BASE, fecha: new Date().toISOString(), revisadas: filas.length, con_usuario: con.length, filas }, null, 1));
  console.log('URLs revisadas:', filas.length, '| con el usuario:', con.length);
  for (const f of con) console.log('  ', f.status, f.url, '→', f.apariciones, 'veces', f.redirige ? '(redirige a ' + f.redirige + ')' : '');
  for (const f of filas.filter(f => /author|profile|users|oembed/.test(f.url))) console.log('   [control]', f.status, f.url, f.redirige ? '→ ' + f.redirige : '');
})();
