// Pilar 05, lección "Subagentes y contexto aislado"
// Fuentes: code.claude.com/docs/en/sub-agents y /how-claude-code-works (ver docs/fuentes.md)

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Simulador de contexto (cifras orientativas) ----------
  const BASE = 20000;        // instrucciones, CLAUDE.md, conversación inicial
  const POR_EMPRESA = 6000;  // informe y datos leídos por empresa
  const RESUMEN = 400;       // lo que devuelve un subagente por empresa
  const VENTANA = 200000;    // ventana de ejemplo para la ilustración

  const RECIBE = [
    ['Su propio rol', 'El texto de su archivo de agente, no el de Claude Code.', true],
    ['El encargo', 'El mensaje que Claude escribe al delegarle la tarea.', true],
    ['CLAUDE.md y estado de git', 'Las reglas del proyecto (salvo Explore y Plan, que arrancan sin ellas).', true],
    ['Skills precargadas', 'Las de su campo skills:, completas.', true],
    ['Tu conversación', 'Nada de lo que habéis hablado.', false],
    ['Las skills que ya usaste', 'No las hereda.', false],
    ['Los archivos que Claude ya leyó', 'Tiene que leerlos otra vez si los necesita.', false],
  ];

  const DE_SERIE = [
    ['Explore', 'Solo lectura', 'Buscar y analizar archivos del proyecto, rápido.'],
    ['Plan', 'Solo lectura', 'Investigar antes de proponer un plan (modo plan).'],
    ['general-purpose', 'Todas las herramientas', 'Tareas de varios pasos que exploran y actúan.'],
    ['claude-code-guide', 'Lectura y web', 'Responder dudas sobre Claude Code (usa Haiku).'],
  ];

  const CUANDO = [
    { s: 'Estás ajustando con Claude el diseño de un informe, cambio a cambio.', ok: 'principal',
      por: 'Ida y vuelta constante sobre lo mismo: el contexto compartido es una ventaja. Un subagente empezaría de cero cada vez.' },
    { s: 'Necesitas saber en qué archivos de un proyecto de 300 se calcula el IVA, y solo te interesa la lista.', ok: 'subagente',
      por: 'Mucha lectura cuyo detalle no necesitas: que lo lea otro y te traiga solo la conclusión.' },
    { s: 'Cambiar el color de un botón.', ok: 'principal',
      por: 'Tarea rápida y concreta. Un subagente tarda en arrancar y en reunir contexto: aquí solo añade espera.' },
    { s: 'Revisar la seguridad del código, garantizando que el revisor no pueda modificar nada.', ok: 'subagente',
      por: 'Un subagente puede tener herramientas restringidas (solo lectura). Es una garantía que la conversación principal no da.' },
    { s: 'Investigar a la vez los módulos de nóminas, contabilidad e informes.', ok: 'varios',
      por: 'Tres investigaciones independientes: tres subagentes en paralelo, cada uno con su mesa, y tú recibes tres resúmenes.' },
  ];
  const OPC = { principal: 'Conversación principal', subagente: 'Un subagente', varios: 'Varios subagentes en paralelo' };

  // ---------- Doctor del encargo ----------
  function revisarEncargo(t) {
    const r = [];
    const s = t.trim();
    if (!s) return [['error', 'Escribe el encargo que le darías al subagente.']];
    const refs = s.match(/\b(lo de antes|como te dije|lo que hablamos|lo anterior|eso mismo|lo mismo que|ya sabes|como antes)\b/gi);
    if (refs) r.push(['error', `“${refs[0]}”: el subagente no ve tu conversación. Escribe explícitamente a qué te refieres.`]);
    if (!/(\/|\\|\.\w{2,4}\b|carpeta|archivo|ruta|datos\/)/i.test(s)) r.push(['error', 'No dice dónde trabajar: indica la carpeta o los archivos.']);
    if (!/(devuelve|devuélveme|entrega|resume|resumen|lista|tabla|formato|informe de)/i.test(s)) r.push(['error', 'No dice qué debe devolver. Solo te llegará su respuesta final: define el formato.']);
    if (!/(no |nunca|sin |solo |máximo|como mucho|límite)/i.test(s)) r.push(['consejo', 'Añade límites: qué no debe tocar, cuánto debe ocupar la respuesta.']);
    if (s.length < 80) r.push(['consejo', 'Muy corto para alguien que empieza sin contexto. ¿Entendería la tarea un compañero nuevo?']);
    if (!r.some(([k]) => k === 'error')) r.unshift(['ok', 'Encargo autosuficiente: un subagente que empieza de cero sabría qué hacer, dónde y qué devolver.']);
    return r;
  }

  const AGENTE_EJ = `---
name: revisor-leccion
description: Revisa una lección de la academia frente a las
  reglas de CLAUDE.md (formato, colores, fuentes). Úsalo
  después de crear o cambiar una lección.
tools: Read, Grep, Glob
model: sonnet
---

Eres revisor de calidad de la academia Curso Claude.
Lee la lección indicada y CLAUDE.md. Devuelve una tabla:
regla | cumple (sí/no) | línea | cómo arreglarlo.
No modifiques ningún archivo.`;

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';

  window.LECCIONES['orquestacion/subagentes'] = {
    html: () => `
      ${encargo({
        cita: 'Después de analizar 40 empresas en la misma conversación, Claude empezó a olvidar los criterios que le di al principio.',
        quien: 'Un analista, a mitad de su primera criba grande.',
        texto: 'Cada informe que Claude lee se queda en su contexto. Cuando se llena, Claude resume la conversación para seguir, y en ese resumen pueden perderse instrucciones del principio. Lo dice la propia documentación. La solución de arquitecto no es “escribir más fuerte”: es que cada empresa la analice otro, en su propia mesa, y te traiga solo la conclusión.',
      })}

      <section class="space-y-5">
        ${apartado('Un becario con su propia mesa')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Un subagente es un agente al que Claude le delega una tarea. Trabaja en su <span class="text-white">propio contexto</span>, usa sus propias herramientas y, al terminar, devuelve <span class="text-white">solo un resumen</span>. Todo lo que leyó y probó se queda en su mesa, no en la tuya.</p>
        ${porQueCuando(
          'Mantiene limpia tu conversación principal: tus reglas y decisiones no se ahogan bajo cientos de páginas leídas. Además permite restringir herramientas y trabajar en paralelo.',
          'Cuando una tarea genera mucha información que no necesitas conservar, cuando es independiente y basta con su conclusión, o cuando quieres limitar lo que puede hacer el agente.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Cómo se llena el contexto')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Mueve el número de empresas y compara tu conversación principal en los dos casos.</p>
        ${practica('Analizar empresas: todo en la conversación o con subagentes', `
          <div class="space-y-5 p-5">
            <label class="block max-w-sm text-sm"><span class="text-tenue">Empresas analizadas: <span id="n-emp" class="tabular-nums text-white"></span></span>
              <input id="emp" type="range" min="5" max="60" step="5" value="40" class="mt-2 w-full accent-[#C2410C]"></label>
            <div class="space-y-4">
              ${['sin', 'con'].map(k => `
                <div>
                  <div class="flex items-baseline justify-between gap-3 text-sm">
                    <span class="text-white">${k === 'sin' ? 'Todo en la conversación principal' : 'Un subagente por empresa'}</span>
                    <span id="v-${k}" class="tabular-nums text-tenue"></span>
                  </div>
                  <div class="relative mt-1.5 h-3 rounded-sm bg-borde/60">
                    <div id="b-${k}" class="h-3 rounded-sm transition-[width] duration-300"></div>
                    <span class="absolute inset-y-[-4px] right-0 w-px bg-[#B91C1C]" aria-hidden="true"></span>
                  </div>
                </div>`).join('')}
            </div>
            <p id="ctx-nota" class="leading-relaxed text-tinta/90" aria-live="polite"></p>
            <p class="text-xs text-tenue/70">Ilustración con cifras orientativas: ${fmt(POR_EMPRESA)} tokens leídos por empresa, ${fmt(RESUMEN)} por cada resumen y una ventana de ejemplo de ${fmt(VENTANA)} tokens (línea roja). Los subagentes también consumen su propio uso: el ahorro está en tu conversación, no en la factura total.</p>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Qué recibe un subagente al arrancar')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Esta es la clave para trabajar bien con ellos: empieza casi de cero.</p>
        <ul class="grid gap-2 sm:grid-cols-2">
          ${RECIBE.map(([t, d, si]) => `
            <li class="flex gap-3 rounded-lg border border-borde bg-panel p-3">
              <span class="${si ? 'text-ok' : 'text-[#B91C1C]'}" aria-label="${si ? 'Sí' : 'No'}">${si ? '✓' : '✕'}</span>
              <span><span class="text-white">${t}</span><span class="block text-sm text-tenue">${d}</span></span>
            </li>`).join('')}
        </ul>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">La excepción es un <em>fork</em>: una copia que arranca con tu conversación hasta ese momento.</p>
      </section>

      <section class="space-y-4">
        ${apartado('El encargo tiene que valerse por sí mismo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Como no ve tu conversación, lo único que sabe de la tarea es su encargo. Escribe uno (o prueba los ejemplos) y revísalo.</p>
        ${practica('Doctor del encargo', `
          <div class="space-y-3 p-5">
            <div class="flex flex-wrap gap-2 text-sm">
              <button data-ej="Analiza lo de antes y dime qué te parece." class="enc-ej ${btn}">Encargo malo</button>
              <button data-ej="Lee los informes anuales de datos/empresas/ y analízalas con los criterios de criterios.md." class="enc-ej ${btn}">Encargo a medias</button>
              <button data-ej="Lee el informe anual de Inditex en datos/empresas/itx-2025.pdf y aplica los criterios de docs/criterios.md. Devuelve una tabla: criterio | valor | cumple (sí/no) | fuente (página). Máximo 15 filas. No modifiques ningún archivo." class="enc-ej ${btn}">Encargo autosuficiente</button>
            </div>
            <label class="block"><span class="sr-only">Encargo</span>
              <textarea id="enc" rows="4" class="${campo}"></textarea></label>
            <ul id="enc-diag" class="space-y-1.5" aria-live="polite"></ul>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Los que ya trae Claude Code')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[32rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Subagente</th><th class="p-3 font-medium">Herramientas</th><th class="p-3 font-medium">Para qué</th></tr></thead>
            <tbody class="text-tinta/90">${DE_SERIE.map(([n, h, p]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-mono text-[13px] text-white">${n}</td><td class="p-3">${h}</td><td class="p-3">${p}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        ${caja('Crear el tuyo', `
          <p>Un subagente propio es un archivo en ${codigo('.claude/agents/')} (proyecto) o ${codigo('~/.claude/agents/')} (todos tus proyectos). Claude decide cuándo delegarle leyendo su <span class="text-white">description</span>; también puedes pedírselo por su nombre (“usa el subagente revisor-leccion”) o mencionarlo con @. El cuerpo del archivo es su rol.</p>
          <pre class="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-tinta/90">${AGENTE_EJ}</pre>
          <p>Fíjate en las decisiones: solo herramientas de lectura (no puede romper nada), un modelo más barato para una revisión y un formato de salida exacto.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('¿Conversación principal o subagente?')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">La documentación lo resume así: conversación principal para ir y volver; subagente para trabajo aislado cuya salida no necesitas conservar, o cuando quieres limitar herramientas.</p>
        <ol id="cuando" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Caso real: por qué esta academia no ha usado subagentes (todavía)', `
        <p>Para construir esta academia se ha trabajado en la conversación principal. No es un descuido: es una decisión. El trabajo es de ida y vuelta contigo, cada paso depende de tu respuesta y las tareas son cortas.</p>
        <p>Pero hay un candidato claro: la revisión final de cada lección (consola, capturas, móvil) genera mucha salida que no necesitamos conservar. Un subagente revisor de solo lectura, como el del ejemplo, la haría en su mesa y devolvería solo la lista de fallos.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Paralelo:</span> varios subagentes pueden trabajar a la vez (por defecto, hasta 20 en una sesión) y anidarse hasta tres niveles. Es la base de los equipos de agentes del siguiente apartado.</p>
        <p><span class="text-white">Coste real:</span> cada subagente consume su propio uso. Muchos en paralelo, con resultados largos, suman. Pide resúmenes cortos y con formato fijo.</p>
      `)}

      ${reto('Crea en tu proyecto de análisis el archivo .claude/agents/analista-empresa.md: solo lectura, un formato de salida fijo (tabla de criterios) y una descripción que diga cuándo usarlo. Después pídele a Claude que analice cinco empresas usando ese subagente y comprueba con /context que tu conversación principal apenas crece.')}

      ${fuente('documentación oficial de Claude Code, “Create custom subagents” y “How Claude Code works” (code.claude.com/docs), consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Simulador
      const actualizar = () => {
        const n = +$('#emp').value;
        const sin = BASE + n * POR_EMPRESA, con = BASE + n * RESUMEN;
        $('#n-emp').textContent = n;
        [['sin', sin], ['con', con]].forEach(([k, v]) => {
          const pct = Math.min(100, (v / VENTANA) * 100);
          $(`#b-${k}`).style.width = pct + '%';
          $(`#b-${k}`).className = `h-3 rounded-sm transition-[width] duration-300 ${v > VENTANA ? 'bg-[#B91C1C]' : 'bg-senal'}`;
          $(`#v-${k}`).textContent = `${fmt(v)} tokens`;
        });
        const lleno = Math.ceil((VENTANA - BASE) / POR_EMPRESA);
        $('#ctx-nota').innerHTML = sin > VENTANA
          ? `<span class="text-[#B91C1C]">Sin subagentes, la ventana se llena hacia la empresa ${lleno}.</span> A partir de ahí Claude compacta la conversación y los criterios del principio pueden perderse. Con subagentes, tu conversación sigue al ${Math.round((con / VENTANA) * 100)} %.`
          : `Con ${n} empresas aún cabe, pero tu conversación ya está al ${Math.round((sin / VENTANA) * 100)} % sin subagentes, frente al ${Math.round((con / VENTANA) * 100)} % con ellos.`;
      };
      $('#emp').oninput = actualizar;
      actualizar();

      // Doctor del encargo
      const ta = $('#enc');
      const diag = () => {
        $('#enc-diag').innerHTML = revisarEncargo(ta.value).map(([k, m]) =>
          `<li class="${k === 'ok' ? 'text-ok' : k === 'error' ? 'text-[#B91C1C]' : 'text-tenue'}">${m}</li>`).join('');
      };
      ta.oninput = diag;
      raiz.querySelectorAll('.enc-ej').forEach(b => (b.onclick = () => { ta.value = b.dataset.ej; diag(); }));
      ta.value = raiz.querySelector('.enc-ej').dataset.ej;
      diag();

      // ¿Principal o subagente?
      $('#cuando').innerHTML = CUANDO.map((c, i) => `
        <li class="p-5" data-c="${i}">
          <p class="text-white">${c.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(OPC).map(([k, v]) => `<button data-k="${k}" class="cu-op ${btn}">${v}</button>`).join('')}</div>
          <p class="cu-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#cuando [data-c]').forEach(li => {
        const c = CUANDO[+li.dataset.c];
        li.querySelectorAll('.cu-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === c.ok;
          li.querySelectorAll('.cu-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.cu-exp');
          e.className = `cu-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${OPC[c.ok].toLowerCase()}. `) + c.por;
        }));
      });
    },
  };
})();
