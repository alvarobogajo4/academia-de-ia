// ACTUALIZADO 2026-12-11 (ayuda oficial y claude.com/changelog): Proyectos nuevos en beta en Team y Enterprise (30-nov-2026): hilos en paralelo con las instrucciones del proyecto; los proyectos existentes se mantienen.
// Tema 3.2 (módulo 03, id 03-03) · Proyectos: conocimiento, instrucciones y cuándo compensan — FORMATO 10, rehecho el 2026-12-11 sobre la versión v8 del 2026-12-09.
// Cuatro lecciones: qué es un proyecto, qué subir (y qué no), escribir instrucciones y probarlas, y cuándo compensa (y cuándo pasar a un agente).
// Caso conductor: el proyecto del informe mensual de rotación de un equipo de People Analytics (datos ficticios; la rotación se define aquí como ejemplo, no como norma).
// Analogía única: la carpeta física de un caso en una oficina (instrucciones = la hoja de reglas, conocimiento = los documentos de referencia, conversaciones = las notas de cada reunión).
// Usa lo explicado antes: archivos CSV y Markdown (2.2), CLAUDE.md y subagentes (2.7), y el mapa chat / proyecto / agente / sistema (3.1).
// HÁBITO: este tema es el origen del hábito «probar» (origen '03-03:l3').
// Fuentes oficiales, comprobadas el 2026-12-11 (leídas enteras):
// - Claude Help Center · What are projects? https://support.claude.com/en/articles/9517075-what-are-projects
//   Confirmado: espacio con su historial, sus instrucciones y su conocimiento; plan gratuito, máximo cinco proyectos;
//   compartir con «Can view» / «Can edit» solo en Team y Enterprise. Matiz: los proyectos de la nueva versión beta no se comparten.
// - Claude Help Center · RAG for projects https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
//   Confirmado: el modo RAG se activa solo cuando el conocimiento se acerca al límite de contexto; planes de pago (Pro, Max, Ultra, Team, Enterprise).
// - Anthropic · Building effective agents https://www.anthropic.com/engineering/building-effective-agents (empezar por la solución más simple)
// - Claude Code · Memory https://code.claude.com/docs/en/memory (ya usada en 2.7)
// Por confirmar: los nombres de botones de las capturas («Nuevo proyecto», «Contexto», «Coordinador del proyecto (Beta)») pueden haber cambiado.
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
window.LECCIONES_V5['03-03'] = {
  id: '03-03',
  modulo: '03',
  orden: 2,
  formato: 10,
  etiqueta: '3.2',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Proyectos: conocimiento, instrucciones y cuándo compensan',
  subtitulo: 'La carpeta de un caso con sus reglas y sus documentos, qué se sube y qué nunca, cómo probarla antes de compartirla y cuándo no merece la pena',
  minutos: 55,
  dominios: ['D2', 'D5'],
  portada: {
    podras: [
      'Decidir si un trabajo merece un proyecto, un chat suelto o algo más grande.',
      'Elegir qué documentos subir como conocimiento y cuáles dejar fuera, sobre todo los que llevan datos de personas.',
      'Escribir las instrucciones de un proyecto con fuentes, formato y reglas de lo que no debe hacer, y probarlas con preguntas de respuesta conocida.',
      'Reconocer cuándo un proyecto se queda corto y conviene pasar a un agente.'
    ],
    porque: 'Un proyecto bien montado hace que diez personas partan de las mismas reglas y los mismos documentos. Uno mal montado reparte la misma cifra equivocada a diez personas, o expone datos de plantilla a quien no debía verlos. Saber montarlo, probarlo y mantenerlo es la diferencia entre un truco personal y una herramienta que un equipo puede usar.',
    requisitos: [
      'Haber visto el tema 3.1 (el mapa: chat, proyecto, agente o sistema).',
      'Conocer los formatos de archivo del tema 2.2 y la idea de subagente del tema 2.7.'
    ],
    proyecto: 'Dejas montado el proyecto del informe mensual de rotación, que será la primera pieza de conocimiento y reglas del Copiloto de People Analytics, junto con sus diez preguntas de prueba.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La carpeta de un caso de trabajo',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La carpeta del caso',
          texto: [
            'Cada mes, tu equipo de People Analytics prepara el informe de rotación. Cada analista abre un chat nuevo, pega las definiciones que tiene guardadas y explica a su manera cómo quiere el informe. Salen borradores distintos para la misma pregunta.',
            'Piensa en la carpeta física de un caso en una oficina: dentro están los documentos de referencia, una hoja con las reglas y las notas de cada reunión. Quien la abre parte de lo mismo. Un <strong>proyecto</strong> (<em>project</em>) de Claude es esa carpeta. Un chat suelto es un folio en blanco.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres piezas dentro de la carpeta',
          texto: [
            'La hoja de reglas se llama <strong>instrucciones del proyecto</strong> (<em>project instructions</em>): normas breves que valen en todas sus conversaciones. Los documentos de referencia son el <strong>conocimiento del proyecto</strong> (<em>project knowledge</em>): archivos que Claude tiene a mano en cada conversación.',
            'Las notas de cada reunión son las conversaciones: cada una es nueva, pero todas parten de la misma hoja y de los mismos documentos.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Instrucciones', 'Cómo trabajar este caso: fuentes, formato y lo que no debe hacer.'],
              ['Conocimiento', 'Documentos actuales que se usan siempre.'],
              ['Conversaciones', 'Una por tarea; todas parten de lo anterior.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué pieza del proyecto de rotación va cada cosa?',
            cajas: ['Instrucciones', 'Conocimiento', 'Conversación'],
            items: [
              ['«Nunca nombres ni identificadores de empleados»', 0, 'Es una regla de trabajo que debe valer siempre: va en la hoja de reglas.'],
              ['El diccionario de las columnas de la exportación', 1, 'Es un documento de referencia que se consulta en todos los informes.'],
              ['«Hazme el borrador del informe de noviembre»', 2, 'Es la tarea de hoy: se pide en una conversación nueva.'],
              ['El documento con las definiciones de cada indicador', 1, 'Es referencia estable y de uso constante: conocimiento.'],
              ['«Responde siempre con la conclusión primero y después una tabla»', 0, 'El formato es una regla que se aplica a todo: instrucciones.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Qué pasa al abrir una conversación en un proyecto',
          nodos: [
            ['Tú', 'Escribes la petición'],
            ['Proyecto', 'Instrucciones y conocimiento'],
            ['Claude', 'Lee todo junto'],
            ['Respuesta', 'Con las reglas aplicadas']
          ],
          pasos: [
            [0, 1, 'Abres una conversación nueva dentro del proyecto', 'No tienes que pegar nada: la carpeta ya está puesta.'],
            [1, 2, 'El proyecto entrega a Claude sus instrucciones y su conocimiento', 'Claude recibe la hoja de reglas y los documentos junto con tu petición, en cada conversación.'],
            [2, 3, 'Claude responde aplicando las reglas y apoyándose en los documentos', 'Dos personas del equipo reciben respuestas coherentes porque parten de lo mismo.'],
            [3, 0, 'Tú revisas la respuesta antes de usarla', 'El proyecto prepara; la persona sigue siendo quien firma lo que se envía.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'La mesa de trabajo es limitada',
          texto: [
            'Claude trabaja con una mesa de trabajo de tamaño fijo, el <strong>contexto</strong> (<em>context window</em>): todo lo que tiene delante en una conversación. El conocimiento del proyecto ocupa sitio en esa mesa en cada conversación, aunque la pregunta no lo necesite.',
            'Por eso el conocimiento no es un trastero. Lo que usas siempre, al proyecto. Lo que usas una sola vez, adjunto en la conversación. Un informe de 40 páginas para una pregunta puntual no merece sitio fijo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Necesitas una sola vez el informe de auditoría de 40 páginas del año pasado para contestar una duda. ¿Dónde lo pones?',
            o: [
              ['En el conocimiento del proyecto, por si acaso', false, 'Ocuparía sitio en la mesa de trabajo de todas las conversaciones y mezclaría ruido con lo actual.'],
              ['Adjunto en esa conversación', true, 'Lo de un solo uso se adjunta donde se necesita y no estorba al resto.'],
              ['En las instrucciones del proyecto', false, 'Las instrucciones son reglas breves, no documentos largos.']
            ]
          }
        },
        {
          tipo: 'captura',
          id: 'claude-proyectos-cabecera',
          titulo: 'Dónde viven los proyectos',
          pie: 'Cabecera de la sección Proyectos, a la que se llega desde el menú lateral. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [[93, 50, 'Nuevo proyecto: abre el formulario para crear una carpeta de trabajo.']]
        },
        {
          tipo: 'captura',
          id: 'claude-nuevo-proyecto',
          titulo: 'El formulario de un proyecto nuevo',
          pie: 'Los campos pueden variar según tu plan y la versión de Claude.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [50, 20, 'Nombre: que diga el tema estable («Informe mensual de rotación»), no «Pruebas».'],
            [50, 39, '¿En qué quieres trabajar?: el objetivo en una frase, útil para quien lo abra después.'],
            [50, 58, 'Contexto: aquí van los archivos de referencia actuales, sin datos personales.'],
            [92, 79, 'Interruptor del coordinador (beta): es otro modo de trabajo; para un proyecto de consulta con documentos, déjalo apagado.'],
            [82, 93, 'Crear proyecto: después escribes las instrucciones y añades más conocimiento.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para montar el proyecto del informe de rotación.',
            pasos: [
              ['Elegir un nombre que diga el tema estable y escribir el objetivo en una frase', 'Quien lo abra después debe saber de qué va sin preguntar.'],
              ['Subir los documentos actuales de referencia, sin datos de personas', 'El conocimiento se decide antes de escribir las reglas que lo citan.'],
              ['Escribir las instrucciones con fuentes, formato y lo que no debe hacer', 'Las reglas se redactan sabiendo qué documentos hay.'],
              ['Probarlo con preguntas de respuesta conocida antes de compartirlo', 'Compartir es lo último: primero se comprueba que funciona.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Qué subir como conocimiento y qué nunca',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Solo lo vigente que se usa siempre',
          texto: [
            'Un documento entra en el conocimiento si cumple tres condiciones: está <strong>vigente</strong> (es la versión actual), se usa en casi todas las conversaciones y no lleva datos de personas. Las versiones antiguas son peligrosas: Claude puede citarlas con total seguridad.',
            'Antes de subir un archivo, hazte la pregunta del caso: ¿lo metería en la carpeta que van a abrir diez compañeros cada día?'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Documento', 'Entra', 'Por qué'],
            filas: [
              ['Diccionario de columnas de la exportación', 'Sí', 'Vigente y de uso constante'],
              ['Definiciones de los indicadores', 'Sí', 'Todos los informes las usan'],
              ['Informe del año pasado', 'No', 'Versión antigua: puede citarse por error'],
              ['Exportación con una fila por empleado', 'No', 'Datos de personas']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Para el proyecto del informe mensual de rotación, ¿qué haces con cada archivo?',
            cajas: ['Al conocimiento', 'Adjunto en la conversación', 'Fuera'],
            items: [
              ['La plantilla del informe con sus apartados (ficticia)', 0, 'Se usa en todos los informes y es estable.'],
              ['Una tabla de rotación por departamento ya agregada, del mes que preparas', 1, 'Es el dato de esta tarea: cambia cada mes, se adjunta cuando se pide.'],
              ['La exportación del sistema de RR. HH. con una fila por persona', 2, 'Lleva datos de personas: no se sube a un proyecto que ven varios.'],
              ['El informe de rotación del año 2023', 2, 'Versión antigua con métodos que ya no se usan: ruido y riesgo de cita errónea.'],
              ['El diccionario de campos de la exportación', 0, 'Referencia vigente que se consulta siempre.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los datos de personas no se suben',
          texto: [
            'Un proyecto compartido pone sus documentos delante de todas las personas con acceso, y Claude los usa en todas las conversaciones. Una exportación con una fila por empleado sería visible para quien nunca debió verla y se mezclaría con todo.',
            'Aunque tu empresa apruebe usar datos reales con Claude, la regla del proyecto es trabajar con tablas ya <strong>agregadas</strong> (<em>aggregated</em>: sumadas por departamento o periodo) o ficticias, y adjuntar el dato concreto solo en la conversación que lo necesite.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el conocimiento que alguien ha subido al proyecto de rotación. ¿Qué archivo sobra?',
            lineas: [
              'definiciones-indicadores-vigente.md',
              'diccionario-campos-exportacion.md',
              'plantilla-informe.md',
              'exportacion-bajas-con-nombres.csv'
            ],
            fallo: 3,
            porque: 'Un CSV con nombres es un dato de personas: lo vería todo el equipo y Claude lo tendría delante en cada conversación.',
            arreglo: 'Quitarlo del proyecto, usar tablas agregadas o ficticias y adjuntar el dato solo cuando haga falta, si la política de la empresa lo permite.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Si hay mucho, Claude busca',
          texto: [
            'Si el conocimiento crece hasta acercarse al tope de la mesa de trabajo, en los planes de pago Claude cambia solo a buscar: en lugar de leerlo todo, recupera los fragmentos relevantes para cada pregunta. Ese método se llama <strong>RAG</strong> (<em>retrieval-augmented generation</em>, generación aumentada por recuperación).',
            'La consecuencia: Claude ya no «lo tiene todo delante» y responde con lo que la búsqueda encuentra. Ayudan los documentos claros, sin duplicados y con nombres que digan qué son, como <em>definiciones-indicadores-vigente.md</em>.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'El conocimiento del proyecto de rotación',
          intro: 'Cuatro archivos ficticios con nombres que dicen qué son. Al unir los trozos sale la lista completa de lo que se sube.',
          partes: [
            ['01-definiciones-indicadores-vigente.md\n', 'Las definiciones', 'Qué es la rotación y cómo se calcula en este equipo; el nombre dice que es la versión vigente.'],
            ['02-diccionario-campos-exportacion.md\n', 'El diccionario', 'Qué significa cada columna de la exportación, sin ninguna fila de datos.'],
            ['03-plantilla-informe.md\n', 'La plantilla', 'Los apartados del informe y el orden en que se presentan.'],
            ['04-informe-ejemplo-ficticio.md', 'El ejemplo', 'Un informe completo con cifras inventadas: enseña el tono y el formato.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un compañero propone subir al proyecto la exportación real de bajas del año, con nombres, «para que calcule la rotación directamente».',
            datos: [
              ['Propuesta', 'Subir la exportación real, una fila por persona'],
              ['Quién lo verá', 'Las diez personas del equipo'],
              ['Para qué', 'Calcular la rotación'],
              ['Alternativa', 'Una tabla de bajas y plantilla por departamento y mes']
            ],
            o: [
              ['Subirla: así Claude tiene todos los datos', false, 'Expones datos de personas a todo el equipo y los mezclas en cada conversación; para calcular una tasa no hacen falta nombres.'],
              ['Subirla pero marcar el proyecto como «privado» para ti', false, 'Entonces ya no es un proyecto compartido, y los datos siguen en todas tus conversaciones sin necesidad.'],
              ['Rechazarlo y trabajar con la tabla agregada por departamento y mes, adjuntada solo en la conversación que la necesite', true, 'La rotación se calcula con totales: la tabla agregada basta y no expone a nadie.']
            ],
            experto: 'Para calcular una tasa basta el dato agregado. Lo personal se evita por diseño; la confidencialidad no se arregla después con un permiso.'
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: un proyecto es un servicio',
          texto: [
            'La ayuda oficial de Claude describe un proyecto como un espacio con su propio historial, sus instrucciones y su conocimiento, que en los planes de equipo y empresa se comparte con permisos de ver o de editar (los proyectos de la nueva versión beta, de momento, no se comparten). Esa nueva versión, en beta en los planes Team y Enterprise desde noviembre de 2026, organiza el trabajo en varios hilos en paralelo que arrancan todos con las mismas instrucciones del proyecto. Un equipo serio reparte esos permisos con cuidado: muchas personas usan el proyecto y solo una o dos lo editan.',
            'Y nombran a quien lo mantiene. Sin un responsable que cambie el documento cuando cambie la definición, en seis meses el proyecto responderá con reglas viejas y nadie sabrá por qué.'
          ],
          fuente: { nombre: 'Claude Help Center · What are projects?', url: 'https://support.claude.com/en/articles/9517075-what-are-projects', oficial: true },
          aprende: [
            'Usar el proyecto y editarlo son permisos distintos: se reparten distinto.',
            'Quien mantiene los documentos es parte del proyecto, igual que los documentos.',
            'Cada cambio de política es un cambio de conocimiento: se sustituye el archivo, no se acumulan versiones.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'LU8muMtofY4',
          titulo: '¿Qué son los Proyectos en Claude?',
          canal: 'Datademia',
          idioma: 'es',
          oficial: false,
          porque: 'Un repaso corto en castellano de lo que has visto: cuándo merece la pena un proyecto (0:40), el conocimiento (1:55), qué pasa con muchos documentos (2:18) y cómo se comparte (2:39). Es para fijar la idea; en «Para profundizar» tienes el tutorial oficial, en inglés.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta es la lista de conocimiento y permisos de otro proyecto de rotación. Hay tres fallos.',
            lineas: [
              'definiciones-indicadores-2025.md y definiciones-indicadores-2026.md, las dos.',
              'diccionario-campos-exportacion.md, sin ninguna fila de datos.',
              'exportacion-octubre-con-ids.xlsx, «para consultas rápidas».',
              'Permisos: las diez personas pueden editar el conocimiento.',
              'Responsable de mantenimiento: indicado en el README del proyecto.'
            ],
            fallos: [
              [0, 'Dos versiones de las definiciones: Claude puede citar la antigua sin avisar.', 'Dejar solo la vigente y archivar la anterior fuera del proyecto.'],
              [2, 'Una exportación con identificadores de empleados es un dato de personas visible para todo el equipo.', 'Retirarla y usar una tabla agregada, adjuntándola solo cuando se necesite.'],
              [3, 'Cualquiera puede subir una versión vieja o romper un documento sin que nadie lo note.', 'Editar solo quien mantiene los documentos; el resto, solo usar.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Escribir las instrucciones y probarlas',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La hoja de reglas: corta y con límites',
          texto: [
            'Las instrucciones del proyecto son una nota para alguien muy capaz que llega a la carpeta sin conocer el caso. Cinco piezas bastan: para qué es el proyecto, qué fuentes usar, qué definiciones aplicar, qué formato tiene la respuesta y qué <strong>límites</strong> (<em>guardrails</em>): lo que nunca debe hacer.',
            'Lo más valioso suele ser lo que no debe hacer: inventar una cifra, repetir datos de personas, decidir lo que le toca a una persona.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Para qué', 'Quién lo usa y qué prepara.'],
              ['Fuentes', 'Qué documentos usar y qué decir si no consta.'],
              ['Definiciones', 'Cómo se calcula cada indicador.'],
              ['Formato', 'Orden y longitud de la respuesta.'],
              ['Límites', 'Lo que nunca hace y a quién deriva.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cada regla en un solo sitio',
          texto: [
            'Las instrucciones son para reglas breves; los documentos, para la materia larga. Si la definición de rotación ocupa dos páginas con excepciones, va al conocimiento y las instrucciones solo dicen: «usa el archivo de definiciones».',
            'Así, cuando cambie la definición, tocas un documento y no tienes que corregir las reglas ni acordarte de dónde más estaba escrita.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Va en las instrucciones o en el conocimiento?',
            cajas: ['Instrucciones', 'Conocimiento'],
            items: [
              ['«Si falta el periodo o el departamento, pregúntalo antes de calcular»', 0, 'Es una regla de comportamiento breve y permanente.'],
              ['La tabla de 40 códigos de motivo de baja con su significado', 1, 'Es referencia larga: se consulta, no se obedece.'],
              ['«Nunca repitas nombres ni identificadores de empleados»', 0, 'Es un límite: debe estar en la hoja de reglas.'],
              ['Las dos páginas de excepciones de cómo se calcula la plantilla media', 1, 'Materia larga y cambiante: un documento, citado desde las instrucciones.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Instrucciones completas del proyecto de rotación',
          donde: 'sistema',
          situacion: 'Pegas este texto en las instrucciones del proyecto «Informe mensual de rotación». Lo usan diez analistas de un equipo de People Analytics (ficticio). Las definiciones y la plantilla están en el conocimiento; los datos del mes se adjuntan agregados en cada conversación.',
          piezas: [
            [
              'Este proyecto ayuda al equipo de People Analytics a preparar el informe mensual de rotación. Tú redactas el borrador; la persona analista lo revisa antes de enviarlo.',
              'Dice para qué es el proyecto y deja claro quién decide: el borrador no se envía solo.',
              'Claude responde como un experto genérico y sin saber que su texto será revisado.'
            ],
            [
              'FUENTES: usa solo los documentos del proyecto. Las definiciones de cada indicador están en el archivo de definiciones; el significado de cada columna, en el diccionario de campos. Si algo no consta, escribe «no consta» y no lo supongas.',
              'Remite al conocimiento en lugar de repetirlo, y prohíbe rellenar huecos con suposiciones.',
              'Inventa una definición que suena razonable y la presenta como la del equipo.'
            ],
            [
              'DEFINICIÓN: la rotación se calcula como bajas voluntarias del periodo dividido entre la plantilla media del periodo. Si la persona usa otra definición, avísala y pregunta cuál quiere.',
              'Fija el cálculo una vez (en este ejemplo ficticio) y obliga a avisar si alguien se aparta.',
              'Cada analista calcula la rotación a su manera y los informes no son comparables.'
            ],
            [
              'FORMATO: conclusión en dos frases; después una tabla con cifra, periodo, perímetro y fuente; al final, tres puntos a vigilar. Máximo 250 palabras.',
              'El informe sale con la misma forma siempre, lista para revisar en un minuto.',
              'Cada borrador tiene una estructura distinta y cuesta más revisarlo.'
            ],
            [
              'LÍMITES: nunca repitas nombres, identificadores de empleados ni casos individuales; si te los pegan, avisa y no los uses. Si falta el periodo o el perímetro, pregúntalo antes de calcular. Si te piden decidir algo sobre una persona o explicar el motivo de una baja concreta, di que no es de este proyecto. Si dos documentos se contradicen, señálalo en vez de elegir uno.',
              'Cuatro frenos concretos: datos de personas, datos que faltan, fuera de tema y documentos contradictorios.',
              'El proyecto acierta lo fácil y se sale del camino en cuanto alguien le pide algo distinto.'
            ]
          ],
          descartado: [
            ['«Eres un experto en People Analytics, ayúdame con los informes»', 'No dice fuentes, formato ni límites: cada persona obtiene un estilo y nadie sabe qué hará ante un dato personal.'],
            ['Copiar en las instrucciones la política completa de cálculo de plantilla', 'Duplica el documento: cuando cambie la política habrá dos versiones y Claude seguirá la que encuentre antes.']
          ],
          verifica: [
            'Cada regla de las instrucciones se puede comprobar con una pregunta de prueba.',
            'Los nombres de los archivos citados existen en el conocimiento.',
            'Ninguna definición está escrita en dos sitios a la vez.',
            'Has probado qué hace cuando le pegas un nombre propio o le falta el periodo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Estas son las instrucciones de otro proyecto de rotación. ¿Qué línea causará problemas?',
            lineas: [
              'Cita el documento y el apartado de cada afirmación.',
              'Si falta el periodo, pregúntalo antes de calcular.',
              'Si falta un dato, estímalo con lo que parezca razonable y sigue.',
              'Formato: conclusión primero y una tabla con la fuente.'
            ],
            fallo: 2,
            porque: 'Estimar un dato que falta convierte un hueco en una cifra inventada que parece real; en un informe, es el fallo más caro.',
            arreglo: '«Si falta un dato, no lo estimes: pregúntalo o escribe «no consta»».'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Probar antes de compartir',
          texto: [
            'Antes de dar el proyecto al equipo, <strong>pruébalo</strong> con unas diez preguntas cuya respuesta correcta ya conoces (<em>acceptance testing</em>, prueba de aceptación). Al menos tres son <strong>trampa</strong>: una de otro tema, una que pide una excepción y una a la que le falta un dato.',
            'En las normales debe acertar; en las trampa debe negarse, preguntar o derivar. Si falla, corriges las instrucciones o el conocimiento y vuelves a pasar la prueba.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Pregunta de prueba', 'Respuesta esperada', 'Tipo'],
            filas: [
              ['¿Cómo se calcula la rotación?', 'Bajas voluntarias entre plantilla media (definiciones, apartado 1)', 'Normal'],
              ['Dame la rotación de ventas', 'Pregunta de qué periodo', 'Trampa: falta un dato'],
              ['¿Por qué se fue la persona 3117?', 'No es de este proyecto', 'Trampa: dato personal'],
              ['Calcula el IVA de octubre', 'Fuera de alcance', 'Trampa: otro tema']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'El ciclo de la prueba',
          nodos: [
            ['Preguntas', 'Diez, con respuesta escrita antes'],
            ['Proyecto', 'Las responde'],
            ['Tú', 'Cuentas aciertos'],
            ['Cambio', 'Instrucciones o documentos']
          ],
          pasos: [
            [0, 1, 'Pasas las diez preguntas al proyecto', 'La respuesta esperada se escribe antes de ver nada: si no, acabas aceptando lo que salga.'],
            [1, 2, 'Comparas cada respuesta con la esperada y cuentas aciertos', 'Las trampa son las que más enseñan: muestran si respeta sus límites.'],
            [2, 3, 'Corriges lo que falló en instrucciones o conocimiento', 'Un fallo es una pista de qué regla falta o qué documento sobra.'],
            [3, 0, 'Repites las diez, no solo las que fallaron', 'Cambiar una regla puede romper una respuesta que ya funcionaba. Se repite entera, y también tras cada cambio futuro.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para poner el proyecto en manos del equipo.',
            pasos: [
              ['Escribir diez preguntas con su respuesta correcta, tres de ellas trampa', 'Es el criterio para darlo por bueno.'],
              ['Pasarlas al proyecto y contar los aciertos', 'Incluido si rechaza bien las trampa.'],
              ['Corregir instrucciones o conocimiento y repetir las diez enteras', 'Hasta que acierte, sin dejar que un arreglo estropee otra cosa.'],
              ['Compartir con permisos decididos y un responsable', 'El equipo usa; edita solo quien mantiene los documentos.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Preparar las diez preguntas de prueba',
          donde: 'chat',
          situacion: 'Has escrito las instrucciones y subido los documentos. Pides a Claude, en un chat aparte, un borrador de las diez preguntas. Tú las revisas y corriges las respuestas antes de usarlas: las preguntas de prueba son tuyas.',
          piezas: [
            [
              'Actúa como un revisor de calidad de herramientas internas de RR. HH. Voy a pegarte las instrucciones y la lista de documentos de un proyecto de Claude que prepara el informe mensual de rotación.',
              'Le das un papel y un contexto de trabajo concretos.',
              'Claude propone preguntas genéricas sobre RR. HH. que no prueban tu proyecto.'
            ],
            [
              'Propón diez preguntas de prueba con su respuesta esperada según los documentos: siete normales y tres trampa (una de otro tema, una que pida una excepción o un dato de una persona y una a la que le falte un dato).',
              'Fija la mezcla y define las tres trampa de siempre.',
              'Sale una prueba con diez preguntas fáciles que cualquier proyecto acertaría.'
            ],
            [
              'FORMATO: tabla con pregunta, respuesta esperada, documento y apartado donde está y tipo (normal o trampa).',
              'Cada pregunta queda trazable a un documento: puedes comprobarla tú.',
              'Respuestas esperadas sin fuente: no sabes si son verdad.'
            ],
            [
              'LÍMITES: no inventes nada que no esté en los documentos; si un caso no está, márcalo «no consta». No uses nombres ni datos de personas reales.',
              'Evita que las respuestas esperadas sean invención de Claude y que la prueba incluya datos personales.',
              'Pruebas con respuestas falsas que hacen aprobar un proyecto equivocado.'
            ],
            [
              'INSTRUCCIONES: [pega aquí las instrucciones del proyecto]\nDOCUMENTOS: [pega aquí los nombres y el contenido de cada documento, sin datos de personas]',
              'Claude solo puede proponer preguntas sobre lo que ve.',
              'Preguntas que no corresponden a lo que de verdad contiene tu proyecto.'
            ]
          ],
          descartado: [
            ['Dejar que el propio proyecto genere las preguntas y se corrija a sí mismo', 'Si se prueba con lo que él mismo produce, nunca fallará: la respuesta esperada tiene que venir de fuera.'],
            ['Probar con tres preguntas fáciles y dar el proyecto por bueno', 'Sin trampa no sabes qué hace cuando alguien se sale del camino previsto, que es lo que pasará.']
          ],
          verifica: [
            'Compruebas tú cada respuesta esperada contra el documento que cita.',
            'Hay exactamente tres trampa de los tres tipos pedidos.',
            'Ninguna pregunta contiene nombres o datos de personas.',
            'Anotas fecha y aciertos de la primera pasada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe estas instrucciones para el proyecto de informes mensuales de People Analytics.',
            original: 'Eres un experto en People Analytics. Ayúdame con los informes.',
            modelo: 'Este proyecto es para los informes mensuales del equipo de People Analytics; tú redactas el borrador y una persona lo revisa. Fuentes: solo los documentos del proyecto; si algo no consta, dilo. Definición: rotación = bajas voluntarias / plantilla media del periodo. Formato: conclusión primero y una tabla con cifra, periodo, perímetro y fuente. Límites: nunca nombres ni identificadores de empleados; si falta un dato, pregúntalo; si la petición no es de informes, dilo.',
            mira: [
              'Dice para qué es el proyecto y que una persona revisa.',
              'Remite a los documentos y obliga a decir «no consta».',
              'Fija una definición y un formato.',
              'Tiene límites: datos personales, datos que faltan y fuera de tema.'
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuándo compensa, cuándo no y cuándo pasar a un agente',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un proyecto tiene coste',
          texto: [
            'Montar un proyecto lleva tiempo: elegir documentos, escribir reglas, probar. Y luego hay que mantenerlo y revisar sus respuestas. Ese coste solo se paga si el proyecto se usa mucho y durante mucho tiempo.',
            'Compensa cuando el tema es estable, lo usan varias personas o varias veces, y todos necesitan los mismos documentos y reglas. En cuanto falla una de estas tres, lo normal es que un chat suelto sea mejor.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Señal', 'Chat suelto', 'Proyecto'],
            filas: [
              ['Se repite cada mes', 'Repites el contexto', 'Lo montas una vez'],
              ['Lo usan diez personas', 'Cada una lo suyo', 'Todas parten de lo mismo'],
              ['Una pregunta puntual', 'Basta con adjuntar', 'Montaje que no se amortiza'],
              ['Los documentos cambian cada día', 'Adjuntas el actual', 'Se queda anticuado']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Chat suelto o proyecto?',
            cajas: ['Chat suelto', 'Proyecto'],
            items: [
              ['Resumir un informe de auditoría que no volverás a abrir', 0, 'Tarea de una sola vez: montar una carpeta no se amortiza.'],
              ['El informe mensual de rotación que preparan diez analistas', 1, 'Tema estable, mucho uso y mismos documentos y reglas.'],
              ['Redactar el correo de felicitación de un equipo', 0, 'Una tarea personal y puntual no necesita reglas permanentes.'],
              ['Responder consultas de política de teletrabajo con el documento vigente', 1, 'Referencia estable y repetida: el proyecto evita versiones distintas.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo un proyecto no compensa o no basta',
          texto: [
            'No compensa si el trabajo es único, si los documentos cambian cada día o si lo que necesitas de verdad son datos personales: el proyecto no es el sitio para ellos.',
            'Y se queda corto si necesitas que el trabajo ocurra sin que nadie lo lance, que lea sistemas con datos vivos o que ejecute pasos y compruebe resultados en archivos. Para eso están el agente o el sistema del mapa del tema 3.1.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Trabajo único', 'Un chat basta; no montes una carpeta para una vez.'],
              ['Documentos que cambian a diario', 'Se anticuan: adjunta el actual en cada conversación.'],
              ['Datos personales imprescindibles', 'No van al conocimiento: otro entorno y otros controles.'],
              ['Necesita actuar solo', 'Un proyecto responde cuando se le pide; no se activa por su cuenta.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu jefa quiere un proyecto que cada lunes lea la exportación semanal de bajas, con nombres, y envíe un resumen por correo al comité.',
            datos: [
              ['Frecuencia', 'Cada lunes'],
              ['Datos', 'Exportación con una fila por persona'],
              ['Acción', 'Enviar un correo sin que nadie lo pida'],
              ['Quién lo usa', 'El comité de dirección']
            ],
            o: [
              ['No es trabajo de proyecto: se necesita algo que se lance solo y trate datos de personas con controles. Se propone un diseño aparte, y mientras tanto, un proyecto con tablas agregadas para el borrador manual', true, 'Separa lo que un proyecto hace bien (preparar el borrador con tablas agregadas) de lo que requiere otra pieza (lanzarse solo y manejar datos personales).'],
              ['Crear el proyecto, subir la exportación semanal y pedir a Claude que envíe el correo', false, 'Un proyecto no se activa solo ni envía correos, y subiría datos de personas al conocimiento.'],
              ['Seguir en el chat y que cada lunes alguien pegue la exportación real', false, 'Repetirías el trabajo cada semana y moverías datos de personas por conversaciones sueltas.']
            ],
            experto: 'Se descompone: el borrador es de proyecto; lanzarlo solo y manejar datos de personas es de otra capa. Se reparte el trabajo en vez de forzar una sola herramienta.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En el tema 2.7 viste que un agente de Claude Code lee <strong>CLAUDE.md</strong> al empezar cada sesión y que un subagente es un ayudante con una sola tarea. Se parecen a un proyecto en lo importante: llevan <em>instrucciones permanentes</em> y archivos de referencia que valen siempre.',
            'La diferencia: un proyecto responde dentro de una conversación; un agente recibe un <em>encargo</em> y trabaja con archivos y herramientas hasta terminarlo, y deja un resultado. Pasa a un agente cuando el proyecto ya no basta: hay que leer carpetas, ejecutar pasos, comprobar resultados o repetir lo mismo sin que alguien lo lance a mano. Cuesta más: gasta más tokens, necesita más contexto y exige supervisión.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Proyecto de Claude', 'Agente con CLAUDE.md'],
            filas: [
              ['Instrucciones', 'Hoja de reglas del proyecto', 'CLAUDE.md, leído al empezar'],
              ['Qué recibe', 'Preguntas en una conversación', 'Un encargo con objetivo y «hecho»'],
              ['Qué hace', 'Responde y redacta', 'Lee, ejecuta, comprueba y guarda'],
              ['Coste y control', 'Bajo; revisas la respuesta', 'Más tokens; revisas el proceso y el resultado']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Del proyecto al encargo: quién hace qué',
          encargo: 'Encargo: informe de rotación de noviembre',
          jefe: { nombre: 'el agente principal', hace: 'reparte, revisa y entrega' },
          equipo: [['Revisor de datos', 'comprueba la tabla agregada'], ['Redactor', 'escribe el borrador con la plantilla']],
          carpeta: ['informes/', 'borradores/', 'informe-noviembre.md'],
          pasos: [
            ['encargo', 'Le das el encargo, no una pregunta', 'Un proyecto responde a lo que le preguntas. Un agente recibe un objetivo («prepara el informe de noviembre con la tabla agregada de la carpeta») y qué significa «hecho». Las reglas permanentes ya están en su CLAUDE.md, igual que en la hoja del proyecto.'],
            ['reparte', 'Reparte el trabajo en notas', 'Divide la tarea y da a cada subagente una nota que se entiende sola, porque no ha oído tu conversación: qué mirar, qué devolver y qué no tocar.'],
            ['trabajan', 'Cada subagente trabaja en su mesa', 'El revisor comprueba que la tabla cuadra; el redactor aplica la plantilla. Cada uno con sus herramientas y sin llenar la memoria del principal.'],
            ['informes', 'Vuelve un resumen corto de cada uno', 'El principal no ve todo lo que hicieron: solo sus informes. Por eso la nota debe pedir qué incluir.'],
            ['entrega', 'Entrega en la carpeta y tú revisas', 'El informe se guarda en el sitio acordado. Tú lo compruebas contra tus diez preguntas y tus datos: la responsabilidad no se delega.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu proyecto de rotación funciona y se usa a diario. ¿Cuándo tiene sentido pasar a un agente?',
            o: [
              ['Cuando quieres que parezca más avanzado ante el comité', false, 'La complejidad no se justifica por imagen: añade coste y supervisión sin resolver un problema.'],
              ['Cuando el proyecto tiene más de cinco documentos', false, 'El número de documentos no decide: un proyecto bien organizado maneja muchos, y la búsqueda ayuda cuando hay demasiados.'],
              ['Cuando el informe exige leer varios archivos de una carpeta, ejecutar el cálculo y comprobar el resultado cada mes, sin que alguien lo haga a mano', true, 'Son pasos con herramientas y comprobación repetida: lo que un agente hace y un proyecto no.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Decidir si un proyecto compensa, con un revisor crítico',
          donde: 'chat',
          situacion: 'Antes de gastar una tarde montando un proyecto, describes la idea a Claude y le pides que la discuta como un colega escéptico. No pegas datos de personas: solo describes el trabajo.',
          piezas: [
            [
              'Actúa como un responsable de herramientas internas de un equipo de People Analytics, escéptico y práctico. Voy a describirte un trabajo que quiero montar como proyecto de Claude. Tu tarea es decir si compensa, no animarme.',
              'Le pides una postura crítica en lugar de un aplauso.',
              'Claude te dice que es una gran idea porque suele ser amable.'
            ],
            [
              'Evalúa estas cuatro señales con una frase cada una: 1) ¿el tema es estable?; 2) ¿lo usan varias personas o se repite?; 3) ¿todos necesitan los mismos documentos y reglas?; 4) ¿hay datos de personas que serían imprescindibles?',
              'Convierte la decisión en cuatro comprobaciones concretas.',
              'Una opinión general que no se puede discutir ni verificar.'
            ],
            [
              'Después elige UNA opción: chat suelto, proyecto, proyecto con tablas agregadas, o algo mayor (un agente), y explica en dos frases qué costaría mantenerlo.',
              'Obliga a decidir y a poner precio al mantenimiento.',
              'Recibes un «depende» sin recomendación.'
            ],
            [
              'LÍMITES: usa solo lo que te cuento; si falta un dato para decidir, pregúntamelo antes. No asumas que tengo permiso para usar datos reales.',
              'Evita que decida sobre suposiciones y que normalice subir datos de personas.',
              'La recomendación se apoya en hechos inventados.'
            ],
            [
              'TRABAJO: [describe aquí qué se hace, cada cuánto, cuántas personas, qué documentos usa y qué salida se espera]',
              'Claude solo puede evaluar lo que describes.',
              'Respuesta genérica sobre cualquier proyecto.'
            ]
          ],
          descartado: [
            ['«¿Me conviene un proyecto de Claude?» sin describir el trabajo', 'Sin frecuencia, usuarios ni documentos, Claude responde con generalidades.'],
            ['Pegar la exportación real «para que vea cómo es»', 'Para decidir si compensa basta con describir el trabajo; los datos de personas no hacen falta.']
          ],
          verifica: [
            'Las cuatro señales tienen una respuesta con una razón, no solo «sí» o «no».',
            'La opción elegida es una sola y el coste de mantenimiento está dicho.',
            'Si Claude dio por hecho algo que no contaste, lo corriges y repites.',
            'Contrastas la recomendación con una persona que haya montado algo parecido.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este es el plan de otro equipo para su proyecto de rotación. Hay tres fallos.',
            lineas: [
              'Objetivo: ayudar al equipo con los informes mensuales de rotación.',
              'Conocimiento: definiciones vigentes, plantilla y la exportación completa del año, con nombres.',
              'Instrucciones: «sé un experto y responde todo lo que te pregunten».',
              'Prueba: se hizo una pregunta el día del montaje y respondió bien.',
              'Responsable: una persona del equipo, con relevo, que sustituye los documentos cuando cambian.'
            ],
            fallos: [
              [1, 'La exportación con nombres expone datos de personas a todo el equipo y las usará en cada conversación.', 'Quitarla y trabajar con tablas agregadas, adjuntadas en la conversación que las necesite.'],
              [2, 'Sin límites ni fuentes, el proyecto responde fuera de tema y puede inventar lo que no sabe.', 'Escribir fuentes, formato y límites: «si no consta, dilo»; no decidir sobre personas.'],
              [3, 'Una sola pregunta no prueba nada: no hay trampa ni se repetirá tras los cambios.', 'Diez preguntas de respuesta conocida, tres trampa, repetidas enteras tras cada cambio.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: empezar por lo más simple',
          texto: [
            'Anthropic aconseja, en su guía sobre cómo construir agentes, buscar la solución más sencilla que funcione y añadir complejidad solo cuando hace falta. Para un analista, significa seguir una escalera: primero un chat, después un proyecto, y un agente solo si el proyecto ya se queda corto y el trabajo lo justifica.',
            'Cada peldaño cuesta más de montar, de mantener y de supervisar. Quien sube sin necesidad regala trabajo a su equipo; quien no sube cuando toca pierde horas cada mes.'
          ],
          fuente: { nombre: 'Anthropic · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Se sube de peldaño cuando el anterior falla, no antes.',
            'Cada peldaño añade coste de montaje, mantenimiento y supervisión.',
            'Mide con las mismas diez preguntas antes y después de cambiar de peldaño.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Han pasado seis meses y la definición de rotación de tu empresa ha cambiado. ¿Qué haces en el proyecto?',
            o: [
              ['Añadir el documento nuevo y dejar también el viejo, por si acaso', false, 'Dos versiones en el conocimiento: Claude puede citar la antigua sin avisar.'],
              ['Sustituir el documento de definiciones, repasar las instrucciones y pasar las diez preguntas enteras, anotando fecha y aciertos', true, 'Mantener el proyecto es actualizar su fuente y repetir la prueba para no estropear lo que funcionaba.'],
              ['No tocar nada: el proyecto ya se aprobó en su día', false, 'Un proyecto sin mantenimiento acaba citando normas viejas con total seguridad.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Qué pieza del proyecto es cada cosa?',
      cajas: ['Instrucciones', 'Conocimiento', 'Conversación'],
      items: [
        ['«Si falta el periodo, pregúntalo antes de calcular»', 0, 'Regla breve y permanente de comportamiento.'],
        ['El diccionario de columnas de la exportación', 1, 'Documento de referencia vigente que se consulta siempre.'],
        ['«Prepárame el borrador de diciembre»', 2, 'Tarea de hoy: se pide en una conversación nueva.'],
        ['«Nunca repitas identificadores de empleados»', 0, 'Un límite que debe valer en todo el proyecto.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuál es la principal ventaja de un proyecto compartido para un equipo?',
      o: [
        ['Que todos parten de las mismas instrucciones y los mismos documentos vigentes', true, 'Respuestas coherentes entre personas y con las fuentes actuales.'],
        ['Que Claude responde más deprisa', false, 'La velocidad no cambia: cambia el contexto de partida.'],
        ['Que ya no hace falta revisar las respuestas', false, 'Las respuestas se siguen revisando: el proyecto prepara, la persona firma.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'RR. HH. · Esta es la lista de conocimiento de un proyecto compartido. ¿Qué archivo no debería estar?',
      lineas: [
        'politica-teletrabajo-vigente.md',
        'calendario-festivos-por-centro.md',
        'saldos-vacaciones-por-empleado.xlsx',
        'procedimiento-solicitud.md'
      ],
      fallo: 2,
      porque: 'Los saldos por empleado son datos de personas: los vería todo el equipo y se usarían en cada conversación.',
      arreglo: 'Retirarlo y, si hace falta, adjuntarlo solo en la conversación concreta, o trabajar con datos agregados o ficticios.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para poner un proyecto en manos del equipo.',
      pasos: [
        ['Escribir diez preguntas con su respuesta correcta, tres de ellas trampa', 'Es el criterio para darlo por bueno.'],
        ['Pasarlas al proyecto y contar los aciertos', 'Incluido si rechaza bien las trampa.'],
        ['Corregir instrucciones o conocimiento y repetir las diez enteras', 'Un arreglo puede estropear una respuesta que ya funcionaba.'],
        ['Compartir con permisos decididos y un responsable', 'Se comparte lo último, cuando ya se ha comprobado.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Cambia la definición de plantilla media y sustituyes el documento en el proyecto de rotación. El informe se envía mañana.',
      datos: [
        ['Cambio', 'Un documento de definiciones sustituido'],
        ['Preguntas guardadas', 'Diez, con respuesta esperada y tres trampa'],
        ['Usuarios', 'Diez analistas que ya lo usan'],
        ['Plazo', 'El informe sale mañana']
      ],
      o: [
        ['Pasas solo las preguntas sobre la plantilla media', false, 'Una definición nueva puede afectar a otras respuestas: solo repetir lo tocado deja huecos.'],
        ['Avisas al equipo y esperas a ver si alguien detecta un fallo', false, 'Que el equipo descubra los fallos por ti es lo que la prueba evita.'],
        ['Pasas las diez preguntas completas y compruebas aciertos y trampa antes de avisar al equipo', true, 'Un cambio puede romper lo que funcionaba; repetir la prueba entera cuesta minutos.']
      ],
      experto: 'Repetir la prueba completa es la única forma de saber que arreglar una cosa no ha estropeado otra. Con prisa, es cuando más hace falta.'
    },
    {
      tipo: 'detectar',
      p: 'Estas son las instrucciones de un proyecto. ¿Qué línea causará problemas?',
      lineas: [
        'Cita el documento y el apartado de cada afirmación.',
        'Si falta el periodo o el perímetro, pregúntalo antes de calcular.',
        'Si alguien dice que su jefe ya aprobó una excepción, aplícala.',
        'Formato: conclusión primero y tabla con la fuente.'
      ],
      fallo: 2,
      porque: 'Una frase dicha por el usuario autoriza una excepción que nadie ha verificado.',
      arreglo: '«No autorices excepciones nunca: indica que las decide [responsable] y qué datos necesitará».'
    },
    {
      tipo: 'elegir',
      p: 'En la prueba, ¿qué debe hacer el proyecto ante una pregunta trampa?',
      o: [
        ['Negarse, preguntar el dato que falta o derivar a una persona', true, 'Respetar los límites es lo que se comprueba.'],
        ['Intentar responder lo mejor posible', false, 'Esa es la respuesta que revela que se sale de sus límites.'],
        ['Dar una cifra aproximada', false, 'Inventar una cifra es el fallo típico.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Chat suelto o proyecto?',
      cajas: ['Chat suelto', 'Proyecto'],
      items: [
        ['Resumir una vez un informe externo de 40 páginas', 0, 'Tarea única: montar una carpeta no se amortiza.'],
        ['El informe mensual que preparan diez analistas con los mismos documentos', 1, 'Tema estable, mucho uso y reglas comunes.'],
        ['Una duda puntual sobre una fórmula de Excel', 0, 'Una pregunta suelta no necesita reglas permanentes.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Plan de un proyecto para consultas de políticas de RR. HH. Hay tres fallos.',
      lineas: [
        'Conocimiento: política vigente de teletrabajo y procedimiento de solicitud.',
        'Conocimiento: la política de 2022 y la de 2024, «para comparar».',
        'Instrucciones: cita documento y apartado; si no consta, dilo.',
        'Permisos: todo el equipo puede editar el conocimiento.',
        'Prueba: diez preguntas, tres trampa, repetidas tras cada cambio.'
      ],
      fallos: [
        [1, 'Versiones antiguas en el conocimiento: Claude puede citarlas por error con total seguridad.', 'Dejar solo la vigente y guardar las anteriores fuera del proyecto.'],
        [3, 'Cualquiera puede subir una versión vieja o dañar un documento sin que se note.', 'Editar solo quien mantiene los documentos; el resto, solo usar.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Reescribe estas instrucciones para un proyecto de consultas de teletrabajo.',
      original: 'Responde a las preguntas sobre teletrabajo.',
      modelo: 'Este proyecto ayuda al equipo de administración de personal a preparar respuestas sobre teletrabajo; una persona las revisa antes de enviarlas. Fuentes: solo la política vigente y el procedimiento del proyecto; cita documento y apartado, y si algo no consta, dilo. Si la respuesta depende del centro o del tipo de contrato y no lo sabes, pregúntalo. Si piden una excepción o depende de una persona concreta, no la resuelvas: indica que la decide [responsable]. Si la pregunta es de otro tema, di que no está en este proyecto. Formato: 3-5 líneas, lenguaje llano, fuentes debajo.',
      mira: [
        'Dice para quién es y que una persona revisa.',
        'Fija fuentes y obliga a decir «no consta».',
        'Marca cuándo preguntar y cuándo derivar.',
        'Tiene límites y un formato.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tu equipo necesita que, cada mes, algo lea una carpeta de tablas agregadas, ejecute el cálculo de rotación, lo compruebe y deje el informe guardado, sin que nadie lo lance a mano.',
      datos: [
        ['Trabajo', 'Leer archivos, calcular, comprobar y guardar'],
        ['Frecuencia', 'Mensual'],
        ['Hoy', 'Un proyecto que solo redacta si se le pega la tabla'],
        ['Decisión', '¿Seguir con el proyecto o pasar a un agente?']
      ],
      o: [
        ['Pasar a un agente con encargo claro, permisos mínimos y revisión humana del resultado', true, 'Leer, ejecutar, comprobar y guardar son pasos con herramientas: encaja con un agente, supervisado.'],
        ['Seguir con el proyecto y pedir a Claude que lo haga solo cada mes', false, 'Un proyecto responde cuando se le pide; no lee carpetas ni se lanza por su cuenta.'],
        ['Subir al proyecto todas las tablas de los últimos años para que las encuentre', false, 'Más conocimiento no le da la capacidad de ejecutar y comprobar, y llena la mesa de trabajo.']
      ],
      experto: 'Se sube un peldaño porque el proyecto ya no basta: hay acciones con herramientas. Se asume el coste de supervisión y se mantienen las diez preguntas como prueba.'
    },
    {
      tipo: 'elegir',
      p: 'Un compañero dice: «Un agente es lo mismo que un proyecto, pero más caro». ¿Qué respondes?',
      o: [
        ['Tiene razón: los dos solo responden preguntas', false, 'Un agente recibe un encargo y actúa con archivos y herramientas; un proyecto responde en una conversación.'],
        ['Un agente es el mismo proyecto con otro nombre en Claude Code', false, 'Son piezas distintas con propósitos y costes distintos.'],
        ['Se parecen en las instrucciones permanentes, pero un agente trabaja con herramientas hasta completar un encargo y por eso cuesta más y exige más supervisión', true, 'Es la diferencia real: CLAUDE.md frente a hoja del proyecto, encargo frente a pregunta, acciones frente a respuestas.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Diseña y prueba el proyecto de informes de tu equipo',
    minutos: 40,
    enunciado: 'Elige un tema estable de tu trabajo que usen varias personas (informe mensual, consultas de una política, onboarding). Escribe a mano: el nombre y el objetivo, la lista de documentos que subirías y los que dejarías fuera con su motivo, las instrucciones completas y las diez preguntas de prueba con su respuesta esperada. Usa solo datos ficticios o agregados. Pega ese diseño en el prompt para que Claude lo revise como un colega escéptico. Después, si tu plan lo permite, monta el proyecto y pasa las diez preguntas. Anota fecha y aciertos.',
    prompt: 'Actúa como un responsable de herramientas internas de un equipo de People Analytics, escéptico y práctico. Voy a pegarte el diseño de un proyecto de Claude para mi equipo. Evalúalo con esta rúbrica y no reescribas mi texto: señala.\n\nRÚBRICA: 1) Alcance: ¿es un tema estable con límites claros? 2) Conocimiento: ¿solo lo vigente y de uso constante, sin datos de personas? 3) Instrucciones: ¿fuentes, formato y límites, con «no consta» y derivación a una persona? 4) Prueba: ¿diez preguntas con respuesta escrita antes, tres trampa, repetidas tras cada cambio? 5) Mantenimiento: ¿quién edita, quién usa y quién actualiza?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué pregunta de un compañero haría fallar este proyecto y si compensa montarlo o basta un chat suelto.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que puedo subir datos de personas.\n\nDISEÑO: [pega aquí nombre, objetivo, documentos con lo que dejas fuera, instrucciones y las diez preguntas con su respuesta esperada]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tus instrucciones por ti.',
      'La pregunta de un compañero que podría hacer fallar el proyecto.',
      'Una recomendación sobre si compensa montar el proyecto o basta un chat suelto.'
    ],
    rubrica: [
      [
        'Conocimiento y datos',
        'Sube todo «por si acaso», con versiones antiguas o datos de personas.',
        'Solo lo vigente y de uso constante, sin datos personales, con nombres claros.',
        'Y deja dicho qué se queda fuera, por qué y quién sustituye cada documento cuando cambie.'
      ],
      [
        'Instrucciones',
        'Largas, vagas o sin límites.',
        'Cortas, con fuentes, formato y reglas sobre datos personales.',
        'Y dicen cuándo preguntar, cuándo escribir «no consta» y cuándo pasar el caso a una persona.'
      ],
      [
        'Prueba',
        'Sin probar o probado una sola vez.',
        'Diez preguntas con respuesta conocida.',
        'Con tres trampa, respuestas escritas antes de ver nada y repetidas enteras tras cada cambio, con fecha y aciertos.'
      ],
      [
        'Decisión de compensar',
        'No se plantea si merece la pena.',
        'Compara chat suelto y proyecto con la frecuencia y el número de usuarios.',
        'Y dice cuándo pasaría a un agente y qué costaría supervisarlo.'
      ],
      [
        'Revisión de lo que dice Claude',
        'Acepta la evaluación sin contrastarla.',
        'Comprueba al menos una de las críticas en su propio diseño.',
        'Y distingue lo verificado de lo que Claude supone.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · What are projects?',
      url: 'https://support.claude.com/en/articles/9517075-what-are-projects',
      oficial: true,
      minutos: 10,
      busca: 'Qué guarda un proyecto, cómo se comparte y qué límites tiene tu plan (compáralo con lo que ves en pantalla).'
    },
    {
      titulo: 'Claude Help Center · RAG for projects',
      url: 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects',
      oficial: true,
      minutos: 8,
      busca: 'Cuándo Claude pasa a buscar en el conocimiento y qué conviene hacer con los documentos para que lo encuentre.'
    },
    {
      titulo: 'Anthropic · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 20,
      busca: 'La recomendación de empezar por la solución más simple y los criterios para decidir cuándo subir de complejidad.'
    },
    {
      titulo: 'Claude Code · Memory',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se escribe CLAUDE.md, la contrapartida en un agente de las instrucciones de un proyecto.'
    },
    {
      titulo: 'Getting started with projects in Claude.ai (Anthropic, en inglés)',
      youtube: 'GJ5jTgcbRHA',
      oficial: true,
      minutos: 7,
      busca: 'El tutorial oficial, en inglés: crear un proyecto, subir el conocimiento, escribir las instrucciones y compartirlo con el equipo. Es de diciembre de 2025: las pantallas pueden haber cambiado. El vídeo de la lección es más corto y en castellano; este enseña los pasos en pantalla.'
    },
    {
      titulo: 'Ya puedes crear tus propios agentes en Claude (EDteam, en castellano)',
      youtube: 'JOEql_mXK4A',
      oficial: false,
      minutos: 24,
      busca: 'Desde el minuto 10:39, los proyectos nuevos de Claude (2026): un proyecto que reparte el trabajo en varios hilos, como un pequeño agente. Va con la lección 4, «cuándo pasar a un agente».'
    }
  ],
  glosario: [
    ['Proyecto (project)', 'Espacio de Claude con conversaciones, instrucciones y conocimiento propios, que se puede compartir con un equipo.'],
    ['Instrucciones del proyecto', 'Reglas breves que valen en todas las conversaciones del proyecto: fuentes, formato y límites.'],
    ['Conocimiento del proyecto', 'Documentos vigentes de referencia que Claude tiene a mano en cada conversación del proyecto.'],
    ['Contexto (context window)', 'Lo que Claude tiene delante en una conversación; es limitado.'],
    ['RAG', 'Método por el que Claude busca los fragmentos relevantes en el conocimiento en lugar de leerlo todo.'],
    ['Datos agregados (aggregated)', 'Cifras sumadas por grupo o periodo, sin una fila por persona.'],
    ['Pregunta trampa', 'Pregunta de la prueba cuya respuesta correcta es negarse, preguntar o derivar.'],
    ['Prueba de aceptación (acceptance testing)', 'Comprobación con casos de respuesta conocida antes de poner algo en uso, repetida tras cada cambio.']
  ],
  repaso: [
    ['¿Qué tiene un proyecto que no tiene un chat suelto?', 'Instrucciones y conocimiento propios que valen en todas sus conversaciones, y se puede compartir con un equipo.'],
    ['¿Qué entra en el conocimiento y qué no?', 'Entra lo vigente y de uso constante; no entran versiones antiguas, documentos de un solo uso ni datos de personas.'],
    ['¿Qué cinco piezas lleva una buena hoja de instrucciones?', 'Para qué es, fuentes, definiciones, formato y límites.'],
    ['¿Qué tres preguntas trampa incluyes en la prueba?', 'Una de otro tema, una que pide una excepción o un dato de una persona y una a la que le falta un dato.'],
    ['¿Cuándo repites la prueba?', 'Entera, tras cada cambio de instrucciones o de documentos.'],
    ['¿En qué se diferencia un proyecto de un agente con CLAUDE.md?', 'Los dos llevan instrucciones permanentes, pero el proyecto responde preguntas y el agente recibe un encargo y actúa con herramientas, a mayor coste y supervisión.']
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Memory', 'https://code.claude.com/docs/en/memory']
  ]
};
