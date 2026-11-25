// Lección 04.2 · Microsoft 365 (formato v5: solo datos)
// Fuentes: Claude Help Center · Connect to Microsoft 365, Set up the Microsoft 365 connector y Security guide (verificadas el 2026-11-25).
window.LECCIONES_V5['04-02'] = {
  id: '04-02', modulo: '04', orden: 2,
  titulo: 'Microsoft 365',
  subtitulo: 'Que Claude busque y lea en SharePoint, OneDrive, Outlook y Teams, con tus permisos',
  minutos: 20, minPractica: 20, dominios: ['D4'],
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
  ],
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
