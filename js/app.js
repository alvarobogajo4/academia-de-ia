// Navegación de "Curso Claude".
// Datos: js/datos/*.js · Piezas de lección: js/piezas.js · Lecciones: modulos/<num>-<pilar>/<leccion>.js
// Secciones de apoyo (progreso, tecnologías…): js/secciones.js
// Direcciones (URL): #pilar · #pilar/leccion · #seccion · #seccion/detalle

const NIVELES = ['Principiante', 'Intermedio', 'Avanzado', 'Experto'];

// ---------- Progreso (se guarda en este navegador) ----------
// Se guarda la lista de lecciones completadas, con clave "pilar/leccion".
const CLAVE = 'curso-claude-progreso';
function guardar(lista) {
  try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch {}
  window.Sync && window.Sync.alGuardar();   // que el progreso viaje a progreso.json
}
function leerProgreso() {
  let lista;
  try { lista = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; }
  // Migración: antes se guardaba el pilar entero ("dia-cero"); ahora, cada lección
  PILARES.forEach(p => {
    if (lista.includes(p.id)) {
      lista = lista.filter(x => x !== p.id).concat(p.lecciones.map(l => `${p.id}/${l.id}`));
      guardar([...new Set(lista)]);
    }
  });
  return lista;
}
function completada(clave) { return leerProgreso().includes(clave); }
function completar(clave) {
  const l = leerProgreso();
  if (!l.includes(clave)) guardar([...l, clave]);
  pintarMenu();
}
function descompletar(clave) {
  guardar(leerProgreso().filter(x => x !== clave));
  pintarMenu();
}
// Lo que pueden usar las lecciones y secciones
window.Curso = { completar, descompletar, completada, reiniciar: () => guardar([]) };

function todasLasLecciones() {
  return PILARES.flatMap(p => p.lecciones.map(l => ({ ...l, pilar: p, clave: `${p.id}/${l.id}` })));
}

// Estados: 'hecho' (completado) | 'listo' (disponible) | 'pendiente' (en preparación)
function estadoLeccion(p, l) {
  const clave = `${p.id}/${l.id}`;
  if (completada(clave)) return 'hecho';
  if (window.LECCIONES[clave]) return 'listo';
  return 'pendiente';
}
function estado(p) {
  if (p.lecciones.length && p.lecciones.every(l => completada(`${p.id}/${l.id}`))) return 'hecho';
  if (p.lecciones.some(l => window.LECCIONES[`${p.id}/${l.id}`])) return 'listo';
  return 'pendiente';
}
const TEXTO_ESTADO = { hecho: 'Completado', listo: 'Disponible', pendiente: 'En preparación' };

// ---------- Piezas visuales de la app ----------
function piloto(est, tam = 'h-2.5 w-2.5') {
  const estilo = {
    hecho: 'bg-ok shadow-[0_0_8px_#15803D]',
    listo: 'bg-senal shadow-[0_0_8px_#C2410C]',
    pendiente: 'border border-tenue/50',
  }[est];
  return `<span class="inline-block shrink-0 rounded-full ${tam} ${estilo}" aria-hidden="true"></span>`;
}
const pilotoDecision = (tam = 'h-1.5 w-1.5') =>
  `<span class="inline-block shrink-0 rounded-full bg-piloto shadow-[0_0_6px_#7C3AED] ${tam}" aria-hidden="true"></span>`;

function medidorNivel(nivel) {
  const n = NIVELES.indexOf(nivel) + 1;
  if (!n) return `<span class="text-sm text-tenue">${nivel}</span>`;
  const barras = NIVELES.map((_, i) =>
    `<span class="w-1 rounded-sm ${i < n ? 'bg-tinta' : 'bg-borde'}" style="height:${6 + i * 3}px"></span>`).join('');
  return `<span class="inline-flex items-center gap-2" title="Nivel ${nivel}">
    <span class="flex items-end gap-0.5" aria-hidden="true">${barras}</span>
    <span class="text-sm text-tenue">${nivel}</span></span>`;
}

// ---------- Menú lateral ----------
const abiertos = new Set();   // pilares desplegados en el menú
let rutaActual = { id: '', sub: '' };

const ICONOS = {
  inicio: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
  progreso: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
  tecnologias: '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12"/>',
  proyectos: '<path d="M3 7h18v12H3zM8 7V5h8v2"/>',
  laboratorio: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
  chuleta: '<path d="M4 4h16v16H4zM8 9h8M8 13h8M8 17h5"/>',
  bitacora: '<path d="M5 3h11l3 3v15H5zM9 8h6M9 12h6M9 16h4"/>',
  fichas: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>',
  formacion: '<path d="M3 4h18v12H3zM8 20h8M12 16v4M7 9h6M7 12h10"/>',
  ruta: '<path d="M5 21V4M5 5h11l-2 3.5L16 12H5"/>',
  recamara: '<path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5"/>',
};

function enlaceMenu(href, texto, id) {
  const activo = rutaActual.id === id;
  return `
    <li><a href="${href}" class="flex items-center gap-3 border-l-2 px-3 py-2 text-[15px] ${activo ? 'border-senal bg-white/[.04] text-white' : 'border-transparent text-tenue hover:bg-white/[.03] hover:text-tinta'}" ${activo ? 'aria-current="page"' : ''}>
      <svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[id || 'inicio']}</svg>
      <span class="truncate">${texto}</span></a></li>`;
}

function itemPilar(p) {
  const abierto = abiertos.has(p.id);
  const activo = rutaActual.id === p.id;
  const lecciones = p.lecciones.map(l => {
    const enEsta = activo && rutaActual.sub === l.id;
    return `
      <li><a href="#${p.id}/${l.id}" class="flex items-center gap-2.5 py-1.5 pl-4 pr-2 text-sm ${enEsta ? 'text-white' : 'text-tenue hover:text-tinta'}" ${enEsta ? 'aria-current="page"' : ''}>
        ${l.decision ? pilotoDecision() : piloto(estadoLeccion(p, l), 'h-1.5 w-1.5')}
        <span class="truncate">${l.t}</span></a></li>`;
  }).join('');
  return `
    <li>
      <div class="flex items-center border-l-2 ${activo && !rutaActual.sub ? 'border-senal bg-white/[.04]' : 'border-transparent'}">
        <a href="#${p.id}" class="flex min-w-0 flex-1 items-center gap-3 py-2 pl-3 text-[15px] ${activo ? 'text-white' : 'text-tenue hover:text-tinta'}">
          <span class="flex w-3 justify-center">${piloto(estado(p), 'h-2 w-2')}</span>
          <span class="w-5 text-xs tabular-nums text-tenue/70">${p.num}</span>
          <span class="truncate">${p.titulo}</span>
        </a>
        <button data-plegar="${p.id}" class="mr-1 rounded p-1.5 text-tenue hover:bg-white/5 hover:text-white" aria-expanded="${abierto}" aria-label="${abierto ? 'Plegar' : 'Desplegar'} lecciones de ${p.titulo}">
          <svg class="h-3.5 w-3.5 transition-transform ${abierto ? 'rotate-90' : ''}" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>
      ${abierto ? `<ul class="mb-2 ml-[1.15rem] border-l border-borde">${lecciones}</ul>` : ''}
    </li>`;
}

function pintarMenu() {
  const titulo = (t) => `<p class="px-3 pb-1.5 pt-6 text-xs font-medium text-tenue first:pt-0">${t}</p>`;
  document.getElementById('nav').innerHTML = `
    <ul>${enlaceMenu('#', 'Inicio', '')}${enlaceMenu('#ruta', 'Ruta del arquitecto', 'ruta')}${enlaceMenu('#formacion', 'Kit de formación', 'formacion')}${enlaceMenu('#progreso', 'Mi progreso', 'progreso')}</ul>
    ${titulo('Pilares')}
    <ul>${PILARES.map(itemPilar).join('')}</ul>
    ${titulo('Saber elegir')}
    <ul>${enlaceMenu('#tecnologias', 'Tecnologías', 'tecnologias')}</ul>
    ${titulo('Proyectos')}
    <ul>${enlaceMenu('#proyectos', 'Mis proyectos', 'proyectos')}${enlaceMenu('#laboratorio', 'Laboratorio', 'laboratorio')}</ul>
    ${titulo('Consulta')}
    <ul>${enlaceMenu('#recamara', 'Recámara de prompts', 'recamara')}${enlaceMenu('#fichas', 'Fichas en PDF', 'fichas')}${enlaceMenu('#chuleta', 'Chuleta de comandos', 'chuleta')}${enlaceMenu('#bitacora', 'Bitácora', 'bitacora')}</ul>`;

  document.querySelectorAll('[data-plegar]').forEach(b => (b.onclick = () => {
    const id = b.dataset.plegar;
    abiertos.has(id) ? abiertos.delete(id) : abiertos.add(id);
    pintarMenu();
  }));

  const todas = todasLasLecciones();
  const hechas = todas.filter(l => completada(l.clave)).length;
  document.getElementById('progreso-texto').textContent = `${hechas} de ${todas.length}`;
  document.getElementById('progreso-barra').style.width = `${(hechas / todas.length) * 100}%`;
}

// ---------- Portada ----------
function mapaSistema() {
  const nodos = PILARES.map((p, i) => {
    const decisiones = p.lecciones.filter(l => l.decision);
    const tramo = i === PILARES.length - 1 ? '' : `
      <span class="absolute left-[11px] top-6 bottom-0 w-px bg-borde lg:left-6 lg:right-0 lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true">
        ${estado(p) !== 'pendiente' ? `<span class="senal absolute inset-0 bg-senal" style="animation-delay:${i * 0.4}s"></span>` : ''}
      </span>`;
    return `
      <li class="relative flex gap-4 pb-7 lg:block lg:pb-0 lg:pr-4">
        ${tramo}
        <a href="#${p.id}" class="group relative z-10 flex gap-4 lg:block">
          <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-borde bg-panel">${piloto(estado(p))}</span>
          <span class="block lg:mt-4">
            <span class="block text-xs tabular-nums text-tenue">Pilar ${p.num}</span>
            <span class="mt-0.5 block font-display text-lg font-semibold leading-tight text-white group-hover:text-senal">${p.titulo}</span>
            <span class="mt-1 block text-sm leading-snug text-tenue">${p.tema}</span>
          </span>
        </a>
        ${decisiones.length ? `
          <span class="mt-3 hidden space-y-1.5 lg:block">
            ${decisiones.map(d => `
              <a href="#${p.id}/${d.id}" class="flex items-start gap-2 text-[13px] leading-snug text-piloto/90 hover:text-piloto">
                <span class="mt-1.5">${pilotoDecision()}</span>${d.t}
              </a>`).join('')}
          </span>` : ''}
      </li>`;
  }).join('');

  return `
    <ol class="grid lg:grid-cols-6">${nodos}</ol>
    <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-tenue">
      <span class="inline-flex items-center gap-2">${piloto('hecho')} Completado</span>
      <span class="inline-flex items-center gap-2">${piloto('listo')} Disponible</span>
      <span class="inline-flex items-center gap-2">${piloto('pendiente')} En preparación</span>
      <span class="inline-flex items-center gap-2">${pilotoDecision()} Decisión de arquitecto</span>
    </div>`;
}

function vistaInicio() {
  const todas = todasLasLecciones();
  const hechas = todas.filter(l => completada(l.clave)).length;
  const listas = Object.keys(window.LECCIONES).length;

  const filasPilares = PILARES.map(p => `
    <a href="#${p.id}" class="group grid gap-x-6 gap-y-1 border-t border-borde py-4 hover:bg-white/[.02] md:grid-cols-[2.5rem_1.3fr_1.6fr_9rem_8rem] md:items-center">
      <span class="text-sm tabular-nums text-tenue">${p.num}</span>
      <span>
        <span class="block font-display text-lg font-semibold text-white group-hover:text-senal">${p.titulo}</span>
        <span class="block text-sm text-tenue">${p.tema}</span>
      </span>
      <span class="text-sm text-tinta/80">${p.caso}</span>
      <span>${medidorNivel(p.nivel)}</span>
      <span class="inline-flex items-center gap-2 text-sm text-tenue">${piloto(estado(p))} ${TEXTO_ESTADO[estado(p)]}</span>
    </a>`).join('');

  const apoyo = [
    ['#ruta', 'Ruta del arquitecto', 'Las diez competencias de un arquitecto de IA y el plan de 12 meses para tu empresa.'],
    ['#formacion', 'Kit de formación', 'Todo para dar la formación de Claude al equipo: IT, manual previo, agenda, chuletas y preguntas difíciles.'],
    ['#tecnologias', 'Tecnologías', `${TECNOLOGIAS.length} tecnologías explicadas: qué son, cuándo usarlas y cómo pedirlas.`],
    ['#proyectos', 'Mis proyectos', `${PROYECTOS.length} proyectos vendibles para construir aplicando el curso.`],
    ['#recamara', 'Recámara de prompts', 'Prompts de arquitecto listos para copiar y el vocabulario para escribirlos tú.'],
    ['#fichas', 'Fichas en PDF', 'Resúmenes de una página con esquemas, para descargar y tener a mano.'],
    ['#chuleta', 'Chuleta de comandos', 'Comandos, atajos y archivos de Claude Code a mano.'],
    ['#bitacora', 'Bitácora', 'Cómo estamos construyendo esta academia, paso a paso.'],
  ];

  return `
    <div class="mx-auto max-w-6xl space-y-16 pb-16">
      <header class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 class="font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl">Diseña sistemas de IA,<br class="hidden sm:block"> no solo prompts</h1>
          <p class="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-tenue">Un máster práctico para convertirte en el referente de IA de tu empresa: aprender haciendo, lección a lección, mientras construyes un proyecto grande y real. Cada lección te dice dónde va cada pieza, la montamos juntos y la aplicas en tu trabajo.</p>
        </div>
        <dl class="flex gap-8 border-l border-borde pl-6 text-sm">
          <div><dt class="text-tenue">Lecciones completadas</dt><dd class="mt-1 font-display text-3xl font-semibold tabular-nums text-white">${hechas}<span class="text-lg text-tenue"> de ${todas.length}</span></dd></div>
          <div><dt class="text-tenue">Lecciones listas</dt><dd class="mt-1 font-display text-3xl font-semibold tabular-nums text-white">${listas}<span class="text-lg text-tenue"> de ${todas.length}</span></dd></div>
        </dl>
      </header>

      <section aria-labelledby="t-insignia" class="rounded-lg border border-ok/40 bg-panel p-6 sm:p-8">
        <p class="text-sm font-medium text-ok">Tu proyecto insignia</p>
        <h2 id="t-insignia" class="mt-1 font-display text-3xl font-semibold text-white">${INSIGNIA.titulo}</h2>
        <p class="mt-2 max-w-[68ch] leading-relaxed text-tinta">${INSIGNIA.frase}</p>
        <p class="mt-2 max-w-[68ch] text-sm leading-relaxed text-tenue">${INSIGNIA.porque}</p>
        <ol class="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
          ${PILARES.map(p => {
            const hecho = estado(p) === 'hecho';
            return `<li class="flex gap-3"><span class="mt-1 font-display text-sm tabular-nums ${hecho ? 'text-ok' : 'text-tenue'}">${p.num}</span>
              <a href="#${p.id}" class="group min-w-0"><span class="block font-medium text-white group-hover:text-senal">${p.titulo}</span>
              <span class="block text-sm leading-snug text-tenue">${INSIGNIA.piezas[p.id] || ''}</span></a></li>`;
          }).join('')}
        </ol>
        <p class="mt-6 text-sm text-tenue">${INSIGNIA.cliente}</p>
      </section>

      <section aria-labelledby="t-mapa">
        <h2 id="t-mapa" class="font-display text-2xl font-semibold text-white">Mapa del sistema</h2>
        <p class="mt-1 max-w-[62ch] text-tenue">El temario es una arquitectura: cada pilar se apoya en el anterior. La señal avanza a medida que se abren pilares.</p>
        <div class="mt-8 rounded-lg border border-borde bg-panel p-6 sm:p-8">${mapaSistema()}</div>
      </section>

      <section aria-labelledby="t-decisiones">
        <h2 id="t-decisiones" class="font-display text-2xl font-semibold text-white">Decisiones de arquitecto</h2>
        <p class="mt-1 max-w-[62ch] text-tenue">Las preguntas que separan a quien usa la IA de quien la diseña.</p>
        <ul class="mt-6 grid gap-x-10 md:grid-cols-2">
          ${DECISIONES.map(d => `
            <li class="border-t border-borde">
              <a href="#${d.pilar.id}/${d.id}" class="group flex gap-4 py-5">
                <span class="mt-2">${pilotoDecision('h-2 w-2')}</span>
                <span>
                  <span class="block font-display text-lg font-semibold text-white group-hover:text-piloto">${d.t}</span>
                  <span class="mt-1 block leading-relaxed text-tenue">${d.pregunta}</span>
                  <span class="mt-2 block text-sm text-tenue/70">En el pilar ${d.pilar.num}, ${d.pilar.titulo}</span>
                </span>
              </a>
            </li>`).join('')}
        </ul>
      </section>

      <section aria-labelledby="t-pilares">
        <h2 id="t-pilares" class="font-display text-2xl font-semibold text-white">Pilares</h2>
        <div class="mt-6 hidden gap-x-6 pb-2 text-sm text-tenue md:grid md:grid-cols-[2.5rem_1.3fr_1.6fr_9rem_8rem]">
          <span></span><span>Pilar</span><span>Caso real</span><span>Nivel</span><span>Estado</span>
        </div>
        <div class="border-b border-borde">${filasPilares}</div>
      </section>

      <section aria-labelledby="t-apoyo">
        <h2 id="t-apoyo" class="font-display text-2xl font-semibold text-white">Más allá de los pilares</h2>
        <ul class="mt-4 grid gap-x-10 border-b border-borde md:grid-cols-2">
          ${apoyo.map(([h, t, d]) => `
            <li class="border-t border-borde"><a href="${h}" class="group block py-4">
              <span class="block font-display text-lg font-semibold text-white group-hover:text-senal">${t}</span>
              <span class="block text-tenue">${d}</span></a></li>`).join('')}
        </ul>
      </section>
    </div>`;
}

// ---------- Página de un pilar ----------
function vistaPilar(p) {
  const decisiones = p.lecciones.filter(l => l.decision).length;
  const siguiente = p.lecciones.find(l => !completada(`${p.id}/${l.id}`) && window.LECCIONES[`${p.id}/${l.id}`]);
  const filas = p.lecciones.map((l, i) => {
    const est = estadoLeccion(p, l);
    return `
      <li class="border-t border-borde">
        <a href="#${p.id}/${l.id}" class="group flex items-baseline gap-4 py-4 hover:bg-white/[.02]">
          <span class="w-6 text-sm tabular-nums text-tenue">${i + 1}</span>
          <span class="flex-1">
            <span class="block text-tinta group-hover:text-senal ${l.decision ? 'font-display text-lg font-semibold text-white' : ''}">${l.t}</span>
            ${l.decision ? `<span class="mt-1 inline-flex items-center gap-2 text-sm text-piloto">${pilotoDecision()} Decisión de arquitecto</span>` : ''}
            ${l.objetivo && est === 'pendiente' ? `<span class="mt-1 block max-w-[60ch] text-sm leading-snug text-tenue">${l.objetivo}</span>` : ''}
          </span>
          <span class="inline-flex shrink-0 items-center gap-2 text-sm text-tenue">${piloto(est, 'h-2 w-2')} ${TEXTO_ESTADO[est]}</span>
        </a>
      </li>`;
  }).join('');

  return `
    <article class="mx-auto max-w-3xl space-y-10 pb-16">
      <header>
        <p class="text-sm text-tenue">Pilar ${p.num}</p>
        <h1 class="mt-1 font-display text-4xl font-bold text-white sm:text-5xl">${p.titulo}</h1>
        <p class="mt-2 text-lg text-tenue">${p.tema}</p>
        <dl class="mt-8 grid grid-cols-2 gap-6 border-y border-borde py-5 text-sm sm:grid-cols-3">
          <div><dt class="text-tenue">Nivel</dt><dd class="mt-1.5">${medidorNivel(p.nivel)}</dd></div>
          <div><dt class="text-tenue">Lecciones</dt><dd class="mt-1 text-tinta">${p.lecciones.length}</dd></div>
          <div><dt class="text-tenue">Decisiones de arquitecto</dt><dd class="mt-1 text-tinta">${decisiones || 'Ninguna'}</dd></div>
        </dl>
      </header>

      ${p.encargo ? window.Piezas.encargo(p.encargo) : `<p class="max-w-[62ch] leading-relaxed text-tinta/90"><span class="text-tenue">Caso real del pilar:</span> ${p.caso}</p>`}

      ${INSIGNIA.piezas[p.id] ? window.Piezas.piezaInsignia(`<span class="text-white">${INSIGNIA.titulo}.</span> En este pilar construyes: ${INSIGNIA.piezas[p.id]}`) : ''}

      ${siguiente ? `<a href="#${p.id}/${siguiente.id}" class="inline-block rounded-md bg-senal px-5 py-2.5 font-medium text-fondo hover:bg-white">${p.lecciones.some(l => completada(`${p.id}/${l.id}`)) ? 'Continuar' : 'Empezar'}: ${siguiente.t}</a>` : ''}

      <section>
        <h2 class="font-display text-2xl font-semibold text-white">Temario</h2>
        <ol class="mt-4 border-b border-borde">${filas}</ol>
      </section>

      ${p.proyecto ? `
        <section class="rounded-lg border border-dashed border-tenue/40 p-5">
          <p class="text-sm font-medium text-white">Proyecto del pilar</p>
          <p class="mt-1 leading-relaxed text-tenue">${p.proyecto}</p>
        </section>` : ''}
    </article>`;
}

// ---------- Página de una lección ----------
function vistaDecisionPrevia(l) {
  return `
    <div class="space-y-5 border-l-2 border-piloto pl-5 leading-relaxed
                [&_code]:rounded [&_code]:bg-black/30 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-tinta">
      <p class="text-lg text-white">${l.pregunta}</p>
      <div><p class="text-sm font-medium text-tinta">Regla rápida</p><p class="mt-1 text-tinta/85">${l.regla}</p></div>
      <div><p class="text-sm font-medium text-tinta">Cómo se hace</p>
        <ul class="mt-1 list-disc space-y-1 pl-5 text-tenue marker:text-borde">${l.como.map(c => `<li>${c}</li>`).join('')}</ul></div>
      <p class="text-tenue"><span class="font-medium text-tinta">Caso práctico:</span> ${l.casoPractico}</p>
    </div>
    <p class="text-sm text-tenue/70">Esto es un adelanto. La lección completa, con práctica y test, está en preparación.</p>`;
}

function vistaLeccion(p, l) {
  const clave = `${p.id}/${l.id}`;
  const modulo = window.LECCIONES[clave];
  const indice = p.lecciones.indexOf(l);
  const todas = todasLasLecciones();
  const pos = todas.findIndex(x => x.clave === clave);
  const ant = todas[pos - 1], sig = todas[pos + 1];
  const ctx = { pilar: p, leccion: l, clave, indice, total: p.lecciones.length };

  const cuerpo = modulo ? modulo.html(ctx)
    : l.decision ? vistaDecisionPrevia(l)
    : `${l.objetivo ? `<p class="max-w-[62ch] text-lg leading-relaxed text-tinta/90"><span class="text-tenue">Qué aprenderás:</span> ${l.objetivo}</p>` : ''}
       <p class="rounded-lg border border-dashed border-borde p-8 text-tenue">Esta lección está en preparación. Puedes seguir con las disponibles del <a href="#${p.id}" class="text-senal underline underline-offset-4">temario del pilar</a>.</p>`;

  const hecha = completada(clave);
  const control = modulo && !l.test ? `
    <div class="flex flex-wrap items-center gap-4 border-t border-borde pt-6">
      <button id="marcar" class="rounded-md px-5 py-2.5 font-medium ${hecha ? 'border border-ok/50 text-ok hover:bg-ok/10' : 'bg-senal text-fondo hover:bg-white'}">
        ${hecha ? 'Completada (pulsa para desmarcar)' : 'Marcar como completada'}</button>
    </div>` : '';

  const nav = (x, dir) => x ? `
    <a href="#${x.clave}" class="group block ${dir === 'sig' ? 'text-right' : ''}">
      <span class="block text-sm text-tenue">${dir === 'sig' ? 'Siguiente' : 'Anterior'}${x.pilar !== p ? `, pilar ${x.pilar.num}` : ''}</span>
      <span class="block text-tinta group-hover:text-senal">${dir === 'ant' ? '← ' : ''}${x.t}${dir === 'sig' ? ' →' : ''}</span>
    </a>` : '<span></span>';

  return {
    ctx,
    html: `
      <article class="mx-auto max-w-4xl space-y-10 pb-16">
        <header>
          <p class="text-sm text-tenue"><a href="#${p.id}" class="hover:text-senal">Pilar ${p.num}, ${p.titulo}</a>, lección ${indice + 1} de ${p.lecciones.length}</p>
          <h1 class="mt-1 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">${l.t}</h1>
          ${l.decision ? `<p class="mt-3 inline-flex items-center gap-2 text-sm font-medium text-piloto">${pilotoDecision()} Decisión de arquitecto</p>` : ''}
        </header>
        ${cuerpo}
        ${control}
        <nav class="grid grid-cols-2 gap-6 border-t border-borde pt-6" aria-label="Lecciones">${nav(ant, 'ant')}${nav(sig, 'sig')}</nav>
      </article>`,
    init(raiz) {
      if (modulo && modulo.init) modulo.init(raiz, ctx);
      window.Piezas.activar(raiz, clave);   // copiar y pasos marcables (piezas v2)
      const btn = raiz.querySelector('#marcar');
      if (btn) btn.onclick = () => { (completada(clave) ? descompletar : completar)(clave); mostrar(); };
    },
  };
}

// ---------- Router: lee la dirección (#…) y pinta la vista ----------
function mostrar() {
  const [id = '', sub = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
  rutaActual = { id, sub };
  const zona = document.getElementById('contenido');
  const pilar = PILARES.find(p => p.id === id);
  const seccion = window.SECCIONES[id];
  let miga = 'Inicio', init = null;

  if (seccion) {
    zona.innerHTML = seccion.html(sub);
    init = () => seccion.init && seccion.init(zona, sub);
    miga = `Inicio / ${seccion.titulo}`;
  } else if (pilar) {
    abiertos.add(pilar.id);
    const leccion = pilar.lecciones.find(l => l.id === sub);
    if (leccion) {
      const v = vistaLeccion(pilar, leccion);
      zona.innerHTML = v.html;
      init = () => v.init(zona);
      miga = `Inicio / ${pilar.titulo} / ${leccion.t}`;
    } else {
      zona.innerHTML = vistaPilar(pilar);
      miga = `Inicio / ${pilar.titulo}`;
    }
  } else {
    zona.innerHTML = vistaInicio();
  }

  if (init) init();
  if (!(seccion && sub)) zona.scrollTop = 0;
  document.getElementById('miga').textContent = miga;
  document.title = miga === 'Inicio' ? 'Curso Claude' : `${miga.split(' / ').pop()} | Curso Claude`;
  pintarMenu();
  cerrarMenu();
}

// ---------- Menú en móvil ----------
const menu = document.getElementById('menu');
const velo = document.getElementById('velo');
function cerrarMenu() { menu.classList.add('-translate-x-full'); velo.classList.add('hidden'); }
document.getElementById('boton-menu').onclick = () => { menu.classList.remove('-translate-x-full'); velo.classList.remove('hidden'); };
velo.onclick = cerrarMenu;

// ---------- Sincronización del progreso (js/sincronizar.js) ----------
const TEXTO_SYNC = {
  'conectado': ['Sincronizado con progreso.json', 'text-ok'],
  'reconectar': ['Pulsa para reconectar tu progreso', 'text-senal'],
  'sin-conectar': ['Solo en este navegador · Configurar', 'text-tenue'],
  'no-disponible': ['Solo en este navegador', 'text-tenue'],
  'error': ['No se pudo sincronizar · Ver', 'text-[#B91C1C]'],
  'nube': ['Guardado en tu cuenta de Claude', 'text-ok'],
  'nube-conectando': ['Conectando con tu cuenta…', 'text-tenue'],
  'nube-sin-sesion': ['Solo en este dispositivo · Ver', 'text-senal'],
  'nube-error': ['No se pudo guardar en tu cuenta · Ver', 'text-[#B91C1C]'],
  'cuenta': ['Guardado en tu cuenta', 'text-ok'],
  'cuenta-conectando': ['Conectando con tu cuenta…', 'text-tenue'],
  'cuenta-error': ['No se pudo guardar en tu cuenta · Ver', 'text-[#B91C1C]'],
};
// Aviso visible cuando el progreso solo vive en este navegador (no viajará al otro ordenador)
const AVISO_SYNC = {
  'sin-conectar': ['Tu progreso solo se guarda en este navegador: en el otro ordenador no lo verás.', 'Conectar progreso.json', () => (location.hash = '#progreso')],
  'reconectar': ['Tu progreso no se está guardando en progreso.json: falta confirmar el permiso de este navegador.', 'Reconectar', () => window.Sync.reconectar()],
  'error': ['No se pudo escribir en progreso.json.', 'Ver qué pasa', () => (location.hash = '#progreso')],
  'no-disponible': ['Este navegador no puede guardar en progreso.json: usa Chrome o Edge para que tu progreso viaje entre ordenadores.', 'Mi progreso', () => (location.hash = '#progreso')],
  'nube-sin-sesion': ['Tu progreso solo se guarda en este dispositivo: entra con tu cuenta de Claude para tenerlo en todos.', 'Mi progreso', () => (location.hash = '#progreso')],
  'nube-error': ['No se pudo guardar tu progreso en tu cuenta. Lo seguimos guardando en este dispositivo.', 'Ver qué pasa', () => (location.hash = '#progreso')],
  'cuenta-error': ['No se pudo guardar tu progreso en tu cuenta. Lo seguimos guardando en este dispositivo.', 'Ver qué pasa', () => (location.hash = '#progreso')],
};
// Con cuenta propia disponible, la invitación es entrar con el correo (no configurar progreso.json)
const AVISO_ENTRAR = ['Tu progreso solo se guarda en este navegador. Entra con tu correo para tenerlo en el móvil, la tablet y el ordenador.', 'Entrar', () => (location.hash = '#progreso')];
const avisoDe = (estado) => (window.Sync.cuentaDisponible && ['sin-conectar', 'no-disponible', 'error'].includes(estado)) ? AVISO_ENTRAR : AVISO_SYNC[estado];
let avisoCerrado = false;   // "Ahora no": se oculta hasta recargar la página
function pintarAvisoSync() {
  const el = document.getElementById('aviso-sync');
  if (!el) return;
  const a = avisoDe(window.Sync.estado);
  if (!a || avisoCerrado) { el.className = 'hidden'; return; }
  el.className = 'flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-senal/40 bg-senal/[.06] px-4 py-2.5 text-sm text-tinta sm:px-8';
  el.innerHTML = `
    <p class="min-w-0 flex-1">${a[0]}</p>
    <button type="button" id="aviso-sync-ok" class="rounded-md bg-senal px-3 py-1.5 font-medium text-fondo hover:bg-white">${a[1]}</button>
    <button type="button" id="aviso-sync-no" class="text-tenue hover:text-senal">Ahora no</button>`;
  el.querySelector('#aviso-sync-ok').onclick = a[2];
  el.querySelector('#aviso-sync-no').onclick = () => { avisoCerrado = true; pintarAvisoSync(); };
}

function pintarSync() {
  pintarAvisoSync();
  const el = document.getElementById('sync-estado');
  if (!el) return;
  const S = window.Sync;
  const [texto, color] = (S.cuentaDisponible && ['sin-conectar', 'no-disponible'].includes(S.estado))
    ? ['Solo en este navegador · Entrar', 'text-senal']
    : TEXTO_SYNC[S.estado] || TEXTO_SYNC['sin-conectar'];
  el.textContent = texto;
  el.className = `mt-2 block text-left text-xs hover:underline ${color}`;
  el.onclick = () => window.Sync.estado === 'reconectar' ? window.Sync.reconectar() : (location.hash = '#progreso');
}
window.addEventListener('curso-sync', (e) => {
  pintarSync();
  if (e.detail.cambio || rutaActual.id === 'progreso') mostrar();   // repinta solo si hace falta
});

window.addEventListener('hashchange', mostrar);
mostrar();
window.Sync.iniciar();
