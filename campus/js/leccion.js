// Vista de lección (formato v5). La misma función pinta la lección en pantalla y en el manual en PDF.
window.VistaLeccion = (function () {
  const { esc, dos, titulo, caja, tabla, plantilla, progreso } = window.C;

  const SECCIONES = [
    ['aprender', 'Qué vas a aprender'], ['idea', 'La idea'], ['como', 'Cómo se hace'], ['antes', 'Antes y después'],
    ['decision', 'Si te pasa esto…'], ['errores', 'Errores frecuentes'], ['practica', 'Ponlo en práctica'], ['esencial', 'Lo esencial'],
  ];

  // Visual de "La idea": tarjetas numeradas, tabla o flujo de pasos
  function visual(v) {
    if (!v) return '';
    const cab = v.titulo ? `<p class="pt-2 font-semibold text-navy">${v.titulo}</p>` : '';
    if (v.tipo === 'tabla') return cab + tabla(v.cab, v.filas, v.ancho);
    if (v.tipo === 'flujo') return cab + `<ol class="grid gap-3 sm:grid-cols-2 ${v.items.length > 4 ? '2xl:grid-cols-5' : 'xl:grid-cols-4'}">${v.items.map(([t, d], i) => `
      <li class="tarjeta relative rounded-lg border border-linea p-4"><p class="text-xs font-semibold text-accion">Paso ${i + 1}</p><p class="mt-1 font-semibold text-navy">${t}</p><p class="mt-1 text-sm leading-relaxed text-tenue">${d}</p></li>`).join('')}</ol>`;
    // tarjetas: [titulo, síntoma o descripción, arreglo]. numeros: false → sin numerar (cuando no son una secuencia)
    return cab + `<ol class="grid gap-3 sm:grid-cols-2 ${v.items.length > 4 ? '2xl:grid-cols-5' : 'xl:grid-cols-4'}">${v.items.map(([t, s, a], i) => `
      <li class="tarjeta flex flex-col rounded-lg border border-linea p-4">${v.numeros === false ? '' : `<span class="print-color mb-3 grid h-7 w-7 place-items-center rounded-full bg-navy text-xs font-semibold text-white">${i + 1}</span>`}
      <p class="font-semibold text-navy">${t}</p><p class="mt-1 text-sm leading-relaxed text-tenue">${s}</p>${a ? `<p class="mt-auto pt-3 text-sm font-medium text-ok">→ ${a}</p>` : ''}</li>`).join('')}</ol>`;
  }

  // Cuerpo completo de la lección. imprimir = true → todo desplegado y sin controles
  function cuerpo(L, imprimir = false) {
    if (L.formato === 10) return window.VistaLeccionV10.cuerpo(L, imprimir);
    if (L.sesiones) return window.VistaLeccionV7.cuerpo(L, imprimir);
    const id = L.id;
    const hechos = imprimir ? [] : progreso.practica(id);
    return `
    <section class="space-y-5">${titulo(imprimir ? `${id}-aprender` : 'aprender', 1, 'Qué vas a aprender')}
      <div class="grid gap-3 sm:grid-cols-3">${L.aprender.map(([t, d], i) => `
        <div class="tarjeta print-color rounded-lg p-5 ${i === 0 ? 'bg-navy text-white' : 'bg-suave'}"><p class="font-semibold ${i === 0 ? '' : 'text-navy'}">${t}</p><p class="mt-2 text-[15px] leading-relaxed ${i === 0 ? 'text-white/85' : 'text-tenue'}">${d}</p></div>`).join('')}
      </div></section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-idea` : 'idea', 2, 'La idea')}
      ${L.idea.texto.map((p) => `<p class="lectura max-w-[38rem] text-[18px] leading-[1.75]">${p}</p>`).join('')}
      ${visual(L.idea.visual)}
      ${L.idea.nota ? caja('consejo', L.idea.nota[0], L.idea.nota[1]) : ''}
    </section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-como` : 'como', 3, 'Cómo se hace')}
      <ol class="space-y-4">${L.pasos.map(([t, d], i) => `
        <li class="sin-corte flex gap-4"><span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-navy font-semibold text-navy">${i + 1}</span>
        <div><p class="font-semibold text-navy">${t}</p><p class="mt-1 max-w-3xl text-[15px] leading-relaxed text-tenue">${d}</p></div></li>`).join('')}
      </ol>
      ${L.regla ? caja('regla', 'Regla', L.regla) : ''}
      ${L.resuelto ? resuelto(L.resuelto) : ''}
    </section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-antes` : 'antes', 4, 'Antes y después')}
      <div class="space-y-3">${L.antesDespues.map(([a, d, n]) => `
        <div class="sin-corte grid overflow-hidden rounded-lg border border-linea md:grid-cols-[1fr_1.6fr]">
          <div class="print-color bg-suave p-4"><p class="text-xs font-semibold tracking-wide text-tenue">ANTES</p><p class="copiable mt-1 font-mono text-sm text-tenue">${esc(a)}</p></div>
          <div class="p-4"><p class="text-xs font-semibold tracking-wide text-ok">DESPUÉS</p><p class="copiable mt-1 font-mono text-sm leading-relaxed">${esc(d)}</p><p class="mt-2 text-xs font-medium text-accion">${n}</p></div>
        </div>`).join('')}
      </div></section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-decision` : 'decision', 5, 'Si te pasa esto…')}
      ${tabla(L.decision.cab || ['Si te pasa…', 'Haz esto'], L.decision.filas)}
      ${L.alarma ? caja('ojo', 'Señal de alarma', L.alarma) : ''}
      ${imprimir ? '' : decideTu(L)}
    </section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-errores` : 'errores', 6, 'Errores frecuentes')}
      ${tabla(['Error', 'Qué hacer'], L.errores)}
    </section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-practica` : 'practica', 7, 'Ponlo en práctica')}
      <p class="text-[15px] text-tenue">Con tu propio trabajo.${imprimir ? '' : ' Marca cada ejercicio al terminarlo.'}</p>
      <div class="space-y-3">${L.practica.map(([t, d, m], i) => `
        <label class="sin-corte flex cursor-pointer gap-4 rounded-lg border border-linea p-4 hover:border-navy">
          ${imprimir ? '<span class="mt-1 h-4 w-4 shrink-0 rounded border-2 border-navy"></span>' : `<input type="checkbox" data-practica="${i}" ${hechos.includes(i) ? 'checked' : ''} class="mt-1 h-5 w-5 shrink-0 accent-[#1E7A4C]">`}
          <span><span class="font-semibold text-navy">${dos(i + 1)} · ${t}</span> <span class="text-sm text-tenue">· ${m} min</span>
          <span class="mt-1 block text-[15px] leading-relaxed text-tenue">${d}</span></span></label>`).join('')}
      </div>
      ${L.entregable ? entregable(L, imprimir) : ''}</section>

    <section class="space-y-5">${titulo(imprimir ? `${id}-esencial` : 'esencial', 8, 'Lo esencial')}
      <div class="sin-corte print-color rounded-lg bg-navy p-6 text-white"><ul class="space-y-2 text-[15px] leading-relaxed">${L.esencial.resumen.map((r) => `<li class="flex gap-3"><span class="text-white/50">—</span><span>${r}</span></li>`).join('')}</ul></div>
      ${L.esencial.tabla ? `<p class="pt-2 font-semibold text-navy">${L.esencial.tabla.titulo}</p>${tabla(L.esencial.tabla.cab, L.esencial.tabla.filas)}` : ''}
      ${imprimir ? `<div class="grid gap-4 ${L.esencial.plantillas.length > 2 ? 'xl:grid-cols-2' : ''}">${L.esencial.plantillas.map((p) => plantilla(p)).join('')}</div>` : plantillasPlegadas(L)}
      ${imprimir ? '' : `<p class="pt-4 font-semibold text-navy">Repaso: responde antes de abrir</p>
      <div class="space-y-2">${L.repaso.map(([p, r]) => `
        <details class="rounded-lg border border-linea"><summary class="cursor-pointer px-4 py-3 text-[15px] font-medium hover:text-accion">${p}</summary>
        <p class="border-t border-linea bg-suave px-4 py-3 text-[15px] text-tinta">${r}</p></details>`).join('')}</div>`}
    </section>

    <section class="${imprimir ? 'space-y-4' : 'border-t border-linea pt-8'}">
      ${imprimir ? `<h3 class="font-serif text-xl font-semibold text-navy">Para ir más allá</h3>` : `<details><summary class="cursor-pointer font-serif text-xl font-semibold text-navy">Para ir más allá <span class="font-sans text-sm font-normal text-tenue">· matices y casos avanzados</span></summary>`}
        <div class="${imprimir ? '' : 'mt-5'} space-y-4">${L.masAlla.map(([t, d]) => `<div class="sin-corte"><p class="font-semibold text-navy">${t}</p><p class="mt-1 max-w-3xl text-[15px] leading-relaxed text-tenue">${d}</p></div>`).join('')}</div>
      ${imprimir ? '' : '</details>'}
      <p class="mt-6 text-sm text-tenue">Fuentes: ${L.fuentes.map(([n, u]) => `<a class="text-accion hover:underline" href="${u}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}</p>
    </section>`;
  }

  // Ejemplo resuelto (formato v6): una situación, las decisiones del experto con su porqué y el resultado copiable.
  // resuelto = { titulo, situacion, decisiones: [[pregunta, decisión]], resultado: { donde, nombre, texto }, clave }
  function resuelto(R) {
    return `<div class="sin-corte overflow-hidden rounded-lg border border-navy">
      <div class="print-color bg-navy px-5 py-3 text-white"><p class="text-xs font-semibold text-white/70">Ejemplo resuelto · así lo piensa un experto</p><p class="font-semibold">${R.titulo}</p></div>
      <div class="space-y-4 p-5">
        <p class="max-w-3xl text-[15px] leading-relaxed">${R.situacion}</p>
        <ol class="space-y-3">${R.decisiones.map(([p, d], i) => `<li class="flex gap-3"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-suave text-xs font-semibold text-navy">${i + 1}</span>
          <div><p class="text-[15px] font-semibold text-navy">${p}</p><p class="mt-0.5 max-w-3xl text-[15px] leading-relaxed text-tenue">${d}</p></div></li>`).join('')}</ol>
        ${R.resultado ? plantilla({ tipo: 'Resultado', ...R.resultado }) : ''}
        ${R.clave ? `<p class="text-[15px]"><span class="font-semibold text-ok">Por qué funciona:</span> ${R.clave}</p>` : ''}
      </div></div>`;
  }

  // El prompt de revisión lleva la rúbrica completa (marcador {rubrica}): una sola fuente para la tabla y el prompt
  const textoRevision = (En) => En.revisar.replace('{rubrica}', En.rubrica.map(([c, a, b, d], i) => `${i + 1}. ${c}\n   Insuficiente: ${a}\n   Competente: ${b}\n   Experto: ${d}`).join('\n'));

  // Entregable con rúbrica (formato v6): lo que se entrega, la rúbrica de tres niveles con autoevaluación y el prompt de revisión.
  // entregable = { titulo, enunciado, entrega: [..], rubrica: [[criterio, insuficiente, competente, experto]], revisar }
  function entregable(L, imprimir) {
    const En = L.entregable; const N = window.Estado.NIVELES; const mios = imprimir ? {} : window.Estado.entregable(L.id);
    const ok = !imprimir && window.Estado.entregableCompetente(L.id, En.rubrica.length);
    const celda = (i, n, txt) => imprimir ? `<td class="border-t border-linea p-3 align-top">${txt}</td>`
      : `<td class="border-t border-linea p-2 align-top"><button data-nivel="${i}:${n}" class="h-full w-full rounded-md border p-2 text-left text-sm leading-snug ${mios[i] === n ? 'border-navy bg-navy text-white' : 'border-transparent hover:border-linea'}">${txt}</button></td>`;
    return `<div class="sin-corte mt-6 space-y-4 rounded-lg border-2 ${ok ? 'border-ok' : 'border-navy'} p-5">
      <div class="flex flex-wrap items-baseline justify-between gap-2"><p class="font-serif text-xl font-semibold text-navy">Entregable · ${En.titulo}</p>
        <span class="text-sm ${ok ? 'font-semibold text-ok' : 'text-tenue'}">${ok ? '✓ Competente: guárdalo en tu portafolio' : 'Cuenta para tu portafolio y para Mi rol objetivo'}</span></div>
      <p class="max-w-3xl text-[15px] leading-relaxed">${En.enunciado}</p>
      <div><p class="text-sm font-semibold text-navy">Qué entregas</p><ul class="mt-1 list-disc space-y-1 pl-5 text-[15px] text-tenue">${En.entrega.map((e) => `<li>${e}</li>`).join('')}</ul></div>
      <div><p class="text-sm font-semibold text-navy">Rúbrica${imprimir ? '' : ' · pulsa el nivel que alcanza tu entregable en cada criterio'}</p>
        ${imprimir ? '' : `<div class="mt-2 space-y-3 sm:hidden">${En.rubrica.map(([c, ...niv], i) => `<div class="rounded-lg border border-linea p-3"><p class="font-medium text-navy">${c}</p>
          <div class="mt-2 space-y-1.5">${niv.map((t, n) => `<button data-nivel="${i}:${n}" class="block w-full rounded-md border p-2 text-left text-sm leading-snug ${mios[i] === n ? 'border-navy bg-navy text-white' : 'border-linea'}"><span class="font-semibold">${N[n]}:</span> ${t}</button>`).join('')}</div></div>`).join('')}</div>`}
        <div class="mt-2 overflow-x-auto rounded-lg border border-linea ${imprimir ? '' : 'hidden sm:block'}"><table class="w-full min-w-[640px] text-left text-[15px]">
          <thead class="print-color bg-suave text-sm"><tr><th class="p-3 font-semibold text-navy">Criterio</th>${N.map((n) => `<th class="p-3 font-semibold text-navy">${n}</th>`).join('')}</tr></thead>
          <tbody>${En.rubrica.map(([c, ...niv], i) => `<tr><td class="border-t border-linea p-3 align-top font-medium text-navy">${c}</td>${niv.map((t, n) => celda(i, n, t)).join('')}</tr>`).join('')}</tbody></table></div></div>
      ${En.revisar ? plantilla({ tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Revisión de tu entregable con la rúbrica', uso: 'Pega tu entregable donde se indica: Claude lo puntúa criterio a criterio y te dice qué mejorar.', texto: textoRevision(En) }) : ''}
    </div>`;
  }

  // «Decide tú»: los casos de las pruebas que pertenecen a esta lección (campo d = «MM.O · Dx»).
  // Se buscan en todas las pruebas: una lección fusionada conserva sus casos en la prueba de su módulo de origen.
  function casos(L) {
    const etiqueta = window.C.etiqueta(L);
    return Object.entries(window.PRUEBAS_V5).flatMap(([mid, P]) => P.preguntas.map((q, i) => ({ ...q, i, mid })))
      .filter((q) => (q.d || '').split(' · ')[0] === etiqueta);
  }
  function decideTu(L) {
    const cs = casos(L); if (!cs.length) return '';
    return `<div class="space-y-4 pt-2"><p class="font-semibold text-navy">Decide tú <span class="font-normal text-tenue">· ${cs.length} ${cs.length === 1 ? 'caso' : 'casos'} con corrección al momento</span></p>
      ${cs.map((q) => `<div class="rounded-lg border border-linea p-5" data-caso="${q.i}" data-mid="${q.mid}">
        <p class="text-[16px] font-medium leading-relaxed text-navy">${q.p}</p>
        <div class="mt-3 space-y-2">${q.o.map((o, j) => `<button data-op="${j}" class="block w-full rounded-md border border-linea px-3 py-2 text-left text-[15px] hover:border-navy">${o}</button>`).join('')}</div>
        <p class="explicacion mt-3 hidden text-[15px] leading-relaxed"></p></div>`).join('')}</div>`;
  }

  // Decide tú: corrección al momento; si fallas, la pregunta pasa al repaso espaciado de Mi plan
  function activarCasos(raiz) {
    raiz.querySelectorAll('[data-caso]').forEach((caja) => caja.querySelectorAll('[data-op]').forEach((b) => (b.onclick = () => {
      const i = +caja.dataset.caso; const mid = caja.dataset.mid; const q = window.PRUEBAS_V5[mid].preguntas[i]; const ok = +b.dataset.op === q.c;
      caja.querySelectorAll('[data-op]').forEach((x) => { x.disabled = true; if (+x.dataset.op === q.c) x.classList.add('border-ok', 'border-2'); });
      if (!ok) { b.classList.add('border-[#B91C1C]', 'border-2'); window.Estado.registrarFallos(mid, [i]); }
      const ex = caja.querySelector('.explicacion'); ex.classList.remove('hidden');
      ex.innerHTML = `<span class="font-semibold ${ok ? 'text-ok' : 'text-[#B91C1C]'}">${ok ? 'Correcto.' : 'No es esa: irá a tu repaso.'}</span> ${q.e}`;
    })));
  }

  // Una plantilla principal a la vista; las secundarias (secundaria: true) plegadas y siempre en la Biblioteca
  function plantillasPlegadas(L) {
    const ps = L.esencial.plantillas; const prin = ps.filter((p) => !p.secundaria); const sec = ps.filter((p) => p.secundaria);
    return `<div class="space-y-4">${prin.map((p) => plantilla(p)).join('')}
      ${sec.length ? `<details class="rounded-lg border border-linea"><summary class="cursor-pointer px-4 py-3 text-[15px] font-medium text-navy">Más plantillas de esta lección (${sec.length}) · también en la Biblioteca</summary><div class="space-y-4 border-t border-linea p-4">${sec.map((p) => plantilla(p)).join('')}</div></details>` : ''}</div>`;
  }

  // Contenido del panel "Lo esencial"
  function panelEsencial(L) {
    return `
      <div><p class="text-sm font-semibold text-accion">${window.C.nombreModulo(L.modulo)} · Lección ${window.C.esOpcional(L.id) ? 'opcional ' : ''}${L.orden}</p><p class="font-serif text-2xl font-semibold text-navy">${L.titulo}</p></div>
      <ul class="space-y-2 text-[15px] leading-relaxed">${L.esencial.resumen.map((r) => `<li class="flex gap-3"><span class="text-navy">—</span><span>${r}</span></li>`).join('')}</ul>
      ${L.esencial.tabla ? `<div><p class="mb-2 font-semibold text-navy">${L.esencial.tabla.titulo}</p>${tabla(L.esencial.tabla.cab, L.esencial.tabla.filas, 0)}</div>` : ''}
      <div class="space-y-3"><p class="font-semibold text-navy">Plantillas</p>${plantillasPlegadas(L)}</div>`;
  }

  function render(L, raiz, etapa) {
    if (L.formato === 10) return window.VistaLeccionV10.render(L, raiz, etapa);
    if (L.sesiones) return window.VistaLeccionV7.render(L, raiz, etapa);
    const M = window.C.modulo(L.modulo);
    const opcional = window.C.esOpcional(L.id);
    const hermanas = opcional ? window.C.opcionalesDe(L.modulo) : window.C.leccionesDe(L.modulo);
    const pos = hermanas.findIndex((x) => x.id === L.id);
    const ant = hermanas[pos - 1], sig = hermanas[pos + 1];
    const hecha = progreso.hecha(L.id);
    raiz.innerHTML = `
    <div class="flex gap-10">
      <main class="min-w-0 flex-1">
        <header class="mb-10 border-b border-linea pb-8">
          <p class="text-sm font-semibold text-accion">${window.C.nombreModulo(L.modulo)} · ${opcional ? `Lección opcional ${L.orden} <span class="font-normal text-tenue">· ampliación: no cuenta para tu avance ni para tu plan</span>` : `Lección ${L.orden} de ${hermanas.length}`}</p>
          <h1 class="mt-3 font-serif text-5xl text-navy sm:text-7xl">${L.titulo}</h1>
          <p class="lectura mt-4 max-w-2xl text-xl leading-relaxed text-tinta/80">${L.subtitulo}</p>
          <div class="mt-6 flex flex-wrap gap-x-8 gap-y-3">${[[`${L.minutos} min`, 'de lectura'], [`${L.minPractica} min`, 'de práctica'], [L.esencial.plantillas.length, L.esencial.plantillas.length === 1 ? 'plantilla' : 'plantillas'], ...(L.entregable ? [[1, 'entregable con rúbrica']] : [])]
            .map(([c, e]) => `<div><p class="cifra text-[28px] text-navy">${c}</p><p class="mt-1 text-[13px] text-tenue">${e}</p></div>`).join('')}</div>
          ${window.C.superficies(L).length ? `<p class="mt-5 flex flex-wrap items-center gap-2 text-sm text-tenue"><span>Sus prompts se usan en:</span>${window.C.superficies(L).map(window.C.sello).join('')}<a href="#/leccion/01-00" class="ml-1 text-accion hover:underline">¿Qué significa?</a></p>` : ''}
          <p class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-tenue">
            ${(L.dominios || []).map((d) => `<span title="${window.DOMINIOS[d]}">Certificación · ${d}</span>`).join('')}
          </p>
          ${(window.LECCION_COMPETENCIAS?.[L.id] || []).length ? `<p class="mt-2 flex flex-wrap items-center gap-2 text-sm"><a href="#/roles" class="text-tenue hover:text-accion">Competencias:</a>${window.LECCION_COMPETENCIAS[L.id].map((c) => `<span class="rounded-full bg-suave px-2.5 py-0.5 text-navy">${c} · ${window.COMPETENCIAS.find((x) => x.id === c).titulo}</span>`).join('')}</p>` : ''}
        </header>
        <div class="space-y-14">${cuerpo(L)}</div>
        <footer class="mt-14 space-y-6 border-t border-linea pt-8">
          <button id="completar" class="w-full rounded-md px-4 py-3 font-medium sm:w-auto ${hecha ? 'border border-ok text-ok' : 'bg-ok text-white hover:bg-ok/90'}">${hecha ? '✓ Lección completada · desmarcar' : 'Marcar la lección como completada'}</button>
          <nav class="grid gap-3 sm:grid-cols-2">
            ${ant ? `<a href="#/leccion/${ant.id}" class="rounded-lg border border-linea p-4 hover:border-navy"><span class="text-xs text-tenue">← Anterior</span><span class="mt-1 block font-medium text-navy">${ant.titulo}</span></a>` : '<span></span>'}
            ${sig ? `<a href="#/leccion/${sig.id}" class="rounded-lg border border-linea p-4 text-right hover:border-navy"><span class="text-xs text-tenue">Siguiente →</span><span class="mt-1 block font-medium text-navy">${sig.titulo}</span></a>`
                  : opcional ? `<a href="#/modulo/${L.modulo}" class="rounded-lg border border-linea p-4 text-right hover:border-navy"><span class="text-xs text-tenue">Volver →</span><span class="mt-1 block font-medium text-navy">Módulo ${M.id} · ${M.titulo}</span></a>`
                  : `<a href="#/prueba/${L.modulo}" class="rounded-lg border border-navy bg-navy p-4 text-right text-white hover:bg-navy2"><span class="text-xs text-white/70">Para terminar →</span><span class="mt-1 block font-medium">Prueba del módulo ${M.id}</span></a>`}
          </nav>
        </footer>
      </main>
      <aside class="hidden w-56 shrink-0 xl:block">
        <div class="sticky top-24 text-sm">
          <p class="mb-3 font-semibold text-navy">En esta lección</p>
          <ol id="indice" class="space-y-2 border-l border-linea">${SECCIONES.map(([sid, t]) => `<li><a href="#/leccion/${L.id}/${sid}" class="-ml-px block border-l-2 border-transparent pl-4 text-tenue hover:border-navy hover:text-navy" data-id="${sid}">${t}</a></li>`).join('')}</ol>
        </div>
      </aside>
    </div>`;

    // Interacción
    raiz.querySelector('#completar').onclick = () => { progreso.alternar(L.id); render(L, raiz); window.App.lateral(); };
    raiz.querySelectorAll('[data-practica]').forEach((c) => (c.onchange = () => progreso.marcarPractica(L.id, +c.dataset.practica, c.checked)));
    // Autoevaluación del entregable: se guarda y se vuelve a pintar en el mismo sitio
    raiz.querySelectorAll('[data-nivel]').forEach((b) => (b.onclick = () => {
      const [i, n] = b.dataset.nivel.split(':').map(Number); const y = window.scrollY;
      window.Estado.fijarNivel(L.id, i, n); render(L, raiz); window.scrollTo(0, y);
    }));
    activarCasos(raiz);
    const enlaces = raiz.querySelectorAll('#indice a');
    const obs = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      enlaces.forEach((a) => { const act = a.dataset.id === en.target.id; a.classList.toggle('border-navy', act); a.classList.toggle('text-navy', act); a.classList.toggle('font-medium', act); });
    }), { rootMargin: '-20% 0px -70% 0px' });
    SECCIONES.forEach(([sid]) => { const el = document.getElementById(sid); if (el) obs.observe(el); });
  }

  return { render, cuerpo, panelEsencial, SECCIONES, visual, resuelto, entregable, decideTu, activarCasos, plantillasPlegadas };
})();
