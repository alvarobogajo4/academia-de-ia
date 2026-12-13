// Diagnóstico por familia de puesto (#/diagnostico). 16 preguntas: 8 transversales + 8 de la familia (window.DIAGNOSTICO,
// en lecciones/m01/diagnostico.js, protegido). Cada pregunta está ligada a una lección de la ruta crítica; sus competencias
// (LECCION_COMPETENCIAS) dan el resultado: qué dominas, qué reforzar y la primera lección recomendada.
// El último resultado se guarda en estado.diagnostico ({ f, r: { id: acierto }, t }).
window.VistaDiagnostico = (function () {
  const { esc } = window.C;
  const E = () => window.Estado;
  const RUTA = ['01', '13', '02', '03', '05', '15', '14', '04', '06', '10', '11', '09', '07', '08', '12'];   // mismo orden que Mi plan
  let familia = null; let respuestas = {}; let corregido = false;

  const nombre = (f) => window.FAMILIAS_ROL[f] || f;
  const comp = (id) => window.COMPETENCIAS.find((c) => c.id === id);
  // Posición de una lección en la ruta (para ordenar preguntas y recomendaciones)
  function posicion(lid) {
    const L = window.C.leccion(lid); if (!L) return 9999;
    return RUTA.indexOf(L.modulo) * 100 + window.C.leccionesDe(L.modulo).findIndex((x) => x.id === lid);
  }
  const preguntas = (f) => [...(window.DIAGNOSTICO.transversal || []), ...(window.DIAGNOSTICO[f] || [])].sort((a, b) => posicion(a.l) - posicion(b.l));
  const etiqueta = (lid) => { const L = window.C.leccion(lid); return L ? `${L.modulo}.${L.orden} · ${L.titulo}` : lid; };

  // Resultado por competencia: aciertos / preguntas de las lecciones que la trabajan
  function resultado(f, r) {
    const ps = preguntas(f); const porComp = {};
    ps.forEach((q) => (window.LECCION_COMPETENCIAS[q.l] || []).forEach((c) => {
      porComp[c] = porComp[c] || { n: 0, ok: 0 }; porComp[c].n++; if (r[q.id]) porComp[c].ok++;
    }));
    const lista = Object.entries(porComp).map(([c, v]) => ({ c, ...v, pct: Math.round((v.ok / v.n) * 100) })).sort((a, b) => a.pct - b.pct || a.c.localeCompare(b.c, 'es', { numeric: true }));
    // Lecciones de las preguntas falladas, en orden de ruta, sin las ya completadas
    const recomendadas = [...new Set(ps.filter((q) => !r[q.id]).map((q) => q.l))].filter((l) => !E().hecha(l)).sort((a, b) => posicion(a) - posicion(b));
    return { lista, recomendadas, aciertos: ps.filter((q) => r[q.id]).length, total: ps.length };
  }

  const estado = (pct) => (pct >= 75 ? ['Lo dominas', 'text-ok', 'bg-ok'] : pct >= 50 ? ['A medias', 'text-accion', 'bg-accion'] : ['A reforzar', 'text-ojo', 'bg-ojo']);

  function informe(f, r) {
    const R = resultado(f, r); const [primera, ...otras] = R.recomendadas;
    return `<section id="resultado" class="space-y-6">
      <div class="banda degradado sombra-marca print-color rounded-3xl bg-navy p-6 text-white sm:p-8">
        <p class="text-[13px] font-medium text-white/80">Tu resultado · ${esc(nombre(f))}</p>
        <p class="mt-1 font-serif text-[40px] leading-none">${R.aciertos} de ${R.total}</p>
        ${primera ? `<p class="mt-4 text-[15px] text-white/85">Empieza por</p>
          <a href="#/leccion/${primera}" class="mt-1 inline-block text-xl font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">${esc(etiqueta(primera))} <span class="flecha">→</span></a>`
        : `<p class="mt-4 text-[15px] text-white/90">No hay lecciones pendientes en lo que has fallado. Sigue con <a href="#/plan" class="underline">tu plan</a>.</p>`}
      </div>
      <div><h2 class="font-serif text-2xl text-navy">Tus competencias</h2>
        <p class="mt-1 text-[15px] text-tenue">El diagnóstico cubre la ruta crítica (módulos 01 a 06). El resto de competencias las ves en <a href="#/roles" class="text-accion hover:underline">Mi rol objetivo</a>.</p>
        <ul class="mt-4 divide-y divide-linea rounded-2xl border border-linea bg-white">${R.lista.map((x) => { const [t, cl, bg] = estado(x.pct); return `
          <li class="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_180px] sm:items-center">
            <div><p class="font-medium text-navy">${esc(comp(x.c)?.titulo || x.c)}</p><p class="text-sm ${cl}">${t} · ${x.ok} de ${x.n}</p></div>
            <div class="h-2 overflow-hidden rounded-full bg-suave"><div class="h-full rounded-full ${bg}" style="width:${Math.max(x.pct, 4)}%"></div></div></li>`; }).join('')}</ul></div>
      ${otras.length ? `<div><h2 class="font-serif text-2xl text-navy">Después</h2><ol class="mt-3 space-y-2">${otras.slice(0, 4).map((l) => `<li><a href="#/leccion/${l}" class="text-accion hover:underline">${esc(etiqueta(l))}</a></li>`).join('')}</ol></div>` : ''}
    </section>`;
  }

  function pregunta(q, i, f) {
    const elegida = respuestas[q.id];
    return `<fieldset class="rounded-2xl border border-linea bg-white p-5" data-q="${q.id}">
      <legend class="sr-only">Pregunta ${i + 1}</legend>
      <p class="text-[13px] text-tenue">${i + 1} de 16 · ${esc(etiqueta(q.l))}${q.id[0] === 't' ? '' : ` · ${esc(nombre(f))}`}</p>
      <p class="lectura mt-2 text-[17px] leading-relaxed text-tinta">${esc(q.p)}</p>
      <div class="mt-3 space-y-2">${q.o.map((o, j) => {
        const marca = corregido ? (j === q.c ? 'border-ok bg-ok/5' : j === elegida ? 'border-ojo bg-ojo/5' : 'border-linea') : (j === elegida ? 'border-accion bg-oro' : 'border-linea hover:border-navy');
        return `<label class="flex cursor-pointer gap-3 rounded-xl border px-4 py-3 text-[15px] ${marca}">
          <input type="radio" name="${q.id}" value="${j}" ${j === elegida ? 'checked' : ''} ${corregido ? 'disabled' : ''} class="mt-1 accent-[rgb(var(--accion))]">
          <span>${esc(o)}${corregido && j === q.c ? ' <span class="font-medium text-ok">✓ Correcta</span>' : ''}</span></label>`; }).join('')}</div>
      ${corregido ? `<p class="mt-3 text-[15px] text-tinta"><span class="font-semibold text-navy">Por qué:</span> ${esc(q.x)} <a href="#/leccion/${q.l}" class="text-accion hover:underline">Ir a la lección</a></p>` : ''}
    </fieldset>`;
  }

  function render(raiz) {
    if (!window.DIAGNOSTICO) {
      raiz.innerHTML = '<div class="max-w-2xl"><h1 class="font-serif text-4xl text-navy">Diagnóstico</h1><p class="mt-4 text-tenue">No se ha podido cargar el diagnóstico (va con el contenido del módulo 01). Recarga la página; si sigue igual, vuelve a entrar.</p></div>';
      return;
    }
    if (!familia) familia = window.Casos ? window.Casos.familia() : 'A';
    const f = familia; const qs = preguntas(f);
    const previo = E().diagnostico();
    const hay = previo.r && previo.f === f && !corregido && !Object.keys(respuestas).length;
    const faltan = qs.filter((q) => respuestas[q.id] === undefined).length;
    raiz.innerHTML = `<div class="max-w-3xl space-y-10">
      <header>
        <h1 class="font-serif text-5xl text-navy">Diagnóstico</h1>
        <p class="lectura mt-4 text-xl leading-relaxed text-tinta/80">Dieciséis preguntas de decisión, unos 8 minutos. Ocho son comunes y ocho, con encargos de tu puesto. Al final verás qué dominas, qué reforzar y por qué lección empezar.</p>
        <div class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-tenue">
          <label for="diag-familia">Tu puesto</label>
          <select id="diag-familia" class="rounded-full border border-linea bg-white px-3 py-1 text-sm text-navy">
            ${Object.keys(window.FAMILIAS_ROL).filter((x) => window.DIAGNOSTICO[x]).map((x) => `<option value="${x}" ${x === f ? 'selected' : ''}>${esc(nombre(x))}</option>`).join('')}</select>
          ${f !== 'A' ? '<span class="text-ojo">Preguntas de tu puesto pendientes de revisión por una persona del ámbito</span>' : ''}</div>
      </header>
      ${hay ? `<div class="space-y-4">${informe(f, previo.r)}<button id="diag-repetir" class="rounded-xl border border-linea px-5 py-3 text-sm font-medium text-navy hover:border-navy">Repetir el diagnóstico</button></div>`
        : `${corregido ? informe(f, Object.fromEntries(qs.map((q) => [q.id, respuestas[q.id] === q.c]))) + '<h2 class="font-serif text-2xl text-navy">Tus respuestas</h2>' : ''}
        <form id="diag-form" class="space-y-4">${qs.map((q, i) => pregunta(q, i, f)).join('')}
          ${corregido ? '<button type="button" id="diag-repetir" class="rounded-xl border border-linea px-5 py-3 text-sm font-medium text-navy hover:border-navy">Repetir el diagnóstico</button>'
          : `<div class="flex flex-wrap items-center gap-4 pt-2"><button type="submit" class="btn-pri rounded-xl px-6 py-3.5 font-extrabold" ${faltan ? 'disabled aria-disabled="true" style="opacity:.55;cursor:not-allowed"' : ''}>Ver mi resultado</button>
            <span class="text-sm text-tenue">${faltan ? `Te faltan ${faltan}` : 'Todo respondido'}</span></div>`}
        </form>`}
    </div>`;

    raiz.querySelector('#diag-familia').onchange = (e) => {
      familia = e.target.value; respuestas = {}; corregido = false;
      if (window.Casos) window.Estado.fijarFamilia(familia);   // la misma familia para los casos de las lecciones
      render(raiz);
    };
    const rep = raiz.querySelector('#diag-repetir');
    if (rep) rep.onclick = () => { respuestas = {}; corregido = false; E().guardarDiagnostico(f, null); render(raiz); window.scrollTo(0, 0); };
    const form = raiz.querySelector('#diag-form');
    if (form && !corregido) {
      form.onchange = (e) => { if (e.target.name) { respuestas[e.target.name] = +e.target.value; const y = window.scrollY; render(raiz); window.scrollTo(0, y); } };
      form.onsubmit = (e) => {
        e.preventDefault(); if (qs.some((q) => respuestas[q.id] === undefined)) return;
        corregido = true;
        E().guardarDiagnostico(f, Object.fromEntries(qs.map((q) => [q.id, respuestas[q.id] === q.c])));
        render(raiz); window.scrollTo(0, 0);
      };
    }
  }

  return { render, resultado };
})();
