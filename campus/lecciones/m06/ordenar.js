// VERIFICADO 2026-12-11 (web): CLAUDE.md se carga al empezar y las instrucciones concretas se cumplen mejor (memory); reglas de permiso que impiden editar rutas (best-practices/permissions). Los subagentes propios también cargan el CLAUDE.md del proyecto (sub-agents), pero repetir las reglas en el encargo sigue siendo buena práctica.
// Tema 12.6 (módulo 06, id 06-14) · Ordenar lo que producen los agentes: carpetas, nombres, borradores y entregables — FORMATO 10, tema nuevo (2026-12-11).
// Cuatro lecciones: el mapa de carpetas y los nombres, borradores y entregables (con la mini oficina), dónde lee las reglas el agente, y limpiar, proteger y recuperar.
// Analogía única y visible: el archivador de la mini oficina, con un cajón para cada cosa y una etiqueta en cada cajón.
// Supone lo explicado en 12.1-12.3 (agente, subagente, orquestador, mini oficina), 12.4 (la nota de encargo) y 12.5 (las notas de relevo), y en 2.5 (repositorio y commit) y 2.7 (carpetas y CLAUDE.md).
// Caso: el informe mensual de rotación (bajas) montado por tres subagentes. Datos: todos ficticios.
// HÁBITO nuevo propuesto: «Cada cosa en su carpeta» (todo archivo que crea un agente tiene su cajón, su nombre con fecha y su estado: borrador o entregable). Puede nacer en la lección 'l1'.
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/memory
//   1. CLAUDE.md es un archivo de texto con instrucciones del proyecto que Claude Code lee al empezar cada sesión.
//   2. Las instrucciones cortas y concretas se cumplen mejor que las largas y vagas (recomendación de la documentación).
//   3. Si los subagentes cargan o no el CLAUDE.md del proyecto: NO afirmado en el tema; por eso se aconseja repetir las reglas de carpeta en la nota de encargo de cada subagente.
// B) https://code.claude.com/docs/en/sub-agents
//   4. Un subagente trabaja con su propio contexto y devuelve un resultado a la conversación principal; escribir su informe en un archivo (informes/) es una práctica de este tema, no una función propia de Claude Code.
// C) https://code.claude.com/docs/en/settings (permisos)
//   5. Los permisos de Claude Code pueden impedir editar rutas concretas (reglas allow / ask / deny). El tema solo dice, sin sintaxis, que «un permiso impide y una instrucción pide».
// D) https://git-scm.com/docs/gitignore
//   6. Git ignora los archivos que se listan en .gitignore; un archivo que Git ya sigue no se ignora por añadirlo después (ya visto en 2.5).
// E) Sin fuente (convención de este tema, no norma): los nombres de carpeta (entrada/, trabajo/, entregables/, informes/, notas/, archivo/) y la fecha primero en formato AAAA-MM son una propuesta de la academia.
// Vídeo: ninguno (no hay ID verificado que cumpla el criterio de calidad).
window.LECCIONES_V5['06-14'] = {
  id: '06-14',
  modulo: '06',
  orden: 6,
  formato: 10,
  etiqueta: '12.6',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Ordenar lo que producen los agentes: carpetas, nombres, borradores y entregables',
  subtitulo: 'Un cajón para cada cosa, nombres que se ordenan solos, quién decide qué sale como definitivo y cómo limpiar sin perder nada ni dejar datos personales por ahí',
  minutos: 50,
  dominios: ['D1', 'D4'],
  portada: {
    podras: [
      'Preparar la carpeta de un proyecto con agentes para que cada archivo tenga su sitio.',
      'Poner nombres que se ordenan solos y que dicen la fecha y la versión, sin «final_final2».',
      'Distinguir un borrador de un entregable y decidir quién puede convertir uno en otro.',
      'Escribir un bloque de «Reglas de la carpeta» para pegarlo en las instrucciones del proyecto o en la nota de encargo de un agente.'
    ],
    porque: 'Un agente puede crear decenas de archivos en una hora. Si nadie pone orden, a la semana no sabes cuál es la versión buena, qué cifras salieron de qué datos ni quién escribió qué. En una empresa eso cuesta tiempo, errores y, con datos de personas, un problema de privacidad. El orden es parte del diseño, no una limpieza final.',
    requisitos: [
      'Haber visto 12.1 a 12.5: agente, subagente, la mini oficina, la nota de encargo y las notas de relevo.',
      'Saber qué es una carpeta, un repositorio y un commit (2.5 y 2.7).'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su archivador: la estructura de carpetas, la convención de nombres y el bloque de reglas que todo agente del proyecto recibe.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'El archivador: un cajón para cada cosa',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuando la carpeta se llena sola',
          texto: [
            'Imagina el informe mensual de rotación (las bajas de la plantilla) montado por tres subagentes. Cada uno deja sus cifras, un par de borradores, un registro de lo que hizo y algún archivo temporal. En un mes tienes 40 archivos en una sola carpeta.',
            'Pasan cosas concretas: no sabes cuál es la versión buena, borras sin querer lo que otro necesitaba y nadie recuerda de qué exportación salió cada cifra. Un agente produce más archivos y más rápido que tú, así que el desorden llega antes.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tres subagentes dejan sus archivos en una sola carpeta. ¿Cuál es el riesgo más serio?',
            o: [
              ['Que la carpeta ocupe mucho espacio en el disco', false, 'Los archivos de texto pesan muy poco; el problema no es el espacio, es el orden.'],
              ['Que no sepas cuál es la versión buena ni de dónde salió cada cifra', true, 'Un informe sin origen comprobable no se puede defender ante dirección: ese es el coste real del desorden.'],
              ['Que los agentes se enfaden y trabajen peor', false, 'Un agente no se enfada; lo que ocurre es que tú pierdes el hilo y envías una versión equivocada.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un cajón para cada cosa',
          texto: [
            'La solución es la de cualquier oficina: un archivador con cajones etiquetados. En un proyecto de agentes, cada cajón es una carpeta con una sola función, y el agente sabe en cuál leer y en cuál escribir.',
            'Esta es una propuesta sencilla, la tuya puede variar, pero siempre con la misma lógica: lo que entra, lo que se trabaja, lo que sale, lo que cuenta cada subagente y lo que ya no se usa.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['entrada/', 'Los datos de partida. Solo se leen: nadie los cambia.'],
              ['trabajo/', 'Borradores y datos intermedios. Aquí se puede probar y equivocarse.'],
              ['entregables/', 'Lo definitivo, lo que sale hacia otras personas.'],
              ['informes/', 'El informe corto que deja cada subagente al terminar.'],
              ['notas/', 'Las notas de relevo (12.5) para retomar el trabajo.'],
              ['archivo/', 'Lo viejo que quieres conservar pero ya no usas.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La entrada se lee, nunca se toca',
          texto: [
            'La carpeta de entrada guarda tus datos de partida, por ejemplo la exportación ficticia de bajas del mes. Se queda <strong>solo de lectura</strong> (<em>read-only</em>): los agentes la leen, pero no la modifican ni la borran.',
            'Si un agente «arregla» un dato en la entrada, pierdes el original y no puedes comprobar si el arreglo era correcto. Si necesita una versión limpia, la guarda en trabajo/ y tú comparas las dos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué cajón va cada archivo del informe de rotación?',
            cajas: ['entrada/', 'trabajo/', 'entregables/', 'informes/'],
            items: [
              ['bajas-ejemplo.csv, la exportación ficticia del mes', 0, 'Es el dato de partida: se lee y no se cambia.'],
              ['Una tabla de tasas a medias, con una columna por revisar', 1, 'Es un resultado intermedio que aún se puede cambiar.'],
              ['El resumen de media página que ya aprobaste y va a dirección', 2, 'Lo definitivo, revisado por una persona, vive aparte de lo provisional.'],
              ['La nota corta del analista: qué hizo, qué no pudo comprobar', 3, 'Es el informe de un subagente al terminar su trabajo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Nombres que se ordenan solos',
          texto: [
            'Un buen nombre se lee y se ordena. Regla práctica: <strong>fecha primero</strong> en formato año-mes (2026-11), luego el tema, el tipo y la versión. Como la fecha va delante, el ordenador los pone en fila cronológica sin que hagas nada.',
            'La versión se numera (v1, v2, v3) y no se escribe «final», «final2» ni «bueno»: esos nombres se rompen en cuanto hay una versión más. Y sin espacios ni tildes, para que no den problemas en otro ordenador.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Un nombre de archivo, por piezas',
          intro: 'Este nombre dice de un vistazo qué es, de qué mes y en qué versión va.',
          partes: [
            ['2026-11', 'Fecha', 'Año y mes del informe. Va primero para que los archivos se ordenen por fecha.'],
            ['-rotacion', 'Tema', 'De qué trata, en una palabra, sin espacios ni tildes.'],
            ['-resumen', 'Tipo', 'Qué clase de archivo es: resumen, tasas, informe, nota.'],
            ['-v2', 'Versión', 'Segunda versión. La siguiente será v3, nunca «final».'],
            ['.md', 'Formato', 'Archivo de texto sencillo (Markdown, visto en 2.2).']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Estos son los nombres que ha dejado un agente en trabajo/. Uno rompe la convención y acabará siendo confuso. ¿Cuál?',
            lineas: [
              '2026-11-rotacion-tasas-v1.md',
              '2026-11-rotacion-tasas-v2.md',
              '2026-11-rotacion-resumen-v1.md',
              'resumen final definitivo (2).md'
            ],
            fallo: 3,
            porque: 'No lleva fecha, tiene espacios, no dice tema ni versión y «final definitivo» dejará de ser cierto en cuanto haya otra versión.',
            arreglo: '2026-11-rotacion-resumen-v2.md: fecha primero, tema, tipo y versión numerada.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Borradores y entregables',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un borrador no es un entregable',
          texto: [
            'Un borrador (<em>draft</em>) es un archivo que todavía puede estar mal. Un entregable (<em>deliverable</em>) es lo que sale hacia otras personas: dirección, un cliente, otro equipo. Lo que lo separa no es el formato, sino que alguien lo ha comprobado.',
            'La regla más útil de este tema: los agentes escriben borradores, y solo una persona, o un revisor con criterios escritos como en 12.3, pasa un borrador a entregable. Así lo que sale siempre ha pasado por un control.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'El informe de rotación y sus cajones',
          encargo: 'Informe mensual de rotación de noviembre, con datos ficticios',
          jefe: { nombre: 'la jefa', hace: 'reparte, recoge los informes y arma el borrador' },
          equipo: [['Extractor', 'saca las cifras de la exportación'], ['Analista', 'calcula las tasas'], ['Redactor', 'escribe el resumen']],
          carpeta: ['entrada/', 'trabajo/', 'informes/', 'entregables/'],
          pasos: [
            ['encargo', 'Tú preparas la carpeta y das el encargo', 'Dejas la exportación ficticia en entrada/ y le dices a la jefa dónde está cada cajón. Antes de empezar ya sabes dónde va a acabar cada cosa.'],
            ['reparte', 'Cada nota dice dónde escribir', 'La nota de cada subagente lleva su cajón: qué lee, dónde deja sus archivos de trabajo y el nombre exacto de su informe.'],
            ['trabajan', 'Los subagentes dejan sus archivos en trabajo/', 'El extractor guarda las cifras, el analista las tasas. Ninguno escribe en entrada/ ni en entregables/.'],
            ['informes', 'Cada subagente deja su informe en informes/', 'Un informe corto con nombre fijo, por ejemplo 2026-11-analista.md: qué hizo, de qué archivos partió y qué no pudo comprobar.'],
            ['informes', 'La jefa lee los informes, no todo lo que leyeron', 'Así su memoria no se llena de material ajeno, y tú puedes seguir el rastro de cada cifra en el cajón de informes.'],
            ['entrega', 'La jefa arma el borrador en trabajo/', 'Junta cifras, tasas y resumen en 2026-11-rotacion-informe-v1.md. Sigue siendo un borrador.'],
            ['entrega', 'Tú revisas y lo pasas a entregables/', 'Compruebas las cifras contra la exportación. Solo entonces el archivo se copia a entregables/ con su nombre definitivo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena el camino de un archivo, desde que lo crea un subagente hasta que sale.',
            pasos: [
              ['El subagente lo guarda en trabajo/ como borrador', 'Todo empieza como borrador, aunque parezca perfecto.'],
              ['Deja su informe en informes/ diciendo qué hizo', 'Sin informe nadie sabe de dónde viene el archivo.'],
              ['La jefa lo recoge y lo junta con las demás partes', 'Une el trabajo de todas las mesas en un solo borrador.'],
              ['Una persona lo revisa contra los datos de entrada', 'El control de calidad es de quien responde del informe.'],
              ['Se copia a entregables/ con su nombre definitivo', 'Solo ahora es un entregable: lo que sale, ya comprobado.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué mira quien promueve un borrador',
          texto: [
            'Promover un borrador es decir «esto ya puede salir». Antes de hacerlo, quien lo promueve comprueba una lista corta. Escribirla evita que dependa del humor del día.',
            'Puede revisarlo una persona o un subagente revisor, pero la responsabilidad de lo que sale es siempre de una persona: el revisor automático ayuda, no firma.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Las cifras', 'Cada cifra coincide con la entrada (el total de bajas cuadra).'],
              ['El origen', 'Hay un informe en informes/ que explica de dónde viene.'],
              ['Los datos personales', 'No hay nombres ni datos de personas reales.'],
              ['El nombre', 'Lleva fecha, tema, tipo y la versión que toca.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · El redactor, para ir más deprisa, guarda su resumen directamente en entregables/. Tú no lo ves hasta que alguien de dirección lo abre.',
            datos: [
              ['Quién escribió', 'Un subagente, sin revisión'],
              ['Dónde', 'En entregables/, la carpeta de lo definitivo'],
              ['Cifras', 'Sin comprobar contra la exportación'],
              ['Riesgo', 'Los números llegan a dirección']
            ],
            o: [
              ['Dejarlo: si el redactor lo ha guardado ahí, será que está bien', false, 'Un subagente no sabe si algo está bien: solo lo parece. El cajón de lo definitivo se llena a mano.'],
              ['Retirarlo a trabajo/, revisarlo y prohibir que los subagentes escriban en entregables/ en sus reglas', true, 'El fallo es de diseño: las reglas deben decir que solo una persona pasa un borrador a entregable.'],
              ['Pedir al redactor que no lo haga más, en la próxima conversación', false, 'Una petición suelta se olvida; la regla debe quedar escrita donde el agente la lea cada vez.']
            ],
            experto: 'Si un error pasa una vez, lo corrijo en el sistema, no en la conversación: la regla va al archivo de reglas y a la nota de cada subagente.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cada subagente deja su informe, con nombre fijo',
          texto: [
            'En 12.3 viste que la jefa solo recibe un informe corto de cada mesa. Aquí ese informe se convierte en un archivo en informes/, con un nombre que sigue siempre el mismo patrón: <strong>fecha y rol</strong>, por ejemplo 2026-11-extractor.md.',
            'Gracias al patrón fijo, la jefa sabe qué archivos esperar, tú encuentras el rastro de cualquier cifra y, si un subagente no deja su informe, se nota enseguida: falta un archivo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta instrucción que la jefa da al analista sobre dónde dejar sus archivos.',
            original: 'Guarda lo que hagas por ahí.',
            modelo: 'Lee solo entrada/2026-11-bajas-ejemplo.csv y no lo modifiques. Guarda tus tablas en trabajo/ con el nombre 2026-11-rotacion-tasas-v1.md. Al terminar, escribe tu informe en informes/2026-11-analista.md con tres apartados: qué has hecho, de qué archivos partes y qué no has podido comprobar. No escribas nada en entregables/.',
            mira: [
              'Dice de qué archivo exacto debe leer y que no lo cambie.',
              'Da el cajón y el nombre de cada archivo que va a crear.',
              'Pide un informe con nombre fijo y con lo que no pudo comprobar.',
              'Prohíbe escribir en el cajón de lo definitivo.'
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Dónde lee las reglas el agente',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El agente no adivina tus carpetas',
          texto: [
            'Un agente no sabe que existe tu convención. Si no se la dices, guardará los archivos donde le parezca y con el nombre que se le ocurra. El orden no se consigue «esperando a que lo haga bien», sino escribiendo las reglas donde el agente las lea.',
            'Hay dos sitios. Uno es el <strong>archivo de instrucciones del proyecto</strong> (en Claude Code se llama <strong>CLAUDE.md</strong>), un texto que el agente lee al empezar cada sesión. El otro es la nota de encargo de cada subagente.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Quieres que ningún agente escriba en entregables/. ¿Dónde lo dejas escrito?',
            o: [
              ['En un mensaje de la conversación de hoy', false, 'Mañana habrá una conversación nueva y no lo recordará: las reglas deben estar en un archivo.'],
              ['En el archivo de instrucciones del proyecto y repetido en la nota de cada subagente', true, 'El primero lo lee el agente principal en cada sesión; la nota es lo único que sabe un subagente de su encargo.'],
              ['En tu cabeza: lo revisarás al final', false, 'Revisar al final detecta el fallo, pero no lo evita; la regla escrita lo evita antes de que ocurra.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'El bloque «Reglas de la carpeta»',
          donde: 'sistema',
          situacion: 'Quieres un bloque corto y reutilizable que pegar en las instrucciones del proyecto o en la nota de encargo de un subagente.',
          piezas: [
            ['REGLAS DE LA CARPETA', 'Un título claro, para que el agente y tú localicéis el bloque.', 'Las reglas se mezclan con el resto del texto y se pasan por alto.'],
            ['1. Lee los datos de entrada/ y no modifiques, muevas ni borres nada de esa carpeta.', 'Protege el original: sin él no se pueden comprobar las cifras.', 'Un agente «corrige» un dato y pierdes la referencia.'],
            ['2. Guarda tus borradores y datos intermedios en trabajo/ con el nombre AAAA-MM_tema_tipo_vN.md (ejemplo: 2026-11_rotacion_tasas_v1.md).', 'Da el cajón y el patrón de nombre, con un ejemplo.', 'Cada subagente inventa sus nombres y no se pueden ordenar.'],
            ['3. Al terminar, escribe tu informe en informes/AAAA-MM_tu-rol.md: qué has hecho, de qué archivos partes y qué no has podido comprobar.', 'Deja un rastro y obliga a separar lo comprobado de lo supuesto.', 'La jefa no sabe de dónde viene cada cosa.'],
            ['4. No escribas nunca en entregables/: solo una persona pasa un borrador a esa carpeta.', 'Reserva a una persona la decisión de lo que sale.', 'Un borrador sin revisar llega a dirección.'],
            ['5. No guardes nombres ni datos personales reales en ningún archivo: solo datos ficticios o agregados.', 'Evita que los archivos del proyecto acaben con datos de personas.', 'Un archivo temporal con datos personales queda olvidado en una carpeta compartida.'],
            ['6. Si dudas de dónde va un archivo, no lo guardes: pregunta.', 'Un freno para el caso que ninguna regla cubre.', 'El agente elige un sitio al azar y el desorden vuelve.']
          ],
          descartado: [
            ['«Mantén todo ordenado»', 'Es vago: no dice dónde, con qué nombre ni quién decide. El agente interpreta «ordenado» a su manera.'],
            ['Un párrafo largo con todas las reglas mezcladas', 'Las instrucciones cortas y numeradas se cumplen mejor y se revisan mejor cuando falla una.']
          ],
          verifica: [
            'Pide a un agente un encargo pequeño y abre las carpetas: cada archivo está en su cajón y con su nombre.',
            'Comprueba que entrada/ no ha cambiado y que entregables/ sigue vacía hasta que tú promuevas algo.',
            'Mira que cada subagente haya dejado su informe con el nombre fijo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el bloque de reglas que un compañero pegó en el proyecto. Una línea tendrá consecuencias graves. ¿Cuál?',
            lineas: [
              'Lee los datos de entrada/ sin modificarlos.',
              'Guarda tus borradores en trabajo/ con fecha, tema y versión en el nombre.',
              'Si ves un error en un dato de entrada/, corrígelo directamente en el archivo.',
              'Deja tu informe en informes/ con el nombre AAAA-MM_tu-rol.md.'
            ],
            fallo: 2,
            porque: 'Corregir el original destruye la prueba: ya no puedes comprobar si la corrección era buena ni de dónde venían los datos.',
            arreglo: 'Si ves un error en un dato de entrada/, no lo toques: guarda una copia corregida en trabajo/ y descríbelo en tu informe.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Una instrucción pide; un permiso impide',
          texto: [
            'Escribir una regla no garantiza que se cumpla: el agente puede equivocarse. Para lo crítico, como que nadie toque la carpeta de entrada, conviene sumar un <strong>permiso</strong> (<em>permission</em>): una configuración que impide la acción aunque el agente la intente.',
            'Piénsalo como un cajón con llave. La etiqueta dice qué va dentro, pero solo la llave evita que alguien lo abra. En proyectos con datos de personas, usa las dos cosas: la regla escrita y el bloqueo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Quién protege mejor cada cosa: la regla escrita o el permiso que bloquea?',
            cajas: ['Regla escrita (pide)', 'Permiso (impide)'],
            items: [
              ['Nadie debe modificar entrada/, y un fallo sería grave', 1, 'Si es crítico, no basta con pedirlo: se bloquea para que no pueda ocurrir.'],
              ['Los nombres de archivo siguen AAAA-MM_tema_tipo_vN', 0, 'Es una convención útil, pero un fallo es poco grave: una regla clara basta.'],
              ['Los informes se escriben con tres apartados fijos', 0, 'Es una forma de trabajar, no un riesgo: se pide en la nota de encargo.'],
              ['Los subagentes no deben borrar nada del proyecto', 1, 'Borrar no se deshace fácil: mejor impedirlo que confiar en que lo recuerden.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: las reglas viven en un archivo',
          texto: [
            'La documentación de Claude Code explica que el archivo CLAUDE.md es el sitio donde pones las instrucciones del proyecto para que Claude las lea al empezar cada sesión, y recomienda que sean cortas, concretas y fáciles de comprobar. Esta academia lo aplica: sus reglas de trabajo están en un archivo del proyecto, no en la memoria de nadie.',
            'El orden de un equipo no depende de que todos se acuerden: depende de que las reglas estén escritas, se versionen con el resto del proyecto y se mejoren cuando algo falla.'
          ],
          fuente: { nombre: 'Claude Code · Memory (CLAUDE.md)', url: 'https://code.claude.com/docs/en/memory', oficial: true },
          aprende: [
            'Las reglas van en un archivo que el agente lee, no en una conversación.',
            'Mejor pocas reglas cortas y comprobables que un texto largo y vago.',
            'Cada fallo repetido es una regla que falta en el archivo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta es la carpeta de proyecto que un compañero propone para el informe de rotación. Tiene tres fallos.',
            lineas: [
              'Hay cajones separados: entrada/, trabajo/, informes/ y entregables/.',
              'Los nombres llevan fecha primero, tema, tipo y versión numerada.',
              'Los subagentes pueden escribir en cualquier carpeta, incluida entrada/.',
              'El resumen se llama «informe_final_OK.md» y se guarda en trabajo/.',
              'Un subagente copia ahí una exportación con nombres reales para «probar más rápido».',
              'Las reglas están escritas en el archivo del proyecto y en cada nota de encargo.'
            ],
            fallos: [
              [2, 'Si todos pueden escribir en entrada/, los datos originales se pueden estropear sin que nadie lo note.', 'Entrada solo de lectura, escrito en las reglas y, para lo crítico, bloqueado con un permiso.'],
              [3, 'El nombre «final_OK» no dice fecha ni versión y dejará de ser verdad con la próxima corrección.', '2026-11_rotacion_resumen_v1.md, y solo se llama «entregable» cuando está en entregables/.'],
              [4, 'Una copia con nombres reales en una carpeta de trabajo es un dato personal fuera de su sitio.', 'Probar solo con datos ficticios o agregados; los archivos temporales con datos personales se borran al terminar.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Limpiar, proteger y recuperar',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Limpiar al cerrar cada fase',
          texto: [
            'El orden no se hace una vez: se mantiene. Cuando acaba cada fase del trabajo (por ejemplo, cuando el informe del mes sale), dedicas diez minutos a limpiar. Para cada archivo hay tres destinos: borrar, archivar (guardar en archivo/ lo que quizá consultes) o conservar donde está.',
            'La regla: borra lo que se pueda volver a generar o no tenga valor, archiva lo que explica una decisión y conserva lo que sigue en uso.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Qué es', 'Qué haces'],
            filas: [
              ['Un borrador antiguo reemplazado por una versión mejor', 'Archivar (por si hay que ver qué cambió)'],
              ['Un archivo temporal que se genera de nuevo en un segundo', 'Borrar'],
              ['El informe de un subagente que explica de dónde salió una cifra', 'Archivar'],
              ['La plantilla y las reglas que usarás el mes que viene', 'Conservar']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Fin de fase del informe de rotación. ¿Qué haces con cada archivo?',
            cajas: ['Borrar', 'Archivar', 'Conservar'],
            items: [
              ['Un archivo temporal con una copia de la exportación para probar', 0, 'Se puede volver a generar desde entrada/ y, si tuviera datos personales, no debe quedarse por ahí.'],
              ['2026-11_rotacion_tasas_v1.md, sustituido por la v2', 1, 'Explica qué cambió entre versiones: merece estar en archivo/.'],
              ['El archivo de reglas de la carpeta', 2, 'Se usará el mes que viene: sigue en su sitio.'],
              ['Los informes de los tres subagentes del mes', 1, 'Dan el origen de cada cifra: se guardan en archivo/ por si alguien pregunta.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Git: la red de seguridad',
          texto: [
            'Limpiar da miedo si no puedes deshacerlo. Por eso el proyecto va en un repositorio (<em>repository</em>) con git, como viste en 2.5: al cerrar la fase haces un commit, una foto del proyecto con fecha. Si borras algo que necesitabas, lo recuperas de esa foto.',
            'Eso permite ser valiente al limpiar, pero tiene un límite: git guarda historial, así que algo que llegó a un commit no desaparece solo con borrarlo. Por eso los datos personales nunca deben entrar en el repositorio.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Los datos de personas, fuera de las carpetas compartidas',
          texto: [
            'Un informe de rotación puede contener datos de personas reales: quién se fue, en qué área, con qué sueldo. Esos datos, en tu trabajo real, viven en el sistema de RR. HH. de tu organización, con sus permisos. Una carpeta de proyecto compartida o un repositorio no son su sitio.',
            'En esta academia lo resolvemos así: todo el material de práctica es <strong>ficticio</strong>; si un día trabajas con datos reales, solo agregados (totales por área, nunca una fila por persona) y con la autorización que corresponda en tu empresa.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Para depurar un cálculo, un subagente copia la exportación completa, con nombre, área y salario de cada persona, a trabajo/. La carpeta está en un repositorio que comparte todo el equipo.',
            datos: [
              ['Archivo', 'Copia de la exportación con filas por persona'],
              ['Dónde', 'trabajo/, dentro del repositorio compartido'],
              ['Estado', 'Aún no hay commit con ese archivo'],
              ['Riesgo', 'Datos personales visibles para quien no debería verlos']
            ],
            o: [
              ['Borrarlo antes del commit, avisar a quien corresponda y cambiar las reglas: solo agregados o datos ficticios en trabajo/', true, 'Se corrige el archivo y el sistema: si llega al historial, no desaparece solo con borrarlo después.'],
              ['Dejarlo hasta el cierre de la fase y borrarlo entonces', false, 'Durante todo ese tiempo los datos están donde no deben, y un commit intermedio lo guardaría para siempre.'],
              ['Añadirlo a .gitignore y seguir trabajando', false, 'Ocultarlo a git ayuda, pero el archivo sigue en una carpeta compartida: hay que borrarlo y evitar que se repita.']
            ],
            experto: 'Los datos personales no se limpian al final: no se dejan entrar. Regla escrita, datos ficticios para depurar y, si hay duda, consulta con quien responde de la privacidad en tu organización.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Un agente puede ayudarte a ordenar: lista lo que hay en trabajo/, propone qué borrar y qué archivar, y comprueba los nombres contra la convención. Tardas minutos en lugar de media hora, y es muy útil cuando el proyecto lleva meses.',
            'Compensa si el proyecto se repite y la convención es estable. Cuesta tokens (lee el listado y algunos archivos) y supervisión: tú apruebas la lista antes de que borre nada. Para una carpeta pequeña y puntual, ordenarla tú es más rápido.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena el cierre de una fase de trabajo con agentes.',
            pasos: [
              ['Un agente lista lo que hay en trabajo/ y propone qué borrar, archivar o conservar', 'Ahorra tiempo, pero solo propone: no decide.'],
              ['Tú revisas la lista y apruebas lo que se borra', 'Borrar se decide por una persona: no siempre se puede deshacer.'],
              ['Se archiva lo que explica decisiones y se borran los temporales', 'La limpieza sigue la lista aprobada.'],
              ['Compruebas que no queda ningún dato personal real fuera de su sitio', 'Es el control que no se puede saltar en RR. HH.'],
              ['Haces un commit con un mensaje que dice qué fase se cerró', 'Deja la foto del proyecto limpio y un punto al que volver.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Para qué sirve tener un cajón (carpeta) distinto para cada tipo de archivo?',
      o: [
        ['Para que el agente trabaje más rápido', false, 'No es cuestión de velocidad: es cuestión de saber qué es qué.'],
        ['Para saber de un vistazo qué es dato, qué es borrador y qué es definitivo', true, 'Cada cajón dice el estado del archivo, y así no se envía lo provisional ni se pierde lo original.'],
        ['Para que ocupen menos espacio', false, 'El espacio es el mismo con una carpeta o con seis.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿A qué cajón va cada archivo?',
      cajas: ['entrada/', 'trabajo/', 'entregables/', 'informes/', 'notas/'],
      items: [
        ['La exportación ficticia de bajas del mes', 0, 'Dato de partida, de solo lectura.'],
        ['Una tabla de tasas a medias', 1, 'Provisional: es un borrador o un dato intermedio.'],
        ['El resumen ya revisado que va a dirección', 2, 'Aprobado por una persona: es un entregable.'],
        ['Lo que hizo el extractor y lo que no pudo comprobar', 3, 'Es el informe corto de un subagente.'],
        ['Dónde lo dejamos y qué falta para retomarlo mañana', 4, 'Es una nota de relevo (12.5).']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Estas son las carpetas de un proyecto de agentes. Una decisión provocará pérdida de datos. ¿Cuál?',
      lineas: [
        'entrada/ se queda de solo lectura.',
        'trabajo/ guarda borradores con fecha y versión.',
        'Los agentes pueden sobrescribir cualquier archivo de entrada/ si lo consideran útil.',
        'archivo/ guarda lo viejo que quizá se consulte.'
      ],
      fallo: 2,
      porque: 'Si un agente sobrescribe la entrada, desaparece el original y no se pueden comprobar los resultados.',
      arreglo: 'Entrada solo de lectura, en las reglas y, para lo crítico, bloqueada con un permiso.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena estos nombres de archivo de más antiguo a más reciente, como los ordenaría el ordenador.',
      pasos: [
        ['2026-09-rotacion-resumen-v1.md', 'Septiembre va antes que octubre: la fecha primero lo hace posible.'],
        ['2026-10-rotacion-resumen-v1.md', 'Octubre, primera versión.'],
        ['2026-10-rotacion-resumen-v2.md', 'Mismo mes, versión siguiente: el número va después.'],
        ['2026-11-rotacion-resumen-v1.md', 'Noviembre, el más reciente.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué convierte un borrador en un entregable?',
      o: [
        ['Que el subagente diga que ha terminado', false, 'Un subagente no sabe si algo está bien: solo lo parece.'],
        ['Que lo hayas movido a la carpeta de entregables', false, 'Mover un archivo es la consecuencia; lo que cuenta es la comprobación que va antes.'],
        ['Que una persona (o un revisor con criterios) lo haya comprobado y lo promueva', true, 'El control está antes del cambio de cajón, y la responsabilidad es de una persona.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta orden que da la jefa a un subagente analista.',
      original: 'Haz las tasas y guárdalas donde quieras.',
      modelo: 'Lee solo entrada/2026-11-bajas-ejemplo.csv sin modificarlo. Guarda las tasas en trabajo/2026-11-rotacion-tasas-v1.md. Al terminar, escribe tu informe en informes/2026-11-analista.md: qué has hecho, de qué archivos partes y qué no has podido comprobar. No escribas en entregables/ ni guardes datos de personas reales.',
      mira: [
        'Archivo de entrada exacto y de solo lectura.',
        'Cajón y nombre del archivo que crea.',
        'Informe con nombre fijo y con lo no comprobado.',
        'Lo que no puede hacer: escribir en entregables/ o guardar datos reales.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Dos meses después, dirección pregunta de dónde salió una cifra del informe de septiembre y nadie lo sabe.',
      datos: [
        ['Situación', 'Todos los archivos en una carpeta, sin informes de los subagentes'],
        ['Nombres', 'resumen_final.md, resumen_final2.md, resumen_ok.md'],
        ['Control', 'No hay commit del cierre de septiembre'],
        ['Riesgo', 'No se puede defender la cifra']
      ],
      o: [
        ['Reconstruir el origen desde cero y, a partir de ahora, cajones, informes con nombre fijo y un commit al cerrar cada fase', true, 'Arreglas el caso y el sistema: la próxima vez la respuesta estará en informes/ y en el commit.'],
        ['Rehacer el informe de memoria y esperar que salga lo mismo', false, 'Sin origen comprobable, ni siquiera tú sabrás si el resultado es el mismo.'],
        ['Decir que la cifra se basó en la exportación y no buscar más', false, 'Una explicación general no es una prueba: dirección querrá el rastro.']
      ],
      experto: 'El orden se justifica el día que alguien pregunta «¿de dónde sale esto?». Si no puedes contestar en minutos, el proyecto aún no está ordenado.'
    },
    {
      tipo: 'elegir',
      p: '¿Por qué no basta con una regla escrita para proteger la carpeta de entrada?',
      o: [
        ['Porque un agente puede equivocarse aunque la lea: para lo crítico conviene también un permiso que lo impida', true, 'La regla pide, el permiso impide: para lo grave, las dos cosas.'],
        ['Porque los agentes no leen nunca las reglas', false, 'Las leen, pero pueden fallar: la regla reduce el error, el permiso lo evita.'],
        ['Porque las reglas escritas se borran solas', false, 'Un archivo de reglas se queda donde lo dejas.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Fin de fase. Esta es la lista de limpieza que propone un agente. Hay dos fallos.',
      lineas: [
        'Archivar los borradores v1 y v2 sustituidos por la v3.',
        'Borrar los archivos temporales que se pueden regenerar.',
        'Borrar la carpeta informes/ porque «ya está todo en el resumen».',
        'Borrar sin pedirte confirmación, para ahorrar tiempo.',
        'Conservar el archivo de reglas y la plantilla del mes siguiente.'
      ],
      fallos: [
        [2, 'Los informes dan el origen de cada cifra: sin ellos no se puede responder a «¿de dónde sale esto?».', 'Archivarlos en archivo/ junto al informe del mes.'],
        [3, 'Borrar no siempre se deshace: la decisión es de una persona.', 'El agente propone la lista y tú la apruebas antes de borrar nada.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres probar un cálculo de antigüedad de la plantilla con ayuda de un agente. Tienes a mano la exportación real con filas por persona.',
      datos: [
        ['Material', 'Exportación real, una fila por persona'],
        ['Objetivo', 'Probar una fórmula'],
        ['Dónde', 'Proyecto en un repositorio compartido'],
        ['Alternativa', 'Datos ficticios con la misma forma']
      ],
      o: [
        ['Probar con datos ficticios que tengan las mismas columnas y pasar la fórmula al dato real solo en tu entorno autorizado', true, 'La fórmula no necesita personas reales para probarse; el dato real se queda donde su sistema lo protege.'],
        ['Copiar la exportación real a entrada/ y trabajar con ella', false, 'Los datos personales no pertenecen a una carpeta compartida ni a un repositorio.'],
        ['Usar la exportación real y borrarla al final del día', false, 'Mientras está ahí, está expuesta; y si llega a un commit, el historial la conserva.']
      ],
      experto: 'Los datos reales se quedan en el sistema que los protege. Para probar, ficticios con la misma forma.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena lo que pasa con un archivo en un proyecto bien ordenado.',
      pasos: [
        ['Un subagente lo crea en trabajo/ con nombre de convención', 'Nace como borrador y con un nombre que lo explica.'],
        ['Deja su informe en informes/', 'Queda el rastro de dónde viene.'],
        ['Una persona lo revisa y lo promueve a entregables/', 'Solo ahora es definitivo.'],
        ['Al cerrar la fase, las versiones viejas pasan a archivo/', 'Se conserva lo que explica decisiones.'],
        ['Se hace un commit con la fase cerrada', 'Queda una foto a la que volver.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Diseña el archivador de un proyecto de tu trabajo',
    minutos: 25,
    enunciado: 'Elige un proceso de RR. HH. de tu trabajo o de un proyecto personal (con datos ficticios) que quieras montar con varios agentes. Pídele a Claude, en el chat, que te proponga la estructura de carpetas, la convención de nombres y el bloque de «Reglas de la carpeta». Después revisa la propuesta contra lo visto: ¿entrada de solo lectura? ¿Solo una persona promueve a entregable? ¿Hay un informe por subagente? ¿Se evitan los datos personales reales?',
    prompt: 'Eres un arquitecto de proyectos con agentes de IA que prioriza el orden y la trazabilidad. Voy a describirte un proceso de RR. HH. con datos ficticios que quiero montar con una jefa (agente principal) y varios subagentes. Propón:\n\n1) La estructura de carpetas, con la función de cada una y quién puede leer o escribir en ella.\n2) La convención de nombres de archivo (fecha primero, tema, tipo y versión) con tres ejemplos.\n3) Un bloque «Reglas de la carpeta» numerado, de 6 a 8 reglas cortas, para pegarlo en las instrucciones del proyecto y en la nota de cada subagente.\n4) La lista de comprobación para pasar un borrador a entregable y quién la firma.\n5) Qué se borra, qué se archiva y qué se conserva al cerrar cada fase.\n\nLÍMITES: no incluyas datos personales reales en ningún ejemplo; la carpeta de entrada es de solo lectura; solo una persona promueve a entregables. Si algo no lo sabes, escribe «no consta».\n\nPROCESO: [descríbelo aquí, con datos ficticios]',
    donde: 'chat',
    debeSalir: [
      'Carpetas con su función y quién escribe en cada una.',
      'Una convención de nombres con fecha primero y tres ejemplos.',
      'Un bloque de reglas numerado y corto.',
      'Una lista de comprobación para promover a entregable.',
      'Un criterio para borrar, archivar y conservar.'
    ],
    rubrica: [
      ['Estructura y nombres', 'Una carpeta única o nombres como «final2».', 'Cajones con función clara y nombres con fecha, tema, tipo y versión.', 'Y explica qué fallo concreto evita cada carpeta y cada regla del nombre.'],
      ['Borrador y entregable', 'No se distinguen.', 'Los agentes escriben borradores y una persona promueve, con una lista de comprobación.', 'Y la lista incluye el origen de las cifras y la ausencia de datos personales.'],
      ['Reglas para el agente', 'Frases vagas del tipo «mantén el orden».', 'Reglas numeradas, cortas y comprobables, en el archivo del proyecto y en la nota de encargo.', 'Y para lo crítico añade un bloqueo por permiso, no solo una instrucción.'],
      ['Limpieza y datos personales', 'No se limpia o se borra sin criterio.', 'Criterio de borrar, archivar y conservar y un commit al cerrar fase.', 'Y deja claro que los datos personales reales no entran en carpetas compartidas ni en el repositorio.']
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Code · Memory (CLAUDE.md)',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Dónde se guarda el archivo de instrucciones del proyecto, cuándo lo lee Claude y cómo escribirlo corto y concreto.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se define un subagente y qué sabe de su encargo: la base para decirle en su nota dónde escribir.'
    },
    {
      titulo: 'Git · gitignore',
      url: 'https://git-scm.com/docs/gitignore',
      oficial: true,
      minutos: 10,
      busca: 'Cómo se indica a git qué archivos no seguir y por qué no sirve para lo que ya está en el historial.'
    }
  ],
  glosario: [
    ['Carpeta (folder)', 'Cajón del archivador del proyecto: guarda un solo tipo de archivo y su función está clara.'],
    ['Solo lectura (read-only)', 'Archivos que se pueden leer pero no modificar ni borrar: los datos de entrada.'],
    ['Borrador (draft)', 'Archivo que todavía puede estar mal y que nadie ha comprobado.'],
    ['Entregable (deliverable)', 'Archivo definitivo que sale hacia otras personas, tras la comprobación de una persona.'],
    ['Convención de nombres', 'Regla fija para nombrar archivos: fecha primero, tema, tipo y versión numerada.'],
    ['Informe del subagente', 'Archivo corto en informes/ donde cada subagente cuenta qué hizo, de dónde partió y qué no pudo comprobar.'],
    ['Archivo de instrucciones (CLAUDE.md)', 'Texto del proyecto que el agente lee al empezar cada sesión: ahí van las reglas de la carpeta.'],
    ['Permiso (permission)', 'Configuración que impide una acción aunque el agente la intente: la llave del cajón.'],
    ['Archivar', 'Guardar en archivo/ lo que ya no se usa pero puede explicar una decisión.']
  ],
  repaso: [
    ['¿Qué seis cajones propone el tema para un proyecto con agentes?', 'entrada/ (solo lectura), trabajo/ (borradores), entregables/ (lo definitivo), informes/ (uno por subagente), notas/ (relevo) y archivo/ (lo viejo).'],
    ['¿Cómo se nombra un archivo?', 'Fecha primero (AAAA-MM), tema, tipo y versión numerada: 2026-11-rotacion-resumen-v2.md. Nunca «final2».'],
    ['¿Quién convierte un borrador en entregable?', 'Una persona, o un revisor con criterios escritos; los agentes escriben borradores y la responsabilidad sigue siendo de una persona.'],
    ['¿Dónde se escriben las reglas de la carpeta?', 'En el archivo de instrucciones del proyecto y en la nota de encargo de cada subagente; para lo crítico, además, un permiso.'],
    ['¿Qué haces al cerrar cada fase?', 'Borrar lo regenerable, archivar lo que explica decisiones, conservar lo vigente, comprobar que no quedan datos personales reales y hacer un commit.']
  ],
  fuentes: [
    ['Claude Code · Memory (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Git · gitignore', 'https://git-scm.com/docs/gitignore']
  ]
};
