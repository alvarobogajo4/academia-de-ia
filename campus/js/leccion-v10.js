// Vista de tema v10 (docs/plan-estudios-v10.md · formato en docs/guia-redaccion.md).
// Un tema = Portada → lecciones (pantallas de una en una; para seguir hay que responder) → Test del tema (80 %) → Hazlo tú → Para profundizar.
// Pantallas: idea, animacion (esquema paso a paso), desglose (anatomía de un texto), captura (imagen real con marcas),
// prompt (prompt profesional anotado), pregunta (piezas de js/interactivos.js) y profesional («Así lo hacen los profesionales»).
// Progreso: estado.sesiones 'LID:etapa' (portada no cuenta), nota del test en estado.pruebas['tema-LID'].
// Formato 11 (docs/plan-estudios-v11.md, 2026-12-13): el mismo motor, pero el tema va en cinco movimientos.
//   Cada lección lleva mov: 'mirar' | 'dentro' | 'hazlo' | 'empresa'. Orden: portada → mirar/dentro/hazlo → test («Compruébalo»)
//   → empresa → cierre («Para ir más allá»). Sin etapa «practica»: el taller va dentro de «Hazlo tú».
//   Pantallas nuevas: taller (paso a paso con capas), caso (caso real con fuente) y prompt con niveles (escalera).
window.VistaLeccionV10 = (function () {
  const { esc } = window.C;
  const I = () => window.Interactivos;
  const E = () => window.Estado;
  const APROBADO = 80;
  const posGuardada = {};                               // 'LID:etapa' → pantalla actual (también en sessionStorage)
  const resultados = {};                                // test en curso: 'LID' → { clave: acierto }

  // ---------- Utilidades ----------
  const MOV = { mirar: 'Míralo hecho', dentro: 'Por dentro', hazlo: 'Hazlo tú', empresa: 'Llévalo a tu empresa' };
  const v11 = (L) => L.formato === 11;
  function etapas(L) {
    if (!v11(L)) return [['portada', 'Portada', 3], ...L.lecciones.map((l, i) => [l.id, `Lección ${i + 1}`, l.minutos, l.titulo]),
      ['test', 'Test', 15, 'Test del tema'], ['practica', 'Hazlo tú', (L.hazlo || {}).minutos || 15, 'Hazlo tú con Claude'], ['cierre', 'Profundizar', 5, 'Para profundizar']];
    const antes = L.lecciones.filter((l) => l.mov !== 'empresa'), despues = L.lecciones.filter((l) => l.mov === 'empresa');
    const et = (l, i) => [l.id, MOV[l.mov] || `Parte ${i + 1}`, l.minutos, l.titulo];
    return [['portada', 'Portada', 3], ...antes.map(et), ['test', 'Compruébalo', 15, 'Compruébalo: test del tema'],
      ...despues.map((l, i) => et(l, antes.length + i)), ['cierre', 'Más allá', 5, 'Para ir más allá']];
  }
  const hecha = (L, e) => E().sesionHecha(L.id, e);
  // El tema cuenta como completado cuando todas sus lecciones están hechas y el test aprobado (en v11 hay lecciones después del test)
  const completar = (L) => { if (hecha(L, 'test') && L.lecciones.every((l) => hecha(L, l.id)) && !E().hecha(L.id)) E().alternarLeccion(L.id, 0); };
  const clavePos = (L, e) => `v10:${L.id}:${e}`;
  const leerPos = (L, e) => { const k = clavePos(L, e); if (posGuardada[k] != null) return posGuardada[k]; try { return +(sessionStorage.getItem(k) || 0); } catch (x) { return 0; } };
  const fijarPos = (L, e, n) => { const k = clavePos(L, e); posGuardada[k] = n; try { sessionStorage.setItem(k, String(n)); } catch (x) {} };
  const parrafos = (ps, cls = 'lectura text-[19px] leading-[1.75] text-tinta') => (Array.isArray(ps) ? ps : [ps]).map((p) => `<p class="${cls}">${p}</p>`).join('');
  const kicker = (t) => `<p class="text-[13px] font-semibold uppercase-no text-accion">${t}</p>`;
  const h2 = (t) => (t ? `<h2 class="mt-1 font-serif text-[32px] font-medium leading-[1.15] text-navy">${t}</h2>` : '');
  const insignia = (oficial) => `<span class="print-color inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${oficial ? 'bg-ok/15 text-ok' : 'bg-ojo/15 text-ojo'}">${oficial ? 'Fuente oficial' : 'No oficial'}</span>`;
  const DONDE = { chat: 'En el chat', agente: 'En un agente (Claude Code)', sistema: 'Instrucciones de sistema', ambos: 'Chat o agente' };
  const TINTES = ['bg-brillo/30', 'bg-ok/15', 'bg-oro', 'bg-accion/15', 'bg-ojo/15'];
  // Numeración v11 visible (docs/plan-estudios-v11.md): nivel según el bloque del tema
  const nivel = (b) => (window.BLOQUES || []).find((B) => B.id === String(b))?.nivel || (b <= 4 ? 'I' : b <= 11 ? 'II' : b <= 14 ? 'III' : 'IV');
  const ruta = (L) => { const b = +String(L.etiqueta || '').split('.')[0]; const M = window.C.modulo(L.modulo); return L.etiqueta ? `Nivel ${nivel(b)} · Bloque ${b} · ${M.titulo}` : `Módulo ${M.id} · ${M.titulo}`; };

  // ---------- Pantallas ----------
  function visual(V) {
    if (!V) return '';
    if (V.tipo === 'tarjetas') return `<div class="mt-6 grid gap-3 sm:grid-cols-${Math.min(V.items.length, 3)}">${V.items.map(([t, d], i) =>
      `<div class="v10-entra eleva rounded-2xl border border-linea bg-white p-5" style="animation-delay:${0.15 + i * 0.12}s"><p class="font-semibold text-navy">${t}</p><p class="mt-1.5 text-[15px] leading-relaxed text-tinta/80">${d}</p></div>`).join('')}</div>`;
    if (V.tipo === 'tabla') return `<div class="mt-6 overflow-x-auto rounded-2xl border border-linea bg-white"><table class="w-full text-left text-[15px]">
      <thead class="bg-suave text-navy"><tr>${V.cab.map((c) => `<th class="px-4 py-3 font-semibold">${c}</th>`).join('')}</tr></thead>
      <tbody>${V.filas.map((f, i) => `<tr class="v10-entra border-t border-linea" style="animation-delay:${0.1 + i * 0.1}s">${f.map((c) => `<td class="px-4 py-3 align-top leading-relaxed text-tinta">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return '';
  }

  // Esquema que avanza paso a paso: nodos en fila y, por cada paso, una pista con un punto que viaja de un nodo a otro
  function animacion(P, k) {
    const n = P.nodos.length; const cols = `grid-template-columns:repeat(${n},minmax(0,1fr))`;
    return `${kicker('Míralo paso a paso')}${h2(P.titulo)}
    <figure class="mt-6 rounded-2xl border border-linea bg-suave/70 p-5 sm:p-7" data-anim="${k}" data-paso="-1">
      <div class="grid gap-3" style="${cols}">${P.nodos.map(([t, s], i) => `<div data-nodo="${i}" class="nodo v10-aparece rounded-2xl border border-linea bg-white px-3 py-4 text-center transition" style="animation-delay:${i * 0.12}s">
        <p class="font-semibold text-navy">${t}</p>${s ? `<p class="mt-0.5 text-[13px] text-tenue">${s}</p>` : ''}</div>`).join('')}</div>
      <div class="mt-5 space-y-3">${P.pasos.map(([de, a, et], j) => { const ini = Math.min(de, a), fin = Math.max(de, a), span = fin - ini + 1;
        return `<div class="grid" style="${cols}"><div data-pista="${j}" class="pista opacity-0 transition-opacity duration-300" style="grid-column:${ini + 1} / ${fin + 2};padding:0 ${50 / span}%">
          <p class="mb-1.5 text-center text-[13px] font-medium text-accion"><span class="text-tenue">${j + 1} ·</span> ${et}</p>
          <div class="relative h-[2px] rounded" style="background:repeating-linear-gradient(90deg,rgb(var(--accion)) 0 8px,transparent 8px 14px)"><span class="punto absolute -top-[5px] h-3 w-3 rounded-full bg-accion shadow" data-rev="${de > a ? 1 : 0}"></span></div></div></div>`; }).join('')}</div>
      <div class="explica mt-6 min-h-[64px] rounded-xl bg-white px-5 py-4 text-[16px] leading-relaxed text-tinta" aria-live="polite"><span class="text-tenue">Pulsa «Siguiente paso» para ver cómo ocurre, y por qué.</span></div>
      <div class="mt-4 flex flex-wrap gap-3"><button data-anim-sig class="btn-pri rounded-full px-5 py-2.5 text-sm font-semibold">Siguiente paso →</button>
        <button data-anim-rep class="hidden rounded-full border border-linea px-5 py-2.5 text-sm font-medium text-tinta hover:border-navy">↺ Ver otra vez</button></div>
    </figure>`;
  }
  function pasoAnim(fig, P, j) {
    fig.dataset.paso = j;
    fig.querySelectorAll('.nodo').forEach((nd) => nd.classList.remove('ring-2', 'ring-accion', 'v10-late'));
    fig.querySelectorAll('.pista').forEach((p, i) => { p.classList.toggle('opacity-0', i > j); p.classList.toggle('opacity-40', i < j); const pt = p.querySelector('.punto'); pt.classList.remove('v10-viaja', 'v10-viaja-inv'); });
    if (j < 0) { fig.querySelector('.explica').innerHTML = '<span class="text-tenue">Pulsa «Siguiente paso» para ver cómo ocurre, y por qué.</span>'; return; }
    const [de, a, et, por] = P.pasos[j];
    [de, a].forEach((i) => fig.querySelector(`[data-nodo="${i}"]`).classList.add('ring-2', 'ring-accion', 'v10-late'));
    const pt = fig.querySelector(`[data-pista="${j}"] .punto`); void pt.offsetWidth; pt.classList.add(pt.dataset.rev === '1' ? 'v10-viaja-inv' : 'v10-viaja');
    fig.querySelector('.explica').innerHTML = `<p class="v10-entra text-[13px] font-semibold text-accion">Paso ${j + 1} de ${P.pasos.length} · ${et}</p><p class="v10-entra mt-1">${por}</p>`;
    const ultimo = j === P.pasos.length - 1;
    fig.querySelector('[data-anim-sig]').classList.toggle('hidden', ultimo);
    fig.querySelector('[data-anim-rep]').classList.toggle('hidden', !ultimo);
  }

  // La mini oficina: el agente orquestador (jefe) reparte, los subagentes trabajan cada uno en su mesa (su contexto)
  // y solo vuelve un informe. Fases de cada paso: encargo, reparte, trabajan, informes, entrega.
  const OFI_COLOR = ['#4c6ef5', '#2f9e44', '#e8590c', '#ae3ec9'], OFI_PIEL = ['#e8b88a', '#a86f4c', '#f1c9a5', '#c98f62'];
  function persona(color, piel) {
    return `<div class="mx-auto flex flex-col items-center" aria-hidden="true"><span class="block h-5 w-5 rounded-full" style="background:${piel}"></span><span class="mt-0.5 block h-5 w-7 rounded-t-xl" style="background:${color}"></span><span class="block h-2 w-16 rounded bg-linea"></span></div>`;
  }
  function oficina(P, k) {
    const eq = P.equipo, J = P.jefe || {};
    if (String(k).startsWith('imp:')) return `${kicker('La mini oficina')}${h2(P.titulo)}<ol class="mt-4 space-y-2 text-[16px] leading-relaxed">${P.pasos.map(([, et, por], j) => `<li><strong>${j + 1}. ${et}.</strong> ${por}</li>`).join('')}</ol>`;
    const caja = 'rounded-2xl border bg-white px-3 py-3 text-center transition';
    return `${kicker('Míralo paso a paso · la mini oficina')}${h2(P.titulo)}
    <figure class="mt-6 rounded-2xl border border-linea bg-suave/70 p-4 sm:p-6" data-oficina="${k}" data-paso="-1">
      <div class="escena relative">
        <div class="grid items-start gap-2 sm:gap-3" style="grid-template-columns:auto minmax(0,1fr) auto">
          <div data-sitio="tu" class="${caja} border-linea w-16 px-1 sm:w-24">${persona('#6b6f7a', '#e8b88a')}<p class="mt-1.5 text-[12px] font-semibold text-navy">Tú</p></div>
          <div data-sitio="jefe" class="${caja} border-navy w-full max-w-[240px] justify-self-center">
            <p class="text-[11px] font-bold uppercase tracking-wide text-navy"><span class="hidden sm:inline">Agente </span>orquestador</p><p class="mb-2 text-[12px] text-tenue">${J.nombre || 'la jefa'}</p>
            ${persona('rgb(var(--navy))', '#c98f62')}<p class="mt-1.5 text-[12px] text-tenue">${J.hace || 'reparte, revisa y entrega'}</p></div>
          <div data-sitio="carpeta" class="${caja} border-linea w-[88px] px-1 sm:w-32"><p class="text-[12px] font-bold text-navy">Carpeta</p>
            ${(P.carpeta || ['informes/', 'borradores/', 'entregable.md']).map((c) => `<p class="break-all font-mono text-[10px] text-tenue sm:text-[11px]">${c}</p>`).join('')}</div>
        </div>
        <div class="mt-14 grid gap-3" style="grid-template-columns:repeat(${eq.length},minmax(0,1fr))">${eq.map(([nom, tarea], i) => `
          <div data-sitio="m${i}" class="${caja} border-dashed border-linea"><p class="mb-2 text-[11px] font-bold uppercase tracking-wide" style="color:${OFI_COLOR[i % 4]}"><span class="hidden sm:inline">Subagente · </span>${nom}</p>
            <div class="trabaja mb-1 flex h-2 justify-center gap-1 opacity-0 transition-opacity">${[0, 1, 2].map((d) => `<span class="ofi-punto h-1.5 w-1.5 rounded-full" style="background:${OFI_COLOR[i % 4]};animation-delay:${d * 0.2}s"></span>`).join('')}</div>
            ${persona(OFI_COLOR[i % 4], OFI_PIEL[i % 4])}<p class="mt-1.5 text-[12px] text-tinta">${tarea}</p><p class="text-[11px] text-tenue">su propio contexto</p></div>`).join('')}</div>
        ${[['enc', 'rgb(var(--navy))', P.encargo || 'Encargo'], ...eq.map((_, i) => [`n${i}`, OFI_COLOR[i % 4], 'nota']), ...eq.map((_, i) => [`i${i}`, OFI_COLOR[i % 4], 'informe']), ['fin', 'rgb(var(--navy))', 'Resultado']].map(([id, c, t]) =>
          `<span data-papel="${id}" class="papel pointer-events-none absolute z-10 rounded border-[1.5px] bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase opacity-0" style="border-color:${c};color:${c};transform:translate(-50%,-50%)">${t}</span>`).join('')}
      </div>
      <div class="explica mt-6 min-h-[64px] rounded-xl bg-white px-5 py-4 text-[16px] leading-relaxed text-tinta" aria-live="polite"><span class="text-tenue">Pulsa «Siguiente paso» para ver cómo trabaja la oficina.</span></div>
      <div class="mt-4 flex flex-wrap gap-3"><button data-ofi-sig class="btn-pri rounded-full px-5 py-2.5 text-sm font-semibold">Siguiente paso →</button>
        <button data-ofi-rep class="hidden rounded-full border border-linea px-5 py-2.5 text-sm font-medium text-tinta hover:border-navy">↺ Ver otra vez</button></div>
    </figure>`;
  }
  function pasoOficina(fig, P, j) {
    const esc = fig.querySelector('.escena'), n = P.equipo.length;
    const sitio = (s) => { const r = esc.getBoundingClientRect(), e = fig.querySelector(`[data-sitio="${s}"]`).getBoundingClientRect(); return { x: e.left - r.left + e.width / 2, y: e.top - r.top, alto: e.height }; };
    // Coloca un papel en un punto; con «viaja», primero en el origen y después se desliza al destino
    const papel = (id, de, a) => { const p = fig.querySelector(`[data-papel="${id}"]`); p.classList.remove('ofi-mueve'); p.style.left = de.x + 'px'; p.style.top = de.y + 'px'; p.style.opacity = 1;
      if (a) { void p.offsetWidth; p.classList.add('ofi-mueve'); p.style.left = a.x + 'px'; p.style.top = a.y + 'px'; } };
    fig.dataset.paso = j;
    fig.querySelectorAll('.papel').forEach((p) => { p.classList.remove('ofi-mueve'); p.style.opacity = 0; });
    fig.querySelectorAll('[data-sitio]').forEach((s) => s.classList.remove('ring-2', 'ring-accion', 'v10-late'));
    fig.querySelectorAll('.trabaja').forEach((t) => t.classList.add('opacity-0'));
    if (j < 0) { fig.querySelector('.explica').innerHTML = '<span class="text-tenue">Pulsa «Siguiente paso» para ver cómo trabaja la oficina.</span>'; return; }
    const [fase, et, por] = P.pasos[j];
    const brilla = (...ss) => ss.forEach((s) => fig.querySelector(`[data-sitio="${s}"]`).classList.add('ring-2', 'ring-accion', 'v10-late'));
    const mesas = [...Array(n).keys()];
    const jefe = sitio('jefe'), bajoJefe = { x: jefe.x, y: jefe.y + jefe.alto + 18 };
    const sobreMesa = (i) => { const m = sitio('m' + i); return { x: m.x, y: m.y - 16 }; };
    if (fase === 'encargo') { const tu = sitio('tu'); papel('enc', { x: tu.x, y: tu.y + tu.alto + 14 }, bajoJefe); brilla('tu', 'jefe'); }
    if (fase === 'reparte') { mesas.forEach((i) => papel('n' + i, bajoJefe, sobreMesa(i))); brilla('jefe'); }
    if (fase === 'trabajan') { fig.querySelectorAll('.trabaja').forEach((t) => t.classList.remove('opacity-0')); brilla(...mesas.map((i) => 'm' + i)); }
    if (fase === 'informes') { mesas.forEach((i) => papel('i' + i, sobreMesa(i), { x: jefe.x + (i - (n - 1) / 2) * 62, y: bajoJefe.y })); brilla('jefe'); }
    if (fase === 'entrega') { const c = sitio('carpeta'); papel('fin', bajoJefe, { x: c.x, y: c.y + c.alto + 14 }); brilla('carpeta'); }
    fig.querySelector('.explica').innerHTML = `<p class="v10-entra text-[13px] font-semibold text-accion">Paso ${j + 1} de ${P.pasos.length} · ${et}</p><p class="v10-entra mt-1">${por}</p>`;
    const ultimo = j === P.pasos.length - 1;
    fig.querySelector('[data-ofi-sig]').classList.toggle('hidden', ultimo);
    fig.querySelector('[data-ofi-rep]').classList.toggle('hidden', !ultimo);
  }

  // Consola (v11, 2026-12-13): la sala de control de un agente. Con cada paso avanzan a la vez el bucle (nodos), lo que verías
  // en la terminal, los archivos de la carpeta y la memoria usada (contexto); debajo, «Qué está pasando» y «Nivel experto».
  // Campos: titulo, intro?, barra (texto de la barra), limite (fichas del contexto, p. ej. 200000), nodos ['nombre'],
  //   pasos [{ nodo, lineas: [[clase, texto]], fichas, archivos?: [[nombre, 'nuevo'|'cambiado'|'']], vuelta?, que, experto }]
  //   clase de línea: 'tu' (lo que escribes), 'herr' (herramienta), 'ok', 'aviso', 'gris'. archivos sustituye la lista desde ese paso.
  const LINEA = { tu: 'text-tinta before:content-[\'>_\'] before:text-brillo', herr: 'text-accion before:content-[\'●_\']', ok: 'text-ok', aviso: 'text-ojo', gris: 'text-tenue' };
  const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function consola(P, k) {
    if (String(k).startsWith('imp:')) return `${kicker('La sala de control')}${h2(P.titulo)}<ol class="mt-4 space-y-3 text-[16px] leading-relaxed">${P.pasos.map((S, j) =>
      `<li><strong>${j + 1}. ${P.nodos[S.nodo]}.</strong> ${S.que}<br><span class="text-tenue">Nivel experto: ${S.experto}</span></li>`).join('')}</ol>`;
    return `${kicker('Míralo por dentro · la sala de control')}${h2(P.titulo)}${P.intro ? `<div class="mt-3 space-y-3">${parrafos(P.intro, 'lectura text-[18px] leading-relaxed text-tinta')}</div>` : ''}
    <figure class="mt-6 overflow-hidden rounded-2xl border border-linea bg-white shadow-[0_30px_70px_-45px_rgba(0,0,0,.6)]" data-consola="${k}" data-paso="-1">
      <div class="flex flex-wrap items-center gap-3 bg-suave px-5 py-3 text-[14px] text-tinta"><span class="flex gap-1.5" aria-hidden="true"><i class="h-2.5 w-2.5 rounded-full bg-linea"></i><i class="h-2.5 w-2.5 rounded-full bg-linea"></i><i class="h-2.5 w-2.5 rounded-full bg-linea"></i></span>
        <span class="font-medium">${P.barra || 'Terminal'}</span><span class="ml-auto text-[12px] text-tenue">Recreación simplificada</span></div>
      <div class="grid gap-6 p-5 sm:grid-cols-[170px_minmax(0,1fr)]">
        <div><p class="mb-3 text-[12px] font-semibold text-tenue">El bucle del agente</p>
          <ol class="relative space-y-3" aria-label="Pasos del bucle">${P.nodos.map((n, i) => `<li data-con-nodo="${i}" class="flex items-center gap-3 text-[14px] text-tenue transition">
            <span class="punto grid h-7 w-7 shrink-0 place-items-center rounded-full border border-linea text-[12px] font-semibold transition">${i + 1}</span><span>${n}</span></li>`).join('')}</ol>
          <p class="vueltas mt-4 text-[12px] text-tenue">Vueltas del bucle: 0</p></div>
        <div class="min-w-0"><p class="mb-3 text-[12px] font-semibold text-tenue">Lo que verías en la terminal</p>
          <div class="terminal h-[260px] overflow-auto rounded-xl border border-linea bg-fondo p-4 font-mono text-[13px] leading-[1.7]" aria-live="polite"><p class="text-tenue">Pulsa «Siguiente paso» para empezar.</p></div></div>
        <div class="grid content-start gap-6 border-t border-linea pt-5 sm:col-span-2 sm:grid-cols-2">
          <div><p class="mb-3 text-[12px] font-semibold text-tenue">Archivos</p><ul class="archivos space-y-1.5 font-mono text-[13px] text-tinta"><li>${esc(P.carpeta || 'mi-carpeta/')}</li><li class="pl-4 text-tenue">(vacía)</li></ul></div>
          <div><p class="text-[12px] font-semibold text-tenue">Memoria de trabajo usada</p><p class="mt-1"><span class="fichas font-mono text-[20px] text-navy">0</span> <span class="text-[12px] text-tenue">de ${miles(P.limite || 200000)} fichas</span></p>
            <div class="mt-2 h-2 overflow-hidden rounded-full bg-linea" role="progressbar" aria-label="Contexto usado" aria-valuemin="0" aria-valuemax="${P.limite || 200000}" aria-valuenow="0"><span class="barra block h-full w-0 rounded-full bg-brillo transition-all duration-700"></span></div>
            <p class="mt-2 text-[12px] leading-snug text-tenue">Cifras orientativas, no una medida real.</p></div>
        </div>
      </div>
      <div class="grid gap-3 border-t border-linea p-5 sm:grid-cols-2" aria-live="polite">
        <div class="rounded-xl bg-suave px-4 py-3 text-[15px] leading-relaxed"><p class="font-semibold text-navy">Qué está pasando</p><p class="que mt-1 text-tinta">${P.inicio || 'Avanza paso a paso y mira las cuatro cosas que cambian a la vez.'}</p></div>
        <div class="rounded-xl border border-brillo/40 bg-brillo/10 px-4 py-3 text-[15px] leading-relaxed"><p class="font-semibold text-brillo">Nivel experto</p><p class="experto mt-1 text-tinta">Cada paso tiene un truco que usa la gente con experiencia. Aparecerá aquí.</p></div>
      </div>
      <div class="flex flex-wrap items-center gap-3 px-5 pb-5"><button data-con-sig class="btn-pri min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold">Siguiente paso →</button>
        <button data-con-rep class="hidden min-h-[44px] rounded-full border border-linea px-5 py-2.5 text-sm font-medium text-tinta hover:border-navy">↺ Ver otra vez</button>
        <span class="cuenta ml-auto text-sm text-tenue">Paso 0 de ${P.pasos.length}</span></div>
    </figure>`;
  }
  function pasoConsola(fig, P, j) {
    fig.dataset.paso = j;
    const term = fig.querySelector('.terminal'), total = P.limite || 200000;
    fig.querySelectorAll('[data-con-nodo]').forEach((li) => li.classList.remove('text-navy', 'font-semibold', 'text-tinta'));
    fig.querySelectorAll('[data-con-nodo] .punto').forEach((p) => p.classList.remove('bg-brillo', 'border-brillo', 'text-sobre', 'border-ok', 'text-ok', 'v10-late'));
    const S = j >= 0 ? P.pasos[j] : null;
    // Nodos: los pasos anteriores quedan en verde, el actual en ámbar
    P.pasos.slice(0, Math.max(j, 0)).forEach((A) => { const p = fig.querySelector(`[data-con-nodo="${A.nodo}"] .punto`); p.classList.add('border-ok', 'text-ok'); fig.querySelector(`[data-con-nodo="${A.nodo}"]`).classList.add('text-tinta'); });
    if (S) { const li = fig.querySelector(`[data-con-nodo="${S.nodo}"]`); li.classList.add('text-navy', 'font-semibold'); li.querySelector('.punto').classList.remove('border-ok', 'text-ok'); li.querySelector('.punto').classList.add('bg-brillo', 'border-brillo', 'text-sobre', 'v10-late'); }
    // Terminal: las líneas se acumulan hasta el paso actual
    term.innerHTML = S ? P.pasos.slice(0, j + 1).flatMap((A, a) => A.lineas.map(([c, t]) => `<p class="${a === j ? 'v10-entra ' : ''}whitespace-pre-wrap break-words ${LINEA[c] || ''}">${esc(t)}</p>`)).join('') : '<p class="text-tenue">Pulsa «Siguiente paso» para empezar.</p>';
    term.scrollTop = term.scrollHeight;
    // Archivos: la última lista dada hasta este paso
    const lista = S ? (P.pasos.slice(0, j + 1).filter((A) => A.archivos).pop() || {}).archivos : null;
    fig.querySelector('.archivos').innerHTML = `<li>${esc(P.carpeta || 'mi-carpeta/')}</li>` + (lista && lista.length ? lista.map(([n, e]) => `<li class="flex flex-wrap items-center gap-2 pl-4 ${e === 'nuevo' ? 'text-ok' : e === 'cambiado' ? 'text-brillo' : ''}">${esc(n)}${e ? `<span class="rounded border border-current px-1 text-[11px]">${e}</span>` : ''}</li>`).join('') : '<li class="pl-4 text-tenue">(vacía)</li>');
    // Memoria usada, a escala real
    const f = S ? S.fichas : 0;
    fig.querySelector('.fichas').textContent = miles(f);
    fig.querySelector('.barra').style.width = Math.min(100, (f / total) * 100) + '%';
    fig.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', f);
    const vueltas = S ? 1 + P.pasos.slice(0, j + 1).filter((A) => A.vuelta).length : 0;
    const v = fig.querySelector('.vueltas'); v.textContent = `Vueltas del bucle: ${vueltas}`; v.classList.toggle('text-ojo', vueltas > 1);
    fig.querySelector('.que').textContent = S ? S.que : (P.inicio || 'Avanza paso a paso y mira las cuatro cosas que cambian a la vez.');
    fig.querySelector('.experto').textContent = S ? S.experto : 'Cada paso tiene un truco que usa la gente con experiencia. Aparecerá aquí.';
    fig.querySelector('.cuenta').textContent = `Paso ${j + 1} de ${P.pasos.length}`;
    const ultimo = j === P.pasos.length - 1;
    fig.querySelector('[data-con-sig]').classList.toggle('hidden', ultimo);
    fig.querySelector('[data-con-rep]').classList.toggle('hidden', !ultimo);
  }

  // Anatomía de un texto (URL, código, JSON…): cada trozo se ilumina y se explica
  function desglose(P, k) {
    return `${kicker('Anatomía')}${h2(P.titulo)}${P.intro ? parrafos(P.intro, 'lectura mt-3 text-[18px] leading-relaxed text-tinta') : ''}
    <figure class="mt-6 rounded-2xl border border-linea bg-white p-5" data-desglose="${k}" data-parte="-1">
      <p class="break-all font-mono text-[17px] leading-[2.2] text-navy">${P.partes.map(([f], i) => `<button data-parte-i="${i}" class="parte rounded-md px-1 py-0.5 transition ${TINTES[i % TINTES.length]} hover:ring-2 hover:ring-accion">${esc(f)}</button>`).join('')}</p>
      <ol class="partes-vistas mt-5 space-y-2" aria-live="polite"></ol>
      <button data-parte-sig class="btn-pri mt-4 rounded-full px-5 py-2.5 text-sm font-semibold">Ver la primera parte →</button>
    </figure>`;
  }
  function verParte(fig, P, i) {
    fig.dataset.parte = Math.max(+fig.dataset.parte, i);
    fig.querySelectorAll('.parte').forEach((b) => b.classList.toggle('ring-2', +b.dataset.parteI === i));
    fig.querySelectorAll('.parte').forEach((b) => b.classList.toggle('ring-accion', +b.dataset.parteI === i));
    const hasta = +fig.dataset.parte;
    fig.querySelector('.partes-vistas').innerHTML = P.partes.slice(0, hasta + 1).map(([f, nom, ex], j) => `<li class="${j === hasta ? 'v10-entra' : ''} flex gap-3 rounded-xl ${j === i ? 'bg-suave' : ''} px-3 py-2">
      <code class="shrink-0 rounded px-1.5 py-0.5 font-mono text-[13px] ${TINTES[j % TINTES.length]}">${esc(f)}</code><span class="text-[15px] leading-relaxed"><span class="font-semibold text-navy">${nom}.</span> ${ex}</span></li>`).join('');
    const b = fig.querySelector('[data-parte-sig]');
    if (hasta >= P.partes.length - 1) b.classList.add('hidden'); else b.textContent = 'Siguiente parte →';
  }

  // Captura real con marcas numeradas que se revelan una a una
  function captura(P, k) {
    const img = (window.CAPTURAS || {})[P.id]; const marcas = P.marcas || [];
    return `${kicker('Así se ve de verdad')}${h2(P.titulo)}
    <figure class="mt-6" data-captura="${k}" data-marca="${marcas.length ? -1 : 0}">
      ${img ? `<div class="relative overflow-hidden rounded-2xl border border-linea bg-white shadow-sm"><img src="${img.src}" alt="${esc(img.alt || P.titulo || '')}" class="block w-full" width="${img.ancho}" height="${img.alto}" loading="lazy">
        ${marcas.map(([x, y], i) => `<span data-m="${i}" aria-hidden="true" class="marca-cap print-color absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-acento text-[13px] font-semibold text-sobre shadow-lg ring-4 ring-brillo/50 transition-transform duration-300" style="left:${x}%;top:${y}%">${i + 1}</span>`).join('')}</div>`
        : '<div class="rounded-2xl border border-dashed border-linea px-5 py-10 text-center text-sm text-tenue">Captura en preparación</div>'}
      ${marcas.length ? `<ol class="marcas-lista mt-4 space-y-2">${marcas.map(([, , t], i) => `<li data-ml="${i}" class="hidden gap-3 text-[15px] leading-relaxed"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-acento text-xs font-semibold text-sobre">${i + 1}</span><span>${t}</span></li>`).join('')}</ol>
        <button data-marca-sig class="btn-pri mt-4 rounded-full px-5 py-2.5 text-sm font-semibold">Ver la primera marca →</button>` : ''}
      <figcaption class="mt-3 text-sm text-tenue">${P.pie || ''}${P.fuente ? ` · Fuente: <a href="${P.fuente.url}" target="_blank" rel="noopener" class="text-accion hover:underline">${P.fuente.nombre}</a>` : ''}</figcaption>
    </figure>`;
  }
  function verMarca(fig, total, i) {
    fig.dataset.marca = i;
    fig.querySelectorAll('.marca-cap').forEach((m) => { const n = +m.dataset.m; m.classList.toggle('scale-0', n > i); m.classList.toggle('scale-125', n === i); });
    fig.querySelectorAll('[data-ml]').forEach((li) => { const n = +li.dataset.ml; li.classList.toggle('hidden', n > i); li.classList.toggle('flex', n <= i); li.classList.toggle('font-medium', n === i); });
    const b = fig.querySelector('[data-marca-sig]'); if (i >= total - 1) b.classList.add('hidden'); else b.textContent = 'Siguiente marca →';
  }

  // Prompt profesional anotado: cada trozo se abre para ver por qué está y qué pasa sin él
  // Escalera (v11): con P.resultados = { b, p, e } (cada uno [título, texto]) el prompt se ve en tres niveles.
  // Cada pieza puede llevar un 4.º campo: 'b' (solo principiante), 'e' (lo que añade un experto); sin él, es del nivel profesional.
  // Profesional = piezas base; experto = base + 'e'; principiante = solo 'b'.
  const NIVELES = [['b', 'Principiante'], ['p', 'Profesional'], ['e', 'Experto']];
  const verPieza = (niv, n) => (n === 'b' ? niv === 'b' : n === 'p' ? !niv || niv === 'p' : niv !== 'b');
  const textoPrompt = (P, n = 'e') => P.piezas.filter((p) => verPieza(p[3], n)).map(([t]) => t).join('\n');
  function prompt(P, k) {
    const esc_ = !!P.resultados; let num = 0;
    return `${kicker(esc_ ? 'El mismo encargo, del nivel principiante al experto' : 'Prompt profesional, pieza a pieza')}${h2(P.titulo)}
    <p class="mt-2 flex flex-wrap items-center gap-2 text-sm"><span class="rounded-full bg-acento px-3 py-1 font-semibold text-sobre">${DONDE[P.donde] || 'Prompt'}</span><span class="text-tenue">${esc_ ? 'Cambia de nivel y mira qué piezas aparecen. Pulsa cada trozo para ver por qué está ahí.' : 'Pulsa cada trozo para ver por qué está ahí.'}</span></p>
    ${P.situacion ? `<p class="lectura mt-4 rounded-xl bg-suave px-5 py-4 text-[17px] leading-relaxed text-tinta"><span class="font-sans text-sm font-semibold text-navy">La situación ·</span> ${P.situacion}</p>` : ''}
    ${esc_ ? `<div role="group" aria-label="Nivel del prompt" class="mt-5 grid grid-cols-3 gap-1 rounded-2xl border border-linea bg-suave p-1" data-niveles>${NIVELES.map(([n, t]) =>
      `<button data-nivel="${n}" aria-pressed="${n === 'e'}" class="min-h-[44px] rounded-xl text-sm font-semibold text-tenue transition hover:text-navy aria-pressed:bg-white aria-pressed:text-navy aria-pressed:shadow">${t}</button>`).join('')}</div>
      <div data-resultado class="mt-3 rounded-xl border border-linea bg-white px-5 py-4" aria-live="polite"><p class="font-semibold text-navy">${P.resultados.e[0]}</p><p class="mt-1 text-[15px] leading-relaxed text-tinta/85">${P.resultados.e[1]}</p></div>` : ''}
    <div class="mt-5 overflow-hidden rounded-2xl border border-linea bg-white" data-prompt="${k}">
      ${P.piezas.map(([t, por, sin, niv], i) => `<div class="border-b border-linea last:border-0 ${esc_ && !verPieza(niv, 'e') ? 'hidden' : ''}" data-pieza-nivel="${niv || 'p'}">
        <button data-pieza-p="${i}" aria-expanded="false" class="group flex w-full gap-4 px-5 py-3.5 text-left hover:bg-suave/60">
          <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${niv === 'e' ? 'bg-brillo text-sobre' : niv === 'b' ? 'bg-ojo/20 text-navy' : 'bg-brillo/30 text-navy'} text-xs font-semibold">${niv === 'b' ? '·' : ++num}</span>
          <span class="min-w-0 flex-1 whitespace-pre-wrap font-mono text-[13.5px] leading-relaxed text-tinta">${esc(t)}</span>
          <span class="shrink-0 text-tenue transition group-aria-expanded:rotate-90" aria-hidden="true">›</span></button>
        <div class="explica-p hidden space-y-2 bg-suave/60 px-5 pb-4 pl-[60px] text-[15px] leading-relaxed">
          <p><span class="font-semibold text-ok">${niv === 'b' ? 'Qué falta:' : 'Por qué está:'}</span> ${por}</p>${sin ? `<p><span class="font-semibold text-ojo">Si lo quitas:</span> ${sin}</p>` : ''}${niv === 'e' ? '<p class="text-[13px] font-semibold text-brillo">Lo añade un experto</p>' : ''}</div></div>`).join('')}
    </div>
    <div class="mt-3 flex flex-wrap gap-3"><button data-prompt-todo class="rounded-full border border-linea px-4 py-2 text-sm font-medium text-tinta hover:border-navy">Explicar todos los trozos</button>
      <button data-copiar-prompt class="rounded-full border border-acento px-4 py-2 text-sm font-semibold text-acento hover:bg-acento hover:text-sobre">${esc_ ? 'Copiar el prompt de este nivel' : 'Copiar el prompt completo'}</button></div>
    ${(P.descartado || []).length || (P.verifica || []).length ? `<div class="mt-6 grid gap-4 sm:grid-cols-2">
      ${(P.descartado || []).length ? `<div class="rounded-2xl border border-linea bg-white p-5"><p class="font-semibold text-navy">Lo que descarté</p><ul class="mt-2 space-y-2 text-[15px] leading-relaxed">${P.descartado.map(([a, b]) => `<li><span class="font-medium text-navy">${a}:</span> <span class="text-tinta/80">${b}</span></li>`).join('')}</ul></div>` : ''}
      ${(P.verifica || []).length ? `<div class="rounded-2xl border border-linea bg-white p-5"><p class="font-semibold text-navy">Cómo compruebo el resultado</p><ul class="mt-2 space-y-2 text-[15px] leading-relaxed">${P.verifica.map((v) => `<li class="flex gap-2"><span class="text-ok">✓</span><span>${v}</span></li>`).join('')}</ul></div>` : ''}</div>` : ''}`;
  }

  // Así lo hacen los profesionales: caso real con su fuente
  const profesional = (P) => `${kicker('Así lo hacen los profesionales')}${h2(P.titulo)}
    <div class="mt-5 rounded-2xl border border-linea bg-white p-6">
      <div class="flex flex-wrap items-center gap-2">${insignia(P.fuente && P.fuente.oficial)}${P.fuente ? `<a href="${P.fuente.url}" target="_blank" rel="noopener" class="text-sm font-medium text-accion hover:underline">${P.fuente.nombre} ↗</a>` : ''}</div>
      <div class="mt-4 space-y-3">${parrafos(P.texto, 'lectura text-[18px] leading-relaxed text-tinta')}</div>
      ${(P.aprende || []).length ? `<div class="mt-5 rounded-xl bg-suave px-5 py-4"><p class="font-semibold text-navy">Qué te llevas</p><ul class="mt-2 space-y-1.5 text-[15px] leading-relaxed">${P.aprende.map((a) => `<li class="flex gap-2"><span class="text-accion">→</span><span>${a}</span></li>`).join('')}</ul></div>` : ''}
    </div>`;

  // Paso de taller (v11): pasos que se marcan al hacerlos (se guardan como práctica), cada uno con dos capas que se abren:
  // «Qué está pasando» (entender) y «Nivel experto» (hacerlo como un profesional). Debajo, «Si te sale esto, haz esto» y una rúbrica.
  // Campos: titulo, intro, pasos [{ hacer, detalle, que, experto }], problemas [[síntoma, remedio]], rubrica [[criterio, insuficiente, competente, experto]]
  const claveTaller = (k, i) => `taller-${String(k).split(':').slice(1).join('-')}-${i}`;
  function taller(P, k) {
    const id = L_ACTUAL ? L_ACTUAL.id : '';
    return `${kicker('Hazlo tú · paso a paso')}${h2(P.titulo)}${P.intro ? `<div class="mt-3 space-y-3">${parrafos(P.intro, 'lectura text-[18px] leading-relaxed text-tinta')}</div>` : ''}
    <ol class="mt-6 space-y-3" data-taller="${k}">${(P.pasos || []).map((S, i) => `<li class="rounded-2xl border border-linea bg-white p-4 transition has-[:checked]:border-ok/50">
      <div class="flex items-start gap-3">
        <label class="flex min-h-[44px] flex-1 cursor-pointer items-start gap-3"><input type="checkbox" data-taller-paso="${claveTaller(k, i)}" ${E().practicaHecha(id, claveTaller(k, i)) ? 'checked' : ''} class="mt-1 h-5 w-5 shrink-0 accent-[rgb(var(--ok))]">
          <span><span class="block font-semibold leading-snug text-navy">${S.hacer}</span>${S.detalle ? `<span class="mt-1 block text-[15px] leading-relaxed text-tinta/80">${S.detalle}</span>` : ''}</span></label>
        ${S.que || S.experto ? '<button data-capas aria-expanded="false" class="min-h-[44px] shrink-0 rounded-full border border-linea px-3.5 text-[13px] font-semibold text-tenue transition hover:border-navy hover:text-navy aria-expanded:border-brillo aria-expanded:text-brillo">Ver por qué</button>' : ''}
      </div>
      ${S.que || S.experto ? `<div class="capas mt-3 hidden gap-3 sm:grid-cols-2">
        ${S.que ? `<div class="rounded-xl bg-suave px-4 py-3 text-[15px] leading-relaxed"><p class="font-semibold text-navy">Qué está pasando</p><p class="mt-1 text-tinta">${S.que}</p></div>` : ''}
        ${S.experto ? `<div class="rounded-xl border border-brillo/40 bg-brillo/10 px-4 py-3 text-[15px] leading-relaxed"><p class="font-semibold text-brillo">Nivel experto</p><p class="mt-1 text-tinta">${S.experto}</p></div>` : ''}</div>` : ''}
    </li>`).join('')}</ol>
    ${(P.problemas || []).length ? `<div class="mt-7"><p class="font-semibold text-navy">Si te sale esto, haz esto</p><div class="mt-3 space-y-2">${P.problemas.map(([s, r]) =>
      `<div class="grid gap-1.5 rounded-xl border border-linea bg-white px-4 py-3 text-[15px] leading-relaxed sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-4"><p class="font-medium text-ojo">${s}</p><p class="text-tinta">${r}</p></div>`).join('')}</div></div>` : ''}
    ${(P.rubrica || []).length ? `<div class="mt-7"><p class="font-semibold text-navy">Puntúa tu resultado como lo haría un cliente</p><div class="mt-3 overflow-x-auto rounded-2xl border border-linea bg-white"><table class="w-full text-left text-[14.5px]"><thead class="bg-suave text-navy"><tr><th class="px-4 py-3">Criterio</th><th class="px-4 py-3">Insuficiente</th><th class="px-4 py-3">Competente</th><th class="px-4 py-3">Experto</th></tr></thead>
      <tbody>${P.rubrica.map((f) => `<tr class="border-t border-linea">${f.map((c, j) => `<td class="px-4 py-3 align-top leading-relaxed ${j ? 'text-tinta/85' : 'font-medium text-navy'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="mt-2 text-sm text-tenue">Tu nivel es el de tu criterio más bajo: un cliente juzga por lo más flojo.</p></div>` : ''}`;
  }

  // Caso real (v11): una web, un repositorio, un vídeo o una empresa reales para aprender mirando, con su fuente.
  // Campos: titulo, clase ('web' | 'repositorio' | 'video' | 'empresa'), fuente { nombre, url, oficial }, contexto, mira [], aprende [], pruebalo
  const CLASE = { web: 'Web real', repositorio: 'Repositorio abierto', video: 'Vídeo', empresa: 'Caso de empresa' };
  const caso = (P) => { const F = P.fuente || {};
    return `${kicker('Caso real · aprende mirando')}${h2(P.titulo)}
    <div class="mt-5 rounded-2xl border border-linea bg-white p-6">
      <div class="flex flex-wrap items-center gap-2">${insignia(F.oficial)}<span class="rounded-full border border-linea px-2.5 py-0.5 text-xs font-semibold text-tinta">${CLASE[P.clase] || 'Caso real'}</span>
        ${F.url ? `<a href="${F.url}" target="_blank" rel="noopener" class="text-sm font-medium text-accion hover:underline">${F.nombre || F.url} ↗</a>` : ''}</div>
      ${P.contexto ? `<div class="mt-4 space-y-3">${parrafos(P.contexto, 'lectura text-[18px] leading-relaxed text-tinta')}</div>` : ''}
      ${(P.mira || []).length ? `<div class="mt-5"><p class="font-semibold text-navy">Qué mirar</p><ol class="mt-2 space-y-2">${P.mira.map((m, i) =>
        `<li class="flex gap-3 text-[15px] leading-relaxed"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-suave text-xs font-semibold text-navy">${i + 1}</span><span>${m}</span></li>`).join('')}</ol></div>` : ''}
      ${(P.aprende || []).length ? `<div class="mt-5 rounded-xl bg-suave px-5 py-4"><p class="font-semibold text-navy">Qué te llevas</p><ul class="mt-2 space-y-1.5 text-[15px] leading-relaxed">${P.aprende.map((a) => `<li class="flex gap-2"><span class="text-accion">›</span><span>${a}</span></li>`).join('')}</ul></div>` : ''}
      ${P.pruebalo ? `<p class="mt-5 rounded-xl border border-brillo/40 bg-brillo/10 px-5 py-4 text-[15px] leading-relaxed text-tinta"><span class="font-semibold text-brillo">Pruébalo:</span> ${P.pruebalo}</p>` : ''}
    </div>`; };

  // Vídeo de YouTube en su recuadro (2026-12-11): reproductor incrustado sin cookies, «por qué este vídeo» debajo
  // y, al lado, la lista de vídeos del tema (este + los de «Para profundizar»); pulsar uno lo cambia en el mismo reproductor.
  // Campos: youtube (id), titulo, canal, minutos, idioma ('es'/'en'), oficial, porque (qué mirar), desde (segundos, opcional)
  const urlYT = (V) => `https://www.youtube.com/watch?v=${V.youtube}${V.desde ? `&t=${V.desde}s` : ''}`;
  const embedYT = (id, desde, auto) => `https://www.youtube-nocookie.com/embed/${id}?rel=0&start=${desde || 0}${auto ? '&autoplay=1' : ''}`;
  let L_ACTUAL = null; // el tema que se está pintando (lo fija render)
  const hms = (seg) => { const h = Math.floor(seg / 3600), m = Math.floor(seg / 60) % 60, s = seg % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  function video(V, k) {
    const otros = ((L_ACTUAL && L_ACTUAL.profundizar) || []).filter((R) => R.youtube && R.youtube !== V.youtube);
    const lista = [Object.assign({ principal: true }, V), ...otros];
    const item = (R, i) => `<li><button data-yt-lista="${R.youtube}" data-desde="${R.desde || 0}" data-url="${esc(urlYT(R))}" aria-pressed="${i === 0}" class="yt-item grid w-full grid-cols-[104px_1fr] gap-3 rounded-xl border border-linea bg-white p-2 text-left text-[12.5px] leading-snug text-tenue hover:border-navy">
        <img src="https://i.ytimg.com/vi/${R.youtube}/mqdefault.jpg" alt="" loading="lazy" class="aspect-video w-[104px] rounded-md object-cover">
        <span><span class="block text-[13px] font-semibold text-navy">${R.titulo}</span>${R.canal || (R.oficial ? 'Fuente oficial' : '')}${R.idioma ? ` · ${R.idioma === 'en' ? 'inglés' : 'castellano'}` : ''}
        <span class="mt-0.5 block text-brillo">${R.principal ? (R.desde ? `Desde ${hms(R.desde)} · el principal` : 'El principal') : (R.oficial ? 'Oficial · para profundizar' : 'Para profundizar')}</span></span></button></li>`;
    return `${kicker('Míralo en vídeo')}${h2(V.titulo)}
    <figure class="mt-5 grid overflow-hidden rounded-2xl border border-linea bg-fondo lg:grid-cols-[minmax(0,1fr)_300px]" data-video="${k}">
      <div class="min-w-0">
        <div class="relative aspect-video bg-black"><iframe data-yt-player src="${embedYT(V.youtube, V.desde)}" title="${esc(V.titulo)}" loading="lazy" class="absolute inset-0 h-full w-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        ${V.porque ? `<p class="border-t border-linea px-5 py-4 text-[15px] leading-relaxed text-tinta"><span class="font-semibold text-navy">Por qué este vídeo.</span> ${V.porque}</p>` : ''}
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 pb-4 text-[13px] text-tenue ${V.porque ? '' : 'pt-4'}">${insignia(V.oficial)}<span>${V.canal || ''}</span>${V.minutos ? `<span>· ${V.minutos} min</span>` : ''}${V.idioma ? `<span>· ${V.idioma === 'en' ? 'en inglés (activa los subtítulos en español)' : 'en castellano'}</span>` : ''}</p>
      </div>
      <aside class="flex flex-col gap-3 border-t border-linea p-4 lg:border-l lg:border-t-0 no-imprimir">
        <p class="text-[13.5px] font-semibold text-navy">Vídeos de este tema</p>
        <ul class="grid gap-2">${lista.map(item).join('')}</ul>
        <a data-yt-abrir href="${urlYT(V)}" target="_blank" rel="noopener" class="mt-auto text-[13.5px] font-medium text-accion hover:underline">Abrir en YouTube ↗</a>
      </aside>
    </figure>`;
  }
  function pantallaHtml(P, k) {
    if (P.tipo === 'video') return video(P, k);
    if (P.tipo === 'idea') return `${kicker('La idea')}${h2(P.titulo)}<div class="mt-4 max-w-[680px] space-y-4">${parrafos(P.texto)}</div>${visual(P.visual)}`;
    if (P.tipo === 'animacion') return animacion(P, k);
    if (P.tipo === 'oficina') return oficina(P, k);
    if (P.tipo === 'desglose') return desglose(P, k);
    if (P.tipo === 'captura') return captura(P, k);
    if (P.tipo === 'prompt') return prompt(P, k);
    if (P.tipo === 'profesional') return profesional(P);
    if (P.tipo === 'taller') return taller(P, k);
    if (P.tipo === 'consola') return consola(P, k);
    if (P.tipo === 'caso') return caso(P);
    if (P.tipo === 'pregunta') return `${kicker('Compruébalo · responde para seguir')}<div class="mt-3">${I().pintar(P.pieza, k)}</div>`;
    return '';
  }

  // ---------- Etapas ----------
  function portada(L) {
    const Po = L.portada || {};
    const revisar = E().porRevisar && E().porRevisar(L.id);
    return `<section class="v10-entra">
      ${revisar ? '<p class="mb-6 rounded-xl border border-ojo/40 bg-ojo/10 px-5 py-3 text-[15px] text-tinta"><span class="font-semibold">Por revisar.</span> Completaste la versión anterior de este tema. Lo hemos rehecho: tu historial se guarda, pero vuelve a tu plan hasta que superes el test nuevo.</p>' : ''}
      <h1 class="text-[44px] font-semibold leading-[1.08] text-navy sm:text-[52px]">${L.titulo}</h1>
      <p class="lectura mt-4 max-w-[680px] text-[21px] leading-relaxed text-tinta/80">${L.subtitulo || ''}</p>
      <ul class="mt-6 flex flex-wrap gap-2 text-sm">${(v11(L)
        ? ['5 movimientos: míralo, entiéndelo, hazlo, compruébalo y llévalo a tu empresa', `unos ${L.minutos} min`, `Test de ${(L.test || []).length} preguntas · aprobado ${APROBADO} %`, 'Taller práctico con capa experta']
        : [`${L.lecciones.length} lecciones`, `unos ${L.minutos} min`, `Test de ${(L.test || []).length} preguntas · aprobado ${APROBADO} %`, 'Práctica con Claude', 'Recursos para profundizar']).map((t) => `<li class="rounded-full border border-linea bg-white px-3.5 py-1.5 text-tinta">${t}</li>`).join('')}</ul>
      <div class="mt-9 grid gap-5 lg:grid-cols-5">
        <div class="rounded-2xl border border-linea bg-white p-6 lg:col-span-3"><p class="font-semibold text-navy">Al terminar podrás</p>
          <ul class="mt-3 space-y-2.5">${(Po.podras || []).map((t, i) => `<li class="v10-entra flex gap-3 text-[16px] leading-relaxed" style="animation-delay:${0.2 + i * 0.1}s"><span class="mt-0.5 text-accion">›</span><span>${t}</span></li>`).join('')}</ul></div>
        <div class="banda degradado rounded-2xl p-6 text-white lg:col-span-2"><p class="text-sm font-semibold text-white/70">Por qué importa en una empresa</p><p class="lectura mt-2 text-[18px] leading-relaxed">${Po.porque || ''}</p></div>
      </div>
      ${(Po.requisitos || []).length ? `<p class="mt-6 text-[15px] text-tenue"><span class="font-semibold text-navy">Antes de empezar:</span> ${Po.requisitos.join(' · ')}</p>` : ''}
      ${Po.proyecto ? `<p class="mt-2 text-[15px] text-tenue"><span class="font-semibold text-navy">Para tu proyecto:</span> ${Po.proyecto}</p>` : ''}
      <p class="no-imprimir mt-6"><a href="#/subrayar/${L.id}" class="inline-flex items-center gap-2 rounded-full border border-linea px-4 py-2 text-sm font-medium text-tinta hover:border-navy">↓ Descargar el tema para subrayar (PDF)</a></p>
    </section>`;
  }

  function leccion(L, e, pos) {
    const lc = L.lecciones.find((x) => x.id === e); const P = lc.pantallas[pos]; const n = lc.pantallas.length;
    return `<section>
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-tenue"><span class="font-semibold text-navy">${lc.titulo}</span> · ${lc.minutos} min</p>
        <div class="flex items-center gap-1.5" aria-label="Pantalla ${pos + 1} de ${n}">${lc.pantallas.map((Q, i) => `<span class="h-1.5 rounded-full transition-all ${i < pos ? 'w-4 bg-acento' : i === pos ? 'w-8 bg-brillo' : 'w-4 bg-linea'}" title="${Q.tipo}"></span>`).join('')}<span class="ml-2 text-xs text-tenue">${pos + 1}/${n}</span></div>
      </div>
      <div class="v10-entra rounded-[22px] border border-linea bg-white/90 p-6 shadow-[0_30px_70px_-45px_rgba(20,27,42,.5)] backdrop-blur sm:p-10" data-pantalla="${pos}">${pantallaHtml(P, `${L.id}:${e}:${pos}`)}</div>
    </section>`;
  }

  function test(L, pos) {
    const T = L.test || []; const res = resultados[L.id] || (resultados[L.id] = {});
    if (pos >= T.length) return resultadoTest(L, res);
    return `<section>
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3"><p class="text-sm"><span class="font-semibold text-navy">Test del tema · demuestra que lo sabes</span> <span class="text-tenue">· aprobado con ${APROBADO} %</span></p>
        <p class="text-sm text-tenue">Pregunta ${pos + 1} de ${T.length}</p></div>
      <div class="mb-5 h-1.5 overflow-hidden rounded-full bg-linea"><div class="h-full rounded-full bg-acento transition-all duration-500" style="width:${(pos / T.length) * 100}%"></div></div>
      <div class="v10-entra rounded-[22px] border border-linea bg-white/90 p-6 shadow-[0_30px_70px_-45px_rgba(20,27,42,.5)] sm:p-10">${I().pintar(T[pos], `${L.id}:test:${pos}`)}</div>
    </section>`;
  }
  function resultadoTest(L, res) {
    const T = L.test; const aciertos = T.filter((_, i) => res[`${L.id}:test:${i}`]).length; const pct = Math.round((aciertos / T.length) * 100); const ok = pct >= APROBADO;
    const off = 327 * (1 - pct / 100);
    return `<section class="v10-entra rounded-[22px] border border-linea bg-white/90 p-8 sm:p-10">
      <div class="flex flex-wrap items-center gap-10">
        <div class="relative grid h-[180px] w-[180px] shrink-0 place-items-center">
          ${ok ? `<span aria-hidden="true" class="v10-onda absolute inset-5 rounded-full border-2 border-brillo"></span>${Array.from({ length: 10 }, (_, i) => `<span aria-hidden="true" class="absolute left-[86px] top-[86px] h-2 w-2" style="transform:rotate(${i * 36}deg)"><span class="v10-chispa block h-2 w-2 rounded-full ${i % 2 ? 'bg-brillo' : 'bg-ok'}"></span></span>`).join('')}` : ''}
          <svg role="img" aria-label="Has acertado ${aciertos} de ${T.length}" width="160" height="160" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgb(var(--linea))" stroke-width="8"/><circle class="v10-anillo" cx="60" cy="60" r="52" fill="none" stroke="rgb(var(${ok ? '--ok' : '--ojo'}))" stroke-width="8" stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="${off}" transform="rotate(-90 60 60)"/></svg>
          <div class="absolute text-center"><p class="text-4xl font-semibold text-navy">${aciertos}/${T.length}</p><p class="text-sm text-tenue">${pct} %</p></div>
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold ${ok ? 'text-ok' : 'text-ojo'}">${ok ? '✓ Tema superado' : 'Aún no: necesitas un ' + APROBADO + ' %'}</p>
          <h2 class="mt-1 text-3xl font-semibold text-navy">${ok ? 'Lo sabes explicar y aplicar' : 'Repasa y vuelve a intentarlo'}</h2>
          <p class="lectura mt-3 text-[18px] leading-relaxed text-tinta">${ok ? 'El glosario y las preguntas de repaso de este tema pasan a tus Tarjetas, que vuelven a los 2, 7 y 21 días para que no se olviden.' : 'Revisa las lecciones donde fallaste (las respuestas explican cada opción) y repite el test cuando quieras: las preguntas son las mismas, lo que cuenta es entender el porqué.'}</p>
          <div class="mt-5 flex flex-wrap gap-3"><button data-repetir-test class="rounded-full border border-linea px-5 py-2.5 text-sm font-medium text-tinta hover:border-navy">↺ Repetir el test</button>
            ${ok ? (() => { const Es = etapas(L), sig = Es[Es.findIndex(([e]) => e === 'test') + 1];
              return `<a href="#/leccion/${L.id}/${sig[0]}" data-tras-test class="btn-pri rounded-full px-5 py-2.5 text-sm font-semibold">Siguiente: ${sig[3] || sig[1]} →</a>`; })() : ''}</div>
        </div>
      </div>
    </section>`;
  }

  function practica(L) {
    const H = L.hazlo || {};
    return `<section class="v10-entra space-y-6">
      <div><p class="text-sm font-semibold text-accion">Hazlo tú con Claude · ${H.minutos || 15} min · ${DONDE[H.donde] || 'En el chat'}</p><h2 class="mt-1 text-3xl font-semibold text-navy">${H.titulo || ''}</h2>
        <div class="mt-3 space-y-3">${parrafos(H.enunciado || '', 'lectura text-[18px] leading-relaxed text-tinta')}</div></div>
      ${H.prompt ? `<div class="rounded-2xl border border-linea bg-white p-5"><div class="flex items-center justify-between gap-3"><p class="font-semibold text-navy">El prompt para empezar</p><button data-copiar="${esc(H.prompt)}" class="rounded-full border border-acento px-4 py-1.5 text-sm font-semibold text-acento hover:bg-acento hover:text-sobre">Copiar</button></div>
        <pre class="mt-3 whitespace-pre-wrap rounded-xl bg-suave px-4 py-3 font-mono text-[13.5px] leading-relaxed text-tinta">${esc(H.prompt)}</pre></div>` : ''}
      ${(H.debeSalir || []).length ? `<div class="rounded-2xl border border-linea bg-white p-5"><p class="font-semibold text-navy">Debe salir (márcalo al comprobarlo)</p><ul class="mt-3 space-y-2">${H.debeSalir.map((d, i) => `<li><label class="flex cursor-pointer gap-3 text-[15px] leading-relaxed"><input type="checkbox" data-check="${i}" ${E().practicaHecha(L.id, 'v10-' + i) ? 'checked' : ''} class="mt-1 h-4 w-4 accent-[rgb(var(--ok))]"><span>${d}</span></label></li>`).join('')}</ul></div>` : ''}
      ${(H.rubrica || []).length ? `<div class="overflow-x-auto rounded-2xl border border-linea bg-white"><table class="w-full text-left text-[14.5px]"><thead class="bg-suave text-navy"><tr><th class="px-4 py-3">Criterio</th><th class="px-4 py-3">Insuficiente</th><th class="px-4 py-3">Competente</th><th class="px-4 py-3">Experto</th></tr></thead>
        <tbody>${H.rubrica.map((f) => `<tr class="border-t border-linea">${f.map((c, j) => `<td class="px-4 py-3 align-top leading-relaxed ${j ? 'text-tinta/85' : 'font-medium text-navy'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    </section>`;
  }

  function cierre(L) {
    return `<section class="v10-entra space-y-8">
      <div><p class="text-sm font-semibold text-accion">${v11(L) ? 'Para ir más allá' : 'Para profundizar'}</p><h2 class="mt-1 text-3xl font-semibold text-navy">${v11(L) ? 'Casos y documentación para seguir aprendiendo' : 'Documentación seleccionada'}</h2>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">${(L.profundizar || []).map((R) => `<a href="${R.url || urlYT(R)}" target="_blank" rel="noopener" class="eleva block rounded-2xl border border-linea bg-white p-5 hover:border-navy">
          <div class="flex items-center justify-between gap-2">${insignia(R.oficial)}<span class="text-xs text-tenue">${R.minutos ? R.minutos + ' min' : ''}</span></div>
          ${R.youtube ? `<img src="https://i.ytimg.com/vi/${R.youtube}/mqdefault.jpg" alt="" loading="lazy" class="mt-3 aspect-video w-full rounded-lg object-cover">` : ''}<p class="mt-3 font-semibold text-navy">${R.youtube ? '▶ ' : ''}${R.titulo} <span aria-hidden="true">↗</span></p><p class="mt-1.5 text-[14.5px] leading-relaxed text-tinta/80"><span class="font-medium">Qué buscar:</span> ${R.busca || ''}</p></a>`).join('')}</div></div>
      ${(L.glosario || []).length ? `<div><h3 class="text-xl font-semibold text-navy">Tu vocabulario de este tema</h3><dl class="mt-4 grid gap-3 sm:grid-cols-2">${L.glosario.map(([t, d]) => `<div class="rounded-xl border border-linea bg-white px-4 py-3"><dt class="font-semibold text-navy">${t}</dt><dd class="mt-1 text-[14.5px] leading-relaxed text-tinta/85">${d}</dd></div>`).join('')}</dl></div>` : ''}
      ${(L.repaso || []).length ? `<div><h3 class="text-xl font-semibold text-navy">Repaso rápido</h3><div class="mt-4 space-y-2">${L.repaso.map(([p, r]) => `<details class="rounded-xl border border-linea bg-white px-4 py-3"><summary class="cursor-pointer font-medium text-navy">${p}</summary><p class="mt-2 text-[15px] leading-relaxed text-tinta">${r}</p></details>`).join('')}</div></div>` : ''}
      ${(L.fuentes || []).length ? `<details class="text-sm text-tenue"><summary class="cursor-pointer">Fuentes verificadas</summary><ul class="mt-2 list-disc space-y-1 pl-5">${L.fuentes.map((f) => `<li>${f}</li>`).join('')}</ul></details>` : ''}
    </section>`;
  }

  // ---------- Página del tema ----------
  function render(L, raiz, etapa) {
    L_ACTUAL = L;
    const Es = etapas(L); const ids = Es.map(([e]) => e);
    const actual = ids.includes(etapa) ? etapa : 'portada';
    const idx = ids.indexOf(actual);
    const esLeccion = L.lecciones.some((l) => l.id === actual);
    const lc = esLeccion && L.lecciones.find((l) => l.id === actual);
    let pos = (esLeccion || actual === 'test') ? leerPos(L, actual) : 0;
    if (esLeccion) pos = Math.min(pos, lc.pantallas.length - 1);
    if (actual === 'test') { pos = Math.min(pos, L.test.length); if (pos === 0) resultados[L.id] = {}; }
    const M = window.C.modulo(L.modulo);
    const B = (window.BLOQUES || []).find((b) => b.modulos.includes(L.modulo));
    const cuerpo = actual === 'portada' ? portada(L) : esLeccion ? leccion(L, actual, pos) : actual === 'test' ? test(L, pos) : actual === 'practica' ? practica(L) : cierre(L);
    const P = esLeccion ? lc.pantallas[pos] : null;
    const necesitaRespuesta = (P && P.tipo === 'pregunta') || (actual === 'test' && pos < L.test.length);
    const ultima = esLeccion && pos === lc.pantallas.length - 1;
    const sig = Es[idx + 1];
    // Palabras del glosario que ya han salido en las lecciones terminadas o en la actual
    const vistoTxt = L.lecciones.filter((l) => hecha(L, l.id) || l.id === actual).map((l) => JSON.stringify(l.pantallas)).join(' ').toLowerCase();
    const aprendidas = (L.glosario || []).filter(([t]) => vistoTxt.includes(String(t).toLowerCase().replace(/\s*\(.*\)$/, '')));

    raiz.innerHTML = `
    <div class="flex gap-10">
      <main class="min-w-0 max-w-3xl flex-1">
        <header class="mb-7">
          <p class="text-sm font-medium text-tenue">${ruta(L)} <span aria-hidden="true">›</span> <span class="text-navy">Tema ${L.etiqueta || window.C.etiqueta(L)}${actual === 'portada' ? '' : ` · ${L.titulo}`}</span></p>
          <nav aria-label="Etapas del tema" class="no-imprimir mt-5 grid gap-1.5" style="grid-template-columns:repeat(${Es.length},minmax(0,1fr))">${Es.map(([e, t, , largo], i) => {
            const h = hecha(L, e) || (e === 'portada' && idx > 0); const act = e === actual;
            return `<a href="#/leccion/${L.id}/${e}" title="${largo || t}" ${act ? 'aria-current="step"' : ''} class="group block"><span class="block h-1.5 overflow-hidden rounded-full bg-linea"><span class="block h-full rounded-full ${h ? 'w-full bg-acento' : act ? 'w-1/2 bg-brillo v10-crece' : 'w-0'}"></span></span>
              <span class="mt-1.5 block truncate text-[12px] ${act ? 'font-semibold text-navy' : h ? 'text-tinta' : 'text-tenue'} group-hover:text-navy">${h ? '✓ ' : ''}${t}</span></a>`; }).join('')}</nav>
        </header>
        <div id="pantalla-v10">${cuerpo}</div>
        <footer class="no-imprimir mt-8 flex flex-wrap items-center justify-between gap-4">
          ${(esLeccion && pos > 0) ? '<button data-atras class="rounded-full px-4 py-2.5 text-sm font-medium text-tenue hover:text-navy">← Anterior</button>' : idx > 0 ? `<a href="#/leccion/${L.id}/${Es[idx - 1][0]}" class="rounded-full px-4 py-2.5 text-sm font-medium text-tenue hover:text-navy">← ${Es[idx - 1][1]}</a>` : '<span></span>'}
          ${actual === 'portada' ? `<a href="#/leccion/${L.id}/${Es[1][0]}" class="btn-pri rounded-full px-7 py-3.5 text-base font-semibold">Empezar la lección 1 <span class="flecha" aria-hidden="true">→</span></a>`
            : esLeccion ? `<button data-seguir ${necesitaRespuesta ? 'disabled' : ''} class="btn-pri rounded-full px-7 py-3.5 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-40">${ultima ? `Terminar la lección → ${sig[1]}` : 'Continuar →'}</button>`
            : actual === 'test' && pos < L.test.length ? `<button data-seguir disabled class="btn-pri rounded-full px-7 py-3.5 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-40">${pos === L.test.length - 1 ? 'Ver mi resultado →' : 'Siguiente pregunta →'}</button>`
            : actual === 'practica' ? `<button data-practica-hecha class="btn-pri rounded-full px-7 py-3.5 text-base font-semibold">${hecha(L, 'practica') ? '✓ Práctica hecha · ir a Profundizar' : 'He hecho la práctica →'}</button>`
            : actual === 'cierre' ? `<a href="#/modulo/${L.modulo}" class="btn-pri rounded-full px-7 py-3.5 text-base font-semibold">Volver al bloque →</a>` : ''}
        </footer>
      </main>
      <aside class="no-imprimir hidden w-72 shrink-0 xl:block">
        <div class="sticky top-24 space-y-4">
          <div class="rounded-2xl border border-linea bg-white/80 p-5 backdrop-blur">
            <p class="text-xs text-tenue">Tema ${L.etiqueta || ''} · unos ${L.minutos} min</p>
            <ol class="mt-3 space-y-0.5">${Es.map(([e, t, , largo], i) => { const h = hecha(L, e) || (e === 'portada' && idx > 0); const act = e === actual;
              return `<li><a href="#/leccion/${L.id}/${e}" class="flex items-start gap-3 rounded-lg px-2 py-2 text-[14px] leading-snug ${act ? 'bg-suave font-medium text-navy' : h ? 'text-tinta' : 'text-tenue'} hover:bg-suave">
                <span class="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] ${h ? 'border-ok bg-ok text-white' : act ? 'border-navy' : 'border-linea'}">${h ? '✓' : ''}</span><span>${largo || t}</span></a></li>`; }).join('')}</ol>
          </div>
          <div class="rounded-2xl border border-linea bg-white/80 p-5 backdrop-blur">
            <p class="font-semibold text-navy">Tu vocabulario crece</p><p class="text-xs text-tenue">${aprendidas.length} de ${(L.glosario || []).length} palabras de este tema</p>
            <div class="mt-3 flex flex-wrap gap-1.5">${aprendidas.map(([t], i) => `<span class="rounded-full bg-suave px-2.5 py-1 text-[13px] text-tinta">${t}</span>`).join('')}</div>
          </div>
        </div>
      </aside>
    </div>`;
    activar(L, raiz, actual, pos, { esLeccion, lc, ultima, sig });
  }

  function activar(L, raiz, actual, pos, { esLeccion, lc, ultima, sig }) {
    I().activar(raiz);
    const ir = (e) => { location.hash = `#/leccion/${L.id}/${e}`; };
    const repintar = () => { render(L, raiz, actual); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    const seguir = raiz.querySelector('[data-seguir]');
    // Una pregunta corregida desbloquea el botón (en el test, además se anota el acierto)
    raiz.onpieza && raiz.removeEventListener('pieza-corregida', raiz.onpieza);
    raiz.onpieza = (ev) => {
      if (actual === 'test' && !(ev.detail.k in (resultados[L.id] || {}))) (resultados[L.id] = resultados[L.id] || {})[ev.detail.k] = ev.detail.ok;
      if (seguir) seguir.disabled = false;
    };
    raiz.addEventListener('pieza-corregida', raiz.onpieza);

    if (seguir) seguir.onclick = () => {
      if (esLeccion && !ultima) { fijarPos(L, actual, pos + 1); return repintar(); }
      if (esLeccion && ultima) { E().marcarSesion(L.id, actual, lc.minutos); fijarPos(L, actual, 0); completar(L); return ir(sig[0]); }
      if (actual === 'test') {
        fijarPos(L, 'test', pos + 1);
        if (pos + 1 >= L.test.length) {
          const res = resultados[L.id] || {}; const ac = L.test.filter((_, i) => res[`${L.id}:test:${i}`]).length; const pct = Math.round((ac / L.test.length) * 100);
          E().guardarPrueba(`tema-${L.id}`, pct);
          if (pct >= APROBADO) { E().marcarSesion(L.id, 'test', 15); completar(L); }
        }
        return repintar();
      }
    };
    const atras = raiz.querySelector('[data-atras]'); if (atras) atras.onclick = () => { fijarPos(L, actual, pos - 1); repintar(); };
    const rep = raiz.querySelector('[data-repetir-test]'); if (rep) rep.onclick = () => { resultados[L.id] = {}; fijarPos(L, 'test', 0); repintar(); };
    const ph = raiz.querySelector('[data-practica-hecha]'); if (ph) ph.onclick = () => { E().marcarSesion(L.id, 'practica', (L.hazlo || {}).minutos || 15); ir('cierre'); };
    raiz.querySelectorAll('[data-check]').forEach((c) => (c.onchange = () => E().marcarPractica(L.id, 'v10-' + c.dataset.check, c.checked, 0)));
    raiz.querySelectorAll('[data-copiar]').forEach((b) => (b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copiar); b.textContent = 'Copiado ✓'; }));

    // Piezas propias de la pantalla
    const P = esLeccion ? lc.pantallas[pos] : null; if (!P) return;
    const fig = raiz.querySelector('[data-anim]');
    if (fig) {
      raiz.querySelector('[data-anim-sig]').onclick = () => pasoAnim(fig, P, +fig.dataset.paso + 1);
      raiz.querySelector('[data-anim-rep]').onclick = () => { pasoAnim(fig, P, -1); raiz.querySelector('[data-anim-sig]').classList.remove('hidden'); raiz.querySelector('[data-anim-rep]').classList.add('hidden'); setTimeout(() => pasoAnim(fig, P, 0), 250); };
    }
    const ofi = raiz.querySelector('[data-oficina]');
    if (ofi) {
      const sig = raiz.querySelector('[data-ofi-sig]'), rep = raiz.querySelector('[data-ofi-rep]');
      sig.onclick = () => pasoOficina(ofi, P, +ofi.dataset.paso + 1);
      rep.onclick = () => { pasoOficina(ofi, P, -1); sig.classList.remove('hidden'); rep.classList.add('hidden'); setTimeout(() => pasoOficina(ofi, P, 0), 250); };
    }
    const con = raiz.querySelector('[data-consola]');
    if (con) {
      const sig = con.querySelector('[data-con-sig]'), rep = con.querySelector('[data-con-rep]');
      sig.onclick = () => pasoConsola(con, P, +con.dataset.paso + 1);
      rep.onclick = () => { pasoConsola(con, P, -1); setTimeout(() => { pasoConsola(con, P, 0); sig.focus(); }, 250); };
    }
    const des = raiz.querySelector('[data-desglose]');
    if (des) {
      raiz.querySelector('[data-parte-sig]').onclick = () => verParte(des, P, +des.dataset.parte + 1);
      des.querySelectorAll('.parte').forEach((b) => (b.onclick = () => verParte(des, P, +b.dataset.parteI)));
    }
    const cap = raiz.querySelector('[data-captura]');
    if (cap && (P.marcas || []).length) raiz.querySelector('[data-marca-sig]').onclick = () => verMarca(cap, P.marcas.length, +cap.dataset.marca + 1);
    raiz.querySelectorAll('[data-yt-lista]').forEach((b) => (b.onclick = () => {
      const fig = b.closest('[data-video]'), fr = fig.querySelector('[data-yt-player]');
      fr.src = embedYT(b.dataset.ytLista, b.dataset.desde, true); fr.title = b.querySelector('.font-semibold').textContent;
      fig.querySelector('[data-yt-abrir]').href = b.dataset.url;
      fig.querySelectorAll('[data-yt-lista]').forEach((o) => o.setAttribute('aria-pressed', o === b ? 'true' : 'false'));
    }));
    const pr = raiz.querySelector('[data-prompt]');
    if (pr) {
      const abrir = (btn, si) => { btn.setAttribute('aria-expanded', si); btn.nextElementSibling.classList.toggle('hidden', !si); if (si) btn.nextElementSibling.classList.add('v10-entra'); };
      pr.querySelectorAll('[data-pieza-p]').forEach((b) => (b.onclick = () => abrir(b, b.getAttribute('aria-expanded') !== 'true')));
      raiz.querySelector('[data-prompt-todo]').onclick = () => pr.querySelectorAll('[data-pieza-p]').forEach((b) => abrir(b, true));
      // Escalera: cambiar de nivel muestra sus piezas y su resultado; copiar copia el nivel que se ve
      let nivelVisto = 'e';
      raiz.querySelectorAll('[data-nivel]').forEach((b) => (b.onclick = () => {
        nivelVisto = b.dataset.nivel;
        raiz.querySelectorAll('[data-nivel]').forEach((o) => o.setAttribute('aria-pressed', o === b ? 'true' : 'false'));
        pr.querySelectorAll('[data-pieza-nivel]').forEach((d) => d.classList.toggle('hidden', !verPieza(d.dataset.piezaNivel === 'p' ? '' : d.dataset.piezaNivel, nivelVisto)));
        const [t, d] = P.resultados[nivelVisto]; const r = raiz.querySelector('[data-resultado]');
        r.innerHTML = `<p class="v10-entra font-semibold text-navy">${t}</p><p class="v10-entra mt-1 text-[15px] leading-relaxed text-tinta/85">${d}</p>`;
        raiz.querySelector('[data-copiar-prompt]').textContent = 'Copiar el prompt de este nivel';
      }));
      raiz.querySelector('[data-copiar-prompt]').onclick = (ev) => { navigator.clipboard?.writeText(textoPrompt(P, P.resultados ? nivelVisto : 'e')).catch(() => {}); ev.target.textContent = 'Copiado ✓'; };
    }
    // Taller: cada paso marcado se guarda como práctica; «Ver por qué» abre sus dos capas
    raiz.querySelectorAll('[data-taller-paso]').forEach((c) => (c.onchange = () => E().marcarPractica(L.id, c.dataset.tallerPaso, c.checked, 0)));
    raiz.querySelectorAll('[data-capas]').forEach((b) => (b.onclick = () => {
      const abrir = b.getAttribute('aria-expanded') !== 'true'; const capas = b.closest('li').querySelector('.capas');
      b.setAttribute('aria-expanded', abrir); b.textContent = abrir ? 'Ocultar' : 'Ver por qué';
      capas.classList.toggle('hidden', !abrir); capas.classList.toggle('grid', abrir); if (abrir) capas.classList.add('v10-entra');
    }));
  }

  // ---------- Versión para imprimir (manual): todas las pantallas seguidas ----------
  function cuerpo(L) {
    L_ACTUAL = L;
    return `<h1 class="text-4xl font-semibold text-navy">${L.titulo}</h1>${portada(L)}
      ${L.lecciones.map((lc) => `<h2 class="mt-10 text-2xl font-semibold text-navy">${lc.titulo}</h2>${lc.pantallas.map((P, i) => `<div class="sin-corte mt-6">${P.tipo === 'pregunta' ? I().pintar(P.pieza, `imp:${L.id}:${lc.id}:${i}`, true) : pantallaHtml(P, `imp:${L.id}:${lc.id}:${i}`)}</div>`).join('')}`).join('')}
      ${cierre(L)}`;
  }

  // «Lo esencial» de un tema v10 (panel, Biblioteca, pack .md): se deriva de sus datos, no se copia.
  // Resumen = «Al terminar podrás»; plantillas = sus prompts profesionales (el primero, principal) y el de «Hazlo tú».
  function normalizar() {
    Object.values(window.LECCIONES_V5 || {}).filter((L) => L.formato >= 10 && !L.esencial).forEach((L) => {
      const prompts = L.lecciones.flatMap((lc) => lc.pantallas.filter((P) => P.tipo === 'prompt'));
      const plantillas = prompts.map((P, i) => ({ tipo: 'Plantilla', donde: P.donde, nombre: P.titulo, uso: P.situacion || '', texto: textoPrompt(P), secundaria: i > 0 }));
      if (L.hazlo && L.hazlo.prompt) plantillas.push({ tipo: 'Plantilla', donde: L.hazlo.donde || 'chat', nombre: L.hazlo.titulo, uso: 'Práctica del tema', texto: L.hazlo.prompt, secundaria: true });
      L.esencial = { resumen: (L.portada || {}).podras || [], plantillas };
    });
  }

  return { render, cuerpo, etapas, ruta, normalizar };
})();
