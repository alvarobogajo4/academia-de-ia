// Mi progreso: el camino a arquitecto de IA, ritmo, calendario de actividad, objetivos y metas semanales.
// Todo se calcula a partir de js/estado.js (lecciones, prácticas, pruebas, actividad y objetivos).
window.VistaProgreso = (function () {
  const { esc, dos } = window.C;
  const E = () => window.Estado;
  let mesVisto = null;        // primer día del mes que se ve en el calendario
  let diaVisto = null;        // 'AAAA-MM-DD' seleccionado

  // ---------- Fechas ----------
  const iso = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const desdeIso = (s) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  const lunes = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const sumarDias = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const largo = (s) => desdeIso(s).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  // ---------- Cálculos ----------
  const NIVELES = [
    [0, 'Usuario avanzado', 'Sabes pedir y organizar el trabajo con Claude.'],
    [15, 'Constructor', 'Montas proyectos y conectas Claude con tus herramientas.'],
    [40, 'Arquitecto en formación', 'Diseñas agentes y sostienes proyectos grandes.'],
    [75, 'Arquitecto de IA', 'Llevas sistemas a producción, los mides y los defiendes.'],
  ];
  function calculos() {
    const d = E().datos;
    const total = window.TEMARIO.reduce((s, M) => s + (M.lecciones || []).length, 0);
    const publicadas = Object.values(window.LECCIONES_V5);
    const hechas = publicadas.filter((L) => E().hecha(L.id));
    const pct = Math.round((hechas.length / total) * 100);
    const nivelIdx = NIVELES.reduce((acc, n, i) => (pct >= n[0] ? i : acc), 0);
    const sig = NIVELES[nivelIdx + 1];
    // Ritmo: lecciones por semana en las últimas 4 semanas (o desde que empezaste, si llevas menos)
    const hace28 = iso(sumarDias(new Date(), -27));
    const recientes = d.actividad.filter((a) => a.tipo === 'leccion' && a.fecha >= hace28).length;
    const primera = d.actividad.map((a) => a.fecha).sort()[0];
    const diasActivo = primera ? Math.min(28, Math.round((new Date() - desdeIso(primera)) / 864e5) + 1) : 28;
    const ritmo = recientes / Math.max(1, diasActivo / 7);
    const quedan = total - hechas.length;
    const fin = ritmo > 0 ? sumarDias(new Date(), Math.ceil((quedan / ritmo) * 7)) : null;
    // Semana actual
    const ini = iso(lunes(new Date())), finS = iso(sumarDias(lunes(new Date()), 6));
    const semana = d.actividad.filter((a) => a.fecha >= ini && a.fecha <= finS);
    const lecSemana = semana.filter((a) => a.tipo === 'leccion').length;
    const minSemana = semana.reduce((s, a) => s + (a.min || 0), 0);
    // Racha de días seguidos con actividad (cuenta hasta hoy o ayer)
    const dias = new Set(d.actividad.map((a) => a.fecha));
    let racha = 0; let cursor = new Date();
    if (!dias.has(iso(cursor))) cursor = sumarDias(cursor, -1);
    while (dias.has(iso(cursor))) { racha++; cursor = sumarDias(cursor, -1); }
    const minTotal = d.actividad.reduce((s, a) => s + (a.min || 0), 0);
    return { total, hechas: hechas.length, pct, nivelIdx, sig, ritmo, quedan, fin, lecSemana, minSemana, racha, minTotal, ini };
  }

  // ---------- Piezas ----------
  const barra = (v, max, color = 'bg-navy') => `<div class="h-2 overflow-hidden rounded-full bg-suave"><div class="print-color h-full rounded-full ${color}" style="width:${Math.min(100, max ? (v / max) * 100 : 0)}%"></div></div>`;
  const dato = (valor, etiqueta, pie = '') => `<div class="rounded-lg border border-linea p-5"><p class="font-serif text-3xl font-semibold text-navy">${valor}</p><p class="mt-1 text-sm font-medium text-tinta">${etiqueta}</p>${pie ? `<p class="mt-1 text-xs text-tenue">${pie}</p>` : ''}</div>`;

  function calendario() {
    const d = E().datos;
    const primero = mesVisto; const hoyS = iso(new Date());
    const inicio = lunes(primero);
    const porDia = {};
    d.actividad.forEach((a) => { (porDia[a.fecha] = porDia[a.fecha] || []).push(a); });
    const objs = E().objetivos();
    let celdas = '';
    for (let i = 0; i < 42; i++) {
      const dia = sumarDias(inicio, i); const s = iso(dia);
      if (i >= 35 && dia.getMonth() !== primero.getMonth()) break;
      const min = (porDia[s] || []).reduce((t, a) => t + (a.min || 0), 0);
      const fondo = min === 0 ? '' : min < 30 ? 'bg-navy/15' : min < 60 ? 'bg-navy/35' : 'bg-navy/60 text-white';
      const pend = objs.filter((o) => o.tipo === 'dia' && o.fecha === s);
      const fuera = dia.getMonth() !== primero.getMonth();
      celdas += `<button data-dia="${s}" class="print-color relative flex aspect-square flex-col items-center justify-center rounded-md text-sm ${fondo} ${fuera ? 'text-tenue/50' : ''} ${s === hoyS ? 'ring-2 ring-accion' : ''} ${s === diaVisto ? 'outline outline-2 outline-navy' : ''} hover:outline hover:outline-1 hover:outline-navy">
        <span>${dia.getDate()}</span>
        ${pend.length ? `<span class="absolute bottom-1 flex gap-0.5">${pend.slice(0, 3).map((o) => `<span class="h-1.5 w-1.5 rounded-full ${o.hecho ? 'bg-ok' : 'bg-ojo'}"></span>`).join('')}</span>` : ''}
      </button>`;
    }
    return `<div class="rounded-lg border border-linea p-5">
      <div class="mb-4 flex items-center justify-between">
        <button data-mes="-1" class="rounded px-2 py-1 text-navy hover:bg-suave" aria-label="Mes anterior">‹</button>
        <p class="font-semibold capitalize text-navy">${MESES[primero.getMonth()]} ${primero.getFullYear()}</p>
        <button data-mes="1" class="rounded px-2 py-1 text-navy hover:bg-suave" aria-label="Mes siguiente">›</button>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-tenue">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((x) => `<span class="py-1">${x}</span>`).join('')}</div>
      <div class="mt-1 grid grid-cols-7 gap-1">${celdas}</div>
      <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-tenue">
        <span class="flex items-center gap-1"><span class="h-3 w-3 rounded bg-navy/15"></span>&lt;30 min</span>
        <span class="flex items-center gap-1"><span class="h-3 w-3 rounded bg-navy/35"></span>30-60</span>
        <span class="flex items-center gap-1"><span class="h-3 w-3 rounded bg-navy/60"></span>+60</span>
        <span class="flex items-center gap-1"><span class="h-1.5 w-1.5 rounded-full bg-ojo"></span>objetivo pendiente</span>
        <span class="flex items-center gap-1"><span class="h-1.5 w-1.5 rounded-full bg-ok"></span>cumplido</span>
      </div></div>`;
  }

  const NOMBRE = { leccion: 'Lección completada', practica: 'Ejercicio de práctica', prueba: 'Prueba de módulo', estudio: 'Estudio', sesion: 'Sesión de lección' };
  function detalleDia() {
    const s = diaVisto; const d = E().datos;
    const act = d.actividad.filter((a) => a.fecha === s);
    const objs = E().objetivos().filter((o) => o.tipo === 'dia' && o.fecha === s);
    const ref = (a) => {
      if (a.tipo === 'leccion') { const L = window.LECCIONES_V5[a.ref]; return L ? `${L.modulo}.${L.orden} ${L.titulo}` : a.ref; }
      if (a.tipo === 'practica') { const [id, i] = a.ref.split(':'); const L = window.LECCIONES_V5[id]; return L ? `${L.etiqueta ? 'Tema ' + L.etiqueta : L.modulo + '.' + L.orden} · ${(L.practica || [])[+i]?.[0] || L.titulo}` : a.ref; }   // v10/v11 no tienen L.practica
      if (a.tipo === 'prueba') return window.C.nombreModulo(a.ref);
      if (a.tipo === 'sesion') { const [id, et] = a.ref.split(':'); const L = window.LECCIONES_V5[id]; const S = L?.sesiones?.find((x) => x.id === et); return L ? `${L.modulo}.${L.orden} · ${S ? S.titulo : et}` : a.ref; }
      return a.ref;
    };
    return `<div class="space-y-4 rounded-lg border border-linea p-5">
      <p class="font-semibold capitalize text-navy">${largo(s)}</p>
      <div><p class="mb-2 text-xs font-semibold tracking-wide text-tenue">OBJETIVOS DEL DÍA</p>
        ${objs.length ? `<ul class="space-y-1">${objs.map(objetivo).join('')}</ul>` : '<p class="text-sm text-tenue">Sin objetivos para este día.</p>'}
        <form data-nuevo-dia class="mt-3 flex gap-2"><input name="texto" required placeholder="Añadir objetivo para este día" class="min-w-0 flex-1 rounded-md border border-linea px-3 py-2 text-sm focus:border-navy focus:outline-none"><button class="rounded-md bg-navy px-3 py-2 text-sm font-medium text-white hover:bg-navy2">Añadir</button></form>
      </div>
      <div><p class="mb-2 text-xs font-semibold tracking-wide text-tenue">ACTIVIDAD</p>
        ${act.length ? `<ul class="space-y-1 text-sm">${act.map((a) => `<li class="flex justify-between gap-3"><span><span class="font-medium text-navy">${NOMBRE[a.tipo] || a.tipo}</span> · ${esc(ref(a))}</span><span class="shrink-0 text-tenue">${a.min || 0} min</span></li>`).join('')}</ul>` : '<p class="text-sm text-tenue">Sin actividad registrada.</p>'}
      </div></div>`;
  }

  const objetivo = (o) => `<li class="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-suave">
    <input type="checkbox" data-obj="${o.id}" ${o.hecho ? 'checked' : ''} class="h-4 w-4 shrink-0 accent-[#1E7A4C]">
    <span class="flex-1 text-[15px] ${o.hecho ? 'text-tenue line-through' : ''}">${esc(o.texto)}</span>
    <button data-borrar="${o.id}" class="text-xs text-tenue hover:text-[#B91C1C]" aria-label="Borrar objetivo">Borrar</button></li>`;

  // ---------- Vista ----------
  function render(raiz) {
    if (!mesVisto) { const h = new Date(); mesVisto = new Date(h.getFullYear(), h.getMonth(), 1); }
    if (!diaVisto) diaVisto = iso(new Date());
    const c = calculos(); const d = E().datos; const metas = d.metas;
    const nivel = NIVELES[c.nivelIdx];
    const objs = E().objetivos();
    const deSemana = objs.filter((o) => o.tipo === 'semana' && o.fecha === c.ini);
    const deHoy = objs.filter((o) => o.tipo === 'dia' && o.fecha === iso(new Date()));
    const publicadas = Object.values(window.LECCIONES_V5);
    const dominios = Object.entries(window.DOMINIOS).map(([k, n]) => {
      const Ls = publicadas.filter((L) => (L.dominios || []).includes(k));
      return [k, n, Ls.filter((L) => E().hecha(L.id)).length, Ls.length];
    });
    const lecSig = c.sig ? Math.max(0, Math.ceil((c.sig[0] / 100) * c.total) - c.hechas) : 0;

    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Mi progreso</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Tu camino a arquitecto de IA</h1>
      </header>

      <section class="banda degradado curva print-color relative grid gap-6 overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p class="text-sm font-semibold text-white/60">Nivel actual</p>
          <p class="mt-1 font-serif text-3xl font-semibold">${nivel[1]}</p>
          <p class="mt-1 text-white/75">${nivel[2]}</p>
          ${c.sig ? `<p class="mt-4 text-sm text-white/70">Siguiente: <span class="font-semibold text-white">${c.sig[1]}</span> · te faltan ${lecSig} lecciones</p>` : '<p class="mt-4 text-sm text-white/70">Te queda el proyecto final.</p>'}
        </div>
        <div class="space-y-3">
          <div class="flex items-baseline justify-between"><p class="text-sm font-semibold text-white/60">Máster completado</p><p class="font-serif text-4xl font-semibold">${c.pct} %</p></div>
          <div class="relative h-3 overflow-hidden rounded-full bg-white/15"><div class="h-full rounded-full bg-[#7FD1A6]" style="width:${c.pct}%"></div>
            ${NIVELES.slice(1).map((n) => `<span class="absolute top-0 h-full w-px bg-white/50" style="left:${n[0]}%"></span>`).join('')}</div>
          <div class="flex justify-between text-xs text-white/60">${NIVELES.map((n) => `<span>${n[1]}</span>`).join('')}</div>
          <p class="text-sm text-white/75">${c.hechas} de ${c.total} lecciones · ${(Math.round(c.minTotal / 6) / 10).toLocaleString('es-ES')} h registradas</p>
        </div>
      </section>

      <section class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${dato(c.racha, c.racha === 1 ? 'día seguido' : 'días seguidos', 'Racha de estudio')}
        ${dato(c.ritmo ? (Math.round(c.ritmo * 10) / 10).toLocaleString('es-ES') : '—', 'lecciones por semana', 'Media de las últimas 4 semanas')}
        ${dato(c.fin ? c.fin.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }) : '—', 'fin estimado', c.fin ? `A tu ritmo, ${c.quedan} lecciones` : 'Completa lecciones para estimarlo')}
        ${dato(`${c.minSemana}`, 'minutos esta semana', `Meta: ${metas.minutosSemana} min`)}
      </section>

      <div class="mt-8 grid gap-8 xl:grid-cols-[1.1fr_1fr]">
        <div class="space-y-6">
          <section class="space-y-4 rounded-lg border border-linea p-5">
            <div class="flex items-baseline justify-between"><h2 class="font-serif text-2xl font-semibold text-navy">Esta semana</h2><button id="ver-metas" class="text-sm font-medium text-accion hover:underline">Cambiar metas</button></div>
            <form id="metas" class="hidden flex-wrap items-end gap-3 rounded-md bg-suave p-3 text-sm">
              <label>Lecciones por semana<input name="l" type="number" min="1" max="20" value="${metas.leccionesSemana}" class="mt-1 block w-28 rounded border border-linea px-2 py-1.5"></label>
              <label>Minutos por semana<input name="m" type="number" min="15" max="2000" step="15" value="${metas.minutosSemana}" class="mt-1 block w-28 rounded border border-linea px-2 py-1.5"></label>
              <button class="rounded-md bg-navy px-3 py-2 font-medium text-white">Guardar</button></form>
            <div class="space-y-1"><div class="flex justify-between text-sm"><span>Lecciones</span><span class="text-tenue">${c.lecSemana} / ${metas.leccionesSemana}</span></div>${barra(c.lecSemana, metas.leccionesSemana, c.lecSemana >= metas.leccionesSemana ? 'bg-ok' : 'bg-navy')}</div>
            <div class="space-y-1"><div class="flex justify-between text-sm"><span>Minutos de estudio</span><span class="text-tenue">${c.minSemana} / ${metas.minutosSemana}</span></div>${barra(c.minSemana, metas.minutosSemana, c.minSemana >= metas.minutosSemana ? 'bg-ok' : 'bg-navy')}</div>
            <div><p class="mb-2 mt-2 text-xs font-semibold tracking-wide text-tenue">OBJETIVOS DE LA SEMANA</p>
              ${deSemana.length ? `<ul class="space-y-1">${deSemana.map(objetivo).join('')}</ul>` : '<p class="text-sm text-tenue">Aún no has puesto objetivos para esta semana.</p>'}
              <form data-nuevo-semana class="mt-3 flex gap-2"><input name="texto" required placeholder="Ej.: terminar las lecciones 02.2 y 02.3" class="min-w-0 flex-1 rounded-md border border-linea px-3 py-2 text-sm focus:border-navy focus:outline-none"><button class="rounded-md bg-navy px-3 py-2 text-sm font-medium text-white hover:bg-navy2">Añadir</button></form></div>
            <div><p class="mb-2 mt-2 text-xs font-semibold tracking-wide text-tenue">HOY</p>
              ${deHoy.length ? `<ul class="space-y-1">${deHoy.map(objetivo).join('')}</ul>` : '<p class="text-sm text-tenue">Sin objetivos para hoy. Añádelos desde el calendario.</p>'}</div>
          </section>

          <section class="space-y-3 rounded-lg border border-linea p-5">
            <h2 class="font-serif text-2xl font-semibold text-navy">Registrar estudio</h2>
            <p class="text-sm text-tenue">Para el tiempo fuera de la web: el manual en PDF, la práctica en tu trabajo o un curso externo.</p>
            <form id="estudio" class="flex flex-wrap gap-2"><input name="min" type="number" min="5" max="600" step="5" required placeholder="Minutos" class="w-28 rounded-md border border-linea px-3 py-2 text-sm"><input name="nota" placeholder="Qué estudiaste" class="min-w-0 flex-1 rounded-md border border-linea px-3 py-2 text-sm"><button class="rounded-md bg-navy px-3 py-2 text-sm font-medium text-white hover:bg-navy2">Registrar</button></form>
          </section>

          <section class="space-y-4 rounded-lg border border-linea p-5">
            <h2 class="font-serif text-2xl font-semibold text-navy">Módulos</h2>
            ${window.TEMARIO.map((M) => { const Ls = window.C.leccionesDe(M.id); const h = Ls.filter((L) => E().hecha(L.id)).length; const t = (M.lecciones || []).length; const n = E().prueba(M.id);
              return `<div class="space-y-1"><div class="flex justify-between gap-3 text-sm"><span><span class="font-semibold text-tenue">${window.C.numModulo(M.id)}</span> ${M.titulo}</span><span class="shrink-0 text-tenue">${Ls.length ? `${h}/${t}${n != null ? ` · prueba ${n} %` : ''}` : 'próximamente'}</span></div>${barra(h, t, h === t && t ? 'bg-ok' : 'bg-navy')}</div>`; }).join('')}
          </section>
        </div>

        <div class="space-y-6">
          <section class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Calendario</h2>${calendario()}</section>
          <section>${detalleDia()}</section>
          <section class="space-y-4 rounded-lg border border-linea p-5">
            <h2 class="font-serif text-2xl font-semibold text-navy">Certificación</h2>
            <p class="text-sm text-tenue">Lecciones completadas de cada dominio del examen Claude Certified Architect – Foundations, sobre las publicadas hasta ahora.</p>
            ${dominios.map(([k, n, h, t]) => `<div class="space-y-1"><div class="flex justify-between gap-3 text-sm"><span><span class="font-semibold text-navy">${k}</span> ${n}</span><span class="shrink-0 text-tenue">${t ? `${h}/${t}` : 'aún sin lecciones'}</span></div>${barra(h, t)}</div>`).join('')}
          </section>
          ${window.Habitos ? `<section class="space-y-4 rounded-lg border border-linea p-5">
            <h2 class="font-serif text-2xl font-semibold text-navy">Hábitos base</h2>
            <p class="text-sm text-tenue">Lo que vuelve una y otra vez en el máster. Cuenta las lecciones completadas donde nace o donde te lo volvemos a preguntar.</p>
            ${window.Habitos.practica().map(({ H, hechas, total }) => `<div class="space-y-1"><div class="flex justify-between gap-3 text-sm"><span class="text-tinta" title="${H.regla.replace(/"/g, '&quot;')}">${H.nombre}</span><span class="shrink-0 text-tenue">${hechas}/${total}</span></div>${barra(hechas, total, hechas === total && total ? 'bg-ok' : 'bg-navy')}</div>`).join('')}
          </section>` : ''}
        </div>
      </div>`;

    // ---------- Interacción ----------
    const otraVez = () => render(raiz);
    raiz.querySelectorAll('[data-mes]').forEach((b) => (b.onclick = () => { mesVisto = new Date(mesVisto.getFullYear(), mesVisto.getMonth() + +b.dataset.mes, 1); otraVez(); }));
    raiz.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { diaVisto = b.dataset.dia; otraVez(); }));
    raiz.querySelectorAll('[data-obj]').forEach((x) => (x.onchange = () => { E().alternarObjetivo(x.dataset.obj); otraVez(); }));
    raiz.querySelectorAll('[data-borrar]').forEach((x) => (x.onclick = () => { E().borrarObjetivo(x.dataset.borrar); otraVez(); }));
    raiz.querySelector('[data-nuevo-dia]').onsubmit = (e) => { e.preventDefault(); E().crearObjetivo(e.target.texto.value.trim(), 'dia', diaVisto); otraVez(); };
    raiz.querySelector('[data-nuevo-semana]').onsubmit = (e) => { e.preventDefault(); E().crearObjetivo(e.target.texto.value.trim(), 'semana', c.ini); otraVez(); };
    raiz.querySelector('#ver-metas').onclick = () => { const f = raiz.querySelector('#metas'); f.classList.toggle('hidden'); f.classList.toggle('flex'); };
    raiz.querySelector('#metas').onsubmit = (e) => { e.preventDefault(); E().fijarMetas(+e.target.l.value, +e.target.m.value); otraVez(); };
    raiz.querySelector('#estudio').onsubmit = (e) => { e.preventDefault(); E().registrarEstudio(+e.target.min.value, e.target.nota.value.trim()); otraVez(); };
  }

  return { render, calculos };
})();
