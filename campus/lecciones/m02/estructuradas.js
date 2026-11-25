// Lección 02.6 · Salidas estructuradas (formato v5: solo datos)
window.LECCIONES_V5['02-04'] = {
  id: '02-04', modulo: '02', orden: 6,
  titulo: 'Salidas estructuradas',
  subtitulo: 'Tablas, CSV y JSON con forma fija, para reutilizar el resultado sin retocarlo',
  minutos: 15, minPractica: 25, dominios: ['D3', 'D5'],
  aprender: [
    ['Elegir el formato según el destino', 'Lectura, Excel o Power BI, un script u otro prompt.'],
    ['Definir un contrato de campos', 'Nombre, tipo, valores permitidos y qué hacer si falta un dato.'],
    ['Validar la salida', 'Comprobar recuentos y valores antes de usar el resultado.'],
  ],
  idea: {
    texto: [
      'Cuando el resultado va a alimentar otro paso (un Excel, un panel de Power BI, un script u otra petición), su forma importa tanto como su contenido. Una columna con otro nombre o un valor inventado rompe el paso siguiente.',
      'La solución es tratar la salida como un contrato: qué campos, de qué tipo, con qué valores permitidos y qué hacer cuando falta un dato. La guía de Anthropic insiste en decir lo que quieres (no lo que no quieres) y en pedir el formato de forma explícita. En aplicaciones, la API ofrece además salidas estructuradas que garantizan que la respuesta cumple un esquema (módulo 07).',
    ],
    visual: { tipo: 'tabla', titulo: 'Formato según el destino', cab: ['Destino', 'Formato', 'Por qué'], filas: [
      ['Lo va a leer una persona', 'Tabla en el chat o documento', 'Se lee y se revisa fácil'],
      ['Excel o Power BI', 'CSV con cabecera fija', 'Se importa sin retocar columnas'],
      ['Un script o una automatización', 'JSON con esquema', 'Tipos y valores cerrados, se valida con código'],
      ['Otra petición a Claude', 'Texto entre etiquetas', 'Se extrae y se reutiliza sin confusión'],
      ['Entregable final', 'Archivo (Excel, Word)', 'Con el formato listo para compartir'],
    ] },
  },
  pasos: [
    ['Decide el destino', '¿Quién o qué va a usar el resultado? Eso elige el formato.'],
    ['Define los campos', 'Para cada uno: nombre exacto, tipo (número, fecha, texto) y, si es una categoría, la lista cerrada de valores.'],
    ['Di qué hacer si falta un dato', 'Vacío o «no consta», nunca deducido. Es la regla que más errores evita con datos de personas.'],
    ['Enseña una fila de ejemplo', 'Un ejemplo con la forma exacta vale más que la descripción.'],
    ['Pide solo el formato', '«Devuelve solo el CSV, sin texto antes ni después». Así se puede copiar o procesar directamente.'],
    ['Valida antes de usar', 'Cuenta filas, revisa que las categorías estén dentro de la lista y comprueba un total a mano.'],
  ],
  regla: 'si el resultado lo va a leer una máquina, define los campos como un <strong>contrato</strong>: nombre, tipo, valores permitidos y qué hacer si falta un dato.',
  antesDespues: [
    ['Sácame en una tabla los datos de estos CV.',
     'De cada CV adjunto (anonimizado), extrae una fila. Devuelve solo un CSV con esta cabecera, sin texto antes ni después:\ncandidato_id,anios_experiencia,nivel_ingles,sql,power_bi\n- anios_experiencia: número entero; si no consta, vacío.\n- nivel_ingles: A2, B1, B2, C1, C2 o «no consta».\n- sql y power_bi: si o no.\nNo deduzcas nada que no esté escrito en el CV.',
     'Contrato de campos y qué hacer si falta'],
    ['Resume los comentarios de la encuesta de clima.',
     'Clasifica cada comentario abierto (anonimizado) y devuelve solo este JSON:\n{"comentarios": [{"id": "C001", "tema": "carga | liderazgo | formación | salario | otro", "tono": "positivo | neutro | negativo", "cita": "frase literal de máximo 15 palabras"}]}\nUsa solo esos valores para tema y tono.',
     'Valores cerrados: se pueden contar sin retocar'],
  ],
  decision: { filas: [
    ['Añade texto antes o después del formato', '«Devuelve solo el [CSV/JSON], sin introducción ni comentarios».'],
    ['Se inventa categorías fuera de la lista', 'Lista cerrada con una opción «otro».'],
    ['Rellena datos que no constan', 'Indica el valor para lo que falta: vacío o «no consta».'],
    ['Las columnas cambian de una vez a otra', 'Fija la cabecera en un proyecto o en una skill.'],
    ['Hay muchas filas y se corta', 'Divide por lotes o pide un archivo en lugar de texto.'],
    ['Lo necesitas en una aplicación, sin fallos', 'Salidas estructuradas de la API, con esquema y validación (módulo 07).'],
  ] },
  alarma: 'extraer datos de candidatos o empleados para decidir sobre ellos es un uso de alto riesgo según el AI Act: Claude prepara la información, pero la valoración y la decisión son de una persona, y conviene que quede documentado.',
  errores: [
    ['Pedir «en una tabla» sin decir las columnas.', 'Cabecera exacta y tipo de cada campo.'],
    ['Categorías de texto libre.', 'Lista cerrada de valores, con «otro».'],
    ['No decir qué hacer si falta un dato.', 'Vacío o «no consta», nunca deducido.'],
    ['Fiarse del recuento que da Claude.', 'Cuenta tú las filas o hazlo con código.'],
    ['Pegar en Excel sin revisar.', 'Valida categorías y un total antes de usarlo.'],
  ],
  practica: [
    ['Diseña un contrato de campos', 'Elige una extracción que repites (de CV, encuestas, correos) y escribe su cabecera, tipos, valores y regla para datos que faltan.', 10],
    ['Clasifica con valores cerrados', 'Pide una clasificación de comentarios o tickets con una lista cerrada de temas y cuenta cuántos caen en «otro».', 10],
    ['Valida una salida', 'Comprueba con la plantilla de validación una salida real antes de usarla.', 5],
  ],
  esencial: {
    resumen: [
      'El destino elige el formato: tabla para leer, CSV para Excel, JSON para código, etiquetas para otro prompt.',
      'Contrato de campos: nombre, tipo, valores permitidos y qué hacer si falta.',
      'Pide solo el formato, sin introducción, y valida antes de usar.',
      'En aplicaciones, salidas estructuradas de la API con esquema.',
    ],
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Contrato de campos (CSV)', uso: 'Extracciones que irán a Excel o Power BI.',
        texto: 'De [cada documento / cada fila], extrae una fila.\nDevuelve solo un CSV con esta cabecera, sin texto antes ni después:\n[campo1],[campo2],[campo3]\n- [campo1]: [tipo]; si no consta, [vacío / «no consta»].\n- [campo2]: uno de [valor A, valor B, valor C, otro].\n- [campo3]: [formato, p. ej. fecha AAAA-MM-DD].\nNo deduzcas nada que no esté escrito.' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Salida JSON con valores cerrados', uso: 'Clasificaciones que se contarán o procesarán con código.',
        texto: 'Clasifica cada [elemento] y devuelve solo este JSON:\n{"[elementos]": [{"id": "[id]", "[categoria]": "[valor1 | valor2 | otro]", "[campo]": "[descripción]"}]}\nUsa solo los valores indicados. Si un elemento no encaja, usa «otro».' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Validar una salida', uso: 'Después de recibir una tabla o un JSON, antes de usarlo.',
        texto: 'Comprueba tu salida anterior:\n1. ¿Cuántos [elementos] había en el material y cuántas filas has devuelto?\n2. ¿Algún valor está fuera de las listas permitidas?\n3. ¿Algún dato lo has deducido en lugar de leerlo? Márcalo.\nDevuelve solo la lista de problemas encontrados.' },
    ],
  },
  repaso: [
    ['Vas a importar el resultado en Power BI. ¿Qué formato pides y qué no puede faltar?', 'CSV con cabecera fija; tipos de cada campo, valores cerrados en las categorías y qué hacer si falta un dato.'],
    ['¿Por qué es peligroso no decir qué hacer cuando falta un dato?', 'Porque Claude tiende a completarlo con algo plausible, y el error pasa desapercibido al estar bien formateado.'],
    ['¿Cuándo usarías las salidas estructuradas de la API en vez de pedirlo en el chat?', 'Cuando la salida la consume una aplicación y no puede fallar: la API garantiza que cumple el esquema.'],
  ],
  masAlla: [
    ['Salidas estructuradas en la API', 'En la API de Claude se puede indicar un esquema JSON y la respuesta se ajusta a él. Para un prototipo en el chat basta un buen contrato de campos; para una aplicación en producción, usa la función de la API y valida igualmente con código.'],
    ['Etiquetas como contenedor', 'Si el resultado va a otro prompt o lo vas a extraer, pide que lo ponga dentro de una etiqueta (por ejemplo, &lt;tabla&gt;…&lt;/tabla&gt;). La guía de Anthropic lo recomienda como indicador de formato.'],
  ],
  glosario: [
    ['CSV', 'Texto con valores separados por comas y una primera fila de cabecera; se abre directamente en Excel.'],
    ['JSON', 'Formato de datos con campos y valores entre llaves; lo leen los programas.'],
    ['Contrato de campos', 'Definición de la salida: nombres, tipos, valores permitidos y regla para los datos que faltan.'],
    ['Valores cerrados', 'Lista fija de opciones para un campo de categoría.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
  ],
};
