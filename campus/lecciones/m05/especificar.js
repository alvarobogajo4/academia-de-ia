// Lección 05.2 · Especificar antes de construir — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: «algo con IA que detecte los errores del dato maestro» del sistema de RR. HH. (datos ficticios).
// Fuentes verificadas el 2026-11-27: Anthropic · Effective harnesses for long-running agents (dos fallos típicos,
// lista de requisitos en JSON con «passes», JSON frente a Markdown) y Claude Code · Best practices (entrevista, SPEC.md, sesión nueva).
window.LECCIONES_V5['05-02'] = {
  id: '05-02', modulo: '05', orden: 2, formato: 7,
  titulo: 'Especificar antes de construir',
  subtitulo: 'Escribir qué significa «terminado» antes de pedir la primera línea',
  minutos: 28, minPractica: 55, dominios: ['D1', 'D5'],
  aprender: [
    ['Escribir una especificación', 'Una o dos páginas: objetivo, alcance, requisitos, restricciones y decisiones abiertas.'],
    ['Hacer requisitos comprobables', 'Cada requisito con la forma de comprobarlo, para que «terminado» no sea una opinión.'],
    ['Dejar que Claude te entreviste', 'Que te haga las preguntas que tú no habías pensado antes de escribir nada.'],
  ],

  apertura: {
    encargo: [
      'Cada mes, una persona de administración de personal revisa a mano la exportación del <strong>sistema de RR. HH.</strong> buscando errores: fechas de baja anteriores al alta, empleados activos sin área, jornadas que no cuadran. Tarda unas <strong>6 horas</strong>.',
      'Tu responsable te dice: «Hazme algo con IA que detecte los errores del dato maestro». Abres Claude Code y estás a punto de escribir exactamente esa frase.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Si se lo pides así a un agente, ¿qué es lo más probable?',
        o: [
          ['Que no sepa hacerlo porque la tarea es demasiado difícil', false, 'La tarea no es difícil para un agente. El problema es que no sabe cuándo ha terminado.'],
          ['Que haga algo razonable y diga «terminado» sin que tú puedas comprobar si detecta lo que importa', true, 'Sin requisitos comprobables, «terminado» lo decide el agente. Es uno de los dos fallos típicos que describe Anthropic (sesión 1).'],
          ['Que te pida permiso para cada paso', false, 'Puede pasar, pero no resuelve lo de fondo: ninguno de los dos sabe qué significa «detectar los errores».'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Por qué especificar', minutos: 8,
      recuerda: { h: 'terminado',
        p: "Un encargo de una frase para un agente que trabajará solo. Según 01.0, ¿qué debe llevar un encargo cuanto menos vayas a estar en el bucle?",
        r: "Terminado cuando, qué no tocar, plan antes de actuar e informe final. Una especificación es eso mismo, por escrito y comprobable." },
      titulo: 'Los dos fallos de un encargo grande en una frase',
      pregunta: '¿Por qué no basta con explicarlo bien en el mensaje?',
      problema: '«Detecta los errores del dato maestro» parece claro. Pero ¿qué errores?, ¿en qué campos?, ¿y qué hace el sistema con ellos: los corrige o solo los lista?',
      idea: [
        'Anthropic probó a encargar proyectos grandes a agentes en sus experimentos con tareas de larga duración y describió dos fallos que aparecían incluso con los mejores modelos. El primero: el agente <strong>intenta hacerlo todo de golpe</strong> y se queda a medias. El segundo: una sesión posterior ve que hay trabajo hecho y <strong>declara terminado antes de tiempo</strong>.',
        'Su solución fue convertir la petición inicial en una lista completa de requisitos, cada uno con cómo se comprueba. A ese documento se le llama <strong>especificación</strong>: fija qué significa «terminado» en un archivo que sobrevive a cualquier conversación.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las partes de una especificación', items: [
        ['Objetivo y público', 'Para qué y para quién.', 'Lista de incidencias revisable en 30 min, para administración de personal'],
        ['Alcance', 'Qué entra y qué no.', 'Entra: detectar y listar. No entra: corregir en el sistema de RR. HH.'],
        ['Requisitos comprobables', 'Qué debe pasar y cómo se comprueba.', 'Toda baja anterior a su alta aparece en la lista'],
        ['Restricciones y decisiones abiertas', 'Límites y lo que falta decidir.', 'Sin nombres; ¿quién recibe la lista?'],
      ] },
      porDentro: [
        'Un agente decide en cada momento qué hacer a continuación según lo que tiene en su contexto. Si el objetivo está en una frase vaga, cualquier resultado razonable parece cumplirlo, y el agente para. No es pereza: es que no tiene contra qué comparar.',
        'Con la especificación en un archivo, el objetivo completo está siempre a la vista, en todas las sesiones. El agente no tiene que recordar qué querías: lo lee, y puede comprobar requisito a requisito qué falta.',
      ],
      dilo: {
        termino: 'Criterio de aceptación', en: 'acceptance criteria',
        define: 'Condición concreta y verificable que un entregable debe cumplir para darse por aceptado. El conjunto de criterios define qué significa «terminado».',
        equipo: 'Antes de pedir nada grande, escribimos cómo sabremos que está terminado.',
        tecnico: 'Cada requisito de la SPEC lleva su criterio de aceptación y un caso de prueba reproducible.',
        direccion: 'Acordamos por escrito qué se entrega y cómo se comprueba antes de invertir horas: sin sorpresas al final.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Un agente lleva tres sesiones con tu proyecto. En la cuarta lee el código, ve mucho trabajo hecho y dice «el proyecto está completo». ¿Qué fallo es?',
          o: [
            ['Intentar hacerlo todo de golpe', false, 'Ese es el otro fallo: el de la primera sesión que lo intenta todo a la vez.'],
            ['Declarar terminado antes de tiempo', true, 'Ve progreso y concluye que ha acabado, porque no hay una lista contra la que comprobarlo.'],
            ['Un error del modelo que se arregla con uno más potente', false, 'Anthropic lo observó con modelos punteros: es un problema del encargo, no del modelo.'],
          ] },
      ],
      llevate: 'Sin especificación, un agente lo intenta todo a la vez o se da por terminado antes de tiempo. La especificación fija «terminado» por escrito.',
    },
    {
      id: 's2', corto: 'Requisitos', minutos: 10,
      recuerda: { h: 'probar',
        p: "«Que sea fiable» no se puede comprobar. Según 03.3, ¿cómo se comprueba algo que va a usar otra gente?",
        r: "Con casos de respuesta conocida, incluida alguna trampa. Con datos, esos casos se siembran: errores que tú has puesto y que el sistema debe encontrar." },
      titulo: 'De deseo a requisito comprobable',
      pregunta: '¿Cómo escribo un requisito que no sea una opinión?',
      problema: 'Tu primer borrador dice: «Que detecte bien los errores. Que sea fiable. Que no tarde mucho». Son tres deseos razonables, pero nadie puede decir si se cumplen.',
      idea: [
        'Un <strong>requisito comprobable</strong> dice qué debe ocurrir y cómo se verifica, con el resultado esperado. «Que sea fiable» no se puede comprobar; «todo registro con una fecha imposible aparece en la lista» sí.',
        'En datos hay una técnica muy útil: los <strong>casos sembrados</strong>. Preparas una exportación ficticia con errores puestos a propósito (dos fechas imposibles, un registro sin área) y el requisito se comprueba viendo si aparecen todos. Si no puedes decir cómo se comprueba algo, todavía no es un requisito: es un deseo, y va a «decisiones abiertas» hasta que lo sea.',
      ],
      porDentro: [
        'Los casos sembrados son una forma de lo que en calidad del dato se llama <strong>prueba con valores conocidos</strong>: como sabes la respuesta, puedes medir el sistema. Y sirven para siempre: cada vez que cambies algo, vuelves a pasar la misma exportación y ves si sigue encontrando los cinco errores.',
        'La especificación también protege de lo contrario: requisitos que nadie pidió. La sección «no entra» («no corrige datos en el sistema de RR. HH.») evita que un agente bienintencionado amplíe el alcance hacia lo más arriesgado.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Que detecte bien los errores y sea fiable.',
         'R1. Toda baja con fecha anterior a su alta aparece en la lista.\n  Comprobación: exportación ficticia con 2 casos sembrados → los 2 en la lista.\nR2. Todo empleado activo sin área aparece en la lista.\n  Comprobación: 1 caso sembrado → aparece.\nR3. El total de empleados de la lista de control coincide con la exportación.\n  Comprobación: comparar recuentos.',
         'un deseo se ha convertido en tres requisitos, cada uno con su comprobación y su resultado esperado, que cualquiera puede repetir.'],
      ] },
      dilo: {
        termino: 'Caso sembrado', en: 'seeded test case',
        define: 'Error o situación introducidos a propósito en unos datos de prueba para verificar que un sistema lo detecta; como el resultado esperado se conoce, el sistema se puede medir.',
        equipo: 'Para saber si detecta errores, le damos una exportación con errores que ya conocemos y miramos si los encuentra todos.',
        tecnico: 'Validamos cada regla con un conjunto de prueba con anomalías sembradas y recall esperado del 100 %.',
        direccion: 'Antes de usarlo, comprobamos con datos de prueba que encuentra todos los errores conocidos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Frases de tu borrador. ¿Cuáles son requisitos comprobables y cuáles todavía deseos?',
          cajas: ['Requisito comprobable', 'Deseo'],
          items: [
            ['Que sea fácil de revisar.', 1, '¿Fácil para quién y medido cómo?'],
            ['La lista se revisa en 30 minutos o menos con la exportación de prueba de 1.200 filas.', 0, 'Se mide con un cronómetro y un caso concreto.'],
            ['Toda jornada mayor que 100 % aparece en la lista; comprobación: 1 caso sembrado.', 0, 'Dice qué y cómo se comprueba.'],
            ['Que no se equivoque.', 1, 'Sin casos ni umbral, no se puede verificar.'],
            ['La lista no contiene nombres: solo id_empleado; comprobación: buscar columnas de nombre.', 0, 'Restricción con su comprobación.'],
          ] },
      ],
      llevate: 'Si no sabes cómo se comprueba, es un deseo. Requisito = qué debe pasar + cómo se verifica + resultado esperado. Casos sembrados para datos.',
    },
    {
      id: 's3', corto: 'Escribirla', minutos: 10,
      titulo: 'Que Claude te entreviste, y construir en limpio',
      pregunta: '¿Cómo escribo la especificación sin olvidar nada?',
      problema: 'Te sientas a escribir la SPEC.md y te das cuenta de que no sabes cosas: ¿qué hacer con las bajas sin fecha?, ¿quién recibe la lista?, ¿hay que guardar el histórico?',
      idea: [
        'La guía de Claude Code propone invertir el orden: que <strong>Claude te entreviste</strong> con preguntas de opción múltiple, de una en una, hasta poder escribir la especificación, y que la guarde en un archivo como <strong>SPEC.md</strong>. Te hará preguntas que no te habías hecho.',
        'Después, la misma guía recomienda <strong>empezar a construir en una sesión nueva</strong> que lea la especificación: contexto limpio y una definición de terminado por escrito, en lugar de la conversación larga de la entrevista. En proyectos que duran varias sesiones de un agente, Anthropic va un paso más allá: la lista de requisitos lleva un campo de estado y el agente solo puede cambiar ese campo.',
      ],
      porDentro: [
        'En el experimento de Anthropic, cada requisito empieza marcado como «no pasa» en un archivo JSON, y el agente solo puede cambiarlo a «pasa» después de comprobarlo. Las instrucciones dicen con claridad que eliminar o editar requisitos es inaceptable: así no puede rebajar el listón para terminar antes.',
        '¿Por qué JSON y no un documento de texto? Porque observaron que el modelo reescribe o sobrescribe de forma indebida un archivo JSON con menos frecuencia que uno Markdown. Un formato estructurado se trata como datos, no como prosa que se puede mejorar.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'De «que detecte los errores del dato maestro» a una especificación de una página',
        situacion: 'Has hecho la entrevista con Claude. Ahora escribes la SPEC.md tomando cuatro decisiones.',
        decisiones: [
          ['¿Para qué y para quién?', 'Para el equipo de administración de personal, que hoy tarda unas 6 horas al mes. Objetivo: una lista de incidencias revisable en 30 minutos.'],
          ['¿Qué NO entra?', 'Corregir datos en el sistema de RR. HH.: el sistema solo detecta y lista; corrige una persona en el sistema oficial. Es la frase que más discusiones ahorra.'],
          ['¿Cómo convierto «que detecte errores» en requisitos?', 'Una regla por tipo de error y, para cada una, cómo se comprueba: una exportación ficticia con cinco errores sembrados que deben aparecer todos.'],
          ['¿Hace falta IA?', 'Para las reglas fijas (fechas, campos vacíos), no: son fórmulas. La IA solo redacta el resumen para el responsable. Lo dejo escrito como restricción.'],
        ],
        resultado: { donde: 'agente', nombre: 'SPEC.md · revisión mensual del dato maestro (extracto)',
          texto: '# Revisión mensual del dato maestro\n\n## Objetivo\nLista de incidencias de la exportación mensual, revisable en 30 min (hoy: 6 h a mano).\n\n## Alcance\n- Entra: detectar y listar incidencias; resumen para el responsable.\n- No entra: corregir datos en el sistema de RR. HH. (lo hace una persona).\n\n## Requisitos\n- R1. Toda baja con fecha anterior a su alta aparece en la lista.\n  Comprobación: exportación ficticia con 2 casos sembrados → los 2 en la lista.\n- R2. Todo empleado activo sin área aparece en la lista.\n  Comprobación: 1 caso sembrado → aparece.\n- R3. El total de empleados de la lista de control coincide con la exportación.\n  Comprobación: comparar recuentos.\n\n## Restricciones\n- Reglas con fórmulas, sin IA; la IA solo redacta el resumen.\n- Datos ficticios para construir; solo id_empleado, sin nombres.\n\n## Decisiones abiertas\n- ¿Quién recibe la lista y en qué día del mes?' },
        clave: 'cada requisito dice cómo se comprueba, y el «no entra» deja claro que el sistema avisa pero no toca el dato oficial.',
      },
      dilo: {
        termino: 'Especificación', en: 'spec',
        define: 'Documento breve que fija objetivo, alcance, requisitos con su criterio de aceptación, restricciones y decisiones abiertas de un proyecto; es la referencia contra la que se comprueba el trabajo.',
        equipo: 'Primero la SPEC, de una o dos páginas; después se construye, y en otra sesión.',
        tecnico: 'La SPEC es la fuente de verdad del alcance; el agente trabaja contra una lista de requisitos con estado que solo puede marcar, no editar.',
        direccion: 'Tenemos por escrito qué se entrega, qué no y cómo se comprobará. Si cambia el alcance, se cambia primero ese documento.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo pasas de «hazme algo que detecte errores» a construir.',
          pasos: [
            ['Pedir a Claude que te entreviste, sin construir', 'salen las preguntas que no te habías hecho.'],
            ['Escribir la SPEC.md con alcance y requisitos comprobables', 'el «no entra» incluido.'],
            ['Preparar la exportación ficticia con casos sembrados', 'para poder comprobar cada requisito.'],
            ['Abrir una sesión nueva que lea la SPEC y construya', 'contexto limpio, terminado por escrito.'],
          ] },
      ],
      llevate: 'Entrevista primero, SPEC.md después y construcción en sesión nueva. Para agentes largos, requisitos con estado que solo se marcan.',
    },
  ],

  taller: {
    intro: 'Primero, una especificación de deseos para convertir en requisitos. Después, la tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte este borrador en una especificación comprobable para el aviso de documentación pendiente del onboarding.',
        original: 'Queremos un sistema que avise de la documentación pendiente de los nuevos empleados. Tiene que ser rápido, fiable y fácil. Que mande avisos a quien toque. Que se integre con todo.',
        modelo: '## Objetivo\nQue ningún nuevo empleado empiece sin su documentación: hoy se detecta el 30 % de los casos tarde.\n## Alcance\n- Entra: detectar documentos pendientes a 5 días del alta y listar a quién avisar.\n- No entra: enviar correos automáticos (fase 2) ni modificar el sistema de RR. HH.\n## Requisitos\n- R1. Toda alta con algún documento obligatorio pendiente a 5 días aparece en la lista.\n  Comprobación: exportación ficticia con 3 casos sembrados → los 3.\n- R2. Cada caso indica el responsable de su centro.\n  Comprobación: los 3 casos con responsable correcto.\n## Restricciones\n- Solo id_empleado; datos ficticios para construir.\n## Decisiones abiertas\n- ¿Qué documentos son obligatorios en cada país?',
        mira: [
          '«Rápido, fiable y fácil» desaparecen: se convierten en requisitos con comprobación o salen.',
          '«Que se integre con todo» se concreta en alcance: qué entra y qué no.',
          'El envío automático queda fuera por ahora: es lo más arriesgado.',
          'Lo que no se sabe va a decisiones abiertas, no se inventa.',
        ] },
    ],
  },

  practica: [
    ['Especifica un proyecto tuyo', 'Por ejemplo, el aviso de documentación pendiente en el onboarding. Escribe objetivo, alcance y cinco requisitos con su comprobación.', 15],
    ['Que Claude te entreviste', 'Usa la plantilla de entrevista sobre ese mismo proyecto. Anota qué preguntas no te habías hecho.', 10],
    ['De deseo a requisito', 'Toma cinco frases tipo «que sea fácil de usar» y conviértelas en requisitos comprobables.', 5],
  ],
  entregable: {
    titulo: 'La SPEC.md de un proyecto tuyo',
    enunciado: 'Escribe la especificación de una o dos páginas de una automatización que podrías hacer en tu trabajo (por ejemplo, la revisión del dato maestro, el aviso de documentación pendiente en el onboarding o los certificados que piden los empleados). Primero deja que Claude te entreviste; después escríbela tú. Datos ficticios.',
    entrega: [
      'SPEC.md con objetivo, público, alcance (entra / no entra), requisitos, restricciones y decisiones abiertas.',
      'Al menos cinco requisitos, cada uno con su comprobación y el resultado esperado.',
      'Una línea al final: qué preguntas de la entrevista no te habías hecho.',
    ],
    rubrica: [
      ['Objetivo y público', 'Vago («mejorar el proceso»).', 'Dice para quién y qué problema resuelve.', 'Con la cifra de partida y la meta («de 6 h a 30 min»).'],
      ['Alcance', 'Solo lo que entra.', 'Entra y no entra.', 'Y el «no entra» evita el riesgo principal (por ejemplo, tocar el dato oficial).'],
      ['Requisitos comprobables', 'Deseos («que sea fiable»).', 'Cada requisito con su comprobación.', 'Con casos sembrados o cifras de control que cualquiera puede repetir.'],
      ['Restricciones y datos', 'No dice qué datos usa.', 'Datos ficticios o mínimos y tecnología permitida.', 'Y dónde va la IA y dónde no, con su porqué.'],
      ['Decisiones abiertas', 'No hay: parece que todo está decidido.', 'Lista lo que falta decidir.', 'Y quién lo decide y para cuándo.'],
    ],
    revisar: 'Actúa como jefe de proyecto exigente. Evalúa mi especificación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<especificacion>\n[pega aquí tu SPEC.md]\n</especificacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués, señala los dos requisitos más difíciles de comprobar y cómo los reescribirías.',
  },

  errores: [
    ['Una especificación de 20 páginas que nadie relee.', 'Una o dos páginas, con requisitos comprobables.'],
    ['Requisitos vagos: «rápida», «fiable», «segura».', 'Qué debe pasar, cómo se comprueba y qué resultado se espera.'],
    ['Olvidar lo que no entra.', 'Sección de alcance con «no entra».'],
    ['Dejar que el agente edite o borre requisitos.', 'Solo puede cambiar su estado (pasa / no pasa).'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Un encargo durará varias sesiones",
        "frase": "Escríbelo en un SPEC.md de una o dos páginas.",
        "evita": "Que el agente lo intente todo a la vez o termine antes de tiempo."
      },
      {
        "cuando": "Escribes un requisito",
        "frase": "Qué debe pasar + cómo se comprueba + resultado esperado.",
        "evita": "Deseos como «rápido» o «fiable»."
      },
      {
        "cuando": "Aún no sabes todo lo que quieres",
        "frase": "«Hazme preguntas, una a una, antes de escribir nada.»",
        "evita": "Una especificación con huecos."
      },
      {
        "cuando": "Delimitas el trabajo",
        "frase": "Una sección «No entra».",
        "evita": "Que crezca sin control."
      },
      {
        "cuando": "Un agente trabajará sin ti",
        "frase": "Lista de requisitos con estado (pasa: sí / no) que solo puede marcar.",
        "evita": "Que edite o borre requisitos."
      }
    ],
    "ejemplos": [
      [
        "Que el informe sea fiable.",
        "Todo registro con una fecha imposible aparece en la lista. Se comprueba con un archivo de prueba con dos errores puestos a propósito: deben salir los dos.",
        "de deseo a requisito comprobable, con casos sembrados."
      ],
      [
        "(En la misma conversación en la que lo pensaste) Ahora constrúyelo.",
        "Entrevista primero, SPEC.md después y la construcción en una sesión nueva que lee el SPEC.md.",
        "construir con el contexto limpio y lo acordado por escrito."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "«La aplicación debe ser rápida.» ¿Qué es?",
        "o": [
          [
            "Un requisito",
            false,
            "No dice cómo se comprueba."
          ],
          [
            "Un deseo: falta cómo se comprueba y qué resultado se espera",
            true,
            "Hasta que lo tenga, va a «decisiones abiertas»."
          ],
          [
            "Una restricción",
            false,
            "Tampoco sería comprobable."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "La tarea cabe en una sola sesión. ¿Necesitas SPEC.md?",
        "o": [
          [
            "Sí, siempre",
            false,
            "Sería trabajo de más."
          ],
          [
            "No: basta una petición con criterio de terminado",
            true,
            "El SPEC.md es para encargos de varias sesiones o personas."
          ],
          [
            "Solo si es para dirección",
            false,
            "Lo decide el tamaño, no el destinatario."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del SPEC.md no se puede comprobar. ¿Cuál?",
        "lineas": [
          "Toda fila sin área aparece en la lista de errores.",
          "El informe se genera con un solo comando.",
          "El resultado debe ser de calidad.",
          "No entra: corregir los datos en el sistema de origen."
        ],
        "fallo": 2,
        "porque": "«De calidad» no dice qué debe pasar ni cómo se comprueba.",
        "arreglo": "«Los totales por área coinciden con los del archivo de origen.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Especificar antes de construir",
    "puntos": [
      "Requisito = qué debe pasar + cómo se comprueba + resultado esperado; si no, es un deseo.",
      "SPEC.md de una o dos páginas, con «no entra» y decisiones abiertas.",
      "Entrevista primero, SPEC.md después, construcción en una sesión nueva."
    ],
    "plantilla": "Especificación de una página (SPEC.md)"
  },
  esencial: {
    resumen: [
      'Proyecto grande sin especificación: o lo intenta todo a la vez o se da por terminado antes de tiempo.',
      'Especificación de una o dos páginas: objetivo, alcance, requisitos comprobables, restricciones y decisiones abiertas.',
      'Requisito = qué debe pasar + cómo se comprueba + resultado esperado; en datos, con casos sembrados.',
      'Que Claude te entreviste, guarda la SPEC.md y construye en una sesión nueva. Para agentes: requisitos con estado que solo se marcan.',
    ],
    tabla: { titulo: '¿Cuánta especificación necesito?', cab: ['Si…', 'Entonces'], filas: [
      ['La tarea cabe en una sesión', 'Basta una petición con criterio de terminado (02.3).'],
      ['Durará varias sesiones o participan varias personas', 'SPEC.md en el proyecto.'],
      ['Un agente trabajará sin ti', 'Lista de requisitos con estado «pasa: sí/no» que solo puede marcar.'],
      ['No sabes todo lo que quieres', 'Que Claude te entreviste antes de escribir nada.'],
      ['Un requisito no tiene comprobación', 'Reescríbelo o pásalo a «decisiones abiertas».'],
      ['Cambia el alcance a mitad', 'Actualiza primero la especificación y después el trabajo.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Especificación de una página (SPEC.md)', uso: 'Para cualquier proyecto de varias sesiones.',
        texto: '# [Nombre del proyecto]\n\n## Objetivo\n[para qué es y qué problema resuelve]\n\n## Público\n[quién lo usará y en qué situación]\n\n## Alcance\n- Entra: [...]\n- No entra: [...]\n\n## Requisitos\n- R1. [qué debe ocurrir]\n  Comprobación: [cómo se verifica y qué resultado se espera]\n- R2. [...]\n  Comprobación: [...]\n\n## Restricciones\n- [tecnología, datos, legal, plazos]\n\n## Decisiones abiertas\n- [lo que falta decidir y quién lo decide]' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Que Claude te entreviste', uso: 'Antes de escribir la especificación.',
        texto: 'Quiero construir [proyecto] para [público].\nAntes de construir nada, entrevístame con preguntas de opción múltiple, de una en una, sobre: objetivo, público, alcance (qué entra y qué no), datos, restricciones y cómo sabremos que está terminado.\nCuando tengas suficiente, escribe la especificación en SPEC.md con requisitos comprobables. No empieces a construir.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de requisitos para agentes (JSON)', uso: 'Proyectos largos con agentes: el estado de cada requisito, en un archivo.',
        texto: '[\n  {\n    "id": "R1",\n    "categoria": "[acceso / datos / interfaz…]",\n    "descripcion": "[qué debe ocurrir, visto por el usuario]",\n    "comprobacion": ["[paso 1]", "[paso 2]", "[resultado esperado]"],\n    "pasa": false\n  }\n]\n\nRegla para el agente: solo puedes cambiar "pasa", y solo después de comprobarlo. Eliminar o editar requisitos es inaceptable.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los dos fallos típicos de un agente en un proyecto grande sin especificación?', 'Intentar hacerlo todo a la vez y declarar terminado antes de tiempo.'],
    ['¿Qué convierte un deseo en requisito?', 'Una comprobación concreta: cómo se verifica y qué resultado se espera.'],
    ['¿Qué es un caso sembrado?', 'Un error puesto a propósito en datos de prueba para comprobar que el sistema lo detecta.'],
    ['¿Por qué empezar a construir en una sesión nueva tras escribir la especificación?', 'Para trabajar con contexto limpio y con la definición de terminado por escrito, no dispersa en la conversación de la entrevista.'],
  ],
  masAlla: [
    ['Revisar contra la especificación', 'Una segunda sesión puede revisar el trabajo de la primera requisito a requisito. Pídele que compruebe los requisitos y sus casos límite, no que «busque problemas»: si se lo pides así, siempre encontrará alguno, aunque sea de estilo.'],
    ['La especificación también es para personas', 'Es el documento que enseñas a tu responsable o a un cliente para acordar qué se entrega. En el módulo 08 la usarás como base del caso de negocio.'],
    ['Cuándo no merece la pena', 'Una tarea de una tarde no necesita SPEC.md: basta una petición por secciones con su criterio de terminado (lección 02.3). La especificación paga su coste cuando hay varias sesiones, varias personas o un agente que trabaja sin ti.'],
  ],
  glosario: [
    ['Especificación (spec)', 'Documento corto que fija objetivo, alcance, requisitos comprobables, restricciones y decisiones abiertas.'],
    ['Requisito comprobable', 'Algo que el sistema debe hacer, junto con la forma de verificarlo y el resultado esperado.'],
    ['Criterio de aceptación', 'Condición verificable que un entregable debe cumplir para darse por aceptado.'],
    ['Caso sembrado', 'Error introducido a propósito en datos de prueba para verificar que se detecta.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
