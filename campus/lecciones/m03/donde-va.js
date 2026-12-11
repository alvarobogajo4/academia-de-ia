// Tema 3.1 (módulo 03, id 03-01) · El mapa de Claude: chat, proyecto, agente o sistema, y dónde va cada trabajo — FORMATO 10, reescrito el 2026-12-11.
// Cuatro lecciones: las habitaciones de Claude, cada regla en su sitio (alcance), de chat a agente (con la mini oficina) y del equipo al sistema (repartir y dejarlo escrito).
// Analogía única: Claude es una oficina con habitaciones (chat = mesa de reuniones, proyecto = despacho de un tema, agente = alguien que trabaja por su cuenta, sistema = el servicio que corre sin ti).
// Apoyos del Bloque 2: API (2.3), SDK (2.4), dónde se ejecuta (2.6), CLAUDE.md, permisos allow / ask / deny, skill, hook y subagente (2.7).
// ORIGEN DEL HÁBITO 'sitio' (s2): «Cada regla en su sitio, y en uno solo» (js/datos/habitos.js, origen '03-01:s2'): la pantalla de la regla de oro (lección 2) lo conserva.
// Fuentes. Verificadas el 2026-12-09 en la versión anterior de este tema (WebFetch):
// - Claude Help Center · What are projects?: un proyecto es un espacio de trabajo con sus propios chats y su base de conocimiento; cada proyecto puede tener instrucciones propias;
//   compartir (Team y Enterprise): «puede ver» o «puede editar», y el administrador puede desactivarlo.
// - Claude Help Center · Understanding Claude’s personalization features: las «Instrucciones» del perfil se aplican a todas tus conversaciones; las de un proyecto, solo a los chats de ese proyecto;
//   las skills se activan bajo demanda.
// - Claude Help Center · What are skills?: el nombre y la descripción se ven primero; el contenido completo se carga solo si la tarea encaja (divulgación progresiva).
// POR CONFIRMAR (esta redacción no tuvo acceso a internet; se apoya en documentación conocida y no se ha vuelto a comprobar el 2026-12-11):
// - Anthropic · Building effective agents (anthropic.com/engineering/building-effective-agents): recomienda buscar la solución más sencilla y añadir complejidad solo cuando hace falta;
//   un agente cambia más coste y tiempo por más capacidad; distingue flujos de pasos fijos y agentes que dirigen su propio proceso.
// - Claude Code · Subagents (code.claude.com/docs/en/sub-agents): cada subagente trabaja en su propio contexto y devuelve un resumen (ya usado en 2.7).
// - Nombres de menú de las capturas (Nuevo, Buscar, Proyectos, Artefactos, Programadas, Plugins, Investigación, Memoria): salen de las capturas del 2026-12-09; la pantalla puede variar según plan y versión.
// - Menús exactos de la memoria y de los conectores: no se describen aquí (temas 3.3 y 3.7).
// Capturas: ids claude-menu-lateral y claude-menu-mas de campus/lecciones/m03/capturas.js (tomadas el 2026-12-09, sin nombre, correo ni historial).
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
// En profundizar: IivxYYkJ2DI (IBM, no oficial) y LP5OCa20Zpg (Anthropic, oficial), de la misma lista.
window.LECCIONES_V5['03-01'] = {
  id: '03-01',
  modulo: '03',
  orden: 1,
  formato: 10,
  etiqueta: '3.1',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'El mapa de Claude: chat, proyecto, agente o sistema, y dónde va cada trabajo',
  subtitulo: 'Las habitaciones de Claude, dónde va cada regla, cuándo compensa un agente y cómo repartes el trabajo de un equipo y lo dejas escrito',
  minutos: 60,
  dominios: ['D2', 'D5'],
  portada: {
    podras: [
      'Nombrar las piezas de Claude y decir para qué sirve cada una.',
      'Dejar cada regla en el sitio más estrecho que no te obligue a repetirla, y en un solo sitio.',
      'Explicar cómo se reparte el trabajo entre un agente y sus ayudantes y cuándo compensa uno frente a un chat o un proyecto.',
      'Repartir los trabajos de un equipo entre chat, proyecto, agente y sistema, y dejarlo escrito en un mapa que otros puedan seguir.'
    ],
    porque: 'La mayoría de los equipos usan Claude «a ojo»: un chat para todo, sesenta líneas de instrucciones mezcladas y nadie sabe qué está aprobado. Quien sabe elegir el lugar de cada trabajo ahorra tiempo, evita errores y riesgos con datos de personas, y puede dar al equipo un criterio que se aplica. Es el primer trabajo de un referente de IA.',
    requisitos: [
      'Haber visto el Bloque 2, sobre todo la ventanilla para programas (2.3), dónde se ejecuta cada cosa (2.6) y la anatomía de un proyecto de trabajo (2.7).',
      'Tener Claude abierto en la cuenta de tu empresa para mirar sus menús (solo mirar).'
    ],
    proyecto: 'Dejas el mapa de uso de Claude: qué trabajo del Copiloto de People Analytics va en chat, en proyecto, en agente o en sistema, con responsable y revisión mensual.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Las habitaciones de Claude',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Una oficina con varias habitaciones',
          texto: [
            'Cuando alguien dice «uso Claude», puede referirse a cosas muy distintas. Para orientarte, imagina que Claude es una <strong>oficina</strong> con habitaciones. La primera es el <strong>chat</strong> (<em>chat</em>), la mesa de reuniones: hablas, pides y recibes respuesta. Lo que no esté en esa conversación, Claude no lo ve.',
            'Un <strong>proyecto</strong> (<em>project</em>) es un despacho propio de un tema, con su carpeta de documentos y sus normas en la puerta. Cada conversación que abres dentro parte de ellas.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Mismo modelo, distinta información',
          texto: [
            'Detrás de todas las habitaciones está el mismo <strong>modelo</strong> (<em>model</em>): el motor que escribe las respuestas. No cambia de una habitación a otra. Lo que cambia es lo que le llega: el <strong>contexto</strong> (<em>context</em>), todo lo que Claude tiene delante al responder.',
            'En un chat suelto, el contexto es la conversación. En un proyecto se suman sus normas y documentos. Claude no recuerda tu oficina por arte de magia: en cada conversación recibe un paquete con lo que corresponde a esa habitación.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Abres un chat nuevo, sin proyecto, y pides un resumen de «lo que hablamos ayer». ¿Qué ve Claude?',
            o: [
              ['Todas tus conversaciones anteriores, siempre', false, 'Eso solo ocurre con una pieza aparte que verás enseguida y en el tema 3.3. Un chat suelto empieza con lo que le des.'],
              ['Solo lo que hay en esa conversación, salvo lo que otra pieza le añada', true, 'El contexto de un chat suelto es la propia conversación; sin ella, Claude no sabe de qué hablaste ayer.'],
              ['Los archivos de tu ordenador, para poder buscar', false, 'Claude no ve tu ordenador por defecto: solo lo que subes o lo que conectas con permiso.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Lo que se queda en la oficina',
          texto: [
            'La <strong>memoria</strong> (<em>memory</em>) son notas que Claude guarda sobre ti y recuerda entre conversaciones. Los <strong>archivos</strong> (<em>files</em>) son documentos que dejas en la mesa para que los lea; si los subes a un chat, valen para esa conversación, y si los guardas en un proyecto, para todas las de ese proyecto.',
            'Además hay dos piezas que entregan trabajo terminado: los artefactos y Research. Las tienes resumidas abajo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Memoria', 'Notas sobre ti que Claude recuerda entre conversaciones (tema 3.3).'],
              ['Archivos', 'Documentos que Claude lee, en una conversación o en un proyecto.'],
              ['Artefacto (artifact)', 'Un documento o una pequeña aplicación terminados, que Claude te deja en un panel aparte.'],
              ['Research (investigación)', 'Un encargo de buscar en muchas fuentes y traer un informe con ellas citadas.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué habitación va cada necesidad?',
            cajas: ['Chat', 'Proyecto', 'Memoria'],
            items: [
              ['Redactar un correo de felicitación a una compañera', 0, 'Es una petición suelta: no necesita nada más que la conversación.'],
              ['Todo lo de la encuesta de clima durante dos meses, con sus documentos y definiciones', 1, 'Un tema largo con documentos y normas propias es un despacho.'],
              ['Que Claude recuerde siempre que trabajas con exportaciones del sistema de RR. HH.', 2, 'Un dato sobre ti que debe viajar entre conversaciones es memoria.'],
              ['Una duda suelta sobre una fórmula de Excel', 0, 'Se resuelve en una conversación y no hay que guardar nada.'],
              ['Las definiciones del comité de absentismo, que deben estar siempre a mano en ese tema', 1, 'Documentos y normas de un tema van en el proyecto, no en la memoria personal.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las puertas a otras aplicaciones',
          texto: [
            'Los <strong>conectores</strong> (<em>connectors</em>) son puertas a otras aplicaciones: correo, calendario, carpetas compartidas. Con ellos, Claude lee lo que hay allí en vez de que tú lo copies y lo pegues (los verás en el tema 3.7).',
            'Una <strong>skill</strong> (<em>skill</em>) es el manual de un procedimiento, como la que viste en el proyecto de la academia (tema 2.7). Claude consulta primero su nombre y su descripción, y carga el manual completo solo si la tarea lo pide (tema 3.8).'
          ]
        },
        {
          tipo: 'captura',
          id: 'claude-menu-lateral',
          titulo: 'El menú lateral: la entrada de las habitaciones',
          pie: 'La pantalla puede variar según tu plan: lo importante es saber qué hay y para qué sirve.',
          fuente: { nombre: 'Claude.ai · captura propia, 2026-12-09', url: 'https://claude.ai' },
          marcas: [
            [15, 9, 'Nuevo: empieza una conversación nueva, la mesa de reuniones.'],
            [16, 26, 'Buscar: encuentra conversaciones y proyectos pasados.'],
            [20, 43, 'Proyectos: los despachos de cada tema, con sus documentos e instrucciones.'],
            [20, 60, 'Artefactos: lo que Claude ha creado y que puedes reabrir.'],
            [22, 77, 'Programadas: tareas que Claude repite solo, a la hora que fijes.'],
            [16, 94, 'Plugins: paquetes que añaden conectores y skills.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Dos puertas fuera de la app',
          texto: [
            'Fuera de la app de Claude hay dos puertas más, que ya conoces del Bloque 2. <strong>Claude Code</strong> trabaja en tu ordenador sobre carpetas y proyectos (2.6 y 2.7). La <strong>API</strong> es la ventanilla por la que un programa usa a Claude sin que nadie escriba en un chat (2.3).',
            'Son los escalones en los que Claude hace más cosas por su cuenta y, por eso, hay que prepararlos y vigilarlos más. En las lecciones 3 y 4 verás cuándo compensa subir hasta ellos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Quieres que Claude lea el calendario del equipo para proponer reuniones. ¿Qué pieza necesitas?',
            o: [
              ['Un artefacto, que dibuja un calendario nuevo', false, 'Un artefacto crea un documento; no lee el calendario real de tu equipo.'],
              ['Memoria, para que recuerde las reuniones', false, 'Las notas sobre ti no incluyen el contenido en vivo de otra aplicación.'],
              ['Un conector al calendario', true, 'El conector es la puerta que permite a Claude leer otra aplicación con tu permiso.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cada regla en su sitio, y en uno solo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Las 60 líneas que lo mezclan todo',
          texto: [
            'Hace meses empezaste a guardar en las <strong>instrucciones del perfil</strong> (ajustes de Claude que valen para todas tus conversaciones) todo lo que no querías repetir. Ya son 60 líneas. Y pides un correo de felicitación a una compañera y sale con tono corporativo y una nota sobre «fuentes de los datos».',
            'El fallo no es la longitud. Cada línea vale para un <strong>alcance</strong> (<em>scope</em>) distinto, el conjunto de tareas a las que se aplica, y todas están en el sitio que se aplica a todo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tus instrucciones del perfil tienen 60 líneas y Claude aplica el tono corporativo a un correo personal. ¿Cuál es el problema de fondo?',
            o: [
              ['Que cada línea vale para un alcance distinto y todas están donde se aplica a todo', true, 'Lo que vale para un tema o una tarea no debe ir donde aplica siempre.'],
              ['Que Claude no entiende bien las instrucciones del perfil', false, 'Las entiende: por eso las aplica también donde no tocan.'],
              ['Que 60 líneas son demasiadas para cualquier modelo', false, 'La extensión influye, pero 6 líneas mal colocadas darían el mismo problema.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro sitios, del más ancho al más estrecho',
          texto: [
            'Una regla puede vivir en cuatro sitios. El perfil la aplica en todas tus conversaciones; el proyecto, solo en las de su tema; la skill, solo cuando se pide esa tarea; y el mensaje, solo esta vez.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Perfil', 'Todas tus conversaciones. Ejemplo: «Responde en español y con la conclusión primero».'],
              ['Proyecto', 'Las conversaciones de un tema. Ejemplo: «Rotación = bajas voluntarias / plantilla media».'],
              ['Skill', 'Una tarea concreta. Ejemplo: el procedimiento del informe mensual.'],
              ['Mensaje', 'Solo esta petición. Ejemplo: «Este mes, excluye los traslados».']
            ]
          }
        },
        {
          tipo: 'captura',
          id: 'claude-menu-mas',
          titulo: 'El menú +: lo que añades a una conversación',
          pie: 'Lo que añades aquí vale solo para esta conversación; lo permanente se deja en otros sitios. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai · captura propia, 2026-12-09', url: 'https://claude.ai' },
          marcas: [
            [50, 10, 'Subir o añadir archivos: valen para esta conversación; si los quieres permanentes, van al conocimiento de un proyecto.'],
            [32, 43, 'Plugins: conectores y skills instalables.'],
            [40, 76, 'Investigación: lanza un Research con fuentes.'],
            [30, 91, 'Memoria: lo que Claude recuerda de ti entre conversaciones.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'La regla de oro tiene dos lados',
          texto: [
            'Si pones una regla en un sitio más ancho de lo necesario, estorba donde no toca: es el correo de felicitación con nota de fuentes. Si la pones en uno más estrecho, tendrás que repetirla. Por eso: <strong>el sitio más estrecho que no te obligue a repetir</strong>.',
            'Y cada regla, en un solo sitio. Si está en dos, un día dirán cosas distintas y Claude no sabrá cuál vale. A tener un único sitio oficial para cada regla se le llama <strong>fuente única de verdad</strong> (<em>single source of truth</em>).'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cinco líneas de tus instrucciones de perfil. ¿Dónde debería ir cada una?',
            cajas: ['Perfil', 'Proyecto', 'Skill', 'Mensaje'],
            items: [
              ['«Responde en español y con la conclusión primero.»', 0, 'Es una preferencia que vale para todo lo que haces.'],
              ['«Rotación = bajas voluntarias / plantilla media; periodos en año natural.»', 1, 'Es una regla de un tema: People Analytics.'],
              ['«Para el informe mensual: 1) carga la exportación, 2) calcula por área, 3) compara con el mes anterior…»', 2, 'Es el procedimiento de una tarea concreta: se carga cuando se pide.'],
              ['«Este trimestre, excluye las bajas por jubilación.»', 3, 'Solo vale esta vez: va en el mensaje.'],
              ['«Usa el diccionario de campos de la exportación del sistema de RR. HH.»', 1, 'Es un documento de referencia de un tema: conocimiento del proyecto.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Por qué un sitio ancho cuesta caro',
          texto: [
            'Todo lo que está en el perfil se envía a Claude en cada conversación: ocupa espacio del contexto y compite por su atención aunque no tenga que ver con la tarea. Los sitios estrechos evitan ese gasto: un proyecto carga sus normas solo dentro de él.',
            'La skill es el caso más claro: Claude ve primero un nombre y una descripción breves, y el procedimiento completo solo llega si la tarea lo pide. A eso se le llama <strong>divulgación progresiva</strong> (<em>progressive disclosure</em>). Puedes tener muchas skills sin pagar su coste en cada conversación.'
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: ordenar el uso de la IA como una normativa interna',
          texto: [
            'La ayuda oficial de Claude distingue las instrucciones del perfil, que se aplican a todas tus conversaciones, de las de un proyecto, que solo valen dentro de él. Los equipos que lo usan en serio tratan esos sitios como documentos de la empresa: tienen un responsable, un registro de cambios y una revisión mensual en la que se borra lo que ya no aplica.',
            'Hay una línea roja: nunca datos personales de empleados en instrucciones, memoria ni documentos de proyecto, porque esos sitios se reutilizan en muchas conversaciones.'
          ],
          fuente: { nombre: 'Claude Help Center · Understanding Claude’s personalization features', url: 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features', oficial: true },
          aprende: [
            'Cada regla tiene un alcance: se asigna al sitio más estrecho que funcione.',
            'Un proyecto compartido es de todos: necesita dueño y calendario de revisión.',
            'Lo que se guarda para siempre no contiene datos de personas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Estas son las instrucciones de un proyecto de People Analytics. Una línea está en el sitio equivocado. ¿Cuál?',
            lineas: [
              'Rotación = bajas voluntarias / plantilla media × 100.',
              'Los periodos se cuentan en año natural; el perímetro por defecto es plantilla propia.',
              'Llámame por mi nombre y responde siempre de tú.',
              'No muestres grupos de menos de 5 personas.'
            ],
            fallo: 2,
            porque: 'Es una preferencia personal que vale para todas tus conversaciones, no solo para este tema.',
            arreglo: 'Llevarla a las instrucciones del perfil y dejar en el proyecto solo reglas del tema.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Repartir tus instrucciones por alcance',
          donde: 'chat',
          situacion: 'Tienes unas instrucciones de perfil largas y mezcladas. Pegas las líneas (sin datos de personas) y le pides a Claude que las reparta entre perfil, proyecto, skill y mensaje. Tú decides qué se queda.',
          piezas: [
            [
              'Eres un asesor de uso de Claude para una persona que empieza de cero y trabaja en People Analytics. Te pego mis instrucciones de perfil, que han crecido y se mezclan. Quiero ordenarlas por alcance, no reescribirlas desde cero.',
              'Fija el rol, el nivel y el objetivo: ordenar, no inventar.',
              'Recibes un perfil nuevo escrito por Claude que olvida tus reglas reales.'
            ],
            [
              'Para cada línea indica: ALCANCE (todo lo que hago / un tema / una tarea / solo hoy), SITIO (perfil, proyecto, skill o mensaje) y una frase con el motivo. Marca como DUPLICADA la que repita otra.',
              'Reproduce el criterio de la lección y obliga a justificar cada decisión.',
              'Una lista de sitios sin motivo que no puedes discutir.'
            ],
            [
              'FORMATO: una tabla con las columnas Línea, Alcance, Sitio, Motivo y Duplicada. Después, mis nuevas instrucciones de perfil en cinco líneas como máximo.',
              'Una tabla se revisa de un vistazo, y el límite de cinco líneas obliga a decidir.',
              'Un texto largo en el que no se ve qué se movió.'
            ],
            [
              'LÍMITES: no cambies el sentido de ninguna línea; si una línea no encaja en ningún alcance, escribe «dudosa» y pregúntame. Si ves un dato de una persona, márcalo como RIESGO y no lo copies.',
              'Evita reescrituras silenciosas y protege los datos.',
              'Claude «mejora» tus reglas hasta cambiarlas sin avisar.'
            ],
            [
              'LÍNEAS: [pega aquí tus instrucciones, sin datos de personas]',
              'Claude solo puede ordenar lo que ve.',
              'Pides «ordena mis instrucciones» sin darlas y recibes un ejemplo inventado.'
            ]
          ],
          descartado: [
            ['«Hazme unas instrucciones mejores»', 'Sin tus líneas ni un criterio, Claude escribe un perfil genérico y pierdes tus reglas.'],
            ['Pegar también documentos con datos de empleados «para dar contexto»', 'Para ordenar reglas no hacen falta datos de personas, y no deben pegarse.']
          ],
          verifica: [
            'Cada línea original aparece en la tabla, sin que falte ninguna.',
            'Los motivos tienen sentido: puedes defender cada cambio.',
            'Las líneas marcadas como duplicadas o dudosas las decides tú.',
            'Las cinco líneas del perfil valen para todas tus conversaciones, incluida la del correo de felicitación.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo reorganizarías tus 60 líneas.',
            pasos: [
              ['Hacer inventario de lo que repites y de lo que hay escrito', 'Sin inventario no se ven los duplicados.'],
              ['Asignar a cada cosa su alcance', 'Todo, un tema, una tarea o solo hoy.'],
              ['Llevar cada cosa a su sitio y borrar los duplicados', 'Un solo sitio por regla.'],
              ['Programar una revisión mensual', 'Lo que ya no aplica, fuera: también ocupa contexto.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Del chat al agente: cuándo compensa trabajar con un equipo de Claude',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La escalera de autonomía',
          texto: [
            'Los trabajos con Claude caben en cuatro lugares, de menos a más <strong>autonomía</strong> (<em>autonomy</em>): cuánto hace Claude por su cuenta antes de volver a ti. En el chat y el proyecto, tú preguntas y tú lees. Los otros dos son el agente y el sistema.',
            'La regla es subir solo lo necesario: <strong>el escalón más bajo que resuelve la tarea</strong>. Cada escalón añade preparación y riesgo.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Lugar', 'Cuándo', 'Riesgo propio'],
            filas: [
              ['Chat', 'Una vez, una persona, exploratorio', 'Creer una respuesta sin comprobarla'],
              ['Proyecto', 'Un tema que se repite, con documentos y normas', 'Instrucciones viejas o duplicadas'],
              ['Agente', 'Varios pasos con archivos o herramientas', 'Que actúe donde no debe'],
              ['Sistema', 'Masivo o repetido, sin persona delante', 'Que falle sin que nadie lo vea']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué es un agente',
          texto: [
            'Un <strong>agente</strong> (<em>agent</em>) es Claude trabajando en varios pasos con herramientas: lee archivos, ejecuta una orden, mira el resultado y decide el siguiente paso. Tú le das el objetivo y él elige el camino. Claude Code, el que viste en el tema 2.7, es un agente.',
            'Eso lo hace útil para tareas largas y arriesgado si no lo limitas. Por eso se trabaja sobre copias, con los tres cajones de permisos del tema 2.7 (allow, ask y deny) y revisando lo que entrega.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tienes 40 archivos de exportaciones (ficticios) que hay que renombrar, ordenar por mes y comprobar uno a uno con un criterio. ¿Dónde lo haces?',
            o: [
              ['En un chat, pegando los archivos de uno en uno', false, 'Son decenas de pasos repetidos: el chat se llena y tú haces de mensajero.'],
              ['En un proyecto, solo con instrucciones y documentos', false, 'Un proyecto da contexto, pero Claude no actúa sobre archivos de tu ordenador.'],
              ['Con un agente, sobre una copia de la carpeta y con permisos limitados', true, 'Varios pasos con archivos es el terreno del agente; la copia y los permisos limitan el riesgo.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'El bucle de un agente',
          nodos: [
            ['Tú', 'Dices el objetivo'],
            ['Agente', 'Decide el paso'],
            ['Herramienta', 'Lee o ejecuta'],
            ['Resultado', 'Lo que ocurrió']
          ],
          pasos: [
            [0, 1, 'Le das el objetivo y qué significa «hecho»', 'Sin esa meta clara, el agente puede dar vueltas o parar demasiado pronto.'],
            [1, 2, 'El agente elige una acción: abrir un archivo o ejecutar una orden', 'Las herramientas son lo que lo distingue de un chat: puede actuar.'],
            [2, 3, 'La herramienta devuelve un resultado, bueno o con error', 'El resultado entra en su contexto y le sirve para decidir.'],
            [3, 1, 'El agente mira el resultado y elige el siguiente paso', 'Este bucle se repite hasta cumplir el objetivo; cada vuelta cuesta tiempo y gasto.'],
            [1, 0, 'Al terminar, te entrega el resultado para que lo revises', 'La responsabilidad sigue siendo tuya: el agente propone, tú compruebas.']
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'La mini oficina: cómo se reparten el trabajo un agente y sus subagentes',
          encargo: 'Informe mensual de absentismo (datos ficticios)',
          jefe: { nombre: 'el agente principal', hace: 'reparte, revisa y entrega' },
          equipo: [
            ['Revisor de datos', 'comprueba columnas, fechas imposibles y duplicados'],
            ['Analista', 'calcula el absentismo por área'],
            ['Redactor', 'escribe el resumen para dirección']
          ],
          carpeta: ['informes/', 'borradores/', 'entregable.md'],
          pasos: [
            ['encargo', 'Le das el encargo al agente principal', 'Le pides el informe mensual con datos ficticios. Hace de jefa de equipo: en los vídeos lo verás llamado «agente orquestador», el que coordina. Como a una persona, le dices el objetivo, el contexto y qué significa «hecho».'],
            ['reparte', 'La jefa reparte notas', 'No lo hace todo ella: divide el trabajo y da a cada subagente una nota con su parte. Cada nota debe bastar por sí sola, porque el subagente no ha oído tu conversación.'],
            ['trabajan', 'Cada uno trabaja en su mesa', 'Cada subagente (el ayudante con una sola tarea del tema 2.7) trabaja en su propio espacio, con sus instrucciones y sus herramientas. Lo que lee uno no llena la memoria de la jefa.'],
            ['informes', 'Vuelve solo un informe corto', 'Al terminar, cada subagente devuelve un resumen. La jefa no ve todo lo que hicieron: por eso, en la nota, se le dice qué debe incluir el informe.'],
            ['entrega', 'Revisar, entregar y ordenar', 'La jefa une los informes y guarda el resultado en la carpeta acordada: borradores a un lado, entregable a otro. Tú revisas al final: la responsabilidad sigue siendo tuya.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena las fases de la mini oficina.',
            pasos: [
              ['Le das el encargo al agente principal', 'Sin encargo claro no hay nada que repartir.'],
              ['El agente principal reparte una nota a cada subagente', 'Cada nota debe bastar sola: el subagente no ha oído tu conversación.'],
              ['Cada subagente trabaja en su propio espacio', 'No se mezclan las tareas y se ahorra contexto.'],
              ['Cada subagente devuelve un informe corto', 'La jefa solo ve el informe, no todo lo que hizo.'],
              ['El agente principal entrega y tú revisas', 'La revisión humana cierra el ciclo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Compensa un agente cuando la tarea tiene varios pasos con archivos, se repite o es larga y ensuciaría el chat; y cuando puedes revisar lo que entrega. Si es una pregunta suelta o una respuesta corta, basta el chat; si es un tema con normas fijas, un proyecto.',
            'Un agente cuesta más: gasta más <strong>tokens</strong> (<em>tokens</em>), los trozos de texto con los que se mide el gasto; llena su contexto con lo que lee; y exige <strong>supervisión</strong> (<em>oversight</em>), una persona que compruebe lo que hace. Un equipo de subagentes multiplica ese coste.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Criterio', 'Basta chat o proyecto', 'Compensa un agente'],
            filas: [
              ['Pasos', 'Uno o pocos', 'Muchos, encadenados'],
              ['Archivos', 'Los pegas tú', 'Los lee y escribe él'],
              ['Repetición', 'Una vez', 'Cada mes o cada semana'],
              ['Revisión', 'Lees la respuesta', 'Revisas un informe o una carpeta']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Cada mes llega la exportación de bajas y siempre hay que revisar lo mismo: columnas, fechas imposibles y duplicados. ¿Qué haces?',
            datos: [
              ['Frecuencia', 'Una vez al mes'],
              ['Tarea', 'Revisar columnas, fechas y duplicados'],
              ['Riesgo', 'Los datos reales no deben salir del entorno aprobado'],
              ['Hoy', 'Lo hace a mano una persona en media hora']
            ],
            o: [
              ['Pegar la exportación real en un chat cada mes', false, 'Los datos de personas solo van por vías aprobadas, y así no queda ningún procedimiento reutilizable.'],
              ['Un agente de solo lectura con la lista de comprobaciones, probado antes con datos ficticios y con su informe revisado cada mes', true, 'Tarea repetida y acotada: compensa; con solo lectura y prueba previa, el riesgo es pequeño.'],
              ['Un agente que además corrija la exportación y la suba al sistema', false, 'Tocar datos de personas sin revisión multiplica el riesgo; el encargo era solo revisar.']
            ],
            experto: 'Repetición y tarea acotada justifican un agente; solo lectura y revisión humana limitan lo que puede salir mal.'
          }
        },
        {
          tipo: 'video',
          youtube: 'JOEql_mXK4A',
          desde: 185,
          titulo: 'Ya puedes crear tus propios agentes en Claude',
          canal: 'EDteam',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 3:05: EDteam recorre los cuatro niveles de Claude tal como son hoy, del más sencillo al más autónomo. Compáralos con los criterios de la tabla anterior. Es el mapa actual en castellano; en «Para profundizar» tienes el criterio de experto de Anthropic.'
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: empezar por lo sencillo',
          texto: [
            'En su guía para construir agentes, Anthropic recomienda buscar la solución más sencilla y añadir complejidad solo cuando hace falta. Un agente cambia más coste y más tiempo por más capacidad, y a veces basta una sola petición bien escrita.',
            'En un equipo esto se vuelve norma: nadie monta un agente para algo que resuelve un chat, y todo agente lleva un límite de herramientas, un responsable y una revisión.'
          ],
          fuente: { nombre: 'Anthropic · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Se sube de escalón solo cuando el anterior no basta.',
            'La capacidad extra de un agente se paga en coste, tiempo y supervisión.',
            'Un agente sin límites ni responsable no es un proyecto serio.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Finanzas, RR. HH. y educación. ¿Dónde harías cada trabajo?',
            cajas: ['Chat', 'Proyecto', 'Agente'],
            items: [
              ['Explorar una duda sobre cómo se calcula un indicador de brecha salarial', 0, 'Es puntual y exploratorio: un chat basta.'],
              ['Resumir cada trimestre los informes de 15 empresas con el mismo formato, entre dos personas', 1, 'Tema repetido con normas fijas y varias personas: un proyecto.'],
              ['Ordenar y comprobar 40 archivos de una carpeta ficticia con un criterio fijo', 2, 'Varios pasos sobre archivos: un agente, sobre una copia.'],
              ['Preparar clases y rúbricas con el mismo documento de criterios cada semana', 1, 'Repetido y con documento propio: un proyecto.'],
              ['Pedir una idea para el título de un comunicado', 0, 'Una petición suelta: un chat.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Del equipo al sistema: repartir el trabajo y dejarlo escrito',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El cuarto escalón: el sistema',
          texto: [
            'Un <strong>sistema</strong> (<em>system</em>) es Claude dentro de un proceso que funciona sin ti delante: un programa lo llama por la API (tema 2.3) cada vez que llega trabajo. Tiene sentido cuando el trabajo es masivo o se repite: por ejemplo, clasificar 800 comentarios de la encuesta de pulso cada mes.',
            'Gana escala y un coste que se puede medir, pero hay que vigilarlo: un límite de gasto, un registro de lo que hace y una <strong>revisión por muestra</strong> (<em>sampling</em>): mirar una parte al azar para saber si falla.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable quiere que los 800 comentarios mensuales de la encuesta de pulso se clasifiquen solos. ¿Dónde se hace?',
            datos: [
              ['Volumen', '800 comentarios cada mes, siempre igual'],
              ['Quién', 'Un proceso programado, sin persona delante'],
              ['Datos', 'Texto libre sin identificadores, aprobado'],
              ['Empresa', 'Acceso a la API a través de TI']
            ],
            o: [
              ['Un sistema por la API, con clave de proyecto, límite de gasto y muestra revisada', true, 'Masivo y repetido sin persona: es un sistema, y esos tres controles lo hacen seguro.'],
              ['Un proyecto de Claude en el que alguien pega los comentarios cada mes', false, 'Es una tarea que se repite sola: un sistema, no una conversación manual.'],
              ['Un agente con acceso a toda la carpeta de la encuesta', false, 'Más acceso del necesario, y no resuelve que el proceso corra sin persona.']
            ],
            experto: 'Lo masivo y recurrente es un sistema; lo que lo hace seguro es la clave de proyecto, el límite de gasto y la revisión por muestra.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cinco preguntas para decidir',
          texto: [
            'Para cada trabajo del equipo, haz estas preguntas en orden y quédate con el escalón más bajo que las cumple. Es el criterio que convierte tu opinión en una regla del equipo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['¿Cuántas veces?', 'Una vez, chat. Muchas, proyecto, agente o sistema.'],
              ['¿Cuántas personas?', 'Varias personas con las mismas normas piden un proyecto compartido.'],
              ['¿Necesita documentos y normas propios?', 'Si sí, proyecto como mínimo.'],
              ['¿Hay que actuar o basta con leer?', 'Actuar sobre archivos o herramientas es terreno de agente.'],
              ['¿Qué datos entran y están aprobados?', 'Con datos de personas, solo las vías aprobadas por tu empresa.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro trabajos de un equipo mixto. ¿En qué lugar va cada uno?',
            cajas: ['Chat', 'Proyecto', 'Agente', 'Sistema'],
            items: [
              ['Redactar cada semana los comunicados internos con el tono de la casa, entre tres personas', 1, 'Repetido, con normas de tono y varias personas: un proyecto.'],
              ['Clasificar cada mes 800 comentarios sin que nadie esté delante', 3, 'Masivo y sin persona: un sistema con la API.'],
              ['Entender una duda puntual sobre la fórmula de rotación', 0, 'Puntual y exploratorio: un chat.'],
              ['Revisar cada mes una carpeta de exportaciones con una lista fija de comprobaciones y entregar un informe', 2, 'Varios pasos sobre archivos y repetido: un agente de solo lectura.'],
              ['Resumir informes trimestrales de 15 empresas con el mismo formato', 1, 'Normas fijas y documentos de referencia: un proyecto.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Un mapa de tareas para un equipo',
          intro: 'Es la tabla que convierte tu criterio en el del equipo. Datos ficticios de un equipo de finanzas, RR. HH. y formación. Al unir los trozos sale el mapa completo.',
          partes: [
            ['Tarea | Frecuencia | Datos | Lugar | Responsable\n', 'La cabecera', 'Cada columna responde a una de las cinco preguntas, más quién se hace cargo.'],
            ['Resumir informes trimestrales | trimestral | públicos | Proyecto «Informes» | [responsable A]\n', 'Un proyecto', 'Repetido, con normas de formato y documentos de referencia, y dos personas.'],
            ['Clasificar comentarios de la encuesta | mensual | texto sin identificadores | Sistema (API, con TI) | [responsable B]\n', 'Un sistema', 'Masivo y sin persona delante: clave de proyecto, límite de gasto y revisión por muestra.'],
            ['Revisar exportaciones de bajas | mensual | ficticios para probar | Agente de solo lectura | [responsable C]\n', 'Un agente', 'Varios pasos sobre archivos; se prueba con datos ficticios y se revisa su informe.'],
            ['Explorar un indicador de brecha | puntual | agregados | Chat | cada persona', 'Un chat', 'Puntual: sin proyecto ni preparación.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · El «mapa de uso de Claude» que ha publicado un equipo tiene tres fallos.',
            lineas: [
              'Todo el equipo usa un único perfil compartido con las mismas 80 líneas.',
              'La definición de rotación está en el perfil, en el proyecto «Informes» y en una skill.',
              'Cada proyecto tiene un responsable y se revisa el primer lunes de cada mes.',
              'En el proyecto «Personal» se suben las nóminas del año con los nombres, para tenerlas a mano.',
              'Los comentarios de la encuesta se pegan cada mes, a mano, en un chat.'
            ],
            fallos: [
              [1, 'La misma regla en tres sitios acabará diciendo tres cosas distintas.', 'Dejarla solo en el proyecto y que lo demás apunte a él.'],
              [3, 'Datos personales en un sitio permanente, reutilizado en todas las conversaciones del proyecto.', 'Ni nombres ni nóminas en proyectos: agregados o seudonimizados, y solo por vías aprobadas.'],
              [4, 'Una tarea masiva y repetida se hace a mano doce veces al año.', 'Un sistema con la API a través de TI, con revisión por muestra.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Montar el mapa de tareas de tu equipo',
          donde: 'chat',
          situacion: 'Has hecho una lista de veinte minutos con las tareas de tu equipo (qué se hace, cada cuánto, quién y con qué datos). Le pides a Claude que proponga el lugar de cada una. No pegas datos de personas; las tareas se describen sin nombres.',
          piezas: [
            [
              'Eres un asesor que ayuda a un equipo mixto de RR. HH., finanzas y formación a decidir dónde hacer cada trabajo con Claude. Te paso una lista de tareas. Para cada una, elige el lugar: chat, proyecto, agente o sistema.',
              'Fija el rol y las cuatro opciones posibles.',
              'Recibes consejos generales sobre «usar bien la IA» que no reparten nada.'
            ],
            [
              'REGLA: elige siempre el escalón más bajo que resuelve la tarea y dime el motivo en una frase, usando estas cinco preguntas: cuántas veces, cuántas personas, si necesita documentos y normas propios, si hay que actuar o basta con leer, y qué datos entran.',
              'Convierte el criterio de la lección en el método de Claude.',
              'Claude recomienda siempre el agente o el sistema porque suenan más potentes.'
            ],
            [
              'FORMATO: una tabla con Tarea, Lugar, Motivo, Riesgo principal y Qué compruebo yo. Añade una columna «Dato aprobado» con sí, no o «hay que preguntar a TI».',
              'Cada fila trae su riesgo y su comprobación; la columna de datos evita decisiones que no te corresponden.',
              'Una lista sin controles que parece un plan.'
            ],
            [
              'LÍMITES: no inventes tareas ni cifras; si te falta un dato para decidir, escribe «falta: [qué]» y no elijas. No des nada por aprobado: eso lo confirma mi empresa.',
              'Separa lo que se sabe de lo que se supone.',
              'Claude asigna lugares sobre datos que no tiene y presenta el resultado como seguro.'
            ],
            [
              'TAREAS: [pega aquí la lista, sin nombres de personas ni datos reales]',
              'Claude solo puede repartir lo que ve.',
              'Pides un mapa «para mi equipo» sin tareas y recibes un ejemplo inventado.'
            ]
          ],
          descartado: [
            ['«Dime cuándo usar un agente»', 'Responde en general; no reparte tus tareas ni dice qué compruebas tú.'],
            ['Pegar la exportación real para que decida con datos', 'Para repartir el trabajo basta describir la tarea; los datos de personas no se pegan.']
          ],
          verifica: [
            'Cada tarea de tu lista aparece una vez y con un solo lugar.',
            'Los motivos usan las cinco preguntas y tú los puedes defender.',
            'Nada se marca como aprobado sin que lo haya confirmado tu empresa.',
            'Las tareas marcadas «falta» las completas tú antes de decidir.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta recomendación a tu equipo sobre cómo usar Claude.',
            original: 'Usad Claude para todo, que es muy bueno.',
            modelo: 'Chat: dudas y textos sueltos. Proyecto: temas que se repiten con documentos y normas propias (informes, comunicación, docencia), con un responsable y revisión mensual. Agente: tareas de varios pasos con archivos, siempre sobre copias y con permisos limitados. Sistema: lo masivo o recurrente, con TI, clave de proyecto y límite de gasto. Con datos de personas, solo vías aprobadas y las columnas necesarias.',
            mira: [
              'Asigna cada trabajo a su lugar, con el motivo.',
              'Incluye un responsable y una revisión.',
              'Pone un límite de seguridad (copias, permisos, datos mínimos).',
              'Deja lo masivo para un sistema con TI.'
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Encargar un informe a un agente con subagentes, solo lectura',
          donde: 'agente',
          situacion: 'Quieres que Claude Code prepare el informe mensual de absentismo repartiendo el trabajo entre subagentes (revisor, analista y redactor), igual que en la mini oficina. Trabaja sobre una copia con datos ficticios y no tiene permiso para modificar nada fuera de la carpeta de informes.',
          piezas: [
            [
              'Actúa como jefa de equipo de un análisis de absentismo. Objetivo: un informe mensual de una página para dirección, con datos de la carpeta datos-ficticios/. «Hecho» significa un archivo entregable.md revisado y una lista de lo que no se pudo comprobar.',
              'Fija el rol, el objetivo y qué significa «hecho».',
              'El agente decide por su cuenta cuándo parar y entrega algo a medias.'
            ],
            [
              'REPARTO: antes de empezar, enséñame el plan: qué subagente hace cada parte (revisor de datos, analista, redactor), qué nota recibe cada uno y qué debe devolver. Espera mi visto bueno.',
              'Obliga a ver el reparto y las notas antes de gastar nada.',
              'Los subagentes arrancan con encargos vagos y devuelven cosas que no encajan.'
            ],
            [
              'INFORMES: cada subagente devuelve un resumen de máximo 150 palabras con lo hecho, lo encontrado y lo que no pudo comprobar. Guarda los resúmenes en informes/ y los borradores en borradores/.',
              'La jefa solo ve lo que cada informe incluye; la carpeta deja rastro de cada paso.',
              'Vuelve un texto largo que llena el contexto de la jefa, o ningún rastro.'
            ],
            [
              'LÍMITES: solo lectura sobre datos-ficticios/; escribe únicamente en informes/, borradores/ y entregable.md. No instales nada, no ejecutes órdenes fuera de la carpeta y no hagas commit ni push. No inventes cifras: lo que no puedas calcular, dilo.',
              'Cierra lo que no has pedido y limita el daño si algo falla.',
              'El agente «arregla» los datos de origen o sube el informe a un sitio compartido.'
            ],
            [
              'AL TERMINAR: muéstrame el árbol de carpetas final, cada cifra del informe con el archivo y la columna de donde sale, y las tres comprobaciones que debo hacer yo.',
              'Te devuelve el control: sabes qué verificar y de dónde sale cada número.',
              'Das por bueno un informe cuyas cifras no puedes rastrear.'
            ]
          ],
          descartado: [
            ['«Haz el informe de absentismo»', 'Sin objetivo claro, reparto ni límites, el agente decide solo y puede tocar lo que no debe.'],
            ['Darle la exportación real de la plantilla para «probar»', 'Los datos reales solo van por vías aprobadas; la estructura se prueba con ficticios.']
          ],
          verifica: [
            'El plan que aprobaste coincide con lo que hizo cada subagente.',
            'Cada cifra se puede rastrear hasta un archivo y una columna.',
            'Solo ha escrito en informes/, borradores/ y entregable.md.',
            'No hay commit, ni subida, ni paquetes instalados.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el mapa de tareas de un compañero. ¿Qué línea no debería estar tal como está?',
            lineas: [
              'Resumir informes trimestrales → Proyecto «Informes», responsable [A]',
              'Clasificar 800 comentarios al mes → Sistema, con TI, límite de gasto y muestra revisada',
              'Explorar un indicador puntual → Chat',
              'Calcular la nómina del mes → Agente con acceso total a la carpeta de nóminas reales, sin revisión'
            ],
            fallo: 3,
            porque: 'Un agente con acceso total a datos reales y sin revisión reúne los dos riesgos que más cuestan: que actúe donde no debe y que nadie lo vea.',
            arreglo: 'Probar con datos ficticios, dar permisos de solo lectura o de una carpeta acotada, confirmar que la vía está aprobada y mantener la revisión humana.'
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué cambia entre un chat, un proyecto y un agente?',
      o: [
        ['El modelo: cada uno usa una inteligencia distinta', false, 'El modelo base es el mismo; puedes elegir el modelo, pero no es lo que distingue a las habitaciones.'],
        ['Qué información le llega a Claude y cuánto puede hacer por sí mismo', true, 'Instrucciones, documentos, herramientas y autonomía: eso define cada habitación.'],
        ['Solo el precio de cada uno', false, 'El coste varía, pero no es lo que decide dónde va un trabajo.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Dónde debería ir cada regla?',
      cajas: ['Perfil', 'Proyecto', 'Skill', 'Mensaje'],
      items: [
        ['«Respuestas en español y tablas cuando haya cifras»', 0, 'Vale para todo lo que haces.'],
        ['«Absentismo = días perdidos / días laborables; perímetro: plantilla propia»', 1, 'Es una regla de un tema: va en el proyecto.'],
        ['Los diez pasos para preparar el informe mensual de plantilla', 2, 'Es un procedimiento que solo hace falta al pedir ese informe.'],
        ['«Hoy, no cuentes las bajas por maternidad»', 3, 'Solo vale para esta petición.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Instrucciones de un proyecto de formación. ¿Qué línea sobra?',
      lineas: [
        'Los cursos se agrupan por área y trimestre.',
        'La satisfacción se mide de 1 a 5; no se muestran grupos de menos de 5 personas.',
        'La alumna E-0412 abandonó el curso por motivos de salud.',
        'Cada cifra lleva su fuente y su periodo.'
      ],
      fallo: 2,
      porque: 'Es un dato personal sobre una persona identificable, y en un sitio permanente se reutiliza en todas las conversaciones del proyecto.',
      arreglo: 'Quitarla; si hace falta, va solo en la petición y seudonimizada.'
    },
    {
      tipo: 'elegir',
      p: 'La misma regla de formato está en el perfil, en dos proyectos y en una skill. ¿Cuál es el problema?',
      o: [
        ['Que ocupa demasiado espacio en el disco', false, 'El problema no es el espacio en disco, sino lo que Claude recibe.'],
        ['Que Claude ignora las instrucciones repetidas', false, 'No las ignora: las lee todas, y por eso puede mezclarlas.'],
        ['Que un día dirán cosas distintas y Claude no sabrá cuál vale', true, 'Sin una fuente única de verdad, cada copia envejece por su lado.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'Finanzas · Dos analistas resumen cada trimestre los informes de 15 empresas, cada uno a su manera, y los resultados salen distintos.',
      datos: [
        ['Frecuencia', 'Cada trimestre, mismo formato'],
        ['Personas', 'Dos, que lo piden cada una a su manera'],
        ['Datos', 'Informes públicos de empresas'],
        ['Problema', 'Los resúmenes salen distintos según quién los pida']
      ],
      o: [
        ['Un proyecto compartido con las normas de formato y los documentos de referencia', true, 'Tema repetido, dos personas y normas propias: un proyecto da una sola fuente de las reglas.'],
        ['Cada uno con su perfil bien escrito', false, 'Mantiene dos versiones de las reglas: justo lo que hay que evitar.'],
        ['Un sistema por la API que lo haga solo', false, 'Son pocos informes y los revisa una persona: sube dos escalones sin necesidad.']
      ],
      experto: 'Lo repetido con normas propias y varias personas es un proyecto: una sola fuente de las reglas y respuestas parecidas. El sistema llegaría con volumen.'
    },
    {
      tipo: 'elegir',
      p: '¿Qué distingue a un agente de un chat?',
      o: [
        ['Que escribe respuestas más largas', false, 'La longitud no lo define: un chat también puede escribir mucho.'],
        ['Que trabaja en varios pasos con herramientas y decide el siguiente según el resultado', true, 'Ese bucle de actuar, mirar y decidir es lo que lo hace un agente.'],
        ['Que no necesita ninguna revisión humana', false, 'Al revés: al actuar por su cuenta, necesita más supervisión.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para decidir dónde se hace un trabajo.',
      pasos: [
        ['Apuntar la tarea, cada cuánto se hace, quién y con qué datos', 'Sin inventario, el reparto es una opinión.'],
        ['Preguntarte cuántas veces, cuántas personas y si necesita documentos y normas propios', 'Eso decide si basta el chat o hace falta un proyecto.'],
        ['Preguntarte si hay que actuar y si los datos están aprobados', 'Actuar sube a agente; los datos aprobados limitan las vías posibles.'],
        ['Elegir el escalón más bajo que lo cumple y apuntar responsable y revisión', 'Se decide por el mínimo suficiente y se deja escrito para el equipo.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · La encuesta de pulso trae 800 comentarios al mes y se quieren clasificar sin que nadie esté delante.',
      datos: [
        ['Volumen', '800 comentarios cada mes, siempre igual'],
        ['Quién', 'Un proceso programado'],
        ['Datos', 'Texto libre sin identificadores, aprobado'],
        ['Empresa', 'API a través de TI']
      ],
      o: [
        ['Un chat donde alguien pega los comentarios de uno en uno', false, 'Son 800 pasos manuales cada mes: no escala ni deja un procedimiento fiable.'],
        ['Un agente con acceso a toda la carpeta de la encuesta', false, 'Más acceso del necesario, y no resuelve que corra sin persona.'],
        ['Un sistema por la API con clave de proyecto, límite de gasto y revisión por muestra', true, 'Masivo y recurrente sin persona: sistema, con controles que lo hacen seguro.']
      ],
      experto: 'Lo masivo y recurrente va a un sistema; la seguridad viene de la clave de proyecto, el límite de gasto y la muestra revisada.'
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Dos equipos describen cómo usan Claude. Hay tres fallos.',
      lineas: [
        'Cada proyecto de Claude tiene un responsable y se revisa una vez al mes.',
        'Un agente que ordena archivos trabaja sobre la carpeta original de nóminas reales, con permiso de borrado.',
        'El procedimiento del informe mensual está copiado en el perfil de cada persona.',
        'La clasificación de comentarios se hace por la API con límite de gasto y una muestra revisada.',
        'El proyecto «Personal» guarda un documento con los nombres y salarios de la plantilla.'
      ],
      fallos: [
        [1, 'Un agente con permiso de borrado sobre datos reales y sin copia puede destruir trabajo o tocar datos sensibles.', 'Trabajar sobre una copia ficticia, con permisos limitados y vías aprobadas.'],
        [2, 'El mismo procedimiento duplicado en cada perfil se desactualiza por separado y ocupa contexto en todo.', 'Una sola skill compartida que se carga cuando se pide el informe.'],
        [4, 'Datos personales en un sitio permanente, reutilizado en cada conversación del proyecto.', 'Retirarlo; usar agregados o datos seudonimizados y solo por vías aprobadas.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuándo compensa más un agente?',
      o: [
        ['En una tarea larga de varios pasos con archivos, que se repite y cuyo resultado puedes revisar', true, 'Cumple los motivos clave: pasos encadenados, repetición y revisión posible.'],
        ['Siempre, porque trabaja más rápido que tú', false, 'Gasta más tokens, llena su contexto y exige supervisión: no siempre compensa.'],
        ['Cuando quieres una respuesta corta a una duda', false, 'Para una duda suelta basta el chat: el agente sube coste y riesgo sin necesidad.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta petición para ordenar tus instrucciones de Claude.',
      original: 'Reorganiza mis instrucciones.',
      modelo: 'Eres un asesor de uso de Claude para alguien que empieza de cero y trabaja en People Analytics. Te pego mis instrucciones de perfil. Para cada línea indica su alcance (todo, un tema, una tarea o solo hoy), el sitio (perfil, proyecto, skill o mensaje) y el motivo en una frase; marca las duplicadas. Responde con una tabla y mis nuevas instrucciones de perfil en cinco líneas como máximo. No cambies el sentido de ninguna línea; si una no encaja, escribe «dudosa» y pregúntame. No copies datos de personas. [líneas]',
      mira: [
        'Un rol y un nivel claros.',
        'Le das las líneas, no solo la orden.',
        'Un formato y un límite de longitud para el resultado.',
        'Un límite: no cambiar el sentido y avisar de lo dudoso.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'Educación · Una docente usa Claude para preparar clases, corregir con rúbricas y escribir correos a familias, todo con un único perfil mezclado.',
      datos: [
        ['Tareas', 'Tres tipos de trabajo, a menudo el mismo día'],
        ['Instrucciones', 'Un único perfil con todo mezclado'],
        ['Datos', 'Nombres de alumnos en algunos correos'],
        ['Problema', 'El tono de los correos aparece en las rúbricas']
      ],
      o: [
        ['Añadir más instrucciones al perfil para distinguir los casos', false, 'Sube la mezcla y el contexto: es el problema original.'],
        ['Un perfil con preferencias generales y un proyecto por tipo de trabajo, sin datos identificables en los sitios permanentes', true, 'Cada regla con su alcance; los nombres, solo en el mensaje y mínimos.'],
        ['Una skill distinta para cada correo', false, 'Una skill es el procedimiento de una tarea, no un mensaje suelto.']
      ],
      experto: 'La mezcla se arregla repartiendo por alcance, no con más reglas. Y los datos de personas nunca van en sitios permanentes.'
    }
  ],
  hazlo: {
    titulo: 'El mapa de uso de Claude de tu equipo',
    minutos: 30,
    enunciado: 'Haz el inventario de lo que repites a Claude y de las tareas habituales de tu equipo (de RR. HH., finanzas, formación o el ámbito que prefieras). Reorganiza las reglas por alcance y asigna cada tarea a chat, proyecto, agente o sistema, con su motivo y su riesgo. Para al menos una tarea, decide si compensa un agente con subagentes y por qué. Pide a Claude que revise tu mapa con el prompt y contrasta lo que dice con lo que ves.',
    prompt: 'Eres un experto en organizar el trabajo de un equipo con Claude. Evalúa mi mapa de uso. Te lo pego con mi inventario, el reparto de tareas, la nueva distribución de reglas y mis instrucciones de perfil.\n\nPara cada uno de estos criterios dime el nivel (insuficiente, competente o experto), una cita de mi mapa que lo justifique y una mejora concreta: ALCANCE (cada regla en el sitio más estrecho y en uno solo), REPARTO (cada tarea en el escalón más bajo que funciona, con motivo y riesgo), AGENTE (si propongo uno, si compensa y qué límites lleva) y DATOS (ningún dato de personas en sitios permanentes y solo vías aprobadas).\n\nFORMATO: una tabla con cuatro filas y, al final, la información que sigue en un sitio demasiado amplio y la pregunta que me haría el equipo y mi mapa no responde.\nLÍMITES: no inventes nada que no esté en el mapa; si no puedes comprobar algo, escríbelo en «No comprobado». No des por aprobada ninguna vía de datos.\n\nMAPA: [pega aquí tu inventario, el reparto de tareas, la distribución de reglas y tus instrucciones de perfil, sin datos de personas]',
    donde: 'chat',
    debeSalir: [
      'Un inventario con cada información y cada tarea, con su alcance y su lugar.',
      'Tus instrucciones de perfil en cinco líneas como máximo.',
      'Al menos una tarea con la decisión razonada de usar o no un agente (y, si lo usas, con sus límites).',
      'Qué vías están aprobadas en tu empresa, quién mantiene cada proyecto y cuándo se revisa.'
    ],
    rubrica: [
      [
        'Alcance',
        'Todo sigue en el perfil o repetido en varios sitios.',
        'Cada información en el sitio con el alcance justo, sin duplicados.',
        'Y justifica los casos dudosos (por ejemplo, la marca o un procedimiento largo).'
      ],
      [
        'Reparto de tareas',
        'Todo en el chat, o la herramienta más compleja para todo.',
        'Cada tarea en el escalón más bajo que funciona, con su motivo.',
        'Y señala el riesgo propio de cada escalón y qué comprueba una persona.'
      ],
      [
        'Decisión sobre el agente',
        'Usa un agente porque suena potente, sin criterio.',
        'Decide con criterios (pasos, archivos, repetición, revisión) y limita permisos.',
        'Y estima el coste en contexto y supervisión frente a la alternativa más sencilla.'
      ],
      [
        'Datos y gobierno',
        'Hay datos personales en sitios permanentes o no dice quién mantiene qué.',
        'Ningún dato personal fuera del mensaje; hay responsable y revisión mensual.',
        'Y distingue lo aprobado en tu empresa y dice a quién pedir lo que falta.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · What are projects?',
      url: 'https://support.claude.com/en/articles/9517075-what-are-projects',
      oficial: true,
      minutos: 10,
      busca: 'Qué guarda un proyecto (chats, base de conocimiento, instrucciones) y cómo se comparte en los planes de equipo.'
    },
    {
      titulo: 'Claude Help Center · Understanding Claude’s personalization features',
      url: 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features',
      oficial: true,
      minutos: 10,
      busca: 'La diferencia entre instrucciones del perfil, instrucciones de proyecto y skills.'
    },
    {
      titulo: 'Claude Help Center · What are skills?',
      url: 'https://support.claude.com/en/articles/12512176-what-are-skills',
      oficial: true,
      minutos: 10,
      busca: 'Cómo Claude carga una skill solo cuando la tarea lo pide.'
    },
    {
      titulo: 'Anthropic · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 20,
      busca: 'Cuándo basta una petición sencilla y cuándo compensa un agente, y qué patrones usan los equipos.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se define un subagente, qué herramientas puede usar y cómo devuelve su resultado.'
    },
    {
      titulo: 'Todos los conceptos de Claude Cowork explicados (para gente normal) (Pablo Tapias, en castellano)',
      youtube: '5RvkayO1nk4',
      oficial: false,
      minutos: 30,
      busca: 'Un glosario visual de las piezas de Claude, de la más simple a la más avanzada, con un capítulo por concepto (carpeta, memoria, proyectos, skills, conectores, subagentes). Sirve para repasar el mapa; es anterior a la unión de Cowork y el chat (septiembre de 2026), así que algunas pantallas han cambiado.'
    },
    {
      titulo: 'How We Build Effective Agents: Barry Zhang, Anthropic (AI Engineer, en inglés)',
      youtube: 'D7_ipDqhtwk',
      oficial: false,
      minutos: 15,
      busca: 'Un ingeniero de Anthropic explica, en inglés, cuándo hace falta un agente y cuándo no, y por qué conviene empezar por lo más sencillo. Es el criterio de experto; el vídeo de la lección da el mapa de Claude hoy.'
    }
  ],
  glosario: [
    ['Chat', 'Una conversación suelta con Claude; lo que no está en ella, Claude no lo ve.'],
    ['Proyecto (project)', 'Espacio de un tema con su historial, sus documentos y sus instrucciones propias.'],
    ['Modelo (model)', 'El motor que escribe las respuestas; es el mismo en todas las habitaciones de Claude.'],
    ['Contexto (context)', 'Todo lo que Claude tiene delante al responder: conversación, instrucciones y documentos.'],
    ['Alcance (scope)', 'El conjunto de conversaciones o tareas a las que aplica una regla: todo, un tema, una tarea o solo hoy.'],
    ['Fuente única de verdad', 'Cada regla tiene un único sitio oficial; todo lo demás apunta a él.'],
    ['Divulgación progresiva', 'Cargar el contenido completo de una skill solo cuando la tarea lo necesita.'],
    ['Autonomía (autonomy)', 'Cuánto hace Claude por su cuenta antes de volver a ti: sube del chat al sistema.'],
    ['Agente (agent)', 'Claude trabajando en varios pasos con herramientas, decidiendo el siguiente según el resultado.'],
    ['Sistema (system)', 'Claude integrado en un proceso que funciona sin persona delante, por la API.'],
    ['Revisión por muestra', 'Mirar una parte al azar de lo que hace un proceso automático para saber si falla.']
  ],
  repaso: [
    ['¿Qué cambia entre las distintas piezas de Claude?', 'Qué información le llega y cuánto puede hacer por sí mismo; el modelo es el mismo.'],
    ['¿Cómo decides dónde va una regla?', 'En el sitio más estrecho que no te obligue a repetirla, y en un solo sitio: perfil, proyecto, skill o mensaje.'],
    ['¿Qué es un agente y qué lo distingue de un chat?', 'Claude que trabaja en varios pasos con herramientas y decide el siguiente según el resultado; el chat solo responde.'],
    ['¿Cuándo compensa un agente?', 'Con varios pasos sobre archivos, tarea repetida o larga y resultado revisable; cuesta tokens, contexto y supervisión.'],
    ['¿Cómo decides entre chat, proyecto, agente y sistema?', 'El escalón más bajo que resuelve la tarea: según cuántas veces, cuántas personas, documentos propios, si hay que actuar y qué datos entran.'],
    ['¿Qué lleva un mapa de uso de Claude?', 'Cada tarea con su lugar, motivo, riesgo, responsable y revisión; y qué vías de datos están aprobadas.']
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · Understanding Claude’s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents']
  ]
};
