// Tema 03.3 Memoria, preferencias e instrucciones — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-09 sobre la lección 03-02).
// Fuentes verificadas el 2026-12-09:
//  · Claude Help Center · Use Claude's chat search and memory: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
//    (Ajustes › Tu Claude, «Generate memory from chats», Manage, Topics, pausar/restablecer, incógnito con el icono del fantasma, memoria por proyecto con «Use account memory»,
//     temas sensibles, datos que nunca se guardan, Organization settings › Capabilities, búsqueda en chats solo en planes de pago).
//  · Claude Help Center · Import and export your memory from Claude: https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude
//    («Start import», pegar y «Add to memory»; función experimental; la memoria se centra en temas de trabajo).
//  · Claude Help Center · Understanding Claude's personalization features: https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features
//    (Instrucciones para Claude en Ajustes › Tu Claude; instrucciones de proyecto; skills; el artículo no define prioridad entre capas).
// No confirmado en documentación oficial: el estado actual de «Estilos» (fuentes secundarias dicen que se movieron a skills); se avisa en el texto.
// Memoria automática de Claude Code: /memory, ajuste autoMemoryEnabled y variable CLAUDE_CODE_DISABLE_AUTO_MEMORY (se conserva de la versión anterior).
window.LECCIONES_V5['03-02'] = {
  id: '03-02', modulo: '03', orden: 3, formato: 7,
  titulo: 'Memoria, preferencias e instrucciones: qué recuerda Claude y dónde vive cada regla',
  subtitulo: 'De lo que ve en una conversación a lo que recuerda entre conversaciones, y cómo gobernarlo con datos de empresa',
  minutos: 40, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Distinguir las capas', 'Conversación, memoria, preferencias del perfil, instrucciones del proyecto y skills: qué ve y qué recuerda Claude en cada una.'],
    ['Controlar la memoria', 'Activarla, verla, editarla, pausarla, apagarla para un chat o un proyecto, y usar el incógnito.'],
    ['Gobernarla con datos de empresa', 'Qué no debe quedar en memoria, cuándo trabajar sin ella y dónde pones cada regla de un analista.'],
  ],

  apertura: {
    encargo: [
      'Hace tres meses el comité cambió la definición de absentismo: ya no cuentan los permisos retribuidos. Lo actualizaste en tu Excel, pero Claude <strong>sigue calculando con la definición antigua</strong> en conversaciones nuevas, aunque nunca se la has vuelto a dar. Un compañero de tu equipo, con el mismo proyecto, obtiene la cifra correcta.',
      'Además, la semana pasada consultaste a Claude cómo plantear una conversación difícil sobre la situación de salud de un empleado, y ahora temes que aquello haya quedado guardado. Tu responsable de protección de datos te pregunta: «¿qué recuerda esa herramienta, dónde, y quién lo controla?». Tienes que contestar con precisión.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Por qué tu compañero obtiene la cifra correcta y tú no, con el mismo proyecto?',
        o: [
          ['Porque el modelo de tu cuenta es distinto', false, 'El modelo es el mismo. Lo que cambia es lo que se añade a su contexto.'],
          ['Porque tu cuenta tiene guardada una memoria antigua que se aplica en tus conversaciones y la suya no', true, 'La memoria es información guardada aparte, por cuenta, que se añade a las conversaciones nuevas. Si nadie la revisa, lo antiguo sigue aplicándose. Y la regla que debe cumplirse no debería depender de ella (sesión 3).'],
          ['Porque Claude hace la media entre usuarios', false, 'No mezcla cuentas: cada una tiene su propia memoria.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      titulo: 'Qué ve Claude y qué recuerda: las capas',
      pregunta: '¿Qué diferencia hay entre lo que Claude ve ahora y lo que recuerda de otras veces?',
      problema: 'Claude usa una definición que nunca le diste hoy. Para entender de dónde sale, hay que separar lo que ve en esta conversación de lo que le llega de fuera de ella.',
      idea: [
        'Imagina a un compañero que cada mañana llega a la oficina <strong>sin recordar nada del día anterior</strong>. Solo sabe lo que ve en su mesa. Eso es una conversación con Claude: lo que hay escrito en ella (tus mensajes, los archivos que has subido) es su <strong>contexto</strong>, la información que tiene delante para responder. Cuando abres un chat nuevo, empieza con la mesa vacía.',
        'Para que no tengas que repetirlo todo, Claude tiene varias formas de dejar «notas en la mesa» antes de que empieces. Son las <strong>capas</strong>: la <strong>memoria</strong> (notas que Claude guarda de vuestras conversaciones), las <strong>preferencias</strong> o <strong>instrucciones del perfil</strong> (lo que tú escribes una vez y vale para todas tus conversaciones), las <strong>instrucciones de un proyecto</strong> (solo para los chats de ese proyecto) y las <strong>skills</strong> (procedimientos que se activan cuando hacen falta). Cada capa decide <strong>quién la escribe, a quién afecta y cuánto dura</strong>.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las capas de una regla', items: [
        ['Mensaje', 'La nota que pones tú, ahora, solo para esta petición. Se acaba con la conversación.'],
        ['Skill', 'Un procedimiento escrito que se carga cuando la tarea lo pide (tema 03.8). Compartible y revisable.'],
        ['Proyecto', 'Instrucciones y archivos solo para los chats de ese proyecto (03.2). Las ve quien usa el proyecto.'],
        ['Perfil (Instrucciones)', 'Lo que escribes tú una vez y se aplica a todas tus conversaciones.'],
        ['Memoria', 'Lo que Claude va guardando por su cuenta de vuestras conversaciones. Es implícita: tú no la escribes, la revisas.'],
      ] },
      porDentro: [
        'Ninguna de estas capas cambia el modelo: todas son <strong>texto que se añade al contexto</strong> antes de tu primer mensaje. Por eso una nota desactualizada se aplica con la misma seguridad que una correcta: Claude no sabe que caducó. La diferencia entre capas no está en el modelo, sino en quién las controla y cuánto alcance tienen.',
        'La documentación oficial describe estas funciones como combinables («de forma independiente o en combinación»), pero <strong>no define cuál manda si dos se contradicen</strong>. Por eso, como regla de diseño, no dejes que dos capas digan cosas distintas: pon cada regla en un solo sitio (hábito de 03.1). Además de la memoria, existe la <strong>búsqueda en chats</strong> (planes de pago): Claude busca en conversaciones anteriores solo cuando se lo pides, y lo ves hacerlo.',
      ],
      dilo: {
        termino: 'Memoria frente a instrucciones', en: 'memory vs. instructions',
        define: 'La memoria es contexto implícito que el sistema guarda y añade solo; las instrucciones son contexto explícito que tú escribes, con un alcance conocido (perfil, proyecto o skill).',
        equipo: 'La memoria son las notas que Claude toma de nosotros; las instrucciones son las que escribimos nosotros. Las reglas que importan van en las segundas.',
        tecnico: 'Memoria = estado persistente inyectado en el contexto, gestionado por el sistema; instrucciones = configuración explícita por ámbito (cuenta, proyecto, skill). Ninguna cambia el modelo y la documentación no fija precedencia.',
        direccion: 'La IA puede recordar preferencias, pero las reglas de negocio las escribimos y las auditamos nosotros; no dependen de lo que «recuerde».',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro cosas que quieres que Claude tenga en cuenta. ¿En qué capa viven mejor?',
          cajas: ['Perfil (Instrucciones)', 'Instrucciones del proyecto', 'Mensaje', 'Memoria'],
          items: [
            ['Escribir siempre en español de España y con tono directo, en cualquier conversación.', 0, 'Es una preferencia tuya estable, para todos tus chats.'],
            ['La definición vigente de absentismo para el proyecto de People Analytics.', 1, 'Es una regla de un tema y debe verla todo el que use el proyecto.'],
            ['«Solo para esta tabla, redondea a un decimal.»', 2, 'Vale solo para esta petición: no merece una capa más larga.'],
            ['Que trabajas con exportaciones del sistema de RR. HH. en Excel y Power BI.', 3, 'Contexto general que Claude puede ir aprendiendo; si lo escribes tú, mejor en el perfil.'],
          ] },
      ],
      llevate: 'Claude solo ve lo que hay en su contexto; las capas (mensaje, skill, proyecto, perfil y memoria) son formas de dejar notas antes de empezar. La memoria es la única que no escribes tú.',
    },

    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      recuerda: { h: 'sitio',
        p: 'Según 03.1, ¿qué haces antes de escribir una regla para evitar que quede repetida o contradictoria?',
        r: 'Decidir en qué sitio vive, el más estrecho que no te obligue a repetirla, y ponerla solo ahí.' },
      titulo: 'Activar, ver, corregir, pausar e importar',
      pregunta: '¿Cómo tomo el control de lo que Claude recuerda?',
      problema: 'La definición antigua está guardada y la consulta delicada puede estar también. Necesitas verlo, corregirlo y decidir qué queda apagado.',
      idea: [
        'La <strong>memoria</strong> se gestiona desde los Ajustes. La pantalla puede variar según tu plan y la versión de la aplicación; los nombres siguientes son los del Centro de ayuda de Claude. Es un recorrido de pocos pasos, que conviene hacer una vez al mes.',
        'Dentro de un chat, el menú <strong>+</strong> del cuadro de mensaje tiene un interruptor de <strong>Memoria</strong> (en la captura, con una marca ✓ cuando está activada). Úsalo si una tarea concreta no debe usar ni crear memoria. Para lo delicado, el <strong>chat de incógnito</strong> (icono del fantasma, arriba a la derecha de un chat nuevo fuera de un proyecto) no se guarda en el historial ni en la memoria, y Claude no lo buscará después; está disponible en todos los planes.',
      ],
      visual: { tipo: 'flujo', titulo: 'Ver y editar lo que recuerda (Ajustes)', items: [
        ['Ajustes › Tu Claude', 'Abre tus iniciales abajo a la izquierda y entra en Ajustes. En el diseño antiguo se llama «Memoria» o «Capacidades».'],
        ['Generate memory from chats', 'El interruptor que activa la memoria. Al apagarlo te ofrece «Pause memory» o «Reset memory».'],
        ['Manage, junto a «Your memory»', 'Abre la lista de <strong>Topics</strong>: cada tema es una nota guardada.'],
        ['Leer, editar o borrar', 'Pulsa un tema para leerlo, el icono de editar para corregirlo o «Delete» para quitarlo.'],
      ] },
      capturas: [
        { id: 'claude-menu-mas', titulo: 'El menú + y el interruptor de Memoria',
          pie: 'En el cuadro de mensaje, el + abre este menú. Abajo aparece Memoria con una marca cuando está activada.',
          marcas: [
            [50, 10, 'Subir o añadir archivos: lo que subes entra en el contexto de esta conversación, no en la memoria.'],
            [30, 91, 'Memoria. Con la marca ✓ está activada para este chat; desactívala si esta tarea no debe usar ni crear memoria.'],
          ] },
      ],
      porDentro: [
        'Qué hace cada control, según el Centro de ayuda. <strong>Pausar</strong>: Claude conserva lo guardado pero deja de usarlo y de crear memoria nueva; las conversaciones durante la pausa no se añaden después. <strong>Restablecer</strong>: borra toda la memoria, incluida la de los proyectos, y no se puede deshacer (los chats no se borran). También puedes pedirlo en la conversación: «olvida la definición antigua de absentismo y recuerda la nueva».',
        'Cada proyecto tiene su propia memoria, que Claude usa junto con la de tu cuenta fuera de proyectos. Para separar un proyecto del todo, desactiva «Use account memory» en la sección Memoria de la página del proyecto. Y la <strong>importación</strong> (experimental): en Ajustes › Tu Claude, «Start import»; copias el texto que te da otro asistente de IA con el prompt de exportación, lo pegas y pulsas «Add to memory». Claude lo guarda como entradas individuales que puedes revisar; céntrate en lo laboral, porque su memoria se orienta al trabajo, y quita antes lo sensible. Si lo prefieres, pídele en un chat que escriba tus recuerdos literalmente para guardarlos tú.',
      ],
      dilo: {
        termino: 'Pausar frente a restablecer', en: 'pause vs. reset',
        define: 'Pausar deja de usar y de crear memoria sin borrar lo guardado; restablecer borra toda la memoria de forma permanente.',
        equipo: 'Si solo queremos probar sin que aprenda, pausamos; si queremos empezar de cero, restablecemos, y eso no se deshace.',
        tecnico: 'Pause = lectura y escritura de memoria desactivadas con el estado conservado; reset = borrado irreversible, incluida la memoria de proyectos. Memoria por proyecto con «Use account memory» como aislamiento.',
        direccion: 'Podemos apagar, pausar o borrar lo que recuerda la IA, y separar los proyectos sensibles del resto.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro situaciones. ¿Qué control usas en cada una?',
          cajas: ['Editar o «olvida esto» en Manage', 'Incógnito', 'Desactivar «Use account memory» en el proyecto', 'Pause memory'],
          items: [
            ['Claude recuerda la definición antigua de absentismo.', 0, 'Corregir el tema guardado, sin borrar lo demás.'],
            ['Quieres consultar cómo plantear una conversación sobre la salud de un empleado.', 1, 'Delicado: que no quede en historial ni en memoria.'],
            ['Abres un proyecto para investigar una denuncia interna.', 2, 'Que ese proyecto no use tu memoria general (y viceversa).'],
            ['Durante dos semanas vas a hacer pruebas que no quieres que Claude aprenda.', 3, 'Deja de usar y de crear memoria, sin borrar lo que hay.'],
          ] },
        { tipo: 'elegir', p: 'Quieres que Claude olvide todo lo que sabe de ti y empezar de cero. ¿Qué haces?',
          o: [
            ['Pausar la memoria', false, 'Pausar conserva lo guardado; solo deja de usarlo.'],
            ['Restablecerla (Reset memory), sabiendo que no se puede deshacer', true, 'Borra toda la memoria, también la de proyectos. Primero exporta o copia lo que quieras conservar.'],
            ['Borrar el chat actual', false, 'Los chats no son la memoria: borrarlos no borra los temas guardados.'],
          ] },
      ],
      llevate: 'Ajustes › Tu Claude: ver y editar los Topics, pausar o restablecer. El + apaga la memoria para un chat, el incógnito no deja rastro y cada proyecto puede tener la suya aparte.',
    },

    {
      id: 's3', corto: 'Gobierno profesional', minutos: 14,
      recuerda: { h: 'datos',
        p: 'Según 02.6, ¿qué datos de personas puedes meter en una consulta a Claude y cuáles no?',
        r: 'Solo los que la tarea necesita, agregados cuando se pueda y sin datos de personas concretas si no hace falta. Lo delicado, además, sin dejar rastro.' },
      titulo: 'Gobernar la memoria con datos de empresa',
      pregunta: '¿Qué no debe quedar en memoria y dónde pongo cada regla de mi trabajo?',
      problema: 'Tu responsable de protección de datos quiere saber qué recuerda la herramienta y quién lo controla. Y tú quieres que la definición del comité deje de depender de lo que Claude recuerde.',
      idea: [
        'Gobernar la memoria es decidir <strong>qué entra, qué no, quién lo ve y cuándo se revisa</strong>. Qué sabe el sistema, según su documentación: por defecto no guarda temas sensibles (salud, religión, política, identidad de género) salvo que tú actives «Include sensitive topics in memory», y hay datos que nunca guarda aunque se lo pidas (números de documentos oficiales, historial penal, números de cuentas financieras, situación migratoria). Es una red de seguridad, no un permiso: <strong>no confíes en que no lo guarde; no se lo cuentes si no hace falta</strong>.',
        'En Claude Team y Enterprise, la organización manda: los propietarios activan o desactivan la memoria para todos en <strong>Organization settings › Capabilities</strong>. Si la desactivan, los usuarios no pueden volver a activarla y las entradas existentes no se borran. Los propietarios <strong>no pueden ver ni editar la memoria de cada miembro</strong>, y activar la memoria no activa los temas sensibles: cada persona decide. Conclusión práctica: la memoria es un dato personal tuyo que gobiernas tú, dentro de la política de tu empresa; las reglas del equipo viven en instrucciones y proyectos, que sí se comparten.',
      ],
      recorrido: {
        titulo: 'Organizar las reglas de un analista de People Analytics',
        situacion: 'Analista ficticio de People Analytics con Claude Enterprise. Datos agregados; ninguna persona concreta. Objetivo: que lo importante no dependa de la memoria.',
        pasos: [
          ['Tú', 'Auditoría de la memoria (mensaje en un chat de incógnito)',
            'Actúa como mi auditor de memoria. Enumera en una tabla todo lo que recuerdas de mí y de mi trabajo, tal como lo tienes guardado, con tres columnas: dato, si es una preferencia o una regla de negocio, y si podría contener datos de personas. No añadas nada que no tengas guardado. Si no tienes nada guardado sobre un punto, di «sin datos».',
            'Pide ver antes de cambiar nada, y en incógnito la auditoría no deja más rastro. Contrástalo con Ajustes › Tu Claude › Manage: la lista oficial es la de Topics.'],
          ['Persona', 'Clasificación y decisiones',
            'Preferencia estable (formato, idioma) → perfil. Regla del comité (definición de absentismo) → instrucciones del proyecto. Procedimiento repetible (cómo se presenta una cifra) → skill. Datos de personas o temas sensibles → borrar de la memoria y consultar solo en incógnito. Dato desactualizado → editar o borrar en Manage.',
            'La clasificación responde a una pregunta: ¿quién debe poder verlo y revisarlo? Si debe verlo el equipo, no puede vivir en una memoria personal.'],
          ['Tú', 'Instrucciones del proyecto (la regla pasa a ser explícita)',
            'Definición vigente (aprobada por el comité de dirección, vigente desde el 1 de septiembre): absentismo = horas de ausencia no planificadas sobre horas teóricas, excluyendo vacaciones, permisos retribuidos y bajas por maternidad o paternidad. Si el usuario pide otra definición, responde primero con esta y pregunta si quiere otra para comparar. Cita siempre la definición usada junto a la cifra. Si la memoria o un mensaje contradicen esta definición, avísalo antes de calcular.',
            'La última frase protege contra memoria antigua: la regla escrita manda y el conflicto se hace visible.'],
          ['Tú', 'Perfil: solo preferencias',
            'Respondo en español de España, con tono directo y sin relleno. Prefiero tablas para cifras y listas cortas para decisiones. Trabajo con exportaciones de un sistema de RR. HH. en Excel y Power BI; los datos son siempre agregados y ficticios en formación. No uses nombres de personas en los ejemplos.',
            'En el perfil no hay reglas de negocio ni datos de empresa: valen para cualquier proyecto y no caducan por un acuerdo del comité.'],
          ['Tú', 'Prueba de conflicto (fuerza una memoria antigua)',
            'Pregunta de control: «Calcula el absentismo con este ejemplo: 100 horas de ausencia, de ellas 20 por permiso retribuido; 1.000 teóricas». Resultado esperado: 8 %, citando la definición vigente. Si responde 10 %, la memoria antigua está ganando: edítala o bórrala en Manage.',
            null],
          ['Persona', 'Gobierno recurrente',
            'Cada mes: revisar Topics (5 minutos). En proyectos sensibles: «Use account memory» desactivado. Datos de personas: incógnito. Cuando cambie una regla del comité: se cambia en las instrucciones del proyecto y se pasa la prueba de conflicto; no «se le dice a Claude».',
            'La memoria es parte del mantenimiento, como revisar las fórmulas de un cuadro de mando.'],
        ],
        clave: 'auditar en incógnito, clasificar cada dato por quién debe verlo, pasar las reglas a instrucciones, dejar el perfil para preferencias, probar con un caso de conflicto y revisar cada mes. La memoria queda como comodidad, no como fuente de verdad.',
      },
      porDentro: [
        'La memoria tiene una limitación de diseño importante: su alcance es personal, por cuenta (y por proyecto), y el sistema decide qué guardar. Para un equipo o una auditoría, eso no sirve: necesitas configuración explícita, versionable y con responsable. Claude Code añade una variante: la memoria automática puede guardar por su cuenta lo aprendido de un proyecto en archivos que relee en sesiones siguientes; se gestiona con /memory, se desactiva con el ajuste autoMemoryEnabled o con la variable CLAUDE_CODE_DISABLE_AUTO_MEMORY, y esos archivos se revisan como se revisa un CLAUDE.md.',
        'Sobre los estilos de respuesta: las fuentes oficiales actuales llevan lo reutilizable de tono y formato a las skills. Si tu pantalla aún muestra «Estilos», trátalos como una preferencia de tono, no como una regla de negocio, y no los mezcles con instrucciones que digan cosas distintas.',
      ],
      dilo: {
        termino: 'Gobierno de la memoria', en: 'memory governance',
        define: 'Conjunto de decisiones sobre qué puede guardar una IA, quién lo ve, cuándo se revisa y qué debe tratarse sin dejar rastro, dentro de la política de la organización.',
        equipo: 'Preferencias en el perfil, reglas en el proyecto, lo delicado en incógnito, y revisamos lo que recuerda una vez al mes.',
        tecnico: 'Estado implícito por cuenta o proyecto, con controles de usuario (Manage, pausa, reset, aislamiento por proyecto) y de organización (Capabilities); las restricciones de negocio van en configuración explícita y versionable.',
        direccion: 'Sabemos qué puede recordar la herramienta, quién lo controla y qué nunca se le cuenta; las reglas que aplica están escritas y se pueden auditar.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Cuatro cosas quieres que «recuerde Claude» en tu trabajo de People Analytics.',
          datos: [
            ['Regla', 'La nueva definición de absentismo del comité'],
            ['Preferencia', 'Tablas para cifras, español de España, tono directo'],
            ['Consulta delicada', 'Cómo plantear una conversación sobre la salud de un empleado'],
            ['Plan', 'Claude Enterprise; la organización tiene la memoria activada'],
          ],
          o: [
            ['Pedir a Claude «recuerda esto» para las cuatro', false, 'Mezcla una regla de negocio, una preferencia y un dato sensible en una memoria que ni se comparte ni se audita.'],
            ['Regla en las instrucciones del proyecto; preferencia en el perfil; la consulta delicada en incógnito', true, 'Cada una en su capa: la regla visible y compartida, la preferencia personal y estable, y lo delicado sin rastro.'],
            ['Desactivar la memoria de la organización y poner todo en mensajes', false, 'Desproporcionado y no te corresponde decidirlo; además repetir todo en cada mensaje es frágil.'],
          ],
          experto: 'No decido por comodidad, sino por quién debe ver la regla y cuánto debe durar. Lo que el equipo debe cumplir, escrito; lo personal, en el perfil; lo delicado, sin rastro. La memoria queda como apoyo y se revisa cada mes.' },
        { tipo: 'auditar', p: 'La política de memoria de un equipo de Finanzas tiene cuatro fallos.',
          lineas: [
            'La memoria está activada para todos y nadie la revisa.',
            'La política de cierre vive solo en lo que Claude «ha aprendido» de las conversaciones.',
            'Consultas sobre el sueldo de personas concretas se hacen en el chat normal.',
            'Se asume que, como Claude no guarda cuentas bancarias, no hace falta cuidado con los datos financieros.',
            'Las preferencias de formato están en el perfil de cada persona.',
          ],
          fallos: [
            [0, 'La memoria no caduca sola: lo antiguo se sigue aplicando y nadie lo corrige.', 'Revisión mensual de Topics y responsable de la política.'],
            [1, 'Una regla de cierre no puede depender de la memoria personal: no se comparte, no se audita y puede quedar desactualizada.', 'Escrita en las instrucciones del proyecto o en una skill, con responsable.'],
            [2, 'Datos de personas concretas en un chat que queda en historial y puede alimentar la memoria.', 'Incógnito, y datos agregados siempre que se pueda (02.6).'],
            [3, 'No guardar números de cuentas no autoriza a contar cualquier dato financiero: la red de seguridad cubre ciertos datos, no todo lo sensible de tu empresa.', 'Regla propia: solo datos agregados, y consulta a protección de datos.'],
          ] },
      ],
      llevate: 'Qué no entra en memoria: lo sensible y los datos de personas. Quién manda: la organización en Team y Enterprise, sin ver la memoria de cada miembro. Y dónde va cada regla: del equipo, en proyecto o skill; personal, en el perfil; delicado, incógnito.',
    },
  ],

  taller: {
    intro: 'Un escenario de decisión, una auditoría de memoria y la petición de revisión que usarás cada mes.',
    comprueba: [
      { tipo: 'escenario', p: 'Un colega de Educación de tu empresa quiere que Claude «se acuerde» de la guía de evaluación de su academia y de los datos de un alumno con necesidades especiales.',
        datos: [
          ['Guía de evaluación', 'Normas de la academia que deben aplicar los 15 docentes'],
          ['Alumno', 'Información sensible de una persona concreta'],
          ['Herramienta', 'Claude con memoria activada y proyectos disponibles'],
        ],
        o: [
          ['Guardar ambas cosas en la memoria para que se apliquen solas', false, 'La guía debe verla y cumplirla todo el equipo, y el dato de un alumno es sensible.'],
          ['La guía, en las instrucciones de un proyecto compartido; el caso del alumno, anonimizado, en incógnito y sin guardarse', true, 'La regla del equipo, explícita y compartida; el dato sensible, sin rastro y mínimo.'],
          ['Pegar cada vez la guía y el expediente completo del alumno en el chat normal', false, 'Repetir es frágil y mete datos sensibles de una persona en el historial.'],
        ],
        experto: 'Separo lo que debe cumplir el equipo (explícito, compartido) de lo que es sensible (mínimo y sin rastro).' },
      { tipo: 'mejorar', p: 'Escribe la petición para revisar y corregir lo que Claude recuerda de ti.',
        original: '¿Te acuerdas de lo del absentismo?',
        modelo: 'Actúa como mi auditor de memoria. Enumera en una tabla todo lo que recuerdas de mí y de mi trabajo: dato, si es preferencia o regla de negocio, y si podría contener datos de personas. No inventes nada: si no tienes guardado algo, di «sin datos».\nDespués de que yo revise la lista:\n- Olvida la definición de absentismo que incluía los permisos retribuidos.\n- No guardes nada sobre la consulta de la semana pasada acerca de un empleado.\nLa definición vigente la tendrás en las instrucciones del proyecto de People Analytics.',
        mira: [
          'Pide ver lo que recuerda antes de cambiar nada.',
          'Dice qué olvidar con precisión.',
          'Quita lo delicado y no lo repite.',
          'Lleva la regla crítica a las instrucciones, no a la memoria.',
        ] },
    ],
  },

  practica: [
    ['Audita tu memoria', 'Abre Ajustes › Tu Claude › Manage y clasifica los Topics en «correcto», «corregir» y «borrar».', 10],
    ['Mapa de tus reglas', 'Haz una tabla con tus 8-10 reglas habituales y marca en qué capa vive cada una (mensaje, skill, proyecto, perfil o memoria). Mueve a instrucciones las que deban cumplirse.', 15],
    ['Prueba el incógnito y la memoria del proyecto (opcional)', 'Haz una consulta en incógnito y comprueba que no aparece en el historial; en un proyecto, prueba «Use account memory» desactivado.', 10],
  ],
  entregable: {
    titulo: 'Tu política personal de memoria y reglas',
    enunciado: 'Revisa lo que Claude recuerda de ti y escribe tu política: qué dejas que aprenda, dónde vive cada regla de tu trabajo (perfil, proyecto, skill o mensaje), qué haces siempre en incógnito, cuándo trabajas sin memoria y cada cuánto la revisas. Contrástala con la política de memoria de tu empresa (o con quién debes preguntarlo).',
    entrega: [
      'La auditoría de tu memoria: temas correctos, a corregir y a borrar.',
      'El mapa de reglas: cada una en su capa, con una frase de porqué.',
      'Tu política: memoria para…, perfil para…, proyecto para…, incógnito para…, revisión cada…',
      'Qué permite la política de memoria de tu empresa y quién la controla.',
    ],
    rubrica: [
      ['Auditoría', 'No revisa la memoria.', 'Clasifica los temas y corrige lo antiguo.', 'Y detecta reglas críticas que vivían solo en la memoria y las traslada.'],
      ['Capas', 'No distingue memoria de instrucciones.', 'Preferencias en perfil, reglas en proyecto o skill, y lo delicado en incógnito.', 'Y evita duplicar o contradecir reglas entre capas.'],
      ['Datos y empresa', 'Ignora la política de la organización.', 'Comprueba qué permite su empresa y evita datos de personas.', 'Y fija revisión periódica y una prueba de conflicto cuando cambie una regla.'],
    ],
    revisar: 'Actúa como responsable de protección de datos. Evalúa mi política personal de memoria con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<politica>\n[pega aquí tu auditoría, tu mapa de reglas, tu política y lo que permite tu empresa]\n</politica>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué tipo de consulta debería hacer siempre en incógnito y no he previsto.',
  },

  errores: [
    ['No revisar nunca la memoria.', 'Revisión mensual en Ajustes › Tu Claude › Manage.'],
    ['Reglas críticas solo en la memoria.', 'Por escrito en instrucciones del proyecto, skill o CLAUDE.md.'],
    ['Temas delicados o datos de personas en chats normales.', 'Incógnito, y datos agregados.'],
    ['La misma regla en dos capas con versiones distintas.', 'Un solo sitio por regla; la documentación no define cuál manda.'],
  ],

  clave: {
    frases: [
      { cuando: 'Una regla debe cumplirse siempre', frase: 'No «recuérdalo»: ponlo en las instrucciones del proyecto.', evita: 'Dejar una regla del comité en la memoria.' },
      { cuando: 'Algo ya no es cierto', frase: 'Olvida [lo antiguo] y recuerda [lo vigente], y confírmamelo.', evita: 'Dar por hecho que se actualizó solo.' },
      { cuando: 'Vas a consultar algo sobre una persona', frase: 'Abre un chat de incógnito y usa datos agregados.', evita: 'Preguntar por un empleado concreto en el chat normal.' },
      { cuando: 'Quieres saber qué sabe de ti', frase: 'Enumera en una tabla lo que recuerdas de mí, sin inventar.', evita: 'Preguntar «¿te acuerdas de…?».' },
    ],
    ejemplos: [
      ['«Recuerda que el absentismo se calcula sin permisos retribuidos.»', 'Definición en las instrucciones del proyecto + «avisa si la memoria o un mensaje la contradicen».', 'La regla pasa a ser visible, compartida y comprobable.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'El comité cambia otra definición. ¿Qué haces primero?',
        o: [
          ['Decírselo a Claude en un chat para que lo recuerde', false, 'No se comparte ni se audita, y puede quedar desactualizada.'],
          ['Cambiar las instrucciones del proyecto y pasar una prueba de conflicto', true, 'Explícito, compartido y verificado.'],
          ['Restablecer la memoria entera', false, 'Borra todo, incluido lo que sí vale, y la regla sigue sin estar escrita.'],
        ] },
      { tipo: 'detectar', p: 'Tres notas guardadas en una memoria. ¿Cuál no debería estar?',
        lineas: [
          'Prefiere tablas para las cifras.',
          'Trabaja con Excel y Power BI.',
          'Un empleado concreto está de baja por un problema de salud y cobra una cantidad determinada.',
        ],
        fallo: 2,
        porque: 'Son datos de una persona concreta y sensibles: no deben quedar guardados.',
        arreglo: 'Bórralo en Manage y haz esas consultas en incógnito, con datos agregados.' },
    ],
  },
  chuleta: {
    titulo: 'Antes de pedir que Claude lo recuerde',
    puntos: [
      '¿Es una regla que debe cumplirse? Entonces va por escrito en proyecto, skill o CLAUDE.md.',
      '¿Habla de personas o es sensible? Incógnito, datos agregados y nada guardado.',
      '¿Quién debe verlo? Si el equipo, no vive en una memoria personal.',
    ],
    plantilla: 'Auditoría de memoria',
  },

  entrevista: [
    ['¿Cómo evitarías que una IA aplique una regla de negocio obsoleta que «aprendió» hace meses?',
      'Separaría lo implícito de lo explícito: las reglas de negocio van por escrito en instrucciones o skills, con responsable y versión; la memoria queda para preferencias y se revisa cada mes. Y añadiría una prueba de conflicto: un caso con respuesta conocida que detecte si la memoria antigua está ganando.',
      'Distinguir configuración explícita de estado implícito y diseñar una verificación, no solo desactivar la memoria.'],
    ['¿Qué riesgos de privacidad tiene la memoria de un asistente de IA en una empresa?',
      'Que acumule datos de personas o temas sensibles sin que nadie los vea, y que se aplique en contextos donde no toca. Lo gobierno con tres capas: política de la organización (activar o no, Capabilities), controles del usuario (revisar, pausar, aislar por proyecto) y hábitos (incógnito y datos agregados). Y no me apoyo en que el sistema no guarde ciertos datos: la responsabilidad de no darlos sigue siendo mía.',
      'Visión de gobierno por capas y de responsabilidad, sin confiar ciegamente en el producto.'],
    ['¿Por qué una regla en el perfil, otra en un proyecto y otra en una skill, y no todo en un mismo sitio?',
      'Por alcance y mantenimiento. El perfil vale para todas mis conversaciones y cambia poco; el proyecto, solo para ese tema y lo ve el equipo; la skill es un procedimiento que se carga cuando hace falta y puede compartirse. Una regla en dos sitios acaba contradiciéndose, y la documentación no fija cuál manda, así que la pongo en uno solo.',
      'Criterio de alcance y mínima duplicación, con conciencia de las lagunas de la documentación.'],
  ],

  esencial: {
    resumen: [
      'Claude solo ve su contexto; las capas (mensaje, skill, proyecto, perfil y memoria) añaden notas antes de empezar. La memoria es la única que no escribes tú.',
      'Se gobierna en Ajustes › Tu Claude: ver y editar Topics, pausar, restablecer; el + apaga la memoria para un chat; el incógnito no deja rastro; cada proyecto puede tener la suya.',
      'Qué no entra: lo sensible va aparte por defecto y hay datos que nunca se guardan, pero no es un permiso: no cuentes datos de personas si no hace falta.',
      'En Team y Enterprise la organización controla la memoria en Organization settings › Capabilities y no ve la de cada miembro.',
      'Las reglas que deben cumplirse van por escrito, en un solo sitio, y se prueban con un caso de conflicto.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Es una preferencia estable tuya', 'Perfil (Instrucciones en Ajustes › Tu Claude).'],
      ['Es una regla de un tema o de un equipo', 'Instrucciones del proyecto o skill.'],
      ['Es solo para esta petición', 'En el mensaje.'],
      ['Consulta delicada o sobre personas', 'Chat de incógnito y datos agregados.'],
      ['El proyecto es sensible', 'Desactivar «Use account memory» en el proyecto.'],
      ['Algo guardado ya no es cierto', 'Editar o borrar en Manage, o pedirlo en el chat.'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'chat', nombre: 'Auditoría de memoria', uso: 'Revisión mensual, mejor en incógnito.',
        texto: 'Actúa como mi auditor de memoria. Enumera en una tabla todo lo que recuerdas de mí y de mi trabajo: dato, si es una preferencia o una regla de negocio, y si podría contener datos de personas.\nNo inventes nada: si no tienes algo guardado, di «sin datos».\nNo cambies nada todavía: espera mis instrucciones.\nDespués de que yo revise, olvida [lo que ya no es cierto] y recuerda [la versión correcta].' },
      { tipo: 'Prompt', donde: 'chat', secundaria: true, nombre: 'Enseñar una preferencia', uso: 'Para algo estable y personal, nunca para reglas de negocio ni datos de personas.',
        texto: 'Recuerda esto para futuras conversaciones: [preferencia estable de formato o de forma de trabajo].\nNo guardes datos de personas concretas ni información sensible.' },
      { tipo: 'Prompt', donde: 'sistema', secundaria: true, nombre: 'Regla con aviso de conflicto', uso: 'Para las instrucciones de un proyecto donde una regla no debe depender de la memoria.',
        texto: 'Regla vigente: [definición completa, con fecha y quién la aprobó].\nCita siempre la definición usada junto a la cifra.\nSi un mensaje o algo que recuerdes la contradice, avísalo antes de calcular y usa la regla vigente.' },
    ],
  },

  repaso: [
    ['¿Qué diferencia hay entre el contexto de una conversación y la memoria?', 'El contexto es lo que hay en esa conversación; la memoria es información guardada de conversaciones anteriores que se añade al contexto de las nuevas.'],
    ['¿Cómo ves y editas lo que Claude recuerda?', 'En Ajustes › Tu Claude, «Manage» junto a «Your memory»: cada tema se puede leer, editar o borrar; o pidiéndolo en el chat.'],
    ['¿Qué diferencia hay entre pausar y restablecer?', 'Pausar conserva lo guardado y deja de usarlo y de crear nuevo; restablecer borra toda la memoria y no se puede deshacer.'],
    ['¿Dónde pones una regla que debe cumplirse siempre?', 'Por escrito en las instrucciones del proyecto, una skill o CLAUDE.md, no solo en la memoria.'],
    ['¿Quién controla la memoria en Team y Enterprise?', 'La organización (propietarios, en Organization settings › Capabilities); no pueden ver la memoria de cada miembro y, si la apagan, los usuarios no pueden reactivarla.'],
  ],
  masAlla: [
    ['La memoria no caduca sola', 'Un dato que fue cierto hace seis meses se sigue aplicando hoy si nadie lo corrige. Revisarla es parte del mantenimiento, como revisar las fórmulas de un cuadro de mando.'],
    ['Importar memoria de otro asistente', 'Función experimental en Ajustes › Tu Claude («Start import»): pegas el texto que te da el otro asistente y pulsas «Add to memory». Conviene quitar antes lo sensible, y la memoria de Claude se centra en el trabajo, así que puede no conservar datos personales sin relación laboral.'],
    ['Memoria y equipo', 'Si compartes proyectos, explica a tu equipo qué se recuerda y qué no. La confianza en la herramienta depende de saber qué guarda y quién lo controla.'],
    ['Memoria al trabajar con tareas y archivos', 'Claude usa lo que recuerda en las tareas que hace; para una tarea sin memoria, desactívala en el menú + antes del primer mensaje.'],
  ],
  glosario: [
    ['Contexto', 'La información que Claude tiene delante en una conversación para responder.'],
    ['Memoria', 'Información que Claude guarda de vuestras conversaciones para usarla en las siguientes.'],
    ['Instrucciones del perfil', 'Texto que escribes una vez y se aplica a todas tus conversaciones.'],
    ['Instrucciones de proyecto', 'Reglas que valen solo para los chats de ese proyecto.'],
    ['Incógnito', 'Conversación que no se guarda en historial ni en memoria.'],
    ['Gobierno de la memoria', 'Decisiones sobre qué se guarda, quién lo ve, cuándo se revisa y qué se trata sin rastro.'],
  ],
  fuentes: [
    ['Claude Help Center · Use Claude’s chat search and memory', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'],
    ['Claude Help Center · Import and export your memory from Claude', 'https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude'],
    ['Claude Help Center · Understanding Claude’s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
  ],
};
