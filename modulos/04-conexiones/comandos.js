// Pilar 04, lección "Comandos personalizados: cuándo y cómo" (Decisión de arquitecto)
// Fuente: code.claude.com/docs/en/skills (ver docs/fuentes.md)
// Caso real: el comando /nuevo-modulo con el que se construye esta academia.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Simulador de decisiones ----------
  const OPCIONES = [
    { id: 'comando', t: 'Comando que solo lanzas tú' },
    { id: 'skill', t: 'Skill que Claude usa sola' },
    { id: 'regla', t: 'Regla en CLAUDE.md' },
    { id: 'nada', t: 'Nada: pídelo a mano' },
  ];

  const SITUACIONES = [
    {
      s: 'Cada primer lunes de mes preparas el informe de rotación de plantilla: los mismos 6 pasos, siempre con el mismo formato.',
      ok: 'comando',
      por: 'Es un flujo de varios pasos que se repite y que tú decides cuándo empieza (cuando cierra el mes). Receta perfecta para un comando.',
      otras: { skill: 'Claude podría lanzarlo cuando no toca, a mitad de mes y con datos incompletos.', regla: 'Una regla es una norma permanente, no una secuencia de pasos que se ejecuta en un momento concreto.', nada: 'Lo repites cada mes: tarde o temprano olvidarás un paso (por ejemplo, anonimizar).' },
    },
    {
      s: 'Publicar la web del cliente en producción.',
      ok: 'comando',
      por: 'Tiene consecuencias visibles para el cliente. La documentación oficial pone /deploy como ejemplo de comando que solo debe lanzar la persona.',
      otras: { skill: 'Nunca dejes que la IA decida sola cuándo publicar algo para un cliente.', regla: 'Una regla no ejecuta nada; aquí necesitas un procedimiento con comprobaciones.', nada: 'Publicar a mano sin lista de pasos es la causa clásica de errores en producción.' },
    },
    {
      s: 'Quieres que todo el código de Python del proyecto esté comentado en español.',
      ok: 'regla',
      por: 'No es un flujo, es una norma que debe cumplirse siempre. Va en CLAUDE.md (pilar 01).',
      otras: { comando: 'Tendrías que acordarte de lanzarlo cada vez: la norma dejaría de cumplirse en cuanto lo olvides.', skill: 'Una skill aporta un método o conocimiento; para una norma corta basta una línea en CLAUDE.md.', nada: 'Tendrías que repetirlo en cada conversación.' },
    },
    {
      s: 'Tu fondo tiene un método propio para valorar empresas. Claude debe aplicarlo siempre que analice una, aunque no se lo pidas.',
      ok: 'skill',
      por: 'Es conocimiento extenso que Claude debe cargar por sí mismo cuando el tema aparece. Una skill que Claude invoca sola (incluso oculta del menú con user-invocable: false).',
      otras: { comando: 'Dependería de que tú lo lances; el objetivo es que Claude lo aplique automáticamente.', regla: 'Un método con muchas páginas en CLAUDE.md ocuparía contexto en todas las sesiones, aunque no analices nada.', nada: 'Cada análisis seguiría un método distinto.' },
    },
    {
      s: 'Hoy, una sola vez, necesitas renombrar tres archivos.',
      ok: 'nada',
      por: 'No se repite. Crear un comando para algo puntual es complejidad sin beneficio: un arquitecto también sabe cuándo no construir.',
      otras: { comando: 'No vas a reutilizarlo. Es sobreingeniería.', skill: 'No hay conocimiento que reutilizar.', regla: 'No es una norma: es una tarea de hoy.' },
    },
    {
      s: 'Enviar por email el informe mensual a la directora de RR. HH.',
      ok: 'comando',
      por: 'Enviar no tiene vuelta atrás. Va en un comando con disable-model-invocation: true, para que solo salga cuando tú lo decidas.',
      otras: { skill: 'Un email enviado por error a un cliente no se puede deshacer.', regla: 'Una regla no envía nada; además, el envío debe ser una decisión tuya cada vez.', nada: 'Si es mensual, merece un procedimiento fijo con revisión previa.' },
    },
  ];

  // ---------- Anatomía ----------
  const ANATOMIA = [
    { linea: 'name: informe-rotacion', nota: 'El nombre del comando. Se escribe /informe-rotacion. Si no lo pones, se usa el nombre de la carpeta.' },
    { linea: 'description: Genera el informe mensual de rotación. Úsalo cuando cierre el mes de RR. HH.', nota: 'Lo más importante. Claude la usa para saber cuándo aplicarlo: pon primero para qué sirve y cuándo usarlo.' },
    { linea: 'argument-hint: "[mes]"', nota: 'Pista que aparece al autocompletar, para recordar qué hay que escribir detrás.' },
    { linea: 'disable-model-invocation: true', nota: 'Solo tú puedes lanzarlo. Para todo lo que tenga consecuencias: enviar, publicar, borrar.' },
    { linea: 'Informe del mes: $ARGUMENTS', nota: '$ARGUMENTS se sustituye por lo que escribes detrás: /informe-rotacion marzo → “Informe del mes: marzo”.' },
    { linea: '1. Lee datos/anonimizados/bajas.xlsx', nota: 'Los pasos, numerados y concretos. Aquí el comando gana a tu memoria: nunca se salta “anonimizados”.' },
  ];

  // ---------- Constructor ----------
  // Acciones con consecuencias (contempla tildes: envía, envíe…)
  const RIESGO = /\b(public|env[ií]|borr|elimin|desplieg|despleg|pag|push|deploy|mand)/i;

  function construir(f) {
    const avisos = [];
    const nombre = (f.nombre || '').trim();
    if (!nombre) avisos.push(['error', 'Ponle un nombre: es lo que escribirás detrás de la barra.']);
    else if (!/^[a-z0-9-]+$/.test(nombre)) avisos.push(['error', 'Usa solo minúsculas, números y guiones (por ejemplo informe-rotacion). Así se escribe sin dudas.']);
    if (!f.descripcion.trim()) avisos.push(['error', 'Sin descripción, Claude no sabe para qué sirve ni cuándo usarlo.']);
    else if (!/cuando/i.test(f.descripcion)) avisos.push(['consejo', 'Añade a la descripción “Úsalo cuando…”: es lo que Claude lee para decidir.']);
    const pasos = f.pasos.split('\n').map(s => s.trim()).filter(Boolean);
    if (pasos.length < 2) avisos.push(['consejo', 'Con menos de dos pasos quizá no necesitas un comando: ¿lo repites de verdad tres veces?']);
    if (RIESGO.test(f.pasos + ' ' + f.descripcion) && f.quien !== 'yo') {
      avisos.push(['decision', 'Este comando envía, publica o borra algo. Decisión de arquitecto: que solo lo lances tú (disable-model-invocation: true).']);
    }
    if (f.quien === 'claude' && RIESGO.test(f.pasos)) {
      avisos.push(['error', 'Una skill que solo usa Claude no debería tener acciones con consecuencias.']);
    }

    const l = ['---', `name: ${nombre || 'mi-comando'}`, `description: ${f.descripcion.trim() || '…'}`];
    if (f.hint.trim()) l.push(`argument-hint: "${f.hint.trim()}"`);
    if (f.quien === 'yo') l.push('disable-model-invocation: true');
    if (f.quien === 'claude') l.push('user-invocable: false');
    l.push('---', '', `# /${nombre || 'mi-comando'}`, '');
    if (f.hint.trim()) l.push('Entrada: $ARGUMENTS', '');
    l.push('## Pasos');
    (pasos.length ? pasos : ['…']).forEach((p, i) => l.push(`${i + 1}. ${p.replace(/^\d+[.)]\s*/, '')}`));
    l.push('', 'Al terminar, resume lo que has hecho y detente.');
    return { texto: l.join('\n'), avisos, nombre: nombre || 'mi-comando', uso: `/${nombre || 'mi-comando'}${f.hint.trim() ? ' ' + f.hint.trim() : ''}` };
  }

  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';
  const COLOR_AVISO = { error: 'text-[#F08A8A]', consejo: 'text-tenue', decision: 'text-piloto' };

  window.LECCIONES['conexiones/comandos'] = {
    html: () => `
      ${encargo({
        cita: '¿Por qué el informe de este mes lleva nombres de empleados?',
        quien: 'La directora de RR. HH., tercer mes de informes.',
        texto: 'Cada mes le pides a Claude lo mismo en seis mensajes: leer las bajas, anonimizar, agrupar por departamento, calcular la rotación, comparar con el mes anterior y redactar. Este mes, con prisas, olvidaste “anonimizar”. Tu memoria es el punto débil del proceso. Un comando no olvida.',
      })}

      <section class="space-y-5">
        ${apartado('Un comando es una receta con nombre')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Guardas las instrucciones en un archivo y les pones nombre. Desde entonces escribes ${codigo('/informe-rotacion marzo')} y Claude sigue la receta entera, igual cada vez. En Claude Code, los comandos y las skills son el mismo sistema: un archivo ${codigo('SKILL.md')}.</p>
        ${porQueCuando(
          'Convierte un proceso que vive en tu cabeza en un proceso que vive en el proyecto: no depende de que te acuerdes, se comparte con el equipo y se puede mejorar.',
          'Regla de las tres veces: si repites el mismo flujo de pasos tres veces, conviértelo en comando. Antes, si olvidar un paso tiene un coste alto (datos personales, clientes, dinero).'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('La decisión: ¿comando, skill, regla o nada?')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">No todo lo que se repite es un comando. Elige la mejor pieza para cada situación. Un arquitecto se distingue por saber elegir, también cuándo no construir nada.</p>
        <div class="rounded-lg border border-piloto/40 bg-panel">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="inline-flex items-center gap-2 text-sm font-medium text-piloto"><span class="h-1.5 w-1.5 rounded-full bg-piloto shadow-[0_0_6px_#F2B84B]"></span>Simulador de decisiones</p>
            <p id="sim-marcador" class="text-sm tabular-nums text-tenue"></p>
          </div>
          <ol id="sim" class="divide-y divide-borde"></ol>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Anatomía de un comando')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Archivo ${codigo('.claude/skills/informe-rotacion/SKILL.md')}. Pulsa cada línea para ver qué hace.</p>
        <div class="grid gap-4 md:grid-cols-[1fr_18rem]">
          <div id="anatomia" class="rounded-lg border border-borde bg-black/40 p-3 font-mono text-[13px]"></div>
          <div id="anatomia-nota" class="rounded-lg border border-borde bg-panel p-4 leading-relaxed text-tinta/90" aria-live="polite"></div>
        </div>
        ${caja('¿Quién puede lanzarlo?', `
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="text-tenue"><tr><th class="py-2 pr-4 font-medium">En el archivo</th><th class="py-2 pr-4 font-medium">Tú</th><th class="py-2 pr-4 font-medium">Claude por su cuenta</th><th class="py-2 font-medium">Úsalo para</th></tr></thead>
              <tbody class="text-tinta/90">
                <tr class="border-t border-borde"><td class="py-2 pr-4">Nada (por defecto)</td><td class="pr-4 text-ok">Sí</td><td class="pr-4 text-ok">Sí</td><td>Flujos útiles y sin riesgo</td></tr>
                <tr class="border-t border-borde"><td class="py-2 pr-4">${codigo('disable-model-invocation: true')}</td><td class="pr-4 text-ok">Sí</td><td class="pr-4 text-[#F08A8A]">No</td><td>Enviar, publicar, borrar</td></tr>
                <tr class="border-t border-borde"><td class="py-2 pr-4">${codigo('user-invocable: false')}</td><td class="pr-4 text-[#F08A8A]">No</td><td class="pr-4 text-ok">Sí</td><td>Conocimiento de fondo</td></tr>
              </tbody>
            </table>
          </div>
          <p>Dónde se guarda: ${codigo('.claude/skills/')} en el proyecto (se comparte con el equipo por git) o ${codigo('~/.claude/skills/')} para todos tus proyectos. El formato antiguo ${codigo('.claude/commands/nombre.md')} sigue funcionando.</p>
        `)}
      </section>

      ${practica('Construye tu propio comando', `
        <div class="grid md:grid-cols-2">
          <form id="cons" class="space-y-4 p-5 text-sm">
            <label class="block"><span class="text-tenue">Nombre</span>
              <input name="nombre" value="informe-rotacion" class="${campo}" autocomplete="off"></label>
            <label class="block"><span class="text-tenue">Descripción: para qué sirve y cuándo usarlo</span>
              <textarea name="descripcion" rows="2" class="${campo}">Genera el informe mensual de rotación de plantilla. Úsalo cuando cierre el mes de RR. HH.</textarea></label>
            <label class="block"><span class="text-tenue">Qué escribes detrás del comando (opcional)</span>
              <input name="hint" value="[mes]" class="${campo}" autocomplete="off"></label>
            <fieldset>
              <legend class="text-tenue">¿Quién puede lanzarlo?</legend>
              <div class="mt-2 space-y-1.5">
                ${[['ambos', 'Tú y Claude'], ['yo', 'Solo tú'], ['claude', 'Solo Claude (conocimiento de fondo)']].map(([v, t]) =>
                  `<label class="flex items-center gap-2 text-tinta/90"><input type="radio" name="quien" value="${v}" ${v === 'yo' ? 'checked' : ''} class="accent-[#5CC8F0]"> ${t}</label>`).join('')}
              </div>
            </fieldset>
            <label class="block"><span class="text-tenue">Pasos (uno por línea)</span>
              <textarea name="pasos" rows="6" class="${campo} font-mono text-[12px]">Lee datos/anonimizados/bajas.xlsx (nunca datos/crudos)
Agrupa las bajas por departamento
Calcula la rotación y compárala con el mes anterior
Redacta el informe en docs/informes/ con 3 conclusiones
Envía el informe por email a la directora</textarea></label>
          </form>
          <div class="flex flex-col border-t border-borde md:border-l md:border-t-0">
            <div class="flex items-center justify-between gap-3 px-5 py-2 text-xs">
              <span id="cons-ruta" class="truncate font-mono text-tenue"></span>
            </div>
            <pre id="cons-salida" class="flex-1 whitespace-pre-wrap break-words bg-black/40 px-5 py-4 font-mono text-[12px] leading-5 text-tinta/90"></pre>
            <div class="space-y-1.5 border-t border-borde px-5 py-3 text-sm">
              <p>Se usa así: <span id="cons-uso" class="font-mono text-senal"></span></p>
              <ul id="cons-avisos" class="space-y-1.5" aria-live="polite"></ul>
            </div>
            <button id="cons-copiar" class="border-t border-borde px-5 py-2 text-left text-sm text-senal hover:bg-white/5">Copiar al portapapeles</button>
          </div>
        </div>`)}

      ${caja('Caso real: el comando que construye esta academia', `
        <p>Esta lección se ha creado siguiendo ${codigo('/nuevo-modulo')}, el primer comando del proyecto (${codigo('.claude/skills/nuevo-modulo/SKILL.md')}). Cada lección nueva exige seis pasos: localizar la lección en el temario, investigar fuentes oficiales, diseñarla, escribirla con las piezas comunes, registrarla en la web y verificarla con capturas.</p>
        <p><span class="text-white">Decisión tomada:</span> ${codigo('disable-model-invocation: true')}. El comando crea archivos y cambia la web, así que cuándo se hace lo decides tú, no Claude.</p>
        <p><span class="text-white">Pensar a escala:</span> en un equipo, los comandos del proyecto se suben a git y todos trabajan con el mismo proceso. Si empaquetas tus comandos en un <em>plugin</em>, puedes instalárselos a un cliente: tu método de trabajo se convierte en producto.</p>
        <p><a href="#bitacora" class="text-senal underline underline-offset-4">Ver en la bitácora cómo se creó</a></p>
      `)}

      ${reto('En tu proyecto de análisis de empresas, crea /analizar-empresa con el ticker como argumento. Escribe los pasos que hoy repites a mano (datos, ratios, comparación con rivales, conclusión) y decide quién puede lanzarlo. Pruébalo con tres empresas distintas: si los tres análisis salen con la misma estructura, el comando funciona.')}

      ${fuente('documentación oficial de Claude Code, “Extend Claude with skills” (code.claude.com/docs/en/skills), consultada en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Simulador
      const respuestas = {};
      const pintarMarcador = () => {
        const n = Object.keys(respuestas).length;
        const bien = Object.entries(respuestas).filter(([i, r]) => SITUACIONES[i].ok === r).length;
        $('#sim-marcador').textContent = n ? `${bien} de ${SITUACIONES.length} decisiones acertadas` : `${SITUACIONES.length} situaciones`;
      };
      $('#sim').innerHTML = SITUACIONES.map((s, i) => `
        <li class="p-5" data-s="${i}">
          <p class="text-white"><span class="mr-2 tabular-nums text-tenue">${i + 1}</span>${s.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            ${OPCIONES.map(o => `<button data-o="${o.id}" class="sim-op rounded-md border border-borde px-3 py-1.5 text-sm text-tinta/90 hover:border-tenue/60">${o.t}</button>`).join('')}
          </div>
          <p class="sim-exp mt-3 hidden max-w-[70ch] text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-s]').forEach(li => {
        const i = +li.dataset.s, s = SITUACIONES[i];
        li.querySelectorAll('.sim-op').forEach(b => (b.onclick = () => {
          const elegida = b.dataset.o, bien = elegida === s.ok;
          respuestas[i] = elegida;
          li.querySelectorAll('.sim-op').forEach(x => {
            x.classList.remove('border-ok', 'border-[#F08A8A]', 'text-white');
            if (x.dataset.o === elegida) x.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]', 'text-white');
          });
          const exp = li.querySelector('.sim-exp');
          const mejor = OPCIONES.find(o => o.id === s.ok).t;
          exp.className = `sim-exp mt-3 max-w-[70ch] text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
          exp.innerHTML = bien ? `Bien elegido. ${s.por}` : `${s.otras[elegida]} <span class="text-tinta/90">Mejor opción: ${mejor}. ${s.por}</span>`;
          pintarMarcador();
        }));
      });
      pintarMarcador();

      // Anatomía
      const verLinea = (i) => {
        raiz.querySelectorAll('.ana').forEach((b, j) => {
          b.className = `ana block w-full rounded px-2 py-1 text-left ${i === j ? 'bg-senal/15 text-white' : 'text-tinta/80 hover:bg-white/5'}`;
          b.setAttribute('aria-pressed', i === j);
        });
        $('#anatomia-nota').textContent = ANATOMIA[i].nota;
      };
      const lineas = ['---', ...ANATOMIA.slice(0, 4).map(a => a.linea), '---', '', ...ANATOMIA.slice(4).map(a => a.linea)];
      $('#anatomia').innerHTML = lineas.map(l => {
        const idx = ANATOMIA.findIndex(a => a.linea === l);
        return idx >= 0
          ? `<button class="ana" data-i="${idx}">${l}</button>`
          : `<div class="px-2 py-1 text-tenue/60">${l || '&nbsp;'}</div>`;
      }).join('');
      raiz.querySelectorAll('.ana').forEach(b => (b.onclick = () => verLinea(+b.dataset.i)));
      verLinea(1);

      // Constructor
      const form = $('#cons');
      const actualizar = () => {
        const d = new FormData(form);
        const r = construir({ nombre: d.get('nombre'), descripcion: d.get('descripcion'), hint: d.get('hint'), quien: d.get('quien'), pasos: d.get('pasos') });
        $('#cons-salida').textContent = r.texto;
        $('#cons-ruta').textContent = `.claude/skills/${r.nombre}/SKILL.md`;
        $('#cons-uso').textContent = r.uso;
        $('#cons-avisos').innerHTML = r.avisos.length
          ? r.avisos.map(([t, m]) => `<li class="${COLOR_AVISO[t]}">${t === 'decision' ? '<span class="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-piloto align-middle"></span>' : ''}${m}</li>`).join('')
          : '<li class="text-ok">Comando bien diseñado.</li>';
      };
      form.oninput = actualizar;
      form.onchange = actualizar;
      actualizar();
      $('#cons-copiar').onclick = async () => {
        try { await navigator.clipboard.writeText($('#cons-salida').textContent); $('#cons-copiar').textContent = 'Copiado'; }
        catch { $('#cons-copiar').textContent = 'No se pudo copiar: selecciona el texto a mano'; }
      };
    },
  };
})();
