// VERIFICADO 2026-12-11 (web): solo name y description obligatorios; sin tools hereda todas; model sonnet/opus/haiku/inherit o id completo; /agents hoy solo recuerda pedírselo a Claude o editar .claude/agents/ (asistente en v2.1.197 y anteriores); delegación por description o petición explícita; contexto propio (sub-agents).
// Tema 12.7 (módulo 06, id 06-04) · Tu primer subagente: el archivo, la descripción que lo activa, herramientas mínimas y modelo — FORMATO 10 (2026-12-11).
// Reescribe el v7 «Subagentes y sistemas de varios agentes» (06.5) y ABSORBE lo útil de 06-03 «Claude Code» (campus/lecciones/m06/claude-code.js, que borra el alumno):
// el bucle de un agente que trabaja en tus archivos y comprueba, y el «Cierre de fase con evidencia» (ahora con un subagente revisor).
// Cuatro lecciones: qué es un subagente en Claude Code; el archivo (cabecera, descripción, herramientas, modelo); crearlo y usarlo (ejemplo anotado y vídeo);
// errores, cierre de fase y caso real (el subagente redactor-tema de esta academia). Analogía única: la mini oficina de 12.3 (jefa y mesas).
// Supone 12.1-12.6 (agente, cuándo compensa, mini oficina, encargos, retomar y carpetas) y el Bloque 5 (Claude Code básico, CLAUDE.md, git).
// Casos: informe mensual de rotación y de absentismo de RR. HH. Datos ficticios.
// Acoplamiento: campus/js/selector.js busca una pantalla de prompt titulada exactamente «Cierre de fase con evidencia» en esta lección
// (apuntaba antes a '06-03': hay que cambiarlo a '06-04').
// Hábito candidato del tema: l2, «herramientas mínimas y descripción con cuándo sí y cuándo no» (id sugerido 'minimas' en js/datos/habitos.js; no se ha tocado).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; la versión v7 de este tema se verificó el 2026-12-08 contra la misma página, pero hay que comprobar de nuevo antes de publicar):
// A) https://code.claude.com/docs/en/sub-agents
//   1. Un subagente trabaja con su propia ventana de contexto, su propio prompt de sistema (el cuerpo del archivo) y las herramientas que se le permitan; devuelve un resumen.
//   2. Es un archivo Markdown con cabecera YAML, en .claude/agents/ (proyecto) o ~/.claude/agents/ (usuario).
//   3. Campos obligatorios: name y description. Opcionales: tools (si se omite, hereda todas las herramientas), model (p. ej. sonnet, haiku, opus o inherit), entre otros.
//   4. Claude decide cuándo delegar automáticamente leyendo la description; también se puede pedir de forma explícita por su nombre.
//   5. El comando /agents abre un menú para crear y gestionar subagentes (forma exacta del menú por confirmar); también se puede escribir el archivo a mano.
//   6. Los nombres de herramientas Read, Grep y Glob (leer archivos, buscar texto y listar archivos por patrón) y que un subagente sin Write ni Edit no puede modificar archivos.
//   7. El subagente no ve la conversación principal: solo recibe su cuerpo, datos básicos del entorno y el encargo que le pasa Claude.
// B) Hecho del propio repositorio: esta academia tiene un subagente redactor de temas en .claude/agents/redactor-tema.md (no se ha vuelto a leer aquí; se describe por el encargo de trabajo de la academia: lee la guía, escribe el archivo, ejecuta el validador e informa).
// C) Vídeos (IDs facilitados por quien encarga el tema, comprobados por él): 0hsbPBLgMKQ (MoureDev, es, minuto 30:04), D1AUq3OCHHM (Alejandro Manzanera, es, desde 5:15, 22 min) y
//   Phr7vBx9yFQ (The Net Ninja, en). Solo Phr7vBx9yFQ figura en docs/videos-recomendados.md; los otros dos vienen del encargo.
window.LECCIONES_V5['06-04'] = {
  id: '06-04',
  modulo: '06',
  orden: 7,
  formato: 10,
  etiqueta: '12.7',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Tu primer subagente: el archivo, la descripción que lo activa, herramientas mínimas y modelo',
  subtitulo: 'Cómo se escribe un ayudante en Claude Code, qué frase hace que Claude lo llame, por qué conviene darle pocas herramientas y cómo cerrar una fase con su informe',
  minutos: 56,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Explicar qué es un subagente de Claude Code: qué sabe, qué puede tocar y qué te devuelve.',
      'Escribir el archivo de un subagente revisor con su cabecera y sus instrucciones.',
      'Redactar la descripción que hace que Claude lo llame cuando toca, y no cuando no toca.',
      'Elegir las herramientas mínimas y el modelo, y cerrar una fase con un informe de evidencia.'
    ],
    porque: 'Un subagente bien escrito es una pieza que un equipo reutiliza cada mes: revisa cifras, audita datos o redacta con las mismas reglas. Mal escrito, se llama cuando no toca, toca lo que no debe o devuelve un texto que nadie puede comprobar. Saber escribirlo es la diferencia entre una demostración y un proceso que un cliente puede pagar.',
    requisitos: [
      'Haber visto 12.3 (la mini oficina) y 12.4 a 12.6 (encargos, retomar un agente y organizar carpetas).',
      'Saber abrir Claude Code en una carpeta de proyecto (Bloque 5).'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su primer especialista: un revisor de cifras de solo lectura que comprueba cada informe mensual antes de que salga.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué es un subagente dentro de Claude Code',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un ayudante con su propia mesa',
          texto: [
            'En el Bloque 5 viste que Claude Code es un agente que trabaja en tu carpeta: lee archivos, ejecuta comandos, edita y comprueba lo que ha hecho. Ahora puedes darle ayudantes. Un <strong>subagente</strong> (<em>subagent</em>) es un ayudante con una sola tarea que trabaja en su propia mesa, con su propia memoria de trabajo, que se llama <strong>ventana de contexto</strong> (<em>context window</em>).',
            'Tiene sus instrucciones, las herramientas que tú le permitas y, si quieres, su propio modelo. Cuando termina, no te trae todo lo que leyó: te devuelve un resumen. Tu conversación queda limpia.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Memoria propia', 'Lo que lee en su mesa no entra en tu conversación.'],
              ['Instrucciones propias', 'Un texto escrito para su tarea, no el de Claude Code entero.'],
              ['Herramientas limitadas', 'Solo las que tú le das: un revisor puede solo leer.'],
              ['Resumen de vuelta', 'A ti solo llega el resultado, corto y con formato.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Un revisor en su mesa, con su propia memoria',
          encargo: 'Informe mensual de rotación, revisado antes de enviarlo',
          jefe: { nombre: 'el agente principal (la jefa, contigo al lado)', hace: 'escribe el informe y reparte la nota al revisor' },
          equipo: [['revisor-cifras', 'solo lee y recalcula cada cifra del informe']],
          carpeta: ['informe-rotacion.md', 'datos/trabajo/', 'revision.md'],
          pasos: [
            ['encargo', 'Pides el informe y su revisión', 'Escribes el encargo con datos ficticios y dices que alguien que no lo ha escrito debe comprobar las cifras. Quien revisa su propio trabajo tiende a darlo por bueno.'],
            ['trabajan', 'El agente principal escribe el informe', 'Su memoria se llena de la exportación, las cuentas y vuestra conversación. Todo eso es necesario para escribir, pero no para revisar.'],
            ['reparte', 'Entrega una nota al revisor', 'La nota dice qué archivo revisar y dónde están los datos. El revisor no ha oído tu conversación: solo sabe lo que dicen su archivo y la nota.'],
            ['trabajan', 'El revisor trabaja en su mesa', 'Lee el informe y la exportación, y recalcula cada cifra. Como solo tiene herramientas de lectura, no puede cambiar nada de lo que revisa.'],
            ['informes', 'Vuelve una tabla corta', 'Cifra, valor del informe, valor recalculado y estado. De todo lo que leyó, a la jefa solo le llega eso.'],
            ['entrega', 'Tú decides', 'Si alguna cifra no cuadra, la jefa corrige el informe y tú compruebas el resultado antes de enviarlo. La oficina ayuda, pero la responsabilidad sigue siendo tuya.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El revisor-cifras acaba su trabajo. ¿Qué recibe el agente principal?',
            o: [
              ['Todo lo que el revisor leyó: la exportación y el informe enteros', false, 'Eso llenaría otra vez la memoria de la jefa. El sentido de la mesa propia es que lo leído se quede allí.'],
              ['Un resumen con el resultado, en el formato que pidieron sus instrucciones', true, 'Es lo que devuelve un subagente: el resultado, no el camino. Por eso el formato del informe importa.'],
              ['Nada: el revisor corrige directamente el informe', false, 'Con herramientas de solo lectura no puede editar, y no debe: quien revisa informa, no reescribe.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tres decisiones al crear uno',
          texto: [
            'Al crear un subagente decides tres cosas, y cada una tiene su coste. Qué hace: sus instrucciones, que son el cuerpo de su archivo. Con qué lo hace: sus herramientas (<em>tools</em>), es decir, qué puede leer, buscar o escribir. Y con qué cabeza: su modelo (<em>model</em>), más potente y caro o más pequeño y barato.',
            'Y una cuarta decisión, que es la más importante: cuándo debe llamarlo Claude. Eso lo decide una sola frase del archivo, la <em>descripción</em>. La tendrás completa en la lección siguiente.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Lo que Claude Code te enseñó, aplicado aquí',
          texto: [
            'Un subagente hereda la forma de trabajar de Claude Code: actúa en tus archivos y comprueba con lo que encuentra, no con lo que imagina. Por eso un buen revisor no dice «parece correcto»: abre la exportación, recalcula y escribe el cálculo.',
            'Y por eso el ciclo que ya conoces sigue valiendo: un plan, una fase cada vez, la evidencia de que funciona y un punto de vuelta en git. Al final del tema verás cómo un subagente cierra una fase con su evidencia.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Subagente o conversación principal?',
            cajas: ['Subagente', 'Conversación principal'],
            items: [
              ['Revisar con ojos limpios las cifras de un informe que ya has escrito', 0, 'Segunda opinión, con memoria limpia y solo lectura.'],
              ['Ajustar contigo, frase a frase, el tono de un correo a dirección', 1, 'Ida y vuelta contigo: necesita tu conversación, y un subagente no conversa.'],
              ['Leer 40 expedientes y devolver una tabla con cuatro datos de cada uno', 0, 'Mucho que leer, poco que devolver: el ruido se queda en su mesa.'],
              ['Cambiar el título de un gráfico', 1, 'Es una tarea de segundos: preparar la nota cuesta más que hacerla.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'El archivo: cabecera, descripción, herramientas y modelo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un subagente es un archivo de texto',
          texto: [
            'Para Claude Code, un subagente es un archivo escrito en <strong>Markdown</strong> (texto normal con marcas sencillas). Empieza con una <strong>cabecera</strong> (<em>frontmatter</em>): unas líneas entre dos rayas <code>---</code> con pares «nombre: valor», en un formato llamado YAML. Debajo de la cabecera va el cuerpo: las instrucciones, escritas como si hablaras a alguien que llega nuevo.',
            'Lo guardas en <strong>.claude/agents/</strong> dentro de tu proyecto, y lo usa quien trabaje en él (se comparte con git). O en <strong>~/.claude/agents/</strong>, y lo tienes en todos tus proyectos. Para algo que el equipo debe usar igual, el del proyecto.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Anatomía del archivo revisor-cifras.md',
          intro: 'Este es el archivo completo de un revisor de cifras, con datos ficticios. Cada trozo cumple una función.',
          partes: [
            ['---\n', 'Apertura de la cabecera', 'Una línea de tres rayas marca dónde empieza la cabecera.'],
            ['name: revisor-cifras\n', 'Nombre (obligatorio)', 'Con él se pide por su nombre: «usa el subagente revisor-cifras». Minúsculas y guiones.'],
            ['description: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación. Úsalo después de generar o cambiar un informe. No corrige: informa.\n', 'Descripción (obligatoria)', 'La frase por la que Claude decide si llamarlo. Dice qué hace, cuándo usarlo y qué no hace.'],
            ['tools: Read, Grep, Glob\n', 'Herramientas (opcional)', 'Leer un archivo, buscar un texto y listar archivos. Ninguna escribe: un revisor no necesita más.'],
            ['model: sonnet\n', 'Modelo (opcional)', 'El modelo con el que trabaja el subagente. Se elige según la dificultad de la tarea.'],
            ['---\n', 'Cierre de la cabecera', 'Aquí acaba la cabecera y empieza el cuerpo.'],
            ['Eres un revisor de cifras. No escribes ni cambias archivos. Devuelve una tabla con cifra, valor del informe, valor recalculado y estado.', 'Cuerpo: las instrucciones', 'Es el texto que lee el subagente al empezar. Lo escribes tú, y manda sobre cómo trabaja.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Obligatorio u opcional en la cabecera?',
            cajas: ['Obligatorio', 'Opcional'],
            items: [
              ['name', 0, 'Sin nombre no se puede identificar ni pedir por su nombre.'],
              ['description', 0, 'Es lo que permite a Claude decidir cuándo llamarlo.'],
              ['tools', 1, 'Opcional, pero cuidado: si lo omites, el subagente hereda todas las herramientas.'],
              ['model', 1, 'Opcional: sin él se usa el modelo que se indique por defecto.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La descripción es la frase que lo activa',
          texto: [
            'Claude decide cuándo llamar a un subagente leyendo su <strong>descripción</strong> (<em>description</em>). No lee el cuerpo para decidirlo. Si la descripción dice «Revisor», Claude no sabe cuándo usarlo: lo llamará a destiempo o nunca.',
            'Una buena descripción tiene tres partes: qué hace, cuándo usarlo («úsalo cuando…» o «úsalo después de…») y qué no hace. Es la frase más importante del archivo, y la que más veces vas a reescribir.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Descripción', 'Qué ocurre'],
            filas: [
              ['Revisor.', 'Claude no sabe cuándo llamarlo: casi nunca lo usa.'],
              ['Ayuda con todo lo de informes.', 'Se llama a destiempo, también para escribir, que no es su trabajo.'],
              ['Revisa que las cifras cuadren con la exportación. Úsalo tras generar o cambiar un informe. No corrige: informa.', 'Se llama cuando toca y se sabe qué esperar.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora la descripción de este subagente.',
            original: 'description: Ayuda con cosas de datos.',
            modelo: 'description: Perfila un archivo de datos (CSV o Excel) antes de cualquier análisis: filas, columnas, vacíos, duplicados y valores fuera de rango. Úsalo siempre antes de calcular indicadores sobre una exportación nueva. No calcula indicadores ni corrige datos: informa.',
            mira: [
              'Dice qué hace con palabras concretas, no «cosas de datos».',
              'Dice cuándo usarlo: «siempre antes de calcular indicadores».',
              'Dice qué no hace, para que no se llame para otra cosa.'
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Herramientas mínimas',
          texto: [
            'Dale al subagente solo las herramientas que necesita. Si omites el campo <strong>tools</strong>, hereda todas las que tenga Claude Code, incluidas las que escriben, editan o ejecutan comandos. Un revisor con esos permisos puede cambiar lo que revisa, y ya no es independiente.',
            'Es el mismo principio de permiso mínimo del Bloque 4. Piensa qué verbo hace el subagente y dale solo ese: leer, buscar o listar. Si más adelante necesita escribir, lo añades; quitar un permiso después de un susto es más difícil.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si el subagente…', 'Herramientas'],
            filas: [
              ['Revisa o audita', 'Read, Grep, Glob (solo leer)'],
              ['Redacta un borrador en una carpeta concreta', 'Lo anterior y la de escribir archivos, y nada más'],
              ['Ejecuta comprobaciones de código', 'Las de leer y la de ejecutar comandos, con cuidado'],
              ['No sabes todavía qué necesita', 'Empieza por solo lectura y añade al fallar']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El modelo: la cabeza que le pones',
          texto: [
            'El campo <strong>model</strong> elige con qué modelo trabaja el subagente. Un modelo más potente razona mejor y cuesta más; uno pequeño es rápido y barato. Elige por la dificultad de la tarea: leer documentos con formatos distintos y extraer datos exige un modelo capaz, porque un error se arrastra al informe.',
            'Una búsqueda sencilla o un perfilado de columnas puede ir con uno pequeño. Y si no pones nada, el subagente usa el que indique Claude Code por defecto. Eliges a propósito: cada mesa con la cabeza que necesita, no la más cara para todo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta es la cabecera de un subagente revisor de absentismo. Hay tres fallos.',
            lineas: [
              'name: revisor',
              'description: Revisor.',
              'tools: Read, Grep, Glob, Write, Edit, Bash',
              'model: opus',
              'Cuerpo: «Revisa las cifras del informe y dime qué te parece».'
            ],
            fallos: [
              [1, 'Una descripción de una palabra no dice cuándo usarlo ni qué hace: Claude no sabrá cuándo llamarlo.', 'Revisa que las cifras del informe de absentismo cuadren con la exportación. Úsalo tras generar o cambiar un informe. No corrige: informa.'],
              [2, 'Un revisor con herramientas de escribir, editar y ejecutar puede cambiar lo que revisa.', 'tools: Read, Grep, Glob'],
              [4, 'El cuerpo no pide un formato: «dime qué te parece» devuelve opiniones, no cifras comprobables.', 'Pedir una tabla: cifra, valor del informe, valor recalculado y estado (CUADRA o NO CUADRA).']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Créalo, pruébalo y llámalo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Dos formas de crearlo',
          texto: [
            'Hay dos caminos. Pedírselo a Claude en lenguaje normal («crea un subagente revisor de cifras de solo lectura»), y él escribe el archivo. O hacerlo a mano: creas el archivo en <strong>.claude/agents/</strong> con el contenido que viste en la lección anterior. (El comando <strong>/agents</strong> abría un asistente en versiones anteriores; hoy te recuerda estos dos caminos.)',
            'Para aprender, hazlo a mano: ves cada línea y entiendes qué hace. Para ir más deprisa, deja que Claude te dé un primer borrador y léelo entero, porque la descripción y las herramientas son tuyas y revisarlas es lo que importa.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'El archivo completo del revisor de cifras',
          donde: 'sistema',
          situacion: 'Cada mes generas un informe de rotación con datos ficticios y quieres que alguien que no lo ha escrito compruebe las cifras contra la exportación del sistema de RR. HH. Este es el archivo .claude/agents/revisor-cifras.md.',
          piezas: [
            ['---\nname: revisor-cifras', 'El nombre con el que lo pides: «usa el subagente revisor-cifras». Las tres rayas abren la cabecera.', 'Sin nombre, Claude Code no carga el archivo como subagente.'],
            ['description: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación del sistema de RR. HH. Úsalo después de generar o cambiar un informe. No corrige el informe: informa.', 'Dice qué hace, cuándo usarlo y qué no hace. Es lo que lee Claude para decidir si lo llama.', 'Sin cuándo usarlo, Claude no lo llama; sin qué no hace, lo llama también para corregir.'],
            ['tools: Read, Grep, Glob', 'Leer, buscar y listar: lo único que necesita un revisor.', 'Sin este campo hereda todas las herramientas y podría editar el informe que revisa.'],
            ['model: sonnet\n---', 'Un modelo capaz para recalcular con formatos distintos. La raya cierra la cabecera.', 'Sin cierre, el cuerpo se leería como parte de la cabecera y el archivo fallaría.'],
            ['Eres un revisor de cifras de People Analytics. No escribes ni cambias archivos.', 'Dice quién es y le recuerda el límite que ya marca su lista de herramientas.', 'Sin rol, responde como un asistente general y mezcla revisar con opinar.'],
            ['Para cada cifra del informe:\n1. Localiza su origen en datos/trabajo/.\n2. Recalcula con la definición de CLAUDE.md (rotación = bajas voluntarias entre plantilla media).\n3. Marca CUADRA o NO CUADRA, con el cálculo.', 'Los pasos exactos y de dónde sale la definición: así no recalcula con una fórmula inventada.', 'Sin definición, cada revisión puede usar una fórmula distinta y no se podrán comparar.'],
            ['Si un dato no aparece en la exportación, escribe FALTA. No lo deduzcas.', 'Obliga a separar lo comprobado de lo supuesto.', 'Sin esta regla, rellena huecos con datos verosímiles que no existen.'],
            ['Devuelve solo una tabla: cifra, valor del informe, valor recalculado, estado y causa probable. Después, una línea: cifras revisadas, cuántas NO CUADRAN y cuántas FALTAN.', 'El formato del informe que vuelve a la jefa: corto, fijo y comprobable.', 'Sin formato, vuelve un texto largo con opiniones y no sabes si todo se revisó.']
          ],
          descartado: [
            ['Dejar la descripción en «Revisor»', 'Claude no sabría cuándo llamarlo; una descripción concreta es lo que activa al subagente.'],
            ['Omitir tools para que «pueda ayudar en más cosas»', 'Hereda todo, incluido escribir: deja de ser un revisor independiente.'],
            ['Pedir «dime qué te parece el informe»', 'Devuelve opiniones. Una tabla con cálculo se puede comprobar contra la exportación.']
          ],
          verifica: [
            'Siembra un error a propósito (por ejemplo, 14 bajas donde la exportación dice 12) y comprueba que el revisor marca NO CUADRA con el cálculo.',
            'Comprueba con git que no ha cambiado ningún archivo: un revisor de solo lectura no deja huellas.',
            'Mira que la tabla trae todas las cifras del informe y la línea final de cuántas NO CUADRAN y cuántas FALTAN.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para crear y probar tu primer subagente.',
            pasos: [
              ['Decide una tarea concreta y su formato de salida', 'Sin saber qué debe devolver no puedes escribir ni comprobar nada.'],
              ['Escribe la descripción: qué hace, cuándo usarlo y qué no hace', 'Es lo que activa al subagente; mejor tenerla clara antes del resto.'],
              ['Elige las herramientas mínimas y el modelo', 'Solo lectura al empezar y el modelo que pida la dificultad.'],
              ['Escribe el cuerpo y guarda el archivo en .claude/agents/', 'Las instrucciones, con los pasos y el formato.'],
              ['Pruébalo con un error sembrado y ajusta', 'Un revisor que no detecta un fallo conocido no sirve.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Llamarlo tú o dejar que Claude decida',
          texto: [
            'Hay dos formas de usarlo. La <strong>delegación explícita</strong> (<em>explicit invocation</em>): lo pides por su nombre, «usa el subagente revisor-cifras para revisar informe-rotacion.md». Siempre actúa y sabes por qué. La <strong>delegación automática</strong> (<em>automatic delegation</em>): Claude lo llama solo cuando la descripción encaja con lo que estás haciendo.',
            'Empieza por la explícita para probar. Cuando la descripción esté afinada, la automática te ahorra recordarlo. Si no se llama cuando esperabas, casi siempre falla la descripción, no el modelo.'
          ]
        },
        {
          tipo: 'video',
          youtube: '0hsbPBLgMKQ',
          desde: 1804,
          titulo: 'Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 30:04: Brais Moure crea su primer subagente revisor en directo, de la descripción a la prueba. Para hacerlo paso a paso con él, en castellano, mientras escribes el tuyo. Es un directo largo: quédate con ese tramo.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Has creado revisor-cifras, pero al terminar el informe de absentismo Claude no lo llama solo. ¿Qué haces?',
            datos: [
              ['Descripción', 'Revisor de informes.'],
              ['Herramientas', 'Read, Grep, Glob'],
              ['Prueba explícita', 'Cuando lo pides por su nombre, funciona bien'],
              ['Síntoma', 'En automático no se activa nunca']
            ],
            o: [
              ['Darle más herramientas, por si le faltan permisos', false, 'Funciona al pedirlo, así que no faltan permisos. Más herramientas solo añadirían riesgo.'],
              ['Cambiar de modelo a uno más potente', false, 'El modelo no decide si se llama: lo decide la descripción.'],
              ['Reescribir la descripción: qué hace, «úsalo después de generar o cambiar un informe» y qué no hace', true, 'Si funciona al pedirlo y no se activa solo, falla la descripción: es lo que lee Claude para decidir.']
            ],
            experto: 'Compruebo primero por la vía explícita: si funciona, el cuerpo y las herramientas están bien y el problema es la descripción, que es lo único que lee Claude para decidir si lo llama.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Errores, cierre de fase y un caso real',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres errores que se repiten',
          texto: [
            'Casi todos los subagentes que fallan lo hacen por una de tres razones, y las tres se arreglan en el archivo. Una descripción vaga: no se llama o se llama mal. Demasiadas herramientas: el que debía solo mirar acaba tocando. Y ningún formato de informe: vuelve un párrafo que nadie puede comprobar.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Descripción vaga', 'Qué hace, cuándo usarlo y qué no hace.'],
              ['Demasiadas herramientas', 'Solo las del verbo que hace: un revisor, leer.'],
              ['Sin formato de informe', 'Una tabla fija, con estados y lo que falta.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Una línea del cuerpo de un subagente de auditoría de datos hará que sus informes no sirvan. ¿Cuál?',
            lineas: [
              'Eres un auditor de calidad de datos. No escribes ni cambias archivos.',
              'Revisa la exportación de bajas: columnas que faltan, fechas imposibles y duplicados.',
              'Si algo no puedes comprobarlo, escríbelo en una lista aparte llamada «No comprobado».',
              'Cuéntame lo que encuentres, como te salga mejor.'
            ],
            fallo: 3,
            porque: 'Sin formato fijo, cada informe sale distinto, no se pueden comparar entre meses y es fácil que falte algo sin que lo notes.',
            arreglo: 'Pedir una tabla con hallazgo, fila y gravedad, y una línea final con el número de hallazgos por gravedad.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Cierre de fase con evidencia',
          donde: 'agente',
          situacion: 'Has terminado una fase de un trabajo largo en Claude Code (por ejemplo, el cálculo de la rotación de todos los meses). Antes de darla por buena, el subagente revisor comprueba y deja un informe de lo que ha hecho, lo que ha salido y lo que queda.',
          piezas: [
            ['Antes de dar la fase [nombre de la fase] por terminada, ejecuta [comando de comprobación] y pasa su salida al subagente revisor-cifras.', 'La jefa ejecuta la comprobación y el revisor, que solo lee, comprueba sus resultados contra los datos.', 'Sin esto, «terminado» es una afirmación y no una evidencia.'],
            ['Que el informe tenga tres apartados: QUÉ SE HA COMPROBADO (cada comprobación, con el archivo o la cifra revisados), RESULTADO (cuadra o no cuadra, con el cálculo) y PENDIENTE (lo que no se ha podido comprobar).', 'Define el formato de la evidencia: qué se miró, qué salió y qué queda sin cubrir.', 'Sin apartados, vuelve un «todo bien» que no dice qué se miró ni qué falta.'],
            ['Incluye también lo que ya funcionaba antes de esta fase, no solo lo nuevo.', 'Un cambio puede romper lo de al lado; comprobar solo lo nuevo no lo detecta.', 'Sin esto, arreglas un mes y estropeas otros once sin enterarte.'],
            ['Después, resume qué archivos has cambiado, actualiza progreso.md y propón el mensaje de commit. No hagas el commit hasta que te lo diga.', 'Deja el estado escrito para la siguiente sesión y el punto de vuelta bajo tu control.', 'Sin progreso anotado, la próxima sesión empieza a ciegas; sin tu visto bueno, se guarda algo sin revisar.']
          ],
          descartado: [
            ['«Dime si está todo bien»', 'Invita a un sí sin evidencia. Pedir apartados obliga a enseñar qué se comprobó.'],
            ['Que el mismo agente que construyó la fase la dé por buena', 'Quien revisa su propio trabajo tiende a aprobarlo; el subagente tiene la memoria limpia.'],
            ['Hacer el commit automáticamente al terminar', 'El commit es tu punto de vuelta: lo decide una persona tras leer el informe.']
          ],
          verifica: [
            'Que el informe traiga los tres apartados y que PENDIENTE no esté vacío por pereza: si dice «nada», pregunta qué se dejó sin mirar.',
            'Que al menos una comprobación cubra lo que ya funcionaba, no solo lo nuevo.',
            'Que progreso.md refleje lo hecho antes de que hagas el commit.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El informe de cierre dice: «Todo correcto». No hay apartado de lo comprobado ni de lo pendiente. ¿Qué haces?',
            o: [
              ['Lo aceptas: el revisor es independiente y no tiene motivo para fallar', false, 'Independiente no es infalible: sin detalle no puedes saber qué miró.'],
              ['Lo devuelves y pides los tres apartados, con las comprobaciones y el cálculo de cada una', true, 'Una evidencia que no enseña qué se comprobó no se puede verificar. Sin apartado de pendiente, no sabes qué quedó sin mirar.'],
              ['Cambias el modelo del revisor por uno más potente', false, 'El problema no es la potencia, es que sus instrucciones no exigen un formato.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el redactor-tema de esta academia',
          texto: [
            'Esta academia usa un subagente real, redactor-tema, que está en .claude/agents/. Redacta cada tema siguiendo una guía de redacción, lee solo los archivos que el encargo le nombra, ejecuta un validador que comprueba las reglas y devuelve un informe de cinco líneas.',
            'Es lo mismo que has aprendido: una tarea, el encargo con sus límites, una comprobación antes de dar nada por bueno y un informe corto con avisos y dudas. Y quien decide si el tema se publica es una persona.'
          ],
          fuente: { nombre: 'Claude Code · Subagents', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true },
          aprende: [
            'Un subagente útil nace de una tarea que se repite y tiene unas reglas escritas.',
            'Su archivo se versiona con el proyecto: se lee, se discute y se mejora como cualquier otro.',
            'El informe corto con avisos y dudas hace que el control humano sea rápido.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat, revisas tú las cifras o se lo pides a la misma conversación que las escribió. Con un subagente revisor, la revisión es independiente y se repite igual cada mes. Compensa cuando la tarea se repite, tiene reglas claras y su resultado se puede comprobar.',
            'Cuesta tokens (cada mesa lee su material), contexto para escribir la nota y mantenimiento del archivo. Para una revisión única, una pregunta suelta o algo que cambia en cada ocasión, basta el chat. Crear uno solo cuando lo vayas a usar de verdad más de una vez.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable quiere subagentes para el informe mensual de rotación y para una consulta que le hicieron ayer una sola vez.',
            datos: [
              ['Informe mensual', 'Mismos pasos cada mes, con cifras que se pueden recalcular'],
              ['Consulta de ayer', 'Pregunta suelta sobre un caso concreto, no se repetirá'],
              ['Riesgo', 'Las cifras del informe llegan a dirección'],
              ['Mantenimiento', 'Cada subagente es un archivo que alguien debe cuidar']
            ],
            o: [
              ['Un subagente para cada una, para ser coherentes', false, 'Para la consulta única, escribir y mantener un archivo cuesta más que preguntar en el chat.'],
              ['Un subagente revisor para el informe mensual y el chat para la consulta puntual', true, 'El informe se repite y se puede comprobar, así que el archivo se amortiza. La consulta única no.'],
              ['Ningún subagente: todo en el chat, porque es más sencillo', false, 'El informe llega a dirección cada mes y gana una revisión independiente que se repite igual.']
            ],
            experto: 'Creo un subagente cuando la tarea se repite, tiene reglas claras y su resultado se puede comprobar. Si no se cumplen las tres, el chat basta.'
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué es un subagente en Claude Code?',
      o: [
        ['Una copia de tu conversación que trabaja en paralelo con tu misma memoria', false, 'No comparte tu conversación: trabaja con su propia memoria y solo le llega el encargo.'],
        ['Un ayudante con su propia memoria, sus instrucciones y sus herramientas, que devuelve un resumen', true, 'Esas cuatro cosas lo definen: memoria propia, instrucciones propias, herramientas limitadas y resumen de vuelta.'],
        ['Un modelo más barato que sustituye a Claude cuando hay mucho trabajo', false, 'Tiene su propio modelo si quieres, pero un subagente no es un modelo: es una pieza con su archivo.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Obligatorio u opcional en la cabecera de un subagente?',
      cajas: ['Obligatorio', 'Opcional'],
      items: [
        ['name', 0, 'Identifica al subagente y permite pedirlo por su nombre.'],
        ['tools', 1, 'Opcional, y si falta, hereda todas las herramientas.'],
        ['description', 0, 'Es lo que Claude lee para decidir cuándo llamarlo.'],
        ['model', 1, 'Opcional: sin él se usa el modelo por defecto.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Quieres que todo tu equipo use el mismo revisor de cifras en el proyecto. ¿Dónde guardas el archivo?',
      o: [
        ['En ~/.claude/agents/ de tu ordenador', false, 'Ahí solo lo tienes tú, en todos tus proyectos; tu equipo no lo recibe.'],
        ['En cualquier carpeta del proyecto, con el nombre que quieras', false, 'Claude Code busca los subagentes en carpetas concretas, no en cualquier sitio.'],
        ['En .claude/agents/ del proyecto, versionado con git', true, 'Lo comparte quien trabaje en el proyecto y se mejora como el resto del código.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora la descripción de este subagente.',
      original: 'description: Ayuda con las encuestas.',
      modelo: 'description: Clasifica los comentarios abiertos de una encuesta de clima por tema y área, sin identificar a nadie. Úsalo cuando haya que resumir comentarios de texto libre. No calcula puntuaciones ni redacta el informe final.',
      mira: [
        'Dice qué hace con detalle: clasificar comentarios por tema y área.',
        'Dice cuándo usarlo: ante comentarios de texto libre.',
        'Dice qué no hace: calcular puntuaciones ni redactar el informe.'
      ]
    },
    {
      tipo: 'detectar',
      p: 'La cabecera de un subagente que solo debe revisar informes. Una línea es un riesgo. ¿Cuál?',
      lineas: [
        'name: revisor-informes',
        'description: Revisa que las cifras de un informe cuadren. Úsalo tras generar o cambiar un informe. No corrige: informa.',
        'tools: Read, Grep, Glob, Write, Edit',
        'model: sonnet'
      ],
      fallo: 2,
      porque: 'Con Write y Edit el revisor puede cambiar el informe que revisa y deja de ser independiente.',
      arreglo: 'tools: Read, Grep, Glob'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tu subagente revisor funciona cuando lo pides por su nombre, pero Claude no lo llama solo al terminar un informe.',
      datos: [
        ['Descripción', 'Revisa cosas.'],
        ['Herramientas', 'Read, Grep, Glob'],
        ['Modelo', 'sonnet'],
        ['Prueba explícita', 'Devuelve una tabla correcta']
      ],
      o: [
        ['Reescribir la descripción con qué hace, cuándo usarlo y qué no hace', true, 'Si va bien al pedirlo, el cuerpo y las herramientas funcionan; lo que decide la llamada automática es la descripción.'],
        ['Añadir herramientas, por si le faltan permisos', false, 'Ya funciona al pedirlo: no faltan permisos, y más herramientas solo añaden riesgo.'],
        ['Cambiar a un modelo más potente', false, 'El modelo no decide si se llama.']
      ],
      experto: 'Si va bien por la vía explícita, aísla el problema: la descripción es lo único que Claude lee para decidir si llama al subagente.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos para crear y probar un subagente.',
      pasos: [
        ['Decide la tarea y el formato de lo que devuelve', 'Sin saber qué debe entregar, no puedes escribir ni comprobar nada.'],
        ['Escribe la descripción con qué hace, cuándo usarlo y qué no hace', 'Es lo que activa al subagente.'],
        ['Elige herramientas mínimas y modelo', 'Solo lectura al empezar, y el modelo que pida la tarea.'],
        ['Escribe el cuerpo y guarda el archivo en .claude/agents/', 'Las instrucciones y el formato de salida.'],
        ['Pruébalo con un error sembrado y ajusta', 'Si no detecta un fallo que conoces, no sirve.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué pasa si omites el campo tools en el archivo de un subagente?',
      o: [
        ['Hereda todas las herramientas disponibles, incluidas las de escribir', true, 'Por eso un revisor siempre lleva tools explícito, con solo leer, buscar y listar.'],
        ['No puede usar ninguna herramienta y solo conversa', false, 'Es al revés: sin el campo hereda todas.'],
        ['Claude Code te obliga a rellenarlo antes de guardar el archivo', false, 'Es opcional: por eso es fácil olvidarlo y dejar permisos de sobra.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'El archivo de un subagente que redacta resúmenes de encuesta. Hay tres fallos.',
      lineas: [
        'name: resumen',
        'description: Resume.',
        'tools: Read, Grep, Glob, Write',
        'Cuerpo: «Resume los comentarios y escribe lo que veas importante».',
        'Se guarda en la carpeta personal, aunque lo usará todo el equipo.'
      ],
      fallos: [
        [1, 'Una palabra no dice qué resume, cuándo usarlo ni qué no hace.', 'Clasifica comentarios abiertos de una encuesta de clima por tema y área; úsalo cuando haya texto libre; no calcula puntuaciones.'],
        [3, 'No hay formato ni límites: «lo que veas importante» devuelve resultados distintos cada vez.', 'Pedir una ficha fija con tema, número de comentarios y dos citas; sin identificar a nadie.'],
        [4, 'Si lo usa todo el equipo, tiene que estar en el proyecto, no en tu carpeta personal.', 'Guardarlo en .claude/agents/ del proyecto y versionarlo con git.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un informe de cierre de fase dice solo «todo correcto». ¿Qué le falta para ser una evidencia?',
      o: [
        ['Un tono más seguro y una conclusión final', false, 'Más seguridad no es evidencia: se necesita ver qué se comprobó.'],
        ['Más extensión, para que parezca más completo', false, 'La longitud no es evidencia. Una tabla breve con cálculo vale más que un párrafo largo.'],
        ['Qué se ha comprobado, el resultado con su cálculo y lo que queda pendiente', true, 'Son los tres apartados que permiten verificar la fase y saber qué no se ha mirado.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Dos tareas candidatas a tener un subagente. ¿Para cuál compensa?',
      datos: [
        ['Tarea A', 'Revisar cada mes las cifras de un informe con reglas fijas'],
        ['Tarea B', 'Responder una duda puntual de un compañero sobre un convenio'],
        ['Coste', 'Cada subagente es un archivo que mantener y gasta tokens'],
        ['Riesgo', 'Las cifras llegan a dirección']
      ],
      o: [
        ['Para la B: así se reutiliza la respuesta', false, 'Una duda puntual no se repite: el archivo no se amortiza.'],
        ['Para las dos: cuantos más subagentes, mejor', false, 'Cada subagente cuesta y se mantiene: solo compensa cuando se va a reutilizar.'],
        ['Para la A: se repite, tiene reglas claras y su resultado se puede comprobar', true, 'Se amortiza mes a mes y gana una revisión independiente en un informe que llega a dirección.']
      ],
      experto: 'Mi regla: creo el subagente si la tarea se repite, tiene reglas escritas y se puede comprobar. La duda puntual va al chat.'
    },
    {
      tipo: 'detectar',
      p: 'Las instrucciones de un subagente revisor. Una línea impide que sus informes sirvan. ¿Cuál?',
      lineas: [
        'Eres un revisor de cifras. No escribes ni cambias archivos.',
        'Para cada cifra, recalcula y marca CUADRA o NO CUADRA con el cálculo.',
        'Si un dato no aparece, escribe FALTA. No lo deduzcas.',
        'Cuando acabes, cuéntame qué te ha parecido, sin formato concreto.'
      ],
      fallo: 3,
      porque: 'Sin formato fijo, cada revisión vuelve distinta y no puedes saber si se ha mirado todo.',
      arreglo: 'Pedir una tabla: cifra, valor del informe, valor recalculado, estado y causa probable.'
    }
  ],
  hazlo: {
    titulo: 'Crea tu primer subagente revisor y pruébalo con un error sembrado',
    minutos: 30,
    enunciado: 'En un proyecto de prueba con datos ficticios (un informe breve y su exportación en CSV), crea con Claude Code el archivo de un subagente revisor de solo lectura. Después siembra un error a propósito en el informe y comprueba que el revisor lo encuentra. Anota qué cambiaste de la descripción tras la primera prueba.',
    prompt: 'Quiero crear un subagente de Claude Code en .claude/agents/ de este proyecto de prueba. Es un revisor de cifras de solo lectura para un informe de [tu proceso, con datos ficticios].\n\nANTES DE ESCRIBIR: dime en dos líneas qué entiendes de la tarea y qué herramientas mínimas necesita. Espera mi visto bueno.\n\nDESPUÉS, escribe el archivo con: name, una description que diga qué hace, cuándo usarlo y qué no hace; tools con solo leer, buscar y listar; model elegido con un motivo; y un cuerpo con rol, pasos, la regla de escribir FALTA si un dato no aparece y un formato de tabla fijo para el informe.\n\nLÍMITES: no crees ni cambies ningún otro archivo; no añadas herramientas de escribir o ejecutar. Si algo no lo sabes, dilo en lugar de inventarlo.',
    donde: 'agente',
    debeSalir: [
      'El archivo .claude/agents/ con name, description, tools y model, y un cuerpo con formato de tabla.',
      'La descripción con qué hace, cuándo usarlo y qué no hace.',
      'Solo herramientas de lectura.',
      'La prueba con un error sembrado, con lo que respondió el revisor.'
    ],
    rubrica: [
      ['Descripción', 'Una palabra o una frase genérica.', 'Qué hace y cuándo usarlo.', 'Y qué no hace, y se mejoró tras la primera prueba.'],
      ['Herramientas y modelo', 'Sin campo tools o con herramientas de escribir.', 'Solo leer, buscar y listar, y un modelo razonable.', 'Y justifica por qué cada herramienta y por qué ese modelo.'],
      ['Cuerpo y formato', 'Instrucciones vagas, sin formato de salida.', 'Pasos claros y una tabla fija.', 'Y FALTA para lo que no aparece y una línea final con recuento.'],
      ['Prueba', 'No se ha probado.', 'Se probó y encontró el error sembrado.', 'Y se probó también la llamada automática, con ajustes.']
    ]
  },
  profundizar: [
    {
      titulo: 'Cómo Utilizar los Subagentes de Claude Code Mejor que el 99% (Alejandro Manzanera, en castellano)',
      youtube: 'D1AUq3OCHHM',
      desde: 315,
      oficial: false,
      busca: 'Un repaso más corto (unos 22 minutos) en castellano: úsalo cuando ya hayas hecho el tuyo, para ver otras formas de organizar subagentes. El de MoureDev, de la lección, es mejor para crear uno desde cero paso a paso.'
    },
    {
      titulo: 'Claude Code Tutorial #8 - Subagents (The Net Ninja, en inglés)',
      youtube: 'Phr7vBx9yFQ',
      oficial: false,
      busca: 'La opción en inglés: un capítulo corto de una serie para principiantes que muestra la creación de subagentes con calma. Para quien prefiera verlo en inglés o quiera un segundo ejemplo de otro formador.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'La lista completa de campos de la cabecera, dónde se guardan, la prioridad entre ubicaciones y cómo decide Claude cuándo delegar.'
    }
  ],
  glosario: [
    ['Subagente (subagent)', 'Ayudante con una tarea, su propia memoria, instrucciones y herramientas, que devuelve un resumen.'],
    ['Ventana de contexto (context window)', 'La memoria de trabajo de una conversación o de un subagente: todo lo que tiene delante para trabajar.'],
    ['Markdown', 'Texto normal con marcas sencillas; los archivos de los subagentes están escritos así.'],
    ['Cabecera (frontmatter)', 'Bloque entre dos líneas de tres rayas, al inicio de un archivo, con pares «nombre: valor» en formato YAML.'],
    ['Descripción (description)', 'Campo de la cabecera que dice qué hace el subagente y cuándo usarlo; Claude la lee para decidir si lo llama.'],
    ['Herramientas (tools)', 'Lo que un subagente puede hacer: leer, buscar, escribir, ejecutar. Si se omite el campo, hereda todas.'],
    ['Modelo (model)', 'El modelo con el que trabaja el subagente: más potente y caro, o más pequeño y barato.'],
    ['Delegación explícita (explicit invocation)', 'Pedir un subagente por su nombre.'],
    ['Delegación automática (automatic delegation)', 'Claude llama al subagente por su cuenta cuando la descripción encaja con la tarea.'],
    ['/agents', 'Comando de Claude Code sobre subagentes; hoy te recuerda que basta con pedírselo a Claude o escribir el archivo.']
  ],
  repaso: [
    ['¿Qué define a un subagente de Claude Code?', 'Memoria propia, instrucciones propias, herramientas limitadas y un resumen de vuelta.'],
    ['¿Dónde se guarda y en qué formato?', 'En .claude/agents/ (proyecto) o ~/.claude/agents/ (usuario), como archivo Markdown con cabecera.'],
    ['¿Qué campos son obligatorios?', 'name y description.'],
    ['¿Qué decide que Claude llame a un subagente?', 'Su descripción: qué hace, cuándo usarlo y qué no hace.'],
    ['¿Por qué un revisor lleva tools de solo lectura?', 'Sin el campo hereda todas las herramientas y podría cambiar lo que revisa.'],
    ['¿Qué lleva un cierre de fase con evidencia?', 'Qué se ha comprobado, el resultado con su cálculo y lo que queda pendiente, incluyendo lo que ya funcionaba.']
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents']
  ]
};
