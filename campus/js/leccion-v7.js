// Vista de lección v7 (plan docs/plan-v7.md): la lección se estudia por etapas, una pantalla cada vez.
// Apertura (el encargo) → sesiones de una idea → Taller → Cierre. El manual en PDF imprime todas seguidas.
// Datos de la lección: apertura { encargo, preguntas }, sesiones [{ id, corto, titulo, minutos, problema, idea, visual,
//   pregunta, porDentro, ejemplo, dilo, comprueba, llevate }], taller { intro, comprueba }, más los campos de siempre
//   (aprender, practica, entregable, esencial, errores, repaso, masAlla, glosario, fuentes).
window.VistaLeccionV7 = (function () {
  const { esc, tabla, caja, progreso } = window.C;
  const V = () => window.VistaLeccion;
  const I = () => window.Interactivos;

  // Etapas: [id, nombre corto, minutos]
  const etapas = (L) => [['apertura', 'El encargo', 3], ...L.sesiones.map((S) => [S.id, S.corto, S.minutos]), ['taller', 'Taller', L.minPractica], ['cierre', 'Cierre', 5]];
  const hecha = (L, e) => window.Estado.sesionHecha(L.id, e);
  const lectura = (ps) => (Array.isArray(ps) ? ps : [ps]).map((p) => `<p class="lectura text-[18px] leading-[1.75] text-tinta">${p}</p>`).join('');
  const sub = (t, extra = '') => `<h3 class="font-serif text-2xl text-navy">${t}${extra}</h3>`;

  // ---------- Piezas de una sesión ----------
  // El caso: dónde se atasca el encargo en esta sesión
  const problema = (t) => `<div class="sin-corte print-color rounded-xl bg-suave px-5 py-4"><p class="text-[13px] font-semibold text-accion">El caso</p><p class="mt-1 text-[16px] leading-relaxed text-tinta">${t}</p></div>`;

  // Dilo como un experto: el término del oficio y cómo decirlo en tres registros
  function dilo(D) {
    const reg = [['Con tu equipo', D.equipo], ['Con un perfil técnico', D.tecnico], ['Con dirección', D.direccion]];
    return `<div class="sin-corte overflow-hidden rounded-xl border-2 border-navy">
      <div class="px-5 pb-4 pt-5"><p class="text-[13px] font-semibold text-accion">Dilo como un experto</p>
        <p class="mt-1 font-serif text-[26px] leading-tight text-navy">${D.termino}${D.en ? ` <span class="font-sans text-base font-normal text-tenue">(${D.en})</span>` : ''}</p>
        <p class="mt-2 max-w-2xl text-[15px] leading-relaxed text-tinta">${D.define}</p></div>
      <div class="grid border-t border-linea sm:grid-cols-3">${reg.map(([q, t], i) => `<div class="p-5 ${i ? 'border-t border-linea sm:border-l sm:border-t-0' : ''}">
        <p class="text-[13px] font-semibold text-tenue">${q}</p><p class="lectura mt-1.5 text-[15.5px] leading-relaxed text-tinta">«${t}»</p></div>`).join('')}</div></div>`;
  }

  // Ejemplo: antes y después, o ejemplo resuelto (formato v6)
  function ejemplo(E) {
    if (!E) return '';
    if (E.tipo === 'resuelto') return V().resuelto(E);
    return `<div class="space-y-3">${E.items.map(([a, d, n]) => `
      <div class="sin-corte overflow-hidden rounded-xl border border-linea">
        <div class="print-color bg-suave px-5 py-4"><p class="text-[13px] font-semibold text-tenue">Antes</p><p class="copiable mt-1 font-mono text-[13px] text-tenue">${esc(a)}</p></div>
        <div class="bg-white px-5 py-4"><p class="text-[13px] font-semibold text-ok">Después</p><p class="copiable mt-1 font-mono text-[13px] leading-relaxed text-tinta">${esc(d)}</p>
        <p class="mt-3 text-[15px] text-tinta"><span class="font-semibold text-navy">Qué ha cambiado:</span> ${n}</p></div></div>`).join('')}</div>`;
  }

  function sesion(L, S, n, imprimir) {
    return `<div class="space-y-8">
      ${imprimir ? '' : `<p class="text-sm text-tenue">Sesión ${n} de ${L.sesiones.length} · unos ${S.minutos} minutos</p>`}
      <h2 class="${imprimir ? 'text-3xl' : '-mt-6 text-4xl sm:text-5xl'} font-serif leading-[1.02] text-navy">${S.titulo}</h2>
      ${problema(S.problema)}
      <div class="space-y-5">${lectura(S.idea)}</div>
      ${S.visual ? V().visual(S.visual) : ''}
      ${S.porDentro ? `<section class="space-y-4 border-l-4 border-navy pl-5">${sub('Por dentro', ' <span class="font-sans text-base font-normal text-tenue">· por qué funciona</span>')}${lectura(S.porDentro)}</section>` : ''}
      ${S.ejemplo ? `<section class="space-y-4">${sub(S.ejemplo.tipo === 'resuelto' ? 'Míralo hecho' : 'Antes y después')}${ejemplo(S.ejemplo)}</section>` : ''}
      ${S.dilo ? dilo(S.dilo) : ''}
      ${S.comprueba?.length ? `<section class="space-y-4">${sub('Compruébalo')}${S.comprueba.map((P, i) => I().pintar(P, `${L.id}:${S.id}:${i}`, imprimir)).join('')}</section>` : ''}
      ${S.llevate ? `<div class="sin-corte print-color rounded-xl bg-navy px-6 py-5 text-white"><p class="text-[13px] font-semibold text-white/70">Para llevarte</p><p class="mt-1 text-[17px] font-semibold leading-relaxed">${S.llevate}</p></div>` : ''}
    </div>`;
  }

  // ---------- Apertura, taller y cierre ----------
  function apertura(L, imprimir) {
    const A = L.apertura;
    return `<div class="space-y-10">
      <section class="banda print-color rounded-2xl bg-navy p-6 text-white sm:p-8">
        <p class="text-[13px] font-semibold text-white/70">El encargo · lo resolverás a lo largo de la lección</p>
        <div class="mt-3 space-y-4">${(Array.isArray(A.encargo) ? A.encargo : [A.encargo]).map((p) => `<p class="lectura text-[18px] leading-[1.7] text-white/90">${p}</p>`).join('')}</div>
      </section>
      <section class="space-y-4">${sub('Al terminar sabrás')}
        <ol class="space-y-3">${L.aprender.map(([t, d], i) => `<li class="flex gap-4"><span class="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-navy text-sm font-semibold text-navy">${i + 1}</span>
          <div><p class="font-semibold text-navy">${t}</p><p class="mt-0.5 text-[15px] leading-relaxed text-tenue">${d}</p></div></li>`).join('')}</ol></section>
      <section class="space-y-4">${sub('El recorrido')}
        <ol class="divide-y divide-linea rounded-xl border border-linea bg-white">${L.sesiones.map((S, i) => `<li class="flex items-baseline gap-4 px-5 py-3">
          <span class="cifra w-6 text-xl text-tenue">${i + 1}</span><span class="flex-1"><span class="block font-semibold text-navy">${S.titulo}</span><span class="block text-sm text-tenue">${S.pregunta || S.corto}</span></span>
          <span class="shrink-0 text-sm text-tenue">${S.minutos} min</span></li>`).join('')}
          <li class="flex items-baseline gap-4 px-5 py-3"><span class="w-6"></span><span class="flex-1 font-semibold text-navy">Taller y entregable</span><span class="shrink-0 text-sm text-tenue">${L.minPractica} min</span></li></ol></section>
      ${A.preguntas?.length ? `<section class="space-y-4">${sub('Antes de empezar: ¿qué harías tú?')}
        <p class="text-[15px] text-tenue">Responde sin pensarlo mucho. No cuenta para nada: intentarlo antes de leer hace que lo que viene después se quede mejor.</p>
        ${A.preguntas.map((P, i) => I().pintar({ ...P, diferida: true }, `${L.id}:apertura:${i}`, imprimir)).join('')}</section>` : ''}
    </div>`;
  }

  function taller(L, imprimir) {
    const T = L.taller || {}; const hechos = imprimir ? [] : progreso.practica(L.id);
    return `<div class="space-y-8">
      <h2 class="font-serif text-4xl text-navy sm:text-5xl">Taller</h2>
      ${T.intro ? lectura(T.intro) : ''}
      ${T.comprueba?.length ? `<section class="space-y-4">${T.comprueba.map((P, i) => I().pintar(P, `${L.id}:taller:${i}`, imprimir)).join('')}</section>` : ''}
      <section class="space-y-4">${sub('Con tu propio trabajo')}
        <div class="space-y-3">${L.practica.map(([t, d, m], i) => `
          <label class="sin-corte flex cursor-pointer gap-4 rounded-xl border border-linea bg-white p-4 hover:border-navy">
            ${imprimir ? '<span class="mt-1 h-4 w-4 shrink-0 rounded border-2 border-navy"></span>' : `<input type="checkbox" data-practica="${i}" ${hechos.includes(i) ? 'checked' : ''} class="mt-1 h-5 w-5 shrink-0 accent-[#1E8A5A]">`}
            <span><span class="font-semibold text-navy">${t}</span> <span class="text-sm text-tenue">· ${m} min</span>
            <span class="mt-1 block text-[15px] leading-relaxed text-tenue">${d}</span></span></label>`).join('')}</div></section>
      ${imprimir ? '' : V().decideTu(L)}
      ${L.entregable ? V().entregable(L, imprimir) : ''}
    </div>`;
  }

  // Hazlo de memoria (piloto 2026-11-28 en 02.3): escribir el prompt sin mirar y compararlo con una lista.
  // Lo que falta vuelve a las Tarjetas de repaso (clave 'h:LID:j', ciclo 2/7/21 días de js/estado.js).
  // El borrador solo se guarda en este navegador (campus-memoria-LID:j).
  const borrador = {
    leer: (k) => { try { return localStorage.getItem(`campus-memoria-${k}`) || ''; } catch (e) { return ''; } },
    poner: (k, t) => { try { localStorage.setItem(`campus-memoria-${k}`, t); } catch (e) {} },
  };
  function retoMemoria(L, R, j, imprimir) {
    const k = `${L.id}:${j}`; const previo = imprimir ? null : window.Estado.tarjeta(`h:${k}`);
    const lista = (marcable) => `<ul class="space-y-2">${R.mira.map((m, i) => `<li><label class="flex gap-3 text-[15px] leading-relaxed text-tinta">
      ${marcable ? `<input type="checkbox" data-mira="${i}" class="mt-1 h-4 w-4 shrink-0 accent-[#1E8A5A]">` : '<span class="mt-1.5 h-3.5 w-3.5 shrink-0 rounded border-2 border-navy"></span>'}<span>${m}</span></label></li>`).join('')}</ul>`;
    const modelo = `<p class="copiable whitespace-pre-wrap rounded-lg bg-suave p-4 font-mono text-[13px] leading-relaxed text-tinta">${esc(R.modelo)}</p>`;
    return `<div class="sin-corte space-y-4 rounded-xl border-2 border-navy p-5" data-reto="${j}">
      ${R.ambito ? `<p class="text-[13px] font-semibold text-accion">${R.ambito}</p>` : ''}
      <p class="text-[16px] leading-relaxed text-tinta">${R.encargo}</p>
      ${previo?.faltan?.length ? `<p class="rounded-lg bg-suave px-4 py-3 text-[14px] text-tinta"><span class="font-semibold text-navy">La última vez te faltó:</span> ${previo.faltan.map((i) => R.mira[i]).filter(Boolean).join(' · ')}</p>` : ''}
      ${imprimir ? `<div class="space-y-3"><p class="font-semibold text-navy">Comprueba que tu prompt tiene:</p>${lista(false)}<p class="font-semibold text-navy">Una versión modelo</p>${modelo}</div>` : `
        <label class="block"><span class="text-sm text-tenue">Tu prompt, escrito sin mirar la lección</span>
          <textarea data-memoria="${k}" rows="7" class="mt-1 w-full rounded-lg border border-linea bg-white p-3 font-mono text-[13px] leading-relaxed text-tinta focus:border-navy focus:outline-none">${esc(borrador.leer(k))}</textarea></label>
        <button data-comparar class="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy2">Comparar con la lista</button>
        <div data-comparacion class="hidden space-y-4 border-t border-linea pt-4">
          <p class="font-semibold text-navy">Marca lo que tu prompt sí tiene</p>${lista(true)}
          <details><summary class="cursor-pointer text-sm font-medium text-accion">Ver una versión modelo</summary><div class="mt-3">${modelo}</div></details>
          <button data-guardar class="btn-pri rounded-md px-4 py-2 text-sm font-semibold">Guardar resultado</button>
          <p data-aviso class="text-[14px] text-tinta" role="status"></p>
        </div>`}
    </div>`;
  }
  function memoria(L, imprimir) {
    const M = L.memoria; if (!M?.retos?.length) return '';
    return `<section class="space-y-4">${sub('Hazlo de memoria')}
      <p class="text-[15px] leading-relaxed text-tenue">Antes de ver el resumen, escribe sin mirar. Recordar cuesta más que releer, y por eso se queda. Después compara con la lista: lo que se te olvide volverá a tus Tarjetas de repaso en 2 días; si lo tienes todo, en 7.</p>
      ${M.retos.map((R, j) => retoMemoria(L, R, j, imprimir)).join('')}</section>`;
  }
  function activarMemoria(L, raiz) {
    raiz.querySelectorAll('[data-reto]').forEach((caja) => {
      const j = +caja.dataset.reto; const R = L.memoria.retos[j];
      const ta = caja.querySelector('[data-memoria]');
      if (ta) ta.oninput = () => borrador.poner(ta.dataset.memoria, ta.value);
      const comparar = caja.querySelector('[data-comparar]');
      if (comparar) comparar.onclick = () => { caja.querySelector('[data-comparacion]').classList.remove('hidden'); comparar.classList.add('hidden'); };
      const guardar = caja.querySelector('[data-guardar]');
      if (guardar) guardar.onclick = () => {
        const faltan = R.mira.map((_, i) => i).filter((i) => !caja.querySelector(`[data-mira="${i}"]`).checked);
        window.Estado.registrarMemoria(`h:${L.id}:${j}`, faltan);
        caja.querySelector('[data-aviso]').textContent = faltan.length
          ? `Guardado. Te faltaron ${faltan.length} de ${R.mira.length} puntos: el reto volverá a tus Tarjetas de repaso en 2 días.`
          : 'Guardado. Lo tenías todo: el reto volverá dentro de 7 días para afianzarlo.';
      };
    });
  }

  function cierre(L, imprimir) {
    const Es = L.esencial;
    const previas = imprimir ? '' : (L.apertura.preguntas || []).map((P, i) => {
      const r = I().previa(`${L.id}:apertura:${i}`);
      return `<div class="space-y-2"><p class="text-[15px] text-tinta">${r != null ? `Al empezar elegiste: <span class="font-semibold text-navy">${P.o[+r][0]}</span>. ${P.o[+r][1] ? 'Acertaste; ahora sabes por qué.' : '¿La cambiarías ahora?'}` : 'No respondiste al empezar; aquí tienes la solución.'}</p>${I().pintar(P, `${L.id}:cierre:${i}`, true)}</div>`;
    }).join('');
    const vocab = L.sesiones.filter((S) => S.dilo).map((S) => S.dilo);
    return `<div class="space-y-10">
      <h2 class="font-serif text-4xl text-navy sm:text-5xl">Cierre</h2>
      ${previas ? `<section class="space-y-4">${sub('Vuelve a tu primera respuesta')}${previas}</section>` : ''}
      ${memoria(L, imprimir)}
      <section class="space-y-4">${sub('Lo esencial')}
        <div class="sin-corte print-color rounded-xl bg-navy p-6 text-white"><ul class="space-y-2.5 text-[16px] leading-relaxed">${Es.resumen.map((r) => `<li class="flex gap-3"><span class="text-white/50">—</span><span>${r}</span></li>`).join('')}</ul></div></section>
      ${vocab.length ? `<section class="space-y-4">${sub('Vocabulario del oficio')}
        <p class="text-[15px] text-tenue">Los términos de esta lección, con la frase precisa para usarlos ante un perfil técnico.</p>
        <dl class="divide-y divide-linea rounded-xl border border-linea bg-white">${vocab.map((D) => `<div class="sin-corte grid gap-1 px-5 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <dt class="font-semibold text-navy">${D.termino}${D.en ? `<span class="block text-sm font-normal text-tenue">${D.en}</span>` : ''}</dt><dd class="text-[15px] leading-relaxed text-tinta">${D.define}</dd></div>`).join('')}</dl></section>` : ''}
      ${Es.tabla ? `<section class="space-y-4">${sub(Es.tabla.titulo)}${tabla(Es.tabla.cab, Es.tabla.filas)}</section>` : ''}
      ${L.errores?.length ? `<section class="space-y-4">${sub('Errores frecuentes')}
        <ul class="space-y-3">${L.errores.map(([e, a]) => `<li class="sin-corte grid gap-1 rounded-xl border border-linea bg-white px-5 py-4 sm:grid-cols-2 sm:gap-6"><p class="text-[15px] text-tinta"><span class="font-semibold text-[#B91C1C]">✗</span> ${e}</p><p class="text-[15px] text-tinta"><span class="font-semibold text-ok">✓</span> ${a}</p></li>`).join('')}</ul></section>` : ''}
      <section class="space-y-4">${sub('Plantillas')}${imprimir ? Es.plantillas.map((p) => window.C.plantilla(p)).join('') : V().plantillasPlegadas(L)}</section>
      ${imprimir ? '' : `<section class="space-y-3">${sub('Repaso: responde antes de abrir')}
        ${L.repaso.map(([p, r]) => `<details class="rounded-xl border border-linea bg-white"><summary class="cursor-pointer px-5 py-3 text-[15px] font-medium hover:text-accion">${p}</summary>
          <p class="border-t border-linea bg-suave px-5 py-3 text-[15px] text-tinta">${r}</p></details>`).join('')}</section>`}
      <section class="${imprimir ? 'space-y-4' : 'border-t border-linea pt-8'}">
        ${imprimir ? sub('Para ir más allá') : `<details><summary class="cursor-pointer font-serif text-xl text-navy">Para ir más allá <span class="font-sans text-sm font-normal text-tenue">· matices y casos avanzados</span></summary>`}
          <div class="${imprimir ? '' : 'mt-5'} space-y-4">${L.masAlla.map(([t, d]) => `<div class="sin-corte"><p class="font-semibold text-navy">${t}</p><p class="mt-1 text-[15px] leading-relaxed text-tenue">${d}</p></div>`).join('')}</div>
        ${imprimir ? '' : '</details>'}
        <p class="mt-6 text-sm text-tenue">Fuentes: ${L.fuentes.map(([n, u]) => `<a class="text-accion hover:underline" href="${u}" target="_blank" rel="noopener">${n}</a>`).join('; ')}.</p>
      </section>
    </div>`;
  }

  function etapaHtml(L, e, imprimir) {
    if (e === 'apertura') return apertura(L, imprimir);
    if (e === 'taller') return taller(L, imprimir);
    if (e === 'cierre') return cierre(L, imprimir);
    const n = L.sesiones.findIndex((S) => S.id === e);
    return sesion(L, L.sesiones[n], n + 1, imprimir);
  }

  // Manual en PDF: todas las etapas seguidas, con las piezas resueltas
  const cuerpo = (L) => etapas(L).map(([e]) => `<div class="space-y-6 ${e === 'apertura' ? '' : 'pt-4'}">${etapaHtml(L, e, true)}</div>`).join('');

  // ---------- Pantalla ----------
  function render(L, raiz, etapa) {
    const Es = etapas(L); const ids = Es.map(([e]) => e);
    const actual = ids.includes(etapa) ? etapa : 'apertura';
    const pos = ids.indexOf(actual); const sig = Es[pos + 1]; const ant = Es[pos - 1];
    const opcional = window.C.esOpcional(L.id);
    const hermanas = opcional ? window.C.opcionalesDe(L.modulo) : window.C.leccionesDe(L.modulo);
    const hp = hermanas.findIndex((x) => x.id === L.id); const lSig = hermanas[hp + 1]; const lAnt = hermanas[hp - 1];
    const M = window.C.modulo(L.modulo); const completa = progreso.hecha(L.id);
    const llevate = L.sesiones.filter((S) => hecha(L, S.id) && S.llevate);
    const enlace = (e) => `#/leccion/${L.id}/${e}`;

    raiz.innerHTML = `
    <div class="flex gap-12">
      <main class="min-w-0 max-w-3xl flex-1">
        <header class="${actual === 'apertura' ? 'mb-8' : 'mb-6'}">
          <p class="text-sm font-semibold text-accion">Módulo ${L.modulo} · ${opcional ? `Lección opcional ${L.orden}` : `Lección ${L.orden} de ${hermanas.length}`}</p>
          ${actual === 'apertura' ? `<h1 class="mt-3 font-serif text-5xl text-navy sm:text-6xl">${L.titulo}</h1>
            <p class="lectura mt-4 text-xl leading-relaxed text-tinta/80">${L.subtitulo}</p>
            <p class="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-tenue"><span>${L.sesiones.length} sesiones de unos 10 minutos</span><span>${L.minPractica} min de taller</span>${L.entregable ? '<span>Entregable con rúbrica</span>' : ''}${(L.dominios || []).map((d) => `<span title="${window.DOMINIOS[d]}">Certificación ${d}</span>`).join('')}</p>`
          : `<p class="mt-1 font-semibold text-navy">${L.titulo}</p>`}
        </header>
        <nav aria-label="Etapas de la lección" class="no-imprimir mb-10 border-b border-linea">
          <ol class="flex flex-wrap gap-x-1">${Es.map(([e, t], i) => `<li><a href="${enlace(e)}" title="${t}" ${e === actual ? 'aria-current="step"' : ''}
            class="-mb-px flex items-center gap-2 border-b-[3px] px-2.5 py-2.5 text-sm ${e === actual ? 'border-acento font-semibold text-navy' : 'border-transparent text-tenue hover:text-navy'}">
            <span aria-hidden="true" class="grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold ${hecha(L, e) ? 'bg-ok text-white' : e === actual ? 'bg-navy text-white' : 'border border-linea'}">${hecha(L, e) ? '✓' : i === 0 ? '·' : e === 'taller' ? 'T' : e === 'cierre' ? 'C' : i}</span><span class="${e === actual ? '' : 'sr-only sm:not-sr-only'}">${t}</span></a></li>`).join('')}</ol>
        </nav>
        <div id="etapa">${etapaHtml(L, actual, false)}</div>
        <footer class="mt-14 space-y-6 border-t border-linea pt-8">
          ${sig ? `<div class="flex flex-wrap items-center justify-between gap-4">
              ${ant ? `<a href="${enlace(ant[0])}" class="text-sm font-medium text-tenue hover:text-navy">← ${ant[1]}</a>` : '<span></span>'}
              <button id="siguiente" class="btn-pri rounded-xl px-6 py-3.5 font-extrabold">Siguiente: ${sig[1]}</button></div>`
          : `<button id="completar" class="w-full rounded-xl px-5 py-3.5 font-semibold sm:w-auto ${completa ? 'border border-ok text-ok' : 'btn-pri'}">${completa ? '✓ Lección completada · desmarcar' : 'Marcar la lección como completada'}</button>
            <nav class="grid gap-3 sm:grid-cols-2">
              ${lAnt ? `<a href="#/leccion/${lAnt.id}" class="rounded-xl border border-linea p-4 hover:border-navy"><span class="text-xs text-tenue">Lección anterior</span><span class="mt-1 block font-medium text-navy">${lAnt.titulo}</span></a>` : '<span></span>'}
              ${lSig ? `<a href="#/leccion/${lSig.id}" class="rounded-xl border border-linea p-4 text-right hover:border-navy"><span class="text-xs text-tenue">Siguiente lección</span><span class="mt-1 block font-medium text-navy">${lSig.titulo}</span></a>`
                : opcional ? `<a href="#/modulo/${L.modulo}" class="rounded-xl border border-linea p-4 text-right hover:border-navy"><span class="text-xs text-tenue">Volver</span><span class="mt-1 block font-medium text-navy">Módulo ${M.id} · ${M.titulo}</span></a>`
                : window.VistaModulo?.tiene(L.modulo) ? `<a href="#/cierre/${L.modulo}" class="rounded-xl border border-navy bg-navy p-4 text-right text-white hover:bg-navy2"><span class="text-xs text-white/70">Para terminar</span><span class="mt-1 block font-medium">Cierre del módulo ${M.id}</span></a>`
                : `<a href="#/prueba/${L.modulo}" class="rounded-xl border border-navy bg-navy p-4 text-right text-white hover:bg-navy2"><span class="text-xs text-white/70">Para terminar</span><span class="mt-1 block font-medium">Prueba del módulo ${M.id}</span></a>`}
            </nav>`}
        </footer>
      </main>
      <aside class="hidden w-64 shrink-0 xl:block">
        <div class="sticky top-24 space-y-3 text-sm">
          <p class="font-semibold text-navy">Tu resumen</p>
          ${llevate.length ? `<ul class="space-y-3 border-l-2 border-ok pl-4">${llevate.map((S) => `<li class="leading-relaxed text-tinta">${S.llevate}</li>`).join('')}</ul>`
            : '<p class="leading-relaxed text-tenue">Se irá escribiendo aquí: al terminar cada sesión, su idea clave.</p>'}
        </div>
      </aside>
    </div>`;

    // Interacción
    I().activar(raiz);
    V().activarCasos(raiz);
    if (L.memoria) activarMemoria(L, raiz);
    const sb = raiz.querySelector('#siguiente');
    if (sb) sb.onclick = () => { window.Estado.marcarSesion(L.id, actual, 0); location.hash = enlace(sig[0]); };
    const cb = raiz.querySelector('#completar');
    if (cb) cb.onclick = () => { window.Estado.marcarSesion(L.id, 'cierre', 0); progreso.alternar(L.id); render(L, raiz, actual); window.App.lateral(); };
    raiz.querySelectorAll('[data-practica]').forEach((c) => (c.onchange = () => progreso.marcarPractica(L.id, +c.dataset.practica, c.checked)));
    raiz.querySelectorAll('[data-nivel]').forEach((b) => (b.onclick = () => {
      const [i, n] = b.dataset.nivel.split(':').map(Number); const y = window.scrollY;
      window.Estado.fijarNivel(L.id, i, n); render(L, raiz, actual); window.scrollTo(0, y);
    }));
  }

  return { render, cuerpo, etapas };
})();
