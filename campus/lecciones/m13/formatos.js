// Tema 13.2 · Formatos de datos: texto, Markdown, CSV, JSON y YAML — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Casos: RR. HH. (exportación del sistema de RR. HH. que llega mal a Excel), finanzas (extractos y gastos), educación (notas) y mercados.
// Fuentes verificadas el 2026-12-09:
// - RFC 8259 (JSON): un valor es objeto, lista (array), número, texto (string) o los literales true, false y null (en minúsculas); el
//   texto JSON que se intercambia entre sistemas debe ir en UTF-8 y sin marca BOM; los nombres de un objeto «deberían» ser únicos;
//   la gramática solo admite comas entre elementos (sin coma final); no define comentarios.
// - RFC 4180 (CSV): documento «informativo», no un estándar de Internet; un registro por línea, campos separados por comas, cabecera
//   opcional, los campos con comas, comillas o saltos de línea van entre comillas dobles y la comilla doble se escapa duplicándola;
//   tipo MIME text/csv; reconoce que programas como Excel no siempre lo siguen.
// - YAML 1.2.2 (yaml.org/spec): sangría solo con espacios (los tabuladores no se permiten), comentarios con #, pares «clave: valor»
//   y listas con «- ».
// - Claude Code Docs · Skills: SKILL.md empieza con un bloque YAML entre dos líneas «---» (la primera línea del archivo) con campos como
//   name y description, seguido de las instrucciones en Markdown.
// - CommonMark 0.31.2: títulos con # (1 a 6) y listas con -, + o *. Las tablas no están en el núcleo de CommonMark: son una extensión
//   de GitHub Flavored Markdown (GFM spec).
// - Microsoft Support · Importar o exportar archivos TXT o CSV: el separador de lista al guardar CSV sale de la configuración regional de
//   Windows (coma por defecto; con coma decimal, Excel usa punto y coma); abrir un .csv no pasa por el asistente y usa los formatos
//   predeterminados; para conservar ceros a la izquierda se importa con el asistente y la columna como texto.
// - Anthropic · Salidas estructuradas (platform.claude.com): output_config.format con type json_schema obliga a que la respuesta sea JSON
//   válido para el esquema; también «strict tool use»; esquema con additionalProperties: false en los objetos; sin esquemas recursivos,
//   sin oneOf (usar anyOf) y sin minimum/maximum/minLength/maxLength (los asistentes de los SDK los pasan a la descripción y validan
//   después en tu código). El primer uso de un esquema añade algo de latencia.
window.LECCIONES_V5['13-02'] = {
  id: '13-02', modulo: '13', orden: 2, formato: 7,
  titulo: 'Formatos de datos: texto, Markdown, CSV, JSON y YAML',
  subtitulo: 'Cómo se guarda la información para que la lea una persona o una máquina: cuándo elegir cada formato, qué se rompe por el camino y cómo pedirle a Claude un JSON que puedas comprobar',
  minutos: 42, minPractica: 40, dominios: ['D1', 'D4'],
  aprender: [
    ['Reconocer cada formato', 'Qué es texto plano, Markdown, CSV, JSON y YAML, quién lo lee (persona o máquina) y cómo se ve uno de cada tipo.'],
    ['Usarlos y arreglar lo que se rompe', 'Tildes rotas, separadores, decimales con coma, ceros que desaparecen y cómo leer un JSON sin miedo.'],
    ['Elegir con criterio', 'Formato según el destino, contrato de datos con esquema y null, JSON validable que pides a Claude y riesgos de datos personales y fórmulas en CSV.'],
  ],

  apertura: {
    encargo: [
      'Tu equipo de People Analytics recibe cada mes la exportación de plantilla del <strong>sistema de RR. HH.</strong> en un archivo .csv. Al abrirla en Excel, todo aparece en una sola columna, los nombres con tilde salen como «JosÃ©», los códigos de empleado que empiezan por 0 pierden el cero y el salario 1.234,50 se convierte en otra cosa. Nadie sabe si el archivo está mal o si lo está abriendo mal Excel.',
      'A la vez, tu responsable quiere que un informe con las cifras de rotación por departamento viaje a un flujo automático de Power Automate, que lo lee y avisa por Teams. «Pásalo a JSON», te dicen, y esperan que sepas qué es, cómo se comprueba y por qué no vale cualquier texto que escriba Claude. Te toca arreglar lo primero y diseñar lo segundo.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'El informe de rotación tiene que llegar a un flujo automático que lo lea. ¿Qué formato pides?',
        o: [
          ['Un texto bien redactado en un párrafo, que se entiende mejor', false, 'Un flujo no «entiende»: necesita campos con nombre y tipo. Sesión 3.'],
          ['Un JSON con un esquema acordado, con null para lo que falta y comprobado antes de usarlo', true, 'La máquina lee campos con nombre; el esquema fija la forma y la comprobación evita que entre algo roto. Sesiones 2 y 3.'],
          ['Una tabla en Markdown, que queda muy bonita', false, 'Markdown está pensado para que lo lea una persona: un flujo no lo trocea de forma fiable. Sesión 1.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 11,
      titulo: 'Un formato es el idioma en el que se guarda un dato',
      pregunta: '¿Qué es un formato de datos y por qué importa quién lo va a leer?',
      problema: 'Ante el archivo que llega mal a Excel y el informe que debe leer un flujo, necesitas entender qué es un formato y cuál es de personas y cuál de máquinas.',
      idea: [
        'Piensa en la carta que le escribes a un amigo y en un formulario de la administración. La carta se entiende, pero no se puede rellenar sola; el formulario tiene casillas fijas y cualquiera las encuentra. Un <strong>formato de datos</strong> (en inglés, <strong>data format</strong>) es la forma acordada en la que se escribe la información en un archivo: qué va primero, qué separa un dato de otro y qué reglas hay. Todo se reduce a una pregunta: <strong>¿lo va a leer una persona o una máquina?</strong>',
        'Los cinco de este tema, de los más libres a los más estrictos. El <strong>texto plano</strong> (.txt) es solo letras, sin formato. <strong>Markdown</strong> (.md) es texto con marcas sencillas (# para un título, - para una lista) que usa Claude para dar formato a sus respuestas. <strong>CSV</strong> es una tabla guardada como texto, con una fila por línea. <strong>JSON</strong> guarda datos con nombre y orden anidado, y es el favorito de las máquinas. <strong>YAML</strong> es una variante más ligera, pensada para configuraciones que también lee una persona.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, items: [
        ['Texto plano · .txt', 'Letras sin más. Para una persona o para pegar en Claude.'],
        ['Markdown · .md', 'Texto con marcas. Para que lo lea una persona con buen aspecto.'],
        ['CSV · .csv', 'Tabla de filas y columnas. Para Excel, Power BI y bases de datos.'],
        ['JSON y YAML', 'Datos con nombre. Para máquinas, APIs, flujos y configuraciones.'],
      ] },
      porDentro: [
        'Debajo de todos ellos hay lo mismo: un archivo de <strong>texto</strong>, que el ordenador guarda como números con una tabla de equivalencias. Esa tabla se llama <strong>codificación</strong> (<strong>encoding</strong>). La habitual hoy es <strong>UTF-8</strong>, que sabe escribir tildes, la ñ, el euro y emojis. Si un programa abre un archivo en UTF-8 creyendo que usa otra tabla, lee mal los caracteres especiales: ahí nace el «JosÃ©» en lugar de «José». El archivo no está roto; lo están leyendo con la tabla equivocada. El estándar de JSON exige UTF-8 cuando se intercambia entre sistemas (RFC 8259).',
        'Que un formato sea «de máquina» no significa que sea ilegible: un JSON o un YAML bien escritos se leen. Significa que tienen <strong>reglas estrictas</strong>: una coma de más y el programa se niega a leerlo. Una persona perdona una errata; una máquina no.',
      ],
      dilo: {
        termino: 'Formato de datos', en: 'data format',
        define: 'Forma acordada de escribir información en un archivo (estructura, separadores y reglas) para que otra persona o programa la lea sin ambigüedad.',
        equipo: 'Antes de pasar un archivo, decidimos quién lo lee: si es una persona, lo hacemos legible; si es una máquina, lo hacemos estricto.',
        tecnico: 'Serialización de datos en texto con una gramática definida; la codificación (UTF-8) es independiente del formato y de ella dependen los caracteres no ASCII.',
        direccion: 'Cada dato viaja en el formato que su destino puede leer sin errores ni interpretaciones.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Quién va a leer principalmente cada archivo?',
          cajas: ['Una persona', 'Una máquina'],
          items: [
            ['Una nota de resumen que Claude te escribe para pegar en un correo', 0, 'Texto o Markdown: se lee con los ojos.'],
            ['El resultado que tiene que recibir un flujo de Power Automate para decidir una rama', 1, 'Campos con nombre y tipo: JSON.'],
            ['Una tabla de notas que cargarás en Power BI', 1, 'CSV: filas y columnas con reglas fijas.'],
            ['Una guía de uso con títulos y listas para el equipo', 0, 'Markdown: legible y con estructura sencilla.'],
          ] },
      ],
      llevate: 'Un formato es el idioma acordado de un archivo. Primero pregunta quién lo lee: una persona (texto, Markdown) o una máquina (CSV, JSON, YAML). Y las tildes rotas son un problema de codificación, no del dato.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 13,
      recuerda: { h: 'fuente',
        p: 'Quieres que Claude te ayude con un CSV real. Según 01.1, ¿qué le das: una descripción del archivo o el archivo (o una muestra)?',
        r: 'El archivo o una muestra con datos ficticios: lo que no ve, lo supone, y con los CSV el problema suele estar en los detalles (separador, decimales, codificación).' },
      titulo: 'Leer y arreglar un CSV, un JSON y un YAML',
      pregunta: '¿Qué aspecto tiene cada formato y qué se rompe al pasar de uno a otro?',
      problema: 'Tienes el CSV que llega mal a Excel. Primero hay que ver cómo es por dentro y entender cada fallo; después, cómo se escribe lo mismo en JSON.',
      idea: [
        'Un <strong>CSV</strong> (<strong>comma-separated values</strong>, valores separados por comas) es una línea por fila, y dentro de cada línea los campos van separados por un <strong>separador</strong>. La primera línea suele ser la <strong>cabecera</strong> (los nombres de las columnas). Aquí está el origen de tus tres problemas: el separador depende de la configuración regional. En España, Excel usa la coma como decimal (1.234,50), así que su separador de lista es el <strong>punto y coma</strong>; si el archivo trae comas y Excel espera punto y coma, lo ve todo como una sola columna. Las tildes rotas son la codificación de la sesión anterior, y los ceros que desaparecen (007421 que pasa a 7421) los borra Excel porque cree que es un número.',
        'Un <strong>JSON</strong> (<strong>JavaScript Object Notation</strong>) escribe los datos con nombre. Un <strong>objeto</strong> va entre llaves, con pares «clave»: valor. Una <strong>lista</strong> (<strong>array</strong>) va entre corchetes. Los valores pueden ser texto (entre comillas), número, verdadero o falso (true, false, en minúsculas) o null, que significa «no hay dato». Un <strong>YAML</strong> es lo mismo con menos símbolos: la <strong>sangría</strong> (los espacios al principio de la línea) marca qué cuelga de qué, y las listas empiezan por un guion. Se usa en configuraciones, y el bloque que abre cada archivo SKILL.md de una skill es YAML entre dos líneas de tres guiones.',
      ],
      visual: { tipo: 'tabla', titulo: 'El mismo dato en tres formatos', ancho: 720, cab: ['Formato', 'Ejemplo', 'Se rompe si…'], filas: [
        ['CSV', 'codigo;nombre;salario\n007421;José Pérez;1234,50', 'Cambia el separador, la codificación o Excel interpreta 007421 como número'],
        ['JSON', '{"codigo": "007421", "nombre": "José Pérez", "salario": 1234.5, "baja": null}', 'Falta una coma o una comilla, o hay coma final'],
        ['YAML', 'codigo: "007421"\nnombre: José Pérez\nsalario: 1234.5', 'Se sangra con tabulador o con espacios desiguales'],
      ] },
      porDentro: [
        'Reglas que conviene saber. En <strong>JSON</strong> (RFC 8259) el texto va siempre con comillas dobles, no hay comentarios ni coma tras el último elemento, y el decimal es siempre un punto (1234.5), nunca coma, aunque tu Excel use coma. Por eso un código con ceros a la izquierda se guarda como <strong>texto</strong> ("007421"), no como número: un número no puede conservar ceros. En <strong>CSV</strong>, un campo que contiene el separador, comillas o un salto de línea debe ir entre comillas dobles, y una comilla dentro se escribe duplicada (RFC 4180). Ojo: ese documento es solo informativo, no un estándar, y Excel no siempre lo cumple.',
        'En <strong>YAML</strong> (especificación 1.2.2) la sangría se hace solo con espacios, nunca con tabulador, y los comentarios empiezan por #. Es el formato donde más fácil es equivocarse sin ver nada: un espacio de más cambia el significado. Por eso, para datos que pasan de un sistema a otro, JSON es más seguro, y YAML se deja para cosas que una persona edita a mano, como la cabecera de una skill.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Arreglar la exportación del sistema de RR. HH. que llega mal a Excel',
        situacion: 'Archivo ficticio con codificación UTF-8, separador coma y decimales con punto, abierto en un Excel configurado en español.',
        decisiones: [
          ['¿Está mal el archivo?', 'No: es un CSV correcto en UTF-8 con coma. Lo que no coincide es lo que Excel espera en una configuración española (punto y coma, otra codificación por defecto).'],
          ['¿Cómo lo abro?', 'No con doble clic. En Excel, pestaña Datos → Obtener datos → Desde texto o CSV: elijo el origen del archivo (UTF-8) y el delimitador (coma) y veo la vista previa antes de cargar.'],
          ['¿Y los ceros del código?', 'En esa pantalla, Transformar datos y fijo la columna «codigo_empleado» como Texto, antes de cargar. Si ya se perdieron, no se recuperan del archivo abierto: se vuelve a importar desde el original.'],
          ['¿Y para que no vuelva a pasar?', 'Dejo la importación como consulta de Power Query (vuelve a ejecutarse cada mes con los mismos ajustes) y documento el separador, la codificación y los tipos de cada columna.'],
        ],
        resultado: { nombre: 'Ficha del archivo de entrada (contrato mínimo)',
          texto: 'Archivo: exportacion_plantilla_AAAAMM.csv\nCodificación: UTF-8 · Separador: coma · Decimal: punto · Cabecera: sí\nColumnas: codigo_empleado (TEXTO, 6 caracteres con ceros) · nombre (texto) · departamento (texto) · fecha_alta (AAAA-MM-DD) · salario_bruto (número, punto decimal)\nImportar con: Datos → Desde texto o CSV, origen UTF-8, columna codigo_empleado como Texto.\nComprobación: nº de filas del archivo = nº de filas cargadas; ningún código con menos de 6 caracteres.' },
        clave: 'El archivo estaba bien; faltaba decirle a Excel cómo leerlo. Se importa con tipos explícitos, no con doble clic, y se comprueba que no se ha perdido ninguna fila.' },
      dilo: {
        termino: 'Separador, codificación y tipo', en: 'delimiter, encoding and data type',
        define: 'Los tres ajustes que decide quien lee un CSV: qué carácter separa los campos, con qué tabla de caracteres se interpreta y si cada columna es texto, número o fecha.',
        equipo: 'El archivo está bien: hay que importarlo indicando separador, codificación y que el código de empleado es texto.',
        tecnico: 'Importación explícita con Power Query o pandas (sep, encoding, dtype), en lugar de dejar que el lector infiera el esquema.',
        direccion: 'Los datos no se pierden ni se alteran al pasar de un sistema a otro: la importación está documentada y es repetible.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué problema tiene cada síntoma de la exportación?',
          cajas: ['Separador', 'Codificación', 'Tipo de columna'],
          items: [
            ['Todo el contenido aparece en una sola columna de Excel', 0, 'Excel espera punto y coma y el archivo trae comas (o al revés).'],
            ['«JosÃ©» en lugar de «José»', 1, 'Se lee con otra tabla de caracteres distinta de UTF-8.'],
            ['El código 007421 aparece como 7421', 2, 'Excel lo interpretó como número: la columna debe ser texto.'],
          ] },
        { tipo: 'detectar', p: 'Este JSON lo rechaza el flujo. ¿Qué línea lo rompe?',
          lineas: ['{', '  "departamento": "Finanzas",', '  "rotacion": 0,12,', '  "baja": null', '}'],
          fallo: 2, porque: 'El decimal en JSON lleva punto, no coma: 0,12 se lee como dos valores y rompe la estructura.', arreglo: '"rotacion": 0.12,' },
      ],
      llevate: 'CSV: separador, codificación y tipos. JSON: llaves, comillas dobles, punto decimal, sin coma final y null para lo que falta. YAML: sangría con espacios. Un CSV que llega mal casi nunca está mal: se lee mal; se importa indicando cómo.',
    },
    {
      id: 's3', corto: 'Elegir', minutos: 13,
      recuerda: { h: 'verificar',
        p: 'Claude te devuelve un JSON con cifras de rotación. Según 01.5, ¿cómo lo verificas antes de enviarlo a un flujo?',
        r: 'Se valida de forma automática (que cumple el esquema) y las cifras se recalculan con código o se cuadran contra la fuente: no basta con que parezca bien.' },
      titulo: 'Elegir el formato por su destino y pedirle a Claude un JSON que se pueda comprobar',
      pregunta: '¿Cómo se elige formato y cómo se consigue que una salida de Claude la pueda leer una máquina sin sorpresas?',
      problema: 'Queda diseñar el segundo encargo: el informe de rotación para el flujo de Power Automate. Hay que decidir el formato, fijar un contrato con el flujo y pedir a Claude un JSON que se compruebe antes de usarse.',
      idea: [
        'La regla es elegir por el <strong>destino</strong>, no por costumbre. Una persona que lee: Markdown o texto. Una tabla que se abre en Excel o Power BI: CSV (o Excel). Un programa, un flujo o una API que consume datos con campos con nombre: <strong>JSON</strong>. Una configuración que una persona edita a mano: YAML. Y cuando dudas entre dos, piensa en quién se queja si falla: si es una máquina, elige el formato más estricto.',
        'Para que dos sistemas se entiendan hace falta un <strong>contrato de datos</strong> (<strong>data contract</strong>): un acuerdo por escrito de qué campos viajan, de qué tipo, cuáles son obligatorios y <strong>qué se escribe cuando falta un dato</strong>. Esa descripción formal se llama <strong>esquema</strong> (<strong>schema</strong>). Con un esquema, «lo que falta» deja de ser un hueco que cada uno interpreta: se escribe <strong>null</strong>, nunca un valor inventado ni un cero.',
      ],
      porDentro: [
        'Cómo se pide a Claude. Hay dos niveles. El primero es el <strong>prompt</strong>: le das el esquema (con un ejemplo), le dices que responda SOLO con el JSON, null para lo que falte y sin texto alrededor. Funciona bien, pero no es una garantía. El segundo son las <strong>salidas estructuradas</strong> (<strong>structured outputs</strong>) de la API de Claude: indicas un esquema JSON y la respuesta tiene que ajustarse a él. Aun así, hay límites: no admite esquemas recursivos ni oneOf, y las restricciones numéricas o de longitud (mínimos, máximos) las comprueba tu código, no el modelo (documentación de Anthropic).',
        'Y siempre se <strong>valida</strong> en el lado que recibe. Que el JSON tenga la forma correcta no significa que las cifras sean correctas: un esquema comprueba que «rotacion» es un número, no que sea el número verdadero. Por eso hay dos comprobaciones: la <strong>formal</strong> (esquema, automática, en el flujo) y la de <strong>contenido</strong> (recalcular una muestra con otro método, como en 01.5). Y dos riesgos del archivo en sí: un CSV con una celda que empieza por =, +, - o @ puede ejecutarse como una fórmula al abrirlo en Excel (<strong>CSV injection</strong>, inyección de fórmulas), y cualquier archivo con datos personales (nombres, salarios, bajas) lo es de verdad: se comparte solo lo necesario y por el canal aprobado.',
      ],
      recorrido: {
        titulo: 'El informe de rotación para el flujo, de principio a fin',
        situacion: 'Empresa ficticia. Datos inventados: 3 departamentos, sin personas reales. Claude como asistente en el chat de la empresa y el flujo de Power Automate como destino.',
        pasos: [
          ['Tú', 'El contrato de datos (esquema acordado con quien monta el flujo)',
            'Esquema «rotacion_v1»:\n{\n  "periodo": "AAAA-MM",\n  "departamentos": [\n    {\n      "nombre": "texto",\n      "plantilla_media": número | null,\n      "bajas": número entero | null,\n      "rotacion_pct": número con punto decimal | null,\n      "nota": "texto breve" | null\n    }\n  ]\n}\nReglas: todos los campos obligatorios; lo que falte o no se pueda calcular, null (nunca 0 ni un valor estimado); porcentaje con punto decimal; sin datos personales.',
            'Qué campos, de qué tipo y qué se escribe cuando falta: sin esto cada sistema interpreta a su manera.'],
          ['Tú', 'El prompt a Claude (completo)',
            'Eres analista de People Analytics.\n\nCONTEXTO: te adjunto una tabla ficticia con bajas y plantilla media por departamento del mes. El resultado lo lee un flujo automático, no una persona.\n\nTAREA: calcula la rotación mensual de cada departamento (bajas / plantilla media × 100, con un decimal) y devuélvela con el esquema «rotacion_v1» que sigue.\n\nESQUEMA: [pega aquí el esquema de arriba]\n\nFORMATO: responde SOLO con el JSON, sin texto antes ni después, sin bloque de código y sin comentarios. Punto decimal.\n\nLÍMITES: si falta la plantilla media o las bajas de un departamento, pon null en ese campo y explica por qué en «nota»; no estimes. No añadas campos que no estén en el esquema. No incluyas datos personales.\n\nVERIFICACIÓN: después del JSON no escribas nada; el flujo comprobará el esquema y yo recalcularé una muestra.',
            'Rol, contexto (quién lo lee), tarea, esquema, formato estricto, límites con la regla de null y cómo se verificará.'],
          ['Claude', 'Salida del modelo (datos inventados)',
            '{"periodo": "2026-11", "departamentos": [{"nombre": "Finanzas", "plantilla_media": 40, "bajas": 2, "rotacion_pct": 5.0, "nota": null}, {"nombre": "Operaciones", "plantilla_media": 120, "bajas": 9, "rotacion_pct": 7.5, "nota": null}, {"nombre": "Formación", "plantilla_media": null, "bajas": 1, "rotacion_pct": null, "nota": "Falta la plantilla media del mes"}]}',
            'Formación trae null en lugar de un número inventado: justo lo que pide el contrato.'],
          ['Código', 'Validación formal antes de usarlo (Python)',
            'import json\nfrom jsonschema import validate\n\ndatos = json.loads(respuesta)      # falla si no es JSON válido\nvalidate(datos, esquema_rotacion)   # falla si no cumple el esquema\n\nfor d in datos["departamentos"]:\n    if d["rotacion_pct"] is not None:\n        esperado = round(d["bajas"] / d["plantilla_media"] * 100, 1)\n        assert abs(esperado - d["rotacion_pct"]) < 0.05',
            'Comprueba la forma (json.loads y validate) y recalcula el contenido: dos controles distintos. En Power Automate, el paso «Analizar JSON» con el mismo esquema cumple la parte formal.'],
          ['Flujo', 'Qué hace el flujo con cada caso',
            'Si el JSON no es válido → no sigue y avisa a quien lo mantiene.\nSi rotacion_pct es null → mensaje «sin dato» al responsable, nunca un 0.\nSi rotacion_pct > 10 → aviso por Teams al responsable del departamento.\nTodo lo recibido y decidido, guardado en un registro.',
            'Cada regla es una condición simple sobre un campo con nombre y tipo, algo que el flujo solo puede hacer con un formato estricto.'],
          ['Persona', 'Lo que decide una persona',
            'Revisa la nota de Formación y pide la plantilla media a quien la tiene; revisa una muestra de 3 departamentos recalculada a mano; decide si el informe se envía a dirección.',
            'La máquina comprueba la forma; la persona, el contenido y el envío.'],
        ],
        clave: 'Se acuerda el esquema con null para lo que falta, Claude responde solo con JSON, la forma se valida automáticamente, el contenido se recalcula en una muestra y una persona decide el envío.',
      },
      dilo: {
        termino: 'Contrato de datos', en: 'data contract',
        define: 'Acuerdo escrito entre quien produce y quien consume un dato sobre sus campos, tipos, obligatoriedad y qué se escribe cuando falta, con un esquema que se puede comprobar de forma automática.',
        equipo: 'Antes de pasar el informe al flujo, acordamos los campos y que lo que falte va como null, no como un cero.',
        tecnico: 'JSON Schema versionado (rotacion_v1) con nulls explícitos y additionalProperties cerrado; validación en el consumidor y salidas estructuradas del modelo cuando están disponibles.',
        direccion: 'Si los datos cambian de forma, el sistema lo detecta antes de que una cifra equivocada llegue a nadie.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Elige el formato de cada destino. Aquí: un extracto de movimientos de mercado que debe leer un script de Python cada noche.',
          datos: [
            ['Destino', 'Script de Python que lo procesa solo, sin nadie delante'],
            ['Contenido', 'Lista de operaciones con fecha, instrumento, importe y un campo opcional de comentario'],
            ['Cambios', 'A veces falta el comentario; a veces entran campos nuevos'],
            ['Riesgo', 'Un error silencioso podría mover cifras que van a un informe'],
          ],
          o: [
            ['Un informe en Markdown con una tabla bonita', false, 'Pensado para personas: un script no lo trocea de forma fiable.'],
            ['Un JSON con esquema, null para el comentario ausente y validación al recibirlo', true, 'Campos con nombre y tipo, valores que faltan explícitos y comprobación automática antes de usar los datos.'],
            ['Un texto libre con las operaciones en frases', false, 'Imposible de validar con reglas y propenso a interpretarse mal.'],
          ],
          experto: 'Lo que lee una máquina va en un formato estricto con un contrato: campos con nombre y tipo, nulls explícitos y validación en el que recibe. Lo bonito es para las personas.' },
        { tipo: 'auditar', p: 'Un compañero deja este plan para pasar las notas de un curso al flujo que avisa a los tutores. Hay tres fallos.',
          lineas: [
            'Formato: Claude escribe un párrafo con las notas de cada alumno y el flujo lo «lee».',
            'Esquema: no hay; «ya veremos qué sale».',
            'Cuando falta la nota de un alumno, Claude pone un 0.',
            'El flujo comprueba que el JSON es válido y que la media del curso coincide con la de una muestra.',
            'El archivo con nombres y notas se envía por correo a quien lo pida.',
          ],
          fallos: [
            [0, 'Un flujo no puede leer de forma fiable un párrafo: necesita campos con nombre y tipo.', 'Pedir JSON con campos acordados (alumno_id, nota, nota_faltante).'],
            [2, 'Un 0 se confunde con una nota real y baja la media; lo que falta debe distinguirse.', 'null en la nota y una regla clara en el flujo para los null.'],
            [4, 'Notas con nombres son datos personales; enviarlos por correo a cualquiera es un riesgo.', 'Usar un identificador en lugar del nombre cuando sea posible y compartir por el canal aprobado solo con quien lo necesita.'],
          ] },
      ],
      llevate: 'Se elige el formato por su destino. Un contrato de datos fija campos, tipos y null para lo que falta. A Claude se le pide solo el JSON con su esquema; se valida la forma y se recalcula el contenido. Y se cuidan los datos personales y las fórmulas en CSV.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de un plan de exportación y una petición a Claude que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. Un archivo CSV de bajas con una columna de motivos que llevan comas y saltos de línea («Cambio de ciudad, por familia») se carga mal: las filas se parten.',
        datos: [
          ['Síntoma', 'Algunas filas tienen más columnas que la cabecera'],
          ['Archivo', 'Separador coma; el motivo es texto libre con comas'],
          ['Origen', 'Exportación del sistema de RR. HH.'],
          ['Destino', 'Power BI'],
        ],
        o: [
          ['Quitar a mano las comas de los motivos en el archivo', false, 'Se altera el dato original, no es repetible y el próximo mes se vuelve a romper.'],
          ['Comprobar que los campos con comas van entre comillas dobles y cargarlo con el separador y el entrecomillado correctos; si la exportación no las pone, pedir al origen que las ponga', true, 'Es lo que define el CSV: los campos con el separador van entre comillas. Se arregla en el origen o en la importación, no a mano cada mes.'],
          ['Pasar el archivo a Markdown', false, 'No es un formato de datos para cargar en una herramienta de análisis.'],
        ],
        experto: 'Si las filas se parten, miro primero si los campos con comas van entrecomillados. Se corrige en el origen o en la importación, con ajustes documentados, nunca editando a mano cada mes.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. Quieres compartir con un proveedor un CSV de gastos que contiene textos libres escritos por empleados.',
        datos: [
          ['Contenido', 'Concepto escrito a mano por cada empleado'],
          ['Riesgo', 'Un concepto empieza por «=» o «@»'],
          ['Destino', 'El proveedor lo abre en Excel'],
          ['Datos', 'Importes y nombres de empleado'],
        ],
        o: [
          ['Enviarlo tal cual: es solo un CSV', false, 'Una celda que empieza por = puede ejecutarse como fórmula al abrirla en Excel.'],
          ['Neutralizar los textos que empiezan por =, +, - o @ (por ejemplo, añadiendo un apóstrofo o un espacio delante), quitar el nombre si no es necesario y enviarlo por el canal aprobado', true, 'Evita la inyección de fórmulas y reduce los datos personales a lo imprescindible.'],
          ['Enviarlo en Markdown para que no haya fórmulas', false, 'No resuelve el destino (el proveedor necesita una tabla) y se pierden tipos.'],
        ],
        experto: 'Un CSV con texto escrito por terceros se trata como entrada no fiable: se neutralizan las celdas que parecen fórmulas y se envían solo los datos necesarios por el canal aprobado.' },
      { tipo: 'escenario', p: 'Escenario 3 · Educación. Una academia quiere que Claude clasifique las respuestas de un formulario y devuelva una categoría y una puntuación para cada una, para cargarlas automáticamente en su sistema.',
        datos: [
          ['Destino', 'Sistema que espera un JSON con campos fijos'],
          ['Volumen', '800 respuestas al mes'],
          ['Riesgo', 'Respuestas ilegibles o vacías'],
          ['Disponible', 'API de Claude y un equipo técnico'],
        ],
        o: [
          ['Pedirlo en el chat y copiar los resultados a mano', false, '800 al mes es un proceso, no un chat; la copia manual añade errores.'],
          ['Usar la API con un esquema (salidas estructuradas), null para respuestas ilegibles, validación al recibir y revisión de una muestra', true, 'Salida con forma garantizada por el esquema, regla para lo que falta y comprobación del contenido.'],
          ['Pedir un texto libre y que el sistema lo interprete', false, 'Dejar la interpretación a otro programa multiplica los errores.'],
        ],
        experto: 'Un volumen recurrente que entra en un sistema pide API con esquema, null explícito y validación; el chat sirve para diseñar y probar el contrato.' },
      { tipo: 'auditar', p: 'Auditoría · Plan para enviar el informe mensual de plantilla a un flujo. Hay tres fallos.',
        lineas: [
          'El informe se envía como un CSV con coma decimal (1234,5) para que quede «como en Excel».',
          'Los códigos de departamento (007, 012) se guardan como números en el JSON.',
          'El JSON se escribe a mano cada mes copiando y pegando.',
          'Se valida el esquema antes de enviar y se guarda el archivo recibido.',
          'Lo que falta se escribe como null.',
        ],
        fallos: [
          [0, 'El flujo espera un número con punto decimal; la coma decimal cambia el significado o rompe la lectura.', 'Punto decimal en JSON y CSV de máquina; la coma decimal solo para quien lo lee en Excel en español.'],
          [1, 'Un número no conserva los ceros: 007 pasa a ser 7 y deja de coincidir con el código real.', 'Guardar los códigos como texto: "007".'],
          [2, 'Escribir un JSON a mano cada mes es lento y propenso a errores de comas y comillas.', 'Generarlo con código o con Claude y el esquema, y validarlo siempre.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora esta petición a Claude para que su resultado lo lea un flujo.',
        original: 'Hazme un JSON con las bajas por departamento.',
        modelo: 'Eres analista de People Analytics. Te adjunto una tabla ficticia de bajas del mes por departamento. El resultado lo lee un flujo automático.\nTAREA: devuelve el número de bajas por departamento con el esquema «bajas_v1»: { "periodo": "AAAA-MM", "departamentos": [ { "nombre": "texto", "bajas": número entero | null, "nota": "texto" | null } ] }.\nFORMATO: SOLO el JSON, sin texto antes ni después ni bloque de código; punto decimal; sin campos extra.\nLÍMITES: si no hay dato de un departamento, null en «bajas» y explica en «nota»; no estimes; sin datos personales.\nVERIFICACIÓN: no añadas nada tras el JSON; el flujo valida el esquema y yo contrasto la suma con el total del sistema.',
        mira: [
          'Quién lo lee (una máquina) y para qué.',
          'Un esquema con tipos y campos nombrados.',
          'Formato estricto: solo el JSON, sin texto alrededor.',
          'Regla para lo que falta (null y nota) y verificación.',
        ] },
    ],
  },

  practica: [
    ['Importa un CSV con tipos explícitos', 'Con un CSV ficticio de 10 filas (con un código con ceros, un decimal con coma y una tilde), impórtalo en Excel con Datos → Desde texto o CSV, eligiendo origen, delimitador y la columna de código como Texto. Anota qué viste mal al abrirlo con doble clic.', 15],
    ['Escribe y rompe un JSON', 'Escribe a mano un JSON con tres departamentos y un valor null. Luego rómpelo de tres formas (coma final, comillas simples, coma decimal) y pega cada versión en un validador o en Python con json.loads para ver el mensaje de error.', 15],
    ['Opcional: pide a Claude un JSON con esquema y valídalo', 'Pásale 5 filas ficticias con un dato que falta, pídele solo el JSON con tu esquema y valídalo con el paso «Analizar JSON» de Power Automate o con jsonschema en Python. Comprueba que el dato ausente viene como null.', 25],
  ],
  entregable: {
    titulo: 'El contrato de datos de un informe que viaja a una máquina',
    enunciado: 'Elige un informe de cualquiera de tus ámbitos (rotación, gastos, notas, posiciones de cartera) que deba leer un flujo o un programa. Define el formato elegido y por qué, el esquema con tipos, la regla para lo que falta, el prompt completo a Claude, la validación formal y de contenido, y los riesgos (datos personales y fórmulas).',
    entrega: [
      'El formato elegido por destino y la alternativa descartada con su porqué.',
      'El esquema completo con tipos, campos obligatorios y regla de null, más un ejemplo.',
      'El prompt a Claude (rol, contexto, tarea, esquema, formato, límites y verificación).',
      'La validación formal y la de contenido, y los riesgos con su control.',
    ],
    rubrica: [
      ['Elección de formato', 'Por costumbre o por estética.', 'Según quién lo lee, con una alternativa descartada.', 'Y explica el coste de equivocarse (qué se rompe y quién lo nota).'],
      ['Contrato', 'Sin esquema; los campos se improvisan.', 'Esquema con tipos y campos obligatorios.', 'Y con null explícito para lo que falta, versión del esquema y ejemplo.'],
      ['Verificación', 'Se envía sin comprobar.', 'Valida la forma de forma automática.', 'Y recalcula una muestra del contenido y define qué hace el flujo con un error.'],
      ['Riesgos', 'No los menciona.', 'Datos personales y fórmulas en CSV identificados.', 'Con controles concretos: mínimo de datos, canal aprobado y neutralización.'],
    ],
    revisar: 'Actúa como responsable de datos que revisa un contrato de datos antes de ponerlo en marcha. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<contrato>\n[pega aquí el formato elegido, el esquema, el prompt, la validación y los riesgos]\n</contrato>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿lo pondrías en producción? ¿Con qué condición?\nNo rediseñes el contrato: señala.',
  },

  errores: [
    ['Abrir un CSV con doble clic y dar por roto el archivo cuando Excel lo lee mal.', 'Importarlo indicando origen (UTF-8), separador y tipo de cada columna.'],
    ['Guardar códigos con ceros como números (007 pasa a 7).', 'Guardarlos como texto, en el CSV importado y en el JSON.'],
    ['Pedir «un JSON» sin esquema ni regla para lo que falta.', 'Esquema con tipos, null para lo que falta y respuesta solo con el JSON.'],
    ['Fiarse de que el JSON es válido y por eso las cifras son correctas.', 'Validar la forma con el esquema y recalcular una muestra del contenido.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te llega un CSV que se ve mal en Excel', frase: 'Antes de decir que está roto: ¿qué separador, qué codificación y qué tipo tiene cada columna?', evita: '«El archivo viene mal».' },
      { cuando: 'Pides a Claude un resultado para un flujo', frase: 'Responde SOLO con el JSON del esquema; null si falta; sin texto alrededor.', evita: '«Hazme un JSON con esto».' },
      { cuando: 'Eliges formato', frase: '¿Quién lo lee: una persona o una máquina?', evita: 'Elegir por costumbre o por lo bonito que queda.' },
      { cuando: 'Compartes un archivo con datos de personas', frase: '¿Hace falta cada columna, y va por el canal aprobado?', evita: 'Enviar la exportación completa por correo.' },
    ],
    ejemplos: [
      ['Hazme un JSON con las bajas por departamento.', 'Devuelve SOLO el JSON del esquema bajas_v1; null en lo que falte y explícalo en «nota»; sin texto alrededor.', 'la salida es estricta y comprobable, y lo que falta no se inventa.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'En un JSON, ¿cómo escribes el código de departamento 007 para no perder los ceros?',
        o: [['007 sin comillas', false, 'En JSON un número con ceros a la izquierda no es válido ni conserva los ceros.'], ['"007" entre comillas, como texto', true, 'Los códigos con ceros son texto: así se conservan.'], ['7, y los ceros se añaden luego', false, 'El valor ya cambió: dejará de coincidir con el código real.']] },
      { tipo: 'detectar', p: '¿Qué línea hace que este JSON no sea válido?',
        lineas: ['{', '  "periodo": "2026-11",', '  "bajas": 9,', '  "nota": null,', '}'],
        fallo: 3, porque: 'JSON no admite coma después del último elemento (RFC 8259).', arreglo: '"nota": null' },
    ],
  },
  chuleta: {
    titulo: 'Formatos de datos: texto, Markdown, CSV, JSON y YAML',
    puntos: [
      'Primero, quién lo lee: persona (texto, Markdown) o máquina (CSV, JSON, YAML). Si lo lee una máquina, formato estricto y contrato.',
      'CSV mal en Excel = separador, codificación y tipos: se importa indicándolos. JSON: comillas dobles, punto decimal, sin coma final, null para lo que falta.',
      'A Claude: esquema, solo el JSON, null y verificación. Se valida la forma y se recalcula el contenido. Cuidado con datos personales y fórmulas en CSV.',
    ],
    plantilla: 'Contrato de datos para un JSON que lee una máquina',
  },
  entrevista: [
    ['Un cliente te pasa un CSV de plantilla y dice que «llega mal». ¿Qué haces?',
     'No asumo que esté roto. Compruebo tres cosas: separador (coma o punto y coma según la configuración regional), codificación (UTF-8 frente a la que usa el programa) y tipos (códigos con ceros como texto, fechas y decimales). Lo importo indicando esos ajustes y compruebo que el número de filas cargadas coincide con el del archivo. Después documento el contrato del archivo para que sea repetible.',
     'Diagnóstico ordenado y no culpar al dato; pensar en repetibilidad.'],
    ['¿Cuándo usarías JSON, CSV o YAML?',
     'Por destino. CSV para tablas que se abren en Excel o Power BI o se cargan en una base de datos. JSON para datos con nombre que consume un programa, un flujo o una API, sobre todo si hay estructura anidada o valores que faltan. YAML para configuraciones que una persona edita a mano. Y Markdown o texto cuando lo lee una persona. Si lo lee una máquina, el más estricto, con un esquema acordado.',
     'Criterio por destino y no por preferencia.'],
    ['¿Cómo consigues que Claude devuelva un JSON fiable para un sistema?',
     'Acuerdo antes un esquema con tipos y una regla para lo que falta (null). En el prompt pido solo el JSON, sin texto alrededor. Si es recurrente, uso las salidas estructuradas de la API con el esquema, sabiendo sus límites. En el receptor valido siempre la forma y recalculo una muestra del contenido, porque un JSON válido puede contener una cifra equivocada, y una persona decide lo que sale al exterior.',
     'Distinguir validez formal y exactitud, y no confiar solo en el prompt.'],
    ['¿Qué riesgos tiene compartir un CSV exportado?',
     'Dos principales. Datos personales: nombres, salarios o bajas viajan en claro, así que comparto solo las columnas necesarias, preferiblemente con identificadores, y por el canal aprobado. E inyección de fórmulas: una celda de texto libre que empieza por =, +, - o @ puede ejecutarse como fórmula al abrirla en Excel, así que neutralizo esas celdas antes de compartir.',
     'Seguridad práctica y mentalidad de datos personales.'],
  ],
  esencial: {
    resumen: [
      'Un formato es la forma acordada de escribir un dato; se elige por quién lo lee: una persona (texto, Markdown) o una máquina (CSV, JSON, YAML).',
      'Un CSV que llega mal casi nunca está roto: separador (coma o punto y coma), codificación (UTF-8) y tipos (códigos con ceros como texto). Se importa indicándolos.',
      'JSON: llaves y corchetes, texto con comillas dobles, punto decimal, true/false/null en minúsculas y sin coma final. YAML: sangría con espacios y listas con guion; así empieza un SKILL.md.',
      'Contrato de datos: esquema con campos, tipos y qué se escribe cuando falta (null, nunca un valor inventado). A Claude se le pide solo el JSON con ese esquema.',
      'Se valida la forma (esquema) y el contenido (muestra recalculada). Riesgos del archivo: datos personales y fórmulas en CSV.',
    ],
    tabla: { titulo: 'Qué formato según el destino', cab: ['Si el destino es…', 'Usa', 'Ojo con'], filas: [
      ['Una persona que lee o edita un texto', 'Texto plano o Markdown', 'Markdown no es para que lo lea una máquina'],
      ['Excel, Power BI o una base de datos (una tabla)', 'CSV (o Excel)', 'Separador, codificación y tipos; fórmulas en celdas de texto'],
      ['Un flujo, una API o un programa', 'JSON con esquema', 'Punto decimal, sin coma final, null para lo que falta'],
      ['Una configuración que edita una persona', 'YAML', 'Sangría solo con espacios'],
      ['Datos recurrentes que genera Claude para un sistema', 'JSON con salidas estructuradas de la API', 'Los límites del esquema y validar en el receptor'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Contrato de datos para un JSON que lee una máquina', uso: 'Para pedir a Claude un resultado en JSON que un flujo o un programa va a consumir y que puedas validar.',
        texto: 'Eres [papel, p. ej. analista de People Analytics].\n\nCONTEXTO: te adjunto [datos ficticios o reales aprobados]. El resultado lo lee [un flujo / un programa], no una persona.\n\nTAREA: [qué calcular o clasificar].\n\nESQUEMA «[nombre_v1]»:\n{\n  "periodo": "AAAA-MM",\n  "[lista]": [\n    { "[campo_texto]": "texto", "[campo_numero]": número | null, "nota": "texto" | null }\n  ]\n}\nTodos los campos son obligatorios. Punto decimal. Códigos con ceros como texto.\n\nFORMATO: responde SOLO con el JSON, sin texto antes ni después, sin bloque de código y sin comentarios.\n\nLÍMITES: lo que falte o no se pueda calcular, null y la razón en «nota»; no estimes ni inventes; no añadas campos; sin datos personales que no estén en el esquema.\n\nVERIFICACIÓN: no escribas nada después del JSON. Yo validaré el esquema y recalcularé una muestra.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ficha de un archivo CSV de entrada', uso: 'Para documentar cómo leer un CSV (por ejemplo, la exportación del sistema de RR. HH.) y que la importación sea repetible.',
        texto: 'Archivo: [nombre y patrón de fecha]\nOrigen: [sistema y quién lo exporta] · Frecuencia: [mensual]\nCodificación: [UTF-8] · Separador: [coma / punto y coma] · Decimal: [punto / coma] · Cabecera: [sí]\nColumnas: [nombre (tipo: TEXTO / número / fecha AAAA-MM-DD / ...)] · [...]\nCampos con ceros a la izquierda: [lista, como TEXTO]\nImportar con: [Datos → Desde texto o CSV / Python con sep, encoding y dtype]\nComprobaciones: filas del archivo = filas cargadas · [ningún código con menos de n caracteres] · [totales cuadran con el sistema]\nDatos personales: [columnas] · quién puede verlo: [ ] · canal: [ ]\nCeldas de texto libre: neutralizar las que empiezan por = + - @ antes de compartir.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de control antes de enviar un archivo a un sistema', uso: 'Para repasar un CSV o un JSON antes de que lo consuma un flujo, un proveedor o una API.',
        texto: '[ ] He decidido el formato según quién lo lee (persona o máquina)\n[ ] El esquema está escrito: campos, tipos, obligatorios y regla de null\n[ ] Los códigos con ceros son texto; los decimales llevan punto en JSON\n[ ] La codificación es UTF-8 y está indicada\n[ ] El JSON es válido (sin coma final, comillas dobles) y cumple el esquema\n[ ] He recalculado una muestra del contenido contra la fuente\n[ ] Las celdas de texto libre que empiezan por = + - @ están neutralizadas\n[ ] Solo van las columnas necesarias; los datos personales, por el canal aprobado\n[ ] El flujo sabe qué hacer con un JSON inválido y con un null' },
    ],
  },
  repaso: [
    ['¿Qué pregunta decide el formato de un archivo?', 'Quién lo va a leer: una persona (texto, Markdown) o una máquina (CSV, JSON, YAML).'],
    ['¿Por qué un CSV con tildes puede mostrar «JosÃ©» y qué se hace?', 'Se lee con una codificación distinta de la UTF-8 en que está escrito; se importa indicando el origen UTF-8, no se edita el dato.'],
    ['¿Cómo se escribe el código 007421 en un JSON para no perder los ceros, y cómo el decimal 1.234,50?', 'Como texto entre comillas ("007421"); el decimal con punto, 1234.5.'],
    ['¿Qué es un contrato de datos y qué lleva para lo que falta?', 'Un acuerdo con el esquema de campos y tipos; lo que falta se escribe como null, nunca como un cero ni un valor inventado.'],
    ['Si el JSON de Claude pasa la validación del esquema, ¿ya es correcto?', 'No: el esquema comprueba la forma; el contenido se verifica recalculando una muestra con otro método.'],
  ],
  masAlla: [
    ['Excel, JSON Lines y otros formatos', 'Excel (.xlsx) conserva tipos mejor que un CSV pero lo lee peor un programa; JSON Lines (un JSON por línea) sirve para volúmenes grandes; XML sigue en sistemas antiguos y Parquet en análisis de datos masivos. Son los siguientes pasos cuando el volumen crece.'],
    ['Salidas estructuradas en la API', 'La API de Claude puede limitar la respuesta a un esquema JSON (output_config.format) o validar las herramientas (strict tool use), con límites del esquema (sin recursión ni oneOf, mínimos y máximos validados por tu código). Se verá en la parte de API y se comprueba en la documentación vigente.'],
    ['Markdown y sus variantes', 'CommonMark define títulos, listas y énfasis; las tablas pertenecen a la extensión de GitHub (GFM). Distintos programas pintan Markdown de forma algo distinta: por eso una tabla de Claude puede verse bien en un sitio y mal en otro.'],
  ],
  glosario: [
    ['Formato de datos', 'Forma acordada de escribir información en un archivo para que otra persona o programa la lea sin ambigüedad.'],
    ['UTF-8', 'Codificación de caracteres estándar que escribe tildes, ñ, euro y emojis; si se lee con otra tabla, salen caracteres raros.'],
    ['CSV', 'Tabla guardada como texto, una fila por línea y campos separados por un separador (coma o punto y coma).'],
    ['JSON', 'Formato de datos con nombre: objetos entre llaves, listas entre corchetes, texto, número, true/false y null.'],
    ['YAML', 'Formato ligero para configuraciones que marca la estructura con sangría de espacios; abre cada archivo SKILL.md.'],
    ['Contrato de datos / esquema', 'Acuerdo y descripción formal de los campos, tipos y obligatoriedad de un dato, incluida la regla para lo que falta.'],
  ],
  fuentes: [
    ['RFC 8259 · The JavaScript Object Notation (JSON) Data Interchange Format', 'https://www.rfc-editor.org/rfc/rfc8259'],
    ['RFC 4180 · Common Format and MIME Type for CSV Files', 'https://www.rfc-editor.org/rfc/rfc4180'],
    ['YAML Specification 1.2.2', 'https://yaml.org/spec/1.2.2/'],
    ['CommonMark Spec 0.31.2', 'https://spec.commonmark.org/0.31.2/'],
    ['GitHub Flavored Markdown Spec (tablas)', 'https://github.github.com/gfm/'],
    ['Claude Code Docs · Skills (SKILL.md y su cabecera YAML)', 'https://code.claude.com/docs/en/skills'],
    ['Anthropic · Salidas estructuradas', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
    ['Microsoft Support · Importar o exportar archivos de texto (.txt o .csv)', 'https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba'],
  ],
};
