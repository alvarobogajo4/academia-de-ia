// Vista de lección v7 (plan docs/plan-v7.md): la lección se estudia por etapas, una pantalla cada vez.
// Apertura (el encargo) → sesiones de una idea → Taller → Cierre. El manual en PDF imprime todas seguidas.
// Datos de la lección: apertura { encargo, preguntas }, sesiones [{ id, corto, titulo, minutos, problema, idea, visual,
//   pregunta, porDentro, ejemplo, dilo, comprueba, llevate }], taller { intro, comprueba }, más los campos de siempre
//   (aprender, practica, entregable, esencial, errores, repaso, masAlla, glosario, fuentes).
window.VistaLeccionV7 = (function () {
  const { esc, tabla, caja, progreso } = window.C;
  const V = () => window.VistaLeccion;
  const I = () => window.Interactivos;
  const Hb = () => window.Habitos;   // hábitos base (js/habitos.js)

  // Etapas: [id, nombre corto, minutos]
  const etapas = (L) => [['apertura', 'El encargo', 3], ...L.sesiones.map((S) => [S.id, S.corto, S.minutos]), ['taller', 'Taller', L.minPractica], ['cierre', 'Cierre', 5]];
  const hecha = (L, e) => window.Estado.sesionHecha(L.id, e);
  const lectura = (ps) => (Array.isArray(ps) ? ps : [ps]).map((p) => `<p class="lectura text-[18px] leading-[1.75] text-tinta">${p}</p>`).join('');
  const sub = (t, extra = '') => `<h3 class="font-serif text-2xl text-navy">${t}${extra}</h3>`;

  // Capturas reales de Claude (2026-12-09): imágenes en window.CAPTURAS (paquete protegido mNN/capturas.js, nunca en la web pública).
  // capturas: [{ id, titulo, pie, marcas: [[x %, y %, texto]] }]: las marcas se numeran sobre la imagen y se explican debajo.
  function capturas(Cs) {
    return Cs.map((C) => {
      const img = (window.CAPTURAS || {})[C.id];
      const marcas = C.marcas || [];
      return `<figure class="sin-corte space-y-3">
        ${C.titulo ? `<p class="font-semibold text-navy">${C.titulo}</p>` : ''}
        ${img ? `<div class="relative overflow-hidden rounded-xl border border-linea bg-white" style="max-width:${Math.round((img.ancho || 1400) / 2)}px"><img src="${img.src}" alt="${esc(img.alt || C.titulo || '')}" class="block h-auto w-full" loading="lazy">
          ${marcas.map(([x, y], i) => `<span aria-hidden="true" class="print-color absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-acento text-[12px] font-semibold text-sobre ring-2 ring-white" style="left:${x}%;top:${y}%">${i + 1}</span>`).join('')}</div>`
          : `<div class="rounded-xl border border-dashed border-linea px-5 py-8 text-center text-sm text-tenue">Captura en preparación</div>`}
        ${marcas.length ? `<ol class="space-y-1.5 text-[15px] leading-relaxed">${marcas.map(([, , t], i) => `<li class="flex gap-3"><span class="print-color mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-acento text-xs font-semibold text-sobre">${i + 1}</span><span>${t}</span></li>`).join('')}</ol>` : ''}
        ${C.pie ? `<figcaption class="text-sm text-tenue">${C.pie}</figcaption>` : ''}</figure>`;
    }).join('');
  }

  // ---------- Piezas de una sesión ----------
  // El caso: dónde se atasca el encargo en esta sesión
  const problema = (t) => `<div class="sin-corte border-b border-t border-b-linea border-t-navy py-4"><p class="text-[13px] font-semibold text-accion">El caso</p><p class="lectura mt-1 text-[17px] leading-relaxed text-tinta">${t}</p></div>`;

  // Dilo como un experto: el término del oficio y cómo decirlo en tres registros
  function dilo(D) {
    const reg = [['Con tu equipo', D.equipo], ['Con un perfil técnico', D.tecnico], ['Con dirección', D.direccion]];
    return `<div class="banda degradado sin-corte print-color relative overflow-hidden rounded-3xl bg-navy text-white">
      <div class="px-6 pb-5 pt-6"><p class="text-[13px] font-medium text-white/80">Dilo como un experto</p>
        <p class="mt-1 font-serif text-[28px] leading-tight">${D.termino}${D.en ? ` <span class="font-sans text-base font-normal text-white/75">(${D.en})</span>` : ''}</p>
        <p class="lectura mt-2 max-w-2xl text-[16.5px] leading-relaxed text-white/90">${D.define}</p></div>
      <div class="grid border-t border-white/20 sm:grid-cols-3">${reg.map(([q, t], i) => `<div class="p-5 ${i ? 'border-t border-white/20 sm:border-l sm:border-t-0' : ''}">
        <p class="text-[13px] font-medium text-white/75">${q}</p><p class="lectura mt-1.5 text-[15.5px] leading-relaxed text-white">«${t}»</p></div>`).join('')}</div></div>`;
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

  // Formato v8 (piloto 06.3): un caso resuelto de principio a fin, para leer sin gastar tokens.
  // recorrido: { titulo, situacion, pasos: [[quién, qué hace, texto (prompt o salida), nota del experto]], clave }
  function recorrido(R) {
    return `<div class="space-y-4"><div class="rounded-xl border border-linea bg-white px-5 py-4"><p class="font-semibold text-navy">${R.titulo}</p><p class="mt-1 text-[15px] leading-relaxed text-tenue">${R.situacion}</p></div>
      <ol class="space-y-4">${R.pasos.map(([quien, que, texto, nota], i) => `<li class="sin-corte overflow-hidden rounded-xl border border-linea bg-white">
        <div class="flex flex-wrap items-baseline gap-x-3 border-b border-linea bg-suave px-5 py-2.5"><span class="cifra text-sm text-tenue">${i + 1}</span><span class="rounded-full border border-navy px-2.5 py-0.5 text-[12.5px] font-semibold text-navy">${quien}</span><span class="text-[15px] font-medium text-navy">${que}</span></div>
        ${texto ? `<pre class="copiable max-h-[28rem] overflow-auto whitespace-pre-wrap px-5 py-4 font-mono text-[12.5px] leading-relaxed text-tinta">${esc(texto)}</pre>` : ''}
        ${nota ? `<p class="border-t border-linea px-5 py-3 text-[15px] leading-relaxed text-tinta"><span class="font-semibold text-accion">Ojo de experto:</span> ${nota}</p>` : ''}</li>`).join('')}</ol>
      ${R.clave ? `<p class="rounded-xl bg-oro px-5 py-4 text-[15.5px] leading-relaxed text-navy"><span class="font-semibold">La clave:</span> ${R.clave}</p>` : ''}</div>`;
  }

  function sesion(L, S, n, imprimir) {
    return `<div class="space-y-8">
      ${imprimir ? '' : `<p class="text-sm text-tenue">Sesión ${n} de ${L.sesiones.length} · unos ${S.minutos} minutos</p>`}
      <div class="relative">${imprimir ? '' : `<span class="num-sesion font-serif" aria-hidden="true">${String(n).padStart(2, '0')}</span>`}
        <h2 class="relative ${imprimir ? 'text-3xl' : '-mt-6 text-4xl sm:text-5xl'} font-serif leading-[1.02] text-navy">${S.titulo}</h2></div>
      ${problema(S.problema)}
      ${Hb() ? Hb().bloque(S, imprimir) : ''}
      <div class="space-y-5">${lectura(S.idea)}</div>
      ${S.visual ? V().visual(S.visual) : ''}
      ${S.capturas?.length ? `<section class="space-y-6">${sub('Así se ve en Claude')}${capturas(S.capturas)}</section>` : ''}
      ${S.porDentro ? `<section class="space-y-4 border-l-2 border-acento pl-5">${sub('Por dentro', ' <span class="font-sans text-base font-normal text-tenue">· por qué funciona</span>')}${lectura(S.porDentro)}</section>` : ''}
      ${S.recorrido ? `<section class="space-y-4">${sub('Míralo hecho de principio a fin', ' <span class="font-sans text-base font-normal text-tenue">· sin gastar tokens</span>')}${recorrido(S.recorrido)}</section>` : ''}
      ${S.ejemplo ? `<section class="space-y-4">${sub(S.ejemplo.tipo === 'resuelto' ? 'Míralo hecho' : 'Antes y después')}${ejemplo(S.ejemplo)}</section>` : ''}
      ${S.dilo ? dilo(S.dilo) : ''}
      ${S.comprueba?.length ? `<section class="space-y-4">${sub('Compruébalo')}${S.comprueba.map((P, i) => I().pintar(P, `${L.id}:${S.id}:${i}`, imprimir)).join('')}</section>` : ''}
      ${S.llevate ? `<div class="sin-corte print-color rounded-3xl border border-acento bg-oro px-6 py-5"><p class="text-[13px] font-medium text-accion">Para llevarte</p><p class="mt-1 text-[18px] font-medium leading-relaxed text-navy">${S.llevate}</p></div>` : ''}
      ${Hb() ? Hb().vuelveEn(L, S) : ''}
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
      ${Hb() ? Hb().traes(L) : ''}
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
            ${imprimir ? '<span class="mt-1 h-4 w-4 shrink-0 rounded border-2 border-navy"></span>' : `<input type="checkbox" data-practica="${i}" ${hechos.includes(i) ? 'checked' : ''} class="mt-1 h-5 w-5 shrink-0 accent-[#1E7A4C]">`}
            <span><span class="font-semibold text-navy">${t}</span> <span class="text-sm text-tenue">· ${m} min</span>
            <span class="mt-1 block text-[15px] leading-relaxed text-tenue">${d}</span></span></label>`).join('')}</div></section>
      ${imprimir ? '' : V().decideTu(L)}
      ${L.entregable ? V().entregable(L, imprimir) : ''}
    </div>`;
  }

  // Lo clave en 2 minutos (piloto 2026-11-29 en 02.3): frases que hay que poner sí o sí, ejemplos «así no / así sí»
  // y ejercicios de 30 segundos para elegir. Las frases también entran en Tarjetas de repaso (clave 'f:LID:i').
  function loClave(L, imprimir) {
    const K = L.clave; if (!K) return '';
    return `<section class="space-y-6">${sub('Lo clave en 2 minutos')}
      <p class="text-[15px] leading-relaxed text-tenue">Si solo te quedas con esto, ya escribes mejores prompts. Las frases vuelven a tus Tarjetas de repaso.</p>
      ${K.frases?.length ? `<div class="space-y-3"><h4 class="font-semibold text-navy">Frases que no pueden faltar</h4>
        <ul class="divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-white">${K.frases.map((F) => `<li class="sin-corte grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <p class="text-[14px] leading-snug text-tenue">${F.cuando}</p>
          <div><p class="font-mono text-[14px] font-semibold leading-relaxed text-navy">${F.frase}</p><p class="mt-1 text-[14px] text-tinta"><span class="text-tenue">Evita:</span> ${F.evita}</p></div></li>`).join('')}</ul></div>` : ''}
      ${K.ejemplos?.length ? `<div class="space-y-3"><h4 class="font-semibold text-navy">Ejemplos clave: así no, así sí</h4>${ejemplo({ tipo: 'antesDespues', items: K.ejemplos })}</div>` : ''}
      ${K.rapidos?.length ? `<div class="space-y-3"><h4 class="font-semibold text-navy">${K.rapidos.length === 3 ? 'Tres' : K.rapidos.length} ejercicios de 30 segundos</h4>
        ${K.rapidos.map((P, i) => I().pintar(P, `${L.id}:clave:${i}`, imprimir)).join('')}</div>` : ''}
    </section>`;
  }

  // Formato de tema (v8): preguntas de entrevista con respuesta de nivel sénior y qué evalúa quien pregunta.
  // entrevista: [[pregunta, respuesta, qué buscan]]. También entran en el Modo entrevista (js/entrevista.js).
  function entrevistaTema(L, imprimir) {
    if (!L.entrevista?.length) return '';
    return `<section class="space-y-3">${sub('Así te lo preguntarán en una entrevista')}
      <p class="text-[15px] text-tenue">Respóndela en voz alta antes de abrir la respuesta de nivel sénior.</p>
      ${L.entrevista.map(([p, r, busca]) => imprimir
        ? `<div class="sin-corte rounded-xl border border-linea px-5 py-4"><p class="font-semibold text-navy">${p}</p><p class="mt-2 text-[15px] leading-relaxed text-tinta">${r}</p>${busca ? `<p class="mt-2 text-sm text-tenue"><span class="font-semibold">Qué buscan:</span> ${busca}</p>` : ''}</div>`
        : `<details class="rounded-xl border border-linea bg-white"><summary class="cursor-pointer px-5 py-3 text-[15.5px] font-medium text-navy hover:text-accion">${p}</summary>
          <div class="space-y-2 border-t border-linea bg-suave px-5 py-4"><p class="text-[15px] leading-relaxed text-tinta">${r}</p>${busca ? `<p class="text-sm text-tenue"><span class="font-semibold text-navy">Qué buscan:</span> ${busca}</p>` : ''}</div></details>`).join('')}
    </section>`;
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
      ${loClave(L, imprimir)}
      <section class="space-y-4">${sub('Lo esencial')}
        <div class="sin-corte print-color rounded-xl bg-navy p-6 text-white"><ul class="space-y-2.5 text-[16px] leading-relaxed">${Es.resumen.map((r) => `<li class="flex gap-3"><span class="text-white/50">—</span><span>${r}</span></li>`).join('')}</ul></div></section>
      ${vocab.length ? `<section class="space-y-4">${sub('Vocabulario del oficio')}
        <p class="text-[15px] text-tenue">Los términos de esta lección, con la frase precisa para usarlos ante un perfil técnico.</p>
        <dl class="divide-y divide-linea rounded-xl border border-linea bg-white">${vocab.map((D) => `<div class="sin-corte grid gap-1 px-5 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <dt class="font-semibold text-navy">${D.termino}${D.en ? `<span class="block text-sm font-normal text-tenue">${D.en}</span>` : ''}</dt><dd class="text-[15px] leading-relaxed text-tinta">${D.define}</dd></div>`).join('')}</dl></section>` : ''}
      ${entrevistaTema(L, imprimir)}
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
    L = window.Casos ? window.Casos.aplicar(L) : L;   // caso de la familia del alumno (js/casos.js)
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
          <p class="text-sm font-semibold text-accion">${window.C.nombreModulo(L.modulo)} · ${opcional ? `Lección opcional ${L.orden}` : `Lección ${L.orden} de ${hermanas.length}`}</p>
          ${actual === 'apertura' ? `<h1 class="mt-3 font-serif text-5xl text-navy sm:text-6xl">${L.titulo}</h1>
            <p class="lectura mt-4 text-xl leading-relaxed text-tinta/80">${L.subtitulo}</p>
            <p class="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-tenue"><span>${L.sesiones.length} sesiones de unos 10 minutos</span><span>${L.minPractica} min de taller</span>${L.entregable ? '<span>Entregable con rúbrica</span>' : ''}${(L.dominios || []).map((d) => `<span title="${window.DOMINIOS[d]}">Certificación ${d}</span>`).join('')}</p>`
          : `<p class="mt-1 font-semibold text-navy">${L.titulo}</p>`}
          ${window.Casos ? window.Casos.cabecera(L) : ''}
          ${actual === 'apertura' ? `<p class="no-imprimir mt-4"><a href="#/subrayar/${L.id}" class="inline-flex items-center gap-2 rounded-full border border-linea px-4 py-2 text-sm font-medium text-accion hover:border-navy">Descargar para subrayar (PDF)</a></p>` : ''}
        </header>
        <nav aria-label="Etapas de la lección" class="no-imprimir mb-10 border-b border-linea">
          <ol class="flex flex-wrap gap-1.5 pb-4">${Es.map(([e, t], i) => `<li><a href="${enlace(e)}" title="${t}" ${e === actual ? 'aria-current="step"' : ''}
            class="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13.5px] ${e === actual ? 'border-acento bg-acento font-medium text-sobre' : hecha(L, e) ? 'border-ok text-ok hover:bg-white' : 'border-linea text-tenue hover:border-navy hover:text-navy'}">
            <span aria-hidden="true">${hecha(L, e) ? '✓' : e === actual ? '' : i === 0 ? '·' : e === 'taller' ? 'T' : e === 'cierre' ? 'C' : i}</span><span class="${e === actual ? '' : 'sr-only sm:not-sr-only'}">${t}</span></a></li>`).join('')}</ol>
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
    if (window.Casos) window.Casos.activar(raiz, () => render(L, raiz, actual));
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
