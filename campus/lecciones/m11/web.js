// Lección 11.1 · Cómo funciona una web o una app (formato v5: solo datos)
// Fuentes: MDN «How the web works» y Cloudflare Pages docs. Caso real: este campus. Verificadas el 2026-11-26.
window.LECCIONES_V5['11-01'] = {
  id: '11-01', modulo: '11', orden: 1,
  titulo: 'Cómo funciona una web o una app',
  subtitulo: 'Navegador, servidor, base de datos y servicios: las piezas que tienes que saber nombrar para decidir y encargar',
  minutos: 20, minPractica: 20, dominios: ['D1'],
  aprender: [
    ['Nombrar las piezas', 'Navegador (cliente), servidor, base de datos y servicios externos.'],
    ['Entender una petición', 'Qué pasa desde que escribes una dirección hasta que ves la página.'],
    ['Leer una arquitectura', 'Cómo está montada esta academia, pieza a pieza.'],
  ],
  idea: {
    texto: [
      'Toda web funciona igual: tu <strong>navegador</strong> (el cliente) pide algo a un <strong>servidor</strong>, y el servidor responde. Para encontrarlo, el nombre (academia.ejemplo.com) se traduce a una dirección con el <strong>DNS</strong>, la «agenda» de internet. La conversación usa <strong>HTTP</strong>; con <strong>HTTPS</strong> va cifrada y nadie puede leerla por el camino.',
      'Una web <strong>estática</strong> solo entrega archivos iguales para todos. Una <strong>dinámica</strong> necesita además una <strong>base de datos</strong> (lo que cambia: usuarios, progreso, pedidos) y lógica en un servidor o en un servicio. Esta academia combina las dos: la carcasa es estática y los datos de cada alumno viven en un servicio con inicio de sesión.',
    ],
    visual: { tipo: 'tabla', titulo: 'Las piezas de esta academia', ancho: 680, cab: ['Pieza', 'Qué hace', 'En esta academia'], filas: [
      ['Navegador', 'Pinta la página y ejecuta su JavaScript', 'Tu Chrome o tu móvil'],
      ['Alojamiento', 'Sirve los archivos de la web', 'Cloudflare Pages (la carcasa, sin lecciones)'],
      ['Inicio de sesión', 'Comprueba quién eres', 'Supabase Auth (correo y contraseña, por invitación)'],
      ['Base de datos', 'Guarda lo que cambia', 'Supabase: progreso de cada alumno'],
      ['Almacén de archivos', 'Guarda archivos protegidos', 'Supabase Storage: lecciones, solo con sesión'],
      ['Código fuente', 'Historia de todos los cambios', 'GitHub (repositorio privado)'],
    ] },
  },
  pasos: [
    ['Separa lo que es igual para todos de lo que cambia', 'Lo igual puede ser estático; lo que cambia necesita base de datos.'],
    ['Pregunta quién usará la app', 'Una persona, un equipo, toda la empresa o clientes de fuera.'],
    ['Pregunta qué datos guarda', 'Y si son personales (lección 08.1).'],
    ['Dibuja las piezas', 'Con la tabla de esta lección como modelo.'],
    ['Pide a Claude el esquema', 'Con la plantilla, y revisa que cada pieza tenga un porqué.'],
  ],
  regla: 'antes de encargar una app, <strong>nombra sus piezas</strong>: qué se sirve, dónde se guardan los datos y quién entra.',
  antesDespues: [
    ['«Quiero una web para que mi equipo vea sus indicadores».',
     '«Web con inicio de sesión de la empresa; los datos agregados se leen de una lista de SharePoint; cada responsable ve solo su área; sin datos personales». Ahora se puede decidir dónde y cómo.',
     'De idea a piezas'],
  ],
  decision: { cab: ['Si la app…', 'Necesita'], filas: [
    ['Muestra lo mismo a todos', 'Solo alojamiento (web estática).'],
    ['Guarda datos que cambian', 'Base de datos.'],
    ['Cada persona ve lo suyo', 'Inicio de sesión y reglas por usuario (lección 11.2).'],
    ['Cobra', 'Pasarela de pagos (lección 11.3).'],
    ['Es solo para la empresa', 'Mira primero las herramientas internas (lección 11.4).'],
  ] },
  alarma: 'lo que llega al navegador lo puede leer el usuario. Por eso en esta academia las lecciones no se sirven en abierto y ninguna clave secreta viaja a la web (lección 09.5).',
  errores: [
    ['Confundir alojamiento con base de datos.', 'Uno sirve archivos; la otra guarda datos.'],
    ['Pensar que «web» implica pública.', 'Puede requerir inicio de sesión.'],
    ['Encargar sin nombrar piezas.', 'Tabla de piezas antes.'],
  ],
  practica: [
    ['Dibuja una app que uses', 'Elige una herramienta de tu empresa y rellena la tabla de piezas: qué crees que hay detrás.', 10],
    ['Tu idea en piezas', 'Con la plantilla, pide a Claude el esquema de una app para tu equipo y revísalo.', 10],
  ],
  esencial: {
    resumen: [
      'Navegador pide, servidor responde; DNS traduce el nombre; HTTPS cifra.',
      'Estática: archivos iguales para todos. Dinámica: además base de datos y lógica.',
      'Piezas: alojamiento, inicio de sesión, base de datos, almacén, código.',
      'Lo que llega al navegador es legible.',
    ],
    tabla: { titulo: 'Estática o dinámica', cab: ['Tipo', 'Ejemplo'], filas: [
      ['Estática', 'Una guía de bienvenida'], ['Dinámica', 'Esta academia, con progreso por alumno'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Esquema de arquitectura de una idea', uso: 'Para entender qué piezas necesita una app antes de encargarla.',
        texto: 'Quiero [idea en una frase] para [quién: yo / mi equipo / toda la empresa / clientes].\nGuardará [qué datos; ¿personales?].\nExplícamelo como a alguien que no programa:\n1. Qué piezas necesita (alojamiento, inicio de sesión, base de datos, pagos, IA) y por qué cada una.\n2. Dos opciones para montarlo (una con herramientas de Microsoft 365 y otra propia), con ventajas, riesgos y coste aproximado.\n3. Qué preguntaría TI o seguridad.' },
    ],
  },
  repaso: [
    ['¿Qué hace el DNS?', 'Traduce el nombre de una web a la dirección del servidor.'],
    ['¿Qué diferencia una web estática de una dinámica?', 'La estática sirve archivos iguales para todos; la dinámica guarda y muestra datos que cambian.'],
    ['¿Dónde se guarda el progreso de cada alumno en esta academia?', 'En la base de datos de Supabase, protegida por inicio de sesión y reglas por usuario.'],
  ],
  masAlla: [
    ['Códigos de respuesta', 'El servidor responde con un código: 200 (bien), 404 (no existe), 403 (prohibido), 503 (no disponible). Te ayudarán a entender los errores que te cuente un agente.'],
    ['Cloudflare Pages', 'Publica webs en una red global y se conecta a GitHub: cada cambio subido se publica solo. Para lógica de servidor ofrece funciones que se ejecutan sin un servidor propio.'],
  ],
  glosario: [
    ['Cliente', 'El navegador o la app que pide información.'],
    ['Servidor', 'El ordenador que responde y entrega la información.'],
    ['DNS', 'Sistema que traduce nombres de web en direcciones.'],
    ['HTTPS', 'Versión cifrada de HTTP.'],
  ],
  fuentes: [
    ['MDN · How the web works', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
    ['Cloudflare Pages', 'https://developers.cloudflare.com/pages/'],
  ],
};
