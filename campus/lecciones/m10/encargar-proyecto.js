// Lección 10.5 · Encargar un proyecto completo — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: una herramienta para que los responsables pidan formación para su equipo (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Code · Best practices («Brainstorm with Claude first»: que te entreviste hasta poder
// escribir la especificación en SPEC.md y empezar una sesión nueva para construir; dar una comprobación que devuelva pasa o no
// pasa) y Anthropic · Effective harnesses for long-running agents (lista de requisitos con su estado, progreso escrito y
// trabajo por partes).
window.LECCIONES_V5['10-05'] = {
  id: '10-05', modulo: '10', orden: 5, formato: 7,
  titulo: 'Encargar un proyecto completo',
  subtitulo: 'Como un buen cliente: idea → especificación → fases con criterios de aceptación → entrega comprobada',
  minutos: 27, minPractica: 40, dominios: ['D1', 'D2'],
  aprender: [
    ['Convertir una idea en especificación', 'Dejando que Claude te entreviste hasta poder escribirla.'],
    ['Definir criterios de aceptación', 'Cómo sabrás que cada parte está terminada.'],
    ['Gestionar el proyecto por fases', 'Como un jefe de proyecto: entregas pequeñas, comprobadas y guardadas.'],
  ],

  apertura: {
    encargo: [
      'Tu directora quiere acabar con los correos y las hojas de cálculo sueltas: <strong>una pequeña herramienta para que los responsables pidan formación para su equipo</strong>, RR. HH. la apruebe o la rechace y todo quede registrado con su coste. Te lo encarga a ti, «que ya sabes manejar Claude Code».',
      'No vas a programarlo tú, pero sí a encargarlo y aceptarlo. Tu primer impulso es abrir Claude Code y escribir: «Hazme una herramienta de solicitudes de formación».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué es lo primero que haces?',
        o: [
          ['Pedirle que la construya y corregir sobre la marcha', false, 'Construirá su idea de la herramienta, no la tuya ni la de tu directora; descubrirás al final que falta lo esencial.'],
          ['Dejar que Claude te entreviste hasta poder escribir la especificación, y construir después en una sesión nueva', true, 'Pensar antes de construir, y en conversaciones separadas. Sesión 1.'],
          ['Buscar una plantilla de herramienta parecida en internet', false, 'Puede inspirar, pero no recoge vuestras reglas: quién aprueba, qué datos, qué presupuesto.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Especificar', minutos: 9,
      recuerda: { h: 'terminado',
        p: "Un proyecto entero descrito en una frase. Según 01.0, ¿qué tiene que quedar escrito antes de construir?",
        r: "Terminado cuando, qué no tocar, plan antes de actuar e informe final. En un proyecto, eso es la especificación." },
      titulo: 'De la idea a la especificación',
      pregunta: '¿Cómo convierto una idea vaga en un encargo que se pueda construir?',
      problema: '«Una herramienta de solicitudes de formación» cabe en mil herramientas distintas. ¿Quién la usa? ¿Qué aprueba RR. HH.? ¿Qué pasa si se pasa del presupuesto?',
      idea: [
        'Para encargar un proyecto no necesitas saber construirlo: necesitas saber <strong>pedirlo y aceptarlo</strong>. La guía de Claude Code propone empezar con una <strong>entrevista</strong>: pedir a Claude que te haga preguntas, de una en una, hasta poder escribir una especificación completa en <strong>SPEC.md</strong>.',
        'Después, <strong>una sesión nueva para construir</strong> a partir de ella. Así la conversación de construir no arrastra las dudas, los cambios de idea y las opciones descartadas de la de pensar: arranca con un documento limpio y aprobado.',
      ],
      visual: { tipo: 'flujo', titulo: 'Del encargo a la entrega', items: [
        ['Idea', 'Una frase: qué problema resuelve y para quién'],
        ['Entrevista', 'Claude pregunta hasta poder escribir la especificación'],
        ['Especificación', 'SPEC.md con requisitos y criterios de aceptación'],
        ['Fases', 'Sesión nueva: una fase cada vez, con evidencia y commit'],
        ['Aceptación', 'Criterio a criterio, con la evidencia delante'],
      ] },
      porDentro: [
        'La entrevista funciona porque Claude sabe qué preguntas suele necesitar una especificación (usuarios, permisos, datos, casos raros) y tú tienes las respuestas. Cada pregunta que responde ahora es una suposición que no tendrá que hacer al construir.',
        'Si la herramienta la va a usar la empresa, la entrevista debe cubrir desde el principio a TI, la protección de datos y quién la mantiene (módulo 09). Es más barato decidirlo en la especificación que rehacerlo después.',
      ],
      dilo: {
        termino: 'Especificación funcional', en: 'functional specification',
        define: 'Documento que describe qué debe hacer un sistema, para quién y con qué reglas, de forma que otro pueda construirlo y comprobarlo sin preguntar.',
        equipo: 'Antes de construir, escribimos qué tiene que hacer y para quién.',
        tecnico: 'SPEC.md con requisitos numerados, actores, reglas de negocio y criterios de aceptación; implementación en sesión limpia.',
        direccion: 'Definimos el alcance por escrito antes de construir: menos sorpresas, menos retrabajo.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué pregunta debería hacerte la entrevista y no estaba en tu idea inicial?',
          o: [
            ['¿Qué colores prefieres?', false, 'Puede venir después; no cambia qué hay que construir.'],
            ['¿Qué pasa si una solicitud supera el presupuesto del área?', true, 'Una regla de negocio que, si nadie la pregunta, el agente se inventa o ignora.'],
            ['¿Qué lenguaje de programación usamos?', false, 'Es una decisión técnica que puede tomar Claude con tu visto bueno; lo esencial son las reglas del negocio.'],
          ] },
      ],
      llevate: 'Primero que te entreviste hasta escribir SPEC.md; después, construir en una sesión nueva a partir de ella.',
    },
    {
      id: 's2', corto: 'Criterios', minutos: 9,
      recuerda: { h: 'probar',
        p: "«Que sea segura» o «que vaya bien en el móvil» no se pueden comprobar. Según 03.3, ¿cómo se convierte un deseo en algo comprobable?",
        r: "Con casos de respuesta conocida: qué haces, qué debe pasar y cómo lo ves. Si no puedes escribir la prueba, todavía es un deseo." },
      titulo: 'Criterios de aceptación comprobables',
      pregunta: '¿Cómo sabré que cada parte está terminada?',
      problema: 'La especificación dice: «Que sea segura», «que vaya bien en el móvil» y «que el coste cuadre». Son deseos razonables, pero nadie puede decir si se cumplen.',
      idea: [
        'El corazón del encargo son los <strong>criterios de aceptación</strong>: frases <strong>comprobables</strong> que dicen cuándo algo está hecho. «Que sea segura» no se puede comprobar; «un responsable solo ve las solicitudes de su equipo» sí: se prueba con dos responsables ficticios.',
        'Cada requisito lleva su criterio, y entre ellos tienen que estar los de <strong>seguridad y datos</strong>: quién ve qué, qué pasa sin sesión, qué datos de personas se guardan y cuáles no hacen falta. Son los que más se olvidan y los que más cuestan si fallan.',
      ],
      visual: { tipo: 'tabla', titulo: 'De deseo a criterio', ancho: 640, cab: ['Deseo', 'Criterio comprobable'], filas: [
        ['«Que sea segura»', '«Un responsable solo ve las solicitudes de su equipo; sin sesión, no se ve ninguna»'],
        ['«Que vaya en el móvil»', '«A 390 px no hay desplazamiento horizontal»'],
        ['«Que el coste cuadre»', '«El total del trimestre coincide con la suma de solicitudes aprobadas»'],
        ['«Que sea fácil»', '«Una solicitud se envía en menos de cinco campos»'],
      ] },
      porDentro: [
        'Un criterio comprobable es, a la vez, la instrucción para el agente y su prueba: la guía de Claude Code recomienda darle algo que pueda ejecutar y que devuelva «pasa» o «no pasa». Con criterios así, el agente puede verificar su propio trabajo antes de entregarlo.',
        'Si un criterio no se puede comprobar, reescríbelo hasta que se pueda. Si no hay forma, probablemente es un deseo que hay que concretar con quien lo pidió.',
      ],
      dilo: {
        termino: 'Criterio de aceptación', en: 'acceptance criterion',
        define: 'Condición comprobable que debe cumplirse para dar por terminado un requisito; sirve a la vez de instrucción y de prueba.',
        equipo: 'Cada cosa que pedimos lleva cómo comprobaremos que está hecha.',
        tecnico: 'Criterios verificables por requisito, incluidos los no funcionales (autorización, privacidad, rendimiento), traducibles a pruebas.',
        direccion: 'Sabemos de antemano cómo mediremos que el proyecto está terminado.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué criterio de esta especificación no se puede comprobar?',
          lineas: [
            'R1. Un responsable crea una solicitud con curso, persona, fecha y coste.',
            'R2. RR. HH. aprueba o rechaza cada solicitud, con un motivo si la rechaza.',
            'R3. La herramienta debe ser intuitiva y moderna.',
            'R4. Un responsable solo ve las solicitudes de su equipo.',
            'R5. El total del trimestre coincide con la suma de las aprobadas.',
          ],
          fallo: 2, porque: '«Intuitiva y moderna» son adjetivos: nadie puede decir si se cumple.',
          arreglo: 'R3. Una solicitud se envía en menos de cinco campos y sin instrucciones, a 1280 y a 390 px.' },
      ],
      llevate: 'Cada requisito, con un criterio comprobable; los de seguridad y datos, siempre. Si no se puede comprobar, reescríbelo.',
    },
    {
      id: 's3', corto: 'Fases', minutos: 9,
      titulo: 'Por fases y aceptando criterio a criterio',
      pregunta: '¿Cómo se construye y se cierra el proyecto?',
      problema: 'La especificación tiene doce requisitos. Claude propone construirlo todo de una vez «para que esté listo mañana».',
      idea: [
        'Con los criterios, el trabajo se reparte en <strong>fases</strong> pequeñas (lección 05.5): primero lo más incierto o lo que todo lo demás necesita (por ejemplo, quién ve qué), cada fase con su evidencia y su commit. Es el ciclo de la lección 10.1 a escala de proyecto.',
        'Y se acepta <strong>criterio a criterio</strong>, con la evidencia delante, en un <strong>acta de aceptación</strong>: qué criterio, qué evidencia y si pasa. Lo que no se puede comprobar, no está hecho. Es lo que hace un buen cliente con un proveedor humano, y lo que te permite llevar proyectos de IA en una empresa sin programar.',
      ],
      porDentro: [
        'Anthropic describe cómo sostener proyectos largos con agentes: una lista de requisitos con su estado, el progreso escrito en archivos y el trabajo por partes. SPEC.md, progreso.md y las fases son esa misma idea vista desde el papel de cliente.',
        'El acta de aceptación también protege: si algo falla meses después, queda claro qué se comprobó y qué no. En una empresa, es la diferencia entre «lo hizo la IA» y «lo aceptamos con estas pruebas».',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Aceptar la herramienta porque «se ve bien» en la demostración.',
         'Acta con los doce criterios y su evidencia: capturas, prueba con dos responsables ficticios, prueba sin sesión, total cuadrado. Dos criterios no pasaban (un responsable veía las solicitudes de otro equipo; el total no restaba las rechazadas) y se corrigieron antes de cerrar.',
         'aceptar con evidencia por criterio, no por impresión.'],
      ] },
      dilo: {
        termino: 'Prueba de aceptación', en: 'acceptance testing',
        define: 'Comprobación final, criterio a criterio, de que lo entregado cumple la especificación acordada, hecha por quien encargó el trabajo.',
        equipo: 'Lo damos por bueno cuando cada criterio tiene su prueba y pasa.',
        tecnico: 'UAT contra los criterios de la especificación, con evidencia registrada y pendientes trazados.',
        direccion: 'El proyecto se cierra con un acta de qué se ha comprobado; lo que no pasa no se acepta.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el proyecto de la herramienta de formación.',
          pasos: [
            ['Idea en una frase', 'problema y para quién.'],
            ['Entrevista y SPEC.md con criterios', 'en una conversación de pensar.'],
            ['Plan por fases en una sesión nueva', 'lo incierto primero.'],
            ['Cada fase con evidencia y commit', 'el ciclo de la 10.1.'],
            ['Acta de aceptación criterio a criterio', 'lo que no pasa, no se acepta.'],
          ] },
      ],
      llevate: 'Fases pequeñas con evidencia y commit, y aceptación criterio a criterio en un acta. Lo que no se puede comprobar, no está hecho.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo vago para convertir en entrevista. Después, la especificación de un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo como el arranque de una entrevista.',
        original: 'Hazme una herramienta para gestionar las solicitudes de formación del equipo.',
        modelo: 'Quiero construir una herramienta para que los responsables pidan formación para su equipo y RR. HH. la apruebe, con su coste registrado.\nEntrevístame: hazme preguntas de una en una hasta que puedas escribir una especificación completa.\nCubre: usuarios y qué ve cada uno, datos de personas que se guardan, presupuesto, qué pasa sin sesión, dónde se usará y qué no debe hacer.\nAl final, escribe SPEC.md con requisitos numerados y un criterio de aceptación comprobable por requisito.\nNo construyas nada en esta conversación.',
        mira: [
          'La idea en una frase, con para quién.',
          'Que pregunte de una en una.',
          'Cubre seguridad, datos y reglas de negocio.',
          'SPEC.md con criterios y nada de construir todavía.',
        ] },
    ],
  },

  practica: [
    ['Tu idea en una frase', 'Escribe la idea de un proyecto tuyo (de Mi plan o personal) en una frase: problema y para quién.', 5],
    ['Déjate entrevistar', 'Usa la plantilla de entrevista y consigue un SPEC.md con criterios de aceptación.', 25],
    ['Revisa los criterios', 'Comprueba que cada criterio se puede verificar y añade los de seguridad y datos.', 10],
  ],
  entregable: {
    titulo: 'La especificación y el plan de un proyecto tuyo',
    enunciado: 'Elige un proyecto que podrías encargar a un agente (para tu equipo o personal) y llévalo hasta antes de construir: entrevista, SPEC.md, plan por fases y el acta de aceptación en blanco. Datos ficticios. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La idea en una frase y las cinco preguntas de la entrevista que más cambiaron el proyecto.',
      'SPEC.md con requisitos numerados y un criterio comprobable por requisito.',
      'El plan por fases (qué va primero y por qué) y el acta de aceptación preparada.',
    ],
    rubrica: [
      ['Especificación', 'Construye desde la idea vaga.', 'Entrevista y SPEC.md antes de construir.', 'Y la construcción va en una sesión nueva.'],
      ['Criterios', 'Deseos («segura», «intuitiva»).', 'Un criterio comprobable por requisito.', 'E incluye seguridad, datos de personas y qué pasa sin sesión.'],
      ['Fases y aceptación', 'Todo de una vez; se acepta por impresión.', 'Fases con evidencia y acta por criterio.', 'Y lo más incierto va primero, con su porqué.'],
    ],
    revisar: 'Actúa como jefe de proyecto que va a aprobar el encargo de una herramienta interna a un agente de IA. Evalúa mi especificación y mi plan con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí la idea, las preguntas clave, SPEC.md, el plan por fases y el acta]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué requisito falta que descubriría un usuario el primer día.',
  },

  errores: [
    ['Construir desde la idea vaga.', 'Entrevista y especificación primero.'],
    ['Pensar y construir en la misma conversación.', 'Sesión nueva para construir.'],
    ['Criterios que no se pueden comprobar.', 'Frases con su prueba.'],
    ['Aceptar por impresión.', 'Acta con evidencia por criterio.'],
  ],
  esencial: {
    resumen: [
      'Idea → entrevista → especificación → fases → aceptación.',
      'Pensar en una conversación y construir en otra nueva, a partir de SPEC.md.',
      'Criterios de aceptación comprobables, incluidos seguridad y datos.',
      'Fases con evidencia y commit; aceptación criterio a criterio en un acta.',
    ],
    tabla: { titulo: 'Al encargar un proyecto, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Solo tienes una idea vaga', 'Entrevista hasta la especificación.'],
      ['La especificación es larga', 'Divídela en fases con su criterio cada una.'],
      ['Hay usuarios, datos o pagos', 'Criterios de seguridad explícitos y prueba con usuarios ficticios.'],
      ['Un criterio no se puede comprobar', 'Reescríbelo hasta que se pueda.'],
      ['El proyecto lo usará la empresa', 'TI, protección de datos y mantenimiento desde la especificación (módulo 09).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Entrevista para la especificación', uso: 'Primer paso de cualquier proyecto.',
        texto: 'Quiero construir [idea en una frase] para [quién].\nEntrevístame: hazme preguntas de una en una hasta que puedas escribir una especificación completa.\nCubre: usuarios y qué ve cada uno, qué podrán hacer, datos, seguridad, dónde se usará, qué no debe hacer y cómo sabremos que está terminado.\nAl final, escribe SPEC.md con requisitos numerados y un criterio de aceptación comprobable por requisito.\nNo construyas nada en esta conversación.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Acta de aceptación', uso: 'Para cerrar un proyecto o una fase.',
        texto: 'Proyecto: [nombre] · Fase: [n] · Fecha: [fecha]\nCriterio | Evidencia | ¿Pasa?\nR1 [criterio] | [captura / prueba / cifra] | [sí/no]\nR2 [criterio] | [...] | [...]\nPendientes: [...]\nDecisión: [aceptada / aceptada con pendientes / rechazada]' },
    ],
  },
  repaso: [
    ['¿Por qué construir en una sesión distinta de la de pensar?', 'Para que la conversación de construir no arrastre las dudas y cambios de la entrevista.'],
    ['¿Qué es un criterio de aceptación?', 'Una frase comprobable que dice cuándo una parte está terminada.'],
    ['¿Qué criterios se olvidan con más frecuencia?', 'Los de seguridad y datos: quién ve qué, qué pasa sin sesión y qué datos de personas se guardan.'],
    ['¿Cómo aceptas un proyecto?', 'Criterio a criterio, con la evidencia de cada uno, en un acta.'],
  ],
  masAlla: [
    ['Agentes de largo recorrido', 'Anthropic describe cómo hacer que un agente sostenga proyectos largos: una lista de requisitos con su estado, progreso escrito y trabajo por partes. Es la base de las lecciones 05.2 y 05.5, vista desde el papel de cliente.'],
    ['Con proveedores humanos', 'El mismo método sirve cuando la empresa contrata a un proveedor: especificación, criterios de aceptación y entregas por fases. Saber hacerlo con agentes te prepara para hacerlo con personas.'],
    ['Esta academia como caso', 'El campus se especificó así: «solo por invitación», «el progreso se guarda por usuario», «a 390 px no hay desplazamiento horizontal», «sin sesión no se descarga ninguna lección». Cada uno se comprueba en cada cambio.'],
  ],
  glosario: [
    ['Especificación', 'Documento que describe qué debe hacer un proyecto y cómo se comprueba.'],
    ['Criterio de aceptación', 'Condición comprobable que debe cumplirse para dar algo por terminado.'],
    ['Acta de aceptación', 'Registro de qué criterios se cumplen y con qué evidencia.'],
    ['Prueba de aceptación', 'Comprobación final, criterio a criterio, hecha por quien encargó el trabajo.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
  ],
};
