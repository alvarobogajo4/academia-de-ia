// Lección 09.5 · Qué pasa cuando creas y publicas un HTML (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuentes: OWASP XSS Prevention Cheat Sheet, MDN (CSP y Subresource Integrity), Claude Docs · Authentication; caso real: este campus (verificadas el 2026-11-25).
window.LECCIONES_V5['09-05'] = {
  id: '09-05', modulo: '09', orden: 5,
  titulo: 'Qué pasa cuando publicas un HTML',
  subtitulo: 'Las páginas que crea la IA son programas: dónde viven, quién las ve, qué llevan dentro y cómo se protegen',
  minutos: 30, minPractica: 55, dominios: ['D4', 'D5'],
  aprender: [
    ['Saber dónde vive y quién la ve', 'Archivo local, artefacto, alojamiento web o intranet: cada uno con su público.'],
    ['Saber qué lleva dentro', 'Todo lo que hay en la página, incluidos datos y claves, lo puede leer quien la abre.'],
    ['Protegerla', 'Nada de datos ni claves en la página, scripts de terceros controlados y texto ajeno escapado.'],
  ],
  idea: {
    texto: [
      'Cuando Claude te crea un cuadro de mando o una herramienta en HTML, no es un documento: es un <strong>programa que se ejecuta en el navegador</strong> de quien lo abre. Tres preguntas lo cambian todo. <strong>¿Dónde vive?</strong> Un archivo en tu ordenador solo lo ves tú; publicado en un alojamiento web o como enlace compartido, lo puede abrir cualquiera que tenga la dirección. <strong>¿Qué lleva dentro?</strong> Todo lo que está en el HTML (datos incrustados, claves, comentarios) se puede leer con «ver código fuente», aunque no se vea en pantalla. <strong>¿Qué carga de fuera?</strong> Los scripts de terceros se ejecutan con el mismo poder que tu página.',
      'Los riesgos clásicos tienen nombre. <strong>XSS</strong>: si la página pinta como HTML un texto que viene de fuera (un comentario, el contenido de un correo), ese texto puede ejecutar código; OWASP lo resume en una regla: el texto ajeno se escribe como texto, nunca como HTML. <strong>Cadena de suministro</strong>: un script cargado de una CDN puede cambiar; el atributo integrity (SRI) hace que el navegador lo rechace si no coincide. Y la <strong>CSP</strong> es una cabecera que dice al navegador qué puede cargar y ejecutar la página. La clave de una API, nunca en el navegador.',
    ],
    visual: { tipo: 'tabla', titulo: 'Dónde vive tu HTML y quién lo ve', ancho: 680, cab: ['Dónde', 'Quién lo ve', '¿Datos de la empresa?'], filas: [
      ['Archivo en tu ordenador', 'Tú (y quien reciba el archivo)', 'Solo si el equipo y el envío están aprobados'],
      ['Artefacto o enlace compartido de una herramienta de IA', 'Quien tenga el enlace, según cómo se comparta', 'Solo en las herramientas aprobadas por la empresa'],
      ['Alojamiento web público (GitHub Pages, Cloudflare…)', 'Cualquiera con la dirección', 'Nunca'],
      ['Intranet o SharePoint de la empresa', 'Personas con permiso', 'Sí, según la política'],
    ] },
  },
  pasos: [
    ['Decide dónde vivirá antes de crearla', 'Y, con eso, qué datos puede llevar.'],
    ['Saca los datos de la página', 'Mejor que la página los pida a un servicio con control de acceso que incrustarlos.'],
    ['Nada de claves en el HTML', 'Las llamadas con clave, desde un servidor.'],
    ['Controla los scripts de terceros', 'Versión fija, CDN de confianza y, si se puede, integrity (SRI).'],
    ['Escapa todo texto ajeno', 'Mostrar como texto lo que viene de usuarios, correos o archivos; y una CSP si la publicas.'],
  ],
  regla: 'un HTML publicado es <strong>público en todo lo que contiene</strong>: sin datos, sin claves, con scripts controlados y el texto ajeno escapado.',
  resuelto: {
    titulo: 'Llevar la guía de bienvenida en HTML a la intranet y a Teams',
    situacion: 'Con Claude has creado una guía interactiva de bienvenida para las nuevas incorporaciones: un HTML con el primer día, la primera semana, a quién preguntar cada cosa y un buscador de dudas. No lleva datos de personas. Tu responsable quiere verla en la página de onboarding de la intranet de SharePoint y como pestaña en el canal de Teams de nuevas incorporaciones.',
    decisiones: [
      ['¿La subo a una biblioteca de documentos?', 'No funciona como esperas: SharePoint Online trabaja por defecto con un manejo estricto de archivos y un .html con código se descarga o se muestra como contenido en vez de ejecutarse. La guía de Microsoft menciona renombrarlo a .aspx, pero exige permisos de administración del sitio: es una decisión de TI, no un truco para hacer por tu cuenta.'],
      ['¿Y el elemento web «Insertar»?', 'Es la vía buena, con condiciones: solo inserta contenido de los dominios que el administrador permite (configuración de seguridad de campos HTML), y Microsoft desaconseja permitir cualquier dominio. Lo que se inserta es un iframe con una dirección HTTPS, así que la guía tiene que estar alojada en un servidor que TI apruebe.'],
      ['¿Y en Teams?', 'Una pestaña «Sitio web» con la misma dirección. Microsoft avisa de que algunos sitios impiden que se los incruste, y en ese caso Teams ofrece abrirla en el navegador. Hay que probarlo antes de anunciarlo.'],
      ['¿Qué le llevo a TI?', 'Una petición que puedan aprobar rápido: qué es, que no lleva datos personales ni claves, qué scripts externos carga, quién la mantiene y qué necesito de ellos (alojamiento HTTPS y dominio permitido). Y una alternativa si dicen que no: rehacerla con elementos web nativos de SharePoint o con Power Apps.'],
    ],
    resultado: { nombre: 'Solicitud a TI · publicar la guía de bienvenida en la intranet',
      texto: 'Asunto: Publicar la guía de bienvenida (HTML) en la página de onboarding de SharePoint y en Teams\n\nQué es: una guía interactiva para nuevas incorporaciones (primer día, primera semana, contactos por tema y buscador de dudas). Un solo archivo HTML, creado con Claude y revisado por RR. HH.\nDatos: no contiene datos de personas ni de la empresa no publicables en la intranet. Sin claves, tokens ni contraseñas (revisado con «ver código fuente»).\nCódigo: carga [librería] desde [CDN] con versión exacta; el texto del buscador se muestra escapado.\nQué necesito:\n1. Alojarla en un servidor HTTPS aprobado por TI.\n2. Añadir ese dominio a los permitidos para insertar contenido en el sitio de onboarding (seguridad de campos HTML).\n3. Insertarla con el elemento web «Insertar» y como pestaña «Sitio web» en el canal de nuevas incorporaciones.\nResponsable del contenido: [nombre], RR. HH. Revisión: cada trimestre o cuando cambie el proceso.\nSi no es posible: la rehacemos con elementos web nativos de SharePoint o con Power Apps; dime cuál preferís.' },
    clave: 'en una empresa, publicar no es subir un archivo: es pedir a TI un alojamiento y un permiso, con todo lo que necesitan para decir que sí. La lista de seguridad de esta lección es lo que hace que lo aprueben.',
  },
  antesDespues: [
    ['Un cuadro de mando de absentismo en HTML con los datos de 300 empleados incrustados, subido a un alojamiento gratuito «solo con el enlace».',
     'Datos agregados por área, sin personas; publicado en SharePoint con permisos del equipo. Y, si debe ser web, que cargue los datos de un servicio con inicio de sesión.',
     'Un enlace no es un permiso'],
    ['Un buscador de políticas que pinta las respuestas con innerHTML.',
     'Escapar el texto antes de pintarlo (en este campus, la función esc) y limitar con CSP lo que la página puede ejecutar.',
     'El texto ajeno, como texto'],
  ],
  decision: { cab: ['Si la página…', 'Haz esto'], filas: [
    ['Muestra datos personales', 'Que no los lleve dentro: servicio con inicio de sesión y reglas por usuario.'],
    ['Necesita llamar a una API con clave', 'Llamada desde un servidor, nunca desde el navegador.'],
    ['Carga librerías de una CDN', 'Versión exacta, CDN de confianza y SRI.'],
    ['Pinta texto que viene de fuera', 'Escaparlo o usar APIs que lo traten como texto.'],
    ['Va a ser pública', 'Cabeceras de seguridad (CSP, X-Frame-Options…).'],
  ] },
  alarma: 'la frase «nadie va a encontrar el enlace» no es seguridad. Los enlaces se reenvían, se indexan y quedan en historiales. Si una página contiene algo que no puede ser público, no la publiques en un sitio público.',
  errores: [
    ['Datos de empleados incrustados en el HTML.', 'Datos fuera, con control de acceso.'],
    ['Claves en el JavaScript.', 'Servidor y gestor de secretos.'],
    ['Scripts de cualquier CDN sin versión fija.', 'Versión exacta y SRI.'],
    ['innerHTML con texto ajeno.', 'Escapar siempre.'],
    ['Confiar en que el enlace es secreto.', 'Permisos reales.'],
  ],
  practica: [
    ['Inspecciona una página', 'Abre un HTML que te haya generado Claude, pulsa «ver código fuente» y busca datos, claves o comentarios que no deberían estar.', 10],
    ['Estudia este campus', 'Mira cómo lo hace esta academia: lecciones en un almacén privado con inicio de sesión, función esc para el texto, versiones fijas de scripts y el archivo _headers que genera herramientas/construir_web.py.', 10],
    ['Tu lista de publicación', 'Aplica la plantilla a la próxima página que vayas a compartir.', 5],
    ['Averigua las reglas de tu intranet', 'Pregunta a TI (o mira en tu sitio, si eres propietario) qué dominios se pueden insertar y quién los aprueba.', 10],
  ],
  entregable: {
    titulo: 'La solicitud a TI para publicar un HTML tuyo',
    enunciado: 'Elige una página HTML que hayas creado o quieras crear con Claude para tu equipo (una guía, un simulador, un panel sin datos personales) y prepara la solicitud a TI para publicarla en la intranet o en Teams, como en el ejemplo. Antes, pasa la lista de seguridad de la lección. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Qué es la página, para quién y qué datos lleva (y cuáles no).',
      'La lista de seguridad pasada: claves, scripts externos, texto escapado.',
      'Qué pides a TI, quién la mantiene y la alternativa si no se aprueba.',
    ],
    rubrica: [
      ['Datos', 'Lleva datos de personas o no lo dice.', 'Sin datos personales ni claves, comprobado con «ver código fuente».', 'Y si necesitara datos, propone cargarlos de un servicio con permisos en vez de incrustarlos.'],
      ['Seguridad del código', 'No se ha revisado.', 'Scripts externos con versión exacta y texto ajeno escapado.', 'Y lista cada recurso externo que carga para que TI lo apruebe.'],
      ['Vía de publicación', 'Subir el .html a una biblioteca o a un alojamiento público.', 'Alojamiento HTTPS aprobado, dominio permitido y elemento web «Insertar» o pestaña de Teams.', 'Y explica por qué descarta las otras vías.'],
      ['Petición', 'Vaga («¿lo podéis subir?»).', 'Pide exactamente lo que necesita de TI.', 'Y propone una alternativa (elementos web nativos o Power Apps) si no se aprueba.'],
      ['Mantenimiento', 'Sin responsable.', 'Responsable y frecuencia de revisión.', 'Y qué pasa si el proceso cambia o la persona responsable se va.'],
    ],
    revisar: 'Actúa como el responsable de TI que aprueba qué se publica en la intranet de una empresa grande. Evalúa mi solicitud con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<solicitud>\n[pega aquí la solicitud y la lista de seguridad]\n</solicitud>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi solicitud que lo justifique y una mejora concreta.\nDime también qué pregunta me harías antes de aprobarla.\nNo reescribas la solicitud: señala.',
  },
  esencial: {
    resumen: [
      'Un HTML es un programa: todo lo que contiene lo puede leer quien lo abre.',
      'Dónde vive decide quién lo ve: archivo, enlace compartido, web pública o intranet.',
      'Sin datos ni claves dentro; scripts con versión fija y SRI; texto ajeno escapado; CSP si es pública.',
      'Un enlace no es un permiso.',
    ],
    tabla: { titulo: 'Riesgos y defensas', cab: ['Riesgo', 'Defensa'], filas: [
      ['Datos dentro de la página', 'Servicio con inicio de sesión'], ['Clave expuesta', 'Llamadas desde servidor'], ['Script de terceros alterado', 'Versión fija + SRI'], ['XSS', 'Escapar + CSP'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Lista antes de publicar un HTML', uso: 'Cada vez que vayas a compartir una página.',
        texto: '[ ] Sé dónde vivirá y quién podrá abrirla.\n[ ] No contiene datos personales ni de la empresa que ese público no deba ver.\n[ ] No contiene claves, tokens ni contraseñas (revisado con «ver código fuente»).\n[ ] Los scripts externos tienen versión exacta y vienen de una CDN de confianza.\n[ ] Todo texto que viene de fuera se muestra escapado.\n[ ] Si es pública: cabeceras de seguridad (CSP, X-Frame-Options, nosniff).' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Pedir a Claude una página segura', uso: 'Al pedir un cuadro de mando o una herramienta en HTML.',
        texto: 'Crea una página HTML para [uso]. Se publicará en [lugar] y la verán [público].\nNo incrustes datos: los recibirá de [fuente] / usa datos ficticios de ejemplo.\nNingún secreto en el código. Escapa todo texto antes de pintarlo (no uses innerHTML con datos).\nScripts externos solo de [CDN] con versión exacta.\nAl terminar, revisa el código y dime qué riesgos de seguridad quedan.' },
    ],
  },
  repaso: [
    ['¿Puede alguien leer datos que la página no muestra en pantalla?', 'Sí: todo lo que contiene el HTML se puede leer con «ver código fuente».'],
    ['¿Qué es XSS y cómo se evita?', 'Que un texto ajeno se ejecute como código en tu página; se evita escribiendo ese texto como texto (escapado), nunca como HTML.'],
    ['¿Para qué sirve el atributo integrity (SRI)?', 'Para que el navegador rechace un script de una CDN si su contenido no coincide con el esperado.'],
  ],
  masAlla: [
    ['CSP en una línea', 'La política de seguridad de contenidos es una cabecera que dice qué recursos puede cargar la página y bloquea por defecto el código en línea; su uso principal es limitar el XSS, y también puede impedir que otra web incruste la tuya.'],
    ['Este campus como ejemplo', 'Las lecciones no están en la web pública: se descargan de un almacén privado solo con sesión. La construcción comprueba que no se cuele ninguna clave secreta y añade cabeceras de seguridad. Es la lección aplicada.'],
  ],
  glosario: [
    ['XSS', 'Ataque que ejecuta código en una página a través de texto no escapado.'],
    ['CDN', 'Red que sirve archivos (como librerías) desde servidores repartidos por el mundo.'],
    ['SRI', 'Comprobación de integridad que impide ejecutar un script alterado.'],
    ['CSP', 'Cabecera que limita qué puede cargar y ejecutar una página.'],
  ],
  fuentes: [
    ['OWASP · Cross Site Scripting Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'],
    ['MDN · Content Security Policy', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP'],
    ['MDN · Subresource Integrity', 'https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity'],
    ['Claude Docs · Authentication (claves de la API)', 'https://platform.claude.com/docs/en/manage-claude/authentication'],
    ['Microsoft Support · Allow or restrict the ability to embed content on SharePoint pages', 'https://support.microsoft.com/en-us/office/allow-or-restrict-the-ability-to-embed-content-on-sharepoint-pages-e7baf83f-09d0-4bd1-9058-4aa483ee137b'],
    ['Microsoft Learn · Migrating from permissive to strict browser file handling', 'https://learn.microsoft.com/en-us/sharepoint/dev/solution-guidance/security-permissivesetting'],
    ['Microsoft Support · The Website tab isn\'t loading in Microsoft Teams', 'https://support.microsoft.com/en-us/office/the-website-tab-isn-t-loading-in-microsoft-teams-683dd8f7-a8cf-4b9f-aab9-118b9a67b2ea'],
  ],
};
