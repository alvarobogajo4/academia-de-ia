// Lección 11.2 · Varios usuarios: quién entra y qué ve (formato v5: solo datos)
// Fuentes: Supabase docs (Auth, Row Level Security, API keys) y Claude Docs · API and data retention. Caso real: este campus. Verificadas el 2026-11-26.
// Incluye la antigua lección 07.6 (Usuarios y datos), fusionada el 2026-11-26.
window.LECCIONES_V5['11-02'] = {
  id: '11-02', modulo: '11', orden: 2,
  titulo: 'Varios usuarios: quién entra y qué ve',
  subtitulo: 'Autenticación, autorización, claves y reglas por usuario: cómo una app separa los datos de cada persona y qué envía a la IA',
  minutos: 25, minPractica: 30, dominios: ['D5'],
  aprender: [
    ['Distinguir autenticación y autorización', 'Quién eres frente a qué puedes ver y hacer.'],
    ['Saber dónde está la protección y probarla', 'En reglas de la base de datos, no en la pantalla; con un segundo usuario y sin sesión.'],
    ['Minimizar lo que va a la IA', 'Qué conserva la API por defecto y por qué enviar solo lo necesario y seudonimizado.'],
  ],
  idea: {
    texto: [
      'Una app con varios usuarios resuelve dos preguntas. <strong>Autenticación</strong>: ¿quién eres? (correo y contraseña, inicio de sesión de la empresa…). <strong>Autorización</strong>: ¿qué puedes ver y hacer? En esta academia, la primera la resuelve el inicio de sesión por invitación; la segunda, <strong>reglas por fila</strong> en la base de datos: cada fila de progreso tiene dueño y la base de datos solo deja tocar las propias.',
      'Por eso la <strong>clave pública</strong> de Supabase puede estar en la web: según su documentación, solo llega a lo que las reglas permiten. La <strong>clave secreta</strong> se salta las reglas y jamás debe ir al navegador. Y una tabla sin reglas activadas queda abierta a cualquiera con la clave pública: es el error más grave y más común.',
    ],
    visual: { tipo: 'tabla', titulo: 'Cómo separa esta academia a sus alumnos', ancho: 660, cab: ['Pregunta', 'Respuesta técnica', 'En lenguaje llano'], filas: [
      ['¿Quién puede entrar?', 'Registro libre desactivado; solo invitación', 'Nadie se apunta solo'],
      ['¿Quién eres?', 'Inicio de sesión con correo y contraseña', 'Demuestras que eres tú'],
      ['¿Qué ves?', 'Reglas por fila sobre la tabla de progreso', 'Solo tu progreso'],
      ['¿Y sin sesión?', 'Sin permisos para visitantes anónimos', 'Nada'],
      ['¿Cómo se comprobó?', 'Prueba con un segundo usuario simulado', 'Intentamos colarnos y no se pudo'],
    ] },
    nota: ['Y lo que envías a la IA', 'según la documentación de retención de Anthropic, la API no conserva el contenido por defecto, con excepciones (algunos modelos, lotes, archivos y contenido marcado por seguridad). Lo prudente: enviar solo los campos necesarios y seudonimizados.'],
  },
  pasos: [
    ['Decide cómo se entra', 'Registro libre, invitación o cuenta de la empresa.'],
    ['Decide qué ve cada perfil', 'Alumno, responsable, administrador: tabla de permisos.'],
    ['Exige reglas en la base de datos', 'Activadas en todas las tablas, antes de cargar datos.'],
    ['Clave secreta fuera de la web', 'Solo en el servidor o en un gestor de secretos.'],
    ['Prueba el ataque', 'Un segundo usuario intenta leer, cambiar y crear datos ajenos; y alguien sin sesión.'],
    ['Minimiza lo que envías a la IA', 'Solo los campos necesarios, sin identificadores directos.'],
  ],
  regla: 'la separación entre usuarios la imponen <strong>las reglas de la base de datos</strong>; la pantalla solo pinta lo que estas permiten.',
  antesDespues: [
    ['Un cuadro de mando que esconde los datos de otras áreas con un filtro en la pantalla.',
     'Reglas por fila: cada responsable solo recibe las filas de su área. Aunque alguien manipule la página, la base de datos no le da más.',
     'Proteger en el servidor'],
    ['Enviar a la IA la exportación con nombre, DNI y salario para clasificar bajas.',
     'Enviar solo un identificador seudonimizado, el área, la antigüedad y el motivo de baja.',
     'Minimización'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Es solo para tu empresa', 'Inicio de sesión de la empresa (Microsoft) mejor que contraseñas propias.'],
    ['Hay perfiles distintos', 'Tabla de permisos por perfil antes de construir.'],
    ['Usas una clave en la web', 'Que sea la pública y con reglas activadas.'],
    ['Has cambiado las reglas', 'Repite la prueba de dos usuarios.'],
    ['Envías datos personales a la IA', 'Minimiza y seudonimiza.'],
    ['Necesitas retención cero', 'Consulta las condiciones del acuerdo de tu empresa con el proveedor (no todas las funciones son compatibles).'],
  ] },
  alarma: 'una tabla sin reglas activadas en un servicio como Supabase es legible y modificable por cualquiera que tenga la clave pública, que está en la web. Exige siempre la prueba de «sin sesión» y «otro usuario».',
  errores: [
    ['Proteger solo en la pantalla.', 'Reglas en la base de datos.'],
    ['Clave secreta en la web.', 'Solo en el servidor.'],
    ['Tablas sin reglas.', 'Activadas antes de cargar datos.'],
    ['Probar solo con tu usuario.', 'Segundo usuario y sin sesión.'],
    ['Enviar datos completos a la IA.', 'Minimizar y seudonimizar.'],
  ],
  practica: [
    ['Tabla de permisos', 'Para una app de tu equipo, escribe qué ve y qué puede hacer cada perfil.', 10],
    ['Diseña tu prueba', 'Para un panel de RR. HH. con varios responsables, escribe los casos de la prueba de dos usuarios.', 10],
    ['Minimiza un envío', 'Toma una exportación ficticia y decide qué columnas salen hacia la IA y cuáles no.', 5],
    ['Las preguntas al proveedor', 'Usa la plantilla con un proveedor o con Claude sobre una app que te propongan.', 10],
  ],
  esencial: {
    resumen: [
      'Autenticación = quién eres. Autorización = qué puedes ver y hacer.',
      'Clave pública en la web (solo llega a lo que permiten las reglas); secreta, nunca.',
      'Reglas por fila en la base de datos, activadas en todas las tablas.',
      'Se prueba con otro usuario y sin sesión.',
      'A la IA, solo lo necesario y seudonimizado.',
    ],
    tabla: { titulo: 'Claves', cab: ['Clave', 'Dónde'], filas: [
      ['Pública (publishable)', 'Web o app, con reglas'], ['Secreta (secret)', 'Solo servidor'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Preguntas de seguridad para una app con usuarios', uso: 'Para revisar una app propia, de un agente o de un proveedor.',
        texto: 'Revisa la seguridad de [app] y responde en lenguaje sencillo:\n1. ¿Cómo se entra (registro libre, invitación, cuenta de empresa)?\n2. ¿Qué ve y qué puede hacer cada perfil?\n3. ¿Dónde se imponen los permisos: en la pantalla o en la base de datos?\n4. ¿Qué claves hay en la web y cuáles solo en el servidor?\n5. ¿Todas las tablas tienen reglas activadas?\n6. ¿Cómo se ha probado que un usuario no ve los datos de otro, y sin sesión?' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir reglas por fila a Claude Code', uso: 'Al crear una tabla con datos de usuarios.',
        texto: 'La tabla [nombre] guarda datos de cada usuario (columna user_id).\nCrea reglas por fila para que cada usuario solo pueda leer, crear, cambiar y borrar sus filas, y que sin sesión no se pueda nada.\nDespués escribe una prueba que simule a un segundo usuario intentando leer, cambiar y crear datos del primero, y que se deshaga sola.\nEnséñame el resultado de la prueba.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre autenticación y autorización?', 'Autenticación es comprobar quién eres; autorización, qué puedes ver y hacer.'],
    ['¿Por qué la clave pública puede estar en la web?', 'Porque solo llega a lo que permiten las reglas de la base de datos.'],
    ['¿Qué pasa con una tabla sin reglas activadas?', 'Que cualquiera con la clave pública puede leerla y modificarla.'],
    ['¿Conserva la API el contenido por defecto?', 'No por defecto, pero hay excepciones: algunos modelos requieren 30 días, y funciones como lotes y archivos guardan datos.'],
  ],
  masAlla: [
    ['La prueba que se deshace sola', 'La prueba de este campus (supabase/prueba-rls.sql) se ejecuta dentro de una transacción que termina con un error a propósito: comprueba todo y no deja rastro en la base de datos.'],
    ['Retención cero', 'Existe un acuerdo de retención cero para organizaciones, gestionado con Anthropic; no está disponible para algunos modelos ni para todas las funciones (por ejemplo, los lotes).'],
    ['Tokens de sesión', 'Al iniciar sesión, el servicio entrega un token (JWT) que acompaña cada petición; la base de datos lo usa para saber quién eres y aplicar las reglas.'],
    ['Claves antiguas', 'Supabase está retirando sus claves antiguas («anon» y «service_role») en favor de las nuevas publicable y secreta; esta academia ya usa la publicable.'],
  ],
  glosario: [
    ['Autenticación', 'Comprobar la identidad de quien entra.'],
    ['Autorización', 'Decidir qué puede ver y hacer cada usuario.'],
    ['Reglas por fila (RLS)', 'Reglas de la base de datos que limitan qué filas ve cada usuario.'],
    ['Seudonimizar', 'Sustituir identificadores directos por códigos, guardando aparte la correspondencia.'],
    ['Retención', 'Tiempo que un servicio conserva los datos que recibe.'],
  ],
  fuentes: [
    ['Claude Docs · API and data retention', 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention'],
    ['Supabase · Auth', 'https://supabase.com/docs/guides/auth'],
    ['Supabase · Row Level Security', 'https://supabase.com/docs/guides/database/postgres/row-level-security'],
    ['Supabase · API keys', 'https://supabase.com/docs/guides/getting-started/api-keys'],
  ],
};
