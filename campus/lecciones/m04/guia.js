// Guía del módulo 04 (formato v7, 2026-11-27): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['04'] = {
  porque: [
    'Hasta ahora, Claude trabajaba con lo que le pegabas o adjuntabas. Este módulo trata de llevarlo donde están tus datos: el correo, SharePoint, Excel, PowerPoint, una carpeta de tu ordenador o la base de datos de RR. HH. Es donde la IA empieza a ahorrar horas de verdad.',
    'Y es también donde aparecen los riesgos reales: Claude ve lo que tú ves, puede escribir y enviar, y lee contenido que no has escrito. El criterio de este módulo (acceso mínimo, aprobación para lo que sale de tu mano, límites en el propio sistema) es lo que te permitirá proponer estas herramientas a tu empresa con argumentos que TI y protección de datos acepten.',
  ],
  caso: 'Seis situaciones de un departamento de RR. HH.: el buzón de candidaturas de selección, la presentación de la nueva política de movilidad interna, el Excel de plantilla que alimenta Power BI, el dossier de horas extra para el comité, la réplica de la base de datos de RR. HH. y una semana de cierre trimestral que agota el límite de uso. En la ampliación, una cifra para dirección y una medida DAX.',
  requisitos: [
    'Haber hecho los módulos 02 y 03, o al menos sus diagnósticos.',
    'Saber qué conectores, complementos de Office y permisos de Claude con archivos (carpetas, Auto) tiene aprobados tu empresa (o a quién preguntarlo).',
    'Para practicar: exportaciones ficticias con la forma de las del sistema de RR. HH., nunca datos reales.',
  ],
  diagnostico: [
    { l: '04-01', p: 'Conectas el correo a Claude. ¿Qué ajuste das a «enviar correo»?',
      o: ['Permitir siempre', 'Necesita aprobación', 'Da igual', 'No se puede ajustar'], c: 1 },
    { l: '04-02', p: 'Con el conector de Microsoft 365, ¿qué puede ver Claude?',
      o: ['Todo el tenant de la empresa', 'Lo mismo que tú puedes ver', 'Solo tu OneDrive', 'Solo lo que adjuntes'], c: 1 },
    { l: '04-03', p: 'Hay que añadir un mes a un Excel del que dependen otros informes. ¿Qué haces?',
      o: ['Pedir un Excel nuevo en el chat', 'Trabajar dentro con el complemento, sin tocar su estructura y con copia', 'Copiar los datos a mano', 'Pasarlo a CSV'], c: 1 },
    { l: '04-04', p: 'Primera tarea de Claude con archivos y datos de personas. ¿Qué acceso y permiso?',
      o: ['Documentos entero y saltar aprobaciones', 'Carpeta dedicada con copias y aprobación manual', 'Sin carpeta', 'Aprobación automática siempre'], c: 1 },
    { l: '04-05', p: 'Vas a conectar un servidor MCP a la base de datos de RR. HH. ¿Con qué credenciales?',
      o: ['Tu usuario personal', 'Una cuenta de servicio de solo lectura sobre vistas agregadas', 'La del administrador', 'Ninguna'], c: 1 },
    { l: '04-06', p: '¿Qué consume más uso?',
      o: ['Una conversación nueva bien planteada', 'Una conversación de horas con muchas correcciones y conectores activos', 'Usar proyectos', 'Mensajes largos y completos'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Un conector actúa con tus permisos: leer, permitir siempre; escribir o enviar, con aprobación; lo innecesario, bloqueado.',
      'Trabaja donde están los datos (Microsoft 365, complementos de Office) acotando la búsqueda y con un enlace por dato.',
      'Un archivo que otros usan se cambia por dentro, sin tocar su estructura; las cifras pasan de una aplicación a otra sin copiarlas a mano.',
      'Claude con archivos y los servidores MCP, con acceso mínimo: carpeta dedicada, permiso Manual al principio y credenciales de solo lectura en el sistema.',
      'El contenido externo puede traer instrucciones escondidas, y el uso depende del contexto: higiene de contexto en cada conversación.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['No sabes qué ajuste dar a las herramientas de un conector', '04.1 · Conectores y permisos'],
      ['La búsqueda en SharePoint trae lo que no debe', '04.2 · Microsoft 365'],
      ['Un archivo nuevo ha roto un informe que dependía del anterior', '04.3 · Excel, Word y PowerPoint'],
      ['Un encargo largo sale mal y no lo ves hasta el final', '04.4 · Claude con tus archivos'],
      ['Te proponen conectar un servidor encontrado en internet', '04.5 · MCP por dentro'],
      ['Llegas al límite de uso a mitad de semana', '04.6 · Uso eficiente'],
    ] },
  },
  proyecto: {
    titulo: 'La propuesta de conexión de un proceso de tu equipo',
    enunciado: 'Elige un proceso de tu equipo que hoy obliga a copiar datos entre sistemas (el briefing mensual para dirección, el dossier del comité, la actualización del cuadro de mando) y diseña cómo conectar Claude a esos datos de forma segura. Es la propuesta que llevarías a tu responsable y a TI. Datos ficticios.',
    entrega: [
      'Qué conectores, complementos o servidores MCP usaría y con qué ajuste cada herramienta (04.1, 04.5).',
      'El encargo acotado con fuentes, para Microsoft 365 o para el archivo del equipo (04.2, 04.3).',
      'La parte de varios pasos como encargo a Claude con archivos, con carpeta, permiso y punto de revisión (04.4).',
      'Las credenciales y límites en los propios sistemas, y qué datos personales quedan fuera.',
      'Los hábitos de uso para que el proceso quepa en el plan (04.6).',
    ],
    rubrica: [
      ['Acceso', 'Todo conectado con permisos amplios.', 'Mínimo privilegio por herramienta.', 'Y límites también en el sistema (cuentas de solo lectura, vistas).'],
      ['Escritura', 'Envía o modifica sin control.', 'Todo lo que sale, con aprobación.', 'Y explica la defensa ante la inyección de instrucciones.'],
      ['Datos', 'Datos personales sin control.', 'Búsquedas acotadas y sin copiar datos personales.', 'Y cada cifra con su enlace o su celda de origen.'],
      ['Agente', 'Encargo vago a Claude.', 'Carpeta dedicada, permiso Manual y punto de revisión.', 'Y cuándo ganaría autonomía.'],
      ['Viabilidad', 'No dice quién aprueba qué.', 'Identifica lo que debe aprobar TI.', 'Y cómo cabe en el plan de uso.'],
    ],
    revisar: 'Actúa como comité formado por TI, protección de datos y la dirección de RR. HH., que debe aprobar esta propuesta. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<propuesta>\n[pega aquí los conectores y ajustes, los encargos, la tarea de Claude con archivos, las credenciales y los hábitos de uso]\n</propuesta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, di qué condición pondríais para aprobarla.',
  },
};
