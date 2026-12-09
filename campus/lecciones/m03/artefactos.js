// Tema 03.5 · Artefactos: qué son, qué pueden hacer y cuándo usarlos — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Encargo que recorre el tema: una calculadora de coste de plantilla para el equipo de finanzas de personas, con datos ficticios.
// Fuentes oficiales verificadas el 2026-12-09 (Claude Help Center):
// - «What are artifacts and how do I use them?» https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
//   (qué es un artefacto, tipos Docs/Slides/Design/Data/Sheets beta/Whiteboards beta/Motion beta/Otros, edición, versiones, página Artefactos,
//   disponibilidad por plan, artefactos antiguos (anteriores al 16-09-2026), almacenamiento personal y compartido, artefactos que usan Claude:
//   cada persona entra con su cuenta de Claude y el uso cuenta en SU plan, permiso la primera vez, conectar apps).
// - «Share artifacts» https://support.claude.com/en/articles/9547008-share-artifacts (privados por defecto, niveles de acceso, quién puede abrir,
//   qué ve quien abre, adjuntos del chat en planes de equipo y empresa, retirar el acceso).
// - «Artifacts admin guide for Team and Enterprise plans» https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans
//   (ajustes de la organización, uso compartido externo, conectores en artefactos, uso y facturación general, datos y retención).
// Lo que NO se afirma: precios, límites de uso concretos ni cómo se factura un artefacto que llama a Claude en un plan de empresa por consumo
// (la guía de administración no lo detalla por separado). La interfaz y los planes cambian: la lección describe lo confirmado a esta fecha.
window.LECCIONES_V5['03-07'] = {
  id: '03-07', modulo: '03', orden: 5, formato: 7,
  titulo: 'Artefactos: qué son, qué pueden hacer y cuándo usarlos',
  subtitulo: 'De la respuesta en el chat a un resultado que vive aparte: se edita, se comparte y, a veces, hasta llama a Claude',
  minutos: 40, minPractica: 60, dominios: ['D2', 'D5'],
  aprender: [
    ['Saber qué es un artefacto', 'Un resultado que vive aparte de la conversación: documento, presentación, hoja, panel o pequeña aplicación.'],
    ['Pedirlo, iterarlo y compartirlo', 'Un prompt completo, cambios por turnos, y qué ve exactamente quien lo abre.'],
    ['Decidir con criterio', 'Cuándo un artefacto, cuándo Excel, Power BI o una aplicación; y qué no se publica nunca.'],
  ],

  apertura: {
    encargo: [
      'En finanzas de personas, cada vez que dirección pregunta «¿cuánto costaría contratar a cinco personas más en tres centros?», alguien abre un Excel, copia fórmulas de un archivo antiguo y envía el resultado por correo. Tres días después la pregunta cambia («¿y si son seis y la jornada es del 80 %?») y se repite todo.',
      'Te piden una <strong>calculadora de coste de plantilla</strong> que el equipo pueda abrir con un enlace, cambiar los datos y ver el resultado al momento. Sin instalar nada, sin pedir permisos a TI y con datos ficticios para el piloto. Te preguntas si Claude puede construirla en una tarde y qué hay que decidir antes de enseñársela a nadie.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'La calculadora ya funciona en tu pantalla. ¿Qué haces antes de compartir el enlace con el equipo?',
        o: [
          ['Compartirla con «cualquiera con el enlace», para que nadie tenga problemas de acceso', false, 'Abre la puerta a quien tenga el enlace, dentro o fuera de la empresa. Se elige el alcance mínimo que cubre a quienes la necesitan.'],
          ['Comprobar que no lleva datos reales de personas, elegir con quién se comparte y qué puede hacer cada persona, y probarla con un caso de respuesta conocida', true, 'Tres decisiones de un profesional: qué contiene, quién la ve y si calcula bien. Lo verás en las sesiones 2 y 3.'],
          ['Nada: si Claude la ha hecho, el cálculo será correcto', false, 'Claude puede equivocarse en una fórmula con total seguridad. Se prueba con un caso cuyo resultado ya conoces.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      recuerda: { h: 'donde',
        p: 'Según 01.0, cuando le pides algo a Claude, ¿en qué sitio estás trabajando y qué cambia según cuál sea?',
        r: 'Puede ser el chat, un agente o las instrucciones del sistema. Cambia quién lo lee, cuánto contexto tiene y qué puede hacer. Aquí estás en el chat de Claude, y lo que sale se muestra al lado como un artefacto.' },
      titulo: 'Un artefacto es un resultado que vive aparte de la conversación',
      pregunta: '¿Qué es un artefacto y en qué se diferencia de una respuesta en el chat?',
      problema: 'Hasta ahora, cada resultado de Claude que has usado era texto dentro de la conversación: lo copias, lo pegas en otro sitio y, si quieres cambiarlo, lo pides otra vez. Para la calculadora necesitas algo que se pueda abrir, tocar y enviar.',
      idea: [
        'Piensa en la diferencia entre <strong>decirle una receta a alguien por teléfono</strong> y <strong>entregarle la receta impresa en una hoja que puede subrayar</strong>. En el chat, la respuesta es la conversación: se mueve hacia arriba con cada mensaje. Un <strong>artefacto</strong> (en inglés, <em>artifact</em>) es esa hoja: un resultado que Claude crea y que se abre en un panel al lado de la conversación. Puede ser un documento, una presentación, una hoja de cálculo, un panel de datos o una pequeña aplicación que funciona en el navegador.',
        'Según el Centro de ayuda de Claude, Claude suele crear uno cuando el contenido es sustancial (normalmente más de 15 líneas), completo por sí mismo y probablemente reutilizable. Un artefacto empieza <strong>siempre privado</strong>: solo lo ves tú hasta que decides compartirlo. Y todo lo que creas queda guardado en la página Artefactos de tu cuenta, para encontrarlo sin buscar en conversaciones antiguas.',
      ],
      capturas: [
        { id: 'claude-artefactos', titulo: 'La página Artefactos', pie: 'Aquí viven todos tus artefactos. La pantalla puede variar según tu plan.',
          marcas: [
            [12, 17, 'Pestañas Todo, Tuyos y Compartido contigo: separan lo que has creado de lo que otras personas han compartido contigo.'],
            [40, 82, 'Los tipos para crear: Documentos, Diapositivas, Hojas de cálculo, Diseño, Datos y Pizarra. Cada uno parte de una plantilla pensada para ese resultado.'],
            [97, 17, 'El botón + para empezar uno nuevo sin pasar por una conversación.'],
          ] },
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Tipos de artefacto (Centro de ayuda, diciembre de 2026)', items: [
        ['Docs', 'Documentos vivos que escribes con Claude y con tu equipo.'],
        ['Slides', 'Presentaciones; se pueden exportar a PowerPoint o PDF.'],
        ['Design', 'Maquetas, prototipos, una página resumen o una página web sencilla.'],
        ['Data', 'Paneles y relatos de datos a partir de plataformas o aplicaciones conectadas; cada gráfico muestra su consulta y cuándo se actualizó.'],
        ['Sheets y Whiteboards (beta)', 'Hojas de cálculo con fórmulas y pizarras para pensar en grupo.'],
        ['Otros', 'Código, páginas web de una sola página, diagramas y pequeñas aplicaciones.'],
      ] },
      porDentro: [
        'Por dentro, una pequeña aplicación en un artefacto es una <strong>página web de un solo archivo</strong>: HTML para la estructura, CSS para el aspecto y JavaScript para la lógica, todo junto y ejecutado en tu navegador (lo viste en 13.1 y 13.2). Por eso funciona sin instalar nada: abrir el enlace es abrir la página. Y por eso los cálculos de una calculadora los hace el código de la página, no Claude cada vez que pulsas un botón.',
        'No todos los tipos están en todos los planes. El Centro de ayuda indica que Docs, Slides y Design están en todos los planes, Data desde Pro, y Sheets y Whiteboards (en beta) desde Pro, con distintos valores por defecto en Team y Enterprise: un propietario de la organización decide qué plantillas se activan. Crear artefactos en el chat exige además la capacidad «Crear y editar archivos». Comprueba qué tienes tú antes de prometérselo a tu equipo.',
      ],
      dilo: {
        termino: 'Artefacto', en: 'artifact',
        define: 'Resultado autónomo creado por Claude (documento, presentación, hoja, panel o aplicación) que se abre en un panel junto a la conversación, se puede editar por versiones, se guarda en una página propia y se puede compartir.',
        equipo: 'En lugar de copiar y pegar la respuesta, Claude nos prepara el documento o la calculadora ya montados, y nos pasamos un enlace.',
        tecnico: 'Salida versionada y autocontenida que se renderiza en un panel; las aplicaciones son páginas de un solo archivo ejecutadas en el navegador, con almacenamiento y conectores opcionales.',
        direccion: 'Pasamos de borradores en el chat a entregables que se abren con un enlace, sin instalar nada y bajo los permisos que ya tenemos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Esto debería ser un artefacto o basta con la respuesta en el chat?',
          cajas: ['Artefacto', 'Respuesta en el chat'],
          items: [
            ['Una calculadora de coste de plantilla que el equipo cambiará y reutilizará', 0, 'Es interactivo, autónomo y se reutiliza: ideal para un artefacto.'],
            ['Una explicación de dos líneas de qué es el absentismo', 1, 'Es corta y no se reutiliza: basta con el chat.'],
            ['Una presentación para el comité de dirección con tres páginas', 0, 'Es un entregable que se edita, se exporta y se comparte.'],
            ['La respuesta a «¿qué fórmula uso para el porcentaje de rotación?»', 1, 'Es una consulta puntual: el chat es suficiente.'],
          ] },
      ],
      llevate: 'Un artefacto es un resultado que vive aparte del chat: se abre en un panel, se edita por versiones, se guarda en tu página Artefactos y empieza siempre privado.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 14,
      recuerda: { h: 'probar',
        p: 'Según 03.2, antes de dar por bueno un proyecto compartido, ¿qué haces con él?',
        r: 'Pasarle unas diez preguntas con respuesta conocida, tres de ellas trampa, y repetirlas tras cada cambio. Con un artefacto se hace igual: casos cuyo resultado ya sabes.' },
      titulo: 'Pedirlo con un buen prompt, iterarlo y compartirlo',
      pregunta: '¿Cómo pido, mejoro y comparto un artefacto, y qué ve quien lo abre?',
      problema: 'Tienes que construir la calculadora de coste de plantilla. Si escribes «hazme una calculadora de costes», saldrá algo vistoso con fórmulas inventadas. Necesitas pedirla como lo haría un profesional y comprobar que calcula bien.',
      idea: [
        'Un buen prompt de artefacto dice <strong>para quién es</strong>, <strong>qué entra y qué sale</strong>, <strong>cómo se calcula</strong> (tú das las fórmulas, no las adivina Claude), <strong>qué datos son ficticios</strong> y <strong>qué no debe hacer</strong>. Después se <strong>itera</strong>: pides un cambio cada vez («añade un selector de jornada»), compruebas, y pides el siguiente. Cada cambio queda como una versión, y en las funciones más recientes puedes señalar la parte que quieres cambiar dentro del propio artefacto.',
        'Para <strong>compartir</strong>, hay que distinguir. En los planes individuales (Pro, Max) eliges entre «Solo tú», «Cualquiera con el enlace» o invitar a personas por correo. En Team y Enterprise puedes compartir con personas concretas, con «Cualquiera de tu organización» o con enlace; y quien administra la organización decide si se puede compartir hacia fuera, que por defecto empieza desactivado. Hay tres niveles: ver, comentar (además de descargar los archivos que ofrezca) y editar.',
      ],
      capturas: [
        { id: 'claude-menu-lateral', titulo: 'El acceso a Artefactos', pie: 'Desde el menú lateral entras a tu página de artefactos. La pantalla puede variar según tu plan.',
          marcas: [
            [20, 60, 'Artefactos: la página donde se guardan todos los que creas y los que otras personas comparten contigo.'],
            [20, 43, 'Proyectos: un artefacto creado dentro de un proyecto parte de las instrucciones y los documentos de ese proyecto (lo viste en 03.2).'],
            [15, 9, 'Nuevo: una conversación nueva; basta con pedirle ahí a Claude el artefacto.'],
          ] },
      ],
      visual: { tipo: 'flujo', titulo: 'De la idea al enlace', items: [
        ['Pides', 'Prompt completo: para quién, entradas, salidas, fórmulas y límites.'],
        ['Pruebas', 'Un caso con resultado conocido, hecho a mano.'],
        ['Iteras', 'Un cambio cada vez; cada uno es una versión.'],
        ['Decides alcance', 'Solo tú, personas concretas o tu organización.'],
        ['Compartes', 'Con permiso de ver, comentar o editar.'],
      ] },
      porDentro: [
        'Los artefactos pueden <strong>guardar datos</strong> entre sesiones: apuntes, listas, marcadores. Hay <strong>almacenamiento personal</strong> (privado para cada persona) y <strong>almacenamiento compartido</strong> (lo ve todo el que usa el artefacto). El Centro de ayuda avisa de comprobar si un artefacto usa almacenamiento compartido antes de escribir información sensible en él. Y los artefactos pueden <strong>llamar a Claude</strong>: una calculadora que, además, redacte un resumen para dirección. En ese caso cada persona entra con su propia cuenta de Claude, no hacen falta claves y el uso cuenta contra los límites del plan de cada persona, no contra los de quien lo creó. La primera vez, el artefacto pide permiso para usar Claude.',
        'Qué ve quien lo abre: según el Centro de ayuda, la mayoría de los artefactos con enlace público se abren sin cuenta de Claude, pero los documentos y las hojas solo los abren, en modo lectura, personas con sesión iniciada; y las partes que usan Claude o aplicaciones conectadas <strong>no funcionan para quien llega desde fuera</strong>. Dentro de la organización, las aplicaciones conectadas usan las conexiones de quien mira, no las tuyas: si no tiene acceso, ve un error en lugar de tus datos. En artefactos creados en un chat y compartidos en Team y Enterprise, además, quien los abre accede a los adjuntos y archivos de ese chat: revísalos antes de compartir.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El prompt de la calculadora de coste de plantilla',
        situacion: 'Piloto para finanzas de personas, con tres centros ficticios y salarios inventados. Nadie va a tomar una decisión real con este resultado: se valida el cálculo y la interfaz.',
        decisiones: [
          ['¿Quién da las fórmulas?', 'Tú. Claude programa lo que le indicas; si le dejas decidir, inventará un recargo de Seguridad Social «razonable» que no es el tuyo. Las fórmulas van en el prompt, con un ejemplo numérico para que pueda comprobar su propio resultado.'],
          ['¿Qué datos usa?', 'Ficticios y visibles en la propia página: tres centros con salario bruto medio inventado. Ninguna exportación del sistema de RR. HH. y ninguna persona real.'],
          ['¿Qué límites pones?', 'Que muestre las hipótesis en pantalla («recargo del 31 %, ficticio»), que no guarde nada y que no llame a Claude: es una calculadora, no un asistente. Menos piezas, menos riesgos.'],
        ],
        resultado: { donde: 'chat', nombre: 'Prompt · Calculadora de coste de plantilla',
          texto: 'Crea un artefacto: una calculadora interactiva de coste de plantilla para el equipo de finanzas de personas.\n\nPARA QUIÉN: personas de finanzas que no programan. Debe entenderse sin explicación.\n\nENTRADAS (con valores iniciales):\n- Centro: Norte, Centro, Sur (tabla de salario bruto anual medio FICTICIO: 28.000, 31.000, 26.000 euros).\n- Número de contrataciones: 1 a 20.\n- Jornada: porcentaje de 50 a 100.\n- Recargo de Seguridad Social y otros costes: 31 % (editable, mostrado como hipótesis).\n\nCÁLCULO (aplícalo exactamente así):\ncoste anual por persona = salario bruto del centro × (jornada / 100) × (1 + recargo / 100)\ncoste total = coste anual por persona × número de contrataciones\n\nSALIDA: coste por persona y coste total en euros con separador de miles, una tabla pequeña con los tres centros comparados y una línea de hipótesis visible («Datos ficticios; recargo del 31 %»).\n\nEJEMPLO PARA COMPROBAR: centro Norte, 5 contrataciones, jornada 80 %, recargo 31 % → por persona 29.344 euros; total 146.720 euros.\n\nLÍMITES: no guardes datos, no llames a ningún servicio, no uses datos reales. Interfaz sobria, texto en español, accesible (contraste suficiente y etiquetas en cada campo).\n\nAntes de darme el resultado, comprueba tú mismo el ejemplo y dime si coincide.' },
        clave: 'tú pones las fórmulas y un caso con resultado conocido; Claude construye; tú compruebas a mano; y recién entonces se comparte, con el alcance mínimo.',
      },
      dilo: {
        termino: 'Alcance de uso compartido', en: 'sharing scope',
        define: 'Conjunto de personas que pueden abrir un artefacto y lo que pueden hacer con él (ver, comentar o editar); se decide al compartir y puede retirarse.',
        equipo: 'Lo compartimos solo con quienes lo necesitan y con permiso de ver, salvo quien lo mantiene.',
        tecnico: 'Control de acceso por persona u organización con roles de visor, comentarista y editor; el uso hacia fuera de la organización lo gobierna un ajuste de administración.',
        direccion: 'Cada herramienta que construimos con IA tiene un propietario, un alcance acotado y se puede retirar el acceso al instante.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para construir y compartir la calculadora.',
          pasos: [
            ['Escribir el prompt con entradas, salidas, fórmulas, ejemplo y límites', 'sin fórmulas, Claude las inventa.'],
            ['Comprobar a mano el ejemplo (5 contrataciones, norte, 80 %)', 'si no coincide, se corrige antes de seguir.'],
            ['Pedir cambios de uno en uno y revisar cada versión', 'así sabes qué cambio rompió algo.'],
            ['Elegir con quién se comparte y con qué permiso', 'lo mínimo que cubra la necesidad.'],
          ] },
        { tipo: 'detectar', p: 'En este prompt de artefacto hay una línea que dará problemas. ¿Cuál?',
          lineas: [
            'Crea una calculadora de coste de plantilla para finanzas de personas.',
            'Entradas: centro, número de contrataciones y jornada.',
            'Calcula el coste con las fórmulas habituales del sector.',
            'Usa solo datos ficticios y muestra las hipótesis en pantalla.',
          ],
          fallo: 2,
          porque: '«Las fórmulas habituales» las decide Claude: el recargo y el redondeo serán los suyos, no los de tu empresa, y nadie lo notará.',
          arreglo: 'Escribir la fórmula exacta y un ejemplo numérico con resultado conocido para comprobar.' },
      ],
      llevate: 'Prompt con fórmulas y ejemplo, prueba a mano, cambios de uno en uno y compartir con el alcance mínimo. Si el artefacto llama a Claude, cada persona usa su propia cuenta y gasta de su propio plan.',
    },
    {
      id: 's3', corto: 'Nivel profesional', minutos: 14,
      titulo: 'Cuándo artefacto, cuándo Excel, Power BI o una aplicación; y qué no se publica',
      pregunta: '¿Cómo decido si algo debe ser un artefacto y qué riesgos tiene compartirlo?',
      problema: 'La calculadora gusta. Ahora dirección quiere que la use todo el área y que enseñe las cifras reales de plantilla. Antes de decir que sí, necesitas un criterio de arquitecto: ¿sigue siendo un artefacto o ya es otra cosa?',
      idea: [
        'Un artefacto brilla en lo <strong>pequeño, rápido y de vida corta</strong>: un prototipo para validar una idea, una calculadora o simulador para una conversación, un documento compartido, un resumen visual. Está pensado para que lo construyas tú en una tarde y lo enseñes mañana. Deja de ser buena idea cuando necesitas <strong>datos reales con control de acceso fino</strong>, <strong>actualización automática</strong> desde el sistema de RR. HH., <strong>auditoría</strong> de quién ve qué, o <strong>mantenimiento durante años</strong>: ahí entra Power BI, un Excel gobernado por TI o una aplicación con desarrolladores.',
        'La seguridad empieza por una pregunta: <strong>¿qué se comparte exactamente al publicar?</strong> El artefacto, sí; pero también, en planes de equipo y empresa, los adjuntos y archivos del chat donde se creó. Un enlace público puede abrirlo quien lo reciba. Y el almacenamiento compartido es visible para todos. La regla de un profesional: <strong>nada de datos personales ni de exportaciones reales en un artefacto</strong>, salvo que TI y el delegado de protección de datos lo hayan aprobado para ese uso y esa plataforma.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué herramienta para qué', ancho: 760, cab: ['Necesitas…', 'Mejor', 'Por qué'], filas: [
        ['Validar una idea o enseñar un prototipo esta semana', 'Artefacto', 'Se construye en una tarde y se comparte con un enlace; no compromete nada.'],
        ['Cálculos con tablas grandes, muchos escenarios y auditoría de fórmulas', 'Excel', 'El equipo ya lo domina y se pueden revisar y rastrear las celdas.'],
        ['Cuadros de mando con datos reales actualizados y permisos por persona', 'Power BI', 'Conexión al sistema de RR. HH., actualización programada y seguridad por filas.'],
        ['Producto para cientos de personas, con usuarios, soporte y mantenimiento', 'Aplicación', 'Pruebas, versiones, control de acceso y un equipo responsable.'],
      ] },
      porDentro: [
        'Claude Enterprise añade controles que conviene conocer: según la guía de administración, un propietario puede activar o desactivar Artefactos, activar o no las plantillas una a una, permitir o no compartir hacia fuera de la organización (desactivarlo también inutiliza los enlaces públicos ya creados), y permitir o no que los artefactos lean y escriban en aplicaciones conectadas (cada persona usa sus propias conexiones, y no se puede limitar a qué aplicaciones llegan). Los archivos subidos a un artefacto se guardan de forma persistente bajo las políticas de retención de la organización.',
        'Un matiz honesto de arquitecto: la documentación describe el uso general (cada artefacto cuenta contra los límites de cada persona; en planes de empresa por consumo se factura a precios estándar de la API) pero no detalla por separado el coste de un artefacto que llama a Claude. Antes de lanzar uno a muchas personas, pregunta a quien administra el plan cómo se contabiliza y mide un piloto pequeño.',
      ],
      recorrido: {
        titulo: 'Un simulador de presupuesto de formación para el equipo de educación y formación',
        situacion: 'Empresa ficticia. El equipo de formación quiere probar un simulador que reparta un presupuesto entre cursos y vea cuántas personas se forman. Datos inventados; ninguna persona real. Todo ocurre en Claude Enterprise.',
        pasos: [
          ['Tú', 'Decides si es un artefacto (criterio de arquitecto)',
            'Pregunta 1: ¿vive meses o semanas? Semanas: es un piloto para decidir.\nPregunta 2: ¿necesita datos reales de empleados? No: usa precios y plazas ficticios.\nPregunta 3: ¿hay que auditarlo? No, es un apoyo a la conversación.\nDecisión: artefacto. Si el piloto convence y pide datos reales y actualización, se pasa a Power BI o a una aplicación.',
            'Tres preguntas antes de pedir nada: vida útil, tipo de datos y auditoría.'],
          ['Tú', 'El prompt (completo, con comprobación)',
            'Crea un artefacto: simulador de presupuesto de formación.\nENTRADAS: presupuesto total (por defecto 60.000 euros); tabla de cuatro cursos FICTICIOS con precio por plaza (900, 1.200, 450, 300 euros) y plazas máximas (20, 15, 40, 80); porcentaje del presupuesto por curso (editable).\nCÁLCULO: plazas posibles de cada curso = mínimo entre (presupuesto del curso / precio por plaza, redondeado hacia abajo) y plazas máximas. Personas formadas = suma de plazas; presupuesto sin gastar = presupuesto total menos coste real de las plazas.\nSALIDA: tabla por curso, total de personas formadas, sobrante y un aviso rojo si los porcentajes no suman 100.\nEJEMPLO PARA COMPROBAR: 60.000 euros repartidos 25/25/25/25 → 15.000 por curso → plazas 16, 12, 33 y 50 → 111 personas formadas.\nLÍMITES: sin guardar datos, sin llamar a servicios, sin datos reales; hipótesis visibles. Comprueba el ejemplo antes de entregármelo.',
            'Fórmula explícita, ejemplo con resultado conocido, aviso para el error más probable y límites claros.'],
          ['Claude', 'Respuesta del modelo (resumen)',
            'He creado el simulador. Compruebo el ejemplo: con 25/25/25/25 salen 16, 12, 33 y 50 plazas, 111 personas formadas y un sobrante de 150 euros. Coincide con tu ejemplo. He añadido un aviso rojo cuando los porcentajes no suman 100.',
            'Si no coincidiera, no se avanza: se pide corregir antes de enseñar nada.'],
          ['Tú', 'Compruebas por tu cuenta y pruebas un caso trampa',
            'Prueba 1: 40/30/20/10 → compruebo a mano dos cursos ✓.\nPrueba 2 (trampa): porcentajes que suman 110 → debe salir el aviso rojo ✓.\nPrueba 3 (trampa): presupuesto de 0 euros → debe mostrar 0 personas, sin errores ✓.\nPrueba 4: el curso 3 con plazas máximas de 40 y presupuesto enorme → debe limitar a 40 plazas ✓.',
            'Las trampas encuentran fallos que el ejemplo feliz no ve.'],
          ['Persona', 'Decides el alcance y qué revisar antes de compartir',
            'Alcance: «Cualquiera de la organización», con permiso de ver; editar, solo la persona de formación que lo mantiene.\nRevisión: sin datos reales; sin almacenamiento compartido; sin adjuntos del chat con documentos internos (se creó desde una conversación nueva, sin adjuntos).\nExterno: desactivado; un proveedor externo vería el artefacto solo si el propietario del plan lo permite.\nNota en el propio simulador: «Piloto con datos ficticios; no usar para decidir presupuestos reales».',
            'Alcance mínimo y una nota visible que evita que alguien lo use con una autoridad que no tiene.'],
          ['Persona', 'Decisión tras dos semanas de uso',
            'Resultado del piloto: el equipo lo ha usado 30 veces; piden datos reales de cursos y que el presupuesto se actualice solo desde el sistema de finanzas.\nDecisión: no se convierte el artefacto en producto. Se plantea un cuadro de mandos en Power BI con los datos del sistema, y el artefacto queda como el prototipo que sirvió para decidir qué había que construir.',
            'El artefacto no es el destino: es la forma más barata de averiguar qué merece construirse en serio.'],
        ],
        clave: 'tres preguntas antes de empezar (vida útil, datos y auditoría), prompt con fórmulas y ejemplo, trampas antes de compartir, alcance mínimo y la honestidad de decir cuándo toca pasar a Power BI o a una aplicación.',
      },
      dilo: {
        termino: 'Prototipo desechable', en: 'throwaway prototype',
        define: 'Versión rápida y barata de una herramienta que sirve para validar una idea con usuarios antes de invertir en construirla bien, y que se descarta o se sustituye.',
        equipo: 'Lo hacemos en un artefacto para ver si de verdad lo usáis; si funciona, lo construimos bien.',
        tecnico: 'Prototipado de bajo coste en artefacto (página autocontenida) para validar requisitos; el producto, si procede, pasa a BI gobernado o a aplicación con ciclo de vida propio.',
        direccion: 'Gastamos una tarde en comprobar si la herramienta tiene uso antes de gastar meses en desarrollarla.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Finanzas: dirección quiere un panel con el coste real de plantilla por centro, actualizado cada semana desde el sistema de RR. HH., y visible solo para cada responsable de su centro.',
          datos: [
            ['Datos', 'Costes reales de personas, actualización semanal'],
            ['Acceso', 'Cada responsable ve solo su centro'],
            ['Vida útil', 'Años; lo usará la dirección de varias filiales'],
            ['Equipo', 'BI disponible; un analista que mantiene los informes'],
          ],
          o: [
            ['Un artefacto de tipo Data compartido con el equipo directivo', false, 'Es útil para prototipar, pero este caso exige permisos por persona, datos reales y mantenimiento durante años.'],
            ['Power BI con seguridad por filas y actualización programada; un artefacto solo para prototipar el diseño antes', true, 'Datos reales, permisos por persona y vida larga piden BI gobernado. El artefacto sirve para acordar el diseño.'],
            ['Un Excel con las cifras que se envía cada semana por correo', false, 'Reproduce el problema original: copias, versiones y nadie controla quién ve qué.'],
          ],
          experto: 'La señal de que algo ha dejado de ser un artefacto es la combinación de datos reales, permisos por persona y vida larga. Uso el artefacto para prototipar, no para operar.' },
        { tipo: 'auditar', p: 'Revisa la preparación para compartir el simulador de formación: hay cuatro fallos.',
          lineas: [
            'Se creó en una conversación donde había adjuntado la exportación de asistentes a cursos del año pasado, con nombres.',
            'Alcance elegido: «Cualquiera con el enlace», para que lo vea también el proveedor de cursos.',
            'Permiso de edición para todo el equipo de formación (12 personas).',
            'Usa almacenamiento compartido para guardar los repartos que prueba cada persona, y no se ha avisado a nadie.',
            'El prompt incluía la fórmula y un ejemplo numérico comprobado a mano.',
          ],
          fallos: [
            [0, 'En artefactos de chat compartidos en planes de equipo y empresa, quien abre accede también a los adjuntos y archivos del chat: saldrían nombres de personas.', 'Crear el artefacto en una conversación nueva, sin adjuntos, y con datos ficticios.'],
            [1, 'El enlace público lo abre cualquiera que lo reciba, y el administrador puede haber desactivado el uso compartido externo; además no hace falta para el piloto.', 'Compartir con personas concretas o con la organización; si un proveedor debe verlo, decisión explícita del propietario del plan.'],
            [2, 'Doce personas con permiso de editar pueden estropear el cálculo sin que nadie lo note.', 'Ver para todos y editar solo para quien lo mantiene.'],
            [3, 'El almacenamiento compartido lo ve todo el que usa el artefacto: alguien podría leer los repartos de los demás.', 'Quitarlo o usar almacenamiento personal, y avisar de qué se guarda y quién lo ve.'],
          ] },
      ],
      llevate: 'Artefacto para lo pequeño, rápido y de vida corta; Excel, Power BI o una aplicación cuando entran datos reales, permisos por persona o años de vida. Y al compartir: nada de datos personales, alcance mínimo y revisar adjuntos y almacenamiento.',
    },
  ],

  taller: {
    intro: 'Tres decisiones difíciles, una auditoría de un artefacto a punto de compartirse y un prompt que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Mercados. Un analista quiere un simulador que muestre cómo cambia el valor de una cartera ficticia al variar tipos de interés, para enseñarlo en una reunión interna.',
        datos: [
          ['Datos', 'Cartera inventada, sin posiciones de clientes'],
          ['Uso', 'Una reunión, tres personas'],
          ['Vida útil', 'Dos semanas'],
          ['Riesgo', 'Alguien podría tomarlo por una herramienta de decisión'],
        ],
        o: [
          ['Un artefacto con datos ficticios, hipótesis visibles y una nota «ilustrativo, no para decidir», compartido con las tres personas', true, 'Es un prototipo de vida corta con datos inventados; la nota evita darle una autoridad que no tiene.'],
          ['Un panel en Power BI conectado al sistema de la mesa de inversión', false, 'Desproporcionado para una reunión y exigiría datos reales y permisos que no hacen falta.'],
          ['Un artefacto con las posiciones reales de la cartera para que sea más realista', false, 'Datos reales de clientes en una herramienta que se comparte con un enlace: riesgo innecesario.'],
        ],
        experto: 'Para ilustrar un mecanismo no necesito datos reales. Datos inventados, hipótesis visibles y una advertencia: es lo mínimo que hace honesto un prototipo.' },
      { tipo: 'escenario', p: 'Escenario 2 · RR. HH. y datos. El equipo de People Analytics quiere un artefacto donde cualquier directivo pegue un fragmento de una encuesta de clima y obtenga un resumen redactado por Claude.',
        datos: [
          ['Llama a Claude', 'Sí: cada resumen lo escribe Claude'],
          ['Datos', 'Comentarios libres de empleados (pueden identificar personas)'],
          ['Usuarios', '40 directivos; el uso cuenta en el plan de cada uno'],
          ['Equipo', 'Sin delegado de protección de datos implicado todavía'],
        ],
        o: [
          ['Publicarlo ya con enlace para que los directivos lo prueben', false, 'Los comentarios libres pueden identificar personas y nadie ha valorado el uso con protección de datos.'],
          ['Probarlo antes con comentarios ficticios, consultar al delegado de protección de datos y a TI cómo tratar esos textos, y compartirlo después solo dentro de la organización', true, 'Cada persona usa su cuenta y su plan, pero el contenido son datos sensibles: se decide el uso antes de ofrecerlo.'],
          ['No hacerlo nunca porque llama a Claude', false, 'Es viable con los controles adecuados; descartarlo pierde un caso valioso.'],
        ],
        experto: 'Que el artefacto llame a Claude no es el problema: lo es lo que le pasan. Prototipo con datos ficticios, validación con protección de datos y alcance interno.' },
      { tipo: 'escenario', p: 'Escenario 3 · Educación. Una profesora de formación quiere un cuestionario interactivo de 10 preguntas para su curso, con corrección automática y sin guardar nada de los alumnos.',
        datos: [
          ['Datos', 'Preguntas de elaboración propia; sin datos de alumnos'],
          ['Uso', 'En clase, 25 personas, con enlace'],
          ['Alumnos', 'Muchos sin cuenta de Claude'],
          ['Vida útil', 'Un trimestre'],
        ],
        o: [
          ['Un artefacto con enlace; comprobando antes que las personas externas sin cuenta de Claude pueden abrirlo y que no usa funciones que requieran Claude o aplicaciones conectadas', true, 'Un cuestionario sin llamadas a Claude funciona con enlace; lo que dependa de Claude o de conectores no funciona para quien llega desde fuera.'],
          ['Un artefacto que llame a Claude para corregir las respuestas abiertas, abierto a todo el alumnado', false, 'La parte que usa Claude no funciona para quien llega desde fuera, y obligaría a tener cuenta.'],
          ['Una aplicación a medida con base de datos de alumnos', false, 'Mucho más de lo que pide un cuestionario de un trimestre.'],
        ],
        experto: 'Elijo por quién lo abrirá y qué necesita: cuestionario autónomo sin cuenta; si hubiera corrección con Claude, cada alumno necesitaría la suya.' },
      { tipo: 'auditar', p: 'Auditoría · Un compañero va a compartir esta calculadora de costes con toda la empresa. Hay cuatro fallos.',
        lineas: [
          'Prompt original: «Haz una calculadora de coste de plantilla con las fórmulas de siempre».',
          'Los salarios medios por centro son reales, copiados de la última exportación del sistema de RR. HH.',
          'Alcance: «Cualquiera con el enlace», permiso de edición.',
          'No hay ningún aviso en pantalla sobre qué hipótesis usa ni si los datos son reales.',
          'Se probó con un caso de resultado conocido.',
        ],
        fallos: [
          [0, '«Las fórmulas de siempre» las inventa Claude; el recargo y el redondeo no serán los de la empresa.', 'Fórmula exacta y ejemplo numérico en el prompt.'],
          [1, 'Datos reales por centro en una herramienta que se comparte: puede revelar costes de centros pequeños y se queda guardada en el artefacto.', 'Datos ficticios o agregados aprobados; nunca una exportación directa.'],
          [2, 'Cualquiera con el enlace puede abrirla y editarla: pierdes el control y alguien puede cambiar el cálculo.', 'Solo tu organización, ver para todos y editar solo quien la mantiene.'],
          [3, 'Sin hipótesis a la vista, alguien tomará el resultado por una cifra oficial.', 'Mostrar «datos ficticios, recargo X %, piloto» dentro del artefacto.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este prompt para un artefacto que compare el coste de tres proveedores de formación.',
        original: 'Haz una web que compare proveedores de formación y diga cuál sale más barato.',
        modelo: 'Crea un artefacto: comparador de proveedores de formación para el equipo de formación (personas no técnicas).\nENTRADAS: tres proveedores FICTICIOS con precio por persona, coste fijo de inscripción y plazas mínimas; número de personas (1 a 200).\nCÁLCULO: coste total = coste fijo + precio por persona × personas; si personas < plazas mínimas, mostrar «no disponible».\nSALIDA: tabla con coste total de cada proveedor, el más barato resaltado y una línea de hipótesis («datos ficticios»).\nEJEMPLO PARA COMPROBAR: proveedor A, 60 euros por persona, 500 fijos, 40 personas → 2.900 euros.\nLÍMITES: sin guardar datos, sin servicios externos, texto en español y accesible. Comprueba el ejemplo antes de entregarlo.',
        mira: [
          'Dice para quién es y qué entra y sale.',
          'Da la fórmula exacta en lugar de «dime cuál sale más barato».',
          'Incluye un ejemplo con resultado conocido para comprobar.',
          'Marca los datos como ficticios y pone límites (sin guardar, sin servicios).',
        ] },
    ],
  },

  practica: [
    ['Tu primer artefacto', 'En Claude, pide la calculadora de coste de plantilla con el prompt de la plantilla principal (datos ficticios). Comprueba el ejemplo a mano antes de cambiar nada.', 15],
    ['Itera y prueba trampas', 'Pide dos cambios, uno cada vez (por ejemplo, un selector de jornada y un aviso de error). Después prueba tres trampas: cero personas, jornada del 50 % y recargo vacío.', 15],
    ['Alcance y revisión de seguridad', 'Abre el panel de compartir y revisa las opciones que tu plan permite. Escribe qué alcance elegirías, quién editaría y qué comprobarías antes (adjuntos del chat, almacenamiento, datos). No compartas todavía con nadie. (Opcional)', 20],
  ],
  entregable: {
    titulo: 'Un artefacto de prototipo con ficha de decisión',
    enunciado: 'Construye un artefacto para una necesidad real de tu trabajo (una calculadora, un comparador, un simulador o un documento compartido) usando solo datos ficticios. Compruébalo con un caso de resultado conocido y con dos trampas. Escribe una ficha de una página con tu decisión: por qué un artefacto y no Excel, Power BI o una aplicación, con quién lo compartirías y qué no incluirías nunca. Revisa la ficha con el prompt de abajo y marca tu nivel.',
    entrega: [
      'El prompt que usaste, completo, con la fórmula y el ejemplo para comprobar.',
      'El resultado de tus pruebas: el caso de respuesta conocida y las dos trampas.',
      'La ficha de decisión: herramienta elegida y por qué, alcance de uso compartido, permisos, qué datos no entran y cuándo pasarías a Power BI o a una aplicación.',
    ],
    rubrica: [
      ['Elección de herramienta', 'Todo es artefacto, o todo es Excel, sin criterio.', 'Justifica con vida útil, tipo de datos y necesidad de auditoría.', 'Y dice con qué señal lo reemplazaría por Power BI o una aplicación.'],
      ['Prompt', 'Vago, sin fórmula ni ejemplo.', 'Entradas, salidas, fórmula y ejemplo con resultado conocido.', 'Y límites, datos ficticios declarados y petición de comprobar el ejemplo.'],
      ['Pruebas', 'Solo mira que «se ve bien».', 'Un caso conocido comprobado a mano.', 'Y trampas que buscan fallos (cero, extremos, entradas vacías).'],
      ['Seguridad', 'Datos reales o alcance abierto sin pensarlo.', 'Datos ficticios y alcance acotado.', 'Y revisa adjuntos del chat, almacenamiento compartido y quién puede editar.'],
      ['Honestidad', 'Presenta el resultado como oficial.', 'Muestra hipótesis y que es un piloto.', 'Y explica qué haría falta para pasar a producción.'],
    ],
    revisar: 'Actúa como el responsable de una empresa que va a decidir si deja usar un artefacto de Claude a un equipo. Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<trabajo>\n[pega aquí el prompt, tus pruebas y tu ficha de decisión]\n</trabajo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué dato o permiso podría causar el mayor problema si el enlace llegase a quien no debe.\nNo reescribas mi trabajo: señala.',
  },

  errores: [
    ['Pedir «una calculadora» sin dar la fórmula.', 'Escribir la fórmula exacta y un ejemplo con resultado conocido.'],
    ['Compartir con «cualquiera con el enlace» por comodidad.', 'Alcance mínimo: personas concretas o tu organización.'],
    ['Pegar una exportación real para que quede más realista.', 'Datos ficticios o agregados aprobados.'],
    ['Usar un artefacto para algo que debería ser Power BI o una aplicación.', 'Artefacto para prototipar; producción en la herramienta gobernada.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt»
  clave: {
    frases: [
      { cuando: 'Pides un artefacto', frase: 'Esta es la fórmula exacta; comprueba este ejemplo antes de entregármelo.', evita: 'Que invente una fórmula razonable que no es la tuya.' },
      { cuando: 'Necesitas algo para enseñar mañana', frase: 'Hazlo como artefacto, con datos ficticios.', evita: 'Montar un proyecto grande para validar una idea.' },
      { cuando: 'Vas a compartirlo', frase: 'Solo con quienes lo necesitan, y con permiso de ver.', evita: 'Dejarlo abierto a cualquiera que tenga el enlace.' },
      { cuando: 'Alguien pide datos reales y actualización', frase: 'Esto ya es Power BI o una aplicación; el artefacto fue el prototipo.', evita: 'Convertir un prototipo en producto sin gobierno.' },
    ],
    ejemplos: [
      ['Haz una calculadora de costes con las fórmulas habituales.', 'Calculadora con esta fórmula exacta, datos ficticios, un ejemplo numérico para comprobar y límites claros.', 'la fórmula y la prueba las pones tú.'],
      ['Lo comparto con el enlace público para que lo vean todos.', 'Lo comparto con mi organización, con permiso de ver, tras revisar adjuntos y almacenamiento.', 'alcance mínimo y revisión antes de enviar.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un artefacto llama a Claude y lo usan 40 personas. ¿Contra qué plan cuenta el uso, según el Centro de ayuda?',
        o: [
          ['Contra el plan de cada persona que lo usa', true, 'Cada persona entra con su propia cuenta de Claude y el uso cuenta en su plan.'],
          ['Contra el plan de quien lo creó', false, 'Es justo lo que el Centro de ayuda dice que no ocurre.'],
          ['Contra una clave que pegas dentro del artefacto', false, 'No hacen falta claves, y pegar una sería un riesgo de seguridad.'],
        ] },
      { tipo: 'detectar', p: 'Una línea de esta ficha de compartir es un riesgo. ¿Cuál?',
        lineas: [
          'Datos: ficticios, declarados en pantalla.',
          'Alcance: cualquiera con el enlace.',
          'Permisos: ver para el equipo, editar para una persona.',
          'Se probó con un caso de respuesta conocida.',
        ],
        fallo: 1,
        porque: 'El enlace público lo abre cualquiera que lo reciba y el uso hacia fuera puede estar controlado por administración.',
        arreglo: 'Compartir con tu organización o con personas concretas.' },
    ],
  },
  chuleta: {
    titulo: 'Artefactos',
    puntos: [
      'Artefacto = resultado que vive aparte del chat: se edita, se comparte y empieza privado.',
      'Prompt con fórmula exacta y ejemplo para comprobar; datos ficticios; alcance mínimo al compartir.',
      'Prototipo en artefacto; datos reales, permisos por persona y años de vida piden Power BI o una aplicación.',
    ],
    plantilla: 'Prompt de un artefacto con fórmula y comprobación',
  },

  entrevista: [
    ['¿Cuándo usarías un artefacto de Claude y cuándo Power BI?',
      'Artefacto para prototipar y herramientas pequeñas de vida corta con datos ficticios o aprobados; Power BI cuando hay datos reales actualizados, permisos por persona y vida larga. Y el artefacto sirve para acordar el diseño antes de construir el cuadro de mandos.',
      'Criterio por vida útil, datos y gobierno, no por preferencia de herramienta.'],
    ['Un compañero comparte un artefacto con enlace público que usa datos reales. ¿Qué haces?',
      'Retirar el acceso, revisar qué datos y adjuntos se vieron y a quién, avisar a seguridad y al delegado de protección de datos si procede, y rehacerlo con datos ficticios y alcance interno. Después, acordar una regla de equipo.',
      'Respuesta ordenada ante un incidente y prevención posterior.'],
    ['Un artefacto llama a Claude. ¿Quién paga y cómo se autentica cada persona?',
      'Según el Centro de ayuda, cada persona entra con su cuenta de Claude y el uso cuenta contra los límites de su propio plan, no contra los de quien lo creó. Lo que la documentación no detalla es la facturación en planes de empresa por consumo: lo confirmaría con quien administra el plan.',
      'Precisión sobre lo confirmado y honestidad sobre lo que no se sabe.'],
    ['¿Qué medidas de seguridad pides antes de dejar que un equipo comparta artefactos?',
      'Ajustes de organización: uso compartido externo desactivado por defecto, plantillas activadas a propósito, conectores revisados; norma de datos ficticios para los prototipos; revisión de adjuntos del chat y almacenamiento compartido; y un responsable que mantenga cada artefacto.',
      'Capacidad de traducir riesgos en controles concretos.'],
  ],

  esencial: {
    resumen: [
      'Un artefacto es un resultado autónomo (documento, presentación, hoja, panel o pequeña aplicación) que vive aparte de la conversación y empieza privado.',
      'Se pide con un prompt que da fórmulas exactas, un ejemplo de comprobación, datos ficticios y límites; se itera de uno en uno.',
      'Compartir es una decisión: alcance mínimo, permiso de ver o editar, y revisión de adjuntos y almacenamiento compartido.',
      'Si el artefacto llama a Claude, cada persona usa su cuenta y el uso cuenta en su plan; para quien llega desde fuera esas partes no funcionan.',
      'Artefacto para prototipar; Power BI, Excel gobernado o aplicación cuando hay datos reales, permisos por persona o años de vida.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Necesitas enseñar una idea esta semana', 'Artefacto con datos ficticios.'],
      ['Necesitas cálculos pesados auditables por el equipo', 'Excel gobernado.'],
      ['Necesitas cifras reales actualizadas y permisos por persona', 'Power BI.'],
      ['Va a usarlo mucha gente durante años', 'Aplicación con equipo responsable.'],
      ['Vas a compartirlo', 'Alcance mínimo, solo ver, y revisa adjuntos y almacenamiento.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Prompt de un artefacto con fórmula y comprobación', uso: 'Para pedir una calculadora o simulador sin que Claude invente fórmulas.',
        texto: 'Crea un artefacto: [qué es] para [quién] (personas no técnicas).\nENTRADAS (con valores iniciales): [lista, con datos FICTICIOS].\nCÁLCULO (aplícalo exactamente así): [fórmula].\nSALIDA: [qué se muestra y cómo], con una línea visible de hipótesis («datos ficticios»).\nEJEMPLO PARA COMPROBAR: [entradas] → [resultado conocido].\nLÍMITES: no guardes datos, no llames a ningún servicio, no uses datos reales; texto en español, accesible.\nAntes de entregármelo, comprueba el ejemplo y dime si coincide.' },
      { tipo: 'Lista de comprobación', secundaria: true, nombre: 'Antes de compartir un artefacto', uso: 'Revisión de seguridad antes de enviar el enlace.',
        texto: '1. ¿Hay datos de personas o una exportación real? Si sí, no se comparte.\n2. ¿Se creó en una conversación con adjuntos? Compruébalos (en planes de equipo y empresa, quien abre accede a los adjuntos del chat).\n3. ¿Usa almacenamiento compartido? Avisa de qué se guarda y quién lo ve.\n4. Alcance: personas concretas o mi organización; nunca público por comodidad.\n5. Permisos: ver para todos; editar solo quien lo mantiene.\n6. ¿Se probó con un caso de resultado conocido y trampas?\n7. ¿Muestra que es un piloto y con qué hipótesis?' },
      { tipo: 'Ficha', secundaria: true, nombre: 'Ficha de decisión: ¿artefacto o algo más?', uso: 'Para justificar la herramienta ante tu responsable.',
        texto: 'Necesidad: [qué hace y para quién]\nVida útil: [semanas / meses / años]\nDatos: [ficticios / agregados / reales] → [aprobación necesaria]\nAuditoría y permisos por persona: [sí / no]\nDecisión: [artefacto / Excel / Power BI / aplicación] porque [razón]\nSeñal para cambiar de herramienta: [qué tendría que pasar]' },
    ],
  },
  repaso: [
    ['¿Qué es un artefacto y en qué se diferencia de una respuesta en el chat?', 'Un resultado autónomo que vive aparte de la conversación, se edita por versiones, se guarda en tu página Artefactos y se puede compartir; empieza privado.'],
    ['¿Qué debe llevar el prompt de una calculadora?', 'Entradas, salidas, fórmula exacta, datos ficticios, un ejemplo con resultado conocido para comprobar y límites.'],
    ['Si un artefacto llama a Claude, ¿quién paga y quién se autentica?', 'Cada persona entra con su propia cuenta de Claude y el uso cuenta en su propio plan; no hacen falta claves.'],
    ['¿Qué se comparte al publicar un artefacto en un plan de equipo o empresa?', 'El artefacto y, en los creados en un chat, también los adjuntos y archivos de ese chat; por eso se revisan antes.'],
    ['¿Cuándo dejas de usar un artefacto y pasas a Power BI o a una aplicación?', 'Cuando hay datos reales actualizados, permisos por persona, auditoría o años de vida.'],
  ],
  masAlla: [
    ['Artefactos antiguos', 'Según el Centro de ayuda, los artefactos de chat creados antes del 16 de septiembre de 2026 siguen funcionando y se pueden publicar, pero no se pueden crear nuevos de ese tipo. Al retirar la publicación de uno antiguo se borran los datos que guardaba.'],
    ['Conectores en artefactos', 'En planes de pago los artefactos pueden leer y escribir en aplicaciones conectadas; cada persona usa sus propias conexiones. En empresa, un propietario puede desactivarlo para toda la organización, pero no limitar a qué aplicaciones llegan.'],
    ['Lo que cambia rápido', 'Los tipos, los planes en los que están y los valores por defecto de Team y Enterprise han cambiado varias veces este año. Verifica en el Centro de ayuda la fecha de cada dato antes de prometer algo a tu equipo.'],
  ],
  glosario: [
    ['Artefacto (artifact)', 'Resultado autónomo creado por Claude que se abre junto a la conversación y se puede editar y compartir.'],
    ['Alcance de uso compartido', 'Quién puede abrir un artefacto y qué puede hacer: ver, comentar o editar.'],
    ['Almacenamiento compartido', 'Datos que un artefacto guarda y que ve todo el que lo usa.'],
    ['Prototipo desechable', 'Versión rápida que sirve para validar una idea antes de construirla bien.'],
  ],
  fuentes: [
    ['Claude Help Center · What are artifacts and how do I use them?', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them'],
    ['Claude Help Center · Share artifacts', 'https://support.claude.com/en/articles/9547008-share-artifacts'],
    ['Claude Help Center · Artifacts admin guide for Team and Enterprise plans', 'https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans'],
  ],
};
