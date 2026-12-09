// Tema 13.1 · Cómo funciona la web, desde cero — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Módulo 13 · Fundamentos técnicos. Qué pasa al abrir una página (URL, DNS, petición y respuesta HTTP, códigos de estado), HTTPS y
// cookies, aplicado a leer un error y a decidir si un informe puede estar en una web. Enlaza con 11.1 (arquitectura de una web o app)
// y con 13.3 (APIs, que usan HTTP). Casos: RR. HH. y datos, finanzas, educación y mercados.
// Fuentes verificadas el 2026-12-09 (documentación oficial MDN Web Docs; RFC 9110 como norma de referencia citada por MDN):
// - MDN · Overview of HTTP: protocolo cliente-servidor; el navegador (user-agent) siempre inicia la petición; mensajes de petición
//   (método, ruta, versión, cabeceras, cuerpo opcional) y de respuesta (versión, código, mensaje, cabeceras, cuerpo opcional);
//   HTTP es sin estado (stateless) pero las cookies permiten sesiones; los proxies hacen caché, filtrado, balanceo, autenticación y registro.
// - MDN · HTTP response status codes: cinco clases (1xx informativas, 2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del
//   servidor); 200 OK; 301 Moved Permanently (URL cambiada de forma permanente, la nueva va en la respuesta); 401 (semánticamente
//   «no autenticado»); 403 (el servidor conoce la identidad y rechaza); 404 (no encuentra el recurso; a veces se usa en lugar de 403
//   para ocultar que existe); 429 (demasiadas peticiones en un tiempo dado, límite de tasa); 500 (error genérico del servidor);
//   503 (no preparado: mantenimiento o sobrecarga; puede llevar la cabecera Retry-After). Definidos por RFC 9110.
// - MDN · HTTP request methods: GET pide una representación del recurso y solo debe recuperar datos; POST envía una entidad al
//   recurso y suele provocar un cambio de estado o efectos en el servidor.
// - MDN · What is a URL: esquema, autoridad (dominio y puerto; 80 para HTTP y 443 para HTTPS por defecto, se omiten), ruta, parámetros
//   (?clave=valor&clave2=valor2) y ancla (#…), que nunca se envía al servidor.
// - MDN Glossary · DNS: sistema de nombres jerárquico y descentralizado; su función más conocida es traducir un nombre de dominio a
//   una dirección IP numérica («DNS lookup»).
// - MDN · Transport Layer Security: TLS da cifrado, integridad y autenticación; TLS sobre HTTP es HTTPS; el servidor se autentica con
//   un certificado digital emitido por una autoridad de certificación; protege frente a un intermediario que lee o modifica el tráfico;
//   TLS 1.3 es el más usado; 1.0 y 1.1 no deben usarse; HSTS y redirección 301 de HTTP a HTTPS.
// - MDN · Using HTTP cookies: el servidor envía Set-Cookie y el navegador la devuelve en la cabecera Cookie; la sesión suele ser un
//   identificador de sesión; atributos Secure, HttpOnly y SameSite; el usuario puede ver y editar sus cookies, así que no se guarda
//   en ellas nada sensible; límite habitual de 4 KB por cookie.
// Lo que NO se afirma: tiempos concretos de caducidad de certificados ni cifras de cuota de ninguna plataforma.
window.LECCIONES_V5['13-01'] = {
  id: '13-01', modulo: '13', orden: 1, formato: 7,
  titulo: 'Cómo funciona la web, desde cero',
  subtitulo: 'Qué pasa cuando abres una página, cómo leer una URL y un código de error, y cuándo un informe NO debe estar en una web',
  minutos: 40, minPractica: 35, dominios: ['D1'],
  aprender: [
    ['Ver qué pasa al abrir una página', 'Navegador, servidor, URL, DNS, petición y respuesta, con una comparación de la vida real.'],
    ['Leer una URL y un código de error', 'Qué dice cada parte de la dirección y qué significan 200, 301, 401, 403, 404, 429 y 500, para saber qué preguntar a TI.'],
    ['Decidir con criterio', 'Qué cubre HTTPS y qué no, qué guarda una cookie y por qué los datos personales no van a una web pública.'],
  ],

  apertura: {
    encargo: [
      'Tu equipo de People Analytics ha preparado un <strong>informe HTML</strong> con la evolución de la plantilla, y un compañero lo ha dejado en una página interna. Esta mañana, tres personas te escriben: una dice que «la web no carga», otra que «sale un error 403» y una tercera, de otro departamento, te propone: «¿lo subimos a una web pública gratuita para que lo vea quien quiera, con el enlace?».',
      'Tú no has montado nunca una web y no sabes qué es un servidor. Te toca <strong>entender qué pasa entre pulsar un enlace y ver la página</strong>, diagnosticar qué falla con las pistas que da el propio error, saber qué preguntar a TI y decidir si ese informe puede publicarse fuera de la empresa.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'La tercera persona propone subir el informe de plantilla, con una fila por empleado, a una web pública gratuita «solo con enlace». ¿Qué respondes?',
        o: [
          ['Que no: «solo con enlace» no es protección, y los datos personales no van a una web pública. Se comparte un resumen agregado o se usa un sitio interno con acceso por identidad', true, 'Quien tenga el enlace puede abrirlo, reenviarlo o ser indexado. Sesiones 2 y 3.'],
          ['Que sí, porque el candado de HTTPS hace la web segura', false, 'El candado protege el trayecto, no quién puede ver la página. Sesión 2.'],
          ['Que sí, pero poniendo un nombre de archivo difícil de adivinar', false, 'Un nombre raro no es control de acceso: el enlace se puede reenviar o filtrar. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 12,
      titulo: 'Qué pasa cuando abres una página',
      pregunta: '¿Quién habla con quién cuando escribes una dirección y pulsas Intro?',
      problema: 'Te dicen que «la web no carga» y no sabes ni dónde mirar. Antes de diagnosticar nada necesitas el mapa: quién participa y en qué orden.',
      idea: [
        'Piensa en un <strong>restaurante</strong>. Tú (el cliente) pides un plato; el camarero lleva el pedido a la cocina; la cocina prepara el plato y el camarero te lo trae. Si no está en la carta, te lo dice. En la web, <strong>tú eres el navegador</strong> (Chrome, Edge, Firefox: el programa que pide las páginas, en inglés <strong>browser</strong> o <strong>user-agent</strong>), la <strong>cocina es el servidor</strong> (un ordenador siempre encendido que guarda las páginas y las entrega) y el <strong>pedido es una petición</strong> (<strong>request</strong>). La respuesta (<strong>response</strong>) es la página que vuelve. Quien empieza la conversación es siempre el navegador.',
        'Para que el pedido llegue a la cocina correcta hace falta una dirección. La <strong>URL</strong> (<em>Uniform Resource Locator</em>) es esa dirección completa, y el <strong>DNS</strong> (<em>Domain Name System</em>) es la <strong>guía telefónica</strong> que convierte el nombre humano (<code>informes.tuempresa.com</code>) en la dirección numérica del servidor (una <strong>IP</strong>). El idioma en el que se hacen el pedido y la respuesta se llama <strong>HTTP</strong> (<em>HyperText Transfer Protocol</em>, «protocolo de transferencia de hipertexto»). Un <strong>protocolo</strong> es simplemente un acuerdo sobre cómo hablar.',
      ],
      visual: { tipo: 'flujo', titulo: 'De pulsar Intro a ver la página', items: [
        ['Tú', 'Escribes o pulsas una URL en el navegador.'],
        ['DNS', 'Traduce el nombre del sitio a la dirección IP del servidor.'],
        ['Navegador', 'Envía una petición HTTP al servidor: «dame esta página».'],
        ['Servidor', 'Prepara la respuesta: un código de estado y, si todo va bien, el contenido.'],
        ['Navegador', 'Pinta la página; si faltan imágenes, estilos o datos, pide cada uno con otra petición.'],
      ] },
      porDentro: [
        'Una petición HTTP es un mensaje con tres partes: la <strong>línea de petición</strong> (qué quieres, por ejemplo <code>GET /informes/plantilla.html</code>), las <strong>cabeceras</strong> (datos sobre la petición: qué navegador eres, qué idioma prefieres) y, a veces, un <strong>cuerpo</strong> (datos que envías, como un formulario). La respuesta repite el esquema: línea de estado (<code>200 OK</code>), cabeceras y cuerpo (la página). MDN lo describe así: el navegador siempre inicia la petición, y el servidor puede ser en realidad varios ordenadores que reparten la carga o programas intermedios llamados <strong>proxies</strong> (hacen de caché, de filtro o de registro entre tú y el servidor).',
        'Una página no es una sola petición: el HTML trae enlaces a imágenes, estilos y scripts, y el navegador pide cada uno aparte. Por eso una web puede «cargar a medias»: la petición principal salió bien y otra, de un recurso suelto, falló. Y HTTP es <strong>sin estado</strong> (<strong>stateless</strong>): cada petición es independiente y el servidor, por sí mismo, no recuerda quién eres. Eso lo arreglan las cookies (sesión 2).',
      ],
      dilo: {
        termino: 'Petición y respuesta HTTP', en: 'HTTP request and response',
        define: 'El intercambio básico de la web: el navegador pide un recurso con un método y una dirección, y el servidor contesta con un código de estado y, normalmente, el contenido.',
        equipo: 'La web es un pedido y una respuesta: el navegador pide, el servidor contesta con un código que dice cómo ha ido.',
        tecnico: 'Mensajes HTTP: request (método, ruta, versión, cabeceras, cuerpo opcional) y response (versión, status, cabeceras, cuerpo opcional); el cliente inicia siempre; protocolo sin estado.',
        direccion: 'Cada vez que alguien abre un informe en la web hay un servidor que decide si responde y con qué; ahí se controla el acceso.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena lo que ocurre al abrir una página.',
          pasos: [['Escribes la URL en el navegador', 'todo empieza en el navegador'], ['El DNS traduce el nombre a una dirección IP', 'sin IP no se sabe a qué servidor ir'], ['El navegador envía la petición HTTP al servidor', ''], ['El servidor devuelve la respuesta con su código de estado', ''], ['El navegador pinta la página y pide lo que falta', 'una página son varias peticiones']] },
        { tipo: 'clasificar', p: '¿Quién es cada cosa: navegador, servidor o DNS?',
          cajas: ['Navegador', 'Servidor', 'DNS'],
          items: [
            ['Chrome en tu portátil', 0, 'Es el programa que hace la petición.'],
            ['El ordenador de TI que guarda el informe y lo entrega', 1, 'Es la «cocina»: tiene la página y responde.'],
            ['La guía que traduce informes.tuempresa.com a una IP', 2, 'Traduce nombres a direcciones numéricas.'],
            ['Quien inicia siempre la conversación', 0, 'En HTTP, el cliente (navegador) pide; el servidor responde.'],
          ] },
      ],
      llevate: 'Navegador pide, DNS traduce el nombre, servidor responde con un código y el contenido. Una página son varias peticiones, y HTTP no recuerda nada entre ellas.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 13,
      recuerda: { h: 'fuente',
        p: 'Un compañero te escribe: «me sale un error al abrir el informe». Según 01.1, ¿qué le pides antes de intentar ayudarle?',
        r: 'Lo real, no la descripción: la URL exacta, el código del error y el texto o la captura de lo que sale. Lo que no le das, lo supone.' },
      titulo: 'Leer una URL y un código de error',
      pregunta: '¿Qué te cuentan una dirección y un código de estado sobre lo que ha fallado?',
      problema: 'Los tres avisos de la mañana («no carga», «403», un enlace sospechoso) tienen pistas en la propia URL y en el código. Hay que aprender a leerlas.',
      idea: [
        'Una URL se lee por partes. Toma <code>https://informes.tuempresa.com:443/plantilla/2026.html?mes=11&amp;area=rrhh#resumen</code>. El <strong>esquema</strong> (<code>https</code>) dice el idioma y si va cifrado. El <strong>dominio</strong> (<code>informes.tuempresa.com</code>) dice a qué servidor se pide. El <strong>puerto</strong> (<code>443</code>) es la «puerta» del servidor; se omite cuando es la estándar (80 para HTTP y 443 para HTTPS). La <strong>ruta</strong> (<code>/plantilla/2026.html</code>) dice qué recurso. Los <strong>parámetros</strong> (<code>?mes=11&amp;area=rrhh</code>, pares clave=valor separados por &amp;) son detalles extra. Y el <strong>ancla</strong> (<code>#resumen</code>) apunta a un punto de la página y no se envía al servidor.',
        'La respuesta trae un <strong>código de estado</strong> de tres cifras, y la primera cifra ya dice quién tiene el problema. <strong>2xx</strong>: todo bien. <strong>3xx</strong>: te mandan a otro sitio. <strong>4xx</strong>: la petición tiene un problema (error del cliente: tú, tu enlace o tus permisos). <strong>5xx</strong>: falla el servidor. Dos métodos bastan por ahora: <strong>GET</strong> pide algo y solo debe leer (abrir una página); <strong>POST</strong> envía datos y suele cambiar algo en el servidor (enviar un formulario).',
      ],
      visual: { tipo: 'tabla', titulo: 'Los códigos que verás, y qué preguntar', ancho: 760, cab: ['Código', 'Qué significa', 'Qué mirar o preguntar'], filas: [
        ['200 OK', 'La petición salió bien.', 'Si «no carga» con 200, el fallo es de la página o de tu navegador, no de la red.'],
        ['301', 'La dirección cambió de forma permanente; la nueva viene en la respuesta.', 'Actualiza el enlace guardado; no es un error.'],
        ['401 / 403', '401: no te has identificado. 403: te conocen, pero no tienes permiso.', 'Entra con tu cuenta (401) o pide el acceso al responsable (403).'],
        ['404', 'El servidor no encuentra ese recurso (o lo oculta, a veces en lugar de un 403).', 'Revisa la ruta, quizá se movió o se borró.'],
        ['429 / 500 / 503', '429: demasiadas peticiones. 500: fallo interno. 503: no disponible (mantenimiento o sobrecarga).', 'Espera y reintenta (429, 503); 500 y 503 persistentes son de TI.'],
      ] },
      porDentro: [
        '401 y 403 se confunden constantemente. MDN lo explica: aunque el estándar dice «unauthorized», el 401 significa en realidad «no autenticado» (el servidor no sabe quién eres), y el 403 significa que sí lo sabe y te deniega el acceso. Además, un servidor puede responder 404 en lugar de 403 para no revelar que un recurso existe: un 404 en una página interna que «debería estar» puede ser, en realidad, falta de permisos. El 500 es un error genérico de servidor (no sabe qué más decir) y el 503 puede traer una cabecera <code>Retry-After</code> con cuándo reintentar. Los códigos los define el estándar HTTP (RFC 9110).',
        'Cómo se ve esto en la práctica: en el navegador, la pestaña <strong>Red</strong> (<em>Network</em>) de las herramientas de desarrollo (tecla F12) lista cada petición con su método, URL y código. Si el fallo es de una imagen suelta, verás un 404 solo en esa línea. Si es de toda la página, estará en la primera. Quien no sea técnico puede copiar la URL, el código y la hora, que es justo lo que TI necesita.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Los tres avisos de la mañana, diagnosticados',
        situacion: 'Informe HTML en una página interna de tu empresa. Direcciones y personas inventadas.',
        decisiones: [
          ['«La web no carga». ¿Qué pides?', 'La URL exacta, qué ve (pantalla en blanco, mensaje o ruedecita) y si falla a otros. Sin esos datos solo hay suposiciones. Si abre con 200 pero sale en blanco, el fallo es de la página o del navegador, no del servidor.'],
          ['«Sale un 403». ¿Qué significa y a quién?', 'El servidor sabe quién es, pero no le deja entrar: es de permisos. No se reintenta ni se reinstala nada; se pide acceso al responsable del informe, con la URL y el nombre de usuario.'],
          ['«Sale un 404 en un enlace antiguo». ¿Qué haces?', 'Compruebas la ruta (¿cambió el nombre del archivo?) y buscas si existe en la nueva. Si es un recurso interno y debería existir, preguntas a TI si es un 404 real o un 403 disfrazado.'],
          ['«Sale un 500 desde hace una hora». ¿Quién actúa?', 'TI: es un fallo interno del servidor. Tu parte: dar la hora exacta, la URL y qué hacías, para que busquen en los registros del servidor.'],
        ],
        resultado: { nombre: 'Mensaje a TI con todo lo necesario', texto: 'Asunto: Error al abrir el informe de plantilla en la página interna\n\nURL: [la dirección completa, incluida la ruta]\nCódigo que aparece: [403 / 404 / 500]\nHora (aproximada) y zona horaria: [ ]\nQué hacía: [abrir desde el enlace de un correo / desde un favorito]\nQuién más lo ve: [solo yo / varios]\nDesde dónde: [red de la oficina / VPN / casa]\nLo he probado en: [navegador] · captura adjunta\n\n¿Puedes decirme si es de permisos (403), de ruta (404) o del servidor (500)?' },
        clave: 'El código ya dice quién tiene el problema: 4xx, la petición o los permisos; 5xx, el servidor. Con URL, código, hora y captura, TI resuelve en minutos.' },
      dilo: {
        termino: 'Código de estado HTTP', en: 'HTTP status code',
        define: 'Número de tres cifras con el que el servidor resume el resultado de una petición; la primera cifra indica la clase: éxito (2), redirección (3), error del cliente (4) o error del servidor (5).',
        equipo: 'Si me dices el código del error, ya sé si es un tema de permisos, de enlace o del servidor.',
        tecnico: 'Status code de la respuesta: 2xx éxito, 3xx redirección, 4xx fallo en la petición (401 sin autenticar, 403 sin autorización, 404 no encontrado, 429 límite de tasa), 5xx fallo de servidor; definidos en RFC 9110.',
        direccion: 'Un código de error nos orienta en minutos hacia permisos, configuración o caída de servicio, y reduce el tiempo de resolución.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿De quién es, a priori, el problema?',
          cajas: ['Petición o permisos (4xx)', 'Servidor (5xx)', 'No es un error'],
          items: [
            ['403 al abrir el informe con tu usuario', 0, 'El servidor te conoce y te deniega: permisos.'],
            ['500 que sale a todos, desde hace una hora', 1, 'Fallo interno del servidor; lo mira TI.'],
            ['301 al entrar con la dirección antigua', 2, 'Es una redirección: la dirección cambió y te llevan a la nueva.'],
            ['429 al lanzar muchas peticiones seguidas', 0, 'Demasiadas peticiones en poco tiempo: límite de tasa; se espera y se reintenta.'],
          ] },
        { tipo: 'elegir', p: 'Abres un enlace guardado de hace meses y sale 404. ¿Qué haces primero?',
          o: [
            ['Pides a TI que reinicie el servidor', false, 'Un 404 es «no encuentro ese recurso»: no es una caída.'],
            ['Compruebas la ruta de la URL y buscas si el recurso se movió o cambió de nombre; si debería existir, preguntas si es un 404 real o un acceso sin permiso', true, 'El 404 apunta a la ruta, y a veces oculta un 403.'],
            ['Borras las cookies del navegador', false, 'Las cookies no arreglan una ruta inexistente.'],
          ] },
      ],
      llevate: 'Una URL se lee por partes: esquema, dominio, puerto, ruta, parámetros y ancla. Y el código ya orienta: 4xx, tu petición o permisos; 5xx, el servidor. Da siempre URL, código, hora y captura.',
    },
    {
      id: 's3', corto: 'Seguridad', minutos: 14,
      recuerda: { h: 'verificar',
        p: 'Claude te explica un error de red con mucha seguridad y propone un cambio de configuración. Según 01.5, ¿cómo lo tratas?',
        r: 'Como una hipótesis: lo compruebas contra el código real de la respuesta y se lo confirmas a TI antes de tocar nada; lo crítico, a fondo.' },
      titulo: 'HTTPS, cookies y por qué los datos personales no van a una web pública',
      pregunta: '¿Qué protege el candado, qué guarda una cookie y cuándo no se debe publicar algo?',
      problema: 'Te proponen subir el informe de plantilla a una web pública «solo con enlace». Para responder con criterio necesitas saber qué hace HTTPS, qué hacen las cookies y qué NO resuelve ninguna de las dos cosas.',
      idea: [
        'El <strong>candado</strong> del navegador indica que la conexión usa <strong>HTTPS</strong>: HTTP más <strong>TLS</strong> (<em>Transport Layer Security</em>), una capa de seguridad. TLS da tres cosas: <strong>cifrado</strong> (quien intercepte el trayecto no puede leer lo que viaja), <strong>integridad</strong> (nadie lo cambia sin que se note) y <strong>autenticación</strong> del servidor, mediante un <strong>certificado</strong> digital emitido por una <strong>autoridad de certificación</strong> que liga el nombre del sitio a una clave. Sirve para evitar al «intermediario» que lee o modifica el tráfico. Se llama <strong>cifrado en tránsito</strong>: protege el viaje.',
        'Pero el candado <strong>no dice que el contenido sea fiable ni que esté bien protegido</strong>. Una web falsa también puede tener HTTPS, y una web pública con HTTPS sigue siendo pública: cualquiera con el enlace puede entrar. Lo que decide quién puede ver una página es el <strong>control de acceso</strong> del servidor (iniciar sesión, permisos), no el candado. Y para recordar quién eres entre petición y petición, el servidor te da una <strong>cookie</strong>: un pequeño dato que el navegador guarda y devuelve en cada petición. Con el login, la cookie suele contener un <strong>identificador de sesión</strong>; quien lo tenga puede actuar como tú.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué protege cada cosa', ancho: 720, cab: ['Pieza', 'Protege', 'No protege'], filas: [
        ['HTTPS (el candado)', 'El trayecto: cifrado, integridad y servidor auténtico.', 'Quién puede abrir la página; que el contenido sea fiable.'],
        ['Login y permisos', 'Quién ve qué, decidido por el servidor.', 'El trayecto, si va sin cifrar.'],
        ['Cookie de sesión', 'Recuerda quién eres entre peticiones.', 'Nada por sí sola: si se roba, otra persona entra como tú.'],
        ['«Solo con enlace»', 'Nada: el enlace se reenvía o se filtra.', 'No es control de acceso.'],
      ] },
      porDentro: [
        'Las cookies de sesión llevan atributos de seguridad que MDN recomienda: <strong>Secure</strong> (solo viajan por HTTPS), <strong>HttpOnly</strong> (el código de la página no puede leerlas, lo que reduce el robo por scripts maliciosos) y <strong>SameSite</strong> (limita que se envíen desde otros sitios). El usuario puede ver y editar sus cookies, por eso no se guarda en ellas información sensible: solo un identificador opaco, y los datos viven en el servidor. En la UE, además, las cookies de seguimiento tienen reglas de información y consentimiento (RGPD y Directiva ePrivacy, según cita MDN).',
        'Por qué los <strong>datos personales</strong> no van a una web pública: en cuanto una página es accesible a cualquiera, pierdes el control de quién la ve, la copia o la indexa, y no puedes retirarla de todos los sitios. Para datos de empleados eso es una <strong>brecha de datos</strong> (incidente de seguridad con consecuencias legales y reputacionales). Antes de publicar nada de personas, pregunta: ¿hace falta el detalle por persona?, ¿puede ser un resumen agregado?, ¿hay un sitio interno con inicio de sesión de la empresa? y ¿lo ha aprobado TI y el delegado de protección de datos?',
      ],
      recorrido: {
        titulo: 'De la petición del compañero a una decisión documentada',
        situacion: 'Empresa ficticia. Informe con una fila por empleado y columnas inventadas. Claude para redactar la respuesta; la decisión es de personas.',
        pasos: [
          ['Persona', 'La propuesta',
            '«¿Lo subimos a una web pública gratuita, solo con enlace, para que lo vea quien quiera?»',
            'Antes de decir sí o no, se mira qué hay en el informe y quién debe verlo.'],
          ['Tú', 'Inventario del contenido (qué datos lleva)',
            'Columnas del informe: id_empleado, departamento, fecha_alta, salario_bruto, baja_si_no, motivo_baja.\nContiene: datos personales y salariales, fila a fila.\nLectores previstos: equipo de People Analytics y dos directores.',
            'Con una fila por empleado es dato personal: no sale del entorno de la empresa.'],
          ['Tú', 'El prompt para Claude (explicación y borrador de respuesta)',
            'Rol: eres un consultor de seguridad de la información que me ayuda a responder a un compañero de otro departamento.\n\nContexto: un compañero propone subir un informe HTML a una web pública gratuita con acceso «solo con enlace». El informe tiene una fila por empleado con salario y motivo de baja (datos ficticios en este ejemplo). Mi empresa usa HTTPS en todo y una intranet con inicio de sesión corporativo.\n\nTarea:\n1. Explícame en lenguaje llano qué protege HTTPS y qué no en este caso.\n2. Dime qué riesgos tiene publicarlo así (quién podría verlo, qué no podríamos retirar).\n3. Propón dos alternativas: una con un resumen agregado y otra con un sitio interno con identidad.\n4. Redacta una respuesta amable de 6 líneas para el compañero.\n\nFormato: secciones numeradas; sin tecnicismos sin explicar.\nLímites: no afirmes nada sobre normativa concreta; marca lo que debe confirmar el delegado de protección de datos y TI.\nVerificación: al final, lista las tres cosas que yo debería comprobar antes de contestar.',
            'Lleva rol, contexto, tarea numerada, formato, límites y verificación; Claude no decide por la empresa, ayuda a pensarlo.'],
          ['Claude', 'La salida (resumida)',
            '1. HTTPS cifra el trayecto, pero no decide quién abre la página: «solo con enlace» equivale a pública para quien tenga el enlace.\n2. Riesgos: cualquiera con el enlace lo ve y lo reenvía; puede quedar indexado o copiado; no se puede retirar de todos los sitios; datos salariales y de bajas de empleados.\n3. Alternativas: (a) un informe agregado por departamento, sin filas individuales, con mínimos de tamaño de grupo; (b) un sitio interno con inicio de sesión corporativo y permisos por rol.\n4. Borrador de respuesta: «Gracias por la idea. Como el informe tiene datos por persona no podemos publicarlo fuera; te preparo una versión resumida y la dejamos en el sitio interno con acceso por equipo.»\nPor comprobar: qué sitio interno está aprobado; qué grupo mínimo se considera anónimo; si el delegado debe revisarlo.',
            'Ojo de experto: lo que dice de normativa o de herramientas internas lo confirma TI o el delegado; Claude no conoce tu entorno.'],
          ['Persona', 'La decisión y el registro',
            'Decisión: no se publica el detalle. Se crea una versión agregada (departamento, mes, plantilla y bajas; sin grupos de menos de 5 personas) y se aloja en el sitio interno con permisos por equipo.\nResponsable: People Analytics. Revisión: delegado de protección de datos y TI.\nRegistro: fecha, quién decidió y por qué.',
            'Una decisión de este tipo queda anotada: quién decidió, por qué y qué alternativa se eligió.'],
        ],
        clave: 'Se mira primero qué hay en el informe, se usa a Claude para explicar y redactar, y se decide con TI y protección de datos. El candado no autoriza a publicar: lo hace el control de acceso y la decisión sobre qué datos salen.',
      },
      dilo: {
        termino: 'Cifrado en tránsito frente a control de acceso', en: 'encryption in transit vs. access control',
        define: 'El cifrado en tránsito (HTTPS) protege los datos mientras viajan por la red; el control de acceso decide quién puede ver la página. Son cosas distintas: una web pública con HTTPS sigue siendo pública.',
        equipo: 'El candado protege el camino, no la puerta: quien tenga el enlace entra igual si la página es pública.',
        tecnico: 'TLS aporta confidencialidad, integridad y autenticación del servidor en el canal; la autorización (login, roles, SSO) se aplica en la aplicación. Una URL secreta no es un control de acceso.',
        direccion: 'No publicamos datos personales fuera de entornos con acceso por identidad y aprobación de seguridad y protección de datos; compartimos resúmenes agregados cuando basta.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Propuestas para compartir un informe. ¿Qué línea es un riesgo?',
          lineas: [
            'Resumen agregado por departamento (grupos de 5 o más) en el sitio interno con inicio de sesión.',
            'Informe por empleado en una web pública gratuita «solo con enlace».',
            'Panel interno con permisos por rol, revisado por TI.',
            'Enlace del sitio interno compartido solo con quien tenga permiso en su grupo.',
          ],
          fallo: 1, porque: 'Datos personales detallados en una web pública: el enlace se reenvía o se filtra, y no se puede retirar de todos los sitios.', arreglo: 'Versión agregada en el sitio interno, con acceso por identidad y la aprobación de TI y del delegado de protección de datos.' },
        { tipo: 'elegir', p: 'Una web tiene candado de HTTPS. ¿Qué puedes asegurar?',
          o: [
            ['Que el trayecto está cifrado y que el servidor es el del dominio; no que el contenido sea fiable ni que esté restringido', true, 'Es exactamente lo que cubre TLS: cifrado, integridad y autenticación del servidor.'],
            ['Que la web es segura y que sus datos están protegidos', false, 'Una web falsa o pública también puede llevar candado.'],
            ['Que nadie más puede abrir la página', false, 'El acceso lo decide el login y los permisos, no HTTPS.'],
          ] },
        { tipo: 'escenario', p: 'Un director quiere ver el informe de bajas desde el móvil, fuera de la oficina.',
          datos: [
            ['Contenido', 'Bajas voluntarias por departamento y mes; sin nombres'],
            ['Lector', 'Un director, con cuenta corporativa'],
            ['Sistema', 'Intranet con SSO accesible por VPN o con autenticación multifactor'],
            ['Alternativa propuesta', 'Enviarle el HTML por correo personal'],
          ],
          o: [
            ['Que lo abra en la intranet con su cuenta (SSO) a través de la vía aprobada de acceso remoto', true, 'Acceso por identidad, sin sacar el archivo del entorno de la empresa.'],
            ['Enviarlo a su correo personal para que lo abra donde quiera', false, 'El archivo sale del control de la empresa y no se puede retirar.'],
            ['Subirlo a una web pública con un nombre de archivo largo', false, 'Un nombre largo no es control de acceso.'],
          ],
          experto: 'Que el informe viaje y se abra siempre bajo identidad corporativa; el dato agregado reduce el riesgo, pero no sustituye al control de acceso.' },
      ],
      llevate: 'HTTPS protege el trayecto, no la puerta. Una cookie de sesión es una llave: no se comparte. Los datos personales no van a una web pública; se comparte lo agregado y en un entorno con acceso por identidad.',
    },
    {
      id: 's4', corto: 'Con Claude', minutos: 11,
      titulo: 'Pedir a Claude que te explique un error de red',
      pregunta: '¿Cómo usas a Claude para entender un error sin enseñarle lo que no debe y sin fiarte a ciegas?',
      problema: 'Tienes la URL y el código del error y quieres que Claude te ayude a decidir qué hacer y qué decir a TI. Hay que dárselo bien, sin datos sensibles, y comprobar lo que responde.',
      idea: [
        'Claude puede <strong>traducir un error a lenguaje llano</strong> y proponer qué comprobar, si le das lo real: la URL (con los datos sensibles ocultos), el código de estado, el mensaje exacto, qué hacías y desde dónde. Con eso puede ordenar las hipótesis (¿permisos?, ¿ruta?, ¿servidor?) y redactar el mensaje a TI. Lo que no puede hacer es <strong>ver tu red ni tu servidor</strong>: sus respuestas son hipótesis que se comprueban.',
        'Antes de pegar nada, <strong>limpia</strong>: quita contraseñas, claves, identificadores de sesión (cookies), nombres de empleados y direcciones internas que no hagan falta, y sustituye lo sensible por marcadores como <code>[USUARIO]</code> o <code>[DOMINIO_INTERNO]</code>. Nunca pegues el contenido de una cabecera <code>Cookie</code> ni un token: son llaves. Y trabaja con el Claude que tu empresa ha aprobado para los datos que manejas.',
      ],
      porDentro: [
        'Lo que copias de un error para pedir ayuda viaja con él. Las herramientas de desarrollo del navegador muestran las cabeceras de cada petición, y ahí pueden aparecer <strong>cookies de sesión</strong> o <strong>tokens</strong>: quien los tiene puede entrar como tú mientras sigan vigentes. Por eso a Claude se le pasa la dirección sin datos personales, el código de estado y el mensaje de error, nunca las cabeceras completas.',
        'Un buen diagnóstico separa tres preguntas: ¿llega mi petición al servidor? (si no hay código de estado, el problema está antes: red, DNS o proxy), ¿qué me responde? (el código de estado) y ¿qué significa en este sistema? (eso lo sabe TI). Claude te ayuda con las dos primeras; la tercera se confirma con quien lo administra.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Finanzas y mercados: una página de cotizaciones que da 429',
        situacion: 'Un analista de mercados lanza una macro que consulta cada segundo una página de datos de cotizaciones y empieza a recibir 429. Datos y dominio inventados.',
        decisiones: [
          ['¿Qué significa el 429?', 'Que ha enviado demasiadas peticiones en un tiempo dado: el servicio aplica un límite de tasa. No es un fallo del servidor ni de su cuenta.'],
          ['¿Qué se prueba?', 'Espaciar las peticiones, no repetir el mismo pedido mientras hay error, y mirar si la respuesta indica cuándo reintentar (hay servicios que lo hacen con la cabecera Retry-After).'],
          ['¿Qué se le pregunta a Claude?', 'Qué indica el código, qué hipótesis hay y cómo reducir la frecuencia, sin darle la clave del servicio.'],
          ['¿Qué se verifica?', 'Contra la documentación del servicio: su límite real. Claude no lo conoce de memoria y no debe inventarlo.'],
        ],
        resultado: { nombre: 'Prompt de diagnóstico con datos protegidos', texto: 'Eres un ingeniero de redes que me ayuda a entender un error. No tengo acceso al servidor.\n\nContexto: mi macro consulta una página de cotizaciones cada segundo. Desde hace diez minutos recibo el código 429.\nURL (sustituida): https://[DOMINIO]/cotizaciones?valor=[TICKER]\nPetición: GET · Código: 429 · Hora: [HH:MM]\nHe quitado claves y cookies; no pegues datos sensibles en tu respuesta.\n\nTarea: (1) explica qué significa el 429 en dos frases; (2) ordena las causas más probables; (3) dime qué cambios puedo probar (frecuencia, reintentos); (4) dime qué debo comprobar en la documentación del servicio.\nFormato: lista numerada; marca como [HIPÓTESIS] lo que no puedas saber.\nVerificación: no inventes límites ni cabeceras del servicio.' },
        clave: 'Código, URL limpia, qué hacías y pide hipótesis ordenadas y marcadas. Lo que dice sobre el servicio concreto, a la documentación.' },
      dilo: {
        termino: 'Límite de tasa', en: 'rate limit',
        define: 'Tope de peticiones que un servicio acepta en un tiempo dado; al superarlo responde con un 429 «Too Many Requests».',
        equipo: 'El servicio nos pone un tope de consultas por minuto; si lo pasamos, nos frena con un 429 y hay que espaciarlas.',
        tecnico: 'Rate limiting: 429 con posible cabecera Retry-After; solución con retroceso exponencial (backoff), caché y peticiones por lotes. Se verá con APIs en 13.3.',
        direccion: 'Los servicios externos limitan el uso; lo planificamos para que los informes automáticos no se paren.',
      },
      comprueba: [
        { tipo: 'mejorar', p: 'Mejora este mensaje a Claude sobre un error.',
          original: 'Me da un error al abrir la web del informe, ¿qué hago?',
          modelo: 'Eres un ingeniero de soporte que me ayuda a entender un error. No ves mi red.\nContexto: al abrir https://[DOMINIO_INTERNO]/informes/plantilla.html desde la red de la oficina sale 403. Hace una semana funcionaba. Soy [ROL], con cuenta corporativa. He quitado cookies, claves y nombres.\nTarea: (1) explica el 403 en dos frases; (2) causas probables ordenadas; (3) qué debo preguntar a TI; (4) un mensaje a TI de 5 líneas.\nFormato: lista numerada; marca como [HIPÓTESIS] lo que no puedas saber.\nLímite: no inventes la configuración de mi empresa.',
          mira: [
            'La URL y el código, en lugar de «un error».',
            'Qué cambió y desde dónde se abre.',
            'Datos sensibles sustituidos por marcadores.',
            'Hipótesis marcadas y qué preguntar a TI.',
          ] },
      ],
      llevate: 'Claude explica el error y ordena hipótesis si le das URL limpia, código y contexto; tú proteges lo sensible y compruebas lo que dice con TI o con la documentación.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de una publicación de informe y un mensaje a TI que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Educación. Una academia ficticia quiere que las familias vean las notas desde una página web.',
        datos: [
          ['Contenido', 'Notas individuales de menores'],
          ['Quién accede', 'Cada familia, solo a las de su hijo o hija'],
          ['Propuesta', 'Una página con la lista de notas y la nota en el parámetro de la URL: /notas?alumno=104'],
          ['Contexto', 'Los números de alumno son correlativos'],
        ],
        o: [
          ['Inicio de sesión por familia y que el servidor compruebe, en cada petición, que el alumno consultado pertenece a esa familia', true, 'El control está en el servidor con la identidad de la sesión, no en el parámetro de la URL.'],
          ['Dejarlo como está: el candado de HTTPS lo protege', false, 'HTTPS no impide que alguien cambie 104 por 105 y vea otras notas.'],
          ['Ocultar el parámetro con un nombre más largo', false, 'Un nombre raro no es control de acceso.'],
        ],
        experto: 'Lo que veas lo decide quién eres (sesión), nunca lo que escribes en la URL. Y con menores, los datos personales pasan además por protección de datos antes de publicar.' },
      { tipo: 'escenario', p: 'Escenario 2 · RR. HH. Tras migrar el portal interno, el enlace del organigrama que todos usaban responde 301.',
        datos: [
          ['Antes', 'https://intranet.tuempresa.com/rrhh/organigrama.html'],
          ['Ahora', 'Responde 301 y la respuesta incluye la nueva dirección'],
          ['Efecto', 'El navegador te lleva a la nueva dirección, que funciona con 200'],
          ['Duda', 'Alguien dice que «está roto»'],
        ],
        o: [
          ['Es una redirección permanente: no está roto; se actualizan los enlaces guardados a la nueva dirección', true, 'El 301 informa de que la URL cambió y dónde está ahora.'],
          ['Pedir a TI que arregle el error 301', false, 'Un 301 no es un error: es una redirección.'],
          ['Borrar las cookies', false, 'No tiene relación con una redirección.'],
        ],
        experto: 'Leo la clase del código antes de alarmarme: 3xx es un aviso de movimiento, no un fallo; solo me preocupo si hay bucles de redirección o si el destino da 4xx o 5xx.' },
      { tipo: 'escenario', p: 'Escenario 3 · Finanzas. Una macro de Excel que descarga un informe de un servicio externo falla cada lunes con 503.',
        datos: [
          ['Código', '503, solo los lunes entre las 8:00 y las 9:00'],
          ['Respuesta', 'Incluye la cabecera Retry-After con 600 segundos'],
          ['Servicio', 'Externo; tiene un aviso de mantenimiento semanal'],
          ['Hoy', 'La macro reintenta cada segundo y llena el registro'],
        ],
        o: [
          ['Reintentar cada segundo hasta que funcione', false, 'Satura el servicio y puede acabar en un 429; ignora el Retry-After.'],
          ['Respetar el Retry-After, reintentar con espera creciente y limitar el número de intentos, y avisar si no hay respuesta tras ellos', true, 'El 503 es temporal y el servidor dice cuándo volver a intentarlo.'],
          ['Cambiar el servicio por otro sin mirar nada más', false, 'El problema es temporal y conocido; no hace falta cambiar de proveedor.'],
        ],
        experto: 'Un 503 con Retry-After es una instrucción del servidor: la macro la obedece, espacia los intentos, los limita y avisa a una persona si no se resuelve.' },
      { tipo: 'auditar', p: 'Auditoría · Plan de un compañero para compartir el informe de bajas con un directivo. Hay tres fallos.',
        lineas: [
          'Subir el HTML con una fila por empleado a una web pública gratuita «solo con enlace».',
          'Comprobar que el enlace empieza por https y tiene candado.',
          'Mandar el enlace por un chat externo para que llegue al móvil del directivo.',
          'Pedir a TI revisar el acceso y a protección de datos validar el contenido.',
          'Guardar una nota con quién decidió y qué se publicó.',
        ],
        fallos: [
          [0, 'Datos personales por empleado en una web pública: no se controla quién la ve ni se puede retirar.', 'Una versión agregada en un sitio interno con inicio de sesión.'],
          [1, 'El candado protege el trayecto, no el acceso; da una falsa sensación de seguridad.', 'Control de acceso por identidad con permisos; HTTPS es solo una condición mínima.'],
          [2, 'El enlace sale del entorno de la empresa por un canal que no controla nadie.', 'Que el directivo acceda con su cuenta corporativa por la vía aprobada.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este mensaje a TI.',
        original: 'No me abre el informe, arreglad esto.',
        modelo: 'Asunto: 403 al abrir el informe de plantilla en la intranet\n\nURL: [la dirección completa]\nCódigo: 403 (captura adjunta)\nHora: [HH:MM, zona horaria]\nQué hago: abrir el enlace desde el correo del [día]\nDesde dónde: red de la oficina\nQué ha cambiado: hace una semana funcionaba\nQuién más lo ve: [solo yo / mi equipo]\n\n¿Podéis decirme si mi usuario ha perdido el permiso o si ha cambiado la ruta?',
        mira: [
          'URL y código exactos.',
          'Hora, entorno y qué ha cambiado.',
          'Captura y a quién afecta.',
          'Una pregunta concreta, no una orden.',
        ] },
    ],
  },

  practica: [
    ['Lee una URL de tu trabajo', 'Coge tres direcciones que uses (el informe, el HRIS, una herramienta de BI) y separa de cada una esquema, dominio, ruta y parámetros. Sin gastar tokens.', 10],
    ['Mira la pestaña Red', 'Abre una página con F12 > Red, recárgala y localiza la petición principal y su código. Anota cuántas peticiones hace la página.', 10],
    ['Opcional: diagnostica un error con Claude', 'Con la plantilla del tema, pasa un error real (limpio de datos sensibles) y comprueba cada hipótesis con TI o la documentación.', 15],
  ],
  entregable: {
    titulo: 'Guía de decisión para compartir un informe y diagnosticar un error',
    enunciado: 'Elige un informe real de tu área (con datos ficticios o agregados) y prepara una guía de una página: dónde puede publicarse y por qué (o por qué no), cómo se controla quién lo ve, qué código de error verías ante cada fallo habitual y qué mensaje enviarías a TI.',
    entrega: [
      'Una descripción del informe: qué datos lleva, si son personales y quién debe verlo.',
      'La decisión de dónde alojarlo y qué versión compartir (detalle o agregada), con el porqué.',
      'Tres errores probables (por ejemplo 403, 404 y 500), qué significa cada uno y qué harías.',
      'El mensaje a TI y el prompt para Claude, con los datos sensibles sustituidos por marcadores.',
    ],
    rubrica: [
      ['Datos', 'No distingue datos personales de agregados.', 'Identifica los datos personales y propone una versión agregada o un entorno con acceso.', 'Y fija un tamaño mínimo de grupo y la revisión de protección de datos.'],
      ['HTTPS y acceso', 'Se apoya en el candado para decidir.', 'Distingue cifrado en tránsito de control de acceso.', 'Y explica cómo se identifica al lector (sesión, permisos) y qué pasa si el enlace se reenvía.'],
      ['Diagnóstico', 'Dice «no funciona».', 'Lee el código y dice quién tiene el problema.', 'Y pide a TI datos concretos (URL, código, hora, captura) con una pregunta concreta.'],
      ['Uso de Claude', 'Pega todo sin limpiar.', 'Da URL y código limpios, con marcadores.', 'Y marca hipótesis y verifica con TI o la documentación.'],
    ],
    revisar: 'Actúa como responsable de seguridad de la información y de soporte de una empresa. Evalúa esta guía con la rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<guia>\n[pega aquí tu guía: informe, decisión, tres errores, mensaje a TI y prompt]\n</guia>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿publicarías el informe tal como lo propone? ¿Con qué condición?\nNo rehagas la guía: señala.',
  },

  errores: [
    ['Fiarse del candado de HTTPS para decidir si se puede publicar algo.', 'HTTPS protege el trayecto; el acceso lo decide el login y los permisos.'],
    ['Reenviar un error como «no funciona» sin URL, código ni hora.', 'URL exacta, código, hora, captura y desde dónde.'],
    ['Pegar a Claude cookies, tokens o nombres reales para que explique un error.', 'Sustituir lo sensible por marcadores; las cookies son llaves.'],
    ['Confundir 401 con 403, o tomar un 301 por un fallo.', '401: sin identificar. 403: identificado y sin permiso. 3xx: redirección.'],
  ],
  clave: {
    frases: [
      { cuando: 'Alguien te dice que «la web no funciona»', frase: '¿Qué URL, qué código sale, a qué hora y desde dónde?', evita: '«Pues arréglalo».' },
      { cuando: 'Te proponen publicar datos de personas', frase: 'El candado protege el trayecto, no quién ve la página: ¿hay control de acceso y aprobación?', evita: '«Es https, está seguro».' },
      { cuando: 'Ves un 4xx o un 5xx', frase: '4xx es la petición o los permisos; 5xx es el servidor.', evita: 'Reiniciar o reinstalar sin mirar el código.' },
      { cuando: 'Pides ayuda a Claude con un error', frase: 'Te paso la URL limpia y el código; marca como hipótesis lo que no puedas saber.', evita: 'Pegar cookies, claves o nombres reales.' },
    ],
    ejemplos: [
      ['Me sale un error en la web.', 'Al abrir [URL limpia] sale 403 desde la oficina desde el martes; ¿permisos o ruta?', 'das URL, código y contexto, y la pregunta es concreta.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'La respuesta es un 401. ¿Qué significa en la práctica?',
        o: [['El servidor no sabe quién eres: hay que identificarte', true, 'MDN: semánticamente significa «no autenticado».'], ['El servidor te conoce pero te deniega el acceso', false, 'Eso es el 403.'], ['La página no existe', false, 'Eso es el 404.']] },
      { tipo: 'detectar', p: '¿Qué línea de este mensaje a Claude es un riesgo?',
        lineas: ['Código: 403 al abrir la URL [DOMINIO_INTERNO]/informe.', 'Hora aproximada: 10:15.', 'Cabecera Cookie completa: sesion=a8f3…', 'Qué hacía: abrir un favorito.'],
        fallo: 2, porque: 'La cookie de sesión es una llave: quien la tenga puede entrar como tú.', arreglo: 'Quitarla y sustituirla por [COOKIE_OMITIDA]; no hace falta para el diagnóstico.' },
    ],
  },
  chuleta: {
    titulo: 'Cómo funciona la web, desde cero',
    puntos: [
      'Navegador pide, DNS traduce el nombre, servidor responde con un código y el contenido. HTTP no recuerda nada: las cookies hacen la sesión.',
      '4xx es la petición o los permisos (401 sin identificar, 403 sin permiso, 404 no encontrado, 429 demasiadas); 5xx es el servidor. 3xx es redirección.',
      'El candado protege el trayecto, no la puerta: los datos personales no van a una web pública, y a Claude se le da la URL limpia, nunca cookies ni claves.',
    ],
    plantilla: 'Mensaje a TI y a Claude para diagnosticar un error de red',
  },
  entrevista: [
    ['Un usuario dice que una página interna «no funciona». ¿Cómo lo diagnosticas?',
     'Pido lo mínimo para dejar de suponer: la URL exacta, el código de estado o el mensaje, la hora, desde dónde accede y si afecta a más gente. Con el código sé de quién es el problema: un 403 o un 401 son de identidad y permisos, un 404 de ruta, un 5xx del servidor. Si es 5xx o afecta a muchos, lo escalo a TI con esos datos; si es de permisos, lo canalizo al responsable del informe. Lo que no hago es reiniciar o reinstalar sin mirar el código.',
     'Método y vocabulario básico de diagnóstico, sin ser técnico de redes.'],
    ['¿Qué te dice el candado de HTTPS en un navegador y qué no?',
     'Que el trayecto entre el navegador y el servidor va cifrado, que no se puede alterar sin que se note y que el servidor es el del dominio (por un certificado de una autoridad). No dice que el contenido sea fiable, ni que la página esté restringida, ni que el sitio esté bien protegido: una web pública con HTTPS sigue siendo pública, y una falsa también puede llevar candado.',
     'Que distingues cifrado en tránsito de control de acceso.'],
    ['Un compañero quiere subir un informe con datos de empleados a una web pública gratuita. ¿Qué haces?',
     'Lo paro y lo explico: «solo con enlace» no es control de acceso, no se puede retirar de todos los sitios y son datos personales. Propongo dos alternativas: un resumen agregado, con tamaño mínimo de grupo, y un sitio interno con inicio de sesión corporativo y permisos por rol, validado por TI y protección de datos. Dejo la decisión por escrito, con quién la tomó y por qué.',
     'Criterio de protección de datos y alternativa constructiva, no solo un «no».'],
    ['¿Qué es una cookie de sesión y qué riesgo tiene?',
     'Un pequeño dato que el servidor da al navegador al iniciar sesión, normalmente un identificador, y que el navegador devuelve en cada petición para que el servidor te reconozca, ya que HTTP no guarda estado. Si alguien la copia, puede actuar como tú, así que no se comparte ni se pega en un chat, y se protege con atributos como Secure, HttpOnly y SameSite.',
     'Que entiendes por qué un identificador de sesión es una credencial.'],
  ],
  esencial: {
    resumen: [
      'Al abrir una página, el navegador pide (petición HTTP) y el servidor responde con un código de estado y el contenido; el DNS traduce el nombre a la dirección del servidor. HTTP no recuerda nada entre peticiones: las cookies crean la sesión.',
      'Una URL tiene esquema, dominio, puerto, ruta, parámetros y ancla (que no se envía al servidor). GET pide y solo lee; POST envía datos y suele cambiar algo.',
      'El primer dígito del código orienta: 2xx bien, 3xx redirección, 4xx petición o permisos (401 sin identificar, 403 sin permiso, 404 no encontrado, 429 demasiadas peticiones), 5xx servidor (500 fallo interno, 503 no disponible).',
      'HTTPS (TLS) da cifrado, integridad y servidor auténtico: protege el trayecto, no quién puede abrir la página. El acceso lo decide el login y los permisos; «solo con enlace» no es control de acceso.',
      'Los datos personales no van a una web pública. Con Claude: URL limpia y código, sin cookies, claves ni nombres reales; sus respuestas son hipótesis que se comprueban con TI o la documentación.',
    ],
    tabla: { titulo: 'Qué hacer ante cada código', cab: ['Si ves…', 'Quién tiene el problema', 'Qué haces'], filas: [
      ['200 y la página sale mal', 'La página o el navegador', 'Prueba otro navegador, mira la pestaña Red y avisa al autor'],
      ['301', 'Nadie: redirección', 'Actualiza el enlace guardado'],
      ['401', 'Tú, sin identificarte', 'Inicia sesión con tu cuenta'],
      ['403', 'Permisos', 'Pide acceso al responsable con URL y usuario'],
      ['404', 'La ruta, o un acceso ocultado', 'Revisa la ruta; si debería existir, pregunta a TI'],
      ['429, 500, 503', 'Límite, o servidor', 'Espera y reintenta (429, 503); 500 persistente, a TI'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Mensaje a TI y a Claude para diagnosticar un error de red', uso: 'Para entender un error con Claude y preparar el aviso a TI, sin datos sensibles.',
        texto: 'Eres un ingeniero de soporte que me ayuda a entender un error. No ves mi red ni mi servidor.\n\nCONTEXTO:\n- URL (sin datos sensibles; sustituidos por marcadores): [https://[DOMINIO]/[RUTA]]\n- Método: [GET / POST] · Código: [403 / 404 / 500…] · Mensaje exacto: [texto]\n- Hora y zona horaria: [ ] · Desde dónde: [oficina / VPN / casa]\n- Qué hacía y qué ha cambiado: [ ]\n- Quién más lo ve: [solo yo / varios]\n- He quitado cookies, claves, nombres y direcciones internas que no hacen falta.\n\nTAREA:\n1. Explica el código en dos frases, en lenguaje llano.\n2. Ordena las causas más probables.\n3. Dime qué comprobar yo y qué debe comprobar TI.\n4. Redacta un mensaje a TI de 5 líneas con los datos anteriores.\n\nFORMATO: lista numerada; marca como [HIPÓTESIS] lo que no puedas saber.\nLÍMITES: no inventes la configuración de mi empresa ni límites o cabeceras de ningún servicio; si falta algo, dime qué pedir.\nVERIFICACIÓN: al final, las tres comprobaciones que haría antes de fiarme.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista antes de publicar o compartir un informe', uso: 'Antes de subir un informe a una web o enviar un enlace.',
        texto: '[ ] ¿Lleva datos personales por persona? Si sí, no sale del entorno de la empresa\n[ ] ¿Basta un resumen agregado? Tamaño mínimo de grupo: [ ]\n[ ] ¿Dónde se aloja? Sitio interno con inicio de sesión: [sí / no]\n[ ] ¿Quién puede verlo y cómo se identifica? Permisos por rol: [ ]\n[ ] El enlace no se comparte como única protección («solo con enlace» no vale)\n[ ] HTTPS activo (condición mínima, no suficiente)\n[ ] Revisión de TI y del delegado de protección de datos: [fecha]\n[ ] Quién decidió, cuándo y por qué: [registro]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Aviso a TI por un error de acceso', uso: 'Para dar a TI lo que necesita en el primer mensaje.',
        texto: 'Asunto: [código] al abrir [nombre del recurso]\n\nURL: [dirección completa]\nCódigo: [ ] (captura adjunta)\nHora y zona horaria: [ ]\nQué hago: [abrir un enlace del correo / un favorito]\nDesde dónde: [oficina / VPN / casa]\nQué ha cambiado: [funcionaba hasta ...]\nQuién más lo ve: [ ]\n\nPregunta: [¿ha cambiado mi permiso, la ruta o el servidor?]' },
    ],
  },
  repaso: [
    ['¿Qué pasa, en orden, al abrir una página?', 'El navegador toma la URL, el DNS traduce el nombre a la IP del servidor, el navegador envía una petición HTTP, el servidor responde con un código y el contenido, y el navegador lo pinta pidiendo lo que falta.'],
    ['¿Qué diferencia hay entre 401 y 403?', '401: el servidor no sabe quién eres (no autenticado). 403: te conoce y te deniega el acceso (sin permiso).'],
    ['¿Qué protege HTTPS y qué no?', 'Protege el trayecto (cifrado, integridad y servidor auténtico); no decide quién puede abrir la página ni garantiza que el contenido sea fiable.'],
    ['¿Por qué no se sube un informe con datos de empleados a una web pública «solo con enlace»?', 'Porque el enlace no es control de acceso: se reenvía y filtra, no se puede retirar de todos los sitios y son datos personales.'],
    ['¿Qué datos no pegas nunca a Claude al pedir ayuda con un error?', 'Cookies, tokens y claves (son llaves), y nombres, direcciones internas o datos personales que no hagan falta; los sustituyes por marcadores.'],
  ],
  masAlla: [
    ['Qué cambia en una arquitectura real', 'Una web de verdad suma balanceadores, cachés, bases de datos y una red de distribución de contenido. Cómo se organiza todo eso lo verás en la lección 11.1 (arquitectura de una web o app).'],
    ['HTTP y las APIs', 'Una API usa exactamente este mismo idioma: peticiones con método y URL y respuestas con código. Por eso los 401, 403, 404 y 429 también aparecen cuando Claude o una macro llaman a una API; lo verás en 13.3.'],
    ['Versiones de HTTP y de TLS', 'Existen varias versiones de HTTP y de TLS (MDN indica que TLS 1.3 es la más usada y que 1.0 y 1.1 no deben usarse). Para decidir y diagnosticar no hace falta más; si TI habla de «versiones», se lo preguntas.'],
  ],
  glosario: [
    ['Navegador (user-agent)', 'Programa que pide las páginas al servidor y las muestra; siempre inicia la petición.'],
    ['Servidor', 'Ordenador siempre encendido que guarda las páginas y responde a las peticiones.'],
    ['URL', 'Dirección completa de un recurso: esquema, dominio, puerto, ruta, parámetros y ancla.'],
    ['DNS', 'Sistema que traduce un nombre de dominio en la dirección IP del servidor.'],
    ['Código de estado', 'Número de tres cifras con el que el servidor resume el resultado de la petición.'],
    ['HTTPS / TLS', 'HTTP con una capa que cifra, comprueba la integridad y autentica al servidor con un certificado.'],
    ['Cookie', 'Pequeño dato que el servidor da al navegador y este devuelve en cada petición; la de sesión identifica quién eres.'],
    ['Control de acceso', 'Lo que decide quién puede ver o hacer algo (login y permisos); no es lo mismo que el cifrado.'],
  ],
  fuentes: [
    ['MDN · Overview of HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'],
    ['MDN · HTTP response status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status'],
    ['MDN · HTTP request methods', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods'],
    ['MDN · What is a URL?', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL'],
    ['MDN · DNS (glosario)', 'https://developer.mozilla.org/en-US/docs/Glossary/DNS'],
    ['MDN · Transport Layer Security (TLS)', 'https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security'],
    ['MDN · Using HTTP cookies', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies'],
    ['RFC 9110 · HTTP Semantics', 'https://httpwg.org/specs/rfc9110.html'],
  ],
};
