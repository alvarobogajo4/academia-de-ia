// Mi plan: ruta adaptada a la fecha objetivo y a las horas por semana.
// - Diagnóstico: un módulo cuya prueba está aprobada cuenta como dominado y el plan lo salta.
// - Plan semanal: reparte las lecciones pendientes entre las semanas que quedan y dice si vas a tiempo.
// - Repaso espaciado: las preguntas falladas en las pruebas vuelven a los 2, 7 y 21 días (js/estado.js).
// - Hitos de carrera: proyectos del portafolio, LinkedIn, CV y entrevistas.
window.VistaPlan = (function () {
  const { esc, dos } = window.C;
  const E = () => window.Estado;

  // Orden recomendado: fundamentos, proyectos grandes, conexiones, agentes, dirigir agentes, empresa, producción y gobierno
  const RUTA = ['01', '13', '02', '03', '05', '15', '14', '04', '06', '10', '11', '09', '07', '08', '12'];
  const BLOQUE_PROYECTO = 180;   // minutos por semana reservados al proyecto del portafolio
  const MIN_SIN_PUBLICAR = 45;   // estimación para lecciones del temario aún no escritas
  const HITOS = [
    ['linkedin-1', '2026-12-07', 'LinkedIn: titular y «Acerca de» provisionales', 'Parte de la guía de tu rol en «Mi rol objetivo»: analista de RR. HH. que automatiza procesos con IA de forma segura.'],
    ['portafolio-4', '2026-12-20', 'Portafolio: 4 entregables competentes', 'La base de cualquier rol: especificar (05.7), mapear un proceso (09.1), evaluar (07.1) y el caso de negocio (08.3). Se marca solo.', 4],
    ['p1', '2026-12-31', 'P1 · Copiloto de informes de RR. HH.', 'Proyecto final, fases 1-3: con Claude Code, exportación ficticia → informe con cifras cuadradas.'],
    ['linkedin-2', '2027-01-10', 'Publicación en LinkedIn: el caso P1', 'Problema, decisiones, resultado medido. Sin datos de la empresa.'],
    ['cv', '2027-01-15', 'CV nuevo con resultados medidos', 'Parte de las líneas de CV de tu rol en «Mi rol objetivo» y rellena los huecos con cifras medidas (lección 08.5).'],
    ['portafolio-8', '2027-01-25', 'Portafolio: 8 entregables competentes', 'Añade las piezas de tu familia de roles (las verás en «Mi rol objetivo»). Se marca solo.', 8],
    ['p2', '2027-01-31', 'P2 · Proceso automatizado con Power Automate e IA', 'Proyecto final, fase 3: flujo con IA, aprobación humana y registro (módulos 09 y 12).'],
    ['candidaturas', '2027-02-01', 'Empezar a enviar candidaturas', 'Unas cinco por semana, adaptando el CV a cada puesto.'],
    ['entrevistas', '2027-02-15', 'Tres casos para entrevistas', 'P1, P2 y la adopción en tu equipo, contados en cinco minutos cada uno; practica con el modo entrevista filtrado por tu rol.'],
    ['portafolio-12', '2027-02-28', 'Portafolio: 12 entregables competentes', 'Con ellos, tus respuestas de entrevista citan trabajo hecho, no teoría. Se marca solo.', 12],
    ['portafolio', '2027-03-01', 'Portafolio publicado', 'Proyectos propios con datos ficticios: nada de tu empresa.'],
    ['p3', '2027-03-15', 'Proyecto final: caso insignia', 'Proyecto final, fases 4-5: medido, gobernado y presentado como caso de estudio.'],
  ];

  // ---------- Fechas ----------
  const iso = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const desdeIso = (s) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  const lunes = () => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
  const corta = (s) => desdeIso(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  const horas = (min) => (Math.round(min / 6) / 10).toLocaleString('es-ES');

  // ---------- Cálculos ----------
  function dominado(mid) { const P = window.PRUEBAS_V5[mid]; const n = E().prueba(mid); return !!P && n != null && n >= P.aprobado; }

  // Lecciones del temario en el orden de la ruta, con su duración
  function items() {
    const orden = [...RUTA, ...window.TEMARIO.map((M) => M.id).filter((id) => !RUTA.includes(id))];
    return orden.map((id) => window.C.modulo(id)).filter(Boolean).flatMap((M) => (M.lecciones || []).map((x) => {
      const L = window.C.leccion(x);
      return L ? { mid: M.id, id: L.id, titulo: L.titulo, min: L.minutos + (L.minPractica || 0), L }
        : { mid: M.id, id: null, titulo: x, min: MIN_SIN_PUBLICAR, L: null };
    }));
  }

  function calculos() {
    const plan = E().plan();
    const todos = items();
    const pendientes = todos.filter((it) => !dominado(it.mid) && !(it.id && E().hecha(it.id)));
    const restante = pendientes.reduce((s, it) => s + it.min, 0);
    const semanas = Math.max(1, Math.ceil((desdeIso(plan.objetivo) - new Date()) / (7 * 864e5)));
    const presupuesto = Math.max(60, plan.horas * 60 - BLOQUE_PROYECTO);   // minutos de lecciones por semana
    const necesario = restante / semanas;
    // Esta semana: lo ya hecho desde el lunes + lo siguiente hasta llenar el presupuesto
    const desde = lunes();
    const act = E().datos.actividad.filter((a) => a.fecha >= desde);
    const minSemana = act.reduce((s, a) => s + (a.min || 0), 0);
    const hechasSemana = [...new Set(act.filter((a) => a.tipo === 'leccion').map((a) => a.ref))].map((id) => todos.find((it) => it.id === id)).filter(Boolean);
    let acumulado = hechasSemana.reduce((s, it) => s + it.min, 0);
    const siguientes = [];
    for (const it of pendientes) { if (acumulado >= presupuesto && siguientes.length) break; siguientes.push(it); acumulado += it.min; }
    const finEstimado = new Date(); finEstimado.setDate(finEstimado.getDate() + Math.ceil((restante / presupuesto) * 7));
    return { plan, todos, pendientes, restante, semanas, presupuesto, necesario, minSemana, hechasSemana, siguientes, finEstimado, aTiempo: necesario <= presupuesto };
  }

  // ---------- Piezas ----------
  const seccion = (titulo, sub, cuerpo, id = '') => `<section ${id ? `id="${id}"` : ''} class="space-y-4"><div><h2 class="font-serif text-2xl font-semibold text-navy">${titulo}</h2>${sub ? `<p class="mt-1 text-[15px] text-tenue">${sub}</p>` : ''}</div>${cuerpo}</section>`;
  const fila = (it, hecha) => `<li><a ${it.id ? `href="#/leccion/${it.id}"` : ''} class="flex items-center gap-4 px-5 py-3 ${it.id ? 'hover:bg-suave' : 'opacity-70'}">
      <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${hecha ? 'bg-ok text-white' : 'border-2 border-navy text-navy'}">${hecha ? '✓' : it.mid}</span>
      <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${esc(it.titulo)}</span><span class="block text-sm text-tenue">${window.C.nombreModulo(it.mid)}${it.id ? '' : ' · se publicará pronto'}</span></span>
      <span class="shrink-0 text-sm text-tenue">${it.min} min</span></a></li>`;

  function cabecera(c) {
    const estado = c.aTiempo
      ? `<span class="font-semibold text-[#7FD1A6]">Vas a tiempo.</span> Necesitas ${horas(c.necesario)} h/semana de lecciones y tienes ${horas(c.presupuesto)} h.`
      : `<span class="font-semibold text-[#FCA5A5]">No llegas a esta fecha.</span> Necesitas ${horas(c.necesario)} h/semana de lecciones y tienes ${horas(c.presupuesto)} h: sube las horas, aprueba diagnósticos o mueve la fecha.`;
    return `<header class="banda degradado curva print-color relative mb-10 overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8">
      <p class="text-sm font-semibold text-white/60">Mi plan · objetivo ${desdeIso(c.plan.objetivo).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <h1 class="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Te quedan ${horas(c.restante)} h de lecciones en ${c.semanas} semanas</h1>
      <p class="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/85">${estado} A tu ritmo previsto terminarías hacia el ${c.finEstimado.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}. Además, ${horas(BLOQUE_PROYECTO)} h/semana para el proyecto del portafolio.</p>
      <div class="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/75"><span>Esta semana: <strong class="text-white">${horas(c.minSemana)} h</strong> registradas</span><span>Repaso pendiente: <strong class="text-white">${E().repasoTotal()}</strong> preguntas</span><span>Módulos dominados: <strong class="text-white">${window.TEMARIO.filter((M) => dominado(M.id)).length}</strong></span></div>
    </header>`;
  }

  function semana(c) {
    const lista = [...c.hechasSemana.map((it) => fila(it, true)), ...c.siguientes.map((it) => fila(it, false))].join('');
    return seccion('Esta semana', `Unas ${horas(c.presupuesto)} h de lecciones, en orden. Lo que completes desaparece de lo pendiente.`,
      c.siguientes.length || c.hechasSemana.length ? `<ol class="divide-y divide-linea rounded-lg border border-linea">${lista}</ol>` : '<p class="rounded-lg bg-suave p-5 text-[15px]">No te queda nada pendiente: céntrate en el proyecto final y en los hitos de carrera.</p>');
  }

  function diagnostico() {
    const Ms = RUTA.map((id) => window.C.modulo(id)).filter(Boolean);
    return seccion('Diagnóstico', 'Si ya dominas un módulo, haz su prueba antes de estudiarlo: si la apruebas, el plan lo salta. Si fallas, esas preguntas pasan a tu repaso.',
      `<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">${Ms.map((M) => {
        const Ls = window.C.leccionesDe(M.id); const h = Ls.filter((L) => E().hecha(L.id)).length; const n = E().prueba(M.id); const P = window.PRUEBAS_V5[M.id];
        const est = dominado(M.id) ? ['Dominado', 'text-ok'] : h ? [`En curso · ${h}/${(M.lecciones || []).length}`, 'text-accion'] : ['Sin empezar', 'text-tenue'];
        return `<div class="flex flex-col rounded-lg border border-linea p-4">
          <div class="flex items-baseline justify-between gap-2"><span class="font-semibold text-navy">${window.C.nombreModulo(M.id)} · ${M.titulo}</span></div>
          <span class="mt-1 text-sm font-semibold ${est[1]}">${est[0]}${n != null ? ` · mejor nota ${n} %` : ''}</span>
          ${P ? `<a href="#/prueba/${M.id}" class="mt-3 self-start rounded-md border border-navy px-3 py-1.5 text-sm font-medium text-navy hover:bg-suave">${n != null ? 'Repetir la prueba' : 'Hacer el diagnóstico'}</a>` : '<span class="mt-3 text-sm text-tenue">Prueba disponible al publicarse</span>'}
        </div>`;
      }).join('')}</div>`);
  }

  function repaso() {
    const pend = E().repasoPendiente().filter((r) => { const [mid, i] = r.k.split(':'); return window.PRUEBAS_V5[mid]?.preguntas[+i]; }).slice(0, 5);
    const cuerpo = pend.length ? `<div class="space-y-4">${pend.map((r) => {
      const [mid, i] = r.k.split(':'); const q = window.PRUEBAS_V5[mid].preguntas[+i];
      return `<div class="rounded-lg border border-linea p-5" data-repaso="${r.k}">
        <p class="text-sm font-semibold text-tenue">${window.C.nombreModulo(mid)}${q.d ? ` · ${q.d}` : ''} · repaso ${r.nivel + 1} de 3</p>
        <p class="mt-1 text-[16px] font-medium leading-relaxed text-navy">${q.p}</p>
        <div class="mt-3 space-y-2">${q.o.map((o, j) => `<button data-op="${j}" class="block w-full rounded-md border border-linea px-3 py-2 text-left text-[15px] hover:border-navy">${o}</button>`).join('')}</div>
        <p class="explicacion mt-3 hidden text-[15px] leading-relaxed"></p></div>`;
    }).join('')}</div>` : `<p class="rounded-lg bg-suave p-5 text-[15px]">${E().repasoTotal() ? 'Hoy no te toca ninguna pregunta. Las siguientes llegarán en los próximos días.' : 'Aún no tienes preguntas en repaso. Aparecerán cuando falles alguna en las pruebas.'}</p>`;
    const t = window.VistaTarjetas ? window.VistaTarjetas.pendientes() : 0;
    return seccion('Repaso de hoy', 'Las preguntas que fallaste vuelven a los 2, 7 y 21 días. Recordar sin mirar es lo que fija lo aprendido.', cuerpo + `<p class="text-[15px]"><a href="#/tarjetas" class="font-medium text-accion underline">Tarjetas de repaso</a>${t ? ` · ${t} te tocan hoy` : ' · términos y preguntas de tus lecciones completadas'}</p>`, 'repaso');
  }

  const entregablesOk = () => Object.values(window.LECCIONES_V5).filter((L) => L.entregable && E().entregableCompetente(L.id, L.entregable.rubrica.length)).length;

  function hitos() {
    const hoy = E().hoy();
    return seccion('Hitos de carrera', 'Lo que convierte lo aprendido en un puesto: proyectos con resultados, LinkedIn, CV y entrevistas.',
      `<ol class="divide-y divide-linea rounded-lg border border-linea">${HITOS.map(([id, fecha, titulo, detalle, meta]) => {
        // Los hitos con meta se calculan solos: entregables en nivel competente o superior
        const ok = meta ? entregablesOk() >= meta : E().hito(id); const tarde = !ok && fecha < hoy;
        return `<li><label class="flex ${meta ? '' : 'cursor-pointer'} items-start gap-4 px-5 py-3 hover:bg-suave">
          <input type="checkbox" ${meta ? 'disabled' : `data-hito="${id}"`} ${ok ? 'checked' : ''} class="mt-1 h-4 w-4 accent-[#141414]">
          <span class="min-w-0 flex-1"><span class="block font-medium ${ok ? 'text-tenue line-through' : 'text-navy'}">${titulo}</span><span class="block text-sm text-tenue">${detalle}${meta ? ` Llevas <strong class="text-navy">${Math.min(entregablesOk(), meta)} de ${meta}</strong>.` : ''}</span></span>
          <span class="shrink-0 text-sm font-medium ${tarde ? 'text-[#B91C1C]' : 'text-tenue'}">${tarde ? 'Retrasado · ' : ''}${corta(fecha)}</span></label></li>`;
      }).join('')}</ol>`);
  }

  function ajustes(c) {
    return seccion('Ajusta tu plan', 'Si cambian tus horas o tu fecha, el plan se recalcula al momento y se guarda en tu cuenta.',
      `<form id="ajustes-plan" class="flex flex-wrap items-end gap-4 rounded-lg border border-linea p-5 text-sm">
        <label class="text-tenue">Fecha objetivo<input name="objetivo" type="date" required value="${c.plan.objetivo}" class="mt-1 block rounded border border-linea px-2 py-1.5 text-tinta"></label>
        <label class="text-tenue">Horas por semana<input name="horas" type="number" min="3" max="40" required value="${c.plan.horas}" class="mt-1 block w-28 rounded border border-linea px-2 py-1.5 text-tinta"></label>
        <button class="rounded-md bg-navy px-4 py-2 font-medium text-white hover:bg-navy2">Guardar</button>
        <p class="basis-full text-tenue">Incluye ${horas(BLOQUE_PROYECTO)} h/semana para el proyecto; el resto va a lecciones.</p></form>`);
  }

  // ---------- Render ----------
  function render(raiz) {
    const c = calculos();
    raiz.innerHTML = `${cabecera(c)}<div class="space-y-12">${semana(c)}${repaso()}${diagnostico()}${hitos()}${ajustes(c)}</div>`;
    // Repaso: responder, ver la explicación y pasar a la siguiente
    raiz.querySelectorAll('[data-repaso]').forEach((caja) => caja.querySelectorAll('[data-op]').forEach((b) => (b.onclick = () => {
      const k = caja.dataset.repaso; const [mid, i] = k.split(':'); const q = window.PRUEBAS_V5[mid].preguntas[+i];
      const ok = +b.dataset.op === q.c;
      caja.querySelectorAll('[data-op]').forEach((x) => { x.disabled = true; if (+x.dataset.op === q.c) x.classList.add('border-ok', 'border-2'); });
      if (!ok) b.classList.add('border-[#B91C1C]', 'border-2');
      const ex = caja.querySelector('.explicacion'); ex.classList.remove('hidden');
      ex.innerHTML = `<span class="font-semibold ${ok ? 'text-ok' : 'text-[#B91C1C]'}">${ok ? 'Correcto: vuelve más adelante.' : 'Vuelve a empezar su ciclo de repaso.'}</span> ${q.e} <button class="ml-1 font-medium text-accion underline" data-sig>Siguiente</button>`;
      E().responderRepaso(k, ok);
      ex.querySelector('[data-sig]').onclick = () => { render(raiz); document.getElementById('repaso')?.scrollIntoView(); };
    })));
    raiz.querySelectorAll('[data-hito]').forEach((x) => (x.onchange = () => { E().alternarHito(x.dataset.hito); render(raiz); }));
    raiz.querySelector('#ajustes-plan').onsubmit = (e) => {
      e.preventDefault(); const f = e.target;
      E().fijarPlan(f.objetivo.value, Math.max(3, Math.min(40, +f.horas.value || 9))); render(raiz);
    };
  }

  return { render, calculos };
})();
