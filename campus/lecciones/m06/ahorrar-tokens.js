// VERIFICADO 2026-12-11 (web): contexto propio y solo vuelve el resumen; campos model y tools; los subagentes cuentan en los mismos límites de uso y conviene un modelo más pequeño para tareas simples (sub-agents, costs: «Token costs scale with context size»); ~4× y ~15× tokens (multi-agent-research-system).
// Tema 12.9 (módulo 06, id 06-16) · Subagentes que ahorran tokens: el caso real de esta academia — FORMATO 10, tema nuevo (2026-12-11).
// Tres lecciones: la idea (mesa propia, informe corto, ahorra contexto y no siempre dinero), cuándo ahorra y cuándo malgasta (con modelo y herramientas mínimas)
// y el caso real de esta academia con una forma sencilla de estimar. Analogía única: la mini oficina del Bloque 12 (la jefa con la mesa limpia).
// Supone 4.4 (ventana de contexto, tokens y compactación), 12.7 (crear un subagente) y 12.8 (cuándo se crea y cómo verlo).
// Hábito candidato (lección l3): «mide lo que entra» (id nuevo por decidir en js/datos/habitos.js): antes de delegar, comparar lo que entra en la conversación principal con y sin subagente.
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; debe comprobarse antes de publicar):
// A) https://code.claude.com/docs/en/sub-agents
//   1. Un subagente trabaja en su propia ventana de contexto, con sus instrucciones y las herramientas que se le permitan.
//   2. A la conversación principal vuelve un resultado (resumen), no todo lo que el subagente leyó.
//   3. La cabecera admite el campo model para elegir un modelo más barato o rápido, y tools para limitar herramientas.
// B) https://www.anthropic.com/engineering/multi-agent-research-system
//   4. Un agente gasta del orden de 4 veces los tokens de un chat y un sistema de varios agentes, del orden de 15 veces (cifras de Anthropic, citadas como orden de magnitud).
//   5. Los encargos vagos a los trabajadores producen trabajo duplicado; la investigación en paralelo de partes independientes es donde mejor encaja.
// C) https://code.claude.com/docs/en/costs
//   6. El coste de Claude Code crece con el tamaño del contexto; delegar lectura pesada a subagentes mantiene pequeña la conversación principal. Comprobar el texto exacto de la página.
// Hecho del propio repositorio (comprobado en .claude/agents/redactor-tema.md): subagente con tools Read, Write, Edit, Bash, Grep y model sonnet; lee la guía y los modelos, escribe y valida un tema y devuelve un informe de 5 líneas como mucho.
// Cifras de la pantalla de estimación: ILUSTRATIVAS e inventadas, marcadas como tales en el texto; no son mediciones.
// Vídeos (verificados, en docs/videos-recomendados.md): 0hsbPBLgMKQ (MoureDev, es, desde 5:56) y e18sdZLwP7o (Nate Herk, en, desde 20:38).
window.LECCIONES_V5['06-16'] = {
  id: '06-16',
  modulo: '06',
  orden: 9,
  formato: 10,
  etiqueta: '12.9',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Subagentes que ahorran tokens: el caso real de esta academia',
  subtitulo: 'Qué ahorra de verdad un subagente (la memoria de la conversación, no siempre el dinero), cuándo compensa, cómo abaratarlo y cómo estimarlo con un caso real',
  minutos: 45,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Explicar qué ahorra un subagente y qué no: contexto sí, dinero no siempre.',
      'Reconocer las tareas donde delegar compensa y las que solo añaden coste.',
      'Abaratar un subagente con un modelo más sencillo y las herramientas mínimas.',
      'Estimar con una cuenta sencilla qué entra en la conversación principal con y sin subagente.'
    ],
    porque: 'Un cliente que oye «agentes» suele pensar que son más baratos. No lo son por sí solos: gastan más en total. Quien sabe decir qué se ahorra (una conversación limpia y enfocada) y qué se paga a cambio puede diseñar el reparto con cabeza y explicarlo en un comité con números.',
    requisitos: [
      'Haber visto 4.4 (ventana de contexto, tokens y compactación).',
      'Haber visto 12.7 y 12.8 (crear un subagente y cuándo se crea).'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics la regla de delegación: qué lecturas pesadas (exportaciones, informes largos) van a un subagente y qué vuelve a la conversación principal.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La mesa limpia de la jefa',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tu conversación es una mesa con sitio limitado',
          texto: [
            'Recuerda 4.4: la <strong>ventana de contexto</strong> (<em>context window</em>) es el sitio que tiene Claude para recordar la conversación. Todo lo que lee, escribe o prueba ocupa sitio, y se mide en <em>tokens</em>, las piezas de texto que cobra el modelo.',
            'Cuando la mesa se llena, hay que <strong>compactar</strong> (<em>compaction</em>): resumir lo anterior y perder detalle. Y una mesa muy cargada hace al agente más torpe. Lo que ocupa sitio no es solo lo que pides: también lo que lee por el camino.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Un subagente trabaja en su propia mesa',
          texto: [
            'Un <strong>subagente</strong> (<em>subagent</em>) tiene su propia ventana de contexto. Lee los archivos, hace las búsquedas y prueba lo que haga falta en su mesa, no en la tuya. Cuando termina, a la conversación principal solo vuelve un resumen.',
            'Piensa en la oficina del Bloque 12: la jefa mantiene la mesa limpia y el ayudante se entierra en papeles. Lo que se queda en la mesa de la jefa es el informe corto, no los cuarenta archivos que el ayudante leyó.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Revisar 40 archivos sin llenar tu mesa',
          encargo: 'Revisar 40 informes de rotación ficticios y decir cuáles tienen problemas',
          jefe: { nombre: 'tú con el agente principal', hace: 'mantiene la conversación limpia' },
          equipo: [['Lector', 'lee los 40 informes y devuelve solo los hallazgos']],
          carpeta: ['informes/ (40 archivos)', 'hallazgos.md'],
          pasos: [
            ['encargo', 'Pides la revisión', 'Dices qué buscar y en qué formato quieres la respuesta. El resultado esperado es corto: cinco hallazgos como mucho.'],
            ['reparte', 'El agente principal manda una nota al lector', 'La nota lleva el objetivo, dónde están los archivos y el formato del informe. No lleva la lectura de los archivos: eso lo hace el lector.'],
            ['trabajan', 'El lector lee los 40 informes en su mesa', 'Abre archivos, busca cifras raras y descarta falsas alarmas. Todo ese papel se queda en su ventana de contexto, no en la tuya.'],
            ['informes', 'Vuelve un informe de unas diez líneas', 'Es lo único que viaja de vuelta: los hallazgos y en qué archivo está cada uno, para poder comprobarlos.'],
            ['entrega', 'Tu mesa sigue casi vacía', 'Puedes seguir hablando del resultado sin que se acabe el sitio. Los papeles del lector desaparecen cuando él termina.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un subagente lee 40 archivos y devuelve cinco hallazgos. ¿Qué entra en la conversación principal?',
            o: [
              ['Los 40 archivos, porque alguien tiene que haberlos leído', false, 'Los leyó el subagente en su propia ventana; no pasan a la conversación principal.'],
              ['Nada: el subagente trabaja sin dejar rastro', false, 'Sí vuelve algo: un resultado corto. Sin él, el trabajo no serviría de nada.'],
              ['Su resumen: los hallazgos con el archivo de cada uno', true, 'Es lo único que vuelve. Por eso la conversación principal queda limpia y no se compacta.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Lo que ahorra y lo que no',
          texto: [
            'Un subagente ahorra <strong>contexto</strong> (la memoria de la conversación principal): menos papel en la mesa, menos compactaciones y un agente más enfocado. Eso es real y muy valioso.',
            'No ahorra necesariamente dinero. Anthropic midió que un agente gasta del orden de 4 veces los tokens de un chat y un sistema de varios agentes, del orden de 15 veces. El subagente lee los mismos archivos y además hay notas e informes. Se ahorra la mesa, no la factura.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Sin subagente', 'Con subagente'],
            filas: [
              ['Conversación principal', 'Se llena de lecturas', 'Recibe solo el resumen'],
              ['Foco del agente', 'Se pierde con el ruido', 'Se mantiene'],
              ['Tokens totales', 'Los de la lectura', 'Los mismos y algo más'],
              ['Riesgo', 'Compactar y perder detalle', 'Un resumen que omita algo']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué ahorra un subagente y qué no?',
            cajas: ['Lo ahorra', 'No lo ahorra'],
            items: [
              ['Sitio en la conversación principal', 0, 'Las lecturas se quedan en la mesa del subagente.'],
              ['Los tokens totales del trabajo', 1, 'Alguien tiene que leer los archivos y, además, se escriben notas e informes: el total suele subir.'],
              ['Compactaciones de la conversación principal', 0, 'Si la mesa no se llena, hay menos que resumir y menos detalle perdido.'],
              ['La necesidad de comprobar el resultado', 1, 'El resumen puede omitir algo: una persona o el agente principal debe verificar.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: '0hsbPBLgMKQ',
          desde: 356,
          titulo: 'Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 5:56: Brais Moure explica en castellano por qué usar subagentes, con el contexto y el coste como motivos. Es el mejor tramo para ver la idea de esta lección en directo; el resto es un directo largo y no hace falta. Mira cómo separa lo que debe quedarse en la conversación principal de lo que se delega.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable dice: «Con subagentes gastaremos menos tokens». Vas a revisar 30 contratos ficticios y devolver una lista corta de cláusulas dudosas.',
            datos: [
              ['Tarea', 'Leer 30 contratos y devolver 5 cláusulas dudosas'],
              ['Conversación', 'Después quieres seguir trabajando en la misma conversación'],
              ['Resultado', 'Corto'],
              ['Coste', 'Importa, pero importa más no perder el hilo']
            ],
            o: [
              ['Decirle que sí: los subagentes siempre abaratan', false, 'No es cierto: el total suele subir. Lo que bajan es lo que ocupa la conversación principal.'],
              ['Explicarle que se ahorra contexto, no dinero, y que aquí compensa porque el resultado es corto', true, 'Es la respuesta correcta y honesta: el objetivo es proteger la mesa, aceptando un coste total similar o algo mayor.'],
              ['Decirle que no sirven para nada porque gastan más', false, 'Gastan más en total, pero protegen el foco y evitan compactar: eso tiene valor.']
            ],
            experto: 'Hablo de dos cosas distintas: dinero y espacio de trabajo. Delegar compra espacio y foco, y se paga con algo más de tokens.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cuándo ahorra, cuándo malgasta y cómo abaratarlo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuándo compensa delegar',
          texto: [
            'Compensa cuando el trabajo es pesado de leer pero corto de contar. Tres casos típicos: revisar cuarenta archivos y devolver cinco hallazgos; aislar trabajo ruidoso como logs o pruebas, que llenan pantallas de líneas inútiles; y la investigación en paralelo de partes independientes.',
            'La señal común es la misma: entra mucho papel y sale poco. Cuanto mayor es la diferencia, más sitio ahorras en la conversación principal.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Lectura pesada', 'Muchos archivos o búsquedas; el resultado cabe en diez líneas.'],
              ['Trabajo ruidoso', 'Logs y pruebas con mucho texto que no necesitas ver.'],
              ['Partes independientes', 'Varias investigaciones a la vez que no se necesitan entre sí.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo malgasta',
          texto: [
            'Hay tres casos donde el subagente solo añade coste. Una <strong>tarea diminuta</strong>: abrirle una mesa cuesta más que hacerla tú. Una tarea que <strong>necesita el contexto de tu conversación</strong>: tendrías que volver a explicarle todo y se pierde lo que ya sabía el agente principal.',
            'Y <strong>demasiados subagentes</strong>: si varios hacen lo mismo, pagas el trabajo repetido. Anthropic cuenta que los encargos vagos a los trabajadores producen justo eso: trabajo duplicado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Delegar en un subagente o hacerlo en la conversación principal? (datos ficticios)',
            cajas: ['Subagente', 'Conversación principal'],
            items: [
              ['Revisar 40 exportaciones de bajas y devolver 5 anomalías', 0, 'Mucho papel de entrada y resultado corto: el caso clásico.'],
              ['Corregir una coma en un párrafo que acabas de escribir', 1, 'Tarea diminuta: abrir una mesa cuesta más que hacerla.'],
              ['Seguir afinando un informe sobre el que llevas una hora hablando', 1, 'Necesita todo el contexto de la conversación: explicarlo de nuevo sería caro y arriesgado.'],
              ['Ejecutar las pruebas y devolver solo las que fallan', 0, 'El texto de las pruebas es ruido: se queda en la mesa del subagente.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un modelo más sencillo para tareas sencillas',
          texto: [
            'En la cabecera de un subagente, que viste en 12.7, hay un campo <strong>model</strong> (<em>model</em>): el modelo que usará. Un modelo más pequeño y rápido cuesta menos por token. Para leer, ordenar y listar suele bastar; para razonar con matices, no.',
            'La regla práctica: empieza con el modelo más sencillo que haga bien el trabajo y sube solo si ves fallos concretos. Un lector que devuelve una lista de fechas imposibles no necesita el modelo más potente.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Las herramientas mínimas',
          texto: [
            'El campo <strong>tools</strong> (<em>tools</em>) limita lo que el subagente puede hacer. Un lector solo necesita leer y buscar: darle permiso para escribir o ejecutar comandos es abrir una puerta que no necesita.',
            'Pocas herramientas dan dos ventajas. El subagente se equivoca menos porque tiene menos opciones, y si falla, el daño posible es menor. Es la misma idea que dar a cada persona de una empresa solo los accesos que necesita.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Subagente', 'Herramientas que necesita', 'Las que sobran'],
            filas: [
              ['Lector de exportaciones', 'Leer, buscar', 'Escribir, ejecutar comandos'],
              ['Redactor de temas', 'Leer, escribir, editar, validar', 'Navegar por internet'],
              ['Revisor de cifras', 'Leer', 'Escribir']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta definición de un subagente lector de exportaciones.',
            original: 'Nombre: lector. Modelo: el más potente. Herramientas: todas. Instrucción: «ayuda con los archivos».',
            modelo: 'Nombre: lector-exportaciones. Modelo: el más sencillo que lea bien tablas. Herramientas: solo leer y buscar. Instrucción: «Lees las exportaciones ficticias que te indique la nota y devuelves una tabla con hallazgo, archivo y fila, de diez líneas como máximo. No modificas nada. Si algo no puedes comprobarlo, lo apuntas en una lista aparte llamada No comprobado».',
            mira: [
              'Un modelo sencillo para una tarea de lectura.',
              'Solo las herramientas que necesita.',
              'Un formato de salida corto y comprobable.',
              'Un límite claro y la lista de lo no comprobado.'
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta es la oficina que un compañero propone para revisar el convenio de la empresa. Hay tres fallos.',
            lineas: [
              'Un subagente lee el convenio entero (15 páginas) y devuelve una lista de cláusulas dudosas.',
              'Otros cinco subagentes releen cada uno una página «por si acaso», con el modelo más potente.',
              'La nota a cada subagente dice solo «revisa esto».',
              'Todos los subagentes tienen permiso para escribir y ejecutar comandos.',
              'El agente principal comprueba las citas del resumen antes de darlo por bueno.'
            ],
            fallos: [
              [1, 'Repetir la lectura cinco veces solo multiplica el coste: es trabajo duplicado.', 'Un solo subagente, o repartir por partes que no se solapen.'],
              [2, 'Sin objetivo, material ni formato, cada subagente adivina y devuelve algo que no se puede juntar.', 'Una nota con objetivo, material, formato y límites.'],
              [3, 'Un revisor no necesita escribir ni ejecutar: sobran puertas abiertas.', 'Dar solo permiso de leer y buscar.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'El caso real de esta academia y cómo estimarlo',
      minutos: 16,
      pantallas: [
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el redactor de temas de esta academia',
          texto: [
            'Esta academia usa un subagente real, <em>redactor-tema</em>. Vive en un archivo de texto del proyecto, tiene permiso para leer, escribir, editar, buscar y ejecutar el validador, y trabaja con un modelo intermedio en vez del más potente.',
            'Para escribir un tema lee una guía de redacción, la lección modelo y las notas de fuentes, escribe el archivo entero y lo valida. Todo ese papel se queda en su mesa. A la sesión principal solo vuelve un informe de cinco líneas como mucho.'
          ],
          fuente: { nombre: 'Claude Code · Subagents', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true },
          aprende: [
            'El papel pesado (guía, modelos, borradores) se queda en la mesa del subagente.',
            'Un informe de cinco líneas es el contrato: corto, comprobable y sin pegar la lección.',
            'La sesión principal no confía: lee el informe y verifica el resultado.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'La oficina de esta academia: la jefa y el redactor',
          encargo: 'Escribir un tema nuevo de la academia',
          jefe: { nombre: 'la sesión principal', hace: 'da el encargo, lee el informe y verifica' },
          equipo: [['redactor-tema', 'lee guía y modelos, escribe y valida el tema']],
          carpeta: ['docs/guia-redaccion.md', 'campus/lecciones/', 'informe de 5 líneas'],
          pasos: [
            ['encargo', 'Se da el encargo con los datos fijos', 'El encargo nombra el archivo que hay que crear, los id y el contenido. La sesión principal no abre la guía ni los modelos: eso es del redactor.'],
            ['reparte', 'La nota solo lleva lo imprescindible', 'Archivos a leer, archivo a escribir, reglas de formato y qué entregar. Como la mesa del redactor empieza vacía, la nota tiene que bastar por sí sola.'],
            ['trabajan', 'El redactor se entierra en archivos', 'Lee la guía y las lecciones modelo, que son miles de líneas, escribe el tema y ejecuta el validador hasta que no haya errores. Nada de eso pasa a la sesión principal.'],
            ['informes', 'Solo viaja un informe corto', 'Cinco líneas como mucho: archivo escrito, avisos que quedan y dudas por confirmar. Así la conversación principal sigue ligera.'],
            ['entrega', 'La sesión principal verifica', 'Lee el informe, ejecuta el validador por su cuenta y revisa lo importante. La responsabilidad del resultado no se delega.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena lo que ocurre cuando la academia encarga un tema al redactor.',
            pasos: [
              ['La sesión principal da el encargo con los datos fijos', 'Sin un encargo claro, el redactor adivina.'],
              ['El redactor lee la guía y los modelos en su propia mesa', 'Es la lectura pesada que no debe llenar la mesa principal.'],
              ['El redactor escribe el tema y ejecuta el validador', 'Corrige lo que el validador marque hasta que pase.'],
              ['Vuelve un informe de cinco líneas como mucho', 'Es lo único que viaja de vuelta.'],
              ['La sesión principal lee el informe y verifica', 'Una persona o el agente principal comprueba antes de dar nada por bueno.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Una cuenta sencilla para estimar',
          texto: [
            'Para decidir, compara una sola cosa: <strong>qué entra en la conversación principal</strong> con y sin subagente. La cuenta es: lo que lee la tarea, más lo que escribe, frente a solo el informe que vuelve. No hace falta medir con precisión: basta el orden de magnitud.',
            'Las cifras de la tabla son <strong>ilustrativas e inventadas</strong>, solo para enseñar la cuenta. Mide las tuyas con tus archivos.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Ilustrativo (inventado)', 'Sin subagente', 'Con subagente'],
            filas: [
              ['Entra en la conversación principal', '≈ 120.000 tokens de lectura', '≈ 1.500 de informe'],
              ['Gasta el subagente en su mesa', '—', '≈ 125.000 tokens'],
              ['Total gastado', '≈ 120.000', '≈ 126.500'],
              ['Resultado', 'Mesa llena, quizá compactar', 'Mesa casi vacía']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Según la cuenta ilustrativa, el total gastado es parecido con y sin subagente. ¿Qué te dice?',
            o: [
              ['Que el subagente no sirve, porque no ahorra', false, 'Sirve para otra cosa: dejar la conversación principal con 1.500 tokens en vez de 120.000.'],
              ['Que con más subagentes el total baja', false, 'Al contrario: cada subagente añade sus propias lecturas e informes. El total suele subir.'],
              ['Que el subagente ahorra el espacio de la conversación principal, y el total apenas cambia', true, 'Es lo que muestra la cuenta: se compra foco y sitio, no un total menor.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Brief para un subagente «lector» de exportaciones',
          donde: 'agente',
          situacion: 'Tienes 30 exportaciones ficticias del sistema de RR. HH. y quieres saber qué anomalías tienen, sin que las 30 llenen tu conversación.',
          piezas: [
            ['Eres un lector de exportaciones de RR. HH. con datos ficticios. Solo lees y buscas; no modificas nada.', 'Le da un papel y un límite de herramientas.', 'Un subagente sin límite podría escribir o cambiar archivos sin que lo pidas.'],
            ['Objetivo: revisar las exportaciones de la carpeta datos-ficticios/ y encontrar columnas que falten, fechas imposibles, duplicados y valores fuera de rango.', 'Dice qué debe lograr y dónde está el material.', 'Sin objetivo, revisa lo que le parezca y no puedes comparar los resultados.'],
            ['Formato: devuelve solo una tabla con hallazgo, archivo, fila y gravedad (alta, media o baja), de diez filas como máximo.', 'Fija un informe corto y comprobable.', 'Sin esto, devuelve un texto largo que llena tu mesa y anula el ahorro.'],
            ['No pegues el contenido de los archivos ni copies filas enteras: cita solo el archivo y el número de fila.', 'Evita que los datos se cuelen en la conversación principal.', 'Pegar filas hace que la información entre en tu mesa de todos modos.'],
            ['Si algo no puedes comprobarlo, apúntalo en una lista aparte llamada «No comprobado» en vez de suponerlo.', 'Separa lo visto de lo supuesto.', 'Sin esto, un hallazgo inventado parece igual de fiable que uno real.']
          ],
          descartado: [
            ['«Revisa las exportaciones y cuéntame lo que veas»', 'No dice qué buscar ni cómo devolverlo: llega un texto largo y poco comparable.'],
            ['Que lea las 30 exportaciones en la conversación principal', 'Llena tu mesa con 30 archivos que no necesitas ver.']
          ],
          verifica: [
            'La tabla tiene diez filas o menos y cada hallazgo cita archivo y fila.',
            'Abre dos hallazgos al azar y comprueba que existen en el archivo indicado.',
            'Revisa la lista «No comprobado»: lo dudoso debe estar ahí, no mezclado con lo seguro.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat lees tú las exportaciones y tu conversación se llena. Con un subagente lector, las lee en su mesa y solo ves la tabla de anomalías: ganas foco y no te acercas a compactar.',
            'Compensa cuando entra mucho papel y sale poco, y el trabajo es independiente de tu conversación. Cuesta más tokens en total, más notas que mantener y la tarea de verificar el resumen. Para algo corto o muy ligado a lo que estás hablando, basta el chat.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el diseño de un subagente lector para un proyecto de RR. HH. Una línea anula el ahorro de contexto. ¿Cuál?',
            lineas: [
              'El lector tiene permiso solo para leer y buscar.',
              'Usa un modelo sencillo porque su tarea es listar.',
              'Devuelve a la conversación principal el texto completo de cada exportación que revisa.',
              'Cita el archivo y la fila de cada hallazgo.'
            ],
            fallo: 2,
            porque: 'Si el texto completo vuelve a la conversación principal, la mesa se llena igual que sin subagente y solo has pagado más.',
            arreglo: 'Que devuelva solo una tabla de hasta diez hallazgos con archivo y fila.'
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué ahorra, sobre todo, un subagente?',
      o: [
        ['El sitio de la conversación principal, porque su lectura se queda en su propia mesa', true, 'A la conversación principal solo vuelve un resumen: menos papel, menos compactación.'],
        ['El total de tokens de cualquier tarea', false, 'El total suele subir: se lee lo mismo y además hay notas e informes.'],
        ['La necesidad de comprobar el resultado', false, 'El resumen puede omitir algo: hay que verificarlo.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Subagente o conversación principal?',
      cajas: ['Subagente', 'Conversación principal'],
      items: [
        ['Leer 40 informes y devolver 5 hallazgos', 0, 'Entra mucho papel y sale poco.'],
        ['Cambiar el título de un párrafo', 1, 'Tarea diminuta: abrir una mesa cuesta más.'],
        ['Ejecutar pruebas y devolver solo las que fallan', 0, 'El ruido de las pruebas se queda aparte.'],
        ['Continuar una conversación larga que depende de lo ya hablado', 1, 'Necesita todo el contexto: reexplicarlo sería caro y arriesgado.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tienes que revisar 25 exportaciones ficticias de formación y quieres seguir trabajando después en la misma conversación con los resultados.',
      datos: [
        ['Entrada', '25 archivos largos'],
        ['Salida', 'Una lista corta de anomalías'],
        ['Conversación', 'Quieres seguir en ella después'],
        ['Riesgo', 'Medio: revisas tú las citas']
      ],
      o: [
        ['Pegar los 25 archivos en la conversación principal', false, 'Llena la mesa con papel que no necesitas ver después.'],
        ['Un subagente lector que devuelva una tabla corta con archivo y fila', true, 'Mucho papel de entrada y salida corta: es el caso clásico, y tú verificas las citas.'],
        ['Cinco subagentes que lean cada uno los 25 archivos', false, 'Es trabajo duplicado: cinco veces el coste sin repartir nada.']
      ],
      experto: 'Delego cuando entra mucho y sale poco. Un lector con salida corta y citas me deja la mesa limpia y me permite verificar.'
    },
    {
      tipo: 'elegir',
      p: '¿Qué dice Anthropic sobre el coste en tokens de los sistemas de agentes?',
      o: [
        ['Que cuestan lo mismo que un chat', false, 'Anthropic midió bastante más que un chat.'],
        ['Que un agente gasta del orden de 4 veces lo de un chat y un sistema de varios agentes, del orden de 15 veces', true, 'Son órdenes de magnitud de su estudio: por eso delegar no es sinónimo de ahorrar.'],
        ['Que cuestan siempre menos si se usan subagentes', false, 'Los subagentes añaden lecturas e informes: el total suele subir.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Definición de un subagente revisor de cifras. Una línea es una puerta abierta que sobra. ¿Cuál?',
      lineas: [
        'Nombre: revisor-cifras.',
        'Instrucción: compara cada cifra del informe con la tabla y cita la fila.',
        'Herramientas: leer, escribir y ejecutar comandos.',
        'Devuelve una lista de diferencias de diez líneas como máximo.'
      ],
      fallo: 2,
      porque: 'Un revisor solo necesita leer: escribir y ejecutar son accesos que no usa y que podrían causar daño.',
      arreglo: 'Herramientas: solo leer y buscar.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena una delegación bien hecha.',
      pasos: [
        ['Decides que entra mucho papel y sale poco', 'Es la señal de que delegar compensa.'],
        ['Escribes una nota con objetivo, material, formato y límites', 'La mesa del subagente empieza vacía.'],
        ['El subagente trabaja en su mesa con herramientas mínimas', 'Su lectura no pasa a la conversación principal.'],
        ['Vuelve un informe corto', 'Es lo único que viaja de vuelta.'],
        ['Verificas el informe antes de darlo por bueno', 'El resumen puede omitir algo: la responsabilidad es tuya.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta nota a un subagente que revisa exportaciones.',
      original: 'Mira estos archivos y dime qué pasa.',
      modelo: 'Objetivo: revisar las exportaciones ficticias de la carpeta datos-ficticios/ y listar fechas imposibles, duplicados y columnas que falten. Material: solo esos archivos. Formato: una tabla con hallazgo, archivo, fila y gravedad, de diez filas como máximo. Límites: no modifiques nada, no pegues filas enteras y apunta en «No comprobado» lo que no puedas verificar.',
      mira: [
        'Un objetivo que se puede comprobar.',
        'El material exacto.',
        'Un formato corto con archivo y fila.',
        'Límites: no modificar y separar lo comprobado de lo supuesto.'
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué ajuste abarata un subagente?',
      cajas: ['Abarata', 'No abarata'],
      items: [
        ['Usar un modelo más sencillo para una tarea de lectura', 0, 'Cuesta menos por token y basta para listar.'],
        ['Dar al subagente todas las herramientas por si acaso', 1, 'No abarata y añade riesgo: sobran puertas abiertas.'],
        ['Pedir un informe de diez líneas en vez de un texto libre', 0, 'Menos tokens de salida y una mesa principal más limpia.'],
        ['Abrir cinco subagentes que hacen lo mismo', 1, 'Es trabajo duplicado: multiplica el coste.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres comparar una cláusula de un convenio con la que menciona en otra página. Llevas una hora afinando el análisis en la conversación.',
      datos: [
        ['Tarea', 'Comparar dos cláusulas relacionadas'],
        ['Tamaño', 'Pequeño'],
        ['Contexto', 'Depende de todo lo hablado en la última hora'],
        ['Resultado', 'Una frase']
      ],
      o: [
        ['Abrir un subagente y reexplicarle toda la hora de conversación', false, 'Caro y arriesgado: la tarea es pequeña y depende del contexto.'],
        ['Abrir tres subagentes y votar', false, 'La votación triplica el coste para una tarea sin riesgo especial.'],
        ['Hacerlo en la conversación principal, que ya tiene el contexto', true, 'Tarea pequeña y ligada a lo hablado: delegar solo añadiría coste.']
      ],
      experto: 'Delegar no es un fin: si la tarea es pequeña y depende del contexto, la mesa principal es la adecuada.'
    },
    {
      tipo: 'detectar',
      p: 'Diseño del caso de la academia. Una línea rompe la idea de «solo viaja un informe corto». ¿Cuál?',
      lineas: [
        'El redactor lee la guía y los modelos en su propia mesa.',
        'Escribe el tema y ejecuta el validador.',
        'Devuelve a la sesión principal el contenido completo del tema escrito.',
        'La sesión principal verifica el resultado por su cuenta.'
      ],
      fallo: 2,
      porque: 'Si el tema entero vuelve a la conversación principal, se llena la mesa que se quería proteger.',
      arreglo: 'Que devuelva un informe de cinco líneas como mucho: archivo, avisos y dudas.'
    },
    {
      tipo: 'elegir',
      p: 'La cuenta ilustrativa muestra 120.000 tokens sin subagente y 1.500 en la conversación principal con subagente. ¿Qué compara?',
      o: [
        ['Lo que entra en la conversación principal con y sin subagente', true, 'Es la cuenta que decide: cuánto papel llega a la mesa principal.'],
        ['El precio exacto de cada modelo', false, 'La cuenta no usa precios, solo el orden de magnitud del texto que entra.'],
        ['El tiempo que tarda el subagente', false, 'La cuenta mide tokens, no tiempo.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Decide qué delegar en tu proceso y estímalo',
    minutos: 25,
    enunciado: 'Elige un proceso de RR. HH. de tu trabajo o de un proyecto personal (con datos ficticios) y pídele a Claude, en el chat, que te ayude a decidir qué partes merece la pena delegar en subagentes y cuáles no. Después haz tú la cuenta de lo que entra en la conversación principal con y sin subagente, usando tus propios archivos, y contrástala con lo que propone.',
    prompt: 'Eres un arquitecto de sistemas de IA que prefiere la solución más simple. Voy a describirte un proceso de RR. HH. con datos ficticios y quiero que decidas qué partes conviene delegar en un subagente y cuáles hacer en la conversación principal.\n\nPara cada parte dime: 1) si delegarías o no, y por qué (cuánto papel entra y qué sale); 2) qué modelo usarías para el subagente y por qué basta; 3) qué herramientas mínimas necesita; 4) el formato del informe que debe devolver, de diez líneas como máximo.\n\nHaz además una estimación ILUSTRATIVA, marcada como tal, de lo que entra en la conversación principal con y sin subagente.\nLÍMITES: no inventes herramientas ni cifras reales; si algo no lo sabes, escribe «no consta». Si una parte es pequeña o depende de la conversación, dilo y no la delegues.\n\nPROCESO: [descríbelo aquí, con datos ficticios]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con las partes y la decisión de delegar o no con su motivo.',
      'El modelo y las herramientas mínimas de cada subagente.',
      'El formato del informe corto de cada subagente.',
      'Una estimación marcada como ilustrativa de lo que entra en la conversación principal.'
    ],
    rubrica: [
      ['Decisión de delegar', 'Delega todo sin justificar.', 'Delega solo lo que tiene mucho papel de entrada y salida corta.', 'Y explica qué partes dejó en la conversación principal y por qué delegarlas costaría más.'],
      ['Modelo y herramientas', 'Modelo potente y todas las herramientas.', 'Modelo sencillo y herramientas mínimas por subagente.', 'Y indica en qué fallo concreto subiría de modelo o añadiría una herramienta.'],
      ['Informe de vuelta', 'Texto libre sin límite.', 'Una tabla corta con archivo y fila de cada hallazgo.', 'Y una lista de lo no comprobado y una forma de verificarlo.'],
      ['Estimación', 'No hay cuenta.', 'Compara lo que entra con y sin subagente.', 'Y reconoce que el total gastado puede subir y lo acepta por una razón concreta.']
    ]
  },
  profundizar: [
    {
      titulo: 'Cómo crear subagentes bien (Nate Herk, en inglés)',
      youtube: 'e18sdZLwP7o',
      desde: 1238,
      oficial: false,
      busca: 'Desde el minuto 20:38: tutorial práctico, con pantalla real, de cómo diseñar subagentes con foco. El de MoureDev de la lección sirve mejor para entender por qué delegar y qué se ahorra; este, para ver cómo se monta uno bien definido. Está en inglés.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'La ventana de contexto propia de cada subagente y los campos model y tools de la cabecera.'
    },
    {
      titulo: 'Anthropic · How we built our multi-agent research system',
      url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      oficial: true,
      minutos: 20,
      busca: 'Las cifras de coste frente a un chat (del orden de 4 y 15 veces) y por qué los encargos vagos duplican trabajo.'
    },
    {
      titulo: 'Claude Code · Gestionar costes',
      url: 'https://code.claude.com/docs/en/costs',
      oficial: true,
      minutos: 10,
      busca: 'Cómo crece el coste con el tamaño del contexto y qué hábitos lo mantienen bajo control.'
    }
  ],
  glosario: [
    ['Ventana de contexto (context window)', 'El sitio que tiene Claude para recordar la conversación; todo lo que lee o escribe lo ocupa.'],
    ['Token (token)', 'Pieza de texto en la que se mide lo que lee y escribe el modelo, y lo que se cobra.'],
    ['Compactación (compaction)', 'Resumir la conversación cuando la ventana se llena, perdiendo detalle.'],
    ['Subagente (subagent)', 'Ayudante con su propia ventana de contexto que devuelve solo un resumen a la conversación principal.'],
    ['Campo model (model)', 'Línea de la cabecera de un subagente que elige el modelo; uno más sencillo cuesta menos.'],
    ['Campo tools (tools)', 'Línea de la cabecera que limita lo que el subagente puede hacer: las herramientas mínimas.']
  ],
  repaso: [
    ['¿Qué ahorra un subagente?', 'El sitio de la conversación principal: su lectura se queda en su mesa y solo vuelve un resumen. No ahorra necesariamente dinero.'],
    ['¿Cuánto más gasta un sistema de agentes que un chat, según Anthropic?', 'Del orden de 4 veces un agente y de 15 veces un sistema de varios agentes.'],
    ['¿Cuándo compensa delegar?', 'Cuando entra mucho papel y sale poco: revisar muchos archivos, aislar trabajo ruidoso o investigar partes independientes.'],
    ['¿Cuándo malgasta?', 'En tareas diminutas, en tareas que necesitan el contexto de la conversación y con demasiados subagentes que repiten trabajo.'],
    ['¿Cómo se abarata un subagente?', 'Con un modelo más sencillo, las herramientas mínimas y un informe de vuelta corto.']
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Anthropic · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system'],
    ['Claude Code · Gestionar costes', 'https://code.claude.com/docs/en/costs']
  ]
};
