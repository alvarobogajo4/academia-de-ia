// Pilar 03, lección "Salidas estructuradas que se pueden verificar" (formato v3: entender, decidir, practicar, aplicar)
// Fuentes: referencia oficial de la API (structured outputs: output_config.format, messages.parse; prefill retirado) y guía de auditoría de prompts. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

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
    { id: 'prompt', donde: 'El prompt', ruta: 'prompts/clasificar_comentarios.md', quien: 'Explica el criterio de cada campo.', cuando: 'El esquema dice qué forma tiene la respuesta; el prompt, cuándo un tema es “salario” o una confianza es “baja”.' },
    { id: 'codigo', donde: 'Tu código', ruta: 'src/clasificar.py', quien: 'Lee campos con nombre, sin interpretar texto libre.', cuando: 'Y decide qué hacer con cada caso, por ejemplo enviar la confianza baja a revisión.' },
  ];

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Formato pedido frente a formato garantizado', d: 'Escribir “responde en JSON” es una petición: casi siempre se cumple, pero no siempre. Con salidas estructuradas (' + '<span class="font-mono text-[13px]">output_config.format</span>' + ') la API devuelve una respuesta que cumple el esquema. Si un programa depende de la respuesta, esa diferencia es la que evita que el cierre se rompa a medianoche.' },
    { t: 'El esquema no sustituye al criterio', d: 'El esquema garantiza la <span class="text-white">forma</span> (campos, tipos, valores permitidos). No garantiza que el tema elegido sea el correcto. El criterio se explica en el prompt y se mide con el conjunto de referencia.' },
    { t: 'Lista cerrada (enum)', d: 'Un campo con valores permitidos elimina las variantes (“Sueldo”, “salario”, “Salarios”) que rompen un conteo. Contrapartida: obliga a elegir, así que conviene una salida de escape (“otro”, “ninguno”) para lo que no encaja.' },
    { t: 'Campos extra prohibidos', d: '<span class="font-mono text-[13px]">additionalProperties: false</span> impide que lleguen campos que tu código no espera. Todo lo que el modelo quiera decir tiene que caber en el contrato.' },
    { t: 'El prefill ya no se usa', d: 'El truco de escribir el principio de la respuesta del asistente (por ejemplo, una llave “{”) devuelve error en los modelos actuales. Su sustituto es el esquema.' },
    { t: 'La confianza es una declaración, no una probabilidad', d: 'Cuando pides “confianza: alta, media o baja”, el modelo la estima con el criterio que le das. Sirve para ordenar la revisión, pero hay que comprobar con la referencia que la confianza alta acierta de verdad más que la baja.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cinco formatos de salida, frente a frente',
    cols: ['Quién lo lee', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Texto libre', celdas: ['Una persona.', 'Es una explicación, un borrador o un resumen para leer.', 'Un programa tiene que extraer datos de él: interpretar texto libre con código es frágil.'] },
      { nombre: 'Tabla en Markdown', celdas: ['Una persona, que quizá la pega en Excel.', 'Quieres comparar a simple vista o copiar a una hoja una vez.', 'Se procesa cada mes de forma automática: una columna movida rompe el proceso.'] },
      { nombre: 'JSON con salidas estructuradas', celdas: ['Un programa.', 'Tu código lee la respuesta y actúa: cuenta, filtra, envía a revisión.', 'Solo quieres leerlo tú, o la API no está disponible (Claude.ai): ahí pide una tabla con columnas fijas.'] },
      { nombre: 'Archivo (CSV o Excel) generado por código', celdas: ['Una persona o una herramienta (Power BI).', 'El resultado es grande o va a otra herramienta: Claude escribe el código que genera el archivo.', 'Son cuatro cifras para un correo: basta con texto.'] },
      { nombre: 'JSON pedido solo con palabras', celdas: ['Un programa, con riesgo.', 'Pruebas rápidas sin API, sabiendo que puede fallar.', 'Producción: usa el esquema. “Responde solo en JSON” no es un contrato.'] },
    ],
    nota: '<span class="text-white">La pregunta que decide casi todo:</span> ¿quién lee la salida, una persona o un programa? Si es un programa, el formato tiene que estar garantizado, no pedido.',
  };

  const ARBOL = {
    id: 'salidas-formato',
    titulo: '¿Qué formato de salida pido?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿La respuesta la va a leer un programa (no una persona)?', ayuda: 'Un script que cuenta temas, un pipeline, Power BI que importa el resultado.', si: 'q2', no: 'q4' },
      q2: { p: '¿Usas la API (o el SDK) y no Claude.ai?', si: 'q3', no: 'tabla-fija' },
      q3: { p: '¿Algún campo tiene que tomar solo ciertos valores (temas, categorías, sí/no)?', si: 'json-enum', no: 'json' },
      q4: { p: '¿El resultado es grande o lo va a usar otra herramienta (Excel, Power BI)?', si: 'archivo', no: 'q5' },
      q5: { p: '¿Necesitas comparar valores de un vistazo o pegarlos en una hoja?', si: 'markdown', no: 'texto' },
    },
    resultados: {
      'json-enum': { t: 'JSON con esquema y listas cerradas', porque: 'El programa recibe siempre los mismos campos y solo valores que sabe contar.', ojo: 'Añade una salida de escape (“otro”) y un campo de confianza si habrá casos dudosos: lo dudoso, a revisión humana.' },
      json: { t: 'JSON con salidas estructuradas', porque: 'Con output_config.format la respuesta cumple el esquema: tu código no tiene que adivinar nada.', ojo: 'El esquema garantiza la forma, no que el contenido sea correcto: mide con tu conjunto de referencia.' },
      'tabla-fija': { t: 'Tabla con columnas fijas y valores de una lista', porque: 'Sin API no hay esquema garantizado; una tabla con columnas fijas es lo más fácil de validar después.', ojo: 'Valida el resultado antes de usarlo (filtra en Excel: ¿algún valor fuera de la lista?).' },
      archivo: { t: 'Un archivo generado por código', porque: 'Que Claude escriba el código que genera el CSV o el Excel: exacto, repetible y sin límite de tamaño.', ojo: 'No le pidas que “escriba” 3.000 filas en la respuesta: es caro y puede cortar o equivocarse.' },
      markdown: { t: 'Tabla en Markdown', porque: 'Para leer y comparar, una tabla es lo más rápido.', ojo: 'Si acabas procesándola cada mes, pásate a JSON con esquema.' },
      texto: { t: 'Texto libre, con extensión y estructura indicadas', porque: 'Para una persona que lee: conclusiones, borradores, explicaciones.', ojo: '“Breve” no es un formato: di “tres conclusiones de dos frases”.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'El script se rompe porque la respuesta empieza con “Aquí tienes…”.', causa: 'El formato estaba pedido con palabras, no garantizado.', arreglo: 'Salidas estructuradas con un esquema; quita del prompt el “responde solo en JSON”.' },
    { sintoma: 'El conteo por tema tiene “Sueldo”, “salario” y “Salarios” por separado.', causa: 'El campo tema es texto libre.', arreglo: 'Lista cerrada (enum) con los valores permitidos y una opción “otro”.' },
    { sintoma: 'Todo sale con confianza alta, también lo que falla.', causa: 'La confianza no tiene criterio explicado, o nadie la ha medido.', arreglo: 'Define en el prompt cuándo es alta, media o baja y comprueba con la referencia que la alta acierta más.' },
    { sintoma: 'Revisar a mano la cola de dudosos lleva más que hacerlo todo a mano.', causa: 'Demasiados casos en confianza baja: temas mal definidos o criterio demasiado estricto.', arreglo: 'Revisa la lista de temas con los casos de la cola; añade ejemplos de los más frecuentes.' },
    { sintoma: 'El JSON es válido, pero las cifras del informe no cuadran.', causa: 'Confiar en que un esquema válido es un resultado correcto.', arreglo: 'El esquema valida la forma; las cifras se comprueban con código contra los datos.' },
    { sintoma: 'La respuesta tarda y a veces se corta con miles de filas.', causa: 'Le pides a la IA que escriba un archivo grande en la respuesta.', arreglo: 'Que escriba el código que genera el archivo, o procesa por lotes.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const FORMATOS = { texto: 'Texto libre', markdown: 'Tabla en Markdown', json: 'JSON con esquema', archivo: 'Archivo generado por código', persona: 'Revisión humana' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Tu script de backtesting necesita, para cada día, la señal del modelo: comprar, vender o mantener.', ok: 'json', por: 'La lee un programa y la señal solo puede tomar tres valores: JSON con un enum.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Un párrafo para la memoria del TFM explicando por qué el modelo falló en marzo de 2020.', ok: 'texto', por: 'Lo lee el tribunal: texto, con la extensión y las cifras que pidas.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Comparar de un vistazo el ratio precio/renta de cinco países para decidir cuáles destacar.', ok: 'markdown', por: 'Para leer y comparar una vez, una tabla es lo más rápido.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Las series limpias de los 27 países para cargarlas en Power BI.', ok: 'archivo', por: 'Es grande y lo usa otra herramienta: Claude escribe el script que genera el CSV.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Clasificar 400 puestos en grupos profesionales para el registro retributivo; tu código los cuenta después.', ok: 'json', por: 'Lo lee un programa y el grupo es una lista cerrada: JSON con esquema y campo de confianza.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Los 12 puestos con confianza baja de esa clasificación.', ok: 'persona', por: 'Afectan a la valoración de puestos de igual valor: los decide una persona.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Etiquetar cada incidencia de mantenimiento con tipo, urgencia y máquina para el panel semanal.', ok: 'json', por: 'Campos fijos que lee un programa: esquema con listas cerradas para tipo y urgencia.' },
  ];

  const DIAGNOSTICO = { bien: 'Está bien', cerrar: 'Debería ser lista cerrada', escape: 'Le falta una salida de escape', sobra: 'Sobra o es peligroso' };
  const CASOS_3 = [
    { s: 'Campo <span class="font-mono">departamento</span> de tipo texto libre, para contar comentarios por departamento.', ok: 'cerrar', por: 'Si se cuenta, tiene que ser una lista: si no, “Logística” y “logistica” serán dos departamentos.' },
    { s: 'Campo <span class="font-mono">tema</span> con siete valores permitidos y ninguno para lo que no encaja.', ok: 'escape', por: 'Sin “otro”, el modelo meterá a la fuerza los comentarios raros en el tema más parecido.' },
    { s: 'Campo <span class="font-mono">nombre_empleado</span> “para poder revisar después”.', ok: 'sobra', por: 'Dato personal innecesario: para revisar basta el id_respuesta.' },
    { s: 'Campo <span class="font-mono">confianza</span> con valores alta, media y baja, y su criterio explicado en el prompt.', ok: 'bien', por: 'Permite enviar lo dudoso a revisión humana.' },
    { s: 'Campo <span class="font-mono">explicacion</span> de texto libre en cada una de 3.000 clasificaciones.', ok: 'sobra', por: 'Multiplica la salida (lo más caro) y nadie leerá 3.000 explicaciones. Pídela solo para la confianza baja, o nunca.' },
    { s: '<span class="font-mono">additionalProperties: false</span> en el objeto de cada clasificación.', ok: 'bien', por: 'Impide campos inesperados: el contrato es exactamente el que tu código sabe leer.' },
  ];

  const RETO_SOLUCION = `{
  "type": "object",
  "properties": {
    "incidencias": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id_incidencia": { "type": "string" },
          "tipo": { "type": "string", "enum": ["eléctrica", "mecánica", "hidráulica", "software", "otro"] },
          "urgencia": { "type": "string", "enum": ["parada de línea", "degradación", "preventiva"] },
          "maquina": { "type": "string" },
          "confianza": { "type": "string", "enum": ["alta", "media", "baja"] }
        },
        "required": ["id_incidencia", "tipo", "urgencia", "maquina", "confianza"],
        "additionalProperties": false
      }
    }
  },
  "required": ["incidencias"],
  "additionalProperties": false
}`;

  // ---------- Etapa 4 · Aplicar ----------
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

  const AMBITOS = {
    intro: 'El contrato de salida cambia de campos según el ámbito, pero las tres decisiones son las mismas: quién lo lee, qué valores son válidos y qué va a una persona.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Señales diarias de un modelo sobre el SPY para el backtesting del TFM.', cambia: 'La señal es una lista cerrada (comprar, vender, mantener) y la fecha un campo obligatorio con formato fijo. Si el modelo de lenguaje resume noticias para generar una característica, su salida también va con esquema.', riesgo: 'Un valor inesperado (“compra moderada”) que el código interpreta mal se convierte en una operación falsa en el backtest. Lista cerrada y validación antes de calcular.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Extraer de notas metodológicas de Eurostat qué series cambiaron de base o de definición.', cambia: 'Campos: código de tabla, país, año del cambio y tipo de cambio (lista cerrada). La confianza baja va a revisión porque un cambio metodológico no detectado falsea la serie.', riesgo: 'El esquema válido da sensación de exactitud: comprueba una muestra contra el documento original.' },
      { ambito: 'Brecha salarial', caso: 'Clasificar puestos en grupos profesionales para el registro retributivo.', cambia: 'El grupo es una lista cerrada que coincide con el sistema de clasificación de la empresa, con confianza y revisión humana obligatoria para lo dudoso.', riesgo: 'La clasificación afecta a la comparación de puestos de igual valor: la IA propone, una persona decide y queda registrado.' },
    ],
  };

  window.LECCIONES['prompting/salidas'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "salidas-estructuradas"
    html: () => `
      ${encargo({
        cita: 'El script se rompió a mitad del cierre: Claude había contestado “Aquí tienes la clasificación:” antes del JSON, y un tema venía como “Sueldo” en vez de “salario”.',
        quien: 'El primer fallo de producción de casi todos los proyectos con IA.',
        texto: 'Cuando la respuesta de la IA la lee un programa y no una persona, el formato no puede ser una petición amable: tiene que ser un contrato. Las salidas estructuradas de la API hacen que la respuesta cumpla un esquema JSON: campos fijos, valores permitidos y nada más. Y con un campo de confianza, lo dudoso va a una persona.',
      })}

      ${etapa(1, 'Entender', 'Qué es un contrato de salida, qué garantiza y qué no.')}

      <section class="space-y-4">
        ${apartado('Un contrato entre la IA y tu código')}
        ${dondeVa(LUGARES, ['esquema', 'api'], `<span class="text-white">Lo que ya no se hace:</span> escribir “responde SOLO con JSON válido”, rellenar el principio de la respuesta del asistente (en los modelos actuales devuelve error) o reintentar cuando el JSON sale roto. La guía oficial los sustituye por ${codigo('output_config.format')}.`)}
      </section>

      ${esquema({
        titulo: 'una clasificación con contrato, de principio a fin',
        nodos: [
          { quien: 'Datos', t: 'Comentarios', d: 'Exportación de People Connect, sin nombres.' },
          { quien: 'Tú', t: 'Prompt + esquema', d: 'El criterio en el prompt; la forma en el esquema.' },
          { quien: 'Claude', t: 'Clasifica', d: 'Respuesta que cumple el esquema.' },
          { quien: 'Código', t: 'Lee y cuenta', d: 'Campos con nombre, valores conocidos.' },
          { quien: 'Tú', t: 'Revisa lo dudoso', d: 'La confianza baja va a una cola.' },
        ],
        nota: 'El esquema protege la frontera entre la IA y el código. Lo que el esquema no puede garantizar (que el tema sea el correcto) lo cubren el conjunto de referencia y la revisión humana.',
      })}

      <section class="space-y-4">
        ${apartado('El esquema de la clasificación')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Fíjate en tres decisiones de diseño: los temas son una <span class="text-white">lista cerrada</span> (así nunca llega “Sueldo”), el tema secundario tiene la opción “ninguno” en lugar de quedarse vacío, y la <span class="text-white">confianza</span> permite enviar los casos dudosos a revisión humana.</p>
        ${plantilla('prompts/esquema_clasificacion.json', ESQUEMA)}
      </section>

      ${aFondo('Qué garantiza un esquema y qué no', A_FONDO)}

      ${etapa(2, 'Decidir', 'Qué formato pedir según quién lea la salida, y cuándo añadir listas cerradas, confianza y revisión humana.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un formato de salida mal elegido', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Primero con ojo de validador; después eligiendo formato en otros proyectos y diagnosticando un esquema mal diseñado.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Cumple el esquema?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Con salidas estructuradas, la API no devuelve nada que incumpla el esquema. Pero en Claude.ai o en código sin ese parámetro, tú validas. Practica el ojo de validador.</p>
        ${decide({
          id: 'salidas-1',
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

      <section class="space-y-4">
        ${apartado('Nivel 2 · ¿Qué formato pedirías?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Siete salidas de cuatro proyectos distintos. Si dudas, recorre el árbol de decisión.</p>
        ${decide({ id: 'salidas-2', titulo: 'Siete salidas de cuatro proyectos', opciones: FORMATOS, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica un esquema mal diseñado')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero ha diseñado el esquema para clasificar los comentarios de la encuesta de clima. Revisa cada decisión.</p>
        ${decide({ id: 'salidas-3', titulo: 'Seis decisiones de un esquema', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña el esquema de las incidencias de mantenimiento',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Cada semana llegan unas 300 incidencias de mantenimiento en texto libre. Un script tiene que contarlas por tipo, urgencia y máquina para el panel de operaciones, y las dudosas deben ir a revisión. Escribe el esquema JSON y decide qué campos son listas cerradas.',
        pistas: [
          '¿Qué campos cuenta el panel? Esos necesitan valores permitidos.',
          '¿Qué pasa con una incidencia que no encaja en ningún tipo?',
          '¿La máquina debería ser lista cerrada? Depende de si tienes un inventario fiable.',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Tipo y urgencia son listas cerradas porque el panel las cuenta; “otro” es la salida de escape.',
          'La máquina queda como texto porque el inventario cambia; si tienes la lista de máquinas, pásala a enum.',
          'Sin campo de explicación: multiplicaría la salida y nadie la leería. La confianza basta para decidir qué revisa una persona.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'El contrato en tu Copiloto: esquema versionado, salidas estructuradas y cola de revisión humana.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: el prompt que acompaña al esquema')}
        ${promptComentado(COMENTADO)}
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

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('salidas-estructuradas', 'Qué formato de salida pedir', 'Los cinco formatos comparados, las preguntas para elegir y los síntomas de un formato mal elegido.')}

      ${versionCliente('Un sistema que dice “estos 40 comentarios los ha revisado una persona porque la IA no estaba segura” transmite control. Para un cliente de RR. HH., la cola de revisión humana no es una debilidad del producto: es la razón por la que puede confiar en él.')}

      ${piezaInsignia('La clasificación del Copiloto tiene contrato (esquema JSON), salidas estructuradas y una cola de revisión humana para los casos de baja confianza.')}

      ${repaso([
        { p: '¿Qué sustituye a “responde solo en JSON” en los modelos actuales?', r: 'Las salidas estructuradas de la API (output_config.format), que hacen que la respuesta cumpla un esquema.' },
        { p: '¿Por qué los temas van como lista cerrada (enum)?', r: 'Para que nunca llegue un valor que rompa el conteo, como “Sueldo” en lugar de “salario”.' },
        { p: '¿Para qué sirve el campo de confianza?', r: 'Para enviar los casos dudosos a revisión humana y concentrar ahí la atención.' },
        { p: '¿Cuál es la pregunta que decide el formato de salida?', r: 'Quién lo lee: si es una persona, texto o tabla; si es un programa, JSON con esquema garantizado.' },
        { p: 'El JSON cumple el esquema. ¿Está bien el resultado?', r: 'No necesariamente: el esquema garantiza la forma, no que el contenido sea correcto. Eso se mide con la referencia y se comprueba con código.' },
        { p: 'Necesitas 3.000 filas en un CSV para Power BI. ¿Se las pides a Claude en la respuesta?', r: 'No: que escriba el código que genera el archivo. Es exacto, repetible y mucho más barato.' },
      ])}

      ${fuente('referencia oficial de la API de Claude (salidas estructuradas con output_config.format y messages.parse; retirada del prefill en los modelos actuales) y guía oficial de auditoría de prompts, consultadas en noviembre de 2026.')}
    `,
  };
})();
