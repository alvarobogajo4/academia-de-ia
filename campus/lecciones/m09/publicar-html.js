// Lección 09.5 · Qué pasa cuando creas y publicas un HTML (formato v5: solo datos)
// Fuentes: OWASP XSS Prevention Cheat Sheet, MDN (CSP y Subresource Integrity), Claude Docs · Authentication; caso real: este campus (verificadas el 2026-11-25).
window.LECCIONES_V5['09-05'] = {
  id: '09-05', modulo: '09', orden: 5,
  titulo: 'Qué pasa cuando publicas un HTML',
  subtitulo: 'Las páginas que crea la IA son programas: dónde viven, quién las ve, qué llevan dentro y cómo se protegen',
  minutos: 25, minPractica: 25, dominios: ['D4', 'D5'],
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
  ],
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
  ],
};
