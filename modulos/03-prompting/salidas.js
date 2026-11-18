// Pilar 03, lección "Salidas estructuradas que se pueden verificar" (formato v2)
// Fuentes: referencia oficial de la API (structured outputs: output_config.format, messages.parse; prefill retirado) y guía de auditoría de prompts. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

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
