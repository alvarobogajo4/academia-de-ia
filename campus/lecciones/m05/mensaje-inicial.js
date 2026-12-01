// Lección 05.3 · El prompt inicial de un proyecto enorme — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el generador de certificados para empleados, un proyecto de varias semanas en Claude Code (datos ficticios).
// Fuentes verificadas el 2026-11-27: Anthropic · Effective harnesses for long-running agents (primera sesión que prepara:
// init.sh, claude-progress.txt, primer commit; mismas herramientas, solo cambia el mensaje; cada sesión lee progreso y git
// y hace una prueba básica antes de seguir) y Claude Code · Best practices / Memory.
window.LECCIONES_V5['05-03'] = {
  id: '05-03', modulo: '05', orden: 3, formato: 7,
  titulo: 'El prompt inicial de un proyecto enorme',
  subtitulo: 'Qué va en el primer mensaje, qué va en archivos y cómo arrancar cada sesión sin perder el rumbo',
  minutos: 27, minPractica: 25, dominios: ['D2', 'D3', 'D5'],
  aprender: [
    ['Repartir la información', 'Mensaje, especificación, CLAUDE.md, reglas, skills y archivo de progreso: cada cosa en su sitio.'],
    ['Escribir el primer mensaje', 'Corto, que no construye: prepara el terreno y pide un plan.'],
    ['Arrancar cada sesión', 'Un mensaje de arranque estándar para retomar el trabajo en minutos.'],
  ],

  apertura: {
    encargo: [
      'Administración de personal recibe cada mes unas <strong>300 peticiones de certificados</strong>: de empresa, de retenciones, de vacaciones disfrutadas. Vas a construir con Claude Code un generador que los prepara a partir de la exportación del sistema de RR. HH., para que una persona solo los revise y firme. Calculas <strong>cuatro o cinco semanas</strong> de sesiones.',
      'Ya tienes la SPEC.md (lección 05.2). Y tienes un documento de cuatro páginas con todo lo que sabes: los tipos de certificado, las reglas de cada uno, el estilo de la carta, la tecnología, los datos que no pueden salir… Tu idea es pegarlo entero en el primer mensaje y terminar con «empieza».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué debería hacer la primera sesión con Claude?',
        o: [
          ['Construir el primer tipo de certificado completo, para avanzar cuanto antes', false, 'Avanzar sin andamiaje obliga a cada sesión siguiente a adivinar dónde estabais. Construir empieza en la segunda.'],
          ['Preparar el terreno: estructura, archivo de progreso, cómo arrancar y probar el proyecto, primer commit y un plan por fases', true, 'Es lo que hacía la primera sesión en los experimentos de Anthropic: no construye, prepara. Sesión 2.'],
          ['Leer las cuatro páginas y resumirlas', false, 'Resumirlas no las lleva a ningún sitio donde la siguiente sesión pueda leerlas.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Repartir', minutos: 9,
      recuerda: { h: 'sitio',
        p: "Cuatro páginas de instrucciones en un solo mensaje. Según 03.1, ¿dónde va cada tipo de información?",
        r: "En el sitio más estrecho que no te obligue a repetir: lo de siempre en el archivo del proyecto, lo de una parte en reglas o skills y solo lo de hoy en el mensaje." },
      titulo: 'Las cuatro páginas, repartidas en archivos',
      pregunta: '¿Por qué no pegar todo en el primer mensaje?',
      problema: 'Tus cuatro páginas mezclan lo que vale siempre (las reglas de privacidad), lo que vale para una parte (el formato del certificado de retenciones), un procedimiento (cómo se valida cada certificado) y lo que es solo de hoy.',
      idea: [
        'Pegarlo todo en el mensaje tiene tres problemas. Se <strong>diluye</strong>: las reglas importantes compiten con todo lo demás. Se <strong>mezcla</strong> lo permanente con lo de hoy. Y se <strong>pierde</strong>: en cuanto la conversación se resume o empiezas otra sesión, lo que estaba solo en el mensaje desaparece.',
        'La solución es la misma que viste en la lección 03.1, aplicada a un proyecto grande: cada información en el sitio que la carga cuando hace falta. A esta disciplina se le llama <strong>ingeniería de contexto</strong>: decidir qué ve el modelo, cuándo y desde dónde.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Dónde vive cada cosa en un proyecto grande', items: [
        ['SPEC.md', 'Objetivo, alcance y requisitos. La leen todas las sesiones.', 'Los cinco tipos de certificado y cómo se comprueba cada uno'],
        ['CLAUDE.md', 'Reglas cortas que valen siempre. Se carga en cada sesión.', 'Solo id_empleado en los datos de trabajo'],
        ['Reglas por carpeta o skill', 'Lo de una parte o un procedimiento. Se carga cuando toca.', 'Cómo se valida un certificado de retenciones'],
        ['progreso.md y git', 'Qué está hecho y qué falta. Pone al día a la siguiente sesión.', 'Hecho: certificado de empresa. Sigue: retenciones'],
      ] },
      porDentro: [
        'Una conversación larga en Claude Code acaba <strong>compactándose</strong>: el sistema resume lo anterior para dejar sitio. Ese resumen conserva lo esencial, pero no garantiza que una regla dicha de pasada siga ahí. Los archivos, en cambio, se vuelven a leer: CLAUDE.md al empezar cada sesión, y la especificación y el progreso cuando el mensaje lo pide.',
        'Por eso, en un proyecto de semanas, el estado del trabajo debe vivir <strong>fuera de la conversación</strong>. La conversación es la mesa de trabajo de hoy; los archivos son el archivo del proyecto.',
      ],
      dilo: {
        termino: 'Ingeniería de contexto', en: 'context engineering',
        define: 'Diseño deliberado de qué información recibe un modelo, desde qué fuente y en qué momento, para que tenga lo necesario para cada tarea sin cargar lo irrelevante.',
        equipo: 'Lo que vale siempre va en CLAUDE.md, lo del proyecto en la SPEC y el avance en progreso.md: el mensaje solo trae lo de hoy.',
        tecnico: 'Externalizamos el estado a archivos versionados y dejamos en el contexto de cada sesión solo lo necesario para la tarea actual.',
        direccion: 'El proyecto no depende de una conversación: todo lo decidido está escrito, y cualquiera puede retomarlo.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Trozos de tus cuatro páginas. ¿Dónde va cada uno?',
          cajas: ['SPEC.md', 'CLAUDE.md', 'Skill o regla por carpeta', 'El mensaje'],
          items: [
            ['«El certificado de empresa debe incluir antigüedad y tipo de contrato; se comprueba con 3 casos ficticios.»', 0, 'Es un requisito con su comprobación.'],
            ['«En datos/trabajo solo id_empleado, nunca nombres ni DNI, porque se comparte con el equipo.»', 1, 'Regla corta que vale en todo el proyecto.'],
            ['«Para validar un certificado de retenciones: 1) cuadra la base con nómina, 2) revisa el tipo, 3) …»', 2, 'Procedimiento de una parte concreta.'],
            ['«Hoy, solo el certificado de vacaciones disfrutadas.»', 3, 'Solo vale para esta sesión.'],
          ] },
      ],
      llevate: 'Nada importante solo en el mensaje: SPEC para el qué, CLAUDE.md para lo de siempre, skills y reglas para lo de una parte, progreso.md para el avance.',
    },
    {
      id: 's2', corto: 'El primer mensaje', minutos: 9,
      titulo: 'El primer mensaje no construye: prepara',
      pregunta: '¿Qué le pido en la primera sesión?',
      problema: 'Con todo repartido en archivos, tu primer mensaje ya no tiene cuatro páginas. ¿Qué le pides entonces? Lo natural sería «empieza por el certificado de empresa».',
      idea: [
        'En los experimentos de Anthropic con agentes de larga duración, la primera sesión recibía un mensaje distinto al de las demás. <strong>No construía: preparaba</strong>. Dejaba montado lo que cualquier sesión posterior necesita para trabajar sola: la lista de requisitos, un archivo de progreso, un script para arrancar y probar el proyecto y un primer commit.',
        'A ese trabajo previo se le llama <strong>andamiaje</strong>. Y tiene una ventaja más: antes de escribir código, Claude propone un plan por fases y te hace preguntas. Corregir un plan cuesta una frase; corregir código, una tarde.',
      ],
      porDentro: [
        'Lo más interesante del experimento es que el agente que preparaba y el que construía eran <strong>el mismo</strong>: mismas instrucciones de sistema, mismas herramientas, mismo entorno. Solo cambiaba el primer mensaje. No hace falta un sistema complejo para trabajar en proyectos largos; hace falta saber qué pedir en cada momento.',
        'El script de arranque y prueba importa más de lo que parece. Si cada sesión puede ejecutar «arranca y comprueba» con un comando, empieza sabiendo si lo anterior funciona, en lugar de descubrirlo a mitad de trabajo.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['[Cuatro páginas con los cinco tipos de certificado, 40 reglas, estilo de la carta, tecnología y «empieza ya»]',
         'QUÉ QUEREMOS: un generador de certificados para administración de personal.\nTERMINADO CUANDO: se cumplen los requisitos de SPEC.md.\nDECIDIDO: tecnología y reglas, en SPEC.md y CLAUDE.md.\nDUDAS: cómo firmar los certificados.\nPRIMERA SESIÓN: no construyas todavía. Monta la estructura, un progreso.md y un script para arrancar y probar el proyecto; haz el primer commit. Después propón un plan por fases (entregable y comprobación de cada una) y hazme las preguntas que necesites.',
         'pasa de cuatro páginas a diez líneas: el detalle vive en archivos y la primera sesión prepara en lugar de construir.'],
      ] },
      dilo: {
        termino: 'Andamiaje', en: 'scaffolding',
        define: 'Infraestructura mínima que se monta al inicio de un proyecto para que el trabajo posterior se pueda hacer por partes: estructura, registro de progreso, forma de arrancar y probar, y control de versiones.',
        equipo: 'La primera sesión no hace certificados: deja montado todo para que las siguientes los hagan de uno en uno.',
        tecnico: 'Sesión de inicialización: estructura, script de arranque y pruebas, archivo de progreso y commit inicial; el desarrollo empieza en la siguiente.',
        direccion: 'Dedicamos la primera sesión a preparar el proyecto: después avanza más rápido y con menos errores.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu primer mensaje. Una línea va en contra de lo que debe hacer la primera sesión. ¿Cuál?',
          lineas: [
            'TERMINADO CUANDO: se cumplen los requisitos de SPEC.md.',
            'Monta la estructura, un progreso.md y un script para arrancar y probar el proyecto.',
            'Después, construye los cinco tipos de certificado para que podamos probarlos todos.',
            'Propón un plan por fases y hazme las preguntas que necesites.',
          ],
          fallo: 2,
          porque: 'La primera sesión prepara; construirlo todo de golpe es justo uno de los dos fallos típicos.',
          arreglo: 'Quitarla: los certificados se construyen de uno en uno desde la segunda sesión.' },
      ],
      llevate: 'Primera sesión = andamiaje: estructura, progreso.md, script de arranque y prueba, primer commit y plan por fases. Construir empieza después.',
    },
    {
      id: 's3', corto: 'Cada sesión', minutos: 9,
      recuerda: { h: 'fuente',
        p: "Escribes «sigue» y Claude no sabe qué quedó a medias. Según 01.1, ¿de dónde debería sacar ese estado?",
        r: "De lo que le das: cada sesión empieza sin recordar la anterior. El estado tiene que estar escrito en un archivo que lea al empezar, no en tu cabeza." },
      titulo: 'El mensaje de arranque de cada sesión',
      pregunta: '¿Cómo retomo el proyecto tras días sin tocarlo?',
      problema: 'Han pasado cuatro días. Abres Claude Code y escribes «sigue con los certificados». Claude no sabe que el de retenciones quedó a medias ni que el de empresa dejó de funcionar al cambiar la plantilla.',
      idea: [
        'Desde la segunda sesión, cada una empieza con el mismo <strong>mensaje de arranque</strong>: ponerse al día leyendo el archivo de progreso, el historial de git y la especificación; arrancar el proyecto y comprobar que lo ya hecho sigue funcionando; y solo entonces elegir la siguiente pieza pendiente y hacer únicamente esa.',
        'Es exactamente lo que hacía cada sesión en el experimento de Anthropic: leer progreso y git, ejecutar una prueba básica de principio a fin y, si algo fallaba, arreglarlo antes de añadir nada nuevo. Así un fallo nunca se acumula debajo de trabajo nuevo.',
      ],
      porDentro: [
        'Cada sesión empieza sin recuerdo de las anteriores: su contexto está vacío salvo lo que cargan los archivos. Por eso el traspaso entre sesiones funciona como un <strong>relevo de turno</strong> en una planta: quien entra lee el parte, comprueba el estado y continúa. El archivo de progreso es el parte.',
        'El historial de git complementa al progreso: los mensajes de commit dicen qué cambió y cuándo, y permiten volver al último punto bueno si la comprobación inicial falla.',
      ],
      dilo: {
        termino: 'Traspaso entre sesiones', en: 'session handoff',
        define: 'Mecanismo por el que una sesión de trabajo deja por escrito el estado (hecho, pendiente, problemas abiertos) para que la siguiente, sin memoria de la anterior, lo retome sin perder información.',
        equipo: 'Cada sesión acaba actualizando progreso.md y empieza leyéndolo: así nadie depende de acordarse.',
        tecnico: 'El estado se externaliza en progreso.md y en el historial de git; cada sesión arranca con una comprobación de extremo a extremo antes de tocar nada.',
        direccion: 'El proyecto se puede pausar y retomar sin pérdidas, lo continúe quien lo continúe.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena lo que hace cada sesión a partir de la segunda.',
          pasos: [
            ['Leer progreso.md, el historial de git y la SPEC', 'ponerse al día.'],
            ['Arrancar el proyecto y comprobar que lo hecho funciona', 'si algo falla, se arregla primero.'],
            ['Elegir la siguiente pieza pendiente y hacer solo esa', 'una funcionalidad por sesión.'],
            ['Comprobarla, hacer commit y actualizar progreso.md', 'el parte para la siguiente sesión.'],
          ] },
      ],
      llevate: 'Cada sesión: ponerse al día, comprobar lo anterior, hacer una sola pieza y dejar el parte escrito.',
    },
  ],

  taller: {
    intro: 'Primero, un mensaje de arranque para mejorar. Después, los dos mensajes de tu proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este mensaje para que sirva de arranque en cualquier sesión a partir de la segunda.',
        original: 'Sigue con los certificados. Acuérdate de que no se pueden poner nombres y de que el de retenciones lleva la base. Hazlo todo lo que puedas.',
        modelo: 'Lee progreso.md, el historial de git reciente y SPEC.md.\nArranca el proyecto y comprueba que lo ya hecho funciona; si algo falla, arréglalo antes de seguir.\nDespués elige la siguiente funcionalidad pendiente de mayor prioridad y haz solo esa.\nAl terminar: compruébala (enséñame la evidencia), haz commit con un mensaje claro y actualiza progreso.md.',
        mira: [
          '«Acuérdate de…» desaparece: si hay que recordarlo en cada sesión, va en CLAUDE.md o en la SPEC.',
          'Antes de avanzar, comprueba lo anterior.',
          '«Todo lo que puedas» se cambia por una sola pieza.',
          'Termina dejando el parte escrito.',
        ] },
    ],
  },

  practica: [
    ['Reparte la información', 'Toma un proyecto grande tuyo y reparte lo que sabes en la tabla «Dónde vive cada cosa».', 10],
    ['Escribe el primer mensaje', 'Con la plantilla, en menos de 15 líneas. Si no cabe, algo debería estar en un archivo.', 10],
    ['Guarda tu mensaje de arranque', 'Adáptalo a tu proyecto y guárdalo donde lo tengas a mano para cada sesión.', 5],
  ],
  entregable: {
    titulo: 'El arranque de un proyecto de semanas',
    enunciado: 'Para un proyecto tuyo de varias semanas (el generador de certificados, el aviso de documentación del onboarding, el informe de plantilla automatizado), reparte la información en archivos y escribe los dos mensajes: el de la primera sesión y el de arranque de las siguientes.',
    entrega: [
      'El reparto: qué va en SPEC.md, CLAUDE.md, skills o reglas por carpeta y el mensaje.',
      'El primer mensaje, en menos de 15 líneas.',
      'El mensaje de arranque y la plantilla de progreso.md que usará.',
    ],
    rubrica: [
      ['Reparto', 'Todo en el mensaje o en un archivo.', 'Cada información en su sitio.', 'Y explica qué se perdería si se quedara en la conversación.'],
      ['Primer mensaje', 'Pide construir.', 'Prepara: andamiaje y plan por fases.', 'Y pide un script de arranque y prueba y las dudas abiertas.'],
      ['Arranque', '«Sigue con lo de ayer.»', 'Lee progreso, git y SPEC; hace una pieza.', 'Y comprueba lo anterior antes de avanzar y deja el parte.'],
    ],
    revisar: 'Actúa como tech lead que va a heredar este proyecto mañana. Evalúa su arranque con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<arranque>\n[pega aquí el reparto, el primer mensaje, el mensaje de arranque y la plantilla de progreso.md]\n</arranque>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué información te faltaría para continuar el proyecto sin preguntar a nadie.',
  },

  errores: [
    ['Pegar todas las reglas en el mensaje.', 'Llévalas a archivos que se cargan solos o cuando toca.'],
    ['Pedir que construya en el primer mensaje.', 'Primero andamiaje y plan; construir, después.'],
    ['No tener archivo de progreso.', 'La siguiente sesión adivina dónde estabais.'],
    ['Avanzar sin comprobar lo anterior.', 'Cada sesión empieza arrancando y probando lo hecho.'],
  ],
  esencial: {
    resumen: [
      'Ingeniería de contexto: nada importante solo en el mensaje; especificación, CLAUDE.md, skills y progreso viven en archivos.',
      'El primer mensaje no construye: monta el andamiaje (estructura, progreso, script de arranque y prueba, commit) y pide un plan por fases.',
      'Cada sesión siguiente: ponerse al día, comprobar lo anterior, hacer una sola pieza y dejar el parte.',
      'El agente que prepara y el que construye son el mismo: solo cambia el mensaje.',
    ],
    tabla: { titulo: 'Dónde vive cada cosa', cab: ['Información', 'Dónde'], filas: [
      ['Objetivo, alcance y requisitos', 'SPEC.md'],
      ['Reglas permanentes y cortas', 'CLAUDE.md'],
      ['Reglas de una sola parte', 'Reglas por carpeta (.claude/rules)'],
      ['Procedimientos que se repiten', 'Skill'],
      ['Qué está hecho y qué falta', 'progreso.md e historial de git'],
      ['Lo de esta sesión', 'El mensaje'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Primer mensaje de un proyecto grande', uso: 'Solo para la primera sesión.',
        texto: 'QUÉ QUEREMOS\n[objetivo y para quién]\n\nTERMINADO CUANDO\nSe cumplen los requisitos de [SPEC.md].\n\nDECIDIDO\n[tecnología, estilo, límites]; el detalle está en [SPEC.md] y [CLAUDE.md].\n\nDUDAS ABIERTAS\n[lo que aún no sabes]\n\nPRIMERA SESIÓN\nNo construyas todavía. Monta la estructura del proyecto, un progreso.md y un script para arrancar y probar el proyecto, y haz el primer commit.\nDespués propón un plan por fases (cada una con su entregable y cómo se comprueba) y hazme las preguntas que necesites.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Mensaje de arranque de cada sesión', uso: 'Para empezar cualquier sesión a partir de la segunda.',
        texto: 'Lee progreso.md, el historial de git reciente y [SPEC.md].\nArranca el proyecto y comprueba que lo ya hecho funciona; si algo falla, arréglalo antes de seguir.\nDespués elige la siguiente funcionalidad pendiente de mayor prioridad y haz solo esa.\nAl terminar: compruébala (enséñame la evidencia), haz commit con un mensaje claro y actualiza progreso.md.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'progreso.md', uso: 'El parte que deja cada sesión para la siguiente.',
        texto: '# Progreso\n\n## Hecho\n- [fecha] [pieza] — comprobada con [cómo]\n\n## Siguiente\n- [pieza de mayor prioridad]\n\n## Problemas abiertos\n- [qué falla o qué falta decidir]\n\n## Cómo arrancar y probar\n- [comando]' },
      { tipo: 'Estructura de carpetas', secundaria: true, nombre: 'Proyecto grande con Claude', uso: 'Estructura de partida: cada archivo tiene un papel claro en el trabajo por fases.',
        texto: 'proyecto/\n├── CLAUDE.md          ← reglas permanentes (corto)\n├── SPEC.md            ← qué construimos y cómo se comprueba\n├── progreso.md        ← qué está hecho y qué sigue\n├── decisiones.md      ← decisiones tomadas y su porqué\n├── .claude/\n│   ├── settings.json  ← permisos y hooks (candados)\n│   ├── rules/         ← reglas de una sola parte\n│   └── skills/        ← procedimientos que se repiten\n├── datos/\n│   ├── originales/    ← solo lectura: exportaciones tal cual\n│   └── trabajo/       ← copias con las que trabaja Claude\n├── src/               ← código\n├── pruebas/           ← comprobaciones\n└── salidas/           ← informes y archivos generados' },
    ],
  },
  repaso: [
    ['¿Qué hace la primera sesión de un proyecto grande?', 'Preparar, no construir: estructura, archivo de progreso, cómo arrancar y probar, primer commit y un plan por fases.'],
    ['¿Por qué no basta con que una regla esté en la conversación?', 'Porque al compactarse la conversación o cambiar de sesión se puede perder; los archivos se vuelven a leer.'],
    ['¿Qué tres fuentes lee el mensaje de arranque?', 'El archivo de progreso, el historial de git y la especificación.'],
    ['¿Qué hace cada sesión antes de añadir algo nuevo?', 'Arrancar el proyecto y comprobar que lo ya hecho funciona; si falla, arreglarlo primero.'],
  ],
  masAlla: [
    ['Qué no poner en CLAUDE.md', 'La guía de Claude Code propone una prueba para cada línea: ¿la encontraría Claude leyendo el código, y la iría a mirar? Si sí, sobra. Quédate con el comando de pruebas, las decisiones no documentadas, los lugares engañosos y lo que hayas corregido dos veces.'],
    ['Probar como un usuario', 'En el experimento de Anthropic, las pruebas unitarias y las llamadas sueltas dejaban pasar funciones que no funcionaban de principio a fin. Lo que las encontró fue probar como lo haría una persona, con un navegador automatizado. En tu caso: generar un certificado completo y abrirlo, no solo comprobar que el script no da error.'],
    ['Lo verás también en el módulo 10', 'La lección 10.4 vuelve sobre el estado fuera de la conversación desde el lado técnico: memoria de agentes, compactación y archivos de estado.'],
  ],
  glosario: [
    ['Andamiaje', 'Lo mínimo para trabajar por fases: estructura, archivo de progreso, forma de arrancar y probar, y primer commit.'],
    ['Ingeniería de contexto', 'Decidir qué información ve el modelo, desde dónde y cuándo.'],
    ['Mensaje de arranque', 'Petición estándar para empezar cada sesión: ponerse al día, comprobar y elegir la siguiente pieza.'],
    ['progreso.md', 'Archivo donde se anota qué está hecho, qué sigue y qué problemas quedan abiertos.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
