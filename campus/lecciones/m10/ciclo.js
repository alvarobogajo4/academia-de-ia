// Lección 10.1 · El ciclo de trabajo con un agente — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: tres cambios en el panel interno de seguimiento del onboarding (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Code · Best practices, Checkpointing (cada mensaje que inicia un turno crea un
// punto de control; los 100 más recientes, se borran unos 30 días después; /rewind o Esc Esc con el cuadro vacío; restaurar
// código, conversación o ambos, o resumir; deshace lo que un comando de terminal cambió en archivos que Claude ya había editado,
// pero no los archivos que solo tocó la terminal ni lo que editaron subagentes; restaurar puede descartar cambios hechos a mano
// o en otra sesión sobre esos archivos; pensado para recuperación rápida, no sustituye a git) e Interactive mode (Esc detiene
// y conserva el trabajo hecho; Mayús+Tab cambia de modo, incluido el modo plan).
window.LECCIONES_V5['10-01'] = {
  id: '10-01', modulo: '10', orden: 1, formato: 7,
  titulo: 'El ciclo de trabajo con un agente',
  subtitulo: 'Pedir, planificar, actuar, comprobar y guardar: y cómo frenar o deshacer cuando algo se tuerce',
  minutos: 26, minPractica: 30, dominios: ['D2', 'D5'],
  aprender: [
    ['Seguir un ciclo fijo', 'Cada encargo pasa por pedir, plan, actuar, comprobar y guardar.'],
    ['Frenar a tiempo', 'Esc detiene al agente y conserva lo hecho hasta ese momento.'],
    ['Deshacer con seguridad', '/rewind para volver atrás en la sesión y git como punto de vuelta completo.'],
  ],

  apertura: {
    encargo: [
      'Hace un mes construiste con Claude Code un <strong>panel interno de seguimiento del onboarding</strong>: una pequeña web con las incorporaciones del trimestre, su checklist y quién es su responsable (en el proyecto de prueba, todo con datos ficticios). Tu responsable te pide tres cambios para el lunes: una columna con la fecha de incorporación, un filtro por área y que el panel avise cuando una tarea lleve más de cinco días pendiente.',
      'Tienes la tarde del viernes. Tu primer impulso es pedir los tres cambios en un solo mensaje y revisar el resultado al final.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo lo pides?',
        o: [
          ['Los tres cambios en un solo mensaje, para ir más rápido', false, 'Si el tercero rompe algo, no sabrás cuál de los tres fue ni podrás volver a un punto en el que los dos primeros estaban bien.'],
          ['Un cambio por ciclo: pedir, plan, actuar, comprobar y guardar, y después el siguiente', true, 'Ciclos cortos, errores pequeños: cada cambio termina comprobado y guardado. Sesión 1.'],
          ['Los tres a la vez en modo de saltar permisos, para que no te pregunte', false, 'Más autonomía no compensa no poder revisar: y saltar permisos solo se usa en entornos desechables (lección 06.4).'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El ciclo', minutos: 9,
      titulo: 'Un ciclo por cambio',
      pregunta: '¿Qué pasos sigue cada encargo para que pueda revisarlo sin programar?',
      problema: 'Tres cambios en la misma tarde. Si los pides juntos y algo falla, tendrás que buscar entre los tres; si los haces uno a uno sin guardar, no tendrás a qué volver.',
      idea: [
        'Dirigir un agente no consiste en escribir el prompt perfecto, sino en seguir un <strong>ciclo</strong> que te deja revisar en cada vuelta. <strong>Pedir</strong>: qué quieres, cómo lo reconocerás y qué no se toca. <strong>Plan</strong>: el agente propone antes de cambiar nada (modo plan con Mayús+Tab, o «antes de tocar nada, dime tu plan»). <strong>Actuar</strong>. <strong>Comprobar</strong>, con evidencia: una prueba, una captura, una cifra. Y <strong>guardar</strong>: un commit en git.',
        'La clave es que <strong>cada vuelta termina en algo concreto que ves</strong>. Así nunca te fías a ciegas: si el tercer cambio rompe el acceso al panel, vuelves al commit del segundo y solo repites uno. Es lo que en el oficio se llama trabajar en <strong>incrementos pequeños</strong>.',
      ],
      visual: { tipo: 'flujo', titulo: 'El ciclo de cada encargo', items: [
        ['Pedir', 'Qué quieres, cómo lo reconocerás y qué no tocar'],
        ['Plan', 'Modo plan o «dime tu plan antes de tocar nada»'],
        ['Actuar', 'El agente trabaja; tú puedes frenar con Esc'],
        ['Comprobar', 'Evidencia: prueba, captura a varios anchos, cifra que cuadra'],
        ['Guardar', 'Commit con un mensaje claro; si no vale, /rewind o git'],
      ] },
      porDentro: [
        'La guía de buenas prácticas de Claude Code insiste en dos cosas que este ciclo convierte en hábito: explorar y planificar antes de escribir, y dar al agente <strong>una comprobación que pueda ejecutar</strong> (algo que devuelve «pasa» o «no pasa»). Sin esa comprobación, el agente dice «terminado» porque lo parece; con ella, puede corregirse solo.',
        'El commit al final de cada vuelta no es burocracia: es el único punto de vuelta completo. Por eso un cambio por ciclo: el tamaño del error que puedes cometer es el tamaño de un ciclo.',
      ],
      dilo: {
        termino: 'Desarrollo incremental', en: 'incremental delivery',
        define: 'Forma de trabajar en la que un cambio grande se divide en entregas pequeñas, cada una comprobada y guardada antes de empezar la siguiente.',
        equipo: 'Un cambio cada vez: lo comprobamos, lo guardamos y pasamos al siguiente.',
        tecnico: 'Iteraciones cortas con plan previo, verificación ejecutable y commit atómico por cambio.',
        direccion: 'Avanzamos en entregas pequeñas y comprobadas: si algo falla, el coste es una tarde, no una semana.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el ciclo para añadir la columna de fecha de incorporación.',
          pasos: [
            ['Pedir: la columna, cómo la reconocerás y qué no tocar', 'resultado, comprobación y límites.'],
            ['Plan: que diga qué archivos cambiará', 'antes de tocar nada.'],
            ['Actuar', 'el agente trabaja; tú miras.'],
            ['Comprobar: captura a 1280 y 390 px y tres fechas revisadas a mano', 'evidencia, no «ya está».'],
            ['Guardar: commit', 'el punto al que volver.'],
          ] },
      ],
      llevate: 'Pedir, plan, actuar, comprobar y guardar. Un cambio por ciclo: el error más grande que puedes cometer es del tamaño de un ciclo.',
    },
    {
      id: 's2', corto: 'Frenar', minutos: 8,
      recuerda: { h: 'corregir',
        p: "Claude se pone a cambiar algo que no tenía nada que ver. Según 02.2, ¿cómo le pides que corrija el rumbo?",
        r: "Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo]. Esta sesión añade el primer paso: frenarlo a tiempo." },
      titulo: 'Frenar a tiempo con Esc',
      pregunta: '¿Qué hago si veo que el agente va por mal camino?',
      problema: 'Pides el filtro por área. A los pocos segundos ves que Claude empieza a reescribir el archivo de acceso al panel, que no tenía nada que ver.',
      idea: [
        'No esperes a que acabe. <strong>Esc</strong> detiene a Claude en mitad de una acción y <strong>conserva el trabajo hecho hasta ese momento</strong>: no se pierde nada, y puedes redirigir con una frase. Cuanto antes frenas, menos hay que deshacer.',
        'Al redirigir, di tres cosas: <strong>por qué</strong> no es lo que querías, <strong>qué sí está bien</strong> y <strong>dónde</strong> está el cambio («solo en el archivo del filtro; no toques el acceso»). Y pide el plan nuevo antes de que siga.',
      ],
      porDentro: [
        'Mirar mientras trabaja es parte del ciclo. En la vista de Claude Code ves qué archivo abre y qué va a cambiar; ese es tu punto de control natural. Si el plan inicial era bueno y aun así se desvía, normalmente le faltaba un límite («no toques…») que no estaba en la petición.',
        'Si el error se repite en otras sesiones, ya no es un despiste: es una regla que falta en CLAUDE.md o, si no puede pasar nunca, un permiso que lo bloquee (lecciones 06.10 y 06.11).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Ver que reescribe el acceso y esperar a que termine para quejarte.',
         'Esc al momento: «Para. No toques el archivo de acceso; el cambio es solo en el filtro de la tabla. Lo que ya has hecho en el filtro está bien. Dime tu nuevo plan en tres pasos antes de seguir».',
         'frenar a tiempo, decir qué se conserva y acotar dónde está el cambio.'],
      ] },
      dilo: {
        termino: 'Intervención humana', en: 'human intervention',
        define: 'Capacidad de una persona de detener o corregir a un agente durante su ejecución, sin esperar a que termine la tarea.',
        equipo: 'Si veo que se desvía, lo paro y lo redirijo; no espero a que termine.',
        tecnico: 'Interrupción con Esc, que preserva el estado parcial, y replanificación con el alcance acotado.',
        direccion: 'La persona puede parar la IA en cualquier momento; no hay procesos que corran sin control.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Claude empieza a cambiar un archivo que no estaba en el plan. ¿Qué haces?',
          o: [
            ['Esperas a que termine y luego revisas todo', false, 'Cuanto más avanza, más hay que deshacer; y puede encadenar cambios sobre el error.'],
            ['Esc, dices qué se conserva y dónde está el cambio, y pides el plan nuevo', true, 'Frenar a tiempo y redirigir con límites.'],
            ['Cierras Claude Code y empiezas otra vez', false, 'Pierdes lo que estaba bien; Esc conserva el trabajo hecho.'],
          ] },
      ],
      llevate: 'Esc en cuanto lo veas: conserva lo hecho. Redirige diciendo por qué, qué se mantiene y dónde está el cambio.',
    },
    {
      id: 's3', corto: 'Deshacer', minutos: 9,
      titulo: '/rewind para la sesión, git para todo',
      pregunta: '¿Cómo vuelvo atrás si el resultado no vale?',
      problema: 'El aviso de tareas pendientes funciona, pero la tabla ahora tarda en cargar y no sabes por qué. Quieres volver al punto en que el filtro ya estaba hecho.',
      idea: [
        'Claude Code guarda un <strong>punto de control</strong> cada vez que envías un mensaje. Con <strong>/rewind</strong> (o Esc dos veces con el cuadro de texto vacío) eliges un punto anterior y restauras el <strong>código</strong>, la <strong>conversación</strong> o los dos; también puedes resumir la conversación desde ese punto. Es la forma rápida de deshacer dentro de una sesión.',
        'Pero tiene límites. Solo vigila los archivos que Claude editó con sus herramientas: si un comando de terminal cambió un archivo que Claude nunca había editado, o lo cambió un subagente, el rewind no lo recupera. Y al restaurar puede <strong>descartar cambios que hiciste tú a mano</strong> o en otra sesión en esos archivos. Por eso el ciclo termina siempre en un <strong>commit</strong>: git es el único punto de vuelta completo.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Los tres frenos', items: [
        ['Esc', 'Detiene a mitad y conserva lo hecho.', 'Va por mal camino'],
        ['/rewind o Esc Esc', 'Vuelve a un punto anterior de la sesión: código, conversación o ambos.', 'El último cambio no vale'],
        ['git', 'Vuelve a cualquier commit, con todo lo que había.', 'Lo demás, o si hubo comandos de terminal'],
      ] },
      porDentro: [
        'La documentación guarda los 100 puntos de control más recientes y los borra unos 30 días después de la última vez que la sesión guardó uno (es configurable). La propia página lo presenta como recuperación rápida dentro de la sesión, no como sustituto del control de versiones.',
        'Detalle útil: si un comando de terminal cambia un archivo que Claude ya había editado, el rewind sí deshace ese cambio. Lo que se le escapa son los archivos que solo tocó la terminal. Para no tener que recordar estos matices, la regla práctica es simple: commit al cerrar cada ciclo.',
      ],
      dilo: {
        termino: 'Punto de restauración', en: 'checkpoint',
        define: 'Instantánea automática del estado de la sesión que permite volver atrás el código, la conversación o ambos, dentro de los límites de lo que la herramienta registra.',
        equipo: 'Si el último cambio no vale, volvemos al punto anterior; y cada cambio bueno queda guardado en git.',
        tecnico: 'Checkpoints por turno para rollback rápido en sesión; git como fuente de verdad, porque los checkpoints no cubren archivos modificados solo por shell ni por subagentes.',
        direccion: 'Cualquier cambio de la IA se puede deshacer: tenemos puntos de vuelta guardados.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué freno usas en cada caso?',
          cajas: ['Esc', '/rewind', 'git'],
          items: [
            ['Ves que empieza a tocar un archivo que no debía', 0, 'Frenar a tiempo.'],
            ['El cambio que acaba de hacer no te gusta y quieres el punto anterior', 1, 'Vuelta rápida dentro de la sesión.'],
            ['Un comando de terminal generó y cambió archivos que Claude no había editado', 2, 'El rewind no los registra.'],
            ['Quieres volver al estado del panel de hace tres días', 2, 'El commit es el punto de vuelta completo.'],
          ] },
      ],
      llevate: '/rewind para volver atrás dentro de la sesión; git para todo lo demás. Commit al cerrar cada ciclo.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo de muchos cambios para partir en ciclos. Después, un ciclo completo en un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo como el primero de varios ciclos.',
        original: 'Añade la fecha de incorporación, un filtro por área y un aviso de tareas atrasadas, y que todo quede bien.',
        modelo: 'Ciclo 1 de 3. Añade a la tabla del panel una columna «Fecha de incorporación» (formato DD/MM/AAAA).\nLo reconoceré porque las 3 primeras filas coinciden con datos/altas_ficticias.csv.\nNo toques el acceso ni el resto de columnas.\nAntes de cambiar nada, dime qué archivos tocarás.\nAl terminar: captura a 1280 y 390 px. No hagas commit hasta que lo revise.',
        mira: [
          'Un solo cambio, y dice que hay más ciclos después.',
          'Cómo se reconoce que está bien, con una fuente.',
          'Qué no se toca.',
          'Plan antes, evidencia después y el commit lo decides tú.',
        ] },
    ],
  },

  practica: [
    ['Un ciclo completo', 'En un proyecto de prueba, pide un cambio pequeño siguiendo los cinco pasos y termina con un commit.', 15],
    ['Practica los frenos', 'Pide un cambio, pulsa Esc a mitad y redirige; después usa /rewind para volver al punto anterior.', 10],
    ['Comprueba el límite', 'Pide algo que cree un archivo con un comando de terminal y observa qué recupera el rewind y qué no.', 5],
  ],
  entregable: {
    titulo: 'Tres cambios en tres ciclos',
    enunciado: 'En un proyecto tuyo de prueba (una web, un informe automatizado o un script, con datos ficticios), haz tres cambios pequeños siguiendo el ciclo completo y documenta cada vuelta. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Para cada cambio: la petición, el plan que propuso Claude y lo que corregiste.',
      'La evidencia de cada cambio (captura, prueba o cifra) y su commit.',
      'Una vez que usaste un freno (Esc, /rewind o git) y por qué ese.',
    ],
    rubrica: [
      ['Ciclos', 'Varios cambios en un solo encargo.', 'Un cambio por ciclo, con plan y commit.', 'Y cada petición dice qué no se toca y cómo se reconoce.'],
      ['Evidencia', '«Ya está».', 'Captura, prueba o cifra en cada cambio.', 'Y la evidencia cubre también lo que ya funcionaba.'],
      ['Frenos', 'No usó ninguno o el equivocado.', 'Usó el freno adecuado a la situación.', 'Y sabe qué no cubre el rewind y lo resolvió con git.'],
    ],
    revisar: 'Actúa como jefe de proyecto que revisa cómo alguien dirige a un agente de IA. Evalúa mis tres ciclos con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ciclos>\n[pega aquí las peticiones, planes, evidencias, commits y el freno que usaste]\n</ciclos>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime en qué ciclo habría frenado antes y por qué.',
  },

  errores: [
    ['Muchos cambios en un solo encargo.', 'Un cambio por ciclo.'],
    ['Esperar a que acabe para corregir.', 'Esc a tiempo y redirigir.'],
    ['Aceptar sin evidencia.', 'Prueba, captura o cifra.'],
    ['Fiarlo todo al rewind.', 'Commit al cerrar cada ciclo.'],
  ],
  esencial: {
    resumen: [
      'Ciclo: pedir → plan → actuar → comprobar → guardar. Un cambio por ciclo.',
      'Esc detiene y conserva lo hecho; redirige con por qué, qué se mantiene y dónde.',
      '/rewind (o Esc Esc) vuelve atrás código, conversación o ambos dentro de la sesión.',
      'El rewind no registra archivos cambiados solo por la terminal ni por subagentes: commit al cerrar cada ciclo.',
    ],
    tabla: { titulo: 'Mientras trabaja el agente, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Va por mal camino', 'Esc y redirige.'],
      ['El resultado no vale y quieres el punto anterior', '/rewind.'],
      ['Hubo comandos de terminal o subagentes', 'Vuelve al último commit con git.'],
      ['Dice «terminado» sin pruebas', 'Pide la evidencia antes de guardar.'],
      ['Está bien', 'Commit con un mensaje que diga qué y por qué.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Redirigir tras pulsar Esc', uso: 'Cuando paras al agente porque iba por mal camino.',
        texto: 'Para. Lo que estabas haciendo no es lo que quiero porque [motivo].\nMantén [lo que sí está bien].\nEl cambio es solo en [archivo o parte]; no toques [lo demás].\nDime tu nuevo plan en 3 pasos antes de seguir.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir la evidencia', uso: 'Antes de aceptar un cambio.',
        texto: 'Antes de darlo por bueno:\n1. Ejecuta [prueba o comando] y enséñame la salida.\n2. Haz una captura de [página] a 1280 y a 390 px.\n3. Dime en lenguaje sencillo qué archivos has cambiado y por qué.\nNo hagas commit hasta que te lo diga.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los cinco pasos del ciclo?', 'Pedir, plan, actuar, comprobar y guardar.'],
    ['¿Qué hace Esc mientras el agente trabaja?', 'Lo detiene y conserva lo hecho hasta ese momento.'],
    ['¿Qué no recupera el rewind?', 'Los archivos que solo cambió un comando de terminal o un subagente; además, puede descartar cambios hechos a mano en esos archivos.'],
    ['¿Por qué un cambio por ciclo?', 'Porque si algo falla, el error es pequeño y tienes un commit justo antes al que volver.'],
  ],
  masAlla: [
    ['Qué guarda un punto de control', 'Cada mensaje que inicia un turno crea uno. Se guardan los 100 más recientes y se borran unos 30 días después de que la sesión guardara el último. El menú permite restaurar código y conversación, solo uno de los dos, o resumir desde un punto.'],
    ['Evidencia automática', 'Para que la comprobación no dependa de acordarte, un hook al terminar puede exigir que pasen las pruebas (lección 06.10). /verify, dentro de la sesión, hace que Claude construya y ejecute la aplicación.'],
  ],
  glosario: [
    ['Ciclo de trabajo', 'Secuencia pedir → plan → actuar → comprobar → guardar.'],
    ['Punto de control', 'Instantánea automática de la sesión a la que se vuelve con /rewind.'],
    ['Commit', 'Punto guardado en git al que siempre se puede volver.'],
    ['Desarrollo incremental', 'Dividir un cambio grande en entregas pequeñas comprobadas.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Checkpointing', 'https://code.claude.com/docs/en/checkpointing'],
    ['Claude Code · Interactive mode', 'https://code.claude.com/docs/en/interactive-mode'],
  ],
};
