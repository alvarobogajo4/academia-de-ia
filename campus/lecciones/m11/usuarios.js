// Lección 11.2 · Varios usuarios: quién entra y qué ve — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: la app de vacaciones y permisos del equipo (datos ficticios). Caso real: este campus.
// Fuentes verificadas el 2026-11-29: Supabase · API keys (clave publicable, segura en la web y limitada por RLS; clave secreta,
// se salta RLS y nunca va al navegador; las claves antiguas anon y service_role se retiran a principios de 2027) y Row Level
// Security (una tabla de un esquema expuesto sin RLS la puede leer y escribir cualquier rol con permisos sobre ella; en proyectos
// existentes, las tablas nuevas pueden dar todos los permisos a anon y authenticated). Claude Docs · API and data retention
// (el contenido no se conserva por defecto, salvo algunos modelos que exigen 30 días; lotes 29 días; archivos hasta que se
// borran; lo marcado por seguridad, hasta 2 años; la retención cero se acuerda por organización y no cubre todas las funciones).
// Incluye la antigua lección 07.6 (Usuarios y datos), fusionada el 2026-11-26.
window.LECCIONES_V5['11-02'] = {
  id: '11-02', modulo: '11', orden: 2, formato: 7,
  titulo: 'Varios usuarios: quién entra y qué ve',
  subtitulo: 'Autenticación, autorización, claves y reglas por usuario: cómo una app separa los datos de cada persona y qué envía a la IA',
  minutos: 30, minPractica: 60, dominios: ['D5'],
  aprender: [
    ['Distinguir autenticación y autorización', 'Quién eres frente a qué puedes ver y hacer.'],
    ['Saber dónde está la protección y probarla', 'En reglas de la base de datos, no en la pantalla; con otro usuario y sin sesión.'],
    ['Minimizar lo que va a la IA', 'Qué conserva la API y por qué enviar solo lo necesario y seudonimizado.'],
  ],

  apertura: {
    encargo: [
      'Ya sabes de qué piezas está hecha la <strong>app de vacaciones y permisos</strong> (lección 11.1). Ahora toca lo delicado: la persona solicita, su responsable aprueba, RR. HH. lo ve todo y Nóminas necesita las aprobadas. Y algunos motivos de permiso revelan salud («hospitalización de un familiar»).',
      'Además, una función con IA avisará al responsable si se solapan demasiadas ausencias en su equipo. Antes de encargarla tienes que dejar escrito quién ve qué y cómo se comprobará.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Dónde se impide que un responsable vea las solicitudes de otro equipo?',
        o: [
          ['En la pantalla: un filtro que solo muestra su equipo', false, 'Lo que llega al navegador es legible (lección 11.1). Si la base de datos le envía todo, puede verlo todo.'],
          ['En la base de datos: reglas que solo le entregan las filas de su equipo', true, 'La separación la imponen las reglas; la pantalla solo pinta lo que estas permiten. Sesión 2.'],
          ['En el contrato con el proveedor', false, 'Ayuda a exigirlo, pero no lo impone técnicamente.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Quién y qué', minutos: 9,
      titulo: 'Quién eres y qué puedes ver',
      pregunta: '¿Qué dos preguntas resuelve una app con varios usuarios?',
      problema: 'Cuatro perfiles (empleado, responsable, RR. HH. y Nóminas) y un dato sensible (el motivo del permiso). Si no lo decides tú, lo decidirá quien construya la app.',
      idea: [
        'Una app con varios usuarios resuelve dos preguntas. <strong>Autenticación</strong>: ¿quién eres? (correo y contraseña, la cuenta de la empresa…). <strong>Autorización</strong>: ¿qué puedes ver y hacer? Son cosas distintas: que alguien haya entrado no dice nada de lo que puede tocar.',
        'Para una app de la empresa, lo mejor suele ser entrar con la <strong>cuenta de Microsoft de la empresa</strong>: quien deja la empresa pierde el acceso el mismo día, sin que nadie tenga que acordarse de darle de baja. Y la autorización se escribe en una <strong>tabla de permisos</strong>: qué ve y qué puede hacer cada perfil, también sin sesión.',
      ],
      visual: { tipo: 'tabla', titulo: 'Tabla de permisos (borrador)', ancho: 640, cab: ['Perfil', 'Ve', 'Puede hacer'], filas: [
        ['Empleado', 'Sus solicitudes (con motivo)', 'Crear y cancelar las suyas pendientes'],
        ['Responsable', 'Las de su equipo (sin motivo)', 'Aprobar o rechazar las de su equipo'],
        ['RR. HH.', 'Todas (con motivo)', 'Corregir y anular'],
        ['Nóminas · sin sesión', 'Solo aprobadas, sin motivo · nada', 'Nada · nada'],
      ] },
      porDentro: [
        'Al iniciar sesión, el servicio entrega un <strong>token</strong> que acompaña cada petición; la base de datos lo usa para saber quién eres y aplicar las reglas. Por eso la tabla de permisos no es documentación: es lo que el agente traducirá a reglas.',
        'El dato sensible va en su propio nivel de acceso. El responsable aprueba viendo el tipo de permiso y las fechas; el motivo, solo la persona y RR. HH. Es la minimización de la lección 02.7 aplicada al diseño.',
      ],
      dilo: {
        termino: 'Control de acceso basado en roles', en: 'role-based access control (RBAC)',
        define: 'Modelo en el que los permisos se asignan a perfiles (roles) y cada usuario recibe los de su rol, en lugar de configurarlos persona a persona.',
        equipo: 'Cada perfil ve y hace solo lo suyo, y está escrito en una tabla.',
        tecnico: 'Autenticación con el IdP corporativo y autorización por rol y equipo, con los campos sensibles en un nivel de acceso aparte.',
        direccion: 'Cada persona accede solo a lo que necesita para su trabajo, y lo podemos demostrar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Autenticación o autorización?',
          cajas: ['Autenticación', 'Autorización'],
          items: [
            ['Entrar con la cuenta de Microsoft de la empresa', 0, 'Demuestra quién eres.'],
            ['Que el responsable solo vea las solicitudes de su equipo', 1, 'Decide qué puedes ver.'],
            ['Que Nóminas no vea el motivo del permiso', 1, 'Qué datos ve cada perfil.'],
            ['Que quien deja la empresa ya no pueda entrar', 0, 'Si la cuenta se desactiva, no puede demostrar quién es.'],
          ] },
      ],
      llevate: 'Autenticación = quién eres; autorización = qué puedes ver y hacer. Escribe la tabla de permisos antes de construir, con el dato sensible aparte.',
    },
    {
      id: 's2', corto: 'Dónde se protege', minutos: 9,
      recuerda: { h: 'imponer',
        p: "Cada responsable vería «solo su equipo» gracias a un filtro en la pantalla. Según 05.2, ¿es suficiente?",
        r: "No. Lo que no puede fallar se impone en el sistema, no en lo que se muestra. Aquí, reglas en la base de datos." },
      titulo: 'La protección vive en la base de datos',
      pregunta: '¿Dónde se impone que cada uno vea solo lo suyo?',
      problema: 'El agente propone mostrar a cada responsable «solo su equipo» con un filtro en la pantalla. Funciona en la demostración.',
      idea: [
        'La separación entre usuarios la imponen las <strong>reglas de la base de datos</strong>, no la pantalla. En servicios como Supabase se llaman <strong>reglas por fila</strong> (RLS): cada fila tiene dueño o equipo, y la base de datos solo entrega las que el usuario puede ver. Aunque alguien manipule la página, no recibe más.',
        'Por eso la <strong>clave publicable</strong> de Supabase puede estar en la web: solo llega a lo que permiten las reglas. La <strong>clave secreta</strong> se salta las reglas y jamás debe ir al navegador. Y el error más grave y común: una <strong>tabla sin reglas activadas</strong>, que puede leer y modificar cualquiera con permisos sobre ella, incluidos los visitantes sin sesión.',
      ],
      porDentro: [
        'La documentación de Supabase avisa además de un detalle: en proyectos existentes, las tablas nuevas pueden dar por defecto todos los permisos a los visitantes sin sesión y a los usuarios registrados. Activar las reglas en cada tabla, y revisar esos permisos, va antes de cargar ningún dato.',
        'Supabase retirará sus claves antiguas («anon» y «service_role») a principios de 2027 en favor de las nuevas publicable y secreta. Esta academia ya usa la publicable.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Un panel que esconde los datos de otras áreas con un filtro en la pantalla.',
         'Reglas por fila: cada responsable solo recibe las filas de su equipo. La pantalla pinta lo que llega; aunque alguien manipule la página, la base de datos no le da más.',
         'la protección se mueve de la pantalla a la base de datos.'],
      ] },
      dilo: {
        termino: 'Seguridad a nivel de fila', en: 'row-level security (RLS)',
        define: 'Reglas de la base de datos que deciden, fila a fila, qué puede leer o modificar cada usuario, de modo que la separación no depende de la aplicación.',
        equipo: 'La base de datos solo entrega a cada uno lo suyo; la pantalla no decide nada.',
        tecnico: 'Políticas RLS activadas en todas las tablas expuestas, clave publicable en el cliente y clave secreta solo en el servidor.',
        direccion: 'Aunque alguien manipule la aplicación, no puede ver datos ajenos: lo impide la base de datos.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué clave puede estar en el código de la web?',
          o: [
            ['La secreta, si la web es interna', false, 'La secreta se salta las reglas; en el navegador, cualquiera la lee y lo ve todo.'],
            ['La publicable, con las reglas activadas en todas las tablas', true, 'Solo llega a lo que permiten las reglas.'],
            ['Ninguna: la web no puede hablar con la base de datos', false, 'Sí puede, con la publicable y bajo las reglas.'],
          ] },
      ],
      llevate: 'Reglas en la base de datos, activadas en todas las tablas antes de cargar datos. Clave publicable en la web; la secreta, nunca.',
    },
    {
      id: 's3', corto: 'Probar e IA', minutos: 9,
      recuerda: { h: 'datos',
        p: "Una función necesita enviar a la IA las ausencias del equipo. Según 02.6, ¿qué envías?",
        r: "Solo los campos que la tarea necesita, sin identificadores directos. La pregunta decide los datos." },
      titulo: 'La prueba de ataque y lo que va a la IA',
      pregunta: '¿Cómo sé que es verdad, y qué datos salen hacia la IA?',
      problema: 'El agente dice que las reglas están puestas. Y la función de avisos necesita enviar a la IA las ausencias del equipo.',
      idea: [
        'Las reglas se <strong>prueban atacándolas</strong>: cada perfil intenta lo que no debe (un empleado lee las solicitudes de un compañero, un responsable lee otro equipo o el motivo, alguien sin sesión intenta leer o escribir). La prueba se escribe antes de construir, todos los intentos deben fallar y se repite tras cada cambio de reglas.',
        'Y a la IA, solo lo necesario. Para avisar de solapamientos le basta un código de persona, el equipo y las fechas: ni nombres ni motivos. Según la documentación de Anthropic, la API <strong>no conserva el contenido por defecto</strong>, con excepciones (algunos modelos exigen 30 días; los lotes y los archivos guardan datos; lo marcado por seguridad, más tiempo). Minimizar no depende de esas condiciones.',
      ],
      porDentro: [
        'La retención cero se acuerda por organización con Anthropic y no cubre todas las funciones ni todos los productos. Si tu empresa la necesita, se mira en su acuerdo con el proveedor, no se supone.',
        'La prueba de este campus (supabase/prueba-rls.sql) se ejecuta dentro de una transacción que termina con un error a propósito: comprueba todo con un segundo usuario simulado y no deja rastro en la base de datos.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Quién ve qué en la app de vacaciones y permisos',
        situacion: 'Antes de encargar la app, dejas escrito quién ve qué, qué recibe la IA y cómo se comprobará. Datos ficticios en la versión de prueba.',
        decisiones: [
          ['¿Cómo se entra?', 'Con la cuenta de Microsoft de la empresa: quien deja la empresa pierde el acceso el mismo día.'],
          ['¿Y el motivo del permiso?', 'En un campo aparte que solo ven la persona y RR. HH. El responsable aprueba viendo tipo y fechas.'],
          ['¿Qué recibe la IA?', 'Código de persona, equipo y fechas. Ni nombres ni motivos: la tarea no los necesita.'],
          ['¿Cómo sé que es verdad?', 'Con una prueba de ataque escrita antes de construir. La app no se usa hasta que pasa entera.'],
        ],
        resultado: { nombre: 'Prueba de ataque · app de vacaciones y permisos',
          texto: 'PRUEBA DE ATAQUE (debe fallar cada intento; se repite tras cada cambio de reglas)\n1. Un empleado lee las solicitudes de un compañero → nada\n2. Un empleado aprueba su propia solicitud → rechazado\n3. Un responsable lee solicitudes de otro equipo → nada\n4. Un responsable lee el campo motivo → vacío o rechazado\n5. Nóminas lee una solicitud pendiente → nada\n6. Sin sesión, cualquier lectura o escritura → rechazado\n7. Un empleado crea una solicitud a nombre de otro → rechazado\n\nENVÍO A LA IA (aviso de solapamientos): código de persona, equipo, fecha de inicio y de fin. Nada más.' },
        clave: 'tres decisiones antes de construir: entrar con la cuenta de la empresa, separar el dato sensible en su propio nivel de acceso y escribir la prueba de ataque como condición para usar la app.' },
      dilo: {
        termino: 'Prueba de autorización', en: 'authorization testing',
        define: 'Comprobación en la que distintos perfiles, y un visitante sin sesión, intentan acceder a lo que no deben, para demostrar que las reglas de acceso funcionan.',
        equipo: 'Intentamos colarnos con cada perfil y sin sesión; si algo entra, no se usa.',
        tecnico: 'Suite de casos negativos por rol y anónimo contra las políticas RLS, ejecutada en cada cambio de esquema.',
        direccion: 'Antes de usarla, hemos comprobado que nadie puede ver datos que no le corresponden.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de este envío a la IA sobra?',
          lineas: [
            'Para avisar de solapamientos, se envía por cada ausencia:',
            '- código de persona',
            '- equipo',
            '- fechas de inicio y de fin',
            '- nombre, apellidos y motivo del permiso',
          ],
          fallo: 4, porque: 'Para detectar solapamientos bastan el código, el equipo y las fechas. El nombre identifica y el motivo puede revelar salud.',
          arreglo: 'Quitar nombre y motivo: código de persona, equipo y fechas.' },
      ],
      llevate: 'Prueba de ataque escrita antes de construir, con todos los perfiles y sin sesión. A la IA, solo los campos necesarios y sin identificadores directos.',
    },
  ],

  taller: {
    intro: 'Primero, una petición al agente para reescribir. Después, la tabla de permisos de una app tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo a un agente.',
        original: 'Haz que cada responsable solo vea su equipo en la app de vacaciones.',
        modelo: 'La tabla solicitudes guarda las ausencias de cada persona (columnas: persona_id, equipo_id, tipo, inicio, fin, motivo).\nCrea reglas por fila: el empleado ve y crea las suyas; el responsable ve las de su equipo sin el campo motivo; RR. HH. ve todas; sin sesión, nada.\nActiva las reglas en todas las tablas y revisa los permisos por defecto de las tablas nuevas.\nEscribe una prueba con los 7 intentos de ataque de la tabla adjunta, que se deshaga sola, y enséñame el resultado.\nLa clave secreta no puede aparecer en ningún archivo de la web.',
        mira: [
          'Reglas en la base de datos, no un filtro en pantalla.',
          'El motivo, oculto al responsable.',
          'Todas las tablas y los permisos por defecto.',
          'Prueba de ataque con resultado y la clave secreta fuera.',
        ] },
    ],
  },

  practica: [
    ['Tabla de permisos', 'Para una app de tu equipo, escribe qué ve y qué puede hacer cada perfil, también sin sesión.', 10],
    ['Diseña tu prueba', 'Para un panel con varios responsables, escribe al menos seis intentos de ataque.', 10],
    ['Minimiza un envío', 'Toma una exportación ficticia y decide qué columnas salen hacia la IA y cuáles no.', 5],
    ['Las preguntas al proveedor', 'Usa la plantilla con un proveedor o con Claude sobre una app que te propongan.', 10],
  ],
  entregable: {
    titulo: 'La tabla de permisos y la prueba de ataque de una app tuya',
    enunciado: 'Elige una app con varios perfiles que tu equipo podría usar (solicitudes de vacaciones y permisos, un panel de indicadores por área, un seguimiento de onboarding, un portal de vacantes internas) y escribe, antes de construirla, su tabla de permisos, su prueba de ataque y lo que enviará a la IA. Si la construyes con un agente, ejecuta la prueba y anota el resultado. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Cómo se entra y la tabla de permisos: qué ve y qué puede hacer cada perfil.',
      'La prueba de ataque: al menos seis intentos, incluido sin sesión.',
      'Qué datos se envían a la IA, para qué y por qué bastan.',
    ],
    rubrica: [
      ['Acceso', 'Registro libre o contraseñas compartidas.', 'Invitación o cuenta de la empresa, con el motivo.', 'Y dice qué pasa con el acceso cuando alguien deja la empresa.'],
      ['Permisos', 'Perfiles sin definir o «todos ven todo».', 'Tabla de qué ve y qué hace cada perfil, incluido sin sesión.', 'Y separa los datos sensibles en su propio nivel de acceso.'],
      ['Dónde se protege', 'En la pantalla (filtros, botones ocultos).', 'En la base de datos, con reglas en todas las tablas.', 'Y la clave secreta queda fuera de la web, con el sitio donde vive.'],
      ['Prueba de ataque', 'Probado solo con el propio usuario.', 'Seis o más intentos de otros perfiles y sin sesión.', 'Y se repite tras cada cambio de reglas, con el resultado anotado.'],
      ['Envío a la IA', 'Se envía la exportación completa.', 'Solo los campos necesarios, sin identificadores directos.', 'Y justifica campo a campo por qué hace falta.'],
    ],
    revisar: 'Actúa como un auditor de seguridad y protección de datos que revisa una app interna de RR. HH. antes de que se use. Evalúa mi diseño con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<app>\n[pega aquí cómo se entra, la tabla de permisos, la prueba de ataque y el envío a la IA]\n</app>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué intento de ataque añadirías.\nNo rediseñes la app: señala.',
  },

  errores: [
    ['Proteger solo en la pantalla.', 'Reglas en la base de datos.'],
    ['Clave secreta en la web.', 'Solo en el servidor.'],
    ['Tablas sin reglas, o con los permisos por defecto.', 'Reglas activadas y permisos revisados antes de cargar datos.'],
    ['Probar solo con tu usuario; enviar todo a la IA.', 'Prueba de ataque con otros perfiles y sin sesión; a la IA, lo mínimo.'],
  ],
  esencial: {
    resumen: [
      'Autenticación = quién eres. Autorización = qué puedes ver y hacer.',
      'Clave publicable en la web (solo llega a lo que permiten las reglas); la secreta, nunca.',
      'Reglas por fila en la base de datos, activadas en todas las tablas; el dato sensible, en su propio nivel.',
      'Prueba de ataque con otros perfiles y sin sesión. A la IA, solo lo necesario y seudonimizado.',
    ],
    tabla: { titulo: 'Con varios usuarios, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Es solo para tu empresa', 'Entrada con la cuenta de la empresa mejor que contraseñas propias.'],
      ['Hay perfiles distintos', 'Tabla de permisos por perfil antes de construir.'],
      ['Usas una clave en la web', 'Que sea la publicable y con reglas en todas las tablas.'],
      ['Has cambiado las reglas', 'Repite la prueba de ataque.'],
      ['Envías datos de personas a la IA', 'Minimiza y seudonimiza.'],
      ['Necesitas retención cero', 'Consulta el acuerdo de tu empresa con el proveedor (no cubre todas las funciones).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Preguntas de seguridad para una app con usuarios', uso: 'Para revisar una app propia, de un agente o de un proveedor.',
        texto: 'Revisa la seguridad de [app] y responde en lenguaje sencillo:\n1. ¿Cómo se entra (registro libre, invitación, cuenta de empresa)?\n2. ¿Qué ve y qué puede hacer cada perfil?\n3. ¿Dónde se imponen los permisos: en la pantalla o en la base de datos?\n4. ¿Qué claves hay en la web y cuáles solo en el servidor?\n5. ¿Todas las tablas tienen reglas activadas?\n6. ¿Cómo se ha probado que un usuario no ve los datos de otro, y sin sesión?' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir reglas por fila a Claude Code', uso: 'Al crear una tabla con datos de usuarios.',
        texto: 'La tabla [nombre] guarda datos de cada usuario (columna user_id).\nCrea reglas por fila para que cada usuario solo pueda leer, crear, cambiar y borrar sus filas, y que sin sesión no se pueda nada.\nRevisa también los permisos por defecto de la tabla.\nDespués escribe una prueba que simule a un segundo usuario intentando leer, cambiar y crear datos del primero, y que se deshaga sola.\nEnséñame el resultado de la prueba.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre autenticación y autorización?', 'Autenticación es comprobar quién eres; autorización, qué puedes ver y hacer.'],
    ['¿Por qué la clave publicable puede estar en la web?', 'Porque solo llega a lo que permiten las reglas de la base de datos.'],
    ['¿Qué pasa con una tabla sin reglas activadas?', 'Que cualquiera con permisos sobre ella, incluidos los visitantes sin sesión, puede leerla y modificarla.'],
    ['¿Conserva la API de Claude el contenido por defecto?', 'No por defecto, con excepciones: algunos modelos exigen 30 días, los lotes y los archivos guardan datos y lo marcado por seguridad se conserva más.'],
  ],
  masAlla: [
    ['Tokens de sesión', 'Al iniciar sesión, el servicio entrega un token (JWT) que acompaña cada petición; la base de datos lo usa para saber quién eres y aplicar las reglas.'],
    ['Retención cero', 'Se acuerda por organización con Anthropic. No cubre todos los productos ni todas las funciones (por ejemplo, los lotes), y hay modelos que exigen 30 días. Se comprueba en el acuerdo, no se supone.'],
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
