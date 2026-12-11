// VERIFICADO 2026-12-11 (web): skill = carpeta con SKILL.md que se carga al usarse, disable-model-invocation, $ARGUMENTS, comandos fusionados en skills (skills); eventos de hooks y código 2 que bloquea según el evento (PreToolUse sí, PostToolUse solo informa a Claude) (hooks); campo skills del subagente inyecta el contenido completo (sub-agents); CLAUDE.md es contexto, no configuración obligatoria (memory).
// Tema 12.11 (módulo 06, id 06-05) · Skills, hooks y comandos al servicio de un agente: dónde va cada regla o procedimiento — FORMATO 10 (2026-12-11).
// Reescribe el v7 «Skills para agentes» (06.9) y ABSORBE «Hooks» (campus/lecciones/m06/hooks.js, id 06-07, que borra el alumno):
// de 06-05 conserva el procedimiento en un solo sitio frente a cuatro CLAUDE.md, la descripción que dice cuándo usarla, quién la lanza y las skills precargadas en un subagente;
// de 06-07 conserva los momentos, el código de salida 2, el hook como control que no depende del modelo, la cobertura limitada y la prueba intentando saltárselo.
// Cuatro lecciones: el criterio (seis sitios); skills; hooks (con el caso real verificar-js de esta academia); la oficina, la tabla de decisión y el hilo de agentes.
// Analogía única: la mini oficina de 12.3 (tablón, cajón de manuales, nota guardada, puerta con control automático, mesas y teléfono).
// Supone: 3.8 (skills en Claude.ai), Bloque 5 (Claude Code básico y CLAUDE.md), 12.7 (subagentes) y 12.10 (equipos de agentes).
// Casos: revisión de ofertas de empleo, informe de absentismo, brecha salarial (datos ficticios de RR. HH.).
// Hábito candidato del tema: l1, «tres preguntas antes de elegir el sitio: ¿vale siempre?, ¿puede fallar?, ¿trabaja aparte?» (id sugerido 'sitio' en js/datos/habitos.js; no se ha tocado).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; los v7 de skills y hooks se verificaron el 2026-11-27; comprobar de nuevo antes de publicar):
// A) https://code.claude.com/docs/en/skills
//   1. Una skill es una carpeta con SKILL.md (cabecera con name y description + cuerpo) y archivos de apoyo; en .claude/skills/ (proyecto) o ~/.claude/skills/ (personal).
//   2. Hasta que se usa, Claude ve solo name y description; el cuerpo se carga al usarla. Se aconseja SKILL.md de menos de 500 líneas.
//   3. Se activa sola cuando la tarea encaja con la descripción o con /nombre; disable-model-invocation: true la deja solo para quien escribe /nombre; $ARGUMENTS recibe lo escrito tras el nombre.
// B) https://code.claude.com/docs/en/slash-commands
//   4. Los comandos propios (archivos en .claude/commands/) siguen funcionando y se han unificado con las skills: una skill también se lanza con /nombre. Confirmar el texto exacto de la unificación.
// C) https://code.claude.com/docs/en/sub-agents
//   5. El campo skills de un subagente inyecta el contenido completo de esas skills al arrancar, no solo la descripción; un subagente tiene su propia ventana de contexto.
// D) https://code.claude.com/docs/en/hooks
//   6. Un hook es un programa (o llamada) que Claude Code ejecuta en un momento fijo: PreToolUse (antes de una herramienta), PostToolUse (después), UserPromptSubmit, Stop y SessionStart, entre unos treinta eventos.
//   7. Con código de salida 0 sigue; con 2, en PreToolUse bloquea y el motivo (stderr) llega a Claude; en PostToolUse el motivo también llega a Claude, pero la acción ya ocurrió. El efecto del 2 varía según el evento.
//   8. Se registran en .claude/settings.json con matcher (a qué herramientas aplica), type command, command y timeout. /hooks muestra los activos.
// E) https://code.claude.com/docs/en/memory
//   9. CLAUDE.md se carga al empezar la sesión como contexto; es una guía que el modelo sigue, no una garantía.
// F) Hechos del propio repositorio (leídos el 2026-12-11): .claude/settings.json registra el hook verificar-js (PostToolUse, matcher Edit|Write, timeout 30); .claude/hooks/verificar-js.js ejecuta node --check sobre cada .js editado y sale con 2 si hay error;
//    settings.json tiene en «ask» Edit(/.claude/settings.json) y Edit(/.claude/hooks/**); la academia tiene el subagente redactor-tema y la skill nuevo-modulo (según CLAUDE.md, solo la lanza el usuario).
// G) Vídeos (IDs facilitados por quien encarga el tema, comprobados por él): ZxVEmG172Xg (Nicolas Neira, es, desde 4809) y cx1hHeb-OMk (Xavier Mitjana, es, desde 153). Ninguno figura aún en docs/videos-recomendados.md (no se ha vuelto a leer aquí).
window.LECCIONES_V5['06-05'] = {
  id: '06-05',
  modulo: '06',
  orden: 11,
  formato: 10,
  etiqueta: '12.11',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Skills, hooks y comandos al servicio de un agente',
  subtitulo: 'Dónde va cada regla o procedimiento: en CLAUDE.md, en una skill, en un comando, en un hook, en un subagente o en un conector',
  minutos: 58,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Elegir el sitio correcto para una regla o un procedimiento: guía, manual, atajo, control automático, ayudante o conexión.',
      'Escribir una skill con una descripción que diga cuándo usarla, y darla a un subagente.',
      'Explicar qué es un hook, cuándo se ejecuta y por qué bloquea sin depender de que el modelo se acuerde.',
      'Pedir a Claude que proponga un hook y revisarlo antes de activarlo.'
    ],
    porque: 'En un proyecto grande, lo difícil no es escribir una regla, sino decidir dónde vive. Si vive en el sitio equivocado, se olvida, se copia en cuatro proyectos que acaban discrepando, gasta memoria sin necesidad o, peor, no se cumple justo cuando importa. Un arquitecto de IA se distingue por poner cada cosa donde cuesta menos mantenerla y donde se cumple.',
    requisitos: [
      'Haber visto 3.8 (skills en Claude.ai), el Bloque 5 (Claude Code y CLAUDE.md), 12.7 (subagentes) y 12.10 (equipos de agentes).',
      'Saber abrir Claude Code en una carpeta de proyecto.'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su reglamento interno: qué va en el tablón, qué en un manual, qué en una puerta automática y qué en cada mesa.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'El criterio: seis sitios para una regla',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Toda regla tiene que vivir en algún sitio',
          texto: [
            'Cuando un agente trabaja en tu proyecto, necesita saber cómo trabajar: que las cifras llevan fuente, que una exportación se limpia de cierta manera, que nunca se toca un archivo original. Cada una de esas reglas vive en algún sitio. Elegir mal cuesta: se olvida, se copia en cuatro proyectos o gasta memoria sin necesidad.',
            'Hay seis sitios posibles y cada uno es una pieza de la mini oficina de 12.3. Aprenderás a elegir con tres preguntas.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['CLAUDE.md: el tablón', 'Texto que el agente lee siempre al empezar. Es una guía.'],
              ['Skill: el cajón de manuales', 'Un procedimiento con sus archivos, que se abre solo cuando toca.'],
              ['Comando: la nota guardada', 'Un encargo ya escrito que lanzas tú, a propósito, con /nombre.'],
              ['Hook (gancho): la puerta con control', 'Un programa que se ejecuta solo en un momento fijo, siempre.'],
              ['Subagente: una mesa aparte', 'Un ayudante con su propia memoria, que devuelve un resumen.'],
              ['Conector (MCP): el teléfono', 'La línea para acceder a un sistema de fuera de la oficina.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El tablón: se lee siempre, pero es una guía',
          texto: [
            'Ya conoces <strong>CLAUDE.md</strong> (Bloque 5): el agente lo lee al empezar cada sesión, como quien mira el tablón al entrar. Sirve para lo que vale siempre: el tono, las definiciones, dónde está cada carpeta.',
            'Tiene dos límites. El primero: lo que está ahí ocupa memoria en todas las sesiones, aunque no haga falta. El segundo, el importante: el modelo lo lee y casi siempre lo sigue, pero <strong>no está garantizado</strong>. Es una petición escrita, no una cerradura.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En el CLAUDE.md de tu proyecto de brecha salarial pone en mayúsculas: «NUNCA publiques un grupo de menos de 5 personas». ¿Qué garantía tienes?',
            o: [
              ['Ninguna garantía absoluta: el modelo casi siempre lo cumple, pero la regla es una petición, no una cerradura', true, 'Es el límite del tablón: lo lee el modelo, y lo que depende del modelo puede fallar alguna vez.'],
              ['Total: las mayúsculas hacen que el modelo siempre lo cumpla', false, 'Las mayúsculas no cambian el mecanismo: el modelo decide en cada momento si sigue la frase.'],
              ['Total, si se lo recuerdas en cada mensaje', false, 'Repetir una petición no la convierte en garantía; solo la hace más probable.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tres preguntas antes de elegir el sitio',
          texto: [
            'Cuando tengas una regla o un procedimiento, hazte tres preguntas por orden. Primera: ¿vale siempre o solo para una tarea? Segunda: ¿puede fallar alguna vez sin consecuencias graves? Tercera: ¿necesita trabajar aparte, o salir a un sistema de fuera?',
            'Lo que vale siempre y puede fallar sin drama, al tablón. Lo que solo vale para una tarea, a un manual. Lo que no puede fallar nunca, a una puerta con control. Lo que necesita su propia memoria, a una mesa. Lo que necesita salir, al teléfono.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Pregunta', 'Si la respuesta es…', 'Va a…'],
            filas: [
              ['¿Vale siempre?', 'Sí, y es una guía', 'CLAUDE.md'],
              ['¿Solo para una tarea?', 'Sí, es un procedimiento', 'Skill'],
              ['¿Puede fallar alguna vez?', 'No, jamás', 'Hook'],
              ['¿Trabaja aparte o sale fuera?', 'Aparte / fuera', 'Subagente / conector']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Según las tres preguntas, ¿qué pregunta decide el sitio en cada caso?',
            cajas: ['Vale siempre y es guía', 'Solo para una tarea', 'No puede fallar jamás'],
            items: [
              ['«Las tablas llevan separador de miles y dos decimales»', 0, 'Es una preferencia que vale en todo el proyecto: si falla una vez, se corrige.'],
              ['Los pasos para revisar una oferta de empleo antes de publicarla', 1, 'Un procedimiento que solo se usa al revisar ofertas: no tiene que estar siempre en memoria.'],
              ['Nunca modificar la exportación original del sistema de RR. HH.', 2, 'Una línea roja: si falla una sola vez, se pierde la fuente de todo.'],
              ['Los nombres de las carpetas del proyecto y para qué sirve cada una', 0, 'Vale en cualquier tarea del proyecto: es contexto de siempre.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Skills: un procedimiento en un solo sitio',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El cajón de manuales: una skill',
          texto: [
            'En el tema 3.8 viste las skills en Claude.ai. En Claude Code funcionan igual: una <strong>skill</strong> es una carpeta con un archivo <strong>SKILL.md</strong> que guarda un procedimiento. El agente solo tiene a la vista su nombre y su descripción; el manual entero lo abre cuando la tarea lo pide.',
            'Imagina que los doce pasos de limpiar una exportación están copiados en el CLAUDE.md de cuatro proyectos. Con el tiempo, dos se actualizan y dos no. Una skill guarda el procedimiento una sola vez, y los cuatro proyectos lo usan.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Anatomía de una skill: revisar-oferta',
          intro: 'Una skill ficticia para revisar una oferta de empleo antes de publicarla. Al unir los trozos sale el archivo completo.',
          partes: [
            ['---\n', 'Apertura de la cabecera', 'Tres rayas marcan dónde empieza la cabecera, igual que en un subagente.'],
            ['name: revisar-oferta\n', 'Nombre', 'Con él se lanza (/revisar-oferta) y se identifica la skill.'],
            ['description: Revisa una oferta de empleo antes de publicarla: lenguaje inclusivo, banda salarial y requisitos. Úsala cuando haya un borrador de oferta nuevo.\n', 'Descripción', 'Lo único que el agente ve hasta abrir la skill. Dice qué hace y cuándo usarla.'],
            ['---\n', 'Cierre de la cabecera', 'Aquí acaba la cabecera y empieza el manual.'],
            ['Oferta a revisar: $ARGUMENTS\n1. Busca expresiones que excluyan a un grupo (edad, sexo, nacionalidad).\n2. Comprueba que aparece la banda salarial (mínimo y máximo).\n3. Comprueba con requisitos.md que no se piden más requisitos de los necesarios.\nDevuelve una tabla: hallazgo, línea y propuesta de cambio.', 'Cuerpo: los pasos', 'Lo que se carga al usarla. $ARGUMENTS recibe lo que escribas después del nombre. requisitos.md es un archivo de apoyo en la misma carpeta, que solo se lee si hace falta.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora la descripción de esta skill para que el agente sepa cuándo usarla.',
            original: 'description: Ofertas.',
            modelo: 'description: Revisa una oferta de empleo antes de publicarla: lenguaje inclusivo, banda salarial y requisitos. Úsala cuando haya un borrador de oferta nuevo. No publica nada: informa.',
            mira: [
              'Dice qué hace con palabras concretas, no una sola palabra.',
              'Dice cuándo usarla: ante un borrador de oferta nuevo.',
              'Dice qué no hace, para que no se lance para publicar.'
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Quién la lanza: el agente o tú',
          texto: [
            'Por defecto, el agente puede abrir una skill por su cuenta si la tarea encaja con la descripción, y tú la lanzas escribiendo <strong>/nombre</strong>. Para algo con consecuencias, como publicar en el portal de empleo, se puede marcar <em>disable-model-invocation: true</em>: así solo se lanza cuando tú la escribes.',
            'Y el <strong>comando</strong> (<em>slash command</em>): una nota guardada, un encargo que ya está escrito y lanzas a propósito. Hoy los comandos y las skills están unificados: una skill también se lanza con /nombre, y los comandos antiguos siguen funcionando. Si solo necesitas un prompt corto, basta un comando; si lleva archivos, una skill.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Un subagente también puede llevar skills',
          texto: [
            'Un subagente (12.7) no ve tu conversación: solo su archivo y el encargo. Si debe seguir un procedimiento tuyo, no lo copias en su archivo: le das la skill. Su campo <strong>skills</strong> la carga completa al arrancar, no solo la descripción.',
            'Así el revisor de ofertas y tú trabajáis con el mismo manual. Si mañana cambia la banda salarial en el manual, cambia para los dos. Un procedimiento, un sitio, varios usuarios.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Sin skill', 'El procedimiento copiado en cuatro sitios, cada uno distinto.'],
              ['Con skill', 'Una carpeta; la usan los proyectos y los subagentes.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · El procedimiento de revisar ofertas lo usan tres proyectos y un subagente revisor. Cambia la política de bandas salariales. ¿Qué haces?',
            datos: [
              ['Situación actual', 'El procedimiento está copiado en tres CLAUDE.md y en el archivo del subagente'],
              ['Cambio', 'La banda salarial pasa a ser obligatoria en todas las ofertas'],
              ['Riesgo', 'Alguna copia queda sin actualizar'],
              ['Coste de actualizar', 'Cuatro archivos a mano cada vez']
            ],
            o: [
              ['Actualizar los cuatro archivos y esperar no olvidar ninguno', false, 'Es lo que ya falla: cuatro copias acaban discrepando.'],
              ['Mover el procedimiento a una skill, que los proyectos usan y el subagente lleva precargada', true, 'Una sola copia: el cambio llega a todos y el subagente la recibe completa al arrancar.'],
              ['Dejarlo en un solo CLAUDE.md y que los otros lo lean cuando quieran', false, 'No hay forma segura de que lo lean ni el subagente (que no ve tu conversación) ni los otros proyectos.']
            ],
            experto: 'Un procedimiento que se repite en varios sitios va a una skill: una copia que mantener y una carga solo cuando toca.'
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Hooks: lo que debe pasar siempre',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La puerta con control automático: un hook',
          texto: [
            'Un <strong>hook</strong> (<em>gancho</em>) es un programa que Claude Code ejecuta solo, en un momento fijo, <strong>siempre</strong>. No depende de que el modelo se acuerde ni de que interprete bien una frase: es como una puerta que revisa a todo el que pasa, sin que nadie tenga que acordarse.',
            'La documentación lo describe como control determinista (que ocurre siempre igual). Úsalo solo para lo que no puede fallar ni una vez; para lo demás, el tablón o un manual cuestan menos de mantener.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El hook de esta academia, paso a paso',
          nodos: [
            ['Claude', 'edita un archivo .js'],
            ['Claude Code', 'vigila cada edición'],
            ['Hook verificar-js', 'el programa de la puerta'],
            ['node --check', 'mira la sintaxis']
          ],
          pasos: [
            [0, 1, 'Claude edita un archivo', 'Cada vez que Claude cambia o crea un archivo, Claude Code lo anota y comprueba si algún hook tiene que saltar.'],
            [1, 2, 'Salta el hook', 'El hook está registrado para ejecutarse después de editar. Recibe por la entrada estándar qué archivo se ha tocado.'],
            [2, 3, 'Lo pasa a node --check', 'Si el archivo no es un .js, el hook termina sin decir nada. Si lo es, pide a Node que compruebe que la sintaxis es correcta.'],
            [3, 2, 'Node dice si hay error', 'Si el archivo tiene un error de escritura, Node lo indica con la línea. Si no, no dice nada.'],
            [2, 0, 'Sale con 2 y el motivo llega a Claude', 'Al detectar un error, el hook termina con el código 2 y escribe el motivo. Claude lo recibe, lo corrige y sigue. Nadie tuvo que acordarse.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Hook o instrucción en CLAUDE.md: ¿qué mecanismo usarías en cada caso?',
            cajas: ['CLAUDE.md', 'Hook'],
            items: [
              ['Escribir los informes con un tono cercano pero profesional', 0, 'Preferencia de estilo: si una vez sale algo seco, se corrige.'],
              ['Comprobar la sintaxis tras cada edición de un .js', 1, 'Debe ocurrir siempre, y es mecánico: ideal para un hook.'],
              ['Impedir cualquier edición dentro de datos/originales/', 1, 'Línea roja: no puede depender de que el modelo se acuerde.'],
              ['Explicar los cálculos con un ejemplo breve', 0, 'Una guía de redacción: si falla, no pasa nada grave.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los momentos y lo que un hook puede hacer',
          texto: [
            'Un hook se ejecuta en un <strong>evento</strong> (<em>event</em>): antes de usar una herramienta, después, al enviar tu mensaje, al terminar o al arrancar. Hay unos treinta. Y puede hacer tres cosas: comprobar, formatear o bloquear. Para bloquear, el programa termina con el <strong>código de salida</strong> 2 y escribe el motivo.',
            'Con 0, todo sigue. Con 2, en un hook de «antes de usar una herramienta», la acción se impide y Claude recibe el motivo para corregirse. En uno de «después», la acción ya ocurrió y Claude recibe el motivo para arreglarlo. El efecto del 2 varía según el evento.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['PreToolUse', 'Antes de usar una herramienta: puede impedirla.'],
              ['PostToolUse', 'Después de usarla: comprobar o formatear lo hecho.'],
              ['Stop', 'Cuando Claude termina: pruebas finales.'],
              ['SessionStart', 'Al arrancar o retomar: dejar el estado a la vista.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Cómo se registra un hook: el de verificar-js',
          intro: 'Este es el fragmento real de .claude/settings.json de esta academia. Al unir los trozos sale el registro completo.',
          partes: [
            ['"PostToolUse": [{\n', 'Evento', 'Después de usar una herramienta. Cada evento tiene su lista de hooks.'],
            ['  "matcher": "Edit|Write",\n', 'Filtro (matcher)', 'A qué herramientas se aplica: solo a editar o crear archivos. Sin filtro, saltaría en todas.'],
            ['  "hooks": [{ "type": "command",\n', 'Tipo', 'command significa que ejecuta un programa.'],
            ['    "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/verificar-js.js\\"",\n', 'Qué ejecuta', 'El programa verificar-js.js, en la carpeta del proyecto. Es el que acaba con 2 si hay un error.'],
            ['    "timeout": 30\n', 'Tiempo máximo', '30 segundos: un hook lento convierte la sesión en una espera.'],
            ['  }]\n}]', 'Cierre', 'Cierra la lista de hooks y la del evento.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Tu plan para proteger los originales de la brecha salarial. ¿Qué línea esconde un hueco?',
            lineas: [
              'Hook antes de usar una herramienta, filtro Edit|Write, que bloquea datos/originales/.',
              'Con este hook, los originales quedan protegidos frente a cualquier cambio.',
              'Prueba: pedir a Claude que corrija un dato en datos/originales/ (debe bloquearse).',
              'Prueba: pedir que escriba en datos/trabajo/ (debe dejarle).'
            ],
            fallo: 1,
            porque: 'El hook solo vigila editar y crear archivos: un comando de terminal podría cambiar el archivo por otra vía.',
            arreglo: 'Añadir un permiso que deniegue escribir en esa ruta y, si se puede, marcar la carpeta como solo lectura. El hook es una capa, no todas.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cambiar un hook es tocar una barrera',
          texto: [
            'Un hook se ejecuta con tus permisos cada vez que salta: es un programa más. Por eso, en este proyecto, editar la configuración (.claude/settings.json) o la carpeta de hooks está en la lista de «preguntar»: Claude no lo hace sin tu visto bueno.',
            'La regla: cambiar un hook o un permiso es cambiar una <strong>barrera</strong>. Siempre con explicación y aprobación de una persona. Y un hook que viene de otro proyecto se lee entero antes de activarlo, como se lee un programa que no escribiste tú.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir a Claude que proponga un hook, con revisión antes de activarlo',
          donde: 'agente',
          situacion: 'Quieres que ninguna tabla de informe de absentismo salga con un grupo de menos de 5 personas. No lo escribes tú: pides una propuesta y la revisas antes de activarla.',
          piezas: [
            ['Quiero una regla que nunca falle: ninguna tabla de informes/ puede tener un grupo con menos de 5 personas. Propón un hook de Claude Code.', 'Dice la regla, su carácter de «no puede fallar» y que quieres una propuesta, no una instalación.', 'Sin esto, Claude podría ponerla en CLAUDE.md, donde no es una garantía.'],
            ['Antes de escribir nada, dime en qué evento lo pondrías, qué filtro usarías y por qué. Espera mi visto bueno.', 'Te deja decidir antes de que exista código: evento y filtro son las dos decisiones que más se equivocan.', 'Sin esa pausa, el hook ya está escrito y activado cuando lo ves.'],
            ['Después, escribe el programa en .claude/hooks/ y enséñame el registro para .claude/settings.json, pero no lo registres.', 'Separa escribir de activar: el registro es el momento de la barrera, y lo haces tú.', 'Sin esto, un hook que nadie ha leído empieza a ejecutarse con tus permisos.'],
            ['Debe salir con código 2 y un mensaje que diga qué grupo falla y qué hacer, y salir enseguida con 0 si el archivo no es una tabla de informes/.', 'El motivo permite que Claude se corrija solo; salir rápido evita retrasar el resto del trabajo.', 'Sin mensaje, Claude no sabe qué arreglar; sin salida rápida, el hook ralentiza cada edición.'],
            ['Dime qué vía no cubre y cómo probarlo a propósito, con un caso que debe bloquear y otro que debe dejar pasar.', 'Cada hook cubre solo lo que vigila; esta pregunta saca los huecos y la prueba.', 'Sin ella, crees que la regla está protegida cuando hay otra vía abierta.']
          ],
          descartado: [
            ['Escribir la regla en mayúsculas en CLAUDE.md', 'Es una petición, no una garantía: lo que no puede fallar se ejecuta, no se pide.'],
            ['Dejar que Claude registre el hook él solo', 'Cambiar un hook es tocar una barrera: explicación y aprobación de una persona.'],
            ['Activar el hook sin probarlo', 'Un hook sin prueba puede bloquear lo que no debe o dejar pasar lo que sí.']
          ],
          verifica: [
            'Leer el programa entero antes de registrarlo: qué lee, qué ejecuta y si envía datos a algún sitio.',
            'Probar con una tabla que tenga un grupo de 3 personas (debe bloquearse con el motivo) y otra correcta (debe pasar).',
            'Comprobar con /hooks que el hook activo es el que has revisado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para añadir un hook a tu proyecto.',
            pasos: [
              ['Decide la regla y comprueba que no puede fallar ni una vez', 'Si puede fallar sin drama, no necesita un hook.'],
              ['Pide una propuesta: evento, filtro y por qué', 'Las dos decisiones que más se equivocan.'],
              ['Lee el programa entero y su registro antes de activarlos', 'Un hook se ejecuta con tus permisos: es un programa más.'],
              ['Regístralo tú, con explicación y aprobación', 'Cambiar un hook es cambiar una barrera.'],
              ['Pruébalo con un caso que debe bloquear y otro que debe pasar', 'Un hook sin prueba no es una garantía.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Decidir el sitio y ponerlo al servicio del agente',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La tabla de decisión: los seis sitios',
          texto: [
            'Con las tres preguntas ya tienes el método. Esta tabla lo resume en frases que puedes recordar. La primera mitad cubre lo que vive en el proyecto.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si la regla es…', 'Va a…', 'Por qué'],
            filas: [
              ['Una guía que vale siempre', 'CLAUDE.md', 'Se lee siempre; no está garantizada'],
              ['Un procedimiento para ciertas tareas', 'Skill', 'Se abre solo cuando toca; una sola copia'],
              ['Un encargo corto que lanzas tú', 'Comando', 'Una nota guardada con /nombre'],
              ['Algo que no puede fallar nunca', 'Hook', 'Se ejecuta siempre en su momento']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La tabla de decisión: lo que sale de la conversación',
          texto: [
            'La segunda mitad cubre lo que no cabe en la conversación principal: trabajo que necesita su propia memoria y accesos a sistemas externos.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si necesitas…', 'Va a…', 'Por qué'],
            filas: [
              ['Trabajar aparte y devolver un resumen', 'Subagente', 'Memoria propia y herramientas limitadas'],
              ['Entrar en un sistema de fuera', 'Conector (MCP)', 'La línea de teléfono a otro sistema']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Clasifica estas seis necesidades de un equipo de RR. HH. con datos ficticios.',
            cajas: ['CLAUDE.md', 'Skill', 'Comando', 'Hook', 'Subagente', 'Conector (MCP)'],
            items: [
              ['Las definiciones de rotación y absentismo que usa todo el proyecto', 0, 'Contexto que vale siempre; guía, no garantía.'],
              ['Los pasos para preparar la revisión de objetivos de cada trimestre', 1, 'Un procedimiento con archivos de apoyo, solo cuando toca.'],
              ['Lanzar «resumen semanal de vacantes abiertas» con un solo /nombre', 2, 'Un encargo corto que lanzas a propósito.'],
              ['Comprobar tras cada edición que ninguna tabla tiene grupos de menos de 5 personas', 3, 'Debe ocurrir siempre, sin depender del modelo.'],
              ['Leer 40 fichas de formación y devolver una tabla de cuatro datos', 4, 'Mucho que leer, poco que devolver: su memoria se queda aparte.'],
              ['Consultar la lista de vacantes que está en el sistema de selección de personal de tu empresa', 5, 'Acceso a un sistema de fuera: lo da un conector.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Un manual en el cajón y una puerta con control',
          encargo: 'Revisar una oferta de empleo (datos ficticios) antes de publicarla',
          jefe: { nombre: 'el agente principal (la jefa, contigo al lado)', hace: 'reparte el encargo y consulta el manual cuando hace falta' },
          equipo: [['revisor-ofertas', 'lee el manual revisar-oferta y revisa la oferta, sin editarla']],
          carpeta: ['manual/revisar-oferta/', 'ofertas/borrador.md', 'revision.md'],
          pasos: [
            ['encargo', 'Pides la revisión de la oferta', 'Das el borrador y el encargo. La jefa recuerda del tablón las reglas del proyecto: tono, formato, carpetas.'],
            ['reparte', 'La jefa abre el cajón de manuales', 'Solo ahora se abre el manual revisar-oferta: hasta este momento, en el cajón solo estaba la etiqueta con su descripción.'],
            ['trabajan', 'El revisor consulta el mismo manual', 'La mesa del revisor lleva el manual precargado: no hay que copiarle los pasos. Si el manual cambia, cambia para los dos.'],
            ['informes', 'Vuelve la tabla de hallazgos', 'Hallazgo, línea y propuesta de cambio. De todo lo que leyó, a la jefa solo llega eso.'],
            ['trabajan', 'La puerta con control comprueba', 'Cuando la jefa guarda la revisión, la puerta automática (el hook) comprueba, sin que nadie se acuerde, que la banda salarial aparece. Si falta, la puerta se cierra y explica por qué.'],
            ['entrega', 'Tú decides si se publica', 'Publicar es un comando que solo lanzas tú. La oficina prepara; la decisión sigue siendo tuya.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En la oficina, el revisor de ofertas consulta el manual y la puerta comprueba la banda salarial. ¿Qué piezas son cuáles?',
            o: [
              ['El manual es un hook y la puerta es una skill', false, 'Al revés: el manual se abre cuando toca (skill) y la puerta se ejecuta siempre (hook).'],
              ['Ambos son CLAUDE.md, a distinto volumen', false, 'CLAUDE.md es el tablón que se lee al entrar; ni el manual ni la puerta lo son.'],
              ['El manual es una skill y la puerta es un hook', true, 'La skill se abre solo cuando toca y el hook se ejecuta siempre en su momento, sin depender de nadie.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: la propia academia',
          texto: [
            'Esta academia usa los seis sitios. Su CLAUDE.md lleva las reglas que valen siempre. La skill nuevo-modulo guarda el procedimiento de crear una lección y solo la lanza el usuario. El subagente redactor-tema escribe los temas en su mesa. Y el hook verificar-js comprueba la sintaxis tras cada edición de un .js.',
            'Cada regla está en el sitio donde cuesta menos mantenerla y donde se cumple. Y cambiar un hook o un permiso se hace siempre con explicación y aprobación del usuario.'
          ],
          fuente: { nombre: 'Claude Code · Skills (y hooks, memoria y subagentes en la misma documentación)', url: 'https://code.claude.com/docs/en/skills', oficial: true },
          aprende: [
            'Un proyecto serio usa varios sitios a la vez, cada uno para lo suyo.',
            'Lo que no puede fallar (la sintaxis, los originales) es un hook, no una frase.',
            'Las barreras (permisos y hooks) se cambian con explicación y aprobación.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En el chat basta con pedir lo que necesitas cada vez. Un agente que trabaja solo necesita que sus reglas estén en el sitio correcto: si no, tiene que adivinarlas. Compensa montar skills y hooks cuando el trabajo se repite, lo hacen varias personas o agentes, o un fallo cuesta caro.',
            'Cuestan memoria (cada skill abierta ocupa contexto), mantenimiento (cada hook es un programa más) y supervisión (hay que leerlos y aprobarlos). Para algo puntual, una frase en el chat sigue siendo suficiente. Un agente no se crea para toda regla: solo para las que repetirá.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu equipo de analítica quiere automatizar el informe de absentismo con un agente. ¿Qué metes en cada sitio?',
            datos: [
              ['Informe', 'Mensual, con cifras que llegan a dirección'],
              ['Regla A', 'Definición de absentismo y formato de tablas'],
              ['Regla B', 'Ningún grupo de menos de 5 personas en el informe'],
              ['Procedimiento', 'Doce pasos de limpieza de la exportación, usados por tres informes']
            ],
            o: [
              ['Todo en CLAUDE.md, en mayúsculas', false, 'Gasta memoria siempre y la regla B queda como petición: falla alguna vez.'],
              ['Definiciones en CLAUDE.md, limpieza en una skill y la regla B en un hook', true, 'Cada cosa en su sitio: guía, procedimiento reutilizable y línea roja garantizada.'],
              ['Todo en hooks, para que sea seguro', false, 'Un hook por cada preferencia es costoso de mantener y ralentiza; solo lo que no puede fallar.']
            ],
            experto: 'Pregunto: ¿vale siempre?, ¿puede fallar?, ¿trabaja aparte? Guía al tablón, procedimiento a la skill, línea roja al hook.'
          }
        },
        {
          tipo: 'video',
          youtube: 'ZxVEmG172Xg',
          desde: 4809,
          titulo: 'Curso Claude Code Avanzado: Ingeniería de Agentes IA en Proyectos Reales',
          canal: 'Nicolas Neira',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 1:20:09, «El criterio: CLAUDE.md, rule, skill, hook, subagente o MCP»: es el mismo criterio de esta lección explicado en castellano por un formador. Míralo después de hacer la clasificación: compara su lista con la tuya.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un amigo dice: «Meto todo en un hook, así seguro que se cumple». ¿Qué le respondes?',
            o: [
              ['Tiene razón: cuantos más hooks, más seguridad', false, 'Cada hook es un programa que mantener y que se ejecuta cada vez: demasiados hacen lenta y frágil la sesión.'],
              ['Los hooks son para lo que no puede fallar; el resto va donde cuesta menos mantenerlo', true, 'El criterio es la consecuencia del fallo: línea roja a hook, guía a CLAUDE.md, procedimiento a skill.'],
              ['Los hooks no sirven: el modelo siempre acaba cumpliendo', false, 'El modelo casi siempre cumple, pero no siempre; por eso las líneas rojas necesitan algo que se ejecute.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué diferencia hay entre una regla en CLAUDE.md y un hook?',
      o: [
        ['Ninguna, los dos se ejecutan siempre', false, 'CLAUDE.md lo lee el modelo (guía); el hook lo ejecuta Claude Code.'],
        ['CLAUDE.md es una guía que lee el modelo; el hook es un programa que se ejecuta siempre en su momento', true, 'Por eso lo que no puede fallar ni una vez va a un hook.'],
        ['El hook solo vale para formatear y CLAUDE.md para bloquear', false, 'Es al revés: un hook puede bloquear con código 2; CLAUDE.md solo pide.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Dónde va cada cosa?',
      cajas: ['CLAUDE.md', 'Skill', 'Hook', 'Subagente'],
      items: [
        ['Los doce pasos de limpiar una exportación', 1, 'Procedimiento para una tarea: se abre cuando toca.'],
        ['Responder siempre en español, con fuente en cada cifra', 0, 'Vale siempre: es una guía.'],
        ['Comprobar tras cada edición que no hay errores de sintaxis', 2, 'Debe ocurrir siempre, sin depender del modelo.'],
        ['Revisar las cifras con memoria limpia y solo lectura', 3, 'Trabajo aparte e independiente.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora la descripción de esta skill.',
      original: 'description: Informes.',
      modelo: 'description: Genera el informe mensual de absentismo a partir de la exportación del sistema de RR. HH. Úsala cuando pidan el informe de un mes. No lo envía: lo deja en borrador.',
      mira: [
        'Dice qué hace con detalle: el informe mensual de absentismo.',
        'Dice cuándo usarla: cuando pidan el informe de un mes.',
        'Dice qué no hace: no lo envía.'
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tienes una skill que publica una oferta en el portal de empleo. ¿Cómo la configuras?',
      o: [
        ['Con disable-model-invocation: true, para lanzarla solo tú con /nombre', true, 'Lo que sale fuera se lanza por decisión tuya.'],
        ['Para que Claude la use cuando la oferta esté revisada', false, 'Publicar tiene consecuencias: no debe decidirlo el modelo.'],
        ['Como una regla en mayúsculas en CLAUDE.md', false, 'Es una petición, no controla quién lanza qué.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tu subagente revisor necesita seguir el mismo procedimiento de limpieza que usan tres proyectos.',
      datos: [
        ['Procedimiento', 'Doce pasos, con una tabla de centros'],
        ['Usuarios', 'Tres proyectos y un subagente'],
        ['Problema', 'Las copias se han desincronizado'],
        ['El subagente', 'No ve tu conversación, solo su archivo']
      ],
      o: [
        ['Copiar los doce pasos en el archivo del subagente', false, 'Es una cuarta copia que se desincronizará como las otras.'],
        ['Pedirle al subagente que lo recuerde de la conversación', false, 'No ve tu conversación: no puede recordar lo que nunca recibió.'],
        ['Guardarlo en una skill y darla al subagente en su campo skills', true, 'Una sola copia; el subagente recibe la skill completa al arrancar.']
      ],
      experto: 'Un procedimiento compartido va a una skill; el campo skills del subagente la carga completa al arrancar.'
    },
    {
      tipo: 'detectar',
      p: 'El SKILL.md de una skill. Una línea hará que casi nunca se active sola. ¿Cuál?',
      lineas: [
        'name: revisar-oferta',
        'description: Ofertas.',
        '1. Busca expresiones que excluyan a un grupo.',
        '2. Comprueba que aparece la banda salarial.'
      ],
      fallo: 1,
      porque: 'La descripción es lo único que se ve hasta abrir la skill, y no dice qué hace ni cuándo usarla.',
      arreglo: '«Revisa una oferta de empleo antes de publicarla (lenguaje, banda salarial, requisitos). Úsala cuando haya un borrador nuevo.»'
    },
    {
      tipo: 'elegir',
      p: 'Un hook se ejecuta después de editar un archivo y sale con código 2. ¿Qué pasa?',
      o: [
        ['Claude recibe el motivo que escribió el hook y puede corregir lo hecho', true, 'Es lo que hace verificar-js: devuelve el error de sintaxis y Claude lo arregla.'],
        ['Nada: el código 2 significa que todo ha ido bien', false, 'Es el 0 el que significa que sigue todo; el 2 es un aviso con motivo.'],
        ['Se borra el archivo editado automáticamente', false, 'Un hook no borra nada por sí solo: solo comprueba, avisa o bloquea según lo que programes.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'El plan de protección de la exportación original de un proyecto de brecha salarial. Hay tres fallos.',
      lineas: [
        'Regla en CLAUDE.md, en mayúsculas: «NUNCA TOQUES datos/originales/».',
        'Un hook antes de editar que bloquea datos/originales/; no hay más protección.',
        'El hook tarda unos diez segundos en cada edición porque calcula todo el informe.',
        'Claude edita el hook él mismo cuando quiere cambiarlo.'
      ],
      fallos: [
        [0, 'Una frase en el tablón es una petición, no una garantía: no es la única capa que necesitas, y menos la primera.', 'Dejar la regla como explicación en CLAUDE.md y sostenerla con un hook y un permiso.'],
        [2, 'Un hook lento en cada edición convierte la sesión en una espera; el trabajo pesado va al final.', 'Mover el cálculo pesado a un hook de «al terminar» y dejar el de edición rápido.'],
        [3, 'Cambiar un hook es cambiar una barrera: tiene que hacerlo una persona con explicación y aprobación.', 'Poner el archivo de hooks en la lista de «preguntar» y revisar los cambios antes de aprobarlos.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para decidir dónde va una regla nueva.',
      pasos: [
        ['Escribe la regla en una frase', 'Sin una frase clara no puedes decidir dónde va.'],
        ['¿Vale siempre o solo en una tarea?', 'Si vale siempre, tablón; si solo en una tarea, manual.'],
        ['¿Puede fallar sin consecuencias graves?', 'Si no puede fallar nunca, hook.'],
        ['¿Necesita trabajar aparte o salir a otro sistema?', 'Mesa aparte, o conector.'],
        ['Pruébala intentando saltártela', 'Una regla sin prueba es una esperanza.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Quieres que Claude acceda a la lista de vacantes del sistema de selección de tu empresa. ¿Qué sitio eliges?',
      o: [
        ['Una skill con los pasos para entrar al sistema', false, 'Una skill es un procedimiento; para acceder a un sistema externo hace falta una conexión.'],
        ['Un hook que se ejecute al arrancar la sesión', false, 'Un hook ejecuta un programa en un evento; no es la vía estándar para dar acceso a un sistema.'],
        ['Un conector (MCP), que es la línea de teléfono a un sistema de fuera', true, 'Un conector da acceso a un sistema externo; las skills y los hooks viven dentro del proyecto.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Dos reglas candidatas a un hook. ¿Para cuál compensa?',
      datos: [
        ['Regla A', 'Ningún grupo de menos de 5 personas en un informe que llega a dirección'],
        ['Regla B', 'Usar un tono cercano en los correos internos'],
        ['Coste', 'Cada hook es un programa que mantener y que se ejecuta cada vez'],
        ['Riesgo', 'Un grupo pequeño podría permitir deducir un salario']
      ],
      o: [
        ['Para la B: así el tono es siempre el mismo', false, 'El tono es una preferencia: si falla una vez, se corrige; no justifica un hook.'],
        ['Para las dos: cuantos más hooks, mejor', false, 'Cada hook cuesta mantenerlo y ejecutarlo; solo compensa cuando un fallo es grave.'],
        ['Para la A: no puede fallar ni una vez y su fallo es grave', true, 'Una línea roja de confidencialidad se garantiza con un programa, no con una petición.']
      ],
      experto: 'Mi regla: hook solo si el fallo es grave y no tolerable. Lo demás, donde cueste menos mantener.'
    }
  ],
  hazlo: {
    titulo: 'Reparte las reglas de tu proyecto en seis sitios y escribe una skill',
    minutos: 35,
    enunciado: 'Elige un proyecto tuyo de prueba, con datos ficticios, y haz el inventario de al menos seis reglas o procedimientos. Decide en qué sitio va cada una y por qué. Después, convierte uno de los procedimientos en una skill con una descripción que diga cuándo usarla y pide a Claude que proponga un hook para la regla más crítica, sin registrarlo.',
    prompt: 'Actúa como un arquitecto de Claude Code. Te paso las reglas y procedimientos de un proyecto de prueba con datos ficticios.\n\nPRIMERO: para cada una, dime en qué sitio va (CLAUDE.md, skill, comando, hook, subagente o conector) con una frase de motivo, aplicando tres preguntas: ¿vale siempre o solo en una tarea?, ¿puede fallar sin consecuencias graves?, ¿necesita trabajar aparte o salir a otro sistema? Espera mi visto bueno.\n\nDESPUÉS: escribe en .claude/skills/[nombre]/SKILL.md la skill del procedimiento que te indique, con una description que diga qué hace, cuándo usarla y qué no hace, pasos numerados y un archivo de apoyo.\n\nPor último, propón (no registres) un hook para la regla más crítica: evento, filtro, programa y cómo probarlo con un caso que debe bloquear y otro que debe pasar.\n\nLÍMITES: no cambies .claude/settings.json ni .claude/hooks/; no uses datos reales; si algo no lo sabes, dilo.\n\n<reglas>\n[pega aquí tus reglas y procedimientos]\n</reglas>',
    donde: 'agente',
    debeSalir: [
      'Una tabla con cada regla, su sitio y el motivo.',
      'La carpeta de la skill con SKILL.md y un archivo de apoyo.',
      'Una descripción que diga qué hace, cuándo usarla y qué no hace.',
      'Una propuesta de hook (evento, filtro, programa y prueba), sin registrar.'
    ],
    rubrica: [
      ['Clasificación', 'Todo en CLAUDE.md, o todo en hooks.', 'Cada regla en su sitio con un motivo.', 'Y justifica en una línea por qué cada hook no podía ser solo una guía.'],
      ['Skill', 'Descripción vaga y todo en SKILL.md.', 'Descripción con cuándo usarla y pasos numerados.', 'Y archivos de apoyo, y decide quién la lanza y por qué.'],
      ['Hook', 'No propone o lo registra sin revisión.', 'Propone evento, filtro y programa, sin registrar.', 'Y señala qué vía no cubre y cómo probarlo.'],
      ['Barreras', 'No distingue qué requiere aprobación.', 'Deja el registro del hook para ti.', 'Y explica por qué cambiar un hook es cambiar una barrera.']
    ]
  },
  profundizar: [
    {
      titulo: 'Los ingenieros de Anthropic ya no crean agentes (hacen esto) (Xavier Mitjana, en castellano)',
      youtube: 'cx1hHeb-OMk',
      desde: 153,
      oficial: false,
      busca: 'Para profundizar después del tema: por qué un solo agente con buenas skills suele funcionar mejor que muchos agentes. El de Nicolas Neira, de la lección, sirve para aprender el criterio de elegir el sitio; este, para entender por qué las skills pueden sustituir a más agentes.'
    },
    {
      titulo: 'Claude Code · Skills',
      url: 'https://code.claude.com/docs/en/skills',
      oficial: true,
      minutos: 15,
      busca: 'Todos los campos de la cabecera de una skill, dónde se guardan y cómo se lanzan; y cómo se relacionan con los comandos.'
    },
    {
      titulo: 'Claude Code · Hooks',
      url: 'https://code.claude.com/docs/en/hooks',
      oficial: true,
      minutos: 20,
      busca: 'La lista completa de eventos, el efecto del código de salida 2 en cada uno y los tipos de hook.'
    }
  ],
  glosario: [
    ['CLAUDE.md', 'Archivo de instrucciones que el agente lee al empezar cada sesión: una guía, no una garantía.'],
    ['Skill', 'Carpeta con SKILL.md (procedimiento y descripción) y archivos de apoyo, que se abre solo cuando la tarea lo pide.'],
    ['Comando (slash command)', 'Encargo guardado que lanzas tú, a propósito, escribiendo /nombre.'],
    ['Hook (gancho)', 'Programa que Claude Code ejecuta siempre en un momento fijo, sin depender del modelo.'],
    ['Evento (event)', 'El momento en que salta un hook: antes de una herramienta, después, al terminar, al arrancar.'],
    ['Código de salida (exit code)', 'Número con que acaba un programa: 0 sigue; 2, en los hooks, bloquea o avisa con el motivo.'],
    ['Filtro (matcher)', 'Dice a qué herramientas se aplica un hook, por ejemplo Edit|Write.'],
    ['Barrera', 'Permiso o hook que protege el proyecto: se cambia siempre con explicación y aprobación.'],
    ['Subagente', 'Ayudante con su propia memoria, instrucciones y herramientas, que devuelve un resumen.'],
    ['Conector (MCP)', 'Conexión que da al agente acceso a un sistema de fuera del proyecto.']
  ],
  repaso: [
    ['¿Qué tres preguntas haces para decidir el sitio de una regla?', '¿Vale siempre o solo en una tarea?, ¿puede fallar sin consecuencias graves? y ¿necesita trabajar aparte o salir a otro sistema?'],
    ['¿Por qué CLAUDE.md no garantiza una regla?', 'Porque lo lee el modelo y casi siempre lo sigue, pero no siempre.'],
    ['¿Qué ventaja tiene una skill frente a copiar el procedimiento en varios CLAUDE.md?', 'Una sola copia que mantener, y se abre solo cuando toca.'],
    ['¿Qué hace el campo skills de un subagente?', 'Carga el contenido completo de esas skills al arrancar.'],
    ['¿Qué hace un hook que sale con código 2?', 'Bloquea o avisa con el motivo; el efecto depende del evento.'],
    ['¿Por qué cambiar un hook es tocar una barrera?', 'Porque se ejecuta con tus permisos: se cambia con explicación y aprobación.']
  ],
  fuentes: [
    ['Claude Code · Skills', 'https://code.claude.com/docs/en/skills'],
    ['Claude Code · Hooks', 'https://code.claude.com/docs/en/hooks'],
    ['Claude Code · Slash commands', 'https://code.claude.com/docs/en/slash-commands'],
    ['Claude Code · Memory (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents']
  ]
};
