// Tema 4.4 (módulo 02, id 02-08) · Ingeniería de contexto: qué ve el modelo, en qué orden, compactación y memoria — FORMATO 10, tema NUEVO escrito el 2026-12-11.
// Cuatro lecciones: qué ve el modelo en cada respuesta, el orden y el contexto justo, conversaciones largas (compactar o empezar de cero) y el contexto de un agente (darlo una vez, subagentes, continuar y buscar).
// Caso conductor: una analista de People Analytics (ficticia) que resume comentarios de una encuesta de clima y una política de teletrabajo (datos inventados como ejemplo).
// Analogía única: la mesa de trabajo. Todo lo que el modelo puede mirar para responder cabe en una mesa de tamaño limitado.
// Usa lo explicado antes: contexto, memoria y notas de relevo (3.1-3.3), subagentes y CLAUDE.md (2.7), anatomía de una instrucción, ejemplos y salidas estructuradas (4.1-4.3).
// HÁBITOS: el hábito existente «justo» («El contexto justo», id en habitos.js) se practica en la lección 2. No nace ninguno nuevo.
// Fuentes oficiales, COMPROBADAS el 2026-12-11 (antes: redactado sin internet; quedan las notas originales para trazabilidadAR antes de publicar):
// - Anthropic Engineering · Effective context engineering for AI agents https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
// - Claude Docs · Long context prompting tips https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices  (puede haberse movido a platform.claude.com)
// - Claude Docs · Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows  (puede haberse movido a platform.claude.com)
// - Claude Code · Manage costs effectively / comandos https://code.claude.com/docs/en/costs y https://code.claude.com/docs/en/commands
// - Claude Code · Subagents https://code.claude.com/docs/en/sub-agents
// - Claude Code · Memory https://code.claude.com/docs/en/memory  (ya leída en el tema 3.3)
// - Anthropic Engineering · Effective harnesses for long-running agents https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents  (ya leída en el tema 3.3)
// CONFIRMADO el 2026-12-11 salvo la definición de «token» (no está en la página de ventanas de contexto; es explicación del máster):
//   1. El artículo de ingeniería define la ingeniería de contexto como elegir y mantener el conjunto de información (instrucciones, historial, herramientas, datos externos) que entra en cada paso, y habla de «context rot» (a más información, menos precisión al recordarla) y de «presupuesto de atención».
//   2. El artículo recomienda contextos «lo más pequeños posible con señales de alto valor», cargar datos «justo a tiempo» con referencias ligeras (rutas, búsquedas) y tres técnicas para tareas largas: compactación, notas fuera del contexto (memoria estructurada) y subagentes que devuelven un resumen condensado.
//   3. La guía de contexto largo recomienda poner los documentos largos arriba y la pregunta al final, separar documentos con etiquetas y pedir primero las citas relevantes; la guía dice que la pregunta al final puede mejorar la calidad «hasta un 30 %» en pruebas con entradas complejas (cifra NO usada en el texto: no la cites sin confirmarla).
//   4. Claude Code: el comando /compact resume la conversación (admite instrucciones sobre qué conservar); /clear la vacía; /context muestra el uso; hay compactación automática cerca del límite; CLAUDE.md se vuelve a cargar tras compactar. Confirmar nombres y comportamiento exactos.
//   5. Claude Code: cada subagente trabaja en su propia ventana de contexto y devuelve un resultado al principal. Confirmar.
//   6. El texto NO da tamaños de ventana ni precios; se habla solo de «límite». El término <token> se explica aquí de forma sencilla (trozos de texto, más o menos una palabra o parte de ella); confirmar en la documentación de Claude.
// Práctica propia (no oficial): la regla de empezar de cero al cambiar de tarea, el «resumen de traspaso», la tabla chat/proyecto/agente y los umbrales de decisión.
// Vídeo: sin pantalla de vídeo (el encargo lo prohíbe: los vídeos los añade el responsable después).
// Captura: ninguna.
window.LECCIONES_V5['02-08'] = {
  id: '02-08',
  modulo: '02',
  orden: 4,
  formato: 10,
  etiqueta: '4.4',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Ingeniería de contexto: qué ve el modelo, en qué orden, compactación y memoria',
  subtitulo: 'Qué hay sobre la mesa en cada respuesta, cómo ordenarla, qué hacer cuando la conversación se alarga y cómo darle contexto a un agente una sola vez',
  minutos: 65,
  dominios: ['D2'],
  portada: {
    podras: [
      'Explicar qué entra en cada respuesta de Claude (instrucciones, historial, archivos y resultados de herramientas) y por qué tiene un límite.',
      'Ordenar un mensaje con documentos largos y decidir qué contexto sobra para dar solo el justo.',
      'Detectar cuándo una conversación se degrada y elegir entre compactar, resumir o empezar de cero.',
      'Darle a un agente el contexto una sola vez, repartir trabajo entre subagentes y retomar el trabajo en otra sesión sin cargarlo todo.'
    ],
    porque: 'Cuando el resultado falla, casi nunca es culpa de «una pregunta mal escrita»: es que el modelo tenía delante demasiado, poco o lo equivocado. En una empresa, esto decide si un análisis de cientos de comentarios sale fiable, cuánto cuesta cada tarea y si un agente puede trabajar horas sin que lo vigiles. Elegir qué ve el modelo es una decisión de diseño, no un detalle.',
    requisitos: [
      'Haber visto los temas 4.1 a 4.3 (instrucciones, ejemplos y salidas estructuradas).',
      'Haber visto el tema 3.3 (memoria y notas de relevo) y la idea de subagente del tema 2.7.'
    ],
    proyecto: 'Dejas una guía de contexto para el Copiloto de People Analytics: qué se le da siempre, qué debe buscar él cuando lo necesite y cuándo se empieza una sesión nueva.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La mesa de trabajo: qué ve Claude en cada respuesta',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Una mesa que no es infinita',
          texto: [
            'Una analista pide a Claude que resuma 3.000 comentarios de una encuesta de clima y, a mitad de la conversación, las respuestas se vuelven vagas. ¿Qué ha cambiado? Nada en Claude: ha cambiado lo que hay sobre su mesa.',
            'En el tema 3.3 viste que el modelo solo sabe lo que ve en su mesa. Esa mesa tiene un tamaño máximo, la <strong>ventana de contexto</strong> (<em>context window</em>). Lo que no cabe en ella, el modelo no lo ve. Y lo que cabe compite por su atención.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro cosas sobre la mesa',
          texto: [
            'En cada respuesta, la mesa lleva cuatro tipos de papeles. Si sabes cuál ocupa más sitio, sabes dónde recortar.',
            'Las instrucciones y el historial los controlas tú. Los archivos los eliges tú. Los resultados de herramientas los trae Claude solo, y suelen ser los que más pesan.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Instrucciones', 'Las reglas del proyecto, tus preferencias y la petición de ahora.'],
              ['Historial', 'Todo lo dicho antes en esta conversación, tuyo y de Claude.'],
              ['Archivos', 'Lo que subes o pegas: una política, una exportación, un informe.'],
              ['Resultados de herramientas', 'Lo que devuelve una búsqueda o una lectura de archivos que Claude hizo por su cuenta.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué papel de la mesa es cada cosa?',
            cajas: ['Instrucciones', 'Historial', 'Archivos', 'Resultados de herramientas'],
            items: [
              ['La política de teletrabajo de 40 páginas que subes al chat', 2, 'Lo que subes tú es un archivo: ocupa sitio en la mesa de esta conversación.'],
              ['Las 20 respuestas anteriores de la conversación de hoy', 1, 'Todo lo ya dicho forma el historial y se queda sobre la mesa.'],
              ['«Responde en una tabla con tres columnas»', 0, 'Es una instrucción de esta petición.'],
              ['El texto que devuelve una búsqueda que Claude hizo por su cuenta', 3, 'Lo que trae una herramienta es un resultado de herramienta: lo mide la mesa igual que lo que escribes tú.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Cada respuesta vuelve a poner la mesa entera',
          nodos: [
            ['Tú', 'Escribes un mensaje'],
            ['Mesa', 'Instrucciones, historial y archivos'],
            ['Claude', 'Lee todo de nuevo'],
            ['Respuesta', 'Se suma al historial']
          ],
          pasos: [
            [0, 1, 'Tu mensaje se añade a la mesa', 'No empieza una mesa nueva: se pone encima de todo lo anterior.'],
            [1, 2, 'Claude lee la mesa completa, de arriba abajo', 'No guarda un recuerdo aparte: cada vez que contesta, vuelve a leer todo lo que hay.'],
            [2, 3, 'Claude escribe su respuesta', 'La respuesta también ocupa sitio en la mesa.'],
            [3, 1, 'La respuesta se queda sobre la mesa', 'Por eso una conversación larga pesa cada vez más: cada turno añade papeles que siguen ahí.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cómo se mide la mesa',
          texto: [
            'La mesa se mide en <strong>tokens</strong> (<em>tokens</em>): trozos de texto, más o menos una palabra o parte de ella. Cuantos más tokens hay sobre la mesa, más cuesta cada respuesta y más tarda.',
            'Con herramientas de pago por uso se nota en la factura; en una suscripción se nota en que el uso se agota antes. En los dos casos, cada papel inútil sobre la mesa se paga en todos los turnos siguientes.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Subes una política de 40 páginas al principio de una conversación y haces diez preguntas cortas. ¿Qué pasa con ese archivo?',
            o: [
              ['Se queda sobre la mesa y se vuelve a leer en cada respuesta', true, 'El archivo sigue en el contexto: ocupa sitio y pesa en cada turno mientras no empieces una mesa nueva.'],
              ['Claude lo lee una vez y después solo recuerda un resumen suyo', false, 'No guarda un resumen propio: cada respuesta se calcula leyendo lo que hay en la mesa.'],
              ['Se borra cuando terminas de preguntar sobre él', false, 'Nada sale de la mesa por sí solo; lo quitas tú empezando una conversación nueva o compactando.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Más papeles no es mejor trabajo',
          texto: [
            'Podrías pensar que si cabe, mejor ponerlo todo. No es así. Anthropic, en su guía de ingeniería, describe que cuanta más información hay sobre la mesa, más difícil le resulta al modelo recuperar con precisión un dato concreto: su atención es un recurso limitado.',
            'La <strong>ingeniería de contexto</strong> (<em>context engineering</em>) es el oficio de decidir qué papeles pones sobre la mesa en cada paso: no los máximos, sino los que de verdad ayudan a esa respuesta.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un compañero explica cómo funciona el contexto. ¿Qué frase es falsa?',
            lineas: [
              'Cada respuesta se calcula leyendo la mesa completa.',
              'Un archivo subido al inicio sigue ocupando sitio en los turnos siguientes.',
              'Cuanto más pongas sobre la mesa, más preciso será siempre el resultado.',
              'Los resultados de herramientas también ocupan sitio en la mesa.'
            ],
            fallo: 2,
            porque: 'Más información no siempre mejora la respuesta: puede diluir lo importante y encarecer cada turno.',
            arreglo: 'Poner sobre la mesa solo lo que esa respuesta necesita.'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Quieres un resumen de 3.000 comentarios de una encuesta de clima (datos ficticios). La conversación ya lleva dos horas con otras tareas.',
            datos: [
              ['Mesa', 'Historial largo de tareas distintas y dos archivos antiguos'],
              ['Tarea nueva', 'Resumir los comentarios por temas'],
              ['Síntoma', 'Respuestas cada vez más vagas'],
              ['Objetivo', 'Un resumen fiable sin gastar de más']
            ],
            o: [
              ['Seguir en la misma conversación y subir los comentarios encima', false, 'Los papeles antiguos siguen sobre la mesa y compiten con los nuevos.'],
              ['Abrir una conversación nueva, con solo los comentarios y la instrucción', true, 'Una mesa limpia con lo que la tarea necesita: más preciso y más barato.'],
              ['Pedirle que olvide lo anterior en la misma conversación', false, 'No puede sacar papeles de la mesa por orden: lo anterior sigue ahí para él.']
            ],
            experto: 'Antes de pedir mejor, mira qué hay sobre la mesa. Una tarea nueva suele merecer una mesa nueva.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'El orden importa y menos es más',
      minutos: 17,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Documentos arriba, pregunta al final',
          texto: [
            'Cuando pones un documento largo y una pregunta en el mismo mensaje, el orden cuenta. La guía de contexto largo de Anthropic recomienda poner los documentos arriba y la pregunta o instrucción al final.',
            'Es como entregar el expediente y, justo antes de irte, decir qué quieres que hagan con él: lo último que lee el modelo es lo que tiene más fresco para responder.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Orden flojo', 'Orden recomendado'],
            filas: [
              ['Primero', 'La pregunta', 'Los documentos'],
              ['Después', 'Un documento de 40 páginas', 'Las reglas de formato'],
              ['Al final', 'Nada: acaba en el documento', 'La pregunta concreta']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena un mensaje con una política de 40 páginas y una duda sobre ella.',
            pasos: [
              ['El documento completo, con su título', 'Los documentos largos van arriba.'],
              ['El papel que quieres que adopte y el formato de salida', 'Las reglas se dan antes de preguntar.'],
              ['Una orden previa: «Cita primero los fragmentos que respondan»', 'Pedir las citas antes ayuda a no inventar y a centrar la atención en lo útil.'],
              ['La pregunta concreta, al final', 'Lo último que lee el modelo es la tarea.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Separar los documentos con etiquetas',
          texto: [
            'Con varios documentos, ponles nombre y límites. Usa <strong>etiquetas</strong> (<em>tags</em>) como <code>&lt;documento&gt;</code> y <code>&lt;/documento&gt;</code>, con el título dentro. Así Claude sabe dónde empieza y acaba cada uno y puede citarlos.',
            'Son las mismas etiquetas que viste en el tema 4.1 para separar las partes de una instrucción. Úsalas también para separar tu pregunta del material.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este mensaje a Claude tiene un fallo de orden. ¿Cuál es la línea mal colocada?',
            lineas: [
              '&lt;documento titulo="Política de teletrabajo"&gt; …texto completo… &lt;/documento&gt;',
              '&lt;documento titulo="Comentarios de la encuesta"&gt; …texto completo… &lt;/documento&gt;',
              'Formato: tabla con tema, número de comentarios y una cita literal.',
              '¿Qué temas se repiten más en los comentarios? (esta línea aparece arriba del todo, antes del primer documento)'
            ],
            fallo: 3,
            porque: 'La pregunta se pone antes de los documentos largos: pierde fuerza porque lo último que se lee es material, no la tarea.',
            arreglo: 'Mover la pregunta al final, después de los documentos y del formato.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Menos es más: el contexto justo',
          texto: [
            'Este es el hábito <strong>el contexto justo</strong> (<em>just-enough context</em>): ni todo ni nada, lo que esa tarea necesita. Anthropic lo resume en su artículo de ingeniería: el contexto más pequeño que contenga las señales de mayor valor.',
            'Antes de subir un archivo, pregúntate qué parte responde a la pregunta. Una política de 40 páginas puede reducirse a las 3 páginas del apartado de teletrabajo. Lo que sobra no ayuda: distrae y cuesta.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Para resumir los motivos de baja voluntaria de un trimestre, ¿qué haces con cada papel?',
            cajas: ['Imprescindible', 'Útil si hay espacio', 'Sobra'],
            items: [
              ['La tabla de bajas voluntarias del trimestre, sin nombres', 0, 'Es el dato sobre el que se pide el análisis.'],
              ['La definición de rotación que usa tu empresa', 0, 'Sin ella cada cifra puede calcularse de una forma distinta.'],
              ['El informe del año anterior, como ejemplo del formato', 1, 'Ayuda a fijar el estilo, pero puede resumirse en un ejemplo corto.'],
              ['El manual completo del sistema de RR. HH. de 200 páginas', 2, 'No responde a la pregunta: solo distrae y encarece.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Analizar un documento largo sin perderse',
          donde: 'chat',
          situacion: 'Tienes un archivo con 3.000 comentarios ficticios de una encuesta de clima, sin nombres. Quieres los temas principales con citas. Abres una conversación nueva y subes solo ese archivo.',
          piezas: [
            [
              '&lt;comentarios&gt; …pega aquí los comentarios… &lt;/comentarios&gt;',
              'El material va primero y entre etiquetas: Claude sabe dónde empieza y acaba.',
              'Los comentarios se mezclan con tus instrucciones y no se distingue qué es dato y qué es orden.'
            ],
            [
              'Eres analista de People Analytics. Agrupa los comentarios en un máximo de 6 temas.',
              'Le das un papel y un límite que evita una lista interminable de temas.',
              'Salen 20 temas casi iguales entre sí.'
            ],
            [
              'Antes de responder, copia en un bloque «Citas» las frases literales que justifiquen cada tema.',
              'Obliga a apoyarse en el texto antes de resumirlo: más fiable y comprobable.',
              'Los temas parecen razonables pero no puedes comprobar de dónde salen.'
            ],
            [
              'Formato: tabla con tema, número aproximado de comentarios y una cita. Si un tema tiene menos de 10 comentarios, dilo en vez de forzarlo.',
              'Fija la salida y permite decir «no hay datos suficientes».',
              'Cifras redondas inventadas para llenar la tabla.'
            ],
            [
              'Pregunta: ¿qué temas se repiten más y qué cambiaría un responsable de equipo a partir de ellos?',
              'La pregunta va al final, después del material y de las reglas.',
              'La respuesta resume los comentarios sin llegar a una conclusión útil.'
            ]
          ],
          descartado: [
            ['«Resume estos comentarios» con la pregunta antes de pegar el texto', 'La pregunta queda al principio y pierde fuerza frente a un documento largo.'],
            ['Pegar además la política de teletrabajo y el informe del año pasado «por si acaso»', 'Más papeles sin relación con la tarea: distraen y encarecen cada turno.']
          ],
          verifica: [
            'Cada cita de la tabla aparece literalmente en el archivo.',
            'Compruebas a mano dos temas con una búsqueda en el archivo.',
            'Los números aproximados encajan con una cuenta rápida.',
            'No aparecen nombres ni datos de personas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Pegas tres documentos largos y una pregunta. ¿Cómo colocas el mensaje?',
            o: [
              ['La pregunta al principio y los documentos después, para que Claude sepa qué buscar', false, 'Con material largo, lo recomendable es lo contrario: la tarea al final queda más cerca de la respuesta.'],
              ['Documentos arriba con etiquetas, reglas de formato y la pregunta al final', true, 'Es el orden que recomienda la guía de contexto largo de Anthropic.'],
              ['Todo mezclado en un solo párrafo, para ahorrar espacio', false, 'Sin límites claros, Claude no distingue qué es documento y qué es instrucción.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: lo último que lee el modelo',
          texto: [
            'La guía de Anthropic para contexto largo da tres consejos prácticos: poner los documentos largos arriba, la pregunta al final, y pedir al modelo que cite primero los fragmentos relevantes antes de analizarlos.',
            'La lógica es la misma que en un buen informe: primero los datos, después la tarea, y que las conclusiones se apoyen en evidencia que se pueda comprobar.'
          ],
          fuente: { nombre: 'Claude Docs · Long context prompting tips', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', oficial: true },
          aprende: [
            'Documentos largos arriba y la pregunta al final.',
            'Etiquetas para separar cada documento y su título.',
            'Pedir citas primero para que las conclusiones se apoyen en el texto.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta petición para analizar una política tiene tres fallos.',
            lineas: [
              'Resume lo más importante de esto y dime qué riesgos ves.',
              '[Se pegan 40 páginas de política sin etiquetas ni título].',
              '[Se pegan además 80 páginas de un manual de otro tema, «por si ayuda»].',
              'Respóndeme en lo que veas mejor.'
            ],
            fallos: [
              [0, 'La pregunta va al principio, antes del documento, y es vaga: «lo más importante» y «riesgos» no dicen qué se busca.', 'Pregunta concreta al final: «¿qué obligaciones nuevas crea para los equipos de RR. HH.?».'],
              [2, 'El manual no tiene relación con la tarea: ocupa sitio y distrae.', 'Quitarlo; subir solo el apartado necesario.'],
              [3, 'Sin formato pedido, la salida será imprevisible y difícil de comparar.', 'Pedir un formato: tabla con obligación, artículo y quién debe cumplirla.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Conversaciones largas: compactar o empezar de cero',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Por qué una conversación larga se degrada',
          texto: [
            'Una conversación larga acumula papeles viejos: ideas que descartaste, errores corregidos, archivos que ya no importan. Anthropic describe que, a medida que crece la mesa, al modelo le cuesta más recuperar con precisión lo que importa.',
            'No es un fallo que se arregle con una frase. Es un efecto del tamaño. Por eso conviene saber reconocerlo y tener un plan para limpiar la mesa.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro señales de que la mesa está saturada',
          texto: [
            'Tres o cuatro de estas señales juntas indican que ya no merece la pena seguir así. Ninguna prueba nada por sí sola, pero juntas dan una pista clara.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Repite errores corregidos', 'Vuelve a la definición que ya descartaste.'],
              ['Olvida reglas del principio', 'Ignora el formato o el límite que pediste al empezar.'],
              ['Respuestas más vagas', 'Menos precisión y más generalidades que al principio.'],
              ['Mezcla tareas', 'Arrastra datos de una tarea anterior a la actual.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué haces con cada conversación?',
            cajas: ['Seguir', 'Compactar', 'Empezar de cero'],
            items: [
              ['Llevas 8 mensajes, todo va bien y la tarea es la misma', 0, 'La mesa sigue limpia y el hilo útil: no hace falta tocar nada.'],
              ['Llevas dos horas en la misma tarea, hay mucho historial útil pero ya repite errores', 1, 'Resumir lo importante y quitar el ruido te permite seguir sin perder el hilo.'],
              ['Terminaste el informe de rotación y ahora vas a analizar otra encuesta', 2, 'Es otra tarea: una mesa nueva, sin papeles de la anterior.'],
              ['Has descubierto que tu primera hipótesis estaba equivocada y todo el historial se basa en ella', 2, 'Partir de cero con la conclusión correcta es mejor que arrastrar la hipótesis errónea.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Compactar: resumir y seguir',
          texto: [
            'La <strong>compactación</strong> (<em>compaction</em>) es sustituir una conversación larga por un resumen de lo importante (decisiones, datos clave, qué falta) y seguir desde ahí. Anthropic la cita como la primera técnica para tareas que superan una mesa.',
            'En Claude Code se hace con el comando <code>/compact</code>, al que puedes indicar qué conservar. Si no lo haces tú, también se compacta sola al acercarse al límite. Conviene hacerlo antes, con calma.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Llevas tres horas con un agente en una tabla de bajas. Hay decisiones que no quieres perder, pero el historial pesa mucho. ¿Qué haces?',
            o: [
              ['Compactar indicando qué conservar: decisiones tomadas, cifras validadas y pendientes', true, 'Resumes con criterio tuyo y conservas el hilo; la compactación sin indicaciones podría omitir algo importante.'],
              ['Seguir hasta que se compacte sola y confiar en que conservará lo que importa', false, 'Puede resumir en mal momento y sin saber qué te importa a ti.'],
              ['Cerrar la sesión sin dejar nada escrito y empezar otra mañana', false, 'Lo que no quedó escrito se pierde: lo viste en el tema 3.3 con la nota de relevo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Empezar de cero con un resumen de traspaso',
          texto: [
            'A veces es mejor no compactar, sino abrir una conversación nueva y llevarte solo lo esencial. Lo haces con un <strong>resumen de traspaso</strong> (<em>handover summary</em>): un texto corto, escrito por ti o revisado por ti, con lo decidido y lo pendiente.',
            'Es la misma idea que la nota de relevo del tema 3.3, aplicada a un chat. La diferencia con compactar es que tú decides cada línea: nada se arrastra por inercia.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir un resumen de traspaso antes de cerrar',
          donde: 'chat',
          situacion: 'Llevas una hora con Claude analizando datos agregados y ficticios de ausencias. La conversación se ha vuelto confusa. Antes de abrir una nueva, le pides el resumen de traspaso y lo revisas.',
          piezas: [
            [
              'Voy a empezar una conversación nueva. Escribe un resumen de traspaso para que otra instancia de Claude continúe sin haber leído esta conversación.',
              'Dice para qué sirve y quién lo leerá: alguien sin contexto.',
              'Claude escribe un resumen general que cuenta el pasado y no sirve para seguir.'
            ],
            [
              'Apartados: OBJETIVO, DATOS Y DEFINICIONES USADOS, DECISIONES (con el motivo), RESULTADOS VALIDADOS, PENDIENTE y DUDAS ABIERTAS.',
              'Separa lo hecho de lo que falta y deja el porqué de cada decisión.',
              'Mañana se repite una decisión ya descartada.'
            ],
            [
              'Incluye solo lo que haya sido comprobado. Marca como «sin comprobar» lo que supongas y no incluyas hipótesis descartadas.',
              'Frena que una suposición pase por hecho y deja fuera el ruido.',
              'El resumen arrastra errores y hipótesis que habías descartado.'
            ],
            [
              'Sin nombres ni datos de personas, solo datos agregados. Máximo 25 líneas.',
              'El resumen no se convierte en un volcado ni filtra datos personales.',
              'Un texto de 200 líneas que nadie lee.'
            ]
          ],
          descartado: [
            ['«Resume la conversación»', 'Un resumen cuenta lo ocurrido pero no dice qué falta, qué se decidió ni qué está comprobado.'],
            ['Copiar y pegar toda la conversación en la nueva', 'Trasladas el problema: la mesa nueva nace igual de llena que la vieja.']
          ],
          verifica: [
            'Lo lees entero y borras lo que no sea cierto antes de usarlo.',
            'Cada cifra tiene detrás una comprobación o está marcada «sin comprobar».',
            'En la conversación nueva pegas solo el resumen y le pides que confirme el siguiente paso antes de actuar.',
            'No contiene nombres ni datos de personas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo cambias de una conversación saturada a una nueva.',
            pasos: [
              ['Pedir el resumen de traspaso con apartados y límites', 'Primero se obtiene el texto que viajará a la mesa nueva.'],
              ['Leerlo y corregir lo que sea falso o esté sin comprobar', 'Eres tú quien decide qué papeles viajan.'],
              ['Abrir una conversación nueva y pegar solo el resumen y los archivos necesarios', 'Una mesa limpia con lo justo.'],
              ['Pedirle que confirme el siguiente paso antes de actuar', 'Compruebas que ha entendido el estado antes de dejarle trabajar.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: compactar antes del límite',
          texto: [
            'La documentación de Claude Code explica que la sesión puede compactarse con un comando y que existe un comando para ver cuánto contexto se está usando. Los equipos que trabajan con agentes revisan el uso de contexto igual que revisan el gasto: antes de que sea un problema.',
            'Anthropic añade una idea más: tras compactar, lo importante son las reglas estables, que se vuelven a cargar desde archivos como CLAUDE.md. Lo que debe cumplirse siempre no puede depender de un resumen.'
          ],
          fuente: { nombre: 'Claude Code · Documentación de comandos y memoria', url: 'https://code.claude.com/docs/en/commands', oficial: true },
          aprende: [
            'Existe un comando para compactar y otro para ver el uso de contexto.',
            'Las reglas estables viven en CLAUDE.md, no en el historial.',
            'Se compacta con calma y con indicaciones, no en el último momento.'
          ]
        },
        {
          tipo: 'video',
          youtube: '9QebvrrY3KY',
          titulo: 'Claude for Long-Horizon Tasks',
          canal: 'AI Engineer (charla de Lance Martin, Anthropic)',
          idioma: 'en',
          oficial: true,
          porque: 'un ingeniero de Anthropic explica por qué un agente se degrada en tareas largas y cómo se compacta el contexto (desde el minuto 5:20). Es el mejor para entender esta lección con ejemplos reales; el de la lección 4 profundiza en las herramientas para agentes.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta persona gestiona mal sus conversaciones largas. Hay tres fallos.',
            lineas: [
              'Hace el informe de rotación, el de ausencias y el de la encuesta en la misma conversación, durante todo el día.',
              'Cuando Claude repite un error ya corregido, le pide «olvídalo» y sigue.',
              'Al cerrar, nunca deja nada escrito: «mañana lo vuelvo a explicar».',
              'Para cada tarea importante abre una conversación nueva con solo lo necesario.'
            ],
            fallos: [
              [0, 'Tres tareas distintas en una mesa: los papeles se mezclan y cada una pesa en las demás.', 'Una conversación por tarea, con la mesa limpia.'],
              [1, 'No se puede sacar un papel de la mesa pidiéndolo: el error sigue ahí.', 'Compactar o empezar una conversación nueva con un resumen revisado.'],
              [2, 'Lo que no queda escrito se pierde y hay que reconstruirlo cada día.', 'Resumen de traspaso o nota de relevo al cerrar.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'El contexto de un agente: una vez, bien dado',
      minutos: 17,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En un chat, vas corrigiendo sobre la marcha: Claude responde, tú ves, ajustas. Con un agente no: le das el encargo y trabaja muchos pasos sin que lo vigiles. El contexto que no le diste al principio lo suple con suposiciones.',
            'Por eso, con un agente, el contexto se da una vez y debe bastar. Compensa con tareas largas o repetibles; para una duda rápida, un chat es más barato. Y cada paso del agente suma papeles a su mesa: más tokens y más cosas que supervisar.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Chat, proyecto o agente: cómo hablarles',
          texto: [
            'Los tres tienen mesa, pero se usan distinto. La diferencia principal es cuánto contexto le das al empezar y cuánto puedes corregir después.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Chat', 'Proyecto', 'Agente'],
            filas: [
              ['Contexto', 'Lo pegas en cada conversación', 'Fijo, en las instrucciones', 'Encargo + CLAUDE.md + lo que busca'],
              ['Corrección', 'Constante, en cada turno', 'Constante, en cada turno', 'Al final, o con revisiones puntuales'],
              ['Úsalo para', 'Dudas y trabajo corto', 'Trabajo repetido de un equipo', 'Tareas largas con muchos pasos']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Dónde haces cada tarea?',
            cajas: ['Chat', 'Proyecto', 'Agente'],
            items: [
              ['Preguntar cómo redactar un aviso interno, una sola vez', 0, 'Es una duda corta: un chat basta.'],
              ['Resumir cada mes los mismos tipos de informe con las mismas reglas del equipo', 1, 'Reglas fijas y compartidas: un proyecto las guarda.'],
              ['Revisar 12 exportaciones, cruzarlas, generar tablas y dejar un informe en una carpeta', 2, 'Muchos pasos con archivos: un agente puede hacerlo sin que lo vigiles.'],
              ['Pedir una definición de rotación y comentar la respuesta', 0, 'Una consulta puntual que se corrige hablando.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'El encargo a un agente: contexto completo, una vez',
          donde: 'agente',
          situacion: 'Pides a un agente que revise tres exportaciones ficticias del sistema de RR. HH. y prepare una tabla de ausencias por departamento. No vas a poder responder dudas durante la tarea, así que todo el contexto va en el encargo.',
          piezas: [
            [
              'OBJETIVO: tabla de ausencias por departamento y mes del primer semestre, para el informe de dirección.',
              'Dice para qué sirve el resultado: el agente decide mejor cuando conoce el destino.',
              'El agente hace una tabla correcta que no sirve para el informe.'
            ],
            [
              'DÓNDE MIRAR: las tres exportaciones están en datos/; la definición de absentismo está en CLAUDE.md. No leas otros archivos de esa carpeta.',
              'Le dices dónde está lo que necesita y qué no le hace falta.',
              'Pierde tiempo leyendo archivos que no vienen al caso o adivina una definición.'
            ],
            [
              'HECHO CUANDO: existe informes/ausencias.md con la tabla y una línea de comprobación de totales; si los totales no cuadran, descríbelo y no corrijas los datos.',
              'Define el final y qué hacer ante una discrepancia, porque no podrás preguntarle.',
              'Da el trabajo por terminado sin comprobarlo, o «arregla» los datos sin avisar.'
            ],
            [
              'LÍMITES: sin nombres ni identificadores de personas; no modifiques archivos fuera de informes/; si te falta información, escríbela como «pendiente» al final.',
              'Evita fugas de datos, daños fuera de su carpeta y suposiciones silenciosas.',
              'Inventa un dato que falta o toca archivos que no debía.'
            ],
            [
              'AL TERMINAR: escribe informes/relevo.md con hecho, pendiente y cómo comprobar.',
              'Deja el estado escrito para continuar mañana, como en el tema 3.3.',
              'Si algo se corta, no hay forma de saber por dónde seguir.'
            ]
          ],
          descartado: [
            ['«Revisa las exportaciones de ausencias y haz una tabla»', 'Falta el destino, la definición, el final y los límites: el agente rellenará los huecos como pueda.'],
            ['Pegar las tres exportaciones enteras dentro del encargo', 'Llena la mesa desde el primer paso: mejor decir dónde están y que las lea él.']
          ],
          verifica: [
            'El agente cita la definición de CLAUDE.md al calcular.',
            'La comprobación de totales está escrita y la repites tú con una cuenta rápida.',
            'No hay archivos modificados fuera de informes/.',
            'Existe relevo.md y mañana se entiende sin haber visto esta sesión.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el encargo de otra persona a un agente. ¿Qué línea hará que el agente invente cosas?',
            lineas: [
              'OBJETIVO: tabla de plantilla media por departamento para el informe trimestral.',
              'DÓNDE MIRAR: datos/plantilla.csv y la definición de plantilla media de CLAUDE.md.',
              'Si te falta algún dato, rellénalo con una estimación razonable para no parar.',
              'HECHO CUANDO: existe informes/plantilla.md con la tabla y una comprobación de totales.'
            ],
            fallo: 2,
            porque: 'Autoriza a inventar datos en silencio: el agente no puede preguntarte y el hueco se rellena sin que lo sepas.',
            arreglo: 'Escribir lo que falta como «pendiente», sin estimaciones, y dejarlo anotado en el relevo.'
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Subagentes: cada uno con su mesa y un resumen de vuelta',
          encargo: 'Encargo: revisar tres exportaciones de ausencias',
          jefe: { nombre: 'el agente principal', hace: 'reparte, recibe resúmenes y escribe el informe final' },
          equipo: [
            ['Subagente norte', 'lee la exportación de la zona norte y devuelve un resumen'],
            ['Subagente centro', 'lee la exportación del centro y devuelve un resumen'],
            ['Subagente sur', 'lee la exportación del sur y devuelve un resumen']
          ],
          carpeta: ['datos/', 'informes/', 'informes/resumen-final.md'],
          pasos: [
            ['encargo', 'Das un solo encargo al agente principal', 'Objetivo, dónde mirar, cuándo está hecho y límites. Lo demás lo reparte él.'],
            ['reparte', 'El principal reparte una exportación a cada subagente', 'Cada subagente empieza con una mesa vacía y solo con lo que le han dado: su archivo y su pregunta.'],
            ['trabajan', 'Cada subagente trabaja en su propia mesa', 'Lee miles de filas, prueba, se equivoca y corrige. Nada de ese ruido llega a la mesa del principal.'],
            ['informes', 'Devuelven solo un resumen corto', 'Anthropic lo describe como devolver un resumen condensado: unas pocas líneas con lo hallado y lo dudoso.'],
            ['entrega', 'El principal junta los tres resúmenes y entrega', 'Su mesa se mantiene limpia y puede seguir trabajando. Tú revisas los resúmenes antes de fiarte.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿Para qué sirve que cada subagente tenga su propio contexto?',
            o: [
              ['Para que los subagentes se pasen los papeles entre ellos sin pérdida', false, 'Cada uno trabaja aislado; lo único que viaja de vuelta es el resumen.'],
              ['Para que el principal no cargue con todas las lecturas y solo reciba lo importante', true, 'El ruido de leer y probar se queda en la mesa del subagente: la del principal se mantiene limpia.'],
              ['Para gastar menos en total, siempre', false, 'No siempre: varios subagentes suman tokens. Compensa por la limpieza y el reparto, no por ahorrar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Continuar el trabajo en otra sesión',
          texto: [
            'Una sesión nueva de un agente empieza con la mesa vacía, salvo lo que se carga solo: CLAUDE.md y la memoria automática, que viste en el tema 3.3. Para continuar el trabajo, el estado debe estar escrito.',
            'El orden es: CLAUDE.md para lo estable, la nota de relevo para el estado del encargo. Al abrir la sesión, pídele que lea el relevo y diga qué falta antes de tocar nada. Así la mesa nace con lo justo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'No cargar todo: que busque lo que necesite',
          texto: [
            'Un agente puede abrir archivos y buscar dentro de ellos. Entonces, no hace falta pegarle todo: basta darle un mapa, es decir, dónde está cada cosa. Lo busca <strong>cuando lo necesita</strong> (<em>just in time</em>).',
            'Anthropic recomienda esta carga «justo a tiempo» con referencias ligeras, como rutas de archivo o búsquedas. Tu parte es dejar un buen mapa en CLAUDE.md; la suya, abrir solo lo que ese paso requiere.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo preparas un proyecto para que un agente trabaje sin cargarlo todo.',
            pasos: [
              ['Escribir en CLAUDE.md las reglas estables y un mapa de carpetas y archivos', 'Es la parte fija que se carga al empezar: corta y revisada.'],
              ['Dejar los datos pesados en archivos, sin pegarlos en el encargo', 'Que los abra solo cuando los necesite.'],
              ['Dar el encargo con objetivo, dónde mirar, cuándo está hecho y límites', 'Todo lo que no podrá preguntar durante la tarea.'],
              ['Revisar la entrega y el relevo antes de dar nada por bueno', 'La verificación sigue siendo tuya.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: contexto pequeño y bien elegido',
          texto: [
            'Anthropic publicó un artículo de ingeniería sobre cómo construir agentes con contexto limitado. Propone el contexto más pequeño con señales de alto valor, cargar datos solo cuando hacen falta y, para tareas largas, tres técnicas: compactar, guardar notas fuera de la mesa y repartir en subagentes que devuelven un resumen.',
            'Son las tres piezas de esta lección: resumen de traspaso, nota de relevo y subagentes de la oficina. El contexto no se llena: se diseña.'
          ],
          fuente: { nombre: 'Anthropic Engineering · Effective context engineering for AI agents', url: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents', oficial: true },
          aprende: [
            'Un contexto pequeño y con señales de valor rinde más que uno lleno.',
            'Carga lo que haga falta en el momento; deja referencias, no volcados.',
            'Para tareas largas: compactar, notas fuera de la mesa y subagentes con resumen de vuelta.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'aqW68Is_Kj4',
          titulo: 'Evolving Claude APIs for Agents',
          canal: 'AI Engineer (charla de Katelyn Lesse, Anthropic)',
          idioma: 'en',
          oficial: true,
          porque: 'cómo Anthropic diseña la gestión del contexto para que un agente aguante tareas largas: herramientas que se cargan cuando hacen falta, memoria y limpieza del contexto. Es más técnico y corto (13 min); el de la lección 3 es el que conviene ver primero.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta persona prepara un agente para el Copiloto de People Analytics. Hay tres fallos.',
            lineas: [
              'CLAUDE.md incluye las 120 páginas de la política de ausencias pegadas completas.',
              'El encargo dice dónde están los datos y cuándo está hecho el trabajo.',
              'Cada vez que el agente termina, se cierra la sesión sin pedir nada por escrito.',
              'Cuando el agente da el resultado, se publica sin comprobar los totales.'
            ],
            fallos: [
              [0, 'Un archivo fijo enorme pesa en todas las sesiones, aunque la tarea no lo necesite.', 'Dejar en CLAUDE.md solo reglas y un mapa; la política, en un archivo que el agente abra cuando haga falta.'],
              [2, 'Sin relevo, la sesión siguiente empieza sin saber dónde quedó el trabajo.', 'Pedir informes/relevo.md al cerrar, con hecho, pendiente y cómo comprobar.'],
              [3, 'Un agente puede equivocarse con total seguridad: sin comprobación, el error llega al informe.', 'Pedir una comprobación en el encargo y repetirla con una cuenta rápida.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Qué papel de la mesa es cada cosa?',
      cajas: ['Instrucciones', 'Historial', 'Archivos', 'Resultados de herramientas'],
      items: [
        ['Las reglas del proyecto y tu petición de ahora', 0, 'Son las instrucciones de la respuesta.'],
        ['Todo lo que se dijo antes en la conversación', 1, 'Es el historial: sigue sobre la mesa.'],
        ['Una exportación de ausencias que subes', 2, 'Lo que subes tú es un archivo.'],
        ['El texto que devuelve una búsqueda hecha por Claude', 3, 'Es un resultado de herramienta.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Llevas una conversación larga y empiezas otra tarea distinta. ¿Qué haces?',
      o: [
        ['Pedirle a Claude que olvide lo anterior', false, 'No puede sacar papeles de la mesa por orden: siguen ahí.'],
        ['Seguir en la misma conversación, que ya tiene contexto', false, 'Los papeles viejos compiten con los nuevos y encarecen cada respuesta.'],
        ['Abrir una conversación nueva con solo lo que la tarea necesita', true, 'Una mesa nueva y limpia: más precisa y más barata.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena un mensaje con un documento largo y una pregunta.',
      pasos: [
        ['El documento, entre etiquetas con su título', 'Lo largo va arriba y delimitado.'],
        ['Las reglas de formato de la salida', 'Se fijan antes de preguntar.'],
        ['La orden de citar primero los fragmentos relevantes', 'Apoya las conclusiones en el texto.'],
        ['La pregunta concreta, al final', 'Lo último que lee es la tarea.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'RR. HH. · Una analista explica cómo prepara el contexto. ¿Qué frase es una mala práctica?',
      lineas: [
        'Sube solo el apartado de la política que responde a la pregunta.',
        'Pega siempre todo el manual del sistema de RR. HH., por si acaso.',
        'Pone la pregunta al final del mensaje.',
        'Pide citas antes de resumir.'
      ],
      fallo: 1,
      porque: 'Más papeles sin relación con la tarea distraen y encarecen cada turno.',
      arreglo: 'Subir solo el fragmento necesario y, si hace falta más, dejar que el agente lo busque.'
    },
    {
      tipo: 'elegir',
      p: 'Una conversación ya repite errores que corregiste y olvida el formato del principio. ¿Qué indica?',
      o: [
        ['Que la mesa está saturada y conviene compactar o empezar de nuevo con un resumen', true, 'Son señales típicas de una conversación larga que se ha degradado.'],
        ['Que Claude se ha estropeado y hay que esperar a mañana', false, 'No es un fallo del servicio: es un efecto del tamaño de la mesa.'],
        ['Que basta escribir las reglas en mayúsculas', false, 'Gritar no saca los papeles viejos de la mesa.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué haces con cada conversación?',
      cajas: ['Seguir', 'Compactar', 'Empezar de cero'],
      items: [
        ['Cinco mensajes y todo va bien en la misma tarea', 0, 'La mesa está limpia: no hace falta tocar nada.'],
        ['Dos horas de trabajo útil con mucho ruido, y decisiones que no quieres perder', 1, 'Resumir con criterio y seguir conserva el hilo.'],
        ['Terminas un informe y empiezas otro distinto', 2, 'Otra tarea merece una mesa nueva.'],
        ['Descubres que la hipótesis base era falsa', 2, 'Arrastrarla contamina lo siguiente: empezar con la conclusión correcta.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tu agente trabajó en una tabla de rotación todo el día (datos ficticios y agregados). Mañana lo retomará otra persona.',
      datos: [
        ['Estado', 'Una tabla terminada y otra a medias'],
        ['Memoria automática', 'Activada, con notas del proyecto'],
        ['CLAUDE.md', 'Reglas estables revisadas'],
        ['Riesgo', 'La sesión nueva no sabe qué falta']
      ],
      o: [
        ['Fiarte de que la memoria automática recogerá el estado exacto', false, 'La memoria automática guarda lo que el agente decide: no garantiza el estado del encargo.'],
        ['Pedir un relevo con hecho, pendiente, decisiones y cómo comprobar, y revisarlo', true, 'El estado queda escrito y se verifica antes de continuar.'],
        ['Pegar mañana toda la conversación de hoy en una sesión nueva', false, 'Llevas la mesa llena a la nueva y, además, puede que ya no la tengas.']
      ],
      experto: 'Lo estable en CLAUDE.md, el estado del encargo en un relevo revisado, y la memoria automática solo como ayuda.'
    },
    {
      tipo: 'elegir',
      p: 'Vas a encargar a un agente una tarea larga y no podrás responder dudas. ¿Qué incluyes en el encargo?',
      o: [
        ['Una frase corta; ya preguntará lo que le falte', false, 'En una tarea sin supervisión no puede preguntar: rellenará los huecos con suposiciones.'],
        ['Todos los datos pegados dentro del encargo', false, 'Llenas la mesa desde el primer paso: mejor decir dónde están.'],
        ['Objetivo, dónde mirar, cuándo está hecho, límites y qué dejar escrito al terminar', true, 'Es el contexto que se da una sola vez y debe bastar.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Un equipo describe cómo usa subagentes. Hay tres fallos.',
      lineas: [
        'Cada subagente recibe su archivo y su pregunta, y devuelve un resumen corto.',
        'El principal pide a cada subagente que le devuelva todo lo que ha leído, completo.',
        'Se usan cinco subagentes para una consulta que cabe en un chat.',
        'Los resúmenes se publican tal cual, sin revisarlos.'
      ],
      fallos: [
        [1, 'Devolver todo lo leído lleva el ruido a la mesa del principal y anula la ventaja.', 'Pedir solo un resumen con lo hallado y lo dudoso.'],
        [2, 'Para una consulta corta, los subagentes suman tokens y supervisión sin aportar.', 'Usar un chat; los subagentes compensan en tareas largas con partes independientes.'],
        [3, 'Un resumen puede omitir o deformar algo: sin revisión, el error llega al informe.', 'Contrastar los resúmenes con una muestra de los datos antes de fiarse.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Vas a preguntar por el motivo de las bajas voluntarias de un trimestre. ¿Qué contexto das?',
      o: [
        ['La tabla de bajas del trimestre, sin nombres, y la definición de rotación de tu empresa', true, 'Es lo que la pregunta necesita: el contexto justo.'],
        ['Todos los informes del año y el manual del sistema, por si acaso', false, 'Papeles sin relación con la tarea: distraen y encarecen cada respuesta.'],
        ['Solo la pregunta, sin datos, para que Claude use lo que sabe', false, 'Sin datos ni definición inventará o usará una definición genérica.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este encargo a un agente para que no necesite preguntarte nada.',
      original: 'Mira las exportaciones de ausencias y hazme una tabla.',
      modelo: 'OBJETIVO: tabla de ausencias por departamento y mes del primer semestre, para el informe de dirección. DÓNDE MIRAR: las exportaciones están en datos/ y la definición de absentismo está en CLAUDE.md; no leas otros archivos. HECHO CUANDO: existe informes/ausencias.md con la tabla y una comprobación de totales; si no cuadran, descríbelo sin corregir los datos. LÍMITES: sin nombres de personas; no modifiques nada fuera de informes/; si falta un dato, márcalo «pendiente». AL TERMINAR: escribe informes/relevo.md con hecho, pendiente y cómo comprobar.',
      mira: [
        'Dice para qué sirve el resultado.',
        'Indica dónde mirar y dónde no.',
        'Define cuándo está hecho y qué hacer si algo no cuadra.',
        'Pone límites y pide dejar el estado escrito.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres que un agente analice 12 exportaciones mensuales (datos ficticios) y compare el año completo.',
      datos: [
        ['Datos', '12 archivos grandes'],
        ['Mesa', 'El agente no puede cargarlos todos a la vez sin saturarse'],
        ['Soporte', 'CLAUDE.md con reglas y un mapa de carpetas'],
        ['Objetivo', 'Una comparación fiable']
      ],
      o: [
        ['Dar el mapa y repartir meses entre subagentes que devuelvan un resumen cada uno', true, 'Cada mesa se mantiene pequeña y el principal recibe solo lo importante.'],
        ['Pegar los 12 archivos en el encargo para que lo vea todo a la vez', false, 'Llenas la mesa antes de empezar: es lo contrario del contexto justo.'],
        ['Pedirle que resuma de memoria lo que recuerde de cada mes', false, 'No hay memoria entre sesiones: sin leer los archivos, inventaría.']
      ],
      experto: 'Mapa en lugar de volcado, subagentes con mesa propia y resúmenes de vuelta, y revisión humana al final.'
    }
  ],
  hazlo: {
    titulo: 'Tu guía de contexto para el Copiloto de People Analytics',
    minutos: 45,
    enunciado: 'Primero, elige una tarea real de tu trabajo con datos que sepas ficticios o agregados (por ejemplo, resumir comentarios de una encuesta). Segundo, lista qué papeles pondrías sobre la mesa y clasifícalos en imprescindible, útil y sobra. Tercero, escribe el mensaje con el orden correcto (documentos arriba con etiquetas, formato, pregunta al final). Cuarto, escribe el encargo para un agente con objetivo, dónde mirar, cuándo está hecho, límites y relevo. Quinto, define cuándo compactas, cuándo empiezas de cero y cuándo usas subagentes. Pega todo en el prompt para que Claude lo evalúe.',
    prompt: 'Actúa como arquitecto de IA que revisa la ingeniería de contexto de un equipo de People Analytics. Voy a pegarte mi guía. Evalúala con esta rúbrica y no la reescribas: señala.\n\nRÚBRICA: 1) Contexto justo: ¿clasifica lo imprescindible, lo útil y lo que sobra? 2) Orden: ¿documentos arriba con etiquetas, formato y pregunta al final? 3) Conversaciones largas: ¿señales y criterio claro para compactar o empezar de cero? 4) Encargo a un agente: ¿objetivo, dónde mirar, cuándo está hecho, límites y relevo? 5) Subagentes y búsqueda: ¿decide cuándo compensan y deja un mapa en lugar de volcar datos?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué riesgo de contexto no he previsto.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que mi empresa permite datos reales.\n\nMI GUÍA: [pega aquí tu clasificación de papeles, tu mensaje ordenado, tu encargo a un agente y tus criterios de compactación y subagentes]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu guía por ti.',
      'Un riesgo de contexto que no habías previsto.',
      'Una duda sobre lo que tu empresa permite, si faltaba ese dato.'
    ],
    rubrica: [
      [
        'Contexto justo',
        'Lo pone todo «por si acaso» o no clasifica.',
        'Separa lo imprescindible, lo útil y lo que sobra, y explica cada decisión.',
        'Y estima cuánto pesa cada papel y deja lo pesado en archivos que se abren al necesitarlos.'
      ],
      [
        'Orden del mensaje',
        'La pregunta va al principio o todo va mezclado.',
        'Documentos arriba con etiquetas, formato y pregunta al final.',
        'Y añade la orden de citar primero y una salida «no hay datos suficientes».'
      ],
      [
        'Conversaciones largas',
        'Sigue hasta que algo falla.',
        'Reconoce señales y decide entre compactar o empezar de nuevo.',
        'Y usa un resumen de traspaso revisado, con lo comprobado separado de lo supuesto.'
      ],
      [
        'Encargo a un agente',
        'Una frase vaga sin límites ni final.',
        'Objetivo, dónde mirar, cuándo está hecho y límites.',
        'Y qué hacer ante un dato que falta y un relevo escrito al cerrar.'
      ],
      [
        'Subagentes y búsqueda',
        'No distingue cuándo usarlos o los usa siempre.',
        'Los usa para partes independientes y pide un resumen de vuelta.',
        'Y deja un mapa en CLAUDE.md, valora el coste en tokens y revisa los resúmenes.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic Engineering · Effective context engineering for AI agents',
      url: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
      oficial: true,
      minutos: 25,
      busca: 'Qué es contexto, por qué es un recurso limitado, la carga justo a tiempo y las tres técnicas para tareas largas: compactación, notas y subagentes.'
    },
    {
      titulo: 'Claude Docs · Long context prompting tips',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 10,
      busca: 'Dónde colocar los documentos largos y la pregunta, cómo separar documentos con etiquetas y cómo pedir citas primero.'
    },
    {
      titulo: 'Claude Docs · Context windows',
      url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
      oficial: true,
      minutos: 10,
      busca: 'Qué es la ventana de contexto y qué cuenta dentro de ella; apunta qué dice sobre el límite de tu plan sin memorizar cifras.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se define un subagente y por qué tiene su propio contexto.'
    },
    {
      titulo: 'Claude Code · Manage costs effectively',
      url: 'https://code.claude.com/docs/en/costs',
      oficial: true,
      minutos: 12,
      busca: 'Cómo ver el uso, compactar y limpiar la conversación para gastar menos tokens.'
    },
    {
      titulo: 'Claude Code · Memory',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Qué se carga al empezar una sesión (CLAUDE.md y memoria automática) y cómo escribirlo corto.'
    }
  ],
  glosario: [
    ['Ventana de contexto (context window)', 'Tamaño máximo de la mesa de trabajo: lo que el modelo puede ver para responder.'],
    ['Token (token)', 'Trozo de texto con el que se mide la mesa: más o menos una palabra o parte de ella.'],
    ['Ingeniería de contexto (context engineering)', 'Decidir qué papeles se ponen sobre la mesa en cada paso.'],
    ['Etiquetas (tags)', 'Marcas como &lt;documento&gt; que delimitan cada parte de un mensaje.'],
    ['El contexto justo (just-enough context)', 'Dar lo que la tarea necesita: ni todo ni nada.'],
    ['Compactación (compaction)', 'Sustituir una conversación larga por un resumen de lo importante y seguir desde ahí.'],
    ['Resumen de traspaso (handover summary)', 'Texto revisado por ti con lo decidido y lo pendiente para empezar una conversación nueva.'],
    ['Carga justo a tiempo (just in time)', 'Dejar que el agente abra un archivo cuando lo necesita, en vez de dárselo antes.']
  ],
  repaso: [
    ['¿Qué cuatro tipos de papeles hay sobre la mesa en cada respuesta?', 'Instrucciones, historial, archivos y resultados de herramientas.'],
    ['¿Por qué una conversación larga cuesta más y rinde peor?', 'Cada respuesta relee toda la mesa, que crece con cada turno, y con más papeles el modelo recupera peor lo importante.'],
    ['¿En qué orden va un mensaje con documentos largos?', 'Documentos arriba con etiquetas, reglas de formato, orden de citar y la pregunta al final.'],
    ['¿Qué es el contexto justo?', 'Lo que esa tarea necesita: ni todo por si acaso ni tan poco que se invente.'],
    ['¿Compactar o empezar de cero?', 'Compactas si el hilo es útil y hay ruido; empiezas de cero si cambias de tarea o la base era errónea, con un resumen revisado.'],
    ['¿Qué debe llevar el encargo a un agente?', 'Objetivo, dónde mirar, cuándo está hecho, límites y qué dejar escrito al terminar.'],
    ['¿Qué aportan los subagentes y qué cuestan?', 'Mesa propia y resumen de vuelta; suman tokens y supervisión, así que compensan en tareas largas con partes independientes.']
  ],
  fuentes: [
    ['Anthropic Engineering · Effective context engineering for AI agents', 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents'],
    ['Claude Docs · Long context prompting tips', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Claude Code · Manage costs effectively', 'https://code.claude.com/docs/en/costs'],
    ['Claude Code · Slash commands', 'https://code.claude.com/docs/en/commands'],
    ['Claude Code · Memory', 'https://code.claude.com/docs/en/memory']
  ]
};
