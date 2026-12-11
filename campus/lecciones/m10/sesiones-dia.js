// VERIFICADO 2026-12-11 (web): claude --continue, claude --resume, /resume (common-workflows); regla de dos correcciones fallidas → /clear, /compact con foco (best-practices); subagentes reanudables con su historial completo y subagente nuevo con contexto propio (sub-agents).
// Tema 12.5 (módulo 06, id '10-04') · Continuar el trabajo: retomar sesiones, seguir con un subagente y dejar notas de relevo — FORMATO 10 (2026-12-11).
// Reescribe el v7 «Seguir, retomar o empezar de cero» (10-04) y ABSORBE «Cuando el agente se atasca» (10-06, archivo atascos.js; lo borra quien encarga).
// Cuatro lecciones: seguir/retomar/empezar de cero, seguir con un subagente, notas de relevo y cuando el agente se atasca.
// Analogía única: la mini oficina de 12.3 y 12.4, con un cambio de turno: lo que no se escribe en la nota de relevo, se pierde al cambiar de turno.
// Supone 4.4 (ventana de contexto, compactar, empezar de cero) y 12.1-12.4 (bucle, subagentes, cuándo compensa, la nota de encargo). Casos: datos ficticios.
// Acopla con campus/js/selector.js: pantallas `prompt` tituladas exactamente «Petición nueva tras dos fallos» y «Cierre de sesión».
// Hábitos candidatos: 'relevo' (l3: cerrar cada sesión con una nota de relevo) y 'diagnostico' (l4: preguntar qué le falta antes de corregir). Si no existen en js/datos/habitos.js, no se citan en el tema.
//
// VERIFICADO el 2026-11-29 (versión anterior, no vuelto a comprobar hoy): Claude Code · Best practices (/clear entre tareas no relacionadas; tras dos correcciones
// fallidas, /clear y petición mejor; /compact con foco; cuatro causas de un atasco: falta contexto, dijo «hecho» sin comprobación, regla que solo estaba escrita, demasiado coste;
// lo que debe cumplirse siempre va en permisos o hooks, no solo en instrucciones). Anthropic · Effective context engineering (notas fuera del contexto que se vuelven a leer).
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/common-workflows y https://code.claude.com/docs/en/cli-reference
//   1. `claude --continue` abre la conversación más reciente de la carpeta; `claude --resume` deja elegir de una lista (o por nombre); `/resume` hace lo mismo dentro de una sesión.
//   2. `/clear` vacía la conversación; `/compact` la resume (admite un foco en texto); `/rename` o `claude -n` nombran la sesión.
//   3. El CLAUDE.md de la raíz se vuelve a leer tras compactar (fuente: docs/en/memory; no se cita en pantalla).
// B) https://code.claude.com/docs/en/sub-agents
//   4. Un subagente termina y devuelve su informe; se le puede enviar un seguimiento para que continúe con su propio contexto en vez de empezar uno nuevo (¿cómo se pide y en qué versiones?).
//   5. Si se abre un subagente nuevo, empieza con memoria limpia y solo sabe lo que dice su nota.
// C) Sin fuente (criterio propio de la academia): la regla de «dos fallos» se apoya en Best practices; la plantilla de la nota de relevo es de la academia.
// Vídeos (IDs de docs/videos-bloque12.md): ZxVEmG172Xg (Nicolas Neira, es, 20:48 = 1248 s) en la lección 1; dtAJ2dOd3ko (Matt Pocock, en, /handoff, minuto 4:49) en «Para profundizar».
window.LECCIONES_V5['10-04'] = {
  id: '10-04',
  modulo: '06',
  orden: 5,
  formato: 10,
  etiqueta: '12.5',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Continuar el trabajo: retomar sesiones, seguir con un subagente y dejar notas de relevo',
  subtitulo: 'Cuándo seguir, retomar o empezar de cero, cómo continuar con un ayudante, cómo dejar el trabajo escrito para el siguiente turno y qué hacer cuando el agente se atasca',
  minutos: 55,
  dominios: ['D5'],
  portada: {
    podras: [
      'Decidir si sigues en la misma conversación, retomas una de otro día o empiezas de cero.',
      'Pedir a un ayudante que continúe su trabajo, o abrir uno nuevo cuando conviene.',
      'Cerrar cada sesión con una nota de relevo que permita a la siguiente continuar sin repetir nada.',
      'Reconocer por qué se atasca un agente y qué hacer, en lugar de repetir la orden con más fuerza.'
    ],
    porque: 'Un proyecto serio dura semanas y lo trabajan varias sesiones y varias personas. Quien sabe cortar a tiempo, dejar el estado por escrito y diagnosticar un atasco ahorra tokens y horas, y puede entregar un trabajo que no depende de una sola conversación.',
    requisitos: [
      'Haber visto 4.4 (ventana de contexto, compactar y empezar de cero).',
      'Haber visto 12.1 a 12.4 (el bucle del agente, los subagentes y cómo escribir su nota de encargo).'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su cuaderno de relevo: la nota con la que cada sesión deja listo el informe mensual para la siguiente, y el método para desatascarlo.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Seguir, retomar o empezar de cero',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Es lunes y el trabajo del viernes sigue a medias',
          texto: [
            'El viernes dejaste el informe mensual de bajas a medias, en una conversación larga donde también arreglaste una tabla y discutiste un aviso. Hoy abres Claude Code y tienes tres caminos.',
            '<strong>Seguir</strong>: es la misma tarea y la conversación va bien. <strong>Retomar</strong> (<em>resume</em>): es la misma tarea, pero de otro día, y recuperas la conversación antigua. Empezar de cero: abres una conversación limpia, porque la tarea es otra o la conversación se ha torcido.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Seguir', 'Misma tarea, ahora mismo y va bien.'],
              ['Retomar', 'Misma tarea, otro día.'],
              ['Empezar de cero', 'Tarea nueva o conversación torcida.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué haces en cada caso?',
            cajas: ['Seguir', 'Retomar', 'Empezar de cero'],
            items: [
              ['Terminar el informe de bajas que dejaste el viernes', 1, 'Misma tarea, otro día: recuperas aquella conversación.'],
              ['Preparar la encuesta de clima, que no tiene que ver con las bajas', 2, 'Tarea nueva: lo anterior sería ruido.'],
              ['Cambiar el título de la tabla que acabas de crear', 0, 'Misma tarea, ahora mismo y va bien.'],
              ['Llevas dos intentos fallidos de arreglar un cálculo y empeora', 2, 'La conversación está llena de soluciones equivocadas: mejor limpia.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué ofrece Claude Code para cada camino',
          texto: [
            'Claude Code tiene órdenes para cada camino. Abrir la última conversación de la carpeta, o elegir una anterior de una lista. Y, dentro de una sesión, vaciarla (<em>clear</em>) o resumirla para seguir con menos peso (<em>compact</em>), como viste en 4.4.',
            'Los nombres exactos cambian con las versiones. Los de ahora, que debes comprobar en la documentación, están en la tabla. Lo importante es la decisión, no la orden.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si quieres…', 'Orden a comprobar'],
            filas: [
              ['Abrir la última conversación de la carpeta', 'claude --continue'],
              ['Elegir una conversación anterior', 'claude --resume (o /resume dentro)'],
              ['Vaciar y empezar limpio', '/clear'],
              ['Resumir y seguir', '/compact, con un foco si quieres']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La regla de los dos fallos',
          texto: [
            'Si corriges dos veces lo mismo y el fallo vuelve, no escribas una tercera corrección. La conversación ya está llena de intentos equivocados, y el agente los sigue teniendo delante.',
            'Haz lo contrario: para, limpia y escribe una <strong>petición nueva</strong> que incluya lo aprendido: qué se probó, por qué falló y qué no se toca. Una petición limpia y mejor suele acertar donde la tercera corrección no.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Petición nueva tras dos fallos',
          donde: 'agente',
          situacion: 'Llevas dos intentos de sacar el total de bajas por área y salió por persona. Has limpiado la conversación y escribes la petición nueva (datos ficticios).',
          piezas: [
            ['Objetivo: el informe mensual de bajas con el total por área, no por persona.', 'Dice qué quieres sin reproches: la conversación nueva empieza sin saber nada.', 'Sin objetivo, el agente intenta adivinar y repite el primer error.'],
            ['Ya probamos agrupar en la hoja «Detalle» y salió por persona, porque esa hoja tiene una fila por baja.', 'Le cuenta lo aprendido: qué se probó y por qué falló.', 'Sin esta frase, la conversación nueva puede repetir el mismo camino.'],
            ['Usa la hoja «Bajas» y agrupa por la columna AREA.', 'Da la información que faltaba, que era la causa real del fallo.', 'Sin ella, vuelve a depender de la suerte.'],
            ['No cambies las hojas de origen ni el formato de las columnas.', 'Marca lo que no se toca, para que el arreglo no rompa otra cosa.', 'Sin límites, arreglar el total puede estropear la hoja.'],
            ['Se comprueba así: la suma de todas las áreas coincide con el número de filas de «Bajas».', 'Una comprobación que pasa o no pasa, no una opinión.', 'Sin ella, el agente dirá «hecho» sin que lo sea.'],
            ['Antes de cambiar nada, propón un enfoque distinto a los anteriores.', 'Obliga a pensar otro camino y te deja corregir el plan antes de gastar tokens.', 'Sin esto, empieza a tocar archivos con el primer enfoque que se le ocurra.']
          ],
          descartado: [
            ['«Que no, que te he dicho que es por área. Hazlo bien».', 'Es una tercera corrección con enfado: no añade ninguna información nueva.'],
            ['Seguir en la misma conversación y compactarla.', 'Compactar sirve cuando la conversación va bien; aquí resumiría también los errores.']
          ],
          verifica: [
            'La suma de las áreas coincide con las filas de la hoja de origen.',
            'Las hojas de origen no han cambiado.',
            'La respuesta propone un enfoque distinto al de los dos intentos fallidos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Llevas dos correcciones sin éxito sobre el mismo cálculo. ¿Qué haces?',
            o: [
              ['Limpiar y escribir una petición nueva con lo que se probó, por qué falló y qué no se toca', true, 'Es la regla de la guía de buenas prácticas de Claude Code: una petición limpia y mejor.'],
              ['Una tercera corrección, más enfática', false, 'El énfasis no cambia lo que tiene delante el agente: los intentos fallidos.'],
              ['Compactar y seguir corrigiendo', false, 'Compactar es para conversaciones que van bien; aquí arrastrarías un resumen de los errores.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: 'ZxVEmG172Xg',
          desde: 1248,
          titulo: 'Curso Claude Code Avanzado: Ingeniería de Agentes IA en Proyectos Reales',
          canal: 'Nicolas Neira',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 20:48 y dura unos tres minutos: Nicolas Neira enseña en un proyecto real cuándo compactar, cuándo vaciar y cómo retomar una sesión anterior. Es un curso largo de unas 2 h 45 min: quédate solo con ese tramo. Sirve para ver las órdenes en pantalla; las decisiones ya las tienes de este tema.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena lo que haces cuando una corrección no funciona.',
            pasos: [
              ['Corriges una vez, con información concreta', 'La primera corrección suele bastar si dice qué falta.'],
              ['Corriges una segunda vez y el fallo vuelve', 'Dos fallos seguidos son la señal de parar.'],
              ['Paras y escribes qué se probó y por qué falló', 'Esa frase es lo que evita repetir el error.'],
              ['Limpias la conversación', 'Se van los intentos equivocados.'],
              ['Pegas la petición nueva con lo aprendido', 'Empiezas limpio, pero ya no empiezas de cero en conocimiento.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Continuar con un ayudante',
      minutos: 11,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El ayudante entrega su informe y vuelve a su mesa',
          texto: [
            'En 12.3 viste que un subagente trabaja en su mesa y entrega un informe corto a la jefa. Cuando termina, su encargo está cumplido. Pero a veces el informe deja una duda o falta un trozo.',
            'Tienes dos opciones. Pedir a la jefa que <strong>continúe con el mismo ayudante</strong> (<em>follow-up</em>), que conserva lo que ya leyó y hizo. O abrir un <strong>ayudante nuevo</strong>, con la memoria limpia, que solo sabe lo que diga su nota.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Mismo ayudante', 'Conserva lo que ya leyó: ahorra volver a explicarlo.'],
              ['Ayudante nuevo', 'Memoria limpia: sin arrastrar dudas ni errores.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Seguir con el mismo ayudante: una duda sobre su informe',
          encargo: 'Informe de rotación del primer trimestre (datos ficticios)',
          jefe: { nombre: 'la jefa', hace: 'reenvía la duda al mismo ayudante' },
          equipo: [['Analista', 'calcula las tasas de rotación por área']],
          carpeta: ['informes/', '2-tasas.md'],
          pasos: [
            ['encargo', 'Pides las tasas por área', 'La jefa abre un analista con una nota de encargo: objetivo, material, formato y límites, como en 12.4.'],
            ['trabajan', 'El analista calcula y escribe su informe', 'Lee la exportación, calcula y deja 2-tasas.md. Tiene en su memoria lo que leyó y las decisiones que fue tomando.'],
            ['informes', 'Entrega y tú ves un dato raro', 'El área de Logística sale con un 40 %. La jefa ve solo el informe, no cómo llegó a ese dato.'],
            ['reparte', 'La jefa pide una continuación', 'En lugar de abrir otro analista y explicarle todo, pide al mismo que revise ese dato. Esto debe confirmarse en la documentación de subagentes de Claude Code.'],
            ['trabajan', 'El analista revisa con su propia memoria', 'Recuerda que dividió por la plantilla de enero, no por la media del trimestre. Corrige la fórmula sin leer de nuevo toda la exportación.'],
            ['entrega', 'Vuelve el informe corregido', 'Más barato y más rápido que empezar otro, porque conserva el contexto. Tú compruebas el dato antes de darlo por bueno.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un subagente ha entregado una ficha de módulo de formación y le falta añadir la evidencia que mide el objetivo. ¿Cómo sigues?',
            datos: [
              ['Tarea', 'Completar la misma ficha con un apartado más'],
              ['Contexto', 'El ayudante ya leyó las citas del diagnóstico'],
              ['Riesgo', 'Bajo: lo revisa una persona'],
              ['Coste', 'Releer las citas son tokens que ya se pagaron una vez']
            ],
            o: [
              ['Abrir un ayudante nuevo y volver a darle todas las citas', false, 'Pagas otra vez la lectura y puede interpretar las citas de otra forma.'],
              ['Pedir al mismo ayudante que continúe y añada la evidencia', true, 'Es la misma tarea y ya tiene el contexto: ahorras tokens y mantienes la coherencia.'],
              ['Hacerlo tú a mano porque el ayudante ya terminó', false, 'Puedes, pero pierdes el ahorro; un ayudante que continúa suele bastar.']
            ],
            experto: 'Misma tarea y contexto útil: continuar. Tarea distinta o contexto que estorba: uno nuevo.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo es mejor un ayudante nuevo',
          texto: [
            'Continuar tiene un precio: el ayudante arrastra también sus errores y sus dudas. Hay tres casos en que conviene uno nuevo. Cuando la tarea es otra y lo anterior solo estorba. Cuando el ayudante se ha torcido y repite el error. Y cuando necesitas una <strong>mirada independiente</strong>, como el revisor de 12.3, que no debe haber visto cómo se escribió el borrador.',
            'La regla de los dos fallos de la lección anterior también vale para los ayudantes: si tras dos intentos sigue igual, abre otro con una nota mejor.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Continúas con el mismo ayudante o abres uno nuevo?',
            cajas: ['Mismo ayudante', 'Ayudante nuevo'],
            items: [
              ['Le falta añadir un apartado a la ficha que acaba de entregar', 0, 'Misma tarea y contexto útil.'],
              ['Hay que revisar el comentario de absentismo que escribió otro ayudante', 1, 'Una revisión independiente no debe haber visto cómo se escribió.'],
              ['Lleva dos intentos devolviendo la misma tasa equivocada', 1, 'Se ha torcido: nota nueva y memoria limpia.'],
              ['Quieres que explique por qué eligió una fórmula', 0, 'Solo él sabe por qué la eligió.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Notas de relevo: dejar el trabajo para el siguiente turno',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Lo que no está escrito se pierde en el cambio de turno',
          texto: [
            'En un hospital, el turno de noche deja a la mañana una nota: cómo está cada paciente, qué quedó pendiente y qué se decidió. Sin esa nota, la mañana empieza a ciegas.',
            'Con los agentes pasa igual. Una conversación se cierra y se pierde; un archivo se queda. Por eso cada sesión termina con una <strong>nota de relevo</strong> (<em>handoff</em>): el estado del trabajo escrito en un archivo, para que la siguiente sesión empiece leyéndolo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué lleva una buena nota de relevo',
          texto: [
            'Una buena nota se lee en un minuto y responde a cinco preguntas. Lo escrito solo como charla no cuenta: o está en la nota, o se pierde.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Hecho', 'Qué se ha completado y cómo se comprobó.'],
              ['Pendiente', 'Lo que falta, en orden, con la primera acción concreta.'],
              ['Decisiones', 'Lo acordado y por qué, para no volver a discutirlo.'],
              ['No ha funcionado', 'Lo probado que falló, para no repetirlo.'],
              ['Cómo continuar', 'Qué archivos leer primero y qué comprobar al arrancar.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué apartado de la nota de relevo va cada cosa?',
            cajas: ['Hecho', 'Pendiente', 'Decisiones', 'No ha funcionado'],
            items: [
              ['Las tasas de rotación están calculadas y la suma cuadra con la exportación', 0, 'Algo terminado y comprobado.'],
              ['Falta redactar el resumen para dirección', 1, 'Lo que queda por hacer.'],
              ['Se excluyen las bajas por jubilación, porque dirección no las cuenta', 2, 'Una regla acordada con su motivo: no se vuelve a discutir.'],
              ['Agrupar en la hoja «Detalle» daba el total por persona', 3, 'Un intento fallido que el siguiente turno no debe repetir.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Cierre de sesión',
          donde: 'agente',
          situacion: 'Terminas la jornada con el informe de bajas a medias. Antes de cerrar, pides al agente que deje la nota de relevo en un archivo (datos ficticios).',
          piezas: [
            ['Antes de terminar, escribe el archivo relevo.md con estos apartados.', 'Fija el nombre y el sitio de la nota, para que la siguiente sesión sepa dónde buscarla.', 'Sin un archivo fijo, la nota se pierde en la conversación.'],
            ['1. Hecho: qué se ha completado y con qué comprobación.', 'Separa lo terminado de lo supuesto.', 'Sin ello, la siguiente sesión repite trabajo o se fía de lo no comprobado.'],
            ['2. Pendiente: lo que falta, en orden, con la primera acción concreta.', 'La sesión de mañana sabe por dónde empezar.', 'Sin ello, pierdes el primer cuarto de hora en recordar.'],
            ['3. Decisiones: lo acordado y por qué.', 'Evita volver a discutir lo que ya está cerrado.', 'Sin ello, el agente puede decidir otra cosa y deshacer lo acordado.'],
            ['4. No ha funcionado: lo que probamos y falló, y por qué.', 'Protege de repetir un error ya pagado.', 'Sin ello, la siguiente sesión vuelve a caer en el mismo error.'],
            ['5. Cómo continuar: qué archivos leer primero y qué comprobar al arrancar.', 'Convierte la nota en un punto de partida.', 'Sin ello, la siguiente sesión lee lo que quiera y en el orden que quiera.'],
            ['No incluyas nada que no hayamos acordado; si dudas, ponlo en «Por confirmar».', 'Evita que la nota mezcle hechos con suposiciones.', 'Sin ello, el agente rellena huecos con invenciones y mañana se toman como ciertas.']
          ],
          descartado: [
            ['«Resume la conversación».', 'Un resumen de charla mezcla lo importante con lo accesorio y no queda en un archivo fijo.'],
            ['Confiar en que la siguiente sesión se acordará de todo.', 'No se acuerda de nada: cada sesión nueva empieza sin recuerdo de la anterior.']
          ],
          verifica: [
            'El archivo relevo.md existe y tiene los cinco apartados.',
            'Lo que aparece en «Hecho» lleva su comprobación.',
            'Puedes leer solo la nota y saber por dónde empezar mañana.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'El relevo: la nota de hoy, la sesión de mañana',
          encargo: 'Informe mensual de bajas, a medias a las 18:00 (datos ficticios)',
          jefe: { nombre: 'tú, la jefa del turno', hace: 'dejas la nota antes de irte' },
          equipo: [['Sesión de hoy', 'trabaja y escribe relevo.md'], ['Sesión de mañana', 'abre limpia y empieza leyendo la nota']],
          carpeta: ['relevo.md', 'informes/'],
          pasos: [
            ['encargo', 'Terminas la jornada con el trabajo a medias', 'Las cifras están hechas y comprobadas; falta el resumen. La conversación de hoy no la verá nadie mañana.'],
            ['trabajan', 'La sesión de hoy escribe relevo.md', 'Con lo que pides en «Cierre de sesión»: hecho, pendiente, decisiones, lo que no funcionó y cómo continuar. Lo deja en la carpeta del proyecto.'],
            ['informes', 'Tú lees la nota antes de cerrar', 'Comprobar la nota es parte del trabajo: si algo no es cierto, mañana se arrastra. Corriges dos líneas y la apruebas.'],
            ['reparte', 'Al día siguiente, una sesión nueva y limpia', 'No recuerda nada de ayer. Tu primera petición es: «Lee relevo.md y dime qué vas a hacer antes de tocar nada».'],
            ['trabajan', 'La sesión de mañana lee y se pone al día', 'En un minuto sabe qué está hecho, qué decidiste y por dónde seguir. No tienes que explicar nada otra vez.'],
            ['entrega', 'Termina el resumen y actualiza la nota', 'Al final deja la nota al día para la siguiente sesión. La nota viva es el hilo que une todos los turnos.']
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: notas fuera de la conversación',
          texto: [
            'En su artículo sobre ingeniería de contexto, Anthropic describe que los agentes que trabajan mucho tiempo escriben notas fuera de su memoria de trabajo, en un archivo, y las vuelven a leer cuando las necesitan. Es una forma de memoria que no depende de que la conversación siga abierta.',
            'En vídeos de la comunidad se ve la misma práctica con otro nombre: una orden que genera un documento de traspaso para que otro agente continúe sin la conversación. Es la nota de relevo de esta lección.'
          ],
          fuente: { nombre: 'Anthropic · Effective context engineering for AI agents', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents', oficial: true },
          aprende: [
            'El estado del trabajo vive en un archivo, no en la conversación.',
            'La siguiente sesión empieza leyendo la nota, no reconstruyendo de memoria.',
            'Una nota que nadie comprueba ni actualiza deja de servir.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta nota de relevo.',
            original: 'Hemos avanzado bastante con el informe. Queda poco. Mañana seguimos.',
            modelo: 'Hecho: tasas de rotación por área calculadas; la suma coincide con las 212 filas de la exportación ficticia. Pendiente: 1) redactar el resumen de media página para dirección; 2) revisar el dato de Logística. Decisiones: se excluyen las bajas por jubilación porque dirección no las cuenta. No ha funcionado: agrupar en la hoja «Detalle» daba el total por persona. Cómo continuar: leer 2-tasas.md y empezar por el resumen. Por confirmar: si la plantilla media se calcula por trimestre.',
            mira: [
              'Lo hecho dice cómo se comprobó, no solo «avanzado».',
              'Lo pendiente es concreto y está ordenado.',
              'Las decisiones llevan su motivo.',
              'Lo que falló queda escrito y lo dudoso va aparte, en «Por confirmar».'
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuando el agente se atasca',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuatro fallos distintos en una misma tarde',
          texto: [
            'Un agente puede atascarse de formas que parecen una sola («no me hace caso»), pero tienen causas distintas. Los síntomas típicos: da vueltas sin acertar, dice «hecho» sin que lo esté, toca un archivo prohibido o pierde el hilo de lo que hacía.',
            'Tu primer impulso será repetir la orden con mayúsculas. No sirve: el énfasis no cambia ninguna de las causas. Primero el diagnóstico, después el arreglo.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Síntoma', 'Causa probable', 'Qué hacer'],
            filas: [
              ['Da vueltas sin acertar', 'Le falta algo que no ve', 'Darle la definición, un ejemplo o el resultado esperado'],
              ['Dice «hecho» y no lo está', 'No tenía cómo comprobarlo', 'Darle una prueba y pedir la evidencia'],
              ['Toca lo que no debía', 'La regla solo estaba escrita', 'Un candado, no otra frase'],
              ['Pierde el hilo o va lento y caro', 'Conversación larga o torcida', 'Nota de relevo y sesión nueva']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro fallos de una misma tarde. ¿Cuál es la causa de cada uno?',
            cajas: ['Le falta información', 'Le falta una comprobación', 'Le falta un candado', 'La conversación está llena'],
            items: [
              ['El coste por área da vueltas: no sabe que las solicitudes rechazadas no cuentan', 0, 'Una regla del negocio que no podía ver.'],
              ['Dice que el filtro por equipo está hecho y no lo está', 1, 'No tenía una prueba con dos responsables para comprobarlo.'],
              ['Vuelve a modificar el archivo de datos de prueba, aunque se lo dijiste', 2, 'Lo que no debe pasar nunca no se pide: se bloquea.'],
              ['Tras cuatro horas, la sesión es lenta, cara y olvida lo acordado', 3, 'Mucho texto acumulado: compactar o relevo y sesión nueva.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Si no ves la causa, pregúntasela',
          texto: [
            'Cuando no sabes por qué falla, para y pregunta tres cosas: «¿qué información te falta?», «¿cómo comprobarías tú que está bien?» y «¿qué has probado y por qué crees que no funcionó?» Y pide que no cambie nada hasta hablarlo.',
            'Las respuestas te llevan a la causa. Si dice «no sé si las rechazadas cuentan», faltaba información. Si no sabe cómo comprobarlo, dale tú la prueba. Si lo aclarado no basta tras dos intentos, vuelve a la regla de la lección 1.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El cálculo no cuadra y no sabes por qué. ¿Qué haces primero?',
            o: [
              ['Repetir la petición con más detalle de lo que quieres', false, 'Puede ayudar, pero no sabes qué detalle falta.'],
              ['Cambiar a un modelo más potente', false, 'Si le falta un dato, ningún modelo lo adivina.'],
              ['Parar y preguntar qué le falta, cómo lo comprobaría y qué ha probado', true, 'El diagnóstico te dice qué arreglo aplicar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Que no vuelva a pasar',
          texto: [
            'Un fallo que se repite no se corrige en el mensaje: se hace permanente. Si es información que siempre falta, va al archivo de instrucciones del proyecto. Si es algo que no puede pasar nunca, va a un <strong>candado</strong> (<em>guardrail</em>): un permiso o una regla automática que lo bloquea el sistema, siga o no el agente la instrucción.',
            'La diferencia es de fondo. Lo que se escribe es orientación y el agente normalmente la sigue, pero puede no hacerlo. Lo que bloquea el sistema se cumple siempre. Y al resolverlo, anota síntoma, causa y arreglo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat ves cada respuesta y corriges al instante. Con un agente o una oficina, un atasco puede costar muchas vueltas antes de que lo notes, y los errores se contagian de una mesa a otra. Por eso compensa poner puertas con comprobaciones, límites de vueltas y una persona al final.',
            'Un atasco con datos reales o accesos se trata distinto: primero parar, volver al último punto bueno y avisar a quien corresponda. Para una tarea suelta basta el chat; la nota de relevo y los candados se justifican cuando el trabajo dura varias sesiones o toca algo delicado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Un compañero deja instrucciones para que un agente trabaje varios días en un informe. Hay tres fallos.',
            lineas: [
              'El agente trabaja en una sola conversación que dura toda la semana.',
              'Al final de cada día escribe relevo.md con hecho, pendiente, decisiones y cómo continuar.',
              'Para que no toque los datos originales, se le pide en cada mensaje «por favor, no los modifiques».',
              'Cuando dice «hecho», se da por terminado sin mirar nada más.',
              'Tras dos correcciones sin éxito, se hace limpieza y se escribe una petición nueva con lo aprendido.',
              'Se revisa el informe antes de enviarlo a dirección.'
            ],
            fallos: [
              [0, 'Una conversación de toda la semana se llena de ruido y de intentos viejos, y cuesta cada vez más.', 'Una sesión por tarea o por día, con la nota de relevo para continuar.'],
              [2, 'Una instrucción es orientación: el agente puede no seguirla. Lo que no puede pasar nunca no se pide.', 'Bloquear la escritura en esa carpeta con un permiso o una regla automática.'],
              [3, 'Sin una comprobación, «hecho» es una opinión.', 'Pedir la evidencia: la suma cuadra, la prueba pasa, y mirarla tú antes de aceptar.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo tratas un atasco de principio a fin.',
            pasos: [
              ['Nombras el síntoma', 'Da vueltas, dice «hecho», toca lo prohibido o pierde el hilo.'],
              ['Preguntas qué le falta, cómo lo comprobaría y qué ha probado', 'Te lleva a la causa en lugar de adivinarla.'],
              ['Aplicas el arreglo que corresponde a esa causa', 'Información, prueba, candado o sesión nueva.'],
              ['Si sigue igual tras dos intentos, limpias y escribes una petición nueva', 'La regla de los dos fallos.'],
              ['Anotas síntoma, causa y arreglo, y lo haces permanente', 'Para no corregir lo mismo cada semana.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Qué haces en cada caso?',
      cajas: ['Seguir', 'Retomar', 'Empezar de cero'],
      items: [
        ['Continuar mañana el informe que dejaste a medias hoy', 1, 'Misma tarea, otro día.'],
        ['Cambiar el título de un gráfico recién creado', 0, 'Misma tarea y va bien.'],
        ['Pasar de las bajas a la encuesta de clima', 2, 'Tarea nueva: lo anterior sería ruido.'],
        ['Dos intentos fallidos y el cálculo empeora', 2, 'Conversación contaminada: petición nueva con lo aprendido.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tras dos correcciones fallidas sobre lo mismo, ¿qué es lo más eficaz?',
      o: [
        ['Compactar y seguir igual', false, 'Compactar sirve cuando va bien: aquí resumiría los errores.'],
        ['Una tercera, con más enfado', false, 'El énfasis no cambia lo que el agente tiene delante.'],
        ['Limpiar y pedir de nuevo, con lo que se probó, por qué falló y qué no se toca', true, 'Una petición limpia y mejor suele acertar donde la tercera corrección no.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un subagente entregó una ficha y falta añadir un apartado sobre lo mismo que ya leyó. ¿Qué haces?',
      o: [
        ['Pedir que continúe él, porque ya tiene el contexto', true, 'Misma tarea y contexto útil: ahorras tokens y mantienes coherencia.'],
        ['Abrir otro y darle todo de nuevo', false, 'Pagas otra vez la lectura y puede interpretarlo distinto.'],
        ['Abandonar la ficha', false, 'No hace falta: una continuación lo resuelve.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Mismo ayudante o ayudante nuevo?',
      cajas: ['Mismo ayudante', 'Ayudante nuevo'],
      items: [
        ['Completar la ficha que acaba de entregar', 0, 'Misma tarea y contexto útil.'],
        ['Revisar de forma independiente el texto que escribió otro', 1, 'Una mirada independiente no debe haber visto cómo se escribió.'],
        ['Repite una tasa equivocada tras dos intentos', 1, 'Se ha torcido: nota nueva y memoria limpia.'],
        ['Preguntarle por qué eligió una fórmula', 0, 'Solo él conserva el motivo.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Cierras la jornada con el informe de bajas a medias y mañana lo seguirá una sesión nueva.',
      datos: [
        ['Estado', 'Cifras hechas, falta el resumen'],
        ['Decisión tomada', 'Excluir bajas por jubilación'],
        ['Intento fallido', 'Agrupar en la hoja «Detalle»'],
        ['Mañana', 'Sesión nueva, sin recuerdo de hoy']
      ],
      o: [
        ['Confiar en que la sesión de mañana se acordará', false, 'Una sesión nueva empieza sin recuerdo de la anterior.'],
        ['Pedir que escriba relevo.md con hecho, pendiente, decisiones, lo que falló y cómo continuar, y revisarlo', true, 'El estado queda en un archivo que la sesión de mañana lee en un minuto.'],
        ['Pedir un resumen largo de toda la conversación', false, 'Mezcla lo importante con lo accesorio y no queda en un sitio fijo.']
      ],
      experto: 'Si algo importa mañana, está escrito en un archivo. Y revisas la nota antes de cerrar.'
    },
    {
      tipo: 'detectar',
      p: 'Esta nota de relevo tiene una línea que causará un error mañana. ¿Cuál?',
      lineas: [
        'Hecho: tasas por área calculadas; la suma coincide con las 212 filas.',
        'Pendiente: redactar el resumen para dirección.',
        'Decisión: se excluyen las bajas por jubilación.',
        'Seguramente el dato de Logística está bien; no hace falta mirarlo.'
      ],
      fallo: 3,
      porque: 'Una suposición escrita como si fuera un hecho se tomará mañana como cierta, y nadie la comprobará.',
      arreglo: 'Pasarla a «Por confirmar»: dato de Logística sin revisar (40 %).'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena cómo se cierra una sesión.',
      pasos: [
        ['Comprobar lo hecho y ver la evidencia', 'Nada se da por terminado sin verlo.'],
        ['Pedir al agente que escriba relevo.md', 'Hecho, pendiente, decisiones, lo que falló y cómo continuar.'],
        ['Leer la nota y corregir lo que no sea cierto', 'La nota la revisas tú.'],
        ['Cerrar la sesión', 'Ya no se pierde nada.'],
        ['Al día siguiente, empezar pidiendo que lea relevo.md', 'La sesión nueva se pone al día en un minuto.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Cuál es la causa de cada atasco?',
      cajas: ['Le falta información', 'Le falta una comprobación', 'Le falta un candado', 'La conversación está llena'],
      items: [
        ['Calcula mal porque no sabe que los rechazados no cuentan', 0, 'Una regla que no podía ver.'],
        ['Dice «hecho» y no lo está', 1, 'No tenía una prueba que ejecutar.'],
        ['Modifica el archivo de datos pese a pedirle que no lo haga', 2, 'Lo que no puede pasar nunca se bloquea.'],
        ['Va lento, caro y olvida lo acordado tras horas de conversación', 3, 'Mucho texto acumulado.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'No sabes por qué falla el agente. ¿Qué haces primero?',
      o: [
        ['Preguntarle qué le falta, cómo lo comprobaría y qué ha probado, sin que cambie nada aún', true, 'El diagnóstico dice qué arreglo aplicar.'],
        ['Repetir la orden en mayúsculas', false, 'El énfasis no añade información, ni prueba, ni límite.'],
        ['Cambiar de modelo sin más', false, 'Si falta un dato, ningún modelo lo adivina.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Algo que no debe pasar nunca, como tocar los datos originales. ¿Dónde lo pones?',
      o: [
        ['En cada mensaje, con un «por favor»', false, 'Es orientación: el agente puede no seguirla.'],
        ['En un candado que bloquee el sistema, un permiso o una regla automática', true, 'Se cumple aunque el agente no siga la instrucción.'],
        ['En la nota de relevo', false, 'La nota informa de lo hecho; no impide nada.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un agente lleva tres horas con la plantilla de objetivos anuales. Dos veces te dijo «hecho» con totales que no cuadraban, y ya van dos correcciones.',
      datos: [
        ['Síntoma', '«Hecho» sin comprobación y totales incorrectos'],
        ['Correcciones', 'Dos, sin éxito'],
        ['Sesión', 'Tres horas, ya larga'],
        ['Riesgo', 'Los datos van a dirección']
      ],
      o: [
        ['Una tercera corrección más clara', false, 'Rompe la regla de los dos fallos: la conversación ya está llena de intentos.'],
        ['Preguntar qué le falta, escribir lo aprendido, limpiar y pedir de nuevo con una comprobación que cuadre los totales', true, 'Diagnóstico, regla de los dos fallos y comprobación: la causa era la falta de prueba.'],
        ['Aceptar el resultado porque ya va tarde', false, 'Los números llegan a dirección: sin comprobar no se aceptan.']
      ],
      experto: 'Dos fallos son la señal de parar. Se diagnostica, se escribe lo aprendido y se empieza limpio, con una comprobación.'
    }
  ],
  hazlo: {
    titulo: 'Cierra una sesión con nota de relevo y retómala',
    minutos: 25,
    enunciado: 'En un proyecto tuyo con datos ficticios (por ejemplo, un informe de RR. HH.), trabaja unos minutos con un agente y cierra la sesión pidiendo la nota de relevo. Revísala y corrígela. Después abre una sesión nueva y limpia y empieza pidiendo que lea la nota y diga qué hará antes de tocar nada. Apunta qué le faltó a la nota.',
    prompt: 'Antes de terminar, escribe el archivo relevo.md con estos apartados.\n1. Hecho: qué se ha completado y con qué comprobación.\n2. Pendiente: lo que falta, en orden, con la primera acción concreta.\n3. Decisiones: lo acordado y por qué.\n4. No ha funcionado: lo que probamos y falló, y por qué.\n5. Cómo continuar: qué archivos leer primero y qué comprobar al arrancar.\nNo incluyas nada que no hayamos acordado; si dudas, ponlo en «Por confirmar».',
    donde: 'agente',
    debeSalir: [
      'Un archivo relevo.md con los cinco apartados.',
      'Lo hecho con su comprobación, no solo «avanzado».',
      'Una sesión nueva que lee la nota y propone por dónde seguir sin que repitas nada.',
      'Una lista de lo que le faltó a la nota para que la sesión nueva fuera más rápida.'
    ],
    rubrica: [
      ['La nota', 'Un resumen vago: «hemos avanzado».', 'Los cinco apartados, con lo hecho comprobado y lo pendiente ordenado.', 'Y separa lo acordado de lo supuesto en «Por confirmar».'],
      ['El arranque', 'Vuelves a explicarlo todo.', 'La sesión nueva lee la nota y dice qué hará.', 'Y tú compruebas su plan antes de dejarle tocar nada.'],
      ['La revisión', 'Aceptas la nota sin leerla.', 'Corriges lo que no es cierto.', 'Y anotas qué añadir a la plantilla para que el siguiente relevo sea mejor.']
    ]
  },
  profundizar: [
    {
      titulo: '/handoff is my new favourite skill (Matt Pocock, en inglés)',
      youtube: 'dtAJ2dOd3ko',
      oficial: false,
      busca: 'Desde el minuto 4:49 explica por qué una nota de traspaso no es lo mismo que compactar. Es el mejor para entender la nota de relevo como hábito; el de Nicolas Neira de la lección 1 es mejor para ver las órdenes de retomar y limpiar en castellano.'
    },
    {
      titulo: 'Claude Code · Common workflows',
      url: 'https://code.claude.com/docs/en/common-workflows',
      oficial: true,
      minutos: 20,
      busca: 'Cómo retomar conversaciones anteriores y las órdenes exactas de tu versión.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Si se puede continuar con un subagente que ya terminó y cómo se pide en tu versión.'
    },
    {
      titulo: 'Claude Code · Best practices',
      url: 'https://code.claude.com/docs/en/best-practices',
      oficial: true,
      minutos: 20,
      busca: 'La regla de las dos correcciones, las cuatro causas de un atasco y la diferencia entre instrucciones y reglas que impone el sistema.'
    }
  ],
  glosario: [
    ['Seguir', 'Continuar en la misma conversación porque la tarea es la misma y va bien.'],
    ['Retomar (resume)', 'Recuperar una conversación de otro día para continuar la misma tarea.'],
    ['Limpiar (clear)', 'Vaciar la conversación para empezar una tarea limpia, sin perder tus archivos.'],
    ['Compactar (compact)', 'Resumir una conversación larga que va bien para seguir con menos peso.'],
    ['Petición nueva tras dos fallos', 'Mensaje que escribes tras limpiar, con qué se probó, por qué falló y qué no se toca.'],
    ['Nota de relevo (handoff)', 'Archivo con el estado del trabajo (hecho, pendiente, decisiones, lo que falló y cómo continuar) para que la siguiente sesión continúe sin la conversación.'],
    ['Candado (guardrail)', 'Control que impone el sistema para que algo no pueda pasar, lo siga o no el agente.']
  ],
  repaso: [
    ['¿Cuándo sigues, retomas o empiezas de cero?', 'Sigues si es la misma tarea y va bien; retomas si es la misma tarea de otro día; empiezas de cero si la tarea es nueva o la conversación se ha torcido.'],
    ['¿Qué haces tras dos correcciones fallidas?', 'Paras, escribes qué se probó y por qué falló, limpias y pides de nuevo con eso incluido.'],
    ['¿Cuándo continúas con el mismo ayudante y cuándo abres uno nuevo?', 'Mismo si es la misma tarea y su contexto sirve; nuevo si la tarea es otra, se ha torcido o necesitas una mirada independiente.'],
    ['¿Qué lleva una nota de relevo?', 'Hecho (con comprobación), pendiente, decisiones, lo que no funcionó y cómo continuar.'],
    ['¿Qué haces cuando el agente se atasca?', 'Nombras el síntoma, preguntas qué le falta, aplicas el arreglo de su causa y haces permanente lo que se repite; lo que no puede pasar nunca, con candado.']
  ],
  fuentes: [
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · CLI reference', 'https://code.claude.com/docs/en/cli-reference'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents']
  ]
};
