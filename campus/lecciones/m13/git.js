// Tema 2.5 (módulo 13, id 13-05) · Git y GitHub desde cero: y cómo leer un repositorio antes de fiarte — FORMATO 10, rehecho el 2026-12-11 (antes v8, 2026-12-09).
// Cuatro lecciones: Git (el cuaderno de fotos de una carpeta), GitHub y lo que nunca se sube, leer un repositorio ajeno antes de fiarte y Git con un agente.
// Analogía única: un cuaderno de fotos fechadas de tu carpeta (commit = foto con nota; rama = copia de ensayo; GitHub = el archivo compartido en la nube).
// Usa lo explicado antes: navegador, servidor, URL y códigos de estado (2.1), Markdown/CSV/JSON/YAML (2.2), API y clave secreta (2.3), script, librería, paquete y SDK (2.4).
// La instalación de skills y plugins NO se explica aquí (módulo 04): este tema solo enseña a decidir si fiarse.
// Fuentes verificadas el 2026-12-09 (documentación oficial):
// - Pro Git · What is Git? (git-scm.com): Git guarda una secuencia de «snapshots» (el estado de todo el proyecto en cada commit), no listas
//   de diferencias; casi todas las operaciones son locales (historial, comparar, commit sin conexión); tres estados de un archivo
//   (modified, staged, committed) y tres áreas (working tree, staging area, directorio Git); todo se identifica por un checksum SHA-1.
// - Git docs · gitignore (git-scm.com): .gitignore indica qué archivos NO rastreados ignorar; no afecta a archivos que Git ya rastrea
//   (para dejar de rastrearlos: git rm --cached [archivo]); patrones con *, / final, ! y #; .git/info/exclude es la versión que no se comparte.
// - GitHub Docs · About GitHub and Git: Git es el sistema de control de versiones; GitHub aloja los proyectos Git (repositorios) en la
//   nube y añade herramientas de planificación y colaboración.
// - GitHub Docs · About repositories: un repositorio guarda código, archivos y el historial de revisiones; visibilidad pública, privada
//   o interna; en repositorios públicos se recomienda Dependabot, secret scanning, push protection, code scanning y un SECURITY.md.
// - GitHub Docs · Licensing a repository: sin licencia se aplican por defecto las leyes de derechos de autor: el autor conserva todos
//   los derechos y nadie más puede reproducir, distribuir ni crear obras derivadas.
// - GitHub Docs · About pull requests: propuesta para integrar cambios que se discute y revisa antes de fusionarlos; pestaña Files
//   changed (diff) y pestaña Conversation (descripción, comentarios, revisiones).
// - GitHub Docs · About releases: una release se basa en un tag de Git, lleva notas y archivos descargables (hasta 1000 por release y
//   2 GiB cada uno); GitHub genera zip y tarball del código en el tag.
// - GitHub Docs · GitHub security features: security policy (aviso confidencial de vulnerabilidades), Dependabot alerts (dependencias con
//   vulnerabilidades conocidas), secret scanning (credenciales subidas por error; activado por defecto en repositorios públicos) y
//   security advisories.
// - Captura web-github-404 (m13/capturas.js): página 404 de GitHub para un repositorio inexistente o privado (ya usada en 2.1).
// Claude Code · Common workflows: code.claude.com/docs/en/common-workflows (responde 200 el 2026-12-11; la dirección antigua de
// docs.claude.com redirige aquí). No se citan nombres de secciones. No afirmado: pasos de instalación de skills o plugins, ni cómo pide permiso Claude Code para cada comando de git
// (depende de la configuración de cada persona; la política de esta academia, commits solo a petición, es decisión propia, no una norma de Claude).
// Vídeos (oEmbed verificado el 2026-12-11, docs/videos-recomendados.md): de la comunidad, marcados como no oficiales.
window.LECCIONES_V5['13-05'] = {
  "id": "13-05",
  "modulo": "13",
  "orden": 5,
  "formato": 10,
  "etiqueta": "2.5",
  "revisado": "2026-12-10T23:30:00Z",
  "titulo": "Git y GitHub desde cero: y cómo leer un repositorio antes de fiarte",
  "subtitulo": "El cuaderno de versiones de una carpeta, el sitio donde se comparte, lo que nunca se sube y la lista de comprobación antes de fiarte de un enlace",
  "minutos": 55,
  "dominios": [
    "D4"
  ],
  "portada": {
    "podras": [
      "Explicar con tus palabras cómo se guardan las versiones de una carpeta y dónde se comparte con otros.",
      "Preparar una carpeta de trabajo sin subir nunca datos de personas ni contraseñas.",
      "Revisar un proyecto publicado por un desconocido y decidir si fiarte antes de instalar o ejecutar nada.",
      "Pedir a Claude que guarde tus cambios por ti y comprobar lo que ha hecho."
    ],
    "porque": "Casi todo lo que se instala para trabajar con IA se publica en internet como una carpeta compartida con todas sus versiones. Quien sabe leerlas guarda cada cambio con red de seguridad, trabaja entre varios ordenadores sin perder nada y evita dos errores caros: publicar datos de personas o contraseñas, y ejecutar código de un desconocido.",
    "requisitos": [
      "Haber visto el tema 2.4 (script, librería y paquete) y el 2.3 (API y clave secreta).",
      "Saber abrir una carpeta y un archivo en tu ordenador."
    ],
    "proyecto": "Dejas escrita la lista de lo que nunca se publica y una lista de comprobación para revisar proyectos ajenos. Las usarás en el Copiloto de People Analytics: su carpeta de proyecto no tendrá datos reales dentro."
  },
  "lecciones": [
    {
      "id": "l1",
      "titulo": "Git: el cuaderno de fotos de una carpeta",
      "minutos": 13,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "El problema de informe_v2_definitivo",
          "texto": [
            "Seguro que has visto una carpeta con <code>informe_v1</code>, <code>informe_v2</code> y <code>informe_v2_definitivo_ahora_si</code>. Cada copia guarda una versión, pero nadie sabe qué cambió entre una y otra, y con veinte archivos es un caos.",
            "Imagina en su lugar un cuaderno de fotos fechadas de tu carpeta entera: cada foto lleva una nota que dice qué cambiaste y por qué, y puedes volver a cualquier foto. Ese cuaderno existe y se llama <strong>Git</strong>: un programa gratuito que corre en tu ordenador."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Repositorio y commit",
          "texto": [
            "La carpeta que Git vigila, junto con su cuaderno de fotos, es un <strong>repositorio</strong> (<em>repository</em>, o «repo»). Dentro de tu carpeta aparece una carpeta oculta llamada <code>.git</code>, que es donde Git guarda el cuaderno.",
            "Cada foto con su nota es un <strong>commit</strong>. La lista de todos los commits es el <strong>historial</strong> (<em>history</em>). Si algo se rompe, vuelves a la foto anterior sin perder el resto."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué es cada cosa en la analogía del cuaderno de fotos?",
            "cajas": [
              "El repositorio",
              "Un commit",
              "El historial"
            ],
            "items": [
              [
                "Tu carpeta de análisis vigilada por Git, con todo su cuaderno",
                0,
                "Es la carpeta y su cuaderno juntos."
              ],
              [
                "Una foto del estado de todos los archivos, con una nota",
                1,
                "Un commit es una versión guardada con su mensaje."
              ],
              [
                "La lista de todas las fotos, de la más antigua a la más reciente",
                2,
                "El historial es la secuencia completa de commits."
              ],
              [
                "«Corrige el filtro de bajas de la rotación mensual»",
                1,
                "Es la nota de un commit: dice qué cambió."
              ]
            ]
          }
        },
        {
          "tipo": "animacion",
          "titulo": "De un cambio a una foto guardada",
          "nodos": [
            [
              "Tu carpeta",
              "Donde editas"
            ],
            [
              "Zona de preparación",
              "Lo que entrará en la foto"
            ],
            [
              "Historial",
              "El cuaderno de fotos"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "git add: eliges qué cambios entran en la foto",
              "Puedes cambiar diez archivos y guardar solo los tres que forman un cambio con sentido."
            ],
            [
              1,
              2,
              "git commit: sacas la foto con su nota",
              "La foto queda guardada en el historial con tu mensaje, la fecha y tu nombre."
            ],
            [
              2,
              0,
              "Si algo se rompe, vuelves a una foto anterior",
              "El historial no se pierde: tu carpeta puede recuperar cualquier versión."
            ]
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Un commit por dentro",
          "intro": "La orden que guarda la foto, partida en trozos. Se escribe en la <strong>terminal</strong> (<em>terminal</em>), la ventana donde se teclean órdenes en vez de pulsar botones.",
          "partes": [
            [
              "git",
              "El programa",
              "Le dices a tu ordenador que use Git."
            ],
            [
              " commit",
              "La acción",
              "Saca la foto de lo que has preparado."
            ],
            [
              " -m",
              "La opción del mensaje",
              "Indica que a continuación va la nota."
            ],
            [
              " \"Corrige el filtro de bajas de la rotación mensual\"",
              "El mensaje",
              "Dice qué cambió y por qué: es lo que leerás dentro de seis meses."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Ordena los pasos para guardar un cambio que funciona.",
            "pasos": [
              [
                "Modificas un archivo y compruebas que funciona",
                "Solo se guarda lo que has comprobado."
              ],
              [
                "git status: miras qué ha cambiado",
                "Mirar no cambia nada y evita sorpresas."
              ],
              [
                "git add: eliges lo que entra en la foto",
                "Decides qué cambios forman esta versión."
              ],
              [
                "git commit con un mensaje claro",
                "La foto queda en el historial."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Rama: una copia de ensayo",
          "texto": [
            "Quieres probar una idea sin estropear lo que ya funciona. Para eso existe la <strong>rama</strong> (<em>branch</em>): una línea de fotos paralela, como una copia de ensayo. Lo que pase en ella no toca la línea principal.",
            "Si el ensayo sale bien, juntas los cambios con una <strong>fusión</strong> (<em>merge</em>). Si sale mal, descartas la rama y la principal sigue intacta."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Quieres probar un cálculo nuevo de rotación, pero tu informe actual ya lo usa el equipo. ¿Qué haces?",
            "o": [
              [
                "Cambiarlo directamente en la línea principal y avisar si falla",
                false,
                "Si falla, el equipo lo sufre antes de que lo sepas."
              ],
              [
                "Crear una rama de prueba, ensayar ahí y fusionarla solo si funciona",
                true,
                "La rama protege lo que ya funciona mientras ensayas."
              ],
              [
                "Copiar la carpeta entera como informe_v2_definitivo",
                false,
                "Es el problema que Git resuelve: copias sin notas ni orden."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Casi todo ocurre en tu ordenador",
          "texto": [
            "Git no necesita internet para lo básico: puedes sacar fotos, ver el historial y comparar versiones en un tren sin cobertura. Cada foto lleva un código largo de letras y números, un identificador único que cambia si cambia el contenido; por eso nadie puede alterar el historial sin que se note (Pro Git, «What is Git?»).",
            "Todo esto vive en tu máquina. Para compartirlo con otras personas u otros ordenadores hace falta un sitio en internet: lo verás en la lección 2."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "elegir",
            "p": "Haces cinco commits en un tren, sin conexión. ¿Qué ocurre?",
            "o": [
              [
                "Se pierden: sin internet Git no guarda nada",
                false,
                "Git trabaja casi todo en local."
              ],
              [
                "Se suben solos a internet al recuperar la conexión",
                false,
                "Nada se sube sin que lo ordenes."
              ],
              [
                "Quedan guardados en tu ordenador; los compartirás cuando tengas conexión",
                true,
                "Los commits son locales: guardar y compartir son dos pasos distintos."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "l2",
      "titulo": "GitHub y lo que nunca se sube",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "GitHub: el archivo compartido",
          "texto": [
            "Tu cuaderno de fotos vive en tu ordenador. Si cambias de ordenador, o quieres que otra persona lo vea, necesitas una copia en un sitio común. <strong>GitHub</strong> es un sitio web que guarda repositorios de Git en la nube y añade herramientas para colaborar (GitHub Docs, «About GitHub and Git»).",
            "No son lo mismo: Git es el programa que lleva el historial; GitHub es el servicio donde se aloja. Existen otros servicios parecidos, y un repositorio funciona igual en todos. Un repositorio de GitHub puede ser <strong>público</strong> (lo ve cualquiera) o <strong>privado</strong> (solo quien tú invites)."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Es de Git o de GitHub?",
            "cajas": [
              "Git (el programa)",
              "GitHub (el sitio web)"
            ],
            "items": [
              [
                "Sacar una foto de la carpeta con un mensaje",
                0,
                "Git lo hace en tu ordenador, sin internet."
              ],
              [
                "Ver en una web los avisos de fallos de un proyecto",
                1,
                "Son herramientas de colaboración que añade GitHub."
              ],
              [
                "Crear una rama de ensayo",
                0,
                "Es una función del propio Git."
              ],
              [
                "Decidir si el repositorio es público o privado",
                1,
                "La visibilidad la gestiona el sitio web."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Subir, traer y clonar",
          "texto": [
            "Para mover fotos entre tu ordenador y GitHub hay tres gestos. <strong>Push</strong> sube tus commits nuevos a GitHub. <strong>Pull</strong> trae los que hay allí y tú no tienes.",
            "El tercer gesto es <strong>clonar</strong> (<em>clone</em>): descargar una copia completa del repositorio, con su historial, en un ordenador que aún no lo tiene. La copia en GitHub se llama <strong>remoto</strong> (<em>remote</em>). Los tres gestos son los únicos de Git que hablan con internet."
          ]
        },
        {
          "tipo": "animacion",
          "titulo": "Un repositorio, dos ordenadores",
          "nodos": [
            [
              "Portátil de empresa",
              "Copia 1"
            ],
            [
              "GitHub",
              "La copia compartida"
            ],
            [
              "Portátil personal",
              "Copia 2"
            ]
          ],
          "pasos": [
            [
              0,
              1,
              "push: subes los commits del portátil de empresa",
              "GitHub guarda las fotos nuevas."
            ],
            [
              1,
              2,
              "pull: el portátil personal trae los commits nuevos",
              "Ahora las dos copias tienen el mismo historial."
            ],
            [
              2,
              1,
              "push: subes lo que has hecho en casa",
              "El trabajo de casa también queda compartido."
            ],
            [
              1,
              0,
              "pull: la copia de empresa se pone al día",
              "Nunca trabajas con una versión antigua."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "ordenar",
            "p": "Cambias de ordenador a mitad de día. Ordena lo que haces.",
            "pasos": [
              [
                "En el primer ordenador, git commit del cambio que funciona",
                "Primero se guarda la foto en local."
              ],
              [
                "En el primer ordenador, git push",
                "La foto sube a GitHub."
              ],
              [
                "En el segundo ordenador, git pull",
                "Traes la foto que acabas de subir."
              ],
              [
                "Sigues trabajando desde donde lo dejaste",
                "Las dos copias coinciden."
              ]
            ]
          }
        },
        {
          "tipo": "profesional",
          "titulo": "El caso de esta academia",
          "texto": [
            "Esta academia es un repositorio privado de GitHub sincronizado entre dos ordenadores: el de empresa, donde se aplica lo aprendido, y el personal. Cada cambio importante se guarda como commit y se sincroniza con push y pull.",
            "Una regla de trabajo propia: los commits solo los hace Claude cuando el alumno lo pide. Así cada foto del historial es una decisión de una persona, no un efecto secundario de que alguien haya tocado un archivo."
          ],
          "fuente": {
            "nombre": "GitHub Docs · About repositories",
            "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
            "oficial": true
          },
          "aprende": [
            "Un repositorio privado limita quién lo ve; no sustituye a no subir datos sensibles.",
            "Sincronizar dos ordenadores es siempre el mismo ciclo: commit, push y, en el otro, pull.",
            "Decidir cuándo se guarda una foto es una decisión humana, también si quien escribe los cambios es Claude."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Lo que nunca se sube",
          "texto": [
            "Un repositorio guarda todo el historial, y GitHub lo guarda también. Si subes por error una exportación con datos de personas o una clave secreta (la llave de una API, tema 2.3), y después borras el archivo, sigue en las fotos anteriores. Quien mire el historial lo verá.",
            "Por eso existe el <strong>.gitignore</strong>: un archivo de texto con una lista de nombres y patrones que Git debe ignorar. Se crea antes del primer commit, y no limpia lo ya subido (Git docs, «gitignore»)."
          ]
        },
        {
          "tipo": "desglose",
          "titulo": "Un .gitignore para un proyecto de análisis",
          "intro": "Cada bloque excluye un tipo de riesgo. Al unir los fragmentos sale el archivo completo; <code>#</code> abre un comentario y <code>*</code> significa «cualquier nombre».",
          "partes": [
            [
              "# Datos de personas: nunca al repositorio\n",
              "Comentario",
              "Explica para qué sirve el bloque a quien lo lea después."
            ],
            [
              "*.csv\n*.xlsx\ndatos/\n",
              "Datos",
              "Ignora cualquier CSV o Excel y la carpeta datos/: ahí caen las exportaciones del sistema de RR. HH."
            ],
            [
              "\n# Claves y configuración local\n.env\n*.key\n",
              "Claves",
              ".env es el archivo donde se guardan las claves secretas; *.key, las llaves sueltas."
            ],
            [
              "\n# Archivos temporales\n__pycache__/\n",
              "Temporales",
              "Restos que genera Python al ejecutar scripts: no aportan nada al historial."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "detectar",
            "p": "Este es el .gitignore de un compañero antes de subir su proyecto de rotación. ¿Qué línea sobra o qué falta?",
            "lineas": [
              "__pycache__/",
              ".ipynb_checkpoints/",
              "*.tmp",
              "# (no hay nada sobre datos ni claves)"
            ],
            "fallo": 3,
            "porque": "No excluye las exportaciones de personas ni el archivo de claves: se subirían en el primer commit y quedarían en el historial.",
            "arreglo": "Añadir *.csv, *.xlsx, datos/ y .env antes del primer commit."
          }
        },
        {
          "tipo": "video",
          "youtube": "DinilgacaWs",
          "titulo": "¿Qué es Git y GitHub? - Repositorios, ramas y mucho más",
          "canal": "Platzi",
          "idioma": "es",
          "oficial": false,
          "porque": "la diferencia entre Git, el cuaderno de fotos de tu carpeta, y GitHub, el archivo compartido, en dos minutos y medio. Es para fijar la idea; en «Para profundizar» tienes una explicación más larga y un curso para practicar."
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "RR. HH. · Un compañero sube a un repositorio público su análisis de absentismo con la exportación de plantilla incluida (datos reales). Se da cuenta a las dos horas.",
            "datos": [
              [
                "Contenido",
                "Script y exportación con datos de personas"
              ],
              [
                "Visibilidad",
                "Público"
              ],
              [
                "Tiempo expuesto",
                "Unas 2 horas"
              ],
              [
                "Plan del compañero",
                "Borrar el archivo y subir otro commit"
              ]
            ],
            "o": [
              [
                "Borrar el archivo y listo: ya no está",
                false,
                "Sigue en las fotos anteriores del historial; cualquiera puede verlo."
              ],
              [
                "Esperar a ver si alguien lo ha descargado",
                false,
                "En un incidente el tiempo cuenta: hay que avisar ya."
              ],
              [
                "Avisar de inmediato a TI y a protección de datos, retirar el acceso al repositorio y no confiar en el simple borrado",
                true,
                "Es un incidente de datos personales: se actúa y se avisa; borrar no limpia el historial."
              ]
            ],
            "experto": "Lo subido queda en el historial. Un dato personal subido por error es un incidente: aviso inmediato, no limpieza discreta. La prevención es el .gitignore antes del primer commit."
          }
        }
      ]
    },
    {
      "id": "l3",
      "titulo": "Leer un repositorio antes de fiarte",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "Cualquiera puede publicar",
          "texto": [
            "Un compañero te pasa por Teams un enlace de GitHub: «una skill buenísima para informes de RR. HH.». Una <strong>skill</strong> o un <strong>plugin</strong> de Claude son paquetes (tema 2.4) que Claude lee y a veces ejecuta, y pueden traer scripts que se ejecutan en tu ordenador.",
            "En GitHub publica cualquiera. Instalar algo de allí es ejecutar código de otra persona con tu cuenta y tus datos. Cómo se instalan se verá en el módulo 04; aquí aprendes lo que va antes: decidir si fiarte."
          ]
        },
        {
          "tipo": "captura",
          "id": "web-github-404",
          "titulo": "Un enlace que no abre",
          "intro": "Lo primero que puede pasar es un 404 (tema 2.1). En GitHub un repositorio privado o inexistente muestra la misma página, para no revelar cuál es el caso.",
          "marcas": [
            [
              28,
              27,
              "El código 404: el servidor funciona, pero esa dirección no existe… o no quiere decirte que existe."
            ],
            [
              28,
              48,
              "Si el repositorio es privado y no tienes permiso, GitHub también responde así."
            ],
            [
              46,
              86,
              "Ante un 404 de un enlace compartido, pregunta a quien lo mandó antes de buscar otro sitio."
            ]
          ],
          "fuente": {
            "nombre": "GitHub · página 404",
            "url": "https://github.com/esta-pagina-no-existe-academia/informe-plantilla"
          }
        },
        {
          "tipo": "idea",
          "titulo": "La portada de un repositorio",
          "texto": [
            "Cuando el enlace abre, ves en orden: quién lo publica, la lista de archivos y debajo el README (la portada, que dice qué es y cómo se usa). Leer en GitHub no ejecuta nada: puedes abrir cualquier archivo sin riesgo.",
            "Busca también la <strong>licencia</strong> (el permiso que da el autor para usarlo), los <strong>issues</strong> (avisos de fallos o peticiones, escritos por cualquiera) y las releases (versiones empaquetadas y descargables)."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué señal te da cada apartado de un repositorio?",
            "cajas": [
              "Quién lo mantiene",
              "Qué puedes hacer con él",
              "Qué problemas conocidos tiene"
            ],
            "items": [
              [
                "La fecha del último commit y quién lo publica",
                0,
                "Un proyecto cuidado cambia con regularidad y tiene autor identificable."
              ],
              [
                "El archivo LICENSE",
                1,
                "Dice qué permite el autor: usarlo, copiarlo, venderlo."
              ],
              [
                "La pestaña de issues con un aviso sin contestar",
                2,
                "Allí alguien puede haber señalado un fallo o un comportamiento raro."
              ],
              [
                "El README con una explicación clara",
                0,
                "Un autor que explica bien suele cuidar su trabajo (pero no es garantía)."
              ]
            ]
          }
        },
        {
          "tipo": "idea",
          "titulo": "Las estrellas no bastan",
          "texto": [
            "Las estrellas miden cuánta gente marcó el repositorio como interesante: popularidad, no revisión. No prueban que nadie haya leído el código, y se pueden inflar.",
            "Señales que sí informan: una cuenta antigua con otros proyectos; cambios recientes y avisos contestados; una licencia clara; y, sobre todo, <strong>qué archivos ejecutan código</strong> (scripts, instaladores) y qué datos tocan."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Señal",
              "Qué indica",
              "Qué haces"
            ],
            "filas": [
              [
                "Cuenta nueva y sin historial",
                "No se sabe quién hay detrás",
                "Más cautela; consulta con TI"
              ],
              [
                "Estrellas disparadas en pocos días",
                "Posible inflado",
                "Ignora el número; mira el contenido"
              ],
              [
                "Sin licencia",
                "Derechos de autor por defecto: no puedes reutilizarlo",
                "No usarlo en la empresa sin permiso"
              ],
              [
                "Un instalador que descarga más código",
                "Ejecuta algo que no has podido leer",
                "Léelo entero; si no lo entiendes, no instalar"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Dos repositorios de skills para informes de RR. HH. ¿Cuál revisarías con más calma y por qué?",
            "datos": [
              [
                "Repo A",
                "Organización con 4 años, licencia MIT, último cambio hace 2 semanas, issues contestados, solo texto de instrucciones"
              ],
              [
                "Repo B",
                "Cuenta de 6 semanas, sin licencia, 2.400 estrellas casi todas de esta semana, un issue sin contestar sobre envío de datos, un instalar.sh que descarga más archivos"
              ],
              [
                "Dato",
                "Los dos prometen lo mismo y tocarían datos de plantilla"
              ]
            ],
            "o": [
              [
                "El A: solo texto también puede esconder algo",
                false,
                "Puede, pero es el menos arriesgado y el más fácil de revisar."
              ],
              [
                "Los dos igual: el criterio es el número de estrellas",
                false,
                "Las estrellas no miden seguridad."
              ],
              [
                "El B: suma todas las alertas y ejecuta código que descarga más código",
                true,
                "Cuenta nueva, estrellas inusuales, sin licencia, aviso sin contestar e instalador: revisar a fondo o rechazar."
              ]
            ],
            "experto": "Las señales se suman. Empiezo por quien ejecuta código y tiene un aviso abierto; el A también se lee, pero pesa menos."
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Pedir a Claude una revisión previa de un repositorio",
          "donde": "chat",
          "situacion": "Un compañero comparte una skill de GitHub para informes de RR. HH. con datos de personas. Tú no instalas nada: pegas lo que ves (datos de la página, README y cada script) y pides una revisión. Claude solo juzga lo que le pegas; la decisión es de TI.",
          "piezas": [
            [
              "Eres un revisor de seguridad de software de una empresa. Voy a pegarte el contenido de un repositorio de GitHub que un compañero quiere instalar como skill de Claude, con datos de personas. Es una revisión previa: no instalo ni ejecuto nada y la decisión final es de TI.",
              "Fija el papel y deja claro que solo se revisa, que no se instala nada y quién decide.",
              "Claude actúa como instalador entusiasta y te da pasos para instalarlo."
            ],
            [
              "Para cada punto responde «sin hallazgos», «dudoso» o «riesgo», con la cita literal que lo justifica:\n1. Quién lo publica y señales de confianza.\n2. Actividad: último cambio y estado de los issues.\n3. Licencia: si existe y qué permite.\n4. Archivos que ejecutan código: qué hace cada uno.\n5. Qué archivos o conexiones de red toca.\n6. Si pide claves o credenciales.\n7. Si el README promete algo distinto de lo que hace el código.",
              "Convierte «¿es seguro?» en siete comprobaciones concretas, cada una con su prueba.",
              "Recibes un «parece fiable» sin saber en qué se basa."
            ],
            [
              "FORMATO: una tabla con los siete puntos y una conclusión de dos líneas: «instalar / no instalar / consultar con TI antes» y por qué.",
              "Una tabla se compara de un vistazo y la conclusión obliga a decidir.",
              "Un texto largo en el que se pierde lo importante."
            ],
            [
              "LÍMITES: no inventes nada. Si algo no está en lo que te pego, escribe «no consta; hay que mirarlo en el repositorio». No te fíes del README para juzgar su seguridad.",
              "Sin esto Claude rellena los huecos con suposiciones que parecen hechos.",
              "Una conclusión segura basada en datos que nunca vio."
            ],
            [
              "DATOS DE LA PÁGINA: [quién publica, antigüedad de la cuenta, estrellas, último commit, issues abiertos, licencia]\nCONTENIDO: [README y cada script, pegados enteros]",
              "Claude solo puede revisar lo que le das: con un enlace suelto, supondría.",
              "Le pasas solo el enlace y te devuelve una opinión sin contenido real."
            ]
          ],
          "descartado": [
            [
              "«Mira este enlace y dime si es seguro»",
              "Claude no ve la página por un enlace; supone, y tú lo tomas por una revisión."
            ],
            [
              "Pedirle que lo instale y lo pruebe con datos reales",
              "Ejecutar código sin revisar con datos de personas es justo el riesgo que se quiere evitar."
            ]
          ],
          "verifica": [
            "Cada punto lleva una cita literal que puedes comprobar en el repositorio.",
            "Lo que Claude no vio está marcado como «no consta», no como bueno.",
            "Compruebas tú la línea más importante (la que envía o descarga algo) antes de creerle.",
            "La conclusión pasa por TI antes de instalar nada."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Tu compañero propone esta forma de adoptar la skill. Hay tres fallos.",
            "lineas": [
              "«Tiene 2.400 estrellas, así que es de fiar.»",
              "«Pegamos el enlace en Claude y, si dice que es seguro, la instalamos.»",
              "«La probamos con la exportación real de la plantilla para ver si funciona.»",
              "«Si algo falla, avisamos a TI después.»"
            ],
            "fallos": [
              [
                0,
                "Las estrellas miden popularidad y se pueden inflar; no prueban que nadie revisara el código.",
                "Mirar quién publica, actividad, licencia, issues y el código que se ejecuta."
              ],
              [
                1,
                "Claude solo ve lo que le das; con un enlace, supone. Y la decisión de instalar es de la empresa.",
                "Pegarle el contenido real, verificar tú lo clave y consultar a TI antes."
              ],
              [
                2,
                "Probar con datos reales de personas antes de revisar los expone a un código desconocido.",
                "Primero revisión; después prueba aislada con datos ficticios y con aprobación de TI."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "l4",
      "titulo": "Git con un agente",
      "minutos": 14,
      "pantallas": [
        {
          "tipo": "idea",
          "titulo": "¿Y con un agente?",
          "texto": [
            "Un <strong>agente</strong> como Claude Code trabaja sobre los archivos de tu carpeta y puede ejecutar órdenes de Git por ti: crear una rama, preparar cambios, escribir el mensaje y hacer el commit. En el chat tú copiabas y pegabas; aquí lo hace él.",
            "Compensa cuando hay muchos archivos y cambios pequeños y repetidos. Cuesta supervisión: cada cosa que hace queda en el historial, así que alguien debe revisarla. Y un commit mal hecho es barato de deshacer; un envío a GitHub, no tanto."
          ]
        },
        {
          "tipo": "idea",
          "titulo": "Qué permisos dar",
          "texto": [
            "Un agente trabaja con permisos que tú decides. Regla práctica: lo que solo mira (<code>git status</code>, <code>git log</code>, <code>git diff</code>) puede ir libre. Lo que guarda o comparte (<code>git commit</code>, <code>git push</code>) debe pedir tu confirmación.",
            "Y hay una orden que no se permite nunca: <code>git push --force</code>, que sobrescribe el historial compartido y puede borrar el trabajo de otros. La política de esta academia es precisamente esa: commits solo a petición, nunca fuerza."
          ],
          "visual": {
            "tipo": "tabla",
            "cab": [
              "Orden",
              "Qué hace",
              "Permiso"
            ],
            "filas": [
              [
                "git status, git log, git diff",
                "Solo mira",
                "Libre"
              ],
              [
                "git add y git commit",
                "Guarda una foto en tu ordenador",
                "Pedir confirmación"
              ],
              [
                "git push",
                "Comparte con otros",
                "Pedir confirmación"
              ],
              [
                "git push --force",
                "Reescribe lo compartido",
                "Nunca"
              ]
            ]
          }
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "clasificar",
            "p": "¿Qué permiso darías a cada orden?",
            "cajas": [
              "Libre",
              "Pedir confirmación",
              "Nunca"
            ],
            "items": [
              [
                "git log para ver el historial",
                0,
                "Solo lee: no cambia nada."
              ],
              [
                "git commit",
                1,
                "Guarda una versión: debe ser decisión tuya."
              ],
              [
                "git push --force",
                2,
                "Reescribe lo compartido; puede perder trabajo ajeno."
              ],
              [
                "git push normal",
                1,
                "Comparte el trabajo con otros: se confirma."
              ],
              [
                "git diff para ver los cambios pendientes",
                0,
                "Solo muestra diferencias."
              ]
            ]
          }
        },
        {
          "tipo": "desglose",
          "titulo": "Cómo revisar lo que hizo el agente",
          "intro": "Dos órdenes de lectura que usarás tras cada intervención de un agente. Al unir las líneas sale la revisión completa.",
          "partes": [
            [
              "git diff",
              "Los cambios pendientes",
              "Muestra línea a línea qué se ha añadido (+) y quitado (-) y aún no está guardado."
            ],
            [
              "\ngit log --oneline",
              "El historial resumido",
              "Una línea por commit: ves qué fotos ha sacado el agente y con qué mensaje."
            ],
            [
              "\ngit show",
              "Un commit concreto",
              "Abre la última foto entera para comprobar que contiene lo que dice su mensaje."
            ]
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "escenario",
            "p": "Finanzas · Le pides a un agente que refactorice un modelo de valoración y te dice «hecho, he guardado tres commits». ¿Qué haces antes de dar el trabajo por bueno?",
            "datos": [
              [
                "Encargo",
                "Reorganizar el código del modelo, sin cambiar resultados"
              ],
              [
                "Respuesta del agente",
                "«Hecho: tres commits»"
              ],
              [
                "Riesgo",
                "Un cambio de fórmula pasaría desapercibido"
              ]
            ],
            "o": [
              [
                "Fiarme: ha dicho que está hecho y los commits existen",
                false,
                "Que haya commits no demuestra que el contenido sea el pedido."
              ],
              [
                "Leer git log y git diff de cada commit, ejecutar el modelo y comparar sus resultados con los de antes",
                true,
                "El historial dice qué cambió y la ejecución demuestra que no cambió el resultado."
              ],
              [
                "Pedirle al agente que se autoevalúe y creerle",
                false,
                "Un agente puede describir lo que quería hacer, no lo que hizo."
              ]
            ],
            "experto": "Un agente informa; no certifica. Compruebo el historial y el resultado antes de aceptar."
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Preparar un repositorio nuevo sin secretos",
          "donde": "agente",
          "situacion": "Tienes una carpeta con un script de analítica de rotación y una exportación ficticia. Pides a un agente (Claude Code) que la convierta en repositorio listo para compartir: README, .gitignore y primer commit, sin que entre ningún dato ni clave.",
          "piezas": [
            [
              "Actúa como un analista cuidadoso. Prepara esta carpeta como repositorio nuevo de una herramienta interna de analítica de rotación. Antes de ejecutar nada, enséñame el plan en cinco líneas y espera mi visto bueno.",
              "Obliga a un plan antes de tocar archivos: tú lo apruebas.",
              "El agente empieza a crear y subir cosas con supuestos propios."
            ],
            [
              "PASO 1 · .gitignore: créalo ANTES del primer commit. Debe excluir exportaciones (*.csv, *.xlsx, datos/), claves (.env, *.key) y temporales de Python.",
              "Es la defensa contra subir datos de personas o claves en la primera foto.",
              "El primer commit incluye la exportación y queda para siempre en el historial."
            ],
            [
              "PASO 2 · README.md: qué hace la herramienta, cómo se ejecuta, de dónde salen los datos (sin incluirlos) y quién la mantiene. Usa datos ficticios en los ejemplos.",
              "Quien herede el repositorio podrá usarlo sin llamarte.",
              "Un repositorio sin portada que nadie sabe usar en seis meses."
            ],
            [
              "PASO 3 · git status y enséñame qué archivos entrarían. Busca en ellos claves, correos o columnas con nombres de personas. Si encuentras algo, detente y avísame.",
              "La comprobación humana antes de guardar: ver qué entra evita el error caro.",
              "Entra un archivo sensible por no mirar la lista."
            ],
            [
              "PASO 4 · Solo si lo anterior está limpio: git add de los archivos revisados y UN commit con un mensaje claro. LÍMITES: no hagas git push, no crees repositorio remoto, no uses --force y no instales nada.",
              "Guarda la foto en local y deja el paso de compartir para ti.",
              "El agente sube el repositorio a un sitio público porque «es lo normal»."
            ]
          ],
          "descartado": [
            [
              "«Súbelo todo a GitHub y ya veremos»",
              "Sin .gitignore ni revisión, lo sensible acaba en el historial; borrarlo luego no lo quita."
            ],
            [
              "Dejar que el agente decida qué archivos entran",
              "La decisión de qué se guarda y se comparte es tuya."
            ]
          ],
          "verifica": [
            "El .gitignore existe y está en el primer commit.",
            "git log muestra un solo commit y git show lista solo los archivos esperados.",
            "Buscas tú «.env», «.csv» y los nombres de columnas sensibles en lo guardado: no aparece nada.",
            "No hay remoto configurado ni push hecho: compartirlo es tu siguiente decisión."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "mejorar",
            "p": "Mejora este mensaje de commit que escribiría un agente con prisa.",
            "original": "cambios",
            "modelo": "Corrige el filtro de bajas del cálculo de rotación mensual: excluía las bajas del último día del mes y subestimaba la tasa. Comprobado contra el recuento manual de diciembre (ficticio).",
            "mira": [
              "Qué se cambió, concretamente.",
              "Por qué: qué fallaba.",
              "Cómo se comprobó."
            ]
          }
        },
        {
          "tipo": "prompt",
          "titulo": "Revisar los cambios pendientes y proponer un commit",
          "donde": "agente",
          "situacion": "Has trabajado una hora y hay cambios sin guardar. Pides a un agente que los revise y te proponga el mensaje del commit, sin guardar ni subir nada hasta que tú lo decidas.",
          "piezas": [
            [
              "Revisa los cambios pendientes de este repositorio con git status y git diff. No modifiques ningún archivo, no hagas commit y no hagas push.",
              "Convierte al agente en revisor de solo lectura: nada cambia sin tu orden.",
              "El agente «arregla» cosas por el camino y mezcla cambios que no revisaste."
            ],
            [
              "Para cada archivo cambiado dime en una línea qué cambió y si el cambio es coherente con los demás. Señala cualquier archivo que no debería estar (datos, claves, temporales) o cualquier cambio que no tenga relación con el resto.",
              "Detecta mezclas y sorpresas: un commit debe contar una sola historia.",
              "Un commit gigante que mezcla tres cambios y nadie sabe deshacer."
            ],
            [
              "Propón el mensaje de commit: una primera línea de máximo 60 caracteres en presente («Corrige…», «Añade…»), una línea en blanco y dos líneas que expliquen por qué y cómo se comprobó. Si hay cambios sin relación, propón dividirlos en varios commits.",
              "Impone un formato que se lee bien en git log y obliga a explicar el porqué.",
              "Mensajes como «cambios» o «arreglos» que no sirven dentro de seis meses."
            ],
            [
              "LÍMITES: si no estás seguro de qué hace un cambio, dilo; no inventes. Termina preguntándome qué hago: «commit», «dividir» o «descartar».",
              "Deja la decisión en tus manos y evita respuestas sobreseguras.",
              "El agente supone una intención que no tienes y te la presenta como hecho."
            ]
          ],
          "descartado": [
            [
              "«Haz commit de todo con un mensaje adecuado»",
              "Guardas sin revisar y pierdes la oportunidad de detectar un archivo sensible."
            ],
            [
              "Pedirle que además haga push",
              "Compartir con otros es una decisión aparte, con confirmación."
            ]
          ],
          "verifica": [
            "Cada archivo de git status aparece en su resumen.",
            "Si hay un archivo que no esperabas, lo has mirado tú con git diff antes de aceptar.",
            "El mensaje propuesto dice qué, por qué y cómo se comprobó.",
            "No se ha ejecutado ningún commit ni push: lo ordenas tú."
          ]
        },
        {
          "tipo": "profesional",
          "titulo": "Así lo hacen los profesionales: pequeño, revisado, reversible",
          "texto": [
            "En equipos que trabajan con agentes, cada cambio va en su propia rama, con commits pequeños, y lo revisa una persona antes de fusionarlo. GitHub lo organiza con las <strong>pull requests</strong> (<em>pull request</em>, «PR»): una propuesta de cambio que otros leen, comentan y aprueban antes de que se una a la línea principal.",
            "La pestaña Files changed muestra el mismo diff que ves con git diff. Un agente no cambia el método; lo acelera. Por eso la regla se mantiene: la última revisión y la decisión de fusionar son de una persona."
          ],
          "fuente": {
            "nombre": "GitHub Docs · About pull requests",
            "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests",
            "oficial": true
          },
          "aprende": [
            "Una pull request es una revisión previa a fusionar, la misma idea que revisar un repositorio ajeno antes de instalarlo.",
            "Commits pequeños se revisan en minutos y se deshacen sin dolor.",
            "Con un agente, el cuello de botella no es escribir: es revisar."
          ]
        },
        {
          "tipo": "pregunta",
          "pieza": {
            "tipo": "auditar",
            "p": "Un compañero configura así a su agente para trabajar con Git. Hay tres fallos.",
            "lineas": [
              "Permitir sin preguntar git commit y git push, «para ir más rápido».",
              "Añadir al README «puede usar git push --force si hay conflicto».",
              "Pedirle al final solo que resuma lo que ha hecho.",
              "Probar siempre en una carpeta con una copia ficticia de los datos."
            ],
            "fallos": [
              [
                0,
                "Guardar y compartir sin confirmación quita tu última barrera: el agente puede subir lo que no debía.",
                "Dejar libres solo las órdenes de lectura; commit y push piden confirmación."
              ],
              [
                1,
                "--force reescribe el historial compartido y puede borrar trabajo de otros sin aviso.",
                "No permitirlo nunca; ante un conflicto, parar y preguntar."
              ],
              [
                2,
                "Un resumen del agente describe lo que quería hacer, no lo que hizo.",
                "Revisar tú git log y git diff antes de aceptarlo."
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
      "p": "Git o GitHub: ¿quién lo hace?",
      "cajas": [
        "Git (el programa)",
        "GitHub (el sitio web)"
      ],
      "items": [
        [
          "Guardar una versión con un mensaje, sin conexión",
          0,
          "Git funciona en local."
        ],
        [
          "Alojar el repositorio en la nube para compartirlo",
          1,
          "Eso es GitHub."
        ],
        [
          "Mostrar el historial de commits en tu terminal",
          0,
          "Lo hace Git en tu ordenador."
        ],
        [
          "Gestionar quién puede ver un repositorio privado",
          1,
          "Los permisos y la visibilidad son del servicio."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un commit es…",
      "o": [
        [
          "Una foto de todo el proyecto con una nota que explica el cambio",
          true,
          "Git guarda el estado completo en cada commit, con su mensaje."
        ],
        [
          "Una copia del archivo con otro nombre",
          false,
          "Eso es informe_v2_definitivo: justo lo que Git evita."
        ],
        [
          "Un aviso de que otra persona ha cambiado algo",
          false,
          "Eso se ve con pull o en GitHub; no es un commit."
        ]
      ]
    },
    {
      "tipo": "ordenar",
      "p": "Cierras tu jornada en el portátil de empresa y mañana seguirás en el personal. Ordena.",
      "pasos": [
        [
          "git status para ver qué hay pendiente",
          "Compruebas antes de guardar."
        ],
        [
          "git commit con un mensaje claro",
          "Guardas la foto en local."
        ],
        [
          "git push para subirla a GitHub",
          "La foto llega a la copia compartida."
        ],
        [
          "En el otro ordenador, git pull al empezar",
          "Te traes lo que subiste ayer."
        ]
      ]
    },
    {
      "tipo": "detectar",
      "p": "RR. HH. · Esto es lo que va a entrar en el primer commit de un proyecto de absentismo. ¿Cuál es el problema?",
      "lineas": [
        "README.md",
        "analisis.py",
        "datos/exportacion_plantilla.csv",
        ".gitignore"
      ],
      "fallo": 2,
      "porque": "Es una exportación del sistema de RR. HH.: son datos de personas y quedaría para siempre en el historial.",
      "arreglo": "Añadir datos/ al .gitignore y comprobar con git status que no entra."
    },
    {
      "tipo": "elegir",
      "p": "Un repositorio de GitHub no tiene archivo de licencia. ¿Qué significa?",
      "o": [
        [
          "Que es de uso libre",
          false,
          "Al revés: sin licencia se aplican los derechos de autor por defecto."
        ],
        [
          "Que GitHub lo ha prohibido",
          false,
          "No: simplemente no concede permisos."
        ],
        [
          "Que el autor conserva todos los derechos y no puedes reutilizarlo sin su permiso",
          true,
          "Así lo recoge la documentación de GitHub."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "Finanzas · Un analista quiere compartir un modelo de valoración con un colaborador externo mediante GitHub.",
      "datos": [
        [
          "Contenido",
          "Modelo en Python y una clave de una API de datos de mercado"
        ],
        [
          "Quién lo verá",
          "Un colaborador externo"
        ],
        [
          "Idea",
          "Hacerlo público por comodidad"
        ],
        [
          "Política",
          "Los datos de pago de mercado tienen licencia propia"
        ]
      ],
      "o": [
        [
          "Repositorio privado con acceso solo al colaborador, la clave fuera (.env ignorado) y la licencia de los datos revisada",
          true,
          "Acceso mínimo, secretos fuera y licencias comprobadas."
        ],
        [
          "Repositorio público: así no hay que invitar a nadie",
          false,
          "La clave y el modelo quedarían expuestos a cualquiera."
        ],
        [
          "Enviarlo por correo con la clave dentro",
          false,
          "La clave viaja sin control y queda en buzones."
        ]
      ],
      "experto": "Visibilidad privada, acceso mínimo, secretos en un archivo ignorado y la licencia de los datos revisada antes de compartir."
    },
    {
      "tipo": "auditar",
      "p": "Auditoría · Flujo de trabajo con Git de un equipo de análisis. Hay tres fallos.",
      "lineas": [
        "Primer commit con todo lo que hay en la carpeta.",
        "El .gitignore se añade «cuando haya tiempo».",
        "Un commit semanal con el mensaje «cambios».",
        "La clave de la API está en el script «para que funcione a la primera».",
        "El repositorio es privado y solo lo ve el equipo."
      ],
      "fallos": [
        [
          1,
          "El .gitignore tardío llega cuando los datos ya están en el historial.",
          "Crearlo antes del primer commit."
        ],
        [
          2,
          "Un commit semanal sin mensaje útil no sirve como red de seguridad ni como historial.",
          "Un commit por cada cambio que funciona, con el porqué."
        ],
        [
          3,
          "Una clave dentro del script se sube con el código y queda en el historial.",
          "La clave en un archivo .env ignorado o en una variable de entorno."
        ]
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un repositorio tiene 2.400 estrellas y un README muy vistoso. ¿Qué haces antes de instalarlo?",
      "o": [
        [
          "Instalarlo: con tantas estrellas será seguro",
          false,
          "Las estrellas miden popularidad, no seguridad."
        ],
        [
          "Pegar solo el enlace en Claude y preguntar si es seguro",
          false,
          "Claude solo opina de lo que lee; con un enlace, supone."
        ],
        [
          "Revisar quién lo publica, cuándo cambió, la licencia y qué archivos ejecutan código, y consultar con TI",
          true,
          "Es la lista de comprobación: lo popular no es lo verificado."
        ]
      ]
    },
    {
      "tipo": "mejorar",
      "p": "Mejora este prompt para que Claude revise un repositorio.",
      "original": "Mira este repositorio y dime si es seguro: [enlace].",
      "modelo": "Eres un revisor de seguridad de software de una empresa. Voy a pegarte el contenido de un repositorio de GitHub (datos de la página, README y scripts) que se quiere instalar como skill con datos de personas. Revisa solo lo que te pego: quién publica, actividad, licencia, archivos que ejecutan código, permisos y claves, y si el README coincide con el código. Para cada punto: «sin hallazgos», «dudoso» o «riesgo», con cita literal. Si algo no consta, dilo, no lo supongas. No des pasos de instalación. Termina con «instalar / no instalar / consultar con TI antes» y por qué. [contenido]",
      "mira": [
        "Quién es y para qué (revisor, revisión previa).",
        "Le das el contenido real, no solo el enlace.",
        "Puntos concretos y formato de salida.",
        "Límite: lo que no consta se dice, no se supone."
      ]
    },
    {
      "tipo": "elegir",
      "p": "Un agente te dice «hecho, he guardado dos commits». ¿Qué haces antes de aceptarlo?",
      "o": [
        [
          "Fiarme: los commits existen, así que está bien",
          false,
          "Que existan no prueba que contengan lo pedido."
        ],
        [
          "Leer git log y git diff de cada commit y comprobar el resultado",
          true,
          "El historial dice qué cambió y la prueba demuestra que funciona."
        ],
        [
          "Pedirle que se autoevalúe y creerle",
          false,
          "Un resumen describe lo que quería hacer, no lo que hizo."
        ]
      ]
    },
    {
      "tipo": "clasificar",
      "p": "Le das permisos a un agente de Claude Code. ¿Qué permiso para cada orden?",
      "cajas": [
        "Libre",
        "Pedir confirmación",
        "Nunca"
      ],
      "items": [
        [
          "git diff",
          0,
          "Solo muestra diferencias."
        ],
        [
          "git push",
          1,
          "Comparte con otros: se confirma."
        ],
        [
          "git push --force",
          2,
          "Reescribe el historial compartido."
        ],
        [
          "git commit",
          1,
          "Guarda una versión: decisión tuya."
        ]
      ]
    },
    {
      "tipo": "escenario",
      "p": "Educación · Una profesora quiere reutilizar ejercicios de un repositorio público con licencia Creative Commons con atribución, en un curso de pago.",
      "datos": [
        [
          "Contenido",
          "Ejercicios y diapositivas"
        ],
        [
          "Licencia",
          "Creative Commons con atribución"
        ],
        [
          "Uso",
          "Reutilizarlos y adaptarlos en un curso de pago"
        ],
        [
          "Duda",
          "¿Se puede?"
        ]
      ],
      "o": [
        [
          "Sí, es público: vale todo",
          false,
          "Público no significa libre de uso; manda la licencia."
        ],
        [
          "Leer qué permite y qué exige la licencia concreta (uso comercial, adaptaciones, atribución), citarlo y consultar con jurídico si hay dudas",
          true,
          "La licencia define lo permitido; en la duda, se consulta."
        ],
        [
          "No usarlo nunca: todo lo público tiene derechos",
          false,
          "Con una licencia que lo permite, se puede, cumpliendo sus condiciones."
        ]
      ],
      "experto": "Manda la licencia, no la visibilidad: leo qué permite y qué exige antes de reutilizar."
    }
  ],
  "hazlo": {
    "titulo": "Prepara tu .gitignore y revisa un repositorio público",
    "minutos": 25,
    "enunciado": "Elige un repositorio público conocido de código abierto (no instales nada). Pide a Claude, con el prompt de la lección 3, una revisión previa pegando solo lo que ves en su página. Después pídele que redacte un .gitignore para una carpeta tuya de análisis con datos ficticios, y contrasta ambas respuestas con lo que tú ves.",
    "prompt": "Eres un revisor de software y un mentor de Git para alguien que empieza de cero. Haz dos cosas.\n\nPARTE 1 · Revisión previa. Voy a pegarte los datos de la página de un repositorio público (quién publica, antigüedad de la cuenta, último commit, issues abiertos, licencia) y su README. Para cada punto responde «sin hallazgos», «dudoso» o «riesgo», con la cita literal. Si algo no consta, escribe «no consta; hay que mirarlo». No des pasos de instalación.\n\nPARTE 2 · .gitignore. Mi carpeta de análisis contiene: un script de Python, exportaciones en CSV y Excel de un sistema de RR. HH. (datos ficticios), una carpeta datos/ y un archivo .env con una clave. Escribe el .gitignore, con un comentario por bloque, y explica en una línea por qué cada bloque está ahí.\n\nFORMATO: dos secciones numeradas; cada término técnico, con su nombre en inglés entre paréntesis y explicado una sola vez.\nLÍMITES: no inventes datos del repositorio; marca como [HIPÓTESIS] lo que no puedas saber.\nVERIFICACIÓN: termina con tres comprobaciones que debo hacer yo antes de fiarme.\n\nDATOS DE LA PÁGINA: [pega aquí]\nREADME: [pega aquí]",
    "donde": "chat",
    "debeSalir": [
      "Una tabla o lista con los siete puntos de la revisión y una cita por cada uno.",
      "Lo que no pudo ver, marcado como «no consta».",
      "Un .gitignore con bloques de datos, claves y temporales, comentados.",
      "Tres comprobaciones finales que tú puedes hacer."
    ],
    "rubrica": [
      [
        "Datos protegidos",
        "Pega claves, nombres reales o datos de personas.",
        "Usa solo datos públicos y ficticios.",
        "Y comprueba que Claude no repite nada sensible."
      ],
      [
        "Revisión del repositorio",
        "Se queda en las estrellas.",
        "Revisa publicador, actividad, issues, licencia y archivos que ejecutan código.",
        "Y detecta si el README promete algo distinto del código."
      ],
      [
        ".gitignore",
        "Le falta excluir datos o claves.",
        "Excluye datos, claves y temporales, con comentarios.",
        "Y explica que no limpia lo ya subido y que va antes del primer commit."
      ],
      [
        "Verificación",
        "Acepta la respuesta sin mirar.",
        "Contrasta con la página real al menos un hallazgo.",
        "Y distingue lo comprobado de las hipótesis."
      ]
    ]
  },
  "profundizar": [
    {
      "titulo": "GitHub Docs · Get started",
      "url": "https://docs.github.com/en/get-started",
      "oficial": true,
      "minutos": 15,
      "busca": "La introducción a GitHub: cuentas, repositorios y la diferencia con Git."
    },
    {
      "titulo": "GitHub Docs · About repositories",
      "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
      "oficial": true,
      "minutos": 10,
      "busca": "Qué guarda un repositorio y qué significa público, privado o interno."
    },
    {
      "titulo": "GitHub Docs · Ignoring files",
      "url": "https://docs.github.com/en/get-started/git-basics/ignoring-files",
      "oficial": true,
      "minutos": 10,
      "busca": "Cómo se escribe un .gitignore y por qué no afecta a lo ya subido."
    },
    {
      "titulo": "Pro Git (en español) · git-scm.com/book/es",
      "url": "https://git-scm.com/book/es/v2",
      "oficial": true,
      "minutos": 30,
      "busca": "El capítulo 1 «Inicio - Sobre el control de versiones» y el 2 «Fundamentos de Git»."
    },
    {
      "titulo": "Claude Code · Common workflows (git)",
      "url": "https://code.claude.com/docs/en/common-workflows",
      "oficial": true,
      "minutos": 15,
      "busca": "Cómo pedir a Claude Code commits y pull requests: busca en la página la parte dedicada a git."
    },
    {
      "youtube": "3GymExBkKjE",
      "titulo": "Vídeo · Curso de Git y GitHub desde cero (MoureDev)",
      "busca": "Curso completo para principiantes: úsalo como consulta, por capítulos, cuando te atasques con un comando.",
      "oficial": false
    },
    {
      "youtube": "jGehuhFhtnE",
      "titulo": "Vídeo · ¿Qué es Git y cómo funciona? - La mejor explicación en español (EDteam)",
      "busca": "Cómo guarda Git las versiones por dentro, en unos 20 minutos y sin hacer un curso entero. Es el paso intermedio: el vídeo de la lección da la idea en dos minutos y el curso de MoureDev sirve para practicar.",
      "oficial": false
    }
  ],
  "glosario": [
    [
      "Git",
      "Programa que guarda versiones de una carpeta entera, con un mensaje cada una, en tu ordenador."
    ],
    [
      "Repositorio (repository)",
      "Carpeta vigilada por Git, con todo su historial."
    ],
    [
      "Commit",
      "Una versión guardada del proyecto con un mensaje que explica el cambio."
    ],
    [
      "Rama (branch) y fusión (merge)",
      "Línea de trabajo paralela para ensayar, y la unión de sus cambios con otra."
    ],
    [
      "GitHub",
      "Sitio web que aloja repositorios de Git y añade herramientas para colaborar."
    ],
    [
      "Remoto, push, pull y clonar",
      "Copia del repositorio en otro sitio; subir commits; traer los nuevos; descargar una copia completa."
    ],
    [
      ".gitignore",
      "Lista de archivos y patrones que Git debe ignorar, como datos y claves."
    ],
    [
      "README, licencia, issues y releases",
      "Portada de un repositorio, permisos de uso, avisos y peticiones, y versiones descargables."
    ],
    [
      "Pull request",
      "Propuesta de cambio que otros revisan antes de fusionarla con la línea principal."
    ]
  ],
  "repaso": [
    [
      "¿Qué diferencia hay entre Git y GitHub?",
      "Git es el programa que lleva el historial de una carpeta en tu ordenador; GitHub es el sitio web que aloja repositorios y permite compartirlos."
    ],
    [
      "¿Qué es un commit y por qué es una red de seguridad?",
      "Una foto del proyecto con una nota; si un cambio sale mal, vuelves a la anterior."
    ],
    [
      "¿Para qué sirve el .gitignore y cuándo se crea?",
      "Para que Git ignore datos de personas, claves y temporales; se crea antes del primer commit porque no quita lo ya subido."
    ],
    [
      "¿Por qué las estrellas no bastan para fiarte de un repositorio?",
      "Miden popularidad, no revisión; hay que mirar quién publica, actividad, issues, licencia y qué código ejecuta."
    ],
    [
      "¿Qué permisos darías a un agente con Git?",
      "Lectura libre; commit y push con confirmación; push --force nunca. Y revisar tú git log y git diff."
    ]
  ],
  "fuentes": [
    [
      "Pro Git · What is Git?",
      "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F"
    ],
    [
      "Pro Git (en español)",
      "https://git-scm.com/book/es/v2"
    ],
    [
      "Git docs · gitignore",
      "https://git-scm.com/docs/gitignore"
    ],
    [
      "GitHub Docs · About GitHub and Git",
      "https://docs.github.com/en/get-started/start-your-journey/about-github-and-git"
    ],
    [
      "GitHub Docs · Ignoring files",
      "https://docs.github.com/en/get-started/git-basics/ignoring-files"
    ],
    [
      "GitHub Docs · About repositories",
      "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
    ],
    [
      "GitHub Docs · Licensing a repository",
      "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository"
    ],
    [
      "GitHub Docs · About pull requests",
      "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
    ],
    [
      "GitHub Docs · About releases",
      "https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases"
    ],
    [
      "GitHub Docs · GitHub security features",
      "https://docs.github.com/en/code-security/getting-started/github-security-features"
    ]
  ]
};
