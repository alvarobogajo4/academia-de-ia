// Pilar 06, lección "Memoria a corto y largo plazo, /rules y .cursorrules" (Decisión de arquitecto)
// Fuentes: code.claude.com/docs/en/memory y /context-window; cursor.com/docs/context/rules (ver docs/fuentes.md)
// Caso real: la memoria automática de esta academia y el cambio de raíz del repositorio git.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // Monoespaciada solo para nombres de archivo reales, no para frases
  const esArchivo = (x) => /^[.~@]|\.(md|mdc)\b|cursorrules/.test(x);
  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const rojo = 'text-[#B91C1C]';

  // ---------- Práctica 1: ¿dónde lo guardarías? ----------
  const SITIOS = {
    conv: 'La conversación',
    claude: 'CLAUDE.md',
    local: 'CLAUDE.local.md',
    regla: 'Regla con paths',
    auto: 'Memoria automática',
    skill: 'Skill',
    hook: 'Permiso o hook',
  };
  const CASOS = [
    { s: 'Hoy el cliente quiere el borrador del informe en un tono más cercano.', ok: 'conv',
      por: 'Solo vale para esta tarea. Si lo guardas, mañana todos los informes saldrían informales.' },
    { s: 'Trabajamos siempre en euros, con dos decimales, y los informes se guardan en /informes.', ok: 'claude',
      por: 'Lo repetirías en cada sesión y vale para todo el equipo: CLAUDE.md, subido a git.' },
    { s: 'Los importes de /datos-cartera vienen en céntimos: hay que dividir entre 100 antes de calcular.', ok: 'regla',
      por: 'Solo importa al tocar esa carpeta. Con paths se carga al abrir sus archivos y no ocupa contexto el resto del tiempo.' },
    { s: 'La dirección de tu entorno de pruebas y el cliente de ejemplo que usas tú.', ok: 'local',
      por: 'Es tuyo y de este proyecto: no debe ir a git ni imponerse al equipo. CLAUDE.local.md, en el .gitignore.' },
    { s: 'Corriges a Claude: “no me resumas cada respuesta al final”. Quieres que lo recuerde sin editar nada.', ok: 'auto',
      por: 'Es una preferencia que nace de una corrección: justo lo que guarda la memoria automática (tipo feedback). Si prefieres controlarlo tú, ~/.claude/CLAUDE.md.' },
    { s: 'Los 12 pasos para montar el informe trimestral de un cliente.', ok: 'skill',
      por: 'Un procedimiento largo que solo se usa a veces. Como skill solo ocupa su descripción hasta que se usa; en CLAUDE.md pesaría en todas las sesiones.' },
    { s: 'Nunca abrir la carpeta /nominas: tiene DNI y salarios.', ok: 'hook',
      por: 'Lo que no debe pasar nunca no puede depender de que Claude lo lea y obedezca. La memoria es contexto, no una barrera: deny en permisos y, si hace falta, un hook.' },
    { s: 'El perfil de riesgo de la gestora es moderado y nunca se recomiendan criptomonedas.', ok: 'claude',
      por: 'Es una regla de negocio estable que da forma a cada respuesta: CLAUDE.md. No es una acción que bloquear, sino un criterio que seguir.' },
  ];

  // ---------- Práctica 2: qué tiene Claude en contexto (cifras ilustrativas, como en la documentación) ----------
  const PIEZAS = [
    { id: 'user', n: '~/.claude/CLAUDE.md', q: 'Tus preferencias, en todos los proyectos', t: 320 },
    { id: 'proy', n: 'CLAUDE.md', q: 'Reglas del proyecto (equipo)', t: 1800 },
    { id: 'local', n: 'CLAUDE.local.md', q: 'Tus notas de este proyecto', t: 150 },
    { id: 'mem', n: 'MEMORY.md', q: 'Índice de la memoria automática', t: 680 },
    { id: 'regla', n: '.claude/rules/cartera.md', q: 'paths: datos-cartera/**', t: 380 },
    { id: 'sub', n: 'informes/CLAUDE.md', q: 'CLAUDE.md de una subcarpeta', t: 290 },
  ];
  const BASE = ['user', 'proy', 'local', 'mem'];
  const EVENTOS = [
    { id: 'inicio', t: 'Empezar sesión' },
    { id: 'cartera', t: 'Leer datos-cartera/posiciones.csv' },
    { id: 'informe', t: 'Editar informes/q3.md' },
    { id: 'hablar', t: 'Trabajar 20 mensajes' },
    { id: 'compact', t: '/compact' },
    { id: 'clear', t: '/clear' },
  ];

  // ---------- Traducción entre herramientas ----------
  const TRADUCCION = [
    ['Siempre presente', 'CLAUDE.md · .claude/rules sin paths', '.cursor/rules/*.mdc con alwaysApply: true', 'AGENTS.md'],
    ['Solo con ciertos archivos', '.claude/rules con paths:', '.mdc con globs:', 'AGENTS.md en la subcarpeta (Cursor)'],
    ['Cuando sea relevante', 'Skill (su description)', '.mdc con description', '—'],
    ['Solo si lo pides', 'Skill con disable-model-invocation', 'Regla sin description ni globs (@mención)', '—'],
    ['Formato antiguo', '—', '.cursorrules (un archivo en la raíz)', '—'],
  ];

  window.LECCIONES['infraestructura/memoria'] = {
    html: () => `
      ${encargo({
        cita: 'Cada lunes le vuelvo a explicar a Claude lo mismo: euros, perfil moderado, los importes de cartera en céntimos. Y a media tarde se le olvida lo que le dije por la mañana.',
        quien: 'La analista jefe de una pequeña gestora de patrimonios.',
        texto: 'Son dos problemas distintos. El primero es de largo plazo: cada sesión empieza con la cabeza vacía. El segundo es de corto plazo: en una sesión larga, la conversación se resume para caber y los detalles dichos de pasada se pierden. La respuesta de arquitecto no es “escribirlo todo en un archivo”, sino decidir qué vive dónde.',
      })}

      <section class="space-y-5">
        ${apartado('Tres horizontes de memoria')}
        <div class="grid gap-3 sm:grid-cols-3">
          ${[
            ['Corto plazo', 'La conversación', 'Lo de hoy. Se vacía con /clear y se resume con /compact.'],
            ['Largo plazo', 'Archivos que se cargan al empezar', 'CLAUDE.md (lo escribes tú) y MEMORY.md (lo escribe Claude).'],
            ['Por zonas', 'Se carga al tocar una carpeta', 'Reglas con paths: y CLAUDE.md de subcarpetas.'],
          ].map(([k, t, d]) => `<div class="rounded-lg border border-borde bg-panel p-4"><p class="text-sm text-tenue">${k}</p><p class="mt-1 font-display text-lg font-semibold text-white">${t}</p><p class="mt-1 text-sm leading-relaxed text-tenue">${d}</p></div>`).join('')}
        </div>
        ${caja('La memoria es contexto, no una barrera', `
          <p>La documentación lo dice sin rodeos: Claude trata estos archivos <span class="text-white">como contexto, no como configuración obligatoria</span>. Los lee e intenta seguirlos, pero no hay garantía. Lo que debe cumplirse sí o sí va a <a href="#infraestructura/permisos" class="text-senal underline underline-offset-4">permisos</a> o a un <a href="#infraestructura/hooks" class="text-senal underline underline-offset-4">hook</a>.</p>
        `)}
        ${porQueCuando(
          'Cada línea que se carga al empezar se paga en todas las sesiones y compite por la atención de Claude. Poner cada cosa en su horizonte ahorra contexto y hace que las reglas importantes se cumplan mejor.',
          'Cuando repites la misma corrección por segunda vez, cuando una regla solo afecta a una carpeta y cuando un compañero nuevo necesitaría la misma explicación que tú.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('El mapa de la memoria')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[40rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Archivo</th><th class="p-3 font-medium">Lo escribe</th><th class="p-3 font-medium">Cuándo se carga</th><th class="p-3 font-medium">¿A git?</th></tr></thead>
            <tbody class="text-tinta/90">
              ${[
                ['Política de la empresa', 'IT', 'Al empezar; nadie puede excluirla', 'La distribuye IT'],
                ['~/.claude/CLAUDE.md', 'Tú', 'Al empezar, en todos tus proyectos', 'No'],
                ['CLAUDE.md', 'Tú y tu equipo', 'Al empezar', 'Sí'],
                ['CLAUDE.local.md', 'Tú', 'Al empezar, solo este proyecto', 'No (.gitignore)'],
                ['.claude/rules/*.md', 'Equipo', 'Sin paths: al empezar. Con paths: al leer o editar un archivo que coincide', 'Sí'],
                ['carpeta/CLAUDE.md', 'Equipo', 'Al tocar un archivo de esa carpeta', 'Sí'],
                ['MEMORY.md', 'Claude', 'Al empezar: las primeras 200 líneas o 25 KB', 'No: vive en tu equipo'],
                ['Notas de tema de la memoria', 'Claude', 'Cuando Claude las necesita', 'No'],
              ].map(([a, b, c, d]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 text-white ${esArchivo(a) ? 'font-mono text-[12px]' : ''}">${a}</td><td class="p-3">${b}</td><td class="p-3">${c}</td><td class="p-3">${d}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Todos los archivos que se cargan <span class="text-white">se suman, no se sustituyen</span>. Si dos se contradicen, Claude puede seguir cualquiera de los dos: revisa que no choquen.</p>
      </section>

      <section class="space-y-4">
        ${apartado('Decide dónde vive cada cosa')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ocho frases que la gestora quiere que Claude “recuerde”. Elige para cada una su sitio.</p>
        <div class="rounded-lg border border-piloto/40 bg-panel">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="inline-flex items-center gap-2 text-sm font-medium text-piloto"><span class="h-1.5 w-1.5 rounded-full bg-piloto shadow-[0_0_6px_#7C3AED]"></span>¿Dónde lo guardarías?</p>
            <p id="dl-marcador" class="text-sm tabular-nums text-tenue" aria-live="polite">0 de ${CASOS.length}</p>
          </div>
          <ol id="donde" class="divide-y divide-borde"></ol>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Qué tiene Claude en la cabeza ahora')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Una sesión de la gestora paso a paso. Pulsa los eventos en el orden que quieras y mira qué entra, qué sale y qué se resume.</p>
        ${practica('Simulador de contexto', `
          <div class="grid lg:grid-cols-[16rem_minmax(0,1fr)]">
            <div class="min-w-0 space-y-2 p-5">
              ${EVENTOS.map(e => `<button data-ev="${e.id}" class="ev ${btn} block w-full ${e.id === 'compact' || e.id === 'clear' ? 'font-mono text-[12px]' : ''}">${e.t}</button>`).join('')}
            </div>
            <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
              <ul id="ctx-lista" class="space-y-1.5"></ul>
              <div class="mt-4">
                <div class="flex justify-between text-xs text-tenue"><span>Contexto ocupado (cifras de ejemplo)</span><span id="ctx-total" class="tabular-nums text-tinta">0</span></div>
                <div class="mt-1 h-1.5 bg-borde"><div id="ctx-barra" class="h-1.5 bg-senal transition-[width] duration-300" style="width:0%"></div></div>
              </div>
              <p id="ctx-nota" class="mt-4 min-h-[3rem] text-sm leading-relaxed text-tinta/90" aria-live="polite">Empieza la sesión.</p>
            </div>
          </div>
        `)}
        ${caja('La regla que sale del simulador', `
          <p>Tras ${codigo('/compact')}, el CLAUDE.md de la raíz, las reglas sin paths y la memoria automática <span class="text-white">vuelven a leerse del disco</span>. Las reglas con paths y los CLAUDE.md de subcarpetas se resumen con la conversación y vuelven cuando se toca otra vez su carpeta.</p>
          <p>Y lo que solo dijiste en el chat queda <span class="text-white">resumido</span>: puede perder detalles. Si importa mañana, a un archivo. Si una regla con paths debe sobrevivir siempre, quítale los paths o súbela al CLAUDE.md de la raíz.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Cómo es por dentro la memoria automática')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Claude guarda cuatro tipos de nota: <span class="text-white">user</span> (quién eres), <span class="text-white">feedback</span> (tus correcciones), <span class="text-white">project</span> (decisiones que no salen del código) y <span class="text-white">reference</span> (dónde mirar fuera del proyecto). No guarda lo que se deduce del código ni lo que ya dice tu CLAUDE.md.</p>
        <pre class="overflow-x-auto rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12px] leading-5 text-tinta/90">~/.claude/projects/&lt;proyecto&gt;/memory/
├── MEMORY.md          ← índice, una línea por nota (se carga siempre)
├── user_perfil.md     ← una nota (se lee cuando hace falta)
└── feedback_tono.md</pre>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Por eso el índice debe ser corto: solo se cargan sus primeras 200 líneas o 25 KB. El detalle va en las notas, que Claude abre bajo demanda. Todo es texto que puedes leer, corregir o borrar con ${codigo('/memory')}.</p>
      </section>

      ${caja('Caso real: la memoria de esta academia acaba de mudarse', `
        <p><span class="text-white">La carpeta de la memoria automática depende del repositorio git.</span> Hasta hoy, el repositorio de tu equipo empezaba en tu carpeta de usuario, así que <span class="text-white">todos tus proyectos compartían una sola memoria</span>: 8 notas, 5 del proyecto de finanzas y 3 que sirven a esta academia, mezcladas.</p>
        <p><span class="text-piloto">Consecuencia de la lección anterior:</span> al darle a APP_IA su propio repositorio, la próxima sesión estrenaría una memoria vacía y perdería tu perfil y la forma de trabajar. Lo resolvimos copiando (no moviendo) las 3 notas de la academia a su nueva carpeta. Las de finanzas siguen donde estaban.</p>
        <p><span class="text-white">Y una prueba en vivo de /compact:</span> esta conversación se compactó hace un rato. CLAUDE.md volvió entero desde el disco; lo dicho en sesiones anteriores llegó en forma de resumen. Por eso las decisiones importantes las escribimos en CLAUDE.md y en la bitácora, no solo en el chat.</p>
      `)}

      <section class="space-y-4">
        ${apartado('.cursorrules, AGENTS.md y otras herramientas')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Cada herramienta llama distinto a la misma idea. Si sabes traducir, sabes montar la memoria de un equipo que mezcla herramientas.</p>
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[42rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Necesidad</th><th class="p-3 font-medium">Claude Code</th><th class="p-3 font-medium">Cursor</th><th class="p-3 font-medium">Varias herramientas</th></tr></thead>
            <tbody class="text-tinta/90">${TRADUCCION.map(([a, ...r]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 text-white">${a}</td>${r.map(x => `<td class="p-3 ${x === '—' ? 'text-tenue/60' : esArchivo(x) ? 'font-mono text-[12px]' : ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="grid gap-3 lg:grid-cols-2">
          ${caja('Lo que suele pillar a los equipos', `
            <p><span class="text-white">Claude Code lee AGENTS.md solo si no hay CLAUDE.md.</span> Si existen los dos, por defecto solo lee CLAUDE.md.</p>
            <p><span class="text-white">En Cursor, un .md dentro de .cursor/rules se ignora:</span> las reglas deben ser .mdc. ${codigo('.cursorrules')} es el formato antiguo de un solo archivo; hoy se usa la carpeta.</p>
          `)}
          <div class="min-w-0 rounded-lg border border-borde bg-panel p-5">
            <p class="font-medium text-white">La receta para un equipo mixto</p>
            <p class="mt-2 text-sm leading-relaxed text-tenue">Una sola fuente de verdad en AGENTS.md, y un CLAUDE.md que la importa y añade lo propio de Claude:</p>
            <pre class="mt-3 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-tinta/90">@AGENTS.md

## Solo para Claude Code
- Usa plan mode para cambios en /datos-cartera.</pre>
          </div>
        </div>
      </section>

      ${caja('Escribir memoria que se cumple', `
        <p><span class="text-white">Concreta y comprobable:</span> “los informes se guardan en /informes” en vez de “mantén los archivos ordenados”.</p>
        <p><span class="text-white">Corta:</span> menos de 200 líneas por CLAUDE.md. Lo que afecta a una zona, a una regla con paths; los procedimientos, a una skill. Los ${codigo('@imports')} ordenan, pero no ahorran contexto: se cargan igual.</p>
        <p><span class="text-white">Notas gratis para humanos:</span> los comentarios ${codigo('&lt;!-- … --&gt;')} se quitan antes de llegar a Claude.</p>
        <p><span class="text-white">Comprueba qué se cargó:</span> ${codigo('/context all')} lista los archivos de memoria, ${codigo('/memory')} los abre y ${codigo('/doctor prompt-audit')} busca reglas contradictorias o anticuadas.</p>
        <p><span class="${rojo}">Nunca secretos:</span> ni claves ni contraseñas en ningún archivo de memoria. Se cargan en cada sesión y, si van a git, se comparten con todo el que tenga el repositorio.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">La memoria automática no viaja:</span> vive en tu equipo, no en git ni en la nube. Lo que tu equipo necesita saber tiene que estar en CLAUDE.md o en las reglas.</p>
        <p><span class="text-white">En una empresa:</span> IT puede desplegar un CLAUDE.md de organización que nadie excluye, para normas de cumplimiento. Y en repositorios enormes, ${codigo('claudeMdExcludes')} evita cargar las reglas de otros equipos.</p>
        <p><span class="text-white">Para un cliente:</span> entregar el proyecto con su CLAUDE.md, sus reglas por carpeta y su política de permisos es entregar también el “manual de cómo trabaja la IA”. Eso se nota y se cobra.</p>
      `)}

      ${reto('Diseña la memoria de tu proyecto de análisis de empresas: un CLAUDE.md de menos de 60 líneas (moneda, carpetas, cómo verificar), una regla con paths para la carpeta de datos (unidades y formato) y un CLAUDE.local.md con tus preferencias personales. Abre una sesión, ejecuta /context all y comprueba qué se cargó y qué no.')}

      ${fuente('documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory) y “Explore the context window” (code.claude.com/docs/en/context-window); documentación de Cursor, “Rules” (cursor.com/docs/context/rules). Consultadas en noviembre de 2026. Cifras del simulador ilustrativas, a partir del ejemplo de la documentación.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

      // ----- Práctica 1 -----
      const aciertos = new Set();
      $('#donde').innerHTML = CASOS.map((c, i) => `
        <li class="p-5" data-c="${i}">
          <p class="text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${c.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(SITIOS).map(([k, v]) => `<button data-k="${k}" class="dl-op ${btn}">${v}</button>`).join('')}</div>
          <p class="dl-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#donde [data-c]').forEach(li => {
        const i = +li.dataset.c, c = CASOS[i];
        li.querySelectorAll('.dl-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === c.ok;
          li.querySelectorAll('.dl-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.dl-exp');
          e.className = `dl-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : rojo}`;
          e.textContent = bien ? `Correcto. ${c.por}` : `Mejor: ${SITIOS[c.ok]}. ${c.por}`;
          if (bien) aciertos.add(i);
          $('#dl-marcador').textContent = `${aciertos.size} de ${CASOS.length}` + (aciertos.size === CASOS.length ? ' · decisión dominada' : '');
          $('#dl-marcador').className = `text-sm tabular-nums ${aciertos.size === CASOS.length ? 'text-ok' : 'text-tenue'}`;
        }));
      });

      // ----- Práctica 2: estado de la sesión -----
      // cargadas: piezas en contexto · conv: tokens de conversación · resumen: si la conversación es un resumen
      const est = { iniciada: false, cargadas: new Set(), resumidas: new Set(), conv: 0, resumen: false };
      const MAX = 16000;

      const pintar = (nota) => {
        $('#ctx-lista').innerHTML = PIEZAS.map(p => {
          const dentro = est.cargadas.has(p.id), res = est.resumidas.has(p.id);
          const [txt, c] = dentro ? ['En contexto', 'text-ok'] : res ? ['Resumida', 'text-tenue'] : ['Fuera', 'text-tenue/60'];
          return `<li class="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border ${dentro ? 'border-ok/40' : 'border-borde'} bg-fondo px-3 py-2">
            <span class="min-w-0"><span class="font-mono text-[12px] text-white">${p.n}</span> <span class="text-xs text-tenue">${p.q}</span></span>
            <span class="text-xs ${c}">${txt}</span></li>`;
        }).join('') + `<li class="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border ${est.conv ? 'border-senal/40' : 'border-borde'} bg-fondo px-3 py-2">
            <span class="text-sm text-white">Conversación</span>
            <span class="text-xs ${est.conv ? 'text-senal' : 'text-tenue/60'}">${est.conv ? (est.resumen ? 'Resumen' : 'Completa') + ' · ' + fmt(est.conv) : 'Vacía'}</span></li>`;
        const total = PIEZAS.filter(p => est.cargadas.has(p.id)).reduce((s, p) => s + p.t, 0) + est.conv;
        $('#ctx-total').textContent = fmt(total);
        $('#ctx-barra').style.width = Math.min(100, (total / MAX) * 100) + '%';
        $('#ctx-nota').textContent = nota;
        raiz.querySelectorAll('.ev').forEach(b => {
          const off = b.dataset.ev !== 'inicio' && !est.iniciada;
          b.disabled = off;
          b.classList.toggle('opacity-40', off);
        });
      };

      const EV = {
        inicio() {
          Object.assign(est, { iniciada: true, conv: 0, resumen: false });
          est.cargadas = new Set(BASE); est.resumidas.clear();
          return 'Antes de escribir nada ya se han cargado tus preferencias, el CLAUDE.md del proyecto, tu CLAUDE.local.md y el índice de la memoria. Las reglas por zona esperan.';
        },
        cartera() {
          est.cargadas.add('regla'); est.resumidas.delete('regla'); est.conv += 1200; est.resumen = false;
          return 'El archivo coincide con datos-cartera/**, así que entra la regla cartera.md: “los importes vienen en céntimos”. Justo a tiempo, y solo cuando hace falta.';
        },
        informe() {
          est.cargadas.add('sub'); est.resumidas.delete('sub'); est.conv += 900; est.resumen = false;
          return 'Al tocar un archivo de informes/, se carga el CLAUDE.md de esa subcarpeta.';
        },
        hablar() {
          est.conv += 6000; est.resumen = false;
          return 'La conversación crece. Lo que se dice aquí, como “hoy, tono cercano”, solo vive en el chat.';
        },
        compact() {
          if (!est.conv) return 'No hay conversación que resumir todavía.';
          ['regla', 'sub'].forEach(id => { if (est.cargadas.delete(id)) est.resumidas.add(id); });
          est.conv = Math.min(est.conv, 1700); est.resumen = true;
          return '/compact cambia la conversación por un resumen. CLAUDE.md, CLAUDE.local.md y la memoria se vuelven a leer del disco. La regla de cartera y el CLAUDE.md de informes se resumen: volverán al tocar sus carpetas.';
        },
        clear() {
          est.conv = 0; est.resumen = false; est.resumidas.clear();
          est.cargadas = new Set(BASE);
          return '/clear empieza de cero: la conversación desaparece y solo queda lo que se carga al empezar. Lo del chat (“tono cercano”) se ha perdido; lo de los archivos, no.';
        },
      };

      raiz.querySelectorAll('.ev').forEach(b => (b.onclick = () => pintar(EV[b.dataset.ev]())));
      pintar('Empieza la sesión: pulsa “Empezar sesión”.');
    },
  };
})();
