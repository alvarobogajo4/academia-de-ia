// Lección 09.3 · Un proceso de extremo a extremo — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: construir el flujo de los certificados de empresa en un entorno de prueba (datos ficticios).
// Fuentes verificadas el 2026-11-29: Microsoft Learn · Approvals connector (acciones «Create an approval», «Start and wait for
// an approval», «Wait for an approval» y «Start and wait for an approval of text»; algunas variantes antiguas, obsoletas),
// Overview of cloud flows y Prompts overview.
window.LECCIONES_V5['09-03'] = {
  id: '09-03', modulo: '09', orden: 3, formato: 7,
  titulo: 'Un proceso de extremo a extremo',
  subtitulo: 'De la solicitud que llega al documento enviado: flujo, IA, comprobaciones, aprobación humana y registro',
  minutos: 26, minPractica: 45, dominios: ['D1', 'D5'],
  aprender: [
    ['Diseñar la cadena completa', 'Disparador, IA, comprobación, aprobación, acción y registro.'],
    ['Poner la aprobación humana', 'Con el conector de aprobaciones: el flujo espera a que una persona decida.'],
    ['Hacerlo robusto', 'Comprobar la salida de la IA, gestionar errores y registrar cada caso.'],
  ],

  apertura: {
    encargo: [
      'Ya tienes el diseño de los <strong>certificados de empresa</strong> (lección 09.2). Toca construirlo en un entorno de prueba, con solicitudes ficticias. Tu responsable te dice: «Que sea totalmente automático, que no tenga que tocarlo nadie».',
      'En la primera prueba, una solicitud dice solo «necesito un papel para el banco» y otra trae un código de empleado que no existe.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué significa «totalmente automático» en este proceso?',
        o: [
          ['Que el flujo envíe los certificados sin que nadie los vea', false, 'Un certificado es un documento oficial: un error llega a un banco o a una administración con tu firma.'],
          ['Que nadie haga a mano lo repetitivo y una persona solo intervenga donde aporta criterio', true, 'Automatizar no es quitar a las personas: es quitarles lo repetitivo. Sesión 1.'],
          ['Que la IA decida qué hacer con los casos raros', false, 'Los casos raros son justo los que necesitan a una persona.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La cadena', minutos: 9,
      titulo: 'Seis eslabones',
      pregunta: '¿De qué piezas está hecho un proceso automatizado con IA?',
      problema: 'Tienes un prompt que lee bien las solicitudes. Pero un prompt no es un proceso: falta qué lo inicia, qué pasa con lo raro y quién da el visto bueno.',
      idea: [
        'Un proceso automatizado en RR. HH. tiene seis eslabones: <strong>disparador</strong> (llega un correo, un formulario, una fecha), <strong>IA</strong> (entiende y prepara), <strong>comprobación</strong> (el flujo valida lo que devolvió la IA), <strong>aprobación</strong> (una persona revisa), <strong>acción</strong> (enviar, registrar, avisar) y <strong>registro</strong> (qué pasó en cada caso).',
        '«Totalmente automatizado» no significa sin personas: significa que <strong>nadie hace a mano lo repetitivo</strong> y que la persona solo interviene donde aporta criterio. Si falta la comprobación, la aprobación o el registro, no está listo.',
      ],
      visual: { tipo: 'flujo', titulo: 'Certificados de empresa automatizados', items: [
        ['Disparador', 'Llega un correo al buzón de certificados'],
        ['IA', 'Prompt: tipo, idioma, código de empleado y lo que falta, en JSON'],
        ['Comprobación', 'El flujo valida el JSON y el código; lo raro va a una persona'],
        ['Aprobación', 'Administración de personal revisa el certificado en Teams u Outlook'],
        ['Acción y registro', 'Se envía y se registra el caso en una lista de SharePoint'],
      ] },
      porDentro: [
        'Es el patrón de la lección 06.1 llevado a la empresa: un flujo con pasos fijos y un modelo en un paso, con un punto de control humano donde la salida afecta a una persona.',
        'Cada eslabón tiene su porqué. Sin comprobación, una salida rara de la IA rompe el flujo o, peor, produce un certificado erróneo. Sin registro, no puedes medir el ahorro ni responder a «¿por qué me enviasteis esto?».',
      ],
      dilo: {
        termino: 'Automatización de extremo a extremo', en: 'end-to-end automation',
        define: 'Proceso en el que todos los pasos repetitivos, desde la entrada hasta el resultado y su registro, se ejecutan sin intervención manual, con personas solo en los puntos de decisión definidos.',
        equipo: 'Nadie copia datos ni rellena plantillas; solo aprobamos lo que sale.',
        tecnico: 'Disparador, extracción con LLM a JSON, validación, aprobación con el conector Approvals, acción y log por caso.',
        direccion: 'El proceso funciona solo en lo repetitivo y conserva el control humano en lo que importa.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los eslabones del flujo de certificados.',
          pasos: [
            ['Disparador: llega el correo', 'lo que inicia el flujo.'],
            ['IA: lee tipo, idioma y código', 'salida en JSON.'],
            ['Comprobación: JSON válido y código existente', 'lo raro, a una persona.'],
            ['Aprobación de Administración de personal', 'documento oficial.'],
            ['Envío y registro del caso', 'para medir y responder.'],
          ] },
      ],
      llevate: 'Disparador → IA → comprobación → aprobación humana → acción → registro. Sin los tres últimos de control, no está listo.',
    },
    {
      id: 's2', corto: 'Comprobar', minutos: 8,
      recuerda: { h: 'verificar',
        p: "La IA podría devolver un código de empleado inventado. Según 01.5, ¿qué hace el flujo antes de usarlo?",
        r: "Comprobarlo contra la fuente: formato, valores permitidos y que exista. Lo que no pasa, a una bandeja manual." },
      titulo: 'Validar lo que devuelve la IA',
      pregunta: '¿Qué hago con la salida de la IA antes de usarla?',
      problema: '«Necesito un papel para el banco» no dice qué certificado es. Y un código de empleado inventado rellenaría una plantilla con datos de otra persona.',
      idea: [
        'La salida de la IA <strong>nunca se usa sin validar</strong>. El flujo comprueba con condiciones: que el JSON sea válido, que el tipo esté en la lista permitida, que el código de empleado exista en el sistema de RR. HH. y que no falte nada. Si algo falla, el caso va a una <strong>bandeja de revisión manual</strong>, no a la plantilla.',
        'Y una <strong>rama de error</strong> para cuando el propio flujo falla (el servicio de IA no responde, un conector se cae): el caso va a la bandeja manual y se avisa al responsable. Un flujo que falla en silencio es peor que no tener flujo.',
      ],
      porDentro: [
        'Validar es el control que OWASP llama «manejo adecuado de la salida» (lección 09.4): tratar lo que devuelve un modelo como un dato que hay que comprobar, nunca como una orden o un hecho.',
        'Pedir en el prompt que marque lo que falta («falta»: [ ]) facilita la validación: la propia IA dice cuándo no tiene suficiente, en lugar de rellenar el hueco con una suposición.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['La IA devuelve el tipo y el flujo rellena la plantilla directamente.',
         'Condiciones: si el JSON no es válido, el tipo es «otro», falta algún dato o el código no existe en el sistema de RR. HH. → bandeja manual con la solicitud original. Rama de error: si el flujo falla, bandeja manual y aviso al responsable.',
         'la salida se valida y lo raro va a una persona, también cuando falla el propio flujo.'],
      ] },
      dilo: {
        termino: 'Validación de salida', en: 'output validation',
        define: 'Comprobación automática de que lo que devuelve un modelo cumple el formato y los valores esperados antes de que otro sistema lo use.',
        equipo: 'Lo que dice la IA se comprueba; si algo no cuadra, lo mira una persona.',
        tecnico: 'Validación de esquema JSON, valores permitidos y existencia del código en el HRIS; ruta manual y scope de error con alerta.',
        direccion: 'Ningún dato de la IA entra en un documento sin pasar controles automáticos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Adónde va cada caso?',
          cajas: ['Sigue el flujo', 'Bandeja manual'],
          items: [
            ['Tipo «empresa», idioma «es», código existente', 0, 'Todo válido.'],
            ['«Necesito un papel para el banco» (tipo «otro»)', 1, 'No se sabe qué certificado es.'],
            ['Código de empleado que no existe', 1, 'Podría rellenar con datos ajenos.'],
            ['El servicio de IA no responde', 1, 'Rama de error y aviso al responsable.'],
          ] },
      ],
      llevate: 'La salida de la IA se valida siempre: formato, valores y existencia. Lo raro, a una bandeja manual; y una rama de error que avisa.',
    },
    {
      id: 's3', corto: 'Aprobar', minutos: 9,
      recuerda: { h: 'datos',
        p: "El certificado está listo para enviarse. Según 02.6, ¿quién da el visto bueno a lo que afecta a una persona?",
        r: "Una persona. La IA prepara; quien decide, aprueba antes de que salga." },
      titulo: 'Aprobación humana y registro',
      pregunta: '¿Cómo hago que el flujo espere a una persona, y cómo demuestro lo que hizo?',
      problema: 'El certificado está listo. Antes de enviarlo, alguien de Administración de personal tiene que darle el visto bueno, y quieres saber cuánto tiempo ahorra el flujo.',
      idea: [
        'Power Automate tiene un conector de <strong>aprobaciones</strong>. Con «Iniciar y esperar una aprobación», el flujo se <strong>detiene</strong> hasta que la persona aprueba o rechaza en Teams u Outlook; con la variante «de texto», puede responder con un comentario. Según la respuesta, el flujo envía, devuelve o corrige.',
        'Y cada caso se <strong>registra</strong> en una lista: fecha, tipo, tiempo, si se aprobó sin cambios o con correcciones. Ese registro es tu prueba de resultados (cuántas horas se ahorran, cuántos certificados necesitan corrección) y la respuesta a «¿por qué me enviasteis esto?».',
      ],
      porDentro: [
        'El porcentaje de certificados aprobados sin cambios es la mejor medida de calidad del flujo: si baja, algo ha cambiado (las solicitudes, la plantilla o el modelo) y hay que revisarlo.',
        'Cada flujo con IA necesita un responsable con nombre. Si un empleado reclama, tiene que haber alguien que pueda mirar el registro y explicar qué pasó (lección 09.7).',
      ],
      dilo: {
        termino: 'Trazabilidad', en: 'traceability',
        define: 'Capacidad de reconstruir qué pasó en cada caso de un proceso (qué entró, qué hizo cada paso, quién aprobó y cuándo) a partir de sus registros.',
        equipo: 'Cada certificado queda registrado: quién lo aprobó, cuándo y si hubo cambios.',
        tecnico: 'Log por caso en una lista de SharePoint con entrada, salida del modelo, decisión de aprobación y tiempos.',
        direccion: 'Podemos explicar cualquier certificado enviado y medir cuánto tiempo ahorra el proceso.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué acción usas para que el flujo espere el visto bueno de Administración de personal?',
          o: [
            ['Enviar un correo y seguir', false, 'El flujo no espera: enviaría el certificado antes de que nadie lo vea.'],
            ['«Iniciar y esperar una aprobación», del conector de aprobaciones', true, 'Detiene el flujo hasta que la persona decide.'],
            ['Un retraso de 24 horas', false, 'Esperar no es aprobar.'],
          ] },
      ],
      llevate: '«Iniciar y esperar una aprobación» detiene el flujo hasta que una persona decide. Cada caso, registrado: es tu medida de resultados y tu respuesta ante una reclamación.',
    },
  ],

  taller: {
    intro: 'Primero, un flujo sin control para completar. Después, la cadena de tu proceso.',
    comprueba: [
      { tipo: 'mejorar', p: 'Completa este diseño de flujo.',
        original: '1. Llega el correo. 2. La IA dice qué certificado es. 3. Se rellena y se envía.',
        modelo: '1. Disparador: correo al buzón de certificados.\n2. IA: «Run a prompt» → JSON con tipo, idioma, código de empleado y falta.\n3. Comprobación: JSON válido, tipo permitido, código existente en el sistema de RR. HH. y nada en «falta»; si no → bandeja manual.\n4. Rellenar la plantilla del tipo e idioma.\n5. «Iniciar y esperar una aprobación» a Administración de personal.\n6. Si aprueba: enviar y registrar (fecha, tipo, tiempo, aprobado sin cambios o corregido). Si rechaza: devolver con el comentario.\nRama de error: bandeja manual y aviso al responsable del flujo.',
        mira: [
          'Salida de la IA en JSON y validada.',
          'Bandeja manual para lo raro.',
          'Aprobación humana antes de enviar.',
          'Registro de cada caso y rama de error.',
        ] },
    ],
  },

  practica: [
    ['Diseña tu cadena', 'Para tu proceso del 09.1, escribe los seis eslabones con la plantilla.', 15],
    ['Constrúyelo en prueba', 'En un entorno de prueba y con datos ficticios, monta disparador, prompt, condición y aprobación.', 25],
    ['Prueba los fallos', 'Envía tres casos raros (vacío, ambiguo, con un código inexistente) y comprueba que van a revisión manual.', 5],
  ],
  entregable: {
    titulo: 'El flujo de extremo a extremo de tu proceso',
    enunciado: 'Construye en un entorno de prueba, con datos ficticios, el flujo de tu proceso del 09.1 (o diséñalo completo si no tienes acceso), con sus seis eslabones y sus casos de prueba. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El diseño con los seis eslabones y la salida JSON del paso de IA.',
      'Las condiciones de validación, la bandeja manual y la rama de error.',
      'Los casos de prueba (normales y raros) y qué hizo el flujo con cada uno.',
    ],
    rubrica: [
      ['Cadena', 'Faltan eslabones de control.', 'Los seis eslabones.', 'Y cada uno con su porqué y su responsable.'],
      ['Validación', 'La salida de la IA se usa tal cual.', 'Condiciones sobre el JSON y bandeja manual.', 'Y rama de error que avisa al responsable.'],
      ['Aprobación y registro', 'Envía sin aprobación o sin registro.', 'Aprobación humana y registro por caso.', 'Y una métrica de calidad (aprobados sin cambios) que se revisa.'],
    ],
    revisar: 'Actúa como responsable de un centro de automatización que va a autorizar un flujo con IA en RR. HH. Evalúa mi flujo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<flujo>\n[pega aquí el diseño, las validaciones, los casos de prueba y sus resultados]\n</flujo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué caso de prueba añadirías.',
  },

  errores: [
    ['Enviar sin aprobación.', 'Aprobación humana en todo lo que sale.'],
    ['Usar la salida de la IA sin validar.', 'Condiciones sobre el JSON.'],
    ['Sin rama de error.', 'Bandeja manual y aviso.'],
    ['Sin registro.', 'Lista con cada caso y su resultado.'],
  ],
  esencial: {
    resumen: [
      'Seis eslabones: disparador, IA, comprobación, aprobación, acción y registro.',
      'La salida de la IA se valida; lo raro va a una bandeja manual; el fallo del flujo, a una rama de error con aviso.',
      '«Iniciar y esperar una aprobación» detiene el flujo hasta que una persona decide.',
      'El registro de cada caso es tu prueba de resultados y tu trazabilidad.',
    ],
    tabla: { titulo: 'En el flujo, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['La salida va hacia un empleado o es un documento oficial', 'Aprobación humana antes de enviar.'],
      ['La IA detecta datos sensibles', 'Revisión manual, sin borrador automático.'],
      ['El tipo es dudoso o falta un dato', 'Bandeja manual.'],
      ['El flujo falla', 'Rama de error + aviso al responsable.'],
      ['Quieres medir el ahorro', 'Registro de cada caso con tiempos.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Diseño de un flujo con IA', uso: 'Documento de diseño antes de construir.',
        texto: 'Proceso: [nombre] · Responsable: [persona]\n1. Disparador: [conector y evento]\n2. IA: [vía y modelo] · Entrada: [...] · Salida JSON: {...}\n3. Comprobación: si [condición] → revisión manual\n4. Aprobación: [quién] mediante [Teams/Outlook] · Tiempo máximo: [h]\n5. Acción: [qué se hace al aprobar / rechazar]\n6. Registro: [lista/tabla] con fecha, categoría, tiempo, resultado\nRama de error: [aviso a … y bandeja manual]\nDatos personales: [qué se envía a la IA y qué no]' },
    ],
  },
  repaso: [
    ['¿Cuáles son los seis eslabones?', 'Disparador, IA, comprobación, aprobación humana, acción y registro.'],
    ['¿Qué acción de Power Automate detiene el flujo hasta que una persona decide?', '«Iniciar y esperar una aprobación», del conector de aprobaciones.'],
    ['¿Qué haces si la IA devuelve un tipo dudoso o un código que no existe?', 'Enviar el caso a la bandeja de revisión manual.'],
    ['¿Para qué sirve el registro de cada caso?', 'Para medir el ahorro y la calidad, y para explicar qué pasó si alguien reclama.'],
  ],
  masAlla: [
    ['Variantes de aprobación', 'El conector de aprobaciones tiene varias acciones: crear una aprobación, iniciar y esperar, iniciar y esperar una aprobación de texto (la persona puede responder con texto) y esperar una aprobación. Algunas variantes antiguas están marcadas como obsoletas.'],
    ['Agentes en lugar de flujos', 'Si el proceso necesita conversar (por ejemplo, pedir datos que faltan), Copilot Studio permite agentes que usan flujos como herramientas. Empieza con un flujo: es más predecible (lección 06.1).'],
  ],
  glosario: [
    ['Disparador', 'Evento que inicia un flujo.'],
    ['Aprobación', 'Paso en el que una persona aprueba o rechaza antes de continuar.'],
    ['Rama de error', 'Camino que sigue el flujo cuando algo falla.'],
    ['Trazabilidad', 'Poder reconstruir qué pasó en cada caso a partir de los registros.'],
  ],
  fuentes: [
    ['Microsoft Learn · Approvals connector', 'https://learn.microsoft.com/en-us/connectors/approvals/'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['Microsoft Learn · Prompts overview', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompts-overview'],
  ],
};
