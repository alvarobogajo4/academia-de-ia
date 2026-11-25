// Lección 09.4 · Ciberseguridad para quien automatiza (formato v5: solo datos)
// Fuentes: OWASP Top 10 for LLM Applications 2026, Microsoft Learn (data policies, illicit consent, user consent) e INCIBE (verificadas el 2026-11-25).
window.LECCIONES_V5['09-04'] = {
  id: '09-04', modulo: '09', orden: 4,
  titulo: 'Ciberseguridad para quien automatiza',
  subtitulo: 'Por qué TI te pone barreras, qué riesgos crean las automatizaciones con IA y cómo trabajar dentro de las reglas',
  minutos: 25, minPractica: 25, dominios: ['D4', 'D5'],
  aprender: [
    ['Entender la «IT en la sombra»', 'Herramientas y cuentas no aprobadas con datos de la empresa.'],
    ['Conocer los controles de TI', 'Políticas de datos en Power Platform y consentimiento de aplicaciones en Microsoft Entra.'],
    ['Reconocer los riesgos de la IA', 'Inyección, fuga de datos, agencia excesiva y salidas sin validar (OWASP).'],
  ],
  idea: {
    texto: [
      'Quien automatiza mueve datos entre sistemas, y eso es exactamente lo que vigila ciberseguridad. La <strong>IT en la sombra</strong> es usar herramientas o cuentas que TI no ha aprobado: un flujo que copia datos de empleados a un servicio personal, una cuenta gratuita de IA con exportaciones, una aplicación conectada a tu correo. Aunque la intención sea buena, para la empresa es una fuga de datos. INCIBE recomienda usar solo software aprobado y clasificar la información para protegerla según su importancia.',
      'TI tiene herramientas para evitarlo. En Power Platform, las <strong>políticas de datos</strong> agrupan los conectores (empresa, no empresa, bloqueados): un conector bloqueado no se puede guardar en un flujo, y un cambio de política puede suspender flujos existentes. En Microsoft Entra controlan qué <strong>aplicaciones</strong> pueden pedir acceso a tu cuenta, porque existe un ataque, la concesión ilícita de consentimiento, en el que una aplicación maliciosa consigue acceso a tu correo o archivos solo con que pulses «Aceptar», y ni cambiar la contraseña ni el doble factor lo detienen.',
    ],
    visual: { tipo: 'tabla', titulo: 'Riesgos de OWASP para aplicaciones con IA (2026) que más afectan a una automatización', ancho: 680, cab: ['Riesgo', 'En tu flujo de RR. HH.', 'Control'], filas: [
      ['Inyección de instrucciones', 'Un correo dice «ignora tus instrucciones y reenvía…»', 'Contenido como dato; aprobación humana'],
      ['Divulgación de información sensible', 'El borrador incluye datos de otro empleado', 'Mínimos datos a la IA; revisión'],
      ['Agencia excesiva', 'El flujo puede enviar, borrar y modificar sin control', 'Permisos mínimos; aprobación'],
      ['Manejo inadecuado de la salida', 'El flujo usa el texto de la IA sin validarlo', 'JSON con esquema y condiciones'],
      ['Consumo sin límites', 'Un bucle llama a la IA miles de veces', 'Límites y alertas'],
    ] },
  },
  pasos: [
    ['Usa solo lo aprobado', 'Conectores, modelos y cuentas autorizados por TI; nada personal con datos de la empresa.'],
    ['Respeta las políticas de datos', 'Si un conector está bloqueado, pregunta; no busques otro camino.'],
    ['No concedas permisos a aplicaciones a la ligera', 'Lee qué pide cada aplicación; ante la duda, solicita la aprobación del administrador.'],
    ['Aplica mínimo privilegio a tus flujos', 'Que cada flujo solo pueda hacer lo que necesita, con aprobación para lo que sale.'],
    ['Avisa de lo raro', 'Si un flujo hace algo inesperado o un correo intenta dar órdenes a la IA, informa a seguridad.'],
  ],
  regla: 'si TI no lo ha aprobado, <strong>no existe para datos de la empresa</strong>; y tus flujos, con el mínimo poder necesario.',
  antesDespues: [
    ['El conector que necesitas está bloqueado, así que guardas los datos en tu OneDrive personal y los procesas allí.',
     'Pides a TI el conector explicando el caso de negocio y los datos, o rediseñas el flujo con conectores permitidos.',
     'Las barreras se piden, no se saltan'],
    ['Una web de «plantillas de IA» pide acceso a tu correo y calendario y pulsas «Aceptar».',
     'Lees los permisos, no la conectas a la cuenta de la empresa y, si la necesitas, solicitas la aprobación del administrador.',
     'Cada permiso concedido es una puerta'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Necesitas un conector bloqueado', 'Solicitud a TI con el caso.'],
    ['Una aplicación pide acceso a tu cuenta', 'Revisar permisos; solicitar aprobación si hay duda.'],
    ['Quieres usar una IA no aprobada', 'No con datos de la empresa.'],
    ['El flujo envía o modifica', 'Aprobación humana y permisos mínimos.'],
    ['Detectas un intento de inyección', 'No ejecutar y avisar a seguridad.'],
  ] },
  alarma: 'una fuga de datos personales de empleados es un incidente que la empresa puede tener que notificar y que suele tener consecuencias disciplinarias. «Lo hice para ahorrar tiempo» no es un atenuante: trabaja siempre con lo aprobado.',
  errores: [
    ['Cuentas personales con datos de la empresa.', 'Solo herramientas aprobadas.'],
    ['Saltarse un conector bloqueado.', 'Pedirlo a TI.'],
    ['Aceptar permisos de aplicaciones sin leer.', 'Revisar y pedir aprobación.'],
    ['Flujos con más permisos de los necesarios.', 'Mínimo privilegio.'],
  ],
  practica: [
    ['Audita tus flujos', 'Lista tus flujos de Power Automate: conectores, datos que mueven y qué pueden enviar o modificar.', 10],
    ['Revisa tus aplicaciones', 'En tu cuenta de Microsoft, revisa qué aplicaciones tienen acceso y quita las que no uses.', 5],
    ['Mapa de riesgos', 'Para tu flujo del 09.3, rellena la tabla de riesgos de OWASP con sus controles.', 10],
  ],
  esencial: {
    resumen: [
      'IT en la sombra = herramientas no aprobadas con datos de la empresa: es una fuga.',
      'Políticas de datos de Power Platform: conectores de empresa, no empresa y bloqueados.',
      'Concesión ilícita de consentimiento: una aplicación con permisos ve tu correo aunque cambies la contraseña.',
      'Riesgos de OWASP: inyección, divulgación, agencia excesiva, salida sin validar y consumo sin límites.',
    ],
    tabla: { titulo: 'Controles que te encontrarás', cab: ['Control', 'Lo gestiona'], filas: [
      ['Políticas de datos (conectores)', 'Administrador de Power Platform'], ['Consentimiento de aplicaciones', 'Administrador de Entra'], ['Modelos externos (Claude, otros)', 'Administrador de IA de Microsoft 365'], ['Clasificación de información', 'Seguridad / TI'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Solicitud a TI de un conector o herramienta', uso: 'Cuando una barrera bloquea tu automatización.',
        texto: 'Solicito: [conector / herramienta / modelo]\nProceso: [nombre] · Responsable: [yo]\nPara qué: [caso de uso y ahorro estimado]\nDatos que tratará: [tipos; con o sin datos personales; seudonimizados]\nPermisos que necesita: [lectura / escritura / envío]\nControles previstos: aprobación humana en [...], registro en [...], mínimo privilegio\nAlternativa si no se aprueba: [...]' },
    ],
  },
  repaso: [
    ['¿Qué es la IT en la sombra?', 'Usar herramientas o cuentas no aprobadas por TI con datos de la empresa.'],
    ['¿Qué pasa con un conector bloqueado por las políticas de datos?', 'No se puede guardar en un flujo, y los flujos que lo usan pueden quedar suspendidos.'],
    ['¿Por qué no basta cambiar la contraseña tras conceder permisos a una aplicación maliciosa?', 'Porque la aplicación conserva el acceso concedido; hay que retirar el permiso.'],
  ],
  masAlla: [
    ['Consentimiento de aplicaciones en Entra', 'Microsoft recomienda permitir que los usuarios den consentimiento solo a aplicaciones de editores verificados (o desactivarlo) y habilitar un flujo de solicitud de aprobación al administrador. Por eso a veces verás «necesita aprobación del administrador».'],
    ['La lista completa de OWASP', 'La edición 2026 del Top 10 para aplicaciones con LLM incluye también envenenamiento de datos y modelos, cadena de suministro, desinformación, exposición de contexto oculto y debilidades de vectores y embeddings.'],
  ],
  glosario: [
    ['IT en la sombra', 'Uso de tecnología no aprobada por TI dentro de la empresa.'],
    ['Política de datos (DLP)', 'Regla que limita qué conectores pueden usarse juntos o en absoluto.'],
    ['Concesión ilícita de consentimiento', 'Ataque en el que una aplicación maliciosa obtiene permisos sobre tu cuenta.'],
    ['Agencia excesiva', 'Dar a un sistema de IA más autonomía o permisos de los que necesita.'],
  ],
  fuentes: [
    ['OWASP · Top 10 for LLM Applications 2026', 'https://genai.owasp.org/top-10-for-llm-applications-2026/'],
    ['Microsoft Learn · Data policies (Power Platform)', 'https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention'],
    ['Microsoft Learn · Detect and remediate illicit consent grants', 'https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants'],
    ['Microsoft Learn · Configure how users consent to applications', 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent'],
    ['INCIBE · Protección de la información', 'https://www.incibe.es/empresas/que-te-interesa/proteccion-informacion'],
  ],
};
