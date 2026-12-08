// Lección 10.3 · Revisar sin saber programar — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: Claude dice «hecho» tras cambiar el formulario de altas del panel de onboarding (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Code · Best practices (dar una comprobación que devuelva pasa o no pasa; una sesión
// que no va bien suele ser falta de contexto, «terminado» sin comprobar, una regla que nunca debe romperse o demasiado coste;
// /code-review revisa el diff en un subagente nuevo; /verify construye y ejecuta la aplicación).
window.LECCIONES_V5['10-03'] = {
  id: '10-03', modulo: '10', orden: 3, formato: 7,
  titulo: 'Revisar sin saber programar',
  subtitulo: 'No necesitas leer el código para saber si un trabajo está bien: necesitas evidencia y las preguntas correctas',
  minutos: 28, minPractica: 55, dominios: ['D5'],
  aprender: [
    ['Revisar por resultados', 'Pruebas que pasan, capturas, cifras que cuadran y comportamiento real.'],
    ['Hacer las preguntas clave', 'Qué ha cambiado, qué podría romperse, qué datos toca y qué no ha comprobado.'],
    ['Usar una segunda mirada', 'Un revisor independiente: otra sesión, un subagente o /code-review.'],
  ],

  apertura: {
    encargo: [
      'Encargaste a Claude Code un cambio en el formulario de altas del <strong>panel de onboarding</strong>: añadir la fecha de incorporación y enviar un aviso al responsable de la persona. Claude responde: <strong>«Hecho, todo funciona correctamente»</strong>.',
      'No sabes leer el código. Mañana lo usarán ocho responsables con las altas del trimestre (en el proyecto de prueba, todas ficticias).',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué haces antes de aceptarlo?',
        o: [
          ['Aceptarlo: Claude lo ha comprobado', false, '«Todo funciona» es una afirmación, no una evidencia. Un fallo típico de los agentes es decir que han terminado sin comprobarlo.'],
          ['Pedir la evidencia, hacer cuatro preguntas y que otro lo revise', true, 'No revisas código: revisas resultados y riesgos, con ojos nuevos. Las tres sesiones de esta lección.'],
          ['Pedirle que te explique el código línea a línea', false, 'Te llevaría horas y no garantiza encontrar lo que falla: el código puede estar bien escrito y hacer otra cosa.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Evidencia', minutos: 9,
      recuerda: { h: 'verificar',
        p: "«Todo funciona correctamente», dice el agente. Según 01.5, ¿qué haces con esa frase?",
        r: "Nada todavía: el tono seguro no es prueba. Se pide evidencia según el riesgo, y lo crítico se comprueba a fondo." },
      titulo: 'Revisa resultados, no código',
      pregunta: '¿Qué pido para saber si está bien sin leer el código?',
      problema: '«Todo funciona correctamente». ¿Cómo lo compruebas tú, que no programas?',
      idea: [
        'Tu papel es el de un <strong>jefe de proyecto exigente</strong>: no revisas línea a línea, revisas <strong>resultados y riesgos</strong>. La guía de Claude Code lo plantea desde el otro lado: dale al agente una comprobación que pueda ejecutar y que devuelva «pasa» o «no pasa», y pídele la <strong>evidencia</strong>: el comando y su salida, la captura, la cifra. Si no hay forma de comprobarlo, no está terminado.',
        'La evidencia depende del trabajo. Un cambio visual se comprueba con capturas; un cálculo, cuadrando una cifra a mano contra la fuente; algo con usuarios, probándolo con dos usuarios ficticios y sin sesión; un flujo, con tres casos raros.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué evidencia pedir según el trabajo', ancho: 640, cab: ['Trabajo', 'Evidencia'], filas: [
        ['Cambio visual', 'Capturas a 1280 y 390 px, antes y después'],
        ['Cálculo o informe', 'Una cifra cuadrada a mano contra la fuente'],
        ['Función con usuarios', 'Prueba con dos usuarios ficticios y sin sesión'],
        ['Flujo automatizado', 'Tres casos raros y qué hizo con cada uno'],
      ] },
      porDentro: [
        'Un modelo tiende a dar por bueno lo que parece bueno: si el formulario se ve bien, «funciona». La evidencia ejecutable cambia eso: obliga a mirar el comportamiento real, que es donde aparecen los fallos.',
        'En la práctica, la evidencia se pide en el encargo, no al final: «al terminar, envía un alta ficticia de principio a fin y enséñame el aviso que recibe el responsable». Así el agente la prepara mientras trabaja.',
      ],
      dilo: {
        termino: 'Evidencia de verificación', en: 'verification evidence',
        define: 'Prueba concreta y reproducible de que un trabajo cumple lo pedido (salida de un comando, captura, cifra cuadrada), en lugar de una afirmación de quien lo hizo.',
        equipo: 'No aceptamos «funciona»: pedimos verlo funcionar.',
        tecnico: 'Criterios verificables con su salida adjunta: tests, capturas por viewport, conciliación contra la fuente.',
        direccion: 'Cada cambio de la IA se acepta con pruebas, no con su palabra.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué evidencia pides en cada caso?',
          cajas: ['Capturas', 'Cifra cuadrada', 'Prueba con usuarios'],
          items: [
            ['La nueva columna de fecha en el formulario', 0, 'Cambio visual.'],
            ['El total de altas del trimestre en la portada', 1, 'Un cálculo se cuadra con la fuente.'],
            ['El aviso al responsable de cada alta', 2, 'Hay personas distintas implicadas.'],
            ['Que cada responsable solo vea sus altas', 2, 'Dos usuarios ficticios y uno sin sesión.'],
          ] },
      ],
      llevate: 'Revisa resultados y riesgos, no código. «Funciona» no es evidencia: pide la que corresponde al trabajo, y pídela en el encargo.',
    },
    {
      id: 's2', corto: 'Preguntas', minutos: 9,
      titulo: 'Las cuatro preguntas que destapan los fallos',
      pregunta: '¿Qué pregunto para encontrar lo que no se ve?',
      problema: 'Las capturas del formulario se ven bien y el alta de prueba llega. Parece todo correcto.',
      idea: [
        'Hay cuatro preguntas que cualquier persona puede hacer y que destapan la mayoría de problemas. <strong>¿Qué archivos has cambiado y por qué?</strong> (cambios de más). <strong>¿Qué podría romperse con este cambio?</strong> (efectos secundarios). <strong>¿Toca datos de personas, accesos o claves?</strong> (riesgos). Y <strong>¿qué no has comprobado?</strong> (huecos en las pruebas).',
        'La cuarta es la más valiosa: obliga al agente a decir dónde no ha mirado. Y pide que te responda <strong>como a alguien sin conocimientos técnicos</strong>: si no entiendes la explicación, no puedes revisarla.',
      ],
      porDentro: [
        'Las preguntas funcionan porque cambian la tarea del modelo: ya no es «defender que está bien», sino «buscar lo que podría fallar». Es un ejercicio distinto, y el mismo modelo lo hace mejor cuando se le pide explícitamente.',
        'Cada respuesta tiene que acabar en una acción: corregir, probar o aceptar el riesgo por escrito. Una pregunta cuya respuesta no cambia nada no ha servido.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Revisar el cambio en el formulario de altas',
        situacion: 'Claude dice «hecho» tras añadir la fecha de incorporación y el aviso al responsable. No sabes leer el código. Datos ficticios en la app de prueba.',
        decisiones: [
          ['¿Qué evidencia pido?', 'Capturas del formulario a 1280 y 390 px, y un alta ficticia enviada de principio a fin con el aviso que recibe el responsable.'],
          ['¿Qué destapan las cuatro preguntas?', 'Cambió 3 archivos: coherente. Lo que podría romperse: las altas ya guardadas no tienen fecha, y la lista falla con ellas. Los datos: el aviso incluye el DNI, que el responsable no necesita. Lo no comprobado: un alta sin responsable asignado.'],
          ['¿Quién hace la segunda mirada?', 'Una sesión nueva, sin el historial: «revisa el último commit buscando fallos; no cambies nada». Encuentra una dirección de prueba escrita a mano en el código.'],
          ['¿Cuándo lo doy por bueno?', 'Con los tres hallazgos corregidos, la evidencia vista otra vez y cinco minutos de uso como lo haría un responsable, incluida un alta sin responsable.'],
        ],
        resultado: { nombre: 'Acta de revisión · formulario de altas',
          texto: 'Cambio: fecha de incorporación en el alta + aviso al responsable\nEvidencia: capturas 1280/390 px · alta ficticia de principio a fin · aviso recibido\nCuatro preguntas:\n1. Archivos cambiados: 3 → coherente con el encargo\n2. Qué podría romperse: altas antiguas sin fecha → la lista fallaba → CORREGIDO\n3. Datos que toca: el aviso incluía el DNI → CORREGIDO (solo nombre, puesto y fecha)\n4. Qué no se comprobó: alta sin responsable → probado → el aviso va a RR. HH. → OK\nSegunda mirada (sesión nueva, solo lectura): dirección de prueba en el código → CORREGIDO\nPrueba de usuario (5 min): 4 altas ficticias → sin fallos\nDecisión: se acepta · revisado por [nombre] el [fecha]' },
        clave: 'ninguno de los tres fallos estaba a la vista con «todo funciona»: aparecieron al pedir evidencia, al preguntar qué no se había comprobado y al cambiar de ojos.' },
      dilo: {
        termino: 'Revisión basada en riesgos', en: 'risk-based review',
        define: 'Forma de revisar que concentra la atención en lo que más daño haría si fallara (efectos secundarios, datos, accesos, huecos en las pruebas) en lugar de revisarlo todo por igual.',
        equipo: 'Antes de aceptar, cuatro preguntas: qué ha cambiado, qué podría romperse, qué datos toca y qué no se ha comprobado.',
        tecnico: 'Revisión del diff por impacto: alcance, regresiones, superficie de datos y cobertura de pruebas.',
        direccion: 'Revisamos donde está el riesgo: datos de personas, accesos y lo que podría romperse.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué pregunta destapó el DNI en el aviso?',
          o: [
            ['¿Qué archivos has cambiado?', false, 'Dice dónde, no qué datos viajan.'],
            ['¿Toca datos de personas, accesos o claves?', true, 'Es la que obliga a mirar qué datos salen y a quién.'],
            ['¿Está terminado?', false, 'Devuelve «sí».'],
          ] },
      ],
      llevate: 'Cuatro preguntas: qué ha cambiado, qué podría romperse, qué datos toca y qué no ha comprobado. Cada respuesta acaba en una acción.',
    },
    {
      id: 's3', corto: 'Segunda mirada', minutos: 8,
      recuerda: { h: 'probar',
        p: "El mismo agente dice que ya está todo bien. Según 03.3, ¿cómo lo compruebas antes de darlo por bueno?",
        r: "Con casos de respuesta conocida, incluida alguna trampa. Esta sesión añade otros ojos y unos minutos de uso real." },
      titulo: 'Otros ojos y cinco minutos de uso',
      pregunta: '¿Quién revisa, y cuándo lo doy por bueno?',
      problema: 'Has corregido lo que salió en las cuatro preguntas. El mismo agente te dice que ahora sí está todo bien.',
      idea: [
        'Quien hizo el trabajo no es el mejor revisor: tiende a no ver sus propios fallos. Una <strong>segunda mirada</strong> puede ser una sesión nueva sin el historial («revisa el último commit buscando fallos; no cambies nada»), un subagente revisor con solo lectura o la orden <strong>/code-review</strong>, que revisa los cambios en un subagente nuevo.',
        'Y al final, la prueba que nadie puede hacer por ti: <strong>úsalo cinco minutos</strong> como lo usaría alguien del equipo, incluido algún caso raro. Solo entonces decides, por escrito: aceptado, aceptado con pendientes o rechazado.',
      ],
      porDentro: [
        'Una sesión nueva no arrastra las suposiciones de la que hizo el trabajo. Por eso encuentra cosas que la primera da por buenas, como una dirección de prueba que se quedó escrita en el código.',
        'Para que la evidencia no dependa de acordarte, un hook al terminar puede exigir que pasen las pruebas (lección 06.10), y /verify hace que Claude construya y ejecute la aplicación. Son ayudas: tu prueba de usuario sigue siendo la última palabra.',
      ],
      dilo: {
        termino: 'Revisión independiente', en: 'independent review',
        define: 'Revisión hecha por alguien (o algo) que no participó en el trabajo, para evitar que los sesgos del autor oculten errores.',
        equipo: 'Lo revisa otra sesión, y después lo pruebo yo como un usuario más.',
        tecnico: 'Review del diff en contexto limpio (sesión nueva, subagente de solo lectura o /code-review) y prueba de aceptación manual.',
        direccion: 'Ningún cambio se acepta con la revisión de quien lo hizo.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la revisión antes de aceptar el cambio.',
          pasos: [
            ['Pedir la evidencia que corresponde al trabajo', 'capturas, cifra o prueba con usuarios.'],
            ['Hacer las cuatro preguntas', 'y corregir lo que destapen.'],
            ['Segunda mirada en una sesión nueva', 'solo informa, no cambia.'],
            ['Cinco minutos de uso real', 'con algún caso raro.'],
            ['Decidir por escrito', 'aceptado, con pendientes o rechazado.'],
          ] },
      ],
      llevate: 'Segunda mirada con ojos nuevos y cinco minutos de uso real. Después, la decisión por escrito.',
    },
  ],

  taller: {
    intro: 'Primero, una revisión floja para reescribir. Después, el acta de un cambio real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta forma de revisar un cambio.',
        original: '¿Está bien? Si me dices que sí, lo acepto.',
        modelo: 'Antes de aceptar este cambio, respóndeme como a alguien sin conocimientos técnicos:\n1. ¿Qué archivos has cambiado y por qué?\n2. ¿Qué podría romperse con este cambio?\n3. ¿Toca datos de personas, accesos o claves?\n4. ¿Qué NO has comprobado?\nDespués, envía un alta ficticia de principio a fin y enséñame el aviso que recibe el responsable, y capturas del formulario a 1280 y 390 px.',
        mira: [
          'Las cuatro preguntas, en lenguaje llano.',
          'La evidencia que corresponde al trabajo.',
          'Nada se acepta por la palabra del agente.',
          'Lo deja listo para una segunda mirada.',
        ] },
    ],
  },

  practica: [
    ['Las cuatro preguntas', 'Tras el próximo cambio de un agente, hazle las cuatro preguntas y anota qué descubres.', 10],
    ['Segunda mirada', 'Abre una sesión nueva y pide revisar el último commit sin cambiar nada.', 10],
    ['Prueba de usuario', 'Usa la función cambiada cinco minutos y apunta lo raro.', 10],
  ],
  entregable: {
    titulo: 'El acta de revisión de un cambio real',
    enunciado: 'Encarga a un agente un cambio pequeño en un proyecto tuyo (una app de prueba, un informe automatizado, un flujo) y revísalo sin leer el código. Recoge todo en un acta como la del ejemplo. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El encargo y la evidencia que pediste según el tipo de trabajo.',
      'Las respuestas a las cuatro preguntas y lo que destaparon.',
      'La segunda mirada, tu prueba de usuario y la decisión final.',
    ],
    rubrica: [
      ['Evidencia', 'Acepta «funciona».', 'Pide la evidencia que corresponde al trabajo.', 'Y la evidencia cubre también lo que ya existía antes del cambio.'],
      ['Cuatro preguntas', 'Hace alguna o ninguna.', 'Hace las cuatro y anota las respuestas.', 'Y cada respuesta acaba en una acción (corregir, probar, aceptar).'],
      ['Segunda mirada', 'Revisa el mismo agente que lo hizo.', 'Sesión nueva o subagente de solo lectura.', 'Y le da un encargo concreto (fallos, seguridad, datos) sin dejarle cambiar nada.'],
      ['Datos y seguridad', 'No mira qué datos toca.', 'Comprueba qué datos o accesos toca.', 'Y reduce los datos al mínimo necesario.'],
      ['Cierre', 'Sin decisión ni prueba de usuario.', 'Prueba de usuario y decisión explícita.', 'Con fecha y nombre, y los hallazgos corregidos vueltos a comprobar.'],
    ],
    revisar: 'Actúa como un jefe de proyecto exigente que audita cómo se aceptan los cambios hechos por agentes de IA. Evalúa mi acta de revisión con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<acta>\n[pega aquí el encargo y tu acta completa]\n</acta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi acta que lo justifique y una mejora concreta.\nDime también qué pregunta más habrías hecho tú.\nNo reescribas el acta: señala.',
  },

  errores: [
    ['Aceptar «funciona» sin pruebas.', 'Comando y salida, captura o cifra.'],
    ['Intentar entender el código línea a línea.', 'Revisar resultados y riesgos.'],
    ['Revisor = autor.', 'Segunda mirada independiente.'],
    ['No probarlo tú.', 'Cinco minutos como usuario.'],
  ],
  esencial: {
    resumen: [
      'Revisa resultados y riesgos, no código.',
      'Evidencia según el trabajo: capturas, cifras, pruebas con usuarios, casos raros.',
      'Cuatro preguntas: qué ha cambiado, qué podría romperse, qué datos toca, qué no ha comprobado.',
      'Segunda mirada independiente (sesión nueva o /code-review), prueba de usuario y decisión por escrito.',
    ],
    tabla: { titulo: 'Al revisar, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Dice «funciona» sin pruebas', 'Pide el comando y su salida.'],
      ['Toca accesos, datos o claves', 'Prueba específica y segunda mirada siempre.'],
      ['No entiendes la explicación', 'Pide que lo explique como a alguien sin conocimientos técnicos.'],
      ['Es un cambio grande', 'Revisión en otra sesión o con /code-review.'],
      ['Todo parece bien', 'Úsalo tú cinco minutos antes de guardar.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Revisión para quien no programa', uso: 'Antes de aceptar cualquier cambio.',
        texto: 'Antes de aceptar este cambio, respóndeme como a alguien sin conocimientos técnicos:\n1. ¿Qué archivos has cambiado y por qué?\n2. ¿Qué podría romperse con este cambio?\n3. ¿Toca datos de personas, accesos o claves?\n4. ¿Qué NO has comprobado?\nDespués enséñame la evidencia: [prueba / capturas / cifra].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Segunda mirada en sesión nueva', uso: 'Revisión independiente.',
        texto: 'Revisa los cambios del último commit (o de [archivos]) buscando fallos, riesgos de seguridad y cosas que se hayan roto.\nNo cambies nada: solo informa.\nPara cada hallazgo: qué es, dónde, gravedad (alta/media/baja) y cómo comprobarlo.' },
    ],
  },
  repaso: [
    ['¿Qué revisas si no sabes programar?', 'Los resultados (evidencia) y los riesgos, con las cuatro preguntas.'],
    ['¿Qué pregunta destapa los huecos en las pruebas?', '«¿Qué no has comprobado?».'],
    ['¿Por qué una segunda mirada?', 'Porque quien hizo el trabajo tiende a no ver sus propios fallos.'],
    ['¿Qué hace /code-review?', 'Revisa los cambios en un subagente nuevo, sin el contexto de quien los hizo.'],
  ],
  masAlla: [
    ['/code-review y /verify', '/code-review revisa los cambios en un subagente nuevo; /verify hace que Claude construya y ejecute la aplicación. Úsalos como segunda mirada, no como sustituto de tu prueba de usuario.'],
    ['Esta academia como caso', 'Que un módulo dijera «Publicado» no bastó: hasta abrir la lección como un alumno no se vio que el navegador seguía mostrando la versión antigua. La prueba de usuario encontró lo que ninguna comprobación automática miraba.'],
  ],
  glosario: [
    ['Evidencia', 'Prueba concreta de que algo funciona: salida de un comando, captura o cifra.'],
    ['Segunda mirada', 'Revisión independiente por otra sesión, otro agente o una persona.'],
    ['Revisión basada en riesgos', 'Revisar primero lo que más daño haría si fallara.'],
    ['Acta de revisión', 'Registro de la evidencia, las preguntas, los hallazgos y la decisión.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
