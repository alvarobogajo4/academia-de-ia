// Pilar 05, lección "Subagente, skill o MCP: cómo decidir" (Decisión de arquitecto)
// Síntesis de los pilares 04 y 05. Fuente principal: code.claude.com/docs/en/features-overview (ver docs/fuentes.md)

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Piezas ----------
  const PIEZA = {
    mcp: { t: 'MCP', apodo: 'las manos', d: 'Conecta con sistemas externos: datos y acciones.' },
    skill: { t: 'Skill', apodo: 'el manual', d: 'Conocimiento y flujos que Claude aplica cuando tocan.' },
    subagente: { t: 'Subagente', apodo: 'el becario con su mesa', d: 'Trabajo aislado que devuelve solo un resumen.' },
    claude: { t: 'CLAUDE.md', apodo: 'las normas de la casa', d: 'Lo que Claude debe saber en todas las sesiones.' },
    hook: { t: 'Hook', apodo: 'el automatismo', d: 'Algo que ocurre siempre, sin que Claude decida.' },
    comando: { t: 'Comando (solo tú)', apodo: 'el botón', d: 'Un flujo que solo empieza cuando tú lo lanzas.' },
    nada: { t: 'Pedirlo en la conversación', apodo: 'sin pieza', d: 'Algo puntual: no merece construir nada.' },
  };

  // ---------- Asistente de decisión (árbol) ----------
  const ARBOL = [
    { q: '¿Tiene que ocurrir SIEMPRE, igual, sin que Claude decida (bloquear, formatear, registrar)?', si: 'hook',
      porque: 'Lo que debe cumplirse siempre no se pide: se automatiza. La documentación lo dice así: las barreras van en hooks. Una instrucción en CLAUDE.md o en una skill es una petición, no una garantía.' },
    { q: '¿Necesita datos o acciones de un sistema que Claude no ve (bolsa, base de datos, Slack, correo)?', si: 'mcp',
      porque: 'Claude no puede leer lo que no tiene conectado. MCP le da las herramientas. Consejo: añade una skill que le enseñe a usar bien esa conexión (qué campos, qué límites).' },
    { q: '¿Es una norma corta que Claude debe tener presente en todas las sesiones?', si: 'claude',
      porque: 'Lo que vale siempre va en CLAUDE.md. Pero vigila el tamaño: por debajo de 200 líneas. Lo largo o lo ocasional, a una skill.' },
    { q: '¿Genera mucho trabajo intermedio que no necesitas ver, va en paralelo o requiere limitar herramientas?', si: 'subagente',
      porque: 'Aislamiento: el subagente trabaja en su propio contexto y te devuelve un resumen. Tu conversación se mantiene limpia.' },
    { q: '¿Es conocimiento o un procedimiento que se reutiliza?', si: 'skill',
      porque: 'Skill: se carga solo cuando hace falta. Si tiene consecuencias (enviar, publicar), que solo la lances tú: disable-model-invocation: true.' },
  ];

  // ---------- Diseña el sistema del encargo ----------
  const OPCIONES = ['mcp', 'skill', 'subagente', 'claude', 'hook', 'comando'];
  const NECESIDADES = [
    { t: 'Traer cotizaciones y balances de las 100 empresas', ok: 'mcp', capa: 'manos', etiqueta: 'MCP de datos de bolsa',
      por: 'Son datos de un sistema externo: un servidor MCP de datos financieros.' },
    { t: 'Saber usar bien esa API de datos: qué campos pedir, límites de peticiones', ok: 'skill', capa: 'saber', etiqueta: 'skill usando-api-datos',
      por: 'El patrón oficial “skill + MCP”: el MCP conecta y la skill enseña a usarlo bien.' },
    { t: 'Aplicar el método de valoración de la casa a cada empresa', ok: 'skill', capa: 'saber', etiqueta: 'skill valorando-empresas',
      por: 'Conocimiento extenso que se aplica cuando toca: skill (precargada en los agentes que la usan siempre).' },
    { t: 'Analizar cada empresa sin llenar la conversación principal', ok: 'subagente', capa: 'trabajo', etiqueta: 'subagente analista ×100, en paralelo',
      por: 'Mucha lectura por empresa y solo interesa la conclusión: un subagente por empresa, en paralelo.' },
    { t: 'Que todos los importes vayan en euros y con su fuente', ok: 'claude', capa: 'siempre', etiqueta: 'CLAUDE.md: euros y fuentes',
      por: 'Norma corta que vale para todo el proyecto: CLAUDE.md.' },
    { t: 'Impedir que nadie modifique la carpeta datos/crudos', ok: 'hook', capa: 'siempre', etiqueta: 'hook que bloquea datos/crudos',
      por: 'Es una barrera: debe cumplirse siempre, sin depender de que Claude lo recuerde. Hook (y permisos, pilar 06).' },
    { t: 'Lanzar el análisis cada lunes con el mismo procedimiento, cuando tú lo decidas', ok: 'comando', capa: 'tu', etiqueta: '/analisis-semanal',
      por: 'Flujo repetido que empiezas tú: comando con disable-model-invocation: true.' },
    { t: 'Avisar al equipo por Slack cuando termine', ok: 'mcp', capa: 'manos', etiqueta: 'MCP de Slack',
      por: 'Una acción en un sistema externo: MCP. Si quieres que ocurra siempre al terminar, combínalo con un hook (patrón “hook + MCP”).' },
  ];
  const CAPAS = [
    { id: 'tu', t: 'Tú lanzas', c: 'border-piloto/50' },
    { id: 'siempre', t: 'Siempre activo', c: 'border-tenue/50' },
    { id: 'saber', t: 'Conocimiento bajo demanda', c: 'border-senal/50' },
    { id: 'trabajo', t: 'Trabajadores aislados', c: 'border-senal/50' },
    { id: 'manos', t: 'Conexiones externas', c: 'border-ok/50' },
  ];

  // ---------- Comparativas oficiales ----------
  const COMPARA = [
    { t: 'Skill o subagente', filas: [
      ['Qué es', 'Instrucciones, conocimiento o flujos reutilizables', 'Un trabajador aislado con su propio contexto'],
      ['Contexto', 'Se suma a tu conversación', 'Usa una ventana aparte; solo vuelve el resumen'],
      ['Mejor para', 'Material de consulta, flujos que se lanzan', 'Leer muchos archivos, trabajo en paralelo'],
    ], cab: ['Skill', 'Subagente'], nota: 'Se combinan: un subagente precarga skills (skills:) y una skill puede ejecutarse aislada (context: fork).' },
    { t: 'MCP o skill', filas: [
      ['Qué es', 'Protocolo para conectar con servicios externos', 'Conocimiento, flujos y material de consulta'],
      ['Aporta', 'Herramientas y acceso a datos', 'Saber cómo usar esas herramientas bien'],
      ['Ejemplo', 'Consultar la base de datos, publicar en Slack', 'El esquema de la base de datos y cómo consultarla'],
    ], cab: ['MCP', 'Skill'], nota: 'No compiten: el MCP da las manos y la skill, el oficio para usarlas.' },
    { t: 'Hook o skill', filas: [
      ['Cuándo actúa', 'En un evento (antes/después de una acción)', 'Cuando la lanzas o encaja con la tarea'],
      ['Determinismo', 'Ocurre siempre, sin que Claude decida', 'Claude interpreta; el resultado puede variar'],
      ['Coste de contexto', 'Cero, salvo que devuelva salida', 'Descripción siempre; contenido al usarse'],
    ], cab: ['Hook', 'Skill'], nota: '“Pon las barreras en hooks”: “nunca edites .env” en CLAUDE.md es una petición; un hook que lo bloquea es una garantía.' },
    { t: 'CLAUDE.md o skill', filas: [
      ['Se carga', 'En cada sesión, automáticamente', 'Bajo demanda'],
      ['Lanza flujos', 'No', 'Sí, con /nombre'],
      ['Mejor para', 'Normas “haz siempre X”', 'Material de consulta y flujos'],
    ], cab: ['CLAUDE.md', 'Skill'], nota: 'Regla oficial: CLAUDE.md por debajo de 200 líneas. Si crece, lo de consulta pasa a skills o a .claude/rules/.' },
  ];

  const SENALES = [
    ['Claude se equivoca dos veces en la misma convención', 'CLAUDE.md'],
    ['Pegas el mismo procedimiento por tercera vez', 'Skill'],
    ['Escribes siempre el mismo mensaje para empezar una tarea', 'Skill que lanzas tú'],
    ['Copias datos de una pestaña del navegador que Claude no ve', 'MCP'],
    ['Una tarea lateral llena la conversación de salida que no volverás a mirar', 'Subagente'],
    ['Quieres que algo ocurra siempre, sin pedirlo', 'Hook'],
    ['Otro proyecto necesita la misma configuración', 'Plugin'],
  ];

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';

  window.LECCIONES['orquestacion/decidir'] = {
    html: () => `
      ${encargo({
        cita: 'Quiero que cada lunes se analicen nuestras 100 empresas en cartera con datos reales, con nuestro método, y que el equipo reciba el informe. ¿Qué hay que montar?',
        quien: 'La directora de inversiones de un family office, en la primera reunión de proyecto.',
        texto: 'Un principiante escribiría un prompt gigante y cruzaría los dedos. Un arquitecto descompone el problema en necesidades y asigna cada una a la pieza que mejor la resuelve. Esta lección es esa habilidad: la decisión que tomarás en cada proyecto que diseñes.',
      })}

      <section class="space-y-5">
        ${apartado('Cada pieza resuelve un problema distinto')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La documentación oficial lo resume en una frase: CLAUDE.md da el contexto permanente, las skills el conocimiento bajo demanda, MCP las conexiones externas, los subagentes el aislamiento y los hooks la automatización. Para recordarlo:</p>
        <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          ${['mcp', 'skill', 'subagente', 'claude', 'hook', 'comando'].map(k => `
            <li class="rounded-lg border border-borde bg-panel p-4">
              <p class="font-display text-xl font-semibold text-white">${PIEZA[k].t}</p>
              <p class="text-sm text-senal">${PIEZA[k].apodo}</p>
              <p class="mt-1 text-sm leading-relaxed text-tenue">${PIEZA[k].d}</p>
            </li>`).join('')}
        </ul>
        ${porQueCuando(
          'Elegir mal la pieza es caro: un MCP no enseña métodos, una skill no trae datos, una norma en CLAUDE.md no bloquea nada y un subagente para una tarea de diez segundos solo añade espera. Cada error se paga en fiabilidad, contexto o dinero.',
          'Al diseñar cualquier sistema y cada vez que aparezca una necesidad nueva en un proyecto que ya funciona.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Asistente de decisión')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Piensa en una necesidad concreta de tu proyecto y responde. Las preguntas van en el orden en que las haría un arquitecto: primero lo que no puede fallar.</p>
        ${practica('¿Qué pieza necesito?', `
          <div class="p-5">
            <ol id="arbol-camino" class="space-y-2"></ol>
            <div id="arbol-resultado" class="mt-4" aria-live="polite"></div>
            <button id="arbol-reiniciar" class="mt-4 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar con otra necesidad</button>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Diseña el sistema del encargo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Las ocho necesidades del sistema de los lunes. Asigna cada una a su pieza. Cuando las aciertes todas, verás el plano de arquitectura.</p>
        <div class="rounded-lg border border-piloto/40 bg-panel">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="inline-flex items-center gap-2 text-sm font-medium text-piloto"><span class="h-1.5 w-1.5 rounded-full bg-piloto shadow-[0_0_6px_#F2B84B]"></span>Diseño de sistema</p>
            <p id="sis-marcador" class="text-sm tabular-nums text-tenue"></p>
          </div>
          <ol id="sis" class="divide-y divide-borde"></ol>
          <div id="plano" class="border-t border-borde"></div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Cuando dudes entre dos')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Las comparativas de la documentación oficial para las dudas más frecuentes.</p>
        <div id="cmp-tabs" class="flex flex-wrap gap-2" role="tablist"></div>
        <div id="cmp" class="rounded-lg border border-borde bg-panel"></div>
      </section>

      <section class="space-y-4">
        ${apartado('Cuánto cuesta cada pieza en contexto')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[34rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Pieza</th><th class="p-3 font-medium">Cuándo se carga</th><th class="p-3 font-medium">Coste</th></tr></thead>
            <tbody class="text-tinta/90">
              ${[
                ['CLAUDE.md', 'Al empezar la sesión, entero', 'En cada petición'],
                ['Skill', 'Descripción al empezar; contenido al usarse', 'Bajo hasta que se usa'],
                ['MCP', 'Nombres de herramientas al empezar; detalle al usarse', 'Bajo hasta que se usa una herramienta'],
                ['Subagente', 'Al lanzarlo, en su propio contexto', 'Aislado de tu conversación'],
                ['Hook', 'Al dispararse su evento', 'Cero, salvo que devuelva salida'],
              ].map(([a, b, c]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 text-white">${a}</td><td class="p-3">${b}</td><td class="p-3">${c}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Construye poco a poco: las señales')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">No hace falta montarlo todo el primer día. La documentación propone añadir cada pieza cuando aparece su señal:</p>
        <ul class="divide-y divide-borde rounded-lg border border-borde bg-panel">
          ${SENALES.map(([s, p]) => `<li class="grid gap-1 p-3 sm:grid-cols-[1fr_12rem] sm:items-center"><span class="text-tinta/90">${s}</span><span class="text-sm font-medium text-senal sm:text-right">${p}</span></li>`).join('')}
        </ul>
      </section>

      ${caja('Caso real: las piezas de esta academia', `
        <ul class="list-disc space-y-1.5 pl-5 marker:text-borde">
          <li><span class="text-white">CLAUDE.md</span>: objetivo, Magia Explicada, formato de máster, tokens de diseño.</li>
          <li><span class="text-white">Comando</span> ${codigo('/nuevo-modulo')}: el flujo para crear lecciones, solo lo lanzas tú.</li>
          <li><span class="text-white">MCP</span>: Playwright para ver la web en un navegador. En tu cuenta también hay conectores de datos financieros, candidatos para tu proyecto de análisis.</li>
          <li><span class="text-white">Skills de terceros</span>: frontend-design para el diseño; equity-research para informes.</li>
          <li><span class="text-white">Subagentes</span>: ninguno, por decisión (trabajo de ida y vuelta contigo).</li>
          <li><span class="text-white">Hook</span> ${codigo('verificar-js')}: nació de esta misma lección. Tras cada edición de un archivo JavaScript comprueba su sintaxis; si hay un error, Claude lo ve y lo corrige al momento. Antes dependía de acordarse; ahora es una garantía.</li>
        </ul>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Las piezas se combinan:</span> skill + MCP (conectar y saber usar), skill + subagentes (un ${codigo('/auditar')} que lanza revisores en paralelo), CLAUDE.md + skills (la norma corta y el manual largo), hook + MCP (avisar por Slack cada vez que algo crítico cambia).</p>
        <p><span class="text-white">Más allá de unos pocos subagentes:</span> cuando un trabajo necesita decenas de agentes y verificación cruzada, la documentación propone los <em>dynamic workflows</em>: un guion que coordina muchos subagentes y devuelve un único resultado.</p>
        <p><span class="text-white">Empaquetar:</span> cuando otro proyecto (u otro cliente) necesita lo mismo, todo esto se convierte en un plugin.</p>
      `)}

      ${reto('Haz el plano de tu proyecto de análisis de empresas: escribe entre seis y diez necesidades y asigna cada una a su pieza (MCP, skill, subagente, CLAUDE.md, hook, comando). Marca cuáles ya existen y cuáles faltan. Ese documento es lo primero que enseñarías a un cliente para explicarle qué vas a construir.')}

      ${fuente('documentación oficial de Claude Code, “Extend Claude Code” (code.claude.com/docs/en/features-overview), consultada en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Árbol
      let paso = 0;
      const pintarArbol = () => {
        $('#arbol-camino').innerHTML = ARBOL.slice(0, paso + 1).map((n, i) => `
          <li class="rounded-lg border border-borde bg-fondo p-3">
            <p class="text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${n.q}</p>
            ${i < paso
              ? '<p class="mt-1 pl-6 text-sm text-tenue">No</p>'
              : `<div class="mt-2 flex gap-2 pl-6"><button data-r="si" class="arb ${btn}">Sí</button><button data-r="no" class="arb ${btn}">No</button></div>`}
          </li>`).join('');
        raiz.querySelectorAll('.arb').forEach(b => (b.onclick = () => {
          const n = ARBOL[paso];
          if (b.dataset.r === 'si') return resultado(n.si, n.porque);
          if (paso === ARBOL.length - 1) return resultado('nada', 'Ninguna pregunta encaja: es algo puntual. Pídelo en la conversación. Construir una pieza para algo que no se repite es sobreingeniería.');
          paso++; pintarArbol();
        }));
      };
      const resultado = (k, porque) => {
        raiz.querySelectorAll('.arb').forEach(b => (b.disabled = true));
        const p = PIEZA[k];
        $('#arbol-resultado').innerHTML = `
          <div class="rounded-lg border border-ok/40 bg-ok/5 p-4">
            <p class="text-sm text-tenue">Pieza recomendada</p>
            <p class="font-display text-2xl font-semibold text-ok">${p.t} <span class="text-base font-normal text-tenue">(${p.apodo})</span></p>
            <p class="mt-1 leading-relaxed text-tinta/90">${porque}</p>
          </div>`;
      };
      $('#arbol-reiniciar').onclick = () => { paso = 0; $('#arbol-resultado').innerHTML = ''; pintarArbol(); };
      pintarArbol();

      // Diseño de sistema
      const resp = {};
      $('#sis').innerHTML = NECESIDADES.map((n, i) => `
        <li class="p-4" data-n="${i}">
          <p class="text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${n.t}</p>
          <div class="mt-2.5 flex flex-wrap gap-2 pl-6">${OPCIONES.map(k => `<button data-k="${k}" class="sis-op ${btn}">${PIEZA[k].t}</button>`).join('')}</div>
          <p class="sis-exp mt-2 hidden pl-6 text-sm leading-relaxed"></p>
        </li>`).join('');
      const pintarPlano = () => {
        const bien = NECESIDADES.filter((n, i) => resp[i] === n.ok).length;
        $('#sis-marcador').textContent = `${bien} de ${NECESIDADES.length} piezas bien asignadas`;
        if (bien < NECESIDADES.length) { $('#plano').innerHTML = ''; return; }
        $('#plano').innerHTML = `
          <div class="space-y-3 p-5">
            <p class="font-display text-xl font-semibold text-ok">Plano de arquitectura del sistema de los lunes</p>
            ${CAPAS.map(c => `
              <div class="rounded-lg border ${c.c} bg-fondo p-3">
                <p class="text-sm text-tenue">${c.t}</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  ${NECESIDADES.filter(n => n.capa === c.id).map(n => `<span class="rounded border border-borde bg-panel px-2.5 py-1 font-mono text-[12px] text-white">${n.etiqueta}</span>`).join('')}
                </div>
              </div>`).join('')}
            <p class="text-sm leading-relaxed text-tenue">Fíjate: ninguna pieza hace el trabajo de otra. Tú lanzas, las normas y barreras están siempre activas, el conocimiento se carga cuando toca, los trabajadores van aislados y las conexiones traen y llevan datos.</p>
          </div>`;
      };
      raiz.querySelectorAll('#sis [data-n]').forEach(li => {
        const i = +li.dataset.n, n = NECESIDADES[i];
        li.querySelectorAll('.sis-op').forEach(b => (b.onclick = () => {
          resp[i] = b.dataset.k;
          const bien = b.dataset.k === n.ok;
          li.querySelectorAll('.sis-op').forEach(x => x.classList.remove('border-ok', 'border-[#F08A8A]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]');
          const e = li.querySelector('.sis-exp');
          e.className = `sis-exp mt-2 pl-6 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${PIEZA[n.ok].t}. `) + n.por;
          pintarPlano();
        }));
      });
      pintarPlano();

      // Comparativas
      const verCmp = (i) => {
        const c = COMPARA[i];
        raiz.querySelectorAll('.cmp-tab').forEach((b, j) => {
          b.className = `cmp-tab rounded-md border px-3 py-1.5 text-sm ${i === j ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
          b.setAttribute('aria-selected', i === j);
        });
        $('#cmp').innerHTML = `
          <div class="overflow-x-auto">
            <table class="w-full min-w-[32rem] text-left text-sm">
              <thead><tr class="border-b border-borde"><th class="p-3"></th>${c.cab.map(h => `<th class="p-3 font-display text-lg font-semibold text-white">${h}</th>`).join('')}</tr></thead>
              <tbody class="text-tinta/90">${c.filas.map(([k, a, b]) => `<tr class="border-b border-borde"><td class="p-3 text-tenue">${k}</td><td class="p-3">${a}</td><td class="p-3">${b}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <p class="p-4 leading-relaxed text-tinta/90">${c.nota}</p>`;
      };
      $('#cmp-tabs').innerHTML = COMPARA.map((c, i) => `<button class="cmp-tab" data-i="${i}" role="tab">${c.t}</button>`).join('');
      raiz.querySelectorAll('.cmp-tab').forEach(b => (b.onclick = () => verCmp(+b.dataset.i)));
      verCmp(0);
    },
  };
})();
