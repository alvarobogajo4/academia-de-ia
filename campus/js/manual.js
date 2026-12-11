// Manual del módulo: documento de estudio para imprimir o guardar en PDF (Ctrl+P → Guardar como PDF).
// Se genera con los mismos datos y la misma función que las lecciones: si una lección cambia, el manual también.
window.VistaManual = (function () {
  const { esc, dos, tabla } = window.C;

  function render(mid, raiz) {
    const M = window.C.modulo(mid);
    const Ls = window.C.leccionesDe(mid);
    const P = window.PRUEBAS_V5[mid];
    const glosario = Ls.flatMap((L) => L.glosario || []).sort((a, b) => a[0].localeCompare(b[0], 'es'));
    const minutos = Ls.reduce((s, L) => s + L.minutos + (L.minPractica || 0), 0);
    const hoy = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });

    raiz.innerHTML = `
    <div class="no-imprimir mb-8 flex flex-wrap items-center gap-3 rounded-lg border border-linea bg-suave px-5 py-4">
      <p class="text-[15px] text-tinta"><span class="font-semibold text-navy">Manual · ${window.C.nombreModulo(mid)}.</span> Pulsa el botón y elige «Guardar como PDF» (o tu impresora). Formato A4.</p>
      <button id="imprimir" class="ml-auto rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy2">Descargar PDF</button>
    </div>

    <article class="mx-auto max-w-4xl">
      <!-- Portada -->
      <section class="banda degradado curva print-color relative flex min-h-[85vh] flex-col justify-between overflow-hidden rounded-3xl bg-navy p-10 text-white sm:p-14">
        <p class="text-sm font-semibold tracking-wide text-white/70">ACADEMIA DE IA · MÁSTER EN ARQUITECTURA DE IA</p>
        <div>
          <p class="font-serif text-7xl font-semibold text-white/25">${mid}</p>
          <h1 class="mt-2 font-serif text-5xl font-semibold leading-tight">${M.titulo}</h1>
          <p class="mt-4 max-w-xl font-serif text-2xl text-white/80">${M.lema}</p>
        </div>
        <div class="flex flex-wrap justify-between gap-4 text-sm text-white/70"><span>Manual de estudio · ${Ls.length} lecciones · unas ${Math.round(minutos / 60)} h de estudio y práctica</span><span>${hoy}</span></div>
      </section>

      <!-- Cómo usarlo, objetivos e índice -->
      <section class="salto space-y-8 pt-10">
        <div class="space-y-3">
          <h2 class="font-serif text-3xl font-semibold text-navy">Al terminar este módulo sabrás…</h2>
          <ol class="space-y-2">${(M.objetivos || []).map((o, i) => `<li class="flex gap-3 text-[15px] leading-relaxed"><span class="font-semibold text-accion">${i + 1}.</span><span>${o}</span></li>`).join('')}</ol>
        </div>
        <div class="space-y-3">
          <h2 class="font-serif text-3xl font-semibold text-navy">Índice</h2>
          <ol class="divide-y divide-linea border-y border-linea">${Ls.map((L) => `
            <li class="flex items-baseline gap-4 py-3"><span class="font-semibold text-tenue">${mid}.${L.orden}</span>
            <span class="flex-1"><span class="font-medium text-navy">${L.titulo}</span><span class="block text-sm text-tenue">${L.subtitulo}</span></span>
            <span class="text-sm text-tenue">${L.minutos + (L.minPractica || 0)} min</span></li>`).join('')}
            <li class="flex gap-4 py-3"><span class="font-semibold text-tenue">—</span><span class="flex-1 font-medium text-navy">Autoevaluación, soluciones y glosario</span></li>
          </ol>
        </div>
        <div class="sin-corte rounded-lg border border-linea p-5 text-[15px] leading-relaxed">
          <p class="font-semibold text-navy">Cómo estudiar con este manual</p>
          <ol class="mt-2 list-decimal space-y-1 pl-5 text-tenue">
            <li>Lee «Qué vas a aprender» y «La idea» de una lección. Cierra el manual y explica la idea con tus palabras.</li>
            <li>Haz los ejercicios de «Ponlo en práctica» con tu propio trabajo, no con ejemplos inventados.</li>
            <li>Al día siguiente, responde la autoevaluación de esa lección sin mirar. Repite al cabo de una semana.</li>
          </ol>
        </div>
      </section>

      <!-- Lecciones -->
      ${Ls.map((L) => `
      <section class="salto space-y-10 pt-10">
        <header class="border-b-2 border-navy pb-5">
          <p class="text-sm font-semibold text-accion">Lección ${mid}.${L.orden} · ${L.minutos} min de lectura · ${L.minPractica} min de práctica${(L.dominios || []).length ? ` · Certificación ${L.dominios.join(', ')}` : ''}</p>
          <h2 class="mt-1 font-serif text-4xl font-semibold text-navy">${L.titulo}</h2>
          <p class="mt-2 font-serif text-lg text-tenue">${L.subtitulo}</p>
        </header>
        ${window.VistaLeccion.cuerpo(L, true)}
      </section>`).join('')}

      <!-- Autoevaluación -->
      <section class="salto space-y-6 pt-10">
        <h2 class="font-serif text-3xl font-semibold text-navy">Autoevaluación</h2>
        <p class="text-[15px] text-tenue">Responde por escrito antes de mirar las soluciones. Si fallas una, vuelve a «La idea» de esa lección.</p>
        ${Ls.map((L) => `<div class="sin-corte space-y-2"><p class="font-semibold text-navy">${mid}.${L.orden} · ${L.titulo}</p>
          <ol class="list-decimal space-y-2 pl-5 text-[15px]">${(L.repaso || []).map(([p]) => `<li>${p}<div class="mt-2 h-10 border-b border-dashed border-linea"></div></li>`).join('')}</ol></div>`).join('')}
        ${P ? `<div class="space-y-3 pt-4"><p class="font-semibold text-navy">Prueba del módulo (${window.App.preguntasPrueba(mid).length} preguntas)</p>
          <ol class="list-decimal space-y-4 pl-5 text-[15px]">${window.App.preguntasPrueba(mid).map((q) => `<li class="sin-corte">${q.p}<ul class="mt-2 space-y-1">${q.o.map((o, j) => `<li class="flex gap-2"><span class="font-semibold text-tenue">${'abcd'[j]})</span>${o}</li>`).join('')}</ul></li>`).join('')}</ol></div>` : ''}
      </section>

      <section class="salto space-y-6 pt-10">
        <h2 class="font-serif text-3xl font-semibold text-navy">Soluciones</h2>
        ${Ls.map((L) => `<div class="sin-corte space-y-2"><p class="font-semibold text-navy">${mid}.${L.orden} · ${L.titulo}</p>
          <ol class="list-decimal space-y-1 pl-5 text-[15px] text-tenue">${(L.repaso || []).map(([, r]) => `<li>${r}</li>`).join('')}</ol></div>`).join('')}
        ${P ? `<div class="space-y-2 pt-2"><p class="font-semibold text-navy">Prueba del módulo</p>
          <ol class="list-decimal space-y-1 pl-5 text-[15px] text-tenue">${window.App.preguntasPrueba(mid).map((q) => `<li><span class="font-semibold text-tinta">${'abcd'[q.c]})</span> ${q.e}</li>`).join('')}</ol></div>` : ''}
      </section>

      ${glosario.length ? `<section class="salto space-y-6 pt-10">
        <h2 class="font-serif text-3xl font-semibold text-navy">Glosario</h2>
        <dl class="divide-y divide-linea border-y border-linea">${glosario.map(([t, d]) => `<div class="sin-corte grid gap-1 py-3 sm:grid-cols-[12rem_1fr]"><dt class="font-semibold text-navy">${t}</dt><dd class="text-[15px] text-tenue">${d}</dd></div>`).join('')}</dl>
      </section>` : ''}

      <section class="sin-corte space-y-2 pt-10 text-sm text-tenue">
        <p class="font-semibold text-navy">Fuentes del módulo</p>
        <ul class="space-y-1">${[...new Map(Ls.flatMap((L) => L.fuentes).map(([n, u]) => [u, n])).entries()].map(([u, n]) => `<li>${esc(n)} — ${esc(u)}</li>`).join('')}</ul>
      </section>
    </article>`;

    raiz.querySelector('#imprimir').onclick = () => window.print();
  }

  // Un tema suelto para subrayar (2026-12-09, pedido por el alumno): A4 con margen ancho a la derecha para notas,
  // todas las etapas con las piezas resueltas, repaso con espacio para responder y soluciones al final.
  function tema(lid, raiz) {
    const L = window.C.leccion(lid);
    const hoy = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    raiz.innerHTML = `
    <div class="no-imprimir mb-8 flex flex-wrap items-center gap-3 rounded-lg border border-linea bg-suave px-5 py-4">
      <p class="text-[15px] text-tinta"><span class="font-semibold text-navy">Para subrayar.</span> Pulsa el botón y elige «Guardar como PDF». Sale en A4, con un margen ancho a la derecha para tus notas.</p>
      <button id="imprimir" class="ml-auto rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy2">Descargar PDF</button>
      <a href="#/leccion/${L.id}" class="text-sm font-medium text-accion hover:underline">Volver al tema</a>
    </div>
    <article class="margen-notas mx-auto max-w-4xl space-y-10 overflow-x-auto">
      <header class="border-b-2 border-navy pb-5">
        <p class="text-sm font-semibold text-accion">Tema ${window.C.etiqueta(L)} · ${L.minutos} min${L.minPractica ? ` de lectura · ${L.minPractica} min de práctica` : ''} · ${hoy}</p>
        <h1 class="mt-1 font-serif text-4xl font-semibold text-navy">${L.titulo}</h1>
        <p class="mt-2 font-serif text-lg text-tenue">${L.subtitulo || ''}</p>
      </header>
      ${window.VistaLeccion.cuerpo(L, true)}
      <section class="salto space-y-4 pt-6">
        <h2 class="font-serif text-3xl font-semibold text-navy">Repaso sin mirar</h2>
        <ol class="list-decimal space-y-3 pl-5 text-[15px]">${(L.repaso || []).map(([p]) => `<li class="sin-corte">${p}<div class="mt-2 h-12 border-b border-dashed border-linea"></div></li>`).join('')}</ol>
        <h2 class="pt-6 font-serif text-2xl font-semibold text-navy">Soluciones</h2>
        <ol class="list-decimal space-y-1 pl-5 text-[15px] text-tenue">${(L.repaso || []).map(([, r]) => `<li>${r}</li>`).join('')}</ol>
      </section>
      ${(L.glosario || []).length ? `<section class="sin-corte space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Glosario</h2>
        <dl class="divide-y divide-linea border-y border-linea">${L.glosario.map(([t, d]) => `<div class="grid gap-1 py-2 sm:grid-cols-[12rem_1fr]"><dt class="font-semibold text-navy">${t}</dt><dd class="text-[15px]">${d}</dd></div>`).join('')}</dl></section>` : ''}
      <section class="sin-corte space-y-2 text-sm text-tenue"><p class="font-semibold text-navy">Fuentes</p>
        <ul class="space-y-1">${(L.fuentes || []).map(([n, u]) => `<li>${esc(n)} — ${esc(u)}</li>`).join('')}</ul></section>
    </article>`;
    raiz.querySelector('#imprimir').onclick = () => window.print();
  }

  return { render, tema };
})();
