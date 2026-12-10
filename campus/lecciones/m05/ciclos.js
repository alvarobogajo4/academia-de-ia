// Tema 05.3 · Trabajar en ciclos con Claude Code: plan, cambio, prueba y commit — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Módulo 05 · Claude Code y proyectos grandes. Nivel práctico en Claude Code; el tema 10.1 (El ciclo de trabajo con un agente) y el 10.2
// (Mejorar algo que ya existe) trabajan después el mismo ciclo desde el lado de dirigir agentes: aquí se aprende a manejarlo con las manos.
// Fuentes verificadas el 2026-12-09 (documentación oficial de Claude Code):
// - code.claude.com/docs/en/checkpointing: cada prompt que inicia un turno crea un punto de control; se guardan las instantáneas de los 100
//   más recientes y se borran unos 30 días después (cleanupPeriodDays); se abre el menú con /rewind (alias /undo y /checkpoint en la
//   referencia de comandos) o con Esc dos veces con el campo de entrada vacío (con texto, Esc Esc lo borra); acciones: «Restore code and
//   conversation», «Restore conversation», «Restore code», «Summarize from here», «Summarize up to here» y «Never mind»; los cambios que hace
//   la terminal en un archivo ya editado por Claude se deshacen, pero un archivo que solo tocó la terminal, y las ediciones de subagentes, no;
//   restaurar puede descartar cambios hechos a mano o en otra sesión; no sustituye a Git.
// - code.claude.com/docs/en/permission-modes: modo plan = Mayús+Tab hasta ver «⏸ plan mode on», claude --permission-mode plan, o el prefijo
//   /plan en un prompt; Claude lee y propone un plan, y editar archivos suele estar bloqueado hasta aprobar; opciones al aprobar: «Yes, and use
//   auto mode» (o «Yes, auto-accept edits»), «Yes, manually approve edits» y «No, keep planning»; Ctrl+G abre el plan en el editor.
// - code.claude.com/docs/en/commands: /clear [nombre] (alias /reset, /new) empieza una conversación con contexto vacío y la anterior se
//   recupera con /resume; /compact [instrucciones] resume la conversación; /context muestra qué ocupa el contexto; /diff revisa los cambios
//   del árbol de trabajo; /plan [descripción]; /rename [nombre]; /resume [sesión].
// - code.claude.com/docs/en/sessions: claude --continue reabre la última sesión del directorio actual; claude --resume abre el selector;
//   claude --resume <nombre>; claude -n <nombre> y /rename para nombrar; las sesiones se guardan por directorio de proyecto; /branch
//   bifurca una conversación.
// - code.claude.com/docs/en/best-practices: dar a Claude una comprobación que devuelva pasa/falla y pedir evidencia (comando y salida);
//   /clear entre tareas no relacionadas; tras dos correcciones fallidas, /clear y un prompt mejor; /compact con foco; Esc en cuanto se desvíe.
// - code.claude.com/docs/en/common-workflows: la receta de pedir a Claude un commit o un PR, y las recetas de pruebas.
// No confirmado y por tanto no afirmado: qué modo de permisos arranca por defecto en cada instalación (varía según versión y cuenta; se
// trata en 05.4) ni el comportamiento exacto de la autocompactación en cada modelo.
window.LECCIONES_V5['05-09'] = {
  id: '05-09', modulo: '05', orden: 3, formato: 7,
  titulo: 'Trabajar en ciclos con Claude Code: plan, cambio, prueba y commit',
  subtitulo: 'Un cambio cada vez, comprobado y guardado: el ritmo con el que se trabaja en serio, y cómo volver atrás cuando algo sale mal',
  minutos: 44, minPractica: 45, dominios: ['D2', 'D3'],
  aprender: [
    ['Entender por qué se trabaja en pasos pequeños', 'Un cambio cada vez, comprobado y guardado, para que un error nunca te cueste una tarde.'],
    ['Manejar el ciclo con comandos reales', 'Modo plan, pedir un cambio, revisar el diff, probar, hacer commit, deshacer con /rewind, limpiar con /clear y retomar con --continue.'],
    ['Llevar el ritmo de un proyecto real', 'Criterio de terminado, cuándo empezar conversación nueva y un cambio en un script de nómina de principio a fin.'],
  ],

  apertura: {
    encargo: [
      'Tienes un script de Python, <code>cuadre_nomina.py</code>, que compara la nómina de la exportación del sistema de RR. HH. con lo contabilizado por Finanzas y lista las diferencias por empleado (en el proyecto de práctica, todo con datos ficticios). Tu responsable de Finanzas pide tres cambios antes del cierre de mes: aceptar diferencias menores de un céntimo por redondeo, separar el resultado por centro de coste y añadir una hoja con el resumen.',
      'Abres Claude Code en la carpeta del proyecto y te viene la idea de escribir un único mensaje: «haz los tres cambios y avísame cuando acabe». Es tarde, el cierre es mañana y parece lo más rápido.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo pides los tres cambios?',
        o: [
          ['Los tres en un mensaje, con Claude trabajando solo hasta el final', false, 'Si algo sale mal no sabrás cuál de los tres lo causó, ni tendrás un punto bueno al que volver. Sesión 1.'],
          ['Uno cada vez: plan, cambio, prueba y commit antes de pasar al siguiente', true, 'Cada cambio termina comprobado y guardado; si el segundo falla, el primero sigue intacto. Sesión 1.'],
          ['Los pides uno a uno pero sin probar nada hasta el final, para no perder tiempo', false, 'Sin comprobar entre pasos los errores se acumulan igual: lo pequeño es el cambio y también la comprobación. Sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Pasos pequeños', minutos: 10,
      titulo: 'Por qué se trabaja en pasos pequeños (y qué es un ciclo)',
      pregunta: '¿Por qué no pedir todo de golpe, y qué hace falta para trabajar paso a paso?',
      problema: 'Los tres cambios del script de nómina podrían pedirse juntos. Antes de decidir, necesitas entender qué se gana pidiéndolos uno a uno y qué herramientas hacen que sea barato hacerlo.',
      idea: [
        'Piensa en <strong>una partida de videojuego con puntos de guardado</strong>. Si guardas antes de cada jefe y pierdes, vuelves al último guardado y pierdes cinco minutos. Si solo guardaste al empezar el juego, pierdes la tarde. Trabajar con Claude Code es igual: cada cambio es un tramo de la partida, y lo que te salva es <strong>guardar justo después de cada tramo que ha salido bien</strong>.',
        'A ese ritmo se le llama <strong>ciclo de trabajo</strong>, y tiene cuatro golpes: <strong>planificar</strong> (Claude propone cómo lo haría y tú lo lees antes de que toque nada), <strong>cambiar</strong> (hace una sola cosa), <strong>probar</strong> (se comprueba con algo que dé «pasa» o «falla», no con «parece bien») y <strong>guardar</strong> (un <strong>commit</strong>, es decir, una versión guardada con nota que ya conoces de 13.5). Al ciclo corto, repetido, se le llama <strong>trabajo iterativo</strong> (en inglés, <em>iterating</em>): se avanza dando muchas vueltas pequeñas, no una vuelta enorme.',
      ],
      visual: { tipo: 'flujo', titulo: 'El ciclo: cuatro golpes, una vuelta por cambio', items: [
        ['Planificar', 'Claude propone; tú lees y corriges antes de que se toque nada.'],
        ['Cambiar', 'Una sola cosa, con un encargo claro.'],
        ['Probar', 'Algo que dé pasa o falla, y evidencia en pantalla.'],
        ['Guardar', 'Commit con nota; si va mal, vuelves aquí.'],
      ] },
      porDentro: [
        'Hay dos razones prácticas. La primera es la <strong>causa</strong>: si cambias tres cosas y falla, el error puede estar en cualquiera de las tres y en cómo interactúan; con un cambio por vuelta, el culpable es siempre el último. La segunda es la <strong>conversación</strong>: Claude lee todo lo que ha pasado en la sesión (su <strong>contexto</strong>, que ya conoces de 01.2). Una sesión con tres tareas mezcladas arrastra las tres en cada respuesta, y la documentación recomienda limpiarla entre tareas no relacionadas.',
        'Claude Code te ofrece dos redes de seguridad, de tamaño distinto. La pequeña son los <strong>puntos de control</strong> (<em>checkpoints</em>): antes de cada mensaje tuyo guarda una copia de los archivos que Claude va a editar, y puedes volver a ella con <code>/rewind</code>. La grande es <strong>Git</strong>: los commits son permanentes, se comparten y no caducan. La documentación lo dice con claridad: los puntos de control son para recuperarse rápido dentro de una sesión y no sustituyen al control de versiones. Los usarás los dos, cada uno para lo suyo.',
      ],
      dilo: {
        termino: 'Iteración corta con punto de retorno', en: 'small iterations with a rollback point',
        define: 'Trabajar con cambios pequeños, cada uno comprobado y guardado en una versión a la que se puede volver, de modo que un error cuesta un paso y no una jornada.',
        equipo: 'Vamos a hacerlo de uno en uno: cambio, prueba y versión guardada, y solo entonces el siguiente.',
        tecnico: 'Una tarea por rama o por commit, con comprobación automática entre pasos y commits atómicos que permitan revertir un cambio sin afectar al resto.',
        direccion: 'Entregamos por incrementos verificados: si uno falla, perdemos horas, no la semana, y siempre hay una versión buena a la que volver.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los cuatro golpes de un ciclo de trabajo con Claude Code.',
          pasos: [
            ['Planificar: leer el plan que propone Claude antes de que toque nada', 'es lo más barato de corregir: aún no se ha cambiado nada.'],
            ['Cambiar: un solo cambio con un encargo claro', 'si es uno, el culpable de cualquier fallo es evidente.'],
            ['Probar: ejecutar una comprobación que dé pasa o falla', 'sin comprobar, «parece bien» no es evidencia.'],
            ['Guardar: hacer un commit con una nota', 'fija el punto bueno al que volver si el siguiente cambio sale mal.'],
          ] },
        { tipo: 'clasificar', p: '¿Es una red de seguridad pequeña (punto de control) o grande (Git)?',
          cajas: ['Punto de control (/rewind)', 'Git (commit)'],
          items: [
            ['Quieres volver a cómo estaban los archivos hace tres mensajes, dentro de la misma sesión', 0, 'Es recuperación rápida de sesión.'],
            ['Quieres que la versión buena de hoy siga existiendo dentro de un mes y la vea tu compañero', 1, 'Los commits son permanentes y se comparten.'],
            ['Un archivo lo cambió solo un comando de terminal, nunca Claude con sus herramientas de edición', 1, 'Ese archivo no lo rastrea el punto de control: solo Git lo recupera.'],
          ] },
      ],
      llevate: 'Ciclo = planificar, cambiar, probar y guardar, una vuelta por cada cambio. Los puntos de control (/rewind) recuperan dentro de la sesión; Git guarda de forma permanente. Con un cambio por vuelta, el culpable de un fallo siempre es el último.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 14,
      recuerda: { h: 'terminado',
        p: 'Según 01.0, ¿qué debe llevar un encargo cuando tú vas a estar menos en el bucle?',
        r: 'Cuanto menos estés, más debe llevar: terminado cuando…, qué no tocar, plan antes de actuar e informe final.' },
      titulo: 'Las siete órdenes del ciclo, una a una y con ejemplos',
      pregunta: '¿Qué escribo exactamente en cada golpe del ciclo y qué debo ver en pantalla?',
      problema: 'Primer cambio del script de nómina: aceptar diferencias de menos de un céntimo por redondeo. Vamos a recorrer el ciclo con comandos y prompts reales, uno por golpe.',
      idea: [
        'Antes de empezar, <strong>deja el terreno limpio</strong>: en la terminal, dentro de la carpeta del proyecto, escribe <code>git status</code>. Si dice que no hay nada que guardar, estás en un punto limpio, y cualquier cosa que aparezca después es obra de este cambio. Después arranca Claude Code con <code>claude</code>. Si te sirve, ponle nombre a la sesión: <code>claude -n cuadre-redondeo</code>; así la encontrarás luego por su nombre.',
        'Ahora, un golpe a la vez. <strong>1 · Planificar</strong>: activa el <strong>modo plan</strong> (<em>plan mode</em>), en el que Claude lee tus archivos y propone un plan pero no edita hasta que lo apruebes. Se activa pulsando <code>Mayús+Tab</code> hasta que la barra de estado muestre «⏸ plan mode on», arrancando con <code>claude --permission-mode plan</code>, o escribiendo <code>/plan</code> delante de tu mensaje. <strong>2 · Cambiar</strong>: aprueba el plan y deja que lo haga. <strong>3 · Revisar y probar</strong>: escribe <code>/diff</code> para ver exactamente qué líneas han cambiado, y pide la comprobación con su salida. <strong>4 · Guardar</strong>: <code>git add</code> y <code>git commit</code>, o pídeselo a Claude.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las órdenes del ciclo', ancho: 760, cab: ['Para qué', 'Qué escribes', 'Qué debes ver'], filas: [
        ['Partir de un punto limpio', 'git status', '«nothing to commit, working tree clean» (árbol limpio)'],
        ['Pensar antes de tocar', 'Mayús+Tab, o /plan al empezar el mensaje', '«⏸ plan mode on» y un plan escrito'],
        ['Ver qué ha cambiado', '/diff', 'Las líneas añadidas y quitadas, archivo por archivo'],
        ['Guardar el punto bueno', 'git add . y git commit -m "nota"', 'Un commit nuevo en git log'],
      ] },
      porDentro: [
        'En el modo plan, la documentación avisa de un matiz: Claude puede leer archivos y ejecutar comandos para explorar, y la edición con sus herramientas de archivo queda bloqueada hasta que aprobes; pero un comando de terminal lanzado durante la planificación podría cambiar archivos según cómo esté configurada la sesión. Por eso en un proyecto real el plan se lee, no solo se aprueba. Al terminar, Claude ofrece tres salidas: aprobar y que edite con confirmaciones («Yes, manually approve edits»), aprobar y que siga más suelto («Yes, and use auto mode» o «Yes, auto-accept edits», según tu instalación), o seguir planificando («No, keep planning»). Con <code>Ctrl+G</code> abres el plan en tu editor para retocarlo.',
        'Para <strong>deshacer</strong> tienes tres niveles según lo que haya pasado. Si Claude va por mal camino mientras trabaja, pulsa <code>Esc</code>: detiene la acción y conserva lo hecho. Si ya terminó y no te gusta, escribe <code>/rewind</code> (o pulsa <code>Esc</code> dos veces con el campo de escribir vacío) y elige a qué mensaje volver y qué restaurar: el código, la conversación o ambos («Restore code», «Restore conversation», «Restore code and conversation»). Y si ya hiciste commit, Git. Cuidado con un límite: <code>/rewind</code> solo rastrea lo que editó Claude con sus herramientas de edición (y lo que un comando cambió después en esos mismos archivos); un archivo que solo tocó la terminal, o lo que editó un subagente, no se restaura, y restaurar puede pisar cambios que hayas hecho a mano. De ahí la regla: <strong>haz commit antes de arriesgar</strong>.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Primer cambio: tolerancia de un céntimo, de principio a fin',
        situacion: 'Proyecto de práctica con datos ficticios, ya con git iniciado y un commit anterior. Las dos primeras líneas son de terminal; las demás, dentro de Claude Code.',
        decisiones: [
          ['¿Cómo empiezo?', 'Con git status limpio y Claude en modo plan: así el primer paso es leer, no editar.'],
          ['¿Cómo pido el cambio?', 'Con el criterio de terminado dentro del prompt: qué debe cambiar, qué no debe tocarse y con qué se comprueba.'],
          ['¿Qué miro del plan antes de aprobar?', 'Que toca solo la función de comparación, que no cambia el formato de salida y que incluye la comprobación.'],
          ['¿Qué hago al acabar?', '/diff para ver cada línea, la prueba con su salida en pantalla y, solo si pasa, commit.'],
        ],
        resultado: { donde: 'agente', nombre: 'El primer ciclo, paso a paso (datos ficticios)',
          texto: '# Terminal\ngit status\nclaude -n cuadre-redondeo\n\n# Dentro de Claude Code (modo plan: Mayús+Tab o empieza el mensaje con /plan)\n/plan Quiero que cuadre_nomina.py acepte como iguales las diferencias de menos de 0,01 EUR entre nomina_exportacion.csv y contabilidad.csv.\nTERMINADO CUANDO: la función que compara importes usa Decimal (no float), las diferencias menores que 0,01 ya no aparecen en el listado y las demás siguen apareciendo igual que antes.\nNO TOCAR: el formato del listado de salida ni el resto de funciones.\nCOMPRUEBA CON: python -m pytest tests/test_cuadre.py y enséñame el comando y su salida.\nPrimero propón el plan, con los archivos que tocarías; no edites nada hasta que yo lo apruebe.\n\n# Tras leer el plan y aprobarlo con «Yes, manually approve edits»\n/diff\n\n# Si la prueba pasa, en la terminal\ngit add cuadre_nomina.py tests/test_cuadre.py\ngit commit -m "Tolerancia de 0,01 EUR en la comparacion de importes"' },
        clave: 'El prompt lleva el criterio de terminado (01.0): qué cambia, qué no se toca y con qué se comprueba. Sin eso, el ciclo no tiene un «pasa o falla».' },
      dilo: {
        termino: 'Diff', en: 'diff (difference)',
        define: 'La lista exacta de lo que ha cambiado entre dos versiones de un archivo: las líneas quitadas y las añadidas.',
        equipo: 'Antes de guardar, revisemos el diff: así vemos justo qué líneas ha tocado Claude, no solo lo que dice que ha hecho.',
        tecnico: 'Revisión del diff del árbol de trabajo (/diff o git diff) antes de stagear; commits pequeños con un cambio lógico cada uno.',
        direccion: 'Cada cambio se revisa línea a línea antes de guardarse, igual que se revisa un asiento antes de contabilizarlo.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Claude Code acaba de editar tres archivos y el resultado no te gusta. Aún no has hecho commit. ¿Qué haces?',
          o: [
            ['Pulsas Esc dos veces (o escribes /rewind) y eliges restaurar el código a antes de ese mensaje', true, 'Es justo para esto: vuelves al punto de control anterior, y el menú te deja elegir código, conversación o ambos.'],
            ['Cierras la terminal para que olvide los cambios', false, 'Los cambios ya están en los archivos: cerrar no los deshace.'],
            ['Le pides que «lo deje como estaba» sin comprobar nada más', false, 'Puede olvidar un archivo; /rewind o Git son las vías fiables, y se comprueba con /diff.'],
          ] },
        { tipo: 'detectar', p: '¿Qué línea del plan de Claude para el cambio de tolerancia debería frenarte antes de aprobar?',
          lineas: [
            '1. Leer la función comparar_importes en cuadre_nomina.py',
            '2. Convertir los importes a Decimal y aplicar tolerancia de 0,01',
            '3. Reescribir también el formato de salida del listado «para que quede más claro»',
            '4. Ejecutar tests/test_cuadre.py y mostrar la salida',
          ],
          fallo: 2, porque: 'Tocar el formato de salida no se pidió: es un cambio de alcance que mezcla dos cambios en uno y rompe lo que Finanzas ya usa.', arreglo: 'Pedir «No, keep planning» y recordar «no tocar el formato del listado».' },
      ],
      llevate: 'git status limpio, modo plan (Mayús+Tab, /plan o --permission-mode plan), prompt con criterio de terminado, /diff, prueba con su salida y commit. Para deshacer: Esc detiene, /rewind (o Esc Esc) vuelve atrás dentro de la sesión y Git guarda de forma permanente. Haz commit antes de arriesgar.',
    },
    {
      id: 's3', corto: 'Retomar y limpiar', minutos: 10,
      titulo: 'Conversaciones largas: /clear, /compact y retomar sesiones',
      pregunta: '¿Cuándo sigo en la misma conversación, cuándo la resumo y cuándo empiezo de nuevo?',
      problema: 'Has hecho el primer cambio y su commit. Quedan dos, y mañana seguirás. La conversación ya es larga y mezcla cosas; hay que decidir qué hacer con ella.',
      idea: [
        'La conversación de Claude Code tiene un tamaño límite, el <strong>contexto</strong> (lo que Claude «tiene delante»), y además cada mensaje relee todo lo anterior. Por eso hay tres herramientas con funciones distintas. <code>/clear</code> abre una <strong>conversación nueva y vacía</strong>: es el reset. Lo hace sin perder nada, porque la anterior queda guardada y se recupera con <code>/resume</code>. <code>/compact</code> <strong>resume la conversación actual</strong> para liberar espacio sin cambiar de tema; puedes darle un foco, por ejemplo <code>/compact conserva los cambios hechos y los comandos de prueba</code>. Y <code>/context</code> te enseña qué está ocupando el espacio.',
        'Para <strong>retomar otro día</strong>: <code>claude --continue</code> reabre la última sesión de esa carpeta; <code>claude --resume</code> te deja elegir de una lista; <code>claude --resume nombre</code> abre la que nombraste con <code>-n</code> o con <code>/rename</code>. Todas estas sesiones se guardan <strong>por carpeta de proyecto</strong>, así que si no ves la que buscas, comprueba que estás en la carpeta correcta. Regla práctica: <strong>una tarea, una conversación</strong>; al empezar otra, <code>/clear</code>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué hago con la conversación', ancho: 760, cab: ['Situación', 'Qué haces', 'Lo que pasa'], filas: [
        ['Empiezas una tarea distinta de la anterior', '/clear (puedes darle nombre: /clear cuadre-redondeo)', 'Contexto vacío; la anterior queda guardada y se recupera con /resume'],
        ['Misma tarea, pero la conversación se ha hecho larga', '/compact con foco', 'Resumen de lo hecho; sigues en la misma sesión'],
        ['Vuelves mañana a la misma tarea', 'claude --continue (o --resume nombre)', 'Reabre la sesión con su historial'],
        ['Llevas dos correcciones fallidas', '/clear y un prompt mejor', 'Sin los dos intentos fallidos delante'],
      ] },
      porDentro: [
        'La documentación de buenas prácticas da una regla concreta: <strong>tras dos correcciones que no funcionan, haz <code>/clear</code> y escribe un prompt mejor</strong> que incluya lo aprendido, en vez de una tercera corrección. Una conversación con dos intentos fallidos delante hace que Claude siga releyéndolos; un prompt nuevo con lo que ya sabes funciona casi siempre mejor. Es la misma idea de «diagnostica antes de corregir» (02.2): el segundo fallo es información, no motivo para repetir.',
        'Dos avisos. Primero, un <code>/compact</code> es un resumen: lo que no entre en él deja de estar «a la vista» de Claude, así que lo importante (decisiones, comandos de prueba, qué no tocar) conviene tenerlo escrito en el <strong>CLAUDE.md</strong> del proyecto (05.2), que Claude vuelve a cargar al empezar cada sesión. Segundo, al retomar con <code>--continue</code> o <code>--resume</code> la documentación indica que ciertas opciones de arranque (por ejemplo, servidores MCP o directorios añadidos) hay que volver a pasarlas, porque no se restauran solas.',
      ],
      dilo: {
        termino: 'Contexto fresco', en: 'fresh context',
        define: 'Empezar una conversación nueva con solo lo necesario para la tarea, en lugar de arrastrar el historial de tareas anteriores o de intentos fallidos.',
        equipo: 'Cuando cambiamos de tarea o llevamos dos intentos fallidos, empezamos conversación nueva: sale mejor y cuesta menos.',
        tecnico: '/clear entre tareas no relacionadas, /compact con foco dentro de una misma tarea y el conocimiento estable en CLAUDE.md para que sobreviva a cualquier reinicio.',
        direccion: 'Una sesión mezclada cuesta más y rinde menos; separar tareas es una medida de coste y de calidad a la vez.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué haces en cada situación?',
          cajas: ['/clear', '/compact con foco', 'claude --continue'],
          items: [
            ['Terminaste el cambio de tolerancia y ahora vas a empezar el de centros de coste', 0, 'Tarea distinta: contexto vacío.'],
            ['Estás a media tarea de centros de coste y la conversación se ha hecho muy larga', 1, 'Misma tarea: resumes y conservas lo importante.'],
            ['Es lunes y quieres seguir con lo que dejaste el viernes en esa carpeta', 2, 'Reabre la última sesión del directorio actual.'],
          ] },
        { tipo: 'elegir', p: 'Has corregido dos veces que Claude use float en vez de Decimal y sigue haciéndolo. ¿Qué haces?',
          o: [
            ['Una tercera corrección, esta vez en mayúsculas', false, 'Más gritos no añaden información; la conversación ya contiene dos fallos que Claude relee.'],
            ['/clear y un prompt nuevo que diga qué usar, por qué (redondeo en dinero) y con qué se comprueba', true, 'Es la regla de la documentación: tras dos correcciones fallidas, empezar limpio con un prompt mejor.'],
            ['Cambiar de modelo sin cambiar nada más', false, 'El problema es la información del prompt y el historial, no necesariamente el modelo.'],
          ] },
      ],
      llevate: 'Una tarea, una conversación: /clear al cambiar de tarea o tras dos correcciones fallidas; /compact con foco para seguir en la misma; claude --continue o --resume para retomar. Lo que no puede perderse va en CLAUDE.md.',
    },
    {
      id: 's4', corto: 'Con criterio', minutos: 14,
      recuerda: { h: 'imponer',
        p: 'Según 05.2, ¿qué diferencia hay entre una regla escrita en CLAUDE.md y algo que aplica el sistema?',
        r: 'Lo que lee el modelo se puede pasar por alto; lo que aplica el sistema (permisos, bloqueos, validación), no. Para lo inaceptable, un candado.' },
      titulo: 'El ritmo de un proyecto real: criterio de terminado y un cambio de nómina de principio a fin',
      pregunta: '¿Cómo se ve un ciclo completo y bien hecho en un proyecto donde un error cuesta dinero?',
      problema: 'Segundo cambio del cuadre de nómina: separar las diferencias por centro de coste. Esta vez hay un riesgo real: una exportación con centros de coste vacíos puede hacer que desaparezcan filas del listado y que el cuadre «salga» sin cuadrar.',
      idea: [
        'En un proyecto real cada cambio entra con su <strong>criterio de terminado</strong> escrito antes de empezar: qué debe cumplirse, con qué se comprueba y qué no debe cambiar. Para un cuadre de nómina, el criterio nunca es «parece bien»: es <strong>«el total por centros de coste suma exactamente el total sin separar, y ninguna fila de la exportación se pierde»</strong>. Una frase así se convierte en una prueba que pasa o falla, y esa prueba es el árbitro.',
        'El ritmo habitual de un día de trabajo queda así: <strong>una rama por cambio</strong> (para que el cambio vaya aparte de lo demás), <strong>plan leído antes de aprobar</strong>, <strong>cambio pequeño</strong>, <strong>prueba con salida a la vista</strong>, <strong>/diff leído línea a línea</strong>, <strong>commit con una nota que explique el porqué</strong> y <strong>conversación nueva</strong> para el siguiente. Y una regla de escala: cuanto más dinero o más personas dependan del resultado, más peso tiene que tener la comprobación y menos la confianza.',
      ],
      porDentro: [
        'Hay cosas que no deben depender de que te acuerdes. Si el «ninguna fila se pierde» es inaceptable, no basta con escribirlo en el prompt: se convierte en una <strong>prueba automática</strong> que corre siempre, o en una regla que bloquea el commit si falla (los <strong>hooks</strong> de Claude Code, que se estudian en 06.11, sirven para eso). Es el hábito de «lo que no puede fallar se impone»: un candado, no un deseo.',
        'Sobre las ramas y el rewind: haz el commit del paso anterior antes de pedir el siguiente. Si el cambio sale mal, <code>/rewind</code> deshace lo que editó Claude, y si ya hay mezcla con cambios tuyos a mano o de otra sesión, recuerda que restaurar puede pisarlos; el commit anterior es tu garantía. Y cuando dejes a Claude más tiempo solo (más autonomía), el criterio de terminado y el «qué no tocar» deben ser más estrictos, no menos: es lo que se retoma en el tema 10.1.',
      ],
      recorrido: {
        titulo: 'Separar por centro de coste en el cuadre de nómina, de principio a fin',
        situacion: 'Proyecto de práctica con datos ficticios: nomina_exportacion.csv (con un centro de coste vacío sembrado a propósito), contabilidad.csv, cuadre_nomina.py y tests/test_cuadre.py. Ya está hecho y guardado el cambio de tolerancia. Se trabaja en una rama aparte.',
        pasos: [
          ['Tú', 'Punto de partida limpio y rama nueva',
            'git status\ngit switch -c cuadre-por-centro\nclaude -n cuadre-por-centro',
            'Terreno limpio y una rama para este cambio: si sale mal, se descarta la rama entera y el resto no se entera. Nombrar la sesión permite volver con claude --resume cuadre-por-centro.'],
          ['Tú', 'Planificar con criterio de terminado y qué no tocar',
            '/plan Contexto: cuadre_nomina.py compara nomina_exportacion.csv con contabilidad.csv y lista diferencias por empleado.\nTarea: añadir una columna centro_coste al listado y una sección de subtotales por centro de coste.\nTERMINADO CUANDO: (1) la suma de los subtotales por centro de coste es exactamente igual al total sin separar; (2) ninguna fila de la exportación desaparece del listado, tenga o no centro de coste; (3) las filas sin centro de coste aparecen agrupadas bajo «SIN CENTRO», no se descartan; (4) las pruebas existentes siguen pasando.\nNO TOCAR: la lógica de tolerancia de 0,01 EUR, el formato de las columnas que ya existen ni los archivos de entrada.\nCOMPRUEBA CON: añadir una prueba en tests/test_cuadre.py para los puntos (1), (2) y (3) y ejecutar python -m pytest. Enséñame el comando y la salida completa.\nPrimero propón el plan con los archivos que tocarías y los casos de prueba. No edites nada hasta que yo lo apruebe.',
            'El criterio de terminado convierte el riesgo del encargo (filas que se pierden) en pruebas concretas. La instrucción final (no edites hasta que apruebe) cumple lo que enseña 01.0.'],
          ['Claude', 'Plan que devuelve (resumen)',
            'Archivos: cuadre_nomina.py (función agrupar_por_centro) y tests/test_cuadre.py (3 pruebas nuevas).\nPlan: 1) agrupar con un diccionario por centro; 2) calcular subtotales con Decimal; 3) pruebas: suma de subtotales igual al total, número de filas igual antes y después, centro vacío agrupado en «SIN CENTRO».\nNota: la exportación de prueba tiene 2 filas sin centro de coste.',
            'El plan ya menciona el caso trampa (filas sin centro). Si no lo hubiera mencionado, sería el momento de decir «No, keep planning» y añadirlo.'],
          ['Tú', 'Aprobar con confirmaciones y revisar el diff',
            'Eliges «Yes, manually approve edits». Cuando termina:\n/diff',
            'Aprobar con confirmaciones te deja ver cada edición. En el diff buscas lo que no se pidió: cambios en la tolerancia, en el formato o en archivos de entrada.'],
          ['Claude', 'Resultado de la prueba (salida)',
            'python -m pytest tests/test_cuadre.py\nFAILED test_filas_sin_centro: esperadas 120 filas, obtenidas 118\n2 failed, 5 passed',
            'La prueba sembrada ha cazado el fallo: el código descartaba las filas sin centro de coste. Sin esta prueba, el listado habría salido «bien» con dos empleados menos.'],
          ['Tú', 'Corregir sin acumular: Esc, diagnóstico y una sola corrección',
            'Cambia el agrupado: las filas con centro de coste vacío deben ir a «SIN CENTRO» en vez de descartarse. Mantén lo demás igual y vuelve a ejecutar las pruebas.',
            'Es la primera corrección. Si fallase una segunda vez, la regla es /clear y un prompt nuevo con lo aprendido, no una tercera corrección. Aquí pasa a la primera.'],
          ['Claude', 'Resultado tras la corrección',
            'python -m pytest tests/test_cuadre.py\n7 passed\nSubtotales por centro: suma 1.482.311,40 EUR = total sin separar 1.482.311,40 EUR. Filas: 120 = 120.',
            'Evidencia en pantalla: comando, salida y las dos igualdades del criterio de terminado. Ya hay un «pasa» que no depende de que Claude lo diga.'],
          ['Tú', 'Guardar, limpiar y pasar al siguiente',
            'git add cuadre_nomina.py tests/test_cuadre.py\ngit commit -m "Subtotales por centro de coste; las filas sin centro van a SIN CENTRO"\n\n/clear cuadre-por-centro',
            'Una nota que explica el porqué, no solo el qué. /clear con nombre guarda la conversación etiquetada y deja el contexto vacío para el tercer cambio (la hoja de resumen).'],
        ],
        clave: 'Rama aparte, criterio de terminado convertido en pruebas, plan leído, diff revisado, evidencia en pantalla, un solo intento de corrección, commit con el porqué y conversación nueva para el siguiente cambio.',
      },
      dilo: {
        termino: 'Criterio de aceptación', en: 'acceptance criteria',
        define: 'Las condiciones concretas y comprobables que debe cumplir un cambio para darse por terminado, escritas antes de empezar.',
        equipo: 'Antes de pedirlo dejamos escrito cuándo está terminado: qué cifras tienen que cuadrar y qué no puede cambiar.',
        tecnico: 'Criterios de aceptación expresados como pruebas automáticas (pytest) que se ejecutan en cada cambio y que cubren los casos límite sembrados, como filas con campos vacíos.',
        direccion: 'No damos por bueno un cambio porque lo diga la herramienta, sino porque pasa unas comprobaciones que fijamos antes: es lo que reduce el riesgo de error en el cierre.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Es el día del cierre. Claude ha hecho el cambio de centros de coste, las pruebas pasan, pero el /diff muestra que también ha modificado la función de tolerancia «para simplificarla». ¿Qué haces?',
          datos: [
            ['Pruebas', 'Pasan todas (7 de 7)'],
            ['Diff', 'Incluye un cambio no pedido en la tolerancia de 0,01 EUR'],
            ['Riesgo', 'Cifras de nómina que verá Finanzas'],
            ['Estado de git', 'Último commit bueno hace una hora'],
          ],
          o: [
            ['Aprobar: las pruebas pasan y el cierre es hoy', false, 'Que pasen las pruebas existentes no prueba que el cambio no pedido sea correcto: la tolerancia es lógica de dinero.'],
            ['Restaurar solo el código con /rewind (o git restore del archivo), pedir el cambio de nuevo con «no tocar la tolerancia» y revisar el diff otra vez', true, 'Deshaces lo que no se pidió con una red de seguridad, repites con el límite explícito y vuelves a verificar el diff.'],
            ['Dejarlo y avisar a Finanzas de que hay un cambio en la tolerancia', false, 'Pasarle a otro el riesgo de un cambio que nadie pidió no es una decisión de ingeniería.'],
          ],
          experto: 'El alcance se revisa en el diff, no se confía en las pruebas. Lo no pedido se deshace y se repite el encargo con el «qué no tocar» más explícito.' },
        { tipo: 'auditar', p: 'Esta es la forma en la que alguien trabaja con Claude Code un día de cierre. Hay cuatro fallos.',
          lineas: [
            'Pide los tres cambios del script en un solo mensaje: «haz todo y avísame».',
            'Aprueba el plan sin leerlo para ir más rápido.',
            'Ve que las pruebas «han pasado» porque Claude lo dice, sin ver la salida.',
            'Hace un único commit al final del día con todo: «cambios varios».',
          ],
          fallos: [
            [0, 'Tres cambios a la vez: si algo falla no se sabe cuál fue ni hay un punto bueno al que volver.', 'Un cambio por ciclo, con su prueba y su commit.'],
            [1, 'Aprobar sin leer el plan es la forma más barata de perder el control: el error aún no existe y es cuando más fácil se corrige.', 'Leer el plan, comprobar archivos y casos, y pedir «No, keep planning» si falta algo.'],
            [2, 'Sin evidencia no hay comprobación: «han pasado» no es lo mismo que ver el comando y su salida.', 'Pedir siempre el comando ejecutado y su salida completa.'],
            [3, 'Un solo commit de «cambios varios» impide revertir un cambio sin perder los otros.', 'Un commit por cambio, con una nota que explique el porqué.'],
          ] },
      ],
      llevate: 'Cada cambio entra con su criterio de terminado convertido en pruebas, plan leído, /diff revisado, evidencia en pantalla, un solo intento de corrección, commit con el porqué y conversación nueva para el siguiente. Cuanto más cuesta un error, más peso tiene la comprobación.',
    },
  ],

  taller: {
    intro: 'Dos escenarios para decidir el ritmo, una auditoría de un día de trabajo mal llevado y un prompt de cambio que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Educación. Un script calcula la nota final de un grupo a partir de las notas parciales y quieres cambiar el redondeo de las medias. Mañana se publican las actas.',
        datos: [
          ['Cambio', 'Redondear la media a una décima, no a la unidad'],
          ['Riesgo', 'Las actas son documentos oficiales'],
          ['Comprobación disponible', 'Un Excel de actas del curso pasado con el resultado correcto'],
          ['Estado', 'Script en git, último commit bueno'],
        ],
        o: [
          ['Pedirlo, ejecutar con los alumnos de este curso y publicar si «se ve bien»', false, 'No hay un resultado de referencia con el que comparar: «se ve bien» no es comprobación.'],
          ['Rama aparte, plan leído, criterio de terminado «reproduce exactamente las actas del curso pasado salvo en el redondeo», prueba con esa referencia, /diff y commit', true, 'Aprovecha una referencia conocida como árbitro y deja un punto bueno al que volver.'],
          ['Pedir todo, incluido «mejorar el script», en un solo mensaje para aprovechar la sesión', false, 'Mezclar la mejora con un cambio sensible quita la causa clara de cualquier diferencia.'],
        ],
        experto: 'Cuando hay una referencia correcta, se convierte en la prueba. Y con documentos oficiales, un cambio por ciclo y un commit por cambio.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. Llevas dos horas en una sesión con tres tareas mezcladas (un informe de variaciones, una corrección de formato y un cálculo de intereses) y Claude empieza a confundir datos de unas con otras.',
        datos: [
          ['Síntoma', 'Aplica el formato de una tarea a otra y mezcla cifras'],
          ['Tareas', 'Tres sin relación'],
          ['Pendiente', 'Terminar el cálculo de intereses'],
          ['Guardado', 'Informe y formato ya tienen commit'],
        ],
        o: [
          ['/compact y seguir con las tres cosas en la misma conversación', false, 'Un resumen de tres tareas mezcladas conserva la mezcla.'],
          ['/clear con nombre para guardar la conversación, y un prompt nuevo solo del cálculo de intereses con lo que importa de lo hecho', true, 'Las tareas no están relacionadas y las otras dos ya están guardadas: contexto vacío y un encargo limpio.'],
          ['Seguir y corregir cada confusión según aparece', false, 'Cada corrección añade ruido a una conversación que ya arrastra tres tareas.'],
        ],
        experto: 'Tareas distintas, conversaciones distintas. Con lo anterior ya guardado en commits, empezar limpio no pierde nada.' },
      { tipo: 'auditar', p: 'Auditoría · Este prompt de cambio para el cuadre de nómina tiene cuatro fallos.',
        lineas: [
          'Mejora el script de cuadre y añade lo de los centros de coste.',
          'Arregla también lo que veas mal por el camino.',
          'Hazlo directamente, no hace falta que me enseñes el plan.',
          'Cuando acabes dime si ha ido bien.',
        ],
        fallos: [
          [0, 'No dice qué debe cambiar ni cómo se sabrá que está bien: «mejora» y «lo de los centros» no son comprobables.', 'Describir el cambio concreto y el criterio de terminado.'],
          [1, '«Lo que veas mal» abre el alcance a cualquier cosa, en un script de dinero.', 'Un «no tocar» explícito: tolerancia, formato y archivos de entrada.'],
          [2, 'Renuncia al plan, que es lo más barato de corregir.', 'Pedir el plan primero y aprobarlo.'],
          [3, 'Se fía de lo que diga Claude en vez de una evidencia.', 'Pedir el comando de prueba y su salida completa.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este prompt de cambio para que se pueda trabajar en ciclo.',
        original: 'Añade lo de separar por centro de coste al script de nómina.',
        modelo: 'Contexto: cuadre_nomina.py compara nomina_exportacion.csv con contabilidad.csv y lista diferencias por empleado.\nTarea: añadir columna centro_coste y subtotales por centro.\nTERMINADO CUANDO: la suma de subtotales es igual al total sin separar, ninguna fila se pierde (las que no tienen centro van a «SIN CENTRO») y las pruebas existentes pasan.\nNO TOCAR: la tolerancia de 0,01 EUR, el formato de las columnas existentes ni los archivos de entrada.\nCOMPRUEBA CON: pruebas nuevas en tests/test_cuadre.py y python -m pytest; enséñame el comando y la salida.\nPrimero propón el plan; no edites hasta que lo apruebe.',
        mira: [
          'Un criterio de terminado concreto y comprobable, con el caso límite (filas sin centro).',
          'Un «no tocar» que acota el alcance en un script con dinero.',
          'La comprobación con su evidencia visible, no «dime si ha ido bien».',
          'Plan primero: no se edita hasta aprobar.',
        ] },
    ],
  },

  practica: [
    ['Haz tu primer ciclo completo en un proyecto de práctica', 'En una carpeta con git iniciado (o creada ahora con git init), pide a Claude Code un cambio pequeño: plan, aprobación, /diff, prueba y commit. Anota qué viste en el plan y qué mirarías distinto la próxima vez.', 20],
    ['Practica deshacer sin miedo', 'Pide a Claude un cambio que no necesitas en un archivo de práctica, déjalo hacerlo y vuelve atrás con /rewind (o Esc Esc), eligiendo «Restore code». Después comprueba con git status que quedó como estaba. Anota qué restauró y qué no.', 15],
    ['Opcional: retoma una sesión por nombre', 'Arranca con claude -n nombre-de-prueba, haz una pregunta, sal, y vuelve con claude --resume nombre-de-prueba. Después prueba /clear con nombre y recupera la conversación con /resume.', 10],
  ],
  entregable: {
    titulo: 'Un cambio real en ciclo, con su criterio de terminado y su evidencia',
    enunciado: 'Elige un cambio pequeño en un script o proyecto tuyo (real o de práctica, de cualquier ámbito) y llévalo por un ciclo completo con Claude Code. Entrega la ficha del cambio: el prompt con criterio de terminado, el plan que leíste y qué corregiste, la evidencia de la prueba, el diff revisado, el commit y lo que harías con la conversación después.',
    entrega: [
      'El prompt del cambio con criterio de terminado, qué no tocar y cómo se comprueba.',
      'Qué mirabas en el plan y si pediste algún ajuste antes de aprobar.',
      'La evidencia de la prueba (comando y salida) y lo que viste en el /diff.',
      'El mensaje de commit y la decisión sobre la conversación (/clear, /compact o seguir), con el motivo.',
    ],
    rubrica: [
      ['Criterio de terminado', 'Dice «que funcione» o «que quede bien».', 'Condiciones comprobables y un «no tocar» explícito.', 'Y convierte el criterio en una prueba que cubre un caso límite sembrado.'],
      ['Plan y revisión', 'Aprueba sin leer el plan ni mirar el diff.', 'Lee el plan, revisa el /diff y pide ajustes si hacen falta.', 'Y detecta cambios de alcance no pedidos y los deshace con una red de seguridad.'],
      ['Evidencia y guardado', 'Se fía de que Claude diga que va bien; un commit de «cambios».', 'Pide comando y salida; un commit por cambio con nota.', 'Y la nota explica el porqué y hay un punto bueno anterior al que volver.'],
      ['Gestión de la conversación', 'Mezcla tareas en una sola sesión y sigue corrigiendo.', 'Usa /clear al cambiar de tarea y retoma con --continue o --resume.', 'Y decide /compact con foco o /clear tras dos correcciones fallidas, dejando lo estable en CLAUDE.md.'],
    ],
    revisar: 'Actúa como un revisor de calidad de una empresa que valora cómo una persona ha trabajado un cambio con un agente de código. Evalúa la ficha con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la ficha completa: prompt, plan, evidencia, diff, commit y decisión sobre la conversación]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿qué cambio de ritmo harías para que un error cueste menos la próxima vez?\nNo rehagas la ficha: señala.',
  },

  errores: [
    ['Pedir varios cambios en un mensaje y revisar solo al final.', 'Un cambio por ciclo: plan, cambio, prueba y commit, y después el siguiente.'],
    ['Aprobar el plan sin leerlo, o dar por buenas las pruebas porque Claude lo dice.', 'Leer el plan y pedir siempre el comando y su salida; el diff se revisa línea a línea.'],
    ['Confiar en /rewind como si fuera Git: no recupera archivos que solo tocó la terminal ni lo de subagentes, y puede pisar cambios tuyos.', 'Commit antes de arriesgar; /rewind para recuperarte dentro de la sesión.'],
    ['Seguir corrigiendo una tercera vez en una conversación llena de intentos fallidos o de tareas mezcladas.', '/clear y un prompt nuevo con lo aprendido; una tarea, una conversación.'],
  ],
  clave: {
    frases: [
      { cuando: 'Vas a pedir un cambio', frase: 'Primero propón el plan; no edites hasta que lo apruebe. Terminado cuando…; no toques…', evita: '«Hazlo y avísame».' },
      { cuando: 'Claude dice que ha terminado', frase: 'Enséñame el comando que has ejecutado y su salida completa.', evita: 'Aceptar «ya están las pruebas pasando».' },
      { cuando: 'Algo sale mal y aún no has hecho commit', frase: '/rewind o Esc Esc, restaurar el código al mensaje anterior, y compruebo con /diff y git status.', evita: 'Pedirle que «lo deje como estaba» sin comprobar.' },
      { cuando: 'Cambias de tarea o llevas dos correcciones fallidas', frase: '/clear y un prompt nuevo con lo que ya sé.', evita: 'Una tercera corrección sobre una conversación llena de fallos.' },
    ],
    ejemplos: [
      ['Añade lo de los centros de coste al script.', 'Añade columna centro_coste y subtotales. Terminado cuando la suma de subtotales iguale el total y ninguna fila se pierda. No toques la tolerancia. Comprueba con pytest y enséñame la salida. Primero el plan.', 'pides un cambio acotado, con criterio de terminado, evidencia y plan antes de editar.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Has terminado un cambio con su commit y vas a empezar otro sin relación. ¿Qué haces con la conversación?',
        o: [['/clear (con nombre si quieres recuperarla)', true, 'Tarea distinta: contexto vacío; la anterior queda guardada y se recupera con /resume.'], ['/compact, para que recuerde lo anterior', false, 'Resumir arrastra una tarea que ya no hace falta.'], ['Seguir en la misma sin más', false, 'Cada mensaje releería la tarea anterior: más coste y más confusión.']] },
      { tipo: 'detectar', p: '¿Qué línea de este plan de Claude debería frenarte antes de aprobar?',
        lineas: ['1. Leer la función que compara importes', '2. Aplicar la tolerancia de 0,01 con Decimal', '3. Cambiar también el nombre de las columnas del listado «por coherencia»', '4. Ejecutar las pruebas y mostrar la salida'],
        fallo: 2, porque: 'Cambiar nombres de columnas no se pidió y rompe lo que consumen otros.', arreglo: 'Pedir «No, keep planning» y añadir «no tocar el formato del listado».' },
    ],
  },
  chuleta: {
    titulo: 'El ciclo con Claude Code',
    puntos: [
      'Ciclo por cambio: git status limpio, plan (Mayús+Tab o /plan), cambio, prueba con salida, /diff y commit.',
      'Deshacer: Esc detiene; /rewind (o Esc Esc) vuelve atrás en la sesión; Git es permanente. Commit antes de arriesgar.',
      'Conversación: /clear al cambiar de tarea o tras dos correcciones fallidas; /compact con foco; claude --continue o --resume para retomar.',
    ],
    plantilla: 'Encargo de un cambio en ciclo (plan primero, criterio de terminado y prueba)',
  },
  entrevista: [
    ['¿Cómo trabajas con un agente de código para que un error no te cueste una jornada?',
     'Con ciclos cortos: un cambio por vuelta, planificado antes (modo plan), con un criterio de terminado escrito que se convierte en una prueba que pasa o falla, revisión del diff línea a línea y un commit por cambio. Así el culpable de un fallo es siempre el último cambio y hay un punto bueno al que volver. Para deshacer dentro de la sesión uso los puntos de control (/rewind), sabiendo que no sustituyen a Git.',
     'Que trabajes con método y comprobación, no por confianza, y que conozcas los límites de cada red de seguridad.'],
    ['¿Qué haces cuando el agente se equivoca dos veces seguidas en lo mismo?',
     'Dejo de corregir sobre esa conversación: la conversación ya contiene dos intentos fallidos que el modelo relee. Hago /clear y escribo un prompt mejor que incluya lo aprendido (qué usar, por qué y con qué se comprueba). Si el cambio se hizo mal, vuelvo atrás con /rewind o con el último commit bueno antes de reintentar.',
     'Criterio para detectar cuándo el problema es la información o el historial, no la insistencia.'],
    ['¿Para qué sirve y qué no hace /rewind en Claude Code?',
     'Restaura el código, la conversación o ambos a un punto anterior de la sesión, a partir de los puntos de control que se crean con cada mensaje. Deshace también lo que un comando de terminal cambió después en archivos que Claude ya había editado, pero no rastrea archivos que solo tocó la terminal ni las ediciones de subagentes, y puede pisar cambios hechos a mano o en otra sesión. Por eso no sustituye a Git: hago commit antes de arriesgar.',
     'Precisión sobre una herramienta concreta y sus límites, sin confundirla con el control de versiones.'],
    ['¿Cuándo empezarías una conversación nueva y cuándo resumirías la actual?',
     'Conversación nueva (/clear) al cambiar de tarea, o tras dos correcciones fallidas; la anterior queda guardada y se recupera con /resume. Resumir (/compact, con un foco) cuando sigo en la misma tarea pero la conversación se ha hecho larga. Lo que no puede perderse (comandos de prueba, decisiones, qué no tocar) va en CLAUDE.md para que sobreviva a cualquier reinicio o resumen.',
     'Gestión consciente del contexto como asunto de calidad y de coste.'],
  ],
  esencial: {
    resumen: [
      'Un ciclo tiene cuatro golpes: planificar, cambiar, probar y guardar; una vuelta por cada cambio, para que el culpable de un fallo sea siempre el último y haya un punto bueno al que volver.',
      'Planificar es el modo plan: Mayús+Tab hasta «⏸ plan mode on», claude --permission-mode plan o /plan al empezar el mensaje. Claude propone, tú lees; Ctrl+G abre el plan en tu editor.',
      'Probar es pedir el comando y su salida, no «dime si ha ido bien»; /diff enseña qué líneas han cambiado, y el commit (git add, git commit -m) guarda la versión buena con una nota que explica el porqué.',
      'Deshacer: Esc detiene; /rewind (o Esc dos veces con el campo vacío) restaura código, conversación o ambos dentro de la sesión; Git es permanente. /rewind no rastrea archivos que solo tocó la terminal ni lo de subagentes, así que commit antes de arriesgar.',
      'Conversación: una tarea, una conversación. /clear al cambiar de tarea o tras dos correcciones fallidas; /compact con foco para seguir; claude --continue o --resume para retomar; lo estable va en CLAUDE.md.',
    ],
    tabla: { titulo: 'Qué hago en cada situación', cab: ['Si…', 'Haz', 'Ojo con'], filas: [
      ['Vas a pedir un cambio', 'git status limpio, modo plan y prompt con criterio de terminado', 'Aprobar el plan sin leerlo'],
      ['Claude dice que ha terminado', 'Pedir comando y salida, y revisar /diff', 'Cambios de alcance que no pediste'],
      ['El resultado no te gusta y no hay commit', '/rewind (o Esc Esc) y restaurar el código', 'No rastrea lo que solo tocó la terminal ni lo de subagentes'],
      ['Cambias de tarea o fallan dos correcciones', '/clear con nombre y un prompt nuevo', 'Seguir corrigiendo sobre una conversación llena de fallos'],
      ['Vuelves otro día a lo mismo', 'claude --continue o claude --resume nombre', 'Volver a pasar las opciones de arranque que no se restauran'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'agente', nombre: 'Encargo de un cambio en ciclo (plan primero, criterio de terminado y prueba)', uso: 'Para pedir a Claude Code un cambio pequeño y comprobable, con plan antes de editar.',
        texto: 'Contexto: [qué hace el proyecto o el script, en una o dos frases, y qué archivos intervienen].\nTarea: [un único cambio, descrito con precisión].\n\nTERMINADO CUANDO:\n- [condición 1, comprobable: qué cifra, qué comportamiento]\n- [condición 2: el caso límite que no debe romperse]\n- Las pruebas existentes siguen pasando.\n\nNO TOCAR: [archivos, funciones o formatos que deben quedar igual].\n\nCOMPRUEBA CON: [comando de prueba, p. ej. python -m pytest]. Enséñame el comando que ejecutes y su salida completa; no me digas solo que pasa.\n\nANTES DE EDITAR: propón el plan con los archivos que tocarías y las pruebas que añadirías. No edites nada hasta que yo lo apruebe.\nSi algo del encargo es ambiguo, pregúntamelo en vez de suponer.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ciclo completo en la terminal, paso a paso', uso: 'Para repetir el ritmo de un cambio de principio a fin sin olvidar nada.',
        texto: '1. Terminal, en la carpeta del proyecto: git status (debe estar limpio) y, si quieres, git switch -c nombre-del-cambio\n2. claude -n nombre-del-cambio\n3. Modo plan: Mayús+Tab hasta «⏸ plan mode on», o empieza el mensaje con /plan\n4. Pega el prompt del cambio; lee el plan; Ctrl+G si quieres editarlo; aprueba con «Yes, manually approve edits» o pide «No, keep planning»\n5. /diff para revisar cada línea cambiada\n6. Comprueba la evidencia: comando de prueba y su salida\n7. Si todo está bien: git add [archivos] y git commit -m "qué cambia y por qué"\n8. Si algo no va: Esc para parar, /rewind (o Esc Esc) para volver atrás, o el último commit\n9. Siguiente cambio: /clear nombre-del-cambio y vuelve al paso 3' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Qué hacer con la conversación', uso: 'Para decidir entre /clear, /compact y retomar sin dudar.',
        texto: 'CAMBIO DE TAREA → /clear [nombre] (la anterior queda guardada; se recupera con /resume)\nMISMA TAREA, CONVERSACIÓN LARGA → /compact [qué conservar, p. ej. cambios hechos y comandos de prueba]\nDOS CORRECCIONES FALLIDAS → /clear y un prompt nuevo que incluya lo aprendido\nVER QUÉ OCUPA ESPACIO → /context\nRETOMAR OTRO DÍA → claude --continue (última sesión de la carpeta) o claude --resume [nombre]\nNOMBRAR UNA SESIÓN → claude -n [nombre] al arrancar, o /rename [nombre] dentro\nLO QUE NO PUEDE PERDERSE → escríbelo en CLAUDE.md (05.2)' },
    ],
  },
  repaso: [
    ['¿Cuáles son los cuatro golpes de un ciclo de trabajo y por qué se hace uno por cambio?', 'Planificar, cambiar, probar y guardar. Con un cambio por vuelta, el culpable de un fallo es siempre el último y hay un punto bueno al que volver.'],
    ['¿Cómo se activa el modo plan y qué hace?', 'Mayús+Tab hasta ver «⏸ plan mode on», claude --permission-mode plan o /plan al empezar el mensaje. Claude lee y propone un plan; la edición suele quedar bloqueada hasta que lo apruebas.'],
    ['¿Qué diferencia hay entre /rewind y Git?', '/rewind restaura código, conversación o ambos dentro de la sesión a partir de puntos de control (y no rastrea lo que solo tocó la terminal ni lo de subagentes). Git guarda versiones de forma permanente y compartida; /rewind no lo sustituye.'],
    ['¿Cuándo usas /clear y cuándo /compact?', '/clear al cambiar de tarea o tras dos correcciones fallidas (la anterior se recupera con /resume); /compact con foco cuando sigues en la misma tarea y la conversación es larga.'],
    ['¿Cómo retomas una sesión otro día?', 'claude --continue reabre la última sesión de esa carpeta; claude --resume abre el selector; claude --resume nombre abre la que nombraste con -n o /rename.'],
  ],
  masAlla: [
    ['Ramas y worktrees para cambios en paralelo', 'Una rama por cambio mantiene aparte lo que haces. La documentación también describe claude --worktree nombre para trabajar en sesiones paralelas aisladas sobre copias de trabajo separadas; es útil cuando dos cambios no deben pisarse y se retoma al dirigir agentes (10.1).'],
    ['Bifurcar una conversación con /branch', 'Si quieres probar otro enfoque sin perder el camino actual, /branch copia la conversación y te mueve a la copia; la original queda intacta y se recupera con /resume.'],
    ['Comprobación que se impone', 'Un criterio de terminado se puede imponer con un hook que bloquee el commit si las pruebas fallan, o con /goal en tareas largas. Los hooks se estudian a fondo en 06.11.'],
  ],
  glosario: [
    ['Ciclo de trabajo', 'Secuencia repetida de planificar, cambiar, probar y guardar, con un cambio por vuelta.'],
    ['Modo plan (plan mode)', 'Modo de Claude Code en el que lee y propone un plan sin editar hasta que lo apruebas.'],
    ['Diff', 'Lista exacta de líneas añadidas y quitadas entre dos versiones; se ve con /diff.'],
    ['Commit', 'Versión guardada en Git con una nota; es el punto al que volver.'],
    ['Punto de control (checkpoint)', 'Copia de los archivos que Claude edita, creada con cada mensaje tuyo; permite /rewind dentro de la sesión.'],
    ['/rewind', 'Comando (y Esc dos veces con el campo vacío) que restaura código, conversación o ambos a un punto anterior de la sesión.'],
    ['/clear', 'Comando que abre una conversación nueva con el contexto vacío; la anterior se recupera con /resume.'],
    ['/compact', 'Comando que resume la conversación actual para liberar espacio, con un foco opcional.'],
    ['Sesión', 'Conversación guardada, asociada a la carpeta del proyecto, que se puede retomar.'],
    ['Criterio de terminado / aceptación', 'Condiciones comprobables que fijan cuándo un cambio está hecho, escritas antes de empezar.'],
  ],
  fuentes: [
    ['Claude Code · Checkpointing', 'https://code.claude.com/docs/en/checkpointing'],
    ['Claude Code · Permission modes (modo plan)', 'https://code.claude.com/docs/en/permission-modes'],
    ['Claude Code · Commands', 'https://code.claude.com/docs/en/commands'],
    ['Claude Code · Manage sessions', 'https://code.claude.com/docs/en/sessions'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
  ],
};
