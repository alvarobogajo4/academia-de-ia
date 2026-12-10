// Tema 2.2 (módulo 13, id 13-02) · Formatos de datos: texto, Markdown, CSV, JSON y YAML — FORMATO v10 (rehecho el 2026-12-11; plan docs/plan-estudios-v9.md y docs/guia-redaccion.md).
// Cuatro lecciones: qué es un formato y cómo se guarda el texto, Markdown y CSV, JSON y YAML, y elegir formato y pedir a Claude una salida fija (con hilo de agentes).
// Analogía única en todo el tema: el formulario frente a la carta (un formato son las casillas acordadas de un archivo).
// Casos: RR. HH. (exportación del sistema de RR. HH. que llega mal a Excel, motivos de baja), finanzas, educación y mercados, con datos ficticios.
// Fuentes verificadas el 2026-12-09:
// - RFC 8259 (JSON): un valor es objeto, lista (array), número, texto (string) o los literales true, false y null (en minúsculas); el
//   texto JSON que se intercambia entre sistemas debe ir en UTF-8 y sin marca BOM; los nombres de un objeto «deberían» ser únicos;
//   la gramática solo admite comas entre elementos (sin coma final); no define comentarios.
// - RFC 4180 (CSV): documento «informativo», no un estándar de Internet; un registro por línea, campos separados por comas, cabecera
//   opcional, los campos con comas, comillas o saltos de línea van entre comillas dobles y la comilla doble se escapa duplicándola;
//   tipo MIME text/csv; reconoce que programas como Excel no siempre lo siguen.
// - YAML 1.2.2 (yaml.org/spec): sangría solo con espacios (los tabuladores no se permiten), comentarios con #, pares «clave: valor»
//   y listas con «- ».
// - Claude Code Docs · Skills: SKILL.md empieza con un bloque YAML entre dos líneas «---» (la primera línea del archivo) con campos como
//   name y description, seguido de las instrucciones en Markdown.
// - CommonMark 0.31.2: títulos con # (1 a 6) y listas con -, + o *. Las tablas no están en el núcleo de CommonMark: son una extensión
//   de GitHub Flavored Markdown (GFM spec).
// - Microsoft Support · Importar o exportar archivos TXT o CSV: el separador de lista al guardar CSV sale de la configuración regional de
//   Windows (coma por defecto; con coma decimal, Excel usa punto y coma); abrir un .csv no pasa por el asistente y usa los formatos
//   predeterminados; para conservar ceros a la izquierda se importa con el asistente y la columna como texto.
// - Anthropic · Salidas estructuradas (platform.claude.com): output_config.format con type json_schema obliga a que la respuesta sea JSON
//   válido para el esquema; también «strict tool use»; esquema con additionalProperties: false en los objetos; sin esquemas recursivos,
//   sin oneOf (usar anyOf) y sin minimum/maximum/minLength/maxLength (los asistentes de los SDK los pasan a la descripción y validan
//   después en tu código). El primer uso de un esquema añade algo de latencia.
// Subagentes (Claude Code Docs · Subagents; formato confirmado por el archivo real del proyecto): archivo Markdown en .claude/agents/ con cabecera YAML
//   (name y description obligatorios; tools y model opcionales). Caso real: .claude/agents/redactor-tema.md de este proyecto.
// Vídeos (oEmbed verificado el 2026-12-11, docs/videos-recomendados.md): de la comunidad, marcados como no oficiales.
window.LECCIONES_V5['13-02'] = {
  "id": "13-02",
  "modulo": "13",
  "orden": 2,
  "formato": 10,
  "etiqueta": "2.2",
  "revisado": "2026-12-10T23:30:00Z",
  "titulo": "Formatos de datos: texto, Markdown, CSV, JSON y YAML",
  "subtitulo": "Cómo se guarda la información para que la lea una persona o una máquina: qué formato elegir, qué se rompe por el camino y cómo pedirle a Claude una salida con forma fija que puedas comprobar",
  "minutos": 55,
  "dominios": [
    "D1",
    "D4"
  ],
  "portada": {
    "podras": [
      "Decidir si un archivo lo va a leer una persona o una máquina y elegir el formato adecuado.",
      "Arreglar una tabla guardada como texto que llega mal a Excel: tildes rotas, una sola columna, ceros que desaparecen.",
      "Leer y escribir datos con nombre sencillos sin miedo, y detectar el fallo cuando no funcionan.",
      "Pedir a Claude una salida en un formato fijo, comprobarla y saber cuándo compensa algo más que el chat."
    ],
    "porque": "Casi todo el trabajo con datos es mover información de un sitio a otro: del sistema de RR. HH. a Excel, de Excel a un informe, de un informe a un flujo automático. Si no entiendes el formato, cada traspaso puede cambiar una cifra sin que nadie lo vea. Quien lo domina evita errores silenciosos y pide a Claude resultados que otro programa puede usar.",
    "requisitos": [
      "Saber qué es un navegador y un servidor (tema 2.1).",
      "Haber abierto alguna vez una exportación de datos en Excel."
    ],
    "proyecto": "Al terminar tendrás la ficha de un archivo de entrada y la descripción de las casillas de salida de un informe. Son la base del Copiloto de People Analytics: lo que entra desde el sistema de RR. HH. y lo que sale hacia un flujo."
  },
  "lecciones": [
    {
      "id": "l1",
      "titulo": "Qué es un formato y cómo se guarda el texto",
      "minutos": 12,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Un formulario y una carta",
          "texto": [
            "Una carta a un amigo se entiende, pero nadie puede rellenarla solo con mirarla. Un formulario tiene casillas fijas y cualquiera las encuentra. Un <strong>formato de datos</strong> (<em>data format</em>) es la forma acordada de escribir información en un archivo: qué va primero, qué separa un dato de otro y qué reglas hay.",
            "Todo se reduce a una pregunta: ¿lo va a leer una persona o una máquina? Una persona perdona una errata. Una máquina no perdona ni una coma."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Quién va a leer principalmente cada archivo?",
            "cajas": [
              "Una persona",
              "Una máquina"
            ],
            "items": [
              [
                "Una nota de resumen para pegar en un correo",
                0,
                "Se lee con los ojos: basta un texto con buena presentación."
              ],
              [
                "El resultado que debe recibir un flujo automático para decidir un aviso",
                1,
                "Lo lee un programa: necesita casillas fijas y reglas estrictas."
              ],
              [
                "Una tabla de notas que cargará una herramienta de análisis",
                1,
                "Lo lee un programa que espera filas y columnas con reglas fijas."
              ],
              [
                "Una guía de uso con títulos y listas para el equipo",
                0,
                "Es para personas: legible y con una estructura sencilla."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Los cinco formatos de este tema",
          "texto": [
            "Van de los más libres a los más estrictos. Los dos primeros se parecen a la carta y los dos últimos, al formulario. Sus nombres los verás uno a uno en las lecciones siguientes."
          ],
          "visual": {
            "tipo": "tarjetas",
            "numeros": false,
            "items": [
              [
                "Texto sin formato",
                "Solo letras. Para una persona o para pegar en Claude."
              ],
              [
                "Texto con marcas",
                "Marcas sencillas que dan estructura. Lo usa Claude en sus respuestas."
              ],
              [
                "Tabla guardada como texto",
                "Una fila por línea. La usan Excel y Power BI."
              ],
              [
                "Datos con nombre",
                "Dos formatos para flujos, programas y configuraciones."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Por dentro, todo es texto",
          "texto": [
            "Debajo de todos esos formatos hay lo mismo: un archivo de texto que el ordenador guarda como números, con una tabla de equivalencias. Esa tabla es la <strong>codificación</strong> (<em>encoding</em>).",
            "La habitual hoy es <strong>UTF-8</strong>, que sabe escribir tildes, la ñ, el euro y emojis. El estándar del formato de datos que usan los flujos exige UTF-8 cuando el texto viaja entre sistemas (RFC 8259)."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "De dónde sale «JosÃ©»",
          "nodos": [
            [
              "Archivo",
              "Escrito en UTF-8"
            ],
            [
              "Programa que lo abre",
              "Elige una tabla"
            ],
            [
              "Pantalla",
              "Lo que ves"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "El archivo guarda «José» como números con la tabla UTF-8",
              "El archivo está bien: cada carácter es un número de esa tabla."
            ],
            [
              1,
              1,
              "El programa cree que usa otra tabla",
              "Nadie le ha dicho que es UTF-8 y supone otra por su cuenta."
            ],
            [
              1,
              2,
              "Traduce los mismos números con la tabla equivocada: «JosÃ©»",
              "Dos números se leen como dos letras raras en lugar de una é."
            ],
            [
              2,
              0,
              "Solución: indicar que el origen es UTF-8 y volver a abrir",
              "No se toca el dato: se cambia cómo se lee."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "En un archivo de empleados ficticios, todos los nombres con tilde salen como «JosÃ©». ¿Qué haces?",
            "o": [
              [
                "Reabrirlo indicando que el origen es UTF-8, sin editar nada",
                true,
                "El dato está bien; se leía con la tabla equivocada. Se cambia la lectura."
              ],
              [
                "Corregir a mano cada nombre en el archivo",
                false,
                "Es lento, no es repetible y estás cambiando un dato que estaba bien."
              ],
              [
                "Pedir al sistema que vuelva a exportar sin tildes",
                false,
                "Perderías información válida por un problema de lectura."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Texto plano: simple y por eso útil",
          "texto": [
            "El <strong>texto plano</strong> (<em>plain text</em>) es un archivo con letras y nada más: sin negritas, sin colores, sin columnas. Se abre en cualquier sitio, también en un programa de hace veinte años.",
            "Sirve para lo que lee una persona: una nota, un acta, un fragmento que pegas a Claude. No sirve para que una máquina extraiga cifras con fiabilidad: no hay casillas."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Quieres pasar a un flujo automático la lista de departamentos con su número de bajas del mes. Un compañero propone escribirlo en un correo, como siempre.",
            "datos": [
              [
                "Contenido",
                "Cuatro departamentos con su número de bajas"
              ],
              [
                "Quién lo lee",
                "Un flujo automático, sin persona delante"
              ],
              [
                "Propuesta",
                "Párrafo de texto en un correo"
              ],
              [
                "Riesgo",
                "Que el flujo lea mal una cifra"
              ]
            ],
            "o": [
              [
                "Un formato estricto con casillas (lo veremos en las lecciones 2 y 3), no un párrafo",
                true,
                "Lo que lee una máquina necesita campos con nombre y reglas; un párrafo se interpreta."
              ],
              [
                "Un párrafo, pero muy bien redactado",
                false,
                "Una buena redacción ayuda a una persona, no a un programa."
              ],
              [
                "Un párrafo en negrita para que destaque",
                false,
                "La negrita es presentación para ojos humanos; no crea casillas."
              ]
            ],
            "experto": "Primero pregunto quién lo lee. Si es una máquina, elijo el formato más estricto que pueda leer."
          }
        }
      ]
    },
    {
      "id": "l2",
      "titulo": "Markdown y CSV",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Markdown: texto con marcas",
          "texto": [
            "<strong>Markdown</strong> es texto plano con marcas sencillas que indican la estructura. Un <code>#</code> al principio de una línea hace un título, un guion hace una lista y los asteriscos dobles ponen negrita. Se escribe en cualquier editor y un programa lo muestra con buen aspecto.",
            "Claude responde en Markdown: por eso ves títulos y listas en el chat. La norma que define sus reglas básicas es CommonMark. Las tablas no son de ese núcleo, sino de una extensión de GitHub, y por eso se ven distinto según dónde las abras."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Un texto en Markdown por dentro",
          "intro": "Texto inventado. Al unir los cuatro fragmentos sale el documento completo.",
          "partes": [
            [
              "# Bajas de noviembre",
              "Título",
              "Un # al principio de la línea crea un título de primer nivel."
            ],
            [
              "\n\n- Finanzas: 2 bajas",
              "Elemento de lista",
              "Una línea vacía separa bloques; un guion y un espacio crean un punto de lista."
            ],
            [
              "\n- Operaciones: **9** bajas",
              "Negrita",
              "Dos asteriscos antes y después resaltan una palabra o un número."
            ],
            [
              "\n- Formación: sin dato",
              "Otro punto de lista",
              "Cada línea con guion es un punto más de la misma lista."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Quieres que Claude escriba un título y una lista de tres puntos en un documento Markdown. ¿Qué marcas usas?",
            "o": [
              [
                "Un asterisco en cada línea y el título en mayúsculas",
                false,
                "Los asteriscos simples sirven para énfasis, y las mayúsculas no marcan un título."
              ],
              [
                "Un # delante del título y un guion delante de cada punto",
                true,
                "Es lo que define CommonMark: # para un título y guion para un punto de lista."
              ],
              [
                "Llaves y comillas alrededor de cada línea",
                false,
                "Eso es otro formato, de datos con nombre, que se verá más adelante."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "CSV: una tabla guardada como texto",
          "texto": [
            "Un <strong>CSV</strong> (<em>comma-separated values</em>, valores separados por comas) es una tabla escrita en texto: una fila por línea. Dentro de cada línea, un <strong>separador</strong> (<em>delimiter</em>) marca dónde acaba un dato y empieza el siguiente. La primera línea suele ser la cabecera: los nombres de las columnas.",
            "Es el formato de las exportaciones: Excel, Power BI y casi cualquier sistema de RR. HH. lo entienden. Pero guarda solo texto: no dice si una columna es un número, una fecha o un código."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Una línea de CSV por dentro",
          "intro": "Archivo ficticio con coma como separador y punto decimal. Al unir los fragmentos sale el CSV completo.",
          "partes": [
            [
              "codigo_empleado,nombre,fecha_alta,salario_bruto",
              "Cabecera",
              "Los nombres de las columnas; sirven para que cada dato tenga etiqueta."
            ],
            [
              "\n007421",
              "Código",
              "Los ceros iniciales forman parte del código: es texto, no un número."
            ],
            [
              ",\"Pérez, José\"",
              "Texto con coma",
              "Lleva comillas dobles porque contiene una coma que, sin ellas, parecería un separador (RFC 4180)."
            ],
            [
              ",2024-03-15",
              "Fecha",
              "Año-mes-día: así no se confunde el 3 de abril con el 4 de marzo."
            ],
            [
              ",1234.50",
              "Número",
              "Con punto como decimal, que es lo habitual en los archivos para máquinas."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Al cargar este CSV ficticio, una fila sale con una columna de más. ¿Qué línea lo provoca?",
            "lineas": [
              "codigo,departamento,motivo",
              "000318,Formación,Mejor oferta",
              "000412,Operaciones,Cambio de ciudad, por familia",
              "000590,Finanzas,Fin de contrato"
            ],
            "fallo": 2,
            "porque": "El motivo lleva una coma y no va entre comillas: el lector la toma como un separador y ve cuatro campos en lugar de tres.",
            "arreglo": "000412,Operaciones,\"Cambio de ciudad, por familia\""
          }
        },
        {
          "tipo": "idea",
          "titulo": "Por qué Excel en español lo ve mal",
          "texto": [
            "Excel toma el separador de la configuración regional del ordenador (Microsoft Support). En español la coma ya es el decimal (1.234,50), así que el separador de lista suele ser el <strong>punto y coma</strong>. Si el archivo trae comas, Excel ve una sola columna.",
            "Hay otros dos fallos típicos. Un doble clic no pasa por el asistente de importación y Excel supone los tipos: un código 007421 se convierte en el número 7421. Y una fecha como 03/04/2024 es ambigua: puede ser el 3 de abril o el 4 de marzo."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué problema explica cada síntoma?",
            "cajas": [
              "Separador",
              "Codificación",
              "Tipo de columna"
            ],
            "items": [
              [
                "Todo el contenido aparece en una sola columna de Excel",
                0,
                "Excel espera punto y coma y el archivo trae comas, o al revés."
              ],
              [
                "«Operaciones» sale bien, pero «Formación» sale como «FormaciÃ³n»",
                1,
                "Se lee con otra tabla de caracteres distinta de UTF-8."
              ],
              [
                "El código 000318 aparece como 318",
                2,
                "Excel lo tomó por un número: la columna debe importarse como texto."
              ],
              [
                "Una fecha 05/06/2024 se interpreta como 6 de mayo",
                2,
                "Es un problema de tipo y formato de la columna; por eso se usa AAAA-MM-DD."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Convertir una exportación CSV en una tabla limpia, explicando cada decisión",
          "donde": "chat",
          "situacion": "Tienes una exportación ficticia del sistema de RR. HH. que llega con tres defectos y quieres una tabla limpia que puedas importar, con cada decisión explicada. Pegas solo una muestra de datos inventados, nunca la exportación real.",
          "piezas": [
            [
              "Eres analista de People Analytics. Te paso una muestra ficticia de una exportación del sistema de RR. HH. y quiero una tabla limpia para cargarla en Power BI. Explica cada decisión que tomes.",
              "Fija el papel y el destino, y exige que cada decisión quede explicada.",
              "Recibes una tabla «arreglada» sin saber qué cambió ni por qué."
            ],
            [
              "MUESTRA (separador punto y coma, decimal con coma):\ncodigo_empleado;departamento;fecha_alta;horas_semana;coste_hora\n007421;Finanzas;03/04/2024;37,5;18,40\n007422;Operaciones;2024-05-12;40;17,9\n000318;Formación;15/11/2023;;16,25",
              "Es lo que Claude necesita ver: los defectos reales. Los datos son inventados y no hay nombres.",
              "Claude supone el separador y los tipos, y acierta o no por casualidad."
            ],
            [
              "TAREA: devuélveme la tabla en CSV con coma como separador y punto decimal; los códigos como texto con sus seis caracteres; las fechas en AAAA-MM-DD. Si una fecha es ambigua (03/04/2024), no adivines: déjala marcada y dime qué necesitas saber.",
              "Define el formato de salida y prohíbe adivinar donde hay ambigüedad.",
              "Claude elige un orden de día y mes al azar y una cifra queda mal sin avisar."
            ],
            [
              "LÍMITES: lo que falte (horas_semana de la tercera fila) déjalo vacío y avísame; no lo estimes. No cambies ninguna cifra que no tenga un defecto de formato.",
              "Distingue arreglar el formato de inventar un dato.",
              "Un hueco aparece rellenado con una media que parece un dato real."
            ],
            [
              "FORMATO: primero la tabla en un bloque de código; después una tabla de decisiones con tres columnas: qué cambié, por qué y qué debo confirmar yo.",
              "Convierte la explicación en algo que puedes revisar línea a línea.",
              "La explicación es un párrafo largo y no sabes qué comprobar."
            ]
          ],
          "descartado": [
            [
              "«Arréglame este CSV»",
              "No dice el destino, el formato de salida ni qué hacer ante una ambigüedad: Claude decide por ti."
            ],
            [
              "Pegar la exportación real completa",
              "Puede contener datos de personas que no hacen falta para ver el defecto; una muestra ficticia basta."
            ]
          ],
          "verifica": [
            "El número de filas de la tabla coincide con el de la muestra.",
            "Los códigos conservan sus ceros y la fecha ambigua está marcada, no resuelta.",
            "La celda vacía sigue vacía.",
            "Cada decisión explicada corresponde a un cambio real que puedes ver en la tabla."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Cada mes llega la misma exportación ficticia y un compañero la abre con doble clic y corrige a mano los códigos y las fechas. Dice que tarda diez minutos.",
            "datos": [
              [
                "Frecuencia",
                "Mensual"
              ],
              [
                "Archivo",
                "CSV con códigos con ceros y fechas"
              ],
              [
                "Método actual",
                "Doble clic y correcciones a mano"
              ],
              [
                "Riesgo",
                "Un cero o una fecha mal pasan al informe"
              ]
            ],
            "o": [
              [
                "Importarlo siempre con los mismos ajustes (separador, UTF-8, columnas de código como texto) y anotarlos en una ficha del archivo",
                true,
                "Es repetible, evita los fallos de la lectura y otra persona puede hacerlo igual."
              ],
              [
                "Seguir igual: diez minutos no es mucho",
                false,
                "El tiempo no es el problema: cada corrección a mano puede colar un error que nadie ve."
              ],
              [
                "Pedir que la exportación venga en Markdown",
                false,
                "Markdown no es un formato de tabla de datos para cargar en una herramienta de análisis."
              ]
            ],
            "experto": "Lo que se repite cada mes se documenta una vez: separador, codificación y tipos de cada columna."
          }
        }
      ]
    },
    {
      "id": "l3",
      "titulo": "JSON y YAML",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "JSON: datos con nombre",
          "texto": [
            "<strong>JSON</strong> (<em>JavaScript Object Notation</em>) escribe cada dato con su nombre, como un formulario con las casillas etiquetadas. Un <strong>objeto</strong> va entre llaves y contiene pares «nombre»: valor. Una lista (<em>array</em>) va entre corchetes y puede contener objetos.",
            "Lo prefieren las máquinas porque cada dato se encuentra por su nombre, no por su posición en una línea. Por eso es el formato habitual para que un programa entregue resultados a otro."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Un JSON por dentro",
          "intro": "Informe ficticio de bajas. Al unir los fragmentos sale el JSON completo.",
          "partes": [
            [
              "{\n  ",
              "Abre el objeto",
              "La llave de apertura: lo que sigue son pares nombre y valor."
            ],
            [
              "\"periodo\": \"2026-11\",",
              "Par nombre y valor",
              "El nombre va entre comillas dobles; el valor es texto y también lleva comillas."
            ],
            [
              "\n  \"departamentos\": [",
              "Abre una lista",
              "El corchete abre una lista: aquí vendrá un objeto por departamento."
            ],
            [
              "\n    {\"nombre\": \"Finanzas\", ",
              "Objeto dentro de la lista",
              "Cada departamento es un objeto con sus propios pares."
            ],
            [
              "\"bajas\": 2, ",
              "Número",
              "Los números van sin comillas y con punto decimal si lo tienen."
            ],
            [
              "\"nota\": null}",
              "Valor vacío",
              "null significa «no hay dato». Después del último elemento no va coma."
            ],
            [
              "\n  ]\n}",
              "Cierra lista y objeto",
              "Cada apertura tiene su cierre; si falta uno, el programa rechaza todo el archivo."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "El flujo rechaza este JSON ficticio. ¿Qué línea lo rompe?",
            "lineas": [
              "{",
              "  \"departamento\": \"Finanzas\",",
              "  \"rotacion\": 0,12,",
              "  \"baja\": null",
              "}"
            ],
            "fallo": 2,
            "porque": "El decimal en JSON lleva punto, no coma: 0,12 se lee como dos valores y rompe la estructura.",
            "arreglo": "\"rotacion\": 0.12,"
          }
        },
        {
          "tipo": "video",
          "youtube": "YYfediyCwAU",
          "titulo": "JSON en 10 minutos",
          "canal": "Uri Marti",
          "idioma": "es",
          "oficial": false,
          "porque": "cómo se leen las llaves, los corchetes y los pares «nombre: valor». Después, vuelve a mirar el JSON de esta lección."
        },
        {
          "tipo": "idea",
          "titulo": "Tipos: qué va entre comillas y qué no",
          "texto": [
            "JSON distingue tipos. El texto va entre comillas dobles, el número no, y <code>true</code> y <code>false</code> se escriben en minúsculas. <code>null</code> significa que el dato falta y es distinto de un cero: un cero es una cifra, null es un hueco.",
            "Un código con ceros a la izquierda es texto: se escribe <code>\"007421\"</code>. Como número, los ceros desaparecen. Y el RFC 8259 no admite comentarios ni coma tras el último elemento."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué tipo de valor es cada uno en un JSON?",
            "cajas": [
              "Texto",
              "Número",
              "Falta el dato (null)"
            ],
            "items": [
              [
                "\"007421\"",
                0,
                "Entre comillas: es texto, y así conserva los ceros."
              ],
              [
                "1234.5",
                1,
                "Sin comillas y con punto: es un número."
              ],
              [
                "null",
                2,
                "Significa que el dato no existe; no es ni cero ni texto vacío."
              ],
              [
                "\"Finanzas\"",
                0,
                "Entre comillas dobles: texto."
              ],
              [
                "9",
                1,
                "Sin comillas: número entero."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "YAML: lo mismo con menos símbolos",
          "texto": [
            "<strong>YAML</strong> escribe datos con nombre sin llaves ni comillas obligatorias. La estructura la marca la <strong>sangría</strong> (<em>indentation</em>): los espacios al principio de la línea indican qué cuelga de qué. Una lista usa un guion al principio y los comentarios empiezan por <code>#</code>.",
            "La especificación 1.2.2 dice que la sangría se hace solo con espacios, nunca con tabuladores. Es el formato donde más fácil es equivocarse sin verlo: un espacio de más cambia el significado."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "La cabecera YAML de un archivo de instrucciones",
          "intro": "Ejemplo ficticio con la misma forma que el SKILL.md de una skill: YAML entre dos líneas de tres guiones y, debajo, instrucciones en Markdown. Al unir los fragmentos sale el archivo.",
          "partes": [
            [
              "---\n",
              "Abre la cabecera",
              "Tres guiones en la primera línea del archivo abren el bloque YAML."
            ],
            [
              "name: revisor-csv\n",
              "Nombre",
              "Par nombre y valor: cómo se llama este archivo de instrucciones."
            ],
            [
              "description: Revisa un CSV ficticio y lista los errores que encuentra\n",
              "Descripción",
              "Dice cuándo se usa; el programa lee esta línea para decidir si le sirve."
            ],
            [
              "---\n",
              "Cierra la cabecera",
              "Otra línea de tres guiones. A partir de aquí ya no es YAML."
            ],
            [
              "# Instrucciones\nRevisa el archivo y apunta cada error con su línea.",
              "Cuerpo en Markdown",
              "Lo que sigue es texto Markdown: un título y una frase de instrucciones."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Esta lista YAML ficticia da error al leerse. ¿Qué línea lo provoca?",
            "lineas": [
              "departamentos:",
              "  - nombre: Finanzas",
              "    bajas: 2",
              "   - nombre: Operaciones",
              "    bajas: 9"
            ],
            "fallo": 3,
            "porque": "La segunda entrada de la lista tiene tres espacios de sangría y la primera tenía dos: en YAML la sangría desigual rompe la estructura.",
            "arreglo": "  - nombre: Operaciones"
          }
        },
        {
          "tipo": "profesional",
          "titulo": "Así lo hacen los profesionales: una cabecera YAML y un cuerpo en Markdown",
          "texto": [
            "La documentación de Claude Code describe cada skill como un archivo SKILL.md: una cabecera YAML entre dos líneas de tres guiones, con campos como el nombre y la descripción, y debajo las instrucciones en Markdown. Dos formatos en un solo archivo, cada uno para lo suyo.",
            "La cabecera es para el programa, que la lee para saber qué es y cuándo usarla. El cuerpo es para quien lo escribe y para Claude, que lo lee como instrucciones. Es una división habitual: lo que lee la máquina, estricto; lo que lee una persona, libre."
          ],
          "fuente": {
            "nombre": "Claude Code Docs · Skills",
            "url": "https://code.claude.com/docs/en/skills",
            "oficial": true
          },
          "aprende": [
            "Un mismo archivo puede mezclar un bloque estricto (YAML) y un bloque libre (Markdown).",
            "La cabecera YAML está entre dos líneas de tres guiones y va al principio del archivo.",
            "Si la sangría de la cabecera está mal, el programa puede no leerla."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Un equipo quiere un archivo de ajustes que editan a mano varias personas (por ejemplo, el umbral mínimo de un informe) y que lee un programa. ¿Qué formato encaja mejor?",
            "o": [
              [
                "Markdown con una tabla bonita",
                false,
                "Está pensado para que lo lea una persona: un programa no lo trocea de forma fiable."
              ],
              [
                "Texto plano en un párrafo",
                false,
                "Un programa no puede encontrar un ajuste por su nombre dentro de un párrafo."
              ],
              [
                "YAML, con comentarios que explican cada ajuste",
                true,
                "Es legible y editable por personas, admite comentarios con # y un programa lo lee por nombres."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "l4",
      "titulo": "Elegir formato y pedir a Claude una salida fija",
      "minutos": 15,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Se elige por el destino",
          "texto": [
            "La regla es elegir por quién lo va a leer, no por costumbre. Y cuando dudes entre dos, piensa en quién se queja si falla: si es una máquina, elige el más estricto."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Destino",
              "Formato",
              "Ojo con"
            ],
            "filas": [
              [
                "Una persona que lee",
                "Texto o Markdown",
                "Una máquina no lo lee bien"
              ],
              [
                "Excel o Power BI",
                "CSV",
                "Separador, UTF-8 y tipos"
              ],
              [
                "Un flujo o un programa",
                "JSON",
                "Punto decimal; sin coma final; null"
              ],
              [
                "Ajustes que edita una persona",
                "YAML",
                "Sangría solo con espacios"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Mercados · Un script de Python debe leer cada noche un extracto de operaciones inventadas: fecha, instrumento, importe y un comentario que a veces falta.",
            "datos": [
              [
                "Destino",
                "Script que lo procesa solo"
              ],
              [
                "Contenido",
                "Operaciones con campos fijos"
              ],
              [
                "Cambios",
                "A veces falta el comentario"
              ],
              [
                "Riesgo",
                "Un error silencioso mueve cifras de un informe"
              ]
            ],
            "o": [
              [
                "Un informe en Markdown con una tabla bonita",
                false,
                "Pensado para personas: un script no lo trocea de forma fiable."
              ],
              [
                "Un texto libre con las operaciones en frases",
                false,
                "Imposible de comprobar con reglas y propenso a malas interpretaciones."
              ],
              [
                "Un JSON con campos acordados y null en el comentario que falta",
                true,
                "Campos con nombre y tipo, y un hueco explícito para lo que no hay."
              ]
            ],
            "experto": "Lo que lee una máquina va en un formato estricto, con los campos acordados y null para lo que falta."
          }
        },
        {
          "tipo": "idea",
          "titulo": "Un esquema: las casillas del formulario, por escrito",
          "texto": [
            "Para pedir a Claude una salida que otro programa pueda leer, primero se acuerdan las casillas por escrito: qué campos hay, de qué tipo y cuáles son obligatorios. Esa descripción es el <strong>esquema</strong> (<em>schema</em>).",
            "El esquema debe decir también qué se escribe cuando falta un dato: <code>null</code>, nunca un valor inventado ni un cero. Y en el prompt se pide solo el JSON, sin texto alrededor, porque una frase antes del JSON ya lo estropea."
          ]
        },
        {
          "tipo": "prompt",
          "titulo": "Pedir un JSON con esquema fijo para extraer datos de texto libre",
          "donde": "chat",
          "situacion": "Tienes motivos de baja escritos en texto libre (inventados aquí) y necesitas una salida que un flujo pueda leer. Claude sabe extraer, pero no sabe tu esquema: tienes que dárselo y exigir null para lo que el texto no diga.",
          "piezas": [
            [
              "Eres analista de People Analytics. Extrae datos de unos motivos de baja escritos en texto libre. El resultado lo lee un programa, no una persona.",
              "Fija el papel y avisa de que el destino es una máquina.",
              "Recibes una explicación en prosa que ningún programa puede leer."
            ],
            [
              "TEXTOS (ficticios, sin nombres):\n1. «Me mudo a otra ciudad por trabajo de mi pareja y aquí no puedo teletrabajar.»\n2. «Mejor oferta salarial en otra empresa.»\n3. «Prefiero no decir el motivo.»",
              "Son los datos de entrada, sin datos personales y con un caso que no dice nada.",
              "Sin el caso vacío, Claude no se ve obligado a decidir qué hacer cuando no hay motivo."
            ],
            [
              "ESQUEMA «baja_v1»: una lista de objetos, uno por texto, con estos campos obligatorios: \"id_texto\" (número entero), \"categoria\" (uno de: \"salario\", \"conciliacion\", \"cambio_ciudad\", \"desarrollo\", \"otro\", o null), \"resumen\" (texto de hasta 12 palabras, o null).",
              "Las casillas cerradas hacen que dos ejecuciones distintas produzcan categorías comparables.",
              "Cada vez inventa categorías nuevas y no se pueden contar."
            ],
            [
              "FORMATO: responde SOLO con el JSON: sin texto antes ni después, sin comentarios y sin bloque de código. No añadas campos que no estén en el esquema.",
              "Un JSON con una frase delante deja de ser un JSON válido.",
              "Tu flujo falla al intentar leer «Aquí tienes el resultado:»."
            ],
            [
              "LÍMITES: si el texto no dice el motivo, pon null en \"categoria\" y en \"resumen\"; no deduzcas ni adivines. Si dudas entre dos categorías, usa \"otro\".",
              "Distingue lo que el texto afirma de lo que Claude supone.",
              "Una baja sin motivo acaba clasificada con una categoría que parece verdad."
            ]
          ],
          "descartado": [
            [
              "«Dame los motivos en JSON»",
              "No dice qué campos ni qué categorías ni qué hacer con lo que falta: cada ejecución devuelve algo distinto."
            ],
            [
              "Pedir un JSON y confiar en que sea válido sin comprobarlo",
              "Una coma de más lo rompe y un esquema solo asegura la forma, no que la categoría sea la correcta."
            ]
          ],
          "verifica": [
            "La respuesta empieza por [ y acaba por ]: no hay texto alrededor.",
            "Se carga con json.loads de Python o con un validador, sin errores.",
            "El texto 3 tiene null en categoria y en resumen.",
            "Compruebas a mano las tres categorías contra el texto original."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Claude devuelve este JSON (ficticio) para los tres textos de antes. ¿Qué línea incumple la regla de lo que falta?",
            "lineas": [
              "[",
              "  {\"id_texto\": 1, \"categoria\": \"cambio_ciudad\", \"resumen\": \"Se muda por trabajo de la pareja\"},",
              "  {\"id_texto\": 2, \"categoria\": \"salario\", \"resumen\": \"Mejor oferta salarial\"},",
              "  {\"id_texto\": 3, \"categoria\": \"otro\", \"resumen\": \"Sin motivo\"}",
              "]"
            ],
            "fallo": 3,
            "porque": "El texto 3 no dice el motivo, así que debía llevar null; «otro» y «Sin motivo» inventan una categoría y un resumen.",
            "arreglo": "{\"id_texto\": 3, \"categoria\": null, \"resumen\": null}"
          }
        },
        {
          "tipo": "idea",
          "titulo": "Validar: la forma y el contenido",
          "texto": [
            "Que un JSON sea válido no significa que sea correcto. <strong>Validar</strong> (<em>validate</em>) la forma es comprobar que cumple el esquema: campos, tipos y obligatorios. Se hace con código y sin mirar. La API de Claude también ofrece <strong>salidas estructuradas</strong> (<em>structured outputs</em>) que obligan a seguir un esquema JSON, con límites que figuran en su documentación.",
            "El contenido es otra cosa: que la categoría sea la adecuada. Eso se comprueba contrastando una muestra con el texto original. Dos controles distintos, el primero automático y el segundo de una persona."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "¿Y con un agente?",
          "texto": [
            "Un <strong>agente</strong> (<em>agent</em>) es un Claude que trabaja sobre los archivos de una carpeta: lee, escribe un programa, lo ejecuta y comprueba el resultado. Claude Code es esa versión. Un <strong>subagente</strong> es un ayudante con su propio archivo de instrucciones, que es un Markdown con cabecera YAML.",
            "Compensa cuando el trabajo se repite o hay muchos archivos. Cuesta más: consume más <strong>tokens</strong> (los trozos de texto que Claude lee y escribe, y por los que se paga), llena su memoria de trabajo y exige que revises lo que ha hecho."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Situación",
              "Basta el chat",
              "Mejor un agente"
            ],
            "filas": [
              [
                "3 CSV pequeños, una sola vez",
                "Sí: pegas una muestra",
                "No compensa"
              ],
              [
                "40 CSV cada mes",
                "No: es manual y se repite",
                "Sí: un programa y un informe"
              ],
              [
                "Datos que no deben salir de tu equipo",
                "Solo con muestra ficticia",
                "Sí, si corre en tu carpeta"
              ],
              [
                "Un formato nuevo cada vez",
                "Sí: decides tú",
                "Solo tras fijar el esquema"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Cada mes llegan unos cuarenta CSV de exportaciones (ficticias) de distintas áreas, y hay que convertirlos a JSON con un esquema acordado y avisar de los que fallan.",
            "datos": [
              [
                "Volumen",
                "Unos 40 archivos al mes"
              ],
              [
                "Tarea",
                "Validar, convertir y avisar de errores"
              ],
              [
                "Datos",
                "Códigos de empleado y departamento; sin nombres"
              ],
              [
                "Riesgo",
                "Que un archivo roto pase sin que nadie lo vea"
              ]
            ],
            "o": [
              [
                "Pegar los 40 archivos en el chat, uno a uno, y copiar los resultados",
                false,
                "Es lento, no es repetible y cada copia manual puede colar un error."
              ],
              [
                "Pedir a un agente un programa que lo haga, lo pruebe con errores a propósito y entregue un informe de fallos",
                true,
                "Es repetible, comprobable y deja un registro; el esfuerzo se amortiza cada mes."
              ],
              [
                "Pedir a Claude que «lo arregle todo» sin esquema y fiarse del resultado",
                false,
                "Sin esquema no hay forma de comprobar nada, y un agente sin límites puede tocar lo que no debe."
              ]
            ],
            "experto": "Un trabajo recurrente y con volumen pide un programa comprobable y un informe de errores. El chat sirve para diseñar y probar el esquema."
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Un agente que valida y convierte varios CSV a JSON con informe de errores",
          "donde": "agente",
          "situacion": "Pides a Claude Code, que trabaja sobre los archivos de una carpeta, un programa que recorra varios CSV ficticios, los valide y los convierta a JSON. Una carpeta con datos de prueba sin datos personales identificables: ni nombre, ni documento de identidad, ni salario individual.",
          "piezas": [
            [
              "Eres un desarrollador de datos cuidadoso. Escribe un programa en Python que valide y convierta a JSON todos los CSV de la carpeta datos/entrada/. Antes de escribir código, enséñame el plan en cinco líneas y espera mi visto bueno.",
              "Fija el encargo y obliga a un plan antes de tocar archivos.",
              "El agente empieza a construir con supuestos propios y hay que deshacer lo que salga mal."
            ],
            [
              "ENTRADA: CSV en UTF-8 con punto y coma como separador. Columnas esperadas: codigo_empleado (texto de 6 caracteres, con ceros), departamento (texto), fecha_alta (AAAA-MM-DD), horas_semana (número con coma decimal o vacío).",
              "Es el contrato del archivo: lo que el programa puede comprobar línea a línea.",
              "El programa infiere los tipos y convierte el código 007421 en el número 7421."
            ],
            [
              "SALIDA: un JSON por CSV en datos/salida/, con una lista de objetos y null en lo que falte (nunca 0). Cada error va a datos/informe-errores.md con archivo, línea, columna y motivo. No modifiques ni borres los CSV originales.",
              "Define qué se genera, dónde y cómo se tratan los huecos, y protege los originales.",
              "Se sobrescriben los archivos de entrada o los errores se pierden en la consola."
            ],
            [
              "PRIVACIDAD: si algún CSV trae columnas con nombre, documento de identidad o salario individual, detente y avísame; no los copies al JSON ni al informe.",
              "Evita que datos personales viajen a la salida por un descuido.",
              "El JSON arrastra una columna con datos que nadie había decidido compartir."
            ],
            [
              "VERIFICACIÓN: crea tres CSV de prueba con errores a propósito (un código sin ceros, una fecha con barras, una columna que falta) y ejecuta el programa. Muéstrame el informe y confirma que ninguno de los tres pasó sin avisar. No instales nada ni salgas de esta carpeta.",
              "Convierte «creo que funciona» en una prueba que puedes repetir.",
              "Recibes un «ya está» y descubres los fallos con datos reales."
            ]
          ],
          "descartado": [
            [
              "«Convierte mis CSV a JSON»",
              "No dice el esquema, los errores ni los límites; el agente decide los tipos y la privacidad por ti."
            ],
            [
              "Dejar que instale librerías y lea otras carpetas",
              "Amplía lo que el agente puede tocar sin que lo hayas decidido; para este trabajo basta Python estándar."
            ]
          ],
          "verifica": [
            "El plan de cinco líneas coincide con lo que pediste antes de que escriba código.",
            "Los tres errores de prueba aparecen en el informe con archivo, línea y motivo.",
            "Los CSV originales siguen idénticos y los JSON tienen null donde faltaba un dato.",
            "Ningún JSON ni informe contiene columnas personales."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero escribe este encargo para un agente. Tiene tres fallos de método o de privacidad. Encuéntralos.",
            "lineas": [
              "Convierte todos los CSV de la carpeta a JSON y guárdalos en la misma carpeta, con el mismo nombre.",
              "Las columnas son nombre, documento de identidad, departamento y salario; inclúyelas todas.",
              "Si una fecha no se entiende, pon la de hoy para que no falle.",
              "Antes de empezar, enséñame el plan y espera mi visto bueno.",
              "Cuando termines, ejecuta una prueba con tres archivos de errores y enséñame el informe."
            ],
            "fallos": [
              [
                0,
                "Guardar en la misma carpeta con el mismo nombre puede sobrescribir los originales y no se podría volver atrás.",
                "Guardar en una carpeta de salida distinta y no tocar los originales."
              ],
              [
                1,
                "Copiar nombre, documento y salario al JSON difunde datos personales sin necesidad.",
                "Pedir solo las columnas necesarias y parar si aparecen datos personales."
              ],
              [
                2,
                "Inventar una fecha para evitar un error esconde un fallo detrás de un dato falso.",
                "Poner null y anotar el error en el informe para que lo revise una persona."
              ]
            ]
          }
        }
      ]
    }
  ],
  "test": [
    {
      "tipo": "ordenar",
      "p": "RR. HH. · Te llega un CSV ficticio que Excel muestra mal. Ordena cómo lo importas bien.",
      "pasos": [
        [
          "Abres Excel y eliges Datos → Desde texto o CSV, sin doble clic",
          "El asistente te deja elegir cómo leerlo."
        ],
        [
          "Indicas que el origen del archivo es UTF-8",
          "Así las tildes se leen con la tabla correcta."
        ],
        [
          "Eliges el separador que trae el archivo",
          "Coma o punto y coma: el que use ese archivo."
        ],
        [
          "Marcas la columna del código como texto",
          "Así los ceros iniciales se conservan."
        ],
        [
          "Cargas y comparas el número de filas con el del archivo",
          "Compruebas que no se ha perdido ninguna."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "Elige el formato adecuado para cada destino.",
      "cajas": [
        "Markdown",
        "CSV",
        "JSON",
        "YAML"
      ],
      "items": [
        [
          "Un resumen con títulos y listas para el equipo",
          0,
          "Lo lee una persona: Markdown da buena presentación."
        ],
        [
          "Una tabla de bajas que se abre en Power BI",
          1,
          "Filas y columnas para una herramienta de análisis."
        ],
        [
          "El resultado que lee un flujo automático",
          2,
          "Campos con nombre y tipo, estricto."
        ],
        [
          "Un archivo de ajustes que editan varias personas a mano",
          3,
          "Legible, con comentarios y editable."
        ],
        [
          "Una guía de uso con negritas y enlaces",
          0,
          "Presentación para personas: Markdown."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un CSV ficticio muestra «MarÃ­a» en lugar de «María». ¿Qué es lo más probable?",
      "o": [
        [
          "Se está leyendo con una tabla de caracteres distinta de la UTF-8 en que se escribió",
          true,
          "Es el síntoma típico de una codificación mal elegida al abrir."
        ],
        [
          "El sistema de RR. HH. guardó mal el nombre y hay que reescribirlo",
          false,
          "El dato suele estar bien: lo que falla es cómo se lee."
        ],
        [
          "El separador es punto y coma en lugar de coma",
          false,
          "El separador cambia las columnas, no los caracteres con tilde."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "En un JSON, ¿cómo escribes el código de departamento 007 para no perder los ceros?",
      "o": [
        [
          "007 sin comillas",
          false,
          "En JSON un número con ceros a la izquierda no es válido ni conserva los ceros."
        ],
        [
          "7, y los ceros se añaden después",
          false,
          "El valor ya cambió: dejará de coincidir con el código real."
        ],
        [
          "\"007\" entre comillas, como texto",
          true,
          "Los códigos con ceros son texto: así se conservan."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "Este JSON ficticio lo rechaza el flujo. ¿Qué línea lo rompe?",
      "lineas": [
        "{",
        "  'periodo': '2026-11',",
        "  \"bajas\": 9",
        "}"
      ],
      "fallo": 1,
      "porque": "JSON exige comillas dobles; las comillas simples no son válidas (RFC 8259).",
      "arreglo": "\"periodo\": \"2026-11\","
    },
    {
      "tipo": "escenario",
      "p": "Educación · Un colegio ficticio exporta las notas en CSV y, al abrirlo con doble clic en un Excel en español, todo sale en una sola columna.",
      "datos": [
        [
          "Síntoma",
          "Todo el contenido en la columna A"
        ],
        [
          "Archivo",
          "Separador coma, decimales con punto, UTF-8"
        ],
        [
          "Excel",
          "Configuración regional española"
        ],
        [
          "Duda",
          "¿Está roto el archivo?"
        ]
      ],
      "o": [
        [
          "Rehacer el archivo a mano en una hoja nueva",
          false,
          "Pierdes tiempo y no sabes qué causó el problema."
        ],
        [
          "No: Excel espera punto y coma; se importa indicando la coma como delimitador",
          true,
          "El archivo está bien; falta decirle a Excel cómo leerlo."
        ],
        [
          "Pedir que lo envíen en Markdown",
          false,
          "Markdown no es un formato de tablas para analizar."
        ]
      ],
      "experto": "Un CSV que llega mal casi nunca está roto: se lee mal. Se importa indicando separador, codificación y tipos."
    },
    {
      "tipo": "elegir",
      "p": "Un esquema dice que \"bajas\" es un número o null. Un departamento no tiene dato de bajas. ¿Qué escribe Claude?",
      "o": [
        [
          "\"bajas\": 0",
          false,
          "Un cero es una cifra: diría que hubo cero bajas y no es lo mismo que no saberlo."
        ],
        [
          "\"bajas\": null",
          true,
          "null marca que el dato falta, tal como pide el esquema."
        ],
        [
          "\"bajas\": \"sin dato\"",
          false,
          "Es texto en un campo que debe ser número o null: incumple el esquema."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "¿Qué tipo de valor de JSON es cada uno?",
      "cajas": [
        "Texto",
        "Número",
        "Booleano o null"
      ],
      "items": [
        [
          "\"2026-11\"",
          0,
          "Entre comillas: texto, aunque parezca una fecha."
        ],
        [
          "37.5",
          1,
          "Sin comillas y con punto decimal."
        ],
        [
          "false",
          2,
          "Booleano en minúsculas."
        ],
        [
          "null",
          2,
          "Dato que falta."
        ],
        [
          "\"007421\"",
          0,
          "Texto: conserva los ceros."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "Esta cabecera YAML ficticia no se lee bien. ¿Qué línea lo provoca?",
      "lineas": [
        "---",
        "name: revisor-csv",
        "description Revisa un CSV ficticio",
        "---"
      ],
      "fallo": 2,
      "porque": "Falta el signo de dos puntos tras «description»: sin él, YAML no ve un par nombre y valor.",
      "arreglo": "description: Revisa un CSV ficticio"
    },
    {
      "tipo": "escenario",
      "p": "Finanzas · Tienes tres CSV pequeños, ficticios, de gastos y quieres convertirlos a JSON una sola vez para una prueba.",
      "datos": [
        [
          "Volumen",
          "Tres archivos de unas 20 líneas"
        ],
        [
          "Frecuencia",
          "Una sola vez"
        ],
        [
          "Datos",
          "Inventados"
        ],
        [
          "Objetivo",
          "Probar un esquema"
        ]
      ],
      "o": [
        [
          "El chat: pegas una muestra, decides el esquema y revisas el resultado a mano",
          true,
          "Para tres archivos y una sola vez, un agente cuesta más de lo que ahorra."
        ],
        [
          "Montar un agente con programa, pruebas e informe",
          false,
          "Compensa con volumen o repetición; aquí es más trabajo que el problema."
        ],
        [
          "Pedir a Claude que lo haga y no revisar nada",
          false,
          "Aunque el volumen sea pequeño, siempre se comprueba la salida."
        ]
      ],
      "experto": "El agente compensa con volumen o repetición. Para una prueba pequeña, el chat basta."
    },
    {
      "tipo": "auditar",
      "p": "Un compañero deja este plan para pasar un informe mensual a un flujo. Hay tres fallos.",
      "lineas": [
        "El informe se envía como CSV con coma decimal (1234,5) para que quede «como en Excel».",
        "Los códigos de departamento (007, 012) se guardan como números en el JSON.",
        "Cuando falta una cifra, Claude pone un 0.",
        "El flujo valida el esquema antes de usar el archivo.",
        "Se guarda copia del archivo original recibido."
      ],
      "fallos": [
        [
          0,
          "Un flujo espera un decimal con punto; con coma cambia el significado o rompe la lectura.",
          "Punto decimal en el archivo para máquinas; la coma solo para quien lo lee en Excel."
        ],
        [
          1,
          "Un número no conserva los ceros: 007 pasa a 7 y deja de coincidir con el código real.",
          "Guardar los códigos como texto: \"007\"."
        ],
        [
          2,
          "Un 0 se confunde con una cifra real y falsea totales y medias.",
          "Escribir null y avisar al flujo de qué hacer con los null."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "El JSON de Claude pasa la validación del esquema. ¿Qué has comprobado?",
      "o": [
        [
          "Que las cifras son correctas",
          false,
          "El esquema comprueba que \"bajas\" es un número, no que sea el número verdadero."
        ],
        [
          "Que la respuesta está bien redactada",
          false,
          "La redacción no es lo que valida un esquema."
        ],
        [
          "Que la forma es correcta: campos, tipos y obligatorios; el contenido se comprueba aparte",
          true,
          "Dos controles distintos: la forma, automática; el contenido, contra la fuente."
        ]
      ]
    }
  ],
  "hazlo": {
    "titulo": "Diseña el contrato de un informe que viaja a una máquina",
    "minutos": 25,
    "enunciado": "Elige un informe de tu ámbito (rotación, gastos, notas o cartera) que deba leer un flujo o un programa. Con una muestra de datos ficticios, pide a Claude que proponga el formato, el esquema con null para lo que falta y una forma de validarlo. Después genera el JSON con ese esquema y compruébalo con json.loads o un validador, además de contrastar una muestra con tus datos.",
    "prompt": "Eres un analista de datos que diseña un formato para un informe. Quiero un resultado que lea un programa, no una persona.\n\nCONTEXTO: [qué informe es y quién lo recibe]. Muestra ficticia (sin datos personales):\n[pega 5-8 filas inventadas, con al menos un dato que falte]\n\nTAREA:\n1. Dime qué formato recomiendas y qué alternativa descartas, con su porqué.\n2. Escribe un esquema con nombre y versión: campos, tipos, obligatorios y qué se escribe cuando falta un dato.\n3. Genera el JSON de la muestra con ese esquema.\n4. Dime cómo valido la forma y cómo contrasto el contenido.\n\nFORMATO: el JSON en un bloque de código, separado de las explicaciones; punto decimal; códigos con ceros como texto.\nLÍMITES: lo que falte, null; no estimes ni inventes; sin datos personales.\nVERIFICACIÓN: termina con tres comprobaciones que haré yo antes de enviarlo.",
    "donde": "chat",
    "debeSalir": [
      "El formato recomendado y la alternativa descartada con su porqué.",
      "Un esquema con campos, tipos, obligatorios y la regla de null.",
      "El JSON de la muestra, con null donde falta un dato y los códigos como texto.",
      "Cómo validar la forma (código o validador) y cómo contrastar el contenido con una muestra.",
      "Tres comprobaciones finales que tú puedes ejecutar."
    ],
    "rubrica": [
      [
        "Elección de formato",
        "Por costumbre o por estética.",
        "Según quién lo lee, con una alternativa descartada.",
        "Y explica qué se rompe si te equivocas y quién lo nota."
      ],
      [
        "Esquema",
        "Sin esquema; los campos se improvisan.",
        "Campos, tipos y obligatorios definidos.",
        "Y con null explícito, versión del esquema y un ejemplo."
      ],
      [
        "Verificación",
        "Se envía sin comprobar.",
        "Valida la forma con código o un validador.",
        "Y recalcula una muestra del contenido contra la fuente."
      ],
      [
        "Datos protegidos",
        "Pega datos reales o personales.",
        "Usa una muestra ficticia.",
        "Y comprueba que la respuesta no añade campos personales."
      ]
    ]
  },
  "profundizar": [
    {
      "titulo": "RFC 8259 · The JavaScript Object Notation (JSON) Data Interchange Format",
      "url": "https://www.rfc-editor.org/rfc/rfc8259",
      "oficial": true,
      "minutos": 15,
      "busca": "Los tipos de valor, las reglas de comillas y la ausencia de coma final."
    },
    {
      "titulo": "RFC 4180 · Common Format and MIME Type for CSV Files",
      "url": "https://www.rfc-editor.org/rfc/rfc4180",
      "oficial": true,
      "minutos": 10,
      "busca": "Cuándo un campo lleva comillas dobles y cómo se escapa una comilla; nota que es informativo."
    },
    {
      "titulo": "YAML Specification 1.2.2",
      "url": "https://yaml.org/spec/1.2.2/",
      "oficial": true,
      "minutos": 15,
      "busca": "Los ejemplos de sangría y de listas con guion; la regla de no usar tabuladores."
    },
    {
      "titulo": "CommonMark Spec 0.31.2",
      "url": "https://spec.commonmark.org/0.31.2/",
      "oficial": true,
      "minutos": 10,
      "busca": "Los títulos con # y las listas; comprueba que las tablas no están en el núcleo."
    },
    {
      "titulo": "Anthropic · Salidas estructuradas",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      "oficial": true,
      "minutos": 15,
      "busca": "Cómo se indica un esquema JSON y qué límites tiene."
    },
    {
      "titulo": "Claude Code Docs · Skills",
      "url": "https://code.claude.com/docs/en/skills",
      "oficial": true,
      "minutos": 15,
      "busca": "La cabecera YAML de un SKILL.md y el cuerpo en Markdown."
    },
    {
      "titulo": "Microsoft Support · Importar o exportar archivos de texto (.txt o .csv)",
      "url": "https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba",
      "oficial": true,
      "minutos": 10,
      "busca": "Por qué el separador depende de la configuración regional y cómo conservar los ceros."
    },
    {
      "youtube": "m2gDOz7tBQ4",
      "titulo": "Vídeo · Markdown en español, fácil y rápido (Emowe)",
      "busca": "La sintaxis básica de Markdown, el formato en el que Claude te escribe.",
      "oficial": false
    },
    {
      "youtube": "GJArVf-Jiy4",
      "titulo": "Vídeo · CSV, XML y JSON: estructuras de datos (Duhnnae)",
      "busca": "Los mismos datos en tres formatos, uno al lado del otro.",
      "oficial": false
    }
  ],
  "glosario": [
    [
      "Formato de datos (data format)",
      "Forma acordada de escribir información en un archivo para que otra persona o programa la lea sin ambigüedad."
    ],
    [
      "Codificación (encoding) y UTF-8",
      "La tabla que traduce los números de un archivo en letras; UTF-8 es la habitual y escribe tildes, ñ y euro."
    ],
    [
      "Texto plano (plain text)",
      "Archivo con letras y nada más: sin formato, sin columnas."
    ],
    [
      "Markdown",
      "Texto plano con marcas sencillas (#, guiones, asteriscos) para dar estructura; lo usa Claude en sus respuestas."
    ],
    [
      "CSV y separador (delimiter)",
      "Tabla guardada como texto, una fila por línea; el separador (coma o punto y coma) marca dónde acaba cada dato."
    ],
    [
      "JSON",
      "Datos con nombre: objetos entre llaves, listas entre corchetes, texto, número, true/false y null."
    ],
    [
      "null",
      "Valor de JSON que significa que el dato falta; no es un cero ni un texto vacío."
    ],
    [
      "YAML y sangría (indentation)",
      "Formato ligero para configuraciones que marca la estructura con espacios al principio de la línea."
    ],
    [
      "Esquema (schema)",
      "Descripción escrita de los campos de un dato, sus tipos, cuáles son obligatorios y qué se escribe cuando falta."
    ],
    [
      "Validar (validate)",
      "Comprobar con código que un archivo cumple el esquema; comprueba la forma, no que las cifras sean ciertas."
    ],
    [
      "Agente y subagente",
      "Un agente es un Claude que trabaja sobre los archivos de una carpeta; un subagente es un ayudante con su propio archivo de instrucciones."
    ]
  ],
  "repaso": [
    [
      "¿Qué pregunta decide el formato de un archivo?",
      "Quién lo va a leer: una persona (texto, Markdown) o una máquina (CSV, JSON, YAML)."
    ],
    [
      "¿Por qué puede salir «JosÃ©» y qué se hace?",
      "Se lee con una tabla de caracteres distinta de la UTF-8 en que está escrito; se reabre indicando UTF-8, sin editar el dato."
    ],
    [
      "¿Por qué un CSV sale en una sola columna en Excel en español?",
      "Excel espera punto y coma por la configuración regional y el archivo trae comas; se importa indicando el separador."
    ],
    [
      "¿Cómo se escribe en JSON el código 007421 y el decimal 1.234,50?",
      "El código como texto, \"007421\"; el decimal con punto, 1234.5."
    ],
    [
      "¿Qué significa null y en qué se diferencia de un cero?",
      "null dice que el dato falta; un cero es una cifra y falsea totales y medias."
    ],
    [
      "¿Qué dos formatos mezcla el archivo de instrucciones de una skill?",
      "Una cabecera YAML entre dos líneas de tres guiones y un cuerpo en Markdown."
    ],
    [
      "Si el JSON de Claude cumple el esquema, ¿ya es correcto?",
      "No: el esquema comprueba la forma; el contenido se contrasta con una muestra de la fuente."
    ],
    [
      "¿Cuándo compensa un agente para convertir formatos?",
      "Con volumen o repetición (muchos archivos cada mes), con un programa comprobable y un informe de errores; para pocos archivos basta el chat."
    ]
  ],
  "fuentes": [
    [
      "RFC 8259 · The JavaScript Object Notation (JSON) Data Interchange Format",
      "https://www.rfc-editor.org/rfc/rfc8259"
    ],
    [
      "RFC 4180 · Common Format and MIME Type for CSV Files",
      "https://www.rfc-editor.org/rfc/rfc4180"
    ],
    [
      "YAML Specification 1.2.2",
      "https://yaml.org/spec/1.2.2/"
    ],
    [
      "CommonMark Spec 0.31.2",
      "https://spec.commonmark.org/0.31.2/"
    ],
    [
      "GitHub Flavored Markdown Spec (tablas)",
      "https://github.github.com/gfm/"
    ],
    [
      "Claude Code Docs · Skills (SKILL.md y su cabecera YAML)",
      "https://code.claude.com/docs/en/skills"
    ],
    [
      "Anthropic · Salidas estructuradas",
      "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
    ],
    [
      "Microsoft Support · Importar o exportar archivos de texto (.txt o .csv)",
      "https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba"
    ]
  ]
};
