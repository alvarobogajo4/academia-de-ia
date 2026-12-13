// Recorre temas v10 y v11 del campus de principio a fin y avisa de cualquier error.
// Por cada tema: portada → cada lección pantalla a pantalla (responde las preguntas con la solución)
// → test → práctica (v10) o lecciones de empresa (v11) → cierre. Recoge errores de consola, errores de JavaScript y archivos locales que no cargan.
//
// Uso (desde la carpeta del proyecto):
//   node herramientas/probar-temas.js                 → todos los temas con formato 10 u 11
//   node herramientas/probar-temas.js --motor         → añade el tema de prueba del motor (herramientas/fixtures/tema-v11-prueba.js)
//   node herramientas/probar-temas.js 13-01 02-03     → solo esos temas (por id)
//   node herramientas/probar-temas.js --capturas DIR  → además guarda una captura del cierre de cada tema
//
// Seguridad: monta su propio servidor local (se apaga al terminar) y sustituye Supabase por un simulador.
// Nunca usa credenciales reales. Sale con código 1 si algún tema falla.
// Requiere la librería Playwright: la busca en la caché de npx o en la variable PLAYWRIGHT_PATH.

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const iCap = args.indexOf('--capturas');
const dirCapturas = iCap >= 0 ? path.resolve(args[iCap + 1] || 'capturas-prueba') : null;
const MOTOR = args.includes('--motor');
const ids = args.filter((a, i) => !a.startsWith('--') && !(iCap >= 0 && i === iCap + 1));

// ---------- Playwright: localizarlo sin instalar nada en el proyecto ----------
// Puede haber varias copias en la caché: se usa la primera cuyo navegador esté descargado.
async function abrirNavegador() {
  const candidatos = [process.env.PLAYWRIGHT_PATH, 'playwright'];
  const npx = path.join(os.homedir(), 'AppData', 'Local', 'npm-cache', '_npx');
  const npxUnix = path.join(os.homedir(), '.npm', '_npx');
  for (const base of [npx, npxUnix]) {
    if (!fs.existsSync(base)) continue;
    for (const d of fs.readdirSync(base)) candidatos.push(path.join(base, d, 'node_modules', 'playwright'));
  }
  for (const c of candidatos.filter(Boolean)) {
    try { return await require(c).chromium.launch(); } catch (e) { /* siguiente copia */ }
  }
  console.error('No encuentro Playwright con su navegador. Instálalo una vez con: npx playwright install chromium');
  process.exit(2);
}

// ---------- Servidor local mínimo (solo lectura, solo dentro del proyecto) ----------
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
function servidor() {
  const srv = http.createServer((req, res) => {
    const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const archivo = path.normalize(path.join(RAIZ, ruta));
    if (!archivo.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
    fs.readFile(archivo, (err, datos) => {
      if (err) { res.writeHead(404); return res.end('No existe'); }
      // --motor: el temario servido incluye un módulo 99 con el tema de prueba (solo en esta prueba; el archivo real no cambia)
      if (MOTOR && ruta.endsWith('/campus/js/datos/temario.js')) datos = Buffer.concat([datos, Buffer.from("\nwindow.TEMARIO.push({ id: '99', titulo: 'Pruebas del motor', lema: '', objetivos: [], lecciones: ['99-01'], archivos: ['../../herramientas/fixtures/tema-v11-prueba.js'] });\n")]);
      res.writeHead(200, { 'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(datos);
    });
  });
  return new Promise((ok) => srv.listen(0, 'localhost', () => ok(srv)));
}

// ---------- Simulador de Supabase: sesión ficticia, sin red ----------
const SUPABASE_SIMULADO = `(function () {
  const ok = (data = null) => Promise.resolve({ data, error: null });
  const consulta = () => { const o = { select: () => o, eq: () => o, order: () => o, limit: () => o, update: () => o,
    maybeSingle: () => ok(null), single: () => ok(null), upsert: () => ok(null), insert: () => ok(null),
    then: (r, j) => ok([]).then(r, j) }; return o; };
  const user = { id: '00000000-0000-0000-0000-000000000000', email: 'prueba@ejemplo.test' };
  const session = { user, access_token: 'simulado' };
  window.supabase = { createClient: () => ({
    auth: { getSession: () => ok({ session }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signOut: () => ok(), signInWithPassword: () => ok({ session, user }), updateUser: () => ok({ user }), resetPasswordForEmail: () => ok() },
    from: () => consulta(),
    channel: () => ({ on() { return this; }, subscribe() { return this; } }), removeChannel: () => {},
    storage: { from: () => ({ download: () => Promise.resolve({ data: null, error: { message: 'simulado' } }), upload: () => ok() }) },
  }) };
})();`;

// ---------- Dentro de la página: responder la pregunta visible con su solución ----------
function responder() {
  const hechas = [];
  document.querySelectorAll('#pantalla-v10 [data-pieza]').forEach((caja) => {
    const k = caja.dataset.pieza; const [id, e, pos] = k.split(':');
    const L = (window.LECCIONES_V5 || {})[id]; if (!L) return;
    const P = e === 'test' ? (L.test || [])[+pos] : (((L.lecciones || []).find((l) => l.id === e) || {}).pantallas || [])[+pos]?.pieza;
    if (!P) return;
    const pulsa = (sel) => { const b = caja.querySelector(sel); if (b && !b.disabled) b.click(); };
    if (P.tipo === 'elegir' || P.tipo === 'escenario') { const j = P.o.findIndex((o) => o[1]); pulsa(`[data-op="${j >= 0 ? j : 0}"]`); }
    else if (P.tipo === 'clasificar') { P.items.forEach(([, j], i) => { const b = caja.querySelector(`[data-item="${i}"] [data-caja="${j}"]`); if (b) b.click(); }); pulsa('[data-comprobar]'); }
    else if (P.tipo === 'ordenar') { const lista = caja.querySelector('.lista'); [...lista.children].sort((a, b) => a.dataset.paso - b.dataset.paso).forEach((f) => lista.appendChild(f)); pulsa('[data-comprobar]'); }
    else if (P.tipo === 'detectar') pulsa(`[data-linea="${P.fallo}"]`);
    else if (P.tipo === 'auditar') { P.fallos.forEach(([i]) => pulsa(`[data-marca="${i}"]`)); pulsa('[data-comprobar]'); }
    else if (P.tipo === 'mejorar') pulsa('[data-revelar]');
    hechas.push(`${P.tipo}`);
  });
  // Recorre también las piezas animadas para ejercitar su código
  ['[data-anim-sig]', '[data-parte-sig]', '[data-marca-sig]', '[data-prompt-todo]', '[data-nivel="b"]', '[data-nivel="p"]', '[data-nivel="e"]'].forEach((s) => { const b = document.querySelector(s); if (b && !b.classList.contains('hidden')) b.click(); });
  // Consola v11: recorre todos sus pasos
  for (let i = 0; i < 30; i++) { const b = document.querySelector('#pantalla-v10 [data-con-sig]'); if (!b || b.classList.contains('hidden')) break; b.click(); }
  // Taller v11: marca cada paso y abre sus capas
  document.querySelectorAll('#pantalla-v10 [data-taller-paso]').forEach((c) => { if (!c.checked) c.click(); });
  document.querySelectorAll('#pantalla-v10 [data-capas][aria-expanded="false"]').forEach((b) => b.click());
  return hechas;
}

// ---------- Dentro de la página: pulsar el botón para avanzar ----------
function avanzar() {
  const f = document.querySelector('main footer'); if (!f) return 'sin-pie';
  const s = f.querySelector('[data-seguir]');
  if (s) { if (s.disabled) return 'bloqueado'; s.click(); return 'seguir'; }
  const ph = f.querySelector('[data-practica-hecha]'); if (ph) { ph.click(); return 'practica'; }
  const res = document.querySelector('#pantalla-v10 a[data-tras-test]'); if (res) { res.click(); return 'aprobado'; }
  if (document.querySelector('[data-repetir-test]')) return 'suspendido';
  const a = f.querySelector('a.btn-pri'); if (a) { a.click(); return 'enlace'; }
  return 'sin-boton';
}

(async () => {
  const navegador = await abrirNavegador();
  const srv = await servidor();
  const base = `http://localhost:${srv.address().port}`;
  const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
  await pagina.route(/supabase-js/, (r) => r.fulfill({ contentType: 'text/javascript', body: SUPABASE_SIMULADO }));

  let errores = [];
  pagina.on('console', (m) => { if (m.type() === 'error') errores.push(`consola: ${m.text()}`); });
  pagina.on('pageerror', (e) => errores.push(`JavaScript: ${e.message}`));
  pagina.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 400) errores.push(`${r.status()}: ${r.url().replace(base, '')}`); });

  await pagina.goto(`${base}/campus/index.html?local#/`);
  await pagina.waitForFunction(() => window.LECCIONES_V5 && Object.keys(window.LECCIONES_V5).length > 0, null, { timeout: 30000 });
  const temas = ids.length ? ids : await pagina.evaluate(() => Object.values(window.LECCIONES_V5).filter((L) => L.formato >= 10).map((L) => L.id).sort());
  if (errores.length) console.log(`Al arrancar:\n  - ${errores.join('\n  - ')}`);
  errores = [];
  if (dirCapturas) fs.mkdirSync(dirCapturas, { recursive: true });

  let fallidos = 0;
  for (const id of temas) {
    const t0 = Date.now(); const notas = []; let pantallas = 0; let preguntas = 0;
    const existe = await pagina.evaluate((i) => !!(window.LECCIONES_V5 || {})[i], id);
    if (!existe) { console.log(`✗ ${id}: no existe en LECCIONES_V5`); fallidos++; continue; }
    await pagina.evaluate((i) => { location.hash = `#/leccion/${i}/portada`; }, id);
    await pagina.waitForSelector('#pantalla-v10', { timeout: 10000 }).catch(() => notas.push('no se pinta la portada'));
    let etapa = '';
    for (let paso = 0; paso < 500; paso++) {
      etapa = await pagina.evaluate(() => location.hash.split('/')[3] || 'portada');
      if (etapa === 'cierre') break;
      preguntas += (await pagina.evaluate(responder)).length;
      await pagina.waitForTimeout(80);
      const r = await pagina.evaluate(avanzar);
      if (r === 'bloqueado' || r === 'sin-pie' || r === 'sin-boton') { notas.push(`atascado en «${etapa}» (${r})`); break; }
      if (r === 'suspendido') { notas.push('test suspendido aun respondiendo la solución: revisa las respuestas marcadas como correctas'); await pagina.evaluate((i) => { const L = window.LECCIONES_V5[i]; location.hash = `#/leccion/${i}/${L.formato === 11 ? 'cierre' : 'practica'}`; }, id); }
      pantallas++;
      await pagina.waitForTimeout(60);
    }
    if (etapa !== 'cierre' && !notas.length) notas.push('no llegó al cierre');
    // Al llegar al cierre, el tema debe contar como completado (lecciones hechas + test aprobado)
    if (etapa === 'cierre' && !(await pagina.evaluate((i) => window.Estado.hecha(i), id))) notas.push('llegó al cierre, pero el tema no cuenta como completado');
    if (dirCapturas) await pagina.screenshot({ path: path.join(dirCapturas, `${id}-cierre.png`), fullPage: true });
    const todo = [...notas, ...errores]; errores = [];
    const seg = ((Date.now() - t0) / 1000).toFixed(1);
    if (todo.length) { fallidos++; console.log(`✗ ${id}: ${pantallas} pasos, ${preguntas} preguntas, ${seg} s\n  - ${todo.join('\n  - ')}`); }
    else console.log(`✓ ${id}: ${pantallas} pasos, ${preguntas} preguntas, ${seg} s, 0 errores`);
  }

  console.log(`\n${temas.length - fallidos} de ${temas.length} temas sin errores.`);
  await navegador.close(); srv.close();
  process.exit(fallidos ? 1 : 0);
})().catch((e) => { console.error('El script falló:', e); process.exit(2); });
