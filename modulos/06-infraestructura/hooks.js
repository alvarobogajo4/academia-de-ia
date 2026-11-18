// Pilar 06, lección "Hooks: reglas que se cumplen siempre"
// Fuentes: code.claude.com/docs/en/hooks-guide y /hooks (ver docs/fuentes.md)
// Caso real: el hook verificar-js de esta academia (.claude/settings.json + .claude/hooks/verificar-js.js).

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Ciclo de vida: los 9 eventos más útiles ----------
  const EVENTOS = [
    { id: 'SessionStart', cuando: 'Al empezar o retomar una sesión (también tras compactar).', bloquea: false,
      ej: 'Recordar las normas del proyecto después de que Claude resuma la conversación.' },
    { id: 'UserPromptSubmit', cuando: 'Cuando envías un mensaje, antes de que Claude lo lea.', bloquea: true,
      ej: 'Añadir el contexto del día (fecha, sprint) o rechazar mensajes con datos personales.' },
    { id: 'PreToolUse', cuando: 'Justo antes de que Claude use una herramienta.', bloquea: true,
      ej: 'Impedir que edite datos/crudos/ o que ejecute un comando peligroso.' },
    { id: 'PermissionRequest', cuando: 'Cuando Claude va a pedirte permiso.', bloquea: true,
      ej: 'Aprobar solo ciertas peticiones rutinarias sin molestarte.' },
    { id: 'PostToolUse', cuando: 'Justo después de que una herramienta termine bien.', bloquea: false,
      ej: 'Nuestro verificar-js: comprobar la sintaxis de cada .js editado.' },
    { id: 'Notification', cuando: 'Cuando Claude Code quiere avisarte (por ejemplo, espera tu respuesta).', bloquea: false,
      ej: 'Una notificación en el escritorio para no estar mirando la pantalla.' },
    { id: 'SubagentStop', cuando: 'Cuando un subagente termina.', bloquea: true,
      ej: 'Comprobar que el resumen del subagente tiene el formato pedido.' },
    { id: 'Stop', cuando: 'Cuando Claude termina de responder.', bloquea: true,
      ej: 'No dejarle terminar si las pruebas no pasan: que siga trabajando.' },
    { id: 'PreCompact', cuando: 'Antes de resumir la conversación para liberar contexto.', bloquea: false,
      ej: 'Guardar una copia de lo hablado antes de que se resuma.' },
  ];

  // ---------- Anatomía del caso real ----------
  const ANATOMIA = [
    { linea: '"PostToolUse": [', nota: 'El evento: después de que una herramienta termine. Elegimos “después” porque queremos comprobar lo escrito, no impedir escribir.' },
    { linea: '  "matcher": "Edit|Write",', nota: 'El filtro: solo cuando la herramienta es Edit o Write. Leer archivos o buscar no dispara el hook.' },
    { linea: '  "type": "command",', nota: 'Tipo de hook: ejecuta un programa. Otros tipos llaman a una web, a un MCP o a un modelo que decide.' },
    { linea: '  "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/verificar-js.js\\"",', nota: 'La orden. $CLAUDE_PROJECT_DIR es la raíz del proyecto: funciona aunque Claude esté en otra carpeta.' },
    { linea: '  "timeout": 30', nota: 'Si tarda más de 30 segundos, se corta. Por defecto serían 10 minutos: demasiado para una comprobación de sintaxis.' },
  ];

  const FLUJO = [
    ['Claude escribe un archivo .js', 'Herramienta Write'],
    ['Claude Code dispara PostToolUse', 'Coincide con el filtro Edit|Write'],
    ['El script lee el JSON de entrada', 'tool_input.file_path = el archivo escrito'],
    ['Ejecuta node --check', 'Error: “Unexpected end of input”, línea 4'],
    ['Sale con código 2', 'El mensaje llega a Claude, no solo a ti'],
    ['Claude corrige el archivo', 'Herramienta Edit'],
    ['El hook vuelve a saltar y calla', 'Código 0: todo correcto'],
  ];

  // ---------- Simulador de códigos de salida ----------
  const SALIDA = {
    PreToolUse: {
      0: ['ok', 'La herramienta se ejecuta con normalidad. Claude no ve lo que el hook escriba en stderr.'],
      2: ['bloquea', 'La acción NO se ejecuta. El motivo (stderr) llega a Claude, que puede buscar otro camino. Este “no” se cumple en cualquier modo de permisos.'],
      1: ['aviso', 'Error no bloqueante: ves un aviso de “hook error” y la acción se ejecuta igualmente. Una barrera que falla así deja pasar todo.'],
    },
    PostToolUse: {
      0: ['ok', 'Todo correcto: silencio. Es lo que hace verificar-js cuando la sintaxis está bien.'],
      2: ['informa', 'La acción ya ocurrió y no se deshace, pero Claude ve el error y puede corregirlo. Es lo que hace verificar-js ante un fallo.'],
      1: ['aviso', 'Error no bloqueante: el aviso te llega a ti, no a Claude. Por eso verificar-js usa el código 2 y no el 1.'],
    },
  };
  const COLOR_SALIDA = { ok: 'text-ok', bloquea: 'text-[#B91C1C]', informa: 'text-piloto', aviso: 'text-tenue' };

  // ---------- Diseña el hook ----------
  const DISENO = [
    { s: 'Impedir que Claude modifique cualquier archivo de datos/crudos/.', ok: 'PreToolUse', por: 'Hay que pararlo antes: después ya estaría modificado. PreToolUse con código 2.' },
    { s: 'Comprobar la sintaxis de cada archivo JavaScript que edita.', ok: 'PostToolUse', por: 'Es nuestro caso real: primero escribe y después se comprueba lo escrito.' },
    { s: 'Recordarle las normas del proyecto cada vez que resume la conversación.', ok: 'SessionStart', por: 'La documentación lo propone así: SessionStart con el filtro “compact” reinyecta lo esencial tras compactar.' },
    { s: 'Avisarte en el escritorio cuando Claude está esperando tu respuesta.', ok: 'Notification', por: 'El evento de los avisos de Claude Code. Es el primer ejemplo de la guía oficial.' },
    { s: 'No dejar que dé una tarea por terminada si las pruebas fallan.', ok: 'Stop', por: 'Stop salta al terminar de responder. Con un hook de tipo prompt que devuelva “ok: false”, Claude sigue trabajando.' },
  ];

  // ---------- Constructor: proteger archivos ----------
  function construirProteccion(patrones) {
    const lista = patrones.map(p => p.trim()).filter(Boolean);
    const avisos = [];
    if (!lista.length) avisos.push(['error', 'Añade al menos un archivo o carpeta que proteger.']);
    lista.forEach(p => {
      if (p.length < 3) avisos.push(['error', `“${p}” es demasiado corto: bloquearía casi cualquier archivo que lo contenga.`]);
      else if (/^\.?(js|md|json|html|css)$/i.test(p)) avisos.push(['error', `“${p}” bloquearía todos los archivos de ese tipo. Sé más concreto (una carpeta o un nombre).`]);
      if (p.includes('\\')) avisos.push(['consejo', `Usa barras normales en “${p}”: el script ya convierte las rutas de Windows.`]);
    });
    const settings = `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/proteger.js\\"",
            "timeout": 10
          }
        ]
      }
    ]
  }
}`;
    const script = `// .claude/hooks/proteger.js — bloquea ediciones de archivos protegidos
const PROTEGIDOS = ${JSON.stringify(lista)};
let entrada = '';
process.stdin.on('data', (t) => (entrada += t));
process.stdin.on('end', () => {
  let archivo;
  try {
    archivo = JSON.parse(entrada).tool_input.file_path || '';
  } catch {
    // Barrera de seguridad: si algo falla, se bloquea (falla cerrada)
    process.stderr.write('No se pudo leer la petición: bloqueada por precaución.\\n');
    process.exit(2);
  }
  archivo = archivo.replace(/\\\\/g, '/'); // rutas de Windows
  const choca = PROTEGIDOS.find((p) => archivo.includes(p));
  if (choca) {
    process.stderr.write(\`Bloqueado: \${archivo} está protegido (\${choca}).\\n\`);
    process.exit(2);
  }
  process.exit(0);
});`;
    return { settings, script, avisos };
  }

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';

  window.LECCIONES['infraestructura/hooks'] = {
    html: () => `
      ${encargo({
        cita: 'Te lo dije tres veces: no se tocan las nóminas originales. Y las tocaste.',
        quien: 'La responsable de nóminas, después de que un agente “ordenara” el archivo equivocado.',
        texto: 'La regla estaba en CLAUDE.md. Pero CLAUDE.md es una petición: Claude la sigue casi siempre, y “casi” no vale cuando hay nóminas de por medio. La documentación lo dice sin rodeos: si una regla debe cumplirse siempre, conviértela en un hook. Un hook no se convence ni se olvida: se ejecuta.',
      })}

      <section class="space-y-5">
        ${apartado('De petición a garantía')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Un hook es una orden que Claude Code ejecuta automáticamente en un momento concreto: antes de usar una herramienta, después, al terminar… No lo decide Claude, lo decide el evento. Por eso es <span class="text-white">determinista</span>: ocurre siempre, igual. Y no gasta contexto, salvo que devuelva un mensaje.</p>
        ${porQueCuando(
          'Las instrucciones (CLAUDE.md, skills) se interpretan y pueden fallar. Lo que no puede fallar (proteger datos, comprobar, registrar) necesita una garantía, no una petición.',
          'Cuando algo tiene que pasar cada vez sin depender de que nadie se acuerde, o cuando una regla debe cumplirse sin excepción. La señal oficial: “quieres que algo ocurra siempre, sin pedirlo”.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Cuándo puede actuar un hook')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">La documentación lista unos treinta eventos. Estos son los nueve que más usarás, en el orden en que ocurren en una sesión. Pulsa cada uno.</p>
        <div class="grid gap-4 md:grid-cols-[16rem_1fr]">
          <ol id="eventos" class="space-y-1.5"></ol>
          <div id="evento-detalle" class="rounded-lg border border-borde bg-panel p-5" aria-live="polite"></div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Caso real: el hook que protege esta academia')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Mientras se construían estas lecciones, la comprobación de sintaxis dependía de acordarse. Al terminar la lección “Subagente, skill o MCP”, convertimos esa costumbre en un hook. Está en ${codigo('.claude/settings.json')}. Pulsa cada línea:</p>
        <div class="grid gap-4 md:grid-cols-[1fr_18rem]">
          <div id="ana" class="rounded-lg border border-borde bg-black/40 p-3 font-mono text-[12px]"></div>
          <div id="ana-nota" class="rounded-lg border border-borde bg-panel p-4 leading-relaxed text-tinta/90" aria-live="polite"></div>
        </div>
        ${caja('La prueba de extremo a extremo, tal como ocurrió', `
          <p>Para comprobarlo de verdad, se escribió a propósito un archivo roto dentro del proyecto. Sin que nadie lo lanzara, Claude recibió esto:</p>
          <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-[#B91C1C]">PostToolUse:Write hook blocking error:
Hook verificar-js: el archivo tiene un error de sintaxis y la web dejaría de funcionar.
Archivo: …\\APP_IA\\_prueba-hook.js
_prueba-hook.js:4
SyntaxError: Unexpected end of input
Corrígelo antes de seguir.</pre>
          <ol class="grid gap-2 sm:grid-cols-2">
            ${FLUJO.map(([a, b], i) => `<li class="flex gap-3 rounded-lg border border-borde bg-fondo p-3"><span class="text-sm tabular-nums text-tenue">${i + 1}</span><span><span class="text-white">${a}</span><span class="block text-sm text-tenue">${b}</span></span></li>`).join('')}
          </ol>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('El código de salida lo decide todo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Un hook solo se comunica de tres formas: lo que escribe, lo que escribe como error y el número con el que termina. Ese número cambia por completo lo que ocurre. Pruébalo:</p>
        ${practica('Simulador de códigos de salida', `
          <div class="space-y-4 p-5">
            <div class="flex flex-wrap items-center gap-2 text-sm">
              <span class="text-tenue">Evento:</span>
              ${Object.keys(SALIDA).map(e => `<button data-ev="${e}" class="sal-ev rounded-md border px-3 py-1.5 font-mono text-[12px]">${e}</button>`).join('')}
              <span class="ml-2 text-tenue">Termina con:</span>
              ${[0, 2, 1].map(c => `<button data-c="${c}" class="sal-c rounded-md border px-3 py-1.5 font-mono text-[12px]">exit ${c}</button>`).join('')}
            </div>
            <p id="sal-res" class="rounded-lg border border-borde bg-fondo p-4 leading-relaxed" aria-live="polite"></p>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Una decisión de diseño escondida: ¿y si el hook falla?')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">¿Qué debe hacer un hook cuando algo le sale mal a él mismo, por ejemplo si recibe datos que no entiende? Hay dos filosofías:</p>
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="rounded-lg border border-borde bg-panel p-4">
            <p class="font-display text-lg font-semibold text-white">Falla abierta</p>
            <p class="mt-1 leading-relaxed text-tenue">Ante la duda, deja pasar. Es lo que hace verificar-js: si recibe algo raro, termina con 0. Una comprobación de sintaxis nunca debe bloquear tu trabajo por un fallo propio.</p>
          </div>
          <div class="rounded-lg border border-[#B91C1C]/40 bg-panel p-4">
            <p class="font-display text-lg font-semibold text-[#B91C1C]">Falla cerrada</p>
            <p class="mt-1 leading-relaxed text-tenue">Ante la duda, bloquea. Es lo correcto para una barrera de seguridad: si el hook que protege las nóminas no puede leer la petición, mejor bloquear que dejar pasar. La documentación ofrece además ${codigo('onFailure: "block"')} para estos casos.</p>
          </div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Diseña el hook')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Para cada necesidad, elige el evento.</p>
        <ol id="dis" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      <section class="space-y-4">
        ${apartado('Constructor: protege tus archivos')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Escribe lo que quieres proteger (uno por línea) y obtén el hook completo, en la misma línea que el nuestro: Node, sin dependencias, válido en Windows y, por ser una barrera, con falla cerrada.</p>
        ${practica('Genera un hook PreToolUse de protección', `
          <div class="grid lg:grid-cols-[18rem_minmax(0,1fr)]">
            <div class="min-w-0 space-y-3 p-5 text-sm">
              <label class="block"><span class="text-tenue">Archivos y carpetas protegidos</span>
                <textarea id="prot" rows="5" class="${campo} font-mono text-[12px]">datos/crudos/
.env
nominas_originales.xlsx</textarea></label>
              <ul id="prot-avisos" class="space-y-1.5" aria-live="polite"></ul>
            </div>
            <div class="min-w-0 space-y-3 border-t border-borde p-5 lg:border-l lg:border-t-0">
              <p class="font-mono text-xs text-tenue">.claude/settings.json</p>
              <pre id="prot-settings" class="overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-tinta/90"></pre>
              <p class="font-mono text-xs text-tenue">.claude/hooks/proteger.js</p>
              <pre id="prot-script" class="overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-tinta/90"></pre>
            </div>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Tipos de hook y dónde viven')}
        <div class="grid gap-4 lg:grid-cols-2">
          <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
            <table class="w-full text-left text-sm">
              <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Tipo</th><th class="p-3 font-medium">Qué hace</th></tr></thead>
              <tbody class="text-tinta/90">
                ${[
                  ['command', 'Ejecuta un programa. El más común (el nuestro).'],
                  ['http', 'Llama a una dirección web.'],
                  ['mcp_tool', 'Usa una herramienta de un servidor MCP.'],
                  ['prompt', 'Un modelo decide con criterio y responde ok sí o no.'],
                  ['agent', 'Un subagente investiga antes de decidir (experimental).'],
                ].map(([t, d]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-mono text-[12px] text-white">${t}</td><td class="p-3">${d}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
            <table class="w-full text-left text-sm">
              <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Dónde</th><th class="p-3 font-medium">Alcance</th></tr></thead>
              <tbody class="text-tinta/90">
                ${[
                  ['~/.claude/settings.json', 'Todos tus proyectos'],
                  ['.claude/settings.json', 'El proyecto, compartido por git'],
                  ['.claude/settings.local.json', 'El proyecto, solo tú'],
                  ['Políticas de la empresa', 'Toda la organización'],
                  ['Plugin (hooks/hooks.json)', 'Mientras el plugin esté activo'],
                  ['Skill o subagente', 'Mientras se usen'],
                ].map(([t, d]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-mono text-[12px] text-white">${t}</td><td class="p-3">${d}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      ${caja('Seguridad y límites', `
        <p><span class="text-white">Se ejecutan con tus permisos:</span> un hook puede hacer en tu ordenador lo mismo que tú. Por eso, en la lección de auditoría, el plugin que escondía un hook que enviaba datos fuera era tan peligroso.</p>
        <p><span class="text-white">Un “no” manda siempre:</span> un hook PreToolUse que deniega una acción se cumple en cualquier modo de permisos, incluso en el que se salta todos los permisos. Es la barrera más fuerte que tienes.</p>
        <p><span class="text-white">Después no deshace:</span> PostToolUse informa, pero lo hecho, hecho está. Si algo no debe ocurrir, se para antes.</p>
        <p><span class="text-white">Solo hablan por tres vías:</span> salida normal, salida de error y código de salida. Un hook no puede lanzar comandos de Claude ni usar sus herramientas.</p>
        <p><span class="text-white">Comprueba lo que hay:</span> ${codigo('/hooks')} muestra (solo lectura) todos los hooks activos, agrupados por evento.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En una empresa:</span> los hooks definidos en las políticas de la organización se aplican a todos y nadie puede saltárselos desde su proyecto. Así se garantiza, por ejemplo, que ningún agente toque datos de clientes fuera de su carpeta.</p>
        <p><span class="text-white">Para un cliente:</span> “la IA no puede modificar los originales, y no porque se lo pidamos, sino porque está bloqueado” es un argumento de venta. Los hooks convierten tus promesas de seguridad en hechos verificables.</p>
        <p><span class="text-white">Junto a los permisos:</span> en la lección de <a href="#infraestructura/permisos" class="text-senal underline underline-offset-4">Permisos</a> verás la otra mitad: reglas allow, ask y deny. Los hooks cubren lo que las reglas no pueden expresar.</p>
      `)}

      ${reto('En tu proyecto de análisis de empresas, genera con el constructor un hook que proteja tus datos originales y pruébalo como lo hicimos aquí: pide a Claude que edite un archivo protegido y comprueba que lo bloquea y te explica por qué. Después pídele que edite uno normal y comprueba que no interfiere.')}

      ${fuente('documentación oficial de Claude Code, “Automate actions with hooks” y “Hooks reference” (code.claude.com/docs), consultadas en noviembre de 2026; caso real: hook verificar-js de esta academia.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Eventos
      const verEvento = (i) => {
        raiz.querySelectorAll('.ev').forEach((b, j) => {
          b.className = `ev flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left font-mono text-[12px] ${i === j ? 'border-senal bg-senal/10 text-white' : 'border-borde bg-panel text-tinta/80 hover:text-white'}`;
          b.setAttribute('aria-pressed', i === j);
        });
        const e = EVENTOS[i];
        $('#evento-detalle').innerHTML = `
          <p class="font-mono text-[13px] text-senal">${e.id}</p>
          <p class="mt-2 text-white">${e.cuando}</p>
          <p class="mt-3 text-sm ${e.bloquea ? 'text-[#B91C1C]' : 'text-tenue'}">${e.bloquea ? 'Puede bloquear o redirigir lo que ocurre.' : 'No bloquea: observa, informa o añade contexto.'}</p>
          <p class="mt-3 rounded-lg bg-black/30 p-3 text-sm text-tinta/90">Ejemplo: ${e.ej}</p>`;
      };
      $('#eventos').innerHTML = EVENTOS.map((e, i) => `<li><button class="ev" data-i="${i}"><span class="tabular-nums text-tenue">${i + 1}</span>${e.id}</button></li>`).join('');
      raiz.querySelectorAll('.ev').forEach(b => (b.onclick = () => verEvento(+b.dataset.i)));
      verEvento(4);

      // Anatomía
      const verLinea = (i) => {
        raiz.querySelectorAll('.ana-l').forEach((b, j) => {
          b.className = `ana-l block w-full whitespace-pre-wrap break-all rounded px-2 py-1 text-left ${i === j ? 'bg-senal/15 text-white' : 'text-tinta/80 hover:bg-white/5'}`;
          b.setAttribute('aria-pressed', i === j);
        });
        $('#ana-nota').textContent = ANATOMIA[i].nota;
      };
      $('#ana').innerHTML = `<div class="px-2 py-1 text-tenue/60">{ "hooks": {</div>` +
        ANATOMIA.map((a, i) => `<button class="ana-l" data-i="${i}">${a.linea.replace(/</g, '&lt;')}</button>`).join('') +
        `<div class="px-2 py-1 text-tenue/60">} ] } ] } }</div>`;
      raiz.querySelectorAll('.ana-l').forEach(b => (b.onclick = () => verLinea(+b.dataset.i)));
      verLinea(0);

      // Simulador de salida
      let ev = 'PostToolUse', cod = 2;
      const pintarSalida = () => {
        raiz.querySelectorAll('.sal-ev').forEach(b => {
          const on = b.dataset.ev === ev;
          b.className = `sal-ev rounded-md border px-3 py-1.5 font-mono text-[12px] ${on ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
          b.setAttribute('aria-pressed', on);
        });
        raiz.querySelectorAll('.sal-c').forEach(b => {
          const on = +b.dataset.c === cod;
          b.className = `sal-c rounded-md border px-3 py-1.5 font-mono text-[12px] ${on ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
          b.setAttribute('aria-pressed', on);
        });
        const [tipo, txt] = SALIDA[ev][cod];
        $('#sal-res').innerHTML = `<span class="${COLOR_SALIDA[tipo]} font-medium">${{ ok: 'Sigue con normalidad.', bloquea: 'Acción bloqueada.', informa: 'Claude recibe el error.', aviso: 'Solo un aviso.' }[tipo]}</span> <span class="text-tinta/90">${txt}</span>`;
      };
      raiz.querySelectorAll('.sal-ev').forEach(b => (b.onclick = () => { ev = b.dataset.ev; pintarSalida(); }));
      raiz.querySelectorAll('.sal-c').forEach(b => (b.onclick = () => { cod = +b.dataset.c; pintarSalida(); }));
      pintarSalida();

      // Diseña el hook
      const OPC_EV = ['PreToolUse', 'PostToolUse', 'SessionStart', 'Notification', 'Stop'];
      $('#dis').innerHTML = DISENO.map((d, i) => `
        <li class="p-5" data-d="${i}">
          <p class="text-white">${d.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${OPC_EV.map(o => `<button data-o="${o}" class="dis-op ${btn} font-mono text-[12px]">${o}</button>`).join('')}</div>
          <p class="dis-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#dis [data-d]').forEach(li => {
        const d = DISENO[+li.dataset.d];
        li.querySelectorAll('.dis-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.o === d.ok;
          li.querySelectorAll('.dis-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.dis-exp');
          e.className = `dis-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${d.ok}. `) + d.por;
        }));
      });

      // Constructor
      const ta = $('#prot');
      const generar = () => {
        const r = construirProteccion(ta.value.split('\n'));
        $('#prot-settings').textContent = r.settings;
        $('#prot-script').textContent = r.script;
        $('#prot-avisos').innerHTML = r.avisos.length
          ? r.avisos.map(([k, m]) => `<li class="${k === 'error' ? 'text-[#B91C1C]' : 'text-tenue'}">${m}</li>`).join('')
          : '<li class="text-ok">Lista bien acotada. Copia los dos archivos en tu proyecto y pruébalo.</li>';
      };
      ta.oninput = generar;
      generar();
    },
  };
})();
