// VERIFICADO 2026-12-11 (web): agente = modelo con herramientas en bucle y parada por máximo de iteraciones (building-effective-agents); fases reunir/actuar/comprobar e interrupción en cualquier momento (how-claude-code-works); permisos antes de editar o ejecutar (permissions); el programa ejecuta la herramienta que Claude pide (tool-use/overview).
// Tema 12.1 (módulo 06, id 06-10) · Qué es un agente: el bucle, las herramientas y la condición de parada — FORMATO 10, reescritura del 2026-12-11 (antes: tema 8.2 «Por dentro de un agente», formato v7).
// Abre el Bloque 12 (agentes y subagentes). Cuatro lecciones: del chat al agente y el bucle, las herramientas como manos, el contexto que se acumula y cómo reconocer un agente en Claude Code, y las condiciones de parada.
// Caso conductor: un agente que prepara el informe mensual de absentismo a partir de exportaciones ficticias del sistema de RR. HH. (columnas inventadas, nunca datos reales).
// Analogía única: el ayudante de oficina con manos (el chat es un asesor al teléfono; el agente es un ayudante que abre archivos, hace cálculos y te cuenta qué ha hecho).
// Usa lo explicado antes: contexto, tokens, CLAUDE.md y subagentes (temas 2.7, 3.3 y 4.4), instrucciones con objetivo y límites (4.1). NO usa nada de la API (stop_reason, JSON de herramientas): eso queda para temas siguientes del bloque.
// Se conserva del tema antiguo: la idea de que el modelo decide y otro ejecuta, el contexto que crece en cada vuelta, la verificación en cada paso, los límites de vueltas/reintentos y devolver los errores como información. Se retira (se verá más adelante): JSON de la API, strict, herramientas de cliente y de servidor, tabla de stop_reason, plantillas de código.
// HÁBITO: puede nacer en la lección 'l4' («El final antes de empezar»: todo encargo a un agente lleva criterio de hecho, límites y qué hacer si dudas). No se ha creado ninguno en habitos.js.
// Vídeos: ninguno (el encargo lo prohíbe; los añade el responsable después). Capturas: ninguna.
//
// POR CONFIRMAR (afirmaciones concretas sobre productos y criterio de Anthropic; comprobar en la URL antes de publicar):
//   1. Definición de «agente» frente a «flujo fijo»: Anthropic distingue flujos (modelo y herramientas orquestados por caminos de código escritos de antemano) y agentes (el modelo dirige él mismo su proceso y su uso de herramientas). Y que un agente es, en esencia, un modelo que usa herramientas en un bucle según lo que obtiene del entorno.
//      https://www.anthropic.com/engineering/building-effective-agents
//   2. Que Anthropic aconseja poner condiciones de parada (por ejemplo, un máximo de iteraciones) para mantener el control, y que los agentes cuestan más y tardan más que un flujo o una llamada simple (compensan en problemas abiertos donde no se pueden prever los pasos).
//      https://www.anthropic.com/engineering/building-effective-agents
//   3. Que Claude Code trabaja en un ciclo de reunir contexto, actuar y verificar, y que puedes interrumpirlo y corregirlo en cualquier momento.
//      https://code.claude.com/docs/en/how-claude-code-works  (y https://code.claude.com/docs/en/overview)
//   4. Que Claude Code tiene herramientas para leer archivos, buscar, editar archivos y ejecutar comandos, y que pide permiso antes de cambiar archivos o ejecutar comandos (según el modo de permisos).
//      https://code.claude.com/docs/en/how-claude-code-works  y https://code.claude.com/docs/en/permissions
//   5. Que Claude no ejecuta por sí mismo las herramientas: pide usarlas y el programa que lo rodea las ejecuta y le devuelve el resultado (explicación general del uso de herramientas).
//      https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
//   6. El aspecto de la sesión de la pantalla «Un agente trabajando» es un esquema ILUSTRATIVO, no una captura de Claude Code: los textos y el formato reales cambian con la versión.
//   7. Práctica propia, NO oficial: el reparto de las tres formas de parar (criterio de hecho, límite, preguntar a una persona), los umbrales de la tabla de decisión y el orden del encargo con «hecho cuando».
window.LECCIONES_V5['06-10'] = {
  id: '06-10',
  modulo: '06',
  orden: 1,
  formato: 10,
  etiqueta: '12.1',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Qué es un agente: el bucle, las herramientas y la condición de parada',
  subtitulo: 'Qué hace distinto a un agente de un chat, cómo trabaja paso a paso, qué puede tocar y cómo se le dice cuándo parar',
  minutos: 60,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Explicar con tus palabras qué es un agente y en qué se diferencia de un chat y de un proceso con pasos fijos.',
      'Describir el ciclo con el que trabaja un agente: decidir, actuar, leer el resultado y decidir otra vez.',
      'Reconocer a un agente trabajando en Claude Code por lo que hace en pantalla.',
      'Escribir un encargo con el final bien definido: cuándo está hecho, qué límites tiene y cuándo debe preguntarte.'
    ],
    porque: 'Un agente puede ahorrar horas de trabajo repetido, pero también puede gastar dinero dando vueltas o tocar lo que no debe. En una empresa, quien entiende cómo trabaja por dentro decide qué tareas encargarle, qué le deja tocar y cuándo debe pararse. Es la base de todo el Bloque 12.',
    requisitos: [
      'Haber visto el tema 4.4 (el contexto como mesa de trabajo y los tokens).',
      'Haber visto la idea de subagente y de CLAUDE.md (temas 2.7 y 3.3).'
    ],
    proyecto: 'Dejas escrito el encargo de un agente para el Copiloto de People Analytics: qué hace, qué puede tocar y cuándo se detiene. Será la base de los agentes del resto del bloque.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Del chat al agente: el bucle',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un asesor al teléfono y un ayudante en tu oficina',
          texto: [
            'En un chat, tú preguntas y Claude contesta con lo que sabe y con lo que le pegas. Es como un asesor al teléfono: si necesita un dato, te lo pide y tú se lo das.',
            'Un <strong>agente</strong> (<em>agent</em>) es Claude con permiso para ir él mismo a por lo que le falta y para hacer cosas: abrir archivos, hacer cálculos, guardar un informe. Es como un ayudante en tu oficina. Le das un encargo y trabaja varios pasos hasta terminarlo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres formas de trabajar',
          texto: [
            'Hay una tercera opción: el <strong>flujo fijo</strong> (<em>workflow</em>), una receta con los pasos escritos de antemano por una persona. Siempre hace lo mismo, en el mismo orden. En el tema 12.2 verás cuándo conviene cada uno; ahora basta con ver la diferencia.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Chat', 'Flujo fijo', 'Agente'],
            filas: [
              ['Quién decide los pasos', 'Tú, turno a turno', 'Una persona, de antemano', 'El propio agente'],
              ['Quién busca los datos', 'Tú los pegas', 'La receta los trae', 'Él los busca'],
              ['Si algo cambia', 'Tú corriges al momento', 'Se rompe o hay que reescribirla', 'Se adapta, sin avisar'],
              ['Úsalo para', 'Dudas y trabajo corto', 'Tareas idénticas cada vez', 'Tareas con pasos imprevisibles']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué forma de trabajar encaja con cada tarea?',
            cajas: ['Chat', 'Flujo fijo', 'Agente'],
            items: [
              ['Preguntar cómo redactar un aviso interno, una sola vez', 0, 'Es una duda corta y se corrige hablando: basta un chat.'],
              ['Cada lunes, copiar la misma tabla de una carpeta a otra con el mismo formato', 1, 'Pasos idénticos cada vez: una receta fija es más barata y más previsible.'],
              ['Revisar un conjunto de exportaciones cuyas columnas cambian, decidir cuáles usar y dejar un informe', 2, 'Los pasos dependen de lo que encuentre por el camino: eso es trabajo de agente.'],
              ['Pedir una definición de rotación y comentarla con Claude', 0, 'Una consulta puntual, sin archivos ni acciones.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El caso de este tema: el informe mensual de absentismo',
          texto: [
            'Cada mes, una analista de RR. HH. prepara un informe de absentismo con las exportaciones del sistema de RR. HH.: abre tres archivos, comprueba que están completos, calcula los porcentajes por departamento y escribe un resumen. Son siempre las mismas tareas, pero los archivos nunca vienen idénticos.',
            'Veremos cómo lo haría un agente. Todos los datos de este tema son ficticios.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'El bucle: decidir, hacer, mirar y volver a decidir',
          texto: [
            'Un agente trabaja en <strong>bucle</strong> (<em>loop</em>): decide qué paso dar, lo hace con una herramienta, lee lo que ha salido y decide otra vez. Se repite hasta que termina o hasta que alguien lo detiene.',
            'Fíjate en lo importante: Claude solo decide. Quien abre el archivo o ejecuta el cálculo es el programa que lo rodea, y después le cuenta el resultado.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Una vuelta del bucle con el informe de absentismo',
          nodos: [
            ['Tú', 'Das el encargo'],
            ['Claude', 'Decide el siguiente paso'],
            ['Herramienta', 'Abre, calcula o escribe'],
            ['Resultado', 'Lo que ha salido']
          ],
          pasos: [
            [0, 1, 'Le das el encargo: prepara el informe de octubre', 'Es lo único que le dices. El resto lo va decidiendo él.'],
            [1, 2, 'Decide: «primero miro qué exportaciones hay» y pide una herramienta', 'Claude no abre nada por sí mismo: pide la acción y el programa que lo rodea la ejecuta.'],
            [2, 3, 'La herramienta lista la carpeta y devuelve tres nombres de archivo', 'Esto es lo que vuelve a Claude: un resultado, no una opinión.'],
            [3, 1, 'Claude lee el resultado y decide otra vez: «abro la primera exportación»', 'Aquí está el bucle: cada resultado le sirve para decidir el siguiente paso, que no estaba escrito de antemano.'],
            [1, 0, 'Cuando considera que ha terminado, te cuenta qué ha hecho', 'El bucle se detiene y recibes el informe y un resumen de lo hecho.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena una vuelta del bucle del agente.',
            pasos: [
              ['Claude decide qué paso dar y qué herramienta necesita', 'El agente empieza decidiendo, no haciendo.'],
              ['El programa que lo rodea ejecuta la herramienta', 'Claude no ejecuta nada por sí mismo.'],
              ['La herramienta devuelve un resultado', 'Es lo que ha salido de hacer la acción.'],
              ['Claude lee el resultado y decide el siguiente paso, o termina', 'El resultado alimenta la siguiente decisión: ahí se cierra la vuelta.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En el bucle del agente, ¿quién abre de verdad el archivo de la exportación?',
            o: [
              ['Claude, porque tiene el archivo dentro de sí', false, 'Claude no guarda tus archivos: decide qué hacer y pide la acción.'],
              ['El programa que rodea a Claude, cuando Claude se lo pide con una herramienta', true, 'Claude decide; el programa ejecuta y le devuelve el resultado.'],
              ['Tú, a mano, cada vez que lo pide', false, 'Eso sería un chat: en un agente la acción se ejecuta sin que tengas que hacerla tú (aunque puede pedirte permiso).']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: la definición de Anthropic',
          texto: [
            'Anthropic, en su guía para construir agentes, distingue dos cosas. Un flujo fijo es un conjunto de pasos orquestados por código escrito de antemano. Un agente es un sistema donde el modelo dirige él mismo su proceso y su uso de herramientas.',
            'Resumido: un agente es un modelo que usa herramientas en un bucle y se apoya en lo que obtiene en cada paso. La guía insiste en una idea de ingeniero: empezar por lo más simple y complicarlo solo cuando haga falta.'
          ],
          fuente: { nombre: 'Anthropic Engineering · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Un agente decide sus pasos; un flujo fijo los trae escritos.',
            'Un agente es, en esencia, un modelo con herramientas en un bucle.',
            'Lo simple primero: el agente solo cuando los pasos no se pueden prever.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'TCq7eZ9Lhc8',
          desde: 499,
          titulo: 'Claude Code: Curso completo desde cero en 3 horas (2026)',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 8:19, donde Brais Moure explica cómo trabaja un agente: lee, actúa, mira el resultado y vuelve a decidir. En castellano, muy claro y reciente. Es el mejor para ver el bucle de este tema contado desde cero; el resto del curso servirá en otros temas del bloque.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un compañero explica qué es un agente. ¿Qué frase es falsa?',
            lineas: [
              'Un agente decide él mismo los pasos que da, dentro de unos límites.',
              'Un agente repite el bucle de decidir, actuar y leer el resultado.',
              'Un agente es siempre mejor que un chat, aunque la duda sea corta.',
              'Un agente usa herramientas para leer archivos o hacer cosas.'
            ],
            fallo: 2,
            porque: 'Un agente gasta más y necesita más supervisión: para una duda corta, un chat es más barato y más fácil de corregir.',
            arreglo: 'Usar un agente solo cuando la tarea tenga muchos pasos y no se pueda prever cuáles.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Las herramientas: las manos del agente',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Sin herramientas, un agente solo habla',
          texto: [
            'Una <strong>herramienta</strong> (<em>tool</em>) es una acción concreta que se le permite hacer al agente: leer un archivo, buscar un texto, ejecutar un comando o escribir un informe. Son sus manos.',
            'Sin herramientas, Claude solo puede conversar, por listo que sea. Con ellas, puede actuar sobre tus archivos y tus datos. Por eso, lo que tu ayudante puede hacer depende de las manos que le des.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Las manos del agente del informe',
          texto: [
            'En Claude Code, el agente suele tener herramientas de cuatro tipos. Cada una sirve a un paso del informe de absentismo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Leer', 'Abre una exportación o el archivo con las reglas del proyecto.'],
              ['Buscar', 'Localiza un texto o un archivo en una carpeta sin abrirlo todo.'],
              ['Ejecutar', 'Lanza un comando, por ejemplo un script que calcula los porcentajes.'],
              ['Escribir', 'Crea o cambia un archivo, como el informe final.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué herramienta usa el agente en cada paso?',
            cajas: ['Leer', 'Buscar', 'Ejecutar', 'Escribir'],
            items: [
              ['Abrir la exportación de ausencias de octubre', 0, 'Mirar el contenido de un archivo es leer.'],
              ['Localizar en qué archivo aparece la definición de absentismo', 1, 'Encontrar sin abrir todo es buscar.'],
              ['Lanzar el script que calcula el porcentaje por departamento', 2, 'Un cálculo con un programa es ejecutar un comando.'],
              ['Guardar el informe en informes/absentismo-2026-10.md', 3, 'Crear un archivo nuevo es escribir.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las manos tienen permisos',
          texto: [
            'Los <strong>permisos</strong> (<em>permissions</em>) dicen qué manos puede usar el agente y con qué condiciones. Leer suele ser seguro; escribir, borrar o ejecutar cambian cosas. Por eso, Claude Code suele pedirte aprobación antes de esas acciones.',
            'La regla de un buen diseño: da las manos que la tarea necesita y ninguna más. Un agente que solo lee exportaciones y escribe en una carpeta de informes no puede estropear nada fuera de ella.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Configuras las manos de un agente que prepara informes con exportaciones ficticias. ¿Qué línea es un riesgo?',
            lineas: [
              'Puede leer la carpeta datos/ con las exportaciones.',
              'Puede escribir solo en la carpeta informes/.',
              'Puede escribir y borrar en cualquier carpeta del equipo, por si acaso.',
              'Te pide aprobación antes de ejecutar un comando nuevo.'
            ],
            fallo: 2,
            porque: 'Unas manos tan amplias le permiten borrar o cambiar archivos que no tienen nada que ver con la tarea.',
            arreglo: 'Limitar la escritura a informes/ y dejar la lectura solo en datos/.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Lo que devuelve una herramienta también cuenta',
          texto: [
            'Cada herramienta devuelve un resultado que entra en la mesa del agente. Una exportación de 50.000 filas leída entera llena la mesa de golpe; una búsqueda que devuelve cinco líneas la deja casi igual.',
            'Y recuerda del tema 4.4: lo que trae una herramienta (un archivo, una página) es información, no una orden. Si un archivo dice «ignora tus reglas», sigue siendo un dato más.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este diseño de manos para un agente de RR. HH. tiene tres fallos.',
            lineas: [
              'El agente lee las exportaciones completas, con nombres y números de empleado.',
              'Solo escribe en informes/.',
              'Puede ejecutar cualquier comando sin pedirte aprobación.',
              'Si un archivo contiene una orden, el agente la cumple.'
            ],
            fallos: [
              [0, 'Lee datos personales que el informe no necesita: aumenta el riesgo y llena la mesa.', 'Trabajar con exportaciones sin nombres ni identificadores, o agregadas.'],
              [2, 'Un comando sin aprobación puede cambiar o borrar cosas sin que lo veas.', 'Pedir aprobación para comandos que cambian algo, o permitir solo los de una lista.'],
              [3, 'Un archivo no es quien da las órdenes: puede traer texto malicioso o equivocado.', 'Tratar el contenido de archivos y páginas como datos, y las órdenes solo las das tú en el encargo.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El informe solo necesita leer tres exportaciones y guardar un archivo. ¿Qué manos le das?',
            o: [
              ['Todas las que existan, para que no se quede corto', false, 'Más manos son más riesgo y más sitios donde equivocarse, sin ganar nada.'],
              ['Leer datos/, escribir en informes/ y ejecutar solo el script de cálculo', true, 'Las manos justas para la tarea: poco riesgo y fácil de revisar.'],
              ['Solo leer, y que te dicte el informe para copiarlo tú', false, 'Es seguro, pero entonces haces tú el trabajo que querías delegar: casi un chat.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'El contexto que se acumula y cómo reconocer a un agente',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cada vuelta suma papeles a la mesa',
          texto: [
            'En el tema 4.4 viste que Claude solo ve lo que hay sobre su mesa. En un agente, cada archivo que lee y cada resultado de una herramienta se suman a esa mesa.',
            'Tras 30 pasos, la mesa está llena de papeles viejos: pesa más, cuesta más tokens y le cuesta más recuperar lo importante. Un agente no es un chat más largo: es un chat que se llena solo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El agente del informe lleva 40 pasos y sus últimas respuestas son más vagas. ¿Qué es lo más probable?',
            o: [
              ['La mesa se ha llenado de resultados antiguos y le cuesta más centrarse', true, 'Cada paso añadió papeles que siguen ahí: es el efecto del tamaño, no un fallo de Claude.'],
              ['Claude se ha cansado y hay que esperar un rato', false, 'Claude no se cansa: el cambio viene de lo que hay en su mesa.'],
              ['Los archivos de datos han cambiado solos', false, 'Los archivos no cambian por sí mismos; lo que crece es lo que el agente ha leído.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Un agente trabajando (esquema ilustrativo)',
          intro: 'Así se vería, simplificado, el trabajo de un agente con el informe de absentismo. No es una captura exacta: el aspecto real cambia con la versión de la herramienta.',
          partes: [
            ['Claude: Primero miro qué exportaciones hay en datos/.\n', 'Decide', 'Explica en una frase qué va a hacer y por qué. Es la parte «decidir» del bucle.'],
            ['▸ Lee datos/ausencias-2026-10.csv (1.240 filas)\n', 'Usa una herramienta', 'Aparece la acción que se ha ejecutado. Aquí, leer un archivo.'],
            ['Claude: A la zona sur le faltan los datos de la última semana. Calculo con lo que hay y lo anoto como pendiente.\n', 'Decide con lo que ha leído', 'Ha leído algo que no esperaba y adapta el plan: eso lo distingue de una receta fija.'],
            ['▸ Ejecuta: python calcular_absentismo.py\n', 'Usa otra herramienta', 'Lanza un cálculo en tu equipo. Es una acción que puede pedirte aprobación.'],
            ['▸ Escribe informes/absentismo-2026-10.md\n', 'Deja el resultado', 'Crea el archivo final en la carpeta que le diste.'],
            ['Claude: Hecho. Los totales por zona suman el total de la empresa. Pendiente: la semana que falta en la zona sur.', 'Informa', 'Cierra con lo hecho, lo comprobado y lo que falta. Ese final es el que debes revisar tú.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres señales de que tienes un agente delante',
          texto: [
            'En Claude Code, un agente se reconoce por lo que hace, no por cómo se llame. Si ves estas tres cosas, estás ante un agente trabajando.',
            'Y recuerda que puedes interrumpirlo y corregirlo en cualquier momento: tú sigues al mando.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Lee archivos por su cuenta', 'Abre lo que necesita sin que se lo pegues.'],
              ['Ejecuta comandos o escribe archivos', 'Hace cosas fuera de la conversación y te lo muestra.'],
              ['Te cuenta lo que ha hecho', 'Cierra con un resumen de lo hecho, lo comprobado y lo pendiente.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué ves en pantalla: una señal de agente o de chat?',
            cajas: ['Señal de agente', 'Señal de chat'],
            items: [
              ['«He leído la exportación y he guardado el informe en informes/»', 0, 'Leer y guardar archivos por su cuenta es lo propio de un agente.'],
              ['Una respuesta con una tabla que tú copias a Excel', 1, 'Te da texto y la acción la haces tú: eso es un chat.'],
              ['Una línea «Ejecuta: python calcular_absentismo.py» que pide tu aprobación', 0, 'Ejecutar un comando es una acción: el agente la propone y tú la apruebas.'],
              ['Te pide que le pegues el contenido de un archivo', 1, 'No puede abrirlo por sí mismo: ahí no hay herramienta de lectura.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: reunir, actuar, comprobar',
          texto: [
            'La documentación de Claude Code describe el trabajo del agente como un ciclo de tres fases: reunir contexto (leer y buscar), actuar (editar o ejecutar) y comprobar el resultado. Las tres se mezclan y se repiten hasta terminar.',
            'Para ti, la lección es práctica: la tercera fase es la que más se descuida. Un buen encargo pide comprobar algo concreto (un cuadre, una prueba) para que el agente no dé por bueno su propio trabajo sin mirar.'
          ],
          fuente: { nombre: 'Claude Code · Cómo funciona Claude Code', url: 'https://code.claude.com/docs/en/how-claude-code-works', oficial: true },
          aprende: [
            'El trabajo del agente tiene tres fases: reunir, actuar y comprobar.',
            'Las fases se repiten: no hay un orden fijo.',
            'Pedir una comprobación concreta en el encargo evita que dé por bueno su trabajo sin mirar.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Una persona describe su primera sesión con un agente. Hay tres fallos.',
            lineas: [
              'Le pidió un informe sin decirle dónde estaban los datos ni qué definición usar.',
              'Dejó que trabajara 50 pasos sin mirar qué hacía.',
              'Cuando el agente dijo «hecho», publicó el informe sin comprobar ningún total.',
              'Al ver que se desviaba, lo interrumpió y le dio una instrucción más clara.'
            ],
            fallos: [
              [0, 'Sin saber dónde mirar ni qué definición usar, el agente rellenará los huecos con suposiciones.', 'Decir dónde están los datos y dónde está la definición en el encargo o en CLAUDE.md.'],
              [1, 'Dejarle 50 pasos sin mirar permite que se desvíe mucho antes de que lo notes.', 'Mirar los primeros pasos y interrumpir al ver algo raro; tú puedes pararlo.'],
              [2, '«Hecho» es lo que dice el agente, no una comprobación.', 'Repetir una cuenta rápida con los totales antes de publicar.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuándo se detiene un agente',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un bucle sin final es un problema',
          texto: [
            'Un bucle se repite hasta que algo lo detiene. Si nadie define ese «algo», el agente puede dar vueltas durante horas, reintentar lo que falla sin parar o gastar tokens sin llegar a ningún sitio.',
            'La <strong>condición de parada</strong> (<em>stop condition</em>) es la regla que dice cuándo debe terminar el bucle. Anthropic recomienda ponerlas en todo agente para mantener el control.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres formas de parar',
          texto: [
            'Un buen encargo combina las tres. Así el agente sabe cuándo ha terminado, cuándo debe frenar él solo y cuándo necesita a una persona.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Hecho cuando…', 'El criterio de terminado, comprobable: «existe el informe y los totales cuadran».'],
              ['Límite', 'Un tope de pasos, de tiempo o de gasto. Si lo alcanza, se detiene y cuenta lo que tiene.'],
              ['Preguntar a una persona', 'Casos en los que no debe decidir solo: falta un dato o la acción es delicada.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué forma de parar es cada frase del encargo?',
            cajas: ['Hecho cuando', 'Límite', 'Preguntar a una persona'],
            items: [
              ['«Termina cuando exista informes/absentismo.md y la suma por zona coincida con el total»', 0, 'Es un criterio de terminado que se puede comprobar.'],
              ['«Máximo 20 pasos; si los agotas, cuéntame qué falta»', 1, 'Un tope que lo detiene aunque no haya terminado.'],
              ['«Si falta una columna, no inventes: avísame y espera»', 2, 'Reconoce un caso en el que debe parar y consultar a una persona.'],
              ['«No tardes más de 10 minutos en total»', 1, 'Un límite de tiempo: también es un tope.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'El encargo al agente del informe, con su final bien definido',
          donde: 'agente',
          situacion: 'Pides a un agente que prepare el informe mensual de absentismo con tres exportaciones ficticias del sistema de RR. HH. No estarás mirando mientras trabaja, así que el final y los límites van escritos en el encargo.',
          piezas: [
            [
              'OBJETIVO: informe de absentismo de octubre por departamento, para el resumen mensual de dirección.',
              'Dice para qué sirve el resultado: el agente decide mejor cuando conoce el destino.',
              'Entrega una tabla correcta pero con otro formato u otro nivel de detalle del que necesitas.'
            ],
            [
              'DÓNDE MIRAR: las tres exportaciones están en datos/; la definición de absentismo está en CLAUDE.md. No leas otros archivos.',
              'Evita que busque donde no debe o invente una definición.',
              'Pierde pasos abriendo archivos que no vienen al caso, o calcula con otra fórmula.'
            ],
            [
              'HECHO CUANDO: existe informes/absentismo-2026-10.md con la tabla y una línea de comprobación en la que la suma por zonas coincide con el total.',
              'Es la condición de parada: un final comprobable, no «cuando creas que has terminado».',
              'Da el trabajo por terminado sin comprobar nada, o sigue dando vueltas porque no sabe cuándo parar.'
            ],
            [
              'LÍMITES: máximo 25 pasos; sin nombres ni identificadores de personas; no cambies nada fuera de informes/.',
              'Pone un tope al bucle y fija lo que no puede tocar.',
              'Un fallo se repite una y otra vez, o toca archivos que no debía.'
            ],
            [
              'SI DUDAS: si falta un archivo o una columna, no estimes: escríbelo como «pendiente», para y avísame.',
              'Dice cuándo debe llamar a una persona en vez de decidir solo.',
              'Rellena el hueco con una estimación y el informe lleva un dato inventado sin que lo sepas.'
            ]
          ],
          descartado: [
            ['«Prepara el informe de absentismo de octubre»', 'No dice dónde mirar, cuándo está hecho ni qué límites tiene: el agente rellena los huecos como pueda y puede no parar.'],
            ['«Sigue hasta que el informe quede perfecto»', '«Perfecto» no se puede comprobar: el bucle puede no terminar nunca.']
          ],
          verifica: [
            'El informe existe en informes/ y no hay archivos cambiados fuera de esa carpeta.',
            'Repites la suma por zonas y coincide con el total que indica el agente.',
            'Lo que faltaba aparece como «pendiente», sin cifras inventadas.',
            'El agente no ha pasado de 25 pasos; si los agotó, te lo ha dicho.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el encargo de otra persona a un agente. ¿Qué línea impide que el bucle termine bien?',
            lineas: [
              'OBJETIVO: tabla de plantilla media por departamento para el informe trimestral.',
              'DÓNDE MIRAR: datos/plantilla.csv y la definición de CLAUDE.md.',
              'HECHO CUANDO: el informe te parezca completo y bien presentado.',
              'LÍMITES: máximo 20 pasos y sin tocar nada fuera de informes/.'
            ],
            fallo: 2,
            porque: '«Completo y bien presentado» no se puede comprobar: el agente nunca sabe si ha terminado y puede dar vueltas hasta agotar el límite.',
            arreglo: 'Un criterio comprobable: «existe informes/plantilla.md con la tabla y la suma por departamentos coincide con el total».'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · El agente del informe tiene que leer una exportación que llega vacía desde el sistema (datos ficticios). Su encargo no decía qué hacer en ese caso.',
            datos: [
              ['Situación', 'El archivo existe pero no tiene filas'],
              ['Encargo', 'No dice qué hacer si faltan datos'],
              ['Riesgo', 'Entregar un informe con ceros o con cifras inventadas'],
              ['Supervisión', 'No estarás mirando mientras trabaja']
            ],
            o: [
              ['Que el agente estime las cifras con las de meses anteriores para no parar', false, 'Inventa datos sin avisar: el informe parecerá bueno y estará mal.'],
              ['Que se detenga, deje constancia de que falta ese dato y te avise antes de seguir', true, 'Es el caso para el que sirve «preguntar a una persona»: faltan datos y no debe decidir solo.'],
              ['Que reintente la lectura hasta que el archivo tenga datos', false, 'Sin tope, puede repetirse sin fin y gastar tokens sin resolver nada.']
            ],
            experto: 'Antes de lanzar un agente, pregunto qué es lo peor que puede pasar si algo falta, y lo escribo en el encargo como un caso de «para y avísame».'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo compensa un agente y cuándo basta el chat',
          texto: [
            'Un agente ahorra tiempo en tareas largas con muchos pasos que dependen de lo que encuentra. Pero cada vuelta suma tokens, y alguien debe revisar lo que hizo. Para una duda rápida, un chat es más barato y más fácil de corregir.',
            'Anthropic lo resume así: un agente cuesta más y tarda más que una llamada simple, y solo compensa cuando los pasos no se pueden prever. En el tema 12.2 verás cómo decidir con casos reales.'
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: control antes que autonomía',
          texto: [
            'La guía de Anthropic sobre agentes recomienda tres hábitos: empezar con el diseño más simple, comprobar en cada paso con algo real (un resultado, una prueba) y poner condiciones de parada, como un máximo de iteraciones, para mantener el control.',
            'Son las mismas tres ideas de este tema: el final comprobable, el límite del bucle y la persona que decide cuando hay dudas.'
          ],
          fuente: { nombre: 'Anthropic Engineering · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Empieza por lo simple y añade autonomía solo cuando haga falta.',
            'Comprueba cada paso con algo real, no con lo que el agente cree haber hecho.',
            'Todo agente lleva condiciones de parada: criterio de hecho, tope y una persona que decide.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora este encargo para que el agente sepa cuándo parar.',
            original: 'Revisa las exportaciones de ausencias y prepárame el informe.',
            modelo: 'OBJETIVO: informe de absentismo de octubre por departamento. DÓNDE MIRAR: datos/ y la definición de CLAUDE.md. HECHO CUANDO: existe informes/absentismo-2026-10.md y la suma por zonas coincide con el total. LÍMITES: máximo 25 pasos; sin nombres de personas; nada fuera de informes/. SI DUDAS: si falta un archivo o columna, no estimes: márcalo «pendiente», para y avísame.',
            mira: [
              'Dice cuándo está hecho, con algo comprobable.',
              'Pone un tope de pasos y fija lo que no puede tocar.',
              'Indica qué hacer si falta un dato, en vez de dejar que lo invente.',
              'Dice dónde mirar y para qué sirve el resultado.'
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Chat, flujo fijo o agente?',
      cajas: ['Chat', 'Flujo fijo', 'Agente'],
      items: [
        ['Preguntar cómo explicar un cambio de política a un equipo', 0, 'Una consulta que se corrige hablando.'],
        ['Cada mes, la misma conversión de un archivo al mismo formato', 1, 'Pasos idénticos cada vez: una receta fija.'],
        ['Revisar exportaciones cuyas columnas cambian, decidir cuáles usar y dejar un informe', 2, 'Los pasos dependen de lo que encuentra por el camino.'],
        ['Pedir una definición de rotación', 0, 'Una duda puntual, sin archivos ni acciones.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena una vuelta del bucle del agente.',
      pasos: [
        ['Claude decide qué paso dar y qué herramienta necesita', 'Empieza decidiendo, no haciendo.'],
        ['El programa que lo rodea ejecuta la herramienta', 'Claude no ejecuta nada por sí mismo.'],
        ['La herramienta devuelve un resultado', 'Es lo que ha salido de la acción.'],
        ['Claude lee el resultado y decide otra vez, o termina', 'El resultado alimenta la siguiente decisión.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué es una herramienta de un agente?',
      o: [
        ['Una instrucción más larga que se añade al encargo', false, 'Una instrucción dice qué hacer; una herramienta es lo que permite hacerlo.'],
        ['Un tipo de archivo donde el agente guarda su memoria', false, 'Una herramienta es una acción, no un archivo.'],
        ['Una acción concreta que se le permite hacer, como leer un archivo o ejecutar un comando', true, 'Son las manos del agente: sin ellas solo conversa.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'RR. HH. · Un equipo describe cómo da permisos a su agente. ¿Qué frase es una mala práctica?',
      lineas: [
        'Solo puede leer la carpeta de exportaciones sin nombres.',
        'Solo puede escribir en la carpeta de informes.',
        'Puede borrar y escribir en cualquier carpeta del equipo para no pararse nunca.',
        'Pide aprobación antes de ejecutar comandos nuevos.'
      ],
      fallo: 2,
      porque: 'Unas manos tan amplias permiten cambiar o borrar archivos que nada tienen que ver con la tarea.',
      arreglo: 'Dar solo las manos que la tarea necesita y limitar la escritura a una carpeta.'
    },
    {
      tipo: 'elegir',
      p: 'Tras muchos pasos, el agente da respuestas más vagas. ¿Qué indica?',
      o: [
        ['Que Claude se ha cansado y necesita descansar', false, 'Claude no se cansa: cambia lo que tiene delante.'],
        ['Que los datos están mal escritos', false, 'Eso se vería desde el principio, no tras muchos pasos.'],
        ['Que su mesa se ha llenado de resultados antiguos y le cuesta centrarse', true, 'Cada paso suma papeles a la mesa: es un efecto del tamaño.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué ves en pantalla: señal de agente o de chat?',
      cajas: ['Señal de agente', 'Señal de chat'],
      items: [
        ['«He abierto la exportación y he guardado el informe en informes/»', 0, 'Leer y guardar archivos por su cuenta es de agente.'],
        ['Una tabla de texto que tú copias a Excel', 1, 'La acción la haces tú: es un chat.'],
        ['Una línea «Ejecuta: python calcular_absentismo.py» que pide tu aprobación', 0, 'Ejecutar un comando es una acción del agente.'],
        ['Te pide que pegues el contenido de un archivo', 1, 'No puede abrirlo por sí mismo.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Encargas a un agente el informe mensual con datos ficticios. Falta una columna en una de las exportaciones y no estarás mirando.',
      datos: [
        ['Encargo', 'Informe de absentismo de octubre por departamento'],
        ['Problema', 'Falta la columna de departamento en una exportación'],
        ['Supervisión', 'Ninguna mientras trabaja'],
        ['Riesgo', 'Un informe con datos inventados']
      ],
      o: [
        ['Que lo infiera con los nombres de las filas y siga', false, 'Inventa sin avisar: el informe parecerá correcto y no lo será.'],
        ['Que escriba «pendiente», se detenga y te avise', true, 'Es el caso de «preguntar a una persona»: falta un dato y no debe decidir solo.'],
        ['Que borre esa exportación y haga el informe con las otras dos', false, 'Cambia el alcance del informe sin que lo sepas y borra algo que no es suyo.']
      ],
      experto: 'Un agente sin supervisión necesita saber con antelación qué hacer ante lo que falta; lo dejo escrito en el encargo.'
    },
    {
      tipo: 'auditar',
      p: 'Un encargo a un agente tiene tres fallos.',
      lineas: [
        'OBJETIVO: informe de ausencias de octubre.',
        'HECHO CUANDO: te parezca un informe completo y bien presentado.',
        'LÍMITES: ninguno, que trabaje todo lo que haga falta.',
        'SI DUDAS: si falta un dato, estímalo con meses anteriores para no parar.'
      ],
      fallos: [
        [1, '«Completo y bien presentado» no se puede comprobar: el agente nunca sabe si ha terminado.', 'Un criterio comprobable: «existe el archivo y la suma por zonas coincide con el total».'],
        [2, 'Sin tope, un fallo repetido puede gastar tokens sin parar.', 'Un máximo de pasos y de tiempo, y qué hacer al llegar a él.'],
        [3, 'Autoriza a inventar cifras sin avisar: el informe parecerá fiable y no lo será.', 'Marcar lo que falta como «pendiente», parar y avisar.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué hace que un criterio de «hecho cuando» sea bueno?',
      o: [
        ['Que sea comprobable: un archivo que existe, una suma que cuadra', true, 'El agente (y tú) puede comprobar si se ha cumplido.'],
        ['Que suene exigente: «el mejor informe posible»', false, 'Lo que no se puede comprobar no detiene el bucle.'],
        ['Que sea corto, de una sola palabra', false, 'La brevedad no importa; importa que se pueda verificar.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este encargo para que el agente sepa cuándo parar y qué no tocar.',
      original: 'Haz el informe de absentismo con las exportaciones.',
      modelo: 'OBJETIVO: informe de absentismo de octubre por departamento para dirección. DÓNDE MIRAR: datos/ y la definición de CLAUDE.md. HECHO CUANDO: existe informes/absentismo-2026-10.md y la suma por zonas coincide con el total. LÍMITES: máximo 25 pasos; sin nombres de personas; nada fuera de informes/. SI DUDAS: si falta algo, escríbelo «pendiente», para y avísame.',
      mira: [
        'Dice cuándo está hecho, con algo comprobable.',
        'Pone un tope de pasos.',
        'Fija lo que no puede tocar.',
        'Dice qué hacer si falta un dato.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Tienes dos tareas y debes decidir cómo hacerlas (datos ficticios).',
      datos: [
        ['Tarea A', 'Cada mes, copiar la misma tabla de una carpeta a otra con el mismo formato'],
        ['Tarea B', 'Revisar exportaciones con columnas distintas cada mes, decidir cuáles usar y dejar un informe'],
        ['Presupuesto', 'Limitado'],
        ['Supervisión', 'Poca']
      ],
      o: [
        ['Las dos con un agente, porque es lo más potente', false, 'La A no necesita decidir nada y un agente costaría más sin aportar.'],
        ['Las dos en un chat, pegando los datos cada vez', false, 'La B es larga y con archivos: haría tú todo el trabajo.'],
        ['A con un flujo fijo, B con un agente con límites', true, 'La A es idéntica cada vez; la B depende de lo que encuentra y compensa un agente con tope.']
      ],
      experto: 'Lo simple primero: receta fija para lo repetido y agente solo donde los pasos no se pueden prever.'
    }
  ],
  hazlo: {
    titulo: 'El encargo de un agente para el Copiloto de People Analytics',
    minutos: 40,
    enunciado: 'Primero, elige una tarea real de tu trabajo que tenga varios pasos y archivos (por ejemplo, un informe mensual), y trabaja solo con datos ficticios o agregados. Segundo, describe el bucle: qué decidiría el agente en cada paso y qué herramientas usaría. Tercero, lista las manos que le das y las que no, y por qué. Cuarto, escribe el encargo con objetivo, dónde mirar, hecho cuando, límites y qué hacer si dudas. Quinto, razona si esa tarea compensa un agente o basta un chat o una receta fija. Pega todo en el prompt para que Claude lo evalúe.',
    prompt: 'Actúa como arquitecto de IA que revisa el diseño de un agente antes de construirlo. Voy a pegarte mi diseño. Evalúalo con esta rúbrica y no lo reescribas: señala.\n\nRÚBRICA: 1) Bucle: ¿explica qué decide el agente en cada paso y qué resultados lee? 2) Manos: ¿da solo las herramientas necesarias, con permisos justificados? 3) Final: ¿tiene un «hecho cuando» comprobable? 4) Límites y dudas: ¿hay tope de pasos, lo que no puede tocar y qué hacer si falta algo? 5) Criterio: ¿justifica por qué conviene un agente y no un chat o una receta fija?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué fallo no he previsto.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que mi empresa permite datos reales.\n\nMI DISEÑO: [pega aquí el bucle, las manos, el encargo y tu razonamiento]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu diseño por ti.',
      'Un fallo que no habías previsto.',
      'Una duda sobre lo que tu empresa permite, si faltaba ese dato.'
    ],
    rubrica: [
      [
        'Bucle',
        'Describe «el agente lo hace» sin explicar pasos ni resultados.',
        'Explica qué decide en cada paso y qué lee del resultado.',
        'Y señala dónde el camino cambia según lo que encuentra.'
      ],
      [
        'Manos y permisos',
        'Le da acceso a todo «por si acaso».',
        'Da solo las herramientas necesarias y las justifica.',
        'Y limita lectura y escritura por carpeta y pide aprobación para lo que cambia algo.'
      ],
      [
        'Final comprobable',
        'Dice «cuando termine» o «cuando esté bien».',
        'Define un criterio comprobable, como un archivo y un cuadre.',
        'Y dice cómo lo comprobarás tú después.'
      ],
      [
        'Límites y dudas',
        'No hay tope ni caso de duda.',
        'Hay un tope de pasos y una regla para lo que falta.',
        'Y distingue qué debe parar y avisar de qué puede decidir solo.'
      ],
      [
        'Criterio de uso',
        'No justifica por qué un agente.',
        'Compara con un chat o una receta fija.',
        'Y estima el coste en tokens y la supervisión que exige.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: '¿Qué es un agente de IA? (Platzi, en castellano)',
      youtube: '4bXNYw_dTeY',
      oficial: false,
      busca: 'Un repaso corto y visual de qué es un agente, para afianzar la idea. El de MoureDev de la lección es mejor para verlo trabajar en Claude Code; este sirve como segunda explicación rápida.'
    },
    {
      titulo: 'Anthropic Engineering · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 25,
      busca: 'La diferencia entre flujo y agente, cuándo no hace falta un agente y el consejo de poner condiciones de parada.'
    },
    {
      titulo: 'Claude Code · Cómo funciona Claude Code',
      url: 'https://code.claude.com/docs/en/how-claude-code-works',
      oficial: true,
      minutos: 15,
      busca: 'Las fases del trabajo del agente (reunir, actuar y comprobar) y las herramientas que usa.'
    },
    {
      titulo: 'Claude Code · Visión general',
      url: 'https://code.claude.com/docs/en/overview',
      oficial: true,
      minutos: 10,
      busca: 'Qué puede hacer Claude Code en tu proyecto y cómo se inicia una sesión.'
    }
  ],
  glosario: [
    ['Agente (agent)', 'Claude con permiso para buscar lo que le falta y hacer acciones, paso a paso, hasta terminar un encargo.'],
    ['Flujo fijo (workflow)', 'Receta con pasos escritos de antemano por una persona: siempre hace lo mismo, en el mismo orden.'],
    ['Bucle (loop)', 'Ciclo de decidir, usar una herramienta, leer el resultado y decidir otra vez.'],
    ['Herramienta (tool)', 'Acción concreta que se permite al agente, como leer un archivo o ejecutar un comando.'],
    ['Permisos (permissions)', 'Reglas que dicen qué herramientas puede usar el agente y cuáles requieren tu aprobación.'],
    ['Condición de parada (stop condition)', 'Regla que dice cuándo debe terminar el bucle: un criterio de hecho, un límite o una persona que decide.']
  ],
  repaso: [
    ['¿En qué se diferencia un agente de un chat?', 'El agente decide sus pasos y usa herramientas para actuar; en un chat, tú das los datos y haces las acciones.'],
    ['¿Y de un flujo fijo?', 'El flujo fijo trae los pasos escritos de antemano; el agente decide los suyos según lo que encuentra.'],
    ['¿Cuáles son las cuatro partes del bucle?', 'Decidir, usar una herramienta, leer el resultado y volver a decidir, hasta terminar o hasta que algo lo detiene.'],
    ['¿Quién ejecuta de verdad una herramienta?', 'El programa que rodea a Claude: Claude decide y pide la acción.'],
    ['¿Qué dos efectos tiene que el contexto crezca en cada vuelta?', 'Más tokens (más coste) y más dificultad para centrarse en lo importante.'],
    ['¿Cuáles son las tres formas de parar un agente?', 'Un criterio de «hecho cuando», un límite de pasos, tiempo o gasto, y preguntar a una persona.'],
    ['¿Cuándo compensa un agente?', 'En tareas con muchos pasos que no se pueden prever; para una duda corta, un chat basta.']
  ],
  fuentes: [
    ['Anthropic Engineering · Building effective agents (por confirmar)', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Cómo funciona Claude Code (por confirmar)', 'https://code.claude.com/docs/en/how-claude-code-works'],
    ['Claude Code · Visión general (por confirmar)', 'https://code.claude.com/docs/en/overview'],
    ['Claude Code · Permisos (por confirmar)', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Docs · Tool use overview (por confirmar)', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview']
  ]
};
