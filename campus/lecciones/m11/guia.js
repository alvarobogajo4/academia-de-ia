// Guía del módulo 11 (formato v7, 2026-11-29): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['11'] = {
  porque: [
    'Para llevar proyectos de IA no hace falta programar, pero sí entender de qué están hechas las herramientas que encargas: dónde viven los datos, quién entra, cómo se cobra, dónde está la IA y qué cuesta mantenerlas. Sin ese vocabulario, las decisiones importantes las toma quien construye, no quien responde del resultado.',
    'Este módulo te da el nivel de «saber decidir, encargar y revisar»: el que necesitas para hablar con TI, con un proveedor o con un agente, hacer las preguntas correctas sobre datos de personas y firmar que una herramienta está lista con evidencia, no con confianza.',
  ],
  caso: 'Una app de solicitudes de vacaciones y permisos para un departamento de 40 personas (datos ficticios), de la idea a la puesta en marcha: sus piezas, quién ve qué y cómo se prueba, dónde debe vivir, si necesita IA dentro y la revisión final de seguridad y costes. Y un proyecto personal: vender un pack de plantillas propias con una pasarela de pago, todo en modo de prueba.',
  requisitos: [
    'Haber hecho el módulo 10 (dirigir agentes): ciclos, revisión con evidencia y especificación.',
    'Conocer lo básico de protección de datos de la lección 02.7 (minimizar y seudonimizar).',
    'Ninguna instalación: todo se puede practicar con Claude y datos ficticios.',
  ],
  diagnostico: [
    { l: '11-01', p: 'Una app oculta en pantalla los datos de otros equipos, pero el navegador los recibe. ¿Es seguro?',
      o: ['Sí, no se ven', 'No: lo que llega al navegador es legible; se protege en el servidor', 'Sí, con HTTPS', 'Depende del navegador'], c: 1 },
    { l: '11-02', p: '¿Qué clave de la base de datos puede estar en el código de la web?',
      o: ['La secreta', 'La publicable, con reglas activadas en todas las tablas', 'Las dos', 'Ninguna'], c: 1 },
    { l: '11-03', p: '¿Cuándo das acceso a quien ha pagado?',
      o: ['Cuando vuelve a la página de «gracias»', 'Cuando tu servidor recibe y verifica el aviso firmado de la pasarela', 'Cuando te escribe', 'Al pulsar «Comprar»'], c: 1 },
    { l: '11-04', p: 'Quieres probar esta semana una herramienta con tres compañeros. ¿Dónde?',
      o: ['Una web propia', 'Un artefacto de Claude compartido con ellos y datos ficticios', 'Power Apps para todo el departamento', 'Una hoja de cálculo pública'], c: 1 },
    { l: '11-05', p: 'Hay que avisar si más del 30 % de un equipo falta el mismo día. ¿Qué usas?',
      o: ['IA dentro de la app', 'Una regla fija', 'Un agente', 'Un modelo más potente'], c: 1 },
    { l: '11-06', p: 'El proveedor dice que su app es segura. ¿Qué necesitas para aceptarla?',
      o: ['Su reputación', 'Diez comprobaciones con evidencia y el coste de mantenerla', 'Una semana de uso', 'Un certificado cualquiera'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Lo que llega al navegador es legible: se protege en el servidor. Antes de encargar, nombra las piezas.',
      'Autenticación (quién eres) y autorización (qué ves): reglas en la base de datos, probadas con otros perfiles y sin sesión. A la IA, lo mínimo.',
      'Se cobra sin tocar tarjetas: página alojada, aviso firmado y modo de prueba.',
      'Prototipo en un artefacto, lo duradero en lo que TI aprueba; web propia solo si hay una razón.',
      'IA dentro solo donde una regla no basta, con plan B. Y nada está listo sin evidencia por punto, coste completo y responsable.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['Te piden «una app» y no sabes qué pedir', '11.1 · Cómo funciona una web o una app'],
      ['Varios perfiles deben ver cosas distintas', '11.3 · Varios usuarios'],
      ['Quieres cobrar por algo', '11.4 · Pasarelas de pago'],
      ['No sabes dónde debe vivir una herramienta', '11.5 · Apps para toda la empresa'],
      ['Te proponen poner IA en todo', '11.6 · ¿Depende de la IA?'],
      ['Tienes que firmar que una app está lista', '11.7 · Seguridad y costes'],
    ] },
  },
  proyecto: {
    titulo: 'La ficha técnica de una herramienta para tu equipo',
    enunciado: 'Elige una herramienta que tu equipo necesite (vacaciones y permisos, un panel de indicadores, un seguimiento de onboarding) y prepara la ficha con la que la encargarías y la aceptarías, con datos ficticios. Es la suma de los entregables del módulo, aplicada a una sola herramienta.',
    entrega: [
      'Las piezas y lo que es igual para todos frente a lo que cambia (11.1).',
      'La tabla de permisos, la prueba de ataque y lo que se envía a la IA (11.3).',
      'Dónde vivirá, con la alternativa descartada, y cómo se comparte el prototipo (11.5).',
      'Qué funciones son reglas y cuáles IA, con la ficha de dependencia (11.6).',
      'La auditoría de seguridad y costes en una página, con responsable y próxima revisión (11.7).',
    ],
    rubrica: [
      ['Piezas', '«Una web».', 'Piezas nombradas con su porqué.', 'Y dónde vive cada dato sensible.'],
      ['Acceso', 'Protección en la pantalla.', 'Reglas en la base de datos y prueba de ataque.', 'Y el dato sensible en su propio nivel de acceso.'],
      ['Plataforma', 'Web propia sin razón.', 'Decisión por usuarios, datos y duración.', 'Y camino del prototipo a lo aprobado, con TI.'],
      ['IA', 'IA en todo.', 'Reglas donde bastan; IA con plan B.', 'Y coste calculado con el volumen real.'],
      ['Aceptación', 'Por confianza.', 'Diez puntos con evidencia y coste completo.', 'Y responsable, suplente y próxima revisión.'],
    ],
    revisar: 'Actúa como responsable de TI y protección de datos que debe aprobar una herramienta interna de RR. HH. Evalúa mi ficha con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí las piezas, los permisos y la prueba de ataque, la plataforma, la decisión sobre IA y la auditoría]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta me harías antes de aprobarla.',
  },
};
