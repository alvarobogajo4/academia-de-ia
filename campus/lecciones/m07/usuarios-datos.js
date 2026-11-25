// Lección 07.6 · Usuarios y datos (formato v5: solo datos)
// Fuentes: Claude Docs · API and data retention; caso real: este campus (supabase/esquema.sql). Verificadas el 2026-11-25.
window.LECCIONES_V5['07-06'] = {
  id: '07-06', modulo: '07', orden: 6,
  titulo: 'Usuarios y datos',
  subtitulo: 'Cuentas, datos de cada usuario separados en el servidor y qué pasa con lo que envías a la API',
  minutos: 25, minPractica: 30, dominios: ['D5'],
  aprender: [
    ['Separar los datos de cada usuario', 'Reglas en la base de datos, no solo en la pantalla.'],
    ['Probar la separación', 'Con un segundo usuario simulado y sin sesión.'],
    ['Conocer qué guarda la API', 'Retención por defecto, excepciones y funciones que guardan datos.'],
  ],
  idea: {
    texto: [
      'En cuanto un sistema tiene varios usuarios, la pregunta clave es: <strong>¿puede alguien ver los datos de otro?</strong> Esconder botones en la pantalla no protege nada; la separación tiene que estar en el <strong>servidor</strong>. Este campus lo hace con <strong>reglas por fila</strong> en la base de datos: cada fila de progreso lleva el identificador de su dueño y la base de datos solo deja leer, cambiar o crear las propias. Y se comprobó con un segundo usuario simulado intentando leer, cambiar y crear datos ajenos.',
      'La otra mitad es lo que envías a la API. Según la documentación de retención, el contenido de las conversaciones <strong>no se conserva por defecto</strong>, con excepciones: algunos modelos requieren 30 días de retención, los lotes y archivos se guardan mientras dure la función (los resultados de lotes, 29 días) y el contenido marcado por seguridad puede guardarse más tiempo. Lo prudente: <strong>enviar solo lo necesario y seudonimizado</strong>.',
    ],
    visual: { tipo: 'tabla', titulo: 'Cómo protege este campus los datos de cada alumno', ancho: 640, cab: ['Capa', 'Qué se hizo'], filas: [
      ['Cuentas', 'Acceso solo por invitación, con correo y contraseña; registro libre desactivado'],
      ['Reglas por fila', 'Cada alumno solo lee y escribe su fila de progreso'],
      ['Sin sesión', 'Los visitantes anónimos no pueden leer nada'],
      ['Contenido', 'Lecciones en un almacén privado, entregadas solo con sesión'],
      ['Prueba', 'Script con un segundo usuario simulado que intenta leer, cambiar y crear datos ajenos'],
    ] },
  },
  pasos: [
    ['Cada dato con su dueño', 'Toda fila lleva el identificador del usuario al que pertenece.'],
    ['Reglas en el servidor', 'La base de datos solo permite operar con las filas propias.'],
    ['Quita el acceso anónimo', 'Sin sesión, nada.'],
    ['Prueba el ataque', 'Un segundo usuario intenta leer, cambiar y crear datos ajenos; y sin sesión.'],
    ['Minimiza lo que envías a la API', 'Solo los campos necesarios, sin identificadores directos.'],
  ],
  regla: 'la separación entre usuarios <strong>la impone el servidor y se prueba atacándola</strong>; a la API, solo lo necesario.',
  antesDespues: [
    ['Un panel de equipo que filtra en la pantalla «solo tu área», pero la consulta devuelve todos los datos.',
     'La consulta en el servidor ya filtra por el área del usuario; la pantalla solo pinta lo que recibe.',
     'Filtrar en el servidor'],
    ['Enviar a la API la exportación con nombre, DNI y salario para clasificar bajas.',
     'Enviar solo un identificador seudonimizado, el área, la antigüedad y el motivo de baja.',
     'Minimización'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Hay datos de varios usuarios', 'Reglas por fila en la base de datos.'],
    ['Los datos se filtran en la pantalla', 'Mueve el filtro al servidor.'],
    ['Has cambiado las reglas', 'Vuelve a pasar la prueba de dos usuarios.'],
    ['Envías datos personales a la API', 'Minimiza y seudonimiza.'],
    ['Necesitas retención cero', 'Consulta las condiciones de tu acuerdo con Anthropic (no todas las funciones son compatibles).'],
  ] },
  alarma: 'probar la seguridad solo con tu propio usuario no prueba nada: siempre ves tus datos. La prueba de verdad es otro usuario intentando ver los tuyos, y alguien sin sesión.',
  errores: [
    ['Separar usuarios solo en la pantalla.', 'Reglas en el servidor.'],
    ['Probar con tu usuario.', 'Segundo usuario y sin sesión.'],
    ['Enviar datos completos a la API.', 'Minimizar y seudonimizar.'],
    ['Suponer que nada se guarda.', 'Conocer las excepciones de retención.'],
  ],
  practica: [
    ['Lee las reglas reales', 'Abre supabase/esquema.sql de este proyecto y explica qué hace cada regla de la tabla de progreso.', 15],
    ['Diseña tu prueba', 'Para un panel de RR. HH. con varios responsables, escribe los casos de la prueba de dos usuarios.', 10],
    ['Minimiza un envío', 'Toma una exportación ficticia y decide qué columnas salen hacia la API y cuáles no.', 5],
  ],
  esencial: {
    resumen: [
      'Cada dato con su dueño y reglas por fila en el servidor.',
      'Se prueba con un segundo usuario y sin sesión.',
      'API: por defecto no conserva el contenido, con excepciones (algunos modelos, lotes, archivos, contenido marcado).',
      'A la API, solo lo necesario y seudonimizado.',
    ],
    tabla: { titulo: 'Prueba de separación', cab: ['Caso', 'Resultado esperado'], filas: [
      ['B lee los datos de A', '0 filas'], ['B cambia los datos de A', '0 filas cambiadas'], ['B crea datos a nombre de A', 'Rechazado'], ['Sin sesión', 'Permiso denegado'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Pedir reglas por fila a Claude Code', uso: 'Al crear una tabla con datos de usuarios.',
        texto: 'La tabla [nombre] guarda datos de cada usuario (columna user_id).\nCrea reglas por fila para que cada usuario solo pueda leer, crear, cambiar y borrar sus filas, y que sin sesión no se pueda nada.\nDespués escribe una prueba que simule a un segundo usuario intentando leer, cambiar y crear datos del primero, y que se deshaga sola.\nEnséñame el resultado de la prueba.' },
    ],
  },
  repaso: [
    ['¿Por qué no basta con esconder datos en la pantalla?', 'Porque la consulta puede devolverlos igualmente; la separación debe estar en el servidor.'],
    ['¿Cómo se prueba que un usuario no ve los datos de otro?', 'Con un segundo usuario que intenta leer, cambiar y crear datos ajenos, y sin sesión.'],
    ['¿Conserva la API el contenido por defecto?', 'No por defecto, pero hay excepciones: algunos modelos requieren 30 días, y funciones como lotes y archivos guardan datos.'],
  ],
  masAlla: [
    ['Retención cero', 'Existe un acuerdo de retención cero para organizaciones, gestionado con Anthropic; no está disponible para algunos modelos ni para todas las funciones (por ejemplo, los lotes).'],
    ['La prueba que se deshace sola', 'La prueba de este campus (supabase/prueba-rls.sql) se ejecuta dentro de una transacción que termina con un error a propósito: comprueba todo y no deja rastro en la base de datos.'],
  ],
  glosario: [
    ['Reglas por fila (RLS)', 'Reglas de la base de datos que limitan qué filas puede ver o cambiar cada usuario.'],
    ['Seudonimizar', 'Sustituir identificadores directos por códigos, guardando aparte la correspondencia.'],
    ['Retención', 'Tiempo que un servicio conserva los datos que recibe.'],
  ],
  fuentes: [
    ['Claude Docs · API and data retention', 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention'],
  ],
};
