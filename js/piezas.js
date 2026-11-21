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
            <dd class="space-y-2 leading-relaxed text-tinta/90">${p.d}</dd>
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

  // ================= Piezas v4: la lección como academia (pestañas, sesión real, chat) =================

  const guardarLocal = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const leerLocal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

  // Pestañas: la lección se recorre por bloques en vez de en una sola página larga.
  // pestanas({ id, items: [{ id, t, sub, html }] }) · recuerda la última pestaña abierta en este navegador
  const COLUMNAS_PE = { 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' };
  const pestanas = ({ id, items }) => `
    <section class="scroll-mt-4 space-y-6" data-pestanas="${id}">
      <nav class="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 ${items.length <= 4 ? COLUMNAS_PE[items.length] || '' : ''}" aria-label="Partes de la lección">
        ${items.map((it, i) => `
          <button type="button" data-pe="${it.id}" class="pe-boton min-w-[9.5rem] shrink-0 snap-start sm:min-w-0 rounded-lg border border-borde bg-panel p-3 text-left hover:border-senal/60">
            <span class="flex items-center gap-2"><span class="pe-num inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-borde text-xs font-semibold tabular-nums text-tinta">${i + 1}</span><span class="font-display text-lg font-semibold leading-tight text-white">${it.t}</span></span>
            ${it.sub ? `<span class="mt-1 block text-xs leading-snug text-tenue">${it.sub}</span>` : ''}
          </button>`).join('')}
      </nav>
      ${items.map((it, i) => `
        <div class="pe-panel hidden space-y-8" data-panel="${it.id}" role="region" aria-label="${it.t}">
          ${it.html}
          ${items[i + 1] ? `<div class="flex justify-end border-t border-borde pt-4"><button type="button" data-pe-ir="${items[i + 1].id}" class="rounded-md bg-senal px-4 py-2 text-sm font-medium text-fondo hover:bg-white">Siguiente: ${items[i + 1].t} →</button></div>` : ''}
        </div>`).join('')}
    </section>`;
  function activarPestanas(raiz) {
    raiz.querySelectorAll('[data-pestanas]').forEach(bloque => {
      const clave = `curso-claude-pestana:${bloque.dataset.pestanas}`;
      const abrir = (id, desplazar) => {
        bloque.querySelectorAll('.pe-panel').forEach(p => p.classList.toggle('hidden', p.dataset.panel !== id));
        bloque.querySelectorAll('.pe-boton').forEach(b => {
          const on = b.dataset.pe === id;
          b.classList.toggle('border-senal', on);
          b.classList.toggle('bg-senal/[.06]', on);
          b.setAttribute('aria-pressed', on);
          const n = b.querySelector('.pe-num');
          n.classList.toggle('bg-senal', on); n.classList.toggle('text-fondo', on); n.classList.toggle('bg-borde', !on);
        });
        guardarLocal(clave, id);
        if (desplazar) bloque.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      bloque.querySelectorAll('.pe-boton').forEach(b => (b.onclick = () => abrir(b.dataset.pe, false)));
      bloque.querySelectorAll('[data-pe-ir]').forEach(b => (b.onclick = () => abrir(b.dataset.peIr, true)));
      const guardada = leerLocal(clave);
      abrir(bloque.querySelector(`[data-panel="${guardada}"]`) ? guardada : bloque.querySelector('.pe-panel').dataset.panel, false);
    });
  }

  // "En un minuto": las ideas clave de la lección, en tarjetas
  const enUnMinuto = (ideas) => `
    <section>
      <p class="mb-2 text-sm font-medium text-tenue">La lección en un minuto</p>
      <div class="grid gap-3 sm:grid-cols-3">
        ${ideas.map((x, i) => `
          <div class="rounded-lg border border-borde bg-panel p-4">
            <p class="font-display text-3xl font-semibold leading-none tabular-nums text-senal">${i + 1}</p>
            <p class="mt-2 font-medium leading-snug text-white">${x.t}</p>
            <p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p>
          </div>`).join('')}
      </div>
    </section>`;

  // Sesión real de Claude Code, que se reproduce paso a paso.
  // sesionReal({ id, titulo, situacion, donde, turnos: [{ de: 'tu' | 'claude' | 'mentor', t, tipo: 'fallo' | 'bien' }] })
  // donde: dónde ocurre la sesión ('Claude Code' por defecto; 'Claude' para el chat de claude.ai)
  const sesionReal = ({ id, titulo, situacion, turnos, donde = 'Claude Code' }) => `
    <section class="rounded-lg border border-borde bg-panel" data-sesion="${id}">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Sesión real · ${donde}</p>
        <p class="font-display text-xl font-semibold text-white">${titulo}</p>
        ${situacion ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${situacion}</p>` : ''}
      </div>
      <ol class="space-y-4 p-5">
        ${turnos.map((x, i) => {
          if (x.de === 'tu') return `
            <li class="se-turno" data-i="${i}">
              <p class="mb-1 text-xs font-medium text-senal">Tú escribes</p>
              ${copiable(x.t)}
            </li>`;
          if (x.de === 'claude') return `
            <li class="se-turno border-l-2 border-tenue/40 pl-4" data-i="${i}">
              <p class="mb-1 text-xs font-medium text-tenue">${donde}</p>
              <div class="space-y-1 text-sm leading-relaxed text-tinta">${x.t}</div>
            </li>`;
          const etq = x.tipo === 'fallo' ? ['Aquí está el fallo', 'text-[#B91C1C]', 'border-[#B91C1C]/40 bg-[#B91C1C]/[.04]']
            : x.tipo === 'bien' ? ['Por qué funciona', 'text-ok', 'border-ok/40 bg-ok/[.04]'] : ['El mentor', 'text-white', 'border-borde bg-fondo'];
          return `
            <li class="se-turno rounded-md border ${etq[2]} p-3" data-i="${i}">
              <p class="text-xs font-medium ${etq[1]}">${etq[0]}</p>
              <p class="mt-1 text-sm leading-relaxed text-tinta">${x.t}</p>
            </li>`;
        }).join('')}
      </ol>
      <div class="flex flex-wrap items-center gap-3 border-t border-borde px-5 py-3">
        <button type="button" class="se-sig rounded-md bg-senal px-4 py-2 text-sm font-medium text-fondo hover:bg-white"></button>
        <button type="button" class="se-todo text-sm text-tenue hover:text-senal">Ver la sesión entera</button>
        <button type="button" class="se-reinicio hidden text-sm text-tenue hover:text-senal">Volver a empezar</button>
      </div>
    </section>`;
  function activarSesiones(raiz) {
    raiz.querySelectorAll('[data-sesion]').forEach(s => {
      const turnos = [...s.querySelectorAll('.se-turno')];
      let visibles = 1;   // arranca con tu primer mensaje a la vista
      const pintar = () => {
        turnos.forEach((t, i) => t.classList.toggle('hidden', i >= visibles));
        const fin = visibles >= turnos.length;
        s.querySelector('.se-sig').classList.toggle('hidden', fin);
        s.querySelector('.se-todo').classList.toggle('hidden', fin);
        s.querySelector('.se-reinicio').classList.toggle('hidden', !fin);
        s.querySelector('.se-sig').textContent = `Siguiente paso (${visibles} de ${turnos.length})`;
      };
      s.querySelector('.se-sig').onclick = () => {
        visibles = Math.min(turnos.length, visibles + 1);
        pintar();
        turnos[visibles - 1].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      s.querySelector('.se-todo').onclick = () => { visibles = turnos.length; pintar(); };
      s.querySelector('.se-reinicio').onclick = () => { visibles = 1; pintar(); s.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      pintar();
    });
  }

  // "Cómo se dice en el chat": cada idea de la lección, convertida en la frase que escribes en Claude Code
  // comoSeDice({ titulo, intro, frases: [{ idea, frase, nota }] })
  const comoSeDice = ({ titulo, intro, frases }) => `
    <section class="space-y-4">
      <div>
        <p class="text-sm font-medium text-senal">Cómo se dice en el chat</p>
        <p class="font-display text-2xl font-semibold text-white">${titulo}</p>
        ${intro ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${intro}</p>` : ''}
      </div>
      <div class="grid gap-3 lg:grid-cols-2">
        ${frases.map(f => `
          <div class="min-w-0 space-y-2 rounded-lg border border-borde bg-panel p-4">
            <p class="font-medium text-white">${f.idea}</p>
            ${copiable(f.frase)}
            ${f.nota ? `<p class="text-sm leading-relaxed text-tinta/90">${f.nota}</p>` : ''}
          </div>`).join('')}
      </div>
    </section>`;

  // "Encuentra los fallos": un árbol de carpetas línea a línea; las líneas con fallo se descubren al pulsarlas
  // encuentraFallos({ id, titulo, intro, lineas: [{ t, fallo }] })
  const encuentraFallos = ({ id, titulo, intro, lineas }) => {
    const total = lineas.filter(l => l.fallo).length;
    return `
    <section class="rounded-lg border border-borde bg-panel" data-fallos="${id}" data-total="${total}">
      <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
        <div>
          <p class="text-sm font-medium text-senal">Encuentra los fallos</p>
          <p class="font-display text-xl font-semibold text-white">${titulo}</p>
        </div>
        <p class="ef-marcador text-sm tabular-nums text-tenue" aria-live="polite">0 de ${total} fallos</p>
      </div>
      ${intro ? `<p class="px-5 pt-3 text-sm leading-relaxed text-tenue">${intro}</p>` : ''}
      <ul class="space-y-0.5 overflow-x-auto p-5">
        ${lineas.map((l, i) => `
          <li>
            <button type="button" data-ef="${i}" data-fallo="${l.fallo ? 1 : 0}" class="ef-linea block w-full whitespace-pre rounded px-2 py-0.5 text-left font-mono text-[12.5px] leading-6 text-tinta hover:bg-fondo">${esc(l.t)}</button>
            ${l.fallo ? `<p class="ef-exp mb-1 ml-2 hidden border-l-2 border-[#B91C1C]/50 py-1 pl-3 text-sm leading-relaxed text-tinta">${l.fallo}</p>` : `<p class="ef-exp mb-1 ml-2 hidden py-0.5 pl-3 text-sm text-tenue">Esto está bien.</p>`}
          </li>`).join('')}
      </ul>
      <div class="border-t border-borde px-5 py-3 text-sm"><button type="button" class="ef-todos text-tenue hover:text-senal">Ver todos los fallos</button></div>
    </section>`;
  };
  function activarFallos(raiz) {
    raiz.querySelectorAll('[data-fallos]').forEach(b => {
      const total = +b.dataset.total, hallados = new Set();
      const marcar = (btn) => {
        btn.nextElementSibling.classList.remove('hidden');
        if (btn.dataset.fallo === '1') { btn.classList.add('bg-[#B91C1C]/[.07]', 'text-[#B91C1C]'); hallados.add(btn.dataset.ef); }
        const m = b.querySelector('.ef-marcador');
        m.textContent = `${hallados.size} de ${total} fallos`;
        m.className = `ef-marcador text-sm tabular-nums ${hallados.size === total ? 'text-ok' : 'text-tenue'}`;
      };
      b.querySelectorAll('.ef-linea').forEach(btn => (btn.onclick = () => marcar(btn)));
      b.querySelector('.ef-todos').onclick = () => b.querySelectorAll('.ef-linea[data-fallo="1"]').forEach(marcar);
    });
  }

  // Selector de tipo de proyecto: la misma idea adaptada a proyectos distintos
  // selectorProyecto({ id, titulo, intro, opciones: [{ id, t, arbol, cambia, prompt }] })
  const selectorProyecto = ({ id, titulo, intro, opciones }) => `
    <section class="rounded-lg border border-borde bg-panel" data-selector="${id}">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Adáptalo a tu proyecto</p>
        <p class="font-display text-xl font-semibold text-white">${titulo}</p>
        ${intro ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${intro}</p>` : ''}
      </div>
      <div class="flex flex-wrap gap-2 px-5 pt-4">
        ${opciones.map(o => `<button type="button" data-sp="${o.id}" class="sp-op rounded-full border border-borde px-3 py-1.5 text-sm text-tinta hover:border-senal/60">${o.t}</button>`).join('')}
      </div>
      ${opciones.map(o => `
        <div class="sp-panel hidden gap-4 p-5 xl:grid-cols-2" data-spp="${o.id}">
          <pre class="min-w-0 overflow-x-auto rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12.5px] leading-6 text-white">${esc(o.arbol)}</pre>
          <div class="min-w-0 space-y-3 text-sm leading-relaxed text-tinta/90">
            <p><span class="font-medium text-white">Qué cambia:</span> ${o.cambia}</p>
            <p class="font-medium text-white">Cómo se lo pides a Claude Code</p>
            ${copiable(o.prompt)}
          </div>
        </div>`).join('')}
    </section>`;
  function activarSelectores(raiz) {
    raiz.querySelectorAll('[data-selector]').forEach(b => {
      const abrir = (id) => {
        b.querySelectorAll('.sp-panel').forEach(p => { const on = p.dataset.spp === id; p.classList.toggle('hidden', !on); p.classList.toggle('grid', on); });
        b.querySelectorAll('.sp-op').forEach(x => {
          const on = x.dataset.sp === id;
          x.classList.toggle('border-senal', on); x.classList.toggle('text-senal', on); x.setAttribute('aria-pressed', on);
        });
      };
      b.querySelectorAll('.sp-op').forEach(x => (x.onclick = () => abrir(x.dataset.sp)));
      abrir(b.querySelector('.sp-op').dataset.sp);
    });
  }

  // Respondedor: describes algo con tus palabras y la web responde con las reglas de la lección (sin IA).
  // respondedor({ id, titulo, intro, placeholder, ejemplos: [texto], responder: (texto) => { t, git, porque, ojo } | null, preguntaClaude: (texto) => frase })
  const RESPONDEDORES = {};
  const respondedor = (r) => {
    RESPONDEDORES[r.id] = r;
    return `
    <section class="rounded-lg border-2 border-senal/50 bg-panel" data-respondedor="${r.id}">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Pregúntale a la lección</p>
        <p class="font-display text-xl font-semibold text-white">${r.titulo}</p>
        ${r.intro ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${r.intro}</p>` : ''}
      </div>
      <div class="space-y-3 p-5">
        <label class="block"><span class="sr-only">Descríbelo</span>
          <textarea rows="2" class="rs-texto w-full rounded-md border border-borde bg-fondo px-3 py-2 text-white outline-none focus:border-senal" placeholder="${esc(r.placeholder || '')}"></textarea></label>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" class="rs-ok rounded-md bg-senal px-4 py-2 text-sm font-medium text-fondo hover:bg-white">Responder</button>
          <span class="text-xs text-tenue">o prueba con:</span>
          ${r.ejemplos.map(e => `<button type="button" class="rs-ej rounded-full border border-borde px-2.5 py-1 text-left text-xs text-tinta hover:border-senal/60">${esc(e)}</button>`).join('')}
        </div>
        <div class="rs-salida space-y-3" aria-live="polite"></div>
      </div>
    </section>`;
  };
  function activarRespondedores(raiz) {
    raiz.querySelectorAll('[data-respondedor]').forEach(b => {
      const r = RESPONDEDORES[b.dataset.respondedor];
      const caja = b.querySelector('.rs-texto'), salida = b.querySelector('.rs-salida');
      const responder = () => {
        const texto = caja.value.trim();
        if (!texto) { salida.innerHTML = '<p class="text-sm text-tenue">Escribe primero qué es, con tus palabras.</p>'; return; }
        const x = r.responder(texto);
        salida.innerHTML = (x ? `
          <div class="space-y-2 rounded-md border border-senal/40 bg-senal/[.04] p-4">
            <p class="text-sm text-tenue">${r.etiqueta || 'Va en'}</p>
            <p class="font-display text-2xl font-semibold text-white">${x.t}</p>
            ${x.git ? `<p class="text-sm text-tinta"><span class="font-medium text-white">¿A git?</span> ${x.git}</p>` : ''}
            <p class="text-sm leading-relaxed text-tinta"><span class="font-medium text-white">Por qué:</span> ${x.porque}</p>
            ${x.ojo ? `<p class="text-sm leading-relaxed text-tinta"><span class="font-medium text-[#B91C1C]">Ojo:</span> ${x.ojo}</p>` : ''}
          </div>
          <p class="text-sm text-tenue">Para confirmarlo en tu proyecto real, escríbele a Claude Code:</p>` : `
          <p class="rounded-md border border-borde bg-fondo p-4 text-sm leading-relaxed text-tinta">Con esa descripción no lo tengo claro. Añade qué es (datos, código, un informe, una nota…) y de dónde sale, o pregúntaselo a Claude Code, que puede mirar tu proyecto:</p>`)
          + copiable(r.preguntaClaude(texto));
        activar(salida, null);   // activa el botón de copiar del fragmento nuevo
      };
      b.querySelector('.rs-ok').onclick = responder;
      caja.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); responder(); } };
      b.querySelectorAll('.rs-ej').forEach(e => (e.onclick = () => { caja.value = e.textContent; responder(); }));
    });
  }

  // ================= Recámara de prompts =================
  // Prompts de arquitecto listos para reutilizar. En el texto, [[frase|id]] marca vocabulario del glosario
  // (js/datos/glosario.js): se resalta al mostrarlo y desaparece al copiar.
  // prompt: { id, titulo, cuando, texto }
  const MARCA = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;
  const glosarioPor = (id) => (typeof GLOSARIO !== 'undefined' ? GLOSARIO : []).find(g => g.id === id);
  const vocabularioDe = (texto) => [...new Set([...texto.matchAll(MARCA)].map(m => m[2]))].map(glosarioPor).filter(Boolean);
  const textoMarcado = (texto) => esc(texto).replace(MARCA, (_, frase, id) => {
    const g = glosarioPor(id);
    return `<mark class="rounded-sm bg-[#FEF7E0] px-0.5 text-white ring-1 ring-[#E9D9A6]"${g ? ` title="${esc(g.t)}: ${esc(g.significa)}"` : ''}>${frase}</mark>`;
  });
  const promptRecamara = (p, encabezado = '') => {
    const vocab = vocabularioDe(p.texto);
    return `
    <article class="min-w-0 space-y-3 rounded-lg border border-borde bg-panel p-4" data-prompt-recamara="${p.id}">
      ${encabezado}
      <p class="font-display text-lg font-semibold leading-tight text-white">${p.titulo}</p>
      <p class="text-sm leading-relaxed text-tinta/90"><span class="font-medium text-white">Cuándo:</span> ${p.cuando}</p>
      <div class="relative min-w-0">
        <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 pr-20 font-mono text-[12.5px] leading-6 text-white">${textoMarcado(p.texto)}</pre>
        <button type="button" data-copiar class="absolute right-2 top-2 rounded-md border border-borde bg-panel px-2.5 py-1 text-xs text-tenue hover:border-senal hover:text-senal">Copiar</button>
      </div>
      ${vocab.length ? `
      <div class="text-sm">
        <p class="font-medium text-white">Vocabulario de arquitecto</p>
        <ul class="mt-1 space-y-1">${vocab.map(g => `<li class="leading-relaxed text-tinta/90"><span class="rounded-sm bg-[#FEF7E0] px-1 text-white">${g.t}</span> ${g.significa}</li>`).join('')}</ul>
      </div>` : ''}
    </article>`;
  };
  // Desplegable de la lección: cerrado por defecto, se abre tocando el título
  const recamara = (prompts) => `
    <details class="group rounded-lg border border-borde bg-panel" data-recamara>
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-fondo">
        <span>
          <span class="block text-sm font-medium text-senal">Recámara de prompts</span>
          <span class="block font-display text-xl font-semibold leading-tight text-white">${prompts.length} prompts de arquitecto para reutilizar</span>
        </span>
        <span class="shrink-0 text-sm"><span class="text-senal group-open:hidden">Abrir</span><span class="hidden text-tenue group-open:inline">Cerrar</span></span>
      </summary>
      <div class="space-y-4 border-t border-borde p-5">
        <p class="max-w-[64ch] text-sm leading-relaxed text-tenue">Listos para copiar cuando empieces un proyecto real. Lo resaltado es vocabulario de arquitecto: fíjate en cómo se dice, y poco a poco escribirás así sin mirar. Todos están también en la <a href="#recamara" class="text-senal underline underline-offset-4">Recámara</a> del menú.</p>
        <div class="grid gap-4 xl:grid-cols-2">${prompts.map(p => promptRecamara(p)).join('')}</div>
      </div>
    </details>`;

  // Activa botones de copiar y pasos marcables dentro de una lección (lo llama app.js)
  const CLAVE_PASOS = 'curso-claude-pasos';
  const leerPasos = () => { try { return JSON.parse(localStorage.getItem(CLAVE_PASOS)) || {}; } catch { return {}; } };
  function activar(raiz, clave) {
    if (clave) {   // con clave: la lección entera; sin clave: solo los botones de copiar de un fragmento nuevo
      activarDecisiones(raiz);
      activarArboles(raiz);
      activarPestanas(raiz);
      activarSesiones(raiz);
      activarFallos(raiz);
      activarSelectores(raiz);
      activarRespondedores(raiz);
    }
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
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor,
    recamara, promptRecamara,
  };
})();

// Registro de lecciones: clave "pilar/leccion" → { html(ctx), init(raiz, ctx) }
window.LECCIONES = window.LECCIONES || {};
