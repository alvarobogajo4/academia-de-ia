// Piezas visuales compartidas por todas las lecciones.
// Formato de una lección: encargo → concepto (por qué / cuándo) → práctica → reto.
// Uso en un módulo: const { encargo, porQueCuando, ... } = window.Piezas;

window.Piezas = (function () {
  const codigo = (texto) =>
    `<code class="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[13px] text-tinta">${texto}</code>`;

  // El problema real que abre la lección
  const encargo = ({ cita, quien, texto }) => `
    <section class="rounded-lg border border-senal/30 bg-senal/5 p-6">
      <p class="text-sm font-medium text-senal">El encargo</p>
      <p class="mt-2 text-lg text-white">“${cita}”</p>
      <p class="mt-1 text-sm text-tenue">${quien}</p>
      ${texto ? `<p class="mt-4 leading-relaxed text-tinta/90">${texto}</p>` : ''}
    </section>`;

  // Magia Explicada: por qué y cuándo
  const porQueCuando = (porque, cuando) => `
    <div class="grid gap-3 sm:grid-cols-2">
      <div class="rounded-lg border border-borde bg-panel p-4">
        <p class="text-sm font-medium text-white">Por qué</p>
        <p class="mt-1 leading-relaxed text-tinta/90">${porque}</p>
      </div>
      <div class="rounded-lg border border-borde bg-panel p-4">
        <p class="text-sm font-medium text-white">Cuándo</p>
        <p class="mt-1 leading-relaxed text-tinta/90">${cuando}</p>
      </div>
    </div>`;

  // Bloque de explicación con título
  const caja = (titulo, cuerpo) => `
    <div class="rounded-lg border border-borde bg-panel p-5">
      ${titulo ? `<p class="font-medium text-white">${titulo}</p>` : ''}
      <div class="mt-2 space-y-2 leading-relaxed text-tenue">${cuerpo}</div>
    </div>`;

  // Subtítulo dentro de la lección
  const apartado = (titulo) => `<h2 class="font-display text-2xl font-semibold text-white">${titulo}</h2>`;

  // Contenedor de práctica interactiva
  const practica = (titulo, cuerpo) => `
    <div class="rounded-lg border border-senal/30 bg-panel">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Práctica</p>
        <p class="text-white">${titulo}</p>
      </div>
      ${cuerpo}
    </div>`;

  // Reto final: lo que el alumno hace fuera de la web, en su proyecto real
  const reto = (texto) => `
    <section class="rounded-lg border border-dashed border-tenue/40 p-5">
      <p class="text-sm font-medium text-white">Reto para tu proyecto</p>
      <p class="mt-1 leading-relaxed text-tenue">${texto}</p>
    </section>`;

  const fuente = (texto) => `<p class="text-xs text-tenue/60">Fuente: ${texto}</p>`;

  // ---------- Test de opción múltiple ----------
  // preguntas: [{ p, o: [opciones], ok: índice correcto, porque }]
  const test = {
    html: () => `<div class="test space-y-4"></div><div class="test-resultado"></div>`,
    init(raiz, preguntas, alAprobar) {
      const zona = raiz.querySelector('.test');
      zona.innerHTML = preguntas.map((q, i) => `
        <div class="rounded-lg border border-borde bg-panel p-5" data-q="${i}">
          <p class="text-white">${i + 1}. ${q.p}</p>
          <div class="mt-3 space-y-2">
            ${q.o.map((o, j) => `<button data-j="${j}" class="opcion block w-full rounded-lg border border-borde px-3 py-2 text-left text-tinta/90 hover:border-tenue/60">${o}</button>`).join('')}
          </div>
          <p class="explica mt-3 hidden text-sm"></p>
        </div>`).join('');

      const aciertos = new Set();
      zona.querySelectorAll('[data-q]').forEach(bloque => {
        const q = preguntas[+bloque.dataset.q];
        bloque.querySelectorAll('.opcion').forEach(btn => {
          btn.onclick = () => {
            const bien = +btn.dataset.j === q.ok;
            bloque.querySelectorAll('.opcion').forEach(b => b.classList.remove('border-ok', 'border-[#B91C1C]'));
            btn.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
            const ex = bloque.querySelector('.explica');
            ex.className = `explica mt-3 text-sm ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
            ex.textContent = (bien ? 'Correcto. ' : 'No exactamente. ') + q.porque;
            bien ? aciertos.add(q) : aciertos.delete(q);
            if (aciertos.size === preguntas.length) alAprobar(raiz.querySelector('.test-resultado'));
          };
        });
      });
    },
  };

  // ================= Piezas v2: aprender haciendo =================
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Bloque de texto copiable (prompt, comando o plantilla)
  const copiable = (texto, etiqueta = 'Copiar') => `
    <div class="relative min-w-0">
      <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 pr-20 font-mono text-[12.5px] leading-6 text-white">${esc(texto)}</pre>
      <button type="button" data-copiar class="absolute right-2 top-2 rounded-md border border-borde bg-panel px-2.5 py-1 text-xs text-tenue hover:border-senal hover:text-senal">${etiqueta}</button>
    </div>`;

  // "Dónde va esto": todos los sitios posibles, con el de esta lección resaltado
  // lugares: [{ id, donde, ruta, quien, cuando }] · foco: id o lista de ids
  const dondeVa = (lugares, foco, nota = '') => {
    const f = [].concat(foco);
    return `
    <section class="rounded-lg border border-[#E9D9A6] bg-[#FEF7E0] p-5">
      <p class="text-sm font-medium text-[#8A5A00]">Dónde va esto</p>
      <ol class="mt-3 space-y-2">
        ${lugares.map(l => {
          const on = f.includes(l.id);
          return `
          <li class="grid gap-x-4 gap-y-1 rounded-md border ${on ? 'border-senal bg-panel' : 'border-transparent'} p-3 sm:grid-cols-[13rem_minmax(0,1fr)]">
            <div class="min-w-0">
              <p class="font-medium ${on ? 'text-senal' : 'text-white'}">${l.donde}${on ? ' <span class="text-xs font-normal">· esta lección</span>' : ''}</p>
              ${l.ruta ? `<p class="mt-0.5 break-words font-mono text-[12px] text-tenue">${l.ruta}</p>` : ''}
            </div>
            <div class="min-w-0 text-sm leading-relaxed text-tinta/90"><span class="text-white">${l.quien}</span> ${l.cuando}</div>
          </li>`;
        }).join('')}
      </ol>
      ${nota ? `<p class="mt-3 text-sm leading-relaxed text-tinta/90">${nota}</p>` : ''}
    </section>`;
  };

  // "Construimos juntos": pasos concretos, marcables, con lo que hay que escribir y lo que debe salir
  // pasos: [{ t, detalle, copiar, espera }]
  const construimos = ({ titulo, tiempo, donde, pasos }) => `
    <section class="rounded-lg border border-senal/40 bg-panel" data-construimos>
      <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
        <div>
          <p class="text-sm font-medium text-senal">Construimos juntos${tiempo ? ` · ${tiempo}` : ''}</p>
          <p class="font-display text-xl font-semibold text-white">${titulo}</p>
          ${donde ? `<p class="text-sm text-tenue">${donde}</p>` : ''}
        </div>
        <p class="pasos-marcador text-sm tabular-nums text-tenue" aria-live="polite"></p>
      </div>
      <ol class="divide-y divide-borde">
        ${pasos.map((p, i) => `
          <li class="grid gap-3 p-5 sm:grid-cols-[2rem_minmax(0,1fr)]">
            <label class="flex items-start gap-2 sm:block" title="Marcar como hecho">
              <input type="checkbox" data-paso="${i}" class="mt-1 h-4 w-4 accent-[#15803D]">
              <span class="font-display text-lg font-semibold tabular-nums text-tenue sm:hidden">Paso ${i + 1}</span>
            </label>
            <div class="min-w-0 space-y-2">
              <p class="font-medium text-white"><span class="hidden tabular-nums text-tenue sm:inline">${i + 1}. </span>${p.t}</p>
              ${p.detalle ? `<p class="max-w-[64ch] leading-relaxed text-tinta/90">${p.detalle}</p>` : ''}
              ${p.copiar ? copiable(p.copiar) : ''}
              ${p.espera ? `<p class="text-sm leading-relaxed text-ok"><span class="font-medium">Debe salir:</span> ${p.espera}</p>` : ''}
            </div>
          </li>`).join('')}
      </ol>
    </section>`;

  // Ejercicio en tu puesto real
  const hazloAhora = ({ minutos, texto, entregable }) => `
    <section class="rounded-lg border-2 border-senal/60 bg-senal/[.04] p-5">
      <p class="text-sm font-medium text-senal">Hazlo ahora en tu trabajo${minutos ? ` · ${minutos} min` : ''}</p>
      <p class="mt-2 leading-relaxed text-tinta">${texto}</p>
      ${entregable ? `<p class="mt-3 text-sm text-white"><span class="text-tenue">Te llevas:</span> ${entregable}</p>` : ''}
    </section>`;

  const plantilla = (titulo, texto, nota = '') => `
    <section class="space-y-2">
      <p class="font-medium text-white">${titulo}</p>
      ${nota ? `<p class="max-w-[64ch] text-sm leading-relaxed text-tenue">${nota}</p>` : ''}
      ${copiable(texto)}
    </section>`;

  const versionCliente = (texto) => `
    <section class="rounded-lg border border-borde bg-panel p-5">
      <p class="text-sm font-medium text-white">Versión cliente</p>
      <p class="mt-1 leading-relaxed text-tinta/90">${texto}</p>
    </section>`;

  // "Prompt comentado": el prompt que propondría el mentor, partido en trozos, con el porqué de cada uno.
  // promptComentado({ titulo, encargo, planteamiento: [pasos], partes: [{ etiqueta, texto, por }], descartado, cierre })
  // El botón Copiar copia el prompt completo (las partes unidas), listo para usar.
  const promptComentado = ({ titulo, encargo: pedido, planteamiento = [], partes, descartado, cierre }) => {
    const completo = partes.map(p => p.texto).join('\n\n');
    return `
    <section class="rounded-lg border border-borde bg-panel">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Prompt comentado</p>
        <p class="font-display text-xl font-semibold text-white">${titulo}</p>
        ${pedido ? `<p class="mt-1 text-sm text-tenue">Lo que te piden: “${pedido}”</p>` : ''}
      </div>
      ${planteamiento.length ? `
      <div class="border-b border-borde px-5 py-4">
        <p class="text-sm font-medium text-white">Cómo lo planteo antes de escribir</p>
        <ol class="mt-2 max-w-[64ch] list-decimal space-y-1 pl-5 text-sm leading-relaxed text-tinta/90">
          ${planteamiento.map(p => `<li>${p}</li>`).join('')}
        </ol>
      </div>` : ''}
      <ol class="divide-y divide-borde">
        ${partes.map((p, i) => `
          <li class="grid gap-3 p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div class="min-w-0">
              <p class="mb-1.5 text-sm text-tenue"><span class="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-senal/10 text-xs font-medium tabular-nums text-senal">${i + 1}</span>${p.etiqueta}</p>
              <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-3 font-mono text-[12.5px] leading-6 text-white">${esc(p.texto)}</pre>
            </div>
            <div class="min-w-0 text-sm leading-relaxed text-tinta/90 lg:pt-7">
              <p class="font-medium text-white">Por qué</p>
              <p class="mt-1">${p.por}</p>
            </div>
          </li>`).join('')}
      </ol>
      ${descartado ? `
      <div class="border-t border-borde px-5 py-4 text-sm leading-relaxed">
        <p class="font-medium text-white">Lo que descarté</p>
        <p class="mt-1 max-w-[64ch] text-tinta/90">${descartado}</p>
      </div>` : ''}
      <div class="space-y-2 border-t border-borde px-5 py-4">
        <p class="text-sm font-medium text-white">El prompt completo, listo para copiar</p>
        ${copiable(completo)}
        ${cierre ? `<p class="max-w-[64ch] text-sm leading-relaxed text-tenue">${cierre}</p>` : ''}
      </div>
    </section>`;
  };

  // Esquema de flujo: pasos en orden, horizontal en pantalla ancha (y al imprimir), vertical en móvil.
  // esquema({ titulo, nodos: [{ quien, t, d }], nota }) · quien: 'Datos' | 'Código' | 'Tú' | 'Claude' (etiqueta de texto, sin color)
  const flecha = `<span class="esquema-flecha" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`;
  const esquema = ({ titulo, nodos, nota }) => `
    <figure class="rounded-lg border border-borde bg-panel p-5">
      <figcaption class="text-sm font-medium text-white">Esquema · ${titulo}</figcaption>
      <ol class="esquema-flujo mt-4">
        ${nodos.map((n, i) => `
          ${i ? flecha : ''}
          <li class="esquema-nodo rounded-md border ${n.quien === 'Claude' ? 'border-senal/50' : 'border-borde'} bg-fondo p-3">
            <p class="text-xs text-tenue">${n.quien}</p>
            <p class="mt-0.5 font-medium leading-snug text-white">${n.t}</p>
            ${n.d ? `<p class="mt-1 text-[13px] leading-snug text-tinta/90">${n.d}</p>` : ''}
          </li>`).join('')}
      </ol>
      ${nota ? `<p class="mt-4 max-w-[64ch] text-sm leading-relaxed text-tinta/90">${nota}</p>` : ''}
    </figure>`;

  // "La misma técnica en otro ámbito": el criterio se traslada; cambian las definiciones y los riesgos.
  // otrosAmbitos({ intro, casos: [{ ambito, caso, cambia, riesgo }] })
  const otrosAmbitos = ({ intro, casos }) => `
    <section class="rounded-lg border border-borde bg-panel">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">La misma técnica en otro ámbito</p>
        ${intro ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${intro}</p>` : ''}
      </div>
      <ul class="divide-y divide-borde">
        ${casos.map(c => `
          <li class="grid gap-x-6 gap-y-2 p-5 md:grid-cols-[12rem_minmax(0,1fr)]">
            <div class="min-w-0">
              <p class="font-display text-lg font-semibold leading-tight text-white">${c.ambito}</p>
              <p class="mt-1 text-sm leading-snug text-tenue">${c.caso}</p>
            </div>
            <div class="min-w-0 space-y-2 text-sm leading-relaxed text-tinta/90">
              <p><span class="font-medium text-white">Qué cambia en el prompt:</span> ${c.cambia}</p>
              <p><span class="font-medium text-[#B91C1C]">Riesgo propio:</span> ${c.riesgo}</p>
            </div>
          </li>`).join('')}
      </ul>
    </section>`;

  // Enlace a una ficha de consulta descargable (js/datos/fichas.js, sección #fichas)
  const fichaEnlace = (id, titulo, texto) => `
    <a href="#fichas/${id}" class="group flex items-center gap-4 rounded-lg border border-borde bg-panel p-4 hover:border-senal">
      <svg class="h-8 w-8 shrink-0 text-senal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/></svg>
      <span class="min-w-0">
        <span class="block text-sm text-tenue">Ficha de consulta · se descarga en PDF</span>
        <span class="block font-medium text-white group-hover:text-senal">${titulo}</span>
        ${texto ? `<span class="block text-sm text-tinta/90">${texto}</span>` : ''}
      </span>
    </a>`;

  // ================= Piezas v3: entender, decidir y practicar =================

  // Cabecera de etapa: la lección se recorre en cuatro etapas (Entender · Decidir · Practicar · Aplicar)
  const etapa = (n, titulo, texto) => `
    <div class="flex items-start gap-4 border-t-2 border-tinta/80 pt-5">
      <span class="font-display text-4xl font-semibold leading-none tabular-nums text-senal">${n}</span>
      <div>
        <h2 class="font-display text-3xl font-semibold leading-tight text-white">${titulo}</h2>
        ${texto ? `<p class="mt-1 max-w-[62ch] leading-relaxed text-tenue">${texto}</p>` : ''}
      </div>
    </div>`;

  // "A fondo": cómo funciona por dentro, en puntos cortos
  const aFondo = (titulo, puntos) => `
    <section class="rounded-lg border border-borde bg-panel p-5">
      <p class="text-sm font-medium text-senal">A fondo</p>
      <p class="font-display text-xl font-semibold text-white">${titulo}</p>
      <dl class="mt-3 space-y-3">
        ${puntos.map(p => `
          <div class="grid gap-x-6 gap-y-1 md:grid-cols-[14rem_minmax(0,1fr)]">
            <dt class="font-medium text-white">${p.t}</dt>
            <dd class="leading-relaxed text-tinta/90">${p.d}</dd>
          </div>`).join('')}
      </dl>
    </section>`;

  // Comparativa: cada opción con sus columnas (en móvil, cada fila se apila con sus etiquetas)
  // comparativa({ titulo, cols: [...], filas: [{ nombre, celdas: [...] }] }) · la última columna suele ser "No lo uses cuando"
  const comparativa = ({ titulo, cols, filas, nota }) => `
    <section class="rounded-lg border border-borde bg-panel">
      <p class="border-b border-borde px-5 py-3 text-sm font-medium text-white">${titulo}</p>
      <div class="comparativa-cab gap-4 border-b border-borde px-5 py-2 text-xs text-tenue" style="--n: ${cols.length}">
        <span>Opción</span>${cols.map(c => `<span>${c}</span>`).join('')}
      </div>
      <ul class="divide-y divide-borde">
        ${filas.map(f => `
          <li class="comparativa-fila grid gap-x-4 gap-y-2 px-5 py-4 text-sm leading-relaxed" style="--n: ${cols.length}">
            <p class="font-medium text-white">${f.nombre}</p>
            ${f.celdas.map((c, i) => `<p class="min-w-0 text-tinta/90"><span class="comparativa-etq block text-xs text-tenue">${cols[i]}</span>${c}</p>`).join('')}
          </li>`).join('')}
      </ul>
      ${nota ? `<p class="border-t border-borde px-5 py-3 text-sm leading-relaxed text-tinta/90">${nota}</p>` : ''}
    </section>`;

  // Árbol de decisión interactivo: preguntas de sí/no hasta una recomendación con su porqué y su "ojo"
  // arbolDecision({ id, titulo, inicio, preguntas: { id: { p, ayuda, si, no } }, resultados: { id: { t, porque, ojo } } })
  // si/no apuntan a otra pregunta o a un resultado (mismo espacio de ids).
  const ARBOLES = {};
  const arbolDecision = (a) => {
    ARBOLES[a.id] = a;
    return `
    <section class="rounded-lg border border-piloto/40 bg-panel" data-arbol="${a.id}">
      <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
        <div>
          <p class="text-sm font-medium text-piloto">Árbol de decisión</p>
          <p class="font-display text-xl font-semibold text-white">${a.titulo}</p>
        </div>
        <button type="button" class="ar-reinicio text-sm text-tenue hover:text-senal">Empezar de nuevo</button>
      </div>
      <div class="space-y-4 p-5">
        <ol class="ar-camino space-y-1 text-sm text-tenue"></ol>
        <div class="ar-actual" aria-live="polite"></div>
      </div>
    </section>`;
  };
  function activarArboles(raiz) {
    raiz.querySelectorAll('[data-arbol]').forEach(bloque => {
      const a = ARBOLES[bloque.dataset.arbol];
      const camino = [];
      const pintar = (id) => {
        bloque.querySelector('.ar-camino').innerHTML = camino.map(c => `<li>${c.p} <span class="text-tinta">→ ${c.r}</span></li>`).join('');
        const zona = bloque.querySelector('.ar-actual');
        const q = a.preguntas[id], r = a.resultados[id];
        if (q) {
          zona.innerHTML = `
            <p class="text-lg text-white">${q.p}</p>
            ${q.ayuda ? `<p class="mt-1 text-sm leading-relaxed text-tenue">${q.ayuda}</p>` : ''}
            <div class="mt-3 flex gap-2">
              <button type="button" data-r="si" class="rounded-md border border-borde px-4 py-1.5 text-sm text-tinta hover:border-piloto hover:text-piloto">Sí</button>
              <button type="button" data-r="no" class="rounded-md border border-borde px-4 py-1.5 text-sm text-tinta hover:border-piloto hover:text-piloto">No</button>
            </div>`;
          zona.querySelectorAll('[data-r]').forEach(b => (b.onclick = () => {
            camino.push({ p: q.p, r: b.dataset.r === 'si' ? 'Sí' : 'No' });
            pintar(q[b.dataset.r]);
          }));
        } else if (r) {
          zona.innerHTML = `
            <div class="rounded-md border border-piloto/40 bg-piloto/[.04] p-4">
              <p class="text-sm text-piloto">Recomendación</p>
              <p class="font-display text-2xl font-semibold text-white">${r.t}</p>
              <p class="mt-2 leading-relaxed text-tinta/90"><span class="font-medium text-white">Por qué:</span> ${r.porque}</p>
              ${r.ojo ? `<p class="mt-2 leading-relaxed text-tinta/90"><span class="font-medium text-[#B91C1C]">Ojo:</span> ${r.ojo}</p>` : ''}
            </div>`;
        }
      };
      bloque.querySelector('.ar-reinicio').onclick = () => { camino.length = 0; pintar(a.inicio); };
      pintar(a.inicio);
    });
  }

  // Diagnóstico por síntomas: "si te pasa esto, la causa suele ser esta y se arregla así"
  const sintomas = (titulo, casos) => `
    <section class="sintomas rounded-lg border border-borde bg-panel">
      <p class="border-b border-borde px-5 py-3 text-sm font-medium text-white">${titulo}</p>
      <ul class="divide-y divide-borde">
        ${casos.map(c => `
          <li class="space-y-1 px-5 py-4 text-sm leading-relaxed">
            <p class="text-base text-white">“${c.sintoma}”</p>
            <p class="text-tinta/90"><span class="font-medium text-[#B91C1C]">Causa probable:</span> ${c.causa}</p>
            <p class="text-tinta/90"><span class="font-medium text-ok">Arreglo:</span> ${c.arreglo}</p>
          </li>`).join('')}
      </ul>
    </section>`;

  // Reto sin red: enunciado y pistas; la solución comentada queda plegada hasta que el alumno lo ha intentado
  const retoConSolucion = ({ titulo, nivel, enunciado, pistas = [], solucion, comentarios = [] }) => `
    <section class="rounded-lg border-2 border-dashed border-tenue/40 p-5">
      <p class="text-sm font-medium text-senal">Reto${nivel ? ` · ${nivel}` : ''}</p>
      <p class="font-display text-xl font-semibold text-white">${titulo}</p>
      <p class="mt-2 max-w-[64ch] leading-relaxed text-tinta">${enunciado}</p>
      ${pistas.length ? `
        <details class="mt-3"><summary class="cursor-pointer text-sm text-senal">Ver pistas</summary>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-tinta/90">${pistas.map(p => `<li>${p}</li>`).join('')}</ul>
        </details>` : ''}
      <details class="mt-3"><summary class="cursor-pointer text-sm text-senal">Ver una solución comentada (después de intentarlo)</summary>
        <div class="mt-3 space-y-3">
          ${copiable(solucion)}
          ${comentarios.length ? `<ul class="space-y-1 text-sm leading-relaxed text-tinta/90">${comentarios.map(c => `<li>· ${c}</li>`).join('')}</ul>` : ''}
        </div>
      </details>
    </section>`;

  // Pieza del proyecto insignia que construye esta lección
  const piezaInsignia = (texto) => `
    <section class="flex gap-4 rounded-lg border border-ok/40 bg-ok/[.05] p-5">
      <span class="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-ok" aria-hidden="true"></span>
      <div><p class="text-sm font-medium text-ok">Tu proyecto insignia avanza</p><p class="mt-1 leading-relaxed text-tinta">${texto}</p></div>
    </section>`;

  // Repaso por recuperación: piensa la respuesta antes de abrirla
  const repaso = (preguntas) => `
    <section class="space-y-3">
      <h2 class="font-display text-2xl font-semibold text-white">Repaso</h2>
      <p class="text-sm text-tenue">Responde de memoria antes de abrir cada una. Recordar sin mirar es lo que fija lo aprendido.</p>
      ${preguntas.map((q, i) => `
        <details class="group rounded-lg border border-borde bg-panel p-4">
          <summary class="cursor-pointer list-none text-white"><span class="mr-2 tabular-nums text-tenue">${i + 1}</span>${q.p} <span class="ml-1 text-sm text-senal group-open:hidden">Ver respuesta</span></summary>
          <p class="mt-3 border-t border-borde pt-3 leading-relaxed text-tinta/90">${q.r}</p>
        </details>`).join('')}
    </section>`;

  // Ejercicio de decisión reutilizable: cada caso se responde eligiendo una opción y explica el porqué
  // decide({ id, titulo, opciones: { clave: 'Etiqueta' }, casos: [{ s, ok, por }] })
  const DECISIONES = {};
  const decide = ({ id, titulo, opciones, casos }) => {
    DECISIONES[id] = { opciones, casos };
    return `
    <div class="rounded-lg border border-borde bg-panel" data-decide="${id}">
      <div class="flex items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-white">${titulo}</p>
        <p class="de-marcador text-sm tabular-nums text-tenue" aria-live="polite">0 de ${casos.length}</p>
      </div>
      <ol class="divide-y divide-borde">
        ${casos.map((c, i) => `
          <li class="p-5" data-c="${i}">
            <p class="text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${c.s}</p>
            <div class="mt-3 flex flex-wrap gap-2">${Object.entries(opciones).map(([k, v]) => `<button type="button" data-k="${k}" class="de-op rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60">${v}</button>`).join('')}</div>
            <p class="de-exp mt-2 hidden text-sm leading-relaxed"></p>
          </li>`).join('')}
      </ol>
    </div>`;
  };
  function activarDecisiones(raiz) {
    raiz.querySelectorAll('[data-decide]').forEach(bloque => {
      const { opciones, casos } = DECISIONES[bloque.dataset.decide];
      const aciertos = new Set();
      bloque.querySelectorAll('[data-c]').forEach(li => {
        const i = +li.dataset.c, c = casos[i];
        li.querySelectorAll('.de-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === c.ok;
          li.querySelectorAll('.de-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.de-exp');
          e.className = `de-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          const etiqueta = document.createElement('span');
          etiqueta.innerHTML = opciones[c.ok];   // decodifica entidades como &lt;
          e.textContent = bien ? `Correcto. ${c.por}` : `Mejor: ${etiqueta.textContent}. ${c.por}`;
          if (bien) aciertos.add(i);
          const m = bloque.querySelector('.de-marcador');
          m.textContent = `${aciertos.size} de ${casos.length}`;
          m.className = `de-marcador text-sm tabular-nums ${aciertos.size === casos.length ? 'text-ok' : 'text-tenue'}`;
        }));
      });
    });
  }

  // Activa botones de copiar y pasos marcables dentro de una lección (lo llama app.js)
  const CLAVE_PASOS = 'curso-claude-pasos';
  const leerPasos = () => { try { return JSON.parse(localStorage.getItem(CLAVE_PASOS)) || {}; } catch { return {}; } };
  function activar(raiz, clave) {
    activarDecisiones(raiz);
    activarArboles(raiz);
    raiz.querySelectorAll('[data-copiar]').forEach(b => (b.onclick = async () => {
      const texto = b.parentElement.querySelector('pre').textContent;
      try { await navigator.clipboard.writeText(texto); b.textContent = 'Copiado'; }
      catch { b.textContent = 'Selecciona y copia'; }
      setTimeout(() => (b.textContent = 'Copiar'), 1600);
    }));
    raiz.querySelectorAll('[data-construimos]').forEach((bloque, n) => {
      const id = `${clave}#${n}`;
      const cajas = [...bloque.querySelectorAll('[data-paso]')];
      const marcador = bloque.querySelector('.pasos-marcador');
      const pintar = () => {
        const hechos = cajas.filter(c => c.checked).length;
        marcador.textContent = `${hechos} de ${cajas.length} pasos`;
        marcador.className = `pasos-marcador text-sm tabular-nums ${hechos === cajas.length ? 'text-ok' : 'text-tenue'}`;
      };
      const guardados = leerPasos()[id] || [];
      cajas.forEach(c => {
        c.checked = guardados.includes(+c.dataset.paso);
        c.onchange = () => {
          const todo = leerPasos();
          todo[id] = cajas.filter(x => x.checked).map(x => +x.dataset.paso);
          try { localStorage.setItem(CLAVE_PASOS, JSON.stringify(todo)); } catch {}
          window.Sync && window.Sync.alGuardar();
          pintar();
        };
      });
      pintar();
    });
  }

  return {
    codigo, encargo, porQueCuando, caja, apartado, practica, reto, fuente, test,
    copiable, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso, decide, activar,
    promptComentado, esquema, otrosAmbitos, fichaEnlace,
    etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
  };
})();

// Registro de lecciones: clave "pilar/leccion" → { html(ctx), init(raiz, ctx) }
window.LECCIONES = window.LECCIONES || {};
