// Lección 07.1 · Evaluaciones — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: el extractor de solicitudes de cambio del dato maestro pasa de piloto a producción (datos ficticios).
// Fuente: Claude Docs · Define success criteria and build evaluations (verificada el 2026-12-02).
window.LECCIONES_V5['07-02'] = {
  id: '07-02', modulo: '07', orden: 1, formato: 7,
  titulo: 'Evaluaciones',
  subtitulo: 'Saber con datos si tu sistema funciona, y si un cambio lo mejora o lo empeora',
  minutos: 30, minPractica: 55, dominios: ['D5'],
  aprender: [
    ['Definir el éxito', 'Criterios específicos, medibles, alcanzables y relevantes, y cuál no puede fallar nunca.'],
    ['Construir el conjunto de pruebas', 'Casos normales y raros con su respuesta, corregidos con código, con un modelo o con personas.'],
    ['Medir cada cambio', 'Línea base, un cambio cada vez y la misma prueba antes y después.'],
  ],

  apertura: {
    encargo: [
      'Administración de personal recibe cada mes unas <strong>300 solicitudes de cambio del dato maestro</strong> por correo: cambio de centro, de jornada, de responsable. Has preparado un prompt que lee cada correo y devuelve los campos para cargarlos en el sistema de RR. HH.',
      'Lo has probado con cinco correos y ha salido bien. Tu responsable pregunta: «¿Funciona? ¿Lo ponemos en marcha el mes que viene?». Para practicar tienes <strong>40 solicitudes ficticias</strong> con la misma forma que las reales. Este extractor es el hilo del módulo: aquí aprenderás a medirlo; en las siguientes lecciones, a que no se caiga, a que no lo engañen y a mantenerlo vivo.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué le respondes a tu responsable?',
        o: [
          ['Sí: con cinco correos ha salido bien', false, 'Cinco casos normales no dicen nada de los raros, que son los que fallan en producción. Y «ha salido bien» no tiene número.'],
          ['Antes, criterios con número y 40 casos con su respuesta escrita, incluidos los raros', true, 'Eso es una evaluación: lo que convierte «parece que va» en una cifra. Sesiones 1 y 2.'],
          ['Que lo revise otra persona a ojo durante una semana', false, 'Ayuda, pero no se puede repetir igual cuando cambies el prompt. La evaluación sí.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Criterios', minutos: 9,
      recuerda: { h: 'probar',
        p: "Antes de dar por bueno el extractor. Según 03.2, ¿cómo se comprueba algo que van a usar otras personas?",
        r: "Con casos de respuesta conocida, incluida alguna trampa, repetidos tras cada cambio. Una evaluación es eso mismo, a escala y con números." },
      titulo: 'Qué es «funcionar»: criterios con número',
      pregunta: '¿Cómo se escribe un criterio de éxito que se pueda comprobar?',
      problema: '«Que extraiga bien los datos» parece un objetivo claro. Pero no dice qué campos, cuánto acierto basta ni qué error es inaceptable.',
      idea: [
        'Sin evaluación, cada cambio de prompt o de modelo es una apuesta. Todo empieza por los <strong>criterios de éxito</strong>: qué tiene que cumplir el sistema, con un número. La guía de Anthropic pide que sean <strong>específicos, medibles, alcanzables y relevantes</strong>. «Que extraiga bien» no es un criterio; «acierta el código, el campo, el valor y la fecha en al menos el 95 % de los casos» sí.',
        'Y no todos los criterios pesan igual. Hay <strong>criterios de media</strong>, donde un 95 % es bueno, y <strong>criterios de tolerancia cero</strong>, donde un solo fallo es inaceptable. En el extractor, una fecha de efecto inventada acaba en una nómina mal calculada: ese criterio no se mide en porcentaje, se exige a cero.',
      ],
      visual: { tipo: 'tabla', titulo: 'Criterios del extractor', ancho: 640, cab: ['Criterio', 'Umbral', 'Tipo'], filas: [
        ['Campos exactos (código, campo, valor, fecha)', '≥ 95 %', 'Media'],
        ['Datos inventados cuando falta algo', '0', 'Tolerancia cero'],
        ['Motivo resumido sin añadir nada', '≥ 90 %', 'Media'],
        ['Datos que no estaban en el correo', '0', 'Tolerancia cero'],
      ] },
      porDentro: [
        'La guía oficial pone un ejemplo: en lugar de «buen rendimiento», «clasificación de sentimiento precisa», y después le pone número. Un criterio <strong>alcanzable</strong> se apoya en lo que hacen hoy las personas o los modelos parecidos; uno <strong>relevante</strong> mide lo que importa al proceso, no lo fácil de medir.',
        'Los criterios también pueden ser de coherencia (mismo caso, misma respuesta), de privacidad (cero datos personales donde no tocan), de tiempo o de coste. Se escriben <strong>antes</strong> de probar: si se escriben después, se ajustan sin querer a lo que salió.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Que el extractor funcione bien y sea fiable.',
         'Campos exactos ≥ 95 % en 40 casos; 0 fechas o códigos inventados (si falta, «falta: [campo]»); 0 datos que no estaban en el correo.',
         'cada criterio tiene número, y los que no pueden fallar están separados de los de media.'],
      ] },
      dilo: {
        termino: 'Criterio de éxito', en: 'success criterion',
        define: 'Condición medible, con su umbral, que el sistema tiene que cumplir para considerarse listo; los críticos se exigen a cero fallos.',
        equipo: 'Antes de probar, escribimos qué es «funcionar», con números.',
        tecnico: 'Criterios específicos y medibles por métrica, con umbral; los de tolerancia cero bloquean el despliegue aunque la media sea alta.',
        direccion: 'Sabremos si funciona con cifras acordadas antes, no con impresiones.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Es un criterio de éxito comprobable o un deseo?',
          cajas: ['Comprobable', 'Deseo'],
          items: [
            ['Acierta el código de empleado en al menos el 98 % de 40 casos', 0, 'Específico, medible y con umbral.'],
            ['Que sea fiable', 1, 'No dice qué ni cuánto.'],
            ['Cero cargas con una fecha que no estaba en el correo', 0, 'Tolerancia cero, comprobable caso a caso.'],
            ['Que el equipo esté contento', 1, 'Importa, pero así no se puede medir.'],
          ] },
        { tipo: 'elegir', p: 'El extractor acierta el 96 % de los campos, pero en 2 de 40 casos inventa la fecha de efecto. ¿Está listo?',
          o: [
            ['Sí: supera el 95 %', false, 'La media esconde el fallo que importa.'],
            ['No: «0 datos inventados» es de tolerancia cero', true, 'Un criterio crítico no se compensa con buena media.'],
            ['Sí, si se revisan las fechas a ojo', false, 'Eso es aceptar que falla y confiar en que alguien lo vea.'],
          ] },
      ],
      llevate: 'Criterios específicos, medibles, alcanzables y relevantes, escritos antes de probar. Separa los de media de los de tolerancia cero.',
    },
    {
      id: 's2', corto: 'Casos y corrección', minutos: 12,
      titulo: 'Casos con su respuesta y una forma de corregirlos',
      pregunta: '¿Con qué casos se prueba y quién los corrige?',
      problema: 'Tienes los criterios. Ahora necesitas los casos: ¿cuántos?, ¿cuáles?, ¿y quién decide si cada respuesta del extractor es correcta?',
      idea: [
        'Una <strong>evaluación</strong> es un conjunto de casos con la <strong>respuesta correcta escrita antes</strong> y una forma de corregirlos. Los casos normales dicen poco; los que fallan en producción son los <strong>raros</strong>: dos cambios en un mismo correo, una fecha escrita como «el lunes que viene», un código con un dígito de más, un correo que no es una solicitud.',
        'Para corregir hay tres caminos. <strong>Con código</strong>, comparando con la respuesta correcta: el más rápido y fiable, pero sin matices. <strong>Con un modelo</strong> y una rúbrica: rápido y flexible para juicios, si antes compruebas que corrige bien. <strong>Con personas</strong>: la mejor calidad, pero lento y caro. Y una regla de la guía: <strong>más casos corregidos automáticamente valen más que pocos corregidos a mano</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Tres formas de corregir', ancho: 640, cab: ['Método', 'Ventaja', 'Límite', 'En el extractor'], filas: [
        ['Código', 'Rápido y fiable', 'Sin matices', '¿El campo coincide con la respuesta?'],
        ['Modelo con rúbrica', 'Flexible para juicios', 'Hay que validar al corrector', '¿El motivo resume sin añadir nada?'],
        ['Personas', 'Máxima calidad', 'Lento y caro', 'Una muestra, para validar al corrector'],
      ] },
      porDentro: [
        'La guía oficial resume los métodos así: el código es «el más rápido y fiable» pero sin matices; el modelo es rápido y flexible, y hay que «probar primero que es fiable»; las personas son la opción de más calidad, lenta y cara, que conviene evitar cuando se pueda.',
        'Para corregir con un modelo, la guía aconseja <strong>rúbricas detalladas</strong>, una <strong>salida acotada</strong> (correcto o incorrecto, o una escala de 1 a 5), dejarle razonar antes de dar la nota y usar <strong>un modelo distinto</strong> del que generó la respuesta. Y antes de fiarte, compara sus notas con las tuyas en una muestra.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La evaluación del extractor de cambios',
        situacion: '40 solicitudes ficticias con la forma de las reales. Antes de ejecutar nada, decides los casos y cómo se corrige cada criterio.',
        decisiones: [
          ['¿Qué casos?', '30 normales y 10 raros: dos cambios en un correo, fecha relativa, código erróneo, solicitud sin fecha, un correo que no es una solicitud… Cada uno con su respuesta correcta escrita antes.'],
          ['¿Cómo corrijo los campos?', 'Con código: comparar campo a campo con la respuesta correcta. Basta una fórmula en Excel.'],
          ['¿Y el motivo resumido?', 'Con un modelo distinto y una rúbrica de tres puntos. Lo valido corrigiendo yo 10 casos: coincidimos en 9.'],
          ['¿Qué hago a mano?', 'Solo esa muestra de validación. El resto, automático, para poder repetirlo con cada cambio.'],
        ],
        resultado: { nombre: 'Ficha de evaluación · extractor de cambios del dato maestro',
          texto: 'Sistema: extractor de solicitudes de cambio → campos para el sistema de RR. HH.\nCriterios:\n1. Campos exactos (código, campo, valor nuevo, fecha de efecto) ≥ 95 %\n2. Datos inventados = 0 (si falta, «falta: [campo]»)\n3. Motivo resumido cumple la rúbrica ≥ 90 %\n4. Datos que no estaban en el correo = 0\nCasos: 30 normales + 10 raros (dos cambios, fecha relativa, código erróneo, sin fecha, no es una solicitud), cada uno con su respuesta escrita\nCorrección: 1, 2 y 4 con código; 3 con otro modelo y rúbrica, validado contra mi corrección en 10 casos (coincidimos en 9)' },
        clave: 'los casos raros salen de cómo falla de verdad el proceso, y todo lo que se puede corregir con código se corrige con código: así la evaluación se repite en minutos con cada cambio.' },
      dilo: {
        termino: 'Conjunto de evaluación', en: 'eval set',
        define: 'Colección fija de casos con su respuesta correcta, incluidos los raros, que se usa para medir el sistema igual cada vez.',
        equipo: 'Tenemos 40 casos con su respuesta: cualquier cambio se mide con ellos.',
        tecnico: 'Eval set versionado con casos límite; corrección por código donde hay respuesta exacta y LLM-as-judge validado donde hace falta juicio.',
        direccion: 'Medimos con una prueba fija, así podemos comparar versiones con datos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Cómo corriges cada criterio?',
          cajas: ['Código', 'Modelo con rúbrica', 'Personas (muestra)'],
          items: [
            ['¿El código de empleado coincide con la respuesta?', 0, 'Respuesta exacta.'],
            ['¿El motivo resume lo que pide la persona sin añadir nada?', 1, 'Hace falta juicio.'],
            ['¿El corrector-modelo acierta? (10 casos)', 2, 'Para validar al corrector.'],
            ['¿Salió «falta: fecha» cuando no había fecha?', 0, 'Se compara con la respuesta.'],
          ] },
        { tipo: 'detectar', p: '¿Qué línea de este plan de evaluación lo invalida?',
          lineas: [
            '40 casos: 30 normales y 10 raros.',
            'Respuesta correcta de cada caso escrita antes de probar.',
            'Campos corregidos con código.',
            'Motivo corregido por el mismo modelo que lo generó, sin comprobarlo.',
          ],
          fallo: 3, porque: 'Un corrector sin validar puede equivocarse igual que el sistema, y si es el mismo modelo tiende a darse por bueno.', arreglo: 'Otro modelo, rúbrica con salida acotada y validación contra una muestra corregida por una persona.' },
      ],
      llevate: 'Casos con su respuesta escrita antes, incluidos los raros. Código donde hay respuesta exacta; modelo con rúbrica, validado, donde hace falta juicio.',
    },
    {
      id: 's3', corto: 'Medir cambios', minutos: 9,
      recuerda: { h: 'ciclo',
        p: "Quieres probar a la vez un prompt nuevo y un modelo más barato. Según 10.1, ¿cómo lo haces?",
        r: "Un cambio por ciclo: si cambias dos cosas y el resultado varía, no sabes cuál fue. Aquí, cada ciclo se cierra con la misma evaluación." },
      titulo: 'Línea base, un cambio, volver a medir',
      pregunta: '¿Cómo sé si un cambio mejora el sistema?',
      problema: 'La primera versión del prompt acierta el 92 % de los campos e inventa 3 fechas. Tienes una idea para arreglarlo y otra para abaratarlo.',
      idea: [
        'El método es siempre el mismo. Mide la versión actual: es tu <strong>línea base</strong>, con fecha. Cambia <strong>una sola cosa</strong> (el prompt, el modelo o una herramienta) y vuelve a ejecutar <strong>el mismo conjunto de casos</strong>. El cambio se queda solo si mejora sin empeorar ningún criterio de tolerancia cero.',
        'La evaluación no se termina: <strong>cada fallo que aparezca en producción entra como caso nuevo</strong>. Así el conjunto crece justo donde el sistema es débil, y el mismo error no puede volver sin que lo veas.',
      ],
      porDentro: [
        'Un cambio que mejora un criterio puede empeorar otro: un prompt más estricto con las fechas puede empezar a responder «falta» en casos que sí tenían fecha. Medir todos los criterios en cada cambio es lo que se llama <strong>prueba de regresión</strong>.',
        'Por eso se cambia de uno en uno: si cambias el prompt y el modelo a la vez y el resultado empeora, no sabes a cuál culpar. Lo mismo cuando un modelo se retira (lección 07.4): el sustituto se prueba con esta misma evaluación.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«He mejorado el prompt; ahora va mejor» (probado con tres correos).',
         'v1: campos 147 de 160 (92 %), 3 fechas inventadas. v2 («si falta un dato, escribe falta: [campo] y no lo deduzcas»): 154 de 160 (96 %), 0 inventadas. Mismos 40 casos. Se queda la v2.',
         'misma prueba antes y después, un solo cambio y la decisión por el criterio que no puede fallar.'],
      ] },
      dilo: {
        termino: 'Prueba de regresión', en: 'regression testing',
        define: 'Volver a pasar la evaluación completa después de cada cambio para comprobar que lo que funcionaba sigue funcionando.',
        equipo: 'Antes de cambiar nada, lo medimos; después, lo volvemos a medir con lo mismo.',
        tecnico: 'Línea base versionada y regresión completa por cambio; los fallos de producción se añaden al eval set.',
        direccion: 'Cada mejora llega con su cifra de antes y después.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el ciclo de mejora del extractor.',
          pasos: [
            ['Medir la versión actual con los 40 casos', 'es la línea base.'],
            ['Cambiar una sola cosa', 'para saber qué causó el resultado.'],
            ['Volver a medir con los mismos casos', 'y todos los criterios.'],
            ['Decidir: se queda o se descarta', 'por el criterio que no puede fallar.'],
            ['Añadir al conjunto los fallos nuevos de producción', 'para que no vuelvan sin verlos.'],
          ] },
      ],
      llevate: 'Línea base con fecha, un cambio cada vez y la misma prueba después. Cada fallo de producción, caso nuevo.',
    },
  ],

  taller: {
    intro: 'Primero, convierte unos objetivos vagos en criterios. Después, la evaluación de un sistema tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe estos objetivos como criterios de éxito comprobables para un asistente que responde dudas sobre la política de movilidad interna.',
        original: 'Que responda bien, que no se invente cosas y que sea rápido.',
        modelo: '1. Respuesta correcta según la política vigente en ≥ 90 % de 60 preguntas con respuesta conocida.\n2. Respuestas con un dato que no está en la política = 0 (si no está, «no consta en la política»).\n3. Preguntas sobre una persona concreta derivadas a RR. HH. = 100 %.\n4. Tiempo de respuesta < 5 s en el 95 % de los casos.\nCorrección: 1 con modelo y rúbrica (validado con 10 casos); 2 y 3 con código; 4 con el registro de tiempos.',
        mira: [
          'Cada criterio con número y umbral.',
          'Los de tolerancia cero, separados.',
          'Cómo se corrige cada uno.',
          'Un criterio de privacidad.',
        ] },
    ],
  },

  practica: [
    ['Escribe tus criterios', 'Para un asistente o un extractor de tu trabajo, cuatro criterios con número. Marca el que no puede fallar nunca.', 10],
    ['Diez casos raros', 'Diez entradas difíciles con su respuesta correcta: ambiguas, incompletas, fuera de alcance, con datos personales, que piden una excepción.', 15],
    ['Rúbrica para un modelo', 'Con la plantilla «Corrector con rúbrica», la rúbrica de un criterio que necesite juicio. Decide qué criterio corregirías con código en su lugar.', 10],
  ],
  entregable: {
    titulo: 'La ficha de evaluación de un sistema tuyo',
    enunciado: 'Elige un sistema con IA que uses o quieras usar en tu trabajo (un extractor, un clasificador, un asistente de dudas, un generador de informes) y escribe su ficha de evaluación completa. Construye los casos con datos ficticios o seudonimizados y mide al menos la línea base. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Los criterios de éxito, con número, y cuál es el que no puede fallar.',
      'El conjunto de casos: al menos 30, con un mínimo de 5 raros, cada uno con su respuesta correcta.',
      'Cómo se corrige cada criterio (código, modelo con rúbrica o personas) y la línea base medida.',
    ],
    rubrica: [
      ['Criterios', 'Vagos («que funcione bien») o sin número.', 'Cuatro o más, con número y umbral.', 'Y distingue el criterio crítico (tolerancia cero) de los de media.'],
      ['Casos', 'Menos de 30, o solo casos normales.', '30 o más, con al menos 5 raros y su respuesta correcta.', 'Y los raros salen de fallos reales posibles del proceso (fechas relativas, datos que faltan, peticiones fuera de alcance).'],
      ['Corrección', 'Todo a mano o todo con un modelo sin validar.', 'Código donde hay respuesta exacta; modelo con rúbrica donde hace falta juicio.', 'Y el corrector-modelo está validado contra una muestra corregida por una persona.'],
      ['Medición', 'Sin línea base.', 'Línea base medida y guardada con fecha.', 'Y al menos un cambio probado de uno en uno, con su decisión (se queda o se descarta).'],
      ['Datos', 'Casos con datos reales identificables.', 'Ficticios o seudonimizados.', 'Y un criterio de privacidad dentro de la propia evaluación.'],
    ],
    revisar: 'Actúa como un responsable de calidad de sistemas de IA, exigente. Evalúa mi ficha de evaluación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí tu ficha: sistema, criterios, casos, corrección y resultados]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi ficha que lo justifique y una mejora concreta.\nDime también qué tres casos raros añadirías tú y por qué.\nNo reescribas la ficha: señala.',
  },

  errores: [
    ['Probar con tres o cinco ejemplos normales.', 'Decenas de casos, con los raros incluidos.'],
    ['Criterios sin número, o escritos después de probar.', 'Específicos, con umbral, escritos antes.'],
    ['Un corrector-modelo sin validar.', 'Compararlo con una persona en una muestra.'],
    ['Cambiar varias cosas a la vez.', 'Una cada vez, con la misma prueba.'],
  ],
  esencial: {
    resumen: [
      'Criterios de éxito específicos, medibles, alcanzables y relevantes; los críticos, a cero fallos.',
      'Casos con la respuesta escrita antes, incluidos los raros; más casos automáticos mejor que pocos a mano.',
      'Código donde hay respuesta exacta; modelo con rúbrica, validado, donde hace falta juicio; personas para validar.',
      'Línea base, un cambio, volver a medir; cada fallo de producción, caso nuevo.',
    ],
    tabla: { titulo: 'Cómo corregir según el resultado', cab: ['Si el resultado…', 'Corrige con'], filas: [
      ['Tiene una respuesta exacta (categoría, cifra, fecha)', 'Código.'],
      ['Es texto que debe cumplir criterios', 'Otro modelo, rúbrica detallada y salida acotada.'],
      ['Es de alto impacto y poco volumen', 'Personas, sobre una muestra.'],
      ['Contiene datos personales', 'Añade un criterio de privacidad.'],
      ['Dudas del corrector-modelo', 'Compáralo con una persona en una muestra.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de evaluación', uso: 'Antes de poner un sistema en producción.',
        texto: 'Sistema: [nombre]\nCriterios de éxito:\n1. [criterio] ≥ [umbral]\n2. [criterio] = 0 (tolerancia cero)\nCasos: [n] normales + [n] raros (vacíos, largos, ambiguos, maliciosos), con respuesta escrita\nCorrección: [código / modelo con rúbrica / personas]\nLínea base: [resultado] el [fecha]\nCambios probados: [cambio] → [resultado] → [se queda / se descarta]' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Corrector con rúbrica', uso: 'Para que un modelo distinto corrija respuestas.',
        texto: 'Corrige la respuesta según esta rúbrica:\n1. [criterio]: cumple / no cumple\n2. [criterio]: cumple / no cumple\n3. [criterio]: cumple / no cumple\nPiensa primero en cada criterio y cita el fragmento que lo justifica.\nTermina con una sola línea: CORRECTO si cumple todos, INCORRECTO si no.\n<respuesta>\n[texto]\n</respuesta>\n<referencia>\n[respuesta esperada]\n</referencia>' },
    ],
  },
  repaso: [
    ['¿Qué cuatro propiedades deben tener los criterios de éxito?', 'Específicos, medibles, alcanzables y relevantes.'],
    ['¿Por qué separar criterios de media y de tolerancia cero?', 'Porque una buena media puede esconder el fallo que no se puede permitir, como una fecha inventada.'],
    ['¿Cuál es la forma más rápida y fiable de corregir?', 'Con código, cuando hay una respuesta exacta.'],
    ['¿Qué haces con un fallo que aparece en producción?', 'Añadirlo como caso nuevo a la evaluación.'],
  ],
  masAlla: [
    ['Validar al corrector', 'Un modelo que corrige también se equivoca. Compara sus notas con las de una persona en una muestra antes de fiarte de él a escala, y dale rúbricas detalladas con salidas acotadas.'],
    ['Evaluar agentes', 'En agentes, evalúa tareas completas de varios pasos con resultado comprobable y lee las transcripciones para entender por qué fallan (lecciones 06.3 y 10.3).'],
    ['Datos de las pruebas', 'Un conjunto de casos con comentarios o solicitudes reales identificables es un fichero de datos personales más, y se copia mucho. Seudonimízalo antes o constrúyelo con datos ficticios.'],
  ],
  glosario: [
    ['Evaluación', 'Conjunto de casos con resultado esperado y forma de corregirlos.'],
    ['Criterio de éxito', 'Condición medible, con umbral, que el sistema debe cumplir.'],
    ['Línea base', 'Resultado del sistema actual, para comparar los cambios.'],
    ['Rúbrica', 'Lista de criterios para corregir una respuesta.'],
    ['Prueba de regresión', 'Repetir la evaluación completa tras cada cambio.'],
  ],
  fuentes: [
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
