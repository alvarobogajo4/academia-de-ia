// VERIFICADO 2026-12-11 (web): Structured outputs (función estable; respuesta ajustada al esquema JSON «en la mayoría de los casos», excepciones: negativas y cortes por límite);
// subagentes con contexto propio que devuelven solo el resumen (code.claude.com/docs/en/sub-agents); AI Act anexo III 4(a): selección de personas = alto riesgo.
// Tema 4.3 (módulo 02, id 02-04) · Salidas estructuradas y contratos de datos — FORMATO 10, rehecho el 2026-12-11 sobre la v7 del 2026-11-27.
// Cuatro lecciones: (l1) el destino elige el formato (HÁBITO «formato» nace aquí, pantalla 3: «El destino elige el formato»),
// (l2) el contrato de datos: campos, tipos, valores permitidos y datos que faltan, (l3) validar la salida y decidir con personas,
// (l4) garantías en la API (solo como idea) y el contrato como interfaz entre agentes.
// Casos: 180 candidaturas ficticias de un proceso de selección que acaban en un panel de Power BI (l1, l2), clasificación de motivos de baja
// a JSON (l3), subagente extractor + subagente que calcula (l4). Todo con datos ficticios y sin nombres reales.
// Analogía única: el contrato de datos es el formulario oficial que rellena un departamento y que otro departamento procesa sin hablar con él.
// Usa lo explicado antes: JSON, CSV y YAML (2.2), API (2.3), piezas de una instrucción y encargos a un agente (4.1), ejemplos (4.2).
// SIN VÍDEO: para este tema no hay vídeo de calidad (docs/videos-bloque4.md § 4.3). Sin capturas.
// Redactado SIN acceso a internet. Fuentes (URLs):
// - Anthropic · Structured outputs: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
// - Anthropic · Prompting best practices: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
// - Claude Code · Subagents: https://code.claude.com/docs/en/sub-agents
// - Reglamento (UE) 2024/1689 (AI Act), anexo III, punto 4: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
// POR CONFIRMAR antes de publicar (afirmaciones de producto o citas de Anthropic; ninguna verificada en esta redacción por falta de internet):
//  1. La API de Claude ofrece «salidas estructuradas»: se indica un esquema JSON y la respuesta se ajusta a él (idea de la v7; confirmar nombre actual de la función, modelos compatibles y límites del esquema en la página Structured outputs).
//  2. Esa garantía es de forma (campos, tipos, valores de una lista), no de verdad: el tema lo afirma como principio de trabajo; confirmar que la documentación no promete más.
//  3. La guía de prompting recomienda decir qué quieres (en vez de qué no) y usar etiquetas para separar partes o marcar el formato (parafraseado de la v7; confirmar texto actual).
//  4. Que los subagentes de Claude Code tienen su propio contexto y devuelven un resumen al agente principal (usado como idea de la pantalla de oficina; confirmar en Subagents).
//  5. AI Act, anexo III, punto 4: los sistemas de IA destinados a contratación o selección de personas (filtrar candidaturas, evaluar candidatos) son de alto riesgo (de la v7; confirmar punto y redacción).
//  6. Que Power BI importa CSV con cabecera y que un script de Python puede convertir JSON en tabla: conocimiento general, no cita de Anthropic.
//  7. Reglas de validación (recuento, valores, datos deducidos), «no consta» y contrato versionado: criterio del máster, no una norma de Anthropic.
window.LECCIONES_V5['02-04'] = {
  id: '02-04',
  modulo: '02',
  orden: 3,
  formato: 10,
  etiqueta: '4.3',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Salidas estructuradas y contratos de datos',
  subtitulo: 'Cómo pedir resultados con forma fija para que Excel, Power BI, un programa u otro agente los usen sin retocarlos, y cómo comprobarlos',
  minutos: 56,
  dominios: ['D3', 'D5'],
  portada: {
    podras: [
      'Elegir el formato del resultado (tabla, CSV, JSON o etiquetas) según quién o qué lo va a usar.',
      'Escribir un contrato de datos: campos, tipos, valores permitidos y qué hacer si falta un dato.',
      'Validar una salida antes de cargarla: recuento, valores fuera de lista y datos deducidos.',
      'Fijar el contrato como interfaz entre dos agentes para que la cadena no se rompa.'
    ],
    porque: 'Un resultado bonito que no se puede importar obliga a limpiarlo a mano, y un dato inventado con buen formato llega al panel como si fuera cierto. Quien sabe fijar y comprobar la forma de lo que produce la IA convierte un experimento en algo que un cliente puede usar cada mes.',
    requisitos: [
      'Conocer JSON, CSV y YAML (tema 2.2) y qué es una API (2.3).',
      'Haber visto las piezas de una instrucción (4.1) y los ejemplos (4.2).'
    ],
    proyecto: 'Dejas en tu biblioteca un contrato de datos reutilizable y una plantilla de validación: la entrada ordenada de datos del Copiloto de People Analytics.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'El destino elige el formato',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La tabla preciosa que rompió el panel',
          texto: [
            'Selección cierra la convocatoria de técnico de mantenimiento con 180 candidaturas. Quieren un panel en Power BI con años de experiencia, titulación y disponibilidad para turnos. Le pides a Claude «saca en una tabla los datos de los CV» y la tabla se ve perfecta.',
            'Al importarla, la columna de experiencia mezcla «5», «cinco años» y «más de 3», y la de turnos tiene siete formas de decir «sí». Una persona lo entiende todo. Un programa se atasca.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿Qué ha fallado en la petición «saca en una tabla los datos de los CV»?',
            o: [
              ['Claude no sabe hacer tablas para Power BI', false, 'Sabe hacerlas. Lo que no sabía es qué forma exacta necesitaba tu panel.'],
              ['Había demasiados CV para una sola petición', false, 'Puede ser un problema aparte, pero no explica que un mismo dato salga escrito de siete maneras.'],
              ['No dijo qué forma exacta debía tener el resultado para el programa que lo iba a leer', true, 'Sin forma fija, Claude escribe con naturalidad y varía. Para una persona vale; para Power BI, no.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El destino elige el formato',
          texto: [
            'Antes de pedir nada, pregúntate quién va a usar el resultado. Si lo lee una persona, importa que se entienda. Si lo lee una <strong>máquina</strong> (Excel, Power BI, un script de Python u otra petición a Claude), importa que tenga siempre la misma forma: un nombre de columna distinto rompe el paso siguiente sin avisar.',
            'Es el hábito de este tema: el destino elige el formato. Dejas de pedir resultados «bonitos» y empiezas a pedirlos reutilizables.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Destino', 'Formato', 'Por qué'],
            filas: [
              ['Lo lee una persona', 'Tabla o documento', 'Se lee y se revisa fácil'],
              ['Excel o Power BI', 'CSV con cabecera fija', 'Se importa sin retocar columnas'],
              ['Un script o una automatización', 'JSON', 'Los campos y los tipos se comprueban con código'],
              ['Otra petición a Claude', 'Texto entre etiquetas', 'Se localiza y se extrae sin confusión']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro resultados del proceso de selección. ¿Qué formato pide cada uno?',
            cajas: ['Tabla para leer', 'CSV con cabecera fija', 'JSON', 'Entre etiquetas'],
            items: [
              ['Resumen de las diez mejores candidaturas para la responsable de Selección.', 0, 'Lo lee una persona: importa que se entienda.'],
              ['Datos de las 180 candidaturas para el panel de Power BI.', 1, 'Power BI importa una tabla con cabecera y valores fijos.'],
              ['Respuesta que un script de Python convertirá en tabla para el panel.', 2, 'Lo lee un programa: los campos y tipos se comprueban con código.'],
              ['Lista de candidaturas que pasará a una segunda petición para redactar preguntas de entrevista.', 3, 'Va a otra instrucción: entre etiquetas se extrae limpia.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tres formatos que ya conoces, con un uso cada uno',
          texto: [
            'Del tema 2.2 conoces los formatos. Aquí cada uno tiene su trabajo. El CSV es una tabla en texto: una fila por candidatura y una cabecera arriba. El JSON guarda cada elemento con sus campos y admite listas dentro de otras listas. Las etiquetas (<em>tags</em>) marcan dónde empieza y acaba cada trozo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['CSV', 'Para Excel y Power BI. Plano, una fila por elemento. No admite datos anidados.'],
              ['JSON', 'Para programas. Admite campos dentro de campos y se valida con código.'],
              ['Etiquetas', 'Para encadenar peticiones: «pon el resultado dentro de &lt;lista&gt;…&lt;/lista&gt;».']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Un CSV listo para Power BI, trozo a trozo',
          intro: 'Así debería haber llegado la extracción de los CV. Al unir los trozos sale el archivo completo.',
          partes: [
            ['candidato_id,anios_experiencia,titulacion,carne_carretillero,turnos\n', 'Cabecera', 'Una sola fila con los nombres exactos de las columnas. Sin ella, el panel no sabe qué es cada dato.'],
            ['C017,6,FP Grado Superior,si,no consta\n', 'Fila 1', 'Un número entero, un valor de una lista y «no consta» donde el CV no dice nada.'],
            ['C018,2,Grado universitario,no,si', 'Fila 2', 'Mismas columnas, mismo orden y mismos valores: por eso se puede contar.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Pides «solo el CSV» para importarlo en Power BI. ¿Qué parte de la respuesta lo rompería?',
            lineas: [
              'Aquí tienes la tabla que me pedías:',
              'candidato_id,anios_experiencia,turnos',
              'C017,6,no consta',
              'C018,2,si'
            ],
            fallo: 0,
            porque: 'La frase de cortesía queda en la primera fila del archivo y Power BI la lee como si fuera la cabecera.',
            arreglo: '«Devuelve solo el CSV, sin texto antes ni después.»'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Pide solo el formato, y di lo que quieres',
          texto: [
            'Dos reglas baratas. Primera: «devuelve solo el CSV, sin texto antes ni después», para poder copiarlo o importarlo tal cual. Segunda: di lo que quieres, no lo que no quieres. «Una fila por CV, sin comas dentro de los campos» funciona mejor que «no hagas una tabla rara».',
            'Si el resultado debe ir a otra petición, pide que lo ponga entre etiquetas con un nombre fijo, como &lt;candidaturas&gt;. Así se localiza sin ambigüedad.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un flujo automático leerá la respuesta de Claude para enviar un correo de citación. ¿Qué pides?',
            o: [
              ['Un párrafo claro que explique a quién citar y cuándo', false, 'Un párrafo es para personas. El flujo necesita campos con nombres fijos.'],
              ['Una tabla bonita en el chat con una columna por dato', false, 'Una tabla de chat se lee bien pero no tiene una forma fija que el flujo pueda leer con seguridad.'],
              ['Solo un JSON con los campos acordados, sin texto antes ni después', true, 'Lo lee un programa: campos con nombre fijo y nada que lo estropee.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'El contrato de datos',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un formulario que otro departamento procesa sin hablar contigo',
          texto: [
            'Imagina un formulario oficial: cada casilla tiene nombre, admite un tipo de dato y a veces solo unas opciones. Quien lo rellena y quien lo procesa no hablan, pero se entienden. Eso es un <strong>contrato de datos</strong> (<em>data contract</em>): el acuerdo escrito sobre la forma exacta de un resultado.',
            'Para cada <strong>campo</strong> (cada casilla o columna) el contrato fija cuatro cosas: el nombre, el tipo, los valores permitidos y qué hacer si el dato falta.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Un campo con sus cuatro cosas',
          intro: 'Así se escribe en una instrucción el campo «turnos» del proceso de selección. Al unir los trozos sale la línea completa.',
          partes: [
            ['turnos: ', 'Nombre', 'Idéntico al de la cabecera: lo que el panel espera encontrar.'],
            ['texto; ', 'Tipo', 'Texto, número entero o fecha (AAAA-MM-DD). Con tipo fijo, el panel sabe cómo tratarlo.'],
            ['solo si, no o no consta; ', 'Valores permitidos', 'Una lista cerrada: no caben «sí», «SI», «quizá» ni «depende».'],
            ['si el CV no lo dice, escribe no consta, no lo deduzcas.', 'Si falta el dato', 'La regla que más se olvida y la que más errores invisibles evita.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro frases de un contrato de datos para extraer información de los CV. ¿A qué cosa del campo pertenece cada una?',
            cajas: ['Nombre', 'Tipo', 'Valores permitidos', 'Si falta el dato'],
            items: [
              ['anios_experiencia', 0, 'Es el nombre exacto de la columna.'],
              ['número entero, sin texto', 1, 'Dice qué clase de dato lleva.'],
              ['FP Grado Medio, FP Grado Superior, Grado universitario, otra o no consta', 2, 'Es la lista cerrada de opciones.'],
              ['si el CV no lo dice, déjalo vacío', 3, 'Es la regla para la ausencia de dato.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué hacer si falta un dato: nunca deducirlo',
          texto: [
            'Si no dices qué hacer cuando un CV no trae el dato, Claude lo completa con lo más plausible. Y ese error no se ve, porque está perfectamente formateado. Pasa todas las comprobaciones de forma y llega al panel como si fuera cierto.',
            'La regla es siempre la misma: vacío o «no consta», nunca deducido. Además, «no» y «no consta» son cosas distintas: quien no menciona los turnos no ha dicho que no pueda hacerlos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este contrato acabará metiendo datos inventados en el panel. ¿Qué línea lo provoca?',
            lineas: [
              'Devuelve solo un CSV con la cabecera: candidato_id,anios_experiencia,turnos',
              'anios_experiencia: número entero; si no consta, vacío.',
              'turnos: si o no.',
              'No añadas texto antes ni después del CSV.'
            ],
            fallo: 2,
            porque: 'Si un CV no dice nada de turnos, solo puede elegir «si» o «no»: tendrá que deducirlo y el dato inventado llegará al panel.',
            arreglo: '«turnos: si, no o no consta. No lo deduzcas.»'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Listas cerradas con «otro» y una fila de ejemplo',
          texto: [
            'Para las categorías, da una lista cerrada (<em>closed list</em>) e incluye siempre «otro»: si no existe, Claude inventará categorías nuevas para lo que no encaje. Así el panel solo recibe valores que conoce.',
            'Añade también una fila de ejemplo con la forma exacta, como viste en 4.2: vale más que una descripción larga. Las reglas dicen qué; el ejemplo enseña cómo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Una columna «motivo» recibe categorías nuevas en cada extracción: «salario», «sueldo», «dinero». ¿Qué corriges?',
            o: [
              ['Pido que sea coherente con los valores anteriores', false, 'Claude no recuerda lo que no está en la conversación y «coherente» no fija valores.'],
              ['Escribo la lista cerrada (salario, carga, liderazgo, otro) y pido usar solo esas', true, 'Una lista cerrada con «otro» impide que aparezcan variantes y deja contar.'],
              ['Limpio los valores a mano en Excel cada vez', false, 'Funciona una vez, pero no escala: con cientos de filas cada mes pierdes horas y cometes errores.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Extraer datos de CV ficticios a un CSV para Power BI',
          donde: 'chat',
          situacion: 'Tienes 180 CV ficticios seudonimizados (sin nombre, con un código C001 a C180) de la convocatoria de técnico de mantenimiento. Los adjuntas al chat y quieres un archivo que Power BI importe tal cual.',
          piezas: [
            [
              'OBJETIVO: voy a cargar el resultado en un panel de Power BI para que Selección decida a quién llamar primero. Extrae una fila por CV adjunto.',
              'Dice para qué es y cuántas filas salen: el destino fija todo lo demás.',
              'Sale una tabla pensada para leer y no para importar.'
            ],
            [
              'Devuelve solo un CSV con esta cabecera, sin texto antes ni después:\ncandidato_id,anios_experiencia,titulacion,carne_carretillero,turnos',
              'Fija nombres, orden y que no haya frases de cortesía.',
              'Una frase de cortesía acaba en la primera fila del archivo.'
            ],
            [
              '- anios_experiencia: número entero; si no consta, vacío.\n- titulacion: FP Grado Medio, FP Grado Superior, Grado universitario, otra o no consta.\n- carne_carretillero y turnos: si, no o no consta.',
              'Tipo y valores permitidos de cada campo, con la regla para el hueco.',
              'Salen «cinco años», «quizá» y títulos escritos de siete maneras.'
            ],
            [
              'No deduzcas nada que no esté escrito en el CV. Un dato que no aparece es «no consta»: no es «no».',
              'Prohíbe rellenar huecos y separa «no» de «no consta».',
              'Claude completa con lo plausible y el error llega al panel.'
            ],
            [
              'Ejemplo de fila: C017,6,FP Grado Superior,si,no consta',
              'Una fila modelo enseña la forma exacta mejor que cualquier descripción.',
              'Interpreta el formato a su manera: otro separador u otra forma de escribir «si».'
            ]
          ],
          descartado: [
            ['«Saca en una tabla los datos de los CV»', 'No fija columnas, tipos ni valores: cada ejecución sale distinta y el panel se rompe.'],
            ['Pedir un JSON con todo el detalle de cada CV', 'El destino es Power BI y necesita una tabla plana. El JSON sirve para un script, no para este destino.']
          ],
          verifica: [
            'Cuenta las filas: debe haber tantas como CV (180).',
            'Abre el CSV en Excel y filtra cada columna: solo deben aparecer los valores de la lista.',
            'Elige tres CV al azar y compara su fila con el original, especialmente los «no consta».',
            'Importa una muestra en Power BI antes de cargar todo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe esta petición como un contrato de datos que se pueda contar en Power BI sin retocarlo. Usa datos ficticios.',
            original: 'Resume los comentarios de la encuesta de clima.',
            modelo: 'Clasifica cada comentario abierto (anonimizado) y devuelve solo este CSV, sin texto antes ni después:\nid,tema,tono,cita\n- id: el código del comentario, por ejemplo C001.\n- tema: uno de carga, liderazgo, formacion, salario u otro.\n- tono: positivo, neutro o negativo.\n- cita: frase literal de máximo 15 palabras; si no hay ninguna que no identifique a una persona, vacío.\nUsa solo esos valores. No deduzcas nada que no esté escrito.\nEjemplo de fila: C001,carga,negativo,"Los turnos de noche se encadenan sin descanso"',
            mira: [
              'Cada campo tiene nombre, tipo o valores permitidos.',
              'Las categorías son una lista cerrada con «otro».',
              'Dice qué hacer si falta una cita y pide solo el formato.',
              'Protege a las personas (anonimizado y sin citas que identifiquen).'
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Validar la salida y decidir con personas',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Que parezca perfecto no es que lo esté',
          texto: [
            'El CSV de las 180 candidaturas tiene buena pinta. Pero ¿hay 180 filas o 176? ¿Se coló un «quizá» en la columna de turnos? ¿Algún dato no estaba en el CV? Para saberlo, <strong>validar</strong> (<em>validate</em>) es comprobar la salida antes de usarla.',
            'Tres comprobaciones bastan: el <strong>recuento</strong> (tantas filas como documentos), los <strong>valores</strong> (todos dentro de las listas) y los datos deducidos (ninguno que no estuviera escrito).'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Tres hallazgos al validar la extracción de CV. ¿A qué comprobación pertenece cada uno?',
            cajas: ['Recuento', 'Valores', 'Datos deducidos'],
            items: [
              ['Hay 176 filas y se adjuntaron 180 CV.', 0, 'Faltan filas: es un fallo de recuento.'],
              ['En «turnos» aparece «quizá» en 4 filas.', 1, 'Un valor fuera de la lista permitida.'],
              ['El CV C041 no dice nada de carretilla y la fila pone «si».', 2, 'Dato que no estaba escrito en la fuente.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'De los CV al panel, con la validación en medio',
          nodos: [
            ['180 CV', 'Material de partida'],
            ['Claude', 'Extrae con el contrato'],
            ['Validación', 'Recuento, valores, deducidos'],
            ['Panel', 'Power BI']
          ],
          pasos: [
            [0, 1, 'Claude lee los CV con el contrato de datos', 'Con el contrato escrito, todas las filas salen con la misma forma.'],
            [1, 2, 'La salida pasa por las tres comprobaciones', 'El error que no se ve pasa de largo si nadie lo busca antes de cargar.'],
            [2, 1, 'Lo que falla vuelve a Claude con el problema señalado', 'Se repite solo lo roto, no toda la extracción.'],
            [2, 3, 'Solo lo validado entra en el panel', 'Un dato inventado con buen formato es el peor error: llega como si fuera verdad.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Claude responde: «He extraído las 180 filas, todo correcto». ¿Quién debe comprobar el recuento?',
            o: [
              ['Tú, contando las filas en Excel o con un pequeño script', true, 'El recuento es la cifra que más falla sin que se note. Se comprueba de forma independiente.'],
              ['Claude, porque es quien ha hecho el trabajo', false, 'Puede ayudar a revisar, pero su «todo correcto» es una afirmación, no una prueba.'],
              ['Nadie: si la tabla se ve completa, no hace falta', false, 'Faltar cuatro filas de 180 no se ve a simple vista.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué le puedes pedir a Claude y qué compruebas tú',
          texto: [
            'Puedes pedirle una revisión: «¿hay valores fuera de las listas? ¿algún dato lo deduciste? Dime solo los problemas». Es rápido y encuentra cosas. Pero el recuento y una muestra al azar los compruebas tú, con Excel o con unas líneas de Python.',
            'Regla práctica: lo que Claude declara de su propio trabajo es una pista; lo que tú cuentas es una prueba.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Clasificar motivos de baja a JSON para Power BI',
          donde: 'chat',
          situacion: 'Tienes 240 comentarios ficticios de entrevistas de salida, anonimizados (sin nombres, solo un código B001 a B240). Un script de Python convertirá el JSON en una tabla para el panel de Power BI de rotación.',
          piezas: [
            [
              'OBJETIVO: clasificar cada comentario de salida para un panel de rotación que verá dirección. Un script leerá tu respuesta, así que la forma importa más que el estilo.',
              'Dice el destino (un script) y por tanto que la forma manda.',
              'Sale un resumen en prosa que el script no puede leer.'
            ],
            [
              'Devuelve solo este JSON, sin texto antes ni después:\n{"bajas": [{"id": "B001", "motivo": "salario | carga | liderazgo | desarrollo | otro", "gravedad": 1, "cita": "frase literal de máximo 15 palabras"}]}',
              'Muestra la estructura exacta: nombres, tipos y lista de valores.',
              'Cambian los nombres de los campos de una ejecución a otra.'
            ],
            [
              'Usa solo esos valores para motivo; si un comentario no encaja, «otro». Gravedad es un número entero de 1 a 3. Si falta la cita, escribe null.',
              'Lista cerrada, rango del número y regla para lo que falta.',
              'Aparecen motivos nuevos y la gravedad sale como «alta» o «muy alta».'
            ],
            [
              'No incluyas citas que identifiquen a una persona (nombre, puesto único, fechas concretas) porque el panel lo verá dirección. Si un comentario es ambiguo, usa «otro»: no lo fuerces a una categoría.',
              'Protege a las personas y evita conclusiones forzadas, con su motivo.',
              'El panel muestra una cita que permite reconocer a alguien.'
            ]
          ],
          descartado: [
            ['«Resume los motivos de baja y dime los principales»', 'El resultado es un párrafo: no se puede contar ni cargar en un panel.'],
            ['Dejar que Claude invente las categorías al leer', 'Cada ejecución saldría con categorías distintas y no podrías comparar meses.']
          ],
          verifica: [
            'Valida el JSON con un script: ¿es JSON correcto y están todos los campos en cada elemento?',
            'Cuenta los elementos: 240 comentarios deben dar 240 elementos.',
            'Cuenta cuántos caen en «otro»: si pasan del 15-20 %, la lista de motivos es corta.',
            'Lee diez citas al azar y comprueba que ninguna identifica a nadie.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Finanzas · Tras clasificar los 240 comentarios, el 38 % cae en «otro». Dirección quiere el panel mañana.',
            datos: [
              ['Comentarios', '240 (ficticios)'],
              ['Clasificados como «otro»', '38 %'],
              ['Recuento', '240 de 240'],
              ['Valores fuera de lista', 'Ninguno']
            ],
            o: [
              ['Cargar el panel: el recuento y los valores son correctos', false, 'La forma es correcta, pero un 38 % en «otro» dice que la lista de motivos no describe la realidad.'],
              ['Mirar los comentarios de «otro», añadir uno o dos motivos a la lista y volver a clasificar', true, 'Validar también es leer qué dicen los datos. La lista cerrada se revisa con una muestra.'],
              ['Quitar «otro» de la lista para que se vea mejor', false, 'Sin «otro», Claude forzaría cada comentario a una categoría equivocada.']
            ],
            experto: 'El contrato también es una decisión de análisis: la lista de valores se ajusta con datos, no se da por buena a la primera.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Si afecta a personas, decide una persona',
          texto: [
            'Un contrato bien hecho no cambia un límite que no es técnico. El reglamento europeo de IA (el <strong>AI Act</strong>) incluye entre los usos de <strong>alto riesgo</strong> los sistemas para seleccionar personas, por ejemplo para filtrar candidaturas. Preparar una tabla para Selección no lo convierte en uno, pero si la tabla descarta o puntúa a candidatos, la revisión humana deja de ser opcional.',
            'Claude prepara la información; la valoración y la decisión son de una persona, y conviene que quede anotado quién decidió y con qué datos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Instrucción para extraer datos de CV. Hay cuatro fallos.',
            lineas: [
              'Extrae los datos principales de cada CV en una tabla.',
              'Devuelve el CSV con la cabecera candidato_id,anios_experiencia,turnos.',
              'turnos: si o no. Si el CV no lo dice, deduce lo más probable por el puesto.',
              'Después, descarta automáticamente a quien tenga menos de dos años.',
              'Termina diciéndome que todo está correcto.'
            ],
            fallos: [
              [0, '«Datos principales» no fija campos ni tipos: cada ejecución saldrá distinta.', 'Listar los campos con su tipo y sus valores permitidos.'],
              [2, 'Pide deducir un dato ausente: llegará al panel como si fuera cierto.', '«si, no o no consta; no lo deduzcas.»'],
              [3, 'Descartar candidaturas automáticamente es un uso de alto riesgo sin revisión humana.', 'Claude prepara la tabla; una persona decide a quién llamar y deja constancia.'],
              [4, 'Su «todo correcto» no es una validación: no hay forma de comprobarlo.', 'Pedir un recuento propio y la lista de datos que no ha podido comprobar, y contar tú las filas.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Garantías en la API y contratos entre agentes',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Pedirlo bien y garantizarlo no es lo mismo',
          texto: [
            'Hasta ahora has escrito el contrato en la instrucción y has comprobado el resultado. Funciona bien en el chat. Pero un programa que llama a Claude por la <strong>API</strong> (la puerta que viste en 2.3) no puede permitirse que una de cada cien respuestas salga torcida.',
            'Para eso la API ofrece las <strong>salidas estructuradas</strong> (<em>structured outputs</em>): se le entrega a Claude un <strong>esquema JSON</strong> (<em>JSON schema</em>), una descripción de los campos y tipos permitidos, y la respuesta se ajusta a él. Aquí solo es una idea; la usarás cuando construyas aplicaciones.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un programa pide a Claude, vía API, el JSON de cada CV. ¿Qué es lo más fiable?',
            o: [
              ['Pedirlo en la instrucción con mucho énfasis: «¡Debe ser JSON válido!»', false, 'Mayúsculas y énfasis no sustituyen a una garantía técnica: funcionará casi siempre, no siempre.'],
              ['Entregar un esquema JSON con la función de salidas estructuradas y, aun así, validar con código', true, 'Es lo más fiable: el esquema fija la forma y la validación detecta lo que se escape o cambie.'],
              ['Confiar en que Claude ha entendido el formato por el ejemplo', false, 'Un ejemplo ayuda, pero no es una garantía y no avisa cuando falla.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el esquema como garantía de forma',
          texto: [
            'La documentación de Anthropic sobre salidas estructuradas describe cómo indicar un esquema para que la respuesta lo cumpla, de modo que el código que la recibe no tenga que reparar JSON mal formado ni reintentar por un campo que falta.',
            'La propia documentación avisa de excepciones, como una respuesta cortada por llegar al límite de longitud. Y, sobre todo, es una garantía de forma, no de verdad: un campo puede tener el tipo correcto y un valor equivocado. Por eso el esquema no sustituye a la validación ni a la revisión de una persona.'
          ],
          fuente: { nombre: 'Anthropic · Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs', oficial: true },
          aprende: [
            'El esquema asegura campos y tipos; no asegura que los datos sean ciertos.',
            'Con la forma garantizada, el código se simplifica: deja de reparar respuestas.',
            'Sigues validando recuento, valores razonables y datos deducidos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Con un esquema JSON garantizado en la API, ¿qué asegura y qué sigue sin asegurar?',
            cajas: ['Lo asegura el esquema', 'Lo sigues comprobando tú'],
            items: [
              ['Que el campo «anios_experiencia» sea un número entero', 0, 'Es forma: el tipo está en el esquema.'],
              ['Que «turnos» solo valga si, no o no consta', 0, 'Una lista de valores permitidos también es forma.'],
              ['Que el CV C041 realmente tenga carné de carretillero', 1, 'Es verdad del dato: el esquema no puede saberlo.'],
              ['Que haya 180 elementos para 180 CV', 1, 'El recuento depende de lo que se lee, no de la forma.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En un proyecto grande no trabaja un solo agente. Un agente extrae los datos de los CV y otro, un <strong>subagente</strong> (<em>subagent</em>), un ayudante con una tarea concreta que devuelve su resultado al agente principal, calcula con ellos. Entre los dos pasa un archivo. El contrato de datos es la interfaz entre ambos.',
            'Si el formato no está fijado, el que calcula recibe «cinco años» donde esperaba un número y la cadena se rompe, o peor, calcula con un valor mal leído sin avisar.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Un contrato entre quien extrae y quien calcula',
          encargo: 'Encargo: extraer los datos de 180 CV ficticios y calcular la experiencia media por titulación para el panel',
          jefe: { nombre: 'el agente principal', hace: 'escribe el contrato y reparte el trabajo' },
          equipo: [
            ['Extractor', 'lee los CV y escribe datos/extraccion.csv siguiendo el contrato'],
            ['Calculista', 'lee solo ese CSV, calcula la media por titulación y avisa si algo no cumple el contrato']
          ],
          carpeta: ['contrato/', 'datos/', 'informes/'],
          pasos: [
            ['encargo', 'Tú pides el resultado final al agente principal', 'Antes de repartir nada, el agente principal escribe el contrato en contrato/campos.md.'],
            ['reparte', 'Cada subagente recibe el mismo contrato', 'Es el único punto de acuerdo: si cambia, cambia para los dos.'],
            ['trabajan', 'El extractor deja el CSV; el calculista lo lee', 'El calculista no ve los CV: solo sabe lo que dice el contrato.'],
            ['informes', 'El calculista comprueba el contrato antes de calcular', 'Si hay un valor fuera de lista o falta una columna, para y lo dice en informes/.'],
            ['entrega', 'Tú recibes el resultado y la lista de avisos', 'Sin contrato, el fallo aparece al final y cuesta saber en qué paso nació.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Equipo de datos · El subagente extractor ha empezado a escribir «5 años» en lugar de 5. El calculista no avisa y la media por titulación sale rara.',
            datos: [
              ['Extractor', 'Escribe el texto libre'],
              ['Calculista', 'Espera un entero'],
              ['Contrato', 'No existe por escrito'],
              ['Aviso', 'Ninguno']
            ],
            o: [
              ['Pedir al calculista que «sea más listo» e interprete lo que reciba', false, 'Interpretar texto libre es justo lo que provoca errores silenciosos. Se arregla fijando la forma, no suponiendo.'],
              ['Escribir el contrato y hacer que el calculista compruebe la entrada y pare si no lo cumple', true, 'El contrato es la interfaz y la comprobación convierte un fallo silencioso en un aviso claro.'],
              ['Juntar ambas tareas en un único agente para no tener contrato', false, 'Cambia la estructura, no el problema: el formato vuelve a quedar sin fijar entre pasos.']
            ],
            experto: 'Entre dos agentes, el contrato es la interfaz. Quien consume la salida comprueba la entrada y para si no cumple.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Encargar al subagente extractor con el contrato como interfaz',
          donde: 'agente',
          situacion: 'El agente principal reparte el trabajo del panel de selección. Escribe el encargo del extractor; otro subagente leerá su salida. Datos ficticios en la carpeta datos/cv/.',
          piezas: [
            [
              'OBJETIVO: extraer una fila por cada CV de datos/cv/ y guardarla en datos/extraccion.csv. Otro subagente leerá ese archivo sin ver los CV.',
              'Dice quién consume la salida: por eso la forma manda.',
              'El extractor escribe un resumen cómodo de leer que el siguiente no puede procesar.'
            ],
            [
              'CONTRATO: lee contrato/campos.md y síguelo al pie de la letra: mismas columnas, mismo orden y solo los valores permitidos.',
              'El contrato vive en un archivo único que leen los dos.',
              'Cada uno recuerda el contrato a su manera y se separan.'
            ],
            [
              'TERMINADO CUANDO: el archivo tiene una fila por CV, ningún valor está fuera de las listas y ninguna columna cambia de orden. Dato que no consta, «no consta»; no lo deduzcas.',
              'Un criterio que se comprueba y la regla para los huecos.',
              'Declara «terminado» sin prueba y el error llega al segundo subagente.'
            ],
            [
              'NO HAGAS: no cambies el contrato ni los CV originales. Si un CV no encaja en el contrato, no inventes un campo nuevo: anótalo en informes/pendientes.md.',
              'Evita que cambie la interfaz por su cuenta y deja un sitio para lo que no encaja.',
              'Añade una columna «útil» que rompe al calculista.'
            ],
            [
              'AL TERMINAR: dime cuántos CV había, cuántas filas escribiste, cuántos «no consta» hay por columna y qué dejaste en pendientes.',
              'Es tu ventana y la prueba del recuento.',
              'Solo recibes «hecho» y no sabes qué revisar.'
            ]
          ],
          descartado: [
            ['Dejar que el extractor «escriba lo que le parezca útil» para el calculista', 'Sin contrato, el formato lo decide cada ejecución y el siguiente paso se rompe sin avisar.'],
            ['Un único agente que lee los CV y calcula todo', 'Funciona en pequeño, pero mezcla leer y calcular: si algo falla, no sabes en qué parte. Dos pasos con contrato se revisan por separado.']
          ],
          verifica: [
            'Cuenta las filas de datos/extraccion.csv: deben coincidir con los CV de datos/cv/.',
            'Filtra cada columna con listas y comprueba que solo salen los valores permitidos.',
            'Lee informes/pendientes.md: cada CV que no encajó necesita una decisión tuya sobre el contrato.',
            'Comprueba que contrato/campos.md no ha cambiado (fecha de modificación).'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Contrato entre un extractor y un calculista. Hay tres fallos.',
            lineas: [
              'El extractor entrega una tabla con los datos de cada candidatura.',
              'Las columnas son: id, experiencia, titulación y turnos.',
              'experiencia puede ser un número o un texto como «cinco años».',
              'Si falta algún dato, el extractor lo completa con lo más habitual.',
              'El calculista procesa lo que reciba sin revisar nada.'
            ],
            fallos: [
              [2, 'Dos tipos posibles en el mismo campo: el calculista no sabrá cuál esperar.', 'Fijar un entero; si no consta, vacío.'],
              [3, 'Completar huecos con lo habitual introduce datos inventados en la cadena.', '«No consta» y nunca deducido.'],
              [4, 'Nadie comprueba la entrada: un fallo se arrastra hasta el final sin aviso.', 'El calculista valida la entrada contra el contrato y para si no se cumple.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: 'Un compañero dice: «La tabla de Claude se ve perfecta, así que puedo cargarla en Power BI». ¿Qué le respondes?',
      o: [
        ['Que antes pida un formato fijo y compruebe recuento, valores y datos deducidos', true, 'Una máquina necesita siempre la misma forma, y un buen formato no prueba que los datos sean ciertos.'],
        ['Tiene razón: si se ve bien, es correcta', false, 'Verse bien es para una persona. Power BI necesita nombres, tipos y valores fijos.'],
        ['Que lo cargue y corrija en el panel lo que falle', false, 'Corregir tras cargar mezcla errores con datos buenos y cuesta más que validar antes.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué formato pide cada destino?',
      cajas: ['Tabla para leer', 'CSV con cabecera fija', 'JSON', 'Entre etiquetas'],
      items: [
        ['Un resumen para la responsable de Selección', 0, 'Lo lee una persona.'],
        ['Datos que Power BI importará cada mes', 1, 'Tabla plana con cabecera fija.'],
        ['Respuesta que leerá un script de Python', 2, 'Campos con nombre fijo que se validan con código.'],
        ['Lista que pasará a una segunda petición a Claude', 3, 'Entre etiquetas se extrae sin ambigüedad.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Una línea de este contrato dejará entrar datos inventados. ¿Cuál?',
      lineas: [
        'candidato_id: texto con el código C001 a C180.',
        'anios_experiencia: número entero; si no consta, vacío.',
        'titulacion: la que mejor encaje con el CV.',
        'Devuelve solo el CSV, sin texto antes ni después.'
      ],
      fallo: 2,
      porque: 'Sin una lista cerrada, Claude inventará categorías para lo que no encaje.',
      arreglo: '«titulacion: FP Grado Medio, FP Grado Superior, Grado universitario, otra o no consta.»'
    },
    {
      tipo: 'elegir',
      p: 'Un CV no menciona si la persona acepta turnos de noche. ¿Qué debe ir en la columna «turnos»?',
      o: [
        ['«no», porque si no lo dice, no los hace', false, '«No» es un dato y sería falso: no ha dicho que no.'],
        ['«si», porque el puesto suele exigirlos', false, 'Es deducir. El panel lo tomaría como cierto.'],
        ['«no consta»', true, 'Distingue la ausencia de dato de un «no» y no inventa.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos desde los CV hasta la lista de candidaturas a las que se llama.',
      pasos: [
        ['Escribir el contrato de datos', 'Sin contrato, la extracción sale con formas distintas.'],
        ['Extraer con Claude, solo el CSV', 'Una fila por CV, sin texto añadido.'],
        ['Validar recuento, valores y datos deducidos', 'Antes de que nada llegue al panel.'],
        ['Una persona revisa y decide a quién llamar', 'Selección de personas es alto riesgo: decide una persona.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Claude dice haber devuelto las 180 filas. ¿Cómo compruebas el recuento?',
      o: [
        ['Contando las filas tú, en Excel o con un script, y comparando con los CV', true, 'Es una prueba independiente: su «180» es solo una afirmación.'],
        ['Preguntándole de nuevo: «¿Seguro que son 180?»', false, 'Repetir la pregunta no aporta una prueba.'],
        ['Mirando que el final de la tabla tenga buena pinta', false, 'Faltar cuatro filas no se nota al mirar.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Has clasificado 300 comentarios de salida (ficticios) en JSON. El recuento y los valores cuadran, pero el 40 % cae en «otro».',
      datos: [
        ['Comentarios', '300'],
        ['Recuento', '300 de 300'],
        ['Valores fuera de lista', 'Ninguno'],
        ['«otro»', '40 %']
      ],
      o: [
        ['Cargar el panel porque la forma es correcta', false, 'La forma está bien, pero 40 % en «otro» indica que los motivos no recogen la realidad.'],
        ['Leer una muestra de «otro», ampliar la lista de motivos y volver a clasificar', true, 'La lista cerrada se ajusta con los datos.'],
        ['Eliminar «otro» de la lista', false, 'Forzaría cada comentario a una categoría que no es la suya.']
      ],
      experto: 'Validar la forma no basta: también se mira si el contrato describe bien los datos.'
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Petición para extraer datos de CV. Hay tres fallos.',
      lineas: [
        'Saca los datos de los CV en una tabla.',
        'Devuelve solo un CSV con la cabecera candidato_id,anios_experiencia,turnos.',
        'turnos: si o no; si no está claro, elige lo más probable.',
        'Ordena después las candidaturas por puntuación y descarta las de menos de 50 puntos.'
      ],
      fallos: [
        [0, 'No fija columnas ni valores permitidos: la tabla cambiará en cada ejecución.', 'Dar la cabecera y los valores permitidos de cada campo.'],
        [2, 'Pide elegir lo más probable: inventa datos ausentes.', '«si, no o no consta; no lo deduzcas.»'],
        [3, 'Descartar candidaturas automáticamente es un uso de alto riesgo sin decisión humana.', 'Claude prepara la información; una persona valora y decide.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿A qué comprobación de la validación pertenece cada hallazgo?',
      cajas: ['Recuento', 'Valores', 'Datos deducidos'],
      items: [
        ['Hay 176 filas para 180 CV', 0, 'Faltan filas.'],
        ['En «titulacion» aparece «FP» sin decir el grado', 1, 'No está en la lista de valores permitidos.'],
        ['«si» en carné de carretillero, pero el CV no lo menciona', 2, 'El dato no estaba escrito en la fuente.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tu aplicación llama a Claude por la API y usa un esquema JSON con salidas estructuradas. ¿Qué sigue haciendo falta?',
      o: [
        ['Nada: el esquema garantiza que los datos son ciertos', false, 'El esquema garantiza forma, no verdad.'],
        ['Volver a escribir el contrato en la instrucción, porque el esquema no lo reemplaza', false, 'El esquema ya fija la forma; lo que añade valor es validar los datos, no repetir el contrato.'],
        ['Validar recuento y valores y revisar una muestra, porque el esquema asegura forma y no que el dato sea cierto', true, 'La forma queda garantizada; que el dato sea el correcto sigue siendo tu comprobación.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un subagente extrae datos y otro los calcula. ¿Qué evita que la cadena se rompa?',
      o: [
        ['Pedir al segundo subagente que interprete lo que reciba', false, 'Interpretar texto libre provoca errores silenciosos.'],
        ['Que el extractor use un tono más cuidadoso', false, 'El tono no fija ningún campo ni tipo.'],
        ['Un contrato de datos escrito que los dos siguen, con comprobación de la entrada antes de calcular', true, 'Es la interfaz: el segundo sabe qué recibe y para si no se cumple.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Reescribe esta petición como un contrato de datos. Usa datos ficticios.',
      original: 'Pásame lo importante de las bajas de este trimestre.',
      modelo: 'Del archivo adjunto de bajas del trimestre (ficticio, sin nombres), devuelve solo un CSV con esta cabecera, sin texto antes ni después:\nid,departamento,motivo,fecha_baja\n- id: el código del archivo.\n- departamento: el del archivo; si no consta, vacío.\n- motivo: salario, carga, liderazgo, desarrollo, otro o no consta.\n- fecha_baja: AAAA-MM-DD.\nNo deduzcas nada que no esté escrito.\nEjemplo de fila: B017,Mantenimiento,carga,2026-09-14\nAl terminar, dime cuántas filas has devuelto y cuántos «no consta» hay por columna.',
      mira: [
        'Cabecera exacta con nombre, tipo y valores permitidos.',
        'Regla explícita para los datos que faltan.',
        'Una fila de ejemplo y solo el formato.',
        'Pide el recuento para poder validar.'
      ]
    }
  ],
  hazlo: {
    titulo: 'El contrato de datos de una extracción que repites',
    minutos: 45,
    enunciado: 'Elige una extracción que haces a menudo (CV, comentarios de una encuesta, correos del buzón de RR. HH.) y escribe a mano su contrato de datos: el destino y el formato, y para cada campo su nombre, tipo, valores permitidos y qué hacer si falta. Prueba la petición con 10-20 documentos ficticios o seudonimizados, valida la salida (recuento, valores fuera de lista, datos deducidos) y pega todo en el prompt para que Claude lo evalúe con la rúbrica, sin reescribirlo.',
    prompt: 'Actúa como un analista de datos exigente que va a consumir mi salida sin poder preguntarme nada. Evalúa mi contrato de datos con esta rúbrica y no lo reescribas: señala.\n\nRÚBRICA: 1) Formato: ¿encaja con el destino? 2) Contrato: ¿cada campo tiene nombre, tipo y valores permitidos? 3) Datos ausentes: ¿dice qué hacer si falta, sin deducir? 4) Validación: ¿hay recuento, valores fuera de lista y datos deducidos? 5) Personas: ¿protege datos y deja claro quién decide? 6) Interfaz: ¿otro programa o agente podría consumirlo sin hablar conmigo?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto y una mejora concreta. Después, dime qué dato podría llegar inventado al destino con este contrato.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo.\n\nMI CONTRATO: [pega aquí el destino, el contrato, la petición y el resultado de la validación]',
    donde: 'chat',
    debeSalir: [
      'El destino del resultado y el formato elegido, con su porqué.',
      'El contrato: cada campo con nombre, tipo, valores permitidos y regla para los datos que faltan, con una fila de ejemplo.',
      'El resultado de la validación sobre 10-20 documentos ficticios: recuento, valores fuera de lista y datos deducidos.',
      'La lista de mejoras que añadiste tras la evaluación y el dato que podía llegar inventado.'
    ],
    rubrica: [
      [
        'Formato según el destino',
        'No justifica el formato o no encaja con el destino.',
        'El formato corresponde a quién o qué lo usa.',
        'Y explica qué fallaría en el paso siguiente con otro formato.'
      ],
      [
        'Contrato de datos',
        'Columnas sin tipos ni valores.',
        'Nombre, tipo y valores cerrados (con «otro») en cada campo.',
        'Y añade una fila de ejemplo y pide solo el formato.'
      ],
      [
        'Datos ausentes',
        'No dice qué hacer si falta un dato.',
        'Vacío o «no consta», nunca deducido.',
        'Y distingue «no» de «no consta» en el análisis posterior.'
      ],
      [
        'Validación',
        'No valida o se fía de lo que dice Claude.',
        'Valida recuento y valores por su cuenta.',
        'Y revisa una muestra y mide cuántos «otro» o «no consta» hay.'
      ],
      [
        'Personas y datos',
        'Usa datos reales o sin protección.',
        'Datos ficticios o seudonimizados y sin citas identificables.',
        'Y si afecta a personas, deja claro quién decide.'
      ],
      [
        'Interfaz entre pasos',
        'Solo sirve a quien lo escribió.',
        'Otro programa o agente podría consumirlo.',
        'Y define qué hace quien lo consume si la entrada no cumple.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic · Structured outputs',
      url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs',
      oficial: true,
      minutos: 15,
      busca: 'Cómo indicar un esquema JSON a la API y qué garantiza (forma) y qué no (que el dato sea cierto).'
    },
    {
      titulo: 'Anthropic · Prompting best practices',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 25,
      busca: 'Las secciones sobre controlar el formato de la respuesta y sobre usar etiquetas para separar partes.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo un subagente recibe una tarea acotada y devuelve su resultado: la base para fijar contratos entre agentes.'
    },
    {
      titulo: 'Reglamento (UE) 2024/1689 (AI Act), anexo III',
      url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      oficial: true,
      minutos: 20,
      busca: 'El punto 4 del anexo III: usos de IA en empleo y selección de personas considerados de alto riesgo.'
    }
  ],
  glosario: [
    ['Contrato de datos (data contract)', 'Acuerdo escrito sobre la forma exacta de un resultado: nombres, tipos, valores permitidos y qué hacer si falta un dato.'],
    ['Campo (field)', 'Cada casilla o columna de un resultado, con su nombre, su tipo y sus valores permitidos.'],
    ['Lista cerrada (closed list)', 'Conjunto fijo de valores válidos para un campo, normalmente con «otro».'],
    ['CSV', 'Tabla en texto con una fila por elemento y una cabecera; se importa en Excel y Power BI.'],
    ['JSON', 'Formato de datos con campos y valores, que admite listas dentro de listas; lo leen los programas.'],
    ['Etiquetas (tags)', 'Marcas como &lt;lista&gt;…&lt;/lista&gt; que delimitan un trozo del resultado.'],
    ['No consta', 'Valor que indica que el dato no está en la fuente; no es lo mismo que «no».'],
    ['Validar (validate)', 'Comprobar una salida antes de usarla: recuento, valores y datos deducidos.'],
    ['Esquema JSON (JSON schema)', 'Descripción de los campos y tipos que debe tener un JSON.'],
    ['Salidas estructuradas (structured outputs)', 'Función de la API que ajusta la respuesta a un esquema JSON.'],
    ['Subagente (subagent)', 'Ayudante con una tarea concreta que devuelve su resultado al agente principal.']
  ],
  repaso: [
    ['¿Qué formato pides si el resultado irá a Power BI?', 'Un CSV con cabecera fija y solo el CSV, sin texto antes ni después: el destino elige el formato.'],
    ['¿Qué cuatro cosas fija el contrato de datos para cada campo?', 'El nombre, el tipo, los valores permitidos y qué hacer si el dato falta.'],
    ['¿Por qué es peligroso no decir qué hacer si falta un dato?', 'Claude lo completa con lo plausible, y el error llega al panel con buen formato.'],
    ['¿Qué diferencia hay entre «no» y «no consta»?', '«No» es un dato; «no consta» dice que la fuente no lo trae. Mezclarlos cambia el análisis.'],
    ['¿Por qué una lista cerrada lleva «otro»?', 'Sin «otro», Claude inventa categorías o fuerza una equivocada.'],
    ['¿Qué tres cosas validas antes de usar una salida?', 'El recuento, que los valores estén en las listas y que no haya datos deducidos.'],
    ['¿Qué garantiza un esquema JSON en la API y qué no?', 'Garantiza la forma (campos y tipos); no garantiza que el dato sea cierto.'],
    ['¿Qué papel tiene el contrato entre dos subagentes?', 'Es la interfaz: quien consume comprueba la entrada y para si no cumple.']
  ],
  fuentes: [
    ['Anthropic · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Reglamento (UE) 2024/1689 (AI Act)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj']
  ]
};
