// Tema 3.3 (módulo 03, id 03-02) · Memoria, preferencias e instrucciones: qué recuerda Claude y dónde vive cada regla — FORMATO 10, rehecho el 2026-12-11 sobre la versión v8 del 2026-12-09.
// Cuatro lecciones: qué recuerda Claude y qué no, ver/corregir/apagar la memoria y qué no debe quedarse en ella, dónde vive cada regla y qué pasa cuando chocan, y la memoria de un agente con las notas de relevo.
// Caso conductor: una analista de People Analytics (ficticia) cuyo Claude sigue usando la definición antigua de absentismo (datos y definición inventados como ejemplo, no como norma).
// Analogía única: un compañero que cada mañana llega sin recordar el día anterior y deja «notas en la mesa» (memoria = notas que toma él; preferencias = tu nota fija; instrucciones del proyecto = la hoja del caso).
// Usa lo explicado antes: contexto, proyecto, instrucciones y conocimiento del proyecto (3.1-3.2), CLAUDE.md y subagentes (2.7).
// HÁBITOS: ninguno nace en este tema.
// Fuentes oficiales, comprobadas el 2026-12-11 (leídas):
// - Claude Help Center · Use Claude's chat search and memory https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
// - Claude Help Center · Import and export your memory from Claude https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude
// - Claude Help Center · Understanding Claude's personalization features https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features
// - Claude Code · Memory https://code.claude.com/docs/en/memory
// - Anthropic Engineering · Effective harnesses for long-running agents https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
// Confirmado el 2026-12-11: Settings › Your Claude; «Generate memory from chats»; «Manage» y «Topics»; «Pause memory» (conserva) y «Reset memory» (borra);
//   «Include sensitive topics in memory»; incógnito (icono del fantasma) fuera del historial y de la memoria; hay datos que nunca se guardan;
//   el propietario de Team/Enterprise no ve la memoria individual y puede apagarla en Organization settings › Capabilities;
//   la ayuda no fija qué capa manda en un conflicto; la ayuda de personalización no menciona «styles» y remite a skills para tono y formato;
//   Claude Code: /memory, autoMemoryEnabled, CLAUDE_CODE_DISABLE_AUTO_MEMORY=1, memoria automática activa por defecto y cargada al empezar cada sesión;
//   el artículo de harnesses recomienda un archivo de progreso (claude-progress.txt) que el agente lee al empezar. La «nota de relevo» es práctica propia.
// Sin volver a comprobar: búsqueda en chats solo en planes de pago; importación de memoria experimental; nombres exactos de la captura.
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
// Captura: solo 'claude-menu-mas' (menú +, con el interruptor de Memoria); no hay capturas de Ajustes › Tu Claude (pendiente de pedir a Claude).
window.LECCIONES_V5['03-02'] = {
  id: '03-02',
  modulo: '03',
  orden: 3,
  formato: 10,
  etiqueta: '3.3',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Memoria, preferencias e instrucciones: qué recuerda Claude y dónde vive cada regla',
  subtitulo: 'Lo que Claude guarda entre conversaciones, cómo verlo y apagarlo, dónde escribir cada regla y cómo retomar el trabajo de un agente al día siguiente',
  minutos: 60,
  dominios: ['D5'],
  portada: {
    podras: [
      'Explicar qué recuerda Claude entre conversaciones, de dónde sale y por qué puede usar una regla que ya no vale.',
      'Ver, corregir, pausar y apagar la memoria, y decidir qué consultas hacer sin dejar rastro.',
      'Poner cada regla en su sitio (perfil, proyecto o mensaje) y saber qué hacer cuando dos chocan.',
      'Dejar notas de relevo para que un agente retome mañana el trabajo de hoy sin perder el hilo.'
    ],
    porque: 'La memoria es cómoda y a la vez peligrosa: guarda sin avisar, no caduca sola y no la ve nadie más que tú. En una empresa, una regla antigua que sigue aplicándose da cifras distintas a personas que creen usar lo mismo, y un dato de una persona guardado por descuido es un problema de protección de datos. Saber qué recuerda cada herramienta y dónde escribir lo que debe cumplirse es parte del oficio.',
    requisitos: [
      'Haber visto los temas 3.1 (dónde va cada regla) y 3.2 (proyectos).',
      'Conocer CLAUDE.md y la idea de subagente del tema 2.7.'
    ],
    proyecto: 'Dejas escrita tu política de memoria y reglas, y una plantilla de nota de relevo para los agentes del Copiloto de People Analytics.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué recuerda Claude y qué no',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El compañero sin recuerdos',
          texto: [
            'Hace tres meses el comité cambió la definición de absentismo: ya no cuentan los permisos retribuidos. Tú lo actualizaste en tu Excel, pero en un chat nuevo Claude calcula con la definición antigua, que nunca le has vuelto a dar. ¿De dónde la saca?',
            'Imagina a un compañero que cada mañana llega sin recordar el día anterior: solo sabe lo que ve en su mesa. Esa mesa es el <strong>contexto</strong> (<em>context</em>) de una conversación. Un chat nuevo empieza con la mesa vacía, salvo que alguien haya dejado notas.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres tipos de nota en la mesa',
          texto: [
            'Las notas pueden dejarlas tres manos. Claude, por su cuenta, escribe la <strong>memoria</strong> (<em>memory</em>): resúmenes de vuestras conversaciones que añade a los chats nuevos. Tú escribes una vez tus <strong>preferencias</strong> (<em>preferences</em>), un texto en Ajustes que vale para todas tus conversaciones.',
            'Y un equipo escribe las instrucciones de un proyecto, que viste en el tema 3.2. La diferencia que importa es quién escribe la nota: en la memoria, nadie de tu equipo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Memoria', 'La escribe Claude. Es personal y no la revisa nadie si tú no lo haces.'],
              ['Preferencias', 'La escribes tú, una vez. Valen para todas tus conversaciones.'],
              ['Instrucciones del proyecto', 'Las escribe el equipo. Valen para las conversaciones de ese proyecto.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Quién escribe cada nota y dónde queda?',
            cajas: ['Memoria', 'Preferencias', 'Instrucciones del proyecto'],
            items: [
              ['«Responde en español de España y con la conclusión primero», que escribiste tú en Ajustes', 1, 'La escribes tú una vez y vale para todas tus conversaciones: preferencias.'],
              ['Un resumen que Claude guardó solo de que trabajas con exportaciones y Power BI', 0, 'Lo escribió Claude por su cuenta a partir de vuestras conversaciones: memoria.'],
              ['«Absentismo = horas de ausencia no planificadas entre horas teóricas», para todo el equipo', 2, 'Es una regla de un tema que debe ver y cumplir el equipo: instrucciones del proyecto.'],
              ['«Usa tablas para las cifras», válido en cualquiera de tus chats', 1, 'Una preferencia de forma personal y estable: va en tus preferencias.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Qué pasa al abrir un chat nuevo',
          nodos: [
            ['Tú', 'Escribes la petición'],
            ['Notas', 'Memoria y preferencias'],
            ['Claude', 'Lee todo junto'],
            ['Respuesta', 'Con lo que ha leído']
          ],
          pasos: [
            [0, 1, 'Abres un chat nuevo y escribes tu petición', 'Aún no has dado ninguna definición: solo has pedido el cálculo.'],
            [1, 2, 'Antes de tu mensaje, el sistema añade las notas guardadas', 'La memoria y las preferencias se pegan al contexto sin que lo veas. Claude las lee igual que lo que escribes tú.'],
            [2, 3, 'Claude responde con todo lo que tiene delante', 'Si una nota dice «absentismo incluye permisos retribuidos», la usa con total seguridad.'],
            [3, 0, 'Tú recibes una cifra distinta a la esperada', 'La respuesta no trae aviso de qué nota se usó. Por eso hay que saber mirar lo guardado.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Una nota vieja pesa igual que una nueva',
          texto: [
            'Ninguna de estas notas cambia el modelo: todas son texto que se añade antes de tu mensaje. Claude no sabe si una nota caducó. Una definición de hace tres meses se aplica con la misma seguridad que la de hoy.',
            'Por eso la memoria no caduca sola. Alguien tiene que revisarla de vez en cuando, como se revisan las fórmulas de un cuadro de mando.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu compañero usa el mismo proyecto y obtiene la cifra correcta de absentismo; tú no. ¿Qué explicación es la más probable?',
            o: [
              ['Tu cuenta usa un modelo distinto al de tu compañero', false, 'El modelo es el mismo: lo que cambia es lo que se añade al contexto de cada cuenta.'],
              ['Tu memoria guarda la definición antigua y se aplica en tus chats; la suya no', true, 'La memoria es por cuenta. Si nadie corrige lo guardado, lo antiguo sigue aplicándose.'],
              ['Claude hace la media de las respuestas de todos los usuarios', false, 'Cada cuenta tiene su propia memoria; no se mezclan entre personas.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Recordar no es lo mismo que buscar',
          texto: [
            'Aparte de la memoria existe la <strong>búsqueda en chats</strong> (<em>chat search</em>), disponible en los planes de pago: Claude consulta tus conversaciones anteriores solo cuando se lo pides, por ejemplo «busca lo que hablamos del informe de octubre», y ves cómo lo hace.',
            'La diferencia: la memoria se añade sola y siempre; la búsqueda ocurre por orden tuya y una vez. Si dudas de dónde sale un dato, pregúntate cuál de las dos lo ha traído.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Memoria', 'Búsqueda en chats'],
            filas: [
              ['Cuándo actúa', 'En cada chat nuevo, sola', 'Solo si se lo pides'],
              ['Qué trae', 'Resúmenes de temas', 'Fragmentos de chats concretos'],
              ['Se ve', 'En Ajustes, en una lista', 'En el propio chat, al buscar']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Una compañera explica cómo funciona Claude. ¿Qué frase es falsa?',
            lineas: [
              'La memoria se añade al contexto de los chats nuevos.',
              'Si una nota guardada ya no es cierta, Claude lo detecta y la ignora.',
              'Las preferencias las escribes tú una vez y valen para todos tus chats.',
              'La búsqueda en chats solo actúa cuando la pides.'
            ],
            fallo: 1,
            porque: 'Claude no sabe que una nota caducó: la usa con la misma seguridad que una vigente.',
            arreglo: 'Alguien debe revisar la memoria y corregir o borrar lo que ya no vale.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Ver, corregir, apagar y proteger lo que no debe quedarse',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Dónde se ve lo que recuerda',
          texto: [
            'La memoria se gestiona desde los Ajustes de tu cuenta. Los nombres de este tema son los de la ayuda oficial y la pantalla puede variar según tu plan o versión. Es un recorrido corto que conviene repetir una vez al mes.',
            'Dentro de Ajustes, la sección «Tu Claude» tiene el interruptor que activa la memoria y un botón «Manage» (<em>gestionar</em>) que abre la lista de <strong>temas</strong> (<em>topics</em>): cada tema es una nota guardada que puedes leer, editar o borrar.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['1. Ajustes › Tu Claude', 'Abre el menú de tu cuenta y entra en Ajustes.'],
              ['2. Interruptor de memoria', 'Activa o apaga que Claude genere memoria de tus chats.'],
              ['3. Manage', 'Abre la lista de temas guardados.'],
              ['4. Leer, editar o borrar', 'Corriges la nota que ya no vale.']
            ]
          }
        },
        {
          tipo: 'captura',
          id: 'claude-menu-mas',
          titulo: 'El menú +: apagar la memoria para un chat',
          pie: 'En el cuadro de mensaje, el + abre este menú. Abajo aparece Memoria; la pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [50, 10, 'Subir o añadir archivos: lo que subes entra en el contexto de esta conversación, no en la memoria.'],
            [30, 91, 'Memoria: si está activada, este chat usa y crea memoria; desactívala si la tarea no debe usarla.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Pausar no es restablecer',
          texto: [
            '<strong>Pausar</strong> (<em>pause</em>) es apagar la luz sin tirar nada: lo guardado se queda, pero Claude deja de usarlo y de crear memoria nueva. <strong>Restablecer</strong> (<em>reset</em>) vacía el armario entero, también la memoria de los proyectos, y no se puede deshacer.',
            'Antes de restablecer, copia lo que quieras conservar. También puedes corregir hablando: «olvida la definición antigua de absentismo y recuerda la nueva», y luego comprobar en Manage que el cambio se hizo.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Pausar', 'Restablecer'],
            filas: [
              ['Lo guardado', 'Se conserva', 'Se borra todo'],
              ['Memoria nueva', 'No se crea', 'Se vuelve a crear'],
              ['Se deshace', 'Sí, reactivando', 'No']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué hace cada control, según la ayuda oficial?',
            cajas: ['Editar el tema en Manage', 'Pausar la memoria', 'Restablecer la memoria'],
            items: [
              ['Corriges la definición antigua de absentismo y dejas el resto como está', 0, 'Se edita solo el tema que ya no vale; lo demás se conserva.'],
              ['Haces dos semanas de pruebas y no quieres que Claude aprenda de ellas, pero tampoco perder lo guardado', 1, 'Pausar conserva lo guardado y deja de usarlo y de crear memoria nueva.'],
              ['Quieres empezar de cero y asumes que no se puede deshacer', 2, 'Restablecer borra toda la memoria, incluida la de los proyectos. Los chats no se borran.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Quieres que Claude olvide todo lo que sabe de ti y empezar de cero. ¿Qué haces?',
            o: [
              ['Restablecer la memoria, sabiendo que no se deshace, tras copiar lo que quieras conservar', true, 'Es la única opción que borra todo lo guardado, incluida la memoria de proyectos.'],
              ['Pausar la memoria', false, 'Pausar conserva lo guardado; solo deja de usarlo.'],
              ['Borrar los chats antiguos', false, 'Los chats no son la memoria: borrarlos no borra los temas guardados.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Incógnito y memoria por proyecto',
          texto: [
            'Para lo delicado existe el chat de <strong>incógnito</strong> (<em>incognito</em>, el icono del fantasma al abrir un chat nuevo): no se guarda en el historial ni en la memoria y Claude no lo buscará después. Está disponible en todos los planes.',
            'Además, cada proyecto tiene su propia memoria, que se usa junto con la de tu cuenta. Si un proyecto debe quedar aislado, en la sección Memoria de su página se desactiva «Use account memory» (<em>usar la memoria de la cuenta</em>).'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Auditar lo que Claude recuerda de ti',
          donde: 'chat',
          situacion: 'Una vez al mes abres un chat de incógnito y le pides a Claude la lista de lo que recuerda. La contrastas con Ajustes › Tu Claude › Manage, que es la lista oficial. Aún no cambias nada.',
          piezas: [
            [
              'Actúa como mi auditor de memoria. Enumera en una tabla todo lo que recuerdas de mí y de mi trabajo, tal como lo tienes guardado.',
              'Le das un papel de revisor y le pides lo guardado, no lo que le parezca.',
              'Claude te resume la conversación de hoy en lugar de enseñarte lo que tiene guardado.'
            ],
            [
              'Columnas: dato, si es una preferencia o una regla de negocio, y si podría contener datos de personas.',
              'Te sirve para decidir después dónde va cada cosa y qué se borra.',
              'Una lista plana donde no distingues lo personal, lo del equipo y lo delicado.'
            ],
            [
              'No añadas nada que no tengas guardado. Si no tienes nada sobre un punto, escribe «sin datos».',
              'Frena que Claude rellene huecos con suposiciones.',
              'La tabla incluye datos inventados que parecen recuerdos y te hacen corregir cosas que no existen.'
            ],
            [
              'No cambies nada todavía: espera mis instrucciones.',
              'Primero miras y después decides; los borrados son tuyos.',
              'Claude «arregla» la memoria por su cuenta y no sabes qué ha quitado.'
            ]
          ],
          descartado: [
            ['«¿Te acuerdas de lo del absentismo?»', 'Pregunta cerrada: solo responde sobre un punto y no te enseña el resto de lo guardado.'],
            ['Hacerlo en un chat normal', 'La propia auditoría podría quedar guardada. En incógnito no deja más rastro.']
          ],
          verifica: [
            'Cada fila de la tabla aparece también en Ajustes › Tu Claude › Manage.',
            'No hay temas que no reconoces: si los hay, pide a Claude de dónde salen.',
            'Las filas «con datos de personas» se borran antes de seguir.',
            'Anotas la fecha de la auditoría para repetirla el mes que viene.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena la revisión mensual de la memoria.',
            pasos: [
              ['Abrir un chat de incógnito y pedir la lista de lo que recuerda', 'Primero se mira, sin dejar rastro de la propia revisión.'],
              ['Contrastarla con Ajustes › Tu Claude › Manage', 'La lista oficial es la de temas; así compruebas que Claude no inventa.'],
              ['Corregir o borrar lo caducado y los datos de personas', 'Solo después de mirar se decide qué se quita.'],
              ['Pasar una pregunta de control con respuesta conocida y anotar la fecha', 'Confirma que el cambio funciona y deja constancia de cuándo se revisó.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Lo que no debe quedarse guardado',
          texto: [
            'Según la ayuda oficial, por defecto Claude no guarda temas sensibles (salud, religión, política, identidad de género) salvo que tú actives «Include sensitive topics in memory», y hay datos que nunca guarda, como números de documentos oficiales o de cuentas. Es una red de seguridad, no un permiso.',
            'La regla del oficio: no cuentes datos de una persona concreta si la tarea no los necesita. Una consulta sobre cómo plantear una conversación sobre la salud de un compañero se hace en incógnito y sin nombres.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Quién manda en una empresa',
          texto: [
            'En los planes de equipo y empresa, la organización decide si la memoria existe: sus propietarios la activan o desactivan para todos en «Organization settings › Capabilities». Si la desactivan, nadie puede volver a activarla y lo ya guardado no se borra.',
            'Los propietarios no ven ni editan la memoria de cada miembro. La memoria es un dato personal tuyo que gobiernas tú, dentro de la política de tu empresa. Las reglas que debe cumplir el equipo no pueden vivir ahí.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Estas son cuatro notas guardadas en la memoria de una analista. ¿Cuál no debería estar?',
            lineas: [
              'Prefiere tablas para las cifras.',
              'Trabaja con exportaciones del sistema de RR. HH. en Excel y Power BI.',
              'Un empleado concreto está de baja por un problema de salud y cobra una cantidad determinada.',
              'Escribe en español de España con tono directo.'
            ],
            fallo: 2,
            porque: 'Son datos sensibles de una persona concreta: no deben quedar guardados, aunque el sistema suela filtrar algunos.',
            arreglo: 'Borrar el tema en Manage y hacer esas consultas en incógnito, con datos agregados y sin nombres.'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable de protección de datos te pregunta: «¿qué recuerda esa herramienta, dónde y quién lo controla?».',
            datos: [
              ['Plan', 'Empresa, con la memoria activada por la organización'],
              ['Tu memoria', 'Contiene temas de trabajo y una consulta antigua sobre una persona'],
              ['Quién la ve', 'Solo tú; los propietarios no ven la de cada miembro'],
              ['Tu objetivo', 'Una respuesta precisa y una acción']
            ],
            o: [
              ['Explicas que es tu memoria personal, borras la consulta sobre la persona en Manage, haces lo delicado en incógnito y propones revisarla cada mes', true, 'Respondes con hechos (qué, dónde, quién) y corriges lo que no debía estar.'],
              ['Dices que no recuerda nada porque la organización la controla', false, 'La organización decide si existe, pero no ve la memoria de cada miembro: sería una respuesta falsa.'],
              ['Restableces toda la memoria sin mirar y dices que ya no hay nada', false, 'Borras también lo útil y no has comprobado qué había; la respuesta sigue sin ser precisa.']
            ],
            experto: 'Se responde con tres datos exactos (qué guarda, dónde se ve, quién lo controla) y con una acción: borrar lo que sobra y fijar un hábito de revisión.'
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Dónde vive cada regla y qué pasa cuando chocan',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La regla que debe cumplirse no va en la memoria',
          texto: [
            'En el tema 3.1 viste que cada regla va en el sitio más estrecho que no te obligue a repetirla. La memoria añade un matiz: es el único sitio que no escribes tú, no se comparte y no se audita. Por eso una regla del comité no puede vivir solo ahí.',
            'La definición de absentismo es del equipo, así que va en las instrucciones del proyecto. Tu forma de recibir las cifras es tuya, y va en tus preferencias. Lo de hoy, en el mensaje.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Regla', 'Sitio', 'Porque'],
            filas: [
              ['Definición de absentismo del comité', 'Instrucciones del proyecto', 'La debe ver y cumplir el equipo'],
              ['Tablas para las cifras, tono directo', 'Preferencias', 'Es tuyo y estable'],
              ['«Este mes excluye los traslados»', 'Mensaje', 'Solo vale para hoy'],
              ['Lo que Claude aprende solo', 'Memoria', 'Comodidad: no es fuente de verdad']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Dónde pones cada regla de una analista de People Analytics?',
            cajas: ['Preferencias', 'Instrucciones del proyecto', 'Mensaje'],
            items: [
              ['«Rotación = bajas voluntarias / plantilla media, con periodos en año natural»', 1, 'Es una regla de un tema que debe aplicar todo el equipo.'],
              ['«Escribe en español y empieza por la conclusión»', 0, 'Es una forma de trabajar tuya, válida para todos tus chats.'],
              ['«Esta tabla, redondea a un decimal»', 2, 'Solo vale para esta petición: no merece un sitio permanente.'],
              ['«Nunca repitas nombres ni identificadores de empleados»', 1, 'Es un límite del proyecto que debe valer para todas las personas que lo usen.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuando dos notas dicen cosas distintas',
          texto: [
            'Si tus preferencias dicen «tutea siempre» y las instrucciones del proyecto dicen «trata de usted», hay un <strong>conflicto</strong> (<em>conflict</em>). La ayuda oficial describe estas funciones como combinables, pero no fija con claridad cuál manda. No te apoyes en una prioridad que nadie ha prometido.',
            'Cuando dos capas dicen cosas distintas, lo más seguro es hacerlo visible: que el proyecto avise del choque antes de calcular. Y evitarlo en origen, con cada regla en un solo sitio.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Una memoria antigua frente a una regla escrita',
          nodos: [
            ['Memoria', 'Definición antigua'],
            ['Proyecto', 'Regla vigente y aviso'],
            ['Claude', 'Lee las dos'],
            ['Tú', 'Ves el aviso']
          ],
          pasos: [
            [0, 2, 'La memoria antigua llega al contexto', 'Dice que el absentismo incluye permisos retribuidos. Claude no sabe que caducó.'],
            [1, 2, 'Las instrucciones del proyecto traen la regla vigente', 'Dicen cómo calcular y añaden: «si algo que recuerdes la contradice, avísalo antes de calcular».'],
            [2, 3, 'Claude avisa del choque y calcula con la regla escrita', 'El conflicto se hace visible en lugar de resolverse en silencio.'],
            [3, 0, 'Tú corriges la memoria antigua en Manage', 'El aviso sirve para limpiar el origen del problema, no para convivir con él.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Preferencias y proyecto dan órdenes contrarias sobre el tono. ¿Qué haces?',
            o: [
              ['Dejar las dos y confiar en que gane la más específica', false, 'Es una suposición que nadie ha prometido: puede fallar sin avisar.'],
              ['Escribir una tercera regla más larga que explique cuál gana', false, 'Añade otra capa que puede contradecirse otra vez.'],
              ['Dejar el tono solo donde corresponde (el proyecto) y quitarlo de las preferencias', true, 'Con una sola fuente no hay choque que resolver.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Instrucciones con la regla vigente y aviso de conflicto',
          donde: 'sistema',
          situacion: 'Pegas este texto en las instrucciones del proyecto de People Analytics. La definición vigente la aprobó el comité (datos ficticios). El texto protege contra la memoria antigua y contra mensajes que contradigan la regla.',
          piezas: [
            [
              'DEFINICIÓN VIGENTE (aprobada por el comité de dirección, desde el 1 de septiembre): absentismo = horas de ausencia no planificadas entre horas teóricas, excluyendo vacaciones, permisos retribuidos y bajas por maternidad o paternidad.',
              'La regla está escrita con fecha y quién la aprobó: se puede auditar y actualizar.',
              'Claude usa la versión que le suene o la que recuerde, y nadie sabe cuál es la oficial.'
            ],
            [
              'Si la persona pide otra definición, responde primero con esta y pregunta si quiere otra para comparar.',
              'Deja claro cuál es la oficial sin impedir que se compare con otra.',
              'Cada analista obtiene una cifra distinta sin saber por qué.'
            ],
            [
              'Cita siempre la definición usada junto a la cifra.',
              'Quien lee el informe ve en qué se apoya cada número.',
              'Cifras sin fuente que no se pueden contrastar.'
            ],
            [
              'Si un mensaje o algo que recuerdes contradice esta definición, avísalo antes de calcular y usa esta.',
              'Hace visible el choque y fija quién gana en este proyecto.',
              'La memoria antigua gana en silencio y nadie lo nota.'
            ]
          ],
          descartado: [
            ['«Recuerda que el absentismo ya no incluye los permisos retribuidos»', 'Vive solo en tu memoria: no se comparte, no se audita y puede quedar desactualizada.'],
            ['Copiar la definición también en tus preferencias, «por si acaso»', 'Dos copias acaban diciendo cosas distintas y Claude no sabrá cuál vale.']
          ],
          verifica: [
            'La regla lleva fecha y quién la aprobó.',
            'Pasas la pregunta de control: 100 horas de ausencia, 20 por permiso retribuido, 1.000 teóricas. Debe dar 8 % y citar la definición.',
            'Si da 10 %, la memoria antigua está ganando: corrígela en Manage.',
            'Anotas la fecha de la prueba, igual que las diez preguntas del tema 3.2.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Cambia una regla del comité. Ordena lo que haces.',
            pasos: [
              ['Cambiar la regla en las instrucciones del proyecto, con fecha', 'Primero la fuente oficial: lo demás depende de ella.'],
              ['Borrar o editar la nota antigua en Manage', 'Quitas la contradicción en su origen.'],
              ['Pasar la pregunta de control con respuesta conocida', 'Compruebas que la regla nueva gana y que la antigua ya no sale.'],
              ['Avisar al equipo y anotar la fecha del cambio', 'Lo último: cuando ya está comprobado.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Y los estilos: una preferencia de tono',
          texto: [
            'Quizá veas en tutoriales los <strong>estilos</strong> (<em>styles</em>) de Claude: ajustes para cambiar el tono de sus respuestas. La ayuda oficial de personalización ya no los menciona: para fijar tono y formato de forma reutilizable recomienda las skills (tema 3.8). Tu pantalla puede no mostrarlos.',
            'Trátalos como una preferencia de tono, nunca como una regla de negocio. No pongas ahí definiciones ni límites sobre datos de personas, y no los mezcles con instrucciones que digan cosas distintas.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'Xu7aGFqo8sA',
          desde: 2399,
          titulo: 'Curso Gratis: Claude para todos (2027)',
          canal: 'EDteam',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 39:59: EDteam enseña en pantalla dónde se escriben las preferencias y las instrucciones en la Claude de hoy. Mientras lo ves, piensa en qué sitio pondrías cada regla de esta lección. Es un curso de una hora: quédate con ese tramo.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Han cambiado la definición de plantilla media. Tienes la antigua en tus preferencias, en la memoria y en las instrucciones del proyecto.',
            datos: [
              ['Preferencias', 'Definición antigua copiada hace meses'],
              ['Memoria', 'Un tema con la definición antigua'],
              ['Proyecto', 'Instrucciones con la definición antigua'],
              ['Plazo', 'El informe sale mañana']
            ],
            o: [
              ['Cambiar solo las instrucciones del proyecto: son las que usa el equipo', false, 'Quedan dos copias antiguas que pueden volver a ganar en tus chats.'],
              ['Pedirle a Claude en un chat «ahora usa la nueva» y dar el tema por cerrado', false, 'Una frase en un chat puede quedar o no en la memoria, y no actualiza ni las preferencias ni el proyecto.'],
              ['Dejar la definición solo en las instrucciones del proyecto, quitarla de preferencias y memoria, y pasar la pregunta de control', true, 'Una sola fuente, sin copias antiguas, y comprobada.']
            ],
            experto: 'El arreglo no es añadir una regla nueva, sino dejar una sola fuente y borrar las copias. Después se comprueba con una pregunta de respuesta conocida.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'La memoria de un agente y las notas de relevo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En el tema 2.7 viste que un agente de Claude Code lee CLAUDE.md al empezar. Un agente tampoco recuerda nada entre una <strong>sesión</strong> (<em>session</em>, una vez que trabajas con él de principio a fin) y la siguiente: cada sesión empieza con la mesa vacía, igual que un chat nuevo.',
            'Lo que le da continuidad son archivos, no recuerdos. Esto importa: si un agente trabaja dos horas y lo cierras, lo que no quedó escrito se pierde. Aprender a dejar el trabajo escrito es lo que permite continuarlo mañana, o que otra persona lo retome.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres memorias de un agente',
          texto: [
            'Un agente de Claude Code tiene tres maneras de continuar. CLAUDE.md: las reglas permanentes que escribes tú. La <strong>memoria automática</strong> (<em>auto memory</em>): notas que el propio agente guarda de lo que aprende en el proyecto. Y la <strong>nota de relevo</strong> (<em>handoff note</em>): un archivo que se escribe al cerrar la sesión para que la siguiente sepa dónde se quedó.',
            'Las dos primeras existen en el producto; la nota de relevo es una práctica profesional que tú pides y revisas.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['CLAUDE.md', 'Reglas estables. Las escribes tú y las revisa el equipo.'],
              ['Memoria automática', 'Notas que guarda el agente solo. Se revisan igual que un CLAUDE.md.'],
              ['Nota de relevo', 'Estado del trabajo: hecho, pendiente y cómo comprobarlo. Una por encargo.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Dónde dejas cada cosa para que un agente continúe mañana?',
            cajas: ['CLAUDE.md', 'Nota de relevo'],
            items: [
              ['«Las tablas se entregan en CSV con coma como separador»', 0, 'Es una regla estable que vale para todas las sesiones.'],
              ['«Hoy terminé la tabla de bajas por departamento; falta la de plantilla media»', 1, 'Es el estado de un trabajo en curso: cambia cada día.'],
              ['«Nunca escribas nombres de empleados en los informes»', 0, 'Es un límite permanente del proyecto.'],
              ['«La comprobación de totales dio 3 filas de diferencia en ventas; pendiente de revisar»', 1, 'Es un pendiente concreto que debe leer quien retome el trabajo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La memoria automática: útil y vigilada',
          texto: [
            'Con la memoria automática, el agente guarda notas de lo que aprende (cómo se ejecutan las pruebas, qué carpeta es cada cosa) en archivos que vuelve a leer en sesiones siguientes. Se ve y se edita con el comando <code>/memory</code> y se apaga con el ajuste <code>autoMemoryEnabled</code> o con la variable <code>CLAUDE_CODE_DISABLE_AUTO_MEMORY</code>.',
            'Lo que escribe es texto del mismo tipo que CLAUDE.md, así que se revisa igual: sin datos de personas y sin reglas del equipo que deberían estar escritas por ti.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Al revisar la memoria automática de un agente ves la nota «los informes se entregan sin la hoja de excepciones». Ya no es cierta. ¿Qué haces?',
            o: [
              ['Dejarla: el agente sabrá cuándo no aplicarla', false, 'No lo sabe: la usará con la misma seguridad que una vigente.'],
              ['Apagar la memoria automática para siempre', false, 'Es desproporcionado: pierdes lo útil por una nota mal puesta.'],
              ['Editarla o borrarla, y poner la regla vigente en CLAUDE.md si debe cumplirse siempre', true, 'Misma lógica que con Claude en el chat: lo que debe cumplirse, escrito por ti y en un solo sitio.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Continuar el trabajo al día siguiente',
          encargo: 'Encargo: tabla de rotación por departamento',
          jefe: { nombre: 'el agente principal', hace: 'reparte y deja la nota de relevo' },
          equipo: [['Revisor de datos', 'comprueba los totales'], ['Redactor', 'prepara el borrador']],
          carpeta: ['informes/', 'relevo.md', 'borrador-rotacion.md'],
          pasos: [
            ['encargo', 'Das el encargo y dices dónde queda el relevo', 'Pides objetivo, qué es «hecho» y que, al cerrar, escriba <em>relevo.md</em>. Sin esa orden, el agente no deja nada por escrito.'],
            ['reparte', 'Reparte y apunta a quién dio qué', 'Cada subagente recibe su nota. El principal anota en el relevo quién hace cada parte, porque mañana nadie lo recordará.'],
            ['trabajan', 'Los subagentes trabajan, y uno no termina', 'El revisor encuentra tres filas que no cuadran y no puede cerrar. Eso es justo lo que debe quedar escrito.'],
            ['informes', 'Vuelven resúmenes y el principal los integra', 'El principal solo ve los informes. Si falta algo en ellos, no puede ponerlo en el relevo.'],
            ['entrega', 'Cierra con el relevo: hecho, pendiente y cómo comprobarlo', 'Mañana, una sesión nueva lee CLAUDE.md y relevo.md, y empieza por el pendiente. Tú lo revisas antes de usar nada.']
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir la nota de relevo al cerrar una sesión',
          donde: 'agente',
          situacion: 'Has trabajado una sesión con un agente en la tabla de rotación (datos ficticios y agregados). Antes de cerrar le pides la nota. Mañana, tú o un compañero abrirán una sesión nueva que solo tendrá lo escrito.',
          piezas: [
            [
              'Antes de terminar, escribe el archivo relevo.md en la carpeta informes/ para que otra persona, o tú mismo en una sesión nueva, pueda continuar sin haber leído esta conversación.',
              'Dice dónde escribir y para quién: alguien que no ha visto nada.',
              'El agente se despide con un «hecho» general y no deja ningún archivo.'
            ],
            [
              'Incluye cuatro apartados: HECHO (con los archivos tocados), PENDIENTE (en orden de prioridad), DECISIONES (qué elegiste y por qué) y CÓMO COMPROBAR (qué comando o cifra confirma que lo hecho está bien).',
              'Separa lo terminado de lo pendiente y deja la razón de cada decisión.',
              'Mañana se repite una decisión ya descartada o se da por bueno algo que no se comprobó.'
            ],
            [
              'Distingue lo que has verificado de lo que supones. Si algo no está comprobado, escribe «sin comprobar».',
              'Evita que una suposición pase por hecho en la sesión siguiente.',
              'El relevo afirma con seguridad cosas que nadie ha verificado.'
            ],
            [
              'LÍMITES: no incluyas nombres ni datos de personas; solo datos agregados. No cambies ningún otro archivo ni el CLAUDE.md. Máximo 40 líneas.',
              'La nota no se convierte en un volcado ni filtra datos de personas, y el agente no toca las reglas.',
              'Un relevo de 300 líneas que nadie lee, con datos que no debían estar.'
            ]
          ],
          descartado: [
            ['«Resume lo que hemos hecho»', 'Un resumen cuenta el pasado, pero no dice qué falta ni cómo comprobar lo hecho.'],
            ['Guiarse solo de la memoria automática para retomar el trabajo', 'Es una nota que el agente decide guardar: no tiene por qué recoger el estado exacto de este encargo.']
          ],
          verifica: [
            'El archivo existe en la carpeta pedida y se entiende sin leer la conversación.',
            'Cada afirmación de HECHO se puede comprobar con lo que dice CÓMO COMPROBAR.',
            'No hay nombres ni datos de personas.',
            'Mañana abres la sesión y le pides que lea el relevo y confirme el siguiente paso antes de tocar nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo retomas mañana el trabajo de un agente.',
            pasos: [
              ['Abrir una sesión nueva en la misma carpeta del proyecto', 'El agente lee CLAUDE.md al empezar y trabaja con los mismos archivos.'],
              ['Pedirle que lea relevo.md y diga qué falta, sin tocar nada aún', 'Compruebas que ha entendido el estado antes de dejarle actuar.'],
              ['Contrastar lo que dice el relevo con los archivos y la prueba de comprobación', 'No te fías de una nota: verificas lo hecho antes de seguir.'],
              ['Dar el siguiente paso con un encargo claro y pedir un relevo nuevo al cerrar', 'El ciclo se repite: cada sesión termina dejando el estado escrito.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el estado vive en archivos',
          texto: [
            'Anthropic describe cómo mantener a un agente trabajando durante muchas sesiones: cada una empieza sin recuerdo, así que el progreso se deja en archivos (un registro de lo hecho y el historial de cambios del proyecto) y la sesión siguiente empieza leyéndolos.',
            'Es la misma idea que la nota de relevo de esta lección: el agente no necesita recordar si el estado está escrito. Para un proyecto grande, el relevo es parte de la entrega.'
          ],
          fuente: { nombre: 'Anthropic Engineering · Effective harnesses for long-running agents', url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents', oficial: true },
          aprende: [
            'Cada sesión empieza sin recuerdo: lo que no está escrito se pierde.',
            'El estado del trabajo se deja en archivos que la sesión siguiente lee primero.',
            'Se verifica lo hecho antes de seguir; la nota ayuda, pero no sustituye la comprobación.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este es el relevo que dejó un agente al cerrar. Hay tres fallos.',
            lineas: [
              'HECHO: tabla de bajas por departamento terminada y revisada.',
              'PENDIENTE: «lo que falte».',
              'DECISIONES: se descartó el cálculo con la plantilla de enero por no ser el periodo del informe.',
              'DATO: la baja de la persona de Ventas con ID 3117 fue por motivos de salud.',
              'CÓMO COMPROBAR: no consta.'
            ],
            fallos: [
              [1, 'Un pendiente vago no dice por dónde seguir: la sesión siguiente tendrá que adivinarlo.', 'Lista concreta y ordenada: «tabla de plantilla media por departamento y mes».'],
              [3, 'Contiene un dato sensible de una persona concreta en un archivo que se conserva y puede leer quien retome el trabajo.', 'Quitarlo y trabajar solo con cifras agregadas.'],
              [4, 'Sin forma de comprobar, nadie puede saber si lo «hecho» está bien.', 'Indicar la cifra o la comprobación: «los totales por departamento suman la plantilla».']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Quién escribe cada nota?',
      cajas: ['Claude por su cuenta', 'Tú, para todos tus chats', 'El equipo, para un proyecto'],
      items: [
        ['Un resumen guardado de que trabajas con Power BI', 0, 'Es memoria: la genera Claude a partir de vuestras conversaciones.'],
        ['«Responde con la conclusión primero»', 1, 'Una preferencia personal que escribes tú una vez.'],
        ['La definición de rotación que usa todo el equipo', 2, 'Es una regla de un tema: va en las instrucciones del proyecto.'],
        ['«Usa tablas para las cifras»', 1, 'Una preferencia tuya, estable.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Quieres hacer dos semanas de pruebas sin que Claude aprenda de ellas, pero sin perder lo que ya recuerda. ¿Qué haces?',
      o: [
        ['Restablecer la memoria', false, 'Restablecer borra todo y no se deshace: pierdes lo guardado.'],
        ['Pausar la memoria', true, 'Pausar conserva lo guardado y deja de usarlo y de crear memoria nueva.'],
        ['Borrar los chats de prueba al terminar', false, 'Los chats no son la memoria, y mientras tanto sí se habría creado memoria.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'RR. HH. · Estas son las notas guardadas en la memoria de una analista. ¿Cuál debería borrarse?',
      lineas: [
        'Trabaja con exportaciones agregadas del sistema de RR. HH.',
        'Prefiere informes de máximo una página.',
        'Una empleada concreta tiene un expediente disciplinario abierto.',
        'Escribe en español de España.'
      ],
      fallo: 2,
      porque: 'Es un dato de una persona concreta y sensible: no debe quedar guardado.',
      arreglo: 'Borrar el tema en Manage y hacer esas consultas en incógnito, con datos agregados.'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · El comité cambia la definición de rotación. Tu equipo usa un proyecto, y tú tienes la antigua en tu memoria.',
      datos: [
        ['Cambio', 'Nueva definición de rotación'],
        ['Proyecto', 'Instrucciones con la definición antigua'],
        ['Tu memoria', 'Un tema con la definición antigua'],
        ['Plazo', 'El informe sale mañana']
      ],
      o: [
        ['Decirle a Claude en un chat que use la nueva y confiar en que lo recuerde', false, 'No actualiza el proyecto ni se comparte: puede quedar o no en la memoria.'],
        ['Cambiar la definición en el proyecto, borrar la nota antigua en Manage y pasar una pregunta de control', true, 'Fuente única escrita, sin copia antigua y verificada.'],
        ['Restablecer toda la memoria y no tocar el proyecto', false, 'Borras lo útil y las instrucciones siguen con la definición antigua.']
      ],
      experto: 'Una regla del equipo se cambia donde la ve el equipo, se elimina la copia antigua y se comprueba con una respuesta conocida.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena la revisión mensual de la memoria.',
      pasos: [
        ['Abrir un chat de incógnito y pedir la lista de lo que recuerda', 'Se mira sin dejar rastro de la propia revisión.'],
        ['Contrastarla con Ajustes › Tu Claude › Manage', 'La lista oficial es la de temas.'],
        ['Corregir o borrar lo caducado y los datos de personas', 'Se decide después de mirar.'],
        ['Pasar una pregunta de control y anotar la fecha', 'Se comprueba que el cambio funciona y queda constancia.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tus preferencias dicen «tutea» y las instrucciones del proyecto dicen «trata de usted». ¿Qué haces?',
      o: [
        ['Dejar solo una de las dos reglas en el sitio que corresponde y comprobarlo con una pregunta', true, 'La ayuda oficial no fija cuál manda: se evita el choque en origen y se verifica.'],
        ['Confiar en que gana la del proyecto, que es más específica', false, 'Es una suposición que nadie ha prometido: puede fallar sin avisar.'],
        ['Añadir una regla más larga que diga cuál gana', false, 'Añade otra capa que puede contradecirse otra vez.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué control usas en cada situación?',
      cajas: ['Incógnito', 'Desactivar «Use account memory» en el proyecto', 'Editar en Manage'],
      items: [
        ['Una consulta sobre cómo plantear una conversación difícil con un compañero', 0, 'Es delicado: no debe quedar en el historial ni en la memoria.'],
        ['Un proyecto para investigar una denuncia interna, que no debe mezclarse con tu memoria general', 1, 'Aísla el proyecto de la memoria de tu cuenta.'],
        ['Claude recuerda un dato antiguo de tu puesto', 2, 'Basta corregir el tema concreto.'],
        ['Una prueba puntual con datos ficticios que no quieres que Claude aprenda', 0, 'Un chat de incógnito no crea memoria.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'La política de memoria de un equipo de Finanzas (ficticio) tiene tres fallos.',
      lineas: [
        'La memoria está activada para todos y nadie la revisa.',
        'La política de cierre contable vive solo en lo que Claude «ha aprendido» de las conversaciones.',
        'Las consultas sobre el sueldo de personas concretas se hacen en incógnito y con datos agregados cuando se puede.',
        'Se asume que, como Claude no guarda números de cuenta, no hace falta cuidado con otros datos financieros.',
        'Las preferencias de formato están en las preferencias de cada persona.'
      ],
      fallos: [
        [0, 'La memoria no caduca sola: lo antiguo se sigue aplicando y nadie lo corrige.', 'Revisión mensual de los temas con un responsable.'],
        [1, 'Una regla de cierre no puede depender de una memoria personal: no se comparte ni se audita.', 'Escribirla en las instrucciones del proyecto, con fecha y responsable.'],
        [3, 'La red de seguridad cubre ciertos datos, no todo lo sensible de tu empresa.', 'Regla propia: solo datos agregados y consulta a protección de datos.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'La memoria automática de un agente guarda una nota con una regla que debe cumplirse siempre. ¿Qué haces?',
      o: [
        ['Dejarla donde está: el agente la releerá', false, 'Es una nota que el agente decide guardar: no la controla ni la revisa nadie.'],
        ['Borrarla y no escribirla en ningún sitio', false, 'Pierdes la regla; lo que debe cumplirse tiene que estar escrito.'],
        ['Pasarla a CLAUDE.md, revisada por ti, y quitarla de la memoria automática', true, 'Las reglas estables las escribe y revisa una persona: no se dejan en una nota automática.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta petición para que un agente deje el trabajo listo para continuarlo mañana.',
      original: 'Cuando acabes, resume lo que has hecho.',
      modelo: 'Antes de terminar, escribe informes/relevo.md para que otra persona pueda continuar sin leer esta conversación. Apartados: HECHO (con los archivos tocados), PENDIENTE (en orden), DECISIONES (qué elegiste y por qué) y CÓMO COMPROBAR (qué cifra o comando confirma lo hecho). Si algo no está comprobado, escribe «sin comprobar». Sin nombres ni datos de personas, solo datos agregados. No cambies otros archivos. Máximo 40 líneas.',
      mira: [
        'Dice dónde escribir y para quién.',
        'Separa hecho, pendiente, decisiones y cómo comprobar.',
        'Distingue lo verificado de lo supuesto.',
        'Pone límites: sin datos de personas, sin tocar otros archivos y con extensión máxima.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Una responsable te consulta cómo plantear una conversación sobre la situación de salud de un empleado. Usas Claude con memoria activada.',
      datos: [
        ['Consulta', 'Cómo plantear una conversación sobre una situación de salud'],
        ['Dato personal', 'Se menciona la situación de una persona'],
        ['Memoria', 'Activada para tu cuenta'],
        ['Objetivo', 'Preparar la conversación sin dejar rastro']
      ],
      o: [
        ['La haces en un chat de incógnito, sin nombres y describiendo el caso en general', true, 'No se guarda en historial ni en memoria y minimizas el dato personal.'],
        ['La haces en el chat normal y revisas la memoria al día siguiente', false, 'Ya habrías dejado el dato en el historial y expuesto a que se guarde.'],
        ['La haces en el chat normal confiando en que el sistema no guarda temas sensibles', false, 'La red de seguridad no es un permiso: no cuentes lo que la tarea no necesita.']
      ],
      experto: 'Se evita el dato antes de contarlo: incógnito y caso en general. No se confía en que el sistema lo filtre después.'
    },
    {
      tipo: 'detectar',
      p: 'Este es el relevo de otro agente. ¿Qué línea hace que mañana el trabajo salga mal?',
      lineas: [
        'HECHO: tabla de plantilla media por departamento y mes, con totales revisados.',
        'PENDIENTE: 1) tabla de bajas voluntarias; 2) cálculo de rotación.',
        'DECISIONES: se usa año natural para los periodos, como dice CLAUDE.md.',
        'COMPROBADO: todo, no hace falta volver a mirar.'
      ],
      fallo: 3,
      porque: '«Todo comprobado» sin decir cómo anima a fiarse sin verificar: la sesión siguiente no sabe qué se comprobó ni cómo repetirlo.',
      arreglo: 'Escribir qué se comprobó y cómo: «los totales por departamento suman la plantilla total».'
    }
  ],
  hazlo: {
    titulo: 'Tu política de memoria y tu plantilla de relevo',
    minutos: 40,
    enunciado: 'Primero, audita en un chat de incógnito lo que Claude recuerda de ti y clasifica cada tema (correcto, a corregir o a borrar). Segundo, haz una tabla con 8-10 reglas de tu trabajo y marca dónde vive cada una (preferencias, proyecto, mensaje, y CLAUDE.md si usas un agente). Tercero, escribe tu política: qué dejas que aprenda, qué haces siempre en incógnito, cada cuánto la revisas y con qué pregunta de control. Cuarto, redacta tu plantilla de nota de relevo para agentes. Usa solo datos ficticios o agregados. Pega todo en el prompt para que Claude lo evalúe como un responsable de protección de datos.',
    prompt: 'Actúa como responsable de protección de datos y de calidad de herramientas internas. Voy a pegarte mi política de memoria y mi plantilla de nota de relevo. Evalúalas con esta rúbrica y no reescribas mi texto: señala.\n\nRÚBRICA: 1) Auditoría: ¿revisa lo que Claude recuerda y corrige lo antiguo? 2) Reparto de reglas: ¿cada regla en un solo sitio, sin contradicciones, y las críticas por escrito fuera de la memoria? 3) Datos de personas: ¿lo delicado va en incógnito y con datos agregados? 4) Revisión: ¿hay frecuencia, responsable y una pregunta de control con respuesta conocida? 5) Relevo: ¿hecho, pendiente, decisiones y cómo comprobar, sin datos de personas?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué tipo de consulta debería hacer siempre en incógnito y no he previsto.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que mi empresa permite datos reales.\n\nMI POLÍTICA: [pega aquí tu auditoría, tu tabla de reglas, tu política y tu plantilla de relevo]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu política por ti.',
      'Un tipo de consulta que deberías hacer siempre en incógnito y no habías previsto.',
      'Una duda o pregunta sobre lo que tu empresa permite, si faltaba ese dato.'
    ],
    rubrica: [
      [
        'Auditoría de la memoria',
        'No revisa lo que recuerda Claude.',
        'Clasifica los temas y corrige o borra lo antiguo.',
        'Y detecta reglas críticas que vivían solo en la memoria y las traslada a un sitio escrito.'
      ],
      [
        'Reparto de reglas',
        'Mezcla preferencias, reglas del equipo y datos en un mismo sitio.',
        'Cada regla en su sitio: preferencias personales, reglas en el proyecto, lo de hoy en el mensaje.',
        'Y evita duplicar o contradecir reglas, con una pregunta de control para cada cambio.'
      ],
      [
        'Datos de personas',
        'Ignora la privacidad o confía en que el sistema filtre.',
        'Usa incógnito y datos agregados para lo delicado.',
        'Y comprueba qué permite su empresa y quién controla la memoria.'
      ],
      [
        'Revisión periódica',
        'Sin frecuencia ni responsable.',
        'Revisión mensual con fecha anotada.',
        'Y una pregunta de control con respuesta conocida tras cada cambio de regla.'
      ],
      [
        'Nota de relevo',
        'Un resumen general sin pendientes.',
        'Hecho, pendiente, decisiones y cómo comprobar.',
        'Y distingue lo verificado de lo supuesto, sin datos de personas y con límite de extensión.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · Use Claude\'s chat search and memory',
      url: 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context',
      oficial: true,
      minutos: 12,
      busca: 'Cómo activar, ver, pausar y restablecer la memoria, qué no se guarda y qué controles tiene la organización; compáralo con tu pantalla.'
    },
    {
      titulo: 'Claude Help Center · Understanding Claude\'s personalization features',
      url: 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features',
      oficial: true,
      minutos: 10,
      busca: 'Qué personalizaciones existen (preferencias, instrucciones de proyecto, otras) y cómo se combinan; fíjate en que no define cuál manda.'
    },
    {
      titulo: 'Claude Help Center · Import and export your memory from Claude',
      url: 'https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude',
      oficial: true,
      minutos: 8,
      busca: 'Cómo traer o sacar tu memoria (función experimental) y qué conviene quitar antes de importar.'
    },
    {
      titulo: 'Claude Code · Memory',
      url: 'https://code.claude.com/docs/en/memory',
      oficial: true,
      minutos: 15,
      busca: 'Cómo se escribe CLAUDE.md, cómo funciona la memoria automática y cómo se ve y se apaga.'
    },
    {
      titulo: 'Anthropic Engineering · Effective harnesses for long-running agents',
      url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
      oficial: true,
      minutos: 20,
      busca: 'Cómo dejar el estado del trabajo en archivos para que cada sesión nueva retome el hilo de la anterior.'
    },
    {
      titulo: 'What does AI actually know about you? (Claude, oficial, en inglés)',
      youtube: 'ANDl5Tkru7g',
      oficial: true,
      minutos: 5,
      busca: 'Desde el minuto 1:48, qué guarda la memoria de Claude; en el 3:33, hábitos para mantener el control. Es la explicación oficial, en inglés, de qué recuerda Claude; el vídeo de la lección enseña dónde se escriben las preferencias y las instrucciones.'
    },
    {
      titulo: 'Claude Ahora Recuerda Todo lo que le Cuentas (pero hay algo que NUNCA Guardará) (Claridad Artificial, en castellano)',
      youtube: 'QcwjJTE8BqU',
      oficial: false,
      minutos: 24,
      busca: 'Dónde está la memoria nueva, cómo ver, editar y borrar lo que guarda. Sirve para recorrer los ajustes con calma, en castellano. Tiene un tramo patrocinado: sáltatelo.'
    },
    {
      titulo: 'Claude Code: Curso completo desde cero en 3 horas (2026) (MoureDev, en castellano)',
      youtube: 'TCq7eZ9Lhc8',
      oficial: false,
      busca: 'Desde el minuto 1:31:38, la memoria automática de un agente y las reglas por proyecto. Va con la lección 4: cómo un agente retoma el trabajo al día siguiente.'
    }
  ],
  glosario: [
    ['Memoria (memory)', 'Resúmenes que Claude guarda de vuestras conversaciones y añade a los chats nuevos.'],
    ['Preferencias (preferences)', 'Texto que escribes una vez en Ajustes y que vale para todas tus conversaciones.'],
    ['Tema (topic)', 'Cada nota guardada en la memoria; se puede leer, editar o borrar en Manage.'],
    ['Pausar / restablecer', 'Pausar conserva lo guardado y deja de usarlo; restablecer lo borra todo y no se deshace.'],
    ['Incógnito (incognito)', 'Chat que no se guarda en el historial ni en la memoria.'],
    ['Conflicto (conflict)', 'Dos reglas en sitios distintos que dicen cosas contrarias.'],
    ['Sesión (session)', 'Una vez que trabajas con un agente de principio a fin; la siguiente empieza sin recuerdo.'],
    ['Memoria automática (auto memory)', 'Notas que un agente de Claude Code guarda solo de lo que aprende en un proyecto.'],
    ['Nota de relevo (handoff note)', 'Archivo que deja un agente al cerrar con lo hecho, lo pendiente, lo decidido y cómo comprobarlo.']
  ],
  repaso: [
    ['¿Qué diferencia hay entre el contexto de un chat y la memoria?', 'El contexto es lo que hay en esa conversación; la memoria son notas guardadas de conversaciones anteriores que se añaden a las nuevas.'],
    ['¿Cómo ves y editas lo que Claude recuerda?', 'En Ajustes › Tu Claude, «Manage»: cada tema se puede leer, editar o borrar; o pidiéndolo en el chat y comprobándolo después.'],
    ['¿Qué diferencia hay entre pausar y restablecer?', 'Pausar conserva lo guardado y deja de usarlo y crear memoria nueva; restablecer lo borra todo y no se deshace.'],
    ['¿Dónde pones una regla que debe cumplirse siempre?', 'Por escrito, en las instrucciones del proyecto (o en CLAUDE.md si es un agente), en un solo sitio y con fecha.'],
    ['¿Qué haces con una consulta delicada sobre una persona?', 'La haces en incógnito, sin nombres y con datos agregados; no confías en que el sistema filtre.'],
    ['¿Qué tres «memorias» tiene un agente?', 'CLAUDE.md (reglas que escribes tú), memoria automática (notas que guarda él) y nota de relevo (estado del trabajo al cerrar).'],
    ['¿Qué lleva una buena nota de relevo?', 'Hecho, pendiente en orden, decisiones con su porqué y cómo comprobar, separando lo verificado de lo supuesto y sin datos de personas.']
  ],
  fuentes: [
    ['Claude Help Center · Use Claude\'s chat search and memory', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'],
    ['Claude Help Center · Import and export your memory from Claude', 'https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude'],
    ['Claude Help Center · Understanding Claude\'s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
    ['Claude Code · Memory', 'https://code.claude.com/docs/en/memory'],
    ['Anthropic Engineering · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents']
  ]
};
