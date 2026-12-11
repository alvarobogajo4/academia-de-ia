// VERIFICADO 2026-12-11 (web): Agent SDK = mismo bucle, herramientas y gestión de contexto que Claude Code, en Python y TypeScript (agent-sdk/overview); claude-agent-sdk, query, ClaudeAgentOptions con allowed_tools (autoriza, NO restringe), disallowed_tools, cwd, system_prompt, permission_mode, max_turns, max_budget_usd, setting_sources (agent-sdk/python). Texto corregido: solo lectura exige disallowed_tools.
// Tema 12.12 (módulo 06, id 06-17) · Claude Agent SDK: el motor de Claude Code para tus propios agentes — FORMATO 10, tema NUEVO (2026-12-11).
// Abre «Construir fuera de Claude Code» (12.12 a 12.18). Supone 12.1 a 12.11 (agente, mini oficina, encargos, subagentes, equipos, skills y hooks en Claude Code)
// y lo que ya explicó 2.4 (m13/sdk.js: qué es un SDK y que el Agent SDK existe) y 2.3 (m13/api.js: API, clave, tokens). No se repite qué es un SDK.
// Cuatro lecciones: qué es y qué trae; cuándo usarlo frente a Claude Code, la API y Managed Agents (12.13); qué se configura y un ejemplo mínimo; producción y reflexión.
// Analogía única: la mini oficina de 12.3. Aquí «el edificio» es tu aplicación corriendo en un servidor de noche, sin nadie delante. Datos: exportaciones ficticias de RR. HH.
// Hábito candidato del tema: l3, «permisos decididos antes de que nadie mire» (id sugerido 'sinvigilancia' en js/datos/habitos.js; no se ha tocado).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/agent-sdk/overview  (o https://platform.claude.com/docs/en/agent-sdk/overview; el sitio ha cambiado de dirección)
//   1. El Agent SDK ofrece las mismas herramientas, el mismo bucle de agente y la misma gestión de contexto que Claude Code, como librería. (Verificado el 2026-12-09 en m13/sdk.js; revisar la redacción exacta.)
//   2. Está disponible para Python y para TypeScript.
//   3. Se configura con instrucciones (system prompt), herramientas permitidas, modo de permisos, carpeta de trabajo, subagentes y servidores MCP. Los nombres exactos de las opciones.
//   4. Si el SDK carga o no por defecto los ajustes y el CLAUDE.md del proyecto (hay una opción para elegir de dónde se cargan). Se afirma solo que «se puede elegir».
// B) https://code.claude.com/docs/en/agent-sdk/quickstart  (verificado el 2026-12-09 en m13/sdk.js, comprobar de nuevo)
//   5. Paquete claude-agent-sdk (pip) y @anthropic-ai/claude-agent-sdk (npm); Python 3.10+; función query() que devuelve un iterador asíncrono; la clave en la variable ANTHROPIC_API_KEY; el SDK no lee archivos .env por sí solo.
//   6. allowed_tools preaprueba herramientas (no las limita; para limitar existe otra opción); permission_mode. Nombres de ClaudeAgentOptions y de la opción de carpeta de trabajo (cwd) por confirmar.
// C) Herramientas de lectura de Claude Code: Read, Grep y Glob (leer, buscar texto, listar por patrón) según https://code.claude.com/docs/en/sub-agents (verificadas en 12.7).
// D) Sin fuente: la comparación con Managed Agents es solo de orientación; su descripción exacta va en 12.13 y aquí se remite a ese tema. Costes: ninguna cifra afirmada.
// E) Vídeos (IDs facilitados por quien encarga el tema, comprobados por él): lDjtty6XPSE (César Balarezo, es, canal pequeño, primera construcción corta) y
//    TqC1qOfiVcQ (AI Engineer, taller de Thariq Shihipar, de Anthropic; en inglés; desde 315 s = 5:15, el «harness»). Ninguno es oficial de Anthropic como canal.
window.LECCIONES_V5['06-17'] = {
  id: '06-17',
  modulo: '06',
  orden: 12,
  formato: 10,
  etiqueta: '12.12',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Claude Agent SDK: el motor de Claude Code para tus propios agentes',
  subtitulo: 'Qué es, cuándo elegirlo frente a Claude Code o a la API sola, qué se configura y qué cambia cuando el agente trabaja de noche, sin nadie delante',
  minutos: 55,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Explicar qué es el Agent SDK con una frase: el motor de Claude Code, convertido en una pieza que metes en tu propia aplicación.',
      'Decidir entre Claude Code, la API sola, el Agent SDK y los agentes gestionados para un encargo de RR. HH.',
      'Nombrar lo que se configura en un agente propio: instrucciones, herramientas, permisos, carpeta, ayudantes y conectores.',
      'Leer un ejemplo corto en Python y señalar los riesgos de dejarlo trabajando de noche: clave, coste, registros y revisión humana.'
    ],
    porque: 'Hasta ahora el agente vivía en tu terminal y tú lo mirabas. Un cliente pagará por algo distinto: un proceso que corre solo, cada noche, sobre sus datos. El Agent SDK es una de las formas de construirlo. Saber cuándo elegirlo, y cuándo basta algo más simple, evita proyectos caros y sin control.',
    requisitos: [
      'Haber visto 12.1 a 12.11, sobre todo los subagentes (12.7) y las skills y hooks de Claude Code.',
      'Tener claro qué es un SDK (2.4) y una clave de API (2.3). Python básico: saber leer un script corto.'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su versión «de noche»: el esquema de un agente que revisa cada madrugada las exportaciones ficticias y deja un informe en una carpeta, sin nadie delante.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué es el Agent SDK',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El motor, sin el coche',
          texto: [
            'Claude Code es un agente que trabaja en tu terminal: lee archivos, ejecuta comandos y comprueba lo que hace. Ese agente tiene un motor por dentro. El <strong>Agent SDK</strong> (<em>Claude Agent SDK</em>) es ese mismo motor, ofrecido como librería para que lo metas en tu propio programa.',
            'Piénsalo como un coche y su motor. Claude Code es el coche completo, con volante y pantalla, para que conduzcas tú. El SDK es el motor suelto: tú construyes la carrocería, y el agente puede trabajar sin que nadie conduzca.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El mismo motor en dos sitios',
          nodos: [
            ['Tú', 'Con el teclado'],
            ['Claude Code', 'El coche completo'],
            ['Motor del agente', 'Bucle, herramientas, memoria'],
            ['Tu aplicación', 'Corre sola en un servidor']
          ],
          pasos: [
            [0, 1, 'Escribes un encargo en la terminal', 'En Claude Code estás tú delante: lees, apruebas y corriges.'],
            [1, 2, 'Claude Code usa el motor para trabajar', 'Pensar, usar una herramienta, mirar el resultado y repetir: el bucle que viste en 12.1.'],
            [3, 2, 'Tu aplicación llama al mismo motor desde su código', 'Es el mismo bucle y las mismas herramientas, pero lo lanza tu programa, no una persona.'],
            [2, 3, 'El motor devuelve el resultado a tu código', 'Tu programa decide qué hacer con él: guardarlo en una carpeta, enviarlo o avisar a alguien.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Una compañera dice: «el Agent SDK es otro Claude, más potente que el de la terminal». ¿Qué le respondes?',
            o: [
              ['Tiene razón: es un modelo distinto, más grande, solo para empresas', false, 'No es un modelo. Es el motor que rodea al modelo: el bucle de trabajo, las herramientas y la gestión de la memoria.'],
              ['No exactamente: es el mismo motor de Claude Code, pero como pieza que usas desde tu propio código', true, 'Esa es la idea. Cambia dónde corre y quién lo lanza, no el tipo de agente.'],
              ['Es la versión de Claude Code para móvil', false, 'No tiene nada que ver con el móvil: es una librería para programadores y analistas que montan sus propias aplicaciones.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué trae ya hecho',
          texto: [
            'Con la API sola, tú escribes el bucle: preguntas, miras si el modelo pide usar una herramienta, la ejecutas, devuelves el resultado y repites. El SDK trae ese bucle ya hecho, y con él las herramientas que Claude Code usa para leer, buscar y editar archivos o ejecutar comandos.',
            'También gestiona la memoria de trabajo (el <strong>contexto</strong>, <em>context</em>) para que un trabajo largo no se desborde. Tú no programas nada de eso: solo dices qué quieres, qué puede tocar y dónde.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['El bucle', 'Pensar, actuar, mirar el resultado y repetir, hecho.'],
              ['Las herramientas', 'Leer, buscar y escribir archivos; ejecutar comandos.'],
              ['La memoria', 'Gestiona el contexto en trabajos largos.'],
              ['Los permisos', 'Qué puede hacer sin preguntar y qué no.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Dos idiomas y un paquete',
          texto: [
            'Se ofrece en dos lenguajes: Python y TypeScript (un JavaScript con más control sobre los datos). Se instala como cualquier librería, con <code>pip</code> en Python y <code>npm</code> en TypeScript, como viste en 2.4. Para ti, que empiezas, Python es el camino natural.',
            'No confundas los dos SDK de Anthropic: <code>anthropic</code> hace llamadas sueltas a Claude; <code>claude-agent-sdk</code> te da el agente completo, con su bucle. El primero es una pieza; el segundo, un trabajador entero.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué te da el Agent SDK ya hecho y qué sigues haciendo tú?',
            cajas: ['Ya viene hecho', 'Lo decides tú'],
            items: [
              ['El bucle: pensar, usar una herramienta, mirar el resultado y repetir', 0, 'Es justo lo que ahorras frente a la API sola: no lo programas.'],
              ['Qué archivos puede leer y qué no puede tocar', 1, 'Los permisos los pones tú. Un agente con demasiado poder es un riesgo, no una comodidad.'],
              ['Las herramientas de leer, buscar y escribir archivos', 0, 'Son las mismas que usa Claude Code, listas para activarlas.'],
              ['Qué hacer con el resultado: guardarlo, enviarlo o pedir una revisión', 1, 'Es tu aplicación la que decide el siguiente paso.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cuándo usarlo y cuándo no',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuatro formas de usar Claude, cuatro tareas',
          texto: [
            'Ya conoces tres formas de trabajar con Claude: el chat, Claude Code y la API. Con el SDK hay una cuarta, y una quinta que verás en el siguiente tema (12.13): los <strong>agentes gestionados</strong> (<em>Managed Agents</em>), en los que no montas tú el servidor donde corre el agente.',
            'No hay una mejor: cada una resuelve un encargo distinto. La pregunta útil no es «¿qué es más moderno?» sino «¿quién está delante y dónde tiene que correr esto?».'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'La tabla de decisión',
          texto: [
            'Mira las cuatro columnas. En las filas está lo que cambia: quién la maneja, si hay una persona mirando y para qué encargo sirve.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Opción', 'Quién la maneja', 'Encaja con'],
            filas: [
              ['Claude Code', 'Tú, con el teclado, mirando', 'Trabajo en tus archivos con alguien delante, a demanda'],
              ['API sola', 'Tu programa, una llamada cada vez', 'Tareas cortas y repetidas: clasificar, resumir, extraer'],
              ['Agent SDK', 'Tu programa, con un agente que decide sus pasos', 'Un proceso propio que explora archivos y trabaja solo'],
              ['Agentes gestionados (12.13)', 'La plataforma aloja el agente por ti', 'Cuando no quieres montar ni mantener el servidor']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Cada madrugada llegan exportaciones ficticias del sistema de RR. HH. Quieres un informe de anomalías en una carpeta a las 7:00, sin que nadie lo lance a mano.',
            datos: [
              ['Quién delante', 'Nadie: corre de noche'],
              ['Tarea', 'Abrir varios archivos, comprobar cosas y decidir qué mirar según lo que encuentre'],
              ['Resultado', 'Un informe en una carpeta, que una persona leerá por la mañana'],
              ['Equipo', 'Sabes algo de Python y tienes un servidor o un ordenador siempre encendido']
            ],
            o: [
              ['Claude Code en tu portátil, que lanzas a mano cada mañana', false, 'Sirve para probarlo, pero entonces hay una persona delante cada día: no es un proceso de noche.'],
              ['Llamadas sueltas a la API, una por archivo, con el orden fijado por tu código', false, 'Funciona si los pasos son siempre iguales. Aquí el agente debe decidir qué abrir según lo que encuentre, y el bucle lo tendrías que programar tú.'],
              ['El Agent SDK dentro de un script programado, con herramientas de solo lectura', true, 'Un agente que explora y comprueba solo, lanzado por tu programa, sin nadie delante. Es el caso para el que está pensado.']
            ],
            experto: 'Me hago tres preguntas: ¿hay una persona delante?, ¿los pasos son siempre los mismos o decide el agente?, ¿quién mantiene el servidor? Con esas tres respuestas la tabla se decide casi sola.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo elegir lo más sencillo',
          texto: [
            'Si los pasos son siempre los mismos, no necesitas un agente: una llamada a la API dentro de un script es más barata y más fácil de revisar. Y si lo haces una vez por semana con alguien delante, Claude Code basta.',
            'El SDK compensa cuando el agente debe <em>decidir</em> qué hacer según lo que encuentra y ningún humano está para guiarle. Es el mismo principio de 12.3: el patrón más simple que funcione.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'La misma oficina, ahora en un servidor de noche',
          encargo: 'Revisar a las 3:00 las exportaciones del día y dejar un informe de anomalías',
          jefe: { nombre: 'tu aplicación (el edificio, sin nadie dentro)', hace: 'se lanza sola a una hora fija y arranca al agente con su encargo' },
          equipo: [['el agente del SDK', 'lee las exportaciones, comprueba y redacta el resumen']],
          carpeta: ['entradas/', 'informes/informe-del-dia.md', 'registro.txt'],
          pasos: [
            ['encargo', 'A las 3:00 se lanza el programa', 'Un programador del sistema, un <em>cron</em> en el servidor, lo arranca. No hay nadie mirando: el encargo está escrito de antemano y debe ser completo.'],
            ['reparte', 'La aplicación arranca al agente', 'Le pasa sus instrucciones, las herramientas permitidas y la carpeta en la que puede trabajar. Nadie podrá aprobar permisos sobre la marcha: se deciden antes.'],
            ['trabajan', 'El agente explora y comprueba', 'Abre cada archivo de entradas/, busca vacíos, duplicados y fechas imposibles, y decide qué mirar a continuación según lo que va viendo.'],
            ['informes', 'Se escribe el informe en una carpeta', 'El resultado cae en informes/ y el agente deja constancia de lo que hizo en un registro. Es lo que alguien podrá auditar a la mañana siguiente.'],
            ['entrega', 'A las 8:00, una persona lo revisa', 'El agente no decide nada importante: propone. La persona lee el informe, mira el registro y decide qué hacer. El edificio trabajó de noche, pero la responsabilidad sigue siendo humana.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué opción encaja mejor con cada encargo?',
            cajas: ['Claude Code', 'API sola', 'Agent SDK'],
            items: [
              ['Clasificar 5.000 comentarios de una encuesta, uno por uno, con las mismas reglas', 1, 'Pasos siempre iguales y muy repetidos: una llamada por comentario, sin agente.'],
              ['Revisar tú, hoy, una carpeta nueva de datos con ayuda mientras miras la pantalla', 0, 'Hay una persona delante y es a demanda: Claude Code basta.'],
              ['Un proceso nocturno que explora varios archivos y decide qué mirar según lo que encuentra', 2, 'El agente decide sus pasos y no hay nadie delante: es el SDK.'],
              ['Extraer la fecha de alta de cada contrato en un PDF', 1, 'Extracción simple y repetible: la API sola.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Qué configuras y un ejemplo mínimo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Seis mandos del agente',
          texto: [
            'Cuando lanzas un agente desde tu código, no lo programas paso a paso: lo <strong>configuras</strong>. Son los mismos mandos que ya conoces de Claude Code, ahora escritos en un script. Casi todo tu trabajo es decidir bien estos seis.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Instrucciones', 'Quién es y cómo trabaja: el texto de sistema.'],
              ['Herramientas', 'Cuáles puede usar: solo leer, o también escribir.'],
              ['Permisos', 'Qué hace sin preguntar y qué se le prohíbe.'],
              ['Carpeta de trabajo', 'Dónde trabaja: su mesa.'],
              ['Subagentes', 'Ayudantes con su propia tarea, como en 12.7.'],
              ['Conectores', 'Servidores MCP: enchufes a otros programas y datos.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué mando del agente tocas en cada caso?',
            cajas: ['Instrucciones', 'Herramientas o permisos', 'Carpeta de trabajo'],
            items: [
              ['Quieres que responda siempre con una tabla de tres columnas', 0, 'Cómo debe trabajar y qué formato entregar son instrucciones.'],
              ['Quieres que solo pueda leer y que nunca ejecute comandos', 1, 'Es una restricción de lo que puede hacer: herramientas y permisos.'],
              ['Quieres que no vea nada fuera de entradas/', 2, 'Es dónde puede trabajar: la carpeta de su mesa.'],
              ['Quieres que no borre nunca un archivo', 1, 'Otra vez herramientas y permisos: no darle esa capacidad.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un mando que se olvida: los ajustes del proyecto',
          texto: [
            'Claude Code lee de tu carpeta unos ajustes y un archivo CLAUDE.md con las normas del proyecto. El SDK tiene una opción, setting_sources, para elegir de dónde se cargan; revisa en la documentación de tu versión qué carga si no indicas nada. No lo des por supuesto.',
            'Para tu proceso nocturno eso importa: unas normas escritas en un archivo que tú no ves en el script cambian el comportamiento del agente. Decide a propósito si las quieres o no, y escríbelo en el código.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Un agente de solo lectura, en Python',
          intro: 'Esquema con datos ficticios. Los nombres (query, ClaudeAgentOptions, allowed_tools, disallowed_tools, cwd) son los de la documentación oficial de diciembre de 2026; revísalos antes de copiarlos, porque cambian. Al unir los fragmentos sale el script completo.',
          partes: [
            ['import asyncio\nfrom claude_agent_sdk import query, ClaudeAgentOptions\n\n', 'Traer las piezas', 'asyncio permite esperar al agente mientras trabaja. De la librería se traen la función que lanza al agente y el objeto con sus mandos.'],
            ['async def main():\n    opciones = ClaudeAgentOptions(\n', 'Los mandos', 'Aquí empiezas a rellenar los seis mandos del agente. async es la palabra que marca una función que espera.'],
            ['        system_prompt="Eres analista de RR. HH. Solo lees, nunca cambias nada.",\n', 'Instrucciones', 'Quién es y qué límite tiene, en una frase clara.'],
            ['        allowed_tools=["Read", "Glob", "Grep"],\n', 'Herramientas', 'Leer, listar y buscar, autorizadas sin preguntar. Ojo: esta opción no prohíbe las demás.'],
            ['        disallowed_tools=["Write", "Edit", "Bash"],\n', 'Prohibidas', 'Quita al agente escribir, editar y ejecutar comandos: esta es la línea que de verdad lo deja en solo lectura.'],
            ['        cwd="entradas/",\n    )\n', 'Carpeta de trabajo', 'Su mesa: la carpeta con los CSV ficticios. Cierra los mandos con el paréntesis.'],
            ['    async for mensaje in query(\n        prompt="Lee los CSV de esta carpeta y resume en 10 líneas las anomalías: vacíos, duplicados y fechas imposibles.",\n        options=opciones,\n    ):\n', 'El encargo', 'query lanza al agente y va devolviendo mensajes según avanza. El encargo es corto, concreto y con formato.'],
            ['        print(mensaje)\n\n', 'Lo que ves', 'Aquí solo se imprime. En tu aplicación real, este es el punto en el que tu código guarda el resumen en la carpeta informes/.'],
            ['asyncio.run(main())', 'Arrancar', 'Pone en marcha todo. Es la línea que lanzaría cada noche tu tarea programada.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Alguien te enseña los mandos de un agente que correrá de noche con datos de RR. HH. Hay tres fallos.',
            lineas: [
              'system_prompt = "Ayuda con lo que haga falta."',
              'allowed_tools = ["Read", "Write", "Bash"]',
              'cwd = "/"   # toda la unidad del servidor',
              'prompt = "Revisa los datos y arregla lo que veas mal."',
              'La clave de API está escrita dentro del script, en una línea de texto.'
            ],
            fallos: [
              [1, 'Con Write y Bash, el agente puede cambiar archivos y ejecutar comandos sin nadie que lo vea. Para revisar basta con leer.', 'allowed_tools = ["Read", "Glob", "Grep"] y disallowed_tools = ["Write", "Edit", "Bash"]'],
              [2, 'Una carpeta raíz le deja ver cualquier archivo del servidor, incluidos los que nada tienen que ver con el trabajo.', 'cwd = "entradas/"'],
              [4, 'Una clave dentro del script acaba en el repositorio, en una copia de seguridad o en una captura.', 'Leerla de una variable de entorno, fuera del código.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: 'lDjtty6XPSE',
          titulo: 'Construye tu primer agente con Claude (Agent SDK, en vivo) | Domina Claude Ep. 13',
          canal: 'César Balarezo',
          idioma: 'es',
          oficial: false,
          porque: 'Una primera construcción corta, en castellano y en directo: ves cómo se instala el SDK, cómo se lanza el primer agente y qué mandos toca. Es de un canal pequeño: úsalo para ver el esquema en pantalla, no como fuente de datos concretos, que van en la documentación oficial.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para construir tu primer agente de noche.',
            pasos: [
              ['Escribe el encargo en una frase y el informe que debe entregar', 'Sin un resultado claro no sabes qué configurar ni cómo comprobarlo.'],
              ['Decide herramientas y permisos: solo lectura al empezar', 'Lo que se concede después de un susto es más difícil de quitar.'],
              ['Pruébalo a mano, con datos ficticios, y mirando', 'Antes de dejarlo solo debes ver cómo se comporta con alguien delante.'],
              ['Añade el informe en carpeta y un registro de lo que hizo', 'De noche no hay nadie mirando: el registro es tu forma de saber qué pasó.'],
              ['Prográmalo para la noche y revisa el primer informe a la mañana siguiente', 'Solo cuando todo lo anterior funciona. El primer informe se lee entero.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Producción: lo que cambia cuando nadie mira',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La clave es un secreto',
          texto: [
            'Un agente que corre solo gasta dinero con tu <strong>clave de API</strong> (<em>API key</em>, 2.3). Si está escrita dentro del script, viaja con él: al repositorio, a una copia de seguridad o a una captura de pantalla. Quien la tenga gasta tu presupuesto.',
            'La regla es la que viste en 2.3: la clave vive en una variable de entorno, fuera del código, y el SDK la toma de ahí (se confirmará el nombre en la documentación). Un servidor serio la guarda además en un gestor de secretos y permite rotarla.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Vas a subir el script del agente a un repositorio compartido con el equipo. ¿Qué línea no puedes subir tal cual?',
            lineas: [
              'import asyncio',
              'from claude_agent_sdk import query, ClaudeAgentOptions',
              'CLAVE = "sk-ant-xxxxxxxxxxxx"   # la de producción',
              'asyncio.run(main())'
            ],
            fallo: 2,
            porque: 'Es una clave de API escrita en el código. En cuanto se sube, queda en el historial y la puede ver cualquiera con acceso.',
            arreglo: 'Quitar la línea, leer la clave de una variable de entorno y, como ya se subió una vez, rotarla.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Coste, registros y una persona al final',
          texto: [
            'Un agente consume <strong>tokens</strong> en cada vuelta de su bucle, y un proceso nocturno repite eso cada noche. Pon un límite al número de vueltas o al gasto si la herramienta lo permite (se confirmará la opción) y mira la factura de la primera semana.',
            'Como nadie está mirando, el agente deja un <strong>registro</strong> (<em>log</em>): qué abrió, qué decidió y qué falló. Y un humano revisa el resultado antes de que nadie lo use. En 12.16 a 12.18 esto se desarrolla: coste, registros y revisión humana.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Aquí la pregunta es al revés: ¿de verdad necesitas un agente propio? Si tu proceso nocturno es «cada madrugada, revisa estos archivos y deja un informe», muchas veces basta Claude Code con una <strong>tarea programada</strong> (<em>scheduled task</em>), un aviso del sistema que lo lanza a una hora fija, o un script con la API si los pasos son siempre iguales.',
            'El SDK compensa cuando necesitas el agente dentro de tu aplicación: con tu pantalla, tus usuarios y tu control de permisos. Cuesta más en tokens, en servidor y en mantenimiento. Empieza por lo simple y sube de escalón solo cuando algo concreto falle.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable quiere un resumen cada lunes de las altas y bajas de la semana, en un correo para su equipo. Datos ficticios.',
            datos: [
              ['Frecuencia', 'Una vez por semana, siempre los mismos pasos'],
              ['Volumen', 'Un solo CSV pequeño'],
              ['Quién lo lee', 'Una persona, el lunes por la mañana'],
              ['Recursos', 'No hay servidor propio; sí un portátil de empresa con Claude Code aprobado']
            ],
            o: [
              ['Montar una aplicación con el Agent SDK en un servidor, por si crece', false, 'Es un proceso pequeño y fijo. Un servidor y una clave de producción añaden coste y riesgo para algo que hoy no los pide.'],
              ['Claude Code con una tarea programada, y una persona que revisa el resumen antes de enviarlo', true, 'Los pasos son siempre los mismos, el volumen es mínimo y alguien lo lee. Lo simple basta; si más adelante crece, se sube de escalón.'],
              ['Un agente de varios ayudantes, para que cada uno revise una parte', false, 'Un solo CSV pequeño no justifica ayudantes. Cada ayudante gasta tokens y hay que mantenerlo.']
            ],
            experto: 'Elijo el escalón más simple que cubra el encargo: tarea programada, luego script con API, luego SDK, luego servidor propio o gestionado. Subo solo por un fallo concreto, no por si acaso.'
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: del experimento al proceso',
          texto: [
            'La documentación oficial del Agent SDK trata el SDK como la base para construir agentes propios con las capacidades de Claude Code. Los equipos que lo llevan a producción repiten un orden: primero lo prueban a mano con alguien delante, después fijan permisos mínimos y, solo entonces, lo programan.',
            'Y conservan siempre tres cosas: una clave fuera del código, un registro de lo que hizo el agente y una persona que revisa lo importante. Es lo que separa una demostración de algo que un cliente puede pagar.'
          ],
          fuente: { nombre: 'Claude Code · Agent SDK overview (por confirmar la redacción exacta)', url: 'https://code.claude.com/docs/en/agent-sdk/overview', oficial: true },
          aprende: [
            'El SDK da el motor; los permisos, la clave y la revisión los pones tú.',
            'Se prueba con alguien delante antes de dejarlo solo.',
            'Registro y revisión humana no son burocracia: son lo que permite fiarse de un proceso nocturno.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'TqC1qOfiVcQ',
          desde: 315,
          titulo: 'Claude Agent SDK [Full Workshop] — Thariq Shihipar, Anthropic',
          canal: 'AI Engineer',
          idioma: 'en',
          oficial: false,
          porque: 'Para profundizar, en inglés y sin subtítulos garantizados en castellano: una charla de una persona de Anthropic sobre el SDK. Empieza en el minuto 5:15, donde explica el «harness», el armazón que rodea al modelo. Es la mejor vista a fondo de cómo piensan el SDK sus autores; no hay un vídeo en castellano con ese nivel. Míralo después de haber hecho el ejercicio.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu agente nocturno falló dos noches y nadie se enteró hasta el viernes. ¿Qué te faltó?',
            o: [
              ['Un registro de lo que hizo y un aviso cuando falla, además de alguien que lea el informe', true, 'De noche nadie mira: sin registro ni aviso, un fallo puede pasar días. La revisión humana lo cierra.'],
              ['Un servidor más grande', false, 'El tamaño del servidor no explica por qué nadie lo notó.'],
              ['Un modelo más potente', false, 'Un modelo mejor no avisa de nada. Lo que faltaba era saber qué pasó.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué es el Agent SDK?',
      o: [
        ['El motor de Claude Code (bucle, herramientas, contexto) ofrecido como librería para tus propias aplicaciones', true, 'Es la definición: mismo agente que en la terminal, pero lanzado por tu programa.'],
        ['Un modelo de Claude más grande, reservado a empresas', false, 'No es un modelo: es el motor que rodea al modelo.'],
        ['La versión de Claude Code que funciona en el móvil', false, 'No tiene relación con el móvil.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué opción de uso encaja con cada encargo?',
      cajas: ['Claude Code', 'API sola', 'Agent SDK'],
      items: [
        ['Explorar tú una carpeta con ayuda, mirando la pantalla', 0, 'Hay una persona delante.'],
        ['Resumir 3.000 comentarios con las mismas reglas cada vez', 1, 'Pasos iguales: una llamada por comentario basta.'],
        ['Un proceso nocturno que decide qué archivos abrir según lo que encuentra', 2, 'Un agente que decide sus pasos, sin nadie delante.'],
        ['Extraer un dato fijo de cada documento de una lista', 1, 'Tarea simple y repetible.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Con la API sola, ¿qué tienes que escribir tú que el SDK ya trae hecho?',
      o: [
        ['El bucle del agente: usar una herramienta, mirar el resultado y repetir', true, 'Es la diferencia principal con la API sola.'],
        ['El texto del encargo', false, 'El encargo es tuyo en los dos casos.'],
        ['La clave de API', false, 'La clave la pones tú siempre, con la API o con el SDK.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Los mandos de un agente que revisa exportaciones de noche. ¿Qué línea es un riesgo?',
      lineas: [
        'system_prompt = "Eres analista de RR. HH. Solo lees."',
        'allowed_tools = ["Read", "Glob", "Grep", "Bash"]',
        'cwd = "entradas/"',
        'prompt = "Resume en 10 líneas las anomalías."'
      ],
      fallo: 1,
      porque: 'Bash permite ejecutar comandos, y para revisar basta con leer. De noche, sin nadie delante, es un poder que no hace falta.',
      arreglo: 'allowed_tools = ["Read", "Glob", "Grep"] y disallowed_tools = ["Bash"]'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un cliente pide revisar cada noche varios archivos y dejar un informe. Nadie estará delante y el agente debe decidir qué mirar.',
      datos: [
        ['Cuándo', 'De noche, sin persona delante'],
        ['Pasos', 'Dependen de lo que el agente encuentre'],
        ['Resultado', 'Un informe en una carpeta'],
        ['Control', 'Una persona revisa por la mañana']
      ],
      o: [
        ['Una llamada a la API por archivo, con el orden fijado', false, 'Los pasos no son fijos: hace falta que el agente decida.'],
        ['Claude Code lanzado a mano cada día por un analista', false, 'Hay una persona delante cada día: no es de noche ni automático.'],
        ['El Agent SDK en un script programado, con herramientas de solo lectura', true, 'Un agente que decide sus pasos y corre solo, con permisos acotados y revisión humana.']
      ],
      experto: 'Tres preguntas: ¿hay alguien delante?, ¿los pasos son fijos?, ¿quién mantiene el servidor? Aquí nadie delante y pasos variables: SDK.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para llevar un agente de prueba a un proceso nocturno.',
      pasos: [
        ['Escribe el encargo y el informe que debe entregar', 'Sin resultado claro no puedes configurar ni comprobar.'],
        ['Decide herramientas y permisos: solo lectura al empezar', 'Es más fácil ampliar que quitar.'],
        ['Pruébalo con alguien delante y datos ficticios', 'Primero ver cómo se comporta.'],
        ['Añade el registro y el informe en carpeta', 'De noche el registro es tu manera de saber qué pasó.'],
        ['Prográmalo y lee entero el primer informe', 'Solo al final, y con revisión humana.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'La clave de API de tu agente nocturno, ¿dónde debe estar?',
      o: [
        ['En una variable de entorno o un gestor de secretos, fuera del código', true, 'Es la práctica estándar y se puede rotar sin tocar el script.'],
        ['Escrita en el script, para que funcione en cualquier ordenador', false, 'Viaja con el archivo: al repositorio, a copias y capturas.'],
        ['En el mensaje de instrucciones, para que el agente la conozca', false, 'El agente no la necesita y quedaría en registros y en la conversación.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora el encargo de este agente nocturno.',
      original: 'prompt = "Mira los datos y dime si hay algo raro."',
      modelo: 'prompt = "Lee los CSV de esta carpeta. Lista, en una tabla, las anomalías: vacíos, duplicados y fechas imposibles, con archivo y fila. Si no puedes comprobar algo, ponlo en una lista aparte llamada «No comprobado». No cambies ningún archivo."',
      mira: [
        'Dice exactamente qué buscar: vacíos, duplicados y fechas imposibles.',
        'Pide un formato fijo, comprobable: tabla con archivo y fila.',
        'Separa lo comprobado de lo que no se pudo comprobar y pone el límite de no cambiar archivos.'
      ]
    },
    {
      tipo: 'auditar',
      p: 'Un proceso nocturno con el Agent SDK. Hay tres fallos.',
      lineas: [
        'Herramientas: leer, escribir, borrar y ejecutar comandos.',
        'Carpeta de trabajo: toda la unidad del servidor.',
        'Salida: sin registro; el resultado se envía a los clientes sin revisar.',
        'Clave de API: en una variable de entorno.',
        'Lanzamiento: tarea programada a las 3:00.'
      ],
      fallos: [
        [0, 'Un proceso de revisión no necesita escribir, borrar ni ejecutar. Con demasiado poder, un error se paga caro.', 'Solo leer, buscar y listar.'],
        [1, 'Con toda la unidad ve y puede tocar archivos ajenos al trabajo.', 'Una carpeta concreta de entradas.'],
        [2, 'Sin registro no sabes qué pasó, y sin revisión un error llega a los clientes.', 'Guardar un registro y que una persona revise el informe antes de enviarlo.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Una resumen semanal de altas y bajas, con los mismos pasos siempre, en un único CSV pequeño y sin servidor propio.',
      datos: [
        ['Frecuencia', 'Semanal, pasos fijos'],
        ['Volumen', 'Un archivo pequeño'],
        ['Servidor', 'No hay'],
        ['Revisión', 'Una persona lo lee antes de enviarlo']
      ],
      o: [
        ['Montar una aplicación completa con el SDK y un servidor', false, 'Demasiado para un proceso pequeño y fijo.'],
        ['Claude Code con una tarea programada, o un script con la API, y revisión humana', true, 'Lo más simple que cubre el encargo; se sube de escalón solo si algo falla.'],
        ['Un equipo de varios agentes con un revisor', false, 'No hay trabajo que repartir en un solo CSV pequeño.']
      ],
      experto: 'El patrón más simple que funcione. Subir al SDK cuando el agente deba vivir en tu aplicación y decidir solo sus pasos.'
    }
  ],
  hazlo: {
    titulo: 'Diseña sobre el papel tu agente nocturno',
    minutos: 30,
    enunciado: 'Sin escribir todavía código, diseña el agente nocturno de un proceso tuyo (o ficticio) de RR. HH. Decide si el SDK es la opción adecuada frente a Claude Code con una tarea programada o la API sola, y define sus seis mandos, la gestión de la clave y quién revisa. Usa Claude en el chat como revisor del diseño, sin pegar datos reales.',
    prompt: 'Actúa como arquitecto de IA que revisa un diseño. Te describo un proceso de RR. HH. con datos ficticios que quiero automatizar de noche.\n\nPROCESO: [qué se revisa, cuántos archivos, con qué frecuencia]\n\nTAREA:\n1. Dime si encaja con Claude Code más una tarea programada, con la API sola o con el Agent SDK, y por qué.\n2. Si es el SDK, propón los seis mandos: instrucciones, herramientas, permisos, carpeta de trabajo, ayudantes y conectores, con herramientas mínimas.\n3. Indica dónde irá la clave, qué registro dejará y qué revisa una persona.\n\nLÍMITES: no escribas código todavía. Marca [POR CONFIRMAR] todo nombre de opción o de función que no puedas comprobar y dime en qué página oficial mirarlo. No inventes cifras de coste.',
    donde: 'chat',
    debeSalir: [
      'Una decisión razonada entre Claude Code programado, la API sola y el Agent SDK.',
      'Los seis mandos con herramientas mínimas y una carpeta de trabajo concreta.',
      'Dónde se guarda la clave y qué registro deja el agente.',
      'Quién revisa el informe y qué mira.'
    ],
    rubrica: [
      ['Elección', 'Elige el SDK por defecto, sin comparar.', 'Compara con Claude Code programado y la API.', 'Y justifica el escalón más simple que cubre el encargo.'],
      ['Mandos', 'Solo describe el encargo.', 'Define instrucciones, herramientas y carpeta.', 'Y también permisos, ayudantes y conectores, con herramientas mínimas.'],
      ['Producción', 'No habla de clave ni de registro.', 'Clave fuera del código y registro del agente.', 'Y coste vigilado, aviso si falla y revisión humana definida.'],
      ['Rigor', 'Da nombres de funciones sin comprobar.', 'Marca lo que está por confirmar.', 'Y apunta la página oficial donde verificarlo.']
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Agent SDK [Full Workshop] — Thariq Shihipar, Anthropic (AI Engineer, en inglés)',
      youtube: 'TqC1qOfiVcQ',
      desde: 315,
      oficial: false,
      busca: 'La vista a fondo, en inglés, de una persona de Anthropic: empieza en 5:15, donde explica el «harness» (el armazón que rodea al modelo). El de César Balarezo, de la lección, es mejor para ver una primera construcción corta en castellano; este, para entender cómo piensan el SDK sus autores.'
    },
    {
      titulo: 'Claude Code · Agent SDK overview (por confirmar la dirección vigente)',
      url: 'https://code.claude.com/docs/en/agent-sdk/overview',
      oficial: true,
      minutos: 15,
      busca: 'La descripción oficial del SDK y la lista de opciones. Aquí confirmas los nombres exactos (query, ClaudeAgentOptions, allowed_tools, cwd) y si el SDK carga o no los ajustes y el CLAUDE.md del proyecto.'
    },
    {
      titulo: 'Claude Code · Agent SDK quickstart',
      url: 'https://code.claude.com/docs/en/agent-sdk/quickstart',
      oficial: true,
      minutos: 15,
      busca: 'La instalación paso a paso, la versión de Python necesaria y cómo se pasa la clave por variable de entorno.'
    }
  ],
  glosario: [
    ['Agent SDK (Claude Agent SDK)', 'El motor de Claude Code (bucle, herramientas, contexto) ofrecido como librería de Python y TypeScript para tus propios agentes.'],
    ['Bucle del agente (agent loop)', 'Pensar, usar una herramienta, mirar el resultado y repetir hasta terminar.'],
    ['Contexto (context)', 'La memoria de trabajo del agente en un momento dado.'],
    ['Agentes gestionados (Managed Agents)', 'Opción en la que la plataforma aloja el agente por ti (se ve en 12.13).'],
    ['Permisos', 'Lo que el agente puede hacer sin preguntar y lo que se le prohíbe; de noche se deciden antes.'],
    ['Servidor MCP (MCP server)', 'Un enchufe que conecta al agente con otro programa o con datos.'],
    ['Tarea programada (scheduled task)', 'Aviso del sistema que lanza algo a una hora fija, sin que nadie lo pulse.'],
    ['Registro (log)', 'El diario de lo que hizo el agente: qué abrió, qué decidió y qué falló.'],
    ['Clave de API (API key)', 'La contraseña con la que tu programa gasta tu presupuesto; vive fuera del código.'],
    ['Token', 'Unidad en la que se mide y se cobra el texto que lee y escribe el modelo.']
  ],
  repaso: [
    ['¿Qué es el Agent SDK?', 'El motor de Claude Code como librería (Python y TypeScript) para tus propios agentes.'],
    ['¿Qué ahorra frente a la API sola?', 'El bucle del agente y sus herramientas: no lo programas tú.'],
    ['¿Qué tres preguntas deciden entre Claude Code, API y SDK?', '¿Hay alguien delante?, ¿los pasos son fijos o decide el agente?, ¿quién mantiene el servidor?'],
    ['¿Cuáles son los seis mandos de un agente?', 'Instrucciones, herramientas, permisos, carpeta de trabajo, subagentes y conectores.'],
    ['¿Dónde va la clave de API?', 'En una variable de entorno o gestor de secretos, nunca en el código.'],
    ['¿Qué necesita un proceso nocturno además del agente?', 'Registro de lo que hizo, control de coste y una persona que revise el resultado.']
  ],
  fuentes: [
    ['Claude Code · Agent SDK overview (por confirmar)', 'https://code.claude.com/docs/en/agent-sdk/overview'],
    ['Claude Code · Agent SDK quickstart (por confirmar)', 'https://code.claude.com/docs/en/agent-sdk/quickstart'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents']
  ]
};
