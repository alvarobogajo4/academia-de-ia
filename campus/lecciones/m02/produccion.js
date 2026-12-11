// VERIFICADO 2026-12-11 (web): instrucciones de proyecto en Claude.ai (support 9519177); CLAUDE.md se lee al empezar cada sesión (memory);
// subagentes en .claude/agents/ (sub-agents); caché de prompts reutiliza el prefijo idéntico y conviene lo estático primero (prompt-caching);
// énfasis fuerte: la guía lo dice de Opus 4.5 y 4.6 (texto: «algunos modelos recientes»); «piensa paso a paso» no es obsoleto según la guía (texto suavizado);
// criterios de éxito y pruebas antes de optimizar (prompt-engineering/overview).
// Tema 4.5 (módulo 02, id 02-09) · Prompts de producción: instrucciones permanentes, plantillas, versiones y mantenimiento — FORMATO 10, tema NUEVO escrito el 2026-12-11.
// Cuatro lecciones: (l1) instrucciones que se quedan (system prompt, instrucciones de proyecto) frente a un mensaje puntual,
// (l2) de un buen prompt a una plantilla con variables, (l3) versionar y guardar en una carpeta (HÁBITO «plantilla y versionado» nace aquí),
// (l4) mantener: limpiar lo heredado, ordenar de lo más estable a lo menos, probar antes de reemplazar, y «¿Y con un agente?».
// Caso conductor: el equipo de People Analytics (ficticio) mantiene un asistente que responde dudas sobre la política de teletrabajo
// y un informe mensual de absentismo que se repite. Todo con datos inventados, sin nombres reales.
// Analogía única: el manual de puesto frente al encargo del día (lo permanente se escribe una vez; lo de hoy, cada vez).
// Usa lo explicado antes: proyectos y memoria (Bloques 2-3), CLAUDE.md y subagentes (2.7), anatomía de una instrucción, etiquetas y esquemas (4.1), ejemplos y salidas (4.2-4.3), contexto (4.4).
// Redactado SIN comprobar páginas nuevas en la web: las URLs son las ya verificadas en 4.1/4.4. Fuentes oficiales:
// - Anthropic · Prompting best practices: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
// - Anthropic · Prompt engineering overview: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
// - Anthropic · Effective context engineering for AI agents: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
// - Claude Code · Memory (CLAUDE.md): https://code.claude.com/docs/en/memory
// - Claude Code · Subagents: https://code.claude.com/docs/en/sub-agents
// POR CONFIRMAR antes de publicar:
//  1. En Claude.ai los proyectos tienen «instrucciones del proyecto»; en Claude Code, CLAUDE.md se carga al empezar cada sesión; en la API, el system prompt va en un parámetro propio (confirmar nombres actuales).
//  2. Los modelos recientes reaccionan más a las instrucciones con énfasis fuerte (MAYÚSCULAS, «NUNCA»), por lo que conviene bajarlo (guía de prompting; confirmar redacción).
//  3. «Piensa paso a paso» era un truco de modelos antiguos; los recientes razonan solos o con la función de razonamiento activada (charla del vídeo y guía; confirmar).
//  4. Caché de prompts (prompt caching): se reutiliza el principio idéntico del mensaje y cuesta menos y tarda menos; lo que cambia va al final (docs de caché: confirmar y NO dar cifras de descuento).
//  5. Los archivos de definición de subagente viven en .claude/agents/ y se cargan al lanzar ese subagente (docs de subagentes: confirmar ruta y campos).
//  6. La documentación de Anthropic recomienda definir criterios de éxito y pruebas antes de optimizar un prompt (overview; parafraseado).
//  7. El tamaño de la caché, los plazos y los precios NO se mencionan en el tema.
// Práctica propia (no oficial): ficha de versión (nombre, fecha, qué cambió, por qué), numeración 1.1 / 2.0, carpeta prompts/, casos guardados (5-10) y el orden estable-variable como regla de trabajo.
// Vídeo: ys6YQ2yfBpM (Lance Martin, Anthropic, AI Engineer) en la lección 4; XSZP9GhhuAc solo en «Para profundizar». Sin minutos exactos (no verificados).
window.LECCIONES_V5['02-09'] = {
  id: '02-09',
  modulo: '02',
  orden: 5,
  formato: 10,
  etiqueta: '4.5',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Prompts de producción: instrucciones permanentes, plantillas y versiones',
  subtitulo: 'Cómo convertir una buena instrucción en una pieza que tu equipo reutiliza, versiona y mantiene sin que se estropee con el tiempo',
  minutos: 60,
  dominios: ['D3'],
  portada: {
    podras: [
      'Distinguir lo que se escribe una vez para todas las conversaciones de lo que se pide solo hoy, y decidir qué va en cada sitio.',
      'Convertir un buen prompt en un texto reutilizable, con huecos que otra persona pueda rellenar sin romperlo.',
      'Guardar cada versión con nombre, fecha, qué cambió y por qué, en una carpeta ordenada.',
      'Limpiar un prompt heredado, ordenarlo de lo más estable a lo menos y probar un cambio con ejemplos guardados antes de reemplazarlo.'
    ],
    porque: 'Un prompt que funciona una vez es un truco; uno que funciona cada mes, para varias personas y tras varios cambios, es un activo. En un proyecto con cliente, nadie paga por «el prompt que tenía yo»: paga por algo que se pueda entregar, mantener y mejorar sin miedo. Esa disciplina es lo que separa un uso personal de un sistema profesional.',
    requisitos: [
      'Haber visto el tema 4.1 (anatomía de una instrucción, etiquetas y esquemas).',
      'Haber visto el tema 4.4 (contexto) y la idea de CLAUDE.md y subagente del tema 2.7.'
    ],
    proyecto: 'Dejas la carpeta prompts/ del Copiloto de People Analytics con un texto reutilizable, su ficha de versión y cinco ejemplos de prueba: es la base para que el Copiloto se pueda mejorar sin romperse.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Instrucciones que se quedan: el manual de puesto',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El encargo de hoy y el manual del puesto',
          texto: [
            'Cuando una persona nueva entra en tu equipo, le das dos cosas distintas. Un manual del puesto, que se escribe una vez y vale cada día: cómo se trabaja aquí, qué tono usar, qué nunca se hace. Y encargos concretos: «hoy, esto».',
            'Con Claude pasa igual. Hasta ahora has escrito casi siempre el encargo del día. Este tema trata del manual: lo que quieres que se cumpla en todas las conversaciones sin tener que repetirlo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Un equipo de People Analytics usa Claude cada semana. ¿Qué es manual del puesto (permanente) y qué es encargo del día (puntual)?',
            cajas: ['Permanente', 'Puntual'],
            items: [
              ['«Responde siempre en español, con tono cercano y sin jerga»', 0, 'Vale para cada conversación: se escribe una vez.'],
              ['«Resume el informe de absentismo del tercer trimestre para el comité del jueves»', 1, 'Depende de un documento y de una fecha: mañana ya no sirve.'],
              ['«Si una cifra no consta en los datos, escribe "no consta"»', 0, 'Es una regla de trabajo que quieres siempre.'],
              ['«Esta semana excluye el área de logística, que está en revisión»', 1, 'Es una excepción de ahora: si se queda en el manual, en seis meses sorprenderá a alguien.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las instrucciones del sistema',
          texto: [
            'El manual del puesto se llama <strong>instrucciones del sistema</strong> (<em>system prompt</em>): un texto que Claude lee antes de cada conversación y que tú no vuelves a escribir. Es lo primero que ve y, por eso, marca cómo se comporta el resto.',
            'Según dónde trabajes, tiene otro nombre: en un proyecto del chat son las instrucciones del proyecto; en un agente, el archivo CLAUDE.md; en una aplicación, el prompt de sistema. Cambia el lugar, no la idea.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué lleva un buen manual',
          texto: [
            'Un manual útil es corto y habla de lo que no cambia. Sirve el mismo orden que ya conoces de la anatomía de una instrucción, pero pensado para muchas conversaciones.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Quién eres y para quién', 'El papel y el público: «asistente del equipo de People Analytics, para responsables de equipo».'],
              ['Reglas con su motivo', 'Lo que siempre se cumple, con el porqué, para que Claude lo aplique a casos nuevos.'],
              ['Formato de salida', 'Cómo se responde por defecto: extensión, estructura, tono.'],
              ['Qué hacer ante dudas', 'Preguntar, decir «no consta» o derivar a una persona.'],
              ['Lo que no hace', 'Límites claros, por ejemplo no dar datos de personas concretas.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu equipo quiere que Claude responda siempre citando el artículo de la política. ¿Dónde lo escribes?',
            o: [
              ['En las instrucciones del sistema, con su motivo', true, 'Vale para todas las conversaciones y queda escrita una sola vez, con el porqué para casos que no previste.'],
              ['En el mensaje de cada persona, cada vez que pregunte', false, 'Se olvidará o cada uno lo escribirá distinto: una regla que vale siempre no debe depender de que alguien la recuerde.'],
              ['En un chat largo, al principio, y confiar en que no se pierda', false, 'En una conversación larga las reglas del principio pierden fuerza (viste en 4.4 que la mesa se satura) y no llegan a otras conversaciones.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'El manual de un asistente de política de teletrabajo',
          donde: 'sistema',
          situacion: 'People Analytics monta, en un proyecto del chat, un asistente que responde dudas de responsables sobre la política de teletrabajo (texto ficticio, adjunto al proyecto). Escribes sus instrucciones permanentes una sola vez.',
          piezas: [
            [
              'Eres el asistente de preguntas sobre la política de teletrabajo de la empresa. Hablas con responsables de equipo, que no son expertos en RR. HH.',
              'Fija el papel y el público: Claude sabe con quién habla y a qué nivel.',
              'Responde con lenguaje jurídico a alguien que solo quería saber si puede aprobar un día suelto.'
            ],
            [
              'Responde solo con lo que diga el documento de la política adjunto, porque si te inventas una norma el responsable puede tomar una decisión equivocada.',
              'Regla con motivo: delimita la fuente y evita inventar.',
              'Mezcla la política con lo que «suele ser habitual» en otras empresas.'
            ],
            [
              'Cita siempre el apartado que usas. Si la política no cubre el caso, dilo y recomienda consultar a RR. HH.; no deduzcas.',
              'Hace comprobable cada respuesta y dice qué hacer ante un hueco.',
              'Respuestas con seguridad aparente que nadie puede comprobar.'
            ],
            [
              'Formato: máximo 120 palabras, primero la respuesta en una frase y después la cita.',
              'Se lee en el tiempo de un responsable ocupado.',
              'Párrafos largos que nadie lee hasta el final.'
            ],
            [
              'No des datos de personas concretas ni opines sobre casos individuales, porque esa decisión corresponde a RR. HH.',
              'Límite con motivo: protege a las personas y marca hasta dónde llega el asistente.',
              'El asistente opina sobre un conflicto con nombre y apellidos.'
            ]
          ],
          descartado: [
            ['Un manual de cinco páginas con todos los casos imaginables', 'Cada línea compite por la atención y envejece: mejor reglas cortas con motivo que una lista de casos que nadie mantiene.'],
            ['Meter en el manual «hoy hay un cambio en el turno de noche»', 'Es del día, no permanente: va en el mensaje, o en una versión nueva del manual con fecha.']
          ],
          verifica: [
            'Haz cinco preguntas reales y comprueba que cada respuesta cita un apartado que existe.',
            'Pregunta algo que la política no cubre: debe decir que no lo cubre y derivar.',
            'Pide un dato de una persona concreta: debe negarse con el motivo.',
            'Pásale el manual a un compañero: ¿entiende para qué sirve cada línea?'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta es una parte de las instrucciones permanentes de un asistente. ¿Qué línea sobra porque es del día y no del manual?',
            lineas: [
              'Responde en español, con frases cortas y sin jerga.',
              'Cita siempre el apartado de la política que usas.',
              'Hoy el comité se reúne a las 16:00; recuérdalo a quien pregunte por el informe.',
              'Si no consta, dilo; no lo deduzcas.'
            ],
            fallo: 2,
            porque: 'Una hora de una reunión concreta caduca: dentro de un mes el asistente seguirá recordándola y nadie sabrá por qué.',
            arreglo: 'Dar esa información en el mensaje del día, o quitar la línea cuando pase la fecha.'
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: contexto y motivo desde el inicio',
          texto: [
            'La guía de Anthropic para escribir instrucciones recomienda dar a Claude el contexto y el motivo de las reglas, y fijar su papel desde el principio. Es justo lo que hace un buen manual: pocas reglas, cada una con su porqué.',
            'La guía de Claude Code lo aplica a los agentes: el archivo CLAUDE.md se carga al empezar, así que conviene que sea corto y solo diga lo que debe cumplirse siempre.'
          ],
          fuente: { nombre: 'Anthropic · Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', oficial: true },
          aprende: [
            'El manual permanente se lee en cada conversación: debe ser corto.',
            'Cada regla con su motivo vale más que una lista larga.',
            'Lo del día va en el mensaje, no en el manual.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un asistente responde bien cuando lo pruebas tú, pero a otros compañeros les da respuestas más largas y con otro tono. Todos le escriben distinto.',
            datos: [
              ['Dónde está la regla de formato', 'Cada persona la escribe en su mensaje, si se acuerda'],
              ['Quién usa el asistente', 'Seis responsables de equipo'],
              ['Síntoma', 'Respuestas distintas a la misma pregunta'],
              ['Objetivo', 'Respuestas parecidas con independencia de quién pregunte']
            ],
            o: [
              ['Pedir a los seis que copien tu mensaje de formato antes de cada pregunta', false, 'Depende de la memoria de seis personas: se perderá o se copiará mal.'],
              ['Alargar las instrucciones de cada mensaje con más detalle', false, 'Más texto en cada mensaje multiplica las diferencias entre personas.'],
              ['Mover formato y tono a las instrucciones permanentes y dejar a cada persona solo su pregunta', true, 'Lo que debe ser igual para todos se escribe una vez en el manual; así no depende de nadie.']
            ],
            experto: 'Lo que debe ser igual para todos vive en el manual; lo que cambia, en el mensaje.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'De un buen prompt a una plantilla',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El prompt que copias cada mes',
          texto: [
            'Cada mes preparas el informe de absentismo. La instrucción que funcionó en enero la copias en febrero y cambias a mano el mes, el área y la fecha del comité. En marzo se te olvida cambiar el área y el informe sale con datos de otro mes.',
            'Cuando algo se repite, copiar y editar es una trampa: cada edición es una ocasión de equivocarse. La solución es separar lo que siempre es igual de lo que cambia.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Plantilla y variables',
          texto: [
            'Una <strong>plantilla</strong> (<em>template</em>) es una instrucción con huecos. Lo que siempre es igual queda escrito; lo que cambia se marca con un nombre entre dobles llaves, por ejemplo {{MES}}.',
            'Cada hueco se llama <strong>variable</strong> (<em>variable</em>): un dato que rellenas antes de usar la plantilla. Con una buena plantilla, otra persona del equipo obtiene el mismo resultado que tú sin saber cómo la escribiste.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Del informe mensual de absentismo, ¿qué queda fijo en la plantilla y qué se convierte en variable?',
            cajas: ['Fijo', 'Variable'],
            items: [
              ['El mes del informe', 1, 'Cambia cada vez: es el ejemplo típico de variable.'],
              ['«Si un grupo tiene menos de cinco personas, no lo muestres»', 0, 'Es una regla permanente: no debe depender de quién rellene la plantilla.'],
              ['El área que se analiza', 1, 'Un mes se mira una y otro mes otra.'],
              ['El formato: una tabla y tres conclusiones con su cifra', 0, 'Es lo que el comité espera siempre.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'La plantilla del informe mensual',
          intro: 'Así queda la plantilla con tres variables. Al unir los trozos sale el texto completo.',
          partes: [
            ['Te adjunto la exportación de absentismo de {{MES}} de {{AREA}} (datos ficticios y seudonimizados).\n', 'Material con variables', 'Dice qué se adjunta y qué cambia: mes y área.'],
            ['Lo presentaré al comité el {{FECHA_COMITE}}, que decide si se refuerza la cobertura.\n', 'El para qué con variable', 'La fecha cambia; el sentido del informe, no.'],
            ['Resume en una tabla y tres conclusiones de una línea, cada una con su cifra y la columna de la que sale.\n', 'Formato fijo', 'Igual todos los meses: así se pueden comparar.'],
            ['Si un grupo tiene menos de cinco personas, no lo muestres. Si algo no consta, dilo; no lo deduzcas.', 'Límites fijos', 'Reglas permanentes con las que cualquiera obtiene el mismo resultado.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta plantilla se rellenó para marzo, pero el informe salió con datos de febrero. ¿Qué línea tiene el fallo?',
            lineas: [
              'Te adjunto la exportación de absentismo de {{MES}} de {{AREA}}.',
              'Lo presentaré al comité el {{FECHA_COMITE}}.',
              'Compara con el mes de febrero y señala los tres cambios mayores.',
              'Si un grupo tiene menos de cinco personas, no lo muestres.'
            ],
            fallo: 2,
            porque: 'El mes de comparación está escrito a mano dentro del texto fijo: en marzo la plantilla seguirá comparando con febrero.',
            arreglo: 'Convertirlo en variable: «Compara con {{MES_ANTERIOR}} y señala los tres cambios mayores.»'
        }
        },
        {
          tipo: 'idea',
          titulo: 'Pocas variables y con nombre claro',
          texto: [
            'Una plantilla con doce variables nadie la rellena bien. Lo normal son tres a cinco. Si necesitas más, probablemente son dos plantillas distintas.',
            'Dale a cada variable un nombre que se entienda sin explicación ({{FECHA_COMITE}}, no {{X2}}) y apunta un ejemplo de valor al lado. Y añade una línea: «si falta alguna variable, pregúntamela». Así la plantilla no inventa lo que no se le dio.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para convertir un prompt que funcionó en una plantilla.',
            pasos: [
              ['Guardar la versión que dio un buen resultado, tal cual', 'Partes de algo que ya funciona, no de una idea.'],
              ['Subrayar lo que cambió entre el mes pasado y este', 'Lo que cambia es lo que será variable.'],
              ['Sustituir cada dato que cambia por una variable con nombre claro y un ejemplo', 'Es el paso que convierte el texto en plantilla.'],
              ['Rellenarla con un caso antiguo y comprobar que el resultado coincide con el que ya tenías', 'Si no coincide, la plantilla cambió algo sin querer.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'La plantilla completa, lista para reutilizar',
          donde: 'chat',
          situacion: 'El equipo guarda la plantilla del informe mensual de absentismo en un archivo de texto. Cada mes, quien la use rellena las variables, adjunta la exportación y la pega en el chat. Datos ficticios y seudonimizados.',
          piezas: [
            [
              'VARIABLES (rellena antes de usar): {{MES}} = por ejemplo «marzo de 2027»; {{AREA}} = por ejemplo «operaciones»; {{FECHA_COMITE}} = por ejemplo «jueves 25»; {{MES_ANTERIOR}} = por ejemplo «febrero de 2027».',
              'Lista las variables al inicio con un ejemplo: quien rellena sabe qué poner.',
              'Alguien escribe «el mes pasado» y Claude no sabe de qué fecha se trata.'
            ],
            [
              'Si alguna variable sigue entre llaves o falta, pregúntamela antes de empezar.',
              'Frena que la plantilla se use a medio rellenar.',
              'Claude rellena el hueco con una suposición y nadie lo nota.'
            ],
            [
              'Te adjunto la exportación de absentismo de {{MES}} de {{AREA}}. Lo presentaré al comité el {{FECHA_COMITE}}, que decide si se refuerza la cobertura.',
              'Material y para qué, con variables en lo que cambia.',
              'Un informe correcto que no sirve para la decisión del comité.'
            ],
            [
              'Entrega una tabla y tres conclusiones de una línea, cada una con su cifra y la columna de la que sale. Compara con {{MES_ANTERIOR}}.',
              'Formato fijo, igual cada mes, para poder comparar.',
              'Cada persona recibe un formato distinto.'
            ],
            [
              'Si un grupo tiene menos de cinco personas, no lo muestres. Si algo no consta, dilo; no lo deduzcas. Al final, dime lo que no has podido comprobar.',
              'Límites permanentes con aviso final: te dice dónde mirar.',
              'Muestra grupos que identifican a alguien o rellena huecos sin avisar.'
            ]
          ],
          descartado: [
            ['Una plantilla con diez variables, una por cada detalle', 'Nadie la rellena bien y se parece a escribir el prompt entero cada vez. Mejor tres a cinco y reglas fijas.'],
            ['Guardar el prompt «a mano» en la memoria de cada persona', 'Cada uno lo recordará distinto: la plantilla debe vivir en un archivo que todos usen.']
          ],
          verifica: [
            'Rellénala con los datos de un mes ya conocido y comprueba que el resultado coincide con el informe antiguo.',
            'Déjala con una variable sin rellenar: debe preguntar antes de empezar.',
            'Pásala a un compañero que no la ha visto: ¿obtiene un informe parecido?',
            'Revisa que las cifras de la tabla suman el total de la exportación.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Plantilla para el aviso mensual de vacaciones pendientes. Hay tres fallos.',
            lineas: [
              'Redacta el aviso de vacaciones pendientes de {{MES}} para {{AREA}}.',
              'Escribe «Hola Marta» al principio de cada aviso.',
              'Tono cercano, menos de 80 palabras, con el plazo del {{FECHA_LIMITE}}.',
              'Usa las variables {{A}}, {{B}}, {{C}} y {{D}} según te parezca.',
              'Si falta alguna variable, pregúntamela antes de redactar.'
            ],
            fallos: [
              [1, 'Un nombre escrito a mano dentro del texto fijo: en otro mes o para otra persona saldrá mal.', 'Convertirlo en variable: «Escribe "Hola {{NOMBRE}}" al principio».'],
              [3, 'Variables con nombres sin significado: nadie sabe qué poner en cada una.', 'Nombres claros ({{AREA}}, {{FECHA_LIMITE}}) y un ejemplo de valor.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Versiones: cambiar sin perder lo que funcionaba',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El viernes que alguien «mejoró» el prompt',
          texto: [
            'Un viernes, un compañero retoca la plantilla del informe para que suene más formal. El lunes, tres informes salen distintos y nadie sabe qué cambió ni cómo volver a lo anterior. Ni siquiera hay una copia.',
            'No es un problema de Claude: es de gestión. Un prompt que usa un equipo se trata como cualquier documento importante: se guarda cada versión y se anota por qué cambió.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Versionar: nombre, fecha, qué cambió y por qué',
          texto: [
            '<strong>Versionar</strong> (<em>versioning</em>) es guardar cada cambio del prompt como una versión nueva, con una pequeña ficha de cuatro datos: el nombre, la fecha, qué cambió y, sobre todo, por qué.',
            'El «por qué» es lo que más se olvida y lo que más ayuda dentro de seis meses, cuando alguien quiera borrar una línea rara. Esa línea tenía un motivo; sin la ficha, nadie lo sabe.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'La ficha de una versión',
          intro: 'Así se ve la cabecera de un archivo de prompt. Al unir los trozos sale la ficha entera.',
          partes: [
            ['Nombre: informe-absentismo-mensual · versión 1.1\n', 'Nombre y versión', 'Qué prompt es y cuál de sus versiones.'],
            ['Fecha: 2027-03-04\n', 'Fecha', 'En formato año-mes-día: se ordena sola.'],
            ['Qué cambió: añadida la regla de no mostrar grupos de menos de cinco personas.\n', 'Qué cambió', 'Una frase concreta que cualquiera puede comprobar en el texto.'],
            ['Por qué: en febrero el informe mostró un grupo de tres personas que se podía identificar.', 'Por qué', 'El motivo que evitará que alguien lo borre sin saberlo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Cuatro fichas de cambio de una plantilla. ¿Cuál no sirve dentro de seis meses?',
            lineas: [
              'v1.1 · 2027-03-04 · Añadida la regla de grupos de menos de cinco personas · Por qué: un grupo de tres se podía identificar.',
              'v1.2 · 2027-04-02 · Variable {{MES_ANTERIOR}} añadida · Por qué: la comparación estaba escrita a mano.',
              'v1.3 · 2027-04-30 · Mejoras varias · Por qué: sonaba mejor.',
              'v2.0 · 2027-06-10 · Cambia el formato a una tabla y tres conclusiones · Por qué: el comité pidió algo más corto.'
            ],
            fallo: 2,
            porque: '«Mejoras varias» no dice qué se tocó y «sonaba mejor» no es un motivo que ayude a decidir si se puede deshacer.',
            arreglo: 'Anotar cada cambio por separado, con el síntoma que lo motivó y una frase que se pueda comprobar.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Una carpeta para los prompts',
          texto: [
            'Los prompts viven en archivos de texto dentro de una carpeta que todo el equipo conoce, no en mensajes antiguos del chat. Con unos pocos archivos fijos es suficiente.',
            'Uno de ellos guarda los <strong>casos guardados</strong> (<em>test cases</em>): entradas reales o ficticias, cada una con la respuesta que consideras buena. Sirven para probar un cambio antes de publicarlo; en la lección 4 los usarás.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Archivo o carpeta', 'Para qué sirve'],
            filas: [
              ['prompts/informe-absentismo-v1.1.md', 'La versión en uso, con su ficha en la cabecera'],
              ['prompts/archivo/', 'Las versiones anteriores, por si hay que volver atrás'],
              ['prompts/casos/', 'Casos guardados: entradas y la respuesta que consideras buena'],
              ['prompts/cambios.md', 'Lista de cambios, una línea por versión, la más nueva arriba']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Para la plantilla del informe, ¿qué número de versión corresponde a cada cambio? Pequeño: sube el segundo número (1.1). Grande, cambia lo que hace: sube el primero (2.0).',
            cajas: ['Pequeño (1.1)', 'Grande (2.0)'],
            items: [
              ['Se corrige un error de ortografía en un límite', 0, 'No cambia lo que hace la plantilla.'],
              ['Se añade una variable para la fecha del comité', 0, 'Es un ajuste: el resultado sigue siendo el mismo tipo de informe.'],
              ['Se pasa de una tabla y tres conclusiones a un resumen narrativo de una página', 1, 'Cambia lo que recibe quien lo lee: es otro producto.'],
              ['Se reescribe todo para que el informe lo lea dirección y no el comité de planta', 1, 'Cambia el público y el objetivo: se trata como una versión mayor.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: criterios antes que cambios',
          texto: [
            'La documentación de Anthropic sobre ingeniería de prompts propone, antes de optimizar un prompt, definir qué es un buen resultado y tener formas de probarlo. Es la base de versionar con cabeza: no cambias porque suena mejor, cambias porque un caso concreto falla.',
            'Un buen equipo trata sus prompts como código: se guardan en un lugar compartido, cada cambio queda anotado y se prueba antes de usarlo.'
          ],
          fuente: { nombre: 'Anthropic · Prompt engineering overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', oficial: true },
          aprende: [
            'Define qué es un buen resultado antes de tocar el prompt.',
            'Cada cambio responde a un caso que falló, no a una impresión.',
            'Un prompt compartido se guarda y se anota como cualquier documento clave.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El camino de un cambio, de la idea al uso',
          nodos: [
            ['Tú', 'Quieres cambiar algo'],
            ['Versión en uso', 'La que funciona hoy'],
            ['Versión nueva', 'Copia con el cambio'],
            ['Casos guardados', 'Tus pruebas de siempre']
          ],
          pasos: [
            [0, 2, 'Copias la versión en uso y haces el cambio en la copia', 'La versión que funciona no se toca: si algo sale mal, sigue ahí.'],
            [2, 3, 'Pasas la versión nueva por tus casos guardados', 'Compruebas que lo que antes salía bien sigue saliendo bien.'],
            [3, 0, 'Comparas los resultados con los de la versión en uso', 'Decides con ejemplos, no con una impresión de «parece mejor».'],
            [0, 1, 'Si mejora, anotas la ficha y la versión nueva pasa a ser la de uso', 'La antigua va a archivo/: puedes volver a ella en un minuto.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo publicas un cambio en una plantilla que usa tu equipo.',
            pasos: [
              ['Copiar la versión en uso y aplicar el cambio en la copia', 'Nunca se edita la versión que otros están usando.'],
              ['Probar la copia con los casos guardados', 'Se comprueba que no rompe lo que ya funcionaba.'],
              ['Escribir la ficha: fecha, qué cambió y por qué', 'Antes de publicar, mientras recuerdas el motivo.'],
              ['Pasar la anterior a archivo/ y avisar al equipo', 'El equipo sabe qué versión es la buena y se puede volver atrás.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Dos personas del equipo editan a la vez el mismo archivo de la plantilla del informe y cada una guarda su versión encima de la otra.',
            datos: [
              ['Problema', 'Se pierde el cambio de la primera persona'],
              ['Fichas', 'Ninguna: nadie anotó qué había tocado'],
              ['Copia anterior', 'No existe'],
              ['Objetivo', 'Cambiar sin pisarse y poder volver atrás']
            ],
            o: [
              ['Acordar quién edita y trabajar siempre sobre copias con versión nueva, con su ficha, y archivar la anterior', true, 'Evita pisarse, deja el rastro de cada cambio y permite volver a una versión que funcionaba.'],
              ['Pedir que solo una persona toque la plantilla, para siempre', false, 'Soluciona el pisotón pero crea un cuello de botella y no deja constancia de por qué cambia nada.'],
              ['Confiar en que el chat guardará las versiones antiguas', false, 'Un chat no es un archivo de versiones: se pierde, se mezcla y nadie sabe cuál era la buena.']
            ],
            experto: 'El prompt es un documento del equipo: se copia, se cambia con ficha, se prueba y se archiva la versión anterior.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Mantener: limpiar, ordenar y probar',
      minutos: 18,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Los prompts también envejecen',
          texto: [
            'Un prompt que se usa un año acumula parches: una regla por cada fallo que hubo, una frase de otra persona, un truco que alguien leyó en un foro. Con el tiempo, nadie sabe cuáles siguen haciendo falta.',
            'Y además Claude cambia: lo que ayudaba a un modelo antiguo puede estorbar a uno reciente. Mantener un prompt es limpiarlo de vez en cuando, igual que se revisa un contrato.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres suciedades típicas',
          texto: [
            'Al revisar un prompt heredado, busca estas tres cosas. Ninguna se nota a primera vista, y las tres hacen peor el resultado.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Reglas que se contradicen', '«Sé breve» en una línea y «explica cada paso con detalle» en otra: Claude tiene que elegir y no sabes cuál.'],
              ['Muletillas de otra época', '«Piensa paso a paso» o «respira hondo»: frases que se copian de prompt en prompt. Muchos modelos actuales ya razonan solos; compruébalo con tus casos y quita lo que no aporte.'],
              ['Énfasis exagerado', 'Mayúsculas, «NUNCA», «MUY IMPORTANTE»: algunos modelos recientes las obedecen con tanta fuerza que se pasan de rosca.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Prompt heredado de un asistente de dudas de nómina (ficticio). Hay cuatro fallos.',
            lineas: [
              'Responde de forma muy breve, máximo dos frases.',
              'NUNCA, BAJO NINGÚN CONCEPTO, uses un tono informal. ES CRÍTICO.',
              'Piensa paso a paso antes de contestar, y respira hondo.',
              'Explica siempre cada cálculo con todo detalle.',
              'Cita el apartado de la política que usas.'
            ],
            fallos: [
              [0, 'Se contradice con la línea 3 de abajo («explica cada cálculo con todo detalle»): Claude no sabe si ser breve o detallado.', 'Decidir una sola regla: «Respuesta de una frase; si hay cálculo, añade una línea con la fórmula».'],
              [1, 'El énfasis en mayúsculas es excesivo: algunos modelos recientes lo aplican con rigidez y puede rechazar incluso un tono cercano razonable.', 'Escribirlo con calma y con motivo: «Usa un tono formal, porque las respuestas se envían a la plantilla completa».'],
              [2, 'Muletillas heredadas que probablemente ya no hacen falta; no aportan información.', 'Quitarlas y comprobar con los casos guardados que el resultado no empeora.'],
              [3, 'Choca con la primera regla (es la otra mitad de la contradicción).', 'Quedarse con la regla acordada arriba y borrar esta.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'De lo más estable a lo menos estable',
          texto: [
            'Un prompt de producción tiene partes que casi nunca cambian (el papel, las reglas) y partes que cambian cada vez (el dato de hoy, la pregunta). Escríbelas en este orden: primero lo más estable, al final lo más cambiante.',
            'Hay una razón práctica: la <strong>caché</strong> (<em>cache</em>) permite reutilizar el principio de un mensaje cuando es idéntico en cada uso, y así sale más barato y rápido. Si lo que cambia está al principio, nada se reutiliza.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena las partes de un prompt de producción, de la más estable a la menos estable.',
            pasos: [
              ['Papel y reglas permanentes del asistente', 'No cambian en meses: van primero.'],
              ['Documentos de referencia que casi no cambian (la política vigente)', 'Cambian de vez en cuando, con versión nueva.'],
              ['Ejemplos y formato de salida de la plantilla', 'Cambian al mejorar la plantilla, no cada día.'],
              ['Los datos de hoy y la pregunta concreta', 'Cambian en cada uso: van al final.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Probar antes de reemplazar',
          texto: [
            'Antes de sustituir un prompt que ya funciona, pruébalo con unos pocos casos guardados: de cinco a diez, cada uno con la respuesta que consideras buena. Incluye al menos un caso difícil y uno que antes falló.',
            'Pasa los mismos casos por la versión en uso y por la nueva y compara. Si la nueva arregla lo que querías y no rompe nada, se publica. Si no, sigues con la antigua y has perdido diez minutos, no un mes de informes.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Has limpiado un prompt heredado: quitaste «piensa paso a paso» y las mayúsculas. ¿Cómo decides si reemplazas el anterior?',
            o: [
              ['Lo pruebo con una pregunta nueva y, si responde bien, lo publico', false, 'Una sola prueba no enseña si rompiste algo que antes funcionaba: los casos que ya conoces son la referencia.'],
              ['Lo publico ya: si la limpieza tiene sentido, no puede empeorar', false, 'Puede empeorar: a veces una línea rara resolvía un caso que ahora vuelve a fallar.'],
              ['Paso mis casos guardados por las dos versiones y comparo, incluidos los difíciles', true, 'Sabes qué cambió y si mejoró algo sin romper lo anterior; con evidencia, no con impresiones.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Pedirle a Claude una auditoría de un prompt heredado',
          donde: 'chat',
          situacion: 'Heredas el prompt de un asistente de dudas de nómina (texto ficticio, sin datos reales). Quieres que Claude te señale qué limpiar, sin reescribirlo todavía.',
          piezas: [
            [
              '&lt;prompt_heredado&gt; …pega aquí el prompt completo… &lt;/prompt_heredado&gt;',
              'El texto va primero y entre etiquetas: Claude sabe qué se revisa.',
              'Mezcla el prompt con tus instrucciones y revisa tus órdenes en lugar del prompt.'
            ],
            [
              'Revisa el prompt como un compañero que lo recibe por primera vez. No lo reescribas: señala.',
              'Fija la tarea (señalar) y evita que cambie cosas sin que tú decidas.',
              'Te entrega un prompt nuevo con cambios que no puedes comparar con el original.'
            ],
            [
              'Busca: 1) reglas que se contradicen, 2) muletillas de otra época, 3) énfasis exagerado, 4) datos que caducan, 5) partes que cambian cada vez y están al principio.',
              'Convierte «mejóralo» en cinco comprobaciones concretas.',
              'Comentarios vagos tipo «podría ser más claro».'
            ],
            [
              'Formato: una tabla con la línea citada literalmente, el problema, qué propones y qué caso de prueba lo comprobaría.',
              'Cada hallazgo se puede localizar y se puede probar.',
              'Opiniones sueltas que no sabes cómo verificar.'
            ],
            [
              'Si algo es dudoso, dilo en lugar de quitarlo. No propongas añadir reglas nuevas que yo no haya pedido.',
              'Evita que limpie de más o que el prompt crezca otra vez.',
              'Sale un prompt más largo que el original.'
            ]
          ],
          descartado: [
            ['«Mejora este prompt»', 'Sin criterios, Claude cambia lo que quiere y no puedes comparar con la versión anterior.'],
            ['Aplicar todas las sugerencias de golpe', 'Si algo empeora, no sabrás cuál de los cinco cambios fue el culpable: mejor un cambio, una prueba.']
          ],
          verifica: [
            'Cada línea citada existe tal cual en el prompt heredado.',
            'Aplicas un cambio cada vez en una copia y lo pruebas con los casos guardados.',
            'Anotas la ficha de versión con el motivo de cada cambio.',
            'Si un cambio empeora un caso, lo descartas y lo anotas también.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un equipo guarda su prompt de producción en este orden. ¿Qué línea está mal colocada?',
            lineas: [
              'Eres el asistente de nómina del equipo de People Analytics. Respondes en español y citas la política.',
              'La fecha de hoy es 12 de marzo y el cierre de nómina es el día 25.',
              '&lt;politica&gt; …texto vigente de la política de nómina… &lt;/politica&gt;',
              'Formato: respuesta en una frase y la cita del apartado.'
            ],
            fallo: 1,
            porque: 'La fecha de hoy cambia cada día y está en medio de lo estable: rompe la parte que podría reutilizarse y se desactualiza.',
            arreglo: 'Quitarla del prompt fijo y darla al final, junto a la pregunta de cada uso.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con un agente, los prompts de producción son archivos: el CLAUDE.md del proyecto y los archivos de definición de cada subagente (el texto que dice quién es, qué hace y qué no toca). Se cargan solos al empezar y el agente trabaja con ellos sin ti delante.',
            'Por eso todo lo de este tema se aplica con más razón: cada línea cuesta en cada sesión (tokens y atención) y un cambio mal probado afecta a todas las tareas siguientes. Compensa cuando muchas tareas lo repiten. Para una tarea única, basta un chat.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Los prompts de producción de un agente son archivos',
          encargo: 'Encargo: preparar el informe mensual de absentismo cada mes',
          jefe: { nombre: 'el agente principal', hace: 'lee CLAUDE.md al empezar y reparte el trabajo' },
          equipo: [
            ['De cálculo', 'su archivo de definición dice cómo calcular y qué no tocar'],
            ['Revisor', 'su archivo de definición dice cómo comprobar los totales y qué informar']
          ],
          carpeta: ['CLAUDE.md', '.claude/agents/', 'prompts/casos/', 'informes/'],
          pasos: [
            ['encargo', 'El agente principal arranca y lee CLAUDE.md', 'Es el manual permanente del proyecto: debe ser corto, estable y con su ficha de versión.'],
            ['reparte', 'Lanza cada subagente con su archivo de definición', 'Cada archivo es un prompt de producción: se versiona y se prueba como cualquier otro.'],
            ['trabajan', 'Cada uno trabaja con las reglas que le dio su archivo', 'Si una regla está mal, falla en cada ejecución sin que te avise.'],
            ['informes', 'Dejan sus resultados en informes/', 'Tus casos guardados sirven para comprobar que el cambio de un archivo no rompe el resultado.'],
            ['entrega', 'Tú revisas contra el criterio de «hecho»', 'La supervisión sigue siendo tuya: el agente cumple lo que dicen sus archivos, bien o mal.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Quieres añadir al archivo de un subagente una regla nueva que viste en un foro. ¿Qué haces?',
            o: [
              ['La copio en una copia del archivo, la paso por mis casos guardados y, si no empeora nada, la publico con su ficha', true, 'Un cambio en un archivo de agente afecta a todas las ejecuciones futuras: se prueba antes y se anota por qué.'],
              ['La añado directamente: un subagente se corrige solo si falla', false, 'Un agente no se corrige solo: aplicará la regla en cada ejecución y quizá nadie lo note hasta tarde.'],
              ['La añado al principio del archivo en mayúsculas para que no se ignore', false, 'El énfasis fuerte puede hacer que algunos modelos recientes la apliquen con exceso; y no sustituye a probarla.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: 'ys6YQ2yfBpM',
          titulo: 'Your Old Prompts Are Making Claude Worse',
          canal: 'AI Engineer (charla de Lance Martin, Anthropic)',
          idioma: 'en',
          oficial: true,
          porque: 'un ingeniero de Anthropic explica el ciclo de vida de un prompt: cómo se acumulan instrucciones viejas que ya no ayudan, por qué conviene limpiarlas, ordenar lo estable primero para aprovechar la caché y medir los cambios con pruebas. Es el mejor para esta lección; el de Anthropic sobre agentes (en «Para profundizar») sirve para diseñar el prompt de un agente desde cero.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'En el mantenimiento de un prompt de producción, ¿qué haces con cada hallazgo?',
            cajas: ['Quitar', 'Reescribir con calma', 'Dejar'],
            items: [
              ['«Piensa paso a paso, respira hondo» heredado de hace dos años', 0, 'Una muletilla sin información; se quita y se comprueba con los casos guardados.'],
              ['«NUNCA muestres grupos de menos de cinco personas, ES CRÍTICO»', 1, 'La regla es buena; el énfasis sobra. Se reescribe con motivo y sin gritar.'],
              ['«Cita siempre el apartado de la política que usas»', 2, 'Es una regla útil, comprobable y con sentido: se queda.'],
              ['«Hoy el cierre es el día 25»', 0, 'Un dato del día en un archivo permanente: caduca y confunde.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Qué va en las instrucciones permanentes y qué en el mensaje de hoy?',
      cajas: ['Instrucciones permanentes', 'Mensaje de hoy'],
      items: [
        ['«Responde en español, en menos de 120 palabras, citando el apartado de la política»', 0, 'Es una regla de trabajo que vale siempre.'],
        ['«Analiza la exportación de marzo del área de operaciones»', 1, 'Depende de un mes y de un área concretos.'],
        ['«Si algo no consta, dilo; no lo deduzcas, porque el comité solo acepta datos comprobables»', 0, 'Regla permanente con su motivo.'],
        ['«Hoy el comité empieza a las 16:00»', 1, 'Un dato del día: caduca.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tienes un prompt que cambia cada mes en cuatro datos y lo copias y editas a mano. ¿Qué haces?',
      o: [
        ['Seguir copiando: es rápido y lo conoces', false, 'Cada edición a mano es una ocasión de olvidar un cambio y de que otra persona lo haga distinto.'],
        ['Convertirlo en plantilla con cuatro variables de nombre claro y un ejemplo cada una', true, 'Lo fijo queda protegido, lo que cambia queda marcado y cualquiera puede rellenarla.'],
        ['Convertir todas las palabras en variables para tener máxima flexibilidad', false, 'Con demasiadas variables nadie la rellena bien: la plantilla deja de ahorrar trabajo.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'En esta plantilla, ¿qué línea es un fallo?',
      lineas: [
        'Informe de {{MES}} del área de {{AREA}}.',
        'Compara con diciembre y señala los tres mayores cambios.',
        'Si falta alguna variable, pregúntamela antes de empezar.',
        'Si un grupo tiene menos de cinco personas, no lo muestres.'
      ],
      fallo: 1,
      porque: 'El mes de comparación está escrito a mano: en cuanto cambie el mes, la plantilla seguirá comparando con diciembre.',
      arreglo: 'Convertirlo en variable: «Compara con {{MES_ANTERIOR}}».'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para publicar un cambio en un prompt que usa tu equipo.',
      pasos: [
        ['Copiar la versión en uso y aplicar el cambio en la copia', 'No se edita lo que otros están usando.'],
        ['Pasar la copia por los casos guardados y comparar', 'Se comprueba que no rompe nada.'],
        ['Anotar la ficha: fecha, qué cambió y por qué', 'Mientras se recuerda el motivo.'],
        ['Archivar la versión anterior y avisar al equipo', 'Se puede volver atrás y todos usan la misma.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'En una ficha de versión, ¿qué dato es el más útil dentro de seis meses y el que más se olvida?',
      o: [
        ['La hora exacta del cambio', false, 'No ayuda a decidir nada sobre el contenido del prompt.'],
        ['El nombre de quien lo escribió', false, 'Puede ser útil para preguntar, pero no explica por qué existe la regla.'],
        ['El porqué del cambio', true, 'Impide que alguien borre una línea rara sin saber qué problema resolvía.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Un prompt heredado de un asistente de dudas del convenio. Hay tres fallos.',
      lineas: [
        'Responde siempre en menos de dos frases.',
        'Explica cada respuesta con todo el detalle posible.',
        'MUY IMPORTANTE: NUNCA INVENTES NADA, ES CRÍTICO.',
        'Cita el artículo del convenio que usas.'
      ],
      fallos: [
        [0, 'Choca con la regla de explicar con todo el detalle: Claude no sabe cuál cumplir.', 'Una sola regla: «Una frase y, si hay cálculo, una línea con la fórmula».'],
        [1, 'Es la otra mitad de la contradicción.', 'Borrarla y dejar solo la regla acordada.'],
        [2, 'Énfasis exagerado: aporta rigidez, no información.', '«Usa solo el convenio adjunto, porque una respuesta inventada puede llevar a una decisión equivocada».']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena un prompt de producción de lo más estable a lo menos estable.',
      pasos: [
        ['El papel y las reglas permanentes', 'Casi nunca cambian.'],
        ['La política de referencia vigente, entre etiquetas', 'Cambia con versión nueva de vez en cuando.'],
        ['El formato de salida y un ejemplo', 'Cambian al mejorar la plantilla.'],
        ['Los datos de hoy y la pregunta', 'Cambian cada vez: van al final.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un asistente interno usa un prompt de hace un año con «piensa paso a paso», mayúsculas y reglas que se contradicen. El equipo quiere limpiarlo.',
      datos: [
        ['Casos guardados', 'Ocho, uno de ellos difícil'],
        ['Versión en uso', 'v1.4, sin ficha desde la v1.2'],
        ['Riesgo', 'Romper algo que hoy funciona'],
        ['Objetivo', 'Prompt más corto sin perder calidad']
      ],
      o: [
        ['Reescribirlo entero esta tarde y publicarlo si «suena mejor»', false, 'Sin pruebas ni ficha no sabrás qué mejoró, qué empeoró ni cómo volver atrás.'],
        ['Hacer una copia, aplicar un cambio cada vez, pasar los ocho casos y publicar con ficha lo que no empeore', true, 'Cambios pequeños, evidencia en cada paso y marcha atrás posible.'],
        ['No tocarlo: si funciona, mejor no arriesgar', false, 'Los prompts viejos pueden empeorar el resultado con modelos nuevos; con casos guardados limpiar es seguro.']
      ],
      experto: 'Un cambio, una prueba, una ficha. Sin casos guardados no se limpia: se adivina.'
    },
    {
      tipo: 'elegir',
      p: 'Un archivo de definición de subagente tiene una regla mal escrita. ¿Qué pasa?',
      o: [
        ['Se aplica en cada ejecución del subagente hasta que alguien la corrija', true, 'Es un prompt de producción: lo que dice ahí gobierna todas las tareas siguientes.'],
        ['El agente la detecta y se corrige solo después de fallar una vez', false, 'Un agente no reescribe sus propias instrucciones permanentes por su cuenta.'],
        ['Solo afecta a la primera tarea y después se olvida', false, 'El archivo se vuelve a cargar cada vez que se lanza el subagente.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué haces con cada línea de un prompt heredado?',
      cajas: ['Quitar', 'Reescribir', 'Dejar'],
      items: [
        ['«Hoy es el cierre de nómina»', 0, 'Un dato del día en un archivo permanente.'],
        ['«NUNCA muestres datos de personas, ES CRÍTICO»', 1, 'La regla vale; se reescribe sin gritar y con motivo.'],
        ['«Cita el apartado de la política que usas»', 2, 'Útil y comprobable.'],
        ['«Respira hondo y piensa paso a paso»', 0, 'Muletilla sin información; se quita y se comprueba con los casos.']
      ]
    }
  ],
  hazlo: {
    titulo: 'La carpeta prompts/ del Copiloto de People Analytics',
    minutos: 50,
    enunciado: 'Elige un prompt que uses o puedas usar cada mes en tu trabajo (por ejemplo, un resumen de absentismo, de rotación o de una encuesta). Con datos ficticios o seudonimizados: 1) conviértelo en plantilla con tres a cinco variables y ejemplos; 2) crea la carpeta prompts/ con la versión en uso, una carpeta archivo/ y un archivo cambios.md; 3) escribe la ficha de la versión 1.0; 4) guarda cinco casos en prompts/casos/ (uno difícil); 5) haz un cambio en una copia y pásala por los cinco casos. Después pega todo en el prompt para que Claude lo revise con la rúbrica, sin reescribirlo.',
    prompt: 'Actúa como un compañero que hereda mi carpeta prompts/ y debe mantenerla sin poder preguntarme nada. Evalúala con esta rúbrica y no la reescribas: señala.\n\nRÚBRICA: 1) Plantilla: ¿qué es fijo y qué variable, con nombres claros y ejemplos? 2) Ficha: ¿nombre, fecha, qué cambió y por qué, comprobables? 3) Carpeta: ¿se entiende dónde está la versión en uso, el archivo y los casos? 4) Casos guardados: ¿son suficientes, incluyen uno difícil y la respuesta esperada? 5) Limpieza: ¿hay reglas contradictorias, muletillas o énfasis exagerado? 6) Orden: ¿va lo más estable primero y lo cambiante al final?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto y una mejora concreta. Después, una lista de los casos que añadirías y por qué.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo.\n\nMI CARPETA: [pega aquí la plantilla, la ficha, la lista de archivos y los cinco casos]',
    donde: 'chat',
    debeSalir: [
      'Una plantilla con tres a cinco variables de nombre claro y un ejemplo de valor cada una.',
      'La estructura de la carpeta prompts/ con la versión en uso, archivo/, casos/ y cambios.md.',
      'La ficha de la versión 1.0 y la de un cambio posterior, con su porqué.',
      'Cinco casos guardados, uno de ellos difícil, y el resultado de pasar la versión nueva por ellos.'
    ],
    rubrica: [
      [
        'Plantilla y variables',
        'El prompt sigue con datos escritos a mano.',
        'Tres a cinco variables con nombre claro y ejemplo.',
        'Y una línea que pide preguntar si falta alguna, sin inventar.'
      ],
      [
        'Ficha de versión',
        'Sin fecha o con «mejoras varias».',
        'Nombre, fecha, qué cambió y por qué, comprobables.',
        'Y cada cambio responde a un caso concreto que falló.'
      ],
      [
        'Carpeta y archivo',
        'Un solo archivo sin la versión anterior.',
        'Versión en uso, archivo/ y cambios.md.',
        'Y cualquiera del equipo sabe cuál es la buena y cómo volver atrás.'
      ],
      [
        'Casos guardados',
        'Un caso o ninguno.',
        'Cinco casos con la respuesta esperada, uno difícil.',
        'Y uno de ellos es un fallo antiguo que no debe repetirse.'
      ],
      [
        'Limpieza y orden',
        'Reglas contradictorias, muletillas y mayúsculas sin revisar.',
        'Sin contradicciones ni énfasis exagerado y con el orden estable-variable.',
        'Y cada regla conservada tiene su motivo.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic · Prompting best practices',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 25,
      busca: 'Dónde habla de dar contexto y motivo, de usar etiquetas y de cómo reaccionan los modelos recientes al énfasis fuerte.'
    },
    {
      titulo: 'Anthropic · Prompt engineering overview',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
      oficial: true,
      minutos: 10,
      busca: 'Qué conviene definir y probar antes de empezar a optimizar un prompt.'
    },
    {
      titulo: 'Claude Code · Memory (CLAUDE.md)',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Qué se carga al empezar cada sesión y cómo mantener ese archivo corto y útil.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo es el archivo de definición de un subagente y qué escribir en él.'
    },
    {
      titulo: 'Prompting for Agents | Code w/ Claude',
      youtube: 'XSZP9GhhuAc',
      oficial: true,
      minutos: 25,
      busca: 'El mejor para diseñar el prompt de un agente desde cero (objetivo, límites, forma de terminar). El de la lección 4 es mejor para mantener y limpiar prompts que ya existen.'
    }
  ],
  glosario: [
    ['Instrucciones del sistema (system prompt)', 'Texto permanente que Claude lee antes de cada conversación: tu manual del puesto. En un proyecto del chat son las instrucciones del proyecto; en un agente, CLAUDE.md.'],
    ['Instrucción puntual', 'El encargo de hoy: depende de un documento, una fecha o un caso concreto.'],
    ['Plantilla (template)', 'Instrucción con huecos: lo fijo queda escrito y lo que cambia se marca con una variable.'],
    ['Variable', 'Dato que cambia en cada uso y se escribe entre dobles llaves con nombre claro, por ejemplo {{MES}}.'],
    ['Versionar (versioning)', 'Guardar cada cambio del prompt como una versión con nombre, fecha, qué cambió y por qué.'],
    ['Ficha de versión', 'Cabecera de cuatro datos de un archivo de prompt: nombre y versión, fecha, qué cambió y por qué.'],
    ['Casos guardados (test cases)', 'De cinco a diez entradas con la respuesta que consideras buena, para probar un cambio antes de publicarlo.'],
    ['Caché (cache)', 'Reutilizar el principio idéntico de un mensaje en cada uso para que sea más barato y rápido; por eso lo estable va primero.'],
    ['Prompt heredado', 'Prompt que viene de otra persona o de otra época, con parches acumulados que conviene revisar.'],
    ['Archivo de definición de subagente', 'Archivo que dice quién es un subagente, qué hace y qué no toca; es un prompt de producción más.']
  ],
  repaso: [
    ['¿Qué diferencia hay entre una instrucción permanente y una puntual?', 'La permanente (instrucciones del sistema o del proyecto) vale en todas las conversaciones y se escribe una vez; la puntual depende de un documento o una fecha y va en el mensaje.'],
    ['¿Qué lleva un buen manual permanente?', 'Quién eres y para quién, reglas con su motivo, formato por defecto, qué hacer ante dudas y lo que no se hace. Corto y sin datos del día.'],
    ['¿Cómo conviertes un prompt en plantilla?', 'Guardas la versión que funcionó, marcas lo que cambia como variables de nombre claro (tres a cinco) con ejemplo y la pruebas con un caso antiguo.'],
    ['¿Qué cuatro datos tiene la ficha de una versión?', 'Nombre y versión, fecha, qué cambió y por qué.'],
    ['¿Cuándo sube el primer número de versión?', 'Cuando cambia lo que hace el prompt o para quién es (2.0); un ajuste pequeño sube el segundo (1.1).'],
    ['¿Qué tres suciedades buscas en un prompt heredado?', 'Reglas contradictorias, muletillas de otra época («piensa paso a paso») y énfasis exagerado en mayúsculas.'],
    ['¿En qué orden se escribe un prompt de producción?', 'De lo más estable a lo menos estable: papel y reglas, documentos de referencia, formato, y al final los datos de hoy y la pregunta.'],
    ['¿Cómo pruebas un cambio antes de reemplazar un prompt?', 'Con casos guardados (cinco a diez, uno difícil): pasas los mismos por la versión en uso y la nueva y comparas.']
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Code · Memory (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents']
  ]
};
