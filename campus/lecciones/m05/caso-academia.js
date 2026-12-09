// Lección 05.A1 · Caso completo: esta academia — formato v7 (docs/plan-v7.md, 2026-11-27).
// Caso real: los datos salen del historial de git y de la bitácora del proyecto (incluida la migración al formato v7).
// Encargo que recorre la lección: contar a tu responsable cómo se monta un proyecto grande con IA, con un caso real.
window.LECCIONES_V5['05-07'] = {
  id: '05-07', modulo: '05', orden: 'A1', formato: 7,
  titulo: 'Caso completo: esta academia',
  subtitulo: 'Cómo se construyó, con Claude, el campus que estás usando: fases, reglas, candados, errores y decisiones',
  minutos: 27, minPractica: 30, dominios: ['D1', 'D2', 'D5'],
  aprender: [
    ['Ver el método aplicado', 'Especificación, fases, reglas y estado en archivos en un proyecto real, no en un ejemplo.'],
    ['Reconocer las decisiones de arquitecto', 'Cuándo prototipar, cuándo migrar por partes y dónde poner la seguridad.'],
    ['Aprender de los errores', 'Qué falló, cómo se detectó y qué regla quedó escrita para que no se repita.'],
  ],

  apertura: {
    encargo: [
      'Tu responsable ha oído que estás aprendiendo a montar proyectos grandes con IA y te pide que lo cuentes en la próxima reunión de equipo: <strong>quince minutos, con un caso real</strong>, no con teoría.',
      'El caso más real que tienes es el que estás usando ahora: esta academia. Se construyó con Claude Code en sesiones cortas, con decenas de commits, y pasó de una web local a un campus con cuentas, progreso en la nube, contenido protegido y publicación automática.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué crees que impresionará más a tu equipo de este caso?',
        o: [
          ['La tecnología que se usó', false, 'La tecnología es sencilla a propósito (HTML y JavaScript sin compilación). No es lo que lo hace funcionar.'],
          ['Las decisiones: qué se dejó por escrito, qué se convirtió en candado, cuándo se prototipó y cómo se comprobó cada paso', true, 'El método importa más que la herramienta. Es lo que se puede llevar a cualquier proyecto del equipo. Lo verás en las tres sesiones.'],
          ['Lo rápido que se hizo', false, 'Fue rápido porque había método; sin él, la velocidad habría producido errores más rápido.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El método', minutos: 9,
      recuerda: { h: 'imponer',
        p: "El proyecto no se descontroló aunque cambió muchas veces. Según 05.4, ¿qué diferencia una regla escrita de un candado?",
        r: "Lo que lee el modelo se puede pasar por alto; lo que aplica el sistema, no. Las reglas guían; para lo inaceptable hacen falta candados." },
      titulo: 'Escrito, por fases y con candados',
      pregunta: '¿Qué hay debajo de un proyecto que funciona?',
      problema: 'Para tu presentación necesitas explicar en dos minutos por qué el proyecto no se descontroló, aunque cambió de forma muchas veces.',
      idea: [
        'Todo lo que has visto en este módulo se aplicó aquí. Un <strong>CLAUDE.md</strong> con el objetivo, la forma de trabajar y la regla «explica el porqué antes de actuar» (05.1 y 05.3). Un <strong>temario escrito</strong> y un plan por versión antes de rehacer lecciones (05.2). <strong>Candados</strong>: permisos que prohíben borrar en masa, forzar pushes y leer .env, y un hook que comprueba cada archivo JavaScript (05.4).',
        'Y el estado <strong>fuera de la conversación</strong>: una bitácora por paso, los planes en docs/ y git como punto de vuelta (05.3). Gracias a eso, cuando una conversación se agotaba, la siguiente retomaba el trabajo leyendo los archivos, sin perder decisiones.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las decisiones del proyecto', items: [
        ['Reglas permanentes', 'CLAUDE.md con objetivo, forma de trabajar y convenciones.', 'Lecciones 05.1 y 05.3'],
        ['Especificación', 'Temario y plan por versión antes de construir.', 'Lección 05.2'],
        ['Candados', 'Permisos deny y un hook de comprobación.', 'Lección 05.4'],
        ['Seguridad en el servidor', 'Reglas por fila y almacén privado.', 'Módulo 07'],
      ] },
      porDentro: [
        'El hook es un buen ejemplo de pedir frente a imponer. «Comprueba la sintaxis después de editar» podría ser una línea de CLAUDE.md, y a veces se olvidaría. Como hook, se ejecuta tras cada edición de un archivo JavaScript y, si hay un error, se lo devuelve a Claude antes de seguir. En esta misma migración avisó de errores intermedios entre dos ediciones enlazadas.',
        'Los planes por versión (docs/plan-v7.md, por ejemplo) hacen de especificación: dicen qué cambia, por qué y en qué orden, con una tabla de migración que se marca a medida que se cierra cada fase.',
      ],
      dilo: {
        termino: 'Gobierno del proyecto', en: 'project governance',
        define: 'Conjunto de reglas, controles y registros que guían cómo se toman y se documentan las decisiones de un proyecto, de forma que siga siendo coherente aunque cambien las personas, las sesiones o el alcance.',
        equipo: 'El proyecto no depende de acordarse de nada: las reglas, los planes y las decisiones están escritos.',
        tecnico: 'CLAUDE.md, planes versionados en docs/, permisos deny, hooks y bitácora: el estado y las reglas viven en el repositorio.',
        direccion: 'El proyecto tiene reglas, controles y registro de decisiones: es auditable y se puede traspasar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Decisiones de este proyecto. ¿Qué lección del módulo aplica cada una?',
          cajas: ['05.2 Especificar', '05.3 Primer mensaje y estado', '05.4 Reglas y candados', '05.5 Fases'],
          items: [
            ['Un plan escrito de la nueva versión antes de rehacer ninguna lección.', 0, 'Es la especificación.'],
            ['Una bitácora con una entrada al cerrar cada paso.', 1, 'Estado fuera de la conversación.'],
            ['Un permiso que prohíbe git push --force.', 2, 'Lo inaceptable, como candado.'],
            ['Un módulo cada vez, comprobado y con commit al cerrarlo.', 3, 'Fases que se cierran.'],
          ] },
      ],
      llevate: 'Reglas en CLAUDE.md, planes por escrito, candados para lo inaceptable y estado en archivos: el método del módulo, aplicado.',
    },
    {
      id: 's2', corto: 'Migrar por partes', minutos: 9,
      titulo: 'Prototipo primero, y lo nuevo al lado de lo viejo',
      pregunta: '¿Cómo se cambia algo grande que ya funciona?',
      problema: 'El formato de las lecciones cambió varias veces (v2, v3, v5, v6, v7) y hay más de 80 lecciones. Rehacerlas todas de golpe habría dejado la academia rota durante semanas.',
      idea: [
        'Cada cambio de formato se probó primero en una <strong>lección piloto</strong>: un solo archivo, revisado en el navegador y con capturas, antes de tocar las demás. Si el formato tenía un problema, se descubría en una lección, no en ochenta.',
        'Y el campus se construyó <strong>al lado</strong> de la web antigua, sustituyéndola módulo a módulo. Las lecciones nuevas conviven con las viejas: la vista detecta el formato de cada una y la pinta como corresponde. A esta forma de modernizar se le llama <strong>patrón estrangulador</strong>.',
      ],
      porDentro: [
        'Para que la convivencia funcione hay una regla que no se rompe nunca: <strong>los identificadores no cambian</strong>. El progreso de cada alumno se guarda por id de lección; si una lección se rehace con el mismo id, conserva su progreso. Cuando dos lecciones se fusionaron, una tabla traslada el progreso de la que desaparece a la que la absorbe.',
        'La migración a v7 siguió el mismo orden: plan escrito, lección piloto (02.3), módulo completo, revisión de quien estudia y después el resto. Cada módulo se publica cuando está comprobado, y la web nunca queda a medias.',
      ],
      dilo: {
        termino: 'Patrón estrangulador', en: 'strangler fig pattern',
        define: 'Estrategia de modernización en la que el sistema nuevo se construye alrededor del antiguo y lo va sustituyendo por partes, de modo que ambos conviven y nunca hay un corte total.',
        equipo: 'No apagamos lo viejo de golpe: lo nuevo lo va sustituyendo por partes.',
        tecnico: 'Migración incremental con convivencia de formatos, piloto previo e identificadores estables para no perder estado.',
        direccion: 'El cambio se hace sin interrumpir el servicio: cada parte se sustituye cuando la nueva está comprobada.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo se migró la academia a un formato nuevo.',
          pasos: [
            ['Escribir el plan del nuevo formato', 'qué cambia y por qué.'],
            ['Rehacer una lección piloto y revisarla en el navegador', 'el problema aparece en una, no en ochenta.'],
            ['Migrar un módulo completo y publicarlo', 'con los mismos id, para conservar el progreso.'],
            ['Recoger la opinión de quien estudia y seguir con el resto', 'módulo a módulo.'],
          ] },
      ],
      llevate: 'Prototipo de una pieza antes de migrar todas, lo nuevo al lado de lo viejo e identificadores que no cambian.',
    },
    {
      id: 's3', corto: 'Comprobar de verdad', minutos: 9,
      recuerda: { h: 'probar',
        p: "Quieres contar cómo se encontraron los errores. Según 03.2, ¿cómo se comprueba algo antes de darlo por bueno?",
        r: "Con casos de respuesta conocida, incluidas trampas, repetidos tras cada cambio. Y mirando el resultado real, que es lo que muestra esta sesión." },
      titulo: 'Los errores se encontraron mirando el resultado real',
      pregunta: '¿Qué tienen en común los errores que no llegaron a ti?',
      problema: 'Para cerrar tu presentación quieres contar errores reales y cómo se detectaron. Hay muchos donde elegir.',
      idea: [
        'Casi todos los errores de este proyecto se encontraron porque cada paso se <strong>comprobó de verdad</strong>: en el navegador, a varios anchos de pantalla, en modo oscuro, generando el PDF real o intentando acceder sin permiso. El primer manual en PDF salía con 62 páginas: se generó, se revisó y se compactó a 47 con el mismo contenido.',
        'En la migración a v7, las capturas encontraron que los pasos del taller y del cierre quedaban ocultos en pantallas estrechas, que unas tarjetas que no eran una secuencia aparecían numeradas y que el ejercicio de ordenar salía exactamente al revés. Ninguno daba error en el código.',
      ],
      porDentro: [
        'La seguridad se comprobó del mismo modo: con un <strong>caso de ataque</strong>, no con el caso feliz. Una prueba simula a un segundo usuario que intenta leer, cambiar y crear datos ajenos, y se deshace sola. Y se comprueba que, sin sesión, el almacén de lecciones responde que el archivo no existe. Las pruebas automáticas usan un simulador del servicio, nunca credenciales reales.',
        'Un control también puede fallar por exceso. El control de secretos del script de publicación buscaba la palabra «sb_secret», que aparecía en un comentario de aviso, y bloqueaba la publicación. Se cambió para buscar claves reales: un control demasiado amplio también es un error.',
      ],
      dilo: {
        termino: 'Prueba negativa', en: 'negative testing',
        define: 'Comprobación que verifica que el sistema rechaza lo que debe rechazar (un usuario sin permiso, una entrada inválida), en lugar de solo confirmar que funciona con el uso previsto.',
        equipo: 'No basta con ver que funciona: comprobamos también que lo que no debe pasar, no pasa.',
        tecnico: 'Validamos el control de acceso con un segundo usuario simulado y sin sesión, con una prueba que se deshace sola, además de las pruebas visuales en varios anchos.',
        direccion: 'Hemos intentado acceder sin permiso a los datos de otros, y el sistema lo impide. Está probado, no supuesto.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál de estas comprobaciones habría encontrado que el ejercicio de ordenar salía exactamente al revés?',
          o: [
            ['Comprobar la sintaxis del archivo', false, 'El código era correcto: el problema estaba en el resultado.'],
            ['Abrir la lección, hacer el ejercicio y revisar la captura', true, 'Solo mirando el resultado real se ve que el desorden era el orden inverso.'],
            ['Preguntarle a Claude si el ejercicio funciona', false, 'Diría que sí: el código hace lo que se le pidió.'],
          ] },
      ],
      llevate: 'Comprobar el resultado real (capturas, PDF, accesos sin permiso), probar también lo que no debe pasar y vigilar los controles demasiado amplios.',
    },
  ],

  taller: {
    intro: 'Primero, una diapositiva de la presentación para mejorar. Después, el caso de tu propio proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta diapositiva para que cuente el método, no la herramienta.',
        original: 'Cómo hice la academia: usé Claude Code, HTML, JavaScript, Tailwind, Supabase y Cloudflare. Claude lo programó casi todo y funcionó muy bien.',
        modelo: 'Cuatro decisiones que hicieron que funcionara:\n1. Todo por escrito: reglas en CLAUDE.md, un plan por versión y una bitácora por paso.\n2. Una lección piloto antes de cambiar ochenta; lo nuevo, al lado de lo viejo.\n3. Candados para lo inaceptable: permisos que impiden borrar o leer secretos, y un hook que revisa cada archivo.\n4. Cada paso comprobado de verdad: capturas, PDF real y un intento de acceso sin permiso.',
        mira: [
          'La lista de tecnologías desaparece: no es lo que se lleva a otro proyecto.',
          '«Claude lo programó» se sustituye por las decisiones que tomó la persona.',
          'Cada punto se puede aplicar a un proyecto del equipo.',
          'Termina con cómo se comprobó, no con «funcionó muy bien».',
        ] },
    ],
  },

  practica: [
    ['Escribe la bitácora de tu proyecto', 'Para tu proyecto actual, tres entradas: qué hiciste, por qué y qué concepto practicaste. Es el embrión de tu portafolio.', 10],
    ['Tu tabla de decisiones', 'Rellena la plantilla de decisiones con tres decisiones reales de tu proyecto y la alternativa que descartaste.', 10],
    ['Busca tus candados', '¿Qué no debe pasar nunca en tu proyecto? Escribe qué candado lo impediría.', 10],
  ],
  entregable: {
    titulo: 'El caso de estudio de tu proyecto',
    enunciado: 'Prepara la presentación de quince minutos de un proyecto tuyo con IA, como si fuera este caso: las decisiones, los candados y los errores que encontraste comprobando.',
    entrega: [
      'Tres decisiones con la alternativa que descartaste y por qué.',
      'Los candados del proyecto y lo que impide cada uno.',
      'Dos errores reales: cómo se detectaron y qué regla quedó escrita.',
    ],
    rubrica: [
      ['Decisiones', 'Lista de tecnologías.', 'Decisiones con su porqué.', 'Y con la alternativa descartada y cuándo la revisarías.'],
      ['Control', 'Sin candados ni pruebas.', 'Candados para lo inaceptable.', 'Y una prueba negativa (lo que no debe pasar).'],
      ['Errores', 'No se mencionan.', 'Errores reales con cómo se detectaron.', 'Y la regla que evita que se repitan.'],
    ],
    revisar: 'Actúa como directora de transformación digital que escucha esta presentación. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<caso>\n[pega aquí las decisiones, los candados y los errores]\n</caso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué parte aplicarías primero en tu equipo.',
  },

  errores: [
    ['Suponer que el resultado «saldrá bien».', 'Generarlo y revisarlo: capturas, PDF real, varios anchos.'],
    ['Probar la seguridad solo con tu usuario.', 'Probar con un segundo usuario y sin sesión.'],
    ['Cambiar el formato de todo a la vez.', 'Una pieza piloto y después por partes, con los mismos id.'],
    ['Dejar decisiones solo en la conversación.', 'Bitácora, CLAUDE.md y planes en el repositorio.'],
  ],
  esencial: {
    resumen: [
      'Este campus se construyó con el método del módulo: escrito, por fases, comprobado y con candados.',
      'Prototipo antes de migrar; lo nuevo crece al lado de lo viejo (patrón estrangulador) y los id no cambian.',
      'La seguridad la pone el servidor y se prueba con otro usuario y sin sesión (prueba negativa).',
      'Bitácora y decisiones por escrito: son la memoria del proyecto y tu portafolio.',
    ],
    tabla: { titulo: 'Si en tu proyecto…', cab: ['Si en tu proyecto…', 'Lo que se hizo aquí'], filas: [
      ['Vas a cambiar el formato de muchas piezas', 'Prototipo de una sola pieza, revisión y después migración.'],
      ['Tienes que sustituir un sistema que funciona', 'El nuevo crece al lado del viejo y lo reemplaza por partes.'],
      ['Necesitas que algo no ocurra nunca', 'Candado: permiso o hook, no una línea más en CLAUDE.md.'],
      ['Hay datos de varias personas', 'Reglas por fila en la base de datos y una prueba con un segundo usuario.'],
      ['Quieres proteger contenido', 'Que lo entregue el servidor solo con sesión; una pantalla de acceso sola no protege.'],
      ['Citas un dato técnico', 'Se lee la fuente oficial; lo que ya no aparece en ella, no se cita.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Entrada de bitácora', uso: 'Al cerrar cada paso importante de un proyecto.',
        texto: 'Fecha: [fecha]\nTítulo: [qué se consiguió]\nQué hicimos:\n- [hecho 1]\n- [hecho 2]\nPor qué: [la razón de fondo, lo que haría un equipo profesional]\nConcepto practicado: [en pocas palabras]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Registro de decisiones (decisiones.md)', uso: 'Para no olvidar por qué se eligió cada cosa.',
        texto: '## [Decisión]\nFecha: [fecha]\nContexto: [qué problema había]\nOpciones: [A] · [B] · [C]\nElegida: [opción], porque [motivo]\nDescartada: [opción], porque [motivo]\nRevisar si: [qué haría cambiar la decisión]' },
    ],
  },
  repaso: [
    ['¿Por qué se construyó el campus al lado de la web antigua y no encima?', 'Para sustituirla por partes sin tener semanas una web a medio migrar con dos estilos mezclados.'],
    ['¿Por qué no cambian nunca los id de las lecciones?', 'Porque el progreso se guarda por id: una lección rehecha con el mismo id conserva el progreso.'],
    ['¿Cómo se comprobó que un alumno no ve el progreso de otro?', 'Con una prueba que simula a un segundo usuario intentando leer, cambiar y crear datos ajenos, y que se deshace sola.'],
    ['¿Qué tienen en común los errores de este proyecto?', 'Se encontraron comprobando el resultado real (capturas, PDF, accesos sin permiso), no suponiéndolo.'],
  ],
  masAlla: [
    ['Tu bitácora es tu portafolio', 'Un arquitecto se contrata por lo que puede demostrar. Una bitácora con decisiones, alternativas descartadas y errores corregidos demuestra criterio mejor que un certificado. En el módulo 08 la convertirás en tu caso de estudio.'],
    ['Dos caminos de publicación', 'La carcasa de la web se publica sola con cada push a GitHub; las lecciones, en cambio, se suben a un almacén privado desde el botón «Publicar contenido». Separarlos es lo que permite que la web sea pública y el contenido no.'],
  ],
  glosario: [
    ['Bitácora', 'Registro de cada paso del proyecto: qué se hizo, por qué y qué se aprendió.'],
    ['Patrón estrangulador', 'Sustituir un sistema por partes, construyendo el nuevo a su alrededor.'],
    ['Prototipo', 'Versión mínima de una pieza para validar una idea antes de aplicarla a todo.'],
    ['Prueba negativa', 'Comprobar que el sistema rechaza lo que debe rechazar.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
