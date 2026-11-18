// Pilar 05, lección "Qué es un agente: el bucle pensar → usar herramienta → mirar"
// Fuente: code.claude.com/docs/en/how-claude-code-works (ver docs/fuentes.md)
// Caso real: la traza de cómo se construyó y verificó la lección de comandos de esta academia.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  const FASES = [
    { id: 'contexto', t: 'Reunir contexto', c: 'text-senal', b: 'border-senal' },
    { id: 'accion', t: 'Actuar', c: 'text-piloto', b: 'border-piloto' },
    { id: 'verificar', t: 'Verificar', c: 'text-ok', b: 'border-ok' },
  ];

  // Traza real (bitácora del 17-11-2026): crear y verificar la lección “Comandos personalizados”
  const TRAZA = [
    { paso: 'Lee la receta de /nuevo-modulo para saber qué pasos seguir.', herr: 'Read', fase: 'contexto' },
    { paso: 'Consulta la documentación oficial de skills y comandos.', herr: 'WebFetch', fase: 'contexto' },
    { paso: 'Escribe el archivo de la lección con el simulador y el constructor.', herr: 'Write', fase: 'accion' },
    { paso: 'Comprueba que el código no tiene errores de sintaxis.', herr: 'Bash: node --check', fase: 'verificar' },
    { paso: 'Prueba la lección en un navegador: el aviso de riesgo no aparece cuando debería.', herr: 'Bash: Chrome sin ventana', fase: 'verificar' },
    { paso: 'Investiga la causa: el texto dice “envía”, con tilde, y la regla buscaba “envi”.', herr: 'Read', fase: 'contexto' },
    { paso: 'Corrige la regla para que acepte la tilde.', herr: 'Edit', fase: 'accion' },
    { paso: 'Repite la prueba: ahora pasan todas las comprobaciones.', herr: 'Bash: Chrome sin ventana', fase: 'verificar' },
  ];

  const HERRAMIENTAS = [
    ['Archivos', 'Leer, editar, crear y reorganizar archivos.', 'Read, Edit, Write'],
    ['Búsqueda', 'Encontrar archivos y buscar texto dentro de ellos.', 'Glob, Grep'],
    ['Ejecución', 'Lanzar comandos, pruebas, servidores, git.', 'Bash'],
    ['Web', 'Buscar en internet y leer documentación.', 'WebSearch, WebFetch'],
    ['Inteligencia de código', 'Ver errores de tipos, saltar a definiciones (con plugins).', 'LSP'],
  ];

  const CHAT_O_AGENTE = [
    { s: '¿Qué diferencia hay entre EBITDA y beneficio neto?', ok: 'chat', por: 'Es conocimiento: Claude lo sabe y responde. No hace falta leer, ejecutar ni comprobar nada.' },
    { s: 'Revisa los 40 Excel de la carpeta de nóminas y dime cuáles tienen errores.', ok: 'agente', por: 'Hay que abrir archivos, calcular y comprobar, muchas veces. Es un bucle con herramientas.' },
    { s: 'Redacta un email de dos líneas para aplazar una reunión.', ok: 'chat', por: 'Una respuesta de texto basta. Montar un agente sería matar moscas a cañonazos.' },
    { s: 'Averigua por qué el cálculo de rotación da un 40 % y corrígelo.', ok: 'agente', por: 'Hay que investigar (contexto), cambiar (acción) y comprobar el nuevo resultado (verificación), quizá varias vueltas.' },
  ];

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';

  window.LECCIONES['orquestacion/agente'] = {
    html: () => `
      ${encargo({
        cita: 'Le pedí al chat que arreglara el Excel de nóminas y me devolvió instrucciones. Yo quería que lo arreglara.',
        quien: 'La directora financiera de una pyme, probando la IA por primera vez.',
        texto: 'Un chat responde con texto. Un agente actúa: abre el archivo, encuentra el error, lo corrige y comprueba que el total cuadra. Y si no cuadra, vuelve a empezar. Esa diferencia, responder o actuar, es la base de todo lo que construirás como arquitecto.',
      })}

      <section class="space-y-5">
        ${apartado('Modelo, herramientas y un bucle')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Un agente tiene tres piezas. El <span class="text-white">modelo</span> razona y decide. Las <span class="text-white">herramientas</span> actúan: leer, ejecutar, buscar. Y un <span class="text-white">bucle</span> une las dos: cada resultado de una herramienta informa la siguiente decisión, hasta terminar. A la capa que aporta las herramientas y gestiona lo que el modelo ve, la documentación la llama <em>arnés</em> (agentic harness). Claude Code es un arnés.</p>
        ${porQueCuando(
          'Entender el bucle te permite diseñar agentes que no se pierden: sabrás dónde darles contexto, qué herramientas necesitan y, sobre todo, cómo comprueban su propio trabajo.',
          'Cada vez que una tarea exige mirar algo, hacer algo y comprobar el resultado. Si solo exige saber, basta una respuesta.'
        )}
        <div class="grid gap-3 sm:grid-cols-3">
          ${FASES.map((f, i) => `
            <div class="rounded-lg border ${f.b}/40 bg-panel p-4">
              <p class="text-sm tabular-nums text-tenue">Fase ${i + 1}</p>
              <p class="font-display text-xl font-semibold ${f.c}">${f.t}</p>
              <p class="mt-1 text-sm leading-relaxed text-tenue">${[
                'Leer archivos, buscar, consultar documentación. Entender antes de tocar.',
                'Editar, crear, ejecutar. Cambiar algo en el mundo.',
                'Ejecutar pruebas, mirar el resultado. ¿Ha funcionado de verdad?',
              ][i]}</p>
            </div>`).join('')}
        </div>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">La documentación insiste en que las fases se mezclan y se repiten: una pregunta puede necesitar solo contexto; arreglar un fallo pasa por las tres varias veces.</p>
      </section>

      <section class="space-y-4">
        ${apartado('El bucle en vivo: una traza real')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Estos son los pasos reales que se dieron al crear la lección de comandos de esta academia. Para cada paso, adivina la fase antes de pasar al siguiente.</p>
        ${practica('Predice la fase de cada paso', `
          <div class="p-5">
            <ol id="traza" class="relative space-y-3"></ol>
            <div class="mt-4 flex flex-wrap items-center gap-3 border-t border-borde pt-4">
              <button id="traza-reiniciar" class="text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
              <p id="traza-estado" class="text-sm tabular-nums text-tenue" aria-live="polite"></p>
            </div>
          </div>`)}
        ${caja('Lo que enseña esta traza', `
          <p>El paso 5 es el más importante: <span class="text-white">la verificación encontró un fallo</span> que el código “parecía” no tener. Sin esa vuelta, la lección se habría entregado rota. Un agente sin verificación no es un agente fiable: es un generador de texto con herramientas.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Las herramientas: lo que convierte un modelo en agente')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[34rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Tipo</th><th class="p-3 font-medium">Qué permite</th><th class="p-3 font-medium">Ejemplos en Claude Code</th></tr></thead>
            <tbody class="text-tinta/90">${HERRAMIENTAS.map(([t, d, e]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 text-white">${t}</td><td class="p-3">${d}</td><td class="p-3 font-mono text-[12px] text-tenue">${e}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Además hay herramientas de orquestación: lanzar subagentes, hacerte preguntas, cargar skills. Las extensiones (skills, MCP, hooks, subagentes) son capas encima de este bucle.</p>
      </section>

      <section class="space-y-4">
        ${apartado('Tú también estás en el bucle')}
        <div class="grid gap-3 sm:grid-cols-3 text-sm">
          ${[
            [codigo('Esc'), 'Detiene a Claude al momento. La acción en curso se cancela y espera tu instrucción.'],
            ['Escribir y pulsar Intro', 'Sin detenerlo: tu corrección queda en cola y Claude la lee en cuanto termine la herramienta en curso.'],
            [codigo('Esc Esc'), 'Vuelve a un punto anterior. Deshace cambios en archivos, pero no lo que ya salió fuera (bases de datos, envíos, publicaciones).'],
          ].map(([t, d]) => `<div class="rounded-lg border border-borde bg-panel p-4"><p class="text-white">${t}</p><p class="mt-1 leading-relaxed text-tenue">${d}</p></div>`).join('')}
        </div>
        ${caja('Delegar, no dictar', `
          <p>Es el consejo de la documentación oficial. No hace falta decirle a un agente qué archivo abrir ni qué comando lanzar: dale el objetivo, el contexto y los límites, y deja que el bucle haga su trabajo.</p>
          <p class="rounded bg-black/30 p-3 font-mono text-[12px] text-tinta/90">El total de nóminas de octubre no cuadra con la contabilidad (difiere en 1.240 €). Los datos están en datos/nominas/. Encuentra la causa, corrígela y demuéstrame que ahora cuadra.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('¿Chat o agente?')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Cada vuelta del bucle consume contexto y tiempo. Un arquitecto no usa un agente cuando basta una respuesta.</p>
        <ol id="coa" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Pensar a escala', `
        <p><span class="text-white">Sin ti delante:</span> en un producto, el bucle se ejecuta solo (de noche, para un cliente, cien veces). Nadie pulsará ${codigo('Esc')}. Por eso, en sistemas reales, la fase de verificación y los límites de permisos (pilar 06) no son opcionales: son el diseño.</p>
        <p><span class="text-white">Coste:</span> cada vuelta añade lo leído y lo ejecutado al contexto. Una tarea mal planteada da vueltas de más. Lo verás en <a href="#economia/contexto" class="text-senal underline underline-offset-4">la ventana de contexto</a>.</p>
      `)}

      ${reto('En tu próxima sesión de Claude Code con el proyecto de análisis de empresas, observa sin intervenir: apunta cada herramienta que usa y clasifícala en contexto, acción o verificación. ¿Hubo verificación al final? Si no la hubo, la próxima vez pídela de forma explícita (“demuéstrame que funciona”) y compara el resultado.')}

      ${fuente('documentación oficial de Claude Code, “How Claude Code works” (code.claude.com/docs/en/how-claude-code-works), consultada en noviembre de 2026; traza real de la bitácora de esta academia.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      let pos = 0, aciertos = 0;

      const pintar = () => {
        $('#traza').innerHTML = TRAZA.map((t, i) => {
          if (i > pos) return '';
          const f = FASES.find(x => x.id === t.fase);
          const resuelto = i < pos;
          return `
            <li class="rounded-lg border ${resuelto ? f.b + '/40' : 'border-borde'} bg-fondo p-3" data-t="${i}">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span class="text-sm tabular-nums text-tenue">${i + 1}</span>
                <span class="flex-1 text-white">${t.paso}</span>
                <span class="font-mono text-[12px] text-tenue">${t.herr}</span>
              </div>
              ${resuelto
                ? `<p class="mt-2 pl-6 text-sm ${f.c}">${f.t}</p>`
                : `<div class="mt-3 flex flex-wrap gap-2 pl-6">${FASES.map(x => `<button data-f="${x.id}" class="tr-op ${btn}">${x.t}</button>`).join('')}</div><p class="tr-exp mt-2 hidden pl-6 text-sm"></p>`}
            </li>`;
        }).join('');
        $('#traza-estado').textContent = pos >= TRAZA.length
          ? `Traza completa: ${aciertos} de ${TRAZA.length} fases acertadas a la primera.`
          : `Paso ${pos + 1} de ${TRAZA.length}`;
        const actual = raiz.querySelector(`[data-t="${pos}"]`);
        if (!actual) return;
        let primera = true;
        actual.querySelectorAll('.tr-op').forEach(b => (b.onclick = () => {
          const t = TRAZA[pos], bien = b.dataset.f === t.fase;
          if (bien) { if (primera) aciertos++; pos++; pintar(); return; }
          primera = false;
          b.classList.add('border-[#B91C1C]');
          const e = actual.querySelector('.tr-exp');
          e.className = 'tr-exp mt-2 pl-6 text-sm text-[#B91C1C]';
          e.textContent = 'No es esa fase. Piensa: ¿está entendiendo, cambiando algo o comprobando?';
        }));
      };
      $('#traza-reiniciar').onclick = () => { pos = 0; aciertos = 0; pintar(); };
      pintar();

      // ¿Chat o agente?
      const OPC = { chat: 'Basta una respuesta', agente: 'Hace falta un agente' };
      $('#coa').innerHTML = CHAT_O_AGENTE.map((c, i) => `
        <li class="p-5" data-c="${i}">
          <p class="text-white">“${c.s}”</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(OPC).map(([k, v]) => `<button data-k="${k}" class="coa-op ${btn}">${v}</button>`).join('')}</div>
          <p class="coa-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-c]').forEach(li => {
        const c = CHAT_O_AGENTE[+li.dataset.c];
        li.querySelectorAll('.coa-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === c.ok;
          li.querySelectorAll('.coa-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.coa-exp');
          e.className = `coa-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${OPC[c.ok].toLowerCase()}. `) + c.por;
        }));
      });
    },
  };
})();
