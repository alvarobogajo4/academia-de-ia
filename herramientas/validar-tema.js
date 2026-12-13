#!/usr/bin/env node
// Validador de temas del campus: comprueba sin gastar tokens las reglas de redacción para principiantes.
// Uso: node herramientas/validar-tema.js campus/lecciones/m13/web.js [--estricto]
// Hoy valida el formato v7/v8 (sesiones); cuando exista el formato v10 se añadirán sus pantallas.
// Reglas (docs/guia-redaccion.md): ≤ 90 palabras por párrafo de idea, ≤ 2 términos nuevos (<strong>) por párrafo,
// al menos una pieza interactiva por sesión y ningún término usado antes de explicarse.
const path = require('path');

const LIM_PALABRAS = 90, LIM_TERMINOS = 2;
const archivo = process.argv[2];
const estricto = process.argv.includes('--estricto');
if (!archivo) { console.error('Uso: node herramientas/validar-tema.js <archivo de lección> [--estricto]'); process.exit(2); }

// Carga la lección con un window de mentira (los archivos solo asignan datos)
global.window = { LECCIONES_V5: {}, PRUEBAS_V5: {}, GUIAS_MODULO: {}, CASOS: {}, CAPTURAS: {} };
require(path.resolve(archivo));
const lecciones = Object.values(window.LECCIONES_V5);
if (!lecciones.length) { console.error('El archivo no registra ninguna lección en LECCIONES_V5.'); process.exit(2); }

const texto = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
const palabras = (h) => texto(h).split(/\s+/).filter(Boolean).length;
const terminos = (h) => [...String(h || '').matchAll(/<strong>(.*?)<\/strong>/g)].map((m) => texto(m[1]).trim().toLowerCase()).filter((t) => t.length > 2);
const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []);

let avisos = 0;
const aviso = (donde, msg) => { avisos++; console.log(`  ⚠ ${donde}: ${msg}`); };

for (const l of lecciones) {
  console.log(`\n${l.id} · ${l.titulo}`);
  console.log(`  Tamaño: ${palabras(JSON.stringify(l))} palabras en total (unos ${Math.round(palabras(JSON.stringify(l)) / 200)} min solo de lectura)`);
  if (l.formato === 10 || l.formato === 11) { validarV10(l); continue; }
  if (!l.sesiones) { console.log('  (sin sesiones: formato anterior al v7, no se valida)'); continue; }

  // Texto que el alumno ha leído hasta cada punto, para detectar términos usados antes de explicarse
  let leido = lista(l.apertura && l.apertura.encargo).join(' ') + ' ' + JSON.stringify((l.apertura && l.apertura.preguntas) || []);
  const yaDefinidos = new Set();

  l.sesiones.forEach((s) => {
    const donde = `${s.id} «${s.titulo}»`;
    leido += ' ' + texto(s.problema);
    lista(s.idea).forEach((p, i) => {
      const n = palabras(p);
      if (n > LIM_PALABRAS) aviso(`${donde} idea ${i + 1}`, `${n} palabras (máx. ${LIM_PALABRAS})`);
      const nuevos = terminos(p).filter((t) => !yaDefinidos.has(t));
      if (nuevos.length > LIM_TERMINOS) aviso(`${donde} idea ${i + 1}`, `${nuevos.length} términos nuevos de golpe: ${nuevos.join(', ')}`);
      nuevos.forEach((t) => {
        if (texto(leido).toLowerCase().includes(t)) aviso(`${donde} idea ${i + 1}`, `«${t}» ya se usó antes de explicarse`);
        yaDefinidos.add(t);
      });
      leido += ' ' + p;
    });
    leido += ' ' + lista(s.porDentro).join(' ');
    const piezas = lista(s.comprueba).length;
    if (!piezas) aviso(donde, 'sin pieza interactiva');
    console.log(`  ${s.id}: ${palabras(lista(s.idea).join(' ') + lista(s.porDentro).join(' '))} palabras de explicación, ${piezas} pieza(s) interactiva(s)`);
  });
}

// Formato v10 y v11: lecciones → pantallas (docs/guia-redaccion.md). v11 añade movimientos, taller, caso y escalera (docs/plan-estudios-v11.md)
// ¿Aparece el término como palabra completa? (evita que «rama» case dentro de «programa»)
function usado(txt, t) { return new RegExp(`(^|[^\\p{L}\\p{N}])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\p{N}])`, 'iu').test(txt); }
function validarV10(l) {
  const v11 = l.formato === 11;
  const EXPLICA = ['idea', 'animacion', 'desglose', 'captura', 'prompt', 'profesional', 'video', 'oficina', 'taller', 'caso', 'consola'];
  const CAMPOS = ['portada', 'lecciones', 'test', ...(v11 ? [] : ['hazlo']), 'profundizar', 'glosario', 'repaso', 'fuentes'];
  if (v11) {
    const MOVS = ['mirar', 'dentro', 'hazlo', 'empresa'];
    (l.lecciones || []).forEach((lc) => { if (!MOVS.includes(lc.mov)) aviso(lc.id, `movimiento «${lc.mov}» desconocido (usa: ${MOVS.join(', ')})`); if (['test', 'cierre', 'portada'].includes(lc.id)) aviso(lc.id, 'id reservado por el motor'); });
    MOVS.forEach((m) => { if (!(l.lecciones || []).some((lc) => lc.mov === m)) aviso('tema', `falta el movimiento «${m}»`); });
    const hazlo = (l.lecciones || []).filter((lc) => lc.mov === 'hazlo').flatMap((lc) => lc.pantallas || []);
    if (!hazlo.some((P) => P.tipo === 'taller')) aviso('tema', '«Hazlo tú» sin pantalla de taller');
  }
  CAMPOS.forEach((c) => { if (!l[c]) aviso('tema', `falta el campo «${c}»`); });
  let leido = JSON.stringify(l.portada || {});
  const yaDefinidos = new Set();
  (l.lecciones || []).forEach((lc) => {
    let seguidas = 0, nPant = 0;
    (lc.pantallas || []).forEach((P, i) => {
      const donde = `${lc.id} pantalla ${i + 1} (${P.tipo})`;
      nPant++;
      if (EXPLICA.includes(P.tipo)) { seguidas++; if (seguidas > 3) aviso(donde, 'más de 3 pantallas de explicación seguidas sin pregunta'); }
      else if (P.tipo === 'pregunta') { seguidas = 0; if (!P.pieza || !P.pieza.tipo) aviso(donde, 'pregunta sin pieza'); }
      else aviso(donde, `tipo desconocido «${P.tipo}»`);
      if (P.tipo === 'idea') lista(P.texto).forEach((p, j) => {
        const n = palabras(p);
        if (n > LIM_PALABRAS) aviso(`${donde} párrafo ${j + 1}`, `${n} palabras (máx. ${LIM_PALABRAS})`);
        const nuevos = terminos(p).filter((t) => !yaDefinidos.has(t));
        if (nuevos.length > LIM_TERMINOS) aviso(`${donde} párrafo ${j + 1}`, `${nuevos.length} términos nuevos: ${nuevos.join(', ')}`);
        nuevos.forEach((t) => { if (usado(texto(leido), t)) aviso(`${donde} párrafo ${j + 1}`, `«${t}» ya se usó antes de explicarse`); yaDefinidos.add(t); });
      });
      if (P.tipo === 'prompt' && (!P.piezas || P.piezas.length < 3)) aviso(donde, 'un prompt profesional necesita al menos 3 piezas anotadas');
      if (P.tipo === 'oficina') { const F = ['encargo', 'reparte', 'trabajan', 'informes', 'entrega']; if (!(P.equipo || []).length || P.equipo.length > 4) aviso(donde, 'oficina: el equipo debe tener de 1 a 4 subagentes'); (P.pasos || []).forEach(([f]) => { if (!F.includes(f)) aviso(donde, `oficina: fase desconocida «${f}»`); }); }
      if (P.tipo === 'animacion') (P.pasos || []).forEach(([de, a]) => { if (!P.nodos[de] || !P.nodos[a]) aviso(donde, `paso con nodo inexistente (${de} → ${a})`); });
      if (P.tipo === 'video' && (!/^[\w-]{11}$/.test(P.youtube || '') || !P.porque)) aviso(donde, 'vídeo sin id de YouTube válido (11 caracteres) o sin «porque» (qué mirar)');
      if (P.tipo === 'desglose' && (!P.partes || P.partes.length < 2)) aviso(donde, 'desglose con menos de 2 partes');
      if (P.tipo === 'taller') { if (!(P.pasos || []).length) aviso(donde, 'taller sin pasos'); (P.pasos || []).forEach((S, j) => { if (!S.hacer) aviso(`${donde} paso ${j + 1}`, 'falta «hacer»'); if (!S.que && !S.experto) aviso(`${donde} paso ${j + 1}`, 'sin capas: añade «que» (qué está pasando) o «experto»'); }); (P.rubrica || []).forEach((f, j) => { if (f.length !== 4) aviso(`${donde} rúbrica fila ${j + 1}`, 'debe tener 4 columnas: criterio, insuficiente, competente y experto'); }); }
      if (P.tipo === 'consola') { if (!(P.nodos || []).length || !(P.pasos || []).length) aviso(donde, 'consola sin nodos o sin pasos'); (P.pasos || []).forEach((S, j) => { if (!(P.nodos || [])[S.nodo]) aviso(`${donde} paso ${j + 1}`, `nodo inexistente (${S.nodo})`); if (!S.que || !S.experto) aviso(`${donde} paso ${j + 1}`, 'falta «que» o «experto»'); if (typeof S.fichas !== 'number') aviso(`${donde} paso ${j + 1}`, 'falta «fichas» (número)'); }); }
      if (P.tipo === 'caso' && (!P.fuente || !P.fuente.url || !(P.mira || []).length)) aviso(donde, 'caso real sin fuente con url o sin «mira» (qué mirar)');
      if (P.tipo === 'prompt' && P.resultados) { ['b', 'p', 'e'].forEach((n) => { if (!P.resultados[n]) aviso(donde, `escalera sin resultado del nivel «${n}»`); }); if (!P.piezas.some((p) => p[3] === 'b') || !P.piezas.some((p) => p[3] === 'e')) aviso(donde, 'escalera: necesita al menos una pieza de principiante (b) y una de experto (e)'); }
      leido += ' ' + JSON.stringify(P);
    });
    const ultima = (lc.pantallas || []).slice(-1)[0];
    // v11: solo «Por dentro» debe acabar en pregunta; las demás acaban en práctica, caso o vídeo (el test es «Compruébalo»)
    if ((!v11 || lc.mov === 'dentro') && (!ultima || ultima.tipo !== 'pregunta')) aviso(lc.id, 'la lección no termina con una pregunta');
    console.log(`  ${lc.id} «${lc.titulo}»: ${nPant} pantallas, ${palabras(JSON.stringify(lc))} palabras`);
  });
  // Posición de la respuesta correcta: si casi siempre es la misma, el alumno aprende el truco y no el tema
  const elegir = [...(l.lecciones || []).flatMap((lc) => (lc.pantallas || []).filter((P) => P.tipo === 'pregunta').map((P) => P.pieza)), ...(l.test || [])].filter((p) => p && p.o);
  const cuenta = {}; elegir.forEach((p) => { const i = p.o.findIndex((o) => o[1]); cuenta[i] = (cuenta[i] || 0) + 1; });
  const max = Math.max(0, ...Object.values(cuenta));
  if (elegir.length >= 6 && max / elegir.length > 0.5) aviso('preguntas', `la respuesta correcta está en la misma posición en ${max} de ${elegir.length}: repártela`);
  const nTest = (l.test || []).length;
  if (nTest < 10) aviso('test', `${nTest} preguntas (mín. 10)`);
  const nPrompts = (l.lecciones || []).flatMap((lc) => lc.pantallas || []).filter((P) => P.tipo === 'prompt').length;
  console.log(`  Test: ${nTest} preguntas · prompts profesionales: ${nPrompts}`);
}

console.log(avisos ? `\n${avisos} aviso(s).` : '\nSin avisos.');
process.exit(estricto && avisos ? 1 : 0);
