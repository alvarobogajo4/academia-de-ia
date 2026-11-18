// Pilar 03, lección "Anatomía de un buen prompt: contexto, tarea y criterio de calidad" (formato v2)
// Fuentes: guía oficial "Prompting best practices" (platform.claude.com) y guía de auditoría de prompts (skill oficial claude-api). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const PARTES = [
    { id: 'contexto', donde: 'Contexto y para qué', ruta: 'quién lo leerá, qué decisión apoya', quien: 'Lo que un compañero nuevo necesitaría saber.', cuando: 'La guía oficial: piensa en Claude como un empleado brillante pero nuevo, que no conoce tus normas.' },
    { id: 'datos', donde: 'Los datos', ruta: '<datos> … </datos>', quien: 'La información sobre la que trabaja, separada de las instrucciones.', cuando: 'Si son largos, arriba del todo; la pregunta, al final.' },
    { id: 'tarea', donde: 'La tarea', ruta: 'qué quieres, en una o dos frases', quien: 'Directa y específica.', cuando: 'Si quieres más de lo mínimo, pídelo: no lo deduce de un prompt vago.' },
    { id: 'criterio', donde: 'El criterio de calidad', ruta: 'cómo sabrás que está bien', quien: 'Qué distingue una buena respuesta de una genérica.', cuando: 'Es la pieza que más se olvida y la que más cambia el resultado.' },
    { id: 'formato', donde: 'El formato', ruta: 'estructura, extensión, tono', quien: 'Cómo debe llegar la respuesta.', cuando: 'Concreto: “tres conclusiones de dos frases”, no “breve”.' },
    { id: 'porque', donde: 'El porqué de cada regla', ruta: '“…porque lo leerá el comité, que no es técnico”', quien: 'Las razones, no solo las órdenes.', cuando: 'Claude generaliza a partir de la explicación y acierta en casos que no previste.' },
  ];

  const BLOQUES = {
    contexto: 'Preparo el informe de la encuesta de clima para el comité de dirección de una empresa industrial. Lo leerán directivos sin formación en análisis de datos, en cinco minutos, para decidir dos o tres acciones del próximo semestre.',
    datos: '<datos>\n{{TABLA_TEMAS_POR_DEPARTAMENTO}}\n</datos>',
    tarea: 'Redacta las conclusiones principales de la encuesta a partir de la tabla.',
    criterio: 'Una buena conclusión cita la cifra que la respalda, señala dónde ocurre (qué departamento o colectivo) y sugiere qué se podría hacer. “Conviene mejorar la comunicación” no sirve: no dice dónde, cuánto ni qué hacer. Si los datos no permiten concluir algo, dilo.',
    formato: 'Tres conclusiones de dos frases cada una, un riesgo a vigilar y una pregunta que el comité debería hacerse. Sin introducción.',
    porque: 'No uses siglas ni términos estadísticos sin explicarlos, porque el comité no es técnico. No menciones grupos de menos de 5 personas, porque podría identificarse a alguien.',
  };
  const ORDEN = ['contexto', 'datos', 'tarea', 'criterio', 'formato', 'porque'];

  window.LECCIONES['prompting/anatomia'] = {
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      <section class="space-y-4">
        ${apartado('Las seis piezas de un prompt que funciona')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La prueba que propone la guía oficial: <span class="text-white">enséñale tu prompt a un compañero que no conoce la tarea</span>. Si él se confundiría, Claude también. Un buen prompt le da lo que ese compañero necesitaría.</p>
        ${dondeVa(PARTES, ['contexto', 'criterio'], '<span class="text-white">Sobre el “rol”:</span> una frase como “eres un analista de People Analytics” ayuda a enfocar, pero no sustituye al contexto. La audiencia, el propósito y el criterio de calidad dicen mucho más que cualquier identidad.')}
      </section>

      <section class="space-y-4">
        ${apartado('Constrúyelo pieza a pieza')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Empieza con el prompt que casi todo el mundo escribe y añade piezas. Mira cómo cambia lo que le pides de verdad.</p>
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-2 p-5 text-sm">
            ${ORDEN.filter(k => k !== 'tarea').map(k => `<label class="flex items-center gap-2"><input type="checkbox" data-pz="${k}" class="accent-[#C2410C]"> ${PARTES.find(p => p.id === k).donde}</label>`).join('')}
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <pre id="an-prompt" class="whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12.5px] leading-6 text-white"></pre>
            <p id="an-nota" class="mt-3 text-sm leading-relaxed" aria-live="polite"></p>
          </div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿prompt de 2023 o de 2026?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Muchos consejos que circulan se escribieron para modelos antiguos. La guía oficial de Anthropic los marca como contraproducentes en los modelos actuales.</p>
        ${decide({
          id: 'anticuado',
          titulo: 'Seis frases que encontrarás en prompts ajenos',
          opciones: { actual: 'Actual: mantenla', anticuado: 'Anticuada: cámbiala' },
          casos: [
            { s: '“IMPORTANTE: DEBES responder SIEMPRE en el formato indicado.”', ok: 'anticuado', por: 'El tono de alarma sobra en los modelos actuales y puede volverlos rígidos. Dilo con normalidad: “Responde con este formato”.' },
            { s: '“Piensa paso a paso antes de responder.”', ok: 'anticuado', por: 'Los modelos actuales razonan por sí mismos (pensamiento adaptativo). La profundidad se regula con el parámetro effort, no con esta frase.' },
            { s: '“Lo leerá el comité, que no es técnico: explica cada sigla.”', ok: 'actual', por: 'Da contexto y el porqué. Es exactamente lo que recomienda la guía oficial.' },
            { s: '“Eres un asistente útil.” (y nada más de contexto)', ok: 'anticuado', por: 'Una identidad genérica no sustituye a la audiencia, el propósito y el criterio de calidad.' },
            { s: '“PASO 1: lee. PASO 2: analiza. PASO 3: concluye.” para redactar conclusiones.', ok: 'anticuado', por: 'En tareas de criterio, la coreografía paso a paso suele empeorar el resultado: describe el objetivo y cómo comprobarlo, no el método.' },
            { s: '“Una conclusión es buena si cita la cifra que la respalda.”', ok: 'actual', por: 'Es un criterio de calidad comprobable: describe cómo es el éxito.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Del resumen genérico al resumen para el comité',
        tiempo: '25 min',
        donde: 'En people-analytics, con Claude Code. Datos ficticios.',
        pasos: [
          { t: 'Prepara la tabla de entrada', copiar: 'Si no existe salidas/temas.csv, genera con Python uno ficticio que clasifique en temas los comentarios de datos/procesados/comentarios_para_ia.csv. Después crea salidas/temas_por_departamento.csv con el porcentaje de cada tema por departamento, ocultando grupos de menos de 5 respuestas.', espera: 'Una tabla pequeña: departamentos por temas, en porcentaje.' },
          { t: 'Versión 0: el prompt de siempre', copiar: 'Resume los resultados de salidas/temas_por_departamento.csv. Guarda el resumen en salidas/resumen_v0.md.', espera: 'Un resumen correcto pero, casi seguro, genérico. Guárdalo: es tu punto de comparación.' },
          { t: 'Escribe el prompt bueno como archivo', detalle: 'Activa las seis piezas en el constructor de arriba, copia el resultado y guárdalo en prompts/resumen_direccion.md. Los prompts del proyecto son archivos, como el código.', espera: 'El archivo prompts/resumen_direccion.md con las seis piezas.' },
          { t: 'Versión 1 en una sesión limpia', detalle: 'Haz /clear para que la versión 0 no influya, y escribe:', copiar: 'Sigue las instrucciones de prompts/resumen_direccion.md usando como datos salidas/temas_por_departamento.csv. Guarda el resultado en salidas/resumen_v1.md.', espera: 'Tres conclusiones con cifra y lugar, un riesgo y una pregunta.' },
          { t: 'Compara con el criterio, no con el gusto', copiar: 'Compara salidas/resumen_v0.md y salidas/resumen_v1.md con estos criterios: ¿cada conclusión cita una cifra?, ¿dice dónde ocurre?, ¿sugiere una acción?, ¿lo entendería alguien sin formación en datos? Dame una tabla con sí o no por conclusión.', espera: 'Una tabla que muestra, con criterios explícitos, cuánto ha mejorado la versión 1.' },
        ],
      })}

      ${plantilla('Plantilla: estructura de un prompt de análisis', ORDEN.map(k => BLOQUES[k]).join('\n\n'), 'Sustituye el contenido de cada pieza por tu caso. El orden importa poco; que estén todas, mucho.')}

      ${hazloAhora({
        minutos: 15,
        texto: 'Coge el último prompt que usaste en el trabajo y que te dio una respuesta floja. Reescríbelo con las seis piezas, sobre todo el contexto (quién lo lee y para qué) y el criterio de calidad. Lánzalo en Claude.ai junto al original y compara.',
        entregable: 'tu primer prompt “de antes y después” con tu trabajo real: el mejor argumento para enseñar a tu equipo a usar la IA.',
      })}

      ${versionCliente('Un cliente no compra “usar IA”, compra resúmenes que su comité pueda usar. El prompt con criterio de calidad es parte de tu propiedad intelectual: se afina con cada cliente y se reutiliza.')}

      ${piezaInsignia('Primer prompt de la biblioteca del Copiloto: prompts/resumen_direccion.md, con su comparación medida frente al prompt genérico.')}

      ${repaso([
        { p: '¿Cuál es la prueba rápida de un buen prompt?', r: 'Enseñárselo a un compañero que no conoce la tarea: si él se confundiría, Claude también.' },
        { p: '¿Qué pieza del prompt convierte un resumen genérico en uno útil?', r: 'El criterio de calidad: cómo es una buena respuesta (cifra, lugar, acción), además del contexto de quién la lee.' },
        { p: '¿Por qué conviene explicar el porqué de una regla?', r: 'Porque Claude generaliza a partir de la razón y acierta también en casos que la regla no previó.' },
        { p: '¿Qué haces hoy con “piensa paso a paso”?', r: 'Quitarla: los modelos actuales razonan por sí mismos y la profundidad se regula con effort.' },
      ])}

      ${fuente('guía oficial “Prompting best practices” (platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) y guía oficial de auditoría de prompts de la API de Claude, consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const pintar = () => {
        const on = new Set([...raiz.querySelectorAll('[data-pz]:checked')].map(c => c.dataset.pz));
        on.add('tarea');
        $('#an-prompt').textContent = on.size === 1 ? 'Resume los comentarios de la encuesta.' : ORDEN.filter(k => on.has(k)).map(k => BLOQUES[k]).join('\n\n');
        const falta = ORDEN.filter(k => !on.has(k)).map(k => PARTES.find(p => p.id === k).donde.toLowerCase());
        const n = $('#an-nota');
        n.textContent = falta.length ? `Le falta: ${falta.join(', ')}.` : 'Las seis piezas. Un compañero nuevo sabría exactamente qué entregar.';
        n.className = `mt-3 text-sm leading-relaxed ${falta.length ? 'text-tenue' : 'text-ok'}`;
      };
      raiz.querySelectorAll('[data-pz]').forEach(c => (c.onchange = pintar));
      pintar();
    },
  };
})();
