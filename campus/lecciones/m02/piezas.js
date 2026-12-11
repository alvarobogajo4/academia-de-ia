// Tema 4.1 (módulo 02, id 02-01) · Anatomía de una instrucción profesional — FORMATO 10, rehecho el 2026-12-11 sobre la v7 del 2026-11-27.
// FUSIONA la lección antigua esquemas.js («Esquemas de prompt», id 02-02): sus esquemas reutilizables (corto, por secciones, con etiquetas, encargo a un agente) y la cadena
// (explorar, planificar, validar, ejecutar) pasan a las lecciones l3 y l4. Ese archivo no se toca aquí; lo retira quien coordina.
// Cuatro lecciones: (l1) la instrucción que se entiende sola: las cinco piezas y el para qué (HÁBITO «piezas» nace aquí),
// (l2) contexto, material y criterios de calidad, (l3) orden, extensión y esquemas reutilizables, (l4) instrucciones a un agente.
// Caso conductor: el informe de absentismo del tercer trimestre para el comité de planta (l1), la rotación para dirección (l2),
// el borrador de informe de desviaciones de gasto de finanzas (l3) y el informe mensual de altas y bajas con un agente (l4). Todo con datos ficticios.
// Analogía única: la instrucción es el encargo que le dejas a un compañero brillante que acaba de llegar y no puede preguntarte nada.
// Término «prompt»: se presenta como «instrucción (prompt)» en la primera pantalla; no se usan términos nuevos sin explicar.
// Usa lo explicado antes: chat, proyectos, memoria, archivos, skills y agentes en Cowork (Bloques 2 y 3); comprobar cifras (3.4).
// SIN VÍDEO: este encargo no añade pantallas video (la selección la hace otro agente). Sin capturas.
// Redactado SIN acceso a internet. Fuentes oficiales (URLs):
// - Anthropic · Prompting best practices: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
// - Anthropic · Prompt engineering overview: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
// - Anthropic · Building effective agents: https://www.anthropic.com/engineering/building-effective-agents
// - Anthropic · Effective context engineering for AI agents: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
// - Claude Code · Best practices: https://code.claude.com/docs/en/best-practices
// POR CONFIRMAR antes de publicar (afirmaciones concretas de producto o citas de Anthropic; las URLs vienen de la v7, verificadas el 2026-11-27 y no vueltas a abrir):
//  1. La guía de prompt engineering de Anthropic recomienda ser claro y directo y la regla del «compañero con poco contexto»: si se confundiría, Claude también (parafraseado, no literal).
//  2. Explicar el motivo de una instrucción mejora cómo se generaliza; ejemplo de la guía: no usar puntos suspensivos porque un lector de voz no sabe pronunciarlos (parafraseado).
//  3. Con documentos largos, el material arriba y la pregunta al final, con una mejora de hasta el 30 % en las pruebas de Anthropic (cifra de la v7: confirmar texto y cifra actuales).
//  4. La guía recomienda separar documentos, ejemplos e instrucciones con etiquetas (XML) y llamarlas siempre igual.
//  5. Los modelos recientes siguen las instrucciones con mucha precisión: hacen lo que se pide y no más (parafraseado de la guía; confirmar la formulación actual).
//  6. «Building effective agents»: el encadenamiento de prompts (prompt chaining) divide la tarea en pasos fijos con comprobaciones («gates») entre medias y cambia tiempo por precisión.
//  7. «Effective context engineering»: el contexto es un recurso finito y conviene el conjunto más pequeño de información de alta señal (el tema lo dice con palabras propias, sin cita literal).
//  8. Claude Code · Best practices: dar a Claude una forma de comprobar su trabajo y una definición de terminado (usado como práctica general; el tema no cita comandos).
//  9. Que Claude Cowork y los agentes consumen más que un chat corto (heredado de 3.10; confirmar redacción).
// 10. Las señales del test de tamaño, el orden de las piezas y los esquemas son criterio de trabajo del máster, no una norma de Anthropic.
// VERIFICADO el 2026-12-11: prueba del colega con poco contexto, ejemplo del lector de voz, etiquetas XML, modelos entrenados para seguir
//   instrucciones con precisión y «hasta un 30 %» con la pregunta al final (guía de buenas prácticas de prompting); encadenamiento con
//   comprobaciones (Building effective agents); contexto como recurso finito (context engineering). Matiz: Claude Code best practices destaca
//   dar a Claude una comprobación de aprobado o suspenso, no que sea «lo más útil» en general.
window.LECCIONES_V5['02-01'] = {
  id: '02-01',
  modulo: '02',
  orden: 1,
  formato: 10,
  etiqueta: '4.1',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Anatomía de una instrucción profesional',
  subtitulo: 'Las piezas que Claude necesita para acertar a la primera, en qué orden ponerlas y qué cambia cuando el encargo lo hace un agente',
  minutos: 56,
  dominios: ['D3'],
  portada: {
    podras: [
      'Escribir una instrucción completa con sus piezas: el para qué, el contexto, el material, la tarea, el formato, los criterios de calidad y los límites.',
      'Detectar los huecos de una instrucción antes de enviarla, con la prueba del compañero recién llegado.',
      'Elegir el esquema más corto que no deje huecos y reutilizarlo con tus propios casos.',
      'Dar un encargo a un agente que pueda trabajar solo y devolverte un informe que puedas comprobar.'
    ],
    porque: 'Quien consigue buenos resultados con Claude no tiene trucos: sabe encargar. Una instrucción bien montada ahorra rehacer el trabajo, hace que otra persona del equipo obtenga lo mismo y es la base de cualquier sistema con IA que un cliente pague. Por eso un consultor empieza siempre por aquí.',
    requisitos: [
      'Haber usado Claude en el chat con archivos y proyectos (Bloques 2 y 3).',
      'Saber qué es un agente (Bloque 3).'
    ],
    proyecto: 'Dejas en tu biblioteca tres instrucciones profesionales y un esquema de encargo a un agente: son las primeras piezas reutilizables del Copiloto de People Analytics.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La instrucción que se entiende sola',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un encargo de cinco minutos',
          texto: [
            'Miércoles, 16:40. La dirección de planta te reenvía el informe de absentismo del tercer trimestre, 12 páginas, con una línea: «Resúmemelo para el comité de mañana». Tú sabes algo que el correo no dice: el comité decidirá si refuerza el turno de noche y tendrá cinco minutos para el punto.',
            'Lo que le escribes a Claude se llama <strong>instrucción</strong> (en inglés, <em>prompt</em>). Y esa diferencia entre lo que te piden y lo que de verdad hace falta es justo lo que Claude no puede adivinar.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Adjuntas el informe y escribes solo «Resume este informe». ¿Qué es lo más probable?',
            o: [
              ['Un resumen correcto en general que no sirve para la decisión del comité', true, 'Sin saber para qué es, Claude resume lo que parece importante a cualquiera. No puede dar prioridad a lo que afecta al turno de noche.'],
              ['Un resumen malo porque la instrucción es corta', false, 'La extensión no es el problema: una instrucción corta puede ser perfecta si la tarea es sencilla. Lo que falta es información.'],
              ['Que Claude te pregunte para qué es el resumen', false, 'Puede pasar, pero no es lo habitual: lo normal es que haga lo que le pides y suponga el resto. Si quieres que pregunte, dilo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Claude es un compañero brillante que acaba de llegar',
          texto: [
            'Imagina que dejas el encargo a un compañero muy capaz que hoy es su primer día: no conoce tu empresa, ni al comité, ni el problema del turno de noche, y no puede preguntarte. Hará algo correcto, pero a su manera. Con Claude pasa lo mismo.',
            'Lo que no le das, lo <strong>supone</strong>. Y una suposición razonable no tiene por qué ser la tuya. Por eso, antes de enviar, pasa la <strong>prueba del compañero recién llegado</strong>: si él se confundiría con tu texto, Claude también.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Las cinco piezas, sobre todo el para qué',
          texto: [
            'Una instrucción completa responde a cinco preguntas. No hace falta etiquetarlas ni escribirlas en un orden fijo: basta con que estén. La que más se olvida es la primera, y es la que más rinde: <strong>el para qué</strong>, es decir, quién lo va a usar y qué decisión apoya.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['El para qué', 'Quién lo usa y qué decisión apoya. «El comité decide si refuerza el turno de noche.»'],
              ['La tarea', 'Un verbo y un entregable concretos. «Resume en cinco puntos.»'],
              ['El material', 'Lo que Claude va a leer. Mejor adjuntarlo que describirlo.'],
              ['El formato', 'Extensión, estructura, tono y tipo de archivo. «Cada punto con su cifra y su página.»'],
              ['Los límites', 'Qué no debe hacer y cuándo debe avisar. «Si algo no consta, dilo; no lo deduzcas.»']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Esta instrucción tiene cinco frases. ¿Qué pieza aporta cada una?',
            cajas: ['El para qué', 'La tarea', 'El material', 'El formato', 'Los límites'],
            items: [
              ['«Te adjunto el informe de absentismo del tercer trimestre.»', 2, 'Es lo que Claude va a leer.'],
              ['«El comité de planta decide si refuerza el turno de noche.»', 0, 'Dice quién lo usa y qué decisión apoya.'],
              ['«Resume lo que afecta a esa decisión.»', 1, 'Un verbo y un entregable.'],
              ['«En cinco puntos, cada uno con su cifra y su página.»', 3, 'Fija extensión y estructura.'],
              ['«Si algo no consta, dilo; no lo deduzcas.»', 4, 'Dice qué no hacer y cómo avisar.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'La instrucción completa, pieza a pieza',
          intro: 'Así queda el encargo del comité. Al unir los trozos sale la instrucción entera.',
          partes: [
            ['Te adjunto el informe de absentismo del tercer trimestre (12 páginas).\n', 'Material', 'Adjuntado, no descrito: Claude trabaja sobre el original.'],
            ['Lo presentaré en cinco minutos al comité de planta, que debe decidir si refuerza el turno de noche.\n', 'El para qué', 'Quién lo usa, cuánto tiempo tiene y qué se decide.'],
            ['Resume en cinco puntos lo que afecta a esa decisión, ', 'Tarea', 'El verbo y lo que debe entregar, ya filtrado por la decisión.'],
            ['cada uno con su cifra y la página de donde sale.\n', 'Formato', 'Permite comprobar cada punto en segundos.'],
            ['Si algo no consta en el informe, dilo; no lo deduzcas.', 'Límite', 'Evita que rellene huecos sin que lo notes.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Una regla con su motivo vale más',
          texto: [
            'Una regla sola solo funciona en los casos que imaginó quien la escribió. «No uses puntos suspensivos» es una regla. «Un lector de voz leerá la respuesta y no sabe pronunciar los puntos suspensivos» es la misma regla con su motivo.',
            'Con el motivo, Claude entiende la intención y la aplica a casos parecidos que no habías previsto, como evitar también los símbolos raros. Por eso, cuando pongas un límite, añade «porque…».'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En esta instrucción para un correo a la plantilla, ¿qué línea es demasiado vaga?',
            lineas: [
              'Es un aviso para toda la plantilla de la fábrica, sobre el cambio de turno del lunes.',
              'Mira lo del turno y haz algo.',
              'Tono cercano, menos de 80 palabras.',
              'Si falta alguna fecha, pregúntamela.'
            ],
            fallo: 1,
            porque: '«Mira» y «haz algo» no dicen qué entregar: el compañero recién llegado no sabría si resumir, avisar o analizar.',
            arreglo: '«Redacta el aviso del cambio de turno del lunes.»'
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: sé claro y directo',
          texto: [
            'La guía de Anthropic para escribir instrucciones empieza por una idea sencilla: sé claro y directo, y trata a Claude como a un colega capaz que no conoce tu situación. Su prueba es la misma que has aprendido: enseña tu instrucción a una persona con poco contexto y mira si se confunde.',
            'Añade que los modelos recientes hacen lo que pides con precisión, no lo que tenías en mente. Si quieres más (opciones, preguntas, un enfoque), hay que pedirlo.'
          ],
          fuente: { nombre: 'Anthropic · Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', oficial: true },
          aprende: [
            'La prueba del colega con poco contexto se hace antes de enviar.',
            'Claude hace lo que pides: lo que no pides, no lo hace.',
            'Un motivo junto a la regla ayuda a generalizarla.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'ysPbXH0LpIE',
          titulo: 'Prompting 101',
          canal: 'Anthropic',
          idioma: 'en',
          oficial: true,
          porque: 'cómo dos personas de Anthropic construyen en vivo un prompt real, pieza a pieza (estructura desde el minuto 4, contexto desde el 5:40). Es el mejor para ver las piezas de esta lección en acción; el de agentes de la lección 4 sirve para el paso siguiente.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿Cuál de estas instrucciones pasa la prueba del compañero recién llegado?',
            o: [
              ['«Prepárame lo del absentismo para mañana.»', false, '«Lo del absentismo» y «mañana» solo tienen sentido para ti: un recién llegado no sabría qué entregar ni para quién.'],
              ['«Eres un experto en absentismo. Haz el mejor resumen posible.»', false, 'El superlativo no da información. Sigue sin saber para qué es ni para quién.'],
              ['«Resume el informe adjunto en cinco puntos para el comité de planta, que decide si refuerza el turno de noche.»', true, 'Dice qué, para quién y qué decisión apoya: alguien sin contexto podría hacerlo.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Contexto, material y criterios de calidad',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El contexto: lo que pasó antes de tu encargo',
          texto: [
            'El para qué dice qué decisión apoya el texto. El <strong>contexto</strong> (<em>context</em>) cuenta la situación que hay detrás: qué ha pasado, qué ya se decidió, qué sabe el lector y qué no. Es la pieza que convierte una instrucción buena en una profesional.',
            'Ejemplo: «Dirección ya vio la rotación general y la dio por buena; lo que no ha visto es la de las áreas de menos de 30 personas». Con eso, Claude no repite lo conocido y va a lo nuevo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'El material: adjuntar, separar y poner primero',
          texto: [
            'El <strong>material</strong> es lo que Claude lee: informes, tablas, correos. Se adjunta en lugar de describirlo, y solo las páginas que hacen falta. Si pegas varios textos en el mismo mensaje, sepáralos con <strong>etiquetas</strong> (<em>tags</em>), unas marcas como &lt;politica&gt;…&lt;/politica&gt; que dicen qué es cada texto.',
            'Con documentos largos, la guía de Anthropic recomienda ponerlos arriba y la pregunta al final. Así Claude lee todo antes de saber qué se le pide a continuación.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Vas a pegar en un mismo mensaje la política de teletrabajo y un borrador de correo, y pedir que Claude los compare. ¿Qué haces?',
            o: [
              ['Pego los dos textos seguidos y escribo la petición entre ellos', false, 'Claude puede confundir cuál es la política y cuál es el borrador, y dónde empieza tu petición.'],
              ['Pongo cada texto en su etiqueta, y al final la petición: «revisa el borrador contra la política»', true, 'Cada texto queda identificado por su nombre y la petición se puede referir a ellos sin ambigüedad.'],
              ['Los describo con mis palabras para que sea más corto', false, 'Describir pierde detalles: Claude trabajaría sobre tu resumen y no sobre los textos reales.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los criterios de calidad: cómo sabrás que está bien',
          texto: [
            'Los <strong>criterios de calidad</strong> (<em>quality criteria</em>) dicen cómo es un buen resultado y, sobre todo, cómo lo vas a comprobar. Tienen que ser algo que tú puedas mirar, no una opinión de Claude sobre su propio trabajo.',
            '«Que esté completo y bien hecho» no sirve: Claude siempre dirá que sí. «Cada cifra con su página y los totales por área suman el total del informe» sí sirve: lo compruebas en dos minutos, como viste en 3.4.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En un encargo de rotación por área, ¿qué criterio de calidad no se puede comprobar?',
            lineas: [
              'La suma de bajas por área coincide con el total de la exportación.',
              'Ningún grupo mostrado tiene menos de cinco personas.',
              'Las conclusiones son claras y completas.',
              'Cada cifra indica de qué columna sale.'
            ],
            fallo: 2,
            porque: '«Claras y completas» es una opinión: no hay forma de verificarla y Claude siempre dirá que lo están.',
            arreglo: '«Cada conclusión cita su cifra y se puede reproducir con la tabla adjunta.»'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Resumen de rotación para dirección, con las siete piezas',
          donde: 'chat',
          situacion: 'Dirección pide entender dónde se concentra la rotación del año. Trabajas con una exportación ficticia seudonimizada (departamento, fechas de alta y baja, motivo), sin nombres. La adjuntas al chat.',
          piezas: [
            [
              'OBJETIVO: voy a presentar a dirección, en cinco minutos, dónde se concentra la rotación de 2026, para que decidan en qué áreas actuar primero.',
              'Dice quién lo usa, cuánto tiempo tiene y qué decide: es el para qué.',
              'Sale un análisis general y equilibrado que no ayuda a elegir áreas.'
            ],
            [
              'CONTEXTO: dirección ya vio la rotación total de la empresa y la dio por buena. Lo que no conoce es el detalle por departamento ni los motivos de baja.',
              'Evita repetir lo conocido y apunta a lo nuevo.',
              'Claude gasta el espacio en la rotación total, que ya saben.'
            ],
            [
              'DATOS: te adjunto la exportación de altas y bajas de 2026, seudonimizada. Úsala como única fuente.',
              'Señala qué es la fuente y que no se usa nada más.',
              'Mezcla cifras de su memoria o inventa cifras de «mercado».'
            ],
            [
              'TAREA: calcula la rotación por departamento y trimestre, explica la fórmula que usas y señala los tres departamentos donde más se concentra.',
              'Un verbo y un entregable, con la fórmula a la vista para poder comprobarla.',
              'Cifras sin fórmula: no puedes saber cómo se calcularon.'
            ],
            [
              'FORMATO: una tabla y tres conclusiones de una línea, cada una con su cifra.',
              'Se lee en el tiempo que tiene dirección.',
              'Sale una página de texto corrido que nadie lee en cinco minutos.'
            ],
            [
              'CRITERIOS DE CALIDAD: la suma de bajas por departamento coincide con el total de la exportación y ningún grupo mostrado tiene menos de cinco personas.',
              'Convierte «está bien» en algo que compruebas tú.',
              'Aceptas un «está bien» que no has podido verificar.'
            ],
            [
              'LÍMITES: si ves fechas incoherentes o grupos pequeños, avísame antes de calcular. No saques conclusiones sobre personas concretas. Al terminar, dime lo que no has podido comprobar.',
              'Frena la invención, protege a las personas y te dice dónde mirar.',
              'Claude corrige los datos en silencio o muestra grupos que identifican a alguien.'
            ]
          ],
          descartado: [
            ['«Analiza esta exportación de bajas y dame conclusiones»', 'Falta el para qué, el formato y la forma de comprobarlo: Claude entrega algo correcto en general y no lo puedes verificar.'],
            ['Un párrafo de media página con todo mezclado', 'La instrucción se vuelve ilegible y no sabes qué pieza falta. Separar por piezas permite revisar y reutilizar.']
          ],
          verifica: [
            'Recalcula una cifra con la exportación (una suma o un porcentaje) y compárala con la que da Claude.',
            'Comprueba que la suma por departamento coincide con el total de la exportación.',
            'Revisa lo que Claude dice que no pudo comprobar y decide si lo compruebas tú.',
            'Pasa la prueba del compañero recién llegado: ¿se entendería sin preguntarte?'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Esta instrucción de finanzas mezcla piezas. ¿A cuál pertenece cada frase?',
            cajas: ['Contexto', 'Material', 'Criterio de calidad', 'Límite'],
            items: [
              ['«El comité ya aprobó el presupuesto general y solo discute las desviaciones.»', 0, 'Cuenta la situación previa: qué se decidió y qué falta.'],
              ['«Usa solo el archivo de gastos del trimestre adjunto.»', 1, 'Señala la fuente de trabajo.'],
              ['«Los totales por centro de coste deben sumar el total del archivo.»', 2, 'Es una comprobación que puedes hacer tú.'],
              ['«Si un importe no consta, escribe "no consta"; no lo estimes.»', 3, 'Dice qué no hacer ante un hueco.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los límites: qué no hacer y cuándo parar',
          texto: [
            'Los <strong>límites</strong> (<em>constraints</em>) tienen tres usos: lo que Claude no debe hacer, lo que no debe tocar y cuándo debe pararse a avisar. «Si no consta, dilo; no lo deduzcas» es el más barato y el que más evita sorpresas.',
            'Añade siempre el motivo: «No cites cifras de otras fuentes, porque el comité solo acepta datos del sistema de RR. HH.». Con motivo, el límite se aplica también a casos que no habías pensado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Instrucción para un resumen de ausencias del comité. Hay cuatro fallos.',
            lineas: [
              'Hazme un resumen de las ausencias para el comité.',
              'Usa lo que sepas del sector si falta algún dato.',
              'Entrega un texto largo, mejor cuanto más completo.',
              'Terminado cuando esté bien hecho.',
              'Adjunto la tabla de ausencias por área del trimestre.',
              'Si algún grupo tiene menos de cinco personas, avísame y no lo muestres.'
            ],
            fallos: [
              [0, 'No dice qué decide el comité ni qué entregar: falta el para qué.', 'Añadir la decisión («el comité decide si refuerza la cobertura de noche») y un verbo con entregable.'],
              [1, 'Permite rellenar huecos con datos externos no verificados.', 'Usar solo la tabla adjunta y escribir «no consta» si falta algo.'],
              [2, 'El formato es vago y premia la extensión, no el uso.', 'Fijar formato: una tabla y tres conclusiones con su cifra.'],
              [3, 'El criterio de calidad es una opinión que no puedes comprobar.', '«Los totales por área suman el total de la tabla adjunta.»']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Orden, extensión y esquemas reutilizables',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'En qué orden se escriben las piezas',
          texto: [
            'No hay un orden obligatorio, pero sí uno que funciona. Si hay un documento largo: primero el material, después el para qué y el contexto, la tarea y, al final, formato, criterios y límites. Si no hay material largo: empieza por el para qué.',
            'La tarea va cerca del final porque es lo último que Claude lee antes de ponerse a trabajar. Y los límites van pegados al final porque son lo que más conviene que no se olvide.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Posición', 'Pieza', 'Motivo'],
            filas: [
              ['1', 'Material (si es largo)', 'Se lee entero antes de saber qué se pide'],
              ['2', 'El para qué y el contexto', 'Fijan el enfoque del trabajo'],
              ['3', 'La tarea', 'Lo último que lee antes de empezar'],
              ['4', 'Formato, criterios y límites', 'Cierran el encargo y se pueden revisar de un vistazo']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena las piezas de una instrucción con una tabla de gastos adjunta de 60 filas.',
            pasos: [
              ['Material: la tabla de gastos del trimestre', 'Lo largo va primero, para que Claude lo lea completo.'],
              ['El para qué y el contexto: el comité decide dónde recortar', 'Fija el enfoque antes de pedir nada.'],
              ['La tarea: calcula la desviación por centro de coste', 'Es lo que Claude hará, con todo lo anterior ya leído.'],
              ['Formato y criterios: tabla, y totales que suman el de la tabla', 'Dice cómo debe quedar y cómo lo compruebas.'],
              ['Límites: si falta un importe, escribe «no consta»', 'Cierra con lo que no debe olvidar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La extensión la decide la complejidad, no la importancia',
          texto: [
            'Un correo de tres líneas para convocar al comité es urgente y se pide en dos frases. Un informe rutinario con diez reglas de formato no. Lo que alarga la instrucción es la <strong>complejidad</strong>: cuántas reglas hay, cuánto material y cuántos pasos.',
            'Cada línea que añades compite por la atención de Claude: lo que sobra resta fuerza a lo que importa. Busca el esquema más corto que no deje huecos. Y si cada día repites el mismo contexto, ese contexto va en un proyecto, no en el mensaje.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro esquemas para reutilizar',
          texto: [
            'Un <strong>esquema</strong> (<em>template</em>) es una instrucción con huecos que rellenas cada vez. Con cuatro cubres casi todo: elegir bien el esquema es parte del oficio.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Corto', 'Verbo, qué, para quién y formato. Para consultas y tareas sin reglas ni material.'],
              ['Por secciones', 'Objetivo, contexto, material, reglas con su motivo y formato. Para muchas reglas o varios archivos.'],
              ['Con etiquetas', 'Cada texto en su etiqueta y la petición al final. Para mezclar documentos en un mensaje.'],
              ['Encargo a un agente', 'Objetivo, criterio de terminado, qué no tocar e informe final. Para trabajo sin ti delante (lección 4).']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro encargos de tu semana. ¿Qué esquema pide cada uno?',
            cajas: ['Corto', 'Por secciones', 'Con etiquetas', 'Encargo a un agente'],
            items: [
              ['Reformular en tono cercano el aviso de cambio de horario de la cafetería', 0, 'Una tarea sin reglas ni material que separar.'],
              ['Presentación de resultados de la encuesta de clima: 12 diapositivas, plantilla de marca, lenguaje para mandos', 1, 'Muchas reglas de formato y de público: secciones con su motivo.'],
              ['Comparar el convenio con el borrador de la política de teletrabajo y señalar contradicciones', 2, 'Dos documentos en el mismo mensaje: cada uno en su etiqueta.'],
              ['Revisar cada mes la carpeta de exportaciones y preparar el informe de altas y bajas de los meses que falten', 3, 'Lo hará sin ti delante: necesita criterio de terminado, límites e informe final.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuando no cabe en una instrucción: encadenar',
          texto: [
            'Algunos encargos no mejoran por escribirlos mejor, porque son demasiado grandes. Tres señales: el resultado no cabe en una frase, no sabrías cómo comprobarlo y mezcla trabajos distintos (entender datos, calcular y redactar). Si fallan dos, <strong>encadena</strong>: parte el encargo en pasos pequeños.',
            'Una cadena profesional tiene cuatro pasos: explorar (describir el material sin calcular), planificar (proponer opciones y elegir tú), validar (qué podría salir mal) y ejecutar (hacerlo, con criterio de terminado).'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'La cadena de cuatro pasos',
          nodos: [
            ['Tú', 'Decides y compruebas'],
            ['Explorar', 'Entiende el material'],
            ['Planificar', 'Propone opciones'],
            ['Ejecutar', 'Hace y demuestra']
          ],
          pasos: [
            [0, 1, 'Pides que describa columnas, escalas y datos raros, sin calcular', 'Si Claude da por hecho qué significa una columna, cada cifra posterior arrastra el error.'],
            [1, 0, 'Te devuelve lo que ha visto y tú lo corriges', 'Revisas en minutos, antes de que el error se propague.'],
            [0, 2, 'Le pides tres opciones de análisis, con su esfuerzo', 'La decisión sobre qué hacer es tuya: Claude no sabe cuánto tiempo tienes.'],
            [0, 3, 'Eliges, preguntas qué podría fallar y fijas «terminado cuando…»', 'Un criterio verificable convierte «¿está bien?» en una comprobación.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '«Revisa todas las políticas de RR. HH. y actualízalas a la nueva normativa.» ¿Qué haces?',
            o: [
              ['Escribir un esquema por secciones muy bien hecho', false, 'La forma no cambia el tamaño: no cabe en una frase, no sabrías comprobarlo y mezcla leer normativa, comparar y redactar.'],
              ['Lanzarlo a un agente para no partir la tarea', false, 'Un agente también necesita pasos comprobables. Delegar algo gigante sin control es la forma más rápida de obtener algo que no puedes revisar.'],
              ['Encadenar: primero qué políticas hay y qué cambia en cada una; después, una a una', true, 'Falla las tres señales. Partirla deja un punto de revisión en cada paso.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: pasos con puntos de control',
          texto: [
            'Anthropic describe el encadenamiento de instrucciones (<em>prompt chaining</em>) en su guía sobre agentes: la tarea se divide en pasos, cada uno trabaja con el resultado del anterior y entre medias puede haber una comprobación que detiene la cadena si algo no cuadra.',
            'Es un intercambio claro: tardas algo más, pero cada paso es más fácil y tienes un punto donde corregir.'
          ],
          fuente: { nombre: 'Anthropic · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Se cambia tiempo por precisión: compensa cuando una cifra mal dada cuesta credibilidad.',
            'Cada paso termina en algo que revisas en minutos.',
            'Si falla un paso, repites ese paso, no todo.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Revisar un borrador contra una política, con etiquetas',
          donde: 'chat',
          situacion: 'En finanzas, el borrador del informe de desviaciones de gasto debe cumplir la política de presentación de informes. Pegas ambos textos ficticios en el chat, cada uno en su etiqueta.',
          piezas: [
            [
              '<politica>\n[texto de la política de presentación de informes]\n</politica>',
              'Delimita el primer texto y le da un nombre al que la petición puede referirse.',
              'Claude no distingue dónde acaba la política y empieza el borrador.'
            ],
            [
              '<borrador>\n[texto del informe de desviaciones]\n</borrador>',
              'Segundo texto, separado: se revisa contra el primero.',
              'Claude puede corregir la política en lugar del borrador.'
            ],
            [
              'OBJETIVO: el borrador va mañana al comité de dirección y no puede contradecir la política. Revisa el &lt;borrador&gt; contra la &lt;politica&gt;.',
              'Dice el para qué y la tarea con el nombre de cada etiqueta, al final del mensaje.',
              'Hace una revisión de estilo general que no era lo que necesitabas.'
            ],
            [
              'FORMATO: una tabla con tres columnas: frase del borrador, apartado de la política que incumple y corrección propuesta.',
              'Cada hallazgo se puede localizar y comprobar.',
              'Comentarios sueltos sin cita, imposibles de verificar.'
            ],
            [
              'CRITERIO Y LÍMITES: si no hay contradicciones, dilo. Cita siempre las frases literales. No modifiques la política y no uses ninguna otra norma, porque solo esta es la vigente.',
              'Define qué hacer si no hay nada y evita que aplique reglas ajenas.',
              'Inventa fallos para parecer útil o cita normas que no existen en tu empresa.'
            ]
          ],
          descartado: [
            ['«Revisa esto con las normas de siempre y dime qué está mal», con los dos textos pegados uno tras otro', 'Claude no sabe cuáles son «las normas de siempre» ni qué texto es cuál: supone las dos cosas.'],
            ['Pedir que reescriba directamente el informe', 'Primero se detectan las contradicciones y se comprueban; reescribir a ciegas esconde los cambios.']
          ],
          verifica: [
            'Abre la política y comprueba que cada apartado citado existe y dice lo que afirma Claude.',
            'Verifica que cada frase citada del borrador es literal.',
            'Si dice que no hay contradicciones, busca tú dos puntos de la política y comprueba el borrador.',
            'Guarda el esquema con las etiquetas para el próximo informe: solo cambian los textos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe esta petición con el esquema que corresponda. Inventa los datos que necesites, siempre ficticios.',
            original: 'Analiza los datos de plantilla y dame conclusiones y recomendaciones.',
            modelo: 'Paso 1, explorar: te adjunto la exportación de plantilla de 2026 (ficticia). Dime qué columnas hay, qué escalas usa cada una, cuántas personas hay por área y qué datos faltan o parecen raros. No calcules nada todavía.\n\nPaso 2, planificar: propón tres análisis para el comité (básico, intermedio, completo), cada uno con su pregunta, sus cálculos y su esfuerzo. Espera mi elección.\n\nPaso 3, ejecutar (tras elegir): haz el análisis elegido. Terminado cuando el número de personas por área coincide con la exportación y ningún grupo mostrado tiene menos de cinco. Al terminar, dime lo que no has podido comprobar.',
            mira: [
              'Parte el encargo en pasos con un objetivo único.',
              'El primer paso explora sin calcular.',
              'Deja la elección de opciones a la persona.',
              'El último paso tiene un criterio de terminado que se puede comprobar.'
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Instrucciones a un agente',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En un chat, tú corriges sobre la marcha: si Claude entiende mal, lo ves y lo arreglas con otro mensaje. Con un agente, el encargo se hace una vez y el agente trabaja solo, durante minutos u horas, tomando decisiones sin ti. Si el encargo tiene un hueco, no lo notas hasta que ya está hecho.',
            'Por eso, con un agente pesan más cuatro piezas: el objetivo, los límites, el criterio de «hecho» y el formato del informe final. Tres de ellas ya las conoces; el criterio de «hecho» y el informe son los nuevos.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Un encargo, un agente que trabaja solo',
          encargo: 'Encargo: cada mes, preparar el informe de altas y bajas del sistema de RR. HH. con las tablas de la carpeta',
          jefe: { nombre: 'el agente', hace: 'lee las tablas, calcula y escribe el informe sin preguntarte en el camino' },
          equipo: [
            ['Comprobador', 'cuadra los totales del informe contra la exportación original']
          ],
          carpeta: ['datos/originales/', 'informes/'],
          pasos: [
            ['encargo', 'Tú dejas el encargo completo, una sola vez', 'No hay conversación para corregir: lo que no escribes, el agente lo decide por su cuenta.'],
            ['trabajan', 'El agente lee, calcula y redacta', 'Cada decisión se toma sin ti: por eso los límites (qué no tocar) importan más que en un chat.'],
            ['informes', 'Deja el informe y su comprobación en informes/', 'El formato del informe final es lo único que ves: debe decir qué hizo y qué no pudo comprobar.'],
            ['entrega', 'Tú revisas contra el criterio de «hecho»', 'Sin un criterio comprobable, solo te queda creer su palabra.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿Qué pieza pesa más al pasar de un chat a un agente que trabajará solo?',
            o: [
              ['El tono: un agente necesita instrucciones más amables', false, 'El tono no cambia por ser un agente. Lo que cambia es que ya no puedes corregir sobre la marcha.'],
              ['Los límites, el criterio de «hecho» y el informe final: lo que antes corregías tú al leer', true, 'Sin ti delante, estas piezas sustituyen tu corrección a mitad de camino.'],
              ['El tamaño: un agente exige instrucciones lo más largas posible', false, 'La extensión sigue dependiendo de la complejidad. Más texto no sustituye a un criterio comprobable.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El encargo a un agente, en cuatro bloques',
          texto: [
            'Un buen encargo a un agente tiene cuatro bloques. «Objetivo»: el resultado final en una frase, con alcance. «Terminado cuando»: las comprobaciones que tú harás. «No hagas»: lo que no puede tocar, con su motivo. «Al terminar»: el informe que debe dejarte.',
            'El criterio de «terminado» es el más importante: es lo que separa un agente que dice «ya está» de uno que te demuestra que está. Y el informe final es tu ventana: sin él, no sabes qué hizo.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'El encargo mensual de altas y bajas (ficticio)',
          intro: 'Al unir los trozos sale el encargo entero. Cada bloque responde a una duda que un agente no puede consultarte.',
          partes: [
            ['OBJETIVO: que el informe de altas y bajas de enero incluya todas las personas de la exportación.\n\n', 'Objetivo', 'Una frase con alcance: qué mes y qué documento.'],
            ['TERMINADO CUANDO: cada alta y baja de la exportación aparece en el informe y los totales coinciden.\n\n', 'Terminado cuando', 'Algo que se comprueba, no una opinión.'],
            ['NO HAGAS: no modifiques datos/originales/ ni cambies la plantilla del informe, porque la define otro equipo.\n\n', 'No hagas', 'Límite con motivo: el agente no puede preguntar si se puede.'],
            ['AL TERMINAR: dime cuántas personas faltaban, cuáles eran y cómo lo has comprobado.', 'Informe final', 'Lo que ves tú: qué hizo, qué encontró y cómo lo verificó.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En el encargo a un agente, ¿qué línea impide aceptar el resultado con garantías?',
            lineas: [
              'OBJETIVO: que el informe de bajas de febrero incluya todas las bajas de la exportación.',
              'TERMINADO CUANDO: el informe esté completo y bien hecho.',
              'NO HAGAS: no modifiques los archivos originales, porque son la fuente de verdad.',
              'AL TERMINAR: dime qué has hecho y qué no has podido comprobar.'
            ],
            fallo: 1,
            porque: '«Completo y bien hecho» es una opinión del propio agente: siempre dirá que sí.',
            arreglo: '«Terminado cuando el total de bajas del informe coincide con el de la exportación.»'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Encargar a un agente el informe mensual de altas y bajas',
          donde: 'agente',
          situacion: 'Cada mes llega una exportación ficticia del sistema de RR. HH. y hay que actualizar el informe de altas y bajas. Se lo dejas a un agente (por ejemplo, en Cowork) con acceso a una carpeta de trabajo. No hay datos reales de personas.',
          piezas: [
            [
              'OBJETIVO: que el informe de altas y bajas del mes de [mes] incluya todas las personas de la exportación, para que People Analytics lo presente al comité el día [fecha].',
              'Resultado, alcance y para qué en una frase: el agente sabe a qué da prioridad.',
              'Genera un informe genérico y llega sin la fecha límite en mente.'
            ],
            [
              'ARCHIVOS: lee primero datos/exportacion-[mes].xlsx y la plantilla informes/plantilla.docx. Usa solo estos archivos.',
              'Delimita la fuente y evita que busque o invente en otro lado.',
              'Usa datos de otro mes o cifras que no están en la exportación.'
            ],
            [
              'TERMINADO CUANDO: cada alta y baja de la exportación aparece en el informe, los totales por área suman el total de la exportación y ningún grupo mostrado tiene menos de cinco personas.',
              'Criterio verificable: tú lo compruebas sin fiarte de su palabra.',
              'El agente declara «terminado» sin pruebas.'
            ],
            [
              'NO HAGAS: no modifiques datos/originales/ ni la plantilla, porque la define otro equipo. No envíes nada a nadie. Si algo bloquea o no se puede deshacer, para y pregunta.',
              'Límites con motivo y una regla de parada: sustituyen a tu corrección a mitad de camino.',
              'Cambia el original o envía el informe sin revisión.'
            ],
            [
              'CÓMO TRABAJAR: primero propón un plan breve y espera mi visto bueno. Después avanza por pasos y comprueba cada uno.',
              'Un punto de control antes de gastar tiempo en lo equivocado.',
              'Trabaja una hora en una dirección que no querías.'
            ],
            [
              'AL TERMINAR: dime qué has hecho, cuántas personas faltaban y cuáles, cómo has comprobado los totales y qué no has podido comprobar.',
              'El informe final es tu ventana: te dice qué mirar.',
              'Solo recibes «hecho» y no sabes qué revisar.'
            ]
          ],
          descartado: [
            ['«Actualiza el informe de altas y bajas de enero»', 'Parece un encargo pero no tiene criterio de terminado, límites ni informe final: el agente decide todo por su cuenta.'],
            ['Dejarlo enviar el informe directamente al comité', 'Un envío no se deshace. El agente prepara, una persona revisa y envía.']
          ],
          verifica: [
            'Abre la exportación y recalcula el total de altas y de bajas: debe coincidir con el informe.',
            'Mira el plan antes de dar el visto bueno: ¿usa los archivos que tú dijiste?',
            'Comprueba que los originales no han cambiado (fecha de modificación).',
            'Lee la lista de «lo que no he podido comprobar» y decide qué verificas tú.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuánto cuesta y cuándo compensa un agente',
          texto: [
            'Un agente gasta más uso que un chat corto y exige supervisión: debes escribir bien el encargo y revisar el resultado. Compensa en tareas repetidas y bien delimitadas, como el informe mensual. En un trabajo que haces una sola vez o que no sabes cómo quieres, basta el chat.',
            'Regla práctica: si no puedes escribir el criterio de «hecho» en una frase, todavía no estás listo para delegarlo. Empieza en el chat, aprende cómo debe quedar y, cuando se repita, conviértelo en encargo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Finanzas · Un equipo quiere que un agente concilie cada semana los pagos con las facturas y avise a los proveedores con diferencias.',
            datos: [
              ['Frecuencia', 'Semanal'],
              ['Fuente', 'Exportación de pagos y archivo de facturas'],
              ['Criterio de hecho', 'Sin definir'],
              ['Acción final', 'Mensajes a proveedores']
            ],
            o: [
              ['Dejarlo ya: es semanal y repetido, compensa', false, 'Falta el criterio de «hecho» y un envío a terceros no se recoge. La repetición no sustituye al control.'],
              ['Definir primero el criterio de «hecho», límites y informe; que el agente solo prepare la lista y una persona envíe los mensajes', true, 'El agente trabaja solo en lo que se puede comprobar; lo que sale hacia fuera lo aprueba una persona.'],
              ['No usar un agente: para algo semanal basta hacerlo a mano', false, 'Una tarea repetida y delimitada es donde más compensa un agente, con límites y revisión.']
            ],
            experto: 'Un agente debe poder demostrar que ha terminado y no puede hacer nada irreversible sin aprobación. Primero el criterio; después el agente.'
          }
        },
        {
          tipo: 'video',
          youtube: 'XSZP9GhhuAc',
          titulo: 'Prompting for Agents',
          canal: 'Anthropic',
          idioma: 'en',
          oficial: true,
          porque: 'cómo cambia escribir para un agente frente a un chat, contado por el equipo de Anthropic: fíjate en cómo le dan al agente el objetivo, los límites y una forma de saber que ha terminado. Complementa al vídeo de la lección 1: aquel enseña a construir un prompt; este, a delegar un trabajo entero.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Encargo a un agente para actualizar el panel de ausencias. Hay cuatro fallos.',
            lineas: [
              'Objetivo: actualiza el panel de ausencias.',
              'Archivos: mira lo que haya en la carpeta compartida.',
              'Terminado cuando: el panel quede actualizado y se vea bien.',
              'No hagas: nada raro.',
              'Al terminar: avísame con un mensaje cuando acabes.',
              'Si algo bloquea o no se puede deshacer, para y pregunta.'
            ],
            fallos: [
              [0, 'No dice qué periodo, qué fuente ni para qué: el agente decide el alcance.', 'Fijar mes, archivo de origen y la reunión para la que se necesita.'],
              [1, '«Lo que haya» deja que use archivos no previstos.', 'Nombrar los archivos y decir que usa solo esos.'],
              [2, '«Se vea bien» no se puede comprobar.', '«Los totales por área coinciden con la exportación del mes.»'],
              [4, 'El aviso no dice qué hizo ni cómo lo comprobó: no sabes qué revisar.', 'Pedir qué hizo, cómo lo comprobó y qué no pudo comprobar.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: 'Un compañero dice: «Mi petición es corta, así que será mala». ¿Qué le respondes?',
      o: [
        ['Depende de si pasa la prueba del compañero recién llegado: una frase puede bastar si dice qué, para qué y cómo', true, 'Lo que importa es que no queden huecos que Claude tenga que suponer.'],
        ['Tiene razón: cuanto más larga, mejor resultado', false, 'La extensión no mide la calidad: la decide la complejidad de la tarea.'],
        ['Solo importa que lleve un rol de experto al principio', false, 'Un rol no sustituye al para qué ni al material.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿A qué pieza de la instrucción corresponde cada frase?',
      cajas: ['El para qué', 'El formato', 'Los límites', 'Criterios de calidad'],
      items: [
        ['«Es para el comité de dirección, que decide el recorte.»', 0, 'Dice quién lo usa y qué decisión apoya.'],
        ['«Una tabla y tres conclusiones de una línea.»', 1, 'Fija estructura y extensión.'],
        ['«No cites cifras de otras fuentes.»', 2, 'Dice qué no hacer.'],
        ['«Los totales por área suman el total de la exportación.»', 3, 'Es algo que tú puedes comprobar.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Una línea de este encargo hace que Claude suponga demasiado. ¿Cuál?',
      lineas: [
        'Te adjunto la tabla de ausencias del segundo trimestre.',
        'Es para el comité del jueves, que decide la cobertura de noche.',
        'Haz algo útil con esto.',
        'Si falta algún dato, dilo.'
      ],
      fallo: 2,
      porque: '«Algo útil» no dice qué entregar: Claude elegirá lo que le parezca útil, no lo que necesitas.',
      arreglo: '«Resume en cinco puntos lo que afecta a la cobertura de noche, cada uno con su cifra.»'
    },
    {
      tipo: 'elegir',
      p: 'Vas a adjuntar un informe de 40 páginas y a hacer una pregunta. ¿En qué orden los pones?',
      o: [
        ['La pregunta al principio y el informe después, para que sepa qué buscar', false, 'La guía de Anthropic recomienda lo contrario con documentos largos.'],
        ['Da igual el orden: Claude lee todo por igual', false, 'No da igual: el orden influye en la calidad de la respuesta.'],
        ['Primero el informe y la pregunta al final', true, 'Con documentos largos, el material arriba y la pregunta al final mejora la respuesta, según las pruebas de Anthropic.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los cuatro pasos de una cadena para analizar una encuesta de clima.',
      pasos: [
        ['Explorar: qué preguntas, escalas y comentarios hay, sin calcular', 'Sin entender el material, todo lo demás es una suposición.'],
        ['Planificar: tres formas de analizarla, con su esfuerzo', 'Eliges tú con lo que Claude ha visto.'],
        ['Validar: qué podría salir mal con la opción elegida', 'Solo se evalúan los riesgos de una opción ya elegida.'],
        ['Ejecutar: el análisis elegido, con totales que cuadran', 'Se hace al final, con todo lo acordado.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un analista pide: «Analiza la exportación de evaluaciones y dame conclusiones y recomendaciones para el comité del jueves». Tiene tres días.',
      datos: [
        ['Material', 'Exportación ficticia de 412 evaluaciones'],
        ['Resultado pedido', 'Conclusiones y recomendaciones'],
        ['Criterio de calidad', 'Ninguno definido'],
        ['Riesgo', 'Escalas distintas por país sin comprobar']
      ],
      o: [
        ['Un prompt muy largo con todo lo que debe contener el análisis', false, 'Una instrucción larga no resuelve que el resultado sea grande y que no puedas comprobar cada parte.'],
        ['Una cadena: explorar las escalas, proponer opciones, validar riesgos y ejecutar con totales que cuadran', true, 'Cada paso es pequeño y revisable; el riesgo de las escalas se detecta en el primero.'],
        ['Pegar la exportación y corregir sobre la marcha', false, 'Claude supondría la escala y la definición de «calibración»; corregir después cuesta más que preguntar antes.']
      ],
      experto: 'Un encargo que no cabe en una frase ni se puede comprobar de una vez se parte en pasos con un criterio verificable en cada uno.'
    },
    {
      tipo: 'elegir',
      p: 'Escribes «No uses tablas». ¿Cómo mejoras la regla?',
      o: [
        ['La pongo en mayúsculas para que no la olvide', false, 'Las mayúsculas no añaden información; el motivo, sí.'],
        ['La repito tres veces en el mensaje', false, 'Repetir no explica la intención y ocupa espacio que resta fuerza a lo importante.'],
        ['Añado el motivo: «porque el resultado se pega en un correo de texto plano»', true, 'Con el motivo, Claude evita también otras estructuras que el correo no admite.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Instrucción para preparar el informe de desviaciones presupuestarias. Hay tres fallos.',
      lineas: [
        'Prepárame el informe de desviaciones del trimestre.',
        'Usa el archivo de gastos adjunto como única fuente.',
        'Que sea completo y de calidad.',
        'Entrega una tabla por centro de coste y tres conclusiones con su cifra.',
        'Si falta un importe, escribe «no consta»; no lo estimes.'
      ],
      fallos: [
        [0, 'No dice quién lo usa ni qué decide: falta el para qué.', 'Añadir: «Es para el comité, que decide dónde recortar».'],
        [2, '«Completo y de calidad» no se puede comprobar.', '«Los totales por centro suman el total del archivo.»'],
        [3, 'Pide dos formatos a la vez sin priorizar para quién.', 'Indicar el uso: «una tabla para el anexo y tres conclusiones para la reunión».']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué esquema pide cada encargo?',
      cajas: ['Corto', 'Con etiquetas', 'Encargo a un agente'],
      items: [
        ['Reformular un aviso breve de cambio de horario', 0, 'Una tarea sin material que separar.'],
        ['Comparar la política vigente con un borrador pegados en el mismo mensaje', 1, 'Dos textos: cada uno en su etiqueta.'],
        ['Actualizar cada mes el informe de bajas con la carpeta de exportaciones', 2, 'Trabajo repetido y sin ti delante: objetivo, terminado cuando, límites e informe.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué cambia al pasar un encargo del chat a un agente que trabajará solo?',
      o: [
        ['Pesan más el criterio de «hecho», los límites y el informe final, porque ya no puedes corregir por el camino', true, 'Sustituyen tu corrección a mitad de camino.'],
        ['Nada: se escribe igual y se espera lo mismo', false, 'En el chat corriges sobre la marcha; con un agente, las decisiones se toman sin ti.'],
        ['Hay que escribirlo en inglés para que funcione', false, 'El idioma no cambia al ser un agente.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'En este encargo a un agente, ¿qué línea es el fallo?',
      lineas: [
        'OBJETIVO: conciliar los pagos de mayo con el archivo de facturas.',
        'TERMINADO CUANDO: la conciliación esté bien hecha.',
        'NO HAGAS: no envíes nada a nadie; solo prepara la lista.',
        'AL TERMINAR: dime qué diferencias hay y cuáles no pudiste comprobar.'
      ],
      fallo: 1,
      porque: '«Bien hecha» es una opinión del agente: no puedes comprobarla.',
      arreglo: '«Terminado cuando la suma de pagos conciliados más los pendientes coincide con el total de la exportación.»'
    },
    {
      tipo: 'escenario',
      p: 'Negocio · Una responsable pide que un agente prepare cada lunes un resumen de ventas y lo envíe al equipo comercial sin que nadie lo vea antes.',
      datos: [
        ['Frecuencia', 'Semanal'],
        ['Fuente', 'Exportación de ventas'],
        ['Criterio de hecho', 'No definido'],
        ['Acción final', 'Enviar a veinte personas']
      ],
      o: [
        ['Lanzarlo: es semanal y las cifras se corrigen la semana siguiente', false, 'Un envío a veinte personas no se recoge y no hay criterio para saber si estaba bien.'],
        ['Definir criterio de hecho y límites; que el agente deje el borrador en una carpeta y una persona lo envíe', true, 'El agente trabaja solo en lo comprobable; el envío lo decide una persona.'],
        ['Descartar el agente: nunca compensa en ventas', false, 'Una tarea semanal y delimitada es justo donde compensa un agente con control.']
      ],
      experto: 'Un agente prepara; la persona decide lo que sale hacia fuera. Primero el criterio de «hecho», después la automatización.'
    }
  ],
  hazlo: {
    titulo: 'Tu biblioteca de instrucciones profesionales',
    minutos: 45,
    enunciado: 'Elige tres encargos reales de tu semana: uno sencillo, uno con documentos y uno repetido cada mes. Escribe a mano la instrucción de cada uno con sus piezas (el para qué, el contexto, el material, la tarea, el formato, los criterios de calidad y los límites), eligiendo el esquema que le corresponde: corto, con etiquetas o encargo a un agente. Después pégalas en el prompt para que Claude las revise con la rúbrica, sin reescribirlas. Usa datos ficticios o seudonimizados.',
    prompt: 'Actúa como un compañero recién llegado que va a ejecutar mis tres instrucciones sin poder preguntarme nada. Evalúalas con esta rúbrica y no las reescribas: señala.\n\nRÚBRICA: 1) El para qué: ¿se sabe quién lo usa y qué decide? 2) Material y contexto: ¿está claro con qué trabaja y qué ya se sabe? 3) Tarea y formato: ¿un verbo, un entregable y una forma concreta? 4) Criterios de calidad: ¿se pueden comprobar? 5) Límites: ¿dice qué no hacer y cuándo parar, con motivo? 6) Esquema: ¿es el más corto que no deja huecos?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto y una mejora concreta. Después, una lista de las suposiciones que tendrías que hacer para ejecutarlas.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo.\n\nMIS INSTRUCCIONES: [pega aquí las tres instrucciones]',
    donde: 'chat',
    debeSalir: [
      'Tres instrucciones, cada una con el para qué, la tarea, el formato, los criterios de calidad y los límites.',
      'Una de ellas con etiquetas y otra escrita como encargo a un agente (objetivo, terminado cuando, no hagas, al terminar).',
      'La lista de suposiciones que Claude tendría que hacer y lo que añadiste tras leerla.',
      'La comparación entre la primera versión y la mejorada de la instrucción que peor salió.'
    ],
    rubrica: [
      [
        'El para qué y el contexto',
        'No dice quién lo usa ni qué decide.',
        'Dice el destinatario y la decisión que apoya.',
        'Y cuenta lo ya decidido, para que Claude se centre en lo nuevo.'
      ],
      [
        'Tarea y formato',
        'Verbo vago o sin entregable.',
        'Verbo y entregable concretos, con formato.',
        'Y el formato se justifica por el uso («cinco minutos de comité»).'
      ],
      [
        'Criterios de calidad',
        'Dice «que esté bien» o no dice nada.',
        'Un criterio que puedes comprobar (totales que cuadran).',
        'Y distingue lo que comprueba la persona de lo que declara Claude.'
      ],
      [
        'Límites',
        'No dice qué hacer si falta información.',
        'Pide que avise de lo que no consta, sin deducirlo.',
        'Y cada límite lleva su motivo y una regla de parada.'
      ],
      [
        'Esquema y proporción',
        'Mismo esquema largo para todo.',
        'Cada instrucción usa el esquema que pide su caso.',
        'Y no tiene frases que se puedan quitar sin perder nada.'
      ],
      [
        'Visión de agente',
        'El encargo al agente no tiene criterio de terminado.',
        'Tiene objetivo, terminado cuando, no hagas y informe final.',
        'Y define qué sale hacia fuera solo con aprobación de una persona.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic · Prompting best practices',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 25,
      busca: 'Las secciones sobre ser claro y directo, dar el motivo de una regla, poner los documentos largos arriba y usar etiquetas.'
    },
    {
      titulo: 'Anthropic · Prompt engineering overview',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
      oficial: true,
      minutos: 10,
      busca: 'El mapa de técnicas y cuándo conviene mejorar la instrucción antes de otras soluciones.'
    },
    {
      titulo: 'Anthropic · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 20,
      busca: 'El encadenamiento de instrucciones con comprobaciones entre pasos y la diferencia entre un flujo fijo y un agente.'
    },
    {
      titulo: 'Anthropic · Effective context engineering for AI agents',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      oficial: true,
      minutos: 20,
      busca: 'Por qué dar el conjunto más pequeño de información útil rinde mejor que dar todo.'
    },
    {
      titulo: 'Claude Code · Best practices',
      url: 'https://code.claude.com/docs/en/best-practices',
      oficial: true,
      minutos: 15,
      busca: 'Cómo dar a un agente una forma de comprobar su trabajo y una definición de terminado.'
    }
  ],
  glosario: [
    ['Instrucción (prompt)', 'Lo que le escribes a Claude: tarea, contexto y material.'],
    ['El para qué', 'Quién usará el resultado y qué decisión apoya: la pieza que más rinde y la que más se olvida.'],
    ['Contexto (context)', 'La situación que hay detrás del encargo: qué pasó, qué ya se decidió y qué sabe el lector.'],
    ['Material', 'Lo que Claude lee: informes, tablas, correos. Mejor adjuntarlo que describirlo.'],
    ['Criterios de calidad (quality criteria)', 'Cómo es un buen resultado y cómo lo vas a comprobar tú.'],
    ['Límites (constraints)', 'Lo que Claude no debe hacer ni tocar y cuándo debe parar a avisar, con su motivo.'],
    ['Prueba del compañero recién llegado', 'Comprobar si alguien capaz pero sin contexto entendería la instrucción; si no, Claude tampoco.'],
    ['Etiquetas (tags)', 'Marcas como &lt;politica&gt;…&lt;/politica&gt; que separan los textos de una petición.'],
    ['Esquema (template)', 'Instrucción con huecos que rellenas cada vez: corto, por secciones, con etiquetas o encargo a un agente.'],
    ['Encadenar', 'Partir un encargo en pasos (explorar, planificar, validar, ejecutar), cada uno con algo que revisar.'],
    ['Criterio de «terminado»', 'Condición verificable, fijada antes de empezar, que indica que el trabajo está hecho y es correcto.']
  ],
  repaso: [
    ['¿Cuáles son las cinco piezas de una instrucción y cuál rinde más?', 'El para qué, la tarea, el material, el formato y los límites. Rinde más el para qué: quién lo usa y qué decide.'],
    ['¿Qué dos piezas añade una instrucción profesional?', 'El contexto (qué hay detrás del encargo) y los criterios de calidad (cómo lo vas a comprobar).'],
    ['¿Por qué una regla con motivo funciona mejor?', 'Porque Claude entiende la intención y la aplica a casos parecidos que no habías previsto.'],
    ['Tienes un informe largo y una pregunta. ¿En qué orden?', 'Primero el informe y la pregunta al final; los textos mezclados, cada uno en su etiqueta.'],
    ['¿Qué decide la extensión de una instrucción?', 'La complejidad (reglas, material y pasos), no la importancia.'],
    ['¿Qué tres señales dicen que un encargo no cabe en una instrucción?', 'El resultado no cabe en una frase, no sabrías comprobarlo y mezcla trabajos distintos: se encadena.'],
    ['¿Qué cambia al dar un encargo a un agente?', 'Pesan más el objetivo, los límites, el criterio de «hecho» y el informe final, porque trabaja solo y ya no corriges por el camino.'],
    ['¿Cómo NO debe sonar un criterio de «terminado»?', 'Como una opinión («completo y bien hecho»): debe ser algo que compruebas tú, como un total que cuadra.']
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices']
  ]
};
