// Pilar 04, lección "Acotar una skill: una tarea, límites claros y sin solapes"
// Fuente: platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (ver docs/fuentes.md)
// Caso real: idea-generation y sector-overview duplicadas en equity-research y market-researcher.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Partir la skill monstruo ----------
  const DESTINOS = [
    { id: 'valorando', t: 'Skill valorando-empresas' },
    { id: 'informes', t: 'Skill redactando-informes' },
    { id: 'recurso', t: 'Script o archivo dentro de una skill' },
    { id: 'claude', t: 'Regla en CLAUDE.md' },
    { id: 'comando', t: 'Comando que solo lanzas tú' },
    { id: 'mcp', t: 'Servidor MCP' },
  ];
  const PIEZAS = [
    { t: 'Comparar la empresa con sus rivales del sector', ok: 'valorando', por: 'Es el núcleo del método de valoración.' },
    { t: 'Calcular PER, EV/EBITDA y deuda neta', ok: 'recurso', por: 'Es un cálculo exacto: un script dentro de valorando-empresas da siempre el mismo resultado y solo ocupa contexto su salida.' },
    { t: 'Tabla de umbrales por sector (300 filas)', ok: 'recurso', por: 'Es material de consulta: un archivo aparte que se lee solo cuando hace falta.' },
    { t: 'Redactar el informe mensual con el formato corporativo', ok: 'informes', por: 'Es otro trabajo distinto de valorar: tiene su propia skill, con su plantilla.' },
    { t: 'Comentar todo el código en español', ok: 'claude', por: 'Es una norma de todo el proyecto, no un trabajo: una línea en CLAUDE.md.' },
    { t: 'Enviar el informe por email al cliente', ok: 'comando', por: 'Tiene consecuencias irreversibles: comando con disable-model-invocation: true.' },
    { t: 'Traer cotizaciones de bolsa en tiempo real', ok: 'mcp', por: 'Son datos de un sistema externo: eso lo aporta un servidor MCP, no una skill.' },
  ];

  // ---------- Grados de libertad ----------
  const LIBERTAD = [
    { s: 'Migrar la base de datos de nóminas al nuevo sistema', ok: 'baja', por: 'Puente estrecho con precipicios: un paso fuera de orden rompe datos. Script exacto y la orden de no modificarlo.' },
    { s: 'Redactar el resumen ejecutivo de un análisis', ok: 'alta', por: 'Campo abierto: hay muchas buenas formas de hacerlo. Pautas generales y confianza en el criterio de Claude.' },
    { s: 'Generar el informe trimestral con la plantilla de la empresa', ok: 'media', por: 'Hay un patrón preferido (la plantilla), pero se adapta a cada trimestre.' },
    { s: 'Calcular la tasa de rotación de plantilla', ok: 'baja', por: 'Una fórmula fija: mejor un script que pedir a Claude que la recalcule cada vez.' },
  ];
  const NOMBRE_LIB = { alta: 'Libertad alta', media: 'Libertad media', baja: 'Libertad baja' };

  // ---------- Doctor de descripciones ----------
  function diagnosticar(texto) {
    const t = texto.trim(), r = [];
    if (!t) return [['error', 'Escribe una descripción para diagnosticarla.']];
    if (t.length > 1024) r.push(['error', `Tiene ${t.length} caracteres: el máximo oficial es 1.024.`]);
    if (t.length < 60) r.push(['error', 'Demasiado corta: Claude no tiene suficientes pistas para saber cuándo usarla.']);
    if (/\b(puedo|te ayudo|te ayudará|puedes usar|i can|you can|úsame)\b/i.test(t)) r.push(['error', 'Escríbela en tercera persona (“Analiza…”, “Genera…”). La guía oficial lo exige: se inserta en las instrucciones de Claude.']);
    if (!/(úsal[ao]|usar cuando|cuando (se|el|la|haya|pida)|use when)/i.test(t)) r.push(['error', 'Falta el “cuándo”: añade “Úsala cuando…” con las situaciones y palabras que la activan.']);
    const vagas = (t.match(/\b(cosas|varios|diversos|ayuda con|temas|todo tipo|general|datos|documentos|archivos)\b/gi) || []);
    if (vagas.length) r.push(['consejo', `Palabras vagas: “${[...new Set(vagas.map(v => v.toLowerCase()))].join('”, “')}”. Concreta: ¿qué datos, qué documentos?`]);
    const verbos = (t.match(/\b(analiza|genera|calcula|redacta|compara|valora|extrae|resume|revisa|crea|clasifica|traduce|convierte|construye|aplica)\w*/gi) || []);
    if (new Set(verbos.map(v => v.toLowerCase().slice(0, 5))).size > 4) r.push(['consejo', 'Hace demasiadas cosas distintas. Quizá sean dos skills: una skill, un trabajo.']);
    if (!r.some(([k]) => k === 'error')) r.unshift(['ok', 'Descripción bien acotada: dice qué hace y cuándo usarla.']);
    return r;
  }
  const COLOR = { ok: 'text-ok', error: 'text-[#B91C1C]', consejo: 'text-tenue' };

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';

  window.LECCIONES['conexiones/acotar'] = {
    html: () => `
      ${encargo({
        cita: 'Hice una skill “finanzas” que lo hace todo… y ahora se activa para todo y lo hace todo regular.',
        quien: 'Un analista, dos semanas después de crear su primera skill.',
        texto: 'Una skill que intenta abarcarlo todo tiene una descripción tan amplia que Claude la abre cuando no toca, la deja cerrada cuando sí toca y, al abrirla, carga instrucciones que no necesita. Acotar es decidir qué hace una skill, qué no hace y dónde termina.',
      })}

      <section class="space-y-5">
        ${apartado('Una skill, un trabajo')}
        ${porQueCuando(
          'Claude elige entre todas tus skills leyendo solo su nombre y su descripción, a veces entre más de cien. Si dos se parecen, o una es demasiado amplia, elige mal. Una skill acotada se activa cuando debe y carga solo lo necesario.',
          'Al crear cualquier skill y cada vez que añadas una nueva a un proyecto que ya tiene otras. Es el momento de comprobar que no se pisan.'
        )}
        ${caja('Las cuatro fronteras de una skill bien acotada', `
          <p><span class="text-white">Qué hace:</span> un solo trabajo, con un nombre que lo diga. La guía oficial recomienda forma de acción (${codigo('valorando-empresas')}, ${codigo('redactando-informes')}) y evitar nombres vagos como ${codigo('helper')}, ${codigo('utils')} o ${codigo('data')}.</p>
          <p><span class="text-white">Cuándo se activa:</span> la descripción, en tercera persona, con qué hace y cuándo usarla, usando las palabras de quien lo pide.</p>
          <p><span class="text-white">Qué no hace:</span> lo que pertenece a otra pieza (otra skill, CLAUDE.md, un comando, un MCP) se queda fuera.</p>
          <p><span class="text-white">Cuánto carga:</span> SKILL.md por debajo de 500 líneas; el resto, en archivos a un solo nivel de distancia, que Claude lee solo si hacen falta.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Partir una skill monstruo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Esta es la skill “finanzas” del encargo, con siete responsabilidades. Decide a qué pieza pertenece cada una.</p>
        ${practica('¿Dónde va cada responsabilidad?', `
          <ol id="mon" class="divide-y divide-borde"></ol>
          <div class="flex flex-wrap items-center gap-4 border-t border-borde px-5 py-3">
            <button id="mon-comprobar" class="rounded-md bg-senal px-4 py-2 text-sm font-medium text-fondo hover:bg-white">Comprobar</button>
            <p id="mon-resultado" class="text-sm text-tenue" aria-live="polite"></p>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('El doctor de descripciones')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Escribe o pega una descripción y obtén el diagnóstico con los criterios de la guía oficial. Prueba primero con la vaga y luego mejórala.</p>
        ${practica('Diagnostica una descripción', `
          <div class="space-y-3 p-5">
            <div class="flex flex-wrap gap-2 text-sm">
              <button data-ej="Ayuda con temas de finanzas y documentos." class="doc-ej ${btn}">Ejemplo vago</button>
              <button data-ej="Puedo analizar empresas, generar informes, calcular ratios, redactar emails, traducir documentos y crear presentaciones." class="doc-ej ${btn}">Ejemplo que hace de todo</button>
              <button data-ej="Valora una empresa cotizada con el método de la casa: ratios, comparación con rivales del sector y veredicto. Úsala cuando se pida analizar, valorar o comparar una empresa o un ticker, o decidir si merece la pena invertir." class="doc-ej ${btn}">Ejemplo bien acotado</button>
            </div>
            <label class="block"><span class="sr-only">Descripción</span>
              <textarea id="doc-texto" rows="4" class="${campo}" placeholder="Escribe aquí la descripción de tu skill…"></textarea></label>
            <p id="doc-contador" class="text-xs tabular-nums text-tenue"></p>
            <ul id="doc-diag" class="space-y-1.5" aria-live="polite"></ul>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Grados de libertad: cuánto margen dejas a Claude')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">La guía oficial usa una imagen: en un <span class="text-white">puente estrecho con precipicios</span> das instrucciones exactas; en un <span class="text-white">campo abierto</span> das la dirección y confías. Acotar también es decidir esto.</p>
        <ol id="lib" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Caso real: dos skills idénticas en tu equipo', `
        <p>Tienes ${codigo('idea-generation')} y ${codigo('sector-overview')} dos veces: una en equity-research y otra en market-researcher, con la descripción exacta, palabra por palabra:</p>
        <p class="rounded-lg bg-black/30 p-3 font-mono text-[12px] leading-5 text-tinta/90">description: Create comprehensive industry and sector landscape reports… Triggers on "sector overview", "industry report", "market landscape"…</p>
        <p><span class="text-white">El problema:</span> cuando pides un informe sectorial, Claude ve dos candidatas iguales y elige una sin criterio. Además pagas dos veces su coste fijo.</p>
        <p><span class="text-white">Tres salidas, de mejor a peor:</span> 1) desactivar uno de los dos plugins si no necesitas ambos; 2) si necesitas los dos, crear una skill propia acotada que sustituya a ambas; 3) como mínimo, saber que existe el solape y llamar a la skill por su nombre completo (${codigo('/equity-research:sector-overview')}).</p>
      `)}

      ${reto('Revisa la skill metodo-analisis de tu proyecto: ¿hace un solo trabajo? Pasa su descripción por el doctor hasta que no dé errores, y comprueba que ninguna otra skill de tu equipo (escribe / en Claude Code para verlas todas) tiene una descripción parecida.')}

      ${fuente('documentación oficial de Anthropic, “Skill authoring best practices” (platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices), consultada en noviembre de 2026; caso real extraído de los plugins instalados en el equipo del alumno.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Skill monstruo
      $('#mon').innerHTML = PIEZAS.map((p, i) => `
        <li class="grid gap-2 p-4 sm:grid-cols-[1fr_17rem] sm:items-center" data-m="${i}">
          <p class="text-white">${p.t}</p>
          <label class="block"><span class="sr-only">Destino de “${p.t}”</span>
            <select class="mon-sel w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-senal">
              <option value="">Elige…</option>${DESTINOS.map(d => `<option value="${d.id}">${d.t}</option>`).join('')}
            </select></label>
          <p class="mon-exp hidden text-sm leading-relaxed sm:col-span-2"></p>
        </li>`).join('');
      $('#mon-comprobar').onclick = () => {
        let bien = 0, vacias = 0;
        raiz.querySelectorAll('[data-m]').forEach(li => {
          const p = PIEZAS[+li.dataset.m], sel = li.querySelector('.mon-sel'), exp = li.querySelector('.mon-exp');
          if (!sel.value) { vacias++; exp.className = 'mon-exp hidden'; sel.classList.remove('border-ok', 'border-[#B91C1C]'); return; }
          const ok = sel.value === p.ok; if (ok) bien++;
          sel.classList.remove('border-ok', 'border-[#B91C1C]');
          sel.classList.add(ok ? 'border-ok' : 'border-[#B91C1C]');
          exp.className = `mon-exp text-sm leading-relaxed sm:col-span-2 ${ok ? 'text-ok' : 'text-[#B91C1C]'}`;
          exp.textContent = ok ? p.por : `Mejor: ${DESTINOS.find(d => d.id === p.ok).t}. ${p.por}`;
        });
        $('#mon-resultado').innerHTML = vacias
          ? `${bien} bien de las que has respondido. Te quedan ${vacias} por asignar.`
          : bien === PIEZAS.length ? '<span class="text-ok">Perfecto: de una skill monstruo has sacado un sistema de piezas acotadas.</span>' : `${bien} de ${PIEZAS.length} bien. Revisa las marcadas en rojo.`;
      };

      // Doctor
      const ta = $('#doc-texto');
      const diag = () => {
        $('#doc-contador').textContent = `${ta.value.trim().length} de 1.024 caracteres`;
        $('#doc-diag').innerHTML = diagnosticar(ta.value).map(([k, m]) => `<li class="${COLOR[k]}">${m}</li>`).join('');
      };
      ta.oninput = diag;
      raiz.querySelectorAll('.doc-ej').forEach(b => (b.onclick = () => { ta.value = b.dataset.ej; diag(); }));
      ta.value = raiz.querySelector('.doc-ej').dataset.ej;
      diag();

      // Libertad
      $('#lib').innerHTML = LIBERTAD.map((l, i) => `
        <li class="p-5" data-l="${i}">
          <p class="text-white">${l.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(NOMBRE_LIB).map(([k, v]) => `<button data-k="${k}" class="lib-op ${btn}">${v}</button>`).join('')}</div>
          <p class="lib-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-l]').forEach(li => {
        const l = LIBERTAD[+li.dataset.l];
        li.querySelectorAll('.lib-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === l.ok;
          li.querySelectorAll('.lib-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.lib-exp');
          e.className = `lib-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${NOMBRE_LIB[l.ok].toLowerCase()}. `) + l.por;
        }));
      });
    },
  };
})();
