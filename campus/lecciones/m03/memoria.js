// Lección 03.2 · La memoria — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: Claude sigue usando una definición de absentismo que el comité cambió hace tres meses.
// Fuente: Claude Help Center · Use Claude's chat search and memory (verificada el 2026-11-25): memoria y búsqueda en chats,
// memoria por proyecto, gestionar/pausar/restablecer, incógnito, control de la organización y temas que no se guardan.
// Memoria automática de Claude Code: /memory, ajuste autoMemoryEnabled y variable CLAUDE_CODE_DISABLE_AUTO_MEMORY.
window.LECCIONES_V5['03-02'] = {
  id: '03-02', modulo: '03', orden: 2, formato: 7,
  titulo: 'La memoria',
  subtitulo: 'Qué recuerda Claude entre conversaciones, cómo controlarlo y cuándo trabajar sin memoria',
  minutos: 24, minPractica: 15, dominios: ['D5'],
  aprender: [
    ['Distinguir memoria y búsqueda en chats', 'Lo que Claude guarda como temas y lo que busca en conversaciones anteriores.'],
    ['Controlar la memoria', 'Ver, editar, borrar, pausar, separar por proyecto y usar el incógnito.'],
    ['Decidir qué no confiar a la memoria', 'Las reglas que deben cumplirse van por escrito, en instrucciones.'],
  ],

  apertura: {
    encargo: [
      'Hace tres meses el comité cambió la definición de absentismo: ya no cuentan los permisos retribuidos. Lo actualizaste en tu Excel, pero Claude <strong>sigue calculando con la definición antigua</strong> en conversaciones nuevas, aunque nunca se la has vuelto a dar.',
      'Y otra cosa te inquieta: la semana pasada consultaste a Claude sobre la situación personal de un compañero (sin nombres) y desde entonces aparecen referencias a ese tema en respuestas que no tienen nada que ver.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿De dónde sale la definición antigua?',
        o: [
          ['Del entrenamiento del modelo', false, 'El entrenamiento no conoce la definición de tu comité: alguien se la dio en una conversación.'],
          ['De la memoria: Claude la guardó cuando se la diste y la sigue usando', true, 'La memoria guarda información de vuestras conversaciones para usarla después. Si no la revisas, lo antiguo sigue ahí. Es la sesión 1.'],
          ['Es una alucinación', false, 'Es demasiado precisa y coincide con la que usabais: es un recuerdo, no una invención.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué recuerda', minutos: 8,
      titulo: 'Memoria y búsqueda en chats',
      pregunta: '¿Cómo recuerda Claude entre conversaciones?',
      problema: 'Cada conversación empieza de cero para el modelo (lección 01.0). Y sin embargo Claude «sabe» la definición antigua. Algo le está llevando información de una conversación a otra.',
      idea: [
        'Claude puede recordar entre conversaciones de dos formas. La <strong>memoria</strong> guarda información como temas mientras habláis (o cuando le dices «recuerda esto») y la usa en conversaciones futuras sin que se la pidas. La <strong>búsqueda en chats</strong> (planes de pago) le permite buscar en conversaciones anteriores cuando se lo pides: aparece como una herramienta que ves usar.',
        'Además, <strong>cada proyecto tiene su propia memoria</strong>, y puedes separarla por completo de la de tu cuenta. Es útil para que lo que hablas en un proyecto sensible no influya en el resto, ni al revés.',
      ],
      porDentro: [
        'Técnicamente, la memoria no cambia el modelo: es información guardada aparte que se añade al contexto de las conversaciones nuevas. Por eso tiene el mismo comportamiento que cualquier otra instrucción: si está desactualizada, Claude la aplica igual, con total seguridad.',
        'La diferencia con la búsqueda en chats es quién decide. La memoria se aplica sola; la búsqueda la activas tú cuando dices «¿qué decidimos la semana pasada sobre…?». La primera es cómoda; la segunda, más controlable.',
      ],
      dilo: {
        termino: 'Memoria persistente', en: 'persistent memory',
        define: 'Información que el sistema guarda de conversaciones anteriores y añade al contexto de las nuevas, sin modificar el modelo, para personalizar las respuestas.',
        equipo: 'Claude puede recordar cosas de otras conversaciones; conviene revisar qué recuerda, porque lo antiguo también se aplica.',
        tecnico: 'La memoria es estado persistente externo al modelo que se inyecta en el contexto; se gestiona por cuenta y por proyecto, y requiere revisión porque no caduca sola.',
        direccion: 'La IA puede aprender nuestras preferencias, pero esa memoria se revisa y se gobierna como cualquier dato de la empresa.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Quieres recuperar qué decidisteis en una conversación de hace un mes sobre el informe de plantilla. ¿Qué usas?',
          o: [
            ['La memoria: ya lo sabrá', false, 'La memoria guarda temas generales, no el detalle de cada conversación.'],
            ['La búsqueda en chats: «¿qué decidimos sobre el informe de plantilla?»', true, 'Busca en conversaciones anteriores cuando se lo pides, y ves qué ha encontrado.'],
            ['Pegar de nuevo toda la conversación antigua', false, 'Ocupa mucho contexto; la búsqueda en chats lo hace por ti.'],
          ] },
      ],
      llevate: 'La memoria guarda temas y los aplica sola; la búsqueda en chats busca en conversaciones anteriores cuando se lo pides.',
    },
    {
      id: 's2', corto: 'Controlarla', minutos: 8,
      recuerda: { h: 'datos',
        p: "Una consulta sobre una persona concreta ha quedado guardada. ¿Qué regla de 02.6 sobre datos de personas lo habría evitado?",
        r: "Solo los datos que la pregunta necesita, y nada de personas concretas si no hace falta. Para lo delicado, además, una conversación que no deje rastro: esta sesión te enseña cuál." },
      titulo: 'Ver, corregir, pausar y apagar',
      pregunta: '¿Cómo mantengo la memoria bajo control?',
      problema: 'La definición antigua sigue ahí, y la consulta sobre el compañero también. Necesitas corregir la primera y no volver a dejar rastro de la segunda.',
      idea: [
        'La memoria se controla desde <strong>Ajustes › Tu Claude</strong>: allí puedes ver los temas guardados, editarlos o borrarlos. También puedes pedirlo en la conversación («olvida la definición antigua de absentismo; recuerda la nueva: …»), <strong>pausarla</strong> sin borrarla o <strong>restablecerla</strong>, que la borra por completo.',
        'Para lo que no debe quedar existe el <strong>chat de incógnito</strong>: la conversación no se guarda en el historial ni en la memoria. Consultas delicadas sobre personas o situaciones personales, siempre en incógnito.',
      ],
      visual: { tipo: 'tabla', titulo: 'Controles de memoria', ancho: 600, cab: ['Control', 'Qué hace'], filas: [
        ['Gestionar (Ajustes › Tu Claude)', 'Ver, editar o borrar los temas guardados'],
        ['«Recuerda esto» / «olvida esto»', 'Pedirlo en la propia conversación'],
        ['Pausar o restablecer', 'Dejar de usarla sin borrar, o borrarla del todo'],
        ['Incógnito', 'Conversación que no se guarda ni se recuerda'],
      ] },
      porDentro: [
        'Según el centro de ayuda, por defecto no se guardan temas sensibles (salud, política, religión…) salvo que lo permitas, y algunos datos no se guardan nunca, como los números de documentos oficiales o de cuentas financieras. Es una red de seguridad, no un permiso: la responsabilidad de no dejar datos de personas sigue siendo tuya.',
        'En cuentas de empresa, la organización también controla la memoria: los propietarios pueden activarla o desactivarla para todos. Pregunta la política de tu empresa antes de contar con ella.',
      ],
      dilo: {
        termino: 'Retención de datos', en: 'data retention',
        define: 'Qué información se conserva, dónde, durante cuánto tiempo y quién puede verla o borrarla. En la IA incluye el historial de conversaciones y la memoria.',
        equipo: 'Lo delicado, en incógnito: no queda en el historial ni en la memoria.',
        tecnico: 'Gestionamos la retención por capas: memoria revisable y separada por proyecto, incógnito para consultas sensibles y la política de la organización por encima.',
        direccion: 'Controlamos qué recuerda la IA y dónde: las consultas sobre personas no quedan almacenadas.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro situaciones. ¿Qué control usas en cada una?',
          cajas: ['Gestionar o «olvida esto»', 'Incógnito', 'Memoria del proyecto separada', 'Pausar'],
          items: [
            ['Claude recuerda la definición antigua de absentismo.', 0, 'Corregir el tema guardado.'],
            ['Vas a consultar cómo plantear una conversación sobre la salud de un empleado.', 1, 'Delicado: que no quede rastro.'],
            ['Abres un proyecto para la investigación de una denuncia interna.', 2, 'Que no se mezcle con el resto de tu cuenta.'],
            ['Durante dos semanas vas a hacer pruebas que no quieres que Claude aprenda.', 3, 'Deja de usarla y de añadir sin borrar lo que hay.'],
          ] },
      ],
      llevate: 'Revisa en Ajustes lo que recuerda, corrige lo antiguo y usa el incógnito para todo lo delicado.',
    },
    {
      id: 's3', corto: 'Memoria o instrucciones', minutos: 8,
      recuerda: { h: 'sitio',
        p: "Una regla que debe cumplirse siempre vive solo en la memoria. Según 03.1, ¿dónde debería estar, y en cuántos sitios?",
        r: "Por escrito, en el sitio más estrecho que no te obligue a repetirla (instrucciones del proyecto, skill o CLAUDE.md), y en uno solo. La memoria no la controlas igual." },
      titulo: 'Lo que debe cumplirse, por escrito',
      pregunta: '¿Dejo las reglas importantes en manos de la memoria?',
      problema: 'Has corregido la definición en la memoria. Pero ¿y si mañana se actualiza mal, o un compañero usa el mismo proyecto sin tu memoria? Una regla del comité no puede depender de lo que Claude recuerde.',
      idea: [
        'La memoria es cómoda para <strong>preferencias</strong> que Claude va aprendiendo: cómo te gusta el formato, con qué herramientas trabajas. Pero no es el sitio para <strong>reglas que deben cumplirse</strong>: no sabes con exactitud cuándo se aplica, no la comparte tu equipo y puede quedarse desactualizada sin que lo notes.',
        'Las reglas van <strong>por escrito</strong>: en las instrucciones del proyecto, en una skill o, en Claude Code, en CLAUDE.md. Así son visibles, se revisan y valen igual para todos los que usan el proyecto.',
      ],
      porDentro: [
        'Es la diferencia entre <strong>configuración explícita</strong> e <strong>implícita</strong>. Las instrucciones son explícitas: tú las escribes, las ves y sabes que se aplican dentro de su alcance. La memoria es implícita: el sistema decide qué guardar y cuándo usarlo. Para lo crítico, siempre lo explícito.',
        'Claude Code tiene también una memoria automática: puede guardar por su cuenta lo que aprende de un proyecto (preferencias, decisiones, rutas) en archivos que vuelve a leer en las sesiones siguientes. Revísalos como revisarías tu CLAUDE.md. Se gestiona y se desactiva desde /memory, con el ajuste autoMemoryEnabled o con la variable CLAUDE_CODE_DISABLE_AUTO_MEMORY.',
      ],
      dilo: {
        termino: 'Configuración explícita', en: 'explicit configuration',
        define: 'Reglas escritas y visibles en un sitio con alcance conocido (instrucciones, skills, CLAUDE.md), frente al estado implícito que el sistema infiere y guarda por su cuenta, como la memoria.',
        equipo: 'Las reglas del comité, por escrito en el proyecto; la memoria, para preferencias.',
        tecnico: 'Las restricciones de negocio van en configuración explícita y versionada; la memoria implícita solo personaliza y se revisa periódicamente.',
        direccion: 'Las reglas que aplica la IA están escritas y se pueden auditar; no dependen de lo que «recuerde».',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Dónde debe quedar la nueva definición de absentismo del comité?',
          o: [
            ['En la memoria, pidiéndole que la recuerde', false, 'Es implícita: no la ve tu equipo y puede quedarse desactualizada sin que lo notes.'],
            ['En las instrucciones del proyecto de People Analytics', true, 'Explícita, visible, con el alcance justo y compartida por todo el que use el proyecto.'],
            ['En cada mensaje, para asegurarte', false, 'Funciona, pero te obliga a repetirla siempre y es fácil olvidarla.'],
          ] },
      ],
      llevate: 'La memoria, para preferencias; las reglas que deben cumplirse, por escrito en instrucciones, skills o CLAUDE.md.',
    },
  ],

  taller: {
    intro: 'Primero, una revisión de memoria. Después, la tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Escribe la petición para revisar y corregir lo que Claude recuerda de ti.',
        original: '¿Te acuerdas de lo del absentismo?',
        modelo: '¿Qué recuerdas de mí y de mi trabajo? Enuméralo en una lista.\nDespués:\n- Olvida la definición de absentismo que incluía los permisos retribuidos.\n- No guardes nada sobre la consulta de la semana pasada acerca de un compañero.\nLa definición vigente la tendrás en las instrucciones del proyecto de People Analytics.',
        mira: [
          'Pide ver lo que recuerda antes de cambiar nada.',
          'Dice qué olvidar con precisión.',
          'Elimina lo delicado.',
          'Lleva la regla crítica a las instrucciones, no a la memoria.',
        ] },
    ],
  },

  practica: [
    ['Audita tu memoria', 'Abre Gestionar y clasifica los temas en «correcto», «corregir» y «borrar».', 10],
    ['Prueba el incógnito', 'Haz una consulta en incógnito y comprueba que no aparece en el historial.', 5],
  ],
  entregable: {
    titulo: 'Tu política personal de memoria',
    enunciado: 'Revisa lo que Claude recuerda de ti y escribe tu política personal de memoria: qué dejas que aprenda, qué va por escrito, qué haces en incógnito y cada cuánto lo revisas. Compruébala con la política de tu empresa.',
    entrega: [
      'La auditoría de tu memoria: temas correctos, a corregir y a borrar.',
      'Tu política: memoria para…, instrucciones para…, incógnito para…',
      'Qué permite la política de memoria de tu empresa (o a quién preguntarlo).',
    ],
    rubrica: [
      ['Auditoría', 'No revisa la memoria.', 'Clasifica los temas y corrige lo antiguo.', 'Y detecta reglas críticas que estaban solo en la memoria.'],
      ['Política', 'No distingue memoria de instrucciones.', 'Preferencias en memoria, reglas por escrito, lo delicado en incógnito.', 'Y separa la memoria de los proyectos sensibles.'],
      ['Empresa', 'Ignora la política de la organización.', 'Comprueba qué permite su empresa.', 'Y fija una revisión periódica.'],
    ],
    revisar: 'Actúa como responsable de protección de datos. Evalúa mi política personal de memoria con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<politica>\n[pega aquí tu auditoría, tu política y lo que permite tu empresa]\n</politica>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué tipo de consulta debería hacer siempre en incógnito y no he previsto.',
  },

  errores: [
    ['No revisar nunca la memoria.', 'Revisión mensual en Ajustes.'],
    ['Reglas críticas solo en la memoria.', 'Por escrito en instrucciones, skills o CLAUDE.md.'],
    ['Temas delicados en chats normales.', 'Incógnito.'],
    ['Mezclar memoria de proyectos distintos.', 'Separar la memoria de los proyectos sensibles.'],
  ],
  esencial: {
    resumen: [
      'Memoria: temas guardados que se aplican solos. Búsqueda en chats: buscar en conversaciones anteriores cuando lo pides.',
      'Se ve y se edita en Ajustes; se puede pausar o restablecer; cada proyecto puede tener la suya.',
      'Incógnito para lo delicado: no se guarda en historial ni en memoria.',
      'Las reglas que deben cumplirse, por escrito: la memoria es para preferencias.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Es una preferencia estable', 'Memoria o instrucciones del perfil.'],
      ['Es una regla de un tema', 'Instrucciones del proyecto (más fiable que la memoria).'],
      ['No quieres que influya después', 'Incógnito o chat sin memoria.'],
      ['El proyecto es sensible', 'Memoria del proyecto separada de la cuenta.'],
      ['Necesitas algo de una conversación antigua', 'Búsqueda en chats.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Revisar lo que recuerda', uso: 'Revisión mensual.',
        texto: '¿Qué recuerdas de mí y de mi trabajo? Enuméralo en una lista.\nDespués: olvida [lo que ya no es cierto] y recuerda [la versión correcta].' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Enseñar algo a la memoria', uso: 'Cuando quieres que lo tenga en cuenta siempre.',
        texto: 'Recuerda esto para futuras conversaciones: [dato estable sobre tu trabajo o tus preferencias].\nNo guardes datos de personas concretas.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre memoria y búsqueda en chats?', 'La memoria guarda temas que se aplican solos en conversaciones futuras; la búsqueda consulta conversaciones anteriores cuando se pide.'],
    ['¿Qué es un chat de incógnito?', 'Una conversación que no se guarda en el historial ni en la memoria.'],
    ['¿Dónde pondrías una regla que debe cumplirse siempre en un tema?', 'En las instrucciones del proyecto, no solo en la memoria.'],
    ['¿Quién más controla la memoria en una cuenta de empresa?', 'La organización: sus propietarios pueden activarla o desactivarla para todos.'],
  ],
  masAlla: [
    ['Memoria al trabajar con archivos', 'Claude usa lo que recuerda de tus conversaciones en las tareas que hace; la memoria de las tareas que se ejecutaron solo en tu ordenador se queda en esas tareas. Para una tarea sin memoria, desactívala en el menú «+» antes del primer mensaje.'],
    ['La memoria no caduca sola', 'Un dato que fue cierto hace seis meses se sigue aplicando hoy si nadie lo corrige. Revisarla es parte del mantenimiento, como revisar las fórmulas de un cuadro de mando.'],
    ['Memoria y confianza del equipo', 'Si compartes proyectos, explica a tu equipo qué se recuerda y qué no. La confianza en la herramienta depende de saber qué guarda.'],
  ],
  glosario: [
    ['Memoria', 'Información que Claude guarda de vuestras conversaciones para usarla después.'],
    ['Búsqueda en chats', 'Herramienta para buscar en conversaciones anteriores cuando se pide.'],
    ['Incógnito', 'Modo de conversación que no queda en el historial ni en la memoria.'],
    ['Retención de datos', 'Qué información se conserva, dónde, cuánto tiempo y quién la controla.'],
    ['Configuración explícita', 'Reglas escritas y visibles, frente a lo que el sistema infiere y guarda por su cuenta.'],
  ],
  fuentes: [
    ['Claude Help Center · Use Claude’s chat search and memory', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'],
  ],
};
