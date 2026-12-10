// Lección 10.6 · Cuando el agente se atasca — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: la construcción de la herramienta de solicitudes de formación se tuerce (datos ficticios).
// Fuente verificada el 2026-11-29: Claude Code · Best practices (cuando una sesión no va como esperabas, casi siempre es una de
// estas: le falta contexto que no puede ver, dijo que había terminado sin una comprobación, hay una regla que no debe romperse
// nunca y estaba solo escrita, o está gastando demasiado tiempo o tokens; tras dos correcciones fallidas, /clear y petición mejor;
// lo que debe cumplirse siempre va en hooks o permisos, no solo en instrucciones).
window.LECCIONES_V5['10-06'] = {
  id: '10-06', modulo: '10', orden: 6, formato: 7,
  titulo: 'Cuando el agente se atasca',
  subtitulo: 'Los fallos típicos, su causa y qué hacer: un manual de diagnóstico para quien dirige',
  minutos: 24, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Reconocer el síntoma', 'Da vueltas, dice «hecho» sin estarlo, rompe una regla, se encarece.'],
    ['Ir a la causa', 'Falta contexto, falta una comprobación, falta un candado o sobra conversación.'],
    ['Aplicar el arreglo y hacerlo permanente', 'Información, evidencia, límites, sesión nueva o candado; y anotarlo.'],
  ],

  apertura: {
    encargo: [
      'Vas por la fase 3 de la <strong>herramienta de solicitudes de formación</strong> (lección 10.5). En una sola tarde pasan cuatro cosas: el cálculo del coste por área da vueltas sin acertar; Claude dice que el filtro por equipo está hecho y no lo está; vuelve a modificar el archivo de datos de prueba que le pediste no tocar; y la sesión se ha vuelto lenta y cara.',
      'Tu primer impulso es escribir, con mayúsculas: «¡HAZLO BIEN DE UNA VEZ, ES IMPORTANTE!».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué crees que pasará con ese mensaje?',
        o: [
          ['Que se esfuerce más y lo arregle todo', false, 'El énfasis no le da lo que le falta: ni el dato, ni la comprobación, ni el límite.'],
          ['Poco o nada: cada fallo tiene una causa distinta y el énfasis no cambia ninguna', true, 'Diagnosticar antes de corregir. Las tres sesiones de la lección.'],
          ['Que pare y pregunte qué falla', false, 'No suele pasar si no se lo pides; y aun así no sabría qué es «bien».'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Síntomas', minutos: 8,
      titulo: 'Cuatro síntomas, cuatro causas',
      pregunta: '¿Por qué falla un agente, normalmente?',
      problema: 'Cuatro fallos distintos en la misma tarde. Parecen el mismo problema («no hace caso»), pero no lo son.',
      idea: [
        'La guía de buenas prácticas de Claude Code dice que, cuando una sesión no va como esperabas, casi siempre es una de cuatro cosas. <strong>Le falta contexto</strong> que no puede ver (tu definición, el síntoma exacto, lo que ya se probó). <strong>Dijo que había terminado sin comprobarlo</strong>, porque no tenía una comprobación que ejecutar. <strong>Hay una regla que no debe romperse nunca</strong> y estaba solo escrita, sin un candado. O <strong>está gastando demasiado</strong> tiempo o tokens.',
        'A esas cuatro se suma una quinta que ya conoces (lección 10.4): la <strong>conversación contaminada</strong>, que empeora con cada corrección. Ponerle nombre al síntoma es la mitad del arreglo.',
      ],
      visual: { tipo: 'tabla', titulo: 'Síntoma → causa → arreglo', ancho: 700, cab: ['Síntoma', 'Causa probable', 'Arreglo'], filas: [
        ['Da vueltas sin acertar', 'Le falta contexto', 'Dile lo que no ve: definición, ejemplo, resultado esperado'],
        ['Dice «hecho» y no lo está', 'No tenía comprobación', 'Dale una prueba que pase o no pase y pide la evidencia'],
        ['Rompe una regla que le diste', 'Regla solo escrita', 'CLAUDE.md corto o, si es inaceptable, hook o permiso deny'],
        ['Lento y caro', 'Contexto lleno o esfuerzo alto', '/clear, /compact o menos esfuerzo'],
      ] },
      porDentro: [
        'Las tres primeras causas tienen algo en común: no son un fallo de «inteligencia» del modelo, sino de lo que tenía delante. Por eso el arreglo nunca es pedir lo mismo más fuerte, sino cambiar lo que recibe: más información, una comprobación o un límite que no dependa de su obediencia.',
        'El coste es un síntoma en sí: una sesión que se encarece suele estar llena de lecturas largas o intentos fallidos. Limpiar o resumir no solo ahorra, también mejora las respuestas.',
      ],
      dilo: {
        termino: 'Análisis de causa raíz', en: 'root cause analysis',
        define: 'Buscar la causa de fondo de un fallo, en lugar de corregir solo su síntoma, para que no se repita.',
        equipo: 'Antes de corregir, vemos por qué falla: casi siempre le falta un dato, una prueba o un límite.',
        tecnico: 'Clasificamos el fallo (contexto, verificación, guardarraíl, coste) y aplicamos el control correspondiente.',
        direccion: 'Cuando la IA falla, buscamos la causa y la corregimos para siempre, no caso a caso.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Los cuatro fallos de la tarde. ¿Cuál es la causa de cada uno?',
          cajas: ['Falta contexto', 'Falta comprobación', 'Falta candado', 'Demasiado coste'],
          items: [
            ['El coste por área da vueltas: no sabe que las solicitudes rechazadas no cuentan', 0, 'Una regla del negocio que no podía ver.'],
            ['Dice que el filtro por equipo está hecho y no lo está', 1, 'No tenía una prueba con dos responsables.'],
            ['Vuelve a modificar los datos de prueba pese a decírselo', 2, 'Lo que no debe pasar nunca, con candado.'],
            ['La sesión, de cuatro horas, va lenta y cara', 3, 'Contexto lleno.'],
          ] },
      ],
      llevate: 'Falta contexto, falta comprobación, falta candado o sobra coste; y la conversación contaminada. Nombra el síntoma antes de corregir.',
    },
    {
      id: 's2', corto: 'Diagnóstico', minutos: 8,
      recuerda: { h: 'corregir',
        p: "El cálculo sigue sin cuadrar y no sabes por qué. Según 02.2, ¿qué haces antes de corregir?",
        r: "Diagnosticar: un mal resultado suele ser información que faltaba. Si no ves la causa, pregunta qué le falta y qué ha probado." },
      titulo: 'Diagnosticar antes de corregir',
      pregunta: '¿Cómo averiguo la causa si no la veo?',
      problema: 'El cálculo del coste por área sigue sin cuadrar y no sabes si le falta un dato o si el error está en otra parte.',
      idea: [
        'Cuando no ves la causa, <strong>pregúntaselo</strong>. Para un momento y pide tres cosas: <strong>¿qué información te falta para hacerlo bien?</strong>, <strong>¿cómo comprobarías tú que está bien?</strong> y <strong>¿qué has intentado y por qué crees que no ha funcionado?</strong>. Y que no cambie nada hasta hablarlo.',
        'Las respuestas te llevan a una de las causas. Si dice «no sé si las rechazadas cuentan», faltaba contexto. Si no sabe cómo comprobarlo, falta la prueba: dásela («el total del trimestre debe coincidir con la suma de las aprobadas»). Si nada funciona tras dos intentos, sesión nueva con lo aprendido.',
      ],
      porDentro: [
        'Preguntar cambia la tarea del modelo: ya no es «producir otra versión», sino «explicar qué le falta». Es una tarea en la que suele acertar, y te da justo lo que necesitas para la siguiente petición.',
        'Si el fallo toca datos reales o accesos, el diagnóstico va después de parar: vuelve al último commit, revisa qué ha pasado y, en la empresa, avisa a quien corresponda. No se corrige en la misma sesión un incidente con datos.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«¡Que no! Hazlo bien de una vez, ES IMPORTANTE».',
         '«Paremos. Esperaba que el coste del área de Ventas fuera 4.200 € y sale 5.900 €. ¿Qué información te falta? ¿Cómo lo comprobarías? ¿Qué has probado?». Respuesta: «No sé si las solicitudes rechazadas cuentan». Siguiente petición: «Solo cuentan las aprobadas. La prueba: el total coincide con la suma de las aprobadas del trimestre».',
         'diagnosticar primero; después, información y comprobación en lugar de énfasis.'],
      ] },
      dilo: {
        termino: 'Ciclo de depuración', en: 'debugging loop',
        define: 'Proceso de reproducir un fallo, formular una hipótesis sobre su causa, comprobarla y corregir, en lugar de cambiar cosas al azar.',
        equipo: 'Antes de corregir, preguntamos qué le falta y cómo lo comprobaría.',
        tecnico: 'Repro, hipótesis, verificación y fix con prueba que cubre el caso.',
        direccion: 'Resolvemos los fallos con método: entender la causa antes de cambiar nada.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El cálculo no cuadra y no sabes por qué. ¿Qué haces primero?',
          o: [
            ['Repetir la petición con más detalle de lo que quieres', false, 'Puede ayudar, pero no sabes qué detalle falta.'],
            ['Parar y preguntar qué información le falta, cómo lo comprobaría y qué ha probado', true, 'El diagnóstico te dice qué arreglo aplicar.'],
            ['Cambiar a un modelo más potente', false, 'Si le falta un dato, ningún modelo lo adivina.'],
          ] },
      ],
      llevate: 'Si no ves la causa, pregúntala: qué te falta, cómo lo comprobarías y qué has probado. Con datos reales, primero parar.',
    },
    {
      id: 's3', corto: 'Permanente', minutos: 8,
      recuerda: { h: 'imponer',
        p: "Por tercera vez toca un archivo que no debía, aunque se lo dices en cada mensaje. Según 05.2, ¿qué cambias?",
        r: "Lo que no puede pasar nunca no se pide: se impone. Un candado que lo impida, no otra frase en el mensaje." },
      titulo: 'Que no vuelva a pasar',
      pregunta: '¿Cómo evito tener que corregir lo mismo cada semana?',
      problema: 'Por tercera vez en una semana, Claude modifica el archivo de datos de prueba que no debía tocar. Siempre se lo has dicho en el mensaje.',
      idea: [
        'Un fallo que se repite no se corrige en el mensaje: se hace <strong>permanente</strong>. Si es una información que siempre falta, va a <strong>CLAUDE.md</strong> (corto). Si es un procedimiento, a una <strong>skill</strong>. Y si es algo que <strong>no puede pasar nunca</strong>, a un <strong>candado</strong>: un permiso deny o un hook que lo bloquee (lecciones 06.11 y 06.12).',
        'La diferencia es de fondo. Lo que está en el mensaje o en CLAUDE.md es orientación: el modelo normalmente la sigue, pero puede no hacerlo. Un hook o un permiso lo impone el sistema, siga o no la instrucción. Y al resolverlo, <strong>anótalo</strong>: síntoma, causa y arreglo.',
      ],
      porDentro: [
        'La guía de buenas prácticas distingue entre lo que es orientación (prompts y CLAUDE.md) y lo que imponen los ajustes, los permisos y los hooks. Lo que no admite excepciones va siempre en la segunda categoría.',
        'Tu registro de atascos resueltos es experiencia que podrás contar: «el agente fallaba por esto; lo diagnostiqué así y lo hice permanente con esto». Es exactamente lo que se pregunta en una entrevista para un puesto de IA.',
      ],
      dilo: {
        termino: 'Guardarraíl', en: 'guardrail',
        define: 'Control que impone el sistema (permiso, hook, validación) para que una acción indeseada no pueda ocurrir, independientemente de lo que el modelo decida.',
        equipo: 'Lo que no puede pasar nunca no se pide por favor: se bloquea.',
        tecnico: 'Regla deny sobre la ruta y hook PreToolUse que rechaza escrituras en los datos de prueba.',
        direccion: 'Los riesgos importantes están bloqueados por diseño, no confiados a la buena voluntad de la IA.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Dónde haces permanente cada arreglo?',
          cajas: ['CLAUDE.md', 'Skill', 'Candado (hook o permiso)'],
          items: [
            ['«Solo cuentan las solicitudes aprobadas»', 0, 'Una regla del proyecto que siempre hace falta.'],
            ['Los doce pasos para preparar el informe de formación', 1, 'Un procedimiento que se carga cuando se usa.'],
            ['No modificar nunca los datos de prueba', 2, 'Lo que no puede pasar nunca.'],
            ['No leer el archivo .env', 2, 'Lo bloquea el sistema, no la instrucción.'],
          ] },
      ],
      llevate: 'Lo que se repite se hace permanente: CLAUDE.md, skill o candado. Lo que no puede pasar nunca, con candado. Y anota síntoma, causa y arreglo.',
    },
  ],

  taller: {
    intro: 'Primero, un mensaje de enfado para convertir en diagnóstico. Después, tu registro de atascos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este mensaje para diagnosticar el atasco.',
        original: 'Llevas toda la tarde y sigues sin hacerlo bien. Céntrate, por favor.',
        modelo: 'Paremos un momento. Esperaba que el filtro por equipo mostrara solo las solicitudes del equipo del responsable, y con el responsable ficticio A sigo viendo las del equipo B.\n1. ¿Qué información te falta para hacerlo bien?\n2. ¿Cómo comprobarías tú que funciona?\n3. ¿Qué has intentado y por qué crees que no ha funcionado?\nNo cambies nada hasta que lo hablemos.',
        mira: [
          'Qué se esperaba y qué pasó, con un caso concreto.',
          'Las tres preguntas de diagnóstico.',
          'Nada de reproches ni énfasis.',
          'No cambia nada hasta hablarlo.',
        ] },
    ],
  },

  practica: [
    ['Diagnostica un atasco pasado', 'Recuerda una vez que Claude no hizo lo que querías y clasifícala con la tabla.', 10],
    ['Pregunta qué le falta', 'En tu próximo atasco, pregunta «¿qué información te falta?» antes de corregir.', 5],
    ['Hazlo permanente', 'Convierte un error recurrente en una línea de CLAUDE.md o un permiso deny.', 10],
  ],
  entregable: {
    titulo: 'Tu registro de atascos',
    enunciado: 'Durante una o dos semanas de trabajo con agentes (datos ficticios), anota cada atasco con el método de la lección. Después, revisa el registro con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Tres atascos con su síntoma, la causa que diagnosticaste y cómo la diagnosticaste.',
      'El arreglo de cada uno y por qué ese.',
      'Uno que hiciste permanente: dónde (CLAUDE.md, skill o candado) y la línea o regla exacta.',
    ],
    rubrica: [
      ['Diagnóstico', 'Corrige con énfasis.', 'Identifica la causa de cada atasco.', 'Y la confirma preguntando qué le falta y cómo lo comprobaría.'],
      ['Arreglo', 'Repite la petición.', 'Arreglo según la causa.', 'Y con una comprobación que demuestra que se resolvió.'],
      ['Permanencia', 'Corrige lo mismo cada vez.', 'Lo recurrente pasa a CLAUDE.md, skill o candado.', 'Y lo inaceptable va siempre a un candado, no a una instrucción.'],
    ],
    revisar: 'Actúa como tech lead con experiencia dirigiendo agentes de IA. Evalúa mi registro de atascos con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<registro>\n[pega aquí tus atascos con síntoma, causa, arreglo y lo que hiciste permanente]\n</registro>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué patrón ves en mis atascos y qué cambiarías en mi forma de pedir.',
  },

  errores: [
    ['Repetir con más énfasis.', 'Diagnosticar la causa.'],
    ['Seguir en una conversación contaminada.', 'Sesión nueva con lo aprendido.'],
    ['Arreglar el síntoma cada vez.', 'Hacer permanente el arreglo.'],
    ['Confiar lo inaceptable a una instrucción.', 'Candado: hook o permiso deny.'],
  ],
  esencial: {
    resumen: [
      'Cuatro causas según la guía oficial: falta contexto, falta comprobación, regla sin candado o demasiado coste.',
      'Más la conversación contaminada tras varias correcciones.',
      'Diagnostica antes de corregir: qué te falta, cómo lo comprobarías, qué has probado.',
      'Lo recurrente se hace permanente (CLAUDE.md, skill o candado) y se anota.',
    ],
    tabla: { titulo: 'Diagnóstico rápido, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['No sabes por qué falla', 'Pregúntale qué le falta y cómo lo comprobaría.'],
      ['Da vueltas sin acertar', 'Dale el contexto que no ve.'],
      ['Dice «hecho» sin estarlo', 'Dale una prueba y pide la evidencia.'],
      ['Repite un error que no debe pasar', 'Candado: permiso deny o hook.'],
      ['Cada intento empeora', 'Sesión nueva con lo aprendido.'],
      ['El fallo toca datos reales o accesos', 'Para, vuelve al último commit y avisa a quien corresponda.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Diagnóstico de un atasco', uso: 'Cuando el agente no consigue lo que pides.',
        texto: 'Paremos un momento. Esperaba [resultado] y ha pasado [lo que ha pasado].\n1. ¿Qué información te falta para hacerlo bien?\n2. ¿Cómo comprobarías tú que está bien?\n3. ¿Qué has intentado y por qué crees que no ha funcionado?\nNo cambies nada hasta que lo hablemos.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Registro de atascos', uso: 'Para anotar cada atasco resuelto.',
        texto: 'Fecha | Síntoma | Causa | Cómo la diagnostiqué | Arreglo | ¿Permanente? (dónde)\n[fecha] | [qué pasó] | [contexto / comprobación / candado / coste / conversación] | [pregunta o prueba] | [qué hice] | [CLAUDE.md / skill / hook / permiso]' },
    ],
  },
  repaso: [
    ['¿Cuáles son las cuatro causas que señala la guía oficial?', 'Falta contexto, dijo «hecho» sin comprobación, una regla que no debe romperse estaba solo escrita, o demasiado tiempo o coste.'],
    ['¿Por qué no funciona repetir la petición con más énfasis?', 'Porque no cambia la causa: no añade información, comprobación ni límites.'],
    ['¿Qué tres preguntas haces para diagnosticar?', 'Qué información le falta, cómo lo comprobaría y qué ha intentado.'],
    ['¿Dónde va algo que no puede pasar nunca?', 'En un candado que impone el sistema: un permiso deny o un hook.'],
  ],
  masAlla: [
    ['Instrucciones frente a candados', 'La guía distingue lo que es orientación (prompts y CLAUDE.md, que el modelo puede no seguir) de lo que impone el sistema (hooks, permisos, ajustes gestionados). Lo que no puede fallar va siempre en la segunda categoría.'],
    ['Tu registro como experiencia', 'Cada atasco resuelto y anotado es un ejemplo para tus entrevistas: «el agente fallaba por esto; lo diagnostiqué así y lo hice permanente con esto».'],
  ],
  glosario: [
    ['Diagnóstico', 'Identificar la causa de un fallo antes de corregirlo.'],
    ['Candado', 'Control que impone el sistema (hook o permiso), no el modelo.'],
    ['Análisis de causa raíz', 'Buscar la causa de fondo para que el fallo no se repita.'],
    ['Guardarraíl', 'Control del sistema que impide una acción indeseada pase lo que pase.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
