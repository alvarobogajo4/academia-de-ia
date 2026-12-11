// Tema 2.7 (módulo 13, id 13-07) · Anatomía de un proyecto: carpetas y archivos, y cómo leer un proyecto que no has escrito tú — FORMATO 10, tema nuevo (2026-12-11).
// Cuatro lecciones: la forma de un proyecto, un proyecto de Claude Code por dentro (caso de esta academia), leer un proyecto ajeno y mantener lo que construyes (con un agente).
// Analogía única: un edificio de oficinas donde cada puerta lleva un cartel conocido (README = la recepción; .env = la caja fuerte; .gitignore = la lista de lo que no entra).
// Usa lo explicado antes: navegador y servidor (2.1), CSV/JSON/YAML/Markdown (2.2), API y clave secreta (2.3), script, librería, paquete y SDK (2.4),
// repositorio, commit y .gitignore (2.5) y dónde se ejecuta cada cosa (2.6).
// Fuentes (documentación oficial). AVISO: este tema se redactó sin acceso a internet; las afirmaciones sobre Claude Code y GitHub siguen la documentación
// conocida y NO se han vuelto a comprobar el 2026-12-11. Pendiente de confirmar antes de publicar:
// - Claude Code · Memory (code.claude.com/docs/en/memory): CLAUDE.md se lee al empezar cada sesión; es texto con instrucciones del proyecto; el de la raíz del proyecto se comparte con el equipo.
// - Claude Code · Settings (code.claude.com/docs/en/settings): .claude/settings.json guarda los ajustes del proyecto (permisos allow / ask / deny, hooks);
//   .claude/settings.local.json es personal y no se comparte.
// - Claude Code · Subagents (code.claude.com/docs/en/sub-agents): un subagente es un archivo Markdown con cabecera YAML (name, description, tools, model)
//   en .claude/agents/ (proyecto) o en la carpeta personal del usuario; la description decide cuándo Claude delega en él; tiene su propio contexto.
// - GitHub Docs · About READMEs: el README explica qué hace el proyecto, por qué es útil, cómo empezar, dónde pedir ayuda y quién lo mantiene.
// - GitHub Docs · Ignoring files: .gitignore y por qué no afecta a lo que Git ya rastrea (ya usado en 2.5).
// Skills y hooks: se explican a nivel de idea (una skill = instrucciones que Claude carga cuando la tarea lo pide; un hook = orden que se ejecuta en un momento fijo).
// Su detalle técnico se verá en los módulos de Claude Code. La carpeta .claude/hooks/ es convención de esta academia, no norma de Claude Code.
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
window.LECCIONES_V5['13-07'] = {
  id: '13-07',
  modulo: '13',
  orden: 7,
  formato: 10,
  etiqueta: '2.7',
  revisado: '2026-12-10T23:30:00Z',
  titulo: 'Anatomía de un proyecto: carpetas y archivos, y cómo leer un proyecto que no has escrito tú',
  subtitulo: 'El mapa de una carpeta de trabajo, lo que guarda un proyecto con Claude Code, el orden para leer uno ajeno y lo mínimo para que otros puedan mantener el tuyo',
  minutos: 55,
  dominios: ['D4'],
  portada: {
    podras: [
      'Reconocer qué hace cada archivo y cada carpeta habituales de un proyecto, sin abrirlos todos.',
      'Dejar los secretos fuera de lo que compartes y una plantilla dentro, para que otros puedan arrancar.',
      'Leer un proyecto que no has escrito siguiendo un orden fijo y detectar señales de descuido.',
      'Pedir a Claude que te explique una carpeta o que la revise sin tocarla, y dejar tu propio proyecto listo para que otra persona lo mantenga.'
    ],
    porque: 'Casi nunca empiezas un trabajo desde una carpeta vacía: heredas la herramienta de un compañero, recibes el proyecto de un proveedor o vuelves a tu propio trabajo medio año después. Quien sabe orientarse en una carpeta ajena ahorra días, evita publicar contraseñas o datos de personas y puede asumir proyectos que otros temen tocar.',
    requisitos: [
      'Haber visto el tema 2.5 (repositorio, commit y la lista de lo que no se guarda) y el 2.3 (API y clave secreta).',
      'Saber abrir una carpeta y un archivo de texto en tu ordenador.'
    ],
    proyecto: 'Dejas escrita la plantilla de carpeta y el manual para mantener la herramienta que usará el Copiloto de People Analytics, y la lista de comprobación para revisar cualquier proyecto heredado antes de tocarlo.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Un proyecto es una carpeta con forma reconocible',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un edificio con carteles conocidos',
          texto: [
            'Un <strong>proyecto</strong> (<em>project</em>) es una carpeta que reúne todo lo necesario para que algo funcione: el código, las instrucciones, la lista de lo que necesita y las normas de uso. Parece un montón de archivos, pero casi todos los proyectos del mundo tienen la misma forma.',
            'Piensa en un edificio de oficinas: la recepción, la caja fuerte y el plano llevan siempre el mismo cartel. Quien conoce los carteles se orienta en un edificio que nunca ha pisado. Esa es la analogía de todo el tema.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'La recepción: el archivo README',
          texto: [
            'Lo primero que se mira es la <strong>portada</strong> del proyecto, que se llama <code>README.md</code> (en inglés, «léeme»). Cuenta qué hace, cómo se usa y quién lo mantiene. Termina en <code>.md</code> porque está escrita en Markdown (tema 2.2).',
            'A su lado suele estar el <code>.gitignore</code> del tema 2.5, la lista de lo que Git no debe guardar. En el edificio, la portada es la recepción que te dice dónde estás, y esa lista es el cartel de «esto no entra».'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un compañero te pasa una carpeta que no has visto nunca. ¿Qué abres primero?',
            o: [
              ['El script más grande, porque ahí está el trabajo de verdad', false, 'Sin contexto, un script grande es un laberinto: no sabes ni para qué sirve.'],
              ['La portada (README.md), que cuenta qué es y cómo se usa', true, 'Es la recepción del proyecto: te orienta en minutos y es lo que el autor escribió para ti.'],
              ['La carpeta de datos, para ver con qué trabaja', false, 'Puede contener datos de personas; no se abre sin saber qué es ni quién puede verlos.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La caja fuerte y su plantilla',
          texto: [
            'Un script de analítica necesita ajustes que no deben compartirse: la clave de una API (tema 2.3) o la dirección de una base de datos. Esos valores viven en un archivo llamado <strong>.env</strong> que solo existe en tu ordenador, y el <code>.gitignore</code> lo deja fuera del repositorio.',
            'Lo que sí se comparte es <strong>.env.example</strong>: la plantilla, con los mismos nombres de ajuste y valores falsos, como <code>CLAVE_API=pon-aqui-tu-clave</code>. Quien reciba el proyecto copia la plantilla, la renombra a <code>.env</code> y escribe sus propios valores.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'El árbol de una herramienta interna',
          intro: 'Cada línea es un archivo o una carpeta; la barra al final marca una carpeta. Al unir los trozos sale el árbol completo de una herramienta ficticia de análisis de absentismo.',
          partes: [
            ['absentismo/\n', 'La carpeta del proyecto', 'Todo lo que sigue vive dentro; su nombre dice de qué va.'],
            ['├── README.md\n', 'La portada', 'Qué hace, cómo se ejecuta y quién la mantiene.'],
            ['├── .gitignore\n', 'Lo que Git no guarda', 'Datos de personas, claves y archivos temporales.'],
            ['├── .env.example\n', 'La plantilla de ajustes', 'Los nombres de los ajustes, sin sus valores secretos.'],
            ['├── requirements.txt\n', 'La lista de paquetes', 'Los paquetes que necesita el script (tema 2.4).'],
            ['├── src/\n', 'El código', 'Los scripts: aquí vive la lógica del cálculo.'],
            ['├── tests/\n', 'Las pruebas', 'Comprobaciones que demuestran que el cálculo sigue dando lo mismo tras un cambio.'],
            ['└── docs/\n', 'La documentación', 'El manual para quien herede el proyecto y las decisiones que se tomaron.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esto es lo que se va a subir al repositorio de una herramienta de rotación. ¿Qué sobra?',
            lineas: ['README.md', 'src/rotacion.py', '.env', '.env.example'],
            fallo: 2,
            porque: 'El .env contiene los valores reales de las claves: subido, quedaría en el historial para siempre aunque se borre después.',
            arreglo: 'Añadir .env al .gitignore antes del primer commit y subir solo .env.example.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'La lista de lo que necesita el proyecto',
          texto: [
            'Un script usa paquetes que otras personas escribieron (tema 2.4). Para que cualquiera instale los mismos, el proyecto lleva una lista: cada paquete que necesita se llama <strong>dependencia</strong> (<em>dependency</em>). El nombre del archivo depende del lenguaje.',
            'Conviene fijar la versión: <code>pandas==2.2.0</code> significa «justo esta». Así lo que funciona hoy funciona en otro ordenador dentro de un año, aunque el paquete haya cambiado entretanto.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Lenguaje', 'Archivo', 'Qué contiene'],
            filas: [
              ['Python', 'requirements.txt', 'Una dependencia por línea, con su versión'],
              ['JavaScript', 'package.json', 'Dependencias y órdenes habituales del proyecto'],
              ['Cualquiera', 'Versión fijada', 'El mismo resultado en todos los ordenadores']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Carpetas con función fija',
          texto: [
            'Además de los archivos sueltos hay carpetas con un papel casi universal. El nombre de la del código cambia según el equipo (<code>src/</code> en muchos proyectos, <code>campus/</code> en esta academia); las demás se repiten casi siempre. En <code>docs/</code> vive el <strong>manual de mantenimiento</strong> (<em>maintenance guide</em>): el documento que explica cómo se ejecuta, se comprueba y se arregla la herramienta.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['src/ o campus/', 'El código: lo que se ejecuta o se publica.'],
              ['docs/', 'Manuales, decisiones y planes. Se escribe para personas.'],
              ['tests/', 'Pruebas que comprueban que nada se ha roto tras un cambio.'],
              ['Ajustes', 'Archivos como config.yaml (tema 2.2): ajustes que no son secretos.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'De la plantilla a tu ordenador',
          nodos: [
            ['Repositorio', 'Lleva .env.example'],
            ['Tu ordenador', 'Aquí nace el .env'],
            ['Script', 'Lee el .env al arrancar'],
            ['Servicio externo', 'Recibe la clave']
          ],
          pasos: [
            [0, 1, 'Clonas el repositorio: llega la plantilla, no las claves', 'El proyecto se comparte entero, pero los secretos nunca viajaron con él.'],
            [1, 2, 'Copias la plantilla a .env, pones tu clave y lanzas el script', 'Cada persona usa su propia clave: si una se pierde, solo se cambia esa.'],
            [2, 3, 'El script usa la clave para llamar a la API', 'La clave sale de tu ordenador solo hacia el servicio al que pertenece.'],
            [1, 0, 'Al hacer push, el .env no sube: el .gitignore lo excluye', 'La caja fuerte se queda en tu despacho aunque compartas el resto del edificio.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Una compañera nueva necesita arrancar tu herramienta. ¿Qué le entregas?',
            o: [
              ['Un zip de la carpeta tal como la tienes, con tu .env dentro', false, 'Le das tu clave personal: queda en su ordenador, en su correo y fuera de tu control.'],
              ['El repositorio con el .env dentro, pero privado', false, 'Privado limita quién lo ve, pero la clave seguiría en el historial para siempre.'],
              ['El repositorio con .env.example y el aviso de que pida su propia clave por el canal oficial', true, 'Recibe todo lo necesario para arrancar, menos tu secreto; cada persona usa el suyo.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Un proyecto de Claude Code por dentro: el caso de esta academia',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Dos piezas más para trabajar con Claude Code',
          texto: [
            'Un proyecto trabajado con Claude Code lleva dos piezas más, que Claude lee al abrir la carpeta. La primera es <strong>CLAUDE.md</strong>: la memoria del proyecto, un texto con lo que Claude debe saber siempre (qué es el proyecto y qué reglas sigues). Se lee al empezar cada sesión.',
            'La segunda es la carpeta oculta <strong>.claude/</strong>, donde viven los permisos (en un archivo llamado <strong>settings.json</strong>), los ayudantes y los automatismos. Todo es texto: se guarda en Git y se comparte con el equipo como el resto del proyecto.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'El árbol de esta academia',
          intro: 'Es el proyecto real en el que estás estudiando, sin ningún dato personal. Al unir los trozos sale el árbol completo de lo que hay en su raíz.',
          partes: [
            ['APP_IA/\n', 'La carpeta del proyecto', 'La academia entera: una web con lecciones.'],
            ['├── CLAUDE.md\n', 'La memoria', 'Objetivo del proyecto, forma de trabajo y reglas que siempre se aplican.'],
            ['├── .claude/\n', 'La caja de herramientas de Claude', 'Todo lo que configura cómo trabaja Claude en este proyecto.'],
            ['│   ├── settings.json\n', 'Los permisos', 'Qué puede hacer Claude solo, qué debe preguntar y qué tiene prohibido.'],
            ['│   ├── agents/\n', 'Los ayudantes', 'Un archivo por ayudante con una sola tarea, por ejemplo un redactor de temas (lección 4).'],
            ['│   ├── skills/\n', 'Las recetas', 'Instrucciones que Claude carga cuando la tarea lo pide, como crear una lección nueva.'],
            ['│   └── hooks/\n', 'Los automatismos', 'Scripts que se ejecutan solos en un momento fijo, como comprobar la sintaxis tras cada cambio.'],
            ['├── campus/\n', 'El código', 'La web de la academia: aquí se publica.'],
            ['└── docs/\n', 'La documentación', 'Planes, guías y fuentes del proyecto.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Dónde se guarda cada cosa?',
            cajas: ['CLAUDE.md', 'settings.json', 'agents/'],
            items: [
              ['Lo que Claude debe saber siempre sobre el proyecto, escrito en frases', 0, 'Es la memoria del proyecto: se lee al empezar cada sesión.'],
              ['Qué órdenes puede ejecutar Claude sin preguntar', 1, 'Los permisos viven en los ajustes del proyecto.'],
              ['Un ayudante con una sola tarea y sus instrucciones', 2, 'Cada ayudante es un archivo de texto en agents/.'],
              ['Una regla como «los datos siempre son ficticios»', 0, 'Una regla de trabajo es una instrucción que Claude debe recordar: va en la memoria.'],
              ['La prohibición de borrar carpetas enteras sin preguntar', 1, 'Prohibir una orden es un permiso: va en settings.json.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué escribir en la memoria',
          texto: [
            'La memoria es una nota para alguien muy capaz que llega sin contexto. Pon lo que no se deduce del código: para quién es el proyecto, qué reglas no se rompen, dónde está cada cosa y cómo se comprueba que algo funciona. Sé breve y concreto: «los datos siempre son ficticios» sirve; «trabaja bien» no.',
            'Nunca pongas claves ni datos de personas: el archivo se guarda en Git y lo lee cualquiera con acceso al proyecto.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Los permisos: tres cajones',
          texto: [
            'El archivo settings.json reparte las órdenes en tres cajones: lo que Claude hace <em>sin preguntar</em> (<code>allow</code>), lo que <em>pregunta antes</em> (<code>ask</code>) y lo que <em>nunca hace</em> (<code>deny</code>). Es el mismo reparto del tema 2.5 con Git, escrito en un archivo (formato JSON, tema 2.2).',
            'Esta academia permite leer el historial y revisar sintaxis, pide permiso para guardar versiones y prohíbe borrar de golpe y forzar subidas. Un cliente serio pedirá ver esa política por escrito.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Cajón', 'Significa', 'Ejemplo de esta academia'],
            filas: [
              ['allow', 'Sin preguntar', 'Comprobar la sintaxis de un archivo'],
              ['ask', 'Pregunta antes', 'Guardar una versión (commit)'],
              ['deny', 'Nunca', 'Forzar una subida (push --force)']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Un compañero configura así el proyecto de su equipo de RR. HH. Hay tres fallos.',
            lineas: [
              'CLAUDE.md: «Reglas: usar datos ficticios en los ejemplos. Comprobar el cálculo con tests/ antes de dar nada por bueno».',
              'CLAUDE.md: «La clave de la API es sk-1234… para que Claude la tenga a mano».',
              'settings.json: guardar versiones y subirlas al repositorio compartido, sin preguntar.',
              'settings.json: prohibido el borrado forzado de carpetas.',
              'El archivo .claude/settings.local.json personal se sube al repositorio del equipo.'
            ],
            fallos: [
              [1, 'La memoria se guarda en Git: una clave escrita ahí la ve todo el equipo y queda en el historial.', 'Poner la clave en .env (ignorado) y en CLAUDE.md solo decir dónde está la plantilla.'],
              [2, 'Guardar y compartir sin preguntar quita la última barrera: Claude puede subir lo que no debía.', 'Dejar libres las órdenes de lectura; guardar y subir piden confirmación.'],
              [4, 'El archivo local es personal por diseño: subirlo mezcla ajustes de una persona con los del equipo.', 'Añadirlo al .gitignore y compartir solo settings.json.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Recetas y automatismos',
          texto: [
            'Una <strong>skill</strong> (<em>skill</em>) es una receta: una carpeta con instrucciones que Claude carga solo cuando la tarea lo pide. En esta academia hay una que crea una lección nueva con la estructura correcta; en un proyecto de RR. HH. podría haber una que prepare un informe mensual de plantilla.',
            'Un <strong>hook</strong> (<em>hook</em>, «gancho») es un automatismo: una orden que se ejecuta sola en un momento fijo, aunque Claude no se acuerde. Se declara en settings.json y su script puede vivir en <code>.claude/hooks/</code>.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Un hook que vigila tras cada cambio',
          nodos: [
            ['Claude', 'Edita un archivo'],
            ['Hook', 'Comprueba la sintaxis'],
            ['Archivo .js', 'El código cambiado']
          ],
          pasos: [
            [0, 2, 'Claude escribe un cambio en un archivo de código', 'Es el momento que dispara el automatismo: «después de editar».'],
            [2, 1, 'El hook se ejecuta solo y revisa ese archivo', 'No depende de que Claude, ni tú, os acordéis de comprobarlo.'],
            [1, 0, 'Si hay un error, el aviso vuelve a Claude', 'El fallo se detecta en segundos y no llega a un compañero ni a un cliente.'],
            [0, 2, 'Claude corrige el archivo y el hook vuelve a comprobarlo', 'El ciclo se repite hasta que no hay errores.']
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: ajustes que se versionan',
          texto: [
            'En los equipos que trabajan con Claude Code, la memoria y los ajustes del proyecto se guardan en Git como cualquier otro archivo. Se revisan en una propuesta de cambio, se discuten y se corrigen. Lo personal (preferencias de cada uno) se queda en un archivo aparte que no se comparte.',
            'Esta academia hace lo mismo: sus reglas de trabajo, su política de permisos y su automatismo de comprobación están escritos y versionados. Cualquier persona puede leerlos para saber cómo se trabaja, no solo cómo se programa.'
          ],
          fuente: { nombre: 'Claude Code · Memory', url: 'https://code.claude.com/docs/en/memory', oficial: true },
          aprende: [
            'La memoria es documentación para Claude y para las personas: se mantiene como el código.',
            'Lo compartido va en el repositorio; lo personal, en archivos ignorados.',
            'Escribir las reglas hace el trabajo repetible: otro equipo puede reproducirlo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué pieza usarías en cada caso?',
            cajas: ['Memoria (CLAUDE.md)', 'Permiso (settings.json)', 'Receta (skill)', 'Automatismo (hook)'],
            items: [
              ['Que Claude sepa siempre que los datos de los ejemplos son ficticios', 0, 'Es una regla permanente que debe recordar cada sesión.'],
              ['Que Claude no pueda forzar nunca una subida al repositorio', 1, 'Prohibir una orden es un permiso.'],
              ['Un procedimiento paso a paso para preparar el informe mensual de plantilla', 2, 'Solo hace falta cuando se pide el informe: la receta se carga entonces.'],
              ['Comprobar la sintaxis tras cada cambio, aunque nadie lo pida', 3, 'Algo que debe ocurrir siempre, en un momento fijo, es un automatismo.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Leer un proyecto que no has escrito',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'No se lee todo: se lee en orden',
          texto: [
            'Heredas una carpeta con sesenta archivos y nadie que te la explique. El error típico es abrir archivos al azar. Un proyecto se lee como se visita un edificio: primero la recepción, luego el plano y por último las salas.',
            'El orden tiene cuatro pasos y cada uno responde a una pregunta: ¿para qué sirve?, ¿qué necesita?, ¿por dónde arranca? y ¿con qué ajustes funciona? Con eso entiendes el 80 % antes de leer una línea de código.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'El punto de entrada y los ajustes',
          texto: [
            'El <strong>punto de entrada</strong> (<em>entry point</em>) es el archivo por donde arranca todo: <code>main.py</code>, <code>app.py</code> o <code>index.js</code> suelen ser sus nombres. El README o la lista de paquetes suelen indicar cuál es.',
            'La <strong>configuración</strong> (<em>configuration</em>) son los ajustes con los que funciona: un archivo <code>config.yaml</code> (tema 2.2), el <code>.env.example</code> o variables dentro del código. Léela al final: ya sabes qué hace cada ajuste.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El orden de lectura',
          nodos: [
            ['README', '¿Para qué sirve?'],
            ['Lista de paquetes', '¿Qué necesita?'],
            ['Punto de entrada', '¿Por dónde arranca?'],
            ['Configuración', '¿Con qué ajustes?']
          ],
          pasos: [
            [0, 1, 'Lees la portada y pasas a lo que necesita', 'Saber el propósito te dice qué esperar de la lista de paquetes: si es un informe, verás pandas; si es una web, un servidor.'],
            [1, 2, 'Con los paquetes a la vista, buscas el archivo de arranque', 'Los paquetes son pistas: cada uno anuncia una parte del trabajo (leer Excel, llamar a una API, dibujar gráficos).'],
            [2, 3, 'Desde el arranque, ves qué ajustes lee', 'El código te dice qué ajustes existen; la plantilla de ajustes, cuáles te faltan para ejecutarlo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para entender un proyecto heredado.',
            pasos: [
              ['Leer el README: qué hace y cómo se usa', 'Primero el propósito; lo demás se interpreta con él.'],
              ['Leer la lista de paquetes y buscar qué hace cada uno', 'Te dice qué partes tiene el trabajo antes de abrir código.'],
              ['Localizar el punto de entrada y leerlo por encima', 'Ves el recorrido principal sin perderte en los detalles.'],
              ['Revisar la configuración y la plantilla .env.example', 'Ahora entiendes cada ajuste y sabes qué te falta para ejecutarlo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Señales de cuidado y de descuido',
          texto: [
            'Mientras lees, fíjate en lo que falta. Un proyecto cuidado no es perfecto, pero deja rastro de que alguien pensó en quien vendría después. Estas señales no son una sentencia: son motivos para preguntar o para ir más despacio.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Señal', 'Qué indica', 'Qué haces'],
            filas: [
              ['No hay README', 'Nadie explicó el proyecto', 'Preguntar al autor; documentar lo que descubras'],
              ['Claves escritas en el código', 'Secretos expuestos y en el historial', 'No ejecutar; avisar para cambiar la clave'],
              ['No hay licencia', 'No consta si puedes reutilizarlo', 'Pedir permiso antes de usarlo fuera'],
              ['Sin .gitignore y con datos dentro', 'Posibles datos de personas en el historial', 'Avisar a protección de datos']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un proveedor te entrega una herramienta para calcular horas extra. Tú decides si la aceptas.',
            datos: [
              ['README', 'Una línea: «Herramienta de horas»'],
              ['Código', 'En config.py: CLAVE_API = «abc123-ficticia»'],
              ['Carpeta datos/', 'Un CSV con nombres y salarios (parecen reales)'],
              ['Licencia', 'No consta']
            ],
            o: [
              ['Ejecutarla con tus datos de plantilla para ver si funciona', false, 'Ejecutar código sin revisar con datos de personas es el riesgo que se quiere evitar.'],
              ['No ejecutar nada, avisar a TI y a protección de datos y pedir al proveedor una versión limpia, con licencia y sin claves', true, 'Hay señales de descuido y posibles datos reales: se para, se avisa y se exige una entrega correcta.'],
              ['Borrar el CSV y la clave y seguir adelante', false, 'Borrar no limpia el historial ni resuelve de dónde salieron esos datos ni de quién es la clave.']
            ],
            experto: 'Las señales se suman: secretos en código, datos que parecen reales, sin licencia y sin documentación. Antes de ejecutar, se avisa y se pide una entrega limpia.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir a Claude que te explique un proyecto',
          donde: 'chat',
          situacion: 'Has heredado una carpeta y aún no la has abierto. Pegas el árbol de carpetas y el README y pides una explicación para principiante. No pegas claves ni datos de personas; si el árbol incluye un .env o datos, no los abres.',
          piezas: [
            [
              'Eres un mentor de tecnología para una persona que empieza de cero y trabaja en RR. HH. Voy a pegarte el árbol de carpetas y el README de un proyecto que no he escrito. Quiero entenderlo, no modificarlo.',
              'Fija el nivel y el objetivo: explicar, no tocar.',
              'Recibes una explicación para un programador, llena de términos que no conoces.'
            ],
            [
              'Explícalo en este orden: 1) para qué sirve, en dos frases; 2) qué hace cada carpeta y cada archivo importante, una línea cada uno; 3) por dónde empezaría a leer el código y por qué; 4) qué archivos no debería abrir ni compartir (claves, datos).',
              'Reproduce el orden de lectura y añade la pregunta de seguridad.',
              'Una descripción general que no te dice por dónde empezar.'
            ],
            [
              'FORMATO: lenguaje sencillo; cada término técnico, la primera vez, con su nombre en inglés entre paréntesis y una frase que lo explique. Máximo 300 palabras.',
              'Aprendes los términos mientras lo lees y la respuesta cabe en una pantalla.',
              'Un texto largo, con jerga sin explicar.'
            ],
            [
              'LÍMITES: usa solo lo que se deduce del árbol y del README. Si algo no se puede saber, escribe «no consta: hay que mirarlo». Marca como [HIPÓTESIS] cualquier suposición sobre qué hace un archivo por su nombre.',
              'Separa lo que se ve de lo que se supone: el riesgo principal de este tipo de petición.',
              'Claude rellena huecos con suposiciones que parecen hechos.'
            ],
            [
              'ÁRBOL: [pega aquí el árbol, sin claves ni datos]\nREADME: [pega aquí el README]',
              'Claude solo puede explicar lo que ve.',
              'Preguntas «¿qué hace este proyecto?» sin darle nada y recibes una invención.'
            ]
          ],
          descartado: [
            ['«Explícame este proyecto» y pegar solo el nombre de la carpeta', 'Sin árbol ni README, Claude inventa una explicación plausible que tú tomas por cierta.'],
            ['Pegar los archivos de datos y el .env «para que lo entienda mejor»', 'Datos de personas y claves no se pegan en un chat; el árbol basta para orientarse.']
          ],
          verifica: [
            'Cada archivo que menciona existe en el árbol que pegaste.',
            'Lo que no sabe está marcado como «no consta» o [HIPÓTESIS].',
            'Abres tú el punto de entrada y compruebas que es lo que dijo.',
            'No ha repetido ninguna clave ni dato personal.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora este mensaje para que Claude te ayude a entender un proyecto heredado.',
            original: 'Explícame este proyecto.',
            modelo: 'Eres un mentor de tecnología para alguien que empieza de cero y trabaja en RR. HH. Te pego el árbol de carpetas y el README de un proyecto que no he escrito. Explícame para qué sirve, qué hace cada carpeta y por dónde empezar a leer, en lenguaje sencillo y con cada término técnico explicado la primera vez. Usa solo lo que ves; si no consta, dilo y marca tus suposiciones como [HIPÓTESIS]. Máximo 300 palabras. [árbol y README]',
            mira: [
              'Quién eres tú y qué nivel tienes.',
              'Le das el árbol y el README, no solo la petición.',
              'Un orden y una longitud para la respuesta.',
              'Un límite: lo que no consta se dice y las suposiciones se marcan.'
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el README es el contrato',
          texto: [
            'La documentación de GitHub describe el README como el lugar donde explicar qué hace el proyecto, por qué es útil, cómo empezar, dónde pedir ayuda y quién lo mantiene. Un equipo serio lo trata como un contrato con quien llegue después: si el README miente o falta, el proyecto no es de fiar.',
            'Por eso, al revisar un proyecto ajeno, se contrasta lo que dice el README con lo que hace el código. Si no coinciden, esa diferencia es el primer hallazgo de tu informe.'
          ],
          fuente: {
            nombre: 'GitHub Docs · About READMEs',
            url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
            oficial: true
          },
          aprende: [
            'Un buen README responde qué es, cómo se usa, dónde pedir ayuda y quién responde.',
            'Contrastar README y código es la comprobación más barata de fiabilidad.',
            'Lo que falta en el README es trabajo para quien herede: en una oferta, es coste.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un colega resume así un proyecto heredado tras leerlo. ¿Qué paso del orden de lectura se saltó?',
            lineas: [
              'Leí el README: es una herramienta de rotación.',
              'Salté la lista de paquetes: «ya lo veremos al ejecutar».',
              'Abrí main.py, que es el punto de entrada.',
              'Revisé config.yaml y .env.example.'
            ],
            fallo: 1,
            porque: 'La lista de paquetes anuncia qué partes tiene el proyecto (leer Excel, llamar a una API) y qué hay que instalar antes de ejecutar.',
            arreglo: 'Leerla justo después del README: cada paquete es una pista de qué hace el código.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Mantener lo que construyes, con y sin agente',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tú dentro de seis meses es otra persona',
          texto: [
            'Dentro de seis meses no recordarás por qué elegiste un filtro ni dónde está la exportación. Para que cualquiera pueda tocar tu proyecto (tú incluido) basta un mínimo: cinco respuestas por escrito, en el README o en el manual de mantenimiento.',
            'No es documentar todo: es documentar lo que sabes hoy y mañana habrás olvidado.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['¿Qué hace?', 'Dos frases, para quien no lo conoce.'],
              ['¿Cómo se ejecuta?', 'La orden exacta y los ajustes que necesita (.env.example).'],
              ['¿De dónde salen los datos?', 'Qué exportación y dónde se guarda, sin incluirla.'],
              ['¿Qué puede romperse?', 'Y cómo se comprueba (tests/).'],
              ['¿Quién responde?', 'Un nombre o equipo, no «ya se sabe».']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Un manual de mantenimiento mínimo',
          intro: 'Escrito en Markdown (tema 2.2), con datos ficticios. Al unir los trozos sale el documento completo de una herramienta de rotación.',
          partes: [
            ['# Herramienta de rotación (ejemplo ficticio)\n', 'El título', 'Dice de qué proyecto se trata y que es un ejemplo.'],
            ['\n## Cómo se ejecuta\n`python src/informe.py` con el archivo .env relleno a partir de .env.example.\n', 'La ejecución', 'La orden exacta y de dónde salen los ajustes, para no adivinar.'],
            ['\n## De dónde salen los datos\nExportación mensual del sistema de RR. HH., guardada fuera del repositorio.\n', 'Los datos', 'Origen y ubicación, nunca el contenido.'],
            ['\n## Qué puede romperse\nSi cambian las columnas de la exportación, falla el cálculo. Se comprueba ejecutando tests/.\n', 'Los riesgos', 'Lo más probable que falle y cómo detectarlo.'],
            ['\n## Quién responde\n[responsable], [equipo]\n', 'La responsabilidad', 'A quién preguntar: una persona o un equipo, con su relevo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el manual de mantenimiento de un compañero. ¿Qué línea no debería estar?',
            lineas: [
              'Cómo se ejecuta: python src/informe.py',
              'Datos: la exportación de la plantilla está en datos/plantilla_real.csv, dentro del repositorio',
              'Qué puede romperse: un cambio de columnas en la exportación',
              'Quién responde: equipo de People Analytics'
            ],
            fallo: 1,
            porque: 'Los datos de personas no se guardan en el repositorio, y el manual solo debe decir dónde están, no incluirlos.',
            arreglo: 'Mover la exportación fuera del repositorio, añadir datos/ al .gitignore y apuntar en el manual su ubicación.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Un <strong>subagente</strong> (<em>subagent</em>) es un ayudante de Claude Code con una sola tarea, sus propias instrucciones y su propio espacio de trabajo. Vive en un archivo de texto: <code>.claude/agents/nombre.md</code>. Su cabecera, en YAML (tema 2.2), lleva <code>name</code>, <code>description</code>, <code>tools</code> (qué herramientas puede usar) y <code>model</code> (qué modelo lo ejecuta).',
            'El campo <code>description</code> es el más importante: Claude lo lee para decidir cuándo pasarle una tarea. Compensa crear uno cuando la tarea se repite, cuando conviene aislarla del resto de la conversación o cuando un modelo más barato basta. Cuesta mantenerlo y revisar su trabajo, y para una tarea suelta basta el chat.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Un subagente por dentro',
          intro: 'El archivo de un ayudante que revisa proyectos heredados, sin escribir nada. Al unir los trozos sale el archivo completo; lo de entre las rayas es la cabecera.',
          partes: [
            ['---\n', 'Inicio de la cabecera', 'Las tres rayas abren la parte que lee Claude Code para registrar el ayudante.'],
            ['name: revisor-proyecto\n', 'El nombre', 'Cómo se le llama; en minúsculas y con guiones.'],
            ['description: Revisa un proyecto heredado y lista riesgos sin cambiar nada. Úsalo cuando se pida auditar o evaluar una carpeta ajena.\n', 'La descripción', 'Claude la lee para decidir cuándo llamarlo: debe decir qué hace y cuándo usarlo.'],
            ['tools: Read, Grep, Glob\n', 'Las herramientas', 'Solo leer y buscar: no puede escribir ni ejecutar nada.'],
            ['model: haiku\n', 'El modelo', 'Un modelo más ligero y barato, suficiente para una revisión por listas.'],
            ['---\n', 'Fin de la cabecera', 'Lo que sigue ya no es cabecera.'],
            ['Eres un auditor técnico. Lee la carpeta, nunca modifiques nada y devuelve una tabla de hallazgos con archivo, gravedad y qué falta.', 'Las instrucciones', 'El prompt del ayudante, escrito una vez y reutilizable cada vez que se llame.']
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: ayudantes en el repositorio',
          texto: [
            'Según la documentación de Claude Code, los subagentes del proyecto se guardan en <code>.claude/agents/</code> y viajan con el repositorio; los personales, en la carpeta de usuario. Así un equipo comparte los mismos ayudantes, y los cambios se revisan como cualquier código.',
            'Esta academia tiene uno que redacta temas siguiendo una guía. La regla del equipo: cada ayudante tiene una tarea, herramientas mínimas y una descripción clara; si hace de todo, no se sabe cuándo usarlo.'
          ],
          fuente: { nombre: 'Claude Code · Subagents', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true },
          aprende: [
            'Un subagente es un archivo: se puede leer, versionar y mejorar.',
            'Darle solo las herramientas que necesita limita el daño si se equivoca.',
            'La descripción decide cuándo se usa: se escribe con el mismo cuidado que un título de búsqueda.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu equipo recibe cada mes la exportación de bajas y siempre hay que revisar lo mismo: columnas esperadas, fechas imposibles y duplicados. ¿Qué haces?',
            datos: [
              ['Frecuencia', 'Una vez al mes'],
              ['Tarea', 'Revisar columnas, fechas y duplicados'],
              ['Riesgo', 'Los datos reales no deben salir del entorno aprobado'],
              ['Hoy', 'Lo hace a mano una persona en media hora']
            ],
            o: [
              ['Crear un subagente de solo lectura con instrucciones fijas, probarlo con datos ficticios y revisar su informe cada mes', true, 'La tarea es repetida y acotada: encaja. Con permisos de solo lectura, el riesgo es pequeño.'],
              ['Pegar la exportación real en un chat público cada mes', false, 'Los datos de personas no salen del entorno aprobado; además, no deja ningún procedimiento reutilizable.'],
              ['Crear un subagente que además corrija la exportación y la suba al sistema', false, 'Tocar y subir datos sin revisión humana multiplica el riesgo; la tarea era solo revisar.']
            ],
            experto: 'Compensa por la repetición y el aislamiento. Se limita con solo lectura y se prueba con ficticios; la revisión humana sigue.'
          }
        },
        {
          tipo: 'oficina',
          titulo: 'La mini oficina: cómo se reparten el trabajo un agente y sus subagentes',
          encargo: 'Encargo',
          jefe: { nombre: 'la jefa del equipo', hace: 'reparte, revisa y entrega' },
          equipo: [['Revisor', 'revisa la exportación'], ['Analista', 'calcula las bajas'], ['Redactor', 'escribe el borrador']],
          carpeta: ['informes/', 'borradores/', 'entregable.md'],
          pasos: [
            ['encargo', 'Le das el encargo al agente principal', 'Le pides a Claude Code el informe mensual de bajas, con datos ficticios. Hace de jefa de equipo: en los vídeos lo verás llamado «agente orquestador», el que coordina. Como a una persona, le dices el objetivo, el contexto y qué significa «hecho».'],
            ['reparte', 'La jefa reparte notas', 'No lo hace todo ella: divide el trabajo y entrega a cada subagente una nota con su parte. Cada nota debe bastar por sí sola, porque el subagente no ha oído tu conversación.'],
            ['trabajan', 'Cada uno trabaja en su mesa', 'Cada subagente trabaja en su propio espacio, con sus instrucciones y sus herramientas. Lo que lee uno no llena la memoria de la jefa: por eso no se mezclan las tareas y se ahorra trabajo.'],
            ['informes', 'Vuelve solo un informe corto', 'Al terminar, cada subagente devuelve un resumen. La jefa no ve todo lo que hicieron, solo el informe: por eso, en la nota, se le dice qué debe incluir.'],
            ['entrega', 'Revisar, entregar y ordenar', 'La jefa une los informes y guarda el resultado en la carpeta acordada: borradores a un lado, entregable a otro. Tú revisas al final: la responsabilidad sigue siendo tuya.']
          ]
        },
        {
          tipo: 'video',
          youtube: 'TCq7eZ9Lhc8',
          desde: 9225,
          titulo: 'Claude Code: Curso completo desde cero en 3 horas (2026)',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 2:33:45: Brais Moure crea subagentes en pantalla real y muestra cómo los coordina un agente orquestador. Fíjate en que cada subagente trabaja aparte y devuelve solo un resumen. Es un curso de 3 horas: quédate con ese tramo de unos 12 minutos.'
        },
        {
          tipo: 'prompt',
          titulo: 'Crear la estructura mínima de una herramienta interna',
          donde: 'agente',
          situacion: 'Vas a empezar una herramienta interna de RR. HH. y quieres que nazca con lo mínimo para ser mantenida por otra persona. Se lo pides a Claude Code en una carpeta nueva y vacía. Todo es ficticio: ningún dato real.',
          piezas: [
            [
              'Actúa como un desarrollador cuidadoso que prepara una herramienta interna de RR. HH. para que otra persona pueda mantenerla. En esta carpeta nueva crea solo la estructura mínima. Antes de crear nada, enséñame el árbol que vas a crear y espera mi visto bueno.',
              'Fija el rol y fuerza un plan que aprobar antes de tocar archivos.',
              'El agente crea veinte archivos con supuestos suyos.'
            ],
            [
              'ARCHIVOS: README.md (qué hace, cómo se ejecuta, de dónde salen los datos sin incluirlos y quién la mantiene, con [responsable] de marcador); .gitignore (datos: *.csv, *.xlsx, datos/; claves: .env, *.key; temporales de Python); .env.example (por ejemplo CLAVE_API=pon-aqui-tu-clave); requirements.txt con un comentario; y las carpetas src/ (con un script de ejemplo de cinco líneas), tests/ y docs/.',
              'Lista exacta de lo que debe existir y qué lleva cada archivo.',
              'Sin esta lista, el agente decide qué es «mínimo» y puede olvidar el .gitignore.'
            ],
            [
              'MANUAL: en docs/mantenimiento.md escribe un manual con cinco apartados: cómo se ejecuta, de dónde salen los datos, qué hace cada carpeta, qué puede romperse y cómo se comprueba, y quién responde. Lo que no puedas saber, déjalo como [ejemplo] para que yo lo rellene.',
              'El manual nace con el proyecto; los huecos honestos se rellenan con tu conocimiento.',
              'Un manual lleno de datos inventados que parecen reales.'
            ],
            [
              'LÍMITES: datos solo ficticios; no incluyas ninguna clave ni dato real; no instales nada; no hagas git init, commit ni push; no toques nada fuera de esta carpeta.',
              'Cierra las acciones que no has pedido: guardar versiones o compartir son decisiones tuyas.',
              'El agente sube el proyecto a un sitio público «para dejarlo listo».'
            ],
            [
              'AL TERMINAR: muestra el árbol final y la lista de lo que has dejado como [ejemplo].',
              'Te dice qué te toca hacer a ti; no quedan huecos escondidos.',
              'Das por terminado un proyecto que tiene marcadores sin rellenar.'
            ]
          ],
          descartado: [
            ['«Crea un proyecto para analizar bajas»', 'Sin lista de archivos ni límites, el agente decide qué es importante y puede olvidar lo que protege tus datos.'],
            ['Pegarle una exportación real «para que el ejemplo sea más realista»', 'Los datos de personas no se usan para montar una estructura; basta con ficticios.']
          ],
          verifica: [
            'El árbol creado coincide con el que aprobaste.',
            'El .gitignore excluye datos y claves, y .env.example no tiene ningún valor real.',
            'Lo que quedó como [ejemplo] está listado y nada parece un dato verdadero.',
            'No hay commit, ni remoto, ni paquetes instalados.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta petición a un agente para documentar un proyecto.',
            original: 'Documenta este proyecto.',
            modelo: 'Actúa como un desarrollador que deja un proyecto listo para que otra persona lo mantenga. Lee la carpeta sin modificar código ni ejecutar nada. Después crea o completa README.md y docs/mantenimiento.md con: qué hace, cómo se ejecuta, de dónde salen los datos (sin incluirlos), qué puede romperse y quién responde. Si no puedes saber algo, escribe [ejemplo] en vez de inventarlo. No incluyas claves ni datos de personas. Muéstrame el plan antes de escribir.',
            mira: [
              'Un rol y un objetivo claros: dejarlo mantenible.',
              'Qué debe hacer y qué no: leer sin ejecutar.',
              'Qué apartados se esperan, para no recibir un texto vago.',
              'Un límite contra la invención y contra las claves.'
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Auditar un proyecto heredado sin cambiar nada',
          donde: 'agente',
          situacion: 'Te entregan una carpeta heredada con su historial de Git. Antes de tocar nada pides a Claude Code una auditoría de solo lectura: secretos, dependencias y documentación. No tiene permiso para escribir ni ejecutar.',
          piezas: [
            [
              'Actúa como un auditor técnico. Esta carpeta es un proyecto heredado de otra persona. Tu trabajo es SOLO LEER: no modifiques, borres ni crees ningún archivo, no ejecutes el código, no instales nada y no hagas commit.',
              'Convierte al agente en un revisor de solo lectura: ningún cambio sin tu orden.',
              'El agente «arregla» cosas por el camino y mezcla tu auditoría con cambios que nadie revisó.'
            ],
            [
              'REVISA: 1) secretos: claves, contraseñas, tokens y direcciones de conexión escritos en archivos que Git rastree, y mira también el historial con git log; 2) datos: archivos con datos de personas (CSV, Excel); 3) dependencias: si hay lista de paquetes, si tienen versión fijada y si hay paquetes que no se usan; 4) documentación: README, instrucciones de ejecución, manual de mantenimiento y licencia; 5) mantenimiento: fecha del último cambio, pruebas y responsable.',
              'Cinco comprobaciones concretas en lugar de «revisa todo».',
              'Una respuesta general que no cubre el historial ni las dependencias.'
            ],
            [
              'FORMATO: una tabla con las columnas Hallazgo, Dónde (archivo y línea), Gravedad (alta, media o baja) y Qué haría falta, ordenada de más a menos grave y con la cita literal. NUNCA copies el valor de una clave: escribe «clave encontrada en archivo:línea».',
              'La tabla se prioriza de un vistazo; no repetir la clave evita propagarla.',
              'Un informe largo que contiene las claves que querías proteger.'
            ],
            [
              'LÍMITES: no inventes nada. Lo que no hayas podido comprobar va en una lista aparte llamada «No comprobado». No des por seguro lo que solo supones.',
              'Separa lo verificado de lo supuesto: la base de una auditoría.',
              'Un informe seguro basado en cosas que nunca miró.'
            ],
            [
              'Termina con las tres acciones prioritarias, sin ejecutarlas, y pregúntame qué quiero que hagas primero.',
              'Dejas la decisión en tus manos y el orden lo pones tú.',
              'El agente empieza a «arreglar» lo que él considera urgente.'
            ]
          ],
          descartado: [
            ['«Revisa el proyecto y arregla lo que veas»', 'Mezcla auditar con modificar: pierdes la foto de cómo estaba el proyecto antes de tocarlo.'],
            ['Ejecutar el código para ver si funciona', 'Ejecutar código heredado sin revisarlo, con datos reales, es justo el riesgo que se quiere medir.']
          ],
          verifica: [
            'La carpeta no ha cambiado: git status no muestra modificaciones.',
            'Cada hallazgo señala un archivo y una línea que puedes abrir tú.',
            'Comprueba tú el hallazgo más grave antes de actuar.',
            'Ninguna clave aparece escrita en el informe.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esto es el cierre de un proyecto interno que un compañero entrega a otro equipo. Hay tres fallos.',
            lineas: [
              'El README explica qué hace la herramienta y cómo se ejecuta.',
              'El manual de mantenimiento dice «preguntad a Marta», sin más.',
              'El .env con las claves reales va en el zip de entrega «para que arranque a la primera».',
              'Las dependencias se listan sin versión: «lo más reciente de cada una».',
              'Hay una carpeta tests/ con las comprobaciones del cálculo.'
            ],
            fallos: [
              [1, 'Una persona no es un plan: si no está, nadie sabe cómo se mantiene.', 'Escribir en el manual cómo se ejecuta, se comprueba y se arregla, con un equipo y un relevo.'],
              [2, 'Entregar el .env pasa las claves reales por canales sin control y se queda en el historial.', 'Entregar .env.example; cada equipo pide sus propias claves por el canal oficial.'],
              [3, 'Sin versiones, lo que funciona hoy puede romperse cuando un paquete cambie.', 'Fijar la versión de cada dependencia (por ejemplo pandas==2.2.0).']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Para qué sirve cada archivo?',
      cajas: ['Explica el proyecto', 'Deja fuera lo sensible', 'Lista lo que hay que instalar'],
      items: [
        ['README.md', 0, 'Es la portada: qué hace, cómo se usa y quién lo mantiene.'],
        ['.gitignore', 1, 'Indica a Git qué no debe guardar: datos, claves y temporales.'],
        ['requirements.txt', 2, 'Lista las dependencias de un proyecto de Python.'],
        ['package.json', 2, 'Hace lo mismo en JavaScript: dependencias y órdenes del proyecto.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un proyecto lleva .env.example. ¿Qué es?',
      o: [
        ['La plantilla de los ajustes: los mismos nombres que el .env, con valores falsos, para que cada persona ponga los suyos', true, 'Se comparte porque no contiene ningún secreto y dice qué ajustes hacen falta.'],
        ['Una copia de seguridad del .env con las claves reales', false, 'Si tuviera las claves reales, subirla al repositorio sería el error que la plantilla evita.'],
        ['El archivo que Git ignora siempre', false, 'Lo que Git ignora es el .env, por el .gitignore; la plantilla sí se sube.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Heredas un proyecto. Ordena los pasos de lectura.',
      pasos: [
        ['README: para qué sirve', 'El propósito da sentido a todo lo demás.'],
        ['Lista de paquetes: qué necesita', 'Cada paquete anuncia una parte del trabajo.'],
        ['Punto de entrada: por dónde arranca', 'El recorrido principal del código.'],
        ['Configuración: con qué ajustes funciona', 'Ya entiendes qué hace cada ajuste.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'RR. HH. · Estás leyendo un proyecto heredado. ¿Qué línea es una señal de alarma?',
      lineas: [
        'README.md: «Calcula la rotación mensual a partir de una exportación»',
        'requirements.txt: pandas==2.2.0',
        'src/main.py: arranque del cálculo',
        'src/config.py: CLAVE_API = «abc123-ficticia»'
      ],
      fallo: 3,
      porque: 'Una clave escrita en el código se sube con el proyecto y queda en el historial, visible para cualquiera con acceso.',
      arreglo: 'Quitar la clave del código, guardarla en .env (ignorado), cambiarla por seguridad y dejar un .env.example.'
    },
    {
      tipo: 'elegir',
      p: '¿Qué papel tiene el campo description en la cabecera de un subagente?',
      o: [
        ['Es un comentario para las personas que no afecta a Claude', false, 'Claude lo lee: es lo que usa para decidir cuándo delegar.'],
        ['Fija el modelo que ejecuta el ayudante', false, 'El modelo se indica en otro campo (model).'],
        ['Claude lo lee para decidir cuándo pasarle una tarea al ayudante', true, 'Por eso debe decir qué hace y cuándo usarlo, con claridad.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'Finanzas · Heredas un modelo de valoración. El README no existe, hay una carpeta datos/ con precios de un proveedor de pago y en el código una clave de API.',
      datos: [
        ['README', 'No existe'],
        ['Datos', 'Precios de un proveedor con licencia propia, dentro del repositorio'],
        ['Código', 'Una clave de API escrita en el script'],
        ['Plazo', 'Te piden resultados en una semana']
      ],
      o: [
        ['Ejecutarlo ya para cumplir el plazo y ordenar después', false, 'Ejecutarlo usa una clave ajena y datos con licencia sin saber si está permitido.'],
        ['Auditarlo en solo lectura, avisar de la clave y de los datos con licencia, y documentar lo que descubras antes de ejecutar', true, 'Primero se entiende y se asegura; el plazo se negocia con lo que encuentres.'],
        ['Borrar la clave y los datos del repositorio y seguir', false, 'Borrar no limpia el historial y no resuelve de quién eran ni qué licencia permitía.']
      ],
      experto: 'Hay tres alertas: sin README, secretos en el código y datos con licencia. Se audita sin tocar, se avisa y se documenta; ejecutar es el último paso.'
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Configuración de Claude Code en un proyecto de RR. HH. Hay tres fallos.',
      lineas: [
        'CLAUDE.md: «Los datos de los ejemplos son siempre ficticios».',
        'CLAUDE.md: «Contraseña de la base de datos: [valor real]».',
        'settings.json: pedir confirmación antes de guardar versiones y de subirlas.',
        'settings.json: permitir sin preguntar cualquier orden de borrado.',
        '.claude/settings.local.json con los ajustes personales, fuera del repositorio.'
      ],
      fallos: [
        [1, 'La memoria se versiona y la leen todas las personas con acceso: una contraseña ahí queda en el historial.', 'Guardarla fuera del repositorio (.env) y decir en CLAUDE.md dónde está la plantilla.'],
        [3, 'Permitir borrar sin preguntar deja el proyecto a una orden equivocada de perder trabajo.', 'Prohibir el borrado forzado y pedir confirmación para el resto.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'En esta academia, tras cada cambio en un archivo de código se comprueba la sintaxis sin que nadie lo pida. ¿Qué pieza lo hace?',
      o: [
        ['Una skill, que Claude carga cuando se le pide', false, 'Una skill se carga cuando la tarea lo pide; esta comprobación ocurre siempre.'],
        ['La memoria, porque es una regla del proyecto', false, 'La memoria pide algo a Claude, pero no garantiza que ocurra: lo recuerda o no.'],
        ['Un hook, que se ejecuta solo en un momento fijo', true, 'Un automatismo se dispara en un momento fijo (después de editar) aunque nadie se acuerde.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este mensaje para entender un proyecto heredado.',
      original: 'Mira esta carpeta y dime qué es.',
      modelo: 'Eres un mentor de tecnología para alguien que empieza de cero y trabaja en RR. HH. Te pego el árbol de carpetas y el README de un proyecto que no he escrito. Explícame para qué sirve, qué hace cada carpeta y por dónde empezar a leer, en lenguaje sencillo y con cada término técnico explicado la primera vez. Usa solo lo que ves; si algo no consta, dilo y marca tus suposiciones como [HIPÓTESIS]. [árbol y README]',
      mira: [
        'Quién eres y qué nivel tienes.',
        'Le das el árbol y el README, no solo la orden.',
        'Un formato y un orden para la respuesta.',
        'Un límite: lo que no consta se dice.'
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué pieza de Claude Code usarías?',
      cajas: ['Memoria (CLAUDE.md)', 'Permiso (settings.json)', 'Receta (skill)', 'Automatismo (hook)'],
      items: [
        ['Recordar siempre que no se escriben nombres reales de personas', 0, 'Es una regla permanente que se lee al empezar cada sesión.'],
        ['Impedir que Claude fuerce una subida al repositorio', 1, 'Prohibir una orden es un permiso.'],
        ['Pasos para montar un informe mensual cuando lo pida alguien', 2, 'Se carga solo cuando la tarea lo pide.'],
        ['Ejecutar una comprobación después de cada edición', 3, 'Un automatismo ocurre solo y en un momento fijo.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Cada mes revisas la exportación de bajas: columnas, fechas imposibles y duplicados. Piensas crear un subagente.',
      datos: [
        ['Frecuencia', 'Mensual'],
        ['Tarea', 'Revisión fija con una lista de comprobaciones'],
        ['Datos', 'Reales, solo en el entorno aprobado'],
        ['Decisión', 'Si compensa crear un subagente']
      ],
      o: [
        ['Sí: tarea repetida y acotada; crearlo de solo lectura, probarlo con datos ficticios y revisar su informe', true, 'Cumple los motivos de crear uno (repetición y tarea acotada) y limita el riesgo con permisos mínimos.'],
        ['No hace falta: una tarea mensual nunca compensa', false, 'La repetición es el primer motivo: 12 veces al año compensa el esfuerzo de escribirlo.'],
        ['Sí, y que además corrija y suba la exportación al sistema', false, 'Tocar datos de personas sin revisión humana multiplica el riesgo; el encargo era solo revisar.']
      ],
      experto: 'Repetición, tarea acotada y permisos mínimos justifican un subagente. La revisión del informe sigue siendo humana.'
    },
    {
      tipo: 'elegir',
      p: 'Dejas un proyecto a otro equipo. ¿Qué documentación mínima debe llevar?',
      o: [
        ['Solo el código, porque es la única verdad', false, 'El código no dice por qué se hizo, de dónde salen los datos ni quién responde.'],
        ['Qué hace, cómo se ejecuta, de dónde salen los datos (sin incluirlos), qué puede romperse y quién responde', true, 'Son las cinco respuestas que quien herede necesitará el primer día.'],
        ['El nombre de la persona que lo hizo, para preguntarle', false, 'Una persona no es documentación: puede cambiar de puesto, de empresa o no recordarlo.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Entiende una carpeta ajena y deja lista la tuya',
    minutos: 25,
    enunciado: 'Elige una carpeta ficticia (la de un proyecto de práctica o una de un repositorio público, sin datos de personas). Escribe a mano su árbol de carpetas y pega el README. Usa el prompt para que Claude te lo explique y detecte señales de descuido. Después pídele el manual de mantenimiento mínimo de tu propia herramienta, con datos ficticios, y contrasta ambas respuestas con lo que tú ves.',
    prompt: 'Eres un mentor de tecnología y un revisor de proyectos para alguien que empieza de cero y trabaja en RR. HH. Haz dos cosas.\n\nPARTE 1 · Explicación. Te pego el árbol de carpetas y el README de un proyecto que no he escrito. Explícame para qué sirve, qué hace cada carpeta y cada archivo importante y por dónde empezaría a leer. Después dime qué señales de descuido ves (falta de README, claves en el código, falta de licencia, datos dentro). Si algo no consta, escribe «no consta: hay que mirarlo»; marca tus suposiciones como [HIPÓTESIS].\n\nPARTE 2 · Manual. Para una herramienta mía ficticia de análisis de absentismo, escribe un manual de mantenimiento de cinco apartados: cómo se ejecuta, de dónde salen los datos (sin incluirlos), qué hace cada carpeta, qué puede romperse y cómo se comprueba, y quién responde. Usa [ejemplo] donde no sepas.\n\nFORMATO: dos secciones numeradas; cada término técnico, la primera vez, con su nombre en inglés entre paréntesis.\nLÍMITES: no incluyas claves ni datos de personas; no inventes archivos que no estén en el árbol.\nVERIFICACIÓN: termina con tres comprobaciones que debo hacer yo antes de fiarme.\n\nÁRBOL: [pega aquí]\nREADME: [pega aquí]',
    donde: 'chat',
    debeSalir: [
      'Una explicación del propósito y de cada carpeta que coincide con el árbol.',
      'Una lista de señales de descuido con la cita del archivo que las justifica.',
      'Un manual con los cinco apartados, con [ejemplo] donde falte información.',
      'Tres comprobaciones finales que tú puedes hacer.'
    ],
    rubrica: [
      [
        'Datos protegidos',
        'Pega claves, nombres reales o datos de personas.',
        'Usa solo un árbol y un README ficticios o públicos.',
        'Y comprueba que Claude no repite nada sensible.'
      ],
      [
        'Lectura del proyecto',
        'Se queda en una descripción general.',
        'Sigue el orden README, paquetes, punto de entrada y configuración.',
        'Y contrasta README y código para detectar diferencias.'
      ],
      [
        'Manual de mantenimiento',
        'Es una lista de frases vagas.',
        'Cubre los cinco apartados con la orden exacta de ejecución.',
        'Y deja [ejemplo] donde no sabe, sin inventar.'
      ],
      [
        'Verificación',
        'Acepta la respuesta sin mirar.',
        'Abre al menos un archivo y comprueba lo que Claude afirmó.',
        'Y distingue lo comprobado de lo que son hipótesis.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Code · Memory',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se escribe y se carga el CLAUDE.md y dónde puede vivir cada archivo de memoria.'
    },
    {
      titulo: 'Claude Code · Settings',
      url: 'https://code.claude.com/docs/en/settings',
      oficial: true,
      minutos: 15,
      busca: 'La estructura de settings.json, los permisos allow, ask y deny y la diferencia entre ajustes compartidos y personales.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'La cabecera de un subagente (name, description, tools, model) y cuándo Claude decide usarlo.'
    },
    {
      titulo: 'GitHub Docs · About READMEs',
      url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
      oficial: true,
      minutos: 10,
      busca: 'Qué debe contar un README y dónde lo muestra GitHub.'
    },
    {
      titulo: 'GitHub Docs · Ignoring files',
      url: 'https://docs.github.com/en/get-started/git-basics/ignoring-files',
      oficial: true,
      minutos: 10,
      busca: 'Cómo se escribe un .gitignore y por qué no afecta a lo que Git ya guarda.'
    },
    {
      titulo: 'The CLAUDE.md file (Claude, oficial, en inglés)',
      youtube: 'O0FGCxkHM-U',
      oficial: true,
      busca: 'Qué es el CLAUDE.md, explicado por Anthropic en 3 minutos, en inglés. Es la fuente original; si lo prefieres en castellano, el curso de MoureDev de la lección lo trata desde el minuto 1:16:51.'
    },
    {
      titulo: 'He creado un equipo de Agentes de IA (y así puedes hacerlo tú) (MoureDev, en castellano)',
      youtube: '0hsbPBLgMKQ',
      oficial: false,
      busca: 'Desde el minuto 11:17, por qué un subagente no ve tu conversación; desde el 1:20:54, cuándo no compensa usar subagentes. El vídeo de la lección enseña a crearlos; este da el criterio de cuándo usarlos.'
    },
    {
      titulo: 'Claude Code Tutorial #8 - Subagents (Net Ninja, en inglés)',
      youtube: 'Phr7vBx9yFQ',
      oficial: false,
      busca: 'Tutorial corto, en inglés, de cómo se crea un subagente: su archivo, su descripción y las herramientas que se le permiten. Sirve como segunda explicación más breve que el curso de MoureDev.'
    }
  ],
  glosario: [
    ['Proyecto (project)', 'Carpeta con todo lo necesario para que algo funcione: código, instrucciones, lista de lo que necesita y normas de uso.'],
    ['README', 'La portada del proyecto: qué hace, cómo se usa y quién lo mantiene.'],
    ['.env y .env.example', 'El archivo con los valores secretos que solo existe en tu ordenador, y su plantilla con valores falsos que sí se comparte.'],
    ['Dependencia (dependency)', 'Paquete que el proyecto necesita; se apunta en una lista, como requirements.txt o package.json.'],
    ['CLAUDE.md', 'La memoria del proyecto: un texto que Claude lee al empezar cada sesión.'],
    ['.claude/ y settings.json', 'La carpeta de configuración de Claude Code y el archivo de permisos: lo que hace solo, lo que pregunta y lo que nunca hace.'],
    ['Skill y hook', 'Receta con instrucciones que se carga cuando la tarea lo pide, y automatismo que se ejecuta solo en un momento fijo.'],
    ['Punto de entrada (entry point)', 'El archivo por donde arranca todo el proyecto, como main.py o index.js.'],
    ['Manual de mantenimiento', 'Documento que explica cómo se ejecuta, se comprueba y se arregla una herramienta, para quien la herede.'],
    ['Subagente (subagent)', 'Ayudante de Claude Code con una sola tarea, descrito en un archivo de .claude/agents/ con cabecera YAML.']
  ],
  repaso: [
    ['¿Qué archivos casi siempre hay en un proyecto y para qué sirve cada uno?', 'README (portada), .gitignore (lo que no se guarda), .env.example (plantilla de ajustes), lista de paquetes (requirements.txt o package.json) y carpetas de código, pruebas y documentación.'],
    ['¿Qué diferencia hay entre .env y .env.example?', 'El .env tiene los valores secretos y se queda en tu ordenador; el .env.example tiene los mismos nombres con valores falsos y se comparte.'],
    ['¿Qué piezas de Claude Code lleva un proyecto y para qué sirven?', 'CLAUDE.md es la memoria; settings.json, los permisos; agents/, los ayudantes; skills/, las recetas; y los hooks, los automatismos.'],
    ['¿En qué orden se lee un proyecto que no has escrito?', 'README, lista de paquetes, punto de entrada y configuración; y se contrasta lo que dice el README con lo que hace el código.'],
    ['¿Cuándo compensa crear un subagente?', 'Cuando la tarea se repite, conviene aislarla del resto de la conversación o basta un modelo más barato; para una tarea suelta, el chat.']
  ],
  fuentes: [
    ['Claude Code · Memory', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Settings', 'https://code.claude.com/docs/en/settings'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['GitHub Docs · About READMEs', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
    ['GitHub Docs · Ignoring files', 'https://docs.github.com/en/get-started/git-basics/ignoring-files']
  ]
};
