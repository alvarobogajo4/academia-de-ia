// Pilar 05, lección "Equipar a tus agentes con skills" (Decisión de arquitecto)
// Fuente: code.claude.com/docs/en/sub-agents (campo skills, herramienta Skill, context: fork). Ver docs/fuentes.md
// Caso real: el agente market-researcher del plugin instalado en el equipo del alumno.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Calculadora de equipaje ----------
  // uso = % de currículums en los que el agente evaluador necesita la skill; tokens = coste aproximado al cargarla
  const MALETA = [
    { id: 'criterios', n: 'criterios-seleccion', d: 'Los criterios confidenciales del cliente para puntuar.', uso: 100, tokens: 4000, mejor: 'pre' },
    { id: 'anonimizar', n: 'anonimizar-cv', d: 'Quita nombre, foto, edad y datos personales antes de evaluar.', uso: 100, tokens: 1500, mejor: 'pre' },
    { id: 'idiomas', n: 'evaluar-cv-en-ingles', d: 'Pautas para currículums en inglés.', uso: 15, tokens: 2000, mejor: 'demanda' },
    { id: 'informe', n: 'redactar-informe', d: 'Escribe el informe final para el cliente. Es trabajo de otro agente.', uso: 0, tokens: 3000, mejor: 'no', otro: true },
    { id: 'enviar', n: 'enviar-resultados', d: 'Envía los resultados al cliente. Tiene disable-model-invocation: true.', uso: 0, tokens: 800, mejor: 'no', soloTu: true },
  ];
  const MODOS = [
    { id: 'pre', t: 'Precargar' },
    { id: 'demanda', t: 'Bajo demanda' },
    { id: 'no', t: 'No la usa' },
  ];
  const coste = (s, modo) => modo === 'pre' ? s.tokens : modo === 'demanda' ? Math.round(s.tokens * s.uso / 100) : 0;

  function avisos(cfg) {
    const r = [];
    MALETA.forEach(s => {
      const m = cfg[s.id];
      if (s.soloTu && m === 'pre') r.push(['error', `${s.n}: no se puede precargar. La documentación lo impide para skills con disable-model-invocation: true.`]);
      else if (s.soloTu && m === 'demanda') r.push(['error', `${s.n}: con disable-model-invocation: true ningún agente puede lanzarla. Enviar es decisión tuya: márcala como “No la usa”.`]);
      else if (s.otro && m !== 'no') r.push(['consejo', `${s.n}: es trabajo del agente redactor. Al evaluador no le sirve y solo añade ruido.`]);
      else if (s.uso === 100 && m === 'demanda') r.push(['consejo', `${s.n}: la necesita en cada currículum. Precárgala: así no depende de que el agente la descubra, y el coste es el mismo.`]);
      else if (s.uso < 50 && s.uso > 0 && m === 'pre') r.push(['consejo', `${s.n}: solo se usa en el ${s.uso} % de los casos. Precargada, la pagas en todos.`]);
      else if (s.uso === 100 && m === 'no') r.push(['error', `${s.n}: sin ella el agente no puede hacer bien su trabajo.`]);
    });
    return r;
  }

  // ---------- Decisiones ----------
  const OPC = [
    { id: 'pre', t: 'Precargarla en el agente (skills:)' },
    { id: 'demanda', t: 'Dejarla bajo demanda' },
    { id: 'quitar', t: 'Quitar al agente la herramienta Skill' },
    { id: 'fork', t: 'Usar context: fork en la skill' },
  ];
  const CASOS = [
    { s: 'Un agente revisor de informes aplica la guía de estilo de la empresa en todas sus revisiones.', ok: 'pre',
      por: 'La usa siempre: es su formación de base. Precargada, nunca trabaja sin ella.' },
    { s: 'Un agente investigador necesita, de vez en cuando, la skill de crear gráficos.', ok: 'demanda',
      por: 'Uso ocasional: que la cargue solo cuando la necesite. Precargarla sería pagarla en cada arranque.' },
    { s: 'Un agente auditor de seguridad, de solo lectura, no debe desviarse usando skills que no son suyas.', ok: 'quitar',
      por: 'La documentación indica cómo impedirlo: quitar Skill de su lista de herramientas (o ponerla en disallowedTools).' },
    { s: 'Tienes una skill “investigar-sector” muy pesada y quieres que se ejecute aislada, sin llenar tu conversación.', ok: 'fork',
      por: 'Es el mecanismo inverso: con context: fork, la skill se ejecuta dentro de un subagente y te devuelve el resultado.' },
    { s: 'Un agente nuevo tiene 12 skills útiles, pero cada una se usa en un 10 % de sus tareas.', ok: 'demanda',
      por: 'Precargar 12 skills de uso ocasional dispara el coste de cada arranque. Bajo demanda, cada tarea carga solo la que toca.' },
  ];

  const EJEMPLO = `---
name: evaluador-cv
description: Puntúa currículums anonimizados con los criterios
  del cliente. Úsalo para cada candidato del proceso.
tools: Read, Skill
skills:
  - criterios-seleccion
  - anonimizar-cv
---

Eres el evaluador del proceso de selección.
Para cada currículum:
1. Anonimízalo antes de leer nada más.
2. Puntúa con los criterios, justificando cada nota.
3. Devuelve solo la ficha de puntuación.
Si el currículum está en inglés, usa la skill de idiomas.`;

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';

  window.LECCIONES['orquestacion/skills-agentes'] = {
    html: () => `
      ${encargo({
        cita: 'El proceso de selección automático cuesta el triple de lo presupuestado.',
        quien: 'La socia de una consultora de selección, revisando la factura del mes.',
        texto: 'El equipo de agentes criba 300 currículums por oferta. Al agente evaluador le precargaron las cinco skills del proyecto “por si acaso”, y las paga enteras en cada currículum, incluida la de redactar el informe final, que nunca usa. Decidir qué lleva cada agente, y cuándo lo carga, es diseño de arquitectura… y dinero.',
      })}

      <section class="space-y-5">
        ${apartado('Recordatorio: cada agente tiene su propia mesa')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Un subagente trabaja en su propio contexto y te devuelve un resumen. Empieza <span class="text-white">sin</span> tu conversación y sin las skills que ya hayas usado tú: no hereda nada. Lo que necesite saber tiene que llevarlo en su equipaje. Lo verás a fondo en <a href="#orquestacion/subagentes" class="text-senal underline underline-offset-4">Subagentes y contexto aislado</a>.</p>
        ${porQueCuando(
          'Lo que precargas lo pagas en cada arranque del agente. En un equipo que se lanza cientos de veces, una mala decisión se multiplica por cientos. Y lo que no lleva, puede no encontrarlo.',
          'Cada vez que diseñes un agente o un equipo de agentes, y cada vez que añadas una skill nueva a un proyecto que ya tiene agentes.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('¿En el prompt inicial o poco a poco?')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Hay tres formas de equipar a un agente. Las dos primeras responden exactamente a esa pregunta.</p>
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[40rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium"></th><th class="p-3 font-medium text-white">Precargar<br><span class="font-normal text-tenue">“en el prompt inicial”</span></th><th class="p-3 font-medium text-white">Bajo demanda<br><span class="font-normal text-tenue">“poco a poco”</span></th><th class="p-3 font-medium text-white">Sin skills</th></tr></thead>
            <tbody class="text-tinta/90">
              <tr class="border-b border-borde"><td class="p-3 text-tenue">Cómo</td><td class="p-3">${codigo('skills:')} en el archivo del agente</td><td class="p-3">Sin ${codigo('skills:')}, con la herramienta ${codigo('Skill')} disponible</td><td class="p-3">Quitar ${codigo('Skill')} de ${codigo('tools')}</td></tr>
              <tr class="border-b border-borde"><td class="p-3 text-tenue">Qué entra</td><td class="p-3">La skill <span class="text-white">completa</span>, al arrancar</td><td class="p-3">La descripción; el resto, solo si encaja</td><td class="p-3">Nada</td></tr>
              <tr class="border-b border-borde"><td class="p-3 text-tenue">Coste</td><td class="p-3">Fijo, en cada arranque</td><td class="p-3">Solo cuando se usa</td><td class="p-3">Cero</td></tr>
              <tr class="border-b border-borde"><td class="p-3 text-tenue">Fiabilidad</td><td class="p-3 text-ok">Siempre la tiene</td><td class="p-3">Depende de que la descripción encaje</td><td class="p-3">No se desvía</td></tr>
              <tr><td class="p-3 text-tenue">Para</td><td class="p-3">La formación de base de su rol</td><td class="p-3">Conocimiento ocasional</td><td class="p-3">Agentes de tarea cerrada (auditar, revisar)</td></tr>
            </tbody>
          </table>
        </div>
        ${caja('Rol del agente frente a skills', `
          <p>El texto del propio archivo del agente es su <span class="text-white">rol</span>: quién es, qué hace, qué devuelve y qué no debe hacer nunca. Las skills son <span class="text-white">conocimiento reutilizable</span> que pueden compartir varios agentes. Si un método lo usan dos agentes, va en una skill (una sola fuente de verdad), no copiado en el rol de cada uno.</p>
          <p>Límites oficiales: se precargan hasta 32 skills por agente, y no se puede precargar una skill con ${codigo('disable-model-invocation: true')}.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('La calculadora de equipaje')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Configura al agente evaluador del encargo. Para cada skill, decide si la precarga, la carga bajo demanda o no la usa. Mira el coste y los avisos.</p>
        ${practica('Equipa al agente evaluador de currículums', `
          <div class="p-5">
            <ul id="maleta" class="space-y-3"></ul>
            <label class="mt-5 block max-w-sm text-sm"><span class="text-tenue">Currículums por oferta: <span id="n-cv" class="tabular-nums text-white"></span></span>
              <input id="cv" type="range" min="50" max="1000" step="50" value="300" class="mt-2 w-full accent-[#C2410C]"></label>
            <div class="mt-5 grid gap-4 border-t border-borde pt-4 sm:grid-cols-3">
              <div><p class="text-sm text-tenue">Por currículum</p><p id="t-cv" class="font-display text-2xl font-semibold tabular-nums text-white"></p></div>
              <div><p class="text-sm text-tenue">Por oferta</p><p id="t-total" class="font-display text-2xl font-semibold tabular-nums text-white"></p></div>
              <div><p class="text-sm text-tenue">Si se precarga todo</p><p id="t-todo" class="font-display text-2xl font-semibold tabular-nums text-tenue"></p></div>
            </div>
            <ul id="maleta-avisos" class="mt-4 space-y-1.5 text-sm" aria-live="polite"></ul>
            <p class="mt-3 text-xs text-tenue/70">Cifras orientativas: no incluyen el rol del agente ni el propio currículum, y cada skill disponible añade además unos 100 tokens por su descripción.</p>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('La decisión, caso a caso')}
        <div class="rounded-lg border border-piloto/40 bg-panel">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="inline-flex items-center gap-2 text-sm font-medium text-piloto"><span class="h-1.5 w-1.5 rounded-full bg-piloto shadow-[0_0_6px_#7C3AED]"></span>¿Cómo equipas a este agente?</p>
            <p id="dec-marcador" class="text-sm tabular-nums text-tenue"></p>
          </div>
          <ol id="dec" class="divide-y divide-borde"></ol>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Así queda el archivo del agente')}
        <div class="grid gap-4 lg:grid-cols-[1fr_18rem]">
          <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12px] leading-5 text-tinta/90">${EJEMPLO}</pre>
          <div class="space-y-3 text-sm leading-relaxed text-tenue">
            <p><span class="text-white">skills:</span> las dos que usa en cada currículum, precargadas.</p>
            <p><span class="text-white">tools: Read, Skill</span>: puede leer y cargar skills bajo demanda, como la de inglés cuando haga falta.</p>
            <p><span class="text-white">Ni informe ni envío:</span> el informe es de otro agente y el envío lo decides tú.</p>
            <p><span class="text-white">El cuerpo</span> es su rol: qué hace, en qué orden y qué devuelve.</p>
          </div>
        </div>
      </section>

      ${caja('Caso real: el agente market-researcher que tienes instalado', `
        <p>Tu plugin market-researcher trae un agente con un flujo de seis pasos que nombra cinco skills: sector-overview, competitive-analysis, comps-analysis, idea-generation y pptx-author. Léelo como un arquitecto:</p>
        <ul class="list-disc space-y-1.5 pl-5 marker:text-borde">
          <li><span class="text-white">Bajo demanda:</span> no tiene campo ${codigo('skills:')}. Las carga en el paso que toca, que es razonable: comps-analysis cuesta unos 11.400 tokens y no siempre se usa.</li>
          <li><span class="text-piloto">A comprobar:</span> su lista de herramientas es ${codigo('Read, Write, Edit, mcp__capiq__*, mcp__factset__*')} y no incluye ${codigo('Skill')}. Según la documentación, sin esa herramienta un subagente no puede invocar skills. Antes de confiar en él, pruébalo: puede que no consiga usar las skills que su propio flujo le pide.</li>
          <li><span class="text-white">Dependencias:</span> necesita los servidores MCP de CapIQ y FactSet, que son de pago y no tienes conectados. Sin ellos, el paso de múltiplos no tiene datos.</li>
          <li><span class="text-ok">Bien resuelto:</span> su descripción dice para qué <em>no</em> sirve, trata los informes de terceros como datos no fiables, exige citar cada cifra, se detiene para que un analista revise y no distribuye nada por su cuenta.</li>
        </ul>
        <p>Esta es la lección más valiosa: incluso un agente profesional y bien escrito merece una auditoría de su equipaje antes de meterlo en tu sistema.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Una fuente de verdad:</span> si tres agentes aplican los mismos criterios, es una skill compartida. Cambias los criterios una vez y los tres se actualizan.</p>
        <p><span class="text-white">Coste por ejecución:</span> en un sistema que vende a clientes, calcula lo que cuesta cada ejecución de cada agente, como en la calculadora. Es tu margen.</p>
        <p><span class="text-white">Fuera de Claude Code:</span> con la API de Claude y los agentes gestionados también se asignan skills a cada agente (en su lista de skills). La decisión es la misma: qué lleva siempre y qué carga cuando hace falta.</p>
      `)}

      ${reto('Diseña el equipo de tu proyecto de análisis de empresas: un agente que criba, uno que analiza a los finalistas y uno que redacta el informe. Para cada uno, escribe qué skills precarga, cuáles quedan bajo demanda y cuáles no debe usar, y calcula qué cuesta analizar 100 empresas. Esa hoja es el plano de tu producto.')}

      ${fuente('documentación oficial de Claude Code, “Create custom subagents” (code.claude.com/docs/en/sub-agents): campo skills, herramienta Skill y context: fork, consultada en noviembre de 2026; caso real del plugin market-researcher instalado en el equipo del alumno.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const cfg = { criterios: 'pre', anonimizar: 'pre', idiomas: 'pre', informe: 'pre', enviar: 'demanda' }; // el error del encargo: todo “por si acaso”

      $('#maleta').innerHTML = MALETA.map(s => `
        <li class="grid gap-3 rounded-lg border border-borde bg-fondo p-3 md:grid-cols-[1fr_auto] md:items-center" data-s="${s.id}">
          <div>
            <p class="font-mono text-[13px] text-white">${s.n}</p>
            <p class="text-sm text-tenue">${s.d} <span class="whitespace-nowrap tabular-nums">Uso: ${s.uso} %. Peso: ~${fmt(s.tokens)} tokens.</span></p>
          </div>
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Modo para ${s.n}">
            ${MODOS.map(m => `<button data-m="${m.id}" class="modo rounded-md border px-2.5 py-1 text-sm">${m.t}</button>`).join('')}
          </div>
        </li>`).join('');

      const pintar = () => {
        const n = +$('#cv').value;
        raiz.querySelectorAll('#maleta [data-s]').forEach(li => {
          li.querySelectorAll('.modo').forEach(b => {
            const on = cfg[li.dataset.s] === b.dataset.m;
            b.className = `modo rounded-md border px-2.5 py-1 text-sm ${on ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
            b.setAttribute('aria-pressed', on);
          });
        });
        const porCv = MALETA.reduce((t, s) => t + coste(s, cfg[s.id]), 0);
        const todo = MALETA.reduce((t, s) => t + s.tokens, 0);
        $('#n-cv').textContent = fmt(n);
        $('#t-cv').textContent = `${fmt(porCv)} tokens`;
        $('#t-total').textContent = `${fmt(porCv * n)} tokens`;
        $('#t-todo').textContent = `${fmt(todo * n)} tokens`;
        const av = avisos(cfg);
        const optimo = MALETA.every(s => cfg[s.id] === s.mejor);
        $('#maleta-avisos').innerHTML = optimo
          ? `<li class="text-ok">Equipaje óptimo: ${Math.round((1 - porCv / todo) * 100)} % menos que precargarlo todo, y el agente tiene siempre lo que usa en cada currículum.</li>`
          : av.map(([k, m]) => `<li class="${k === 'error' ? 'text-[#B91C1C]' : 'text-tenue'}">${m}</li>`).join('');
      };
      raiz.querySelectorAll('#maleta [data-s]').forEach(li => li.querySelectorAll('.modo').forEach(b => (b.onclick = () => { cfg[li.dataset.s] = b.dataset.m; pintar(); })));
      $('#cv').oninput = pintar;
      pintar();

      // Decisiones
      const resp = {};
      const marcador = () => {
        const n = Object.keys(resp).length, bien = Object.entries(resp).filter(([i, r]) => CASOS[i].ok === r).length;
        $('#dec-marcador').textContent = n ? `${bien} de ${CASOS.length} decisiones acertadas` : `${CASOS.length} agentes`;
      };
      $('#dec').innerHTML = CASOS.map((c, i) => `
        <li class="p-5" data-c="${i}">
          <p class="text-white"><span class="mr-2 tabular-nums text-tenue">${i + 1}</span>${c.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${OPC.map(o => `<button data-o="${o.id}" class="dec-op ${btn}">${o.t}</button>`).join('')}</div>
          <p class="dec-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-c]').forEach(li => {
        const i = +li.dataset.c, c = CASOS[i];
        li.querySelectorAll('.dec-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.o === c.ok;
          resp[i] = b.dataset.o;
          li.querySelectorAll('.dec-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.dec-exp');
          e.className = `dec-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${OPC.find(o => o.id === c.ok).t.toLowerCase()}. `) + c.por;
          marcador();
        }));
      });
      marcador();
    },
  };
})();
