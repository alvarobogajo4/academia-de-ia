// Tema 03.1 · El mapa de Claude: chat, proyecto, agente o sistema — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-09 a partir de «Dónde va cada cosa»).
// Encargo que recorre el tema: unas instrucciones de perfil de 60 líneas que mezclan todo y estorban; y un equipo que necesita saber dónde hacer cada trabajo.
// ORIGEN DEL HÁBITO 'sitio' (s2): «Cada regla en su sitio, y en uno solo» (js/datos/habitos.js, origen '03-01:s2').
// Fuentes verificadas el 2026-12-09 (WebFetch):
// - Claude Help Center · What are projects?: un proyecto es un espacio de trabajo independiente con sus propios historiales de chat y su base de
//   conocimiento (documentos, texto, código); cada proyecto puede tener instrucciones propias; en planes de pago, cuando la base se acerca al límite
//   de contexto, Claude activa el modo RAG y amplía la capacidad hasta 10 veces; compartir (Team y Enterprise, versión clásica): «puede ver» o
//   «puede editar»; los administradores pueden desactivarlo; existe una versión beta de proyectos (una sola conversación con hilos en la nube) sin compartir.
// - Claude Help Center · Understanding Claude’s personalization features: «Instrucciones para Claude» se aplican a todas tus conversaciones
//   (Ajustes › Your Claude / «Tu Claude»); las instrucciones de proyecto, solo a los chats de ese proyecto; las skills se activan bajo demanda.
//   NO confirmado en esas fuentes: menús exactos de memoria y de conectores (se describen por las capturas y con «la pantalla puede variar según tu plan»).
// - Claude Help Center · What are skills? (verificado el 2026-11-25): divulgación progresiva (nombre y descripción primero; el contenido completo,
//   solo si la tarea encaja).
// Las superficies y los nombres de menú cambian a menudo: consultar el centro de ayuda.
window.LECCIONES_V5['03-01'] = {
  id: '03-01', modulo: '03', orden: 1, formato: 7,
  titulo: 'El mapa de Claude: chat, proyecto, agente o sistema',
  subtitulo: 'Las piezas que tiene Claude, dónde va cada regla y cómo decide un referente de IA dónde hace cada trabajo su equipo',
  minutos: 40, minPractica: 30, dominios: ['D2', 'D5'],
  aprender: [
    ['Conocer las piezas de Claude', 'Chat, proyecto, memoria, archivos, artefactos, Research, conectores, skills, Claude Code y API, como las habitaciones de una oficina.'],
    ['Poner cada regla en su sitio, y en uno solo', 'Perfil, proyecto, skill o mensaje: el sitio más estrecho que no te obligue a repetir.'],
    ['Decidir dónde se hace cada trabajo', 'Chat, proyecto, agente o sistema, según la tarea, el volumen y los datos, y dejarlo escrito para el equipo.'],
  ],

  apertura: {
    encargo: [
      'Hace meses empezaste a escribir en las <strong>instrucciones de tu perfil</strong> todo lo que no querías repetir: tus preferencias, las definiciones de rotación y absentismo, el estilo de los comunicados y hasta el procedimiento del informe mensual. Ya son <strong>60 líneas</strong>. Y pasa algo raro: pides un correo personal para felicitar a una compañera y Claude lo escribe con tono corporativo y una nota sobre «fuentes de los datos».',
      'A la vez, tu responsable te pide algo más grande: que el equipo (finanzas, RR. HH., educación) deje de usar Claude «a ojo». Quiere saber <strong>qué trabajo va en un chat, cuál en un proyecto, cuál en un agente y cuál en un sistema</strong>. Necesitas el mapa completo de Claude y un criterio para repartir.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cuál es el problema de fondo de las 60 líneas del perfil?',
        o: [
          ['Que 60 líneas son demasiadas para Claude', false, 'La extensión influye, pero el problema principal es otro: dónde están.'],
          ['Que cada instrucción vale para un alcance distinto y todas están en el sitio que aplica a todo', true, 'Lo que vale para un tema o una tarea no debe ir donde aplica siempre. Sesiones 1 y 2.'],
          ['Que Claude no entiende bien las instrucciones del perfil', false, 'Las entiende: por eso las aplica también donde no tocan.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las habitaciones', minutos: 12,
      recuerda: { h: 'donde',
        p: 'Según 01.0, antes de pedir algo a Claude, ¿qué te preguntas sobre el sitio donde lo vas a hacer?',
        r: 'Si es chat, agente o sistema: dónde se hace el trabajo cambia lo que Claude puede ver y hacer, y lo que tienes que comprobar.' },
      titulo: 'Claude es una oficina con varias habitaciones',
      pregunta: '¿Qué piezas tiene Claude y para qué sirve cada una?',
      problema: 'Tu equipo dice «Claude» para todo, pero no sabe que hay proyectos, memoria, artefactos, conectores o skills. Antes de repartir el trabajo hay que conocer las habitaciones.',
      idea: [
        'Imagina que Claude es una <strong>oficina</strong>. El <strong>chat</strong> es la mesa de reuniones: hablas, pides y recibes respuesta. Un <strong>proyecto</strong> es un despacho propio de un tema, con su carpeta de documentos y sus normas puestas en la puerta. La <strong>memoria</strong> son las notas que Claude va tomando de ti. Los <strong>archivos</strong> son lo que dejas en la mesa para que los lea. Un <strong>artefacto</strong> es un documento o pequeña aplicación que Claude te deja terminado en un panel. <strong>Research</strong> (Investigación) es el encargo de buscar en muchas fuentes y traer un informe.',
        'Más allá de la sala principal están los <strong>conectores</strong> (la puerta a otras aplicaciones: correo, calendario, carpetas), las <strong>skills</strong> (manuales de procedimientos que Claude consulta solo si hacen falta), <strong>Claude Code</strong> (un agente que trabaja en tu ordenador sobre proyectos de código) y la <strong>API</strong> (la ventanilla por la que tus programas usan a Claude; ya la viste en 13.3). Casi todo lo de este módulo se hace en la app de Claude; las dos últimas son los siguientes escalones.',
      ],
      capturas: [
        { id: 'claude-menu-lateral', titulo: 'El menú lateral: la entrada de las habitaciones',
          pie: 'La pantalla puede variar según tu plan: lo importante es saber qué hay y para qué.',
          marcas: [
            [15, 9, 'Nuevo: empieza una conversación nueva, la mesa de reuniones.'],
            [16, 26, 'Buscar: encuentra conversaciones y proyectos pasados.'],
            [20, 43, 'Proyectos: los despachos de cada tema, con sus documentos e instrucciones.'],
            [20, 60, 'Artefactos: lo que Claude ha creado (documentos, hojas, diseños) y que puedes reabrir.'],
            [22, 77, 'Programadas: tareas que Claude repite solo, a la hora que fijes.'],
            [16, 94, 'Plugins: paquetes que añaden conectores y skills (lo verás en 03.7 y 03.8).'],
          ] },
        { id: 'claude-composer', titulo: 'El cuadro de mensaje: la mesa de trabajo',
          pie: 'Desde aquí eliges a qué proyecto pertenece la conversación y qué modelo la hace.',
          marcas: [
            [6, 59, '+: añade archivos y otras piezas a esta conversación.'],
            [20, 20, 'Escribir «/» muestra las skills disponibles.'],
            [10, 88, 'Selector de proyecto: en qué despacho trabajas ahora.'],
            [72, 88, 'Modelo y esfuerzo: cuánto piensa Claude y con qué modelo.'],
            [85, 59, 'Micrófono: dictar en lugar de escribir.'],
          ] },
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las habitaciones de la oficina de Claude', items: [
        ['Chat', 'La mesa de reuniones: una conversación; lo que no está en ella, Claude no lo ve.', 'Pensar, redactar, analizar'],
        ['Proyecto', 'Un despacho con carpeta de documentos y normas propias de un tema.', 'Todo lo de «Encuesta de clima»'],
        ['Memoria y archivos', 'Notas que Claude toma de ti y documentos que le dejas en la mesa.', '«Trabajo con datos del sistema de RR. HH.»'],
        ['Artefactos y Research', 'Documentos o apps terminadas en un panel; y un informe con muchas fuentes.', 'Informe de mercado con fuentes'],
        ['Conectores y skills', 'Puertas a otras aplicaciones y manuales de procedimiento bajo demanda.', 'Leer el calendario; el informe mensual'],
        ['Claude Code y API', 'Un agente en tu ordenador y la ventanilla para programas (13.3).', 'Tareas de código; procesos sin ti'],
      ] },
      porDentro: [
        'Detrás de todas está el <strong>mismo modelo</strong>. Lo que cambia entre habitaciones es <strong>qué información le llega</strong> (solo la conversación, o además las normas y documentos del proyecto, la memoria, una skill o el contenido de un conector) y <strong>cuánto puede hacer por sí mismo</strong>. Claude no recuerda tu oficina por arte de magia: en cada conversación se le envía un paquete con lo que corresponde a esa habitación. Es lo que viste en 01.1: solo sabe lo que le das.',
        'En un proyecto, la ayuda oficial indica que tiene su propio historial de chats y su base de conocimiento, con instrucciones propias que solo valen dentro de él. Y en planes de pago, cuando esa base se acerca al límite del contexto, Claude pasa a recuperar solo los trozos relevantes (modo RAG, <em>retrieval-augmented generation</em>, «generación aumentada por recuperación»).',
      ],
      dilo: {
        termino: 'Superficie y funcionalidad', en: 'surface and feature',
        define: 'Una superficie es el sitio desde el que usas el modelo (la app, Claude Code, la API); una funcionalidad es una pieza dentro de ella (proyectos, memoria, artefactos, conectores, skills). Mismo modelo, distinto acceso y distinta autonomía.',
        equipo: 'Claude no es solo un chat: tiene proyectos para cada tema, archivos, memoria, conectores y skills. Cada cosa tiene su habitación.',
        tecnico: 'Cada pieza modifica el contexto que recibe el modelo (instrucciones, documentos, herramientas) o su autonomía; elegimos la mínima que cubre la tarea.',
        direccion: 'Con una misma licencia hay varias piezas; el valor depende de usar la adecuada para cada trabajo y de dejarlo ordenado.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco cosas que necesita tu equipo. ¿En qué habitación de Claude van?',
          cajas: ['Chat', 'Proyecto', 'Conector o skill', 'Claude Code o API'],
          items: [
            ['Redactar un correo de felicitación a una compañera.', 0, 'Una conversación suelta; no necesita nada más.'],
            ['Todo lo de la encuesta de clima, con sus documentos y definiciones, durante dos meses.', 1, 'Un tema largo con documentos y normas propias: un despacho.'],
            ['Que Claude lea el calendario del equipo para proponer reuniones.', 2, 'Acceso a otra aplicación: un conector (03.7).'],
            ['Clasificar los 800 comentarios que llegan cada mes, sin que nadie esté delante.', 3, 'Un proceso repetido y sin persona: API o un flujo que la use.'],
            ['Un procedimiento de 10 pasos para el informe mensual que usan varias personas.', 2, 'Una skill: se carga solo cuando se pide ese informe (03.8).'],
          ] },
        { tipo: 'elegir', p: '¿Qué cambia entre las distintas piezas de Claude?',
          o: [
            ['El modelo: cada pieza tiene una inteligencia distinta', false, 'El modelo base es el mismo; puedes elegir modelo, pero no es lo que distingue a las piezas.'],
            ['Qué información le llega y cuánto puede hacer por sí mismo', true, 'Instrucciones, documentos, herramientas y autonomía: eso define cada habitación.'],
            ['Solo el precio de cada una', false, 'El coste puede variar, pero no es lo esencial para elegir.'],
          ] },
      ],
      llevate: 'Chat, proyecto, memoria, archivos, artefactos, Research, conectores, skills, Claude Code y API: mismo modelo en habitaciones distintas, con distinta información y distinta autonomía.',
    },

    {
      id: 's2', corto: 'Cada regla en su sitio', minutos: 14,
      titulo: 'Cada regla en su sitio, y en uno solo',
      pregunta: '¿Dónde dejo una regla para no repetirla, sin que moleste donde no toca?',
      problema: 'Tus 60 líneas mezclan cuatro tipos de información: preferencias tuyas, reglas de un tema, el estilo de la marca y un procedimiento. Cada una tiene un sitio mejor que el perfil, y ninguna debe estar en dos.',
      idea: [
        'Cada vez que dejas una regla, la dejas con un <strong>alcance</strong>: el conjunto de conversaciones o tareas a las que aplica. Hay cuatro sitios principales, de más ancho a más estrecho. Las <strong>instrucciones del perfil</strong> (en Ajustes) valen para todas tus conversaciones. Las <strong>instrucciones del proyecto</strong> y sus documentos, solo para las conversaciones de ese proyecto. Una <strong>skill</strong> es para una tarea concreta: se carga cuando esa tarea la necesita. Y el <strong>mensaje</strong> es para lo de hoy.',
        'La regla de oro tiene dos lados. Si pones una regla en un sitio <strong>más ancho</strong> de lo necesario, estorba en tareas que no la necesitan (el correo de felicitación con nota de fuentes). Si la pones en uno <strong>más estrecho</strong>, tendrás que repetirla. Por eso: <strong>el sitio más estrecho que no te obligue a repetir</strong>, y <strong>cada regla en un solo sitio</strong>, porque si está en dos, un día dirán cosas distintas y Claude no sabrá cuál vale. A esto en información se le llama <strong>fuente única de verdad</strong>.',
      ],
      capturas: [
        { id: 'claude-menu-mas', titulo: 'El menú +: lo que añades a una conversación, y la memoria',
          pie: 'Cada cosa que añades aquí vale solo para esta conversación; lo permanente se deja en otros sitios. La pantalla puede variar según tu plan.',
          marcas: [
            [50, 10, 'Subir o añadir archivos: vale para esta conversación (si lo quieres permanente, va al conocimiento de un proyecto).'],
            [45, 29, 'Sistema de diseño: lo verás en 03.9 como la marca en un solo sitio.'],
            [32, 43, 'Plugins: conectores y skills instalables (03.7 y 03.8).'],
            [40, 76, 'Investigación: lanza un Research con fuentes.'],
            [30, 91, 'Memoria (activada, con marca): lo que Claude recuerda de ti entre conversaciones (03.3).'],
          ] },
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'De más ancho a más estrecho: cada información en su sitio', items: [
        ['Perfil', 'Todas tus conversaciones.', '«Respuestas en español; conclusión primero»'],
        ['Proyecto', 'Las conversaciones de un tema, con sus documentos.', '«Rotación = bajas voluntarias / plantilla media»'],
        ['Skill', 'Una tarea, cuando se pide.', 'El procedimiento del informe mensual'],
        ['Mensaje', 'Solo esta petición.', '«Este mes, excluye los traslados»'],
      ] },
      porDentro: [
        'Todo lo que está en el perfil se envía al modelo en cada conversación: ocupa contexto y compite por su atención aunque no tenga nada que ver con la tarea (lo viste en 01.3). Los sitios más estrechos resuelven ese problema: un proyecto solo carga sus instrucciones dentro del proyecto, y una skill funciona por <strong>divulgación progresiva</strong>: Claude ve primero un nombre y una descripción breves y carga el procedimiento completo solo cuando la tarea lo pide; los archivos de apoyo, solo si los necesita. Puedes tener muchas skills sin pagar su coste en cada conversación.',
        'Hay dos hábitos para mantener el orden. <strong>Revisar cada mes</strong>: lo que ya no aplica se borra, porque también ocupa contexto y confunde. Y una línea roja: <strong>nunca datos personales de empleados</strong> en instrucciones, memoria o documentos de proyecto, porque esos sitios se reutilizan en muchas conversaciones. Con contradicciones, el comportamiento del modelo es impredecible: puede aplicar una versión, la otra o mezclarlas. No es un fallo de Claude, es un fallo de la fuente.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Instrucciones del perfil con 60 líneas: preferencias, definiciones de RR. HH., estilo de la marca y procedimiento del informe mensual.',
         'Perfil: 5 líneas de preferencias generales.\nProyecto «People Analytics»: definiciones y diccionario de campos.\nSkill «Informe mensual»: el procedimiento.\nSkill «Marca»: el estilo corporativo, que se usa en varios proyectos.',
         'cada cosa con su alcance y en un solo sitio: el perfil queda ligero, las reglas del tema en su proyecto y los procedimientos largos en skills.'],
      ] },
      dilo: {
        termino: 'Alcance y fuente única de verdad', en: 'scope and single source of truth',
        define: 'Alcance: conjunto de conversaciones o tareas a las que aplica una instrucción (global, de un tema, de una tarea o puntual). Fuente única de verdad: cada regla tiene un único sitio oficial; todo lo demás apunta a él.',
        equipo: 'Antes de guardar una regla pregúntate: ¿vale para todo, para un tema, para una tarea o solo para hoy? Y escríbela en un solo sitio.',
        tecnico: 'Asignamos cada instrucción al ámbito mínimo en el que aplica, sin duplicados entre perfil, proyecto y skills, y con revisión periódica, para no cargar contexto irrelevante ni crear contradicciones.',
        direccion: 'Las reglas de la IA están ordenadas por áreas, como cualquier normativa interna: lo que el comité aprueba es lo que se aplica, y se cambia en un solo sitio.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco líneas de tus instrucciones de perfil. ¿Dónde debería ir cada una?',
          cajas: ['Perfil', 'Proyecto', 'Skill', 'Mensaje'],
          items: [
            ['«Responde en español y con la conclusión primero.»', 0, 'Preferencia que vale para todo.'],
            ['«Rotación = bajas voluntarias / plantilla media; periodos en año natural.»', 1, 'Regla de un tema: People Analytics.'],
            ['«Para el informe mensual: 1) carga la exportación, 2) calcula por área, 3) compara con el mes anterior…»', 2, 'Procedimiento de una tarea concreta.'],
            ['«Este trimestre, excluye las bajas por jubilación.»', 3, 'Solo vale para esta vez.'],
            ['«Usa el diccionario de campos de la exportación del sistema de RR. HH.»', 1, 'Documento de referencia del proyecto (conocimiento).'],
          ] },
        { tipo: 'detectar', p: 'Estas son las instrucciones de un proyecto de People Analytics. Una línea está en el sitio equivocado. ¿Cuál?',
          lineas: [
            'Rotación = bajas voluntarias / plantilla media × 100.',
            'Los periodos se cuentan en año natural; el perímetro por defecto es España, plantilla propia.',
            'Llámame por mi nombre y responde siempre de tú.',
            'No muestres grupos de menos de 5 personas.',
          ],
          fallo: 2,
          porque: 'Es una preferencia personal que vale para todas tus conversaciones, no solo para este proyecto.',
          arreglo: 'Llevarla a las instrucciones del perfil.' },
        { tipo: 'ordenar', p: 'Ordena cómo reorganizarías tus 60 líneas.',
          pasos: [
            ['Hacer inventario de lo que repites y de lo que hay escrito', 'sin inventario no se ven los duplicados.'],
            ['Asignar a cada cosa su alcance', 'todo, un tema, una tarea u hoy.'],
            ['Llevar cada cosa a su sitio y borrar los duplicados', 'un solo sitio por regla.'],
            ['Programar una revisión mensual', 'lo que ya no aplica, fuera.'],
          ] },
      ],
      llevate: 'El sitio más estrecho que no te obligue a repetir, y cada regla en un solo sitio: perfil para todo, proyecto para un tema, skill para una tarea, mensaje para hoy; revisión cada mes y sin datos personales.',
    },

    {
      id: 's3', corto: 'Repartir el trabajo', minutos: 14,
      recuerda: { h: 'justo',
        p: 'Según 01.3, ¿qué pasa con el contexto que sobra en una conversación?',
        r: 'Resta atención a lo que sí hace falta: el contexto es un presupuesto, y se da lo justo para la tarea.' },
      titulo: 'Dónde se hace cada trabajo de un equipo: chat, proyecto, agente o sistema',
      pregunta: '¿Cómo decido, para cada trabajo del equipo, en qué parte de Claude se hace?',
      problema: 'Tu responsable quiere una regla clara para que cada persona use Claude donde corresponde: ni un sistema para redactar un correo ni un chat suelto para algo que se repite mil veces.',
      idea: [
        'Las piezas se agrupan en cuatro lugares de trabajo, de menos a más autonomía. <strong>Chat</strong>: una conversación suelta, una persona y respuestas que lees tú. <strong>Proyecto</strong>: un tema que se repite, con documentos y normas propios y quizá varias personas. <strong>Agente</strong>: Claude actúa con archivos o herramientas en varios pasos (Claude con archivos, Claude Code, agentes en Claude.ai: 06.7). <strong>Sistema</strong>: Claude integrado en un proceso que funciona sin ti, por la API o un flujo que la use.',
        'La regla es la de siempre: <strong>el escalón más bajo que resuelve la tarea</strong>. Para decidir, cuatro preguntas: ¿cuántas veces se hace?, ¿lo hace una persona o varias?, ¿necesita documentos y normas propios?, ¿hace falta que actúe o que alguien lo revise antes? Y una más, siempre: ¿qué datos entran y están aprobados para esa vía? Dejarlo escrito (un mapa de tareas) es lo que convierte tu criterio en el criterio del equipo.',
      ],
      visual: { tipo: 'tabla', titulo: 'Cuatro lugares de trabajo', ancho: 760, cab: ['Lugar', 'Cuándo', 'Riesgo propio'], filas: [
        ['Chat', 'Una vez, una persona, exploratorio', 'Creer una respuesta sin comprobarla'],
        ['Proyecto', 'Un tema que se repite, con documentos y normas', 'Instrucciones viejas o duplicadas'],
        ['Agente', 'Varios pasos con archivos o herramientas', 'Que actúe donde no debe'],
        ['Sistema', 'Masivo o repetido, sin persona delante', 'Que falle sin que nadie lo vea'],
      ] },
      porDentro: [
        'Subir de escalón añade preparación y riesgo, por eso el orden. Con un <strong>proyecto</strong> ganas contexto fijo y consistencia entre personas: las instrucciones y los documentos están siempre y las respuestas se parecen. Con un <strong>agente</strong> ganas ejecución, pero hay que limitarlo (copias, permisos, revisión: módulo 06). Con un <strong>sistema</strong> ganas escala y coste medible, pero hay que vigilarlo, registrar lo que hace y poner topes (13.3).',
        'Un proyecto compartido (en Team y Enterprise, según la ayuda oficial, con permisos de «puede ver» o «puede editar», que el administrador puede desactivar) hace que las instrucciones sean de todos: hay que acordar <strong>quién las mantiene</strong> y dónde se anotan los cambios, igual que cualquier documento de la empresa. Y siempre, con datos de personas, solo las vías aprobadas por tu empresa: lo que vale en el chat de empresa no vale en una cuenta personal.',
      ],
      recorrido: {
        titulo: 'Cómo un referente de IA organiza el trabajo de su equipo en Claude',
        situacion: 'Equipo mixto ficticio de una empresa ficticia: finanzas, RR. HH. y formación. Nada es real. Se muestran el inventario, el reparto, las normas del proyecto y la revisión.',
        pasos: [
          ['Tú', 'Inventario de tareas del equipo (20 minutos con cada persona)',
            'Tarea | Frecuencia | Personas | Datos | Salida\nResumir informes trimestrales de empresas | trimestral | 2 | públicos | resumen de 1 página\nClasificar 800 comentarios de la encuesta de pulso | mensual | 1 | texto libre sin identificadores | Excel\nRedactar comunicados internos | semanal | 3 | mis notas | texto\nExplorar un indicador de brecha salarial | puntual | 1 | agregados | explicación\nPreparar clases y rúbricas | semanal | 4 | material propio | documento',
            'Primero se mira cómo trabaja el equipo hoy; sin inventario, el mapa es una opinión.'],
          ['Tú', 'El reparto, con el motivo de cada lugar',
            'Resumir informes → proyecto «Informes de empresas» (normas fijas de formato, documentos de referencia, 2 personas).\nClasificar comentarios → sistema (API con TI): masivo, repetido y sin persona; ver 13.3.\nComunicados → proyecto «Comunicación» con una skill «Marca» (la usan varios proyectos).\nExplorar un indicador → chat, sin más.\nClases y rúbricas → proyecto «Docencia» con un documento de criterios.',
            'Cada tarea en el escalón más bajo que funciona; lo repetido pasa a proyecto, y lo masivo, a sistema.'],
          ['Claude', 'Las normas del proyecto «Informes de empresas» (se pegan en sus instrucciones)',
            'Eres analista financiero que resume informes trimestrales de empresas cotizadas para un equipo de finanzas.\nREGLAS DEL PROYECTO:\n- Cada cifra con su periodo, perímetro y fuente (el documento del proyecto); si falta uno, lo indicas.\n- Formato: conclusión en 3 líneas, tabla de 5 indicadores, y «lo que no sé».\n- No inventes datos ni compares con empresas que no estén en los documentos.\n- Idioma: español; cifras en euros salvo que el informe diga otra cosa.\nNO VA AQUÍ: preferencias personales (van al perfil) ni el procedimiento mensual (va a una skill).',
            'La frase final evita que el proyecto crezca como el perfil de las 60 líneas.'],
          ['Persona', 'Quién mantiene qué y cuándo se revisa',
            'Proyecto «Informes»: responsable Ana (ficticia); cambios anotados en el documento «Cambios de instrucciones».\nRevisión de todos los sitios: el primer lunes de cada mes (borrar lo viejo, comprobar duplicados).\nDatos: nada de personas identificables en instrucciones, memoria ni documentos; agregados y seudonimizados.',
            'Un proyecto compartido es de todos: sin dueño ni calendario de revisión, se pudre.'],
          ['Persona', 'Cómo lo cuenta a tres públicos',
            'Equipo: «cada trabajo en su sitio; si tienes dudas, mira el mapa».\nTI: «lo masivo va por la API con clave de proyecto y límite; lo demás, en la cuenta de empresa».\nDirección: «ordenamos el uso de la IA por tipo de trabajo: más calidad, menos riesgo y un coste que podemos medir».',
            'El mismo mapa, en tres registros: lo que se entiende es lo que se aplica.'],
        ],
        clave: 'Inventario de tareas, un lugar para cada una con su motivo, normas breves en cada proyecto, un responsable y una revisión mensual; y el mapa explicado a equipo, TI y dirección.',
      },
      dilo: {
        termino: 'Escalera de autonomía', en: 'autonomy ladder',
        define: 'Ordenar las formas de usar la IA de menos a más autonomía (chat, proyecto, agente, sistema) y elegir el escalón más bajo que resuelve la tarea.',
        equipo: 'Empezamos por lo más sencillo: si basta el chat, chat; si el tema se repite, un proyecto; si hay muchos archivos, un agente; si es masivo, un sistema.',
        tecnico: 'Seleccionamos el lugar mínimo suficiente según frecuencia, volumen, datos y necesidad de acción, porque cada escalón añade preparación y superficie de riesgo.',
        direccion: 'No montamos sistemas complejos donde basta una herramienta sencilla: el coste y el riesgo crecen con la autonomía.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Finanzas. Un analista resume cada trimestre los informes de 15 empresas con el mismo formato y lo hacen dos personas.',
          datos: [
            ['Frecuencia', 'Cada trimestre, mismo formato'],
            ['Personas', 'Dos, que hoy lo piden cada una a su manera'],
            ['Datos', 'Informes públicos de empresas'],
            ['Problema', 'Los resúmenes salen distintos según quién los pida'],
          ],
          o: [
            ['Un proyecto con las normas de formato y los documentos de referencia, compartido por los dos', true, 'Tema repetido, dos personas y normas propias: un proyecto da consistencia.'],
            ['Cada uno con su perfil bien escrito', false, 'Eso mantiene dos versiones de las reglas: justo lo que hay que evitar.'],
            ['Montar un sistema con la API', false, 'Son pocos informes y los revisa una persona: sube dos escalones sin necesidad.'],
          ],
          experto: 'Lo repetido con normas propias y varias personas es un proyecto: una sola fuente de las reglas y respuestas parecidas. El sistema llegaría con volumen.' },
        { tipo: 'escenario', p: 'Mercados. Un analista quiere un resumen diario de noticias de mercado de 20 valores con fuentes, antes de las 9.',
          datos: [
            ['Frecuencia', 'Todos los días'],
            ['Salida', 'Un documento con fuentes citadas'],
            ['Riesgo', 'Cifras o noticias mal atribuidas'],
            ['Condición', 'Alguien debe revisar antes de usarlo'],
          ],
          o: [
            ['Chat cada mañana pidiéndolo a mano con un prompt largo', false, 'Se repite cada día: conviene un proyecto o una tarea programada, con el formato fijado.'],
            ['Un proyecto con el formato y la lista de valores, y una tarea programada; la revisión sigue siendo humana', true, 'Repetido, con normas fijas y revisión: proyecto y tarea programada, sin sistema autónomo.'],
            ['Un sistema que publique el resumen solo, sin revisar', false, 'Cifras mal atribuidas en mercados cuestan dinero: una persona revisa antes de usar.'],
          ],
          experto: 'La repetición pide un lugar fijo; el riesgo pide revisión. Automatizar la ejecución no es automatizar la responsabilidad.' },
        { tipo: 'escenario', p: 'Educación. Un docente usa Claude para preparar clases, corregir rúbricas y escribir correos a familias.',
          datos: [
            ['Tareas', 'Tres tipos de trabajo, a menudo el mismo día'],
            ['Instrucciones', 'Un único perfil con todo mezclado'],
            ['Datos', 'Nombres de alumnos en algunos correos'],
            ['Problema', 'El tono de los correos aparece en las rúbricas'],
          ],
          o: [
            ['Un perfil con las preferencias generales y un proyecto por tipo de trabajo; sin datos identificables en los sitios permanentes', true, 'Cada regla con su alcance; los nombres, solo en el mensaje y mínimos.'],
            ['Más instrucciones en el perfil para distinguir los casos', false, 'Sube la mezcla y el contexto: es el problema original.'],
            ['Una skill para cada correo', false, 'Una skill es para un procedimiento, no para cada mensaje suelto.'],
          ],
          experto: 'La mezcla se arregla repartiendo por alcance, no con más reglas. Y los datos de personas nunca van en sitios permanentes.' },
        { tipo: 'escenario', p: 'RR. HH. y datos. Tu responsable pide que la encuesta de pulso (800 comentarios al mes) se clasifique sola.',
          datos: [
            ['Volumen', '800 comentarios cada mes, siempre igual'],
            ['Quién', 'Un proceso programado, sin persona delante'],
            ['Datos', 'Texto libre sin identificadores, aprobado'],
            ['Empresa', 'Acceso a la API a través de TI'],
          ],
          o: [
            ['Sistema por la API con clave de proyecto, límite de gasto y muestra revisada', true, 'Masivo y repetido sin persona: sistema; lo viste en 13.3.'],
            ['Un proyecto de Claude en el que alguien pega los comentarios cada mes', false, 'Es una tarea que se repite sola: un sistema, no una conversación.'],
            ['Un agente con acceso a toda la carpeta de la encuesta', false, 'Más acceso del necesario; y no resuelve la repetición sin persona.'],
          ],
          experto: 'Lo masivo y recurrente es un sistema; lo que lo hace seguro es la clave de proyecto, el límite y la revisión por muestra.' },
        { tipo: 'auditar', p: 'Auditoría · El «mapa de uso de Claude» que el equipo ha publicado tiene cuatro fallos.',
          lineas: [
            'Todo el equipo usa un único perfil compartido con las mismas 80 líneas.',
            'La definición de rotación está en el perfil, en el proyecto «Informes» y en una skill.',
            'Los comentarios de la encuesta se pegan cada mes en el chat, a mano.',
            'En el proyecto «Personal» se suben las nóminas del año con los nombres, para tenerlas a mano.',
            'Cada proyecto tiene un responsable y se revisa el primer lunes de cada mes.',
          ],
          fallos: [
            [0, 'Un perfil es de una persona, y 80 líneas mezclan alcances; lo común del equipo va a un proyecto o a skills.', 'Perfil ligero por persona; normas comunes en un proyecto compartido.'],
            [1, 'La misma regla en tres sitios acabará diciendo tres cosas.', 'Un solo sitio (el proyecto) y que lo demás apunte a él.'],
            [2, 'Una tarea masiva y repetida se hace a mano 12 veces al año.', 'Un sistema con la API a través de TI, con muestra revisada.'],
            [3, 'Datos personales en un sitio permanente, reutilizado en todas las conversaciones del proyecto.', 'Ni nombres ni nóminas en proyectos; agregados o seudonimizados, y solo por vías aprobadas.'],
          ] },
      ],
      llevate: 'Chat para lo suelto, proyecto para un tema repetido con normas, agente para varios pasos con archivos y sistema para lo masivo sin persona. El escalón más bajo que resuelve, con responsable, revisión mensual y datos solo por vías aprobadas.',
    },
  ],

  taller: {
    intro: 'Primero, unas instrucciones de perfil para recortar y un mapa de equipo que mejorar. Después, el tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe estas instrucciones de perfil para que solo tengan lo que vale para todas tus conversaciones.',
        original: 'Soy analista de People Analytics. Respuestas en español. La rotación se calcula como bajas voluntarias / plantilla media. Usa el tono de la marca: cercano y de tú. Para el informe mensual sigue estos 8 pasos: … No pongas nunca nombres de empleados. Este mes excluye los traslados.',
        modelo: 'Trabajo como analista de People Analytics. Quiero respuestas en español.\nPrefiero: conclusión primero, después el detalle; tablas cuando haya cifras.\nSi te falta información, pregúntame antes de suponer.\nNo incluyas datos personales de empleados en ningún resultado.',
        mira: [
          'Solo quedan preferencias que valen para todo.',
          'La definición de rotación sale (va al proyecto).',
          'El procedimiento del informe y el tono de la marca salen (van a skills).',
          'Lo de «este mes» sale (va al mensaje).',
        ] },
      { tipo: 'mejorar', p: 'Mejora esta recomendación a tu equipo sobre cómo usar Claude.',
        original: 'Usad Claude para todo, que es muy bueno.',
        modelo: 'Chat: dudas y textos sueltos.\nProyecto: temas que se repiten con documentos y normas propias (informes, comunicación, docencia), con un responsable y revisión mensual.\nAgente (Claude con archivos o Claude Code): tareas de varios pasos, siempre sobre copias.\nSistema: lo masivo o recurrente, con TI, clave de proyecto y límite de gasto.\nCon datos de personas: solo vías aprobadas y las columnas necesarias.',
        mira: [
          'Asigna cada trabajo a su lugar, con el motivo.',
          'Incluye un responsable y una revisión.',
          'Pone un límite de seguridad (copias, datos mínimos).',
          'Deja lo masivo para un sistema con TI.',
        ] },
    ],
  },

  practica: [
    ['Inventario', 'Escribe diez cosas que repites a Claude y diez tareas de tu mes. Asigna a cada una su alcance y su lugar con las tablas del tema.', 15],
    ['Limpieza', 'Revisa tus instrucciones de perfil y las de un proyecto. Quita duplicados, lo que ya no aplica y cualquier dato personal.', 10],
    ['Opcional: el mapa para tu equipo', 'Con la plantilla, prepara una página con qué va en chat, proyecto, agente y sistema, y qué está aprobado en tu empresa.', 15],
  ],
  entregable: {
    titulo: 'El mapa de uso de Claude de tu equipo',
    enunciado: 'Haz el inventario de todo lo que le dices a Claude de forma repetida y de las tareas habituales de tu equipo (de cualquiera de tus ámbitos). Reorganiza las reglas por alcance y asigna cada tarea a chat, proyecto, agente o sistema. Entrega el antes y el después, pensado para que lo entienda alguien que empieza.',
    entrega: [
      'El inventario: cada información con su alcance y dónde estaba, y cada tarea con su lugar y su motivo.',
      'Dónde va ahora cada regla, con los duplicados eliminados, y tus instrucciones de perfil (cinco líneas como máximo).',
      'Qué vías están aprobadas en tu empresa, quién mantiene cada proyecto y cuándo se revisa.',
    ],
    rubrica: [
      ['Alcance', 'Todo sigue en el perfil o en un solo sitio.', 'Cada información en el sitio con el alcance justo, sin duplicados.', 'Y justifica los casos dudosos (por ejemplo, la marca o un procedimiento).'],
      ['Reparto de tareas', 'Todo en el chat, o la herramienta más compleja para todo.', 'Cada tarea en el escalón más bajo que funciona.', 'Y señala el riesgo propio de cada escalón.'],
      ['Gobierno', 'No dice qué está aprobado ni quién mantiene qué.', 'Distingue lo aprobado y fija responsable y revisión mensual.', 'Y dice a quién pedir lo que falta.'],
      ['Datos', 'Hay datos personales en sitios permanentes.', 'Ningún dato personal fuera del mensaje.', 'Y revisa también la memoria y los documentos de proyecto.'],
    ],
    revisar: 'Actúa como experto en organizar el trabajo de un equipo con Claude. Evalúa mi mapa con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<mapa>\n[pega aquí el inventario, el reparto de tareas, la nueva distribución de reglas y tus instrucciones de perfil]\n</mapa>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué información está todavía en un sitio demasiado amplio y qué pregunta me haría el equipo que el mapa no responde.',
  },

  errores: [
    ['Todo en las instrucciones del perfil.', 'Repartir por alcance: perfil, proyecto, skill y mensaje.'],
    ['La misma regla en tres sitios.', 'Un solo sitio por regla, con revisión mensual.'],
    ['Usar el chat para lo masivo o un sistema para un correo.', 'El escalón más bajo que resuelve la tarea.'],
    ['Datos personales en sitios permanentes.', 'Solo en la petición, seudonimizados y por vías aprobadas.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt»
  clave: {
    frases: [
      { cuando: 'Una regla vale para todo lo que haces', frase: 'Va a las instrucciones del perfil, en pocas líneas.', evita: 'Repetirla en cada conversación.' },
      { cuando: 'Una regla vale para un tema o un cliente', frase: 'Va a las instrucciones del proyecto de ese tema.', evita: 'Que contamine conversaciones que no tienen nada que ver.' },
      { cuando: 'Es un procedimiento largo para una tarea', frase: 'Va a una skill, que se carga solo cuando hace falta.', evita: 'Ocupar contexto en cada conversación.' },
      { cuando: 'Algo solo vale para hoy', frase: 'Va en el mensaje.', evita: 'Dejar reglas viejas guardadas para siempre.' },
      { cuando: 'Decides dónde hacer un trabajo', frase: '¿Una vez o muchas? ¿Una persona o varias? ¿Hay que actuar? Escalón más bajo que funcione.', evita: 'Un sistema para un correo, o el chat para 5.000 casos.' },
    ],
    ejemplos: [
      ['(En el perfil) Respuestas en español. Rotación = bajas voluntarias / plantilla media. Formato de informe trimestral: … (40 líneas)',
       'Perfil: «Respuestas en español; conclusión primero.»\nProyecto del tema: la definición del indicador.\nSkill: el formato del informe trimestral.',
       'cada regla en el sitio más estrecho que no te obligue a repetirla.'],
      ['La misma regla de formato copiada en el perfil, en dos proyectos y en una skill.',
       'La regla, solo en la skill de formato; los proyectos la usan cuando hace falta.',
       'un solo sitio por regla: si cambia, se cambia una vez.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un procedimiento de 3 páginas que usas en varios proyectos. ¿Dónde va?',
        o: [
          ['En las instrucciones del perfil', false, 'Ocuparía contexto en todas tus conversaciones.'],
          ['En una skill', true, 'Se carga solo cuando la tarea lo pide y se puede compartir.'],
          ['En cada proyecto', false, 'Tendrías la misma regla en varios sitios.'],
        ] },
      { tipo: 'elegir', p: 'Una indicación que solo vale para la tarea de hoy. ¿Dónde?',
        o: [
          ['En el perfil', false, 'Se aplicaría a todo, también mañana.'],
          ['En la memoria', false, 'La memoria es para lo que se usa a menudo.'],
          ['En el mensaje', true, 'Lo que solo vale para hoy va en la petición.'],
        ] },
      { tipo: 'detectar', p: 'Una línea no debería estar en las instrucciones del perfil. ¿Cuál?',
        lineas: ['Responde en español.', 'Empieza por la conclusión.', 'La empleada E-01423 está de baja hasta marzo.', 'Usa tablas cuando compares.'],
        fallo: 2, porque: 'Un dato personal no va en un sitio permanente.', arreglo: 'Ese dato, si hace falta, solo en la petición y seudonimizado.' },
    ],
  },
  chuleta: {
    titulo: 'El mapa de Claude: dónde va cada cosa',
    puntos: [
      'Perfil para todo, proyecto para un tema, skill para una tarea, mensaje para hoy.',
      'El sitio más estrecho que no te obligue a repetir; cada regla en un solo sitio.',
      'Trabajo: chat, proyecto, agente o sistema; el escalón más bajo. Nunca datos personales en sitios permanentes.',
    ],
    plantilla: 'Instrucciones para Claude (perfil) en 5 líneas',
  },
  entrevista: [
    ['¿Cómo organizarías el uso de Claude en un equipo que mezcla finanzas y RR. HH.?',
     'Empezaría por un inventario de tareas con cada persona, y asignaría cada una al escalón más bajo que la resuelve: chat para lo suelto, proyecto para un tema repetido con normas y documentos, agente para varios pasos con archivos y sistema (API con TI) para lo masivo. Dejaría escrito quién mantiene cada proyecto, una revisión mensual y las vías aprobadas para datos de personas.',
     'Que decidas por tarea, volumen y riesgo, y que lo dejes como un criterio del equipo.'],
    ['Tus instrucciones de perfil tienen 60 líneas y Claude responde raro. ¿Qué haces?',
     'Hago un inventario y asigno cada línea a su alcance: preferencias generales, al perfil; reglas de un tema, a su proyecto; procedimientos largos, a skills; lo puntual, al mensaje. Elimino duplicados, dejo cada regla en un solo sitio y programo una revisión mensual. El problema no es la longitud sino que lo estrecho está en lo ancho.',
     'Criterio sobre alcance y contexto, no solo «escribir mejores instrucciones».'],
    ['¿Cuándo un proyecto y cuándo una skill?',
     'El proyecto es un espacio de un tema, con sus documentos y normas, siempre cargadas dentro de él. La skill es un procedimiento de una tarea que se carga solo cuando se pide y puede usarse en varios proyectos. Si es el contexto de un tema, proyecto; si es el cómo de una tarea que se repite en varios sitios, skill.',
     'Que distingas contexto permanente de procedimiento bajo demanda.'],
    ['¿Qué riesgos tiene un proyecto compartido?',
     'Que sus instrucciones y documentos son de todos: sin responsable ni revisión, se vuelven obsoletos o contradictorios, y cualquier dato personal que alguien suba queda disponible para todo el que acceda. Por eso: dueño, registro de cambios, revisión mensual y nada de datos personales ni documentos sin aprobar.',
     'Visión de gobierno y de seguridad sobre una función de colaboración.'],
  ],
  esencial: {
    resumen: [
      'Claude es como una oficina: chat, proyectos, memoria, archivos, artefactos, Research, conectores y skills, y fuera de la app, Claude Code y la API.',
      'Cada regla se deja en el sitio más estrecho que no te obligue a repetir: perfil (todo), proyecto (un tema), skill (una tarea) o mensaje (hoy).',
      'Cada regla en un solo sitio (fuente única de verdad), revisada cada mes y sin datos personales en sitios permanentes.',
      'Cada trabajo se hace en el escalón más bajo que lo resuelve: chat, proyecto, agente o sistema, según frecuencia, personas, necesidad de actuar y datos.',
      'Un mapa de uso escrito, con responsables y revisión, convierte tu criterio en el del equipo; con datos de personas, solo vías aprobadas.',
    ],
    tabla: { titulo: 'Si la información o el trabajo…', cab: ['Si…', 'Va en'], filas: [
      ['Vale para todo lo que haces', 'Instrucciones del perfil.'],
      ['Vale para un tema o cliente', 'Instrucciones y conocimiento del proyecto.'],
      ['Es un procedimiento para una tarea', 'Skill.'],
      ['Solo vale para hoy o es una duda suelta', 'El mensaje, en un chat.'],
      ['Son varios pasos con archivos', 'Agente: Claude con archivos o Claude Code.'],
      ['Es masivo o recurrente sin persona', 'Sistema: API con TI (13.3).'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', donde: 'sistema', nombre: 'Instrucciones para Claude (perfil) en 5 líneas', uso: 'Ajustes › Tu Claude › Instrucciones (la pantalla puede variar según tu plan).',
        texto: 'Trabajo como [puesto] en [área]. Quiero respuestas en español.\nPrefiero: conclusión primero, después el detalle; tablas cuando haya cifras.\nSi te falta información, pregúntame antes de suponer.\nCuando des cifras, indica de dónde salen y cómo se calculan.\nNo incluyas datos personales de empleados en ningún resultado.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Inventario de información', uso: 'Para ordenar lo que repites.',
        texto: 'Información | Alcance (todo / tema / tarea / hoy) | Sitio | ¿Duplicada en otro sitio?\n[...] | | |' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Mapa de tareas del equipo', uso: 'Para repartir el trabajo del equipo entre chat, proyecto, agente y sistema.',
        texto: 'Tarea | Frecuencia | Personas | Datos | Lugar (chat / proyecto / agente / sistema) | ¿Aprobado? | Responsable | Revisión\n[...] | | | | | | |' },
    ],
  },
  repaso: [
    ['¿Dónde pondrías la definición de rotación de tu comité?', 'En las instrucciones del proyecto de People Analytics: vale para ese tema, no para todo.'],
    ['¿Dónde va el procedimiento del informe mensual?', 'En una skill: se carga solo cuando se pide ese informe.'],
    ['¿Por qué no poner todo en el perfil?', 'Porque ocupa contexto en todas las conversaciones y puede chocar con otras tareas.'],
    ['¿Qué es la fuente única de verdad?', 'Que cada regla tenga un único sitio oficial, para que no haya versiones contradictorias.'],
    ['¿Cómo decides entre chat, proyecto, agente y sistema?', 'El escalón más bajo que resuelve: según frecuencia, personas, necesidad de actuar, volumen y datos aprobados.'],
  ],
  masAlla: [
    ['Las mismas ideas en Claude Code', 'En Claude Code el reparto es equivalente: CLAUDE.md del usuario para todo, CLAUDE.md del proyecto para el proyecto, skills para tareas y el mensaje para hoy.'],
    ['Proyectos en versión beta', 'La ayuda oficial describe una versión nueva de proyectos (en despliegue por etapas) en la que el proyecto es una sola conversación con hilos paralelos en la nube, sin compartir con otros miembros. Consulta el centro de ayuda para saber qué tienes en tu plan.'],
    ['Lo que no está confirmado aquí', 'Rutas exactas de menús de memoria y conectores cambian por plan y versión; se tratan en 03.3 y 03.7. Compruébalas en la ayuda oficial.'],
  ],
  glosario: [
    ['Alcance', 'Conjunto de conversaciones o tareas a las que aplica una información.'],
    ['Instrucciones para Claude', 'Preferencias de tu perfil que aplican a todas tus conversaciones.'],
    ['Proyecto', 'Espacio de trabajo con su historial, sus documentos y sus instrucciones propias.'],
    ['Divulgación progresiva', 'Cargar el contenido completo de un recurso (skill) solo cuando la tarea lo necesita.'],
    ['Fuente única de verdad', 'Cada regla o dato en un único sitio oficial.'],
    ['Escalera de autonomía', 'Ordenar las formas de usar la IA de menos a más autonomía y elegir el escalón más bajo suficiente.'],
  ],
  fuentes: [
    ['Claude Help Center · Understanding Claude’s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
  ],
};
