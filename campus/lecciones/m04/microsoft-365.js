// Lección 04.2 · Microsoft 365 — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: preparar con el conector la presentación de la nueva política de movilidad interna.
// Fuentes verificadas el 2026-11-27: Claude Help Center · Connect to Microsoft 365, Set up the Microsoft 365 connector y
// Microsoft 365 connector security guide (cuenta de trabajo: SharePoint, OneDrive, Outlook y Teams; personal: Outlook y OneDrive;
// escritura si el administrador la habilita; no guarda en caché el contenido de los archivos, pero los resultados que quedan
// en chats guardados se conservan; consentimiento de un administrador global de Entra; acceso condicional; etiquetas en beta).
window.LECCIONES_V5['04-02'] = {
  id: '04-02', modulo: '04', orden: 2, formato: 7,
  titulo: 'Microsoft 365',
  subtitulo: 'Que Claude busque y lea en SharePoint, OneDrive, Outlook y Teams, con tus permisos',
  minutos: 27, minPractica: 50, dominios: ['D4'],
  aprender: [
    ['Saber qué alcanza el conector', 'SharePoint, OneDrive, correo y calendario de Outlook, y chats y canales de Teams.'],
    ['Entender quién lo activa', 'Los propietarios de Claude y un administrador de Microsoft Entra.'],
    ['Usarlo en tu trabajo', 'Buscar documentos, resumir hilos y preparar borradores, sin sacar datos de donde están.'],
  ],

  apertura: {
    encargo: [
      'Mañana presentas al comité de dirección la <strong>nueva política de movilidad interna</strong>. Lo que necesitas está repartido: la política vigente y el borrador en el sitio de RR. HH. de SharePoint, un hilo de correo con Legal sobre los plazos de preaviso y las decisiones del canal de Teams del proyecto.',
      'Tu empresa tiene aprobado el conector de Microsoft 365. En el mismo sitio de SharePoint, en otra carpeta, están los <strong>expedientes de traslado</strong> de personas concretas, a los que tú tienes acceso por tu puesto.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo le pides a Claude que prepare el briefing?',
        o: [
          ['«Busca todo lo relacionado con movilidad interna y hazme un resumen»', false, 'Una búsqueda abierta puede traer los expedientes de traslado: Claude ve lo que tú ves.'],
          ['Acotando dónde buscar (sitio, carpeta, hilo y canal), con un enlace por dato y sin copiar casos individuales', true, 'El límite lo pones tú en el encargo. Lo verás hecho en la sesión 3.'],
          ['Descargando los documentos y adjuntándolos al chat, para controlar qué ve', false, 'Funciona, pero crea copias que nadie borra y pierdes el enlace a cada fuente.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué alcanza', minutos: 8,
      recuerda: { h: 'fuente',
        p: "Lo que necesitas está repartido en un documento, un hilo de correo y un canal. Según 01.1, ¿cómo llega Claude a saber lo que dicen?",
        r: "Solo si se lo das o lo alcanza con una herramienta. El conector es la forma de darle la fuente real, en su sitio, en lugar de describirla o copiarla a trozos." },
      titulo: 'Cuatro servicios, con tu cuenta de trabajo',
      pregunta: '¿Dónde puede buscar Claude con el conector?',
      problema: 'Para el briefing necesitas tres fuentes distintas: un documento, un hilo de correo y un canal de Teams. ¿Llega el conector a las tres?',
      idea: [
        'Con una <strong>cuenta de trabajo</strong>, el conector de Microsoft 365 llega a SharePoint, OneDrive, Outlook (correo y calendario) y Teams (chats y canales). Con una cuenta personal, solo a Outlook y OneDrive.',
        'Lo básico es <strong>buscar y leer</strong>. Si el administrador lo habilita, hay también herramientas de <strong>escritura</strong>: redactar y enviar correos, cambiar el calendario, crear archivos o publicar en Teams. La ventaja principal es trabajar <strong>donde ya están los documentos</strong>: cada dato llega con su enlace y no se crean copias.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Usos en RR. HH. (con cuenta de trabajo)', items: [
        ['SharePoint y OneDrive', 'Documentos y carpetas.', 'La política vigente y el borrador 2027'],
        ['Outlook', 'Correo y calendario.', 'El hilo con Legal sobre preavisos'],
        ['Teams', 'Chats y canales.', 'Las decisiones del canal del proyecto'],
      ] },
      porDentro: [
        'Las herramientas de lectura se apoyan en las búsquedas del propio Microsoft 365: Claude no recorre tu SharePoint carpeta por carpeta, pide resultados al servicio, igual que harías tú desde el buscador, y luego lee los que encajan.',
        'Por eso acotar funciona tan bien: un nombre de sitio, de carpeta, un asunto o un rango de fechas reducen los resultados a lo que importa, y con ellos lo que entra en el contexto de Claude.',
      ],
      dilo: {
        termino: 'Recuperación en origen', en: 'in-place retrieval',
        define: 'Forma de trabajar en la que la IA consulta la información en el sistema donde vive, en lugar de recibir copias de los documentos, de modo que cada dato conserva su enlace y sus permisos.',
        equipo: 'No hace falta descargar ni adjuntar: Claude busca en SharePoint y nos da el enlace de cada dato.',
        tecnico: 'El conector consulta Microsoft 365 en origen; los resultados llevan referencia al documento y respetan los permisos del usuario.',
        direccion: 'La información no sale de nuestros sistemas para trabajar con la IA, y cada dato es trazable a su documento.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Fuentes del briefing. ¿Dónde las buscará el conector?',
          cajas: ['SharePoint / OneDrive', 'Outlook', 'Teams'],
          items: [
            ['El borrador 2027 de la política de movilidad', 0, 'Documento del sitio de RR. HH.'],
            ['Lo acordado con Legal sobre plazos de preaviso', 1, 'Hilo de correo.'],
            ['Las decisiones pendientes del proyecto', 2, 'Canal de Teams.'],
            ['Un hueco para la reunión de seguimiento', 1, 'Calendario de Outlook.'],
          ] },
      ],
      llevate: 'Cuenta de trabajo: SharePoint, OneDrive, Outlook y Teams. Leer siempre; escribir solo si el administrador lo habilita.',
    },
    {
      id: 's2', corto: 'Quién y cómo', minutos: 9,
      titulo: 'Quién lo activa y cómo trata tus datos',
      pregunta: '¿Qué tiene que hacer TI y qué guarda el conector?',
      problema: 'Una compañera de otro departamento pregunta por qué ella no tiene el conector y si «Claude se queda con una copia de nuestros documentos».',
      idea: [
        'En la empresa, activarlo requiere a dos personas: un <strong>propietario</strong> de la cuenta de Claude, que lo habilita para la organización, y un <strong>administrador global de Microsoft Entra</strong>, que da un consentimiento único para el tenant. Sin ese paso de TI, nadie de la empresa lo tiene.',
        'Funciona con <strong>permisos delegados</strong> (lección 04.1): Claude solo ve lo que tú ya puedes ver. Según la guía de seguridad, el conector <strong>no guarda en caché el contenido de los archivos</strong>; eso sí, los resultados de las herramientas que quedan dentro de un chat guardado se conservan con el chat, igual que el resto de la conversación.',
      ],
      porDentro: [
        'Las peticiones del conector salen de los servidores de Anthropic. Por eso, la guía avisa de que algunas políticas de <strong>acceso condicional</strong> de Entra (por ubicación o red, o por frecuencia de inicio de sesión) no son compatibles y pueden bloquearlo; TI puede excluir los rangos de direcciones de Anthropic. Las de cumplimiento del dispositivo sí están soportadas.',
        'Para documentos especialmente delicados, los planes Enterprise tienen en beta el bloqueo según la <strong>etiqueta de confidencialidad</strong> del documento: si TI lo configura, Claude no puede leer lo que esté marcado como, por ejemplo, «Altamente confidencial».',
      ],
      dilo: {
        termino: 'Consentimiento de administrador', en: 'admin consent',
        define: 'Autorización que un administrador de identidad da una sola vez para toda la organización, para que una aplicación externa pueda solicitar acceso a los datos de los usuarios con sus permisos.',
        equipo: 'El conector lo activa TI una vez para toda la empresa; después cada uno entra con su cuenta.',
        tecnico: 'Requiere consentimiento de un Global Administrator de Entra en el tenant; las políticas de acceso condicional por ubicación deben excluir las IP de Anthropic.',
        direccion: 'TI controla si la IA puede acceder a Microsoft 365 y con qué reglas; no lo decide cada empleado.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'La compañera pregunta si Claude se queda con una copia de los documentos. ¿Qué le respondes?',
          o: [
            ['Sí: copia todo SharePoint para poder buscar', false, 'El conector consulta en origen; no copia el sitio.'],
            ['No guarda en caché el contenido de los archivos, pero lo que Claude lee en un chat queda en ese chat mientras se conserve', true, 'Es lo que dice la guía de seguridad: por eso conviene no pedir resultados que copien datos personales.'],
            ['No queda nada en ningún sitio', false, 'Los resultados que entran en un chat guardado se conservan con él.'],
          ] },
      ],
      llevate: 'Lo activan un propietario de Claude y un administrador de Entra. Permisos delegados; sin caché de archivos, pero lo que entra en un chat se queda en él.',
    },
    {
      id: 's3', corto: 'Usarlo bien', minutos: 10,
      recuerda: { h: 'verificar',
        p: "El briefing va al comité y Claude podría mezclar fuentes. Según 01.5, ¿qué le pides para poder comprobar cada dato?",
        r: "Una cita o un enlace por dato, y permiso para decir «no consta». Lo que llega a quien decide se comprueba a fondo, contra la fuente." },
      titulo: 'Acotar, citar y escribir solo borradores',
      pregunta: '¿Cómo escribo un encargo seguro con el conector?',
      problema: 'Ya tienes claro qué alcanza y cómo funciona. Ahora escribes el encargo del briefing, sabiendo que Claude podría llegar a los expedientes de traslado.',
      idea: [
        'Tres decisiones hacen seguro un encargo con Microsoft 365. <strong>Acotar</strong>: decir en qué sitio, carpeta, hilo, canal y fechas buscar. <strong>Citar</strong>: un enlace por dato, y que diga lo que no encuentra en lugar de suponerlo. Y <strong>escribir solo borradores</strong>: nada se envía ni se publica sin pasar por ti.',
        'Y una regla para los datos personales: pide expresamente que no los copie al resultado y que, si los ve, te diga dónde sin reproducirlos. Lo que tú puedes ver no siempre es lo que el comité debe recibir.',
      ],
      porDentro: [
        'Pedir el enlace de cada dato no es solo una cortesía: es la forma de <strong>verificar</strong>. Con el enlace, comprobar dos o tres datos contra su documento lleva un minuto, y detectas si Claude ha mezclado la versión vigente con el borrador.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Preparar la reunión de lanzamiento de la nueva política de movilidad interna',
        situacion: 'Tienes el conector aprobado y acceso a la carpeta de expedientes de traslado. Decides cómo pedir el briefing.',
        decisiones: [
          ['¿Conector o descargar y adjuntar?', 'Conector: los documentos ya están en SharePoint, Outlook y Teams, y así cada dato viene con su enlace. Descargar diez archivos crea copias que luego nadie borra.'],
          ['¿Cómo acoto la búsqueda?', 'Por sitio y carpeta (RR. HH. › Políticas › Movilidad), por asunto del hilo («Preaviso movilidad 2027») y por canal y fechas. Una búsqueda abierta podría traer los expedientes de traslado.'],
          ['¿Qué no debe salir?', 'Ningún nombre ni caso individual: el comité necesita qué cambia y por qué, no quién se ha trasladado. Lo pido explícitamente y que avise si encuentra datos personales, sin copiarlos.'],
          ['¿Escribo algo con el conector?', 'Solo un borrador del correo de convocatoria, que reviso y envío yo.'],
        ],
        resultado: { donde: 'chat', nombre: 'Briefing con fuentes · política de movilidad interna',
          texto: 'Prepárame un briefing de una página para presentar mañana al comité la nueva política de movilidad interna.\nBusca solo en:\n- SharePoint, sitio de RR. HH., carpeta Políticas › Movilidad: la política vigente y el borrador 2027.\n- Outlook: el hilo con asunto «Preaviso movilidad 2027».\n- Teams: el canal del proyecto de movilidad, mensajes desde el 1 de septiembre.\nQuiero:\n1. Los cinco cambios principales entre la política vigente y el borrador, cada uno con el enlace al apartado.\n2. Lo acordado con Legal sobre los plazos de preaviso, con fecha y enlace al correo.\n3. Las decisiones pendientes que aparecen en Teams, con enlace al mensaje.\nNo incluyas nombres ni casos individuales de traslados; si encuentras datos personales, dime dónde sin reproducirlos.\nSi algo no lo encuentras, dilo en lugar de suponerlo.\nAl final, un borrador del correo de convocatoria. No lo envíes.' },
        clave: 'buscar solo donde está lo necesario, exigir un enlace por dato y escribir solo borradores. Lo que Claude puede ver es todo lo que tú ves, así que el límite lo pones tú.',
      },
      dilo: {
        termino: 'Trazabilidad', en: 'traceability',
        define: 'Capacidad de seguir cada dato de un resultado hasta su fuente de origen (documento, mensaje, fecha), de modo que se pueda comprobar y auditar.',
        equipo: 'Cada dato del briefing lleva su enlace: si alguien pregunta, se comprueba en un clic.',
        tecnico: 'Exigimos referencias por afirmación y respuesta explícita de «no encontrado» para evitar inferencias sin fuente.',
        direccion: 'Todo lo que presentamos se puede comprobar en el documento original.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Un borrador de tu encargo. Una línea pone en riesgo los datos de personas. ¿Cuál?',
          lineas: [
            'Busca en SharePoint, sitio de RR. HH., carpeta Políticas › Movilidad.',
            'Cada cambio con el enlace al apartado de la política.',
            'Incluye ejemplos reales de traslados del último año para ilustrar cada cambio.',
            'Al final, un borrador del correo de convocatoria. No lo envíes.',
          ],
          fallo: 2,
          porque: 'Pide justo lo que no debe salir: casos individuales de la carpeta de expedientes.',
          arreglo: 'Pedir ejemplos inventados o agregados, y que no copie datos personales.' },
      ],
      llevate: 'Acota dónde busca, exige un enlace por dato y escribe solo borradores. Y nunca pidas resultados que copien datos personales.',
    },
  ],

  taller: {
    intro: 'Primero, una petición abierta para acotar. Después, el briefing de una reunión tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Acota esta petición para usar el conector con seguridad.',
        original: 'Busca en Microsoft 365 todo sobre el teletrabajo y dime qué ha cambiado.',
        modelo: 'Busca en SharePoint, sitio de RR. HH., carpeta Políticas › Teletrabajo, la política vigente y la anterior.\nResume en 5 puntos qué ha cambiado, cada uno con el enlace al apartado de cada versión.\nSi algo no lo encuentras, dilo en lugar de suponerlo.\nNo incluyas datos de personas concretas.',
        mira: [
          '«Todo» se cambia por un sitio, una carpeta y dos documentos.',
          'Cada punto con su enlace.',
          'Permite «no lo encuentro».',
          'Excluye los datos personales.',
        ] },
    ],
  },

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

  errores: [
    ['Búsquedas abiertas en todo el tenant.', 'Acotar por sitio, carpeta, hilo, canal o fechas.'],
    ['Envíos sin revisar.', 'Solo borradores; el envío es tuyo.'],
    ['Resultados sin fuente.', 'Enlace a cada documento o mensaje.'],
    ['Copiar datos personales al resultado.', 'Solo agregados; que avise sin reproducirlos.'],
  ],
  esencial: {
    resumen: [
      'Cuenta de trabajo: SharePoint, OneDrive, Outlook (correo y calendario) y Teams. Personal: Outlook y OneDrive.',
      'Permisos delegados: Claude ve lo que tú ves. No guarda en caché los archivos; lo que entra en un chat se queda en él.',
      'Activación: un propietario de Claude y un administrador global de Entra. Escritura solo si el administrador la habilita.',
      'Encargo seguro: acotar, un enlace por dato, solo borradores y sin datos personales.',
    ],
    tabla: { titulo: 'Con Microsoft 365, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Necesitas encontrar un documento', 'Búsqueda acotada con el conector.'],
      ['Necesitas resumir un hilo o un canal', 'Lectura con fuentes enlazadas.'],
      ['Hay que enviar algo', 'Borrador, revisión y envío tuyo.'],
      ['Los documentos tienen datos personales', 'Que no los copie al resultado; solo agregados.'],
      ['El conector no funciona desde fuera de la red', 'Lo revisa TI (políticas de acceso condicional).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Búsqueda acotada en Microsoft 365', uso: 'Encontrar y resumir documentos o hilos.',
        texto: 'Busca en [SharePoint: sitio / carpeta · Outlook: remitente, asunto · Teams: canal] entre [fechas] lo relacionado con [tema].\nResume [qué quiero saber] en [n] puntos.\nCada punto con el enlace al documento o mensaje de origen.\nSi algo no lo encuentras, dilo en lugar de suponerlo.\nNo copies datos personales; si aparecen, indícalo sin reproducirlos.' },
    ],
  },
  repaso: [
    ['¿Qué servicios alcanza el conector con una cuenta de trabajo?', 'SharePoint, OneDrive, Outlook (correo y calendario) y Teams.'],
    ['¿Qué significa «permisos delegados»?', 'Que Claude solo puede ver lo que el usuario ya puede ver.'],
    ['¿Quién tiene que activarlo en la empresa?', 'Un propietario de la cuenta de Claude y un administrador global de Microsoft Entra.'],
    ['¿Guarda el conector copia de los documentos?', 'No guarda en caché el contenido de los archivos, pero los resultados que entran en un chat guardado se conservan con él.'],
  ],
  masAlla: [
    ['Cuentas personales', 'Con una cuenta personal de Microsoft, el conector llega a Outlook y OneDrive, y las herramientas de escritura vienen incluidas sin paso de administrador; se pueden desactivar en los permisos de herramientas.'],
    ['Acceso condicional', 'La guía de seguridad indica que las políticas por ubicación o red y por frecuencia de inicio de sesión no son compatibles, porque Entra ve las peticiones como procedentes de Anthropic; TI puede excluir esos rangos. Las de cumplimiento del dispositivo sí funcionan.'],
    ['Etiquetas de confidencialidad', 'En planes Enterprise existe, en beta, el bloqueo de documentos según su etiqueta de confidencialidad.'],
  ],
  glosario: [
    ['Permisos delegados', 'La aplicación actúa con los permisos del usuario que ha iniciado sesión.'],
    ['Microsoft Entra', 'Servicio de identidad de Microsoft donde se gestionan accesos y consentimientos.'],
    ['Consentimiento de administrador', 'Autorización única para toda la organización a una aplicación externa.'],
    ['Trazabilidad', 'Poder seguir cada dato hasta su documento de origen.'],
  ],
  fuentes: [
    ['Claude Help Center · Connect to Microsoft 365', 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365'],
    ['Claude Help Center · Set up the Microsoft 365 connector', 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector'],
    ['Claude Help Center · Microsoft 365 connector security guide', 'https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide'],
  ],
};
