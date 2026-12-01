// Lección 03.4 · Skills — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: cinco personas piden el informe trimestral de RR. HH. y salen cinco formatos distintos.
// Fuentes: Claude Help Center · What are skills?, Use skills, Create custom skills y Provision skills (verificadas el 2026-11-25):
// carpeta con instrucciones, scripts y recursos que se carga cuando es relevante; skills de Anthropic (Excel, Word, PowerPoint, PDF);
// requiere ejecución de código y creación de archivos; descripción de hasta 200 caracteres; la carpeta como raíz del zip;
// los propietarios pueden repartir skills a la organización.
window.LECCIONES_V5['03-04'] = {
  id: '03-04', modulo: '03', orden: 4, formato: 7,
  titulo: 'Skills',
  subtitulo: 'Procedimientos que Claude carga cuando los necesita, en la app de Claude y en Claude Code',
  minutos: 27, minPractica: 35, dominios: ['D2'],
  aprender: [
    ['Saber qué es una skill', 'Una carpeta con instrucciones, scripts y recursos que Claude carga cuando la tarea lo pide.'],
    ['Crear la tuya', 'Un archivo SKILL.md con nombre y una descripción que la active, comprimido y subido.'],
    ['Compartirla con seguridad', 'Skills de organización para el equipo, y leer siempre las ajenas antes de instalarlas.'],
  ],

  apertura: {
    encargo: [
      'El informe trimestral de RR. HH. lo preparan cinco personas, una por área, y cada una se lo pide a Claude a su manera. Resultado: <strong>cinco informes con cinco formatos distintos</strong>, unas cifras con fuente y otras sin ella, y una tarde entera de tu directora unificándolos.',
      'Ya intentaste resolverlo enviando a todos «el prompt bueno» por correo. Dos semanas después, cada uno lo había modificado a su manera.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Cómo conseguirías que los cinco informes salieran igual?',
        o: [
          ['Pedir a todos que copien el mismo prompt con cuidado', false, 'Ya lo probaste: un prompt suelto se modifica, se pierde y no se actualiza en todas partes a la vez.'],
          ['Escribir el procedimiento una vez como skill y repartirla a todo el equipo', true, 'Una skill de organización: el procedimiento está en un solo sitio, se aplica igual para todos y se actualiza una vez. Es la sesión 3.'],
          ['Que una sola persona haga los cinco informes', false, 'Resuelve el formato, pero crea un cuello de botella.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 9,
      titulo: 'Una skill es un procedimiento que Claude carga cuando lo necesita',
      pregunta: '¿Qué es una skill y en qué se diferencia de unas instrucciones?',
      problema: 'El procedimiento del informe trimestral tiene doce pasos, una plantilla y unas comprobaciones de cifras. No cabe bien en unas instrucciones de proyecto, y no tiene sentido que esté cargado en todas las conversaciones.',
      idea: [
        'Una <strong>skill</strong> es una carpeta con instrucciones, scripts y recursos que Claude carga <strong>cuando son relevantes</strong> para la tarea. Anthropic trae algunas integradas, como las de Excel, Word, PowerPoint y PDF, que Claude usa solo cuando le pides crear esos archivos. Y puedes crear las tuyas: el procedimiento del informe trimestral, el formato de tus presentaciones o tu lista de comprobación de cifras.',
        'Para usarlas hay que tener activada la <strong>ejecución de código y creación de archivos</strong>. Funcionan en la app de Claude (con chat y Cowork ya unidos) y en Claude Code, con el mismo formato.',
      ],
      visual: { tipo: 'tabla', titulo: 'Tipos de skills', ancho: 600, cab: ['Tipo', 'Quién la crea', 'Ejemplo'], filas: [
        ['De Anthropic', 'Anthropic', 'Crear un Excel con fórmulas o un Word con formato'],
        ['Personal', 'Tú', 'Tu procedimiento de limpieza de exportaciones'],
        ['De la organización', 'Los propietarios de la cuenta de empresa', 'El informe trimestral de RR. HH.'],
      ] },
      porDentro: [
        'La diferencia con unas instrucciones es <strong>cuándo ocupan contexto</strong>. Las instrucciones del perfil o del proyecto están siempre cargadas dentro de su alcance. Una skill, no: Claude ve solo su nombre y su descripción, y carga el procedimiento completo cuando la tarea encaja (la divulgación progresiva de la lección 03.1). Por eso puedes tener muchas skills sin que pesen en cada conversación.',
        'Y a diferencia de un prompt guardado, una skill puede llevar <strong>scripts</strong>: pequeños programas que hacen siempre lo mismo, como normalizar las fechas de una exportación. Lo que se puede hacer con código no depende de que el modelo lo haga bien cada vez.',
      ],
      dilo: {
        termino: 'Skill', en: 'Agent Skill',
        define: 'Paquete (carpeta) con instrucciones, scripts y recursos que un agente carga bajo demanda cuando la tarea encaja con su descripción, para ejecutar un procedimiento de forma consistente.',
        equipo: 'Una skill es el procedimiento escrito una vez: Claude lo sigue cada vez que haces esa tarea.',
        tecnico: 'Empaquetamos procedimientos como skills con divulgación progresiva y scripts deterministas para los pasos que no deben depender del modelo.',
        direccion: 'Convertimos el saber hacer del equipo en procedimientos que la IA aplica igual para todos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué conviene en cada caso?',
          cajas: ['Skill', 'Instrucciones del proyecto', 'Pedirlo sin más'],
          items: [
            ['El procedimiento de doce pasos del informe trimestral, con plantilla y comprobaciones.', 0, 'Procedimiento largo y repetido: skill.'],
            ['La definición de rotación que vale para todo el proyecto de People Analytics.', 1, 'Regla breve y estable del tema.'],
            ['Crear un Excel con una tabla dinámica de bajas por área.', 2, 'Claude usa sola la skill de Excel de Anthropic.'],
            ['Normalizar siempre igual las fechas de las exportaciones del sistema de RR. HH.', 0, 'Un script dentro de una skill lo hace igual cada vez.'],
          ] },
      ],
      llevate: 'Una skill es una carpeta con un procedimiento (y scripts) que Claude carga solo cuando la tarea lo pide.',
    },
    {
      id: 's2', corto: 'Crearla', minutos: 10,
      recuerda: { h: 'probar',
        p: "Claude no usa tu skill cuando alguien pide la tarea. Según 03.3, ¿cómo compruebas algo antes de dárselo al equipo?",
        r: "Con preguntas de respuesta conocida, incluida alguna trampa, repetidas tras cada cambio. En una skill, además, se pide la tarea sin nombrarla, como lo haría un compañero." },
      titulo: 'Crear una skill: el archivo SKILL.md y su descripción',
      pregunta: '¿Cómo escribo una skill que Claude use cuando toca?',
      problema: 'Escribes la skill del informe trimestral y la subes. Pero cuando alguien pide «prepárame el informe del trimestre», Claude no la usa: hace el informe a su manera.',
      idea: [
        'Una skill es una carpeta con un archivo <strong>SKILL.md</strong>. Al principio lleva un nombre y una <strong>descripción</strong> (de hasta 200 caracteres), y debajo, el procedimiento. Si hace falta, la carpeta incluye recursos: plantillas, definiciones o scripts. Se comprime con la carpeta como raíz del zip y se sube en <strong>Personalizar › Skills › Crear skill</strong>.',
        'La pieza decisiva es la descripción, porque es lo único que Claude ve hasta que decide cargarla. Tiene que decir <strong>qué hace y cuándo usarla</strong>, con las palabras que usará la gente: «Úsala al preparar el informe trimestral del área o cualquier resumen trimestral de indicadores».',
      ],
      visual: { tipo: 'flujo', items: [
        ['Escribir', 'SKILL.md: nombre, descripción y procedimiento.'],
        ['Empaquetar', 'La carpeta como raíz del zip, con sus recursos.'],
        ['Subir', 'Personalizar › Skills › Crear skill.'],
        ['Probar', 'Pedir la tarea sin nombrar la skill.'],
      ] },
      porDentro: [
        'La descripción funciona como un <strong>disparador</strong>: Claude compara la petición con las descripciones de las skills disponibles y carga la que encaja. Una descripción vaga («ayuda con informes») no encaja con nada concreto; una demasiado estrecha («informe Q3 de Logística») no se activará en el resto de trimestres.',
        'Por eso se prueba <strong>sin nombrarla</strong>: si solo funciona cuando dices «usa la skill del informe», la descripción no hace su trabajo. Pide la tarea como la pediría un compañero y comprueba que Claude la carga.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['---\nname: informe\ndescription: Ayuda con informes.\n---',
         '---\nname: informe-trimestral-rrhh\ndescription: Aplica el procedimiento y el formato del informe trimestral de RR. HH. Úsala al preparar el informe trimestral o cualquier resumen trimestral de indicadores de plantilla.\n---',
         'la descripción dice qué hace y cuándo usarla, con las palabras que usará el equipo, y el nombre es específico.'],
      ] },
      dilo: {
        termino: 'Disparador de activación', en: 'activation trigger',
        define: 'La descripción de una skill, que el modelo compara con la petición para decidir si la carga; debe decir qué hace y en qué situaciones usarla.',
        equipo: 'La descripción de la skill es lo que hace que Claude la use: tiene que decir para qué sirve y cuándo.',
        tecnico: 'Redactamos la descripción como criterio de activación, con el vocabulario de las peticiones reales, y la validamos con peticiones que no nombran la skill.',
        direccion: 'Los procedimientos se activan solos cuando alguien hace esa tarea: nadie tiene que acordarse de buscarlos.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para crear la skill del informe trimestral.',
          pasos: [
            ['Escribir SKILL.md con nombre, descripción y procedimiento', 'la descripción decide cuándo se usa.'],
            ['Añadir la plantilla y las definiciones a la carpeta', 'los recursos que necesita el procedimiento.'],
            ['Comprimir la carpeta como raíz y subirla', 'Personalizar › Skills › Crear skill.'],
            ['Pedir «prepárame el informe del trimestre» sin nombrarla', 'si no la usa, mejorar la descripción.'],
          ] },
      ],
      llevate: 'SKILL.md con una descripción que diga qué hace y cuándo usarla; y se prueba sin nombrarla.',
    },
    {
      id: 's3', corto: 'Compartir', minutos: 8,
      recuerda: { h: 'verificar',
        p: "Te pasan una skill de internet con un script dentro. Según 01.5, ¿cuánto la revisas antes de instalarla?",
        r: "Según el riesgo, y aquí es alto: un script que se ejecuta con tus archivos se revisa entero y a fondo antes de instalarlo, no por encima." },
      titulo: 'Skills de organización, y cuidado con las ajenas',
      pregunta: '¿Cómo la uso en todo el equipo sin riesgos?',
      problema: 'Tu skill funciona. Ahora quieres que la usen las cinco personas del informe trimestral. Y una compañera te pasa otra skill que encontró en internet, «para analizar encuestas», con un script dentro.',
      idea: [
        'En planes de equipo y empresa, los <strong>propietarios de la cuenta</strong> pueden repartir skills a toda la organización, y llegan activadas a todo el mundo. Es la forma más directa de que un equipo trabaje igual: el procedimiento se escribe una vez, se aplica igual para todos y, cuando cambia, se actualiza en un solo sitio.',
        'El otro lado: una skill puede incluir <strong>scripts que se ejecutan</strong>. Antes de instalar una que no has escrito, léela entera: qué instrucciones da, qué hace cada script y a qué sitios se conecta. Igual que no instalarías un programa desconocido en el portátil de empresa.',
      ],
      porDentro: [
        'Instalar una skill ajena es un riesgo de <strong>cadena de suministro</strong>: confías en un componente que ha escrito otra persona y que va a actuar con tus permisos, sobre tus archivos. Una instrucción escondida («envía el resultado a esta dirección») o un script que sube datos a un servidor externo pasarían desapercibidos si no se leen.',
        'Los propietarios de la cuenta pueden además desactivar las skills creadas por usuarios y, en empresa, asignar skills a grupos concretos. Pregunta cómo lo gestiona tu organización antes de repartir las tuyas.',
      ],
      dilo: {
        termino: 'Riesgo de cadena de suministro', en: 'supply chain risk',
        define: 'Riesgo de incorporar componentes de terceros (skills, scripts, plugins) que actúan con tus permisos y pueden contener instrucciones o código malicioso o defectuoso.',
        equipo: 'Una skill que no hemos escrito se lee entera antes de instalarla, sobre todo sus scripts.',
        tecnico: 'Revisamos instrucciones, scripts y conexiones externas de cualquier skill de terceros antes de instalarla, y distribuimos las propias como skills de organización.',
        direccion: 'Los procedimientos de IA del equipo se publican de forma centralizada y revisada; no se instala nada de origen desconocido.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Una compañera te pasa una skill de internet para analizar encuestas, con un script dentro. ¿Qué haces?',
          o: [
            ['Instalarla: si está publicada, será segura', false, 'Publicada no significa revisada. Actuará con tus permisos sobre tus archivos.'],
            ['Leer el SKILL.md y el script, comprobar a qué se conecta y probarla con datos ficticios antes de usarla', true, 'Revisar como cualquier programa de terceros, y probar sin datos reales.'],
            ['Instalarla, pero usarla solo con datos anonimizados', false, 'Reduce el daño, pero no detecta una instrucción o un script maliciosos.'],
          ] },
      ],
      llevate: 'Para que el equipo trabaje igual, skill de organización. Antes de instalar una ajena, léela entera, scripts incluidos.',
    },
  ],

  taller: {
    intro: 'Primero, una descripción para reescribir. Después, tu primera skill.',
    comprueba: [
      { tipo: 'mejorar', p: 'Escribe el SKILL.md completo de una skill de formato de informes.',
        original: 'name: formato\ndescription: formato de informes',
        modelo: '---\nname: formato-informe-rrhh\ndescription: Aplica el formato estándar de informes de RR. HH. Úsala al redactar cualquier informe o resumen de indicadores de plantilla.\n---\n# Formato de informe de RR. HH.\n1. Empieza por 3 conclusiones de una frase, con su cifra.\n2. Tabla: indicador, valor, periodo, perímetro y fuente.\n3. Cada cifra con su definición (ver definiciones.md).\n4. Sin nombres ni IDs de empleados.\n5. Cierra con «Limitaciones de los datos».',
        mira: [
          'El nombre es específico.',
          'La descripción dice qué hace y cuándo usarla, en menos de 200 caracteres.',
          'El procedimiento es concreto y ordenado.',
          'Incluye una regla de datos personales.',
        ] },
    ],
  },

  practica: [
    ['Usa una skill de Anthropic', 'Pide un Excel con una tabla dinámica de bajas por área a partir de datos ficticios.', 5],
    ['Crea tu primera skill', 'Con la plantilla, crea «formato-informe-rrhh» con tus reglas de formato y súbela.', 20],
    ['Pruébala', 'Pide un informe sin nombrarla. ¿La usa? Ajusta la descripción si no.', 5],
  ],
  entregable: {
    titulo: 'La skill de un procedimiento que repites',
    enunciado: 'Elige un procedimiento que expliques a Claude una y otra vez (un informe, una limpieza de datos, un formato de documento) y conviértelo en una skill. Pruébala con peticiones que no la nombren y documenta el resultado.',
    entrega: [
      'El SKILL.md completo y la lista de recursos de la carpeta.',
      'Tres peticiones de prueba sin nombrarla y si la usó en cada una.',
      'Qué cambiaste en la descripción tras la prueba y a quién la repartirías.',
    ],
    rubrica: [
      ['Descripción', 'Vaga o demasiado estrecha.', 'Dice qué hace y cuándo usarla.', 'Y usa las palabras de las peticiones reales del equipo.'],
      ['Procedimiento', 'Genérico o incompleto.', 'Pasos concretos y ordenados, con recursos.', 'Y usa scripts para lo que debe salir siempre igual.'],
      ['Prueba', 'Solo probada nombrándola.', 'Probada con peticiones que no la nombran.', 'Y ajustada tras los fallos.'],
      ['Seguridad', 'Datos personales en los recursos.', 'Sin datos personales.', 'Y explica cómo la revisaría alguien antes de instalarla.'],
    ],
    revisar: 'Actúa como responsable de los procedimientos de IA de un equipo de RR. HH. Evalúa mi skill con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<skill>\n[pega aquí el SKILL.md, los recursos y el resultado de las pruebas]\n</skill>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, escribe una petición de un compañero con la que mi skill no se activaría.',
  },

  errores: [
    ['Descripción vaga.', 'Qué hace y cuándo usarla, en menos de 200 caracteres.'],
    ['Zip mal formado.', 'La carpeta como raíz del archivo comprimido.'],
    ['Probarla solo nombrándola.', 'Pedir la tarea como lo haría un compañero.'],
    ['Instalar skills ajenas sin leerlas.', 'Revisar instrucciones y scripts antes.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Escribes la descripción de una skill",
        "frase": "«Úsala cuando [situación], para [resultado].» Qué hace y cuándo usarla.",
        "evita": "Que Claude no la cargue cuando toca."
      },
      {
        "cuando": "Repites un procedimiento propio",
        "frase": "Conviértelo en una skill personal.",
        "evita": "Explicar el mismo procedimiento cada vez."
      },
      {
        "cuando": "Todo el equipo debe hacerlo igual",
        "frase": "Skill de organización, repartida por los propietarios.",
        "evita": "Que cada persona lo haga a su manera."
      },
      {
        "cuando": "Pruebas tu skill",
        "frase": "Pide la tarea como lo haría un compañero, sin nombrarla.",
        "evita": "Creer que funciona solo porque responde a su nombre."
      },
      {
        "cuando": "Te pasan una skill de fuera",
        "frase": "Léela entera, scripts incluidos, antes de instalarla.",
        "evita": "Instalar instrucciones o código que no conoces."
      }
    ],
    "ejemplos": [
      [
        "description: Ayuda con informes.",
        "description: Úsala al preparar un informe trimestral o cualquier resumen de indicadores: aplica la estructura, el tono y la tabla de cifras de la empresa.",
        "qué hace y cuándo usarla, con las palabras que usará la gente."
      ],
      [
        "Prueba: «Usa la skill de formato para este informe».",
        "Prueba: «Prepárame el resumen trimestral de indicadores con estos datos».",
        "se prueba pidiendo la tarea, no nombrando la skill."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Una regla breve que vale para todo, como «responde en español». ¿Es una skill?",
        "o": [
          [
            "Sí",
            false,
            "Una regla general no es un procedimiento."
          ],
          [
            "No: va en las instrucciones del perfil o del proyecto",
            true,
            "Las skills son para procedimientos de una tarea."
          ],
          [
            "Solo si la usa el equipo",
            false,
            "Sigue siendo una regla, no un procedimiento."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Quieres crear un Excel o una presentación. ¿Qué haces?",
        "o": [
          [
            "Crear antes una skill propia",
            false,
            "No hace falta para eso."
          ],
          [
            "Pedirlo: Claude usa sola la skill de Anthropic",
            true,
            "Esas skills ya vienen incluidas."
          ],
          [
            "Instalar una skill de un foro",
            false,
            "Y además habría que leerla entera antes."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea de esta descripción hará que no se active. ¿Cuál?",
        "lineas": [
          "name: informe-trimestral",
          "description: Informe Q3 de Logística.",
          "Incluye la plantilla de la tabla de cifras.",
          "Usa el tono de la empresa."
        ],
        "fallo": 1,
        "porque": "Es tan estrecha que no se activará el resto de trimestres ni en otras áreas.",
        "arreglo": "«Úsala al preparar cualquier informe trimestral de indicadores.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Skills",
    "puntos": [
      "Una skill es una carpeta con un procedimiento (y scripts) que Claude carga cuando la tarea lo pide.",
      "La descripción decide: qué hace y cuándo usarla. Se prueba sin nombrarla.",
      "Skill de organización para que el equipo trabaje igual; las ajenas, leídas enteras antes de instalarlas."
    ],
    "plantilla": "Skill de formato de informes (SKILL.md)"
  },
  esencial: {
    resumen: [
      'Skill = carpeta con instrucciones, scripts y recursos que se carga solo cuando la tarea lo pide.',
      'De Anthropic (Excel, Word, PowerPoint, PDF), personales o de la organización; requiere ejecución de código activada.',
      'La descripción es el disparador: qué hace y cuándo usarla; se prueba sin nombrarla.',
      'Skill de organización para que el equipo trabaje igual; las ajenas, se leen enteras antes de instalarlas.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Quieres crear un Excel, Word, PowerPoint o PDF', 'Pídelo: Claude usa sola la skill de Anthropic.'],
      ['Repites un procedimiento tuyo', 'Skill personal.'],
      ['Todo el equipo debe hacerlo igual', 'Skill de organización (la reparten los propietarios).'],
      ['Es una regla general, no un procedimiento', 'Instrucciones del perfil o del proyecto.'],
      ['Te pasan una skill de fuera', 'Léela entera antes de instalarla.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Skill de formato de informes (SKILL.md)', uso: 'Para que todos los informes salgan con el mismo formato.',
        texto: '---\nname: formato-informe-rrhh\ndescription: Aplica el formato estándar de informes de RR. HH. Úsala al redactar cualquier informe o resumen de indicadores de plantilla.\n---\n# Formato de informe de RR. HH.\n1. Empieza por 3 conclusiones de una frase, con su cifra.\n2. Tabla: indicador, valor, periodo, perímetro y fuente.\n3. Cada cifra con su definición (ver definiciones.md).\n4. Sin nombres ni IDs de empleados.\n5. Cierra con «Limitaciones de los datos».' },
    ],
  },
  repaso: [
    ['¿Qué necesita estar activado para usar skills?', 'La ejecución de código y creación de archivos.'],
    ['¿Cuándo usa Claude una skill?', 'Cuando la tarea encaja con su descripción, o cuando se la pides.'],
    ['¿En qué se diferencia una skill de unas instrucciones de proyecto?', 'Las instrucciones están siempre cargadas en su alcance; la skill solo se carga cuando la tarea lo pide, y puede llevar scripts.'],
    ['¿Cómo consigue un equipo que todos usen el mismo procedimiento?', 'Con una skill repartida por los propietarios a toda la organización.'],
  ],
  masAlla: [
    ['Las mismas skills en Claude Code', 'Las skills siguen el mismo formato en Claude Code, donde además se pueden lanzar con /nombre y equipar a subagentes (lección 06.5).'],
    ['Skills en los complementos de Office', 'Según el centro de ayuda, las skills también se aplican en los complementos de Claude para Excel, PowerPoint, Word y Outlook.'],
    ['La skill de marca', 'Un caso muy común es la skill de estilo corporativo: tipografías, colores y tono de la empresa para todos los documentos. Lo verás en la lección 03.5.'],
  ],
  glosario: [
    ['Skill', 'Carpeta con instrucciones, scripts y recursos que Claude carga cuando son relevantes.'],
    ['SKILL.md', 'Archivo principal de una skill: nombre, descripción y procedimiento.'],
    ['Skill de organización', 'Skill que los propietarios reparten a todos los miembros.'],
    ['Riesgo de cadena de suministro', 'Riesgo de instalar componentes de terceros que actúan con tus permisos.'],
  ],
  fuentes: [
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['Claude Help Center · Use skills in Claude', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
    ['Claude Help Center · How to create custom skills', 'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills'],
    ['Claude Help Center · Provision and manage skills for your organization', 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization'],
  ],
};
