// Lección 11.3 · Pasarelas de pago (formato v5: solo datos)
// Fuentes: Stripe docs (Checkout, Integration security guide, Testing, Webhooks). Verificadas el 2026-11-26.
window.LECCIONES_V5['11-03'] = {
  id: '11-03', modulo: '11', orden: 3,
  titulo: 'Pasarelas de pago',
  subtitulo: 'Cómo se cobra en una app sin tocar nunca una tarjeta: página de pago, confirmación y modo de prueba',
  minutos: 20, minPractica: 15, dominios: ['D5'],
  aprender: [
    ['Entender qué hace la pasarela', 'Recoge los datos de pago por ti y te avisa del resultado.'],
    ['Reducir el riesgo', 'Página de pago alojada por la pasarela: las tarjetas no pasan por tu servidor.'],
    ['Confirmar bien', 'El pago se da por bueno cuando lo confirma la pasarela al servidor, no la pantalla.'],
  ],
  idea: {
    texto: [
      'Una <strong>pasarela de pago</strong> (por ejemplo, Stripe) cobra por ti. Con su <strong>página de pago alojada</strong> (Checkout), el cliente escribe la tarjeta en la página de la pasarela, no en la tuya. Según la guía de seguridad de Stripe, así tus obligaciones de seguridad de tarjetas (PCI) se reducen mucho; manejar números de tarjeta en tu sistema te obligaría a cientos de controles.',
      'El pago se confirma con un <strong>aviso automático (webhook)</strong> de la pasarela a tu servidor, firmado para que nadie lo falsifique. La pantalla de «gracias por tu compra» no prueba nada. Y todo se construye primero en <strong>modo de prueba</strong>, con tarjetas ficticias que no mueven dinero.',
    ],
    visual: { tipo: 'flujo', titulo: 'Un cobro, paso a paso', items: [
      ['Tu web', 'El cliente pulsa «Comprar»; tu servidor crea una sesión de pago'],
      ['Pasarela', 'El cliente paga en la página de la pasarela'],
      ['Aviso firmado', 'La pasarela avisa a tu servidor: pago completado'],
      ['Tu servidor', 'Comprueba la firma y da acceso (por ejemplo, invita al alumno)'],
    ] },
  },
  pasos: [
    ['Usa la página alojada de la pasarela', 'Nada de formularios propios con números de tarjeta.'],
    ['Construye en modo de prueba', 'Claves de prueba y tarjetas ficticias (4242 4242 4242 4242 en Stripe).'],
    ['Confirma por aviso firmado', 'Da acceso solo cuando el servidor recibe y verifica el webhook.'],
    ['Evita duplicados', 'El mismo aviso puede llegar dos veces: regístralo por su identificador.'],
    ['Revisa impuestos y legal', 'IVA, facturas y condiciones con un asesor antes de cobrar de verdad.'],
  ],
  regla: '<strong>las tarjetas nunca tocan tu sistema</strong> y un pago solo cuenta cuando la pasarela lo confirma a tu servidor.',
  antesDespues: [
    ['Dar acceso a la academia cuando el cliente vuelve a la página de «gracias».',
     'Dar acceso cuando el servidor recibe el aviso firmado de pago completado. Si alguien entra directamente en la página de «gracias», no consigue nada.',
     'Confirmar en el servidor'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Vas a cobrar por primera vez', 'Página alojada de la pasarela.'],
    ['Estás construyendo', 'Modo de prueba con tarjetas ficticias.'],
    ['Necesitas saber si se pagó', 'Aviso firmado al servidor.'],
    ['Vendes a particulares en la UE', 'Asesoría fiscal sobre IVA y facturación.'],
  ] },
  alarma: 'nunca pidas a un agente ni a nadie que pruebe pagos con una tarjeta real, ni guardes números de tarjeta «para facilitar la compra». Con la pasarela, solo guardas lo no sensible (tipo, últimos cuatro dígitos).',
  errores: [
    ['Formulario propio de tarjeta.', 'Página alojada de la pasarela.'],
    ['Confirmar por la página de «gracias».', 'Aviso firmado al servidor.'],
    ['Probar con tarjetas reales.', 'Modo de prueba.'],
    ['Olvidar impuestos.', 'Asesoría antes de cobrar.'],
  ],
  practica: [
    ['Dibuja tu cobro', 'Para vender esta academia (5-20 €), dibuja los cuatro pasos del flujo con lo que pasa en cada uno.', 10],
    ['Revisa un encargo', 'Lee la plantilla y marca qué requisito evitaría cada error de la lista.', 5],
  ],
  esencial: {
    resumen: [
      'La pasarela recoge el pago por ti; con su página alojada, las tarjetas no pasan por tu servidor.',
      'El pago cuenta cuando la pasarela avisa al servidor con un webhook firmado.',
      'Modo de prueba y tarjetas ficticias mientras construyes.',
      'Impuestos y facturas, con asesoría.',
    ],
    tabla: { titulo: 'Tarjetas de prueba de Stripe', cab: ['Número', 'Resultado'], filas: [
      ['4242 4242 4242 4242', 'Pago correcto'], ['4000 0000 0000 0002', 'Rechazada'], ['4000 0000 0000 9995', 'Fondos insuficientes'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo de un cobro seguro', uso: 'Para pedir a un agente (o a un proveedor) que añada pagos.',
        texto: 'Añade a [app] el cobro de [producto] por [precio] con [pasarela].\nRequisitos:\n- Página de pago alojada por la pasarela; ningún número de tarjeta pasa por nuestro sistema.\n- El acceso se da solo al recibir y verificar el aviso firmado (webhook) de pago completado.\n- Avisos duplicados: registrar cada uno por su identificador.\n- Todo en modo de prueba con claves de prueba; claves en secretos, nunca en el código.\nEnséñame un pago de prueba correcto y uno rechazado de principio a fin.' },
    ],
  },
  repaso: [
    ['¿Por qué usar la página de pago alojada de la pasarela?', 'Porque las tarjetas no pasan por tu sistema y tus obligaciones de seguridad se reducen mucho.'],
    ['¿Cuándo se da por bueno un pago?', 'Cuando el servidor recibe y verifica el aviso firmado de la pasarela.'],
    ['¿Con qué se prueban los pagos?', 'Con el modo de prueba y tarjetas ficticias, que no mueven dinero.'],
  ],
  masAlla: [
    ['Avisos que se repiten', 'Stripe no garantiza el orden de los avisos y puede enviar duplicados; en modo real reintenta los fallidos durante días. Por eso se registran por identificador.'],
    ['Responsabilidad compartida', 'Stripe está certificada en el máximo nivel de seguridad de tarjetas, pero tu negocio sigue teniendo que cumplir su parte. La página alojada es lo que hace esa parte pequeña.'],
  ],
  glosario: [
    ['Pasarela de pago', 'Servicio que cobra por ti y te informa del resultado.'],
    ['Webhook', 'Aviso automático de un servicio a tu servidor cuando pasa algo.'],
    ['PCI DSS', 'Norma de seguridad para quien trata datos de tarjetas.'],
  ],
  fuentes: [
    ['Stripe · Checkout', 'https://docs.stripe.com/payments/checkout'],
    ['Stripe · Integration security guide', 'https://docs.stripe.com/security/guide'],
    ['Stripe · Testing', 'https://docs.stripe.com/testing'],
    ['Stripe · Webhooks', 'https://docs.stripe.com/webhooks'],
  ],
};
