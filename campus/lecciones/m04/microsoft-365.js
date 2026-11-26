// Lección 04.2 · Microsoft 365 (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuentes: Claude Help Center · Connect to Microsoft 365, Set up the Microsoft 365 connector y Security guide (verificadas el 2026-11-25).
window.LECCIONES_V5['04-02'] = {
  id: '04-02', modulo: '04', orden: 2,
  titulo: 'Microsoft 365',
  subtitulo: 'Que Claude busque y lea en SharePoint, OneDrive, Outlook y Teams, con tus permisos',
  minutos: 25, minPractica: 50, dominios: ['D4'],
  aprender: [
    ['Saber qué alcanza el conector', 'SharePoint, OneDrive, correo y calendario de Outlook, y chats y canales de Teams.'],
    ['Entender quién lo activa', 'Los propietarios de Claude y un administrador de Microsoft Entra.'],
    ['Usarlo en tu trabajo', 'Buscar documentos, resumir hilos y preparar borradores, sin sacar datos de donde están.'],
  ],
  idea: {
    texto: [
      'Con una cuenta de trabajo, el conector de Microsoft 365 permite a Claude <strong>buscar y leer</strong> en SharePoint, OneDrive, el correo y el calendario de Outlook, y los chats y canales de Teams. Si el administrador lo permite, también tiene herramientas de <strong>escritura</strong>: redactar o enviar correos, cambiar el calendario, crear archivos o publicar en Teams.',
      'Funciona con <strong>permisos delegados</strong>: Claude solo ve lo que tú ya puedes ver. Según su guía de seguridad, el conector hace de intermediario y no guarda una copia del contenido de los archivos. Para activarlo en la empresa hacen falta dos personas: un propietario de la cuenta de Claude y un administrador global de Microsoft Entra, que da un consentimiento único para la organización.',
    ],
    visual: { tipo: 'tabla', titulo: 'Usos en RR. HH. (con cuenta de trabajo)', ancho: 640, cab: ['Servicio', 'Ejemplo'], filas: [
      ['SharePoint / OneDrive', 'Encontrar la última versión de la política de teletrabajo y resumir los cambios'],
      ['Outlook', 'Resumir el hilo con el comité sobre la definición de absentismo'],
      ['Calendario', 'Ver huecos comunes para la reunión de seguimiento de la encuesta'],
      ['Teams', 'Recoger las decisiones del canal del proyecto de clima'],
    ] },
  },
  pasos: [
    ['Comprueba si está aprobado', 'Pregunta a TI si el conector está activado para tu organización.'],
    ['Actívalo en la conversación', 'Menú «+» › Conectores › Microsoft 365, solo cuando la tarea lo necesite.'],
    ['Pide buscar y leer', 'Con nombres de documentos, carpetas, remitentes o fechas para acotar.'],
    ['Escritura con aprobación', 'Borradores y envíos, siempre revisados por ti antes de salir.'],
    ['Cita la fuente', 'Pide el enlace al documento o mensaje del que sale cada dato.'],
  ],
  regla: 'el conector <strong>busca donde ya están los documentos</strong>; tú decides qué sale de tu mano.',
  resuelto: {
    titulo: 'Preparar la reunión de lanzamiento de la nueva política de movilidad interna',
    situacion: 'Mañana presentas al comité de dirección la nueva política de movilidad interna. Lo que necesitas está repartido: la política vigente y el borrador nuevo en el sitio de RR. HH. de SharePoint, un hilo de correo con Legal sobre los plazos de preaviso y las decisiones del canal de Teams del proyecto. Tu empresa tiene el conector aprobado. En el mismo sitio hay una carpeta con expedientes de traslado de personas concretas.',
    decisiones: [
      ['¿Conector o descargar y adjuntar?', 'Conector: los documentos ya están en SharePoint, Outlook y Teams, y así cada dato viene con su enlace. Descargar diez archivos para adjuntarlos crea copias que luego nadie borra.'],
      ['¿Cómo acoto la búsqueda?', 'Por sitio y carpeta (RR. HH. › Políticas › Movilidad), por asunto del hilo («Preaviso movilidad 2027») y por canal y fechas. Una búsqueda abierta en toda la empresa podría traer los expedientes de traslado, a los que tengo acceso.'],
      ['¿Qué no debe salir?', 'Ningún nombre ni caso individual: el comité necesita qué cambia y por qué, no quién se ha trasladado. Lo pido explícitamente y que avise si encuentra datos personales, sin copiarlos.'],
      ['¿Escribo algo con el conector?', 'Solo un borrador del correo de convocatoria, que reviso y envío yo. Nada se envía ni se publica en Teams sin pasar por mí.'],
    ],
    resultado: { donde: 'chat', nombre: 'Briefing con fuentes · política de movilidad interna',
      texto: 'Prepárame un briefing de una página para presentar mañana al comité la nueva política de movilidad interna.\nBusca solo en:\n- SharePoint, sitio de RR. HH., carpeta Políticas › Movilidad: la política vigente y el borrador 2027.\n- Outlook: el hilo con asunto «Preaviso movilidad 2027».\n- Teams: el canal del proyecto de movilidad, mensajes desde el 1 de septiembre.\nQuiero:\n1. Los cinco cambios principales entre la política vigente y el borrador, cada uno con el enlace al apartado.\n2. Lo acordado con Legal sobre los plazos de preaviso, con fecha y enlace al correo.\n3. Las decisiones pendientes que aparecen en Teams, con enlace al mensaje.\nNo incluyas nombres ni casos individuales de traslados; si encuentras datos personales, dime dónde sin reproducirlos.\nSi algo no lo encuentras, dilo en lugar de suponerlo.\nAl final, un borrador del correo de convocatoria. No lo envíes.' },
    clave: 'tres decisiones hacen el prompt seguro: buscar solo donde está lo necesario, exigir un enlace por dato y escribir solo borradores. Lo que Claude puede ver es todo lo que tú ves, así que el límite lo pones tú.',
  },
  antesDespues: [
    ['Descargar diez documentos de SharePoint para adjuntarlos al chat.',
     '«Busca en el sitio de RR. HH. la política de teletrabajo vigente y la anterior, y resume qué ha cambiado con enlace a cada documento».',
     'Trabajar donde están los datos'],
    ['Leer 40 correos para saber qué se decidió.',
     '«Resume las decisiones del hilo "Definición absentismo 2026" con fecha y quién lo propuso, y enlaza los correos clave».',
     'Resumir con fuente'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Necesitas encontrar un documento', 'Búsqueda con el conector.'],
    ['Necesitas resumir un hilo o un canal', 'Lectura con fuentes enlazadas.'],
    ['Hay que enviar algo', 'Borrador, revisión y envío tuyo.'],
    ['Los documentos tienen datos personales', 'Que no los copie al resultado; solo agregados.'],
    ['El conector no funciona desde fuera de la red', 'Lo revisa TI (políticas de acceso condicional).'],
  ] },
  alarma: 'que Claude pueda ver lo que tú ves incluye carpetas con expedientes, nóminas o evaluaciones si tienes acceso. Acota siempre la búsqueda y no pidas resultados que copien datos personales.',
  errores: [
    ['Búsquedas abiertas en todo el tenant.', 'Acotar por sitio, carpeta o fecha.'],
    ['Envíos sin revisar.', 'Aprobación siempre.'],
    ['Resultados sin fuente.', 'Enlace a cada documento o mensaje.'],
    ['Copiar datos personales al resultado.', 'Solo agregados.'],
  ],
  practica: [
    ['Busca con fuente', 'Si tu empresa lo tiene aprobado, pide encontrar un documento de procedimiento y resumirlo con enlace. Si no, escribe el prompt para cuando lo tengas.', 10],
    ['Resume un hilo', 'Pide las decisiones de un hilo de correo con fecha y enlace.', 10],
    ['Mapa de dónde está cada cosa', 'Para un proceso tuyo (onboarding, por ejemplo), apunta en qué sitio, carpeta, hilo o canal vive cada documento. Es lo que te permitirá acotar.', 10],
  ],
  entregable: {
    titulo: 'Un briefing con fuentes desde Microsoft 365',
    enunciado: 'Elige una reunión o decisión real de tu trabajo que necesite información repartida entre SharePoint, Outlook y Teams, y escribe el prompt para preparar su briefing con el conector. Si tu empresa lo tiene aprobado, ejecútalo; si no, déjalo listo y simula el resultado con documentos ficticios. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El prompt completo, con dónde busca, qué quiere y qué no debe salir.',
      'El resultado (real o simulado) con sus enlaces.',
      'Qué comprobaste a mano: al menos dos datos contra su documento de origen.',
    ],
    rubrica: [
      ['Acotación', 'Busca en toda la empresa.', 'Limita por sitio, carpeta, hilo, canal o fechas.', 'Y explica qué carpetas sensibles a las que tiene acceso quedan fuera.'],
      ['Fuentes', 'Resultado sin enlaces.', 'Cada dato con su enlace.', 'Y pide que diga lo que no encuentra en lugar de suponerlo.'],
      ['Datos personales', 'No dice nada.', 'Pide no copiar datos personales.', 'Y que avise de dónde los ha visto sin reproducirlos.'],
      ['Escritura', 'Deja que envíe o publique.', 'Solo borradores, que revisa la persona.', 'Y nombra quién envía y cuándo.'],
      ['Verificación', 'Se fía del resultado.', 'Comprueba dos datos contra su origen.', 'Y corrige el prompt con lo que encontró mal.'],
    ],
    revisar: 'Actúa como un responsable de protección de datos que revisa cómo se usa un conector de IA con acceso a SharePoint, Outlook y Teams. Evalúa mi prompt y su resultado con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<briefing>\n[pega aquí el prompt, el resultado y lo que comprobaste a mano]\n</briefing>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué podría traer la búsqueda que no debería.\nNo reescribas el prompt: señala.',
  },
  esencial: {
    resumen: [
      'Cuenta de trabajo: SharePoint, OneDrive, Outlook (correo y calendario) y Teams.',
      'Permisos delegados: Claude ve lo que tú ves; no guarda copia del contenido.',
      'Activación: propietario de Claude + administrador global de Entra.',
      'Escritura solo si el administrador la habilita, y con tu aprobación.',
    ],
    tabla: { titulo: 'Qué puede hacer', cab: ['Tipo', 'Ejemplos'], filas: [
      ['Leer', 'Buscar archivos, leer correos, ver calendario, leer Teams'], ['Escribir (si se habilita)', 'Borradores, envíos, eventos, archivos, mensajes'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Búsqueda acotada en Microsoft 365', uso: 'Encontrar y resumir documentos o hilos.',
        texto: 'Busca en [SharePoint: sitio / OneDrive: carpeta / Outlook: remitente, asunto] entre [fechas] lo relacionado con [tema].\nResume [qué quiero saber] en [n] puntos.\nCada punto con el enlace al documento o mensaje de origen.\nNo copies datos personales; si aparecen, indícalo sin reproducirlos.' },
    ],
  },
  repaso: [
    ['¿Qué servicios alcanza el conector con una cuenta de trabajo?', 'SharePoint, OneDrive, Outlook (correo y calendario) y Teams.'],
    ['¿Qué significa «permisos delegados»?', 'Que Claude solo puede ver lo que el usuario ya puede ver.'],
    ['¿Quién tiene que activarlo en la empresa?', 'Un propietario de la cuenta de Claude y un administrador global de Microsoft Entra.'],
  ],
  masAlla: [
    ['Cuentas personales', 'Con una cuenta personal de Microsoft (planes individuales) el conector llega a Outlook y OneDrive, pero no a SharePoint ni Teams.'],
    ['Acceso condicional', 'El centro de ayuda avisa de que algunas políticas de acceso condicional (por ubicación o frecuencia de inicio de sesión) bloquean el conector porque las peticiones salen de direcciones de Anthropic; TI puede excluir esos rangos.'],
    ['Etiquetas de confidencialidad', 'En planes de empresa existe, en beta, el bloqueo de documentos según su etiqueta de confidencialidad.'],
  ],
  glosario: [
    ['Permisos delegados', 'La aplicación actúa con los permisos del usuario que ha iniciado sesión.'],
    ['Microsoft Entra', 'Servicio de identidad de Microsoft donde se gestionan accesos y consentimientos.'],
  ],
  fuentes: [
    ['Claude Help Center · Connect to Microsoft 365', 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365'],
    ['Claude Help Center · Set up the Microsoft 365 connector', 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector'],
    ['Claude Help Center · Microsoft 365 connector security guide', 'https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide'],
  ],
};
