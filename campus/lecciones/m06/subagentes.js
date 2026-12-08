// Tema 8.4 · Subagentes y sistemas de varios agentes — formato de tema v8 (docs/plan-estudios-v8.md; rehecho el 2026-12-08 sobre 06.5).
// Bloque 8 · Agentes y orquestación. Casos: due diligence de una empresa (mercados), informe de movilidad internacional (RR. HH.),
// auditoría de seguridad de una aplicación de reservas de formación (educación). Datos ficticios.
// Fuentes verificadas el 2026-12-08:
// - Claude Code · Subagents: contexto propio, instrucciones propias, herramientas y permisos; reciben sus instrucciones y datos básicos
//   del entorno, no las instrucciones de sistema de Claude Code; cuentan para los mismos límites de uso; archivos Markdown con
//   frontmatter YAML (obligatorios name y description; además tools, disallowedTools, model, permissionMode, maxTurns, skills,
//   mcpServers, hooks, memory, background, effort, isolation, color…); sin tools hereda todas las disponibles; prioridad: gestionados,
//   --agents, .claude/agents/ del proyecto, ~/.claude/agents/ del usuario y plugins; la description decide la delegación automática;
//   de serie: Explore y Plan (sin Edit ni Write) y general-purpose; los subagentes propios que lanza Claude arrancan en segundo plano;
//   para tareas laterales que inundarían la conversación con resultados que no volverás a consultar.
// - Claude Code · Agent teams: experimentales y desactivados por defecto; compañeros que se escriben entre sí y comparten una lista de
//   tareas; más tokens que los subagentes; empezar con 3 a 5; evitar que dos editen el mismo archivo.
// - OWASP Top 10:2025 (edición vigente, comprobada el 2026-12-08): A01 Control de acceso roto, A04 Fallos criptográficos,
//   A05 Inyección, A10 Mal manejo de condiciones excepcionales (códigos distintos de la edición 2021).
// - Anthropic · How we built our multi-agent research system (13-06-2025): ≈15× tokens de un chat; mal encaje con contexto compartido,
//   muchas dependencias y la mayoría de tareas de programación; encargos con objetivo, formato, herramientas y límites.
window.LECCIONES_V5['06-04'] = {
  id: '06-04', modulo: '06', orden: 5, formato: 7,
  titulo: 'Subagentes y sistemas de varios agentes',
  subtitulo: 'Especialistas con su propio contexto, sus herramientas y su modelo: cuándo compensan, cómo se configuran y cuánto cuestan',
  minutos: 46, minPractica: 50, dominios: ['D1', 'D2'],
  aprender: [
    ['Saber qué resuelve un subagente', 'Contexto aislado, instrucciones propias, herramientas restringidas y modelo propio; cuándo sí y, sobre todo, cuándo no.'],
    ['Configurarlo como un profesional', 'El archivo de .claude/agents/, sus campos, la descripción que decide la delegación y la prioridad entre niveles.'],
    ['Montar un equipo de especialistas', 'Investigación en paralelo, revisión independiente y auditoría de seguridad, con su coste frente a los equipos de agentes.'],
  ],

  apertura: {
    encargo: [
      'Un fondo de capital riesgo te contrata para preparar en dos días la <strong>due diligence preliminar</strong> de una empresa de software (datos ficticios): sus cuentas de tres años, sus contratos con clientes, las noticias y la regulación del sector, y su código, porque el fondo quiere saber si la aplicación es segura.',
      'Si lo haces todo en una conversación, a la mitad el contexto estará lleno de balances, contratos y archivos de código, y Claude empezará a mezclar cosas. Además, quien escribe las conclusiones no debería ser quien las revisa. Es el caso de libro para <strong>subagentes</strong>, y también una buena ocasión para ver dónde no compensan.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo repartes el trabajo de la due diligence?',
        o: [
          ['Todo en la conversación principal, por partes', false, 'El contexto se llena de material que no volverás a consultar y la calidad cae. Sesión 1.'],
          ['Tres subagentes en paralelo (finanzas, mercado y seguridad del código), cada uno con su contexto y sus herramientas, y la síntesis en la principal', true, 'Partes independientes con mucha salida: cada especialista lee aparte y devuelve un resumen. Sesiones 1 y 3.'],
          ['Un subagente para cada documento', false, 'Repartir de más multiplica el coste y pierde la visión de conjunto. Sesión 4.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué resuelven', minutos: 11,
      recuerda: { h: 'justo',
        p: 'Tu conversación lleva 30 contratos leídos y Claude empieza a confundirlos. Según 01.3, ¿qué principio estás rompiendo?',
        r: 'El del contexto justo: el conjunto más pequeño que consigue el resultado. Lo que sobra resta precisión; mejor una tarea por conversación o por contexto.' },
      titulo: 'Un especialista con su propio contexto',
      pregunta: '¿Qué es un subagente y qué problemas resuelve de verdad?',
      problema: 'Para la parte financiera hay que leer tres años de cuentas y 30 contratos. Solo necesitas de vuelta una tabla con ingresos recurrentes, concentración de clientes y cláusulas de riesgo.',
      idea: [
        'Un <strong>subagente</strong> es un agente especializado que trabaja en <strong>su propio contexto</strong>, con <strong>sus instrucciones</strong>, <strong>sus herramientas</strong> y <strong>su modelo</strong>. Lee, busca y trabaja aparte, y a tu conversación solo vuelve el resultado. Resuelve cuatro problemas: el <strong>ruido en el contexto</strong> (lo que lee no entra en tu conversación), la <strong>falta de paralelismo</strong> (varios trabajan a la vez), la <strong>restricción de herramientas</strong> (un revisor que solo puede leer) y la <strong>segunda opinión</strong> (quien revisa no es quien escribió).',
        'Úsalo para tareas con <strong>mucha salida</strong> que no vas a volver a consultar, <strong>trabajos independientes</strong> que pueden ir en paralelo, tareas que necesitan <strong>herramientas limitadas</strong> y <strong>revisiones independientes</strong>. No lo uses para tareas rápidas, cuando necesitas <strong>ida y vuelta</strong> contigo, cuando dos tendrían que <strong>editar el mismo archivo</strong> ni para pasos que <strong>dependen unos de otros</strong> en secuencia.',
      ],
      visual: { tipo: 'tabla', titulo: 'Subagente sí o no', ancho: 680, cab: ['Úsalo para…', 'No lo uses para…'], filas: [
        ['Leer mucho y devolver poco (contratos, logs, código)', 'Tareas rápidas: el arranque cuesta más que la tarea'],
        ['Trabajos independientes en paralelo', 'Pasos que dependen del anterior'],
        ['Herramientas limitadas (solo lectura)', 'Conversaciones de ida y vuelta contigo'],
        ['Revisión independiente o segunda opinión', 'Dos agentes editando el mismo archivo'],
      ] },
      porDentro: [
        'El subagente <strong>no ve tu conversación</strong>. Recibe sus propias instrucciones (el cuerpo de su archivo), unos datos básicos del entorno y el encargo que le pasa Claude; no las instrucciones de sistema de Claude Code. Todo lo que necesite saber (qué es «ingreso recurrente», qué periodo, qué formato) tiene que estar en su archivo o en el encargo.',
        'Claude Code trae subagentes de serie. <strong>Explore</strong> busca y lee sin poder editar ni escribir, para explorar un proyecto sin llenar tu contexto. <strong>Plan</strong> investiga en modo plan, también sin editar. <strong>general-purpose</strong> tiene todas las herramientas, para tareas de varios pasos que exploran y modifican.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Lee las cuentas y los 30 contratos y dime qué ves».',
         '«Usa un subagente para leer cuentas/ y contratos/ (solo lectura). Devuelve solo una tabla: ingresos recurrentes por año, los 5 mayores clientes con su % de ingresos y las cláusulas de cambio de control o de exclusividad, con el contrato y la página. Si un dato no aparece, FALTA».',
         'el ruido se queda en el subagente y a tu conversación vuelve una tabla comprobable.'],
      ] },
      dilo: {
        termino: 'Aislamiento de contexto', en: 'context isolation',
        define: 'Propiedad de un subagente de trabajar en una ventana de contexto separada, de modo que lo que lee y produce por el camino no entra en la conversación principal; solo vuelve su resultado.',
        equipo: 'El especialista lee los contratos aparte y nos devuelve solo la tabla: nuestra conversación no se llena de documentos.',
        tecnico: 'Subagentes con contexto propio para tareas laterales de alta salida, devolviendo un resumen estructurado al orquestador.',
        direccion: 'Repartimos el análisis entre especialistas que trabajan en paralelo y entregan conclusiones verificables.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Subagente o conversación principal?',
          cajas: ['Subagente', 'Conversación principal'],
          items: [
            ['Revisar 200 archivos de registro de errores y devolver los 5 patrones más frecuentes', 0, 'Mucha salida, resultado pequeño.'],
            ['Ajustar contigo, frase a frase, el resumen ejecutivo para el comité', 1, 'Ida y vuelta: necesita tu conversación.'],
            ['Revisar de forma independiente las cifras de un informe que ya ha escrito Claude', 0, 'Segunda opinión con contexto limpio y solo lectura.'],
            ['Cambiar el título de un gráfico', 1, 'Tarea rápida: delegarla cuesta más que hacerla.'],
          ] },
      ],
      llevate: 'Subagente para leer mucho y devolver poco, trabajar en paralelo, limitar herramientas o revisar con ojos limpios. No para tareas rápidas, ida y vuelta, el mismo archivo o pasos dependientes.',
    },
    {
      id: 's2', corto: 'Configurarlo', minutos: 12,
      recuerda: { h: 'permisos',
        p: 'Tu subagente lector solo tiene que leer contratos. Según 04.1, ¿qué herramientas le das?',
        r: 'Permiso mínimo: leer, sí; escribir, enviar o borrar, no, o solo con aprobación. Lo que no hace falta, bloqueado.' },
      titulo: 'Un archivo con nombre, descripción, herramientas y modelo',
      pregunta: '¿Cómo se define un subagente y qué campos importan?',
      problema: 'Cada trimestre preparas el informe de movilidad internacional a partir de unos 40 expedientes (carta de asignación, país, fechas, anexos). Quieres un especialista fijo para leerlos, no explicarle la tarea cada vez.',
      idea: [
        'Un subagente propio es un <strong>archivo Markdown</strong> con una cabecera en YAML y un cuerpo. La cabecera lleva dos campos obligatorios, <strong>name</strong> y <strong>description</strong>, y otros opcionales: <strong>tools</strong> (lista de herramientas permitidas; si lo omites, hereda todas), <strong>model</strong>, <strong>maxTurns</strong> (límite de turnos), <strong>permissionMode</strong>, <strong>skills</strong> que se cargan al empezar, <strong>memory</strong>, <strong>isolation</strong> (trabajar en una copia aparte del repositorio) y alguno más. El cuerpo son sus <strong>instrucciones de sistema</strong>.',
        'Dónde vive decide quién lo usa: en <strong>.claude/agents/</strong> del proyecto (se comparte con el equipo a través de git) o en <strong>~/.claude/agents/</strong> (todos tus proyectos). Si hay dos con el mismo nombre, manda el de mayor prioridad: los gestionados por la organización, después los pasados al arrancar, después los del proyecto, los del usuario y los de plugins. Y lo más importante: <strong>Claude decide cuándo delegar leyendo la description</strong>. Si no dice cuándo usarlo, no se usará, o se usará cuando no toca.',
      ],
      porDentro: [
        'Tres campos son decisiones de riesgo y coste. <strong>tools</strong>: sin él, el subagente hereda todas las herramientas, incluidas las de escribir; un revisor con capacidad de editar puede cambiar lo que revisa. <strong>model</strong>: elígelo a propósito; un lector de documentos con formatos distintos merece un modelo capaz, y una búsqueda simple puede ir con uno pequeño. <strong>maxTurns</strong>: el presupuesto del subagente, como el límite de vueltas del tema anterior.',
        'Los subagentes cuentan para los mismos límites de uso que la conversación principal: delegar no es gratis, solo reparte el contexto. También puedes pedirlo de forma explícita («usa el subagente lector-expedientes para…») cuando quieras decidir tú y no dejarlo a la descripción.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El lector de expedientes del informe de movilidad',
        situacion: 'Expedientes ficticios con la misma forma que los reales. El informe lo redacta la conversación principal; las cifras las revisa otro subagente.',
        decisiones: [
          ['¿Qué delego y qué no?', 'Leer 40 expedientes es ruidoso y solo necesito una tabla: subagente. Redactar el informe necesita lo hablado y el criterio del comité: conversación principal. Revisar las cifras, alguien que no las haya escrito: otro subagente.'],
          ['¿Qué herramientas?', 'Solo leer y buscar (Read, Grep, Glob). Si no puede escribir, no puede estropear nada.'],
          ['¿Qué modelo?', 'Uno capaz (sonnet): extraer fechas y países de formatos distintos es donde un error se arrastra a todo el informe.'],
          ['¿Qué devuelve?', 'Una tabla fija, siempre con las mismas columnas, comprobable contra la exportación del sistema de RR. HH.'],
        ],
        resultado: { nombre: '.claude/agents/lector-expedientes.md',
          texto: '---\nname: lector-expedientes\ndescription: Lee expedientes de asignaciones internacionales (cartas de asignación y anexos) y devuelve una tabla con sus datos clave. Úsalo cuando haya que extraer datos de varios expedientes de movilidad. No lo uses para redactar informes ni para calcular indicadores.\ntools: Read, Grep, Glob\nmodel: sonnet\nmaxTurns: 30\n---\nEres un analista de movilidad internacional. No escribes ni cambias archivos.\nPara cada expediente de la carpeta que te indiquen:\n1. Extrae: código de empleado, país de origen, país de destino, tipo (larga duración, corta duración, traslado), fecha de inicio y fecha de fin prevista.\n2. Si un dato no aparece en el documento, escribe FALTA. No lo deduzcas.\n3. Si dos documentos del mismo expediente se contradicen, marca CONFLICTO y cita ambos.\nDevuelve solo una tabla con esas columnas y una línea final: expedientes leídos, con FALTA y con CONFLICTO.\nNo incluyas datos del paquete retributivo: no hacen falta para este informe.' },
        clave: 'una sola tarea, una descripción que dice cuándo sí y cuándo no, solo las herramientas necesarias, un modelo elegido a propósito, un límite de turnos y una salida pequeña y comprobable.' },
      dilo: {
        termino: 'Revisión independiente', en: 'independent review',
        define: 'Verificación hecha por un agente o una persona distinta de quien produjo el trabajo, sin acceso a su razonamiento previo, para evitar el sesgo de confirmar lo propio.',
        equipo: 'Las cifras no las revisa quien las escribió: las revisa otro subagente que solo puede leer.',
        tecnico: 'Subagente revisor con tools de solo lectura y contexto limpio, que recalcula cada cifra contra la fuente.',
        direccion: 'Cada informe pasa una revisión independiente antes de llegar a dirección.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'La cabecera de un subagente revisor de cifras tiene tres fallos.',
          lineas: [
            'name: revisor',
            'description: Revisor.',
            '(sin campo tools)',
            'model: sonnet',
            '(sin maxTurns)',
            'Cuerpo: «Eres un revisor de cifras. Recalcula cada cifra contra datos/trabajo/ y marca CUADRA o NO CUADRA».',
          ],
          fallos: [
            [1, 'Una descripción de una palabra no dice cuándo usarlo: Claude no sabrá cuándo delegar.', '«Revisa que las cifras de un informe de RR. HH. cuadren con la exportación. Úsalo después de generar o cambiar un informe.»'],
            [2, 'Sin tools hereda todas las herramientas, incluidas las de escribir: podría cambiar lo que revisa.', 'tools: Read, Grep, Glob.'],
            [4, 'Sin límite de turnos, un informe largo puede consumir mucho más de lo previsto.', 'maxTurns con un valor acorde a la tarea (por ejemplo, 30).'],
          ] },
      ],
      llevate: 'Archivo en .claude/agents/: descripción que diga cuándo sí y cuándo no, tools mínimas (sin tools, las hereda todas), model elegido, maxTurns y salida comprobable.',
    },
    {
      id: 's3', corto: 'Un equipo', minutos: 12,
      titulo: 'Un equipo de especialistas: investigar en paralelo y auditar la seguridad',
      pregunta: '¿Cómo se coordina un equipo de subagentes en un encargo real?',
      problema: 'Para la due diligence necesitas tres análisis a la vez (finanzas, mercado y seguridad del código de la aplicación) y una síntesis para el comité de inversión del fondo.',
      idea: [
        'La conversación principal hace de <strong>orquestador</strong> (tema 06.3): reparte los encargos, cada subagente trabaja en paralelo con su contexto limpio y la principal junta los resultados. Cada encargo lleva lo que Anthropic aprendió que necesita una buena delegación: <strong>objetivo</strong>, <strong>formato de salida</strong>, <strong>qué herramientas y fuentes usar</strong> y <strong>límites</strong> claros, para que dos no hagan lo mismo.',
        'El especialista de seguridad es el que más valor añade y el que más cuidado exige. Un buen revisor de seguridad tiene <strong>solo lectura</strong>, una lista de qué revisar (autenticación y roles, inyección SQL, validación de entradas, secretos en el código, errores que filtran datos), un <strong>formato por hallazgo</strong> (archivo y línea, gravedad, categoría OWASP y arreglo concreto) y la orden de priorizar vulnerabilidades reales frente a cuestiones de estilo.',
      ],
      porDentro: [
        'Los subagentes propios que lanza Claude arrancan en segundo plano, así que los tres trabajan a la vez mientras la conversación principal espera sus resultados. El tiempo total es el del más lento, no la suma de los tres.',
        'La síntesis es el paso que más se descuida. La conversación principal debe cruzar los resultados: una vulnerabilidad en el módulo de facturación (seguridad) pesa más si ese módulo genera el 60 % de los ingresos (finanzas). Eso no lo ve ningún especialista por separado.',
      ],
      recorrido: {
        titulo: 'La due diligence en paralelo, con la auditoría de seguridad resuelta',
        situacion: 'Empresa ficticia de software de reservas para academias. El código está en un repositorio de prueba con fallos sembrados a propósito; las cuentas y los contratos son ficticios.',
        pasos: [
          ['Tú', 'El encargo a la conversación principal',
            'Vamos a preparar la due diligence preliminar de [empresa]. Usa tres subagentes en paralelo:\n\n1. analista-financiero (solo lectura sobre cuentas/ y contratos/):\n   OBJETIVO: ingresos recurrentes por año, concentración de clientes y cláusulas de riesgo.\n   SALIDA: una tabla por tema, cada dato con su documento y su página; FALTA si no aparece.\n   LÍMITES: no analices el código ni el mercado.\n\n2. analista-mercado (solo búsqueda web y lectura de mercado/):\n   OBJETIVO: tamaño del mercado, 3 competidores y regulación aplicable al software educativo.\n   SALIDA: máximo una página; separa hechos con fuente y fecha de opiniones.\n   LÍMITES: nada de las cuentas de la empresa.\n\n3. security-reviewer (solo lectura sobre app/):\n   OBJETIVO: vulnerabilidades reales de la aplicación.\n   SALIDA: un hallazgo por fila (archivo:línea, gravedad, categoría OWASP, arreglo).\n   LÍMITES: no modifiques nada; ignora el estilo.\n\nCuando vuelvan, cruza los resultados y prepara una página para el comité: hallazgos que afectan a la valoración, preguntas para la dirección de la empresa y lo que no se ha podido comprobar.',
            'Los tres encargos tienen la misma estructura (objetivo, salida y límites), y la síntesis pide cruzar los resultados, no pegarlos uno detrás de otro.'],
          ['Tú', 'El archivo del especialista de seguridad',
            '---\nname: security-reviewer\ndescription: Revisa la seguridad de aplicaciones web con datos de usuarios. Úsalo cuando haya que auditar código antes de una inversión, una entrega o un paso a producción. No corrige: informa.\ntools: Read, Grep, Glob\nmodel: sonnet\nmaxTurns: 40\n---\nEres un auditor de seguridad de aplicaciones. No escribes ni cambias archivos.\nRevisa, en este orden:\n1. Autenticación y control de acceso por roles (alumno, profesor, administrador).\n2. Inyección SQL y validación de entradas.\n3. Secretos en el código o en archivos de configuración.\n4. Errores que devuelven al usuario datos internos o personales.\n5. Límites de peticiones y CORS.\nPara cada hallazgo devuelve una fila: archivo:línea | gravedad (Crítica, Alta, Media, Baja) | categoría del OWASP Top 10:2025 | qué permite a un atacante | arreglo concreto.\nPrioriza vulnerabilidades explotables frente a estilo. Si no puedes confirmar algo, márcalo «a verificar» y di por qué.\nAl final: total por gravedad y las tres correcciones más urgentes.',
            'Solo lectura, una lista ordenada de qué revisar, un formato por hallazgo y la orden de no perder el tiempo en estilo. Es el nivel de un encargo profesional.'],
          ['Claude', 'Lo que devuelve el especialista de seguridad (extracto)',
            'app/rutas/reservas.js:42 | Crítica | A01:2025 Control de acceso roto | Un alumno puede ver las reservas de cualquier otro cambiando el id en la URL | Comprobar que la reserva pertenece al usuario de la sesión\napp/config.js:7 | Alta | A04:2025 Fallos criptográficos | La clave de firma de sesiones está escrita en el código | Moverla a una variable de entorno y rotarla\napp/rutas/cursos.js:88 | Alta | A05:2025 Inyección | La búsqueda construye la consulta SQL concatenando el texto del usuario | Consultas con parámetros\napp/errores.js:15 | Media | A10:2025 Mal manejo de condiciones excepcionales | Los errores devuelven el mensaje SQL completo | Mensaje genérico y detalle solo en el registro\nTotal: 1 crítica, 2 altas, 1 media.',
            'Cada fila dice qué permite a un atacante: eso es lo que entiende un comité de inversión, no el nombre técnico.'],
          ['Claude', 'La síntesis de la conversación principal (extracto)',
            'Para el comité:\n1. El 58 % de los ingresos viene de 3 clientes, y uno tiene cláusula de cambio de control (contrato C-07, p. 12): la operación podría permitirle rescindir.\n2. La aplicación tiene una vulnerabilidad crítica de acceso a datos de alumnos (menores en parte de los clientes): riesgo regulatorio y reputacional; corrección estimada en días, no meses.\n3. Mercado: crecimiento con fuente y fecha; regulación de datos de menores aplicable.\nPreguntas para la dirección de la empresa: plan de corrección de seguridad, renegociación del contrato C-07.\nNo comprobado: si las vulnerabilidades se han explotado (no hay registros en el repositorio).',
            'El cruce que ningún especialista podía hacer solo: la vulnerabilidad pesa más porque afecta a datos de menores de los clientes que más facturan.'],
          ['Persona', 'Revisión del socio del fondo',
            'Confirma dos hallazgos de seguridad con el equipo técnico de la empresa y pide el contrato C-07 completo antes del comité.',
            null],
        ],
        clave: 'tres especialistas con encargos de la misma forma, el de seguridad con solo lectura y un formato por hallazgo, y una síntesis que cruza los resultados. La decisión de inversión la toma una persona.',
      },
      dilo: {
        termino: 'Encargo de delegación', en: 'delegation brief',
        define: 'Instrucción que recibe un subagente o trabajador con su objetivo, la entrada que le toca, el formato de salida, las herramientas o fuentes permitidas y los límites de lo que no es suyo.',
        equipo: 'Cada especialista recibe lo mismo: qué tiene que conseguir, qué devuelve y qué no es cosa suya.',
        tecnico: 'Delegation briefs estructurados (objective, output schema, tools/sources, boundaries) para evitar solapes y facilitar la síntesis.',
        direccion: 'Cada parte del análisis tiene un responsable, un entregable y unos límites claros.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el trabajo de un equipo de subagentes.',
          pasos: [
            ['Decidir qué partes son independientes', 'solo eso se reparte.'],
            ['Escribir un encargo por especialista', 'objetivo, salida, herramientas y límites.'],
            ['Lanzarlos en paralelo', 'cada uno con su contexto limpio.'],
            ['Cruzar los resultados en la conversación principal', 'lo que ninguno ve por separado.'],
            ['Revisión de una persona', 'antes de decidir.'],
          ] },
      ],
      llevate: 'La principal orquesta: encargos con objetivo, salida, herramientas y límites; especialistas en paralelo; y una síntesis que cruza resultados.',
    },
    {
      id: 's4', corto: 'Coste y alternativas', minutos: 11,
      titulo: 'Cuándo no compensan y qué alternativas hay',
      pregunta: '¿Subagente, skill, conversación principal o equipo de agentes?',
      problema: 'Animado por la due diligence, alguien del fondo propone «un subagente para cada documento» y montar también un «equipo de agentes» que discutan entre ellos la valoración.',
      idea: [
        'Cada subagente es un contexto nuevo que hay que llenar: sus instrucciones, el encargo y todo lo que lee. Los sistemas de varios agentes consumen del orden de <strong>15 veces los tokens de un chat</strong>, y los subagentes cuentan para tus mismos límites de uso. Funcionan mal cuando todos necesitan el mismo contexto o hay muchas dependencias. Un subagente por documento multiplica el arranque y pierde la visión de conjunto.',
        'Hay alternativas. Una <strong>skill</strong> carga instrucciones reutilizables en la conversación principal: sirve cuando quieres un método, no un contexto aparte. Los <strong>equipos de agentes</strong> de Claude Code son varias instancias que se escriben entre sí y comparten una lista de tareas. Son <strong>experimentales y vienen desactivados</strong>, consumen más tokens que los subagentes y se recomiendan para trabajos que necesitan debate, empezando con 3 a 5 compañeros. Y para un sistema en producción, el reparto lo programas tú con la API o el Agent SDK.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué usar', ancho: 700, cab: ['Necesitas…', 'Usa', 'Porque'], filas: [
        ['Un método reutilizable en tu conversación', 'Skill', 'Carga instrucciones, no abre otro contexto'],
        ['Leer mucho aparte o revisar con ojos limpios', 'Subagente', 'Contexto propio y solo vuelve el resultado'],
        ['Que varios especialistas debatan y se coordinen entre ellos', 'Equipo de agentes (experimental)', 'Se escriben entre sí; más tokens'],
        ['Un sistema que corre solo en producción', 'API o Agent SDK', 'El reparto y los límites, en tu código'],
      ] },
      porDentro: [
        'La regla de esfuerzo del tema 06.3 vale aquí: una tarea simple, ningún subagente o uno; una comparación, de 2 a 4; más, solo para lo muy complejo. Cada subagente que añades debería resolver uno de los cuatro problemas (ruido, paralelismo, herramientas o segunda opinión). Si no resuelve ninguno, sobra.',
        'Hay un riesgo propio en los equipos: dos agentes editando el mismo archivo se pisan. La documentación lo desaconseja, y es la misma razón por la que un subagente no debe compartir archivo con otro.',
      ],
      dilo: {
        termino: 'Equipo de agentes', en: 'agent team',
        define: 'Varias instancias de Claude Code coordinadas por una principal, cada una con su contexto, que se comunican entre sí y comparten una lista de tareas. Función experimental y desactivada por defecto.',
        equipo: 'Los subagentes devuelven su resultado y ya; en un equipo, los agentes hablan entre ellos, y eso cuesta más.',
        tecnico: 'Agent teams con mensajería entre compañeros y lista de tareas compartida, frente a subagentes que solo reportan al llamante; mayor coste de tokens y estado experimental.',
        direccion: 'Usamos la forma de colaboración más barata que resuelve el trabajo; los equipos de agentes, solo cuando haga falta debate.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Un controller quiere preparar el cierre mensual con subagentes.',
          datos: [
            ['Pasos', 'Conciliar bancos, provisionar, calcular amortizaciones y redactar la memoria'],
            ['Dependencias', 'Las provisiones dependen de la conciliación; la memoria, de todo'],
            ['Archivo', 'Todo acaba en el mismo libro de Excel'],
            ['Frecuencia', 'Mensual'],
          ],
          o: [
            ['Cuatro subagentes en paralelo, uno por paso', false, 'Pasos dependientes y un mismo archivo: lo peor para subagentes.'],
            ['Un flujo secuencial en la conversación principal o en código, con un subagente revisor independiente al final', true, 'La secuencia manda; el subagente aporta donde resuelve un problema real: la segunda opinión.'],
            ['Un equipo de agentes que discuta el cierre', false, 'Experimental, más caro y sin necesidad de debate.'],
          ],
          experto: 'Antes de repartir miro dependencias y archivos compartidos. Aquí hay las dos cosas, así que el único subagente que compensa es el revisor, que trabaja al final y solo lee.' },
      ],
      llevate: 'Cada subagente, por un problema concreto: ruido, paralelismo, herramientas o segunda opinión. Skill para un método, equipo de agentes solo si hace falta debate, y API o SDK para producción.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de un equipo de subagentes y una descripción que mejorar. Todo se puede hacer leyendo.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. Revisar 600 comentarios abiertos de la encuesta de clima y proponer acciones por área.',
        datos: [
          ['Volumen', '600 comentarios, 8 áreas'],
          ['Salida', 'Temas por área con su número de comentarios y 3 acciones'],
          ['Privacidad', 'Ningún grupo de menos de 5 personas'],
          ['Revisión', 'La directora de RR. HH. valida las acciones'],
        ],
        o: [
          ['Un subagente por comentario', false, '600 arranques para tareas de segundos: coste sin sentido.'],
          ['Un subagente por área (8 en paralelo) que clasifica en una lista cerrada de temas; puerta de privacidad en código; síntesis y acciones en la principal', true, 'Partes independientes con mucha salida, contexto limpio por área y lo exacto (grupos de 5) en código.'],
          ['Todo en la conversación principal', false, '600 comentarios llenan el contexto y mezclan áreas.'],
        ],
        experto: 'El grano del reparto es la decisión clave: por área (8), no por comentario (600). Cada subagente resuelve el problema del ruido; la privacidad la impone el código.' },
      { tipo: 'escenario', p: 'Escenario 2 · Educación. Revisar 12 módulos de un curso online: errores, accesibilidad y coherencia entre módulos.',
        datos: [
          ['Errores y accesibilidad', 'Se revisan módulo a módulo'],
          ['Coherencia', 'Necesita ver todos los módulos juntos'],
          ['Formato', 'Un informe con fallos por módulo y por curso'],
          ['Autor', 'El equipo docente decide qué cambiar'],
        ],
        o: [
          ['12 subagentes para todo', false, 'La coherencia entre módulos no la ve nadie si cada uno solo ve el suyo.'],
          ['12 subagentes para errores y accesibilidad (independientes) y la coherencia en la principal con las 12 fichas', true, 'Se reparte lo independiente; lo que necesita contexto compartido se queda junto.'],
          ['Un equipo de agentes que debata la coherencia', false, 'Experimental y caro para algo que resuelve la síntesis.'],
        ],
        experto: 'Divido la tarea por su naturaleza: lo que es por módulo se reparte y lo que es transversal se queda en un solo contexto.' },
      { tipo: 'escenario', p: 'Escenario 3 · Mercados. Un analista quiere un subagente que, además de investigar empresas, actualice la hoja de la cartera con los precios.',
        datos: [
          ['Investigar', 'Leer noticias y resultados'],
          ['Actualizar', 'Escribir en la hoja que usan los socios'],
          ['Riesgo', 'Un error en la hoja lo ven todos'],
          ['Propuesta', 'tools sin restricciones para que «pueda hacer todo»'],
        ],
        o: [
          ['Aceptar la propuesta: más capacidades, más útil', false, 'Mezcla investigar con escribir en algo compartido y le da herramientas de sobra.'],
          ['Dos piezas: un investigador de solo lectura y la actualización de precios como paso en código con una comprobación', true, 'Cada pieza con sus herramientas mínimas; lo que escribe en algo compartido, con control.'],
          ['Un subagente que escriba en una copia y avise', false, 'Mejor que la propuesta, pero sigue mezclando dos trabajos de riesgo distinto.'],
        ],
        experto: 'Una tarea por subagente y herramientas mínimas. Leer y escribir en algo compartido son riesgos distintos y van en piezas distintas.' },
      { tipo: 'auditar', p: 'Auditoría · El diseño de un equipo de subagentes para preparar el presupuesto anual. Hay cuatro fallos.',
        lineas: [
          'presupuesto-ventas: lee el histórico de ventas y propone el presupuesto de ingresos.',
          'presupuesto-personal: lee la plantilla y propone el coste de personal; tools: todas.',
          'presupuesto-gastos: lee el histórico de gastos y propone el presupuesto de gastos.',
          'Los tres escriben su parte directamente en presupuesto.xlsx, a la vez.',
          'El margen, que depende de ventas y gastos, lo calcula presupuesto-gastos.',
          'Nadie revisa el resultado: los subagentes ya son especialistas.',
        ],
        fallos: [
          [1, 'Sin restricción de herramientas para un subagente que solo lee y propone.', 'tools: Read, Grep, Glob; devuelve su propuesta, no escribe.'],
          [3, 'Tres agentes escribiendo el mismo archivo a la vez se pisan.', 'Cada uno devuelve su tabla; la principal la consolida en el archivo.'],
          [4, 'El margen depende de dos partes: calcularlo en un subagente rompe la dependencia.', 'El margen, en la conversación principal y en código, con las dos partes.'],
          [5, 'Sin revisión independiente, nadie detecta incoherencias entre partes.', 'Un subagente revisor de solo lectura y una persona antes de enviar.'],
        ] },
      { tipo: 'mejorar', p: 'Reescribe la cabecera de este subagente.',
        original: 'name: ayudante\ndescription: Ayuda con cosas de datos.',
        modelo: 'name: perfilador-datos\ndescription: Perfila un archivo de datos (CSV o Excel) antes de cualquier análisis: filas, columnas, vacíos, duplicados y valores fuera de rango. Úsalo siempre antes de calcular indicadores sobre una exportación nueva. No calcula indicadores ni corrige datos: informa.\ntools: Read, Grep, Glob, Bash\nmodel: haiku\nmaxTurns: 15',
        mira: [
          'Nombre que dice qué hace.',
          'Cuándo usarlo y cuándo no.',
          'Herramientas mínimas para su tarea.',
          'Modelo y límite de turnos elegidos a propósito.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tus tareas (sin gastar tokens)', 'De diez tareas de tu trabajo o de un proyecto personal, marca cuáles irían a un subagente y por cuál de los cuatro problemas.', 10],
    ['Escribe dos subagentes', 'Un lector de solo lectura y un revisor independiente para un proceso tuyo, con la plantilla.', 25],
    ['Opcional: pruébalos', 'En Claude Code, crea los dos en .claude/agents/ de un proyecto de prueba con datos ficticios y comprueba que la descripción hace que se usen cuando toca.', 30],
  ],
  entregable: {
    titulo: 'El equipo de subagentes de un encargo',
    enunciado: 'Elige un encargo de cualquiera de tus ámbitos (una due diligence, un cierre, un informe de RR. HH., la revisión de un curso o un proyecto personal) y diseña su equipo: qué se reparte y qué no, los archivos completos de cada subagente, el encargo que recibe cada uno y cómo se cruzan los resultados. Justifica cada subagente con el problema que resuelve.',
    entrega: [
      'Qué partes se reparten y cuáles se quedan en la conversación principal, con su motivo.',
      'El archivo completo de cada subagente (cabecera y cuerpo).',
      'El encargo de cada uno y cómo se hace la síntesis.',
      'Una estimación del coste frente a hacerlo sin subagentes.',
    ],
    rubrica: [
      ['Qué se reparte', 'Todo, o por documento.', 'Solo lo independiente y con mucha salida.', 'Y cada subagente justificado por uno de los cuatro problemas.'],
      ['Configuración', 'Descripciones vagas, sin tools.', 'Descripción con cuándo sí y cuándo no, tools mínimas y model elegido.', 'Y maxTurns y una salida comprobable con formato fijo.'],
      ['Delegación y síntesis', 'Encargos vagos; resultados pegados.', 'Objetivo, salida, herramientas y límites; síntesis en la principal.', 'Y la síntesis cruza resultados que ningún especialista ve solo.'],
      ['Riesgo y coste', 'Sin revisión ni estimación.', 'Revisión independiente y una persona al final.', 'Y estimación del coste frente a la alternativa sin subagentes.'],
    ],
    revisar: 'Actúa como arquitecto principal que revisa el diseño de un equipo de subagentes de Claude Code antes de usarlo con un cliente. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<diseno>\n[pega aquí el encargo, el reparto, los archivos de los subagentes, los encargos y la síntesis]\n</diseno>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿qué subagente quitarías? ¿Qué riesgo de herramientas o de archivos compartidos ves?\nNo rediseñes el equipo: señala.',
  },

  errores: [
    ['Un subagente para cada cosa.', 'Cada subagente, por un problema: ruido, paralelismo, herramientas o segunda opinión.'],
    ['Descripción vaga.', 'Qué hace, cuándo usarlo y cuándo no: es lo que decide la delegación.'],
    ['Sin campo tools en un revisor.', 'Sin tools hereda todas: solo lectura explícita.'],
    ['Repartir pasos dependientes o el mismo archivo.', 'Secuencia en la principal o en código; cada subagente devuelve, la principal consolida.'],
  ],
  clave: {
    frases: [
      { cuando: 'Escribes la descripción de un subagente', frase: 'Úsalo cuando [situación]. No lo uses para [lo que no es suyo].', evita: '«Ayuda con datos».' },
      { cuando: 'El subagente solo revisa o lee', frase: 'tools: Read, Grep, Glob.', evita: 'Omitir tools: las hereda todas.' },
      { cuando: 'Delegas un trabajo', frase: 'OBJETIVO, SALIDA, HERRAMIENTAS y LÍMITES en cada encargo.', evita: '«Investiga lo que veas útil».' },
      { cuando: 'Vuelven los resultados', frase: 'Cruza los resultados: qué cambia al verlos juntos.', evita: 'Pegar un informe detrás de otro.' },
    ],
    ejemplos: [
      ['name: revisor · description: Revisor. · (sin tools)', 'name: revisor-cifras · description: Revisa que las cifras cuadren con la exportación; úsalo tras generar un informe · tools: Read, Grep, Glob · maxTurns: 30', 'cuándo usarlo, solo lectura y límite.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Necesitas ajustar contigo el tono de un correo a un cliente. ¿Subagente?',
        o: [['Sí, uno de redacción', false, 'Es ida y vuelta contigo: la conversación principal.'], ['No: conversación principal', true, 'Los subagentes no sirven para conversar contigo.'], ['Un equipo de agentes', false, 'Mucho coste para nada.']] },
      { tipo: 'detectar', p: '¿Qué línea del equipo dará problemas?',
        lineas: ['Lector de contratos: solo lectura.', 'Lector de cuentas: solo lectura.', 'Los dos escriben su resultado en informe.docx a la vez.', 'La principal cruza los resultados.'],
        fallo: 2, porque: 'Dos agentes escribiendo el mismo archivo se pisan.', arreglo: 'Cada uno devuelve su resultado; la principal escribe el informe.' },
    ],
  },
  chuleta: {
    titulo: 'Subagentes y sistemas de varios agentes',
    puntos: [
      'Subagente = contexto propio, instrucciones, herramientas y modelo. Para ruido, paralelismo, herramientas limitadas o segunda opinión.',
      'No para: tareas rápidas, ida y vuelta, el mismo archivo o pasos dependientes.',
      'Archivo en .claude/agents/: description con cuándo sí y no, tools mínimas, model, maxTurns. ≈15× tokens en multiagente.',
    ],
    plantilla: 'Subagente revisor de seguridad (.claude/agents/security-reviewer.md)',
  },
  entrevista: [
    ['¿Qué es un subagente y cuándo lo usarías?',
     'Un agente especializado que trabaja en su propio contexto, con sus instrucciones, herramientas y modelo, y que devuelve solo su resultado. Lo uso para cuatro cosas: leer mucho y devolver poco (para no llenar el contexto principal), trabajar en paralelo partes independientes, limitar herramientas (un revisor de solo lectura) y obtener una revisión independiente. No lo uso para tareas rápidas, conversaciones de ida y vuelta, pasos que dependen unos de otros ni para que dos agentes editen el mismo archivo.',
     'Que conozcas los beneficios y, sobre todo, los límites.'],
    ['¿Cómo configurarías un subagente de revisión de seguridad?',
     'Archivo en .claude/agents/ del proyecto para compartirlo con el equipo. Descripción que diga cuándo usarlo (antes de una entrega o un paso a producción) y que no corrige. tools de solo lectura, modelo capaz y maxTurns. En el cuerpo, una lista ordenada de qué revisar (control de acceso, inyección, secretos, errores que filtran datos), un formato por hallazgo con archivo y línea, gravedad, categoría OWASP y arreglo, y la orden de priorizar lo explotable frente al estilo.',
     'Nivel profesional en el encargo: herramientas mínimas, formato accionable y criterio de seguridad.'],
    ['¿Qué riesgos tiene un sistema con varios agentes y cómo los controlas?',
     'Coste (del orden de 15 veces los tokens de un chat), trabajo duplicado por encargos vagos, pérdida de contexto compartido cuando las partes dependen entre sí, agentes que se pisan en el mismo archivo y una síntesis que solo pega resultados. Lo controlo repartiendo solo lo independiente, con encargos estructurados (objetivo, salida, herramientas y límites), herramientas mínimas, límites de turnos, un único responsable de escribir y una síntesis que cruza los resultados, más una revisión humana.',
     'Experiencia con los fallos reales de los sistemas multiagente.'],
    ['¿En qué se diferencian los subagentes de los equipos de agentes de Claude Code?',
     'Los subagentes trabajan para quien los llama y solo le devuelven su resultado. En un equipo de agentes, varias instancias se escriben entre sí y comparten una lista de tareas, lo que sirve para trabajos que necesitan debate. Los equipos son experimentales, vienen desactivados y consumen más tokens, así que por defecto uso subagentes y solo pruebo un equipo si la coordinación entre especialistas aporta algo que la síntesis no puede.',
     'Que estés al día de las capacidades de la herramienta y que elijas por coste y necesidad.'],
  ],
  esencial: {
    resumen: [
      'Subagente: contexto propio, instrucciones, herramientas y modelo; a tu conversación solo vuelve el resultado.',
      'Cuatro usos: leer mucho y devolver poco, paralelo, herramientas limitadas y segunda opinión. No para lo rápido, la ida y vuelta, el mismo archivo o pasos dependientes.',
      'Archivo en .claude/agents/ (proyecto) o ~/.claude/agents/ (usuario): la description decide la delegación; tools mínimas (sin tools las hereda todas); model y maxTurns.',
      'Equipo de especialistas: encargos con objetivo, salida, herramientas y límites; síntesis que cruza resultados; revisión humana.',
      'Coste del orden de 15 veces un chat; skill para un método; equipos de agentes (experimentales) solo si hace falta debate.',
    ],
    tabla: { titulo: 'Subagente o no', cab: ['Si…', 'Elige', 'Ojo con'], filas: [
      ['La tarea lee mucho y devuelve poco', 'Subagente de solo lectura', 'Salida con formato fijo y comprobable'],
      ['Hay partes independientes', 'Subagentes en paralelo', 'Reparto por grano adecuado, no por documento'],
      ['Hay que revisar lo que ya se ha hecho', 'Subagente revisor independiente', 'Que no pueda escribir'],
      ['Los pasos dependen unos de otros', 'Conversación principal o código', 'Repartir rompe la dependencia'],
      ['Necesitas un método que se repite', 'Skill', 'Abrir otro contexto sin necesidad'],
      ['Los especialistas deben debatir entre sí', 'Equipo de agentes (experimental)', 'Más tokens y limitaciones'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Subagente revisor de seguridad (.claude/agents/security-reviewer.md)', uso: 'Auditoría de seguridad de una aplicación antes de una entrega, un paso a producción o una inversión.',
        texto: '---\nname: security-reviewer\ndescription: Revisa la seguridad de aplicaciones web con datos de usuarios. Úsalo cuando haya que auditar código antes de una entrega, un paso a producción o una due diligence. No corrige: informa.\ntools: Read, Grep, Glob\nmodel: sonnet\nmaxTurns: 40\n---\nEres un auditor de seguridad de aplicaciones. No escribes ni cambias archivos.\nRevisa, en este orden:\n1. Autenticación y control de acceso por roles ([roles de la aplicación]).\n2. Inyección (SQL, comandos) y validación de entradas.\n3. Secretos en el código o en archivos de configuración.\n4. Errores que devuelven al usuario datos internos o personales.\n5. Límites de peticiones, CORS y cabeceras de seguridad.\nPara cada hallazgo, una fila: archivo:línea | gravedad (Crítica, Alta, Media, Baja) | categoría del OWASP Top 10:2025 | qué permite a un atacante | arreglo concreto.\nPrioriza lo explotable frente al estilo. Si no puedes confirmar algo, márcalo «a verificar» y explica por qué.\nAl final: total por gravedad y las tres correcciones más urgentes.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Subagente revisor de cifras (.claude/agents/revisor-cifras.md)', uso: 'Revisión independiente de informes de RR. HH.',
        texto: '---\nname: revisor-cifras\ndescription: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación del sistema de RR. HH. Úsalo después de generar o cambiar un informe. No corrige el informe: informa.\ntools: Read, Grep, Glob\nmodel: sonnet\nmaxTurns: 30\n---\nEres un revisor de cifras de People Analytics. No escribes ni cambias archivos.\nPara cada cifra del informe:\n1. Localiza su origen en datos/trabajo/.\n2. Recalcula con la definición de CLAUDE.md (p. ej. rotación = bajas voluntarias / plantilla media).\n3. Marca CUADRA o NO CUADRA, con el cálculo.\nDevuelve solo una tabla: cifra, valor del informe, valor recalculado, estado y causa probable.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Investigación en paralelo con subagentes', uso: 'Para repartir un encargo grande entre especialistas y cruzar los resultados.',
        texto: 'Vamos a [encargo]. Usa [n] subagentes en paralelo:\n\n1. [nombre] (herramientas: [solo lectura sobre carpeta]):\n   OBJETIVO: [qué debe resolver].\n   SALIDA: [formato fijo; FALTA si no aparece].\n   LÍMITES: [qué no es suyo].\n\n2. [nombre] (…):\n   OBJETIVO: …  SALIDA: …  LÍMITES: …\n\nCuando vuelvan, cruza los resultados: qué cambia al verlos juntos, qué contradicciones hay y qué no se ha podido comprobar. Entrega [documento] para [quién] en [formato]. No escribas en ningún archivo hasta que te dé el visto bueno.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Delegar en un subagente', uso: 'Cuando quieres elegir tú el especialista.',
        texto: 'Usa el subagente [nombre] para [tarea].\nDale este contexto: [archivos, definiciones, periodo].\nQuiero de vuelta solo: [formato del resumen].' },
    ],
  },
  repaso: [
    ['¿Ve el subagente tu conversación?', 'No: recibe sus instrucciones, unos datos básicos del entorno y el encargo que le pasa Claude.'],
    ['¿Qué cuatro problemas resuelve un subagente?', 'El ruido en el contexto, la falta de paralelismo, la restricción de herramientas y la segunda opinión.'],
    ['¿Qué pasa si un subagente no tiene campo tools?', 'Hereda todas las herramientas disponibles, incluidas las de escribir.'],
    ['¿Qué decide que Claude delegue en un subagente?', 'Su description: debe decir cuándo usarlo y cuándo no.'],
    ['¿Cuándo no se deben usar subagentes?', 'Tareas rápidas, ida y vuelta contigo, pasos dependientes o varios agentes editando el mismo archivo.'],
  ],
  masAlla: [
    ['Más campos', 'Un subagente puede precargar skills, añadir servidores MCP, tener hooks propios, memoria persistente (de usuario, de proyecto o local) o trabajar en una copia aparte del repositorio (isolation: worktree, lección 06.A1). Consulta la documentación antes de usarlos: es una función que cambia a menudo.'],
    ['Subagentes de serie que puedes sustituir', 'Si creas uno llamado Explore en tu proyecto, sustituye al de serie. Útil para adaptar cómo explora un repositorio grande, pero con cuidado: el de serie está bien ajustado.'],
    ['Fuera de Claude Code', 'El Agent SDK permite definir subagentes en tu propia aplicación con la misma lógica; en un sistema propio con la API, el reparto lo programas tú (lección 06.3).'],
  ],
  glosario: [
    ['Subagente', 'Agente especializado con contexto, instrucciones, herramientas y modelo propios que devuelve solo su resultado.'],
    ['Aislamiento de contexto', 'Trabajo en una ventana de contexto separada de la conversación principal.'],
    ['Revisión independiente', 'Verificación hecha por quien no produjo el trabajo.'],
    ['Encargo de delegación', 'Objetivo, entrada, salida, herramientas y límites que recibe un subagente.'],
    ['Equipo de agentes', 'Varias instancias de Claude Code que se comunican entre sí; experimental.'],
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Claude Code · Agent teams', 'https://code.claude.com/docs/en/agent-teams'],
    ['Anthropic · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system'],
    ['OWASP Top 10:2025', 'https://top10.owasp.org/2025'],
  ],
};
