// Tema 8.5 · Contexto y memoria en tareas largas — formato de tema v8 (docs/plan-estudios-v8.md; nuevo el 2026-12-08).
// Bloque 8 · Agentes y orquestación. Casos: un agente de investigación de mercados, un tutor de una academia, la migración de 120
// informes financieros y la construcción de esta academia. Datos ficticios.
// Fuentes verificadas el 2026-12-08:
// - Anthropic · Effective context engineering for AI agents (29-09-2025): ingeniería de contexto frente a ingeniería de prompts; la
//   precisión cae al crecer el contexto («context rot», presupuesto de atención); el menor conjunto de tokens con más señal; carga «justo
//   a tiempo» frente a precarga (Claude Code: CLAUDE.md precargado y archivos con glob/grep); tres técnicas para tareas largas:
//   compactación (riesgo de perder detalles; limpiar resultados de herramientas, la forma más segura), notas estructuradas fuera del
//   contexto y subagentes que devuelven resúmenes de 1.000-2.000 tokens.
// - Anthropic · Effective harnesses for long-running agents (26-11-2025): sesiones sin memoria; agente inicializador + agente de
//   trabajo; claude-progress.txt, lista de funcionalidades en JSON con «passes» (más de 200 en el ejemplo), init.sh y git; una
//   funcionalidad cada vez; rutina de arranque; fallos: hacerlo todo de golpe, dar por terminado antes de tiempo, dejar estado roto.
// - Claude Docs · Context windows (1M tokens en los modelos actuales; la precisión baja al crecer), Context editing (beta: limpiar
//   resultados de herramientas con trigger, keep, exclude_tools y clear_at_least; invalida la caché), Compaction (beta; bajo demanda
//   recomendada) y Memory tool (estable; herramienta de cliente sobre /memories en tu almacenamiento; validar rutas, no guardar datos
//   sensibles, limitar tamaño y caducar).
// - Claude Code · Memory, Context window, Commands, Costs: tipos de memoria (gestionada, usuario, proyecto, local, rules, memoria
//   automática); CLAUDE.md llega como mensaje de usuario, sin garantía de cumplimiento; menos de 200 líneas; /compact con foco;
//   compactación automática; qué sobrevive a la compactación; /clear entre tareas no relacionadas; /context para ver el uso.
window.LECCIONES_V5['06-11'] = {
  id: '06-11', modulo: '06', orden: 6, formato: 7,
  titulo: 'Contexto y memoria en tareas largas',
  subtitulo: 'Qué entra en el contexto, cómo se compacta, qué se guarda fuera y cómo trabaja un agente durante días sin perder el hilo',
  minutos: 46, minPractica: 45, dominios: ['D2', 'D5'],
  aprender: [
    ['Gestionar el contexto como un recurso', 'Por qué más contexto no es mejor, qué lo llena en un agente y cómo cargar solo lo necesario, cuando hace falta.'],
    ['Elegir la técnica', 'Compactar, limpiar resultados, notas fuera del contexto, memoria o subagentes: qué conserva cada una y qué arriesga.'],
    ['Diseñar trabajo de varios días', 'Archivo de progreso, lista de funcionalidades, una cosa cada vez y rutina de arranque de cada sesión.'],
  ],

  apertura: {
    encargo: [
      'Una gestora te pide un agente que investigue durante toda una mañana el sector de energías renovables: 40 empresas, sus informes, sus noticias y la regulación. A las dos horas, el agente empieza a repetir búsquedas, confunde cifras de empresas parecidas y olvida la instrucción de no incluir rumores.',
      'El modelo tiene un contexto de un millón de tokens, así que «cabe». El problema no es el tamaño. Un agente que trabaja horas o días necesita que alguien decida <strong>qué entra en su contexto, qué sale y qué se guarda fuera</strong>. Esa disciplina se llama <strong>ingeniería de contexto</strong>, y es la diferencia entre una demo de diez minutos y un sistema que aguanta una semana.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'El agente empieza a confundir cifras a las dos horas. ¿Qué harías primero?',
        o: [
          ['Usar un modelo con más contexto', false, 'El contexto ya cabe: el problema es que, cuanto más lleno, peor recuerda. Sesión 1.'],
          ['Sacar del contexto lo que ya no hace falta y guardar fuera lo que debe sobrevivir', true, 'Limpiar resultados antiguos, compactar con foco y escribir las reglas y el avance en archivos. Sesiones 2 y 3.'],
          ['Repetir la instrucción de no incluir rumores cada diez minutos', false, 'Parchea un síntoma y llena aún más el contexto.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Un recurso finito', minutos: 11,
      recuerda: { h: 'justo',
        p: 'Te ofrecen un modelo con un millón de tokens de contexto: «así le cabe todo». Según 01.3, ¿es buena idea meterle todo?',
        r: 'No: el contexto justo es el conjunto más pequeño que consigue el resultado. Lo que sobra resta precisión, aunque quepa.' },
      titulo: 'El contexto es un recurso finito, aunque quepa',
      pregunta: '¿Por qué un agente rinde peor cuanto más lleva trabajando?',
      problema: 'A las dos horas, el contexto del agente de renovables tiene 300.000 tokens: 80 búsquedas, 25 informes leídos y cientos de resultados de herramientas que ya no importan.',
      idea: [
        'Anthropic llama <strong>ingeniería de contexto</strong> a la evolución de la ingeniería de prompts. Ya no se trata solo de escribir buenas instrucciones, sino de decidir, en cada paso, <strong>qué conjunto de información ve el modelo</strong>: instrucciones, herramientas, datos, historial y resultados. El principio es encontrar <strong>el menor conjunto de información con más señal</strong> que consigue el resultado.',
        'La razón es medible. Al crecer el contexto, la precisión y la capacidad de recordar bajan, aunque el modelo tenga ventana de sobra (<strong>context rot</strong>). Cada dato nuevo consume parte de un presupuesto de atención. Por eso los agentes modernos no lo cargan todo al principio: guardan <strong>referencias ligeras</strong> (rutas, consultas, enlaces) y cargan el contenido con sus herramientas <strong>justo cuando lo necesitan</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Precargar o cargar cuando haga falta', ancho: 680, cab: ['', 'Precargar', 'Justo a tiempo'], filas: [
        ['Qué es', 'Meter los datos en el contexto al empezar', 'Guardar referencias y cargar con herramientas cuando se necesita'],
        ['Ventaja', 'Rápido y sin pasos extra', 'Contexto pequeño y siempre relevante'],
        ['Riesgo', 'Contexto lleno de lo que no se usa', 'Más lento; puede perderse si no sabe dónde mirar'],
        ['Ejemplo', 'CLAUDE.md del proyecto', 'Buscar el informe de una empresa solo cuando toca'],
      ] },
      porDentro: [
        'Los modelos relacionan cada elemento del contexto con todos los demás: con el doble de contexto hay cuatro veces más relaciones que atender. Además, en su entrenamiento ven menos secuencias muy largas que cortas. El resultado es una degradación gradual, no un muro: no falla de golpe al llegar a un número, sino que va perdiendo finura.',
        'Lo habitual es un <strong>híbrido</strong>. Claude Code precarga el CLAUDE.md del proyecto, que es corto y siempre útil, y busca los archivos con sus herramientas cuando los necesita. El consejo de Anthropic: hacer lo más simple que funcione.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Te adjunto los 40 informes anuales: analiza el sector».',
         '«En informes/ hay 40 informes anuales, uno por empresa (indice.csv: empresa, archivo, año). Léelos solo cuando necesites un dato concreto. Guarda cada conclusión con su fuente en notas/sector.md».',
         'referencias y carga cuando hace falta, en lugar de 40 documentos en el contexto desde el principio.'],
      ] },
      dilo: {
        termino: 'Ingeniería de contexto', en: 'context engineering',
        define: 'Disciplina de decidir, en cada paso de un sistema con IA, qué información entra en el contexto del modelo (instrucciones, herramientas, datos, historial y resultados), para lograr el resultado con el menor conjunto de información con más señal.',
        equipo: 'No se trata de darle todo a la IA, sino solo lo que necesita en cada momento.',
        tecnico: 'Curación del contexto por iteración: recuperación justo a tiempo, limpieza de resultados de herramientas, compactación y memoria externa, contra la degradación por contexto largo.',
        direccion: 'Diseñamos qué información ve la IA en cada paso: es lo que hace que un agente aguante tareas largas sin perder calidad.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Precargar o cargar justo a tiempo?',
          cajas: ['Precargar', 'Justo a tiempo'],
          items: [
            ['Las cinco reglas de estilo que se aplican a todos los informes', 0, 'Corto y útil siempre.'],
            ['Los 300 contratos de proveedores de la empresa', 1, 'Solo se necesita el que toca en cada momento.'],
            ['El diccionario de las 12 columnas de la exportación', 0, 'Pequeño y necesario en casi cada paso.'],
            ['El histórico de 5 años de noticias del sector', 1, 'Enorme: se busca lo relevante cuando haga falta.'],
          ] },
      ],
      llevate: 'Más contexto no es mejor, aunque quepa. El menor conjunto con más señal: lo corto y siempre útil, precargado; lo grande, por referencia y cuando haga falta.',
    },
    {
      id: 's2', corto: 'Compactar y limpiar', minutos: 11,
      titulo: 'Compactar, limpiar y empezar de cero',
      pregunta: '¿Qué hacer cuando el contexto se llena en mitad de una tarea?',
      problema: 'El agente de renovables lleva 80 búsquedas. Necesita seguir trabajando, pero sin arrastrar todo lo que ya no importa.',
      idea: [
        'Hay tres herramientas, de más suave a más drástica. <strong>Limpiar resultados de herramientas</strong> antiguos: el agente ya usó lo que traían; según Anthropic, es la forma más segura de compactar. <strong>Compactar</strong>: resumir la conversación y seguir desde el resumen. <strong>Empezar de cero</strong>: una conversación nueva cuando cambias de tarea.',
        'En Claude Code, <code>/compact</code> resume la conversación y admite un foco («/compact céntrate en las cifras ya verificadas»). Además compacta solo cuando se acerca al límite, y <code>/clear</code> empieza de cero entre tareas que no tienen relación, conservando CLAUDE.md y la memoria. En la API, la <strong>compactación en el servidor</strong> y la <strong>edición de contexto</strong> (limpiar resultados antiguos con reglas de cuándo y cuántos conservar) existen, pero están en beta.',
      ],
      porDentro: [
        'El riesgo de compactar es <strong>perder un detalle sutil</strong> que importará más tarde: una instrucción dicha de pasada, una excepción. Al compactar, Claude Code vuelve a leer CLAUDE.md, las reglas y la memoria automática, y los últimos archivos que se tocaron; lo que solo estaba en la conversación puede perderse. La consecuencia práctica: <strong>lo que debe sobrevivir, en archivos, no en la conversación</strong>.',
        'Limpiar resultados de herramientas en la API rompe la caché del prompt a partir de lo limpiado. Por eso se configura con un mínimo de tokens a liberar: limpiar poco y a menudo puede salir más caro que no limpiar.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Seguir trabajando hasta que el contexto se llene y confiar en el resumen automático.',
         'La regla «nada de rumores» y las cifras verificadas, en notas/reglas.md y notas/cifras.md desde el principio. Antes de compactar: «/compact céntrate en las empresas ya analizadas, las cifras verificadas con su fuente y las 12 pendientes». Al cambiar de sector: /clear.',
         'lo crítico vive en archivos, el resumen lleva un foco y cada tarea nueva empieza limpia.'],
      ] },
      dilo: {
        termino: 'Compactación', en: 'compaction',
        define: 'Sustitución de la parte antigua de una conversación por un resumen, para liberar contexto y continuar la tarea. Puede perder detalles que solo estaban en la conversación.',
        equipo: 'Cuando la conversación se alarga, la resumimos y seguimos; lo importante lo tenemos ya escrito en archivos.',
        tecnico: 'Compactación con instrucciones de foco, limpieza de resultados de herramientas como forma ligera y estado crítico persistido fuera de la ventana para que sobreviva al resumen.',
        direccion: 'El agente puede trabajar horas sin degradarse porque resumimos lo pasado y guardamos lo importante.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Has terminado el análisis de renovables y ahora vas a revisar un contrato que no tiene nada que ver. ¿Qué haces?',
          o: [
            ['/compact y sigues', false, 'Arrastrarías un resumen de renovables que no sirve para el contrato.'],
            ['/clear y empiezas la tarea nueva', true, 'Tareas sin relación, contexto limpio; CLAUDE.md y la memoria se conservan.'],
            ['Sigues en la misma conversación', false, 'El contexto antiguo cuesta tokens en cada mensaje y resta precisión.'],
          ] },
      ],
      llevate: 'Limpiar resultados, compactar con foco o empezar de cero. Lo que debe sobrevivir a un resumen, escrito en archivos.',
    },
    {
      id: 's3', corto: 'Memoria', minutos: 12,
      recuerda: { h: 'sitio',
        p: 'Una regla del proyecto («nunca incluir rumores») está solo en la conversación. Según 03.1, ¿dónde debería vivir?',
        r: 'En el sitio más estrecho que no te obligue a repetirla, y en uno solo: aquí, la memoria del proyecto (CLAUDE.md o una regla), no la conversación.' },
      titulo: 'Memoria fuera del contexto: notas, CLAUDE.md y herramienta de memoria',
      pregunta: '¿Dónde se guarda lo que el agente debe recordar entre sesiones?',
      problema: 'Una academia quiere un tutor con IA que recuerde, semana a semana, en qué se atasca cada alumno. Y el agente de renovables necesita recordar mañana lo que descubrió hoy.',
      idea: [
        'La técnica general es la de las <strong>notas estructuradas</strong>: el agente escribe fuera del contexto lo que debe conservar (un NOTES.md, una lista de tareas, un registro de decisiones) y lo vuelve a leer cuando lo necesita. Es lo que hace sobrevivir el trabajo a la compactación y al cambio de sesión.',
        'Cada plataforma tiene su forma. En Claude Code, <strong>CLAUDE.md</strong> (de la organización, tuyo, del proyecto o local), las <strong>reglas</strong> de .claude/rules/ y la <strong>memoria automática</strong>, donde Claude anota lo que aprende de ti y del proyecto. En la API, la <strong>herramienta de memoria</strong>: el modelo pide crear, leer o editar archivos de un directorio /memories, y <strong>tu sistema los guarda</strong>, donde y como tú decidas (por ejemplo, una carpeta por alumno).',
      ],
      porDentro: [
        'Dos matices de arquitecto. Primero, el CLAUDE.md llega al modelo como un mensaje más, no como una orden del sistema, así que no garantiza el cumplimiento. La documentación recomienda menos de 200 líneas, concretas y comprobables, y lo que debe pasar siempre en un momento fijo (antes de cada commit) como un hook, no como texto. Segundo, la herramienta de memoria la ejecuta tu código: tú respondes de su seguridad.',
        'La memoria es un riesgo de seguridad y de datos. La documentación de la herramienta de memoria avisa de que una ruta maliciosa como /memories/../../secretos.env puede salirse del directorio: hay que validar cada ruta. Recomienda también no guardar información sensible, limitar el tamaño y borrar lo que lleva mucho tiempo sin usarse. En el tutor de la academia, además, son datos de alumnos: finalidad, mínimo necesario y caducidad (lección 08.1).',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La memoria del tutor de la academia',
        situacion: 'Tutor con la API para 300 alumnos de un curso de Excel. Datos ficticios.',
        decisiones: [
          ['¿Qué recuerda?', 'Solo lo pedagógico: temas superados, errores frecuentes y próximo objetivo. Nada de notas de evaluación ni datos personales más allá de un código de alumno.'],
          ['¿Dónde?', 'Herramienta de memoria con un directorio por alumno en el almacenamiento de la academia; el código impide leer o escribir fuera del directorio de ese alumno.'],
          ['¿Cuánto tiempo?', 'Hasta 6 meses después del fin del curso; después, borrado automático.'],
          ['¿Qué controla el código?', 'Rutas canónicas dentro del directorio, tamaño máximo por archivo y ninguna escritura de datos que parezcan identificadores personales.'],
        ],
        resultado: { nombre: 'Memoria de un alumno · /memories/A-0417/progreso.md',
          texto: '# Alumno A-0417 · Excel intermedio\nSuperado: referencias absolutas, BUSCARX básico.\nSe atasca en: tablas dinámicas con campos calculados (3 intentos, confunde campo y elemento calculado).\nQué le funcionó: un ejemplo con datos de ventas por tienda.\nPróximo objetivo: campo calculado de margen en una tabla dinámica.\nÚltima actualización: 2026-12-05' },
        clave: 'memoria mínima y útil para la tarea, aislada por usuario y controlada por el código que la guarda, con caducidad.' },
      dilo: {
        termino: 'Memoria del agente', en: 'agentic memory',
        define: 'Información que un agente guarda fuera de su ventana de contexto (archivos de notas, CLAUDE.md, herramienta de memoria) y vuelve a leer en sesiones posteriores o tras una compactación.',
        equipo: 'Lo que el agente debe recordar mañana lo deja escrito hoy, en un sitio que controlamos.',
        tecnico: 'Memoria persistente fuera del contexto con aislamiento por usuario, validación de rutas, límites de tamaño y caducidad; las reglas que deben cumplirse siempre, como hooks.',
        direccion: 'El sistema recuerda lo útil entre sesiones, con datos mínimos y borrado automático.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'La implementación de la herramienta de memoria de un asistente de managers tiene tres fallos.',
          lineas: [
            'Directorio: /memories/{id_manager}/ para cada manager.',
            'Rutas: se aceptan tal como las envía el modelo.',
            'Contenido permitido: preferencias de informe y temas en curso.',
            'También se guardan las evaluaciones de desempeño que comente el manager, para dar contexto.',
            'Tamaño: sin límite.',
            'Archivos sin uso en 6 meses: se borran.',
          ],
          fallos: [
            [1, 'Aceptar rutas sin validar permite salirse del directorio (/memories/../../) y leer o escribir lo que no debe.', 'Ruta canónica dentro del directorio del manager; rechazar ../ y sus variantes codificadas.'],
            [3, 'Datos de desempeño de empleados en una memoria de asistente: dato sensible sin necesidad.', 'Solo preferencias y temas; nada de datos personales de terceros.'],
            [4, 'Sin límite de tamaño, la memoria crece y llena el contexto al leerla.', 'Tamaño máximo por archivo y lectura por partes.'],
          ] },
      ],
      llevate: 'Lo que debe sobrevivir, en notas fuera del contexto. CLAUDE.md corto y concreto, y lo obligatorio como hook. Una herramienta de memoria es código tuyo: valida rutas, guarda lo mínimo y pon caducidad.',
    },
    {
      id: 's4', corto: 'Tareas de días', minutos: 12,
      titulo: 'Trabajar durante días: progreso, lista y una cosa cada vez',
      pregunta: '¿Cómo trabaja un agente en un proyecto que dura muchas sesiones?',
      problema: 'Un departamento financiero quiere migrar con Claude Code sus 120 informes de Excel a un modelo de datos único con Power BI. Son semanas de trabajo, decenas de sesiones, y cada sesión empieza sin recordar la anterior.',
      idea: [
        'Anthropic describe dos fallos típicos de un agente en un proyecto largo: intentar <strong>hacerlo todo de golpe</strong>, quedarse sin contexto a mitad y dejar algo a medias sin documentar; o, más adelante, ver mucho avance y <strong>declarar el trabajo terminado</strong> antes de tiempo. Su remedio es un andamiaje sencillo: una primera sesión <strong>inicializadora</strong> que prepara el proyecto, y sesiones de trabajo que avanzan <strong>una funcionalidad cada vez</strong>.',
        'La inicializadora crea tres cosas: una <strong>lista de funcionalidades</strong> en JSON, cada una con sus pasos de comprobación y un campo «pasa» en falso; un <strong>archivo de progreso</strong>; y el repositorio git con un primer commit. Cada sesión de trabajo empieza con la misma <strong>rutina</strong>: comprobar dónde está, leer el progreso y el historial de git, comprobar que lo anterior funciona y elegir la siguiente funcionalidad pendiente. Termina con un commit y el progreso actualizado.',
      ],
      porDentro: [
        'La lista va en JSON y no en texto libre porque, según Anthropic, el modelo tiende menos a reescribirla o alterarla. Las sesiones solo pueden cambiar el campo «pasa», y solo tras comprobarlo. En su ejemplo, una aplicación con más de 200 funcionalidades, la verificación mejoró mucho cuando el agente probó cada una como lo haría un usuario y no solo con pruebas unitarias.',
        'Esta academia se construye exactamente así: CLAUDE.md con las reglas, planes en docs/, una bitácora y la memoria con las preferencias del alumno, git con un commit por paso y pruebas automáticas antes de publicar. La conversación que la construye se ha compactado varias veces; el trabajo no se pierde porque lo importante vive en archivos, no en la conversación.',
      ],
      recorrido: {
        titulo: 'La migración de 120 informes, sesión a sesión',
        situacion: 'Departamento financiero ficticio. Claude Code con datos de prueba anonimizados; el modelo de Power BI lo valida el equipo de control de gestión.',
        pasos: [
          ['Tú', 'Encargo de la sesión inicializadora',
            'Esta es la sesión 1 de un proyecto de varias semanas: migrar 120 informes de Excel (en informes_origen/) a un modelo de datos único.\nNo migres nada todavía. Prepara el proyecto:\n1. Lee informes_origen/ y crea funcionalidades.json: una entrada por informe con { "id", "informe", "medidas": [...], "pasos_comprobacion": [...], "pasa": false }. Los pasos de comprobación deben cuadrar al céntimo con el Excel original.\n2. Crea progreso.md con: objetivo, decisiones tomadas, cómo arrancar el entorno y «siguiente paso».\n3. Crea arrancar.sh, que prepara el entorno y ejecuta las comprobaciones.\n4. git init y primer commit.\nReglas para todas las sesiones (escríbelas en CLAUDE.md): una funcionalidad por sesión; solo puedes cambiar el campo "pasa" y solo después de comprobarlo; nunca borres ni edites pasos de comprobación.',
            'La primera sesión no produce nada visible y es la más importante: convierte un encargo enorme en una lista comprobable.'],
          ['Claude', 'Extracto de funcionalidades.json',
            '[\n  { "id": "INF-001", "informe": "Cuenta de resultados mensual", "medidas": ["Ventas netas", "Margen bruto", "EBITDA"],\n    "pasos_comprobacion": ["Ventas netas de marzo = Excel (celda C14) al céntimo", "EBITDA acumulado = suma de los 12 meses"], "pasa": false },\n  { "id": "INF-002", "informe": "Desviaciones de gasto por centro", "medidas": ["Gasto real", "Presupuesto", "Desviación %"],\n    "pasos_comprobacion": ["Desviación del centro 410 = Excel al 0,1 %"], "pasa": false }\n]',
            'Cada funcionalidad dice cómo se comprueba. Sin eso, «pasa» sería una opinión del agente.'],
          ['Tú', 'Rutina de arranque de cada sesión de trabajo',
            'Antes de nada:\n1. Muéstrame en qué carpeta estás; no edites fuera de ella.\n2. Lee progreso.md y las últimas 20 entradas de git log.\n3. Ejecuta arrancar.sh y confirma que las funcionalidades marcadas como "pasa" siguen pasando. Si alguna falla, arréglala antes que nada.\n4. Elige la primera funcionalidad con "pasa": false y dime cuál.\nDespués: impleméntala, compruébala con sus pasos, marca "pasa": true solo si todos cuadran, haz commit y actualiza progreso.md con lo hecho y el siguiente paso.',
            'Esta rutina es la memoria del proyecto: cada sesión reconstruye el contexto desde archivos, en minutos y sin depender de lo que recuerde.'],
          ['Claude', 'Cierre de la sesión 14 (progreso.md, extracto)',
            '## Sesión 14 · 2026-12-03\nHecho: INF-017 (rotación de inventario). Comprobado: 3 de 3 pasos cuadran.\nDecisión: las devoluciones se restan en la tabla de hechos, no en la medida (el Excel original lo hacía en una hoja aparte).\nProblema abierto: INF-018 usa un tipo de cambio manual; pedir la fuente a control de gestión.\nSiguiente paso: INF-019.\nEstado: 17 de 120 pasan.',
            'Fíjate en «17 de 120»: es la vacuna contra declarar la migración terminada a mitad.'],
          ['Persona', 'Revisión semanal del equipo de control de gestión',
            'Revisa 3 informes migrados al azar contra el Excel y aprueba la decisión sobre devoluciones. Responde a la pregunta del tipo de cambio.',
            null],
        ],
        clave: 'una sesión inicial que convierte el encargo en una lista comprobable, una funcionalidad por sesión, una rutina de arranque que reconstruye el contexto desde archivos y un estado («17 de 120») que nadie puede maquillar.',
      },
      dilo: {
        termino: 'Andamiaje para tareas largas', en: 'long-running agent harness',
        define: 'Estructura de archivos y rutinas (lista de funcionalidades comprobables, archivo de progreso, control de versiones y rutina de arranque) que permite a un agente avanzar durante muchas sesiones sin memoria entre ellas.',
        equipo: 'Cada sesión del agente empieza leyendo dónde lo dejó y termina dejando escrito qué hizo y qué sigue.',
        tecnico: 'Sesión inicializadora + sesiones incrementales: feature list en JSON con passes, progress log, git por funcionalidad y verificación de extremo a extremo antes de avanzar.',
        direccion: 'Un proyecto de semanas avanza de forma medible, informe a informe, y en todo momento sabemos cuántos están terminados y comprobados.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la rutina de arranque de una sesión de trabajo.',
          pasos: [
            ['Comprobar la carpeta de trabajo', 'y no salirse de ella.'],
            ['Leer el progreso y el historial de git', 'qué se hizo y qué sigue.'],
            ['Comprobar que lo que ya pasaba sigue pasando', 'antes de tocar nada nuevo.'],
            ['Elegir la siguiente funcionalidad pendiente', 'una sola.'],
            ['Implementar, comprobar, hacer commit y actualizar el progreso', 'y solo entonces marcar «pasa».'],
          ] },
      ],
      llevate: 'Proyectos de días: sesión inicial con lista comprobable, una funcionalidad por sesión, rutina de arranque desde archivos y commit con el progreso al día.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de un CLAUDE.md y unas instrucciones de compactación que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. Un asistente para HRBP que «recuerde todo lo que se habla de cada empleado» entre conversaciones.',
        datos: [
          ['Petición', 'Memoria completa por empleado'],
          ['Datos', 'Conversaciones sobre desempeño, salud y conflictos'],
          ['Marco', 'RGPD: finalidad, minimización y conservación'],
          ['Uso real', 'Preparar reuniones con el contexto del caso'],
        ],
        o: [
          ['Memoria completa por empleado, tal como piden', false, 'Datos sensibles sin finalidad delimitada ni caducidad: riesgo legal y de seguridad.'],
          ['Sin memoria del asistente: el contexto de cada caso sale del sistema de gestión de casos, con sus permisos, cuando se prepara la reunión', true, 'Se carga justo a tiempo y desde la fuente autorizada, sin crear una base paralela de datos sensibles.'],
          ['Memoria completa, pero cifrada', false, 'Cifrar no resuelve la finalidad ni la minimización.'],
        ],
        experto: 'Antes de diseñar una memoria pregunto si hace falta. Aquí el dato ya vive en un sistema con permisos; duplicarlo en la memoria de un asistente crea un riesgo nuevo sin ganar nada.' },
      { tipo: 'escenario', p: 'Escenario 2 · Mercados. Un agente investiga 40 empresas en una mañana y se degrada a las dos horas.',
        datos: [
          ['Partes', '40 empresas independientes'],
          ['Estado', 'Un único contexto de 300.000 tokens'],
          ['Necesidad', 'Una tabla comparativa final'],
          ['Regla', 'Nada de rumores'],
        ],
        o: [
          ['Compactar cada hora y seguir', false, 'Ayuda, pero cada resumen arriesga detalles de 40 empresas en el mismo contexto.'],
          ['Un subagente por empresa con contexto limpio que devuelve una ficha corta; la regla en CLAUDE.md; las fichas en archivos; la principal compara', true, 'Partes independientes: aislar contextos es mejor que comprimir uno enorme.'],
          ['Un modelo con más contexto', false, 'Ya cabe: el problema es la degradación, no el tamaño.'],
        ],
        experto: 'Elijo la técnica por la forma de la tarea: compactar para conversaciones largas de ida y vuelta, notas para trabajo con hitos y subagentes para investigación con partes independientes.' },
      { tipo: 'escenario', p: 'Escenario 3 · Educación. Construir con Claude Code un curso online de 40 lecciones a lo largo de dos meses.',
        datos: [
          ['Duración', 'Dos meses, decenas de sesiones'],
          ['Riesgo', 'Incoherencias entre lecciones y dar por terminado antes de tiempo'],
          ['Equipo', 'Una diseñadora instruccional revisa'],
          ['Calidad', 'Cada lección con objetivos, actividad y evaluación'],
        ],
        o: [
          ['Una conversación larga con compactación automática', false, 'Dos meses en una conversación: las reglas de estilo y las decisiones se pierden en los resúmenes.'],
          ['Sesión inicial con la lista de 40 lecciones y sus criterios en JSON, guía de estilo en CLAUDE.md, progreso.md, una lección por sesión y revisión semanal', true, 'El andamiaje para tareas largas, aplicado a contenido en lugar de código.'],
          ['40 subagentes en paralelo, uno por lección', false, 'La coherencia entre lecciones se rompe si nadie las ve juntas.'],
        ],
        experto: 'El patrón de las tareas largas no es solo para programar: cualquier proyecto de semanas necesita una lista comprobable, una unidad por sesión y el estado en archivos.' },
      { tipo: 'auditar', p: 'Auditoría · El CLAUDE.md de un proyecto de análisis financiero. Hay cuatro fallos.',
        lineas: [
          '# Proyecto: análisis de rentabilidad por cliente',
          'Datos en datos/ (solo lectura). Definición de margen en docs/definiciones.md.',
          'La clave de la API del proveedor de datos es sk-prov-... (para que no tengas que pedirla).',
          'IMPORTANTE: antes de cada commit, ejecuta siempre las pruebas.',
          'Historia del proyecto: (180 líneas con todo lo que se ha hecho cada semana desde enero).',
          'Cuando termines una tarea, márcala como hecha en progreso.md, aunque no la hayas comprobado, para no perder tiempo.',
        ],
        fallos: [
          [2, 'Un secreto escrito en un archivo que se carga en cada sesión y se comparte con el equipo en git.', 'La clave, en una variable de entorno o un gestor de secretos; nunca en CLAUDE.md.'],
          [3, 'CLAUDE.md llega como un mensaje y no garantiza el cumplimiento: lo que debe pasar siempre antes de un commit es un hook.', 'Hook que ejecuta las pruebas antes de cada commit.'],
          [4, 'La historia ocupa el contexto de cada sesión y reduce la adherencia a lo importante.', 'Historia en progreso.md o en git; CLAUDE.md por debajo de 200 líneas.'],
          [5, 'Marcar como hecho sin comprobar es el fallo de «declarar terminado antes de tiempo».', 'Marcar solo tras pasar los pasos de comprobación.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora estas instrucciones de compactación.',
        original: '/compact',
        modelo: '/compact céntrate en: las 23 empresas ya analizadas con sus cifras verificadas y su fuente; las 17 pendientes; la regla de no incluir rumores; y las dos decisiones de hoy (excluir filiales y usar el último año fiscal cerrado). Descarta el texto de las búsquedas y de los informes leídos.',
        mira: [
          'Qué conservar (cifras con fuente y pendientes).',
          'Las reglas que no pueden perderse.',
          'Las decisiones tomadas.',
          'Qué descartar.',
        ] },
    ],
  },

  practica: [
    ['Haz dieta de contexto (sin gastar tokens)', 'Mira el CLAUDE.md o las instrucciones de un proyecto tuyo: ¿qué es siempre útil, qué debería cargarse cuando haga falta y qué debería ser un hook?', 15],
    ['Prepara un proyecto largo', 'Para un proyecto de varias semanas (de trabajo o personal), escribe la lista de funcionalidades en JSON con sus pasos de comprobación y el progreso.md inicial.', 25],
    ['Opcional: mira tu contexto', 'En Claude Code, usa /context en una sesión larga y anota qué ocupa más espacio.', 10],
  ],
  entregable: {
    titulo: 'La estrategia de contexto y memoria de un agente',
    enunciado: 'Elige un agente o un proyecto largo de cualquiera de tus ámbitos y diseña su estrategia de contexto: qué se precarga y qué se carga justo a tiempo, cuándo se compacta o se limpia y con qué foco, qué se guarda fuera (notas, CLAUDE.md, memoria) con sus controles de seguridad, y, si dura varias sesiones, su andamiaje (lista, progreso y rutina de arranque).',
    entrega: [
      'Tabla de precarga frente a justo a tiempo, con el motivo.',
      'La política de compactación, limpieza y /clear.',
      'La memoria: qué se guarda, dónde, durante cuánto tiempo y con qué controles.',
      'Si es de varias sesiones: la lista de funcionalidades, el progreso inicial y la rutina de arranque.',
    ],
    rubrica: [
      ['Contexto', 'Se carga todo al principio.', 'Lo corto y útil precargado; lo grande, por referencia.', 'Y una estimación de qué ocupa el contexto en el peor momento.'],
      ['Compactación', 'Sin política.', 'Cuándo limpiar, compactar con foco o empezar de cero.', 'Y lo crítico persistido en archivos para que sobreviva al resumen.'],
      ['Memoria', 'Guarda todo, sin límites.', 'Qué, dónde y cuánto tiempo, con lo mínimo necesario.', 'Y controles: rutas, aislamiento por usuario, datos sensibles y caducidad.'],
      ['Tareas largas', 'Todo en una sesión.', 'Lista comprobable, una unidad por sesión y progreso.', 'Y rutina de arranque que comprueba que lo anterior sigue funcionando.'],
    ],
    revisar: 'Actúa como arquitecto de plataformas de agentes que revisa la estrategia de contexto y memoria de un sistema antes de ponerlo en producción. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<estrategia>\n[pega aquí la tabla de contexto, la política de compactación, la memoria y el andamiaje]\n</estrategia>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿qué se perdería en la primera compactación? ¿Qué riesgo de datos ves en la memoria?\nNo rediseñes la estrategia: señala.',
  },

  errores: [
    ['Meterlo todo porque cabe.', 'El menor conjunto con más señal; lo grande, justo a tiempo.'],
    ['Reglas importantes solo en la conversación.', 'En archivos: CLAUDE.md, reglas o notas, que sobreviven al resumen.'],
    ['Memoria sin límites ni controles.', 'Lo mínimo, aislado por usuario, rutas validadas y caducidad.'],
    ['Proyectos de días en una sola conversación.', 'Lista comprobable, una unidad por sesión, progreso y rutina de arranque.'],
  ],
  clave: {
    frases: [
      { cuando: 'Vas a compactar', frase: '/compact céntrate en [cifras verificadas, pendientes, reglas y decisiones].', evita: '/compact a secas en mitad de un análisis.' },
      { cuando: 'Cambias de tarea', frase: '/clear: tarea nueva, contexto limpio.', evita: 'Arrastrar la conversación anterior.' },
      { cuando: 'Una regla debe cumplirse siempre', frase: 'Hook si es un momento fijo; CLAUDE.md corto si es un criterio.', evita: '«IMPORTANTE» en mayúsculas en CLAUDE.md.' },
      { cuando: 'Empieza una sesión de un proyecto largo', frase: 'Lee progreso.md y git log, comprueba lo que ya pasaba y elige una funcionalidad.', evita: '«Sigue donde lo dejamos».' },
    ],
    ejemplos: [
      ['Te adjunto los 40 informes.', 'Los informes están en informes/; léelos cuando necesites un dato y guarda cada conclusión con su fuente en notas/.', 'carga justo a tiempo y notas fuera del contexto.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Una instrucción importante se perdió tras una compactación. ¿Qué cambias?',
        o: [['Compactar menos', false, 'Retrasa el problema.'], ['Llevar la instrucción a un archivo que se vuelve a cargar (CLAUDE.md o una regla)', true, 'Lo que vive en archivos sobrevive al resumen.'], ['Repetirla en cada mensaje', false, 'Llena el contexto.']] },
      { tipo: 'detectar', p: '¿Qué línea de la herramienta de memoria es un riesgo?',
        lineas: ['Un directorio por usuario.', 'Las rutas se usan tal como llegan del modelo.', 'Tamaño máximo por archivo.', 'Borrado tras 6 meses sin uso.'],
        fallo: 1, porque: 'Sin validar, una ruta con ../ sale del directorio.', arreglo: 'Ruta canónica dentro del directorio; rechazar ../ y variantes.' },
    ],
  },
  chuleta: {
    titulo: 'Contexto y memoria en tareas largas',
    puntos: [
      'Más contexto no es mejor, aunque quepa: el menor conjunto con más señal; lo grande, justo a tiempo.',
      'Limpiar resultados, compactar con foco o /clear; lo que debe sobrevivir, en archivos.',
      'Memoria mínima, aislada y con caducidad. Tareas de días: lista comprobable en JSON, una por sesión, progreso y rutina de arranque.',
    ],
    plantilla: 'Rutina de arranque de una sesión de trabajo',
  },
  entrevista: [
    ['¿Qué es la ingeniería de contexto y por qué importa en un agente?',
     'Decidir en cada paso qué información ve el modelo: instrucciones, herramientas, datos, historial y resultados. Importa porque la precisión baja al crecer el contexto aunque haya ventana de sobra, y porque un agente acumula resultados en cada vuelta. Mis herramientas son cargar justo a tiempo con referencias, limpiar resultados antiguos, compactar con foco, guardar el estado fuera del contexto y aislar partes en subagentes.',
     'Que vayas más allá del «prompt» y entiendas la degradación por contexto largo.'],
    ['Un agente pierde instrucciones tras horas de trabajo. ¿Cómo lo resuelves?',
     'Lo que debe sobrevivir no puede vivir solo en la conversación. Llevo las reglas a archivos que se recargan (CLAUDE.md o reglas), y lo que debe cumplirse siempre en un momento fijo, a un hook. Compacto con instrucciones de foco y, si la tarea tiene partes independientes, las aíslo en subagentes. Después lo compruebo con una sesión larga de prueba.',
     'Conocer qué sobrevive a la compactación y cómo se hace persistente lo importante.'],
    ['¿Cómo diseñarías un agente que trabaje en un proyecto durante semanas?',
     'Con el andamiaje que describe Anthropic: una sesión inicializadora que convierte el encargo en una lista de funcionalidades en JSON, cada una con sus pasos de comprobación y un campo «pasa» en falso, un archivo de progreso, un script de arranque y git. Cada sesión sigue una rutina: leer el progreso y el historial, comprobar que lo anterior funciona, elegir una funcionalidad, implementarla, comprobarla de extremo a extremo, hacer commit y actualizar el progreso. Así se evita hacerlo todo de golpe y declararlo terminado antes de tiempo.',
     'Diseño para tareas largas, no solo para demos.'],
    ['¿Qué riesgos tiene dar memoria persistente a un agente?',
     'De seguridad: si la memoria la gestiona tu código, una ruta maliciosa puede salirse del directorio, así que valido cada ruta. De datos: el agente puede guardar información sensible o de terceros, así que limito qué se guarda, aíslo por usuario y pongo caducidad. Y de calidad: una memoria que crece sin límite acaba llenando el contexto. Antes de nada, pregunto si hace falta memoria o si el dato debe cargarse desde su sistema de origen con sus permisos.',
     'Visión de seguridad y protección de datos sobre una función de moda.'],
  ],
  esencial: {
    resumen: [
      'Ingeniería de contexto: el menor conjunto de información con más señal en cada paso; la precisión baja al crecer el contexto, aunque quepa.',
      'Lo corto y siempre útil, precargado; lo grande, por referencia y justo a tiempo.',
      'Limpiar resultados de herramientas, compactar con foco o /clear entre tareas; lo que debe sobrevivir, en archivos.',
      'Memoria fuera del contexto: notas, CLAUDE.md (corto; lo obligatorio, como hook) o herramienta de memoria, con rutas validadas, datos mínimos y caducidad.',
      'Tareas de días: sesión inicial con lista comprobable en JSON, una unidad por sesión, progreso, git y rutina de arranque.',
    ],
    tabla: { titulo: 'Qué técnica según el problema', cab: ['Si…', 'Usa', 'Ojo con'], filas: [
      ['El contexto se llena de resultados que ya se usaron', 'Limpiar resultados de herramientas', 'Rompe la caché: limpia con un mínimo'],
      ['Una conversación larga de ida y vuelta se llena', 'Compactar con foco', 'Detalles que solo estaban en la conversación'],
      ['Cambias a una tarea sin relación', '/clear', 'Nada: CLAUDE.md y la memoria se conservan'],
      ['La tarea tiene partes independientes', 'Subagentes con contexto limpio', 'Coste y síntesis'],
      ['Algo debe recordarse entre sesiones', 'Notas en archivos o herramienta de memoria', 'Datos sensibles, rutas y caducidad'],
      ['El proyecto dura semanas', 'Lista comprobable, progreso y rutina de arranque', 'Declarar terminado antes de tiempo'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Rutina de arranque de una sesión de trabajo', uso: 'Al empezar cada sesión de un proyecto que dura varios días.',
        texto: 'Antes de nada:\n1. Muéstrame en qué carpeta estás; no edites fuera de ella.\n2. Lee progreso.md y las últimas 20 entradas de git log.\n3. Ejecuta [arrancar.sh / las comprobaciones] y confirma que lo marcado como terminado sigue funcionando. Si algo falla, arréglalo antes que nada.\n4. Elige la primera funcionalidad pendiente de funcionalidades.json y dime cuál.\nDespués: impleméntala, compruébala con sus pasos, márcala como "pasa": true solo si todos se cumplen, haz commit y actualiza progreso.md con lo hecho, las decisiones y el siguiente paso.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo de la sesión inicializadora', uso: 'Primera sesión de un proyecto largo.',
        texto: 'Esta es la sesión 1 de un proyecto de [duración]: [objetivo]. No construyas nada todavía. Prepara el proyecto:\n1. Crea funcionalidades.json: una entrada por [unidad de trabajo] con { "id", "descripcion", "pasos_comprobacion": [...], "pasa": false }.\n2. Crea progreso.md con: objetivo, decisiones, cómo arrancar el entorno y siguiente paso.\n3. Crea [arrancar.sh] con la preparación y las comprobaciones.\n4. git init y primer commit.\nEscribe en CLAUDE.md las reglas para todas las sesiones: una funcionalidad por sesión; solo cambiar "pasa" tras comprobarlo; nunca borrar ni editar pasos de comprobación.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Archivo de progreso (progreso.md)', uso: 'Memoria de un proyecto de varias sesiones.',
        texto: '# [Proyecto]\nObjetivo: [una frase]\nCómo arrancar: [comando]\nEstado: [n] de [total] funcionalidades pasan.\n\n## Decisiones\n- [fecha] [decisión] · descartado: [alternativa] · porque [motivo]\n\n## Sesión [n] · [fecha]\nHecho: [funcionalidad] · comprobado: [pasos que cuadran]\nProblemas abiertos: [...]\nSiguiente paso: [...]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Compactar con foco', uso: 'Antes de que la conversación se llene en mitad de una tarea.',
        texto: '/compact céntrate en: [resultados ya verificados, con su fuente]; [lo pendiente]; [las reglas que no pueden perderse]; [las decisiones tomadas hoy]. Descarta [el texto de búsquedas y documentos ya leídos].' },
    ],
  },
  repaso: [
    ['¿Qué es el «context rot»?', 'La pérdida de precisión y de capacidad de recordar a medida que crece el contexto, aunque el modelo tenga ventana de sobra.'],
    ['¿Qué es cargar «justo a tiempo»?', 'Guardar referencias ligeras (rutas, consultas) y cargar el contenido con herramientas solo cuando se necesita.'],
    ['¿Qué sobrevive a una compactación en Claude Code?', 'CLAUDE.md, las reglas y la memoria automática se vuelven a cargar, y se releen los últimos archivos tocados; lo que solo estaba en la conversación puede perderse.'],
    ['¿Por qué una regla obligatoria no debe estar solo en CLAUDE.md?', 'Porque CLAUDE.md llega como un mensaje y no garantiza el cumplimiento: lo que debe pasar siempre en un momento fijo va en un hook.'],
    ['¿Qué tres archivos crea la sesión inicializadora de un proyecto largo?', 'La lista de funcionalidades comprobables en JSON, el archivo de progreso y el script de arranque, más el repositorio git.'],
  ],
  masAlla: [
    ['En la API', 'La compactación en el servidor (bajo demanda o al llegar a un umbral de tokens) y la edición de contexto (limpiar resultados de herramientas antiguos con reglas de cuándo, cuántos conservar y cuáles nunca limpiar) están en beta. La herramienta de memoria es estable y se combina con ellas: el contexto activo se mantiene pequeño y la memoria guarda lo que debe sobrevivir. Contrasta la documentación antes de diseñar con ellas.'],
    ['Ver el contexto', 'En Claude Code, /context muestra qué ocupa el contexto y qué archivos de memoria se han cargado, y /memory permite editar CLAUDE.md y la memoria automática.'],
    ['Lo que conecta con otros temas', 'Los subagentes (lección 06.5) son también una técnica de contexto: exploran con decenas de miles de tokens y devuelven un resumen de uno o dos miles. La memoria de Claude.ai y los proyectos se tratan en el bloque Claude a fondo.'],
  ],
  glosario: [
    ['Ingeniería de contexto', 'Decidir en cada paso qué información ve el modelo.'],
    ['Context rot', 'Degradación de la precisión al crecer el contexto.'],
    ['Justo a tiempo', 'Cargar el contenido con herramientas solo cuando se necesita, a partir de referencias.'],
    ['Compactación', 'Resumir la parte antigua de la conversación para seguir trabajando.'],
    ['Herramienta de memoria', 'Herramienta de la API con la que el modelo guarda y lee archivos en un almacenamiento que controla tu sistema.'],
    ['Lista de funcionalidades', 'Archivo con cada unidad de trabajo, sus pasos de comprobación y si pasa o no.'],
  ],
  fuentes: [
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Claude Docs · Context editing', 'https://platform.claude.com/docs/en/build-with-claude/context-editing'],
    ['Claude Docs · Memory tool', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool'],
    ['Claude Code · Memory', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Context window', 'https://code.claude.com/docs/en/context-window'],
  ],
};
