// VERIFICADO 2026-12-11 (web): guía de prompting (qué hacer en vez de qué no, explicar el motivo, verbos de acción; énfasis excesivo en Opus 4.5/4.6);
// evaluador-optimizador (building-effective-agents); CLAUDE.md y sesión con contexto nuevo (memory); skills se cargan cuando hacen falta (skills).
// La «traza» se pide al agente o se lee en la sesión: práctica del máster, no un nombre de función oficial.
// Tema 4.6 (módulo 02, id 02-05) · Diagnosticar y mejorar un prompt — FORMATO 10, reescritura del 2026-12-11 (antes v7).
// Cinco lecciones: diagnosticar la causa, corrección precisa, autocrítica y empezar de nuevo, mejorar con evidencia y diagnosticar un agente.
// Caso conductor: el comunicado a 140 operarios de planta sobre el nuevo calendario de turnos (ficticio), y después un conjunto de pruebas con seis comunicados.
// Analogía única: el taller mecánico. Primero se diagnostica, después se repara una pieza concreta y al final se comprueba con la prueba de siempre.
// Usa lo explicado antes: anatomía de una instrucción, ejemplos y salidas estructuradas (4.1-4.3), contexto y conversaciones largas (4.4), agentes, CLAUDE.md y notas de relevo (2.7, 3.1-3.3).
// HÁBITO: «corregir» (Diagnostica antes de corregir, habitos.js, origen antes '02-05:s2') nace ahora en la lección l1 (origen nuevo: '02-05:l1').
// Fuentes oficiales (leídas para la versión v7; PENDIENTE de reconfirmar antes de publicar, ver informe):
// - Anthropic · Prompting best practices https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
//   (decir qué hacer en lugar de qué no hacer; explicar el motivo; el lenguaje muy enfático puede hacer que Opus 4.5 y 4.6 apliquen una regla de más; verbos de acción para que actúe en vez de sugerir)
// - Anthropic Engineering · Building effective agents https://www.anthropic.com/engineering/building-effective-agents (patrón evaluador-optimizador)
// Fuente NO oficial: AI Engineer, «How Evals and Prompts Shape Agent Behavior» (Preetika Bhateja y Daniel Bump, YouTube Ads) y «Five hard earned lessons about Evals» (Ankur Goyal, Braintrust). Los datos del caso del vídeo se describen solo como lo resume el encargo.
// Práctica propia (no oficial): las cinco causas, la fórmula qué / dónde / qué mantener / por qué, la regla de reiniciar tras dos correcciones fallidas y el método de 5-10 casos con rúbrica.
// Sin captura.
window.LECCIONES_V5['02-05'] = {
  id: '02-05',
  modulo: '02',
  orden: 6,
  formato: 10,
  etiqueta: '4.6',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Diagnosticar y mejorar un prompt',
  subtitulo: 'Averigua qué falló, pide el cambio con precisión y comprueba con casos reales que la mejora funciona de verdad',
  minutos: 70,
  dominios: ['D3'],
  portada: {
    podras: [
      'Reconocer cuál de las cinco causas explica un resultado que no encaja, antes de tocar nada.',
      'Pedir un cambio con precisión: qué cambiar, dónde, qué mantener y por qué, en positivo.',
      'Decidir cuándo pedir una autocrítica, cuándo empezar de nuevo sin perder lo hecho y cuándo corregir el origen.',
      'Mejorar un prompt con evidencia: un conjunto de casos de prueba, unos criterios sencillos de sí o no y una comparación antes y después.',
      'Diagnosticar a un agente leyendo lo que hizo paso a paso y arreglando su archivo de instrucciones.'
    ],
    porque: 'En una empresa, un prompt que se retoca a ojo mejora un caso y estropea otro sin que nadie lo note. Quien sabe diagnosticar y medir cada cambio ahorra rondas, evita errores que llegan a un informe y puede defender ante un cliente por qué una versión es mejor que otra. Es la diferencia entre «a mí me funciona» y «lo hemos comprobado».',
    requisitos: [
      'Haber visto los temas 4.1 a 4.4 (partes de una instrucción, ejemplos, salidas estructuradas y contexto).',
      'Conocer la idea de agente y de archivo de instrucciones (CLAUDE.md), vistas en los temas 2.7 y 3.3.'
    ],
    proyecto: 'Dejas un pequeño conjunto de pruebas y unos criterios para el Copiloto de People Analytics: así, cada cambio en sus instrucciones se comprueba antes de darlo por bueno.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Primero el diagnóstico: las cinco causas',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'No cambies piezas al tuntún',
          texto: [
            'Un mecánico no cambia el motor porque el coche hace un ruido. Primero busca qué lo produce. Con Claude pasa igual: si el resultado no encaja, casi nunca es mala suerte. Le faltaba algo que tú tenías en la cabeza.',
            'Buscar qué produjo el fallo, y no solo corregir lo que se ve, se llama <strong>análisis de causa raíz</strong> (<em>root cause analysis</em>). Cada causa tiene un arreglo distinto, así que diagnosticar primero ahorra rondas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Claude te devuelve un comunicado correcto pero demasiado formal y largo. Escribes «Mejóralo». ¿Qué pasará?',
            o: [
              ['Claude entenderá que el tono era el problema', false, 'No tiene cómo saberlo: «mejor» puede ser más corto, más completo, más formal o más cercano.'],
              ['Nada: devolverá exactamente el mismo texto', false, 'Casi siempre cambia algo. El problema no es que no cambie, sino que no sabe qué cambiar.'],
              ['Cambiará cosas adivinando qué querías', true, 'Cambia algo, probablemente más pulido y más largo, sin saber qué fallaba. Funciona nombrar el fallo y dar la información que faltaba.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las cinco causas de un resultado que no encaja',
          texto: [
            'Casi todo fallo es una de estas cinco. Cada una indica qué información faltaba y cómo darla.',
            'El caso que seguiremos: un comunicado para 140 operarios de planta sobre el nuevo calendario de turnos. Lo leerán en el móvil y en la pantalla del comedor.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Contexto', 'No sabía para quién ni para qué era. Arreglo: di el público, el uso y el porqué.'],
              ['Criterio', 'No sabía cómo es un buen resultado para ti. Arreglo: di cómo lo vas a juzgar.'],
              ['Ejemplo', 'Se lo describiste, pero no se lo enseñaste. Arreglo: adjunta uno que te guste.'],
              ['Formato', 'Extensión, estructura o tono sin concretar. Arreglo: pide algo con un límite concreto.'],
              ['Tamaño', 'La tarea era demasiado grande para un paso. Arreglo: divide en partes.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cinco resultados que no encajan. ¿Cuál es la causa más probable de cada uno?',
            cajas: ['Contexto', 'Criterio', 'Ejemplo', 'Formato', 'Tamaño'],
            items: [
              ['El comunicado es correcto, pero suena a circular de dirección y no a tu planta.', 2, 'El tono de la casa se enseña con un ejemplo, no se describe.'],
              ['Te da un buen resumen de dos proveedores, pero tú tenías que elegir uno.', 1, 'No sabía qué decisión debía apoyar ni cómo ibas a juzgar el resultado.'],
              ['El texto no cabe en la pantalla del comedor.', 3, 'Faltaba un límite concreto de extensión.'],
              ['Pediste «el plan de comunicación completo del cambio de turnos» y salió superficial en todo.', 4, 'Era demasiado para un paso: primero el índice, luego cada pieza.'],
              ['El borrador usa términos jurídicos que los operarios no entienden.', 0, 'No sabía quién lo iba a leer.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Claude rellena los huecos con lo más probable',
          texto: [
            'Si falta información, Claude no se queda en blanco: elige lo más probable para un encargo de ese tipo. Para «un comunicado de un cambio interno», lo más probable es un texto institucional, completo y formal.',
            'El resultado no está mal hecho: está bien hecho para otro encargo. Por eso importa el diagnóstico. Si el fallo es de contexto y respondes con una regla de formato, arreglas este borrador, pero el siguiente volverá a salir igual.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Del síntoma al arreglo',
          nodos: [
            ['Síntoma', 'Es largo y formal'],
            ['Pregunta', '¿Qué no le dije?'],
            ['Causa', 'No sabía dónde se lee'],
            ['Arreglo', 'Añadir el contexto']
          ],
          pasos: [
            [0, 1, 'Ves el síntoma y no tocas nada todavía', 'El síntoma («es largo») es lo que se ve, no lo que lo produjo.'],
            [1, 2, 'Pasas las cinco causas una a una', 'Contexto, criterio, ejemplo, formato y tamaño: una de ellas casi siempre explica el síntoma.'],
            [2, 3, 'Arreglas la causa, no solo el texto', 'Con el contexto añadido, el siguiente comunicado también saldrá bien, no solo este.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Pides un resumen de las respuestas abiertas de una encuesta de clima (datos ficticios) y Claude devuelve un texto largo con todos los temas por igual. Tú querías saber qué decidir primero.',
            datos: [
              ['Síntoma', 'Resumen largo sin prioridades'],
              ['Lo que pediste', '«Resume las respuestas de la encuesta»'],
              ['Lo que tenías en mente', 'Elegir los dos temas urgentes para el comité'],
              ['Objetivo', 'Que el siguiente resumen sirva para decidir']
            ],
            o: [
              ['Pedir «hazlo más corto» y repetir', false, 'Arreglas la longitud, pero la causa sigue ahí: no sabía qué decisión debía apoyar.'],
              ['Cambiar de modelo, por si este no entiende', false, 'El problema es información que faltaba, no el modelo.'],
              ['Diagnosticar criterio: decirle que es para elegir dos temas urgentes y cómo los priorizarás', true, 'Falta de criterio: no sabía para qué decisión era. Dárselo cambia este resumen y los siguientes.']
            ],
            experto: 'Antes de corregir, pregunta qué no le dijiste. El arreglo bueno cambia la petición, no solo el texto.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Pedir el cambio con precisión',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuatro partes: qué, dónde, qué mantener y por qué',
          texto: [
            'Ya sabes que faltaba contexto. Ahora hay que pedir el cambio sin estropear lo que estaba bien: las fechas y los turnos del comunicado están validados y no se pueden tocar.',
            'Una <strong>corrección precisa</strong> (<em>actionable feedback</em>) lleva cuatro partes. La que más se olvida es «qué mantener»: si no la dices, Claude puede reescribir también lo que estaba bien.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Qué cambiar', 'El tono, la longitud, el orden…'],
              ['Dónde', 'En todo el texto, o solo en un apartado.'],
              ['Qué mantener', 'Lo que ya está bien o validado.'],
              ['Por qué', 'El motivo, para que ajuste también lo que no nombraste.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Una corrección precisa, por dentro',
          intro: 'Esta corrección sustituye a «Mejóralo, que es muy formal». Al unir las cuatro líneas sale el mensaje completo.',
          partes: [
            ['Hazlo más directo y cercano en todo el texto, con frases cortas y de tú.\n', 'Qué y dónde', 'Dice qué cambia (el tono) y dónde (todo el texto), y lo pide con un modelo claro.'],
            ['Mantén exactamente las fechas, los turnos y la persona de contacto: están validados por Relaciones Laborales.\n', 'Qué mantener', 'Protege lo validado y da la razón, así Claude no lo toca ni por mejorarlo.'],
            ['Lo leerán 140 operarios en el móvil y en la pantalla del comedor.\n', 'Por qué', 'El motivo hace que ajuste cosas que no nombraste, como los párrafos largos.'],
            ['Máximo 8 líneas.', 'Límite', 'Un límite concreto se puede comprobar de un vistazo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta corrección tiene cuatro líneas. Una provocará problemas. ¿Cuál?',
            lineas: [
              'Acorta el comunicado a 8 líneas como máximo: se leerá en la pantalla del comedor.',
              'Escribe de tú y con frases cortas.',
              'Mantén las fechas y los turnos tal como están.',
              'Mejora también lo que creas conveniente.'
            ],
            fallo: 3,
            porque: '«Lo que creas conveniente» le da permiso para cambiar cualquier cosa, incluido el contenido validado, y anula la precisión del resto.',
            arreglo: 'Quitar esa línea, o acotarla: «Si ves algo que pueda confundir a un operario, señálalo al final sin cambiarlo».'
          }
        },
        {
          tipo: 'idea',
          titulo: 'En positivo, con verbos de acción y sin gritar',
          texto: [
            'Pide lo que quieres, no lo que no quieres. «Escríbelo como se lo contarías a un compañero» funciona mejor que «no seas tan formal», porque «no formal» puede ser coloquial, telegráfico o infantil. Usa verbos de acción: «cambia», «acorta», «sustituye».',
            'La guía de Anthropic recomienda esto y avisa de que, con algunos modelos recientes, las mayúsculas y los «NUNCA» repetidos pueden hacer que apliquen una regla de más. Una instrucción tranquila con su motivo rinde mejor.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El comunicado usa jerga jurídica. ¿Qué corrección es mejor?',
            o: [
              ['«Sustituye cada término jurídico por una frase corriente; mantén las fechas y los turnos; los lee personal de planta»', true, 'En positivo, con verbo de acción, qué mantener y el motivo.'],
              ['«NO USES JERGA JURÍDICA, LA GENTE NO LA ENTIENDE»', false, 'Pide en negativo y con mayúsculas: no dice qué poner en su lugar y puede hacer que aplique la regla de más.'],
              ['«Hazlo más claro»', false, 'No dice qué cambiar ni qué mantener: es otro «mejóralo».']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Corrección precisa',
          donde: 'chat',
          situacion: 'Claude te devolvió un comunicado correcto pero formal y largo. Ya diagnosticaste la causa (le faltaba saber dónde se lee) y quieres corregirlo sin tocar las fechas.',
          piezas: [
            [
              'Cambia el tono de todo el texto: directo y cercano, con frases cortas y de tú, como se lo contarías a un compañero en el comedor.',
              'Dice qué cambiar y dónde, en positivo y con un modelo («un compañero»).',
              'Claude adivina qué es «más cercano» y puede pasarse a lo informal.'
            ],
            [
              'Mantén exactamente las fechas, los turnos y la persona de contacto: están validados.',
              'Protege lo que estaba bien y da la razón.',
              'Reescribe también lo validado y cambia una fecha sin avisar.'
            ],
            [
              'Motivo: lo leen 140 operarios en el móvil y en la pantalla del comedor.',
              'El motivo le deja ajustar cosas que no nombraste, como los párrafos largos.',
              'El texto sigue pensado para otro lector.'
            ],
            [
              'Máximo 8 líneas. Si algo puede confundir a un operario, señálalo al final sin cambiarlo.',
              'Un límite que se comprueba de un vistazo y una vía para avisar sin cambiar lo validado.',
              'No sabes si se ha pasado de largo ni qué dudas tenía.'
            ]
          ],
          descartado: [
            ['«Mejóralo, que es muy formal»', 'No dice qué cambiar, qué mantener ni para quién: Claude adivina.'],
            ['«Reescribe todo con más cercanía y mejora lo que creas conveniente»', 'Le da permiso para tocar lo que estaba validado.']
          ],
          verifica: [
            'Las fechas, los turnos y la persona de contacto son idénticos a los validados (compáralos uno a uno).',
            'No pasa de 8 líneas.',
            'No queda ningún término que un operario no entendería.',
            'Lees lo que señala al final antes de decidir si cambiarlo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Junta las correcciones y limita el cambio',
          texto: [
            'Diez correcciones en diez mensajes dejan diez versiones y más ruido en la conversación. Mejor un solo mensaje con los cambios en una lista.',
            'Si ves que Claude cambia cosas que no pediste, limita el cambio: «solo el apartado 2; el resto, idéntico». Es la parte «qué mantener» dicha de forma corta.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta corrección tiene tres fallos.',
            lineas: [
              'Esto no me convence, hazlo otra vez mejor.',
              'NUNCA uses frases largas.',
              'Mantén las fechas y los turnos.',
              'Hazlo como te parezca, tú sabrás.'
            ],
            fallos: [
              [0, 'No dice qué fallaba ni qué cambiar: es «mejóralo» con otras palabras.', 'Decir el cambio: «Acorta cada frase a 15 palabras como máximo».'],
              [1, 'Está en negativo y en mayúsculas, y no dice cómo escribir en su lugar.', 'En positivo: «Escribe frases de una sola idea, de 15 palabras como máximo».'],
              [3, 'Devuelve a Claude la decisión que debías dar tú y anula la precisión del resto.', 'Quitar la línea o dar un criterio: «Prioriza que se lea en el móvil».']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Autocrítica, empezar de nuevo y corregir el origen',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres herramientas para tres situaciones',
          texto: [
            'A veces no basta con pedir un cambio. Si notas que algo falla pero no sabes qué, pide una autocrítica. Si el mismo error vuelve ronda tras ronda, empieza de nuevo. Si corriges lo mismo en cada conversación, el problema está en el origen.',
            'Cada una resuelve un problema distinto. Usar la equivocada es como cambiar el aceite cuando lo que falla son los frenos.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Situación', 'Qué hacer'],
            filas: [
              ['Algo falla y no sabes qué', 'Autocrítica con criterios, sin reescribir'],
              ['El mismo error vuelve en la conversación', 'Resumen de lo acordado y conversación nueva'],
              ['Corriges lo mismo en cada conversación', 'Corregir el origen: la petición, el proyecto o la skill'],
              ['Está bien, pero no es lo que querías', 'Faltaba el criterio: di qué decisión apoya']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué herramienta usas en cada caso?',
            cajas: ['Autocrítica', 'Conversación nueva', 'Corregir el origen'],
            items: [
              ['El texto «suena raro» pero no sabes decir por qué', 0, 'No sabes qué falla: que Claude lo revise con tus criterios y te lo diga antes de cambiar nada.'],
              ['Tras tres rondas, vuelve la frase jurídica que ya habías quitado', 1, 'La conversación arrastra el malentendido: se resume lo acordado y se empieza de nuevo.'],
              ['Cada comunicado nuevo sale formal y lo corriges igual cada vez', 2, 'Si se repite siempre, la pieza que falta debe ir en la petición inicial o en el proyecto.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Autocrítica con criterios',
          donde: 'chat',
          situacion: 'Tienes un borrador del comunicado de turnos. Notas que algo no encaja pero no sabes qué. Antes de corregir, pides que Claude lo revise como lo leería un operario, sin reescribirlo.',
          piezas: [
            [
              'Revisa tu borrador como lo leería un operario de planta en el móvil.',
              'Le pones en el lugar del lector: la crítica sale desde quien lo va a leer.',
              'La revisión es genérica («se podría mejorar la claridad»).'
            ],
            [
              'Criterios: 1) se entiende a la primera lectura sin términos jurídicos; 2) la fecha y el turno propio se encuentran en menos de 5 segundos; 3) no pasa de 8 líneas.',
              'Los criterios son tuyos y se pueden comprobar; así la crítica no es una opinión.',
              'Claude inventa criterios distintos de los tuyos.'
            ],
            [
              'Dime los tres problemas principales, ordenados por importancia. No reescribas nada todavía.',
              'Separa evaluar de reescribir: decides tú qué se corrige.',
              'Reescribe el texto entero y cambia cosas que estaban bien.'
            ]
          ],
          descartado: [
            ['«¿Qué te parece el borrador?»', 'Sin criterios, la respuesta es una opinión amable y vaga.'],
            ['«Revísalo y arréglalo todo»', 'Mezcla evaluar y reescribir: pierdes el control de qué se cambia.']
          ],
          verifica: [
            'Cada problema señalado se puede localizar en el texto.',
            'Eliges tú dos cambios y los pides con la fórmula de corrección precisa.',
            'Compruebas a mano que no te dice «todo está bien» sin una cita del texto.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Pides una autocrítica y Claude contesta «el texto es claro y adecuado», sin más. ¿Qué haces?',
            o: [
              ['Darlo por bueno: si lo dice Claude, estará bien', false, 'Sin criterios ni citas, la autocrítica puede ser una opinión amable: no demuestra nada.'],
              ['Cambiar a mano lo que te parezca', false, 'Pierdes la ventaja de contrastar con criterios y vuelves a corregir a ciegas.'],
              ['Repetirla con tus criterios y pedir una cita del texto por cada problema', true, 'Con criterios concretos y citas, la crítica se puede comprobar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Separar generar de evaluar',
          texto: [
            'La autocrítica funciona porque separa dos trabajos: producir y evaluar. En «Building effective agents», Anthropic describe el patrón <strong>evaluador-optimizador</strong> (<em>evaluator-optimizer</em>): un paso produce, otro evalúa con criterios claros y el primero mejora con esa evaluación.',
            'Útil cuando los criterios son claros. Para algo importante, pide la crítica en una conversación nueva: allí Claude no sabe que el texto es suyo y es menos indulgente.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Empezar de nuevo sin perder lo hecho',
          donde: 'chat',
          situacion: 'Llevas varias rondas con el comunicado. El tono ya está bien, pero en cada versión vuelve a colarse «según lo dispuesto en el acuerdo». Lo has corregido dos veces. Antes de abrir una conversación nueva, pides un resumen.',
          piezas: [
            [
              'Voy a continuar en una conversación nueva. Resume lo que hemos decidido hasta ahora, para que otra conversación siga sin haber leído esta.',
              'Dice para qué sirve y quién lo leerá: alguien sin contexto.',
              'El resumen cuenta el pasado y no sirve para continuar.'
            ],
            [
              'Apartados: OBJETIVO Y PÚBLICO, REGLAS QUE FUNCIONAN (tono, longitud, datos validados), LO QUE NO HA FUNCIONADO, PENDIENTE.',
              'Separa lo que sirve de lo que falló, que es lo más útil para no repetirlo.',
              'La conversación nueva repite el mismo error.'
            ],
            [
              'Incluye como regla expresa: «sin referencias jurídicas, porque lo leen operarios». Máximo 15 líneas.',
              'Convierte el error que se repetía en una regla con su motivo y evita un volcado.',
              'La frase jurídica vuelve a aparecer en la primera versión.'
            ]
          ],
          descartado: [
            ['Seguir corrigiendo a mano cada versión', 'Funciona hoy, pero el próximo comunicado saldrá igual.'],
            ['Pegar entera la conversación anterior en la nueva', 'Trasladas el problema: la mesa nueva nace igual de llena que la vieja.']
          ],
          verifica: [
            'Lees el resumen entero y borras lo que no sea cierto antes de usarlo.',
            'La regla que se repetía aparece con su motivo.',
            'En la conversación nueva, el primer borrador ya no contiene la frase jurídica.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'El mismo fallo vuelve tras dos correcciones. Ordena qué haces.',
            pasos: [
              ['Dejar de corregir en esa conversación', 'Dos correcciones fallidas indican que la conversación arrastra el malentendido.'],
              ['Pedir un resumen de lo decidido, con reglas y lo que no funcionó', 'Es lo que viajará a la mesa nueva.'],
              ['Leerlo y quitar lo falso o lo dudoso', 'Tú decides qué papeles viajan.'],
              ['Abrir una conversación nueva con ese resumen y la pieza que faltaba', 'Mesa limpia y el origen del fallo ya corregido.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Si corriges lo mismo siempre, corrige el origen',
          texto: [
            'Si en cada conversación nueva corriges lo mismo, no es un fallo de hoy: falta una pieza en el origen. Llévala a la petición inicial, a las instrucciones del proyecto o a una skill (instrucciones guardadas que Claude carga cuando hacen falta).',
            'Así la corrección se escribe una vez y vale para todos los comunicados siguientes y para cualquier compañero del equipo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu equipo redacta cada mes un comunicado de planta y todos los meses corriges lo mismo: «demasiado formal» y «sin motivo». Llevas cuatro meses.',
            datos: [
              ['Síntoma', 'El borrador sale formal cada mes'],
              ['Qué haces', 'Corregirlo a mano en cada conversación'],
              ['Quién más lo usa', 'Otras dos personas del equipo'],
              ['Objetivo', 'Dejar de corregir lo mismo']
            ],
            o: [
              ['Seguir corrigiendo: tarda dos minutos', false, 'Son dos minutos por persona y por mes, y el error sigue sin arreglarse.'],
              ['Escribir una regla con su motivo en las instrucciones del proyecto del equipo', true, 'Se corrige el origen una vez y beneficia a todos.'],
              ['Pedir más mayúsculas en cada petición', false, 'Con algunos modelos recientes el énfasis excesivo puede hacer que apliquen una regla de más, y no arregla el origen.']
            ],
            experto: 'Lo que corriges tres veces, se escribe una vez en el origen.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Mejorar con evidencia, no con intuición',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un fallo no es una prueba',
          texto: [
            'Imagina que un comunicado sale mal y retocas el prompt. Ahora ese sale bien. ¿Has mejorado el prompt? No lo sabes: quizá estropeaste otros cinco casos que no probaste. Es como arreglar un ruido del coche y no hacer la prueba de carretera.',
            'Regla de oficio: <strong>no parchees un prompt por un solo fallo</strong>. Un caso suelto cuenta, pero no basta para cambiar nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un comunicado sale con un dato mal y añades una regla al prompt. El comunicado ya sale bien. ¿Qué conclusión es correcta?',
            o: [
              ['No lo sabes: hay que probar el cambio con más casos', true, 'Sin probar con otros casos, no sabes si has mejorado el prompt o solo ese ejemplo.'],
              ['El prompt está mejor: el fallo se ha corregido', false, 'Solo sabes que ese caso mejoró. Los demás pueden haber empeorado sin que lo veas.'],
              ['Está peor, porque una regla nueva siempre rompe algo', false, 'Tampoco es seguro: puede que mejore. Lo que falta es medirlo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un conjunto de casos de prueba',
          texto: [
            'Un <strong>caso de prueba</strong> (<em>test case</em>) es un ejemplo guardado con el resultado esperado. Con 5 a 10 casos ya se puede empezar. Reúnelos de situaciones reales variadas, incluidas las difíciles.',
            'Para el comunicado de turnos, serían seis avisos ficticios distintos, cada uno con lo que debe cumplir.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Caso (ficticio)', 'Resultado esperado'],
            filas: [
              ['Cambio de turno de noche', 'Fechas y turnos idénticos, 8 líneas'],
              ['Cierre del comedor un viernes', 'Fecha exacta y alternativa citada'],
              ['Nuevo uniforme de seguridad', 'Sin jerga, plazo de entrega correcto'],
              ['Puente festivo con turno reducido', 'Horarios intactos, tono cercano']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Una lista sencilla para juzgar cada resultado',
          texto: [
            'Una <strong>rúbrica</strong> (<em>rubric</em>) es la lista de criterios con la que juzgas cada resultado. Cuanto más simples y comprobables, mejor: preguntas de sí o no, no de «me gusta».',
            'Con la misma rúbrica para todos los casos, dos personas distintas llegan a la misma nota. Sin ella, cada una usa su propio criterio y la comparación no vale.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Criterio de la rúbrica', 'Cómo se comprueba'],
            filas: [
              ['Fechas y turnos intactos', 'Se comparan con los datos validados'],
              ['Máximo 8 líneas', 'Se cuentan'],
              ['De tú y frases cortas', 'Se lee el texto'],
              ['Sin jerga jurídica', 'Se busca en el texto']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué criterio se puede comprobar bien y cuál es una opinión?',
            cajas: ['Comprobable', 'Opinión'],
            items: [
              ['El texto no pasa de 8 líneas', 0, 'Se cuenta y da sí o no.'],
              ['El texto está bien escrito', 1, 'Cada persona lo juzgará distinto: no sirve como criterio.'],
              ['Las fechas coinciden con las validadas', 0, 'Se comparan una por una.'],
              ['Se nota que cuida a la plantilla', 1, 'Es una impresión, no se puede comprobar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Compara antes y después con los mismos casos',
          texto: [
            'Para saber si una versión nueva es mejor, pasa los mismos casos por las dos versiones y puntúa con la misma rúbrica. Solo cambia el prompt. Si cambias también los casos, no comparas lo mismo.',
            'Mira qué casos mejoran, cuáles empeoran y cuáles se quedan igual. Un cambio que arregla uno y rompe dos no es una mejora.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Caso', 'Versión A', 'Versión B'],
            filas: [
              ['Turno de noche', '4 de 4', '4 de 4'],
              ['Cierre del comedor', '2 de 4', '4 de 4'],
              ['Nuevo uniforme', '4 de 4', '3 de 4'],
              ['Puente festivo', '3 de 4', '2 de 4']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Una analista presenta su mejora del prompt con estas frases. ¿Cuál no se sostiene?',
            lineas: [
              'Pasé los mismos seis comunicados por la versión antigua y por la nueva.',
              'Puntué todos con la misma rúbrica de cuatro criterios.',
              'La nueva es mejor porque el comunicado que fallaba ahora sale bien.',
              'Guardé los resultados de las dos versiones para poder revisarlos.'
            ],
            fallo: 2,
            porque: 'Un caso que mejora no demuestra una mejora del conjunto: otros pueden haber empeorado.',
            arreglo: 'Comparar la puntuación de los seis casos en las dos versiones y mirar cuáles bajan.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Lee los resultados, no solo el porcentaje',
          texto: [
            'El porcentaje de aciertos resume, pero también engaña. Una versión puede aprobar el 90 % de los criterios y fallar justo en lo más importante. Lee los resultados reales de los casos que fallan y de algunos que aprueban.',
            'Si un criterio está mal escrito, el caso «aprueba» por una razón equivocada. Solo lo verás leyendo el texto, no mirando el número.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta analista dice que ha mejorado el prompt de comunicados. Hay tres fallos de método.',
            lineas: [
              'Probó el cambio con un único comunicado, el que había fallado.',
              'Para juzgar usó «me gusta cómo suena», sin una lista de criterios.',
              'Comparó la versión nueva con casos distintos a los de la antigua.',
              'Guardó los resultados de las dos versiones y leyó los que fallaban.'
            ],
            fallos: [
              [0, 'Un solo caso no prueba una mejora: puede haber empeorado el resto.', 'Pasar un conjunto de 5 a 10 casos por las dos versiones.'],
              [1, 'Sin criterios comprobables, cada persona juzga distinto y no hay comparación.', 'Una rúbrica corta con preguntas de sí o no.'],
              [2, 'Con casos distintos no se compara lo mismo.', 'Usar exactamente los mismos casos en las dos versiones.']
            ]
          }
        }
      ]
    },
    {
      id: 'l5',
      titulo: 'Diagnosticar a un agente',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En un chat ves el resultado y corriges. Un agente trabaja muchos pasos sin que lo vigiles, y a veces el resultado final parece correcto aunque por el camino haya hecho algo mal. Por eso hay que mirar lo que hizo, no solo lo que entregó.',
            'Ese recorrido se llama <strong>traza</strong> (<em>trace</em>): el registro, paso a paso, de qué leyó, qué decidió y qué cambió. Es el equivalente a abrir el capó.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Dónde se arregla un fallo de agente',
          nodos: [
            ['Entrega', 'Resultado con un fallo'],
            ['Traza', 'Qué hizo, paso a paso'],
            ['Instrucciones', 'CLAUDE.md del proyecto'],
            ['Prueba', 'Los mismos casos otra vez']
          ],
          pasos: [
            [0, 1, 'Lees la traza antes de corregir nada', 'La entrega solo enseña el síntoma; la traza enseña en qué paso se torció.'],
            [1, 2, 'Arreglas la instrucción que lo provocó', 'Corregir solo en el chat arregla hoy; escribirlo en el archivo de instrucciones arregla todas las sesiones siguientes.'],
            [2, 3, 'Repites tus casos de prueba', 'Compruebas que el arreglo no rompe nada de lo que ya funcionaba.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Un agente prepara los comunicados mensuales de planta (datos ficticios). ¿Dónde arreglas cada fallo?',
            cajas: ['En el archivo de instrucciones', 'Solo en esta sesión'],
            items: [
              ['Cada mes añade un párrafo jurídico que no se pidió', 0, 'Se repite siempre: la regla con su motivo debe vivir en las instrucciones del agente.'],
              ['Esta vez usó un borrador de enero en vez del de febrero', 1, 'Fue un error puntual de esta tarea: corrígelo en esta sesión y comprueba si se repite.'],
              ['Borra los avisos legales que debía conservar', 0, 'Es una regla estable: debe quedar escrita y comprobada con casos de prueba.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Diagnosticar lo que hizo un agente',
          donde: 'agente',
          situacion: 'Un agente preparó 6 comunicados ficticios y uno llegó sin el aviso legal obligatorio. Antes de tocar nada, le pides que te cuente qué hizo, paso a paso, en ese caso.',
          piezas: [
            [
              'Revisa tu trabajo en el comunicado del cierre del comedor y cuéntame, paso a paso, qué leíste, qué decidiste y qué cambiaste.',
              'Pide la traza de un caso concreto, no una opinión general.',
              'Contesta «todo correcto» sin enseñar el recorrido.'
            ],
            [
              'Indica en qué paso desapareció el aviso legal y qué instrucción tuya lo permitió o no lo impidió.',
              'Lleva la pregunta a la causa: qué instrucción faltaba o era ambigua.',
              'Obtienes una disculpa y ninguna causa.'
            ],
            [
              'No modifiques ningún archivo todavía. Propón la frase que añadirías al archivo de instrucciones, con su motivo.',
              'Separa diagnosticar de corregir y deja la decisión en tus manos.',
              'Cambia archivos sin que lo revises.'
            ]
          ],
          descartado: [
            ['«Arréglalo y no vuelvas a hacerlo»', 'Arregla este caso y no deja una regla escrita: la próxima sesión no lo recordará.'],
            ['Mirar solo el comunicado final', 'No ves en qué paso se torció ni si fue casualidad.']
          ],
          verifica: [
            'La traza coincide con lo que ves en los archivos modificados.',
            'La causa que da es una instrucción concreta, no una vaguedad.',
            'Tras añadir la regla, repites los seis casos de prueba y el aviso legal aparece en todos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un agente pierde un dato en un informe. Un compañero explica cómo lo arreglará. ¿Qué frase es la peor idea?',
            lineas: [
              'Leeré la traza para ver en qué paso desapareció el dato.',
              'Escribiré en las instrucciones del agente la regla que lo impide, con su motivo.',
              'Le pediré «ten más cuidado la próxima vez» en el chat y daré el caso por resuelto.',
              'Repetiré mis casos de prueba para ver que nada se rompe.'
            ],
            fallo: 2,
            porque: 'El chat no cambia al agente: la sesión siguiente empieza sin recordarlo y el error volverá.',
            arreglo: 'Escribir la regla en el archivo de instrucciones y comprobarla con los casos de prueba.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo compensa y qué cuesta',
          texto: [
            'Un agente compensa cuando la tarea es larga o se repite: ahí merece la pena invertir en una traza legible, en instrucciones cuidadas y en casos de prueba. Para una duda suelta, basta el chat.',
            'Cuesta tokens y contexto (cada paso se suma a lo que el agente lee) y cuesta supervisión: alguien tiene que leer trazas, revisar entregas y mantener los casos. Sin esa revisión humana, un fallo callado llega al informe.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu agente de comunicados aprueba 5 de los 6 casos de prueba. ¿Qué haces?',
            o: [
              ['Darlo por bueno: 5 de 6 es un 83 %', false, 'El porcentaje no dice cuál falló ni por qué. Puede ser el caso más importante.'],
              ['Añadir una regla nueva para ese caso y no volver a mirar', false, 'Un parche por un solo fallo, sin repetir los casos, puede romper los otros cinco.'],
              ['Leer la traza del caso que falla y de algún caso que aprueba', true, 'Mirar lo que hizo, paso a paso, enseña si el fallo es de instrucción y si los aciertos lo son por la razón correcta.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: 'xyL2Ltkh-SA',
          titulo: 'How Evals and Prompts Shape Agent Behavior',
          canal: 'AI Engineer (charla de Preetika Bhateja y Daniel Bump, YouTube Ads; no es un vídeo oficial de Anthropic)',
          idioma: 'en',
          oficial: false,
          porque: 'Un caso real: un agente que debía conservar un aviso legal lo borraba y el porcentaje de aciertos parecía bueno hasta que leyeron las trazas. Muestra el conjunto de referencia, las rúbricas y por qué no parchear tras un solo fallo. Es el mejor para entender el método con un caso; el de Braintrust en «Para profundizar» da una segunda mirada más general.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Un equipo mejora su agente de comunicados. Hay tres fallos de método.',
            lineas: [
              'Cambian las instrucciones tras ver un único comunicado erróneo.',
              'Miran el porcentaje de aciertos y no leen las trazas.',
              'Guardan sus seis casos de prueba con el resultado esperado de cada uno.',
              'Dejan el arreglo solo en el chat de la sesión, sin escribirlo en el archivo de instrucciones.'
            ],
            fallos: [
              [0, 'Parchear por un fallo puede estropear otros casos.', 'Reunir el fallo con el resto de casos y probar el cambio en todos.'],
              [1, 'Un porcentaje bueno puede esconder un fallo grave, como borrar un aviso legal.', 'Leer las trazas de los casos que fallan y de algunos que aprueban.'],
              [3, 'La próxima sesión empieza sin recordarlo y el error volverá.', 'Escribir la regla, con su motivo, en el archivo de instrucciones.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Cuál es la causa más probable de cada resultado?',
      cajas: ['Contexto', 'Criterio', 'Ejemplo', 'Formato', 'Tamaño'],
      items: [
        ['El comunicado usa términos jurídicos que los operarios no entienden.', 0, 'No sabía quién lo iba a leer.'],
        ['Te resume dos proveedores cuando tenías que elegir uno.', 1, 'No sabía qué decisión debía apoyar.'],
        ['El texto no cabe en la pantalla del comedor.', 3, 'Faltaba un límite concreto de extensión.'],
        ['Suena a circular de dirección y no a tu planta.', 2, 'El tono de la casa se enseña con un ejemplo.'],
        ['El plan completo del cambio sale superficial en todo.', 4, 'Era demasiado para un paso: primero el índice, luego cada pieza.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'El resultado no encaja y tu primer impulso es escribir «Mejóralo». ¿Qué conviene hacer antes?',
      o: [
        ['Escribirlo en mayúsculas para que lo tome en serio', false, 'El énfasis no da información nueva, y con algunos modelos recientes puede hacer que aplique una regla de más.'],
        ['Preguntarte qué no le dijiste: contexto, criterio, ejemplo, formato o tamaño', true, 'Cada causa tiene su arreglo; diagnosticar primero ahorra rondas.'],
        ['Cambiar de modelo y repetir la petición igual', false, 'El problema suele ser información que faltaba, no el modelo.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Una de estas cuatro correcciones estropeará lo que estaba bien. ¿Cuál?',
      lineas: [
        'Acorta el texto a 8 líneas porque se lee en el móvil.',
        'Reescribe todo el comunicado con más cercanía.',
        'Mantén las fechas y los turnos tal cual.',
        'Escribe de tú y con frases cortas.'
      ],
      fallo: 1,
      porque: '«Reescribe todo» contradice el cambio puntual y pone en riesgo lo validado.',
      arreglo: '«Cambia el tono; mantén exactamente las fechas y los turnos.»'
    },
    {
      tipo: 'ordenar',
      p: 'El mismo error vuelve tras dos correcciones. Ordena qué haces.',
      pasos: [
        ['Dejar de corregir en esa conversación', 'Dos correcciones fallidas: la conversación arrastra el malentendido.'],
        ['Pedir un resumen de lo decidido y de lo que no funcionó', 'Es lo que viajará a la mesa nueva.'],
        ['Revisarlo y quitar lo falso o lo dudoso', 'Tú decides qué viaja.'],
        ['Abrir una conversación nueva con el resumen y la pieza que faltaba', 'Mesa limpia y origen corregido.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Cambias el prompt y el comunicado que fallaba ahora sale bien. ¿Qué sabes con seguridad?',
      o: [
        ['Que ese caso mejoró; del resto no sabes nada hasta probarlo', true, 'Un caso que mejora no demuestra una mejora del conjunto.'],
        ['Que el prompt es mejor en general', false, 'Otros casos pueden haber empeorado sin que lo veas.'],
        ['Que el cambio ha roto otros casos', false, 'Tampoco lo sabes: lo único seguro es que hay que medirlo con más casos.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué es un criterio comprobable y qué es una opinión?',
      cajas: ['Comprobable', 'Opinión'],
      items: [
        ['No pasa de 8 líneas', 0, 'Se cuenta.'],
        ['Suena profesional', 1, 'Cada persona lo entiende de una forma.'],
        ['Las fechas coinciden con las validadas', 0, 'Se comparan una a una.'],
        ['Me gusta cómo queda', 1, 'Es una preferencia, no un criterio.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tienes dos versiones del prompt de comunicados (A y B) y seis casos de prueba con rúbrica (datos ficticios). A saca 20 de 24 puntos y B saca 21 de 24.',
      datos: [
        ['Versión A', '20 de 24 puntos'],
        ['Versión B', '21 de 24 puntos'],
        ['Detalle', 'B falla el aviso legal en un caso; A no'],
        ['Objetivo', 'Elegir la versión que usarás']
      ],
      o: [
        ['Elegir B: tiene más puntos', false, 'Falla en un criterio que no admite error. El porcentaje esconde lo más grave.'],
        ['Leer los resultados de los casos y decidir con la importancia de cada criterio, no solo con el total', true, 'Mirar los resultados reales evita aprobar una versión que falla donde más duele.'],
        ['Elegir A porque lo has usado siempre', false, 'La costumbre no es evidencia: hay que mirar qué casos fallan en cada versión.']
      ],
      experto: 'Un total parecido no es lo mismo que una versión parecida. Lee qué casos fallan y qué pesa cada criterio.'
    },
    {
      tipo: 'elegir',
      p: 'Tu agente borra un aviso legal en un comunicado. ¿Qué haces primero?',
      o: [
        ['Leer su traza para ver en qué paso desapareció el aviso', true, 'La entrega solo enseña el síntoma; la traza enseña dónde se torció.'],
        ['Pedirle en el chat «ten más cuidado»', false, 'La próxima sesión empieza sin recordarlo.'],
        ['Reescribir el comunicado tú y seguir', false, 'Arreglas hoy y el error volverá cuando no estés mirando.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Un analista mejora un prompt y lo explica así. Hay tres fallos.',
      lineas: [
        'Probó el cambio solo con el comunicado que había fallado.',
        'Juzgó el resultado según «me gusta cómo suena».',
        'Comparó la versión nueva con casos distintos a los de la antigua.',
        'Guardó seis casos y leyó los resultados que fallaban.'
      ],
      fallos: [
        [0, 'Un solo caso no demuestra una mejora del conjunto.', 'Probar el cambio con 5 a 10 casos.'],
        [1, 'Sin criterios comprobables no hay comparación posible.', 'Usar una rúbrica corta de sí o no.'],
        [2, 'Con casos distintos no se compara lo mismo.', 'Pasar exactamente los mismos casos por las dos versiones.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Reescribe esta corrección para que Claude cambie lo necesario y nada más.',
      original: 'Esto no es lo que quería, hazlo otra vez mejor.',
      modelo: 'Quería decidir entre los dos proveedores de formación, no un resumen de cada uno.\nHaz una tabla comparativa con coste, plazo, formato y riesgo.\nMantén los datos que ya has extraído de las dos propuestas.\nTermina con tu recomendación y el motivo principal, en dos líneas.',
      mira: [
        'Dice qué fallaba (el criterio: qué decisión apoya).',
        'Dice qué entregar ahora, con un formato concreto.',
        'Dice qué se mantiene.',
        'Está en positivo y con verbos de acción.'
      ]
    },
    {
      tipo: 'elegir',
      p: 'Corriges lo mismo en cada conversación nueva. ¿Qué haces?',
      o: [
        ['Seguir corrigiéndolo cada vez', false, 'Volverá a pasar y lo pagará todo el equipo.'],
        ['Cambiar la corrección a mayúsculas', false, 'No arregla el origen y puede hacer que aplique la regla de más.'],
        ['Llevarlo a la petición inicial, al proyecto o a una skill, con su motivo', true, 'Si se repite siempre, se corrige el origen una vez.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Tu primer conjunto de pruebas para el Copiloto de People Analytics',
    minutos: 45,
    enunciado: 'Primero, elige una tarea real de tu trabajo con un prompt que ya uses (con datos ficticios o agregados). Segundo, escribe 5 casos de prueba distintos, uno difícil, cada uno con el resultado esperado. Tercero, redacta una rúbrica de 3 a 4 criterios de sí o no. Cuarto, pasa los casos por tu prompt actual y puntúalos. Quinto, mejora el prompt con la corrección precisa y repite los mismos casos. Pega todo en el prompt para que Claude evalúe tu método.',
    prompt: 'Actúa como arquitecto de IA que revisa cómo un equipo de People Analytics mejora un prompt con evidencia. Voy a pegarte mi conjunto de pruebas. Evalúalo con esta rúbrica y no lo reescribas: señala.\n\nRÚBRICA: 1) Casos: ¿son entre 5 y 10, variados, con resultado esperado e incluyen alguno difícil? 2) Criterios: ¿son de sí o no y se pueden comprobar? 3) Comparación: ¿usa los mismos casos antes y después y solo cambia el prompt? 4) Lectura: ¿mira los resultados reales y no solo el porcentaje? 5) Diagnóstico: ¿identifica la causa (contexto, criterio, ejemplo, formato o tamaño) antes de corregir?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué caso de prueba me falta.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que mi empresa permite datos reales.\n\nMI CONJUNTO DE PRUEBAS: [pega aquí tus casos con el resultado esperado, tu rúbrica, las puntuaciones antes y después y la corrección que aplicaste]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu conjunto por ti.',
      'Un caso de prueba que te faltaba.',
      'Una duda sobre lo que tu empresa permite, si faltaba ese dato.'
    ],
    rubrica: [
      [
        'Casos de prueba',
        'Un solo ejemplo o ejemplos casi iguales, sin resultado esperado.',
        'Entre 5 y 10 casos variados, cada uno con su resultado esperado.',
        'Y con casos difíciles y un caso que antes falló guardado como prueba permanente.'
      ],
      [
        'Rúbrica',
        'Criterios de opinión («está bien escrito»).',
        'Tres o cuatro criterios de sí o no, comprobables.',
        'Y con los criterios que no admiten error marcados aparte.'
      ],
      [
        'Comparación',
        'Prueba la mejora con un solo caso.',
        'Pasa los mismos casos por las dos versiones con la misma rúbrica.',
        'Y explica qué casos mejoran, cuáles empeoran y por qué.'
      ],
      [
        'Lectura de resultados',
        'Se queda con el porcentaje.',
        'Lee los resultados que fallan.',
        'Y lee también algunos que aprueban, por si aprueban por una razón equivocada.'
      ],
      [
        'Diagnóstico y corrección',
        'Corrige con «mejóralo» o un parche.',
        'Identifica la causa y corrige con qué, dónde, qué mantener y por qué.',
        'Y decide si la corrección debe vivir en la petición inicial, el proyecto o el archivo de instrucciones.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic · Prompting best practices',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 20,
      busca: 'Decir lo que quieres en positivo, explicar el motivo, el efecto del lenguaje muy enfático y el uso de verbos de acción.'
    },
    {
      titulo: 'Anthropic Engineering · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 25,
      busca: 'El patrón evaluador-optimizador: cuándo un paso evalúa y otro mejora, y cuándo no compensa.'
    },
    {
      titulo: 'Five hard earned lessons about Evals · Ankur Goyal (Braintrust), AI Engineer · no oficial, en inglés',
      youtube: 'a4BV0gGmXgA',
      oficial: false,
      minutos: 20,
      busca: 'Una segunda mirada más general sobre cómo medir un prompt con casos. Opcional: el vídeo de la lección 5 sirve mejor para ver el método con un caso real; este, para ampliar con criterios de oficio.'
    }
  ],
  glosario: [
    ['Análisis de causa raíz (root cause analysis)', 'Buscar qué produjo un fallo en lugar de corregir solo su síntoma.'],
    ['Corrección precisa (actionable feedback)', 'Corrección que dice qué cambiar, dónde, qué mantener y por qué.'],
    ['Evaluador-optimizador (evaluator-optimizer)', 'Patrón en el que un paso genera, otro evalúa con criterios y el primero mejora con esa evaluación.'],
    ['Caso de prueba (test case)', 'Ejemplo guardado con el resultado esperado, para comprobar un prompt.'],
    ['Rúbrica (rubric)', 'Lista de criterios comprobables con la que se juzga cada resultado.'],
    ['Traza (trace)', 'Registro paso a paso de lo que hizo un agente: qué leyó, qué decidió y qué cambió.']
  ],
  repaso: [
    ['¿Cuáles son las cinco causas de un resultado que no encaja?', 'Contexto, criterio, ejemplo, formato y tamaño.'],
    ['¿Cuáles son las cuatro partes de una corrección precisa?', 'Qué cambiar, dónde, qué mantener y por qué, en positivo.'],
    ['Llevas dos correcciones y vuelve el mismo error. ¿Qué haces?', 'Resumir lo acordado, revisarlo y empezar una conversación nueva con la pieza que faltaba.'],
    ['¿Para qué sirve la autocrítica con criterios?', 'Para saber qué falla cuando no lo ves: Claude revisa con tus criterios, sin reescribir.'],
    ['¿Por qué no se parchea un prompt tras un solo fallo?', 'Un caso que mejora no prueba mejora del conjunto: otros pueden haber empeorado.'],
    ['¿Qué necesitas para comparar dos versiones de un prompt?', 'Entre 5 y 10 casos con resultado esperado, una rúbrica simple y los mismos casos en las dos versiones.'],
    ['¿Qué miras en un agente que falla?', 'Su traza, para ver en qué paso se torció; y arreglas su archivo de instrucciones, no solo el chat.']
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic Engineering · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents']
  ]
};
