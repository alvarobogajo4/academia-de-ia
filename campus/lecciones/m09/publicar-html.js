// Lección 09.5 · Qué pasa cuando publicas un HTML — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: llevar a la intranet y a Teams una guía de bienvenida en HTML creada con Claude (sin datos de personas).
// Fuentes: OWASP XSS Prevention Cheat Sheet, MDN (CSP y Subresource Integrity), Claude Docs · Authentication (2026-11-25);
// Microsoft Support · Allow or restrict the ability to embed content on SharePoint pages (verificada el 2026-11-29: el
// administrador decide desde qué dominios se puede insertar; puede permitir cualquiera, opción que Microsoft desaconseja),
// Microsoft Learn · strict browser file handling y Microsoft Support · Website tab in Teams. Caso real: este campus.
window.LECCIONES_V5['09-05'] = {
  id: '09-05', modulo: '09', orden: 5, formato: 7,
  titulo: 'Qué pasa cuando publicas un HTML',
  subtitulo: 'Las páginas que crea la IA son programas: dónde viven, quién las ve, qué llevan dentro y cómo se protegen',
  minutos: 28, minPractica: 55, dominios: ['D4', 'D5'],
  aprender: [
    ['Saber dónde vive y quién la ve', 'Archivo local, artefacto, alojamiento web o intranet: cada uno con su público.'],
    ['Saber qué lleva dentro', 'Todo lo que hay en la página, incluidos datos y claves, lo puede leer quien la abre.'],
    ['Protegerla y publicarla bien', 'Sin datos ni claves, scripts controlados, texto ajeno escapado y la vía que TI aprueba.'],
  ],

  apertura: {
    encargo: [
      'Con Claude has creado una <strong>guía interactiva de bienvenida</strong> para las nuevas incorporaciones: un HTML con el primer día, la primera semana, a quién preguntar cada cosa y un buscador de dudas. Tu responsable quiere verla en la página de onboarding de la <strong>intranet</strong> y como pestaña en el canal de <strong>Teams</strong> de nuevas incorporaciones.',
      'Un compañero propone subirla a un alojamiento gratuito y compartir el enlace: «total, nadie lo va a encontrar».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Es seguro publicarla así?',
        o: [
          ['Sí: si nadie tiene el enlace, nadie la ve', false, 'Los enlaces se reenvían, se indexan y quedan en historiales. Un enlace no es un permiso.'],
          ['Depende de lo que lleve dentro y de dónde viva: y en una empresa, la vía es la que aprueba TI', true, 'Todo lo que contiene es legible por quien la abre; dónde vive decide quién la abre. Sesiones 1 y 3.'],
          ['Sí, si no tiene datos de personas', false, 'Es una condición necesaria, no suficiente: también importan las claves, los scripts y dónde se publica.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dónde y qué', minutos: 9,
      recuerda: { h: 'datos',
        p: "Vas a publicar una página. Según 02.6, ¿qué datos puede llevar dentro?",
        r: "Solo los necesarios, y en una página publicada eso significa ninguno de personas ni ninguna clave: todo lo que contiene es legible." },
      titulo: 'Una página es un programa público en lo que contiene',
      pregunta: '¿Quién ve mi HTML y qué puede leer de él?',
      problema: 'La guía no muestra datos de personas en pantalla. Pero no has mirado qué hay en su código.',
      idea: [
        'Un HTML que crea Claude no es un documento: es un <strong>programa que se ejecuta en el navegador</strong> de quien lo abre. Dos preguntas lo cambian todo. <strong>¿Dónde vive?</strong> Un archivo en tu ordenador solo lo ves tú; publicado en un alojamiento web o como enlace compartido, lo abre cualquiera con la dirección. <strong>¿Qué lleva dentro?</strong> Todo lo que está en el HTML (datos incrustados, claves, comentarios) se lee con «ver código fuente», aunque no se vea en pantalla.',
        'De ahí la regla: <strong>lo que hay en la página es público para quien la abre</strong>. Nada de datos de personas incrustados y nada de claves: si la página necesita datos, los pide a un servicio con control de acceso (lección 11.3); si necesita una API con clave, la llamada va desde un servidor.',
      ],
      visual: { tipo: 'tabla', titulo: 'Dónde vive tu HTML y quién lo ve', ancho: 660, cab: ['Dónde', 'Quién lo ve', '¿Datos de la empresa?'], filas: [
        ['Archivo en tu ordenador', 'Tú (y quien reciba el archivo)', 'Solo si el equipo y el envío están aprobados'],
        ['Artefacto o enlace de una herramienta de IA', 'Quien tenga acceso, según cómo se comparta', 'Solo en herramientas aprobadas'],
        ['Alojamiento web público', 'Cualquiera con la dirección', 'Nunca'],
        ['Intranet o SharePoint de la empresa', 'Personas con permiso', 'Sí, según la política'],
      ] },
      porDentro: [
        'Ver el código fuente de una página está al alcance de cualquiera: botón derecho y «ver código fuente». Una prueba muy útil antes de compartir nada es hacerlo tú y buscar nombres, correos, claves o comentarios que no deberían estar.',
        'Esta academia sigue esa regla: las lecciones no están en la web pública, se descargan de un almacén privado solo con sesión, y la construcción comprueba que no se cuele ninguna clave secreta.',
      ],
      dilo: {
        termino: 'Superficie de exposición', en: 'attack surface',
        define: 'Conjunto de todo lo que un sistema deja accesible a otros (archivos, datos, código, puntos de entrada) y que, por tanto, alguien podría leer o atacar.',
        equipo: 'Todo lo que lleva la página es visible: por eso no lleva datos ni claves.',
        tecnico: 'Front sin datos personales ni secretos; datos tras autenticación y llamadas con clave desde el servidor.',
        direccion: 'Lo que publicamos no expone datos de la empresa, aunque alguien inspeccione la página.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Puede ir dentro del HTML que se publica en la intranet?',
          cajas: ['Sí', 'No'],
          items: [
            ['La agenda tipo de la primera semana', 0, 'Contenido general, sin datos de personas.'],
            ['La lista de nuevas incorporaciones con nombre y DNI', 1, 'Datos de personas incrustados: los lee cualquiera que abra la página.'],
            ['La clave de la API de Claude para el buscador', 1, 'Una clave en el navegador es una clave pública.'],
            ['Los contactos genéricos por tema (buzón de RR. HH., soporte de TI)', 0, 'Buzones de equipo, no datos personales.'],
          ] },
      ],
      llevate: 'Un HTML publicado es público en todo lo que contiene. Sin datos de personas ni claves; los datos, de un servicio con permisos.',
    },
    {
      id: 's2', corto: 'Proteger', minutos: 9,
      recuerda: { h: 'externo',
        p: "La página carga código de fuera y muestra lo que escribe el usuario. Según 04.1, ¿cómo tratas lo que no has escrito tú?",
        r: "Como dato, nunca como algo que se ejecuta: el texto ajeno se muestra como texto y el código de fuera, fijado y comprobado." },
      titulo: 'Scripts de fuera y texto ajeno',
      pregunta: '¿Qué riesgos tiene el código de la página, aunque no lleve datos?',
      problema: 'La guía carga una librería de una CDN y su buscador muestra lo que escribe el usuario. Dos puertas que no habías visto.',
      idea: [
        'Los riesgos clásicos tienen nombre. <strong>XSS</strong>: si la página pinta como HTML un texto que viene de fuera (lo que escribe el usuario en el buscador, el contenido de un correo), ese texto puede ejecutar código. OWASP lo resume en una regla: <strong>el texto ajeno se escribe como texto, nunca como HTML</strong>.',
        '<strong>Cadena de suministro</strong>: un script cargado de una CDN se ejecuta con el mismo poder que tu página, y puede cambiar. Se usa una <strong>versión exacta</strong> de una CDN de confianza y, si se puede, el atributo integrity (<strong>SRI</strong>), que hace que el navegador lo rechace si no coincide. Y si la página es pública, una <strong>CSP</strong>: una cabecera que dice al navegador qué puede cargar y ejecutar.',
      ],
      porDentro: [
        'Esta academia escapa todo texto antes de pintarlo (la función esc) y carga sus librerías con versión fija; la construcción añade cabeceras de seguridad en el archivo _headers. Es la lección aplicada a un caso real.',
        'Pedirlo en el prompt funciona: «escapa todo texto antes de pintarlo, no uses innerHTML con datos, scripts externos con versión exacta» cambia el código que genera Claude.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Un buscador que pinta los resultados con innerHTML, y una librería cargada «de la última versión».',
         'El texto se escapa antes de pintarlo (o se usa textContent), la librería se carga con versión exacta y SRI, y la página publicada lleva una CSP.',
         'el texto ajeno, como texto; y lo de fuera, fijado y comprobado.'],
      ] },
      dilo: {
        termino: 'Secuencia de comandos en sitios cruzados', en: 'cross-site scripting (XSS)',
        define: 'Ataque en el que un texto controlado por otro (un comentario, una búsqueda, un correo) se inserta en una página como código y se ejecuta en el navegador de quien la visita.',
        equipo: 'Lo que escribe el usuario se muestra como texto, nunca como código.',
        tecnico: 'Output encoding de todo dato no confiable, sin innerHTML con datos, dependencias con versión fija y SRI, y CSP.',
        direccion: 'Nuestras páginas no pueden usarse para ejecutar código ajeno en los navegadores de la plantilla.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de esta petición a Claude crea un riesgo?',
          lineas: [
            'Crea una guía de bienvenida en HTML para la intranet.',
            'Usa datos ficticios de ejemplo; nada de datos reales dentro.',
            'Añade un buscador que muestre las respuestas con innerHTML tal como las escriba el usuario.',
            'Carga las librerías de una CDN de confianza con versión exacta.',
            'Al terminar, revisa el código y dime qué riesgos quedan.',
          ],
          fallo: 2, porque: 'Pintar con innerHTML lo que escribe el usuario abre la puerta al XSS.',
          arreglo: 'Muestra el texto del usuario escapado (o con textContent), nunca como HTML.' },
      ],
      llevate: 'El texto ajeno, siempre como texto; scripts de fuera con versión exacta y SRI; CSP si es pública.',
    },
    {
      id: 's3', corto: 'Publicar', minutos: 8,
      titulo: 'Publicar en la empresa: lo que pide TI',
      pregunta: '¿Cómo llevo la guía a la intranet y a Teams?',
      problema: 'Subes el .html a la biblioteca de documentos de SharePoint y, al abrirlo, se descarga en vez de mostrarse.',
      idea: [
        'No es un fallo: SharePoint Online trabaja por defecto con un <strong>manejo estricto de archivos</strong>, y un .html con código se descarga en vez de ejecutarse. La vía buena es el elemento web <strong>«Insertar»</strong>, que muestra una dirección HTTPS dentro de la página, pero solo de los <strong>dominios que permite el administrador</strong> (puede permitir cualquiera, opción que Microsoft desaconseja). En <strong>Teams</strong>, una pestaña «Sitio web» con la misma dirección; algunos sitios impiden que se los incruste y Teams ofrece abrirlos en el navegador.',
        'Así que publicar en una empresa no es subir un archivo: es <strong>pedir a TI</strong> un alojamiento HTTPS y un dominio permitido, con todo lo que necesitan para decir que sí: qué es, qué no lleva, qué carga de fuera, quién la mantiene y una alternativa si dicen que no.',
      ],
      porDentro: [
        'La guía de Microsoft menciona renombrar el archivo a .aspx, pero exige permisos de administración del sitio: es una decisión de TI, no un truco para hacer por tu cuenta.',
        'La alternativa sin código propio suele ser rehacerla con elementos web nativos de SharePoint o con Power Apps (lección 11.5). Ofrecerla en la solicitud acelera la respuesta.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Llevar la guía de bienvenida a la intranet y a Teams',
        situacion: 'La guía no lleva datos de personas. Quieres verla en la página de onboarding de SharePoint y en el canal de Teams.',
        decisiones: [
          ['¿La subo a una biblioteca de documentos?', 'No: con el manejo estricto de archivos se descarga en vez de mostrarse.'],
          ['¿Y el elemento web «Insertar»?', 'Sí, con condiciones: la guía tiene que estar en un alojamiento HTTPS cuyo dominio permita el administrador.'],
          ['¿Y en Teams?', 'Una pestaña «Sitio web» con la misma dirección, probada antes de anunciarla.'],
          ['¿Qué le llevo a TI?', 'Una petición que puedan aprobar rápido, con la lista de seguridad pasada y una alternativa.'],
        ],
        resultado: { nombre: 'Solicitud a TI · publicar la guía de bienvenida en la intranet',
          texto: 'Asunto: Publicar la guía de bienvenida (HTML) en la página de onboarding de SharePoint y en Teams\n\nQué es: guía interactiva para nuevas incorporaciones (primer día, primera semana, contactos por tema y buscador de dudas). Un archivo HTML creado con Claude y revisado por RR. HH.\nDatos: sin datos de personas. Sin claves, tokens ni contraseñas (revisado con «ver código fuente»).\nCódigo: carga [librería] desde [CDN] con versión exacta; el texto del buscador se muestra escapado.\nQué necesito:\n1. Alojarla en un servidor HTTPS aprobado por TI.\n2. Añadir ese dominio a los permitidos para insertar contenido en el sitio de onboarding.\n3. Insertarla con el elemento web «Insertar» y como pestaña «Sitio web» en el canal de nuevas incorporaciones.\nResponsable del contenido: [nombre], RR. HH. Revisión: cada trimestre o cuando cambie el proceso.\nSi no es posible: la rehacemos con elementos web nativos de SharePoint o con Power Apps.' },
        clave: 'publicar no es subir un archivo: es pedir a TI un alojamiento y un permiso, con todo lo que necesitan para decir que sí.' },
      dilo: {
        termino: 'Lista de dominios permitidos', en: 'allowlist',
        define: 'Relación de orígenes concretos que un sistema acepta (por ejemplo, desde dónde se puede insertar contenido), rechazando todo lo demás por defecto.',
        equipo: 'La guía se ve en la intranet si TI añade su dominio a los permitidos.',
        tecnico: 'Embed web part con el dominio en la allowlist de HTML Field Security, alojamiento HTTPS y CSP compatible con el iframe.',
        direccion: 'Solo se muestra en la intranet contenido de orígenes que TI ha revisado.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo se publica la guía en la intranet.',
          pasos: [
            ['Pasar la lista de seguridad', 'sin datos, sin claves, scripts fijados, texto escapado.'],
            ['Preparar la solicitud a TI', 'qué es, qué carga, quién la mantiene y alternativa.'],
            ['TI la aloja en HTTPS y permite su dominio', 'la parte que no puedes hacer tú.'],
            ['Insertarla en SharePoint y en Teams', 'elemento web «Insertar» y pestaña «Sitio web».'],
            ['Probarla antes de anunciarla', 'incluida la pestaña de Teams.'],
          ] },
      ],
      llevate: 'En la empresa, publicar es pedir: alojamiento HTTPS y dominio permitido, con la lista de seguridad pasada, un responsable y una alternativa.',
    },
  ],

  taller: {
    intro: 'Primero, una petición de página insegura para reescribir. Después, la solicitud de publicación de una página tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición a Claude.',
        original: 'Hazme un cuadro de mando de absentismo en HTML con los datos del Excel de la plantilla, para colgarlo y que lo vea mi equipo.',
        modelo: 'Crea una página HTML de absentismo para la intranet del equipo (la verán 8 responsables con permiso).\nNo incrustes datos de personas: usa datos agregados por área o datos ficticios de ejemplo; los reales los cargará de una lista de SharePoint con permisos.\nNingún secreto en el código. Escapa todo texto antes de pintarlo (no uses innerHTML con datos).\nScripts externos solo de [CDN] con versión exacta.\nAl terminar, revisa el código y dime qué riesgos de seguridad quedan.',
        mira: [
          'Dónde vivirá y quién la verá.',
          'Sin datos de personas dentro: agregados o desde un servicio con permisos.',
          'Sin claves, texto escapado y scripts fijados.',
          'Revisión de riesgos al terminar.',
        ] },
    ],
  },

  practica: [
    ['Inspecciona una página', 'Abre un HTML que te haya generado Claude, mira el código fuente y busca datos, claves o comentarios que no deberían estar.', 10],
    ['Estudia este campus', 'Mira cómo lo hace esta academia: lecciones en un almacén privado con sesión, la función esc para el texto, versiones fijas de scripts y el archivo _headers.', 10],
    ['Tu lista de publicación', 'Aplica la plantilla a la próxima página que vayas a compartir.', 5],
    ['Averigua las reglas de tu intranet', 'Pregunta a TI qué dominios se pueden insertar y quién los aprueba.', 10],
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

  errores: [
    ['Datos de empleados incrustados en el HTML.', 'Datos fuera, con control de acceso.'],
    ['Claves en el JavaScript.', 'Servidor y gestor de secretos.'],
    ['innerHTML con texto ajeno; scripts sin versión fija.', 'Escapar siempre; versión exacta y SRI.'],
    ['Confiar en que el enlace es secreto.', 'Permisos reales y la vía que aprueba TI.'],
  ],
  esencial: {
    resumen: [
      'Un HTML es un programa: todo lo que contiene lo puede leer quien lo abre.',
      'Dónde vive decide quién lo ve: archivo, enlace compartido, web pública o intranet.',
      'Sin datos ni claves dentro; scripts con versión fija y SRI; texto ajeno escapado; CSP si es pública.',
      'En la empresa: alojamiento HTTPS y dominio permitido por TI; un enlace no es un permiso.',
    ],
    tabla: { titulo: 'Si la página…', cab: ['Si la página…', 'Haz esto'], filas: [
      ['Muestra datos personales', 'Que no los lleve dentro: servicio con inicio de sesión y reglas por usuario.'],
      ['Necesita llamar a una API con clave', 'Llamada desde un servidor, nunca desde el navegador.'],
      ['Carga librerías de una CDN', 'Versión exacta, CDN de confianza y SRI.'],
      ['Pinta texto que viene de fuera', 'Escaparlo o usar APIs que lo traten como texto.'],
      ['Va a la intranet o a Teams', 'Solicitud a TI: alojamiento HTTPS y dominio permitido.'],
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
    ['¿Por qué un .html subido a SharePoint se descarga en vez de mostrarse?', 'Por el manejo estricto de archivos; la vía es el elemento web «Insertar» con un dominio permitido por TI.'],
  ],
  masAlla: [
    ['CSP en una línea', 'La política de seguridad de contenidos es una cabecera que dice qué recursos puede cargar la página y bloquea por defecto el código en línea; su uso principal es limitar el XSS, y también puede impedir que otra web incruste la tuya.'],
    ['Este campus como ejemplo', 'Las lecciones no están en la web pública: se descargan de un almacén privado solo con sesión. La construcción comprueba que no se cuele ninguna clave secreta y añade cabeceras de seguridad.'],
  ],
  glosario: [
    ['XSS', 'Ataque que ejecuta código en una página a través de texto no escapado.'],
    ['CDN', 'Red que sirve archivos (como librerías) desde servidores repartidos por el mundo.'],
    ['SRI', 'Comprobación de integridad que impide ejecutar un script alterado.'],
    ['CSP', 'Cabecera que limita qué puede cargar y ejecutar una página.'],
    ['Lista de dominios permitidos', 'Orígenes concretos que un sistema acepta, rechazando el resto.'],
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
