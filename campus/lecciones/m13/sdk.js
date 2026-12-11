// Tema 2.4 (módulo 13, id 13-04) · Programa, script, librería, paquete y SDK: qué es cada cosa — FORMATO v10, rehecho el 2026-12-11 (antes v8, de 2026-12-09; plan docs/plan-estudios-v9.md y docs/guia-redaccion.md).
// Módulo 13 · Fundamentos técnicos. Pedido por el alumno: no sabe qué es un «Client SDK» ni un «Agent SDK».
// Cuatro lecciones: programa y script (la receta), librerías y paquetes (la caja de herramientas), riesgo de terceros y SDK, y errores de «módulo no encontrado» con un agente.
// Analogía única: la cocina (programa = restaurante, script = receta, intérprete = cocinero, librería = caja de herramientas). Datos ficticios de RR. HH., finanzas y educación.
// Fuentes verificadas el 2026-12-09 (documentación oficial):
// - code.claude.com/docs/en/agent-sdk/overview: el Agent SDK da las mismas herramientas, el mismo bucle de agente y la gestión de
//   contexto de Claude Code, programables en Python y TypeScript; el Client SDK es acceso directo a la API y «tú escribes el bucle de
//   herramientas»; la CLI de Claude Code es para uso interactivo en terminal. Anthropic no permite a terceros ofrecer el acceso con
//   claude.ai en sus productos: se usa clave de API.
// - code.claude.com/docs/en/agent-sdk/quickstart: Python 3.10+ o Node 18.14+; paquetes `claude-agent-sdk` (pip) y
//   `@anthropic-ai/claude-agent-sdk` (npm); entorno virtual con `python3 -m venv .venv`; la clave va en la variable de entorno
//   ANTHROPIC_API_KEY y el SDK NO lee archivos .env solo; `query()` devuelve un iterador asíncrono; `allowed_tools` preaprueba
//   herramientas (no las limita: para limitar, `tools`); `permission_mode`; el SDK incluye un binario nativo de Claude Code.
// - platform.claude.com/docs/en/cli-sdks-libraries/overview y .../sdks/python: SDK cliente oficial en siete lenguajes; paquete
//   `anthropic` en PyPI (`pip install anthropic`); Python 3.10+; `client.messages.create(...)` con model, max_tokens y messages;
//   el texto está en los bloques `message.content` con `block.type == "text"`; la clave se toma de ANTHROPIC_API_KEY. Los nombres
//   de modelo del ejemplo de la documentación cambian: copiar siempre el vigente.
// - platform.claude.com/docs/en/api/overview: API REST en https://api.anthropic.com (POST /v1/messages); cabeceras de una petición
//   directa: x-api-key (o Authorization: Bearer), anthropic-version y content-type: application/json; el SDK las envía solo.
// - docs.python.org/3/library/venv.html: `python -m venv .venv`; activar con `.venv\Scripts\Activate.ps1` (Windows PowerShell) o
//   `source .venv/bin/activate` (macOS/Linux); un venv no es portable (se recrea con `pip install -r requirements.txt`).
// - packaging.python.org (Installing packages): pip instala desde PyPI; versión exacta con `==`; `pip install -r requirements.txt`;
//   se recomienda un entorno virtual por proyecto.
// No confirmado en documentación y por tanto no afirmado: casos concretos de typosquatting en paquetes de IA (se explica el riesgo
// general, que documenta la comunidad de Python, sin citar ejemplos).
// URL comprobadas el 2026-12-11 (responden 200): code.claude.com/docs/en/overview, pip.pypa.io/en/stable/, docs.npmjs.com,
// github.com/anthropics/anthropic-sdk-python. Nombres y versiones de los ejemplos (limpiadatos, tablasfaciles) son inventados a propósito;
// el modelo del SDK va como MODELO_VIGENTE.
// Vídeos (oEmbed verificado el 2026-12-11, docs/videos-recomendados.md): de la comunidad, marcados como no oficiales.
window.LECCIONES_V5['13-04'] = {
  "id": "13-04",
  "modulo": "13",
  "orden": 4,
  "formato": 10,
  "etiqueta": "2.4",
  "revisado": "2026-12-10T23:30:00Z",
  "titulo": "Programa, script, librería, paquete y SDK: qué es cada cosa",
  "subtitulo": "Qué es cada pieza del código que te llega, cómo instalarla sin riesgos, cómo se usa Claude desde un programa y cómo leer un error",
  "minutos": 55,
  "dominios": [
    "D1",
    "D2"
  ],
  "portada": {
    "podras": [
      "Distinguir las piezas del código que te llega con una sola imagen: la cocina.",
      "Leer una orden escrita y una lista de ingredientes de un proyecto sin perderte.",
      "Decidir si algo descargado de otras personas es de fiar antes de instalarlo.",
      "Leer un aviso de error de «pieza no encontrada» y pedirle a Claude, o a un agente, que lo arregle con permisos acotados."
    ],
    "porque": "Cada automatización en tu trabajo acaba apoyándose en código de otras personas. Quien entiende estas piezas revisa lo que le mandan, no instala a ciegas y habla con TI con precisión. Es la base para usar Claude desde tu propio código.",
    "requisitos": [
      "Los temas 2.1 a 2.3: navegador y servidor, formatos de datos y API con su clave.",
      "Saber abrir un archivo de texto."
    ],
    "proyecto": "Al terminar tendrás un proyecto reutilizable con su entorno aislado, su lista de ingredientes y una guía de mantenimiento. Es la base de lo que automatizarás en el Copiloto de People Analytics."
  },
  "lecciones": [
    {
      "id": "l1",
      "titulo": "Programa y script: la receta",
      "minutos": 12,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Un restaurante y una receta",
          "texto": [
            "Seguimos en la cocina. Un <strong>programa</strong> (<em>program</em>) es el restaurante entero: tiene carta, cocina y camareros, y funciona solo. Excel y Power BI son programas.",
            "Un <strong>script</strong> es una receta corta: un archivo de texto con instrucciones que ejecutas tú cuando la necesitas. Hace su tarea y termina. Por ejemplo, una receta que limpia una exportación del sistema de RR. HH."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Programa o script?",
            "cajas": [
              "Programa (restaurante)",
              "Script (receta)"
            ],
            "items": [
              [
                "Power BI Desktop",
                0,
                "Es un restaurante entero: muchas partes que funcionan solas."
              ],
              [
                "Un archivo de texto de 30 líneas que limpia una exportación y que lanzas tú",
                1,
                "Una receta corta que ejecutas cuando la necesitas."
              ],
              [
                "Excel",
                0,
                "Un programa completo, con su propia interfaz."
              ],
              [
                "Un archivo con los pasos para renombrar 200 archivos de golpe",
                1,
                "Instrucciones sueltas que tú lanzas: una receta."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "El idioma de la receta y quién la lee",
          "texto": [
            "Una receta se escribe en un idioma. En programación es el <strong>lenguaje</strong> (<em>programming language</em>). En este máster verás dos: Python (archivos que acaban en <code>.py</code>) y JavaScript (<code>.js</code>).",
            "El ordenador no lee la receta por sí solo: la lee un <strong>intérprete</strong> (<em>interpreter</em>), un cocinero que va leyendo las instrucciones y haciéndolas, de arriba abajo. Cada lenguaje tiene el suyo."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Qué pasa al ejecutar un script",
          "nodos": [
            [
              "Tú",
              "Das la orden"
            ],
            [
              "Intérprete",
              "El cocinero"
            ],
            [
              "Script",
              "La receta"
            ],
            [
              "Exportación",
              "El ingrediente"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Ordenas: «ejecuta esta receta con este archivo»",
              "Tú decides qué receta y qué ingrediente."
            ],
            [
              1,
              2,
              "El intérprete abre el script y lee la primera instrucción",
              "Sin intérprete, la receta es un texto que nadie sabe cocinar."
            ],
            [
              2,
              3,
              "Las instrucciones trabajan sobre el archivo de la exportación",
              "Leer, quitar filas vacías, ordenar: cada línea es un paso."
            ],
            [
              3,
              0,
              "Resultado: un archivo limpio y un mensaje en pantalla",
              "Tú compruebas el plato contra el ingrediente original."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Un compañero te dice: «es un script de Python». ¿Qué necesitas en tu ordenador para ejecutarlo?",
            "o": [
              [
                "Excel con las macros activadas",
                false,
                "Excel tiene su propio lenguaje; un script de Python lo lee su intérprete."
              ],
              [
                "El intérprete de Python, el cocinero que sabe leer esa receta",
                true,
                "Sin el cocinero adecuado, la receta no se cocina."
              ],
              [
                "Solo el navegador",
                false,
                "El navegador entiende JavaScript de las páginas, no ejecuta un archivo .py."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "La puerta de la cocina: la terminal",
          "texto": [
            "Las recetas se lanzan desde la <strong>terminal</strong> (<em>terminal</em>, o línea de comandos): una pantalla de texto donde escribes órdenes y ves respuestas, sin ratón. Casi todo lo técnico se lanza desde ahí.",
            "Una orden suele llevar tres trozos: quién cocina (el intérprete), qué receta (el script) y con qué ingrediente (el archivo de datos). Esos datos extra se llaman <strong>argumentos</strong> (<em>arguments</em>)."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Una orden por dentro",
          "intro": "Orden inventada con estructura real. Trabaja sobre un CSV, la tabla en texto del tema 2.2. Al unir los fragmentos sale la orden completa.",
          "partes": [
            [
              "python ",
              "Intérprete",
              "El cocinero: le dices que lea una receta de Python."
            ],
            [
              "limpiar_exportacion.py ",
              "Script",
              "La receta: el archivo con las instrucciones."
            ],
            [
              "exportacion_rrhh.csv",
              "Argumento",
              "El ingrediente: el archivo que la receta debe limpiar."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Ordena los pasos para lanzar un script con seguridad.",
            "pasos": [
              [
                "Abres la terminal en la carpeta del script",
                "Primero estás en la cocina correcta."
              ],
              [
                "Escribes la orden: intérprete, script y archivo",
                "Con los tres trozos, sin dejarte ninguno."
              ],
              [
                "El intérprete ejecuta el script",
                "El cocinero sigue la receta."
              ],
              [
                "Compruebas el archivo resultante contra el original",
                "Un plato sin probar no se sirve."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Una receta ajena puede hacer más de lo que dice",
          "texto": [
            "Un script actúa con tus permisos y puede hacer mucho más que lo que anuncia. Por eso un script que no escribiste tú se lee antes de ejecutarlo, igual que una receta de un desconocido."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Puede…",
              "Riesgo",
              "Qué miras"
            ],
            "filas": [
              [
                "Leer archivos",
                "Ver más datos de los necesarios",
                "Qué carpetas abre"
              ],
              [
                "Escribir o borrar archivos",
                "Pisar o perder el original",
                "Dónde guarda el resultado"
              ],
              [
                "Conectarse a internet",
                "Enviar tus datos fuera",
                "A qué direcciones llama"
              ],
              [
                "Lanzar otros programas",
                "Ejecutar órdenes ocultas",
                "Si ejecuta comandos del sistema"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Finanzas · Un compañero te manda por correo un script que «resume informes en un minuto» y te pide que lo pruebes con los informes del trimestre.",
            "datos": [
              [
                "Origen",
                "Un compañero de confianza, por correo"
              ],
              [
                "Tu ordenador",
                "El portátil de la empresa, con acceso a carpetas de la red"
              ],
              [
                "Informes",
                "Reales y confidenciales"
              ],
              [
                "Prisa",
                "Lo quiere probar hoy"
              ]
            ],
            "o": [
              [
                "Ejecutarlo con los informes reales: lo ha hecho un compañero",
                false,
                "Un script puede leer y escribir mucho más de lo que dice. La confianza no sustituye a leerlo."
              ],
              [
                "Leerlo primero (o pedir que te lo expliquen) y probarlo con informes inventados",
                true,
                "Entender y probar en pequeño reduce el riesgo sin perder el caso útil."
              ],
              [
                "Borrarlo: lo que no has hecho tú no se ejecuta",
                false,
                "Es excesivo: con método se revisa en diez minutos."
              ]
            ],
            "experto": "Primero entender qué lee, qué escribe y a dónde se conecta; después probar con datos ficticios. La prisa no cambia el orden."
          }
        }
      ]
    },
    {
      "id": "l2",
      "titulo": "Librerías y paquetes: la caja de herramientas",
      "minutos": 15,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "No escribas todo desde cero",
          "texto": [
            "Escribir cada receta desde cero sería lento. Una <strong>librería</strong> (<em>library</em>) es una caja de herramientas: código que otra persona escribió para una tarea (leer tablas, dibujar gráficos) y que reutilizas desde tu script.",
            "Un <strong>paquete</strong> (<em>package</em>) es esa caja ya empaquetada para repartirse. En la práctica casi se usan como sinónimos; lo importante es de dónde la descargas."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Es tu receta o una caja de herramientas ajena?",
            "cajas": [
              "Tu script (receta)",
              "Librería (caja de herramientas)"
            ],
            "items": [
              [
                "Los 20 pasos que cuentan altas por departamento en tu exportación",
                0,
                "Es tu receta: lo que tú has decidido hacer."
              ],
              [
                "Un conjunto de funciones para leer tablas, escrito por otras personas",
                1,
                "Código reutilizable de terceros: una caja de herramientas."
              ],
              [
                "Un conjunto de piezas para dibujar gráficos que cualquiera puede descargar",
                1,
                "Misma idea: herramientas hechas que reutilizas."
              ],
              [
                "El archivo que lanzas cada lunes para preparar tu informe",
                0,
                "Una receta tuya que usa las herramientas."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "El almacén y el repartidor",
          "texto": [
            "Las cajas de herramientas se guardan en un almacén público, un <strong>registro</strong> (<em>registry</em>). El de Python se llama <strong>PyPI</strong>; el de JavaScript se llama npm.",
            "Para traerlas usas un repartidor, el <strong>gestor de paquetes</strong> (<em>package manager</em>): <code>pip</code> en Python y <code>npm</code> en JavaScript. Se manejan desde la terminal con órdenes como <code>pip install</code>."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Qué pasa al instalar un paquete",
          "nodos": [
            [
              "Terminal",
              "Tú"
            ],
            [
              "pip",
              "El repartidor"
            ],
            [
              "PyPI",
              "El almacén"
            ],
            [
              "Tu proyecto",
              "Tu cocina"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Escribes: pip install limpiadatos",
              "Tú pides la caja por su nombre exacto."
            ],
            [
              1,
              2,
              "pip la busca en el almacén público",
              "Si el nombre no existe, no hay nada que traer."
            ],
            [
              2,
              1,
              "El almacén entrega el paquete",
              "Lo que descargas es código de otras personas."
            ],
            [
              1,
              3,
              "pip lo deja donde Python lo encuentra",
              "Ahora tus scripts pueden usarlo con una línea import."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Escribes en la terminal «pip install limpiadatos». ¿Qué hace?",
            "o": [
              [
                "Ejecuta un script llamado limpiadatos",
                false,
                "Eso lo haría el intérprete con un archivo .py. pip solo instala paquetes."
              ],
              [
                "Crea un script nuevo con ese nombre",
                false,
                "pip no escribe tus recetas: trae cajas de herramientas ya hechas."
              ],
              [
                "Descarga el paquete del almacén público y lo deja disponible para tus scripts",
                true,
                "Es el trabajo del repartidor: traer la caja del almacén."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Dependencias y versiones",
          "texto": [
            "Una caja de herramientas puede necesitar otras cajas: son sus <strong>dependencias</strong> (<em>dependencies</em>). Instalar un paquete suele traer varios. Cada uno tiene una <strong>versión</strong> (<em>version</em>): un número, como 1.4.0, que sube cuando su autor lo actualiza.",
            "A veces una versión nueva cambia cosas y tu script deja de funcionar. Por eso en un proyecto serio se fija la versión exacta que has probado."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "La lista de la compra del proyecto",
          "intro": "El archivo requirements.txt lista los paquetes de un proyecto de Python, uno por línea. Nombres y versiones inventados. Al unir los fragmentos sale el archivo completo.",
          "partes": [
            [
              "limpiadatos",
              "Nombre del paquete",
              "Tal cual se escribe en el almacén; una letra de más sería otro paquete."
            ],
            [
              "==1.4.0\n",
              "Versión fijada",
              "Dos signos «igual» significan: exactamente esta versión y no otra."
            ],
            [
              "tablasfaciles",
              "Otro paquete",
              "Una línea por paquete, sin comas ni adornos."
            ],
            [
              "==2.3.1",
              "Su versión",
              "Cada uno con su número, el que probaste."
            ]
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Una cocina por proyecto",
          "texto": [
            "Si instalas todo en el mismo sitio, los proyectos se pisan: uno pide la versión 1.4.0 y otro la 2.0. Un <strong>entorno virtual</strong> (<em>virtual environment</em>, <code>venv</code>) es una cocina propia por proyecto: una carpeta donde se instalan solo sus paquetes.",
            "Se crea con <code>python -m venv .venv</code> y se activa. Después, <code>pip install -r requirements.txt</code> instala todo lo que lista el archivo. Un entorno no se copia a otro ordenador: se recrea con esa orden."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Ordena cómo preparas un proyecto de Python en un ordenador nuevo.",
            "pasos": [
              [
                "Creas el entorno virtual en la carpeta del proyecto",
                "Primero la cocina propia."
              ],
              [
                "Activas el entorno",
                "Para que pip y Python trabajen dentro de ella."
              ],
              [
                "Instalas los paquetes desde requirements.txt",
                "La lista de la compra reconstruye lo mismo que probaste."
              ],
              [
                "Ejecutas el script",
                "Solo ahora, con todo preparado."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Que Claude te explique un script línea a línea",
          "donde": "chat",
          "situacion": "Un compañero te ha pasado un script que limpia una exportación ficticia. Quieres entenderlo antes de ejecutarlo. Usa pandas, una librería para trabajar con tablas. El script no lleva datos personales: solo nombres de columnas.",
          "piezas": [
            [
              "Actúa como un profesor de Python paciente. Hablo contigo como alguien que empieza de cero: sé qué es una librería, un paquete y una terminal, pero no sé leer código.",
              "Fija el nivel y evita que Claude dé por sabido lo que no sabes.",
              "Recibes una explicación con términos que no conoces."
            ],
            [
              "CONTEXTO: este script limpia una exportación ficticia del sistema de RR. HH. (columnas id_empleado, fecha_alta y departamento). Lo ha escrito un compañero y quiero entenderlo antes de ejecutarlo.",
              "Le dice a Claude qué espera el script y para qué lo quieres.",
              "Una explicación genérica de Python que no habla de tu caso."
            ],
            [
              "import pandas as pd\ndf = pd.read_csv(\"exportacion_rrhh.csv\")\ndf = df.dropna(subset=[\"id_empleado\"])\ndf = df.drop_duplicates(subset=[\"id_empleado\"])\ndf[\"fecha_alta\"] = pd.to_datetime(df[\"fecha_alta\"], errors=\"coerce\")\ndf[\"departamento\"] = df[\"departamento\"].str.strip().str.title()\ndf.to_csv(\"exportacion_limpia.csv\", index=False)\nprint(len(df), \"filas limpias\")",
              "El script ficticio, completo y sin datos reales.",
              "Claude explica un script imaginado y no el que vas a ejecutar."
            ],
            [
              "TAREA:\n1. Explica el script línea a línea, con la analogía de la receta y sin tecnicismos.\n2. Tabla de lo que lee, lo que escribe y qué librerías usa.\n3. Señala toda línea que elimine filas, borre, envíe o se conecte a internet.",
              "Entender, resumir lo que toca y marcar lo delicado: es lo que quieres saber antes de ejecutar.",
              "Una explicación bonita que no te avisa de que se eliminan filas."
            ],
            [
              "LÍMITES: NO ejecutes ni modifiques nada. Marca [HIPÓTESIS] lo que no puedas saber solo leyendo el código.",
              "Evita que Claude invente lo que no ve.",
              "Afirma con aplomo cosas que no están en el código."
            ],
            [
              "VERIFICACIÓN: termina con tres comprobaciones que yo pueda hacer, por ejemplo contar las filas antes y después.",
              "Te devuelve un plan para contrastar la explicación con la realidad.",
              "Te quedas con una explicación convincente que no sabes comprobar."
            ]
          ],
          "descartado": [
            [
              "«¿Está bien este script?»",
              "Es una opinión vaga: no te dice qué toca ni qué elimina."
            ],
            [
              "Pedir que lo ejecute y te cuente qué pasa",
              "En un chat no debe ejecutarse un código ajeno sin entenderlo; además, tus datos reales no pertenecen a esa prueba."
            ]
          ],
          "verifica": [
            "La explicación cubre cada línea y coincide con lo que ves en el código.",
            "Señala que las dos primeras limpiezas eliminan filas (vacías y repetidas).",
            "Las comprobaciones finales se pueden hacer con un archivo ficticio.",
            "No has pegado datos de personas ni rutas de tu empresa."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Tienes dos proyectos de Python: uno pide la versión 1.4.0 de un paquete y otro necesita la 2.0 del mismo paquete. Instalas todo en el mismo sitio y uno de ellos deja de funcionar.",
            "datos": [
              [
                "Proyecto A",
                "Necesita el paquete en la versión 1.4.0"
              ],
              [
                "Proyecto B",
                "Necesita el mismo paquete en la versión 2.0"
              ],
              [
                "Situación",
                "Un solo lugar de instalación para los dos"
              ],
              [
                "Objetivo",
                "Que ambos funcionen sin pisarse"
              ]
            ],
            "o": [
              [
                "Un entorno virtual para cada proyecto, con su requirements.txt y versiones fijadas",
                true,
                "Cada proyecto tiene su cocina y su lista de la compra: no se pisan."
              ],
              [
                "Reinstalar el paquete cada vez que cambias de proyecto",
                false,
                "Funciona un rato y se rompe en cuanto olvidas hacerlo."
              ],
              [
                "Actualizar los dos a la versión más nueva y esperar que sirva",
                false,
                "Una versión nueva puede cambiar cosas y romper el proyecto que estaba bien."
              ]
            ],
            "experto": "Un entorno por proyecto y versiones fijadas: así lo que funcionó hoy funciona el mes que viene y en otro ordenador."
          }
        }
      ]
    },
    {
      "id": "l3",
      "titulo": "Paquetes de terceros y SDK",
      "minutos": 15,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Instalar es dejar entrar a un desconocido",
          "texto": [
            "Un paquete de terceros es código de otras personas que se ejecuta con tus permisos y puede leer tus archivos. Casi todos son honrados, pero cualquiera puede publicar uno. Por eso se lee antes de instalar, como una skill (instrucciones ajenas que instalas en Claude).",
            "Dos trampas frecuentes: un nombre casi igual al famoso (una letra de más) y un paquete abandonado que nadie actualiza. A publicar nombres parecidos esperando un despiste se le llama <strong>typosquatting</strong>."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Te llega este requirements.txt de un proyecto de RR. HH. ¿Qué línea te hace sospechar?",
            "lineas": [
              "limpiadatos==1.4.0",
              "tablasfaciles==2.3.1",
              "tablasfacilles==1.0.0",
              "graficos-ejemplo==0.9.2"
            ],
            "fallo": 2,
            "porque": "«tablasfacilles» es casi idéntico a «tablasfaciles»: una letra de más. Puede ser un error o un nombre engañoso, y además parece duplicado.",
            "arreglo": "Quitarla, comprobar el nombre exacto en el registro y confirmar con quien envió el archivo."
          }
        },
        {
          "tipo": "idea",
          "titulo": "Cuatro cosas que mirar antes de instalar",
          "texto": [
            "En la página del paquete y en su <strong>repositorio</strong> (<em>repository</em>, la carpeta pública donde el autor guarda el código) miras cuatro cosas. Ninguna prueba sola es una garantía; juntas dan una idea clara."
          ],
          "visual": {
            "tipo": "tarjetas",
            "items": [
              [
                "Mantenimiento",
                "Cuándo se actualizó por última vez y si el autor responde a los problemas que le avisan."
              ],
              [
                "Licencia",
                "El permiso de uso que da el autor: ¿te deja usarlo en una empresa?"
              ],
              [
                "Descargas",
                "Cuánta gente lo usa. Es una pista, no una garantía de que sea seguro."
              ],
              [
                "Permisos",
                "Qué toca: archivos, internet, comandos. Un paquete de tablas no necesita enviar nada fuera."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Evaluar un paquete antes de instalarlo",
          "donde": "chat",
          "situacion": "Quieres usar un paquete que no conoces para leer exportaciones. Claude en el chat no entra en la web del paquete: tú lees los datos y se los pasas, y él te ayuda a ordenarlos y a decidir.",
          "piezas": [
            [
              "Actúa como revisor de seguridad de software de una empresa. Voy a decidir si instalo un paquete de terceros. No puedes entrar en internet: te pego lo que yo leo y marcas [HIPÓTESIS] lo que no puedas saber.",
              "Fija el papel y deja claro de dónde salen los datos.",
              "Claude inventa cifras y fechas «recordadas» del paquete."
            ],
            [
              "PAQUETE: [nombre exacto] · gestor: [pip o npm] · para qué lo quiero: [tarea concreta de mi trabajo]",
              "El nombre exacto permite comprobar si se parece a otro; la tarea sirve para ver si hay alternativa.",
              "Una respuesta genérica sobre «paquetes de Python»."
            ],
            [
              "DATOS QUE HE LEÍDO EN SU PÁGINA: última actualización [fecha] · licencia [nombre] · descargas [cifra] · repositorio visible [sí o no] · quién lo publica [persona u organización] · problemas abiertos [qué he visto]",
              "Son los criterios de mantenimiento, licencia, descargas y origen, con datos reales.",
              "Un veredicto basado en la intuición de Claude y no en datos."
            ],
            [
              "TAREA:\n1. Valora mantenimiento, licencia, descargas y permisos como favorable, dudoso o alarma, con el motivo.\n2. Dime si el nombre se parece a otro paquete conocido.\n3. Dime si hay una alternativa que no obligue a instalar nada nuevo.",
              "Separa los criterios y añade dos preguntas que suelen ahorrar la instalación.",
              "Un «parece fiable» sin explicar por qué."
            ],
            [
              "VEREDICTO: instalar, instalar solo en un entorno de prueba o no instalar, y qué pediría a TI antes de seguir.",
              "Termina en una decisión que puedes aplicar y en un siguiente paso.",
              "Una lista de pros y contras que no decide nada."
            ],
            [
              "LÍMITES: no inventes cifras ni fechas que no te haya dado. Si falta un dato, dime dónde mirarlo.",
              "Frena las invenciones.",
              "Un informe con números que no existen."
            ]
          ],
          "descartado": [
            [
              "«¿Es seguro el paquete X?»",
              "Sin datos, Claude responde de memoria y puede equivocarse o estar desfasado."
            ],
            [
              "Pedirle que lo instale para ver si funciona",
              "Instalar es ejecutar código ajeno: primero se decide, luego se instala, en un entorno de prueba."
            ],
            [
              "Fiarte solo del número de descargas",
              "Es una pista de popularidad, no una prueba de seguridad."
            ]
          ],
          "verifica": [
            "Has comprobado tú los datos en la página del paquete; Claude no los vio.",
            "El nombre coincide letra a letra con el que aparece en el registro.",
            "El veredicto tiene motivo y marca lo que es [HIPÓTESIS].",
            "Si dice instalar, lo haces primero en un entorno virtual de prueba."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Quieres un paquete para leer un formato raro de exportación. Encuentras uno con pocas descargas y dudas.",
            "datos": [
              [
                "Última actualización",
                "Hace cuatro años"
              ],
              [
                "Repositorio",
                "No tiene enlace visible"
              ],
              [
                "Licencia",
                "No consta"
              ],
              [
                "Alternativa",
                "La librería de tablas que ya usas lee ese formato con una línea"
              ]
            ],
            "o": [
              [
                "No instalarlo y usar la librería que ya tienes",
                true,
                "Sin mantenimiento, sin repositorio y sin licencia, y con una alternativa a mano: el riesgo no compensa."
              ],
              [
                "Instalarlo directamente en el ordenador general para probar",
                false,
                "Instalar es ejecutar código ajeno, y en el sitio general afecta a todo."
              ],
              [
                "Instalarlo porque «ya se verá» si hay problemas",
                false,
                "Sin ningún dato a favor, el problema aparece cuando ya está dentro."
              ]
            ],
            "experto": "Un paquete es una dependencia que mantienes tú. Si hay una alternativa que ya usas, la mejor decisión suele ser no añadir una pieza más."
          }
        },
        {
          "tipo": "idea",
          "titulo": "SDK: la caja oficial para usar una API",
          "texto": [
            "Recuerda del tema 2.3: una API es la puerta por la que un programa habla con un servicio, con su clave y su endpoint. Puedes llamarla escribiendo cada petición a mano. Un <strong>SDK</strong> (<em>Software Development Kit</em>) es la librería oficial del proveedor para hacerlo en pocas líneas.",
            "El de Anthropic para Python se instala con <code>pip install anthropic</code>. Lo oficial lo publica el proveedor, pero aun así compruebas el nombre exacto en su documentación antes de instalar."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Qué hace el SDK por ti",
          "nodos": [
            [
              "Tu script",
              "La receta"
            ],
            [
              "SDK",
              "El paquete anthropic"
            ],
            [
              "API de Anthropic",
              "El servicio"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Escribes una llamada corta con tu pregunta",
              "Tú solo dices qué quieres."
            ],
            [
              1,
              2,
              "El SDK monta la petición: clave, formato y dirección",
              "Es lo que harías a mano, ya resuelto."
            ],
            [
              2,
              1,
              "El servicio responde",
              "La respuesta vuelve en bruto."
            ],
            [
              1,
              0,
              "El SDK te entrega la respuesta ordenada",
              "Tu script usa el texto sin leer el formato original."
            ]
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Una llamada con el SDK, por dentro",
          "intro": "Python con el SDK de Anthropic. El modelo va como MODELO_VIGENTE: copia el nombre vigente de la documentación oficial el día que lo uses. Al unir los fragmentos sale el código completo.",
          "partes": [
            [
              "import anthropic\n",
              "Traer la caja",
              "Dice a Python que vas a usar el paquete instalado."
            ],
            [
              "client = anthropic.Anthropic()\n",
              "El cliente",
              "Es quien habla con el servicio. Toma la clave de una variable de entorno (un valor guardado en tu terminal, fuera del script)."
            ],
            [
              "message = client.messages.create(\n",
              "La llamada",
              "Pides una respuesta al servicio."
            ],
            [
              "    model=\"MODELO_VIGENTE\",\n",
              "El modelo",
              "Qué Claude respondes; el nombre cambia con los meses."
            ],
            [
              "    max_tokens=200,\n",
              "El límite",
              "El máximo de texto que aceptas en la respuesta."
            ],
            [
              "    messages=[{\"role\": \"user\", \"content\": \"Resume en una frase: las ventas subieron un 4 %.\"}],\n)",
              "El mensaje",
              "Tu pregunta, con el texto ficticio que quieres resumir."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Tu script clasifica el comentario de cada fila de un Excel con una pregunta a Claude por fila. ¿Qué es mejor?",
            "o": [
              [
                "Escribir a mano cada petición para controlarlo todo",
                false,
                "Repites en cada script lo que el SDK ya resuelve y añades errores posibles."
              ],
              [
                "Usar el SDK de Anthropic, con la clave en una variable de entorno",
                true,
                "Es la librería oficial para esta tarea: menos código y la clave fuera del script."
              ],
              [
                "Pegar la clave dentro del script para no tener que configurarla",
                false,
                "La clave se filtra con el archivo y gasta tu presupuesto."
              ]
            ]
          }
        },
        {
          "tipo": "video",
          "youtube": "H1yJhnRNJF4",
          "titulo": "¿Qué es un SDK?",
          "canal": "Press Any Key",
          "idioma": "es",
          "oficial": false,
          "porque": "qué trae un SDK y por qué una empresa lo entrega junto a su API. Piensa en el SDK de Anthropic mientras lo ves."
        },
        {
          "tipo": "idea",
          "titulo": "Un segundo SDK con nombre parecido",
          "texto": [
            "Existe otro con nombre parecido: el <strong>Agent SDK</strong> (<code>claude-agent-sdk</code>). Te da el motor de Claude Code, el agente que trabaja en tu terminal, como librería para montar tus propios agentes que trabajan solos. Se estudia en el tema 12.12.",
            "Hoy basta con distinguirlos por el nombre del paquete: <code>anthropic</code> hace llamadas desde tu programa; <code>claude-agent-sdk</code> monta agentes."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué paquete o forma de trabajo encaja con cada tarea?",
            "cajas": [
              "SDK de Anthropic (anthropic)",
              "Agent SDK (claude-agent-sdk)",
              "Petición a mano"
            ],
            "items": [
              [
                "Resumir un texto por cada fila de un Excel con una llamada cada vez",
                0,
                "Una llamada concreta dentro de tu programa."
              ],
              [
                "Un proceso nocturno que explora una carpeta, comprueba cosas y decide sus pasos",
                1,
                "Un agente que trabaja solo con herramientas."
              ],
              [
                "Probar una petición suelta para entender qué ocurre por debajo",
                2,
                "A mano sirve para aprender y depurar, casi nunca para un proyecto."
              ],
              [
                "Un script que clasifica comentarios y guarda la etiqueta",
                0,
                "Es una llamada repetida con lógica tuya: el SDK de Anthropic."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "l4",
      "titulo": "Cuando falla, y con un agente",
      "minutos": 13,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "El error que todo el mundo ve",
          "texto": [
            "Tu script falla y sale un texto largo. No es una condena: es un mensaje. Se lee de abajo arriba: la última línea dice qué ha fallado y las de arriba, dónde. A ese recorrido se le llama <strong>traza</strong> (<em>traceback</em>).",
            "El error más típico de quien empieza es «módulo no encontrado». Un <strong>módulo</strong> (<em>module</em>) es una pieza de código que tu script importa; cada librería se compone de módulos. El mensaje dice: pides una caja que este Python no ve."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Un error por dentro",
          "intro": "Mensaje con estructura real. Al unir los fragmentos sale el texto completo.",
          "partes": [
            [
              "Traceback (most recent call last):\n",
              "Cabecera",
              "Anuncia que sigue el recorrido del fallo."
            ],
            [
              "  File \"limpiar_exportacion.py\", line 1, in <module>\n",
              "Dónde",
              "El archivo y la línea donde ocurrió."
            ],
            [
              "    import pandas as pd\n",
              "La línea que falla",
              "La instrucción que pedía la caja de herramientas."
            ],
            [
              "ModuleNotFoundError: No module named 'pandas'",
              "Qué falla",
              "Python no encuentra el módulo pandas en este entorno."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Sale «ModuleNotFoundError: No module named pandas» al ejecutar el script. ¿Qué es lo más probable?",
            "o": [
              [
                "El archivo de datos está corrupto",
                false,
                "Un archivo mal formado daría otro error: este habla de un módulo que falta."
              ],
              [
                "El script está mal escrito desde la primera línea",
                false,
                "La línea de importación es correcta; lo que falta es lo que pide."
              ],
              [
                "El paquete no está instalado en el entorno que está ejecutando el script, o el entorno no está activado",
                true,
                "Es la causa más habitual: la caja existe, pero no en esa cocina."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Qué pedirle a Claude con un error",
          "texto": [
            "Pega a Claude el mensaje completo, la orden que lanzaste y tu sistema (Windows o macOS), y pregunta qué falla y cómo lo compruebas tú. Quita antes claves, rutas con nombres de personas y datos reales. Y pídele que te explique cada comando antes de lanzarlo.",
            "Te sugerirá comprobar qué ve el entorno con <code>pip list</code> y si está activado. Ojo: a veces el nombre del paquete al instalar no coincide con el del <code>import</code>; comprueba la documentación del paquete."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Vas a pedir ayuda a Claude con un error. ¿Qué línea del mensaje no debes pegar?",
            "lineas": [
              "Traceback (most recent call last):",
              "ModuleNotFoundError: No module named 'pandas'",
              "Sistema: Windows, terminal PowerShell",
              "ANTHROPIC_API_KEY=sk-ant-xxxxxxxx (copiado de mi terminal)"
            ],
            "fallo": 3,
            "porque": "Es tu clave de API: quien la tenga gasta tu presupuesto. No hace falta para entender el error.",
            "arreglo": "Quitarla, poner [CLAVE_OMITIDA] y, si se expuso, rotarla."
          }
        },
        {
          "tipo": "idea",
          "titulo": "¿Y con un agente?",
          "texto": [
            "Claude Code, el agente que trabaja en tu terminal sobre tus carpetas, puede instalar paquetes y ejecutar scripts por ti. Ahorra el ir y venir: lee el error, propone el comando, lo ejecuta y vuelve a probar. Compensa en tareas con varios pasos; para entender un error suelto basta el chat.",
            "Cuesta tokens y atención, porque cada instalación hay que supervisarla. Permisos que pedir: que <strong>te pregunte antes de instalar</strong>, que trabaje solo en la carpeta del proyecto y dentro de su entorno virtual, y que no instale paquetes que no conozcas."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Un agente arregla el error, con tu aprobación",
          "nodos": [
            [
              "Tú",
              "Supervisas"
            ],
            [
              "Agente",
              "Claude Code"
            ],
            [
              "Entorno virtual",
              "La cocina del proyecto"
            ],
            [
              "Registro",
              "El almacén"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Pides: «haz que el script funcione»",
              "Un encargo claro y acotado a la carpeta del proyecto."
            ],
            [
              1,
              2,
              "Ejecuta el script y lee «módulo no encontrado»",
              "Prueba dentro del entorno virtual, no en el ordenador general."
            ],
            [
              1,
              0,
              "Propone: pip install del paquete y espera tu visto bueno",
              "Aquí está tu control: aprobar o rechazar la instalación."
            ],
            [
              0,
              1,
              "Compruebas el nombre del paquete y lo apruebas",
              "Un nombre desconocido o raro: lo rechazas."
            ],
            [
              1,
              3,
              "El agente descarga el paquete",
              "Siempre del registro, con el nombre aprobado."
            ],
            [
              1,
              2,
              "Instala en el entorno, vuelve a ejecutar y te enseña la salida",
              "Tú verificas el resultado como siempre."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero escribe estas instrucciones para un agente que arregla un script. Tienen tres fallos de permisos.",
            "lineas": [
              "Haz que el script de limpieza funcione.",
              "Puedes instalar paquetes directamente sin preguntarme.",
              "Usa pip install en el Python general del ordenador.",
              "Si un paquete no existe, busca uno con nombre parecido e instálalo.",
              "Trabaja dentro de la carpeta del proyecto."
            ],
            "fallos": [
              [
                1,
                "Sin aprobación el agente instala lo que quiera, también un paquete engañoso.",
                "Pedir que muestre cada instalación y espere tu visto bueno."
              ],
              [
                2,
                "Instalar en el Python general afecta a todo el ordenador y a otros proyectos.",
                "Trabajar siempre dentro del entorno virtual del proyecto."
              ],
              [
                3,
                "Un nombre «parecido» es justo la puerta del typosquatting.",
                "Si el nombre no existe, que se detenga y te lo diga."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Un script reutilizable con entorno, requirements y README",
          "donde": "agente",
          "situacion": "Pides a Claude Code que prepare, en una carpeta nueva y vacía, el script de limpieza como proyecto mantenible. Un README es el archivo de instrucciones del proyecto: qué hace, cómo se instala y qué no se debe tocar. Los datos son ficticios.",
          "piezas": [
            [
              "Eres un desarrollador de Python cuidadoso. Crea un script reutilizable limpiar_exportacion.py que limpie una exportación de RR. HH. (CSV con id_empleado, fecha_alta y departamento). Antes de escribir código, dame el plan en cinco líneas y espera mi visto bueno.",
              "Fija el encargo y obliga a un plan antes de tocar archivos.",
              "El agente empieza con supuestos propios y tienes que deshacer lo que salga mal."
            ],
            [
              "ENTRADA Y SALIDA: lee el archivo que reciba como argumento y escribe uno nuevo con el sufijo _limpio; nunca modifiques el original. Muestra cuántas filas había, cuántas quedan y por qué se eliminó cada grupo.",
              "Protege el original y hace visible lo que el script elimina.",
              "Se pierden filas sin que nadie lo note."
            ],
            [
              "ENTORNO: crea un entorno virtual .venv en la carpeta del proyecto y trabaja solo dentro de él. Si basta con lo que trae Python, no instales nada. Antes de instalar un paquete, dime su nombre exacto y para qué, y espera mi aprobación.",
              "Cocina propia, mínimas dependencias y tu control sobre cada instalación.",
              "Instala varios paquetes en el Python general y no sabes cuáles."
            ],
            [
              "DEPENDENCIAS: genera requirements.txt con las versiones exactas que has probado (formato nombre==versión).",
              "Permite recrear el mismo entorno en otro ordenador.",
              "Dentro de seis meses «funcionaba» y nadie sabe con qué versiones."
            ],
            [
              "README.md de mantenimiento: qué hace, cómo crear el entorno y ejecutar el script en Windows y en macOS, qué columnas espera, cómo actualizar las dependencias y qué no se debe tocar.",
              "Quien herede el proyecto podrá mantenerlo sin llamarte.",
              "Funciona hoy y nadie sabe tocarlo mañana."
            ],
            [
              "PRUEBA Y LÍMITES: crea un CSV ficticio de 10 filas con duplicados y huecos, ejecuta el script y enséñame el resultado. No salgas de esta carpeta ni toques datos reales.",
              "Convierte «creo que está bien» en una comprobación que puedes repetir.",
              "Recibes un «ya está» sin pruebas."
            ]
          ],
          "descartado": [
            [
              "«Hazme un script que limpie mi Excel»",
              "No dice columnas, límites ni dónde instalar: el agente decide por ti."
            ],
            [
              "Dejarle instalar lo que quiera para ir más rápido",
              "Cada paquete es código ajeno: la velocidad no compensa perder el control."
            ],
            [
              "Pegar datos reales para probar",
              "La prueba no lo necesita; con datos ficticios el riesgo es cero."
            ]
          ],
          "verifica": [
            "Existe una carpeta .venv y el original no se ha modificado.",
            "requirements.txt tiene versiones exactas con ==.",
            "Has aprobado a mano cada instalación y conoces su nombre.",
            "El README explica cómo recrear el entorno y qué no tocar.",
            "La prueba con el CSV ficticio muestra filas antes y después."
          ]
        },
        {
          "tipo": "profesional",
          "titulo": "Un entorno por proyecto y versiones fijadas",
          "texto": [
            "La guía oficial de empaquetado de Python recomienda trabajar con un entorno virtual por proyecto y describe cómo instalar los paquetes de una lista con <code>pip install -r requirements.txt</code>. Así el proyecto se puede recrear en otro ordenador.",
            "Un equipo serio añade a eso un hábito: antes de incorporar un paquete nuevo, alguien lo mira. No es burocracia: es la forma de saber qué código ajeno corre con vuestros datos."
          ],
          "fuente": {
            "nombre": "Python Packaging User Guide · Installing packages",
            "url": "https://packaging.python.org/en/latest/tutorials/installing-packages/",
            "oficial": true
          },
          "aprende": [
            "Un entorno virtual por proyecto evita que se pisen las versiones.",
            "requirements.txt con versiones exactas es la lista que permite repetir el entorno.",
            "Un entorno no se copia: se recrea desde la lista."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Finanzas · Claude Code ha ejecutado tu script, ha visto un error de módulo y te propone instalar «datos-magicos» para solucionarlo. Tú no conoces ese paquete.",
            "datos": [
              [
                "Propuesta",
                "pip install datos-magicos"
              ],
              [
                "Origen del nombre",
                "El agente lo ha deducido del error"
              ],
              [
                "Entorno",
                "El virtual del proyecto"
              ],
              [
                "Datos",
                "Cifras ficticias de prueba"
              ]
            ],
            "o": [
              [
                "Aprobar: el agente sabrá lo que hace",
                false,
                "El agente puede equivocarse de nombre; aprobar sin mirar quita el único control que tienes."
              ],
              [
                "Comprobar el nombre y la ficha del paquete en el registro, preguntar al agente por qué lo necesita y aprobar solo si cuadra",
                true,
                "Es el paso humano que evita instalar un nombre engañoso."
              ],
              [
                "Pedirle que lo instale en el Python general para que no estorbe",
                false,
                "Mezcla un paquete desconocido con el resto de tu ordenador."
              ]
            ],
            "experto": "El agente propone y tú decides. Un paquete que no conoces se mira antes de instalar, también cuando lo sugiere una IA."
          }
        }
      ]
    }
  ],
  "test": [
    {
      "tipo": "clasificar",
      "p": "¿Qué es cada cosa en la cocina de la programación?",
      "cajas": [
        "Programa",
        "Script",
        "Librería o paquete",
        "SDK"
      ],
      "items": [
        [
          "Power BI Desktop",
          0,
          "Un restaurante entero, que funciona solo."
        ],
        [
          "Un archivo de texto con 30 líneas que lanzas tú desde la terminal",
          1,
          "Una receta corta que ejecutas cuando la necesitas."
        ],
        [
          "Una caja de herramientas de código para leer tablas, publicada para todo el mundo",
          2,
          "Código reutilizable de otros, que se reparte como paquete."
        ],
        [
          "La librería oficial del proveedor para usar su servicio desde tu código",
          3,
          "Es lo que define a un SDK: hecho para usar su API."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un compañero te dice que su script «necesita el intérprete». ¿Qué quiere decir?",
      "o": [
        [
          "Que necesita un programa que lo traduzca a otro idioma humano",
          false,
          "El intérprete no traduce a idiomas humanos: lee y ejecuta el código."
        ],
        [
          "Que necesita instalado el programa que lee el código del script y lo ejecuta línea a línea",
          true,
          "Es el cocinero que lee la receta."
        ],
        [
          "Que necesita internet siempre",
          false,
          "Un script puede funcionar sin conexión; eso depende de lo que haga."
        ]
      ]
    },
    {
      "tipo": "ordenar",
      "p": "Educación · Vas a ejecutar el script de una academia ficticia con un proyecto nuevo. Ordena los pasos.",
      "pasos": [
        [
          "Creas el entorno virtual",
          "Primero la cocina propia del proyecto."
        ],
        [
          "Lo activas",
          "Para trabajar dentro de ella."
        ],
        [
          "Instalas los paquetes con pip install -r requirements.txt",
          "La lista de la compra reconstruye el entorno."
        ],
        [
          "Ejecutas el script con datos ficticios",
          "Solo cuando todo está preparado."
        ],
        [
          "Compruebas la salida contra el original",
          "Verificar antes de ampliar."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Quieres instalar un paquete de JavaScript. ¿Con qué gestor?",
      "o": [
        [
          "pip",
          false,
          "pip es el gestor de Python."
        ],
        [
          "El navegador",
          false,
          "El navegador abre páginas; no gestiona paquetes de tu proyecto."
        ],
        [
          "npm",
          true,
          "Es el registro y el gestor de paquetes de JavaScript."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "Finanzas · ¿Qué línea de este requirements.txt es una alarma?",
      "lineas": [
        "limpiadatos==1.4.0",
        "tablasfaciles==2.3.1",
        "graficos-ejemplo==0.9.2",
        "limpiadatoss==0.1.0"
      ],
      "fallo": 3,
      "porque": "«limpiadatoss» tiene una letra de más: puede ser un error o un nombre engañoso.",
      "arreglo": "Comprobar el nombre exacto en el registro y quitarla si no la reconoces."
    },
    {
      "tipo": "escenario",
      "p": "RR. HH. · Te recomiendan un paquete que lleva tres años sin actualizarse, sin repositorio visible. Hay otra librería que ya usas y hace lo mismo.",
      "datos": [
        [
          "Mantenimiento",
          "Tres años sin cambios"
        ],
        [
          "Repositorio",
          "No visible"
        ],
        [
          "Alternativa",
          "La que ya usas, conocida"
        ],
        [
          "Datos",
          "Exportaciones del sistema de RR. HH."
        ]
      ],
      "o": [
        [
          "Usar la que ya tienes y no instalar el paquete dudoso",
          true,
          "Sin mantenimiento ni repositorio y con alternativa conocida, el riesgo no compensa."
        ],
        [
          "Instalarlo directamente con tus datos reales",
          false,
          "Instalar es ejecutar código ajeno; con datos reales, peor aún."
        ],
        [
          "Instalarlo en el Python general por si acaso",
          false,
          "Un paquete que no conoces no se mezcla con el resto de tu ordenador."
        ]
      ],
      "experto": "Cada paquete es una dependencia que vigilas. Si hay alternativa conocida, mejor no sumar riesgo."
    },
    {
      "tipo": "elegir",
      "p": "Marketing · ¿Qué hace por ti el SDK de Anthropic frente a escribir la petición a mano?",
      "o": [
        [
          "Cambia el modelo y decide qué pregunta hacer",
          false,
          "La pregunta y el modelo los eliges tú."
        ],
        [
          "Monta la petición con la clave y el formato, y te entrega la respuesta ordenada",
          true,
          "Resuelve las partes repetitivas; tú te quedas con la lógica."
        ],
        [
          "Hace que ya no necesites la clave de API",
          false,
          "Sigue haciendo falta; el SDK la lee de la variable de entorno."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "RR. HH. · ¿SDK de Anthropic o Agent SDK?",
      "cajas": [
        "SDK de Anthropic (anthropic)",
        "Agent SDK (claude-agent-sdk)"
      ],
      "items": [
        [
          "Un script que resume cada comentario de una encuesta con una llamada por fila",
          0,
          "Una llamada concreta dentro de tu programa."
        ],
        [
          "Un agente que explora una carpeta, comprueba cosas y decide sus pasos solo",
          1,
          "Agente con herramientas: el motor de Claude Code como librería."
        ],
        [
          "Una función que traduce un texto con una llamada",
          0,
          "Una sola llamada: el SDK de Anthropic basta."
        ],
        [
          "Un proceso nocturno con permisos y herramientas que revisa archivos sin supervisión",
          1,
          "Es un agente desatendido: Agent SDK, con permisos mínimos."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Al ejecutar tu script sale «ModuleNotFoundError: No module named 'tablasfaciles'». ¿Qué compruebas primero?",
      "o": [
        [
          "Que el archivo de datos tenga más filas",
          false,
          "El error no habla de los datos, sino de un módulo."
        ],
        [
          "Que el script tenga una línea más",
          false,
          "No hay una línea que falte; falta un módulo en el entorno."
        ],
        [
          "Que el entorno virtual esté activado y que el paquete esté instalado en él",
          true,
          "La causa más habitual: la caja existe, pero no en esa cocina."
        ]
      ]
    },
    {
      "tipo": "auditar",
      "p": "Finanzas · Un compañero te pasa un script y un requirements.txt. Hay tres fallos.",
      "lineas": [
        "requirements.txt: limpiadatos",
        "script: client = anthropic.Anthropic(api_key=\"sk-ant-xxxxxxxx\")",
        "script: for f in glob.glob(\"C:/Users/*/Documents/*.pdf\"): ...",
        "script: print(message.content)"
      ],
      "fallos": [
        [
          0,
          "Sin versión fijada: mañana puede instalarse otra distinta y cambiar el comportamiento.",
          "Fijar la versión probada con == en requirements.txt."
        ],
        [
          1,
          "La clave está escrita dentro del script: se filtra con el archivo.",
          "Leerla de la variable de entorno y rotar la expuesta."
        ],
        [
          2,
          "Recorre los documentos de todos los usuarios del equipo: toca muchos más datos de los necesarios.",
          "Limitar a una carpeta de entrada concreta y revisarla antes."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "RR. HH. · Quieres que Claude Code te arregle un script que falla por un paquete que falta.",
      "datos": [
        [
          "Entorno",
          "El virtual del proyecto"
        ],
        [
          "Datos",
          "Una exportación ficticia"
        ],
        [
          "Riesgo",
          "Que instale paquetes que no conoces"
        ],
        [
          "Objetivo",
          "Que el script funcione y quede documentado"
        ]
      ],
      "o": [
        [
          "Darle permiso para instalar lo que quiera, para ir más rápido",
          false,
          "Sin tu aprobación, un paquete engañoso entra sin que lo veas."
        ],
        [
          "Que trabaje solo en la carpeta y el entorno del proyecto y que te pida aprobación antes de cada instalación",
          true,
          "Acota dónde actúa y mantiene tu control sobre el código ajeno."
        ],
        [
          "Pedirle que instale en el Python general para no tener que activar el entorno",
          false,
          "Afecta a todo el ordenador y a otros proyectos."
        ]
      ],
      "experto": "Un agente ahorra pasos, pero el control de lo que entra sigue siendo tuyo: permisos acotados y aprobación de cada instalación."
    },
    {
      "tipo": "elegir",
      "p": "¿Para qué sirve escribir «==1.4.0» en una línea de requirements.txt?",
      "o": [
        [
          "Para fijar exactamente la versión probada y recrear el mismo entorno",
          true,
          "Dos «igual» significan esta versión y no otra."
        ],
        [
          "Para que se instale siempre la versión más nueva",
          false,
          "Eso es lo contrario de fijar: la versión nueva puede cambiar cosas."
        ],
        [
          "Para que el paquete sea de confianza",
          false,
          "La versión fijada da repetibilidad, no seguridad."
        ]
      ]
    }
  ],
  "hazlo": {
    "titulo": "Entiende y revisa un script antes de ejecutarlo",
    "minutos": 20,
    "enunciado": "Elige un script de Python de unas 20 líneas (uno inventado vale; no uses datos reales). Pide a Claude que lo explique línea a línea, evalúa uno de sus paquetes con los criterios de mantenimiento, licencia, descargas y permisos, y escribe tu veredicto: ejecutar, ejecutar con cambios o no ejecutar.",
    "prompt": "Actúa como un revisor de seguridad de software que explica con paciencia. Hablo contigo como alguien que empieza de cero.\n\nCONTEXTO: [qué hace el script según su autor y para qué lo quiero en mi trabajo, sin datos reales]\n\n[pega aquí el script y su requirements.txt]\n\nTAREA:\n1. Explica el script línea a línea, con la analogía de la receta.\n2. Tabla de lo que lee, lo que escribe, a qué direcciones se conecta y qué comandos ejecuta.\n3. Para cada paquete: qué es, si el nombre es el oficial y qué debo mirar yo en su página (mantenimiento, licencia, descargas, permisos).\n4. Veredicto: ejecutar con datos ficticios, ejecutar con cambios (cuáles) o no ejecutar.\n\nLÍMITES: NO ejecutes nada. No inventes lo que no ves en el código; marca [HIPÓTESIS] lo que no puedas saber.\nVERIFICACIÓN: termina con tres comprobaciones que yo pueda hacer.",
    "donde": "chat",
    "debeSalir": [
      "Una explicación línea a línea que puedas seguir sin saber programar.",
      "Una tabla con lo que lee, escribe y a dónde se conecta.",
      "Cada paquete con su comprobación pendiente y una señal de alarma si la hay.",
      "Un veredicto con motivo.",
      "Tres comprobaciones que puedes hacer tú."
    ],
    "rubrica": [
      [
        "Datos protegidos",
        "Pega datos reales o rutas con nombres de personas.",
        "Usa un script y datos inventados.",
        "Y revisa la respuesta para comprobar que Claude no repite datos sensibles."
      ],
      [
        "Comprensión",
        "Copia la explicación sin entenderla.",
        "Explica con sus palabras qué lee, qué escribe y qué librerías usa.",
        "Y contrasta las afirmaciones de Claude con el propio código."
      ],
      [
        "Evaluación de paquetes",
        "Se fía del nombre y de las descargas.",
        "Comprueba mantenimiento, licencia, descargas y origen en la página del paquete.",
        "Y busca una alternativa que evite instalarlo."
      ],
      [
        "Veredicto",
        "Dice «parece bien».",
        "Decide ejecutar, cambiar o rechazar, con motivo.",
        "Y define cómo probarlo: entorno aparte, datos ficticios y qué verificará."
      ]
    ]
  },
  "profundizar": [
    {
      "titulo": "Python · venv (entornos virtuales)",
      "url": "https://docs.python.org/3/library/venv.html",
      "oficial": true,
      "minutos": 10,
      "busca": "Cómo se crea y se activa un entorno en Windows y en macOS o Linux."
    },
    {
      "titulo": "Python Packaging User Guide · Installing packages",
      "url": "https://packaging.python.org/en/latest/tutorials/installing-packages/",
      "oficial": true,
      "minutos": 15,
      "busca": "pip, requirements.txt y por qué se recomienda un entorno por proyecto."
    },
    {
      "titulo": "pip · documentación oficial",
      "url": "https://pip.pypa.io/en/stable/",
      "oficial": true,
      "minutos": 10,
      "busca": "Las órdenes install, list y show, y cómo se fija una versión."
    },
    {
      "titulo": "npm · documentación oficial",
      "url": "https://docs.npmjs.com/",
      "oficial": true,
      "minutos": 10,
      "busca": "Qué es el registro, qué hace npm install y qué guarda el archivo package.json."
    },
    {
      "titulo": "SDK de Anthropic para Python · repositorio oficial",
      "url": "https://github.com/anthropics/anthropic-sdk-python",
      "oficial": true,
      "minutos": 15,
      "busca": "Cómo se instala, de dónde toma la clave y un ejemplo mínimo de llamada."
    },
    {
      "titulo": "Claude Code · documentación oficial",
      "url": "https://code.claude.com/docs/en/overview",
      "oficial": true,
      "minutos": 15,
      "busca": "Cómo pide permiso antes de ejecutar comandos y cómo se acotan sus permisos."
    },
    {
      "youtube": "A-iKX8Shge4",
      "titulo": "Vídeo · Framework vs Librería - La mejor explicación en español (EDteam)",
      "busca": "Quién llama a quién: la diferencia entre usar una librería y trabajar dentro de un framework, con ejemplos. El vídeo de la lección explica el SDK en dos minutos; este amplía las librerías.",
      "oficial": false
    },
    {
      "youtube": "pSiPhHBw9yo",
      "titulo": "Vídeo · Por qué y cómo crear Ambientes Virtuales de Python usando venv y conda (Codigo Maquina)",
      "busca": "Opcional. Mira solo la parte de venv: por qué cada proyecto tiene su propio entorno virtual para instalar paquetes sin romper otros. Va con la idea de instalar sin riesgos.",
      "oficial": false
    }
  ],
  "glosario": [
    [
      "Programa (program)",
      "Software completo que funciona solo, como Excel o Power BI: el restaurante."
    ],
    [
      "Script",
      "Archivo de texto con instrucciones que ejecutas tú para una tarea: la receta."
    ],
    [
      "Lenguaje (programming language)",
      "El idioma en que se escribe un script, como Python o JavaScript."
    ],
    [
      "Intérprete (interpreter)",
      "Programa que lee un script y lo ejecuta línea a línea: el cocinero."
    ],
    [
      "Terminal",
      "Pantalla de texto donde escribes órdenes y ves respuestas."
    ],
    [
      "Argumento (argument)",
      "Dato extra que le das a un script al lanzarlo, como el archivo a limpiar."
    ],
    [
      "Librería (library)",
      "Código reutilizable escrito por otros para una tarea concreta: la caja de herramientas."
    ],
    [
      "Paquete (package)",
      "La librería empaquetada para repartirse; se descarga con pip o npm."
    ],
    [
      "Registro (registry)",
      "Almacén público de paquetes: PyPI para Python y npm para JavaScript."
    ],
    [
      "Gestor de paquetes",
      "Herramienta que descarga e instala paquetes: pip en Python y npm en JavaScript."
    ],
    [
      "Dependencia (dependency)",
      "Librería que otra necesita para funcionar, cada una con su versión."
    ],
    [
      "Versión (version)",
      "Número que identifica el estado de un paquete, como 1.4.0."
    ],
    [
      "Entorno virtual (venv)",
      "Carpeta propia de un proyecto donde se instalan solo sus paquetes."
    ],
    [
      "requirements.txt",
      "Lista de paquetes y versiones de un proyecto de Python."
    ],
    [
      "Typosquatting",
      "Publicar un paquete con nombre casi idéntico a uno conocido esperando una equivocación."
    ],
    [
      "Repositorio (repository)",
      "Carpeta pública donde el autor guarda el código de un paquete."
    ],
    [
      "SDK (Software Development Kit)",
      "Librería oficial del proveedor para usar su API en pocas líneas."
    ],
    [
      "Agent SDK",
      "Librería (claude-agent-sdk) con el motor de Claude Code para montar agentes propios."
    ],
    [
      "Traza (traceback)",
      "El recorrido del error: la última línea dice qué falla y las de arriba, dónde."
    ],
    [
      "Módulo (module)",
      "Pieza de código que un script importa; cada librería se compone de módulos."
    ]
  ],
  "repaso": [
    [
      "¿Qué diferencia hay entre un programa y un script?",
      "Un programa es un software completo que funciona solo; un script es un archivo de texto corto con instrucciones que ejecutas tú."
    ],
    [
      "¿Qué hace el intérprete?",
      "Lee el script y lo ejecuta línea a línea. Cada lenguaje tiene el suyo."
    ],
    [
      "¿Qué son pip y npm?",
      "Gestores de paquetes que descargan e instalan librerías de sus registros: pip para Python (PyPI) y npm para JavaScript."
    ],
    [
      "¿Para qué sirve un entorno virtual y un requirements.txt?",
      "El entorno aísla los paquetes de cada proyecto; requirements.txt lista paquetes y versiones para recrear el mismo entorno."
    ],
    [
      "¿Qué miras antes de instalar un paquete de terceros?",
      "Mantenimiento, licencia, descargas y permisos, más el nombre exacto y el repositorio; y pruebas en un entorno aparte."
    ],
    [
      "¿Qué es un SDK y en qué se diferencia del Agent SDK?",
      "Un SDK es la librería oficial para usar una API (anthropic hace llamadas); el Agent SDK (claude-agent-sdk) monta agentes que trabajan solos."
    ],
    [
      "¿Cómo lees un error de «módulo no encontrado»?",
      "De abajo arriba: dice qué módulo falta. Lo habitual es que el paquete no esté en el entorno activo o que este no esté activado."
    ],
    [
      "¿Qué permisos pides a un agente que instala paquetes?",
      "Que pregunte antes de instalar, que trabaje solo en la carpeta y el entorno del proyecto y que no instale paquetes desconocidos."
    ]
  ],
  "fuentes": [
    [
      "Claude Agent SDK · Overview",
      "https://code.claude.com/docs/en/agent-sdk/overview"
    ],
    [
      "Claude Agent SDK · Quickstart",
      "https://code.claude.com/docs/en/agent-sdk/quickstart"
    ],
    [
      "Claude Platform · SDKs, CLI y librerías",
      "https://platform.claude.com/docs/en/cli-sdks-libraries/overview"
    ],
    [
      "Claude Platform · Python SDK",
      "https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python"
    ],
    [
      "Claude Platform · API overview",
      "https://platform.claude.com/docs/en/api/overview"
    ],
    [
      "Python · venv, entornos virtuales",
      "https://docs.python.org/3/library/venv.html"
    ],
    [
      "Python Packaging User Guide · Installing packages",
      "https://packaging.python.org/en/latest/tutorials/installing-packages/"
    ],
    [
      "SDK de Anthropic para Python (GitHub)",
      "https://github.com/anthropics/anthropic-sdk-python"
    ]
  ]
};
