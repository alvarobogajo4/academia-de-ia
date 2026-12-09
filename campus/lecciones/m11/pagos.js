// Lección 11.3 · Pasarelas de pago — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: un proyecto personal, vender un pack de plantillas propias por 15 € (todo en modo de prueba).
// Fuentes verificadas el 2026-11-29: Stripe · Testing (4242 4242 4242 4242 pago correcto; 4000 0000 0000 0002 rechazo genérico;
// 4000 0000 0000 9995 fondos insuficientes), Webhooks (no garantiza el orden; el mismo evento puede llegar más de una vez; en
// modo real reintenta hasta tres días; verificar la firma), Integration security guide (muchos negocios no necesitan manejar
// datos de tarjeta; las integraciones de bajo riesgo reducen las obligaciones de PCI) y Checkout (página de pago alojada).
window.LECCIONES_V5['11-03'] = {
  id: '11-03', modulo: '11', orden: 3, formato: 7,
  titulo: 'Pasarelas de pago',
  subtitulo: 'Cómo se cobra en una app sin tocar nunca una tarjeta: página de pago, confirmación y modo de prueba',
  minutos: 24, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Entender qué hace la pasarela', 'Recoge los datos de pago por ti y te avisa del resultado.'],
    ['Reducir el riesgo', 'Página de pago alojada por la pasarela: las tarjetas no pasan por tu sistema.'],
    ['Confirmar bien', 'El pago cuenta cuando la pasarela lo confirma a tu servidor, no cuando lo dice la pantalla.'],
  ],

  apertura: {
    encargo: [
      'Fuera del trabajo tienes un proyecto propio: un <strong>pack de plantillas de Excel para analizar datos de plantilla</strong>, con una guía en PDF. Quieres venderlo por 15 € en una página sencilla, y que quien pague reciba el enlace de descarga.',
      'Vas a encargárselo a un agente. Tu primer impulso es pedirle «un formulario para que la gente meta su tarjeta y pague».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Dónde debería escribir el cliente los datos de su tarjeta?',
        o: [
          ['En un formulario de tu página, que luego los envía a la pasarela', false, 'Los números de tarjeta pasarían por tu sistema y con ellos, obligaciones de seguridad que un proyecto pequeño no puede cumplir.'],
          ['En la página de pago de la propia pasarela', true, 'Las tarjetas no tocan tu sistema. Sesión 1.'],
          ['Por correo, y cobras tú a mano', false, 'Inseguro para el cliente y para ti; los datos de tarjeta no se envían nunca por correo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La pasarela', minutos: 8,
      titulo: 'Las tarjetas nunca tocan tu sistema',
      pregunta: '¿Qué hace una pasarela de pago por ti?',
      problema: 'Un formulario propio con números de tarjeta parece sencillo de pedir. Lo difícil viene después: guardarlos, protegerlos y responder si se filtran.',
      idea: [
        'Una <strong>pasarela de pago</strong> (por ejemplo, Stripe) cobra por ti y te dice el resultado. Con su <strong>página de pago alojada</strong> (en Stripe, Checkout), el cliente escribe la tarjeta en la página de la pasarela, no en la tuya: tu sistema nunca ve los números.',
        'Eso importa por la norma de seguridad de tarjetas (<strong>PCI DSS</strong>). La guía de seguridad de Stripe recuerda que muchos negocios no necesitan manejar datos de tarjeta y que las integraciones de bajo riesgo reducen sus obligaciones. Manejar tú los números te obligaría a mucho más.',
      ],
      porDentro: [
        'Stripe está certificada en el máximo nivel de seguridad de tarjetas, pero tu negocio sigue teniendo su parte de responsabilidad. Con la página alojada, esa parte es pequeña; con un formulario propio, crece mucho.',
        'Lo único que guardas tú es lo no sensible que te devuelve la pasarela: el resultado, el importe, el tipo de tarjeta y sus últimos cuatro dígitos si los necesitas para un recibo.',
      ],
      dilo: {
        termino: 'Pago alojado', en: 'hosted checkout',
        define: 'Página de pago servida por la pasarela, en la que el cliente introduce sus datos de pago sin que pasen por el sistema del vendedor, lo que reduce sus obligaciones de seguridad.',
        equipo: 'El cliente paga en la página de la pasarela; nosotros nunca vemos la tarjeta.',
        tecnico: 'Stripe Checkout con sesión creada en servidor; ningún dato de tarjeta en nuestro dominio, alcance PCI mínimo.',
        direccion: 'Cobramos sin custodiar datos de tarjeta: menos riesgo y menos obligaciones.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué guardas en tu base de datos tras un pago?',
          o: [
            ['El número de tarjeta, para facilitar la próxima compra', false, 'Eso es justo lo que no debe tocar tu sistema; la pasarela puede guardarlo por ti si hace falta.'],
            ['El resultado, el importe y el identificador del pago que da la pasarela', true, 'Lo no sensible que necesitas para dar acceso y para tus cuentas.'],
            ['Nada: todo lo guarda la pasarela', false, 'Necesitas saber quién pagó para darle acceso.'],
          ] },
      ],
      llevate: 'Página de pago alojada por la pasarela: las tarjetas no tocan tu sistema. Tú guardas solo lo no sensible.',
    },
    {
      id: 's2', corto: 'Confirmar', minutos: 8,
      recuerda: { h: 'verificar',
        p: "El cliente vuelve a tu página de «gracias». Según 01.5, ¿basta para dar el acceso?",
        r: "No: lo crítico se comprueba contra la fuente. Aquí la fuente es la pasarela, con su aviso firmado; la página de «gracias» solo dice que alguien llegó." },
      titulo: 'Un pago cuenta cuando lo confirma la pasarela',
      pregunta: '¿Cuándo doy acceso al que ha pagado?',
      problema: 'El agente propone enviar el enlace de descarga cuando el cliente vuelve a tu página de «gracias por tu compra».',
      idea: [
        'La página de «gracias» no prueba nada: cualquiera puede escribir su dirección en el navegador. El pago se confirma con un <strong>aviso automático (webhook)</strong> que la pasarela envía a tu servidor, <strong>firmado</strong> para que nadie lo falsifique. Solo cuando tu servidor lo recibe y comprueba la firma, das acceso.',
        'Y los avisos tienen sus manías. Según la documentación de Stripe, no garantiza el orden de los eventos, el mismo aviso puede llegar <strong>más de una vez</strong> y, en modo real, reintenta los que fallan hasta tres días. Por eso cada aviso se registra por su identificador: si ya lo procesaste, no se envía el enlace dos veces.',
      ],
      visual: { tipo: 'flujo', titulo: 'Un cobro, paso a paso', items: [
        ['Tu página', 'El cliente pulsa «Comprar»; tu servidor crea una sesión de pago'],
        ['Pasarela', 'El cliente paga en la página de la pasarela'],
        ['Aviso firmado', 'La pasarela avisa a tu servidor: pago completado'],
        ['Tu servidor', 'Comprueba la firma, registra el aviso y envía el enlace'],
      ] },
      porDentro: [
        'La firma es lo que distingue un aviso de verdad de uno inventado: tu servidor la comprueba con un secreto que solo conocen la pasarela y él. Ese secreto, como cualquier clave, vive en el servidor, nunca en la web.',
        'A esta forma de tratar los duplicados se le llama procesamiento <strong>idempotente</strong>: hacer lo mismo dos veces tiene el mismo efecto que hacerlo una.',
      ],
      dilo: {
        termino: 'Webhook firmado', en: 'signed webhook',
        define: 'Aviso automático que un servicio envía a tu servidor cuando ocurre algo (por ejemplo, un pago), con una firma que permite comprobar que viene de verdad de ese servicio.',
        equipo: 'Solo damos acceso cuando la pasarela nos confirma el pago, no cuando el cliente ve «gracias».',
        tecnico: 'Fulfillment en el endpoint del webhook con verificación de firma e idempotencia por id de evento.',
        direccion: 'Nadie recibe el producto sin un pago confirmado por la pasarela.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena lo que pasa en una compra del pack.',
          pasos: [
            ['El cliente pulsa «Comprar»', 'tu servidor crea la sesión de pago.'],
            ['Paga en la página de la pasarela', 'la tarjeta no toca tu sistema.'],
            ['La pasarela envía el aviso firmado', 'a tu servidor.'],
            ['Tu servidor comprueba la firma y si ya lo procesó', 'evita duplicados.'],
            ['Envía el enlace de descarga', 'solo ahora.'],
          ] },
      ],
      llevate: 'El acceso se da al recibir y verificar el aviso firmado, registrado por su identificador. La página de «gracias» no prueba nada.',
    },
    {
      id: 's3', corto: 'Prueba', minutos: 8,
      recuerda: { h: 'probar',
        p: "El agente dice que el cobro funciona. Según 03.2, ¿cómo lo compruebas?",
        r: "Con casos de respuesta conocida, incluida la trampa: un pago que sale bien y otro que debe ser rechazado, de principio a fin." },
      titulo: 'Todo en modo de prueba, y lo legal antes',
      pregunta: '¿Cómo lo pruebo sin mover dinero real?',
      problema: 'El agente dice que el cobro funciona. Quieres comprobarlo antes de que pague el primer cliente.',
      idea: [
        'Todo se construye y se prueba en <strong>modo de prueba</strong>, con claves de prueba y <strong>tarjetas ficticias</strong> que no mueven dinero. En Stripe, 4242 4242 4242 4242 simula un pago correcto, 4000 0000 0000 0002 un rechazo y 4000 0000 0000 9995 fondos insuficientes. Pide al agente un pago correcto y uno rechazado de principio a fin.',
        'Antes de cobrar de verdad hay una parte que no es técnica: <strong>impuestos, facturas y condiciones de venta</strong>. Vender a particulares tiene sus obligaciones; se revisan con una asesoría antes de activar el modo real.',
      ],
      porDentro: [
        'Nunca se prueba con una tarjeta real, ni la tuya, ni se pide a un agente que lo haga. Las claves de prueba y las reales son distintas: el modo de prueba no puede cobrar aunque quieras.',
        'Para tus cuentas, la pasarela cobra una comisión por cada pago: inclúyela en el precio desde el principio (lección 11.6).',
      ],
      dilo: {
        termino: 'Entorno de pruebas', en: 'sandbox',
        define: 'Versión del servicio con claves y datos ficticios, aislada de las operaciones reales, para construir y probar sin consecuencias.',
        equipo: 'Probamos cobros con tarjetas de prueba; ningún euro real se mueve hasta que todo está comprobado.',
        tecnico: 'Claves de test, tarjetas de prueba para éxito y rechazos, y webhooks verificados en modo test antes de pasar a live.',
        direccion: 'El sistema de cobro se prueba a fondo antes de cobrar a nadie, y lo fiscal está revisado.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué tarjeta de prueba usas para cada caso?',
          cajas: ['4242 4242 4242 4242', '4000 0000 0000 0002', '4000 0000 0000 9995'],
          items: [
            ['Comprobar que el cliente recibe el enlace tras pagar', 0, 'Pago correcto.'],
            ['Comprobar que un pago rechazado no da acceso', 1, 'Rechazo genérico.'],
            ['Comprobar el mensaje cuando no hay saldo', 2, 'Fondos insuficientes.'],
          ] },
      ],
      llevate: 'Modo de prueba con tarjetas ficticias: un pago correcto y uno rechazado de principio a fin. Impuestos y facturas, con asesoría antes del modo real.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo de cobro inseguro para reescribir. Después, el flujo de cobro de tu propio proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo a un agente.',
        original: 'Pon un formulario para que paguen con tarjeta y, cuando vuelvan a la página de gracias, mándales el enlace del pack.',
        modelo: 'Añade a la página del pack el cobro de 15 € con Stripe Checkout.\nRequisitos:\n- Página de pago alojada por la pasarela; ningún número de tarjeta pasa por nuestro sistema.\n- El enlace de descarga se envía solo al recibir y verificar el aviso firmado de pago completado.\n- Cada aviso se registra por su identificador; si llega dos veces, no se envía otro enlace.\n- Todo en modo de prueba; claves en secretos del servidor, nunca en el código.\nEnséñame un pago correcto (4242…) y uno rechazado (4000 0000 0000 0002) de principio a fin.',
        mira: [
          'Página alojada en lugar de formulario propio.',
          'Acceso por aviso firmado, no por la página de «gracias».',
          'Duplicados controlados.',
          'Modo de prueba, claves fuera del código y prueba de éxito y rechazo.',
        ] },
    ],
  },

  practica: [
    ['Dibuja tu cobro', 'Para un producto tuyo (plantillas, un curso, una guía), dibuja los cuatro pasos del flujo con lo que pasa en cada uno.', 10],
    ['Revisa un encargo', 'Lee la plantilla y marca qué requisito evitaría cada error de la lista.', 5],
    ['Las preguntas legales', 'Apunta las tres preguntas que harías a una asesoría antes de cobrar (impuestos, facturas, condiciones).', 5],
  ],
  entregable: {
    titulo: 'El encargo de cobro de un producto tuyo',
    enunciado: 'Para un producto propio que podrías vender (plantillas, un curso, una guía, una herramienta), escribe el encargo completo del cobro y su plan de prueba, todo en modo de prueba. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El flujo de cobro en cuatro pasos, con qué guarda tu sistema y qué no.',
      'El encargo al agente con sus requisitos.',
      'El plan de prueba (tarjetas y casos) y las preguntas para la asesoría.',
    ],
    rubrica: [
      ['Datos de tarjeta', 'Formulario propio.', 'Página alojada por la pasarela.', 'Y dice qué guarda tu sistema y por qué es lo mínimo.'],
      ['Confirmación', 'Por la página de «gracias».', 'Por aviso firmado verificado en el servidor.', 'Y controla duplicados por identificador.'],
      ['Prueba y legal', 'Prueba con tarjeta real o sin probar.', 'Modo de prueba con pago correcto y rechazado.', 'Y deja resuelto con una asesoría lo fiscal antes del modo real.'],
    ],
    revisar: 'Actúa como responsable técnico de una tienda en línea pequeña que revisa cómo se va a cobrar un producto digital. Evalúa mi encargo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<cobro>\n[pega aquí el flujo, el encargo, el plan de prueba y las preguntas legales]\n</cobro>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué caso raro de pago no he previsto.',
  },

  errores: [
    ['Formulario propio de tarjeta.', 'Página alojada de la pasarela.'],
    ['Confirmar por la página de «gracias».', 'Aviso firmado verificado en el servidor.'],
    ['Probar con tarjetas reales.', 'Modo de prueba y tarjetas ficticias.'],
    ['Olvidar impuestos y facturas.', 'Asesoría antes de cobrar de verdad.'],
  ],
  esencial: {
    resumen: [
      'La pasarela cobra por ti; con su página alojada, las tarjetas no pasan por tu sistema.',
      'El pago cuenta cuando la pasarela avisa al servidor con un webhook firmado y verificado.',
      'Los avisos pueden llegar desordenados o repetidos: se registran por identificador.',
      'Modo de prueba y tarjetas ficticias mientras construyes; impuestos y facturas, con asesoría.',
    ],
    tabla: { titulo: 'Al cobrar, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Vas a cobrar por primera vez', 'Página alojada de la pasarela.'],
      ['Estás construyendo', 'Modo de prueba con tarjetas ficticias.'],
      ['Necesitas saber si se pagó', 'Aviso firmado al servidor, verificado.'],
      ['El mismo aviso llega dos veces', 'Regístralo por identificador y no repitas el acceso.'],
      ['Vendes a particulares', 'Asesoría fiscal sobre impuestos y facturación.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo de un cobro seguro', uso: 'Para pedir a un agente (o a un proveedor) que añada pagos.',
        texto: 'Añade a [app] el cobro de [producto] por [precio] con [pasarela].\nRequisitos:\n- Página de pago alojada por la pasarela; ningún número de tarjeta pasa por nuestro sistema.\n- El acceso se da solo al recibir y verificar el aviso firmado (webhook) de pago completado.\n- Avisos duplicados: registrar cada uno por su identificador.\n- Todo en modo de prueba con claves de prueba; claves en secretos, nunca en el código.\nEnséñame un pago de prueba correcto y uno rechazado de principio a fin.' },
    ],
  },
  repaso: [
    ['¿Por qué usar la página de pago alojada de la pasarela?', 'Porque las tarjetas no pasan por tu sistema y tus obligaciones de seguridad se reducen mucho.'],
    ['¿Cuándo se da por bueno un pago?', 'Cuando el servidor recibe y verifica el aviso firmado de la pasarela.'],
    ['¿Por qué se registran los avisos por identificador?', 'Porque el mismo aviso puede llegar más de una vez y no hay que dar acceso dos veces.'],
    ['¿Con qué se prueban los pagos?', 'Con el modo de prueba y tarjetas ficticias, que no mueven dinero.'],
  ],
  masAlla: [
    ['Avisos que se repiten', 'Stripe no garantiza el orden de los avisos y puede enviar el mismo más de una vez; en modo real reintenta los que fallan durante un máximo de tres días.'],
    ['Responsabilidad compartida', 'Stripe está certificada en el máximo nivel de seguridad de tarjetas, pero tu negocio sigue teniendo que cumplir su parte. No manejar datos de tarjeta es lo que hace esa parte pequeña.'],
  ],
  glosario: [
    ['Pasarela de pago', 'Servicio que cobra por ti y te informa del resultado.'],
    ['Webhook', 'Aviso automático de un servicio a tu servidor cuando pasa algo.'],
    ['PCI DSS', 'Norma de seguridad para quien trata datos de tarjetas.'],
    ['Idempotencia', 'Que hacer lo mismo dos veces tenga el mismo efecto que hacerlo una.'],
  ],
  fuentes: [
    ['Stripe · Checkout', 'https://docs.stripe.com/payments/checkout'],
    ['Stripe · Integration security guide', 'https://docs.stripe.com/security/guide'],
    ['Stripe · Testing', 'https://docs.stripe.com/testing'],
    ['Stripe · Webhooks', 'https://docs.stripe.com/webhooks'],
  ],
};
