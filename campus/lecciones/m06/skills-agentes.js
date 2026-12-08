// Lección 06.6 · Skills para agentes — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el procedimiento de limpieza de las exportaciones del sistema de RR. HH., copiado en cuatro CLAUDE.md.
// Fuentes verificadas el 2026-11-27: Claude Code · Skills (carpeta con SKILL.md; el cuerpo se carga solo al usarse; .claude/skills,
// ~/.claude/skills y plugins; disable-model-invocation, user-invocable, context: fork, allowed-tools, paths, $ARGUMENTS; SKILL.md
// de menos de 500 líneas; estándar abierto Agent Skills; .claude/commands sigue funcionando) y Subagents (el campo skills inyecta
// el contenido completo, no solo la descripción).
window.LECCIONES_V5['06-05'] = {
  id: '06-05', modulo: '06', orden: 6, formato: 7,
  titulo: 'Skills para agentes',
  subtitulo: 'Procedimientos empaquetados que el agente carga solo cuando los necesita',
  minutos: 26, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Entender cómo se cargan', 'Siempre está la descripción; el contenido entra solo cuando se usa.'],
    ['Escribir una skill', 'Carpeta con SKILL.md, descripción que diga cuándo usarla y archivos de apoyo.'],
    ['Controlar quién la lanza', 'Automática, solo manual con /nombre, o precargada en un subagente.'],
  ],

  apertura: {
    encargo: [
      'Cada exportación del sistema de RR. HH. necesita la misma <strong>limpieza</strong> antes de analizarla: fechas que vienen como texto, códigos de centro que hay que traducir, altas duplicadas por cambios de sociedad, columnas que sobran. Son <strong>doce pasos</strong>.',
      'Los has escrito en el CLAUDE.md de cuatro proyectos distintos (rotación, absentismo, clima y formación). Hoy descubres que ya no coinciden: en dos de ellos actualizaste la tabla de centros y en los otros no. Y tu subagente revisor de cifras (lección 06.5) no conoce ninguno.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Dónde debería vivir el procedimiento de limpieza?',
        o: [
          ['En el CLAUDE.md de cada proyecto, revisándolos todos cuando cambie', false, 'Es lo que tienes ahora: cuatro copias que divergen y que se cargan siempre, aunque no limpies nada.'],
          ['En una skill personal, que se carga solo cuando hay que limpiar y que el revisor puede llevar precargada', true, 'Un procedimiento, un sitio, cargado cuando hace falta. Sesiones 1 y 3.'],
          ['En un subagente que limpie las exportaciones', false, 'Podría ser, pero lo que quieres reutilizar es el procedimiento en cualquier conversación y agente: eso es una skill.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Cómo se carga', minutos: 8,
      recuerda: { h: 'sitio',
        p: "El mismo procedimiento está copiado en cuatro proyectos. Según 03.1, ¿dónde debería estar?",
        r: "En un solo sitio: el más estrecho que no obligue a repetirlo. Un procedimiento que se repite va a una skill, no a cada archivo de instrucciones." },
      titulo: 'La descripción siempre; el contenido, al usarla',
      pregunta: '¿Qué diferencia una skill de CLAUDE.md?',
      problema: 'Tus doce pasos de limpieza ocupan 80 líneas en cada CLAUDE.md, y se cargan en cada sesión aunque estés redactando un correo.',
      idea: [
        'Una <strong>skill</strong> es una carpeta con un archivo <strong>SKILL.md</strong>: un procedimiento con una descripción al principio. Claude tiene siempre a la vista las descripciones, pero el contenido completo solo se carga cuando la skill se usa. Así puedes tener muchas sin llenar el contexto: es la <strong>carga progresiva</strong> que viste en la lección 03.1.',
        'La diferencia con CLAUDE.md es el <strong>momento</strong>: CLAUDE.md se lee siempre; una skill, solo cuando toca. La diferencia con un subagente es el <strong>lugar</strong>: la skill trabaja en la conversación actual; el subagente, en su propio contexto.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Dónde va cada cosa', items: [
        ['CLAUDE.md', 'Se lee siempre.', 'Reglas que aplican a todo el proyecto'],
        ['Skill', 'Solo cuando se usa.', 'El procedimiento de limpieza'],
        ['Subagente', 'En su propio contexto.', 'Leer 40 expedientes y devolver una tabla'],
        ['Hook', 'No es contexto: se ejecuta.', 'Bloquear ediciones en datos/originales'],
      ] },
      porDentro: [
        'Una skill personal en <strong>~/.claude/skills/</strong> está disponible en todos tus proyectos. Es lo que resuelve las cuatro copias: un solo procedimiento, en un solo sitio, y cada proyecto lo usa cuando lo necesita. Es la fuente única de verdad (lección 03.1) aplicada a los procedimientos.',
        'Las skills siguen el estándar abierto <strong>Agent Skills</strong>, con algunas extensiones propias de Claude Code. Las antiguas órdenes guardadas en .claude/commands/ siguen funcionando.',
      ],
      dilo: {
        termino: 'Carga bajo demanda', en: 'on-demand loading',
        define: 'Mecanismo por el que el contenido de un recurso (como una skill) solo entra en el contexto del modelo cuando la tarea lo requiere, mientras que en reposo solo ocupa una breve descripción.',
        equipo: 'El procedimiento de limpieza no ocupa nada hasta que pedimos limpiar una exportación.',
        tecnico: 'Las skills exponen solo name y description; el cuerpo de SKILL.md se carga al invocarse, lo que mantiene ligero el contexto base.',
        direccion: 'Podemos acumular procedimientos de la empresa sin que el asistente se vuelva más lento ni más caro.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Dónde va cada cosa?',
          cajas: ['CLAUDE.md', 'Skill', 'Subagente', 'Hook'],
          items: [
            ['«Responde en español; cifras con su fuente»', 0, 'Vale siempre en el proyecto.'],
            ['Los doce pasos de limpieza de una exportación', 1, 'Procedimiento para una tarea.'],
            ['Revisar las cifras sin el sesgo de quien las escribió', 2, 'Trabajo aparte e independiente.'],
            ['Impedir siempre que se edite datos/originales/', 3, 'Debe cumplirse sin excepción.'],
          ] },
      ],
      llevate: 'CLAUDE.md se lee siempre; la skill, solo cuando se usa; el subagente trabaja aparte; el hook se ejecuta. Un procedimiento repetido: skill.',
    },
    {
      id: 's2', corto: 'Escribirla', minutos: 9,
      titulo: 'SKILL.md, descripción y archivos de apoyo',
      pregunta: '¿Cómo escribo la skill de limpieza?',
      problema: 'Los doce pasos más la tabla de centros (300 códigos) y las reglas de duplicados suman 450 líneas. ¿Todo en un archivo?',
      idea: [
        'La skill vive en <strong>.claude/skills/limpieza-exportacion/SKILL.md</strong> (del proyecto) o en <strong>~/.claude/skills/</strong> (tuya, en todos los proyectos). La cabecera lleva el <strong>nombre</strong> y la <strong>descripción</strong>: qué hace y cuándo usarla, porque es lo único que Claude ve hasta que la carga.',
        'Lo largo va en <strong>archivos de apoyo</strong> dentro de la misma carpeta, citados desde SKILL.md: la tabla de centros en centros.csv, las reglas de duplicados en duplicados.md, un script si hace falta. Se leen solo si hacen falta. La documentación aconseja que SKILL.md tenga <strong>menos de 500 líneas</strong>.',
      ],
      porDentro: [
        'Una skill puede recibir argumentos: lo que escribes después de /nombre llega a la skill como <strong>$ARGUMENTS</strong>. Con «/limpieza-exportacion datos/originales/2026-10.csv», la skill sabe qué archivo limpiar sin que lo expliques cada vez.',
        'La descripción decide si la skill se activa sola. «Limpieza de datos» es ambigua; «Limpia una exportación del sistema de RR. HH. antes de analizarla: fechas, centros, duplicados. Úsala cuando haya una exportación nueva» le dice a Claude exactamente cuándo.',
      ],
      dilo: {
        termino: 'Procedimiento empaquetado', en: 'packaged procedure',
        define: 'Conjunto de instrucciones, datos de referencia y scripts reunidos en una unidad reutilizable con una interfaz clara (nombre, descripción y argumentos), que un agente puede invocar en distintos contextos.',
        equipo: 'La limpieza está empaquetada: la llamamos con /limpieza-exportacion y el archivo, y sale igual en todos los proyectos.',
        tecnico: 'Skill con SKILL.md de menos de 500 líneas, recursos auxiliares referenciados y $ARGUMENTS para la ruta de entrada.',
        direccion: 'Nuestros procedimientos de datos están estandarizados: todos los análisis parten de los mismos datos limpios.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'El SKILL.md de limpieza. Una línea hará que no se active sola. ¿Cuál?',
          lineas: [
            'name: limpieza-exportacion',
            'description: Limpieza de datos.',
            '1. Convierte las fechas de texto dd/mm/aaaa a fecha.',
            '2. Traduce los códigos de centro con centros.csv.',
          ],
          fallo: 1,
          porque: 'La descripción es lo único que Claude ve hasta cargarla, y no dice qué exportación ni cuándo usarla.',
          arreglo: '«Limpia una exportación del sistema de RR. HH. antes de analizarla (fechas, centros, duplicados). Úsala cuando haya una exportación nueva.»' },
      ],
      llevate: 'SKILL.md con nombre y descripción que diga cuándo usarla; lo largo, en archivos de apoyo; menos de 500 líneas; $ARGUMENTS para la entrada.',
    },
    {
      id: 's3', corto: 'Quién la lanza', minutos: 9,
      recuerda: { h: 'externo',
        p: "Quieres instalar una skill de terceros. Según 04.1, ¿cómo tratas lo que no has escrito tú?",
        r: "Como datos que pueden traer instrucciones escondidas: se lee entera, scripts incluidos, antes de instalarla." },
      titulo: 'Automática, manual o precargada en un subagente',
      pregunta: '¿Cómo controlo cuándo se usa la skill?',
      problema: 'Quieres que la limpieza se active sola cuando hay una exportación nueva. Pero tienes otra skill, la de «publicar el informe en SharePoint», que no quieres que Claude lance por su cuenta. Y tu revisor de cifras debería conocer la limpieza desde el principio.',
      idea: [
        'Por defecto, Claude puede usar una skill cuando la tarea encaja con su descripción, y tú puedes lanzarla con <strong>/nombre</strong>. Con <strong>disable-model-invocation: true</strong> en la cabecera, solo la lanzas tú: útil para lo que tiene consecuencias (publicar, enviar). Con <strong>user-invocable: false</strong>, al revés: solo la usa Claude y no aparece en el menú.',
        'Un subagente puede llevar skills <strong>precargadas</strong> con su campo skills: el contenido completo se inyecta al arrancar, no solo la descripción. Así tu revisor de cifras sabe desde el principio cómo se limpian las exportaciones que va a comprobar.',
      ],
      porDentro: [
        'Otras opciones de la cabecera: <strong>context: fork</strong> ejecuta la skill en un subagente aparte; <strong>allowed-tools</strong> aprueba herramientas mientras se usa; <strong>paths</strong> la limita a ciertos archivos.',
        'Una skill de terceros son instrucciones (y a veces scripts) que tu agente va a seguir con tus permisos. Antes de instalar una, léela entera como leerías un programa: qué ejecuta, qué lee y a dónde envía datos (lección 03.4).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Cuatro CLAUDE.md con 80 líneas de limpieza cada uno, ya distintas entre sí. El revisor de cifras no sabe cómo se limpió nada.',
         '~/.claude/skills/limpieza-exportacion/ con SKILL.md (los pasos), centros.csv y duplicados.md. Los CLAUDE.md dicen solo «las exportaciones se limpian con la skill limpieza-exportacion». El revisor la lleva en su campo skills.',
         'un procedimiento en un sitio, cargado cuando hace falta y compartido con el subagente que lo necesita.'],
      ] },
      dilo: {
        termino: 'Invocación', en: 'invocation',
        define: 'Activación de una skill, ya sea por el modelo cuando la tarea encaja con su descripción o por el usuario de forma explícita; se puede restringir a uno de los dos.',
        equipo: 'La limpieza se activa sola; publicar en SharePoint, solo cuando lo lanzamos nosotros.',
        tecnico: 'disable-model-invocation para skills con efectos externos; preload vía el campo skills en subagentes que dependen del procedimiento.',
        direccion: 'Las acciones con consecuencias solo se lanzan por decisión de una persona.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Tienes una skill que publica el informe en SharePoint. ¿Cómo la configuras?',
          o: [
            ['Por defecto, para que Claude la use cuando vea el informe terminado', false, 'Publicar tiene consecuencias: no debe decidirlo el modelo.'],
            ['Con disable-model-invocation: true, para lanzarla solo tú con /nombre', true, 'Lo que sale fuera, por decisión tuya.'],
            ['Con user-invocable: false', false, 'Eso hace lo contrario: solo la lanzaría Claude.'],
          ] },
      ],
      llevate: 'Automática por defecto; disable-model-invocation para lo que tiene consecuencias; campo skills para precargarla en un subagente. Y lee las skills de terceros antes de instalarlas.',
    },
  ],

  taller: {
    intro: 'Primero, un SKILL.md para mejorar. Después, convierte tu procedimiento más repetido.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este SKILL.md.',
        original: '---\nname: informe\ndescription: Informes.\n---\nHaz el informe de rotación como siempre, con las definiciones de siempre. [pegadas aquí 400 líneas de definiciones y ejemplos]',
        modelo: '---\nname: informe-rotacion\ndescription: Genera el informe mensual de rotación a partir de la exportación del sistema de RR. HH. Úsala cuando pidan el informe de rotación de un mes.\n---\n# Informe de rotación\nMes: $ARGUMENTS (formato AAAA-MM).\n1. Limpia la exportación con la skill limpieza-exportacion.\n2. Calcula la rotación con las definiciones de definiciones.md.\n3. Ejecuta python pruebas/cuadrar.py y enseña la salida.\n4. Redacta el resumen con plantilla-informe.md.\nNunca incluyas nombres ni IDs de empleados.',
        mira: [
          'Nombre y descripción que dicen qué hace y cuándo.',
          '«Como siempre» se convierte en pasos numerados.',
          'Las 400 líneas pasan a archivos de apoyo.',
          'El mes entra como argumento y hay una comprobación.',
        ] },
    ],
  },

  practica: [
    ['Convierte un prompt en skill', 'Toma el prompt que más repites y conviértelo en .claude/skills/[nombre]/SKILL.md con la plantilla.', 15],
    ['Prueba los dos modos', 'Lánzala con /nombre y después pide la tarea sin nombrarla: ¿la elige Claude sola? Ajusta la descripción si no.', 10],
    ['Separa archivos de apoyo', 'Mueve las definiciones de indicadores a definiciones.md dentro de la carpeta y cítalo desde SKILL.md.', 5],
  ],
  entregable: {
    titulo: 'La skill de un procedimiento tuyo',
    enunciado: 'Elige el procedimiento que más repites en Claude Code (limpiar una exportación, el informe mensual, una revisión) y conviértelo en una skill, con datos ficticios para probarla.',
    entrega: [
      'La carpeta de la skill: SKILL.md y sus archivos de apoyo.',
      'Quién la lanza (automática, manual o precargada en un subagente) y por qué.',
      'La prueba: si Claude la elige sola y qué tuviste que ajustar en la descripción.',
    ],
    rubrica: [
      ['Descripción', 'Vaga.', 'Qué hace y cuándo usarla.', 'Y Claude la elige sola en la prueba.'],
      ['Estructura', 'Todo en SKILL.md.', 'Pasos en SKILL.md y lo largo en archivos de apoyo.', 'Y una comprobación al final del procedimiento.'],
      ['Invocación', 'Sin pensar.', 'Elegida según las consecuencias.', 'Y justifica si un subagente debería llevarla precargada.'],
    ],
    revisar: 'Actúa como experto en Claude Code que mantiene las skills de un equipo. Evalúa mi skill con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<skill>\n[pega aquí el SKILL.md, la lista de archivos de apoyo, la invocación y la prueba]\n</skill>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué parte de esta skill debería ser una regla de CLAUDE.md o un hook.',
  },

  errores: [
    ['Descripción que no dice cuándo usarla.', '«Úsala cuando…» en la descripción.'],
    ['Meterlo todo en SKILL.md.', 'Lo largo en archivos de apoyo; menos de 500 líneas.'],
    ['El mismo procedimiento copiado en varios CLAUDE.md.', 'Una skill personal, en un solo sitio.'],
    ['Skills de terceros sin leer.', 'Auditar instrucciones y scripts antes.'],
  ],
  esencial: {
    resumen: [
      'Skill = carpeta con SKILL.md (descripción + procedimiento) y archivos de apoyo.',
      'Carga bajo demanda: la descripción siempre, el contenido al usarla.',
      'Se lanza sola o con /nombre; disable-model-invocation la hace solo manual; recibe $ARGUMENTS.',
      'Un subagente puede llevarla precargada (campo skills): se inyecta completa.',
    ],
    tabla: { titulo: 'Dónde va cada cosa', cab: ['Si…', 'Elige'], filas: [
      ['Es una regla que vale siempre', 'CLAUDE.md.'],
      ['Es un procedimiento para una tarea concreta', 'Skill.'],
      ['Solo quieres lanzarlo tú, cuando decidas', 'Skill con disable-model-invocation: true.'],
      ['Un subagente necesita ese procedimiento desde el principio', 'Precarga la skill en su campo skills.'],
      ['Necesita trabajar aparte y devolver un resumen', 'Subagente (o skill con context: fork).'],
      ['Debe cumplirse siempre, sin excepción', 'Hook, no skill.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'SKILL.md de un informe recurrente', uso: '.claude/skills/informe-rotacion/SKILL.md',
        texto: '---\nname: informe-rotacion\ndescription: Genera el informe mensual de rotación a partir de la exportación del sistema de RR. HH. Úsala cuando pidan el informe de rotación de un mes.\n---\n# Informe de rotación\nMes: $ARGUMENTS (formato AAAA-MM).\n\n1. Copia la exportación del mes de datos/originales/ a datos/trabajo/.\n2. Calcula la rotación con las definiciones de definiciones.md.\n3. Ejecuta python pruebas/cuadrar.py y enseña la salida.\n4. Redacta el resumen con la plantilla de plantilla-informe.md.\nNunca incluyas nombres ni IDs de empleados.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir a Claude que cree una skill', uso: 'Para empaquetar un procedimiento que ya has hecho con él.',
        texto: 'Convierte lo que acabamos de hacer en una skill en .claude/skills/[nombre]/.\nSKILL.md con: descripción (qué hace y cuándo usarla), pasos numerados y comprobaciones.\nLo largo (definiciones, ejemplos) en archivos aparte citados desde SKILL.md.\nNo incluyas datos reales en los ejemplos.' },
    ],
  },
  repaso: [
    ['¿Qué es la carga bajo demanda de una skill?', 'Claude ve siempre la descripción, pero el contenido solo entra en el contexto cuando la skill se usa.'],
    ['¿Qué diferencia hay entre una skill y CLAUDE.md?', 'CLAUDE.md se lee siempre; la skill solo cuando la tarea la necesita.'],
    ['¿Cómo haces que una skill solo se lance a mano?', 'Con disable-model-invocation: true en su cabecera.'],
    ['¿Qué hace el campo skills de un subagente?', 'Inyecta el contenido completo de esas skills al arrancar.'],
  ],
  masAlla: [
    ['Skills en claude.ai y en Claude Code', 'Las skills de claude.ai (lección 03.4) y las de Claude Code siguen el mismo estándar. La documentación menciona que las de claude.ai pueden sincronizarse con Claude Code.'],
    ['Las órdenes antiguas', 'Si tienes archivos en .claude/commands/, siguen funcionando; las skills son la forma recomendada porque añaden archivos de apoyo y control de invocación.'],
  ],
  glosario: [
    ['Skill', 'Carpeta con SKILL.md: procedimiento que Claude carga cuando la tarea lo necesita.'],
    ['Carga bajo demanda', 'Cargar solo la descripción siempre y el contenido completo al usarlo.'],
    ['$ARGUMENTS', 'Lo que escribes después de /nombre-skill, que la skill recibe como entrada.'],
    ['Invocación', 'Activación de una skill, por el modelo o por el usuario.'],
  ],
  fuentes: [
    ['Claude Code · Skills', 'https://code.claude.com/docs/en/skills'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
