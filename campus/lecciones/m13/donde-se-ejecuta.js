// Tema 2.6 (módulo 13, id 13-06) · Dónde se ejecuta cada cosa: tu equipo, el navegador, un servidor o la nube — FORMATO v10 (rehecho el 2026-12-11; plan docs/plan-estudios-v9.md y docs/guia-redaccion.md).
// Cuatro lecciones: los cuatro sitios, dónde corre cada pieza de Claude, qué sale de tu equipo (datos de personas) y cómo decidir dónde poner una herramienta interna.
// Analogía única: la cocina (tu equipo = cocinar en casa; navegador = tu mesa; servidor de la empresa = el comedor con cocina propia; nube = pedir a un proveedor que cocina por ti).
// Casos: RR. HH. (panel de rotación), finanzas (informe de cartera), educación y consultoría, con datos ficticios. Enlaza con 2.1 (navegador, servidor), 2.2 (formatos), 2.3 (API), 2.4 (script, SDK) y 2.5 (Git y GitHub).
// Fuentes verificadas el 2026-12-09:
// - NIST SP 800-145 (csrc.nist.gov/pubs/sp/800/145/final): la nube es un modelo de acceso por red, a demanda, a un conjunto compartido de recursos
//   configurables (redes, servidores, almacenamiento, aplicaciones y servicios) que se aprovisionan y liberan con poco esfuerzo; tres modelos de servicio (SaaS, PaaS, IaaS).
// - Claude Code · Data usage (code.claude.com/docs/en/data-usage): «Claude Code runs locally»; para hablar con el modelo envía por la red los prompts del
//   usuario y las salidas del modelo (TLS 1.2+); conservación en planes comerciales (Team, Enterprise y API): 30 días estándar y cero retención para
//   cuentas cualificadas de Claude for Enterprise (no incluida en el plan estándar); las transcripciones de sesión se guardan en local en
//   ~/.claude/projects/ durante 30 días por defecto; las sesiones en la nube (cloud sessions) corren en máquinas virtuales gestionadas por Anthropic.
// - Claude Code · Security (code.claude.com/docs/en/security): modo manual con permisos de solo lectura al inicio; pide permiso para leer o escribir
//   fuera de la carpeta de trabajo; las sesiones en la nube usan una máquina virtual aislada de Anthropic.
// - Claude Platform Docs · Code execution tool (platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool): contenedor aislado sin acceso a internet;
//   datos del contenedor retenidos hasta 30 días (no elegible para cero retención de datos).
// - Claude Help Center · Artifacts (support.claude.com/en/articles/9487310): cuando un artefacto llama a Claude, «la app se ejecuta en la infraestructura
//   de Anthropic» y cada persona entra con su cuenta; puede guardar datos entre sesiones (personales o compartidos; 100 MB y 25.000 documentos por defecto);
//   conviene comprobar si usa almacenamiento compartido antes de escribir algo sensible. NO se afirma que el artefacto «corra en el navegador» (esa página no lo dice):
//   solo que se ve en el navegador; por eso el tema no lo afirma.
// - MDN · Overview of HTTP (developer.mozilla.org/en-US/docs/Web/HTTP/Overview): modelo cliente-servidor; el navegador inicia siempre la petición.
// Managed Agents (referencia oficial de la API, consultada el 2026-12-11): beta; Anthropic ejecuta el bucle del agente y aloja su espacio de trabajo
//   por sesión. En el tema se nombran en una frase, sin cifras ni plazos. Enlaces de «Para profundizar» comprobados (200) el 2026-12-11.
// Vídeo (oEmbed verificado el 2026-12-11, docs/videos-recomendados.md): canal de AWS, marcado como no oficial para este máster.
window.LECCIONES_V5['13-06'] = {
  "id": "13-06",
  "modulo": "13",
  "orden": 6,
  "formato": 10,
  "etiqueta": "2.6",
  "revisado": "2026-12-10T23:30:00Z",
  "titulo": "Dónde se ejecuta cada cosa: tu equipo, el navegador, un servidor o la nube",
  "subtitulo": "Saber dónde corre cada pieza y a quién llegan los datos es lo primero que te preguntará seguridad, y lo que separa «tengo un script» de «tengo una solución»",
  "minutos": 55,
  "dominios": [
    "D1",
    "D5"
  ],
  "portada": {
    "podras": [
      "Decir en qué sitio corre cada pieza: tu equipo, el navegador, un servidor de tu empresa o los ordenadores de un proveedor en internet.",
      "Explicar dónde corre cada parte de Claude y qué datos salen de tu equipo en cada caso.",
      "Preparar las preguntas para TI y protección de datos antes de llevar una herramienta a la intranet.",
      "Elegir dónde poner una herramienta interna comparando coste, mantenimiento y riesgo."
    ],
    "porque": "Cuando una herramienta toca datos de personas, lo primero que preguntan seguridad y TI es dónde corre cada pieza y a quién llegan los datos. Quien lo sabe contestar con un esquema consigue permisos; quien solo dice «está en internet» se queda esperando.",
    "requisitos": [
      "Los temas 2.1 a 2.5 (navegador y servidor, formatos, API, script y SDK, Git y GitHub).",
      "Ningún conocimiento previo de redes ni de seguridad."
    ],
    "proyecto": "Al terminar tendrás el esquema «dónde está cada cosa» de una herramienta de RR. HH. y la lista de preguntas para TI. Es la base para presentar con seguridad cualquier pieza del Copiloto de People Analytics."
  },
  "lecciones": [
    {
      "id": "l1",
      "titulo": "Los cuatro sitios",
      "minutos": 13,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Cuatro cocinas posibles",
          "texto": [
            "En 2.1 viste que el navegador pide y el servidor sirve. Ahora la pregunta es otra: ¿en qué ordenador se hace el trabajo? Decimos que algo <strong>se ejecuta</strong> (<em>runs</em>) en el sitio donde funciona de verdad el programa.",
            "Hay cuatro sitios posibles: tu equipo, el navegador, un servidor de tu empresa y la <strong>nube</strong> (<em>cloud</em>), que son ordenadores de un proveedor que alquilas por internet. Cada uno es una cocina distinta. Entre ellos no cambia la comida, sino quién cocina y quién ve los ingredientes."
          ],
          "visual": {
            "tipo": "tarjetas",
            "numeros": false,
            "items": [
              [
                "Tu equipo",
                "Cocinar en casa: el trabajo ocurre en tu ordenador."
              ],
              [
                "El navegador",
                "Tu mesa: el código de una página se ejecuta en tu pestaña."
              ],
              [
                "Un servidor de tu empresa",
                "El comedor con cocina propia: lo mantiene TI."
              ],
              [
                "La nube de un proveedor",
                "Pedir a un proveedor que cocine por ti: alquilas su cocina."
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿En qué sitio se ejecuta cada cosa?",
            "cajas": [
              "Tu equipo",
              "El navegador",
              "Servidor de tu empresa",
              "Nube de un proveedor"
            ],
            "items": [
              [
                "Un script de Python que lanzas sobre un CSV de tu disco",
                0,
                "El trabajo ocurre en tu ordenador: es cocinar en casa."
              ],
              [
                "El gráfico que se dibuja en tu pestaña al abrir un informe",
                1,
                "El código de la página se ejecuta en tu navegador."
              ],
              [
                "El cálculo mensual que TI deja programado en su máquina de la oficina",
                2,
                "Es un servidor que mantiene tu empresa."
              ],
              [
                "Una IA a la que llamas por internet y que alquila un proveedor",
                3,
                "Es la cocina de un proveedor, que usas por red."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Tu equipo y tu navegador",
          "texto": [
            "Cuando lanzas un script o abres un Excel de tu disco, el trabajo ocurre en <em>tu equipo</em>, que en informática se llama <strong>local</strong> (<em>local</em>). Los datos no salen de tu disco salvo que tú los mandes fuera. A cambio, el mantenimiento es tuyo: si el portátil se pierde, se pierde el trabajo.",
            "El navegador también ejecuta cosas: el código de una página corre dentro de tu pestaña, con permisos limitados. Lo que ves puede venir de otro sitio, pero lo que hace la página en tu pantalla ocurre en tu ordenador."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "El servidor de tu empresa y la nube",
          "texto": [
            "Un servidor de tu empresa es un ordenador siempre encendido que mantiene TI. La nube es lo mismo en casa de un proveedor: alquilas su cocina y pagas por uso, sin ver el ordenador. Ojo: «en la nube» no dice de quién es ni dónde está.",
            "Cuanto más te dan hecho, menos trabajas y menos controlas. Alquilar un servidor vacío te obliga a mantenerlo; usar una aplicación ya hecha, no."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Sitio",
              "Quién lo mantiene",
              "Dónde están los datos"
            ],
            "filas": [
              [
                "Tu equipo",
                "Tú",
                "En tu disco"
              ],
              [
                "Navegador",
                "Quien hizo la página",
                "Donde esté la página; en tu pantalla solo se ven"
              ],
              [
                "Servidor de tu empresa",
                "TI",
                "En tu empresa"
              ],
              [
                "Nube de un proveedor",
                "El proveedor y tú, según el contrato",
                "En su centro de datos: pregunta cuál"
              ]
            ]
          }
        },
        {
          "tipo": "animacion",
          "titulo": "Abrir un informe de RR. HH., paso a paso",
          "nodos": [
            [
              "Tu navegador",
              "Tu mesa"
            ],
            [
              "Servidor de tu empresa",
              "El comedor"
            ],
            [
              "Nube de un proveedor",
              "El catering"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Petición: «dame el informe de rotación»",
              "El navegador siempre empieza, como viste en 2.1."
            ],
            [
              1,
              2,
              "El servidor pide a un servicio de la nube las cifras agregadas",
              "Parte del trabajo se encarga fuera, a un proveedor."
            ],
            [
              2,
              1,
              "La nube devuelve las cifras",
              "Los datos viajan ahora de vuelta al servidor."
            ],
            [
              1,
              0,
              "Respuesta: la página, y el navegador la pinta",
              "En tu pantalla se ve el informe; los datos están en el servidor y en la nube, no en tu disco."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Abres desde tu pantalla un Excel guardado en SharePoint. ¿Dónde están los datos?",
            "o": [
              [
                "En tu equipo, porque lo ves en tu pantalla",
                false,
                "Lo que ves no es lo que se guarda: tu pantalla solo lo enseña."
              ],
              [
                "En la nube de tu proveedor de oficina, aunque lo veas en tu pantalla",
                true,
                "Los datos están donde se guardan, no donde los miras."
              ],
              [
                "En ningún sitio hasta que lo descargas",
                false,
                "El archivo existe y se guarda en servidores aunque no lo descargues."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Los datos están donde se guardan",
          "texto": [
            "Esta es la regla que más te servirá: <em>los datos están donde se guardan</em>, no donde los miras ni donde se ejecuta el programa. Un script local puede leer un archivo de la nube; un informe en tu pantalla puede salir de un servidor lejano.",
            "Por eso, ante cualquier herramienta, haces dos preguntas separadas: ¿dónde corre el programa? y ¿dónde quedan los datos? Casi todos los errores de seguridad nacen de mezclarlas."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Un compañero dibuja el mapa de una herramienta. ¿Qué línea mezcla dónde corre el programa con dónde están los datos?",
            "lineas": [
              "El informe lo calcula un servidor de TI cada lunes.",
              "El archivo con las bajas está en una carpeta compartida de la empresa.",
              "Los datos están en mi equipo porque veo el informe en mi pantalla.",
              "La página dibuja el gráfico en la pestaña del navegador."
            ],
            "fallo": 2,
            "porque": "Ver algo en pantalla no dice dónde se guarda: el informe puede venir de un servidor.",
            "arreglo": "Separar las dos preguntas: el programa corre en el navegador y los datos están en el servidor."
          }
        },
        {
          "tipo": "video",
          "youtube": "tK3fWxEiCsE",
          "titulo": "¿Qué es un servidor, en realidad?",
          "canal": "AWS Developers LATAM",
          "idioma": "es",
          "oficial": false,
          "porque": "que un servidor es un ordenador como el tuyo, pensado para estar siempre encendido y atender a otros. Piensa en cuál de los cuatro sitios de esta lección sería cada ejemplo."
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Finanzas · Un analista ficticio quiere que su informe de cartera se actualice cada mañana sin que él lo lance. Hoy lo hace con un script en su portátil.",
            "datos": [
              [
                "Hoy",
                "Script en el portátil, lanzado a mano"
              ],
              [
                "Quiere",
                "Que corra cada mañana aunque el portátil esté apagado"
              ],
              [
                "Datos",
                "Cifras agregadas de la cartera, sin clientes"
              ],
              [
                "Dudas",
                "No sabe qué sitio elegir"
              ]
            ],
            "o": [
              [
                "Dejar el portátil encendido por la noche",
                false,
                "Depende de un equipo personal que se apaga, se pierde o se va con la persona."
              ],
              [
                "Pedir a TI que lo ejecute en un servidor de la empresa o en un servicio en la nube aprobado",
                true,
                "Un proceso que se repite necesita un sitio siempre encendido y con responsable."
              ],
              [
                "Subirlo a la cuenta personal de un proveedor gratuito",
                false,
                "Saca datos de la empresa a un sitio sin contrato ni responsable."
              ]
            ],
            "experto": "Lo que se repite solo no vive en un portátil: va a un sitio siempre encendido, con cuenta de servicio y un responsable."
          }
        }
      ]
    },
    {
      "id": "l2",
      "titulo": "Dónde corre cada pieza de Claude",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "El modelo siempre piensa en la nube",
          "texto": [
            "Hay una regla que no cambia: el <strong>modelo</strong> de Claude, el programa que «piensa» y escribe las respuestas, corre en la nube de Anthropic. Nunca en tu equipo. Lo que cambia entre herramientas es dónde corre todo lo demás.",
            "En <strong>claude.ai</strong> todo está en la nube: tu navegador solo enseña la pantalla y la conversación vive en los servidores de Anthropic. Por eso lo que escribes allí sale de tu equipo."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Dónde está cada cosa cuando usas claude.ai?",
            "cajas": [
              "Tu equipo",
              "La nube de Anthropic"
            ],
            "items": [
              [
                "La pantalla de la conversación que ves",
                0,
                "Es solo la pantalla de tu navegador."
              ],
              [
                "El modelo que redacta la respuesta",
                1,
                "El modelo corre siempre en la nube de Anthropic."
              ],
              [
                "Un script de Python tuyo",
                0,
                "Corre donde tú lo lances: en tu equipo."
              ],
              [
                "La conversación guardada",
                1,
                "Vive en los servidores de Anthropic."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Un artefacto",
          "texto": [
            "Un <strong>artefacto</strong> (<em>artifact</em>) es una pequeña página o aplicación que Claude crea y te enseña al lado del chat. La ves en tu navegador. Cuando esa página llama a Claude, esa parte corre en la infraestructura de Anthropic y cada persona entra con su cuenta.",
            "Un artefacto puede guardar datos entre sesiones, personales o compartidos. Antes de escribir algo sensible, comprueba si usa almacenamiento compartido: ahí lo verían otras personas."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Claude Code: corre aquí, piensa allí",
          "texto": [
            "<strong>Claude Code</strong> es la versión de Claude que trabaja sobre los archivos de una carpeta de tu equipo; se estudia en el bloque 5. El programa corre en tu ordenador y lee tus archivos allí. Pero para pensar envía por la red tus mensajes y lo que ha leído al modelo de la nube.",
            "Por eso «corre en local» no significa «nada sale». Sale lo que escribes y lo que lee, cifrado en el trayecto. Además, las transcripciones de cada sesión se guardan también en tu disco, 30 días por defecto."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Claude Code, paso a paso",
          "nodos": [
            [
              "Tú",
              "En tu equipo"
            ],
            [
              "Claude Code",
              "Programa en tu equipo"
            ],
            [
              "Modelo",
              "Nube de Anthropic"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Pides: «resume este CSV de ejemplo»",
              "Escribes en tu equipo; todavía no ha salido nada."
            ],
            [
              1,
              2,
              "Envía tu mensaje y el contenido del archivo que ha leído",
              "Aquí está el cruce: lo que Claude lee viaja por internet, cifrado."
            ],
            [
              2,
              1,
              "El modelo devuelve su respuesta y lo que propone hacer",
              "La nube piensa, pero no toca tus archivos."
            ],
            [
              1,
              0,
              "Te pide permiso antes de cambiar o ejecutar algo",
              "La acción ocurre en tu equipo y tú la apruebas."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Un compañero dice: «Claude Code corre en mi portátil, así que mis archivos no salen de él». ¿Qué le contestas?",
            "o": [
              [
                "Es correcto: si corre en local, nada sale",
                false,
                "El programa es local, pero lo que lee y escribes viaja al modelo en la nube."
              ],
              [
                "Solo sale lo que escribes en el chat, no lo que lee",
                false,
                "También sale el contenido de los archivos que lee: viaja al modelo para que pueda responder."
              ],
              [
                "El programa corre en tu equipo, pero lo que escribes y lo que lee viaja al modelo; por eso se limita la carpeta y se evitan datos que no hacen falta",
                true,
                "Es lo que dice la documentación oficial de Claude Code."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Un script tuyo y una app desplegada",
          "texto": [
            "Un script que lanzas tú corre en tu equipo; si llama a la API (2.3), el texto viaja al modelo en la nube. Una <strong>app desplegada</strong> (<em>deployed app</em>) es una herramienta que alguien dejó funcionando en un servidor o en la nube para que otros la abran con un enlace.",
            "Una app desplegada corre donde la hayan desplegado, nunca en tu equipo. Si usa Claude por dentro, el modelo sigue en la nube de Anthropic."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Pieza",
              "Qué corre en tu equipo",
              "Qué corre fuera"
            ],
            "filas": [
              [
                "claude.ai",
                "La pantalla",
                "Modelo y conversación"
              ],
              [
                "Claude Code",
                "El programa y tus archivos",
                "El modelo, con lo que le envías"
              ],
              [
                "Script con la API",
                "Tu script",
                "El modelo"
              ],
              [
                "App desplegada",
                "Solo la pantalla",
                "La app, en su servidor o nube"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Un mapa de piezas tiene una línea falsa. ¿Cuál?",
            "lineas": [
              "claude.ai: el modelo y la conversación están en la nube de Anthropic.",
              "Claude Code: el programa corre en tu equipo y el modelo en la nube.",
              "Script con la API: todo corre en tu equipo, incluido el modelo.",
              "App desplegada: corre en el servidor o la nube donde la dejaron."
            ],
            "fallo": 2,
            "porque": "El modelo nunca corre en tu equipo: solo tu script lo hace.",
            "arreglo": "Tu script corre en tu equipo y el modelo, en la nube de Anthropic."
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Pedir un mapa de dónde corre cada pieza",
          "donde": "chat",
          "situacion": "Una herramienta ficticia de RR. HH. calcula cada mes la rotación con una exportación y la publica en un informe. Quieres un borrador del mapa antes de hablar con TI. No pegas datos: solo describes las piezas.",
          "piezas": [
            [
              "Eres un arquitecto de soluciones que prepara una propuesta para TI de una empresa. Explícalo para alguien que empieza de cero.",
              "Fija el papel y el nivel para que no uses siglas sin explicar.",
              "Recibes un esquema con términos que no conoces."
            ],
            [
              "SITUACIÓN: herramienta de RR. HH. que cada mes toma una exportación (CSV), calcula la rotación por área con un script y publica un informe para los responsables. Los datos de esta fase son inventados.",
              "Le da el flujo real sin ningún dato personal.",
              "Obtienes un ejemplo genérico que no encaja con tu caso."
            ],
            [
              "TAREA: haz una tabla con estas columnas: pieza, dónde corre (mi equipo, navegador, servidor de la empresa, nube de un proveedor), qué datos ve y si son individuales o agregados.",
              "Separa «dónde corre» de «qué datos ve», la mezcla que viste en la lección 1.",
              "Un texto mezclado donde no se distingue qué corre y qué se guarda."
            ],
            [
              "LÍMITES: marca «por confirmar» todo lo que no te haya dicho (región, plazos, permisos). No supongas nada de mi empresa.",
              "Frena las suposiciones sobre un entorno que Claude no conoce.",
              "Rellena huecos con datos inventados que parecen hechos."
            ],
            [
              "VERIFICACIÓN: termina con tres comprobaciones que haré yo contra la documentación oficial y la configuración de mi empresa.",
              "Convierte el borrador en algo que se puede contrastar.",
              "Das por bueno un mapa que nadie ha comprobado."
            ]
          ],
          "descartado": [
            [
              "«¿Dónde se ejecuta mi herramienta?»",
              "Sin el flujo, Claude no puede decir nada útil de tu caso."
            ],
            [
              "Pegar la exportación real para que la analice",
              "No hace falta para hacer el mapa y expone datos de personas."
            ]
          ],
          "verifica": [
            "Cada fila separa dónde corre de qué datos ve.",
            "Lo que Claude no sabe aparece como «por confirmar».",
            "Las tres comprobaciones finales se pueden hacer de verdad.",
            "No has pegado ningún dato personal."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Una compañera quiere probar Claude Code sobre la carpeta donde guarda sus exportaciones de ausencias con nombre y apellidos.",
            "datos": [
              [
                "Herramienta",
                "Claude Code en su portátil de trabajo"
              ],
              [
                "Carpeta",
                "Exportaciones reales y una carpeta de pruebas inventadas"
              ],
              [
                "Plan",
                "El que tiene aprobado la empresa"
              ],
              [
                "Duda",
                "¿Dónde lo abro?"
              ]
            ],
            "o": [
              [
                "Abrirlo en la carpeta de exportaciones reales para que lo vea todo",
                false,
                "Todo lo que lea se envía al modelo para que responda; es más de lo necesario."
              ],
              [
                "Abrirlo en la carpeta de pruebas inventadas y confirmar con TI las condiciones de datos del plan",
                true,
                "Limita lo que puede leer y confirma el trato de los datos."
              ],
              [
                "Usar claude.ai gratis para no usar el portátil",
                false,
                "Otro plan tiene otras condiciones; no mejora el problema."
              ]
            ],
            "experto": "Un programa local no es una burbuja: lo que lee viaja. Limito la carpeta y confirmo el plan."
          }
        }
      ]
    },
    {
      "id": "l3",
      "titulo": "Qué sale de tu equipo y a quién",
      "minutos": 15,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Lo que viaja se llama contexto",
          "texto": [
            "Cada vez que Claude contesta, recibe tu mensaje y todo lo que adjuntas o lo que Claude Code ha leído. Ese material es el <strong>contexto</strong> (<em>context</em>): lo que el modelo ve para responder.",
            "La pregunta de seguridad es siempre la misma: ¿qué entra en el contexto y quién lo recibe? Lo que no entra, no sale. Por eso lo primero que haces es decidir qué pegas, no cómo lo proteges después."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Vas a pedir a Claude un resumen de la rotación. ¿Qué es lo mejor para el contexto?",
            "o": [
              [
                "La tabla de rotación por área y mes, sin nombres",
                true,
                "Lleva lo que hace falta y nada que identifique a personas."
              ],
              [
                "La exportación completa, por si acaso",
                false,
                "«Por si acaso» mete datos que no hacen falta y expone a personas."
              ],
              [
                "Solo los nombres de quienes se han ido",
                false,
                "Es lo más sensible y no sirve para calcular una rotación."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Cuatro preguntas por cada pieza",
          "texto": [
            "Seguridad hace cuatro preguntas por cada sitio donde algo corre o se guarda: ¿dónde se guardan los datos?, ¿quién accede?, ¿cuánto tiempo se conservan? y ¿quién es el responsable de esa pieza?",
            "El dónde se llama <strong>residencia de datos</strong> (<em>data residency</em>): el lugar físico y legal donde están. El cuánto tiempo se llama <strong>retención</strong> (<em>retention</em>). Si no sabes una respuesta, no la inventes: queda como «por confirmar»."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Una fila del esquema «dónde está cada cosa»",
          "intro": "Dato inventado, estructura real. Al unir los seis fragmentos sale la fila completa de una pieza.",
          "partes": [
            [
              "Informe de rotación · ",
              "Pieza",
              "Qué es: una página con la rotación por área y mes."
            ],
            [
              "servidor de TI · ",
              "Dónde corre",
              "En un servidor que mantiene tu empresa."
            ],
            [
              "agregados por área y mes · ",
              "Qué datos",
              "Cifras por grupo, sin una fila por persona."
            ],
            [
              "responsables de área · ",
              "Quién accede",
              "Solo quienes tienen permiso."
            ],
            [
              "24 meses (por confirmar) · ",
              "Retención",
              "Cuánto se conserva; aún por confirmar con TI."
            ],
            [
              "People Analytics",
              "Responsable",
              "El equipo que responde de esta pieza."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué puede entrar en el contexto con cuidado y qué necesita aprobación expresa?",
            "cajas": [
              "Agregados: con cuidado",
              "Personales: solo con aprobación"
            ],
            "items": [
              [
                "Rotación por área y mes, grupos de 10 o más personas",
                0,
                "Son cifras de grupo; el umbral protege a las personas."
              ],
              [
                "Lista de personas con su salario",
                1,
                "Datos de personas, y además sensibles."
              ],
              [
                "Total de altas por trimestre en toda la empresa",
                0,
                "Es un agregado global."
              ],
              [
                "Comentarios libres de una encuesta con nombres",
                1,
                "El texto libre puede identificar a personas."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Con datos de personas todo se endurece",
          "texto": [
            "Los <strong>datos personales</strong> (<em>personal data</em>) son los que permiten saber de quién se habla: nombre, ID de empleado, salario, ausencias, salud. Para ellos, antes de enviar nada, haces tres cosas: ¿hace falta?, ¿puedo <strong>agregar</strong> antes de que salga?, ¿mi empresa lo ha aprobado?",
            "Agregar es publicar totales por grupo, con un mínimo de personas por grupo. Y, si dudas, consultas al delegado de protección de datos antes de pasar a producción. Pruebas con datos inventados primero."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Educación · Un centro quiere que Claude resuma las encuestas de satisfacción del alumnado. Hay comentarios libres con nombres de profesores y alumnos.",
            "datos": [
              [
                "Datos",
                "Comentarios libres con nombres y a veces datos de salud"
              ],
              [
                "Plataforma",
                "Claude Enterprise aprobado por el centro"
              ],
              [
                "Volumen",
                "2.500 respuestas"
              ],
              [
                "Riesgo",
                "Datos personales de menores"
              ]
            ],
            "o": [
              [
                "Pegar todas las respuestas tal cual",
                false,
                "Envía datos de menores sin minimizar ni consultar a nadie."
              ],
              [
                "No usar IA nunca con encuestas",
                false,
                "Es posible con los controles adecuados; descartarlo pierde un caso útil."
              ],
              [
                "Quitar o sustituir los nombres, resumir por temas y consultar al delegado de protección de datos",
                true,
                "Minimiza antes de salir y deja registro de dónde quedan los datos."
              ]
            ],
            "experto": "Lo primero es dónde quedan los datos de menores. Si salen, salen minimizados y aprobados."
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Preparar las preguntas para TI y protección de datos",
          "donde": "chat",
          "situacion": "Quieres llevar a la intranet un panel de rotación para los responsables de área. Antes de la reunión, necesitas una lista de preguntas que TI y protección de datos puedan contestar. Sin datos reales.",
          "piezas": [
            [
              "Actúa como asesor de proyectos que prepara una reunión con TI y con protección de datos. Usa lenguaje claro, sin siglas sin explicar.",
              "Fija el papel y evita jerga innecesaria.",
              "Una lista técnica que no sabes a quién pedirle."
            ],
            [
              "CONTEXTO: panel mensual de rotación por área para los responsables de área. Flujo: exportación del sistema de RR. HH. → script que agrega → página en la intranet. En producción serían datos de personas.",
              "Le da el flujo y avisa de que lo real es sensible.",
              "Preguntas genéricas de seguridad, no de tu panel."
            ],
            [
              "TAREA: escribe las preguntas en dos listas, una para TI y otra para protección de datos. Cada pregunta, con una frase de por qué se hace.",
              "Separa quién responde qué y explica el motivo.",
              "Una lista mezclada en la que no se sabe quién debe contestar."
            ],
            [
              "FORMATO: máximo diez preguntas por lista, ordenadas de más a menos importante; marca con [BLOQUEANTE] las que impiden avanzar si no se responden.",
              "Prioriza para que la reunión no se pierda en detalles.",
              "Treinta preguntas sin orden y nadie las contesta."
            ],
            [
              "LÍMITES: no respondas tú por mi empresa ni supongas regiones, plazos o permisos.",
              "Las respuestas son de TI, no de Claude.",
              "Rellena huecos con suposiciones que parecen hechos."
            ],
            [
              "VERIFICACIÓN: añade tres comprobaciones que haré yo contra la documentación oficial de los servicios implicados.",
              "Te deja una forma de contrastar lo que te cuente TI.",
              "Das por buena una lista sin fuentes."
            ]
          ],
          "descartado": [
            [
              "«¿Es seguro publicar mi panel?»",
              "Claude no conoce tu empresa: solo puede dar ideas y no una aprobación."
            ],
            [
              "Pegar la exportación para que Claude vea si hay datos personales",
              "Es justo lo que quieres evitar: enviar datos reales."
            ]
          ],
          "verifica": [
            "Cada pregunta dice a quién se hace y por qué.",
            "Las preguntas bloqueantes están marcadas.",
            "Nada en la lista da por hecha una región, un plazo o un permiso.",
            "No hay datos personales en lo que has pegado."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero contesta así a seguridad sobre su herramienta. Hay tres fallos.",
            "lineas": [
              "«Corre en la nube, así que está en Europa».",
              "«Los datos no se guardan en ningún sitio, solo pasan».",
              "«Responsable: el equipo de People Analytics».",
              "«Retención: por confirmar con TI».",
              "«Es seguro porque va en un contenedor aislado»."
            ],
            "fallos": [
              [
                0,
                "«La nube» no es una región: hay que decir proveedor y región.",
                "Indicar proveedor y región de cada pieza, comprobadas en la documentación y el contrato."
              ],
              [
                1,
                "Los datos siempre quedan en algún sitio: registros, historial, copias.",
                "Listar dónde quedan y por cuánto tiempo."
              ],
              [
                4,
                "Un contenedor aísla el programa; no decide qué datos entran ni quién accede.",
                "Controlar los datos de entrada y los accesos; el contenedor es una capa más."
              ]
            ]
          }
        },
        {
          "tipo": "profesional",
          "titulo": "Así lo hacen los profesionales: leer qué guarda la herramienta",
          "texto": [
            "Antes de usar una herramienta con datos, un arquitecto lee cómo trata los datos su documentación oficial. La de Claude Code indica que corre en local, que envía por la red los mensajes y las salidas del modelo, y que cada plan tiene su política de conservación.",
            "Anota la fecha de lo que lees: nombres, plazos y planes cambian. Y lo contrasta con la configuración de su empresa, que puede ser distinta de la estándar."
          ],
          "fuente": {
            "nombre": "Claude Code · Data usage",
            "url": "https://code.claude.com/docs/en/data-usage",
            "oficial": true
          },
          "aprende": [
            "Un programa local sigue enviando contexto al modelo.",
            "La conservación depende del plan: se mira en el plan de tu empresa, no en el estándar.",
            "Una comprobación vale con su fecha."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Vas a pedir ayuda a Claude con un panel. ¿Qué línea del mensaje es un riesgo?",
            "lineas": [
              "Flujo: exportación → script → informe en la intranet.",
              "Tabla de ejemplo con áreas y cifras inventadas.",
              "Tres filas reales con nombre, área y motivo de baja «para ver el formato».",
              "Pregunta: ¿qué debo preguntar a TI?"
            ],
            "fallo": 2,
            "porque": "Son datos personales reales y no hacen falta para ver un formato.",
            "arreglo": "Usar filas inventadas con el mismo formato."
          }
        }
      ]
    },
    {
      "id": "l4",
      "titulo": "Decidir dónde poner una herramienta interna",
      "minutos": 13,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Cuatro sitios para una herramienta interna",
          "texto": [
            "Cuando una herramienta ya funciona, toca decidir dónde vive para que otros la usen. Hay cuatro caminos habituales: un artefacto compartido, una página en la intranet o en SharePoint, un servidor de tu empresa o la nube de un proveedor.",
            "Cada uno cuesta distinto, necesita un mantenimiento distinto y tiene su propio riesgo. La regla de partida es sencilla: elige el sitio más sencillo que cumple lo que necesitas."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Sitio",
              "Esfuerzo para montarlo",
              "Mantenimiento",
              "Riesgo"
            ],
            "filas": [
              [
                "Artefacto compartido",
                "Mínimo",
                "Casi ninguno",
                "Compartir datos sin querer"
              ],
              [
                "Intranet o SharePoint",
                "Bajo",
                "Poco, lo hace TI",
                "Permisos mal puestos"
              ],
              [
                "Servidor de tu empresa",
                "Medio",
                "TI, con tiempo",
                "Falta de actualizaciones"
              ],
              [
                "Nube de un proveedor",
                "Medio o alto",
                "Tú y el proveedor",
                "Costes y contrato"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Dónde pondrías cada herramienta?",
            "cajas": [
              "Artefacto compartido",
              "Intranet o SharePoint",
              "Servidor de tu empresa",
              "Nube de un proveedor"
            ],
            "items": [
              [
                "Una calculadora de vacaciones para un equipo pequeño, sin datos personales",
                0,
                "Es una página sencilla; no hace falta montar nada."
              ],
              [
                "Un informe de plantilla agregado, para los responsables de área",
                1,
                "Basta una página con permisos que TI ya gestiona."
              ],
              [
                "Un proceso nocturno que lee la exportación del sistema de RR. HH.",
                2,
                "Necesita estar siempre encendido y cerca de los datos de la empresa."
              ],
              [
                "Una app que usan cientos de clientes fuera de la empresa",
                3,
                "Necesita escala y acceso externo, que un proveedor da mejor."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Coste, mantenimiento y riesgo",
          "texto": [
            "El <em>coste</em> no es solo dinero: es también las horas de quien lo mantiene. El <em>mantenimiento</em> es todo lo que hay que hacer después: actualizar, hacer copias de seguridad, vigilar fallos.",
            "Cuanto más abajo de la lista, más trabajo propio. Un servidor alquilado «para tener control» te obliga a actualizarlo y a custodiar las copias. Si nadie tiene tiempo para eso, el control es solo una promesa."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Un equipo propone montar el panel de rotación en un servidor alquilado a un proveedor pequeño, «para no depender de TI».",
            "datos": [
              [
                "Datos",
                "Agregados de rotación; para calcularlos, individuales"
              ],
              [
                "Equipo",
                "Sin personal de sistemas"
              ],
              [
                "Alternativa",
                "Intranet y servicios que TI ya ha aprobado"
              ],
              [
                "Riesgo",
                "Actualizaciones, copias y datos de personas fuera del control de la empresa"
              ]
            ],
            "o": [
              [
                "Rechazar y quedarse en lo que TI ha aprobado, salvo razón concreta justificada con el esquema",
                true,
                "Menos piezas que mantener y un gobierno que ya existe."
              ],
              [
                "Aceptar: un servidor propio da más control",
                false,
                "Más control es más responsabilidad; sin personal de sistemas, queda sin dueño."
              ],
              [
                "Montarlo en el portátil de la analista y publicarlo por correo",
                false,
                "Sin servidor, sin gobierno y con datos por correo."
              ]
            ],
            "experto": "Elijo el sitio más sencillo que cumple los requisitos y lo justifico con el esquema de dónde está cada cosa."
          }
        },
        {
          "tipo": "idea",
          "titulo": "¿Y con un agente?",
          "texto": [
            "Un <strong>agente</strong> (<em>agent</em>) es una IA que, además de contestar, ejecuta pasos por su cuenta con herramientas. Un agente local, como Claude Code, corre en tu equipo: ve los archivos de la carpeta que le abras y envía al modelo lo que lee. Compensa para trabajar con tus archivos y con supervisión directa.",
            "Un agente alojado en la nube de Anthropic, los llamados <em>Managed Agents</em>, corre fuera de tu equipo y puede trabajar sin que tengas el portátil abierto. Compensa para tareas largas o repetidas; ve solo lo que le des y su acceso hay que revisarlo con TI. Para una duda puntual, basta el chat. Cuesta más tokens y exige más supervisión."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "",
              "Agente local",
              "Agente en la nube"
            ],
            "filas": [
              [
                "Dónde corre",
                "Tu equipo",
                "La nube de Anthropic"
              ],
              [
                "Qué ve",
                "La carpeta que le abres",
                "Lo que le des en su entorno"
              ],
              [
                "Compensa para",
                "Tus archivos, con supervisión",
                "Tareas largas o repetidas"
              ],
              [
                "Ojo con",
                "Lo que lee viaja al modelo",
                "Revisar su acceso con TI"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Quieres que un agente prepare cada semana un resumen con cifras agregadas, sin que tengas el portátil abierto. ¿Qué eliges primero?",
            "o": [
              [
                "Un agente local en tu portátil, que dejas encendido",
                false,
                "Depende de un equipo personal; si se apaga, el resumen no sale."
              ],
              [
                "Un agente alojado en la nube, con acceso solo a las cifras agregadas y aprobado por TI",
                true,
                "Trabaja sin tu equipo y solo ve lo mínimo; el acceso se revisa antes."
              ],
              [
                "El chat, copiando y pegando cada semana",
                false,
                "Sirve para una duda puntual, no para una tarea repetida."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Convertir un análisis local en una página para la intranet",
          "donde": "agente",
          "situacion": "Tienes en tu equipo un análisis de rotación en Python que genera una tabla agregada. Quieres que Claude Code construya una página HTML estática con esos datos agregados para que TI la publique en la intranet, y un manual para mantenerla.",
          "piezas": [
            [
              "Eres un desarrollador web cuidadoso. Convierte mi análisis en una página HTML estática para la intranet. Parte solo de datos/rotacion-agregada.csv (columnas: area, mes, plantilla, bajas). Antes de escribir código, enséñame el plan en cinco líneas y espera mi visto bueno.",
              "Fija el encargo, la entrada exacta y obliga a un plan antes de tocar archivos.",
              "El agente empieza con supuestos propios y hay que deshacer lo que salga mal."
            ],
            [
              "STACK: solo HTML, CSS y JavaScript sin frameworks. Nada de recursos externos: ni librerías desde internet, ni fuentes web, ni analítica. Debe funcionar abriendo index.html.",
              "Una página sin recursos externos no envía datos fuera y TI la revisa fácil.",
              "Aparecen librerías cargadas de internet que nadie controla."
            ],
            [
              "PRIVACIDAD: muestra solo datos agregados. Si un grupo tiene menos de 10 personas, escribe «dato no disponible». Si el CSV trae columnas que identifiquen a alguien (id, nombre, fecha de nacimiento, salario), detente y avísame.",
              "El umbral evita deducir personas; la parada evita que entren datos que no deben.",
              "La página sale con un detalle que permite saber de quién se habla."
            ],
            [
              "ENTREGA: index.html, estilos.css, app.js y MANTENIMIENTO.md con: qué hace, cómo se actualiza el CSV, quién lo revisa, qué no tocar y qué preguntar a TI antes de publicar.",
              "Quien herede la página en seis meses podrá mantenerla sin llamarte.",
              "La página funciona hoy y nadie sabe tocarla mañana."
            ],
            [
              "VERIFICACIÓN: abre la página y confirma que la consola no muestra errores; busca en todos los archivos las columnas prohibidas; prueba un grupo de menos de 10 y enséñame el resultado. No instales nada ni salgas de esta carpeta. No publiques nada: lo hacen TI y protección de datos.",
              "Convierte «creo que está bien» en comprobaciones repetibles y deja la publicación en manos de personas.",
              "Recibes un «ya está» sin pruebas, o el agente publica por su cuenta."
            ]
          ],
          "descartado": [
            [
              "«Hazme una página bonita con los datos de rotación»",
              "No dice qué datos, qué stack ni qué límites: el agente decide por ti, incluida la privacidad."
            ],
            [
              "Pedir que la publique él en una web pública",
              "Dónde se publica lo deciden personas, con TI y protección de datos."
            ]
          ],
          "verifica": [
            "La consola del navegador no muestra errores al abrir la página.",
            "Una búsqueda de las columnas prohibidas no devuelve nada.",
            "Un grupo de menos de 10 personas muestra «dato no disponible».",
            "MANTENIMIENTO.md explica cómo actualizar los datos y qué no tocar.",
            "Nadie ha publicado nada: lo siguiente es la revisión de TI y protección de datos."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero escribe este encargo para el agente. Tiene tres fallos.",
            "lineas": [
              "Crea una página con la rotación: una fila por empleado con nombre, área y motivo de baja.",
              "Usa el framework que prefieras y carga los gráficos desde una librería externa.",
              "Que se vea bien en el móvil.",
              "Cuando termines, súbela tú a una web pública gratuita y pásame el enlace."
            ],
            "fallos": [
              [
                0,
                "Datos personales fila a fila en una página: no debe existir fuera de un entorno controlado.",
                "Pedir datos agregados con umbral mínimo y sin columnas identificativas."
              ],
              [
                1,
                "Un framework y recursos externos añaden piezas sin revisar y envían tráfico a terceros.",
                "Pedir HTML, CSS y JavaScript sin frameworks ni recursos externos."
              ],
              [
                3,
                "Publicar en una web pública es una decisión de personas.",
                "El agente entrega los archivos; TI y protección de datos deciden dónde van."
              ]
            ]
          }
        },
        {
          "tipo": "profesional",
          "titulo": "Así lo hacen los profesionales: comprobar el almacenamiento antes de compartir",
          "texto": [
            "Antes de compartir un artefacto con un equipo, un profesional comprueba cómo guarda los datos. La ayuda oficial de Claude indica que un artefacto puede guardar datos entre sesiones, personales o compartidos, y recomienda comprobar si usa almacenamiento compartido antes de escribir algo sensible.",
            "Es el mismo hábito que con cualquier herramienta: antes de compartir, mira qué guarda, quién lo ve y por cuánto tiempo."
          ],
          "fuente": {
            "nombre": "Claude Help Center · What are artifacts and how do I use them?",
            "url": "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them",
            "oficial": true
          },
          "aprende": [
            "Compartir es también compartir dónde se guardan los datos.",
            "Un artefacto sirve para probar con el equipo, no para datos sensibles sin revisar.",
            "Compruebas la ayuda oficial antes de decidir, no después."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Ordena los pasos para decidir dónde poner una herramienta interna.",
            "pasos": [
              [
                "Dibujar el esquema: qué pieza corre dónde y qué datos ve",
                "Sin mapa no se puede decidir."
              ],
              [
                "Listar los requisitos reales: quién la usa, con qué frecuencia y qué datos",
                "Los requisitos acotan los sitios posibles."
              ],
              [
                "Elegir el sitio más sencillo que los cumple",
                "Menos piezas, menos mantenimiento."
              ],
              [
                "Llevar las preguntas a TI y a protección de datos",
                "Ellos confirman lo que tú no sabes."
              ],
              [
                "Anotar un responsable y cómo se mantiene",
                "Sin dueño, la herramienta se queda huérfana."
              ]
            ]
          }
        }
      ]
    }
  ],
  "test": [
    {
      "tipo": "clasificar",
      "p": "RR. HH. · ¿En qué sitio corre cada cosa?",
      "cajas": [
        "Tu equipo",
        "Servidor de tu empresa",
        "Nube de un proveedor"
      ],
      "items": [
        [
          "Un script que lanzas tú sobre un CSV de tu disco",
          0,
          "Corre en tu ordenador."
        ],
        [
          "El proceso nocturno que TI mantiene en su máquina",
          1,
          "Es un servidor de tu empresa."
        ],
        [
          "El modelo de Claude que escribe la respuesta",
          2,
          "Corre en la nube de Anthropic."
        ],
        [
          "La pantalla de un Excel de SharePoint",
          0,
          "Se ve en tu equipo, pero el archivo está en la nube."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un artefacto de Claude que llama a Claude: ¿qué parte corre en la infraestructura de Anthropic?",
      "o": [
        [
          "Todo el artefacto, incluida la pantalla",
          false,
          "La pantalla se ve en tu navegador."
        ],
        [
          "La parte que llama a Claude",
          true,
          "Esa parte corre en la infraestructura de Anthropic, según la ayuda oficial."
        ],
        [
          "Nada: todo corre en tu portátil",
          false,
          "El modelo nunca corre en tu equipo."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "Finanzas · Un analista ficticio usa Claude Code sobre una carpeta con un modelo de valoración y un archivo con claves de acceso a una fuente de datos.",
      "datos": [
        [
          "Herramienta",
          "Claude Code en su portátil"
        ],
        [
          "Carpeta",
          "Modelo, datos de ejemplo y un archivo con claves"
        ],
        [
          "Política",
          "Las claves no pueden salir de la empresa"
        ],
        [
          "Duda",
          "¿Pasa algo si corre en local?"
        ]
      ],
      "o": [
        [
          "No pasa nada: como corre en local, nada sale",
          false,
          "Lo que lee entra en el contexto y viaja al modelo."
        ],
        [
          "Cambiar a un plan gratuito para no usar el equipo",
          false,
          "Otro plan tiene otras condiciones y no arregla el problema."
        ],
        [
          "Sacar el archivo de claves de la carpeta y abrir solo la carpeta del modelo",
          true,
          "Limita lo que puede leer; lo sensible no entra en el contexto."
        ]
      ],
      "experto": "Un programa local no es una burbuja: lo que lee viaja. Limito la carpeta y quito lo sensible."
    },
    {
      "tipo": "ordenar",
      "p": "Ordena lo que ocurre cuando Claude Code te ayuda con un CSV de ejemplo.",
      "pasos": [
        [
          "Escribes tu petición en tu equipo",
          "Todo empieza en tu máquina."
        ],
        [
          "Claude Code lee el archivo en tu carpeta",
          "Lee en local lo que necesita."
        ],
        [
          "Envía tu mensaje y el contenido leído al modelo en la nube",
          "Aquí sale el contexto."
        ],
        [
          "El modelo devuelve su respuesta",
          "Piensa en la nube."
        ],
        [
          "Te pide permiso antes de cambiar o ejecutar algo",
          "La acción es tuya."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "Consultoría · Vas a pedir ayuda a Claude con un informe. ¿Qué línea del mensaje es un riesgo?",
      "lineas": [
        "Flujo: exportación → script → informe interno.",
        "Cifras agregadas por área, con un mínimo de 10 personas.",
        "Una captura del sistema de RR. HH. con nombres reales visibles.",
        "Pregunta: ¿qué debería comprobar con TI?"
      ],
      "fallo": 2,
      "porque": "La captura enseña datos de personas que no hacen falta.",
      "arreglo": "Sustituirla por una captura con datos inventados."
    },
    {
      "tipo": "elegir",
      "p": "Educación · Un colegio pone una página con notas en un servidor alquilado a un proveedor. ¿Qué dice «está en la nube» sobre los datos?",
      "o": [
        [
          "Todo lo necesario: ya sabemos dónde están",
          false,
          "No dice proveedor ni región."
        ],
        [
          "Que son seguros porque la nube es segura",
          false,
          "La nube no es segura por sí sola; depende del contrato y la configuración."
        ],
        [
          "Casi nada: falta saber el proveedor, la región, quién accede y cuánto tiempo se conservan",
          true,
          "«La nube» no es un sitio concreto; hay que preguntar."
        ]
      ]
    },
    {
      "tipo": "auditar",
      "p": "Un esquema para un panel de rotación tiene tres fallos.",
      "lineas": [
        "Script en el portátil personal de la analista.",
        "Exportación en una carpeta de la empresa con permisos definidos.",
        "Informe con el nombre de cada persona que se ha ido.",
        "Responsable anotado en cada pieza.",
        "Exportación guardada además en una nube personal «para tener copia»."
      ],
      "fallos": [
        [
          0,
          "Un portátil personal queda fuera del gobierno de la empresa.",
          "Un servidor de TI con cuenta de servicio."
        ],
        [
          2,
          "Datos individuales en un informe que ven muchos.",
          "Solo agregados con un mínimo de personas por grupo."
        ],
        [
          4,
          "Datos de personas en una nube personal, sin contrato ni responsable.",
          "Copias solo en la carpeta de la empresa, con retención definida."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "Finanzas · ¿Agregado o personal?",
      "cajas": [
        "Agregado",
        "Personal"
      ],
      "items": [
        [
          "Rentabilidad media de una cartera por trimestre",
          0,
          "Es una cifra de grupo."
        ],
        [
          "Posiciones de un cliente con su nombre",
          1,
          "Identifica a una persona."
        ],
        [
          "Comisiones totales por oficina y mes, grupos de 10 o más",
          0,
          "Son totales por grupo."
        ],
        [
          "Saldo de una cuenta con su titular",
          1,
          "Es un dato individual."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "RR. HH. · Un equipo quiere que un agente en la nube prepare cada lunes un resumen de ausencias. Hoy lo hace uno local, en un portátil que a veces se queda apagado.",
      "datos": [
        [
          "Datos",
          "Cifras agregadas de ausencias, sin nombres"
        ],
        [
          "Problema",
          "El portátil no siempre está encendido"
        ],
        [
          "Opción",
          "Agente alojado en la nube, con acceso solo a los agregados"
        ],
        [
          "Duda",
          "¿Qué hace falta antes?"
        ]
      ],
      "o": [
        [
          "Activarlo ya, porque son solo ausencias",
          false,
          "Aunque sean agregados, hay que revisar acceso y condiciones antes."
        ],
        [
          "Que lo haga el equipo, sin pasar por TI",
          false,
          "Sin TI, nadie responde de los accesos ni de los datos."
        ],
        [
          "Revisar con TI el acceso del agente y confirmar que solo ve los agregados, y poner un responsable",
          true,
          "El agente en la nube ve lo que le des; se confirma y se asigna dueño."
        ]
      ],
      "experto": "Un agente en la nube trabaja sin tu equipo, pero su acceso se revisa y alguien responde de él."
    },
    {
      "tipo": "elegir",
      "p": "Consultoría · ¿Cuál es la mejor respuesta a «¿dónde vive esta solución?»",
      "o": [
        [
          "En la nube",
          false,
          "No dice proveedor, región ni qué pieza."
        ],
        [
          "Un esquema: cada pieza con dónde corre, qué datos ve, quién accede, cuánto tiempo y quién responde",
          true,
          "Es lo que seguridad necesita para aprobar."
        ],
        [
          "Depende, ya veremos",
          false,
          "No decide nada ni genera confianza."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Una herramienta sencilla, sin datos personales, para un equipo de cinco personas. ¿Qué sitio eliges primero?",
      "o": [
        [
          "Un artefacto compartido o una página interna",
          true,
          "Es el sitio más sencillo que cumple lo que necesitas."
        ],
        [
          "Un servidor propio alquilado",
          false,
          "Añade mantenimiento que nadie tiene tiempo de hacer."
        ],
        [
          "Una nube de proveedor con servidores a medida",
          false,
          "Es demasiado coste y trabajo para algo tan pequeño."
        ]
      ]
    },
    {
      "tipo": "ordenar",
      "p": "Ordena cómo preparas una herramienta con datos de personas para la intranet.",
      "pasos": [
        [
          "Pruebas con datos inventados",
          "Antes de tocar nada real."
        ],
        [
          "Agregas y quitas lo que identifica a personas",
          "Minimizar antes de que salga."
        ],
        [
          "Preparas las preguntas para TI y protección de datos",
          "Ellos confirman lo que no sabes."
        ],
        [
          "TI revisa el esquema y los permisos",
          "Se aprueba antes de publicar."
        ],
        [
          "Se publica con un responsable y un manual de mantenimiento",
          "Sin dueño, se queda huérfana."
        ]
      ]
    }
  ],
  "hazlo": {
    "titulo": "El mapa «dónde está cada cosa» de una herramienta tuya",
    "minutos": 25,
    "enunciado": "Elige una herramienta o un proceso real o ficticio de tu trabajo (un informe mensual, un panel, un script). Pide a Claude un borrador del mapa con datos inventados y revísalo: cada pieza, dónde corre, qué datos ve, quién accede, cuánto tiempo se conservan y qué queda por confirmar con TI.",
    "prompt": "Eres un arquitecto de soluciones que prepara una propuesta para TI. Explícalo para alguien que empieza de cero.\n\nCONTEXTO: [describe tu herramienta: qué hace, para quién y el flujo de piezas]. Los datos de esta fase son inventados.\n\nTAREA: haz una tabla con pieza, dónde corre (mi equipo, navegador, servidor de la empresa, nube de un proveedor), qué datos ve (individuales o agregados), quién accede, cuánto tiempo se conservan y quién es el responsable.\n\nLÍMITES: marca «por confirmar» todo lo que no te haya dicho; no supongas regiones, plazos ni permisos.\n\nVERIFICACIÓN: termina con tres comprobaciones que haré yo contra la documentación oficial y la configuración de mi empresa.",
    "donde": "chat",
    "debeSalir": [
      "Una tabla con todas las piezas y las columnas pedidas.",
      "Lo desconocido marcado como «por confirmar».",
      "Una lista de preguntas para TI.",
      "Tres comprobaciones que puedas hacer tú."
    ],
    "rubrica": [
      [
        "Lugares",
        "Dice «en la nube» sin más.",
        "Nombra el tipo de sitio de cada pieza.",
        "Distingue qué corre en local y qué envía contexto a la nube."
      ],
      [
        "Datos",
        "No dice dónde quedan.",
        "Indica dónde se guardan, quién accede y cuánto tiempo.",
        "Minimiza y agrega antes de que salgan del origen."
      ],
      [
        "Honestidad",
        "Afirma lo que no sabe.",
        "Marca lo que está por confirmar.",
        "Cita la fuente oficial de cada dato concreto y su fecha."
      ],
      [
        "Comunicación",
        "Solo texto técnico.",
        "Una hoja que entiende alguien de seguridad.",
        "Y tres frases claras para dirección."
      ]
    ]
  },
  "profundizar": [
    {
      "titulo": "Claude Code · Data usage",
      "url": "https://code.claude.com/docs/en/data-usage",
      "oficial": true,
      "minutos": 10,
      "busca": "Qué se envía al modelo, qué se guarda en local y cuánto tiempo, según el plan."
    },
    {
      "titulo": "Claude Code · Security",
      "url": "https://code.claude.com/docs/en/security",
      "oficial": true,
      "minutos": 10,
      "busca": "Los permisos y el límite de la carpeta de trabajo."
    },
    {
      "titulo": "Claude Help Center · What are artifacts and how do I use them?",
      "url": "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them",
      "oficial": true,
      "minutos": 8,
      "busca": "Dónde corre un artefacto cuando llama a Claude y cómo guarda los datos."
    },
    {
      "titulo": "MDN · Overview of HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      "oficial": true,
      "minutos": 10,
      "busca": "El modelo cliente-servidor: quién inicia la petición y quién responde."
    },
    {
      "titulo": "NIST SP 800-145 · The NIST Definition of Cloud Computing",
      "url": "https://csrc.nist.gov/pubs/sp/800/145/final",
      "oficial": true,
      "minutos": 10,
      "busca": "La definición de nube y los tres modelos de servicio."
    },
    {
      "youtube": "Xu7aGFqo8sA",
      "titulo": "Vídeo · Curso Gratis: Claude para todos (2027) (EDteam)",
      "busca": "Desde el minuto 28:10: qué parte de Claude trabaja en la nube y qué parte en tu equipo. Aplica la idea de este tema a Claude; el vídeo de la lección explica qué es un servidor en general.",
      "oficial": false
    },
    {
      "youtube": "yihrbcnK5-Y",
      "titulo": "Vídeo · Hosting vs VPS vs Cloud (nube) (EDteam)",
      "busca": "Opcional: los tipos de «servidor de otro» que puedes ver en una propuesta de TI y en qué se diferencian. Útil si tienes que leer una oferta de alojamiento.",
      "oficial": false
    }
  ],
  "glosario": [
    [
      "Ejecutarse",
      "Funcionar un programa en un ordenador concreto."
    ],
    [
      "Local",
      "Se ejecuta en tu propio equipo."
    ],
    [
      "Nube (cloud)",
      "Servidores de un proveedor que alquilas y usas por red, pagando por uso."
    ],
    [
      "Contexto (context)",
      "Todo lo que el modelo recibe para contestar: tu mensaje y lo que se adjunta o se lee."
    ],
    [
      "Residencia de datos",
      "Lugar físico y legal donde están los datos."
    ],
    [
      "Retención",
      "Cuánto tiempo se conservan los datos."
    ],
    [
      "Agente (agent)",
      "IA que, además de contestar, ejecuta pasos con herramientas."
    ],
    [
      "App desplegada",
      "Herramienta que alguien dejó funcionando en un servidor o en la nube para que otros la usen."
    ]
  ],
  "repaso": [
    [
      "¿Cuáles son los cuatro sitios donde puede correr algo?",
      "Tu equipo, el navegador, un servidor de tu empresa y la nube de un proveedor."
    ],
    [
      "¿Dónde corre el modelo de Claude?",
      "Siempre en la nube de Anthropic."
    ],
    [
      "Claude Code corre en tu equipo. ¿Qué sale de él?",
      "Lo que escribes y lo que lee, que viaja al modelo como contexto."
    ],
    [
      "¿Qué cuatro preguntas hace seguridad por cada pieza?",
      "Dónde se guardan los datos, quién accede, cuánto tiempo y quién responde."
    ],
    [
      "¿Cómo eliges dónde poner una herramienta interna?",
      "El sitio más sencillo que cumple los requisitos, comparando coste, mantenimiento y riesgo."
    ],
    [
      "¿Cuándo compensa un agente en la nube frente a uno local?",
      "En tareas largas o repetidas sin tu equipo, con su acceso revisado por TI."
    ]
  ],
  "fuentes": [
    "NIST SP 800-145 · The NIST Definition of Cloud Computing · https://csrc.nist.gov/pubs/sp/800/145/final",
    "Claude Code · Data usage · https://code.claude.com/docs/en/data-usage",
    "Claude Code · Security · https://code.claude.com/docs/en/security",
    "Claude Platform Docs · Code execution tool · https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool",
    "Claude Help Center · What are artifacts and how do I use them? · https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them",
    "MDN · Overview of HTTP · https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"
  ]
};
