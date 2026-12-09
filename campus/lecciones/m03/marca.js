// Lección 03.9 · La marca en un solo sitio — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: cada presentación de RR. HH. sale con un azul distinto y llega una nueva versión de la guía de marca.
// Fuentes: Claude Help Center · skills y proyectos (verificadas el 2026-11-25). Caso de método: no hay una función oficial «marca»;
// se usa una skill con la guía y sus plantillas, que Claude combina con las skills de Word, PowerPoint o Excel.
window.LECCIONES_V5['03-05'] = {
  id: '03-05', modulo: '03', orden: 9, formato: 7,
  titulo: 'La marca en un solo sitio',
  subtitulo: 'Colores, tipografías, tono y plantillas escritos una vez y aplicados en todo lo que genera Claude',
  minutos: 25, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Escribir la marca como reglas exactas', 'Códigos de color, tipografías, tono y reglas comprobables, no descripciones.'],
    ['Convertirla en una skill', 'Que Claude combina con las de Word, PowerPoint o Excel.'],
    ['Mantenerla', 'Un dueño, una versión, una fecha y los cambios en un solo sitio.'],
  ],

  apertura: {
    encargo: [
      'En el último comité de dirección se presentaron tres documentos de RR. HH.: el informe de plantilla, el plan de formación y la encuesta de clima. <strong>Cada uno con un azul distinto</strong>, dos tipografías diferentes y un tono que iba de lo institucional a lo coloquial. La directora de Comunicación lo comentó.',
      'Todos se habían hecho con Claude, pidiendo «con los colores de la empresa». Y para complicarlo, Comunicación publica el mes que viene la versión 2 de la guía de marca.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Por qué sale cada documento con un azul distinto?',
        o: [
          ['Porque Claude no sabe usar colores', false, 'Sabe aplicar un color exacto si se lo das. El problema es lo que se le pide.'],
          ['Porque «los colores de la empresa» no dice qué colores: cada vez Claude elige un azul plausible', true, 'Una descripción no es una regla. Con el código exacto (#0B2545), el azul es siempre el mismo. Es la sesión 1.'],
          ['Porque cada persona usa un modelo distinto', false, 'Con el mismo modelo pasaría igual: falta la información exacta.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Códigos, no palabras', minutos: 8,
      recuerda: { h: 'ejemplos',
        p: "«Tono cercano» se interpreta de una forma distinta cada vez. Según 02.4, ¿qué enseña un estilo mejor que describirlo?",
        r: "Los ejemplos: describir deja que Claude lo imagine; un ejemplo real le enseña cómo es. En la marca, además, códigos exactos en lugar de adjetivos." },
      titulo: 'La marca son reglas exactas, no descripciones',
      pregunta: '¿Qué hay que darle a Claude para que la marca salga igual siempre?',
      problema: '«Azul corporativo», «tipografía elegante», «tono cercano»: cada persona lo describe a su manera y Claude lo interpreta cada vez de una forma. El resultado es coherente dentro de cada documento, pero distinto entre documentos.',
      idea: [
        'Para que la marca salga igual siempre, hay que darla como <strong>reglas exactas y comprobables</strong>: colores con su código (#0B2545, no «azul oscuro»), tipografías con su nombre, el tono con ejemplos de lo que se dice y lo que no, y reglas de uso concretas («logotipo arriba a la izquierda; nunca sobre fotos»).',
        'Y como cualquier regla que se repite (lección 03.1), se escribe <strong>una vez, en un solo sitio</strong>. En Claude, ese sitio es una <strong>skill de marca</strong>: una carpeta con la guía de estilo y, si hace falta, las plantillas oficiales.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué contiene una skill de marca', ancho: 600, cab: ['Pieza', 'Ejemplo'], filas: [
        ['Colores con su código', 'Principal #0B2545; acento #13A89E; texto #1F2937'],
        ['Tipografías', 'Títulos: Source Serif; texto: Inter'],
        ['Tono', 'Directo, cercano, sin tecnicismos; de tú en interno'],
        ['Reglas y plantillas', 'Logotipo arriba a la izquierda; portada de informe oficial'],
      ] },
      porDentro: [
        'Una descripción deja espacio a la interpretación, y un modelo de lenguaje rellena ese espacio con lo más probable para cada documento (lección 01.1). Un código hexadecimal no deja espacio: #0B2545 es un único color. Cuanto más exacta es la regla, menos varía el resultado.',
        'En diseño profesional, a estos valores exactos y compartidos se les llama <strong>tokens de diseño</strong>: el color principal, el de acento o el tamaño del título, definidos una vez y usados por todos los productos. La skill de marca es tu conjunto de tokens para todo lo que genera Claude.',
      ],
      dilo: {
        termino: 'Tokens de diseño', en: 'design tokens',
        define: 'Valores exactos y con nombre (colores, tipografías, tamaños, espaciados) que definen una identidad visual y que todas las piezas usan igual, en lugar de descripciones interpretables.',
        equipo: 'Los colores de la marca van con su código, no con palabras: así salen iguales siempre.',
        tecnico: 'Definimos la identidad como tokens de diseño en una skill de marca, que Claude aplica al generar documentos y presentaciones.',
        direccion: 'Todo lo que produce RR. HH. con IA sale con la imagen oficial de la empresa, sin revisiones manuales de formato.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Cuáles de estas reglas de marca son exactas y cuáles se prestan a interpretación?',
          cajas: ['Exacta', 'Interpretable'],
          items: [
            ['«Color principal: #0B2545.»', 0, 'Un único color posible.'],
            ['«Usa colores sobrios y profesionales.»', 1, 'Cada documento elegirá una sobriedad distinta.'],
            ['«Títulos en Source Serif, 28 pt.»', 0, 'Tipografía y tamaño concretos.'],
            ['«Tono cercano pero profesional.»', 1, 'Necesita ejemplos de lo que se dice y lo que no.'],
          ] },
      ],
      llevate: 'La marca son reglas exactas (códigos, nombres, ejemplos), escritas una vez en una skill.',
    },
    {
      id: 's2', corto: 'Escribirla', minutos: 9,
      titulo: 'La skill de marca y cómo se combina',
      pregunta: '¿Cómo escribo la skill para que se aplique en todo?',
      problema: 'Tienes la guía de marca de Comunicación (un PDF de 40 páginas pensado para diseñadores). ¿Qué pasas a la skill y cómo consigues que Claude la use en presentaciones, informes y Excel?',
      idea: [
        'De la guía oficial, pasa a la skill solo lo que Claude necesita para producir: colores con código, tipografías, tono con ejemplos, reglas de uso y las <strong>plantillas oficiales</strong> (una de presentación y una de informe) como recursos. Incluye también reglas para <strong>gráficos</strong>: el orden de la paleta y qué color significa «bien» y «mal».',
        'La descripción debe decir que se use al crear presentaciones, documentos, hojas de cálculo o gráficos. Así, cuando pidas una presentación, Claude <strong>combinará</strong> dos skills: la de PowerPoint de Anthropic para crear el archivo y la de marca para el estilo.',
      ],
      porDentro: [
        'Claude puede usar varias skills en la misma tarea. Es una propiedad útil: cada skill hace una cosa (crear un PowerPoint, aplicar la marca, verificar cifras) y se combinan según lo que pide la tarea, sin tener que escribir una skill gigante para cada tipo de documento.',
        'Las plantillas oficiales como recurso valen más que cualquier descripción de maquetación: Claude parte de la portada, los márgenes y los estilos reales, en lugar de reconstruirlos.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Hazme la presentación con los colores de la empresa y que quede profesional.',
         'Crea 5 diapositivas sobre los resultados de la encuesta de clima con la skill de marca.\nUna idea por diapositiva: título con la conclusión, la cifra y un gráfico simple.\nEn los gráficos, verde #13A89E para mejora y rojo #B42318 para empeoramiento.',
         'la marca la aporta la skill (códigos, plantilla y tipografías) y la petición solo dice lo propio de este documento.'],
      ] },
      dilo: {
        termino: 'Composición de skills', en: 'skill composition',
        define: 'Uso combinado de varias skills con responsabilidades separadas en una misma tarea (crear el archivo, aplicar el estilo, verificar), en lugar de una sola skill que lo haga todo.',
        equipo: 'La skill de PowerPoint crea el archivo y la de marca le pone el estilo: no hay que explicar nada más.',
        tecnico: 'Diseñamos skills de responsabilidad única que se componen en tiempo de ejecución: formato de archivo, identidad visual y verificación por separado.',
        direccion: 'Cada pieza de conocimiento de la empresa se escribe una vez y se reutiliza en todos los documentos.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Este fragmento de la skill de marca tiene una línea que hará que los documentos sigan saliendo distintos. ¿Cuál?',
          lineas: [
            'Colores: principal #0B2545; acento #13A89E; texto #1F2937.',
            'Tipografías: títulos en Source Serif; texto en Inter.',
            'Gráficos: usa una paleta agradable y variada.',
            'Logotipo: arriba a la izquierda, nunca sobre fotografías.',
          ],
          fallo: 2,
          porque: '«Agradable y variada» es una descripción: cada gráfico tendrá una paleta distinta.',
          arreglo: '«Gráficos: serie 1 #0B2545, serie 2 #13A89E, serie 3 #94A3B8; verde #13A89E para mejora y rojo #B42318 para empeoramiento».' },
      ],
      llevate: 'En la skill, solo lo que Claude necesita para producir, con códigos y plantillas oficiales; Claude la combina con la skill de cada tipo de archivo.',
    },
    {
      id: 's3', corto: 'Mantenerla', minutos: 8,
      recuerda: { h: 'sitio',
        p: "Cambia la guía de marca. Según 03.1, ¿por qué conviene que esté en un solo sitio?",
        r: "Porque una regla repetida en varios sitios acaba con versiones distintas: al cambiarla, siempre queda alguna sin actualizar. Un cambio, un sitio." },
      titulo: 'Un dueño, una versión, una fecha',
      pregunta: '¿Qué pasa cuando la marca cambia?',
      problema: 'Comunicación publica la versión 2 de la guía: cambia el color de acento y la tipografía de los títulos. Si la marca estuviera repartida en las instrucciones de diez proyectos y en veinte prompts guardados, actualizarla sería imposible.',
      idea: [
        'Con la marca en una skill, el cambio se hace <strong>en un archivo</strong> y todo lo nuevo sale con la versión actual. Para que funcione, la skill necesita tres datos en su propio encabezado: un <strong>dueño</strong> (la persona que decide los cambios), un <strong>número de versión</strong> y una <strong>fecha</strong>.',
        'En una empresa, la reparten los propietarios de la cuenta como skill de organización (lección 03.8). Y una regla de uso: solo material de marca que tu empresa permita usar con Claude, y nunca la marca de otra organización en tus proyectos personales o en algo que vayas a vender.',
      ],
      porDentro: [
        'Es <strong>control de versiones</strong> aplicado a la identidad: saber qué versión se usó en cada documento y poder responder «¿por qué este informe tiene el color antiguo?» (se hizo con la 1.4, antes del cambio). Sin versión ni fecha, esa pregunta no tiene respuesta.',
        'El dueño es la pieza que más se olvida. Sin dueño, cualquiera retoca la skill para su documento y en tres meses hay cinco versiones sutilmente distintas: el mismo problema del principio, ahora dentro de la skill.',
      ],
      dilo: {
        termino: 'Control de versiones', en: 'version control',
        define: 'Registrar cada cambio de un recurso con número de versión, fecha y responsable, para saber qué versión se usó en cada momento y poder actualizarla en un único sitio.',
        equipo: 'La skill de marca tiene un dueño y una versión: si cambia la marca, se cambia allí y nada más.',
        tecnico: 'La skill de marca está versionada, con responsable y fecha en el encabezado, y se distribuye como skill de organización.',
        direccion: 'Cuando Comunicación actualiza la marca, todos los documentos de RR. HH. la aplican desde ese día, sin campañas de revisión.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo aplicar la versión 2 de la guía de marca.',
          pasos: [
            ['El dueño recibe la guía nueva de Comunicación', 'solo una persona decide los cambios.'],
            ['Actualiza colores, tipografías y plantillas en la skill', 'un solo sitio.'],
            ['Sube la versión y la fecha en el encabezado', 'de 1.4 a 2.0, con la fecha del cambio.'],
            ['Prueba con un informe, una presentación y un correo, y redistribuye', 'antes de que la use el equipo.'],
          ] },
      ],
      llevate: 'La marca, en una skill con dueño, versión y fecha: un cambio, un sitio.',
    },
  ],

  taller: {
    intro: 'Primero, una regla de tono para hacerla exacta. Después, tu skill.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta regla de tono para que Claude la aplique igual siempre.',
        original: 'Tono: cercano pero profesional.',
        modelo: 'Tono:\n- De tú en comunicación interna; de usted solo en cartas formales.\n- Frases de menos de 20 palabras; sin tecnicismos de RR. HH. sin explicar.\n- Sí: «Te contamos cómo cambia tu calendario».\n- No: «Por la presente se informa de la modificación del calendario».',
        mira: [
          'Dice cuándo tú y cuándo usted.',
          'Pone un límite medible (longitud de frase).',
          'Incluye un ejemplo de lo que sí.',
          'Incluye un ejemplo de lo que no.',
        ] },
    ],
  },

  practica: [
    ['Escribe tu guía mínima', 'Con la plantilla, define una marca ficticia para tu portafolio: colores, tipografías, tono y tres reglas.', 15],
    ['Conviértela en skill', 'Súbela como skill y pide una presentación de tres diapositivas con cifras ficticias.', 15],
  ],
  entregable: {
    titulo: 'Una skill de marca lista para el equipo',
    enunciado: 'Escribe la skill de marca para tu equipo o, si no puedes usar la de tu empresa, para una marca ficticia de tu portafolio. Pruébala con tres piezas distintas y deja definido cómo se mantiene.',
    entrega: [
      'El SKILL.md con colores, tipografías, tono con ejemplos, reglas de gráficos y plantillas.',
      'Tres piezas de prueba (informe, presentación y correo) y qué corregiste.',
      'El encabezado de mantenimiento: dueño, versión, fecha y cómo se reparte.',
    ],
    rubrica: [
      ['Exactitud', 'Descripciones («azul corporativo»).', 'Códigos, nombres y reglas concretas.', 'Y ejemplos de sí y no para el tono.'],
      ['Cobertura', 'Solo colores.', 'Colores, tipografías, tono, reglas y plantillas.', 'Y reglas de gráficos con significado de los colores.'],
      ['Mantenimiento', 'Sin dueño ni versión.', 'Dueño, versión y fecha.', 'Y un procedimiento para el próximo cambio de marca.'],
      ['Uso permitido', 'Usa marca ajena o sin permiso.', 'Marca propia, ficticia o permitida.', 'Y lo deja indicado en la propia skill.'],
    ],
    revisar: 'Actúa como directora de Comunicación que revisa la skill de marca de un departamento. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<skill>\n[pega aquí el SKILL.md, las pruebas y el mantenimiento]\n</skill>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué regla de la guía dejaría todavía margen de interpretación.',
  },

  errores: [
    ['Describir la marca con palabras («azul corporativo»).', 'Códigos y nombres exactos.'],
    ['La marca en las instrucciones de cada proyecto.', 'Una skill compartida.'],
    ['Sin dueño ni versión.', 'Dueño, versión y fecha en el encabezado.'],
    ['Usar marca ajena en proyectos propios.', 'Solo tu marca, una permitida o una neutra.'],
  ],
  esencial: {
    resumen: [
      'La marca son reglas exactas: colores con código, tipografías, tono con ejemplos, reglas y plantillas.',
      'Escrita una vez en una skill, que Claude combina con las de Word, PowerPoint o Excel.',
      'En equipo, como skill de organización.',
      'Un dueño, una versión y una fecha: un cambio, un sitio.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Generas documentos con la marca a menudo', 'Skill de marca.'],
      ['Lo usa todo el equipo', 'Skill de organización.'],
      ['Solo cambia el tono para un tema', 'Instrucciones del proyecto.'],
      ['Hay una plantilla oficial', 'Inclúyela como recurso de la skill.'],
      ['La marca es confidencial', 'Respeta la política de tu empresa sobre dónde puede estar.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Skill de marca (SKILL.md)', uso: 'Guía de estilo aplicable a todo lo que genera Claude.',
        texto: '---\nname: marca-[nombre]\ndescription: Guía de marca de [organización]. Úsala al crear presentaciones, documentos, hojas de cálculo o gráficos.\n---\n# Marca [nombre] · versión [x.y] · [fecha] · dueño: [persona]\n## Colores\n- Principal: #[código] · Acento: #[código] · Texto: #[código] · Fondo: #[código]\n## Tipografías\n- Títulos: [fuente] · Texto: [fuente]\n## Tono\n- [cómo escribimos] · [qué evitamos]\n- Sí: «[ejemplo]» · No: «[ejemplo]»\n## Gráficos\n- Serie 1: #[código] · Serie 2: #[código] · Mejora: #[código] · Empeora: #[código]\n## Reglas\n- [logotipo, márgenes]\n## Plantillas\n- plantilla-presentacion.pptx · plantilla-informe.docx' },
    ],
  },
  repaso: [
    ['¿Por qué una skill y no las instrucciones de cada proyecto?', 'Porque está en un solo sitio, se carga cuando hace falta y se actualiza una vez para todos.'],
    ['¿Cómo describes los colores?', 'Con su código exacto, no con palabras.'],
    ['¿Qué son los tokens de diseño?', 'Valores exactos y con nombre (colores, tipografías, tamaños) que todas las piezas usan igual.'],
    ['¿Qué tres datos evitan el desorden de versiones?', 'Dueño, número de versión y fecha.'],
  ],
  masAlla: [
    ['Marca y accesibilidad', 'Incluye en la skill el contraste mínimo entre texto y fondo y el tamaño mínimo de letra. Una marca bonita que no se lee en la pantalla del comedor no cumple su función.'],
    ['Marca en Claude Code', 'La misma skill sirve en Claude Code para las páginas web y los informes HTML que construyas (lección 09.5).'],
  ],
  glosario: [
    ['Guía de marca', 'Reglas de identidad visual y de tono de una organización.'],
    ['Skill de marca', 'Skill que contiene la guía de marca y sus plantillas.'],
    ['Tokens de diseño', 'Valores exactos y con nombre que definen una identidad visual.'],
    ['Control de versiones', 'Registrar cada cambio con versión, fecha y responsable.'],
  ],
  fuentes: [
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['Claude Help Center · Provision and manage skills for your organization', 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization'],
  ],
};
