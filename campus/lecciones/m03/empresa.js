// Tema 03.11 · Claude en la empresa: planes, administración, datos y uso responsable — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Módulo 03 · Claude a fondo. Cierra el módulo: qué cambia cuando Claude lo usa una organización (planes, administración, límites, datos) y cómo
// redactar una guía de uso responsable. No repite 06.7 (agentes y su gobierno) ni 04.6 (uso eficiente y límites de sesión): aquí se parte de cero
// con los planes y la figura del administrador, y se baja al día a día del usuario y a la conversación con TI.
// Fuentes verificadas el 2026-12-09 (páginas oficiales de Anthropic):
// - claude.com/pricing (consultado el 2026-12-09, precios en dólares, pueden variar por país e impuestos): Free (0 $; uso limitado cada 5 horas y
//   semanal; sin Claude Code ni Opus); Pro (20 $/mes mensual o 17 $/mes con pago anual; Claude Code, Opus, Research, proyectos ilimitados);
//   Max (desde 100 $/mes, 5 veces el uso de Pro); Team («para equipos de 2 a 150»; asiento estándar 20 $/mes anual o 25 $ mensual, asiento premium
//   100 $/mes anual o 125 $ mensual; facturación y administración central, sin entrenamiento con tu contenido por defecto); Enterprise (20 $ por
//   asiento y mes con facturación anual, mínimo de 20 asientos, más uso a tarifas de API; roles, registros de auditoría, Compliance API,
//   retención a medida). SSO y controles de administración de conectores: Team y Enterprise. Registros de auditoría, SCIM y retención a medida:
//   solo Enterprise.
// - support.claude.com «Roles and permissions» (9267276): Primary Owner (uno por organización), Owner (facturación, asientos, integraciones),
//   Admin (invita y quita miembros, ve analítica de uso, sin los permisos más altos), Member; roles a medida solo en Enterprise.
// - support.claude.com «Claude Enterprise consumption guide» (14782391): modelo por asiento y por uso; reserva de consumo compartida; límites
//   que el administrador fija por organización, grupo y usuario (en Ajustes de la organización › Uso); avisos al acercarse; al llegar al límite
//   se bloquean nuevas peticiones y el uso se reanuda cuando el administrador lo sube o se reinicia el día 1 de mes a las 00:00 UTC;
//   botón «Request more usage» para pedir más a los administradores; Claude Code y Cowork consumen mucho más rápido que el chat.
// - support.claude.com «What is the Enterprise plan?» (9797531): registros de auditoría, SCIM, retención a medida, Compliance API, conectores,
//   límites de gasto por organización o usuario; mínimo de 20 asientos en la compra por autoservicio.
// - support.claude.com «Configure custom data retention controls for Enterprise plans» (10440198): retención mínima de 30 días, por defecto
//   indefinida; la configura un Primary Owner u Owner; cubre chats, proyectos y artefactos.
// - Heredado de 06.7 (verificado el 2026-12-08): en Team y Enterprise Anthropic no entrena por defecto con el contenido de la organización;
//   los conectores heredan los permisos del sistema de origen; el administrador habilita conectores y skills, ejecución de código y su salida a internet.
// No confirmado y por tanto no afirmado: lo que significa «datos reales aprobados» en tu empresa (lo fija su política interna, no Anthropic),
// el reparto exacto de menús de Ajustes por plan (varía), y qué es SSO más allá de su definición general (estándar del sector, no de Anthropic).
window.LECCIONES_V5['03-11'] = {
  id: '03-11', modulo: '03', orden: 10, formato: 7,
  titulo: 'Claude en la empresa: planes, administración, datos y uso responsable',
  subtitulo: 'Qué cambia cuando Claude lo usa una organización: los planes, qué decide la administración y qué decides tú, los límites de uso y cómo redactar una guía de uso responsable de una página',
  minutos: 42, minPractica: 40, dominios: ['D1', 'D4'],
  aprender: [
    ['Entender los planes y la figura del administrador', 'Free, Pro, Max, Team y Enterprise, qué añade cada uno para una empresa y qué es un administrador, con una comparación de la vida real.'],
    ['Saber qué hace el usuario y qué decide la administración', 'Qué puedes hacer tú en Claude Enterprise, qué configura la administración, cómo funcionan los límites y qué datos puedes usar según tu política.'],
    ['Usar datos reales con responsabilidad', 'Finalidad, minimización y DPD; cómo proponer una mejora a TI y cómo escribir una guía de uso responsable de una página.'],
  ],

  apertura: {
    encargo: [
      'Tu empresa acaba de dar Claude Enterprise a tu equipo de <strong>People Analytics</strong>. En la primera reunión llegan seis preguntas seguidas: «¿esto es lo mismo que mi Claude personal?», «¿quién ve mis conversaciones?», «¿puedo pegar una exportación del sistema de RR. HH.?», «¿por qué me sale un aviso de límite?», «¿quién decide qué conectores hay?» y «¿qué hago si necesito algo que no está activado?». Tu responsable te mira: eres la persona que más ha estudiado Claude del equipo.',
      'Te pide dos cosas para el viernes: una explicación clara de qué cambia en la empresa frente a un uso personal y <strong>una guía de uso responsable de una página</strong> que el equipo (y, si hace falta, Finanzas) pueda seguir sin dudar. Y, de paso, una lista de cosas que le pedirías a TI que revisara en la configuración.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Una compañera quiere pegar en Claude Enterprise una exportación con nombres, salarios y evaluaciones para «ver patrones». ¿Qué le dices?',
        o: [
          ['Que adelante: como la empresa paga Enterprise, cualquier dato es válido', false, 'Que la herramienta esté aprobada no significa que cualquier dato lo esté: depende de tu política y de la finalidad. Sesión 3.'],
          ['Que primero se pregunte para qué lo necesita, quite o seudonimice lo que no haga falta, mire qué dice la política y consulte al DPD si hay personas concretas', true, 'Finalidad, minimización y política: es el orden. Sobre personas concretas decide una persona. Sesión 3.'],
          ['Que no use Claude con ningún dato de RR. HH.', false, 'Es excesivo: con los datos y la finalidad adecuados hay muchos usos aprobados. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Los planes', minutos: 12,
      titulo: 'Planes, administrador y SSO desde cero',
      pregunta: '¿Qué cambia entre un Claude personal y un Claude de empresa, y quién manda en el segundo?',
      problema: 'En la reunión, alguien dice «yo ya uso Claude en casa, es lo mismo». Para contestar necesitas entender los planes y el papel del administrador sin dar nada por sabido.',
      idea: [
        'Piensa en <strong>alquilar un coche</strong>. Puedes alquilar uno tú solo para ti (cuenta personal) o puede alquilarlos una empresa para toda su plantilla, con un gestor de flota que decide qué modelos hay, quién los usa, cuánto combustible se paga y qué se registra. El coche es casi el mismo; <strong>lo que cambia es quién lo gestiona y qué reglas tiene</strong>. En Claude pasa igual: los <strong>planes</strong> (<em>plans</em>) son los tipos de contrato, y los de empresa añaden gestión central.',
        'Hay cinco planes. <strong>Free</strong> es gratuito y con uso limitado. <strong>Pro</strong> y <strong>Max</strong> son <strong>individuales</strong>: los paga una persona y Max da más uso que Pro. <strong>Team</strong> es para grupos pequeños y <strong>Enterprise</strong> para organizaciones grandes: los paga la empresa, por <strong>asientos</strong> (<em>seats</em>, una plaza por persona) y vienen con <strong>administración central</strong>. Un <strong>administrador</strong> (<em>admin</em>) es la persona, normalmente de TI, que configura la organización desde un panel: invita a usuarios, decide qué funciones se activan y revisa el uso.',
        'El último término: <strong>SSO</strong> (<em>single sign-on</em>, «inicio de sesión único») significa que entras a Claude con la misma cuenta corporativa con la que entras al resto de herramientas de tu empresa, sin otra contraseña. La empresa decide quién entra y puede quitar el acceso de golpe cuando alguien se va.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los cinco planes de un vistazo (claude.com/pricing, consultado el 2026-12-09)', ancho: 780, cab: ['Plan', 'Para quién', 'Gestión central', 'Precio orientativo'], filas: [
        ['Free', 'Una persona, para probar', 'No', '0 $'],
        ['Pro y Max', 'Una persona; Max, con mucho más uso', 'No', 'Pro desde 17 $ al mes con pago anual (20 $ mensual); Max desde 100 $ al mes'],
        ['Team', 'Equipos de 2 a 150 personas', 'Sí: facturación y administración central, SSO', 'Asiento estándar 20 $ al mes con pago anual (25 $ mensual)'],
        ['Enterprise', 'Organizaciones grandes', 'Sí, más: roles a medida, registros de auditoría, retención a medida', '20 $ por asiento y mes con pago anual, mínimo de 20 asientos, más uso a tarifas de API'],
      ] },
      porDentro: [
        'Un dato práctico: <strong>los precios y las funciones por plan cambian a menudo</strong>, por eso cada cifra va con su fecha. Los de la tabla son los que mostraba la página oficial de precios el 9 de diciembre de 2026, en dólares y sin impuestos; antes de usarlos en una propuesta, vuelve a mirar claude.com/pricing. Lo que sí es estable es la idea: Free, Pro y Max no traen administración central; <strong>Team y Enterprise</strong> sí (con SSO y control de conectores), y <strong>Enterprise</strong> añade lo que pide un departamento de seguridad: registros de auditoría, SCIM (alta y baja automática de usuarios desde el directorio de la empresa) y retención de datos a medida.',
        'Por eso un uso personal y uno de empresa no son lo mismo aunque la pantalla se parezca. En los planes de empresa hay un panel de administración, reglas de la organización y, por defecto, Anthropic no entrena sus modelos con el contenido de Team y Enterprise (lo viste en 06.7). Con una <strong>cuenta personal</strong> nada de eso aplica: es otro contrato y otras garantías. De ahí una regla simple que usarás en la sesión 3: <strong>los datos de la empresa van solo a la cuenta de la empresa</strong>.',
      ],
      dilo: {
        termino: 'Administrador y SSO', en: 'admin and single sign-on',
        define: 'El administrador es quien configura y gobierna la organización en Claude (usuarios, funciones, límites, retención); el SSO es el inicio de sesión con la cuenta corporativa, que permite a la empresa controlar el acceso.',
        equipo: 'Entramos con la cuenta de la empresa; TI decide qué funciones están activas y qué conectores hay.',
        tecnico: 'Organización Team o Enterprise con SSO, roles (Primary Owner, Owner, Admin, Member; a medida en Enterprise) y, en Enterprise, SCIM, auditoría y retención configurables.',
        direccion: 'No es una herramienta suelta: es un servicio gestionado, con acceso controlado, reglas y trazabilidad.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué plan encaja con cada situación?',
          cajas: ['Free', 'Pro o Max', 'Team', 'Enterprise'],
          items: [
            ['Pruebas Claude un fin de semana, sin pagar', 0, 'Es el plan gratuito, con uso limitado.'],
            ['Eres autónomo y quieres más uso y Claude Code para ti solo', 1, 'Planes individuales: los paga una persona.'],
            ['Un equipo de 20 personas que necesita facturación y administración central', 2, 'Team: de 2 a 150 personas, con gestión central.'],
            ['Una organización grande que necesita registros de auditoría, retención a medida y roles propios', 3, 'Auditoría y retención a medida son de Enterprise.'],
          ] },
      ],
      llevate: 'Cinco planes: Free, Pro y Max (individuales), Team y Enterprise (de empresa, con administración central y SSO). Un administrador configura la organización. Los precios cambian: se citan con fecha. Los datos de la empresa van solo a la cuenta de la empresa.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 13,
      recuerda: { h: 'verificar',
        p: 'Según 01.5, cuando una respuesta de Claude va a usarse para decidir algo importante, ¿cómo se verifica?',
        r: 'A fondo y contra la fuente: lo crítico se comprueba de forma independiente, las cifras con código y cuadradas, y se permite el «no lo sé» y pedir citas.' },
      titulo: 'Qué haces tú, qué decide la administración y cómo funcionan los límites',
      pregunta: '¿Qué puedo hacer yo en Claude Enterprise, qué está fuera de mi mano y qué hago si llego al límite?',
      problema: 'Tu compañera pregunta: «¿por qué no veo el conector de la carpeta de políticas?» y otro: «me ha salido un aviso de límite». Cada respuesta es de otro lado: la primera, de la administración; la segunda, de cómo se mide el uso.',
      idea: [
        'El reparto es sencillo. <strong>Tú</strong> decides cómo trabajas con Claude: las conversaciones, los proyectos, los archivos que subes, las instrucciones y la memoria (lo que has estudiado en este módulo). <strong>La administración</strong> decide el marco: qué <strong>conectores</strong> hay disponibles, qué <strong>skills</strong> se despliegan, si se permite <strong>ejecutar código</strong> y con salida a internet o sin ella, quién puede <strong>compartir</strong> proyectos, cuánto tiempo se <strong>retienen</strong> los datos y qué se <strong>registra</strong> en los <strong>registros de auditoría</strong> (<em>audit logs</em>: el historial de quién hizo qué y cuándo, con identificadores y sin el contenido de los chats). Si algo no aparece en tu pantalla, lo más probable es que esté <strong>desactivado por la organización</strong>, no que falle.',
        'Los <strong>límites de uso</strong> funcionan distinto según el plan. En los individuales hay un límite de sesión que se renueva cada cinco horas y límites semanales (los viste en 04.6). En Enterprise, el uso se mide como <strong>consumo compartido</strong> de la organización, y los administradores pueden fijar <strong>límites de gasto</strong> por organización, por grupo y por persona. Al acercarte te avisa; al llegar, las peticiones nuevas se bloquean hasta que un administrador sube el límite o empieza el mes siguiente. Para pedir más, hay un botón <strong>«Request more usage»</strong> que envía la petición a los administradores sin salir de Claude. Y un dato clave: <strong>Claude Code, Cowork y Research consumen mucho más que un chat normal</strong>.',
      ],
      visual: { tipo: 'flujo', titulo: 'Quién decide qué', items: [
        ['Tú', 'Conversas, creas proyectos, subes archivos, fijas instrucciones y memoria'],
        ['Administración', 'Activa o no conectores, skills, código, compartir, retención y límites'],
        ['Registro', 'Los registros de auditoría guardan quién hizo qué (sin el contenido)'],
        ['Tú otra vez', 'Si necesitas algo más: lo pides a TI con una propuesta clara (sesión 3)'],
      ] },
      porDentro: [
        'Cómo llegar a tus propios números: en <strong>Ajustes</strong> (la pantalla puede variar según tu plan y el panel que haya activado tu empresa) encuentras el uso y, si eres administrador, los límites de la organización. Las capturas de administración no se incluyen en esta lección porque son pantallas de TI; lo que importa es el <strong>reparto de papeles</strong>. Cuando algo no está, pregunta primero «¿lo ha desactivado la organización?» y, si lo necesitas, pide el cambio con una razón de negocio.',
        'Los <strong>datos que puedes usar</strong> los fija <strong>la política de tu empresa</strong>, no la herramienta. Que Enterprise no se entrene con tu contenido por defecto y que los conectores hereden tus permisos son protecciones de la plataforma; <strong>qué tipo de dato puedes pegar</strong> (agregados, seudonimizados, personas concretas, información financiera confidencial) lo decide tu organización. Si no lo tienes claro, la respuesta no es adivinar: es preguntarlo antes de pegar.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Qué hago cuando algo no aparece o me quedo sin uso',
        situacion: 'Dos incidencias de la misma semana en un equipo de People Analytics ficticio con Claude Enterprise. Datos agregados.',
        decisiones: [
          ['No veo el conector de la carpeta de políticas. ¿Es un fallo?', 'Probablemente no: los conectores los habilita la administración y cada persona se autentica después. Compruebo si el conector está en la lista de la organización y, si no, pido su activación con el motivo y el nivel de permiso que necesito (lectura).'],
          ['Me sale el aviso de límite el martes. ¿Qué hago?', 'Primero miro qué ha gastado más (una conversación enorme, Research, un agente largo) y reorganizo el trabajo; aplico los hábitos de 04.6. Si el trabajo lo justifica, uso «Request more usage» con una razón concreta.'],
          ['¿Cómo redacto la petición para que la aprueben?', 'Con tres datos: qué trabajo, cuánto tiempo y qué riesgo de no hacerlo. «Cierre de plantilla del trimestre, hasta el día 15; sin más uso, el informe se retrasa» es aprobable; «necesito más» no.'],
        ],
        resultado: { nombre: 'Petición de más uso a la administración (ficticia)',
          texto: 'Asunto: Petición de más uso de Claude hasta el 15 de este mes\n\nMotivo: cierre trimestral de plantilla (informe para dirección y dossier del comité).\nQué hemos hecho para reducirlo: conversaciones nuevas por tarea, adjuntos solo de las páginas necesarias y Research solo para el informe de mercado.\nQué necesito: ampliar el límite de [mi usuario / mi grupo] hasta el 15.\nRiesgo de no tenerlo: el informe se retrasaría dos días.\nDatos tratados: agregados, sin personas concretas.\n\nGracias.' },
        clave: 'el administrador decide el marco, tú decides cómo trabajas dentro de él; y cuando necesitas más, lo pides con motivo, medidas ya tomadas y riesgo.' },
      dilo: {
        termino: 'Registros de auditoría', en: 'audit logs',
        define: 'Historial de la actividad de la organización en Claude (qué usuario hizo qué y cuándo, y cambios de configuración) para revisión y cumplimiento; en Claude Enterprise se exporta con identificadores y sin el contenido de los chats.',
        equipo: 'Queda registrado quién hizo qué, pero no el contenido de lo que escribimos; sirve para auditar y detectar usos indebidos.',
        tecnico: 'Registro de actividad en Enterprise, exportable, complementado por la Compliance API para consultar actividad y contenido con el rol y la base legal adecuados.',
        direccion: 'Podemos demostrar quién ha usado la herramienta y cómo se ha configurado: trazabilidad para auditoría y cumplimiento.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Lo decides tú o la administración?',
          cajas: ['Lo decido yo', 'Lo decide la administración'],
          items: [
            ['Qué archivos subo a una conversación y qué instrucciones escribo', 0, 'Es tu forma de trabajar dentro del marco.'],
            ['Qué conectores existen en la organización', 1, 'Los habilita la administración.'],
            ['Cuánto tiempo se retienen los datos de la organización', 1, 'La retención la configura un propietario; por defecto es indefinida.'],
            ['Si empiezo una conversación nueva por tarea para gastar menos', 0, 'Es un hábito tuyo, el mismo de 04.6.'],
          ] },
        { tipo: 'elegir', p: 'Te sale «has alcanzado tu límite» a mitad de una tarea con Cowork. ¿Qué haces?',
          o: [
            ['Creo una cuenta personal y sigo con los datos de la empresa', false, 'Los datos de la empresa no salen de la cuenta de la empresa.'],
            ['Pido más uso con «Request more usage» explicando el trabajo, el plazo y el riesgo, y mientras tanto organizo el resto sin Claude', true, 'Es la vía prevista y deja constancia de la necesidad.'],
            ['Espero sin decir nada hasta el mes siguiente', false, 'Se puede pedir; los límites los puede subir un administrador.'],
          ] },
      ],
      llevate: 'Tú decides cómo trabajas; la administración decide el marco (conectores, skills, código, compartir, retención, registros). Los límites en Enterprise son de consumo compartido, con límites por persona y grupo y un botón para pedir más. Los datos permitidos los fija la política de tu empresa.',
    },
    {
      id: 's3', corto: 'Uso responsable', minutos: 15,
      recuerda: { h: 'datos',
        p: 'Según 02.6, ¿qué decide qué datos entran en el prompt y qué se hace con ellos antes?',
        r: 'La pregunta que quieres responder: se quita, seudonimiza y agrega lo que no hace falta, con herramientas aprobadas; sobre personas concretas decide una persona.' },
      titulo: 'Datos reales aprobados, propuestas a TI y una guía de una página',
      pregunta: '¿Cómo usas datos reales con responsabilidad y cómo dejas las reglas por escrito?',
      problema: 'Ya sabes qué cambia en la empresa y quién decide qué. Falta lo que tu responsable pidió: una guía de una página para el equipo y una propuesta a TI sobre la configuración.',
      idea: [
        'Que una herramienta esté aprobada no significa que cualquier dato lo esté. El uso responsable se resume en tres palabras. <strong>Finalidad</strong> (<em>purpose</em>): para qué necesitas el dato; si no puedes decirlo en una frase, no lo pegues. <strong>Minimización</strong> (<em>data minimisation</em>): usar solo los datos imprescindibles, quitando nombres, <strong>seudonimizando</strong> (sustituir identificadores por códigos) o <strong>agregando</strong> (trabajar con grupos, no con personas). <strong>Responsable</strong>: sobre decisiones que afectan a una persona concreta, la decisión final la toma una persona. Y el <strong>DPD</strong> (<strong>delegado de protección de datos</strong>, <em>DPO</em>), la figura que vigila el tratamiento de datos personales en la empresa, es a quien se consulta en la duda.',
        'Para mejorar la configuración, tu papel es el de <strong>quien propone, no quien toca</strong>. Una buena propuesta a TI tiene un <strong>problema concreto</strong> («no podemos compartir proyectos entre People Analytics y Finanzas»), un <strong>riesgo y un beneficio</strong>, una <strong>solución acotada</strong> («activar el conector a la carpeta de informes, solo lectura, solo para este grupo»), cómo se <strong>probará</strong> y cómo se <strong>revertirá</strong>. Pides lo mínimo que resuelve el problema, con el mínimo permiso, y dejas que TI y Seguridad decidan.',
      ],
      porDentro: [
        'Una guía de uso responsable de una página tiene seis bloques: <strong>alcance</strong> (a quién y a qué herramientas aplica), <strong>datos permitidos</strong> (con ejemplos de «sí», «solo con aprobación» y «nunca»), <strong>reglas de uso</strong> (verificar, no decidir sobre personas con salida de IA, dejar rastro), <strong>cuentas</strong> (solo la de empresa), <strong>qué hacer si algo sale mal</strong> (a quién avisar) y <strong>revisión</strong> (quién la revisa y cada cuánto). Una página, no veinte: si no cabe, no se lee.',
        'No inventes las reglas de datos: sale de la <strong>política de tu empresa</strong> y del criterio del DPD. Tu aportación es traducirla a ejemplos de tu trabajo y comprobar que se cumple. Y como una guía caduca, ponle fecha y responsable: las funciones y los planes cambian, y también las reglas internas.',
      ],
      recorrido: {
        titulo: 'La guía de uso responsable de People Analytics, de principio a fin',
        situacion: 'Equipo ficticio de People Analytics con Claude Enterprise y uso de datos reales aprobado por el DPD solo para tres finalidades. Empresa ficticia; ninguna persona real.',
        pasos: [
          ['Tú', 'Reúnes las reglas que ya existen (sin inventar)',
            'Antes de escribir, anotas lo que ya está decidido y lo que no:\n- Política de IA de la empresa: herramientas aprobadas (Claude Enterprise sí; cuentas personales no).\n- Criterio del DPD: tres finalidades aprobadas (informes agregados de plantilla, análisis de rotación por área, revisión de políticas) y exigencia de seudonimizar en el resto.\n- Lo que falta por decidir: uso de datos de salarios individuales y de evaluaciones. Se queda como «solo con aprobación expresa del DPD».',
            'Separar lo decidido de lo pendiente evita afirmar reglas que nadie ha aprobado.'],
          ['Tú', 'Pides a Claude el borrador con un prompt completo',
            'Actúa como responsable de gobierno de datos de una empresa. Redacta una guía de uso responsable de Claude Enterprise de UNA página para el equipo de People Analytics.\n\nCONTEXTO: usamos Claude Enterprise (cuenta de empresa con inicio de sesión corporativo). El DPD ha aprobado datos reales para tres finalidades: informes agregados de plantilla, análisis de rotación por área y revisión de políticas internas. Para el resto, hay que seudonimizar. Salarios individuales y evaluaciones: solo con aprobación expresa del DPD.\n\nESTRUCTURA (seis bloques, cada uno en 3-5 líneas): 1) alcance; 2) datos permitidos, con ejemplos en tres columnas: sí / solo con aprobación / nunca; 3) reglas de uso (verificar cifras con código y contra la fuente, no decidir sobre personas concretas con salida de IA, empezar conversaciones nuevas por tarea); 4) cuentas (solo la de empresa; nunca datos de la empresa en cuentas personales); 5) qué hacer si algo sale mal y a quién avisar; 6) revisión: responsable y fecha.\n\nLÍMITES: no inventes reglas ni nombres de personas, sistemas o empresas; si algo no está decidido, escríbelo como «pendiente de decidir con el DPD». Lenguaje claro, frases cortas.\n\nVERIFICACIÓN: al final, lista las afirmaciones que dependen de una decisión que no te he dado, para que las revise una persona.',
            'Rol, contexto con lo ya decidido, estructura cerrada, límites contra la invención y una verificación final. Sin eso, Claude rellenaría con reglas plausibles pero falsas.'],
          ['Claude', 'Lo que devuelve (resumen)',
            '1) Alcance: personas del equipo y herramientas aprobadas.\n2) Datos: SÍ: agregados de plantilla, políticas, datos seudonimizados. SOLO CON APROBACIÓN: salarios y evaluaciones individuales. NUNCA: datos de la empresa en cuentas personales o herramientas no aprobadas.\n3) Reglas: cifras con código y cuadradas; ninguna decisión sobre una persona basada solo en salida de IA; conversaciones por tarea.\n4) Cuentas: solo la corporativa.\n5) Si algo sale mal: avisar al responsable del equipo y al DPD el mismo día.\n6) Revisión: responsable del equipo, cada seis meses.\nAfirmaciones a revisar: «avisar el mismo día» (plazo no confirmado) y «cada seis meses».',
            'La última lista es la más útil: te señala qué ha inventado o supuesto. Los plazos son decisiones tuyas y del DPD, no de Claude.'],
          ['Tú', 'Contrastas con la fuente y con las personas',
            '1. Compruebas con el DPD las tres finalidades y el plazo de aviso.\n2. Compruebas con TI que cada función citada (compartir proyectos, conectores) existe en vuestra organización.\n3. Pides a una persona del equipo que intente aplicar la guía a un caso real y anotas dónde duda.\n4. Pones fecha, responsable y versión.',
            'Es el hábito de 01.5: lo crítico, contra la fuente y con una persona; no se da por bueno porque «suena bien».'],
          ['Tú', 'Propones a TI una mejora de configuración',
            'Asunto: Propuesta de ajuste de configuración de Claude Enterprise\nProblema: el equipo de People Analytics no puede compartir con Finanzas un proyecto de informes agregados.\nRiesgo si no se resuelve: se copian informes por correo y se pierde la trazabilidad.\nPropuesta: permitir compartir proyectos solo entre los grupos de People Analytics y Finanzas, con permiso de ver (no de editar).\nDatos: solo agregados y políticas; ningún dato individual.\nPrueba: un proyecto piloto durante dos semanas.\nReversión: desactivar el uso compartido de ese grupo al terminar si hay un problema.\nQuién revisa: Seguridad y el DPD.',
            'Problema, riesgo, solución acotada con el mínimo permiso, prueba y reversión: el formato que TI puede aprobar sin adivinar.'],
          ['Tú', 'Publicas, formas y revisas',
            'Presentas la guía al equipo en 15 minutos con un caso práctico, la dejas donde lo vea todo el mundo y programas la revisión. A los tres meses compruebas cuántas dudas llegan al DPD y qué regla se entendió peor.',
            'Una guía que no se mide es un papel. Medir dudas y excepciones te dice qué regla corregir.'],
        ],
        clave: 'Reglas ya decididas, borrador con límites y lista de supuestos, verificación con el DPD y con TI, propuesta de configuración acotada y revisión con fecha.',
      },
      dilo: {
        termino: 'Minimización de datos', en: 'data minimisation',
        define: 'Principio por el que solo se usan los datos personales estrictamente necesarios para una finalidad concreta, quitando, seudonimizando o agregando lo que no haga falta.',
        equipo: 'Antes de pegar nada, nos preguntamos para qué lo necesitamos y quitamos lo que sobra.',
        tecnico: 'Finalidad determinada, seudonimización y agregación previas, herramientas aprobadas, base legal y consulta al DPD; verificación de resultados y decisión humana sobre personas.',
        direccion: 'Usamos datos reales solo con finalidad aprobada y reducidos al mínimo: así podemos ir deprisa sin crear riesgos de protección de datos.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Un analista de Finanzas quiere pegar en Claude Enterprise el detalle nominal de gastos de representación de directivos para «ver anomalías». ¿Qué respondes?',
          datos: [
            ['Datos', 'Gastos con nombre y apellidos de directivos'],
            ['Finalidad declarada', 'Detectar anomalías'],
            ['Política', 'Datos financieros agregados permitidos; datos nominales solo con aprobación'],
            ['Herramienta', 'Claude Enterprise de la empresa (aprobada)'],
          ],
          o: [
            ['Que lo pegue: la herramienta está aprobada y la finalidad es legítima', false, 'La herramienta aprobada no autoriza cualquier dato: los nominales exigen aprobación según la política.'],
            ['Que trabaje primero con las cifras seudonimizadas por categoría y proveedor; si hace falta el detalle nominal, que lo apruebe quien corresponda, y que revise las anomalías con código y contra el original antes de actuar sobre nadie', true, 'Minimización primero, aprobación para lo nominal y verificación humana de las conclusiones.'],
            ['Que no use IA con datos de directivos jamás', false, 'Hay usos aprobados con minimización y verificación; la prohibición total no es lo que dice la política.'],
          ],
          experto: 'La finalidad es válida, pero la herramienta aprobada no cubre el dato nominal. Se empieza por datos minimizados; lo nominal pide aprobación y toda anomalía se verifica antes de señalar a alguien.' },
        { tipo: 'auditar', p: 'Esta es una guía de uso responsable borrador de una página. Hay cuatro fallos.',
          lineas: [
            'Alcance: «todas las herramientas de IA que el equipo quiera usar».',
            'Datos: «cualquier dato de la empresa se puede usar en Claude porque es una herramienta de pago».',
            'Cuentas: «si falta uso en Enterprise, se puede continuar en una cuenta personal».',
            'Reglas: «las decisiones de promoción pueden tomarse a partir de la clasificación que haga Claude».',
            'Revisión: «esta guía no necesita revisarse».',
          ],
          fallos: [
            [0, 'El alcance es indefinido: incluye herramientas no aprobadas ni evaluadas.', 'Limitarlo a las herramientas aprobadas, con su lista.'],
            [1, 'Equipara «de pago» con «aprobado para cualquier dato».', 'Definir datos permitidos, solo con aprobación y prohibidos según la política y el DPD.'],
            [2, 'Permite sacar datos de la empresa a una cuenta personal, sin las garantías de la organización.', 'Cuenta de empresa únicamente; si falta uso, pedir más con «Request more usage».'],
            [3, 'Delega una decisión sobre personas en la salida del modelo.', 'La decisión final la toma una persona, con criterios y evidencias verificadas.'],
          ] },
      ],
      llevate: 'Finalidad, minimización y decisión humana; DPD ante la duda. Una guía de una página (alcance, datos, reglas, cuentas, incidencias y revisión) construida con lo ya decidido y verificada con el DPD y TI. Las mejoras a TI, con problema, riesgo, solución mínima, prueba y reversión.',
    },
  ],

  taller: {
    intro: 'Dos escenarios de decisión, una auditoría de una propuesta a TI y un prompt de guía de uso que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. y datos. Alguien de tu equipo ve que su compañero tiene un conector y él no. Pide que se lo activen «para todo el departamento».',
        datos: [
          ['Petición', 'Activar un conector a la unidad de documentos para todo el departamento'],
          ['Necesidad real', 'Dos personas lo usarían para leer políticas'],
          ['Riesgo', 'El conector hereda los permisos de cada usuario; hay carpetas con datos individuales'],
          ['Opciones', 'Pedirlo para todos, para esas dos personas, o no pedir nada'],
        ],
        o: [
          ['Pedir la activación para todo el departamento «por si acaso»', false, 'Pides más permiso del necesario y amplías el riesgo sin razón.'],
          ['Proponer a TI activarlo solo para ese grupo, con lectura, y solo sobre la carpeta de políticas, con una prueba y una forma de revertirlo', true, 'Mínimo permiso que resuelve el problema, probado y reversible.'],
          ['No pedir nada y copiar los documentos a mano', false, 'Se pierde trazabilidad y se multiplican las copias.'],
        ],
        experto: 'Una propuesta a TI pide lo mínimo para resolver el problema real: grupo reducido, permiso de lectura, ámbito acotado, prueba y reversión.' },
      { tipo: 'escenario', p: 'Escenario 2 · Educación. Una universidad con Claude Enterprise quiere que el profesorado resuma las evaluaciones de los estudiantes. Un profesor propone pegar la lista con nombres y notas.',
        datos: [
          ['Datos', 'Notas y comentarios de estudiantes (datos personales)'],
          ['Finalidad', 'Ayudar a redactar informes de seguimiento'],
          ['Política', 'Datos de estudiantes solo seudonimizados y con aprobación'],
          ['Riesgo', 'Decisiones sobre estudiantes basadas en un resumen sin revisar'],
        ],
        o: [
          ['Pegar la lista completa: la herramienta es de la universidad', false, 'La herramienta aprobada no autoriza datos nominales sin la aprobación que pide la política.'],
          ['Sustituir los nombres por códigos, trabajar por grupos, revisar cada resumen por el profesor y consultar al delegado de protección de datos para el uso nominal', true, 'Minimización, verificación humana y consulta al DPD.'],
          ['Que cada profesor use su cuenta personal para evitar trámites', false, 'Saca datos de estudiantes de la cuenta institucional: es el error más grave.'],
        ],
        experto: 'En educación hay datos de personas con dependencia (estudiantes): minimizar, seudonimizar, verificar cada resumen y no usar cuentas personales.' },
      { tipo: 'auditar', p: 'Auditoría · Propuesta a TI. Hay cuatro fallos.',
        lineas: [
          'Asunto: Necesitamos que Claude funcione mejor.',
          'Problema: «va lento y no nos deja hacer cosas».',
          'Propuesta: «activar todas las funciones para todos los usuarios».',
          'Datos: «ya veremos cuáles se usan».',
          'Prueba y reversión: no se incluyen.',
        ],
        fallos: [
          [1, 'El problema es vago: TI no sabe qué ha fallado ni cómo reproducirlo.', 'Describir un caso concreto: qué función, quién, qué esperaba y qué ocurrió.'],
          [2, 'Pide el máximo de permisos para todos, sin justificar necesidad ni riesgo.', 'Pedir lo mínimo: función concreta, grupo concreto, permiso mínimo.'],
          [3, 'No dice qué datos se tocarán: no se puede evaluar el riesgo.', 'Indicar el tipo de datos, la finalidad y si hay datos personales.'],
          [4, 'Sin prueba ni forma de revertir, el cambio es un salto al vacío.', 'Proponer un piloto acotado y cómo deshacerlo.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este prompt para que Claude redacte una guía de uso responsable.',
        original: 'Hazme una guía de uso de la IA para mi equipo.',
        modelo: 'Actúa como responsable de gobierno de datos. Redacta una guía de uso responsable de Claude Enterprise de UNA página para el equipo de [mi área].\nCONTEXTO: herramienta aprobada: Claude Enterprise (cuenta de empresa). Reglas ya decididas por el DPD: [finalidades aprobadas]. Pendiente de decidir: [lo que falta].\nESTRUCTURA: alcance; datos permitidos (sí / solo con aprobación / nunca); reglas de uso; cuentas; qué hacer si algo sale mal y a quién avisar; revisión (responsable y fecha). Cada bloque, 3-5 líneas.\nLÍMITES: no inventes reglas ni nombres; lo no decidido va como «pendiente de decidir con el DPD».\nVERIFICACIÓN: al final, lista las afirmaciones que dependen de una decisión que no te he dado.',
        mira: [
          'Un rol y un contexto con lo ya decidido, para que no invente la política.',
          'Una estructura cerrada con límite de longitud.',
          'Un límite expreso contra la invención y un marcador para lo pendiente.',
          'Una verificación final que obliga a Claude a señalar sus supuestos.',
        ] },
    ],
  },

  practica: [
    ['Tabla «quién decide qué» de tu empresa (sin gastar tokens)', 'En una tabla de dos columnas escribe qué decides tú en Claude y qué decide la administración (conectores, skills, código, compartir, retención, límites). Marca en rojo lo que no sepas: es lo que preguntarás a TI.', 10],
    ['Tu guía de una página', 'Con el prompt de la plantilla, genera el borrador de guía de uso responsable para tu equipo, usando solo reglas que ya existan. Anota qué afirmaciones señaló Claude como supuestos y verifícalas con la política o con quien corresponda.', 20],
    ['Opcional: una propuesta a TI', 'Redacta una propuesta con el formato problema, riesgo, solución mínima, prueba y reversión para un cambio que te gustaría (por ejemplo, un conector de solo lectura). No la envíes sin revisarla con tu responsable.', 15],
  ],
  entregable: {
    titulo: 'La guía de uso responsable de una página y una propuesta de mejora a TI',
    enunciado: 'Elige un equipo de tu ámbito (RR. HH., finanzas, educación u otro) y entrega una guía de uso responsable de Claude de una página (con sus seis bloques) apoyada solo en reglas ya existentes, más una propuesta a TI de una mejora de configuración, con problema, riesgo, solución mínima, prueba y reversión.',
    entrega: [
      'La guía: alcance, datos permitidos (sí, con aprobación, nunca), reglas, cuentas, incidencias y revisión, con fecha y responsable.',
      'La lista de afirmaciones de la guía que dependen de una decisión pendiente, y quién debe confirmarlas.',
      'La propuesta a TI: problema, riesgo, solución acotada (grupo, permiso, ámbito), prueba y reversión.',
      'Una frase para dirección: qué riesgo se reduce y qué beneficio se gana con la guía.',
    ],
    rubrica: [
      ['Guía', 'Reglas genéricas y largas.', 'Una página con los seis bloques y ejemplos de su trabajo.', 'Y separa lo decidido de lo pendiente, con fecha, responsable y forma de medir si se cumple.'],
      ['Datos', 'Todos valen porque la herramienta es de pago.', 'Distingue sí, con aprobación y nunca, según finalidad.', 'Y aplica minimización y deja la decisión sobre personas a una persona.'],
      ['Propuesta a TI', 'Pide «más funciones».', 'Problema, riesgo y solución concreta.', 'Y pide el mínimo permiso, con piloto y reversión, y cita qué revisará Seguridad.'],
      ['Verificación', 'Confía en el borrador.', 'Contrasta con la política y con el DPD o TI.', 'Y pide a una persona del equipo que aplique la guía a un caso real y corrige.'],
    ],
    revisar: 'Actúa como responsable de seguridad y de protección de datos que revisa una guía de uso responsable y una propuesta a TI. Evalúalas con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<entrega>\n[pega aquí la guía, la lista de afirmaciones pendientes, la propuesta a TI y la frase para dirección]\n</entrega>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿qué regla de la guía es la más difícil de cumplir en la práctica? ¿Qué le pedirías a TI que verificara antes de aprobar la propuesta?\nNo rehagas el trabajo: señala.',
  },

  errores: [
    ['Pensar que «es la herramienta de la empresa, así que cualquier dato vale».', 'La herramienta aprobada no autoriza cualquier dato: manda la finalidad, la minimización y la política; ante la duda, el DPD.'],
    ['Seguir con los datos de la empresa en una cuenta personal cuando se agota el uso.', 'Pide más uso por la vía prevista; los datos de la empresa solo en la cuenta de la empresa.'],
    ['Pedir a TI «activar todo» o «que funcione mejor».', 'Propón lo mínimo: problema concreto, permiso mínimo, prueba y reversión.'],
    ['Escribir una guía con reglas inventadas o sin revisión.', 'Apóyala en reglas ya existentes, marca lo pendiente y ponle fecha y responsable.'],
  ],
  clave: {
    frases: [
      { cuando: 'Vas a pegar datos de la empresa', frase: '¿Para qué los necesito y qué puedo quitar, seudonimizar o agregar antes?', evita: 'Pegar la exportación entera «por si acaso».' },
      { cuando: 'Algo no aparece en tu Claude', frase: '¿Lo ha desactivado la organización? Pido el cambio con una razón de negocio.', evita: 'Pensar que está roto o saltarse el límite con una cuenta personal.' },
      { cuando: 'Te acercas al límite de uso', frase: 'Reviso qué gasta más y, si hace falta, pido más uso con motivo, plazo y riesgo.', evita: 'Escribir «necesito más» sin contexto.' },
      { cuando: 'Propones un cambio a TI', frase: 'Problema, riesgo, solución mínima, prueba y reversión.', evita: 'Pedir «todas las funciones para todos».' },
    ],
    ejemplos: [
      ['Necesitamos más funciones en Claude.', 'Necesitamos compartir proyectos de informes agregados entre dos grupos, con permiso de ver, en piloto de dos semanas y reversible.', 'pides lo mínimo, con alcance, prueba y reversión, y TI puede decidir.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: '¿Cuál de estos controles es exclusivo de Enterprise frente a Team?',
        o: [['Inicio de sesión único (SSO)', false, 'SSO está en Team y Enterprise.'], ['Registros de auditoría y retención a medida', true, 'Son de Enterprise.'], ['Facturación y administración central', false, 'También en Team.']] },
      { tipo: 'detectar', p: '¿Qué frase de esta guía de una página es un fallo?',
        lineas: ['Solo se usan las herramientas aprobadas por la empresa.', 'Los datos de la empresa solo se tratan en la cuenta corporativa.', 'Si falta uso, se puede seguir con una cuenta personal.', 'La guía se revisa cada seis meses por el responsable del equipo.'],
        fallo: 2, porque: 'Permite sacar datos de la empresa a una cuenta sin las garantías de la organización.', arreglo: 'Pedir más uso con «Request more usage» a la administración; nunca cuenta personal.' },
    ],
  },
  chuleta: {
    titulo: 'Claude en la empresa',
    puntos: [
      'Planes: Free, Pro y Max (individuales); Team y Enterprise (empresa, con administración central y SSO). Precios y funciones, siempre con fecha.',
      'Tú decides cómo trabajas; la administración decide el marco (conectores, skills, código, compartir, retención, registros) y los límites.',
      'Datos reales: finalidad, minimización, política y DPD; datos de la empresa solo en la cuenta de la empresa.',
    ],
    plantilla: 'Guía de uso responsable de una página',
  },
  entrevista: [
    ['¿Qué cambia entre un uso personal de Claude y uno de empresa en Team o Enterprise?',
     'Cambia quién gestiona y qué garantías hay: una organización con administración central, inicio de sesión único y reglas propias; en Team y Enterprise, por defecto Anthropic no entrena sus modelos con el contenido; en Enterprise se añaden roles a medida, registros de auditoría, retención configurable y SCIM. Para el usuario, la experiencia es parecida, pero la administración decide conectores, skills, ejecución de código y uso compartido, y los datos permitidos los fija la política interna. Los precios y funciones por plan se contrastan con la página oficial el día que se usan.',
     'Que distingas lo que aporta la plataforma de lo que decide la organización, sin afirmar de memoria funciones o precios.'],
    ['Un compañero quiere pegar una exportación con datos personales en Claude Enterprise. ¿Cómo actúas?',
     'Le pregunto primero para qué necesita los datos (finalidad) y qué puede quitar, seudonimizar o agregar (minimización). Compruebo qué dice la política de la empresa sobre ese tipo de dato y, si hay personas concretas, consulto al DPD. Si se aprueba, trabajo con herramientas aprobadas y verifico los resultados con código y contra el original. La decisión sobre una persona concreta no la toma el modelo: la toma una persona.',
     'Criterio de protección de datos aplicado: finalidad, minimización, aprobación y decisión humana, sin prohibir ni permitir a ciegas.'],
    ['¿Cómo propondrías a TI una mejora de configuración de Claude?',
     'Con un documento corto: problema concreto con un caso, riesgo de no resolverlo, solución acotada con el mínimo permiso (grupo, función y ámbito), tipo de datos tratados, una prueba piloto y la forma de revertirlo, y quién revisa. Pido lo mínimo que resuelve el problema y dejo que TI y Seguridad decidan.',
     'Comunicación con TI basada en riesgo y mínimo privilegio, no en «activadlo todo».'],
    ['¿Cómo escribirías una guía de uso responsable de IA para un equipo?',
     'Una página con alcance, datos permitidos (sí, con aprobación, nunca), reglas de uso, cuentas, qué hacer si algo sale mal y revisión con fecha y responsable. Parto de reglas ya decididas por la empresa y el DPD, marco lo pendiente, la contrasto con TI y con una persona del equipo que la aplique a un caso real, y mido las dudas y excepciones para corregirla.',
     'Que conviertes la política en algo usable y medible, sin inventar reglas.'],
  ],
  esencial: {
    resumen: [
      'Planes: Free, Pro y Max son individuales; Team (equipos de 2 a 150 personas) y Enterprise son de empresa, con administración central e inicio de sesión único. Enterprise añade roles a medida, registros de auditoría, SCIM y retención a medida. Los precios (20 $ al mes en Pro mensual, 20 $ por asiento en Team anual; consulta del 2026-12-09) cambian: cítalos con fecha.',
      'El administrador configura la organización (usuarios, conectores, skills, código, compartir, retención); tú decides cómo trabajas dentro de ese marco. Si algo no aparece, probablemente está desactivado por la organización.',
      'Límites en Enterprise: consumo compartido, con límites de gasto por organización, grupo o persona; al llegar se bloquean las peticiones nuevas hasta que un administrador sube el límite o empieza el mes; se pide más con «Request more usage». Claude Code, Cowork y Research gastan mucho más que un chat.',
      'Datos reales: finalidad (para qué), minimización (quitar, seudonimizar, agregar), política de la empresa y DPD ante la duda; decisión sobre personas concretas, de una persona; datos de la empresa solo en la cuenta de la empresa.',
      'Una guía de una página: alcance, datos permitidos, reglas, cuentas, incidencias y revisión. Una propuesta a TI: problema, riesgo, solución mínima, prueba y reversión.',
    ],
    tabla: { titulo: 'Quién decide cada cosa', cab: ['Pregunta', 'Quién decide', 'Cómo lo planteas'], filas: [
      ['¿Qué funciones y conectores hay?', 'La administración (TI)', 'Propuesta con problema, riesgo, permiso mínimo, prueba y reversión'],
      ['¿Qué datos puedo pegar?', 'La política de tu empresa y el DPD', 'Finalidad + minimización; ante la duda, pregunto antes de pegar'],
      ['¿Cuánto uso tengo?', 'La administración (límites) y mi propio consumo', 'Reviso qué gasta más; pido más con motivo, plazo y riesgo'],
      ['¿Cuánto se guarda y qué se registra?', 'La organización (retención y auditoría en Enterprise)', 'Lo pregunto a TI y lo cito con fecha'],
      ['¿Quién decide sobre una persona concreta?', 'Una persona, nunca la salida del modelo', 'La IA propone; yo verifico y decido'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'chat', nombre: 'Guía de uso responsable de una página', uso: 'Para obtener un borrador de guía de uso de Claude para tu equipo, apoyado solo en reglas ya decididas y con la lista de supuestos a verificar.',
        texto: 'Actúa como responsable de gobierno de datos de una empresa. Redacta una guía de uso responsable de Claude de UNA página para el equipo de [mi área].\n\nCONTEXTO: usamos [Claude Enterprise / Team] con cuenta de empresa. Reglas ya decididas por el DPD y la política: [finalidades aprobadas y tipos de dato permitidos]. Pendiente de decidir: [lo que falta].\n\nESTRUCTURA (seis bloques, cada uno en 3-5 líneas): 1) alcance; 2) datos permitidos, en tres columnas: sí / solo con aprobación / nunca; 3) reglas de uso (verificar cifras con código y contra la fuente, no decidir sobre personas concretas con salida de IA, conversaciones nuevas por tarea); 4) cuentas (solo la de empresa); 5) qué hacer si algo sale mal y a quién avisar; 6) revisión: responsable y fecha.\n\nLÍMITES: no inventes reglas, plazos, nombres de personas, sistemas ni empresas. Lo no decidido, escríbelo como «pendiente de decidir con [persona o área]». Lenguaje claro y frases cortas.\n\nVERIFICACIÓN: al final, lista las afirmaciones que dependen de una decisión que no te he dado, para que las confirme una persona.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Propuesta de mejora de configuración a TI', uso: 'Para pedir un cambio de configuración de Claude con el formato que TI puede evaluar.',
        texto: 'Asunto: [cambio concreto que propones]\n\nProblema: [caso concreto: qué función, quién, qué esperaba, qué pasó].\nRiesgo si no se resuelve: [consecuencia para el trabajo o la seguridad].\nPropuesta: [función, grupo concreto, permiso mínimo y ámbito acotado].\nDatos que se tratarán: [tipo de datos, finalidad, si hay datos personales].\nPrueba: [piloto, duración y cómo medirás si funciona].\nReversión: [cómo se desactiva si hay un problema].\nQuién debería revisarlo: [Seguridad / DPD / responsable del área].' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Petición de más uso a la administración', uso: 'Para pedir un aumento de límite con motivo, plazo y riesgo.',
        texto: 'Asunto: Petición de más uso de Claude hasta [fecha]\n\nMotivo: [trabajo concreto].\nQué hemos hecho para reducir el consumo: [conversaciones nuevas por tarea, adjuntos acotados, uso de Research o agentes solo donde hacía falta].\nQué necesito: [aumento de límite para mi usuario o mi grupo].\nRiesgo de no tenerlo: [retraso o impacto].\nDatos tratados: [agregados / seudonimizados / otros, según la política].' },
    ],
  },
  repaso: [
    ['¿Qué planes de Claude son de empresa y qué añaden?', 'Team y Enterprise: administración y facturación central e inicio de sesión único (SSO). Enterprise añade roles a medida, registros de auditoría, SCIM, Compliance API y retención a medida.'],
    ['¿Qué decide la administración y qué decides tú?', 'La administración decide conectores, skills, ejecución de código, compartir, retención y límites; tú decides cómo trabajas dentro de ese marco (conversaciones, proyectos, instrucciones).'],
    ['¿Qué haces cuando llegas al límite de uso en Enterprise?', 'Reviso qué gasta más y pido más con «Request more usage», explicando el trabajo, el plazo y el riesgo; nunca paso los datos de la empresa a una cuenta personal.'],
    ['¿Qué tres ideas guían el uso de datos reales?', 'Finalidad (para qué), minimización (quitar, seudonimizar o agregar lo que sobra) y decisión humana sobre personas concretas; ante la duda, el DPD y la política de la empresa.'],
    ['¿Qué lleva una buena propuesta de cambio a TI?', 'Problema concreto, riesgo, solución con el mínimo permiso, datos tratados, una prueba y cómo revertirla.'],
  ],
  masAlla: [
    ['Cuentas personales y de empresa', 'No mezcles: la cuenta personal tiene otro contrato y otras garantías. Si un día usas las dos, ten claro qué trabajo va a cada una y nunca pases datos de la empresa a la personal.'],
    ['Seat-based y usage-based', 'La documentación de Enterprise distingue contratos por asiento con uso por plaza y contratos por uso con consumo compartido y límites de gasto. Cuál tiene tu empresa lo sabe TI o Compras; pregúntalo antes de sacar conclusiones sobre tus límites.'],
    ['Del uso responsable a la gobernanza', 'Cuando una guía de una página se queda corta, el siguiente paso es una política de IA de la empresa con roles, registro de usos, evaluación de riesgos y revisión periódica; es el trabajo de un referente de IA en el bloque de gobierno.'],
  ],
  glosario: [
    ['Plan', 'Tipo de contrato de Claude: Free, Pro, Max, Team o Enterprise.'],
    ['Asiento (seat)', 'Plaza de un usuario en un plan de empresa.'],
    ['Administrador (admin)', 'Persona que configura y gobierna la organización en Claude.'],
    ['SSO (inicio de sesión único)', 'Entrar con la cuenta corporativa en lugar de una contraseña propia.'],
    ['SCIM', 'Alta y baja automática de usuarios desde el directorio de la empresa (Enterprise).'],
    ['Registros de auditoría', 'Historial de quién hizo qué y cuándo en la organización, sin el contenido de los chats.'],
    ['Retención de datos', 'Tiempo que se conservan los datos; por defecto, indefinido; en Enterprise se puede configurar (mínimo 30 días).'],
    ['Límite de gasto', 'Tope de consumo que fija el administrador por organización, grupo o persona.'],
    ['Finalidad', 'Para qué necesitas un dato; sin finalidad clara no se usa.'],
    ['Minimización de datos', 'Usar solo los datos imprescindibles, quitando, seudonimizando o agregando el resto.'],
    ['Seudonimización', 'Sustituir identificadores (nombres) por códigos para no identificar directamente a las personas.'],
    ['DPD (delegado de protección de datos)', 'Figura que vigila el tratamiento de datos personales en la organización y a la que se consulta ante la duda.'],
  ],
  fuentes: [
    ['Claude · Planes y precios', 'https://claude.com/pricing'],
    ['Claude Help Center · Roles and permissions', 'https://support.claude.com/en/articles/9267276-roles-and-permissions'],
    ['Claude Help Center · What is the Enterprise plan?', 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan'],
    ['Claude Help Center · Claude Enterprise consumption guide', 'https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide'],
    ['Claude Help Center · Custom data retention controls for Enterprise plans', 'https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans'],
  ],
};
