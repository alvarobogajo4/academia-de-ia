// Pilar 04, lección "Probar una skill: activación, resultado y coste"
// Fuente: platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (evaluaciones) y
//         code.claude.com/docs/en/discover-plugins (claude plugin details). Ver docs/fuentes.md

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  const DIMENSIONES = [
    { t: 'Activación', q: '¿Se abre cuando toca, y solo entonces?',
      como: 'Peticiones que deben activarla (dichas de varias formas) y peticiones parecidas que no deben activarla.' },
    { t: 'Resultado', q: '¿Hace bien el trabajo, y siempre igual?',
      como: 'Para cada prueba, una lista de comportamientos esperados que se puedan comprobar. Repite cada prueba varias veces.' },
    { t: 'Coste', q: '¿Cuánto contexto gasta?',
      como: `${'claude plugin details'} para lo instalado; para lo tuyo, que SKILL.md no pase de 500 líneas y lo largo vaya en archivos aparte.` },
  ];

  const CICLO = [
    ['Detecta los fallos', 'Pide la tarea a Claude sin la skill y apunta qué hace mal o qué le falta.'],
    ['Escribe 3 pruebas', 'Una por cada fallo importante, con lo que esperas que ocurra.'],
    ['Mide la línea base', 'Pasa las pruebas sin la skill: es el punto de partida para comparar.'],
    ['Instrucciones mínimas', 'Escribe solo lo necesario para que las pruebas pasen. Claude ya es muy listo: no expliques lo que sabe.'],
    ['Repite y compara', 'Con la skill puesta, pasa las pruebas otra vez. Si no mejora frente a la línea base, la skill no aporta.'],
  ];

  // ---------- Leer resultados ----------
  const HALLAZGOS = [
    { r: 'Activación: 5 de 5 peticiones que debían activarla, la activaron. Pero 2 de 3 peticiones que NO debían, también la activaron (“resume este artículo sobre tipos de interés”).',
      o: ['Añadir más pasos a SKILL.md', 'Acotar la descripción: es demasiado amplia', 'Cambiar de modelo'], ok: 1,
      por: 'Se activa de más: el fallo está en la descripción, que es lo único que Claude lee para decidir. Hay que acotarla.' },
    { r: 'Resultado: en 3 ejecuciones del mismo análisis, el ratio deuda/EBITDA salió 2,1, 2,4 y 1,9.',
      o: ['Pedir en SKILL.md que calcule “con cuidado”', 'Mover el cálculo a un script dentro de la skill', 'Aceptarlo: la IA es así'], ok: 1,
      por: 'Un cálculo que debe ser exacto no se deja a la redacción: un script da siempre el mismo resultado (libertad baja).' },
    { r: 'Coste: la skill carga unos 11.700 tokens cada vez que se usa y su SKILL.md tiene 783 líneas (es el caso real de initiating-coverage).',
      o: ['Está bien: cuanto más completa, mejor', 'Dejar en SKILL.md la guía general y mover cada fase a su propio archivo de referencia', 'Borrar la mitad del contenido'], ok: 1,
      por: 'Supera las 500 líneas recomendadas. Con la carga por capas, SKILL.md queda como índice y cada fase se lee solo cuando se llega a ella.' },
    { r: 'Funciona perfecto con Opus, pero con Haiku se salta pasos y olvida la plantilla.',
      o: ['Prohibir usar Haiku', 'Probar con todos los modelos que vayas a usar y dar algo más de guía donde Haiku falla', 'No hacer nada'], ok: 1,
      por: 'La guía oficial pide probar con todos los modelos previstos: lo que basta para Opus puede quedarse corto para Haiku.' },
  ];

  const VAGAS = /\b(bien|correctamente|adecuad|bueno|apropiad|perfect|calidad)\w*/i;
  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';

  window.LECCIONES['conexiones/probar-skill'] = {
    html: () => `
      ${encargo({
        cita: 'En la demo funcionó perfecto. Delante del cliente se activó cuando no debía y dio un ratio distinto cada vez.',
        quien: 'Un consultor, al salir de la reunión más incómoda del trimestre.',
        texto: 'Una skill que “parece” funcionar no está terminada. Para venderla, o para meterla en un agente que trabaja solo, necesitas saber que funciona: que se activa cuando toca, que el resultado es estable y que su coste es razonable. Eso se demuestra con pruebas, no con impresiones.',
      })}

      <section class="space-y-5">
        ${apartado('Tres cosas que probar')}
        ${porQueCuando(
          'Sin pruebas no puedes saber si una mejora empeora otra cosa, ni demostrar a un cliente que tu skill es fiable. Las pruebas son lo que separa un experimento de un producto.',
          'Antes de escribir la skill (para saber qué debe resolver), cada vez que la cambies y antes de ponerla en un agente o entregarla a un cliente.'
        )}
        <div class="grid gap-3 sm:grid-cols-3">
          ${DIMENSIONES.map(d => `
            <div class="rounded-lg border border-borde bg-panel p-4">
              <p class="font-display text-lg font-semibold text-white">${d.t}</p>
              <p class="mt-1 text-tinta/90">${d.q}</p>
              <p class="mt-2 text-sm leading-relaxed text-tenue">${d.como}</p>
            </div>`).join('')}
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Primero las pruebas, después la skill')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">La guía oficial lo dice al revés de lo que haría un principiante: crea las evaluaciones <em>antes</em> de escribir las instrucciones. Así resuelves problemas reales, no imaginados.</p>
        <ol class="grid gap-3 sm:grid-cols-5">
          ${CICLO.map(([t, d], i) => `
            <li class="rounded-lg border border-borde bg-panel p-4">
              <span class="text-sm tabular-nums text-tenue">${i + 1}</span>
              <p class="mt-1 font-medium text-white">${t}</p>
              <p class="mt-1 text-sm leading-relaxed text-tenue">${d}</p>
            </li>`).join('')}
        </ol>
      </section>

      <section class="space-y-4">
        ${apartado('Diseña tu batería de pruebas')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Para la skill ${codigo('valorando-empresas')}. El constructor genera las pruebas con la estructura que propone la documentación oficial (${codigo('skills')}, ${codigo('query')}, ${codigo('expected_behavior')}), más un campo nuestro, ${codigo('debe_activarse')}, para probar también la activación. Y te avisa si están mal planteadas.</p>
        ${practica('Constructor de evaluaciones', `
          <div class="grid lg:grid-cols-2">
            <form id="ev" class="space-y-4 p-5 text-sm">
              <label class="block"><span class="text-tenue">Peticiones que DEBEN activarla (una por línea)</span>
                <textarea name="si" rows="3" class="${campo}">Analiza ITX.MC con nuestro método
¿Merece la pena comprar Iberdrola?
Compara Repsol con sus rivales</textarea></label>
              <label class="block"><span class="text-tenue">Peticiones parecidas que NO deben activarla</span>
                <textarea name="no" rows="2" class="${campo}">Resume este artículo sobre tipos de interés
Explícame qué es el PER</textarea></label>
              <label class="block"><span class="text-tenue">Comportamientos esperados cuando se activa (uno por línea, comprobables)</span>
                <textarea name="esperado" rows="4" class="${campo}">Calcula PER, EV/EBITDA y deuda neta con el script de ratios
Compara con al menos 3 rivales del mismo sector
Termina con un veredicto: comprar, vigilar o descartar
Cita la fecha de los datos usados</textarea></label>
            </form>
            <div class="flex flex-col border-t border-borde lg:border-l lg:border-t-0">
              <p class="px-5 py-2 font-mono text-xs text-tenue">evaluaciones.json</p>
              <pre id="ev-salida" class="max-h-[26rem] flex-1 overflow-auto whitespace-pre-wrap break-words bg-black/40 px-5 py-4 font-mono text-[12px] leading-5 text-tinta/90"></pre>
              <ul id="ev-avisos" class="space-y-1.5 border-t border-borde px-5 py-3 text-sm" aria-live="polite"></ul>
            </div>
          </div>`)}
        <p class="max-w-[70ch] text-sm leading-relaxed text-tenue">No existe un botón oficial que ejecute estas pruebas: tú decides cómo pasarlas. Lo más práctico es el método de la guía oficial: un Claude te ayuda a diseñar la skill y otro, en una sesión limpia y con la skill puesta, hace las tareas reales mientras tú observas. El plugin skill-creator, que ya tienes, ayuda a automatizarlo.</p>
      </section>

      <section class="space-y-4">
        ${apartado('Leer los resultados')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Probar sirve de poco si no sabes qué arreglar. Cuatro resultados reales: elige la corrección correcta.</p>
        <ol id="hall" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Checklist final antes de dar una skill por buena', `
        <ul class="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
          ${[
            'Descripción concreta, con qué hace y cuándo usarla',
            'En tercera persona',
            'SKILL.md por debajo de 500 líneas',
            'Referencias a un solo nivel de distancia',
            'Sin información que caduque (fechas, versiones)',
            'Términos coherentes de principio a fin',
            'Cálculos exactos en scripts',
            'Al menos 3 evaluaciones, con casos que NO deben activarla',
            'Probada con todos los modelos que vayas a usar',
            'Probada en una sesión limpia con tareas reales',
          ].map(t => `<li class="flex gap-2"><span class="text-ok" aria-hidden="true">✓</span><span>${t}</span></li>`).join('')}
        </ul>
        <p class="text-xs text-tenue/70">Resumen de la checklist oficial de “Skill authoring best practices”.</p>
      `)}

      ${reto('Escribe la batería de pruebas de tu skill metodo-analisis: tres peticiones que deben activarla, dos que no y cuatro comportamientos esperados. Pásalas en una sesión nueva de Claude Code sin la skill (línea base) y con la skill. Apunta qué mejora y qué no: esa tabla es la prueba de que tu skill aporta valor, y la que enseñarías a un cliente.')}

      ${fuente('documentación oficial de Anthropic, “Skill authoring best practices”, apartados “Evaluation and iteration” y “Checklist for effective Skills” (platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices), consultada en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const lineas = (t) => t.split('\n').map(s => s.trim()).filter(Boolean);

      // Constructor de evaluaciones
      const form = $('#ev');
      const actualizar = () => {
        const d = new FormData(form);
        const si = lineas(d.get('si')), no = lineas(d.get('no')), esp = lineas(d.get('esperado'));
        const evals = [
          ...si.map(q => ({ skills: ['valorando-empresas'], query: q, debe_activarse: true, expected_behavior: esp })),
          ...no.map(q => ({ skills: ['valorando-empresas'], query: q, debe_activarse: false, expected_behavior: ['No carga la skill valorando-empresas'] })),
        ];
        $('#ev-salida').textContent = JSON.stringify(evals, null, 2);
        const av = [];
        if (si.length < 3) av.push(['error', `Solo ${si.length} prueba(s) positivas: la guía oficial pide al menos tres escenarios.`]);
        if (!no.length) av.push(['error', 'Sin pruebas negativas no sabrás si se activa de más. Añade peticiones parecidas que no deban activarla.']);
        if (esp.length < 2) av.push(['error', 'Define al menos dos comportamientos esperados por prueba.']);
        const vagos = esp.filter(e => VAGAS.test(e));
        if (vagos.length) av.push(['error', `No se puede comprobar: “${vagos[0]}”. Cambia “bien” o “correctamente” por algo verificable (qué dato, qué sección, qué formato).`]);
        if (si.length >= 3 && new Set(si.map(s => s.split(' ')[0].toLowerCase())).size === 1) av.push(['consejo', 'Todas las pruebas empiezan igual. Varía la forma de pedir: así es como habla la gente real.']);
        $('#ev-avisos').innerHTML = av.length
          ? av.map(([k, m]) => `<li class="${k === 'error' ? 'text-[#B91C1C]' : 'text-tenue'}">${m}</li>`).join('')
          : `<li class="text-ok">Batería bien diseñada: ${evals.length} pruebas, positivas y negativas, con comportamientos comprobables.</li>`;
      };
      form.oninput = actualizar;
      actualizar();

      // Leer resultados
      $('#hall').innerHTML = HALLAZGOS.map((h, i) => `
        <li class="p-5" data-h="${i}">
          <p class="leading-relaxed text-white">${h.r}</p>
          <div class="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">${h.o.map((o, j) => `<button data-j="${j}" class="hall-op ${btn}">${o}</button>`).join('')}</div>
          <p class="hall-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-h]').forEach(li => {
        const h = HALLAZGOS[+li.dataset.h];
        li.querySelectorAll('.hall-op').forEach(b => (b.onclick = () => {
          const bien = +b.dataset.j === h.ok;
          li.querySelectorAll('.hall-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.hall-exp');
          e.className = `hall-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${h.o[h.ok].toLowerCase()}. `) + h.por;
        }));
      });
    },
  };
})();
