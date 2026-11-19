// Pilar 03, lección "Salidas estructuradas que se pueden verificar" (formato v2)
// Fuentes: referencia oficial de la API (structured outputs: output_config.format, messages.parse; prefill retirado) y guía de auditoría de prompts. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso, promptComentado } = window.Piezas;

  // Ejemplo resuelto: del texto libre de la evaluación del desempeño a campos que lee un programa
  const COMENTADO = {
    titulo: 'Necesidades de formación desde la evaluación del desempeño',
    encargo: 'Con los comentarios de los responsables en la evaluación de People Connect, prepara el plan de formación del año que viene.',
    planteamiento: [
      '<span class="text-white">¿Quién lee la respuesta?</span> Un script que suma necesidades por competencia y área. Entonces el formato es un contrato (esquema JSON), no una petición.',
      '<span class="text-white">¿Para qué se usa?</span> Para un plan de formación <span class="text-white">agregado</span>, nunca para decidir sobre una persona. Usar IA para evaluar o promocionar a empleados es alto riesgo en el Reglamento europeo de IA: lo dejo fuera del diseño y lo escribo en el prompt.',
      '<span class="text-white">¿Qué hago con lo dudoso?</span> Un campo de confianza; lo bajo va a revisión humana.',
      '<span class="text-white">¿Qué datos entran?</span> Solo id anónimo, área y texto del comentario. Ficticios para practicar.',
    ],
    partes: [
      {
        etiqueta: 'Contexto y límite de uso',
        texto: 'Son comentarios de responsables en la evaluación del desempeño anual registrada en People Connect (nuestro SAP de RR. HH.). El resultado solo se usa de forma agregada para diseñar el plan de formación por área; no se usa para valorar ni tomar decisiones sobre ninguna persona.',
        por: 'Decir el uso permitido orienta a Claude (busca necesidades formativas, no juicios sobre la persona) y deja por escrito el límite. Es tu primera línea de gobernanza: el prompt documenta para qué existe el sistema.',
      },
      {
        etiqueta: 'Los datos',
        texto: '<comentarios>\n{{LOTE: id_anonimo | area | comentario_responsable}}\n</comentarios>',
        por: 'Sin nombres ni puesto exacto: con id anónimo y área basta para agregar. Menos datos personales, menos riesgo, y el resultado es el mismo.',
      },
      {
        etiqueta: 'El criterio de cada campo',
        texto: 'Para cada comentario extrae:\n- competencia: la necesidad formativa principal, de la lista permitida en el esquema; "ninguna" si el comentario no apunta a ninguna.\n- prioridad: alta si el responsable la describe como necesaria para el puesto actual; media si es para crecer; baja si es una sugerencia.\n- confianza: alta si el comentario lo dice claramente; media si se deduce; baja si es ambiguo o mezcla varias cosas.\nNo deduzcas necesidades que el comentario no menciona.',
        por: 'El esquema garantiza la forma (qué campos y qué valores); el prompt explica el criterio (cuándo es alta o baja). Las dos cosas hacen falta. La última frase evita que “complete” comentarios vagos con necesidades inventadas.',
      },
      {
        etiqueta: 'Lo que no va en el prompt',
        texto: '(El formato JSON no se pide aquí: va en output_config.format con el esquema de prompts/esquema_formacion.json.)',
        por: 'Nada de “responde solo en JSON”. Con salidas estructuradas, la API garantiza que la respuesta cumple el esquema: lista cerrada de competencias, campos obligatorios y ningún campo extra. El prompt se queda para el criterio.',
      },
    ],
    descartado: 'Pedir “un resumen de las áreas de mejora de cada empleado”. Además de ser texto libre que un programa no puede sumar, convertiría la herramienta en una evaluación individual asistida por IA: más riesgo legal y peor recibida por la plantilla y la representación sindical.',
    cierre: 'El esquema define competencia (lista cerrada), prioridad y confianza. Lo de confianza baja va a salidas/revision_manual.csv para que lo revise una persona antes de entrar en el plan.',
  };

  const TEMAS = ['salario', 'carga de trabajo', 'teletrabajo', 'liderazgo', 'formación', 'carrera', 'otro'];

  const ESQUEMA = JSON.stringify({
    type: 'object',
    properties: {
      clasificaciones: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id_respuesta: { type: 'string' },
            tema: { type: 'string', enum: TEMAS },
            tema_secundario: { type: 'string', enum: [...TEMAS, 'ninguno'] },
            confianza: { type: 'string', enum: ['alta', 'media', 'baja'] },
          },
          required: ['id_respuesta', 'tema', 'tema_secundario', 'confianza'],
          additionalProperties: false,
        },
      },
    },
    required: ['clasificaciones'],
    additionalProperties: false,
  }, null, 2);

  const LUGARES = [
    { id: 'esquema', donde: 'El esquema', ruta: 'prompts/esquema_clasificacion.json', quien: 'Define los campos, sus tipos y los valores permitidos.', cuando: 'Es el contrato entre la IA y tu código.' },
    { id: 'api', donde: 'Salidas estructuradas de la API', ruta: 'output_config.format (o messages.parse en el SDK)', quien: 'La API hace que la respuesta cumpla el esquema.', cuando: 'Sustituye a “responde SOLO en JSON” y a los trucos de reintentar si el JSON sale mal.' },
    { id: 'codigo', donde: 'Tu código', ruta: 'src/clasificar.py', quien: 'Lee campos con nombre, sin interpretar texto libre.', cuando: 'Y decide qué hacer con cada caso, por ejemplo enviar la confianza baja a revisión.' },
  ];

  window.LECCIONES['prompting/salidas'] = {
    html: () => `
      ${encargo({
        cita: 'El script se rompió a mitad del cierre: Claude había contestado “Aquí tienes la clasificación:” antes del JSON, y un tema venía como “Sueldo” en vez de “salario”.',
        quien: 'El primer fallo de producción de casi todos los proyectos con IA.',
        texto: 'Cuando la respuesta de la IA la lee un programa y no una persona, el formato no puede ser una petición amable: tiene que ser un contrato. Las salidas estructuradas de la API hacen que la respuesta cumpla un esquema JSON: campos fijos, valores permitidos y nada más. Y con un campo de confianza, lo dudoso va a una persona.',
      })}

      <section class="space-y-4">
        ${apartado('Un contrato entre la IA y tu código')}
        ${dondeVa(LUGARES, ['esquema', 'api'], `<span class="text-white">Lo que ya no se hace:</span> escribir “responde SOLO con JSON válido”, rellenar el principio de la respuesta del asistente (en los modelos actuales devuelve error) o reintentar cuando el JSON sale roto. La guía oficial los sustituye por ${codigo('output_config.format')}.`)}
      </section>

      <section class="space-y-4">
        ${apartado('El esquema de la clasificación')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Fíjate en tres decisiones de diseño: los temas son una <span class="text-white">lista cerrada</span> (así nunca llega “Sueldo”), el tema secundario tiene la opción “ninguno” en lugar de quedarse vacío, y la <span class="text-white">confianza</span> permite enviar los casos dudosos a revisión humana.</p>
        ${plantilla('prompts/esquema_clasificacion.json', ESQUEMA)}
      </section>

      <section class="space-y-4">
        ${apartado('Así lo haría yo: el prompt que acompaña al esquema')}
        ${promptComentado(COMENTADO)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿cumple el esquema?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Con salidas estructuradas, la API no devuelve nada que incumpla el esquema. Pero en Claude.ai o en código sin ese parámetro, tú validas. Practica el ojo de validador.</p>
        ${decide({
          id: 'esquema',
          titulo: 'Cinco clasificaciones recibidas',
          opciones: { si: 'Cumple', no: 'No cumple' },
          casos: [
            { s: '{"id_respuesta": "R-104", "tema": "salario", "tema_secundario": "ninguno", "confianza": "alta"}', ok: 'si', por: 'Todos los campos, con valores de las listas permitidas.' },
            { s: '{"id_respuesta": "R-105", "tema": "Sueldo", "tema_secundario": "ninguno", "confianza": "alta"}', ok: 'no', por: '“Sueldo” no está en la lista de temas. Sin lista cerrada, este error rompería el conteo por tema.' },
            { s: '{"id_respuesta": "R-106", "tema": "liderazgo", "confianza": "media"}', ok: 'no', por: 'Falta tema_secundario, que es obligatorio.' },
            { s: '{"id_respuesta": "R-107", "tema": "formación", "tema_secundario": "carrera", "confianza": "baja", "nota": "dudoso"}', ok: 'no', por: 'Sobra el campo “nota”: el esquema no admite campos extra (additionalProperties: false).' },
            { s: '{"id_respuesta": "R-108", "tema": "otro", "tema_secundario": "ninguno", "confianza": "baja"}', ok: 'si', por: 'Cumple. Y por su confianza baja, tu código lo enviará a revisión humana.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Clasificación con contrato y cola de revisión humana',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Guarda el esquema', detalle: 'Crea prompts/esquema_clasificacion.json con el esquema de arriba.', espera: 'El contrato de la clasificación, en un archivo versionado junto al prompt.' },
          { t: 'Usa salidas estructuradas en el script', copiar: 'Modifica src/clasificar.py para usar las salidas estructuradas del SDK oficial de Anthropic (output_config.format con el esquema de prompts/esquema_clasificacion.json). Quita del prompt cualquier frase tipo "responde solo en JSON" y cualquier reintento por JSON mal formado: ya no hacen falta.', espera: 'El script recibe objetos con los cuatro campos garantizados.' },
          { t: 'Pide la confianza en el prompt', copiar: 'Añade a las instrucciones de prompts/clasificar_comentarios.md: "Indica la confianza de cada clasificación: alta si el tema es evidente, media si dudas entre dos, baja si el comentario es ambiguo o no encaja bien en ningún tema."', espera: 'El criterio de confianza explicado con palabras, no solo pedido.' },
          { t: 'Crea la cola de revisión', copiar: 'Haz que src/clasificar.py guarde aparte, en salidas/revision_manual.csv, las clasificaciones con confianza baja, y que muestre al final cuántas hay y qué porcentaje del total son.', espera: 'Un archivo con los casos dudosos para que los revise una persona.' },
          { t: 'Mide el efecto', copiar: 'Ejecuta src/evaluar.py sobre el conjunto de referencia y dime el acierto separado por confianza: ¿aciertan más las de confianza alta que las de baja?', espera: 'Si las de confianza alta aciertan casi siempre y los fallos se concentran en la baja, la cola de revisión está atrapando lo que debe.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'Cuando en Claude.ai necesites un resultado que vas a pegar en Excel, pide una tabla con columnas fijas y valores de una lista cerrada (“tema: solo uno de estos siete…”). Pega el resultado en Excel y filtra: ¿algún valor se sale de la lista?',
        entregable: 'resultados de IA que encajan a la primera en tus hojas, sin limpiar a mano.',
      })}

      ${versionCliente('Un sistema que dice “estos 40 comentarios los ha revisado una persona porque la IA no estaba segura” transmite control. Para un cliente de RR. HH., la cola de revisión humana no es una debilidad del producto: es la razón por la que puede confiar en él.')}

      ${piezaInsignia('La clasificación del Copiloto tiene contrato (esquema JSON), salidas estructuradas y una cola de revisión humana para los casos de baja confianza.')}

      ${repaso([
        { p: '¿Qué sustituye a “responde solo en JSON” en los modelos actuales?', r: 'Las salidas estructuradas de la API (output_config.format), que hacen que la respuesta cumpla un esquema.' },
        { p: '¿Por qué los temas van como lista cerrada (enum)?', r: 'Para que nunca llegue un valor que rompa el conteo, como “Sueldo” en lugar de “salario”.' },
        { p: '¿Para qué sirve el campo de confianza?', r: 'Para enviar los casos dudosos a revisión humana y concentrar ahí la atención.' },
      ])}

      ${fuente('referencia oficial de la API de Claude (salidas estructuradas con output_config.format y messages.parse; retirada del prefill en los modelos actuales) y guía oficial de auditoría de prompts, consultadas en noviembre de 2026.')}
    `,
  };
})();
