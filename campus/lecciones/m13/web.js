// Tema 2.1 (módulo 13, id 13-01) · Cómo funciona la web, desde cero — FORMATO v10 (piloto del máster; plan docs/plan-estudios-v9.md y docs/guia-redaccion.md).
// Cuatro lecciones: quién habla con quién, la dirección (URL y DNS), cuando algo falla (códigos de estado) y HTTPS, cookies y dónde NO publicar datos.
// Analogía única en todo el tema: restaurante (navegador = tú en la mesa, servidor = cocina, petición = pedido, respuesta = plato, DNS = guía telefónica).
// Enlaza con 11.1 (arquitectura de una web o app) y con 13.3 (APIs, que usan HTTP). Casos: RR. HH., finanzas, educación y consultoría, con datos ficticios.
// Fuentes verificadas el 2026-12-09 (documentación oficial MDN Web Docs; RFC 9110 como norma de referencia citada por MDN):
// - MDN · Overview of HTTP: protocolo cliente-servidor; el navegador (user-agent) siempre inicia la petición; mensajes de petición
//   (método, ruta, versión, cabeceras, cuerpo opcional) y de respuesta (versión, código, mensaje, cabeceras, cuerpo opcional);
//   HTTP es sin estado (stateless) pero las cookies permiten sesiones; los proxies hacen caché, filtrado, balanceo, autenticación y registro.
// - MDN · HTTP response status codes: cinco clases (1xx informativas, 2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del
//   servidor); 200 OK; 301 Moved Permanently; 401 (semánticamente «no autenticado»); 403 (el servidor conoce la identidad y rechaza);
//   404 (no encuentra el recurso; a veces se usa en lugar de 403 para ocultar que existe); 429 (demasiadas peticiones, límite de tasa);
//   500 (error genérico del servidor); 503 (no preparado: mantenimiento o sobrecarga). Definidos por RFC 9110.
// - MDN · What is a URL: esquema, autoridad (dominio y puerto), ruta, parámetros (?clave=valor&clave2=valor2) y ancla (#…), que no se envía al servidor.
// - MDN Glossary · DNS: sistema de nombres jerárquico y descentralizado; su función más conocida es traducir un nombre de dominio a una dirección IP.
// - MDN · Transport Layer Security: TLS da cifrado, integridad y autenticación; TLS sobre HTTP es HTTPS; el servidor se autentica con un
//   certificado digital emitido por una autoridad de certificación; protege frente a un intermediario que lee o modifica el tráfico.
// - MDN · Using HTTP cookies: el servidor envía Set-Cookie y el navegador la devuelve en la cabecera Cookie; la sesión suele ser un
//   identificador de sesión; atributos Secure, HttpOnly y SameSite; el usuario puede ver y editar sus cookies, así que no se guarda nada sensible en ellas.
// - Chrome for Developers · Network features reference / panel Network (https://developer.chrome.com/docs/devtools/network): el panel lista
//   cada petición con su nombre y su estado (Status). POR CONFIRMAR: nombres exactos de columnas y atajo de teclado en la versión actual.
// - GitHub · página 404 (https://github.com/404): captura de una página 404 real. POR CONFIRMAR que esa dirección sigue sirviendo la página.
// Lo que NO se afirma: tiempos de caducidad de certificados, cuotas de ninguna plataforma ni opciones concretas de compartir de un producto.
// Vídeos (oEmbed verificado el 2026-12-11, docs/videos-recomendados.md): de la comunidad, marcados como no oficiales.
window.LECCIONES_V5['13-01'] = {
  "id": "13-01",
  "modulo": "13",
  "orden": 1,
  "formato": 10,
  "etiqueta": "2.1",
  "revisado": "2026-12-10T22:00:00Z",
  "titulo": "Cómo funciona la web, desde cero",
  "subtitulo": "Qué pasa cuando abres una página, cómo leer una dirección y un aviso de error, y cuándo un informe NO debe estar en una web",
  "minutos": 55,
  "dominios": [
    "D1"
  ],
  "portada": {
    "podras": [
      "Explicar con tus palabras qué pasa desde que pulsas un enlace hasta que ves la página.",
      "Leer una dirección web por partes y saber qué dice cada una.",
      "Entender un aviso de error de tres cifras y saber a quién le toca arreglarlo.",
      "Decidir si un informe con datos de personas puede ir a una web y pedirle a Claude que construya la versión segura."
    ],
    "porque": "Casi todo lo que usa tu empresa hoy se abre en una web: informes, la intranet, paneles de análisis y las páginas que crea Claude. Quien entiende lo básico habla con TI sin perderse, no se asusta ante un error y sabe cuándo un informe no debe salir de la empresa.",
    "requisitos": [
      "Ninguno: partes de cero.",
      "Saber abrir una página web desde un enlace."
    ],
    "proyecto": "Al terminar tendrás una guía de una página para tu equipo: cómo se diagnostica un error y qué datos pueden publicarse en una web interna. Es la base de las páginas internas que construirás en el bloque de webs."
  },
  "lecciones": [
    {
      "id": "l1",
      "titulo": "Quién habla con quién",
      "minutos": 12,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Un restaurante te explica la web",
          "texto": [
            "Piensa en un restaurante. Te sientas a la mesa y pides un plato. El camarero lleva tu pedido a la cocina. En la cocina lo preparan y el camarero te trae el plato. Si el plato no está en la carta, te lo dice. Tú nunca entras en la cocina.",
            "Abrir una página es lo mismo. El programa con el que abres páginas (Chrome, Edge, Firefox) es <strong>el navegador</strong> (<em>browser</em>): eres tú sentado a la mesa. La cocina es <strong>el servidor</strong> (<em>server</em>): un ordenador siempre encendido que guarda las páginas y las entrega."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "En la analogía del restaurante, ¿quién es cada cosa?",
            "cajas": [
              "Navegador (tú en la mesa)",
              "Servidor (la cocina)"
            ],
            "items": [
              [
                "Chrome abierto en tu portátil",
                0,
                "Es el programa con el que tú pides las páginas: tú en la mesa."
              ],
              [
                "El ordenador de TI, siempre encendido, que guarda el informe",
                1,
                "Guarda y entrega las páginas: es la cocina."
              ],
              [
                "Edge o Firefox",
                0,
                "Son otros navegadores: otras formas de sentarte a la mesa."
              ],
              [
                "El equipo que entrega la página a quien la pide",
                1,
                "Entregar lo que otros piden es trabajo de la cocina."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "El pedido y el plato",
          "texto": [
            "Cada vez que pulsas un enlace, tu navegador hace un pedido: una <strong>petición</strong> (<em>request</em>). El servidor te devuelve el plato: la <strong>respuesta</strong> (<em>response</em>), que es la página. Quien empieza siempre es el navegador: la cocina no sirve platos que nadie ha pedido.",
            "Una página suele ser un menú entero: el texto, cada imagen y cada estilo llegan como platos distintos, cada uno con su pedido. Por eso a veces una página sale a medias: un plato llegó y otro no."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Un pedido, paso a paso",
          "nodos": [
            [
              "Navegador",
              "Tú en la mesa"
            ],
            [
              "Servidor",
              "La cocina"
            ],
            [
              "Archivos del informe",
              "La despensa"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "Petición: «dame el informe de plantilla de personal»",
              "El navegador siempre empieza: la cocina espera pedidos."
            ],
            [
              1,
              2,
              "El servidor busca lo que necesita",
              "Como la cocina buscando ingredientes: el informe está guardado en algún sitio del servidor."
            ],
            [
              2,
              1,
              "Los archivos llegan a la cocina",
              "Con los ingredientes en la mano, el servidor puede preparar el plato."
            ],
            [
              1,
              0,
              "Respuesta: la página, lista para pintar",
              "El plato vuelve a tu mesa y el navegador lo muestra en pantalla."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Ordena lo que ocurre al abrir el informe.",
            "pasos": [
              [
                "Pulsas el enlace en el navegador",
                "Todo empieza en tu mesa."
              ],
              [
                "El navegador envía la petición al servidor",
                "El pedido sale hacia la cocina."
              ],
              [
                "El servidor prepara lo que hace falta",
                "Busca los archivos y los junta."
              ],
              [
                "El servidor devuelve la respuesta",
                "El plato viaja de vuelta."
              ],
              [
                "El navegador muestra la página",
                "Tú ves el resultado."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "El idioma común",
          "texto": [
            "Navegador y servidor necesitan hablar el mismo idioma. En la web es <strong>HTTP</strong> (<em>HyperText Transfer Protocol</em>), un <strong>protocolo</strong>: un acuerdo sobre cómo se hace un pedido y cómo se contesta. Gracias a él, cualquier navegador puede pedir a cualquier servidor.",
            "HTTP tiene una peculiaridad: es <strong>sin estado</strong> (<em>stateless</em>). Cada pedido es independiente: la cocina no recuerda que hace un minuto ya pediste. Hay un truco para que te recuerde, y lo verás en la lección 4."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Abres el informe de la intranet y la página sale sin imágenes, con el texto bien. ¿Qué es lo más probable?",
            "o": [
              [
                "Que el servidor no existe",
                false,
                "Si no existiera, no habría llegado ni el texto."
              ],
              [
                "Que el pedido principal salió bien y el de las imágenes falló",
                true,
                "Una página son varios pedidos: unos platos llegan y otros no."
              ],
              [
                "Que el navegador no sabe hablar el idioma de la web",
                false,
                "Si no lo hablara, no habría podido pedir nada."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Dónde lo ves cada día en el trabajo",
          "texto": [
            "No hace falta montar una web para que esto te afecte. Todo lo que abres con un enlace sigue el mismo camino: un navegador pide y un servidor responde."
          ],
          "visual": {
            "tipo": "tarjetas",
            "numeros": false,
            "items": [
              [
                "Un informe en la intranet",
                "Cada vez que lo abres, tu navegador pide y un servidor de tu empresa contesta."
              ],
              [
                "Una página creada con Claude",
                "Cuando Claude te da una página que se abre con un enlace, alguien la guarda en un servidor y la entrega."
              ],
              [
                "El panel de análisis",
                "Si lo abres desde el navegador, es la misma conversación con otro servidor."
              ],
              [
                "Una macro de Excel que consulta datos",
                "La macro hace el papel del navegador: pide a un servidor y recibe una respuesta."
              ]
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Pedir a Claude que te lo cuente con tu caso",
          "donde": "chat",
          "situacion": "Quieres entender cómo llega a tu pantalla un informe que usas cada semana. No hace falta pegar ningún dato: basta con describir qué abres y para qué.",
          "piezas": [
            [
              "Explícame como a alguien que empieza de cero, con la analogía de un restaurante: navegador = yo en la mesa, servidor = cocina, petición = pedido, respuesta = plato.",
              "Fija el nivel y la analogía. Claude usará tus palabras y no las suyas.",
              "Recibes una explicación técnica con siglas que no conoces."
            ],
            [
              "Mi caso: abro cada lunes el informe de bajas de mi equipo desde la intranet de mi empresa. No te doy datos: solo describo qué abro.",
              "Sujeta la explicación a algo que haces de verdad y deja claro que no hay datos personales.",
              "Obtienes un ejemplo genérico, sin relación con tu trabajo, o te tienta a pegar datos."
            ],
            [
              "Cuéntame el recorrido en seis pasos y di en cada uno quién actúa: yo, el navegador o el servidor.",
              "Te da un orden y un reparto de papeles, que es lo que luego usas para diagnosticar.",
              "Un párrafo largo y difuso del que no sacas el orden."
            ],
            [
              "Termina con tres preguntas que yo pueda hacerle a TI para comprobar que lo que me cuentas encaja con mi empresa.",
              "Claude no conoce tu entorno: las preguntas convierten su explicación en algo que se puede contrastar.",
              "Das por bueno un recorrido que quizá no coincide con cómo está montada tu empresa."
            ]
          ],
          "descartado": [
            [
              "«¿Cómo funciona internet?»",
              "Demasiado amplio: recibes un resumen enciclopédico sin utilidad."
            ],
            [
              "Pegar el informe para que lo explique",
              "No hace falta: la explicación no depende de los datos y evitas exponer información de personas."
            ]
          ],
          "verifica": [
            "Cada paso nombra quién actúa y cuadra con el pedido y el plato.",
            "No aparece ningún término técnico sin explicar.",
            "Las tres preguntas finales son algo que TI puede responder."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Un compañero te escribe: «el informe de bajas no carga». ¿Qué haces primero?",
            "datos": [
              [
                "Aviso",
                "«No carga», sin más datos"
              ],
              [
                "Informe",
                "Una página interna con el resumen de bajas"
              ],
              [
                "Quién lo ve",
                "No lo sabes: quizá solo él"
              ]
            ],
            "o": [
              [
                "Decirle que reinicie el portátil",
                false,
                "Es un remedio al azar: no sabes si el problema está en su mesa o en la cocina."
              ],
              [
                "Avisar a TI de que el servidor está caído",
                false,
                "Aún no sabes si es el servidor, la dirección o sus permisos."
              ],
              [
                "Pedirle la dirección exacta, qué ve en pantalla y si le falla a más gente",
                true,
                "Con eso sabes si el pedido salió, a qué cocina llegó y qué contestó. Sin datos solo hay suposiciones."
              ]
            ],
            "experto": "Antes de diagnosticar se pide lo real: dirección, lo que se ve y a quién afecta. Es el primer hábito de quien sabe de esto."
          }
        }
      ]
    },
    {
      "id": "l2",
      "titulo": "La dirección: URL y DNS",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "La dirección completa del plato",
          "texto": [
            "Para que el pedido llegue a la cocina correcta hace falta una dirección completa. Se llama <strong>URL</strong> (<em>Uniform Resource Locator</em>) y la ves en la barra de arriba de tu navegador.",
            "Parece un galimatías, pero se lee de izquierda a derecha, como una dirección postal: de lo general a lo concreto. Vamos a trocearla."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Los tres primeros trozos",
          "texto": [
            "Una URL tiene cinco trozos. El primero es el <strong>esquema</strong>: el idioma del pedido. Casi siempre es <strong>HTTPS</strong>, la versión protegida de HTTP; la lección 4 explica hasta dónde llega esa protección.",
            "El segundo es el <strong>dominio</strong>: el nombre de la cocina, como <code>informes.tuempresa.com</code>. El tercero es la <strong>ruta</strong>: qué plato pides dentro de esa cocina, igual que una carpeta y un archivo."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué trozo de la dirección es cada fragmento?",
            "cajas": [
              "Esquema",
              "Dominio",
              "Ruta"
            ],
            "items": [
              [
                "https",
                0,
                "Dice con qué idioma se hace el pedido."
              ],
              [
                "informes.tuempresa.com",
                1,
                "Es el nombre de la cocina a la que va el pedido."
              ],
              [
                "/plantilla/resumen",
                2,
                "Dice qué plato concreto pides dentro de esa cocina."
              ],
              [
                "rrhh.tuempresa.com",
                1,
                "Otro nombre de cocina: cambia el dominio, no la ruta."
              ],
              [
                "/rrhh/organigrama.html",
                2,
                "Carpeta y archivo dentro de la cocina: es una ruta."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Los dos últimos trozos, opcionales",
          "texto": [
            "Los <strong>parámetros</strong> empiezan con <code>?</code> y son detalles del pedido, como «sin cebolla». Por ejemplo, <code>?anio=2026</code> pide el año 2026. Van en pares nombre=valor, y si hay varios se separan con <code>&amp;</code>.",
            "El <strong>ancla</strong> empieza con <code>#</code> y señala un punto de la página, como ir directo a un capítulo. Se queda en tu navegador: no viaja a la cocina."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Una dirección por dentro",
          "intro": "Dirección inventada, estructura real. Al unir los cinco fragmentos sale la dirección completa.",
          "partes": [
            [
              "https://",
              "Esquema",
              "El idioma del pedido: HTTP con protección."
            ],
            [
              "informes.tuempresa.com",
              "Dominio",
              "El nombre de la cocina; en una empresa suele llevar su nombre."
            ],
            [
              "/plantilla/resumen",
              "Ruta",
              "El plato: la carpeta «plantilla» y la página «resumen»."
            ],
            [
              "?anio=2026",
              "Parámetros",
              "Detalle del pedido: año 2026."
            ],
            [
              "#bajas",
              "Ancla",
              "Salta a la parte «bajas» de la página; no se envía al servidor."
            ]
          ]
        },
        {
          "tipo": "captura",
          "id": "web-mdn-url",
          "titulo": "Así lo documenta MDN",
          "pie": "MDN muestra la misma anatomía de una URL con un ejemplo. Compara sus trozos con los que acabas de ver; la documentación usa nombres en inglés.",
          "fuente": {
            "nombre": "MDN · What is a URL?",
            "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"
          },
          "marcas": [
            [
              3.9,
              66,
              "Esquema (scheme): http o https. Dice cómo se habla con la cocina; https es la versión cifrada."
            ],
            [
              16.2,
              66,
              "Dominio (domain name): el nombre del restaurante. En dos pantallas verás cómo se encuentra su dirección real."
            ],
            [
              37.3,
              66,
              "Ruta (path): el plato concreto dentro de la carta."
            ],
            [
              58.5,
              66,
              "Parámetros: detalles del pedido, en parejas clave=valor separadas por &."
            ],
            [
              84.2,
              66,
              "Ancla (anchor): el sitio de la página al que saltar. Se queda en tu navegador: nunca llega al servidor."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Abres https://informes.tuempresa.com/plantilla/resumen?anio=2026#bajas. ¿Qué parte NO llega a la cocina?",
            "o": [
              [
                "#bajas",
                true,
                "El ancla solo sirve para que el navegador salte a un punto de la página."
              ],
              [
                "?anio=2026",
                false,
                "Los parámetros sí viajan: son detalles del pedido."
              ],
              [
                "/plantilla/resumen",
                false,
                "La ruta sí viaja: es lo que pides."
              ]
            ]
          }
        },
        {
          "tipo": "video",
          "youtube": "VROImVct7YA",
          "titulo": "¿Qué es y para qué sirve el protocolo HTTP?",
          "canal": "EDteam",
          "idioma": "es",
          "oficial": false,
          "porque": "cómo el navegador hace un pedido al servidor y cómo vuelve la respuesta, con dibujos. Es la explicación de un canal de referencia en castellano; compárala con la analogía del restaurante."
        },
        {
          "tipo": "idea",
          "titulo": "La guía telefónica: el DNS",
          "texto": [
            "El navegador tiene el nombre de la cocina, pero para llegar necesita su número, igual que en una guía telefónica. Esa guía es el <strong>DNS</strong> (<em>Domain Name System</em>): traduce <code>informes.tuempresa.com</code> en una <strong>dirección IP</strong>, el número con el que se localiza al servidor.",
            "Sin esa guía tendrías que aprenderte números. Y si la guía falla, el pedido ni sale: la web «no carga» aunque la cocina esté abierta."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Antes del pedido, la guía",
          "nodos": [
            [
              "Navegador",
              "Tú en la mesa"
            ],
            [
              "DNS",
              "La guía telefónica"
            ],
            [
              "Servidor",
              "La cocina"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "¿Qué número tiene informes.tuempresa.com?",
              "El navegador solo conoce el nombre; necesita el número."
            ],
            [
              1,
              0,
              "Es el 203.0.113.25 (número inventado)",
              "La guía devuelve la dirección IP del servidor."
            ],
            [
              0,
              2,
              "Petición al servidor con ese número",
              "Ahora sí: el pedido va a la cocina."
            ],
            [
              2,
              0,
              "Respuesta: la página",
              "El plato vuelve a tu mesa."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Consultoría · Un cliente te da la dirección de su panel interno. En tu portátil sale «no se encuentra la dirección del servidor»; en el portátil del cliente abre bien.",
            "datos": [
              [
                "Dirección",
                "https://panel.cliente-ficticio.example/ventas"
              ],
              [
                "En tu portátil",
                "Mensaje de dirección no encontrada, desde casa"
              ],
              [
                "En el del cliente",
                "Abre bien, dentro de su oficina"
              ],
              [
                "Dudas",
                "Nadie ha tocado el panel"
              ]
            ],
            "o": [
              [
                "Pedir que reinicien el servidor del panel",
                false,
                "En la oficina funciona: el servidor está bien. El fallo es llegar a él."
              ],
              [
                "Probar cinco veces más desde casa hasta que cargue",
                false,
                "Si la guía no conoce el nombre, repetir el pedido no lo arregla."
              ],
              [
                "Preguntar a TI del cliente si ese nombre solo se resuelve dentro de su red y si necesitas conexión VPN",
                true,
                "Muchos nombres internos solo existen para la guía de dentro de la oficina; fuera, nadie sabe su número."
              ]
            ],
            "experto": "Distingo «no encuentro la cocina» (nombre y guía) de «la cocina responde mal» (la nota con un número). Aquí el fallo está antes del pedido."
          }
        }
      ]
    },
    {
      "id": "l3",
      "titulo": "Cuando algo falla: códigos de estado",
      "minutos": 15,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "El plato llega con una nota",
          "texto": [
            "Cada plato llega con una nota pegada: el <strong>código de estado</strong> (<em>status code</em>). Es un número de tres cifras con el que el servidor resume cómo ha ido el pedido.",
            "La primera cifra ya dice quién tiene el problema. No hace falta memorizar cientos de códigos: con cuatro familias y ocho códigos te orientas."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Empieza por",
              "Significa",
              "Quién mira"
            ],
            "filas": [
              [
                "2",
                "Salió bien",
                "Nadie"
              ],
              [
                "3",
                "Te mandan a otra dirección",
                "Nadie, o tú: actualizar el enlace"
              ],
              [
                "4",
                "El pedido tiene un problema: dirección o permisos",
                "Tú o el responsable del informe"
              ],
              [
                "5",
                "Falla la cocina",
                "TI"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Quién tiene, a priori, el problema?",
            "cajas": [
              "El pedido o los permisos (4xx)",
              "La cocina (5xx)",
              "No es un fallo (2xx o 3xx)"
            ],
            "items": [
              [
                "Sale 403 al abrir el informe con tu usuario",
                0,
                "Empieza por 4: el pedido o tus permisos."
              ],
              [
                "Sale 500 a todo el equipo desde hace una hora",
                1,
                "Empieza por 5: falla la cocina y lo mira TI."
              ],
              [
                "Sale 301 al entrar con la dirección antigua",
                2,
                "Empieza por 3: te llevan a la dirección nueva."
              ],
              [
                "Sale 200 y ves la página",
                2,
                "Empieza por 2: salió bien."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Los que no asustan y los del portero",
          "texto": [
            "<code>200</code> es «aquí tienes tu plato». <code>301</code> es una <strong>redirección</strong>: la cocina se ha mudado y tu navegador te lleva solo a la dirección nueva. No es un fallo; solo toca actualizar el enlace que guardaste.",
            "<code>401</code> y <code>403</code> son los del portero. En el 401 no sabe quién eres y te pide identificarte. En el 403 sí te conoce, pero no tienes permiso para esa mesa."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Código",
              "Qué quiere decir",
              "Qué haces"
            ],
            "filas": [
              [
                "200",
                "Salió bien",
                "Nada; si la página sale rara, mira otro navegador"
              ],
              [
                "301",
                "Dirección cambiada para siempre",
                "Guarda la nueva"
              ],
              [
                "401",
                "No sé quién eres",
                "Identifícate con tu cuenta"
              ],
              [
                "403",
                "Te conozco, no puedes pasar",
                "Pide acceso al responsable"
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "404 y los de la cocina",
          "texto": [
            "<code>404</code> es «no encuentro ese plato»: la ruta no existe o se movió. A veces un servidor contesta 404 en vez de 403 para no revelar que el plato existe: un 404 en una página interna que debería estar puede ser un problema de permisos.",
            "<code>429</code> es «demasiados pedidos seguidos»: un <strong>límite de tasa</strong> (<em>rate limit</em>). <code>500</code> es «algo ha fallado dentro de la cocina», sin más detalle. <code>503</code> es «cocina cerrada un rato», por mantenimiento o exceso de gente."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Código",
              "Qué quiere decir",
              "Qué haces"
            ],
            "filas": [
              [
                "404",
                "No encuentro ese plato",
                "Revisa la ruta; si debería existir, pregunta a TI"
              ],
              [
                "429",
                "Demasiados pedidos",
                "Espera y espacia los pedidos"
              ],
              [
                "500",
                "Fallo dentro de la cocina",
                "Avisa a TI con dirección, código y hora"
              ],
              [
                "503",
                "Cocina cerrada un rato",
                "Espera y reintenta; si dura, a TI"
              ]
            ]
          }
        },
        {
          "tipo": "captura",
          "id": "web-github-404",
          "titulo": "Un 404 real",
          "pie": "GitHub enseña su propia página 404: el servidor funciona perfectamente y te dice que ese plato no está en la carta. Muchas webs personalizan esta pantalla, pero el código que recibe el navegador sigue siendo 404.",
          "fuente": {
            "nombre": "GitHub · página 404",
            "url": "https://github.com/esta-pagina-no-existe-academia/informe-plantilla"
          },
          "marcas": [
            [
              28,
              27,
              "El código 404: el servidor funciona y te responde, pero esa dirección no existe… o no quiere decirte que existe."
            ],
            [
              28,
              48,
              "El mensaje es para personas; el código, para el navegador. Una página bonita sigue siendo un 404."
            ],
            [
              46,
              86,
              "Una buena página de error ofrece salida: buscar o volver al inicio."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué haces con cada código?",
            "cajas": [
              "Pides acceso al responsable",
              "Revisas la dirección",
              "Esperas y reintentas",
              "Avisas a TI con datos"
            ],
            "items": [
              [
                "403 al abrir el informe",
                0,
                "Te conocen pero no tienes permiso: se pide al responsable del informe."
              ],
              [
                "404 en un enlace guardado hace meses",
                1,
                "Quizá la ruta se movió o se borró."
              ],
              [
                "503 un lunes por la mañana",
                2,
                "Cocina cerrada un rato: espera y reintenta, sin insistir cada segundo."
              ],
              [
                "500 que no se quita",
                3,
                "Falla dentro de la cocina: solo TI puede mirar dentro."
              ],
              [
                "429 al lanzar muchas consultas seguidas",
                2,
                "Demasiados pedidos: espacia los pedidos y espera."
              ]
            ]
          }
        },
        {
          "tipo": "profesional",
          "titulo": "Cómo lo mira un técnico: la pestaña Red",
          "texto": [
            "Cuando un técnico oye «la página no carga», no adivina. Abre las herramientas de desarrollo del navegador (suele bastar la tecla F12) y entra en la pestaña <strong>Red</strong> (<em>Network</em>). Ahí aparece una línea por cada pedido que ha hecho la página, con su nombre y su código.",
            "Recarga la página con esa pestaña abierta y busca las líneas con códigos 4xx o 5xx. Si falla solo una imagen, verás un 404 en esa línea y no en la principal. Esa línea es justo lo que TI necesita: dirección, código y hora."
          ],
          "fuente": {
            "nombre": "Chrome for Developers · Network",
            "url": "https://developer.chrome.com/docs/devtools/network",
            "oficial": true
          },
          "aprende": [
            "Cada línea de la pestaña Red es un pedido; la página principal es solo uno de ellos.",
            "Una línea con 404 o 500 te dice qué pedido falló, no solo que «algo falla».",
            "No hace falta ser técnico para copiar la dirección y el código de la línea que falla."
          ]
        },
        {
          "tipo": "captura",
          "id": "web-devtools-red",
          "titulo": "La pestaña Red del navegador",
          "pie": "Cada fila es un pedido. Busca la columna de estado: ahí está el código de cada uno. Las filas en rojo suelen ser las que han fallado.",
          "fuente": {
            "nombre": "Chrome for Developers · Network",
            "url": "https://developer.chrome.com/docs/devtools/network"
          },
          "marcas": [
            [
              9,
              57,
              "Cada fila es un pedido: para montar una sola página el navegador hizo 5."
            ],
            [
              42.5,
              57,
              "Status: el código de estado de cada pedido (200 = bien; 304 = «no ha cambiado, usa tu copia»)."
            ],
            [
              13.5,
              74.5,
              "En rojo, el pedido que falló: aquí empieza un diagnóstico."
            ],
            [
              10.5,
              86,
              "Resumen: cuántos pedidos, cuánto se ha descargado y cuánto ha tardado."
            ]
          ]
        },
        {
          "tipo": "prompt",
          "titulo": "Diagnosticar un error y saber qué pedir a TI",
          "donde": "chat",
          "situacion": "Tienes la dirección, el código y la hora de un error, y quieres que Claude te ayude a entenderlo y a redactar el aviso a TI. Claude no ve tu red: todo lo que diga es una hipótesis.",
          "piezas": [
            [
              "Eres un técnico de soporte web que me ayuda a entender un error. No ves mi red ni el servidor, así que marca como [HIPÓTESIS] lo que no puedas saber.",
              "Fija el papel y avisa de lo que Claude no puede ver.",
              "Claude responde con aplomo como si hubiera mirado tu servidor, y te fías de algo inventado."
            ],
            [
              "CONTEXTO:\n- Dirección (lo sensible, sustituido por marcadores): [https://[DOMINIO_INTERNO]/informes/plantilla]\n- Qué hacía: [abrir el informe desde un favorito]\n- Qué ha pasado: código [403] y mensaje exacto «[texto]»\n- Hora y desde dónde: [HH:MM] · [oficina / VPN / casa]\n- Qué ha cambiado: [funcionaba hasta el [día]]\n- A quién más le pasa: [solo a mí / a mi equipo]",
              "Es lo que un técnico preguntaría primero. Con ello Claude descarta causas.",
              "Recibes una lista genérica de «posibles causas de un error web», imposible de usar."
            ],
            [
              "TAREA:\n1. Explica el código en dos frases, sin tecnicismos.\n2. Ordena las causas más probables, de más a menos.\n3. Dime qué compruebo yo y qué debe comprobar TI.\n4. Redacta un mensaje a TI de cinco líneas con los datos anteriores.",
              "Separa entender, priorizar, repartir quién hace qué y comunicar.",
              "Obtienes solo una explicación y sigues sin saber qué decir a TI."
            ],
            [
              "LÍMITES: no inventes la configuración de mi empresa ni límites de ningún servicio. Si te falta un dato, dime qué pedir.",
              "Frena las respuestas inventadas sobre un entorno que Claude no conoce.",
              "Rellena huecos con suposiciones sobre tu empresa, que parecen hechos."
            ],
            [
              "VERIFICACIÓN: al final, dame las tres comprobaciones que haría antes de fiarme de tu diagnóstico.",
              "Te devuelve un plan para contrastar la respuesta con lo real.",
              "Te quedas con un texto convincente que no sabes cómo comprobar."
            ]
          ],
          "descartado": [
            [
              "Preguntar solo «¿qué es un 403?»",
              "Recibes la definición de un manual, no un diagnóstico de tu caso."
            ],
            [
              "Pegar la captura entera de las herramientas de desarrollo",
              "Puede incluir datos de acceso que no hacen falta y que no debes compartir."
            ],
            [
              "Pedirle que «arregle» el error",
              "Claude no ve tu red ni el servidor: no puede arreglar nada, solo ordenar hipótesis."
            ]
          ],
          "verifica": [
            "El código que cita Claude coincide con el que ves en pantalla.",
            "Cada causa viene marcada como hipótesis o con algo que puedes comprobar.",
            "El mensaje a TI lleva dirección, código, hora y una pregunta concreta.",
            "No has pegado claves, contraseñas ni nombres de empleados."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Consultoría · Trabajas en la oficina de un cliente. Su panel de informes da 500 a todo el equipo desde hace una hora.",
            "datos": [
              [
                "Código",
                "500"
              ],
              [
                "Desde cuándo",
                "Hace una hora, a las 10:15"
              ],
              [
                "Quién lo sufre",
                "Todo el equipo de análisis"
              ],
              [
                "Propuesta de un compañero",
                "Reinstalar el navegador en cada portátil"
              ]
            ],
            "o": [
              [
                "Reinstalar el navegador en cada portátil",
                false,
                "El pedido llega y la cocina falla: el navegador no tiene nada que ver."
              ],
              [
                "Enviar a TI la dirección, el código, la hora y a quién afecta, y esperar su diagnóstico",
                true,
                "Un 500 es un fallo dentro de la cocina: solo quien administra el servidor puede mirarlo."
              ],
              [
                "Pedir acceso al responsable del informe",
                false,
                "Eso se haría con un 403. Un 500 no es de permisos."
              ]
            ],
            "experto": "Leo la primera cifra antes de actuar: 5 es de la cocina. Mi parte es dar a TI datos para que busque, no probar remedios al azar."
          }
        }
      ]
    },
    {
      "id": "l4",
      "titulo": "HTTPS, cookies y dónde NO publicar datos",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Cómo te reconoce la cocina",
          "texto": [
            "Recuerda: la cocina no se acuerda de ti de un pedido a otro. Entonces, ¿cómo sabe la intranet que eres tú sin pedirte la contraseña en cada página? Con una <strong>cookie</strong>: un pequeño dato que el servidor te da y que tu navegador devuelve en cada pedido, como el número de tu mesa.",
            "Cuando inicias sesión, la cookie suele guardar solo un número: un identificador de <strong>sesión</strong>. Los datos viven en el servidor; en la cookie solo viaja ese número."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Alguien copia el número de mesa (la cookie) de tu sesión abierta en la intranet. ¿Qué puede hacer?",
            "o": [
              [
                "Entrar como si fuera tú mientras esa sesión siga activa",
                true,
                "El servidor no sabe quién es: solo ve el número. Por eso la cookie es como una llave y no se comparte."
              ],
              [
                "Nada, porque no conoce tu contraseña",
                false,
                "No hace falta la contraseña: el número de mesa ya demuestra que eres tú."
              ],
              [
                "Ver tu contraseña",
                false,
                "La cookie no la contiene; pero con ella puede actuar como tú."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Qué hace el candado",
          "texto": [
            "El candado de tu navegador indica que el pedido y el plato viajan <strong>cifrados</strong>: convertidos en un texto ilegible para quien los intercepte, como un sobre cerrado en el pasillo. Lo hace una capa llamada <strong>TLS</strong> (<em>Transport Layer Security</em>); HTTPS es HTTP más TLS.",
            "Además, un certificado demuestra que la cocina es la del nombre que escribiste y no una impostora. En resumen: el candado protege el trayecto entre tu mesa y la cocina."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Lo que el candado NO hace",
          "texto": [
            "El candado protege el camino, no la puerta. No decide quién puede sentarse a pedir: eso lo decide el <strong>control de acceso</strong>, es decir, iniciar sesión y tener permisos. Una página pública con candado sigue siendo pública.",
            "Tampoco dice que el sitio sea de fiar: una web falsa también puede llevar candado. Dice «esta conversación va protegida», no «este sitio es honesto»."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Pieza",
              "Protege",
              "No protege"
            ],
            "filas": [
              [
                "El candado (HTTPS)",
                "El trayecto: nadie lo lee por el camino",
                "Quién puede abrir la página"
              ],
              [
                "Iniciar sesión y permisos",
                "Quién ve qué",
                "El trayecto, si va sin proteger"
              ],
              [
                "La cookie de sesión",
                "Recuerda quién eres",
                "Nada: si la roban, entran como tú"
              ],
              [
                "«Solo con enlace»",
                "Nada",
                "No es control de acceso"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Una página tiene candado. ¿Qué puedes asegurar?",
            "o": [
              [
                "Que el trayecto va protegido y que la cocina es la del nombre de la dirección; no que el contenido sea fiable ni que esté restringido",
                true,
                "Es exactamente lo que cubre TLS con el certificado."
              ],
              [
                "Que la página es segura y sus datos están protegidos",
                false,
                "Una web falsa o pública también puede llevar candado."
              ],
              [
                "Que nadie más puede abrir la página",
                false,
                "Eso lo decide el control de acceso, no el candado."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Un enlace secreto no es control de acceso",
          "texto": [
            "Algunas herramientas permiten compartir «con quien tenga el enlace». Es como dejar la llave de la cocina en la puerta con una nota: quien la encuentre entra. El enlace se reenvía, se copia a un chat o se queda en un historial.",
            "Si en esa página hay un informe con una fila por empleado, puedes provocar una <strong>brecha de datos</strong>: datos de personas que acaban donde no deben y que no puedes retirar de todos los sitios. Vale para un HTML subido a una web o para una página que te ha creado Claude."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Finanzas · Claude te ha creado una página con las nóminas de cuarenta personas y te dice que puedes compartirla con un enlace. Un compañero de otro departamento te la pide para su reunión.",
            "datos": [
              [
                "Contenido",
                "Nombre, puesto y salario de cada persona"
              ],
              [
                "Opción de compartir",
                "Cualquiera con el enlace puede abrirla"
              ],
              [
                "Lector previsto",
                "Un compañero de otro departamento"
              ],
              [
                "Prisa",
                "La reunión es en una hora"
              ]
            ],
            "o": [
              [
                "Compartir el enlace solo con él por mensaje privado",
                false,
                "El enlace se puede reenviar o filtrar: quien lo tenga entra, y no se puede retirar."
              ],
              [
                "Compartirlo y borrar el enlace después de la reunión",
                false,
                "Mientras estuvo activo cualquiera pudo copiarlo; borrar no deshace lo que ya se haya visto."
              ],
              [
                "No compartir el detalle: preparar una versión con totales por grupo y publicarla donde haya acceso con identidad, aprobada por TI y protección de datos",
                true,
                "Quita la causa del riesgo (datos de personas) y pone el control de acceso donde debe estar."
              ]
            ],
            "experto": "La prisa no cambia la regla: el detalle por persona no sale del entorno controlado. Un resumen sirve casi siempre para la reunión."
          }
        },
        {
          "tipo": "idea",
          "titulo": "La alternativa: datos agregados",
          "texto": [
            "La salida suele ser publicar <strong>datos agregados</strong>: totales por grupo (departamento y mes), sin una fila por persona. Para que nadie pueda deducir de quién se habla, se fija un <strong>umbral mínimo</strong>: si un grupo tiene menos de, por ejemplo, 5 personas, no se muestra su cifra.",
            "Y esa versión se aloja en un sitio interno con inicio de sesión de la empresa. Antes de publicar, se pregunta: ¿hace falta el detalle?, ¿quién lo verá?, ¿lo han aprobado TI y la persona responsable de protección de datos? El valor del umbral lo fija tu empresa."
          ]
        },
        {
          "tipo": "prompt",
          "titulo": "Construir una página interna con datos agregados",
          "donde": "agente",
          "situacion": "Pides a un agente (Claude Code, la versión de Claude que trabaja sobre los archivos de un proyecto; se estudia en el bloque 5) que construya la página interna del informe de plantilla. Parte de un archivo de datos ya agregado y ficticio. Un README es el archivo de instrucciones del proyecto: qué hace, cómo se actualiza y qué no se debe tocar.",
          "piezas": [
            [
              "Eres un desarrollador web cuidadoso. Construye una página interna con el informe mensual de plantilla de mi equipo. Parte de datos/plantilla-agregada.csv (columnas: departamento, mes, plantilla, altas, bajas). Antes de escribir código, enséñame el plan en cinco líneas y espera mi visto bueno.",
              "Fija el encargo, la entrada exacta y obliga a un plan antes de tocar archivos.",
              "El agente empieza a construir con supuestos propios, y hay que deshacer lo que salga mal."
            ],
            [
              "STACK: solo HTML, CSS y JavaScript sin frameworks. Nada de recursos externos: ni librerías desde internet, ni fuentes web, ni analítica. La página debe funcionar abriendo el archivo index.html.",
              "Una página sin recursos externos no envía ningún dato fuera y es fácil de revisar por TI.",
              "Aparecen librerías cargadas desde internet y piezas que no controlas ni entiendes."
            ],
            [
              "PRIVACIDAD: muestra solo datos agregados. Si un grupo tiene menos de 5 personas, escribe «dato no disponible» en lugar de la cifra. Si el CSV trae columnas que identifiquen a alguien (id, nombre, fecha de nacimiento, salario individual), detente y avísame.",
              "El umbral mínimo evita deducir personas; la parada a tiempo evita que entren datos que no deben.",
              "La página sale con un detalle que permite saber de quién se habla."
            ],
            [
              "ACCESIBILIDAD: tabla con cabeceras, textos con contraste suficiente, tamaño de letra relativo y manejable con teclado.",
              "Hace que la página la pueda usar cualquier persona del equipo.",
              "Una página bonita pero imposible de leer con lector de pantalla o sin ratón."
            ],
            [
              "ENTREGA: index.html, estilos.css, app.js y un README.md de mantenimiento (qué hace, cómo se actualiza el CSV, quién lo revisa y qué no tocar).",
              "Quien herede la página en seis meses podrá mantenerla sin llamarte.",
              "La página funciona hoy y nadie sabe tocarla mañana."
            ],
            [
              "VERIFICACIÓN: abre la página y confirma que la consola del navegador no muestra errores; busca en todos los archivos las columnas prohibidas (nombre, id, salario); prueba con un grupo de menos de 5 y muéstrame el resultado. No instales nada ni salgas de esta carpeta.",
              "Convierte «creo que está bien» en comprobaciones que puedes repetir.",
              "Recibes un «ya está» sin pruebas y descubres los fallos delante de tu equipo."
            ]
          ],
          "descartado": [
            [
              "«Hazme una página bonita con los datos de la plantilla»",
              "No dice qué datos, qué stack ni qué límites: el agente decide por ti, incluida la privacidad."
            ],
            [
              "Usar un framework y gráficos desde un servidor externo",
              "Añade piezas que TI tendría que revisar y envía visitas a terceros."
            ],
            [
              "Pedir que la publique él en una web pública",
              "La decisión de dónde se publica es de personas, con TI y protección de datos."
            ]
          ],
          "verifica": [
            "La consola del navegador no muestra errores al abrir la página.",
            "Una búsqueda de las columnas prohibidas en todos los archivos no devuelve nada.",
            "Un grupo de menos de 5 personas muestra «dato no disponible».",
            "El README explica cómo actualizar los datos y qué no se debe tocar.",
            "Nadie ha publicado nada: lo siguiente es la revisión de TI y protección de datos."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero escribe este encargo para el agente. Tiene tres fallos de privacidad o de método. Encuéntralos.",
            "lineas": [
              "Crea una página con el informe de plantilla: una fila por empleado con nombre, departamento y salario.",
              "Usa el framework que prefieras y carga los gráficos desde una librería externa en internet.",
              "Que se vea bien en el móvil y con los colores corporativos.",
              "Cuando termines, súbela tú a una web pública gratuita y pásame el enlace."
            ],
            "fallos": [
              [
                0,
                "Datos personales fila a fila: una página así no debe existir fuera de un entorno controlado.",
                "Pedir datos agregados con umbral mínimo y sin columnas identificativas."
              ],
              [
                1,
                "Un framework y recursos externos añaden piezas sin revisar y envían tráfico a terceros.",
                "Pedir HTML, CSS y JavaScript sin frameworks ni recursos externos."
              ],
              [
                3,
                "Publicar en una web pública es una decisión de personas, no un paso que se delega.",
                "El agente entrega los archivos; TI y protección de datos deciden dónde van."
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
      "p": "Consultoría · Abres el panel de un cliente. Ordena lo que ocurre.",
      "pasos": [
        [
          "Escribes la dirección del panel en el navegador",
          "Todo empieza en tu mesa."
        ],
        [
          "El DNS traduce el nombre del dominio a una dirección IP",
          "Sin número no se sabe a qué cocina ir."
        ],
        [
          "El navegador envía la petición al servidor",
          "Ahora sí sale el pedido."
        ],
        [
          "El servidor devuelve la respuesta con su código de estado",
          "La nota va pegada al plato."
        ],
        [
          "El navegador pinta la página y pide lo que falta",
          "Una página son varios pedidos."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "RR. HH. · ¿Quién es cada cosa?",
      "cajas": [
        "Navegador",
        "Servidor",
        "DNS"
      ],
      "items": [
        [
          "Chrome en tu portátil",
          0,
          "Es el programa que hace la petición."
        ],
        [
          "El ordenador de TI que guarda el informe y lo entrega",
          1,
          "Es la cocina: tiene la página y responde."
        ],
        [
          "La guía que traduce informes.tuempresa.com a una dirección IP",
          2,
          "Traduce nombres a números."
        ],
        [
          "Quien inicia siempre la conversación",
          0,
          "En HTTP el navegador pide y el servidor responde."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Finanzas · Una macro consulta cada segundo una página de cotizaciones y empieza a recibir 429. ¿Qué haces?",
      "o": [
        [
          "Repetir la consulta más rápido hasta que responda",
          false,
          "Aumenta el problema: más pedidos hacen más probable el 429."
        ],
        [
          "Espaciar las consultas y comprobar el límite en la documentación del servicio",
          true,
          "El 429 es un límite de tasa: demasiados pedidos seguidos. El límite concreto lo dice la documentación."
        ],
        [
          "Pedir a TI que reinicie su servidor",
          false,
          "El 429 no es una caída; es el servicio frenándote."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "Educación · Una academia ficticia quiere que las familias vean las notas desde una página web.",
      "datos": [
        [
          "Contenido",
          "Notas individuales de menores"
        ],
        [
          "Quién accede",
          "Cada familia, solo a las de su hijo o hija"
        ],
        [
          "Propuesta",
          "Una página con la dirección /notas?alumno=104"
        ],
        [
          "Contexto",
          "Los números de alumno son correlativos"
        ]
      ],
      "o": [
        [
          "Dejarlo así: el candado de HTTPS lo protege",
          false,
          "El candado no impide cambiar 104 por 105 y ver otras notas."
        ],
        [
          "Inicio de sesión por familia y que el servidor compruebe en cada pedido que el alumno pertenece a esa familia",
          true,
          "El control está en el servidor con la identidad de la sesión, no en el parámetro de la dirección."
        ],
        [
          "Ocultar el parámetro con un nombre más largo",
          false,
          "Un nombre raro no es control de acceso."
        ]
      ],
      "experto": "Lo que ves lo decide quién eres (sesión), nunca lo que escribes en la dirección. Con menores, además, pasa por protección de datos."
    },
    {
      "tipo": "clasificar",
      "p": "RR. HH. · ¿De quién es, a priori, el problema?",
      "cajas": [
        "El pedido o los permisos (4xx)",
        "La cocina (5xx)",
        "No es un fallo"
      ],
      "items": [
        [
          "403 al abrir el informe con tu usuario",
          0,
          "Te conocen y te deniegan: permisos."
        ],
        [
          "500 que sale a todos desde hace una hora",
          1,
          "Fallo interno del servidor."
        ],
        [
          "301 al entrar con la dirección antigua",
          2,
          "Es una redirección: te llevan a la nueva."
        ],
        [
          "429 tras muchas consultas seguidas",
          0,
          "Demasiados pedidos en poco tiempo: se espacian."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "Consultoría · Vas a pedir ayuda a Claude con un error. ¿Qué línea del mensaje es un riesgo?",
      "lineas": [
        "Código: 403 al abrir [DOMINIO_INTERNO]/informe.",
        "Hora aproximada: 10:15, desde la oficina.",
        "Número de sesión copiado de mi navegador: a8f3c9…",
        "Qué hacía: abrir un favorito."
      ],
      "fallo": 2,
      "porque": "El número de sesión es una llave: quien lo tenga puede entrar como tú.",
      "arreglo": "Quitarlo y poner [DATO_OMITIDO]; no hace falta para el diagnóstico."
    },
    {
      "tipo": "elegir",
      "p": "Educación · Una web de un colegio tiene candado. ¿Qué puede asegurar una familia?",
      "o": [
        [
          "Que sus datos están a salvo en el colegio",
          false,
          "El candado no dice nada de cómo se guardan los datos."
        ],
        [
          "Que nadie más puede ver las notas de su hijo",
          false,
          "Eso lo decide el control de acceso."
        ],
        [
          "Que lo que envía viaja protegido y que está hablando con el sitio del colegio; no que el contenido sea fiable",
          true,
          "Eso es lo que cubre TLS: trayecto protegido y servidor auténtico."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "RR. HH. · Tras migrar la intranet, el enlace del organigrama responde 301 y alguien dice que «está roto».",
      "datos": [
        [
          "Antes",
          "https://intranet.tuempresa.com/rrhh/organigrama.html"
        ],
        [
          "Ahora",
          "Responde 301 y da la dirección nueva"
        ],
        [
          "Efecto",
          "El navegador te lleva a la nueva, que da 200"
        ],
        [
          "Duda",
          "«Está roto»"
        ]
      ],
      "o": [
        [
          "Es una redirección permanente: no está roto; se actualizan los enlaces guardados",
          true,
          "El 301 avisa de que la dirección cambió y dónde está ahora."
        ],
        [
          "Pedir a TI que arregle el error 301",
          false,
          "Un 301 no es un error."
        ],
        [
          "Borrar los datos del navegador",
          false,
          "No tiene relación con una redirección."
        ]
      ],
      "experto": "Leo la primera cifra antes de alarmarme: 3 es un aviso de movimiento. Solo me preocupo si hay bucles o si el destino da 4xx o 5xx."
    },
    {
      "tipo": "auditar",
      "p": "Consultoría · Plan de un compañero para compartir el informe de bajas con un directivo. Hay tres fallos.",
      "lineas": [
        "Subir el HTML con una fila por empleado a una web pública gratuita «solo con enlace».",
        "Comprobar que el enlace empieza por https y que hay candado.",
        "Mandar el enlace por un chat externo para que llegue al móvil del directivo.",
        "Pedir a TI revisar el acceso y a protección de datos validar el contenido.",
        "Guardar una nota con quién decidió y qué se publicó."
      ],
      "fallos": [
        [
          0,
          "Datos personales por empleado en una web pública: no se controla quién la ve ni se puede retirar.",
          "Una versión agregada en un sitio interno con inicio de sesión."
        ],
        [
          1,
          "El candado protege el trayecto, no el acceso: da una falsa sensación de seguridad.",
          "Control de acceso por identidad; HTTPS es solo una condición mínima."
        ],
        [
          2,
          "El enlace sale del entorno de la empresa por un canal que nadie controla.",
          "Que el directivo acceda con su cuenta corporativa por la vía aprobada."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Abres https://informes.tuempresa.com/plantilla/resumen?anio=2026#bajas. ¿Qué parte no viaja al servidor?",
      "o": [
        [
          "?anio=2026",
          false,
          "Los parámetros viajan con el pedido."
        ],
        [
          "informes.tuempresa.com",
          false,
          "El dominio sirve para saber a qué servidor se pide."
        ],
        [
          "#bajas",
          true,
          "El ancla solo la usa tu navegador para saltar a un punto de la página."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "Finanzas · Una macro que descarga un informe de un servicio externo falla cada lunes entre las 8:00 y las 9:00 con 503.",
      "datos": [
        [
          "Código",
          "503, solo los lunes entre las 8:00 y las 9:00"
        ],
        [
          "Respuesta",
          "Pide esperar 10 minutos antes de volver a intentarlo"
        ],
        [
          "Servicio",
          "Externo, con mantenimiento semanal"
        ],
        [
          "Hoy",
          "La macro reintenta cada segundo y llena el registro"
        ]
      ],
      "o": [
        [
          "Reintentar cada segundo hasta que funcione",
          false,
          "Satura el servicio, puede acabar en un 429 y ignora lo que pide el servidor."
        ],
        [
          "Respetar el tiempo de espera, reintentar con esperas crecientes, limitar los intentos y avisar a una persona si no hay respuesta",
          true,
          "El 503 es temporal y el servidor dice cuándo volver a intentarlo."
        ],
        [
          "Cambiar de proveedor sin mirar nada más",
          false,
          "El problema es temporal y conocido; no hace falta cambiar."
        ]
      ],
      "experto": "Un 503 con tiempo de espera es una instrucción del servidor: la macro la obedece, espacia y limita los intentos, y avisa a una persona."
    },
    {
      "tipo": "elegir",
      "p": "Consultoría · Un cliente te dice que su panel muestra 401 y 403 según el día. ¿Qué distinguirías?",
      "o": [
        [
          "401: no sabe quién eres y hay que identificarse. 403: te conoce, pero no tienes permiso",
          true,
          "Son dos problemas distintos: identidad frente a permisos."
        ],
        [
          "Son lo mismo: el servidor caído",
          false,
          "Ambos son de la familia 4xx, es decir, del pedido, no de la cocina."
        ],
        [
          "401 es la página no encontrada y 403 una redirección",
          false,
          "La página no encontrada es 404 y la redirección es 3xx."
        ]
      ]
    }
  ],
  "hazlo": {
    "titulo": "Explica y diagnostica una página de tu trabajo con Claude",
    "minutos": 20,
    "enunciado": "Elige una página que uses en tu trabajo (un informe interno, la intranet o un panel). Pide a Claude que explique, con la analogía del restaurante, qué pasa al abrirla y que diagnostique un error real o imaginado. Después contrasta lo que dice con lo que ves en tu navegador y redacta el mensaje a TI.",
    "prompt": "Eres un profesor de tecnología paciente que habla con alguien que empieza de cero. Usa la analogía del restaurante: navegador = yo en la mesa, servidor = cocina, petición = pedido, respuesta = plato, DNS = guía telefónica.\n\nCONTEXTO:\n- Una página de mi trabajo que uso a menudo: [nombre del informe o herramienta, sin datos personales]\n- Su dirección, con lo sensible sustituido: [https://[DOMINIO_INTERNO]/[RUTA]]\n- Un error que me ha salido o que imagino: [código y mensaje, o «ninguno»]\n\nTAREA:\n1. Trocea la dirección en esquema, dominio, ruta, parámetros y ancla.\n2. Cuéntame, paso a paso, qué ocurre desde que pulso el enlace hasta que veo la página.\n3. Explica el error con su código y di de quién es el problema.\n4. Redacta un mensaje a TI de cinco líneas.\n5. Dime si esta página podría tener datos de personas y qué debería decidir antes de compartirla.\n\nFORMATO: secciones numeradas; cada término técnico con su nombre en inglés entre paréntesis y explicado una sola vez.\nLÍMITES: no inventes cómo está configurada mi empresa; marca como [HIPÓTESIS] lo que no puedas saber.\nVERIFICACIÓN: termina con tres preguntas que debo hacer a TI para confirmarlo.",
    "donde": "chat",
    "debeSalir": [
      "La dirección troceada en sus cinco partes, con una frase por parte.",
      "El recorrido del pedido en 5-6 pasos, con la analogía del restaurante.",
      "El código explicado con su familia (2xx a 5xx) y de quién es el problema.",
      "Un mensaje a TI con dirección, código, hora y una pregunta concreta.",
      "Una advertencia sobre datos de personas y las tres preguntas finales para TI."
    ],
    "rubrica": [
      [
        "Datos protegidos",
        "Pega direcciones internas completas, claves o nombres reales.",
        "Sustituye lo sensible por marcadores.",
        "Y revisa la respuesta para comprobar que Claude no los repite."
      ],
      [
        "Comprensión",
        "Copia la respuesta sin entenderla.",
        "Explica con sus palabras qué hace cada parte de la dirección.",
        "Y la contrasta con la pestaña Red de su navegador."
      ],
      [
        "Diagnóstico",
        "Dice «no funciona».",
        "Lee el código y dice de quién es el problema.",
        "Y distingue lo comprobado de lo que son hipótesis."
      ],
      [
        "Comunicación a TI",
        "Mensaje sin datos o sin pregunta.",
        "Dirección, código y hora.",
        "Y una pregunta concreta, con captura y a quién afecta."
      ]
    ]
  },
  "profundizar": [
    {
      "titulo": "MDN · Overview of HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
      "oficial": true,
      "minutos": 15,
      "busca": "El esquema cliente-servidor y las partes de un mensaje de petición y de respuesta."
    },
    {
      "titulo": "MDN · HTTP response status codes",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
      "oficial": true,
      "minutos": 10,
      "busca": "Las cinco clases de códigos y la diferencia entre 401 y 403."
    },
    {
      "titulo": "MDN · What is a URL?",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL",
      "oficial": true,
      "minutos": 10,
      "busca": "El dibujo de las partes de una URL y qué es el ancla."
    },
    {
      "titulo": "Chrome for Developers · Network",
      "url": "https://developer.chrome.com/docs/devtools/network",
      "oficial": true,
      "minutos": 15,
      "busca": "Cómo se ve una petición en la pestaña Network y qué columna enseña el código."
    },
    {
      "titulo": "MDN · Using HTTP cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
      "oficial": true,
      "minutos": 15,
      "busca": "Qué es una cookie de sesión y para qué sirven Secure, HttpOnly y SameSite."
    },
    {
      "youtube": "Allly1Ydglk",
      "titulo": "Vídeo · ¿Cómo funciona DNS? (Manolo Tech)",
      "busca": "Cómo el DNS convierte un nombre de dominio en la dirección de un servidor.",
      "oficial": false
    },
    {
      "youtube": "60606AHuq8c",
      "titulo": "Vídeo · ¿Qué es y cómo funciona HTTPS? (EDteam)",
      "busca": "Desde el minuto 4:05, qué añade la «S» de HTTPS; en el 6:40, cómo comprobar que una web la usa. Va con la lección 4; el vídeo de la lección 2 explica el pedido y la respuesta.",
      "oficial": false
    }
  ],
  "glosario": [
    [
      "Navegador (browser)",
      "Programa con el que abres páginas; es quien pide, como tú en la mesa de un restaurante."
    ],
    [
      "Servidor (server)",
      "Ordenador siempre encendido que guarda las páginas y las entrega; la cocina."
    ],
    [
      "Petición (request)",
      "El pedido que hace el navegador al servidor."
    ],
    [
      "Respuesta (response)",
      "Lo que devuelve el servidor: un código de estado y, normalmente, la página."
    ],
    [
      "HTTP",
      "El idioma común con el que navegador y servidor se hacen pedidos y respuestas."
    ],
    [
      "URL",
      "Dirección completa de algo en la web: esquema, dominio, ruta, parámetros y ancla."
    ],
    [
      "DNS",
      "La guía telefónica de la web: traduce el nombre de un dominio en una dirección IP."
    ],
    [
      "Código de estado",
      "Número de tres cifras con el que el servidor resume cómo ha ido el pedido."
    ],
    [
      "Redirección",
      "Aviso de que la dirección cambió y de dónde está ahora; es un 3xx."
    ],
    [
      "Límite de tasa (rate limit)",
      "Tope de pedidos que un servicio acepta en un tiempo; al pasarlo responde con un 429."
    ],
    [
      "HTTPS y TLS",
      "HTTP con una capa que protege el trayecto: los datos no se leen por el camino y la cocina es la auténtica."
    ],
    [
      "Cookie y sesión",
      "Dato que el servidor da al navegador para recordarte entre pedidos; la sesión es el hilo que te identifica."
    ],
    [
      "Control de acceso",
      "Lo que decide quién puede ver qué: iniciar sesión y permisos. No es lo mismo que el candado."
    ],
    [
      "Datos agregados y umbral mínimo",
      "Totales por grupo, sin una fila por persona, y sin mostrar los grupos demasiado pequeños."
    ]
  ],
  "repaso": [
    [
      "¿Qué pasa, en orden, al abrir una página?",
      "El navegador toma la dirección, el DNS la traduce a la dirección IP del servidor, el navegador envía la petición, el servidor responde con un código y el contenido, y el navegador lo muestra pidiendo lo que falte."
    ],
    [
      "¿Cuáles son los cinco trozos de una URL?",
      "Esquema, dominio, ruta, parámetros y ancla; el ancla no se envía al servidor."
    ],
    [
      "¿Qué dice la primera cifra de un código de estado?",
      "2 salió bien, 3 te mandan a otra dirección, 4 el problema está en el pedido o en los permisos, 5 falla el servidor."
    ],
    [
      "¿Qué diferencia hay entre 401 y 403?",
      "401: el servidor no sabe quién eres y hay que identificarse. 403: te conoce y no tienes permiso."
    ],
    [
      "¿Qué protege el candado y qué no?",
      "Protege el trayecto y confirma que el servidor es el del nombre; no decide quién puede abrir la página ni garantiza que el contenido sea fiable."
    ],
    [
      "¿Por qué no se sube un informe con datos de empleados a una web pública «solo con enlace»?",
      "Porque el enlace no es control de acceso: se reenvía y se filtra, no se puede retirar de todos los sitios y son datos personales. Se comparte un resumen agregado en un sitio con acceso por identidad."
    ]
  ],
  "fuentes": [
    [
      "MDN · Overview of HTTP",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
    ],
    [
      "MDN · HTTP response status codes",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status"
    ],
    [
      "MDN · What is a URL?",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"
    ],
    [
      "MDN · DNS (glosario)",
      "https://developer.mozilla.org/en-US/docs/Glossary/DNS"
    ],
    [
      "MDN · Transport Layer Security (TLS)",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security"
    ],
    [
      "MDN · Using HTTP cookies",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
    ],
    [
      "Chrome for Developers · Network",
      "https://developer.chrome.com/docs/devtools/network"
    ],
    [
      "GitHub · página 404 (captura)",
      "https://github.com/404"
    ],
    [
      "RFC 9110 · HTTP Semantics",
      "https://httpwg.org/specs/rfc9110.html"
    ]
  ]
};
