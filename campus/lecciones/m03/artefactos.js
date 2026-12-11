// ACTUALIZADO 2026-12-11 (ayuda oficial y claude.com/changelog): tipos nuevos: Docs, Slides y Design (todos los planes), Data (paneles; Pro y superiores), Sheets y Whiteboards (beta, Pro y superiores), Motion (beta, Team/Enterprise); Explore (beta, 9-dic-2026).
// Tema 3.5 (módulo 03, id 03-07) · Artefactos: qué son, qué pueden hacer y cuándo usarlos — FORMATO 10, rehecho el 2026-12-11 sobre la versión v8 del 2026-12-09.
// Cuatro lecciones: qué es un artefacto y cuándo elegirlo frente al chat o al archivo (3.4); pedirlo e iterarlo (calculadora de vacaciones ficticia);
// compartirlo y qué datos no entran nunca (panel de rotación ficticio); artefactos con IA dentro, cuándo se quedan cortos y «¿Y con un agente?».
// Casos: calculadora de vacaciones, panel de rotación y guía de bienvenida interactiva (todo ficticio, sin nombres reales ni exportaciones).
// Analogía única: la receta dicha por teléfono (el chat) frente a la receta impresa en una hoja que se queda sobre la mesa (el artefacto).
// Usa lo explicado antes: web, HTML y navegador (Bloque 2), git (2.5), subagentes y CLAUDE.md (2.7), mapa chat / proyecto / agente (3.1), contexto y proyectos (3.2), archivos y carpetas entradas/borradores/entregables (3.4).
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
// Capturas: solo `claude-artefactos` (existe en m03/capturas.js). Las marcas se heredan de la versión anterior (misma captura).
// Fuentes oficiales (verificadas por última vez el 2026-12-09 en la versión anterior; esta redacción se hizo SIN acceso a internet y no las ha vuelto a abrir):
// - Claude Help Center · What are artifacts and how do I use them? https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
// - Claude Help Center · Share artifacts https://support.claude.com/en/articles/9547008-share-artifacts
// - Claude Help Center · Artifacts admin guide for Team and Enterprise plans https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans
// POR CONFIRMAR antes de publicar (TODAS las afirmaciones de producto de la lección, procedentes de la versión v8 verificada el 2026-12-09, no reabiertas hoy):
// 1. Un artefacto es un resultado que Claude crea y que se abre en una ventana junto a la conversación; se edita y cada cambio queda como versión que se puede ver y recuperar.
// 2. Los artefactos se guardan en una página «Artefactos» de la cuenta, con pestañas «Todo», «Tuyos» y «Compartido contigo» y un botón + para crear uno (marcas de la captura).
// 3. Tipos de artefacto: documento, presentación, hoja de cálculo, página web sencilla, panel de datos, diagrama y pequeña aplicación; los nombres exactos y los planes que los incluyen cambian (la lección solo dice «mira qué te ofrece tu cuenta»).
// 4. Una pequeña aplicación es una página web de un solo archivo (HTML, CSS y JavaScript) que se ejecuta en el navegador; los cálculos los hace el código de la página.
// 5. Un artefacto empieza siempre privado (solo lo ve quien lo crea).
// 6. Al compartir se elige quién lo abre (solo tú, personas concretas, tu organización, cualquiera con el enlace) y qué puede hacer (ver, comentar o editar); las opciones exactas dependen del plan.
// 7. En Team y Enterprise, quien administra la organización decide si se puede compartir hacia fuera; por defecto está desactivado; el acceso se puede retirar después.
// 8. En artefactos creados en un chat y compartidos en planes de equipo y empresa, quien los abre puede llegar a los adjuntos y archivos de ese chat.
// 9. Los artefactos pueden guardar datos entre visitas: almacenamiento personal (privado de cada persona) y compartido (lo ven todas las personas que usan el artefacto).
// 10. Artefactos con IA dentro: cada persona entra con su propia cuenta de Claude, el uso cuenta en su propio plan (no en el de quien lo creó), no hacen falta claves y la primera vez se pide permiso.
// 11. Para quien llega desde fuera de la organización (sin cuenta de Claude), las partes que usan Claude no funcionan.
// 12. Un artefacto compartido desde una conversación nueva, sin adjuntos, no expone archivos (consecuencia de la afirmación 8).
// - La regla de no mostrar grupos de menos de cinco personas es una convención habitual de People Analytics, NO una cifra oficial ni una norma legal: la fija cada empresa.
// - Nada de precios, límites de uso ni facturación: la lección no los afirma.
// VERIFICADO el 2026-12-11 (ayudas 17153992, 9547008 y 16994751, leídas): se abre junto al chat; empieza privado; alcances según plan
//   (Free: solo enlace; Pro/Max/Ultra: solo tú, enlace o invitación; Team/Enterprise: invitados, organización o enlace); permisos Viewer,
//   Commenter y Editor; External sharing desactivado por defecto en Team/Enterprise y se puede retirar; almacenamiento personal y compartido;
//   con IA dentro: cuenta y plan de cada persona, sin claves, permiso la primera vez, sin sesión no funciona. Matices aplicados: versiones
//   solo al editar con Claude («Undo»); adjuntos accesibles solo en artefactos publicados con el enlace antiguo. Sin confirmar: pestañas de la captura.
window.LECCIONES_V5['03-07'] = {
  id: '03-07',
  modulo: '03',
  orden: 5,
  formato: 10,
  etiqueta: '3.5',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Artefactos: qué son, qué pueden hacer y cuándo usarlos',
  subtitulo: 'De la respuesta que se va con la conversación a una hoja que se queda: se toca, se mejora, se comparte con cabeza y se sabe cuándo se queda corta',
  minutos: 55,
  dominios: ['D2', 'D5'],
  portada: {
    podras: [
      'Explicar qué es un artefacto y decidir si lo que necesitas debe ser un artefacto, un archivo (3.4) o una respuesta en el chat.',
      'Pedir una calculadora o un panel con fórmulas tuyas, un ejemplo con resultado conocido y casos raros para probarlo.',
      'Compartirlo con los permisos mínimos y saber qué datos de personas no entran nunca.',
      'Reconocer cuándo un artefacto se queda corto y conviene pasar a un trabajo de código con un agente.'
    ],
    porque: 'En una empresa, la herramienta que se enseña mañana vale más que la perfecta que llega dentro de tres meses. Un artefacto te permite probar una idea con tu equipo en una tarde. Pero un enlace compartido con datos de personas es un incidente de confidencialidad. Quien sabe construir rápido y, a la vez, decidir qué se comparte y cuándo parar, convierte un prototipo en una decisión bien tomada.',
    requisitos: [
      'Conocer la web, el HTML y el navegador del Bloque 2.',
      'Haber visto archivos y carpetas de trabajo (3.4) y el mapa chat / proyecto / agente (3.1).'
    ],
    proyecto: 'Dejas montado el método del Copiloto de People Analytics para prototipar herramientas pequeñas (calculadoras, paneles y guías) con datos ficticios, y el criterio para pasar a un proyecto de código cuando entren datos reales.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué es un artefacto y cuándo elegirlo',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La hoja que se queda sobre la mesa',
          texto: [
            'Hasta ahora, cada respuesta de Claude era conversación: sube con cada mensaje y, si quieres usarla, la copias y la pegas en otro sitio. Es como decir una receta por teléfono.',
            'Un <strong>artefacto</strong> (<em>artifact</em>) es la receta impresa en una hoja que dejas sobre la mesa: un resultado que Claude crea y que se abre en una ventana junto a la conversación. Lo abres, lo tocas, lo cambias y lo envías sin copiar nada.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cinco cosas que puede ser',
          texto: [
            'Un artefacto no es un tipo de archivo, sino una forma de entregar. Puede ser un documento, una página web, un panel, un diagrama o una pequeña aplicación. Desde finales de 2026 Claude ofrece tipos con nombre propio: documentos, presentaciones y diseños en todos los planes; paneles de datos en los de pago; y hojas de cálculo y pizarras en beta. Los planes que incluyen cada uno cambian: mira qué te ofrece tu cuenta.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Documento', 'Un informe o una política que se edita y se guarda por versiones.'],
              ['Página web', 'Una página sencilla: una guía de bienvenida o una página resumen.'],
              ['Panel de datos (dashboard)', 'Cifras y gráficos para mirar de un vistazo.'],
              ['Diagrama', 'Cajas y flechas: un proceso de selección o un organigrama.'],
              ['Pequeña aplicación', 'Algo que se toca: una calculadora o un cuestionario.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Basta la respuesta en el chat o conviene un artefacto?',
            cajas: ['Respuesta en el chat', 'Artefacto'],
            items: [
              ['Explicar en dos líneas qué es el absentismo', 0, 'Es corta, se lee una vez y no se reutiliza.'],
              ['Una calculadora de vacaciones que el equipo abrirá cada semana', 1, 'Se toca, se reutiliza y se envía con un enlace.'],
              ['Una guía de bienvenida con pasos que cada persona nueva marca', 1, 'Es interactiva y se comparte con quien la necesite.'],
              ['La respuesta a «¿qué fórmula uso para un porcentaje?»', 0, 'Consulta puntual: el chat es suficiente.'],
              ['Un panel con la rotación por área para enseñar en una reunión', 1, 'Es un resultado para mirar y para repartir, no para leer una vez.']
            ]
          }
        },
        {
          tipo: 'captura',
          id: 'claude-artefactos',
          titulo: 'Dónde viven tus artefactos',
          pie: 'La página Artefactos de tu cuenta. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [12, 17, 'Pestañas Todo, Tuyos y Compartido contigo: separan lo que has creado de lo que otras personas han compartido contigo.'],
            [40, 82, 'Los tipos para crear: cada uno parte de una plantilla pensada para ese resultado.'],
            [97, 17, 'El botón + para empezar uno nuevo sin pasar por una conversación.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Por dentro es una página web',
          texto: [
            'Una pequeña aplicación en un artefacto es una <strong>página web de un solo archivo</strong> (<em>single-file web page</em>): HTML para la estructura, CSS para el aspecto y JavaScript para la lógica, todo junto, como viste en el Bloque 2. Se ejecuta en tu navegador, por eso funciona sin instalar nada.',
            'Y los cálculos los hace el código de la página, no Claude cada vez que pulsas un botón. Claude escribe la calculadora una vez; la calculadora calcula siempre igual.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Del chat a la hoja guardada',
          nodos: [
            ['Tú', 'Pides la calculadora'],
            ['Claude', 'Escribe la página'],
            ['Ventana lateral', 'Se abre al lado del chat'],
            ['Página Artefactos', 'Queda guardada']
          ],
          pasos: [
            [0, 1, 'Pides la calculadora de vacaciones con tus fórmulas', 'Cuanto más claro el encargo, menos tendrá que adivinar Claude.'],
            [1, 2, 'Claude escribe la página y se abre junto a la conversación', 'La conversación sigue a la izquierda; lo que usas está a la derecha.'],
            [2, 0, 'Pruebas un caso y pides un cambio', 'Cada cambio queda guardado: puedes volver atrás si algo se rompe.'],
            [2, 3, 'El artefacto queda guardado en tu página Artefactos', 'Lo encuentras sin buscar en conversaciones antiguas.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En una calculadora de vacaciones hecha como artefacto, alguien cambia la fecha de incorporación. ¿Quién hace la cuenta nueva?',
            o: [
              ['Claude, que vuelve a pensar la respuesta con cada cambio', false, 'No: Claude escribió la página una vez; no interviene en cada pulsación.'],
              ['El código de la página, que se ejecuta en el navegador de quien la usa', true, 'Es lo que hace una página web de un solo archivo: la lógica va dentro y calcula siempre igual.'],
              ['El sistema de RR. HH. de tu empresa, al que se conecta la página', false, 'La página no está conectada al sistema de RR. HH.; solo usa los datos que escribes en ella.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Artefacto, archivo o chat',
          texto: [
            'Del tema 3.4 sabes crear archivos (Excel, Word, PDF). La diferencia: un archivo sale de la conversación y se va a otro programa; un artefacto vive donde lo creaste y se abre con un enlace. Elige por lo que vaya a hacer quien lo reciba.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Necesitas…', 'Mejor', 'Por qué'],
            filas: [
              ['Una idea o una respuesta para leer ahora', 'Chat', 'No hace falta guardarla ni repartirla.'],
              ['Un documento que otra persona edita y recalcula', 'Archivo (3.4)', 'Vive en el programa que ya usa el equipo.'],
              ['Algo que se toca y se abre con un enlace', 'Artefacto', 'Interactivo y sin instalar nada.'],
              ['Cifras reales, permisos por persona y años de vida', 'Otra herramienta', 'Lo verás en la última lección.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: 'evPK4BoN_d8',
          titulo: '¿Qué son los Artefactos en Claude?',
          canal: 'Datademia',
          idioma: 'es',
          oficial: false,
          porque: 'La idea en cuatro minutos y en castellano: qué es un artefacto (0:08) y cómo se crea uno (1:14). Es anterior a los artefactos nuevos de noviembre de 2026, así que algunas pantallas han cambiado; en «Para profundizar» tienes uno al día.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Mañana, en diez minutos, quieres enseñar al equipo de selección cómo sería una guía de bienvenida interactiva para las personas que se incorporan. El texto de la guía es ficticio.',
            datos: [
              ['Objetivo', 'Enseñar la idea y recoger opiniones'],
              ['Datos', 'Texto ficticio, sin personas reales'],
              ['Plazo', 'Mañana por la mañana'],
              ['Vida útil', 'Una semana, si gusta se rehará']
            ],
            o: [
              ['Un Excel con una hoja por paso de la guía', false, 'Un Excel no es la forma natural de una guía con pasos que se marcan, y costaría más enseñarla.'],
              ['Un desarrollo a medida con un agente, con su carpeta y sus pruebas', false, 'Es demasiado para validar una idea: cuesta más y tarda más que la propia reunión.'],
              ['Un artefacto con el texto ficticio, que se abre con un enlace o en pantalla', true, 'Se construye en una tarde, se toca y no compromete nada si no gusta.']
            ],
            experto: 'Para validar una idea se elige lo más barato que se pueda tocar. El artefacto es el prototipo; si gusta, se decide cómo construirlo bien.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Pedirlo bien e iterarlo',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Pedir un artefacto es dar un encargo',
          texto: [
            'Un buen encargo dice cinco cosas: para quién es, qué entra y qué sale, cómo se calcula, un ejemplo con resultado conocido y qué no debe hacer. La fórmula la pones tú: si le dejas decidir, Claude inventará una «razonable» que no es la de tu empresa.',
            'El ejemplo con resultado conocido lo calculas tú a mano antes de pedir. Así Claude puede comprobarse y tú tienes con qué comparar.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Para quién', 'Personas que no programan: debe entenderse sin explicación.'],
              ['Entra y sale', 'Qué datos se escriben y qué resultados se ven.'],
              ['Fórmula', 'La cuenta exacta, escrita por ti.'],
              ['Ejemplo', 'Un caso con resultado conocido, hecho a mano.'],
              ['Límites', 'Sin guardar datos, sin datos reales, con la hipótesis visible.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'La calculadora de vacaciones',
          donde: 'chat',
          situacion: 'Una calculadora para el equipo de RR. HH. con una política ficticia de 24 días al año. Sirve para estimar cuántos días le quedan a alguien que se incorpora a mitad de año. Nadie tomará una decisión real con ella: se valida el cálculo y la pantalla.',
          piezas: [
            [
              'Crea un artefacto: una calculadora de vacaciones para personas de RR. HH. que no programan. Debe entenderse sin explicación.',
              'Dice qué es y para quién: fija el nivel de lenguaje y de pantalla.',
              'Claude diseña para un perfil técnico imaginario y llena la pantalla de opciones.'
            ],
            [
              'ENTRADAS: días de vacaciones al año (24 por defecto, editable), mes de incorporación (de enero a diciembre) y días ya disfrutados.',
              'Lista lo que se escribe y con qué valores empieza: nadie parte de una pantalla vacía.',
              'Claude decide qué campos pedir y se deja alguno que necesitas.'
            ],
            [
              'CÁLCULO (aplícalo exactamente así): meses que quedan = 13 − número del mes de incorporación; días devengados = días al año × meses que quedan / 12; días pendientes = días devengados − días disfrutados.',
              'La fórmula es tuya, escrita paso a paso: nadie tiene que adivinarla.',
              'Claude usa su idea de lo «habitual» y la regla ya no es la de tu empresa, sin que nadie lo note.'
            ],
            [
              'SALIDA: los tres resultados con un decimal y una línea visible: «Política ficticia de 24 días; no sustituye al convenio ni al sistema de RR. HH.».',
              'Deja claro qué se ve y avisa de que es un piloto.',
              'Alguien toma el resultado por una cifra oficial.'
            ],
            [
              'EJEMPLO PARA COMPROBAR: 24 días, incorporación en abril, 5 disfrutados → 9 meses que quedan, 18,0 devengados y 13,0 pendientes. Comprueba este ejemplo antes de entregármelo y dime si coincide.',
              'Es tu prueba y la de Claude: un caso con resultado conocido.',
              'No hay forma rápida de saber si la calculadora calcula bien.'
            ],
            [
              'LÍMITES: no guardes datos, no llames a ningún servicio y no uses datos reales. Texto en español y una etiqueta clara en cada campo.',
              'Cierra lo que podría complicar el artefacto sin que lo pidas: menos piezas, menos riesgos.',
              'Claude añade funciones que no necesitas, como guardar historial.'
            ]
          ],
          descartado: [
            ['«Hazme una calculadora de vacaciones»', 'Claude elige la fórmula, el redondeo y los días al año: saldrá algo vistoso con una regla que no es la tuya.'],
            ['Pedir la calculadora como Excel (3.4)', 'Vale si el equipo la va a retocar con fórmulas; aquí se quiere algo que se abra con un enlace, sin descargar y sin instalar nada.']
          ],
          verifica: [
            'Metes el ejemplo (24 días, abril, 5 disfrutados) y salen 18,0 y 13,0.',
            'Pruebas enero (12 meses: 24,0 devengados) y diciembre (1 mes: 2,0).',
            'Escribes 30 días disfrutados: ¿avisa del saldo negativo o lo deja pasar?',
            'La línea de «política ficticia» se ve sin pulsar nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este encargo producirá una calculadora con una regla que no es la tuya. ¿Qué línea?',
            lineas: [
              'Crea una calculadora de vacaciones para el equipo de RR. HH.',
              'Entradas: días al año, mes de incorporación y días disfrutados.',
              'Calcula los días pendientes con las reglas habituales de vacaciones.',
              'Usa solo datos ficticios y muestra la hipótesis en pantalla.'
            ],
            fallo: 2,
            porque: '«Las reglas habituales» las decide Claude: el reparto por meses y el redondeo serán los suyos y nadie lo notará.',
            arreglo: 'Escribir la fórmula exacta y un ejemplo con resultado conocido para comprobarlo.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un cambio cada vez',
          texto: [
            'Después del primer resultado, mejóralo pidiendo un cambio cada vez: «añade un aviso si los días disfrutados superan los devengados». Cuando Claude lo edita, guarda una <strong>versión</strong> (<em>version</em>) nueva, y si el cambio empeora algo puedes deshacerlo.',
            'Si pides tres cambios a la vez y algo falla, no sabes cuál lo rompió. Y tras cada cambio, repite tu ejemplo conocido: un retoque de aspecto puede estropear una cuenta.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El ciclo de mejora',
          nodos: [
            ['Tú', 'Pides un cambio'],
            ['Claude', 'Cambia la página'],
            ['Artefacto', 'Cambio guardado'],
            ['Ejemplo', '24, abril, 5 → 13,0']
          ],
          pasos: [
            [0, 1, 'Pides un solo cambio: el aviso de saldo negativo', 'Un cambio pequeño es fácil de comprobar.'],
            [1, 2, 'Claude guarda el cambio', 'La anterior no se pierde: queda guardada por si hay que volver.'],
            [2, 3, 'Repites el ejemplo conocido', 'Si el 13,0 sigue saliendo, el cambio no rompió la cuenta.'],
            [3, 0, 'Si falla, vuelves a la versión anterior o lo señalas', 'Con un solo cambio por vuelta, sabes qué lo causó.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para construir la calculadora.',
            pasos: [
              ['Calcular a mano el ejemplo (24, abril, 5 → 13,0)', 'Sin un resultado conocido no hay con qué comparar.'],
              ['Escribir el encargo con fórmula, ejemplo y límites', 'Lo que no escribes lo inventa Claude.'],
              ['Comprobar el ejemplo en el artefacto y probar los casos raros', 'La prueba va antes de enseñar nada.'],
              ['Pedir los cambios de uno en uno y repetir el ejemplo tras cada uno', 'Así sabes qué cambio estropeó algo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las trampas encuentran lo que el ejemplo no ve',
          texto: [
            'Un caso feliz no basta. Prueba también las <strong>trampas</strong> (<em>edge cases</em>): un campo vacío, un cero, un valor extremo o una opción rara. Apunta antes qué debe salir en cada una; si no, no sabrás si el resultado es bueno o solo «parece bien».'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Trampa', 'Debe salir'],
            filas: [
              ['Incorporación en enero', '24,0 días devengados'],
              ['Incorporación en diciembre', '2,0 días devengados'],
              ['0 días al año', '0,0 y ningún error en pantalla'],
              ['40 días disfrutados', 'Aviso de saldo negativo']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe este encargo para que la calculadora de antigüedad se pueda comprobar.',
            original: 'Haz una web para calcular la antigüedad de las personas del equipo.',
            modelo: 'Crea un artefacto: calculadora de antigüedad para el equipo de RR. HH. (personas no técnicas).\nENTRADAS: fecha de alta y fecha de referencia (editable).\nCÁLCULO (aplícalo exactamente así): antigüedad en años = días entre las dos fechas / 365,25, con un decimal.\nSALIDA: la antigüedad en años y una línea de hipótesis visible: «Datos ficticios; sin nombres».\nEJEMPLO PARA COMPROBAR: alta 1 de marzo de 2020, referencia 1 de marzo de 2025 → 5,0 años.\nLÍMITES: no guardes datos, no llames a ningún servicio y no pidas nombres. Comprueba el ejemplo antes de entregarlo.',
            mira: [
              'Dice para quién es y qué entra y qué sale.',
              'Da la fórmula exacta, no «cuánto lleva trabajando».',
              'Incluye un ejemplo con resultado conocido para comprobar.',
              'No pide nombres y marca los datos como ficticios.'
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Claude te dice «he comprobado tu ejemplo y coincide». Pero al meter 24 días, abril y 5 disfrutados tú ves 12,0 pendientes, y no 13,0.',
            datos: [
              ['Lo que dice Claude', '«El ejemplo coincide»'],
              ['Lo que ves', '12,0 pendientes'],
              ['Esperado', '13,0 pendientes'],
              ['Uso', 'El equipo la abrirá mañana']
            ],
            o: [
              ['Creerle: ha comprobado el ejemplo y habrá sido un descuido tuyo', false, 'Lo que dice Claude no sustituye lo que ves: tu prueba es la que manda.'],
              ['Rehacerlo todo desde cero con otro encargo distinto', false, 'Tirar lo hecho sin saber qué falló no garantiza que el nuevo no falle igual.'],
              ['Señalarle el caso exacto y el resultado esperado y pedir que corrija solo eso; después repetir el ejemplo y las trampas', true, 'Un fallo concreto se corrige con un cambio concreto, y se vuelve a comprobar.']
            ],
            experto: 'Se prueba el artefacto, no la declaración del modelo. Con un caso conocido a mano, el error se ve en diez segundos.'
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Compartirlo con cabeza: el panel de rotación',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un panel que parece real y no lo es',
          texto: [
            'El mejor ejemplo para aprender es un panel de rotación con datos inventados: cifras que parecen de verdad, pero escritas dentro de la propia página. No viene de ningún sistema de RR. HH.',
            'Por eso es un prototipo: sirve para acordar con dirección qué cifras quiere ver y cómo, no para decidir nada. Y por eso se puede compartir sin que ninguna persona real quede expuesta.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'El panel de rotación ficticio',
          donde: 'chat',
          situacion: 'Un panel para el comité de dirección de una empresa ficticia, con cuatro áreas inventadas. Lo harás en una conversación nueva, sin archivos adjuntos, y comprobarás las cifras a mano antes de enseñarlo.',
          piezas: [
            [
              'Crea un artefacto: un panel de rotación voluntaria por área para el comité de dirección de una empresa ficticia. Una sola pantalla, texto en español.',
              'Dice qué es, para quién y que cabe en una pantalla.',
              'Claude lo llena de gráficos y pestañas que nadie pidió.'
            ],
            [
              'DATOS (FICTICIOS, escritos dentro de la página): Tecnología, plantilla media 120, bajas voluntarias 9. Finanzas, 40 y 2. Operaciones, 300 y 27. Comercial, 80 y 6.',
              'Los datos van en el encargo y son inventados: no hay nada real que filtrar.',
              'Claude inventa sus propias cifras o te pide una exportación real.'
            ],
            [
              'CÁLCULO (aplícalo exactamente así): rotación = bajas voluntarias / plantilla media × 100, con un decimal. La rotación total usa la suma de bajas y la suma de plantillas, no la media de los porcentajes.',
              'La fórmula es tuya y avisa de la trampa más típica: promediar porcentajes.',
              'El total sale mal sin que nadie lo vea, con aspecto de cifra exacta.'
            ],
            [
              'SALIDA: un gráfico de barras por área, la rotación total en grande y, si un área tiene menos de 5 bajas, la etiqueta «grupo pequeño» en lugar de su porcentaje.',
              'Aplica la convención de no enseñar grupos pequeños, que podrían señalar a personas.',
              'Una cifra de dos bajas pone nombre y apellidos sin necesidad.'
            ],
            [
              'EJEMPLO PARA COMPROBAR: Tecnología 9 / 120 → 7,5 %; total 44 / 540 → 8,1 % (no 7,3 %, que sería la media de los porcentajes); Finanzas debe salir como «grupo pequeño».',
              'Tres resultados conocidos para comprobar, uno de ellos la trampa.',
              'No distingues una cifra buena de una que solo lo parece.'
            ],
            [
              'LÍMITES: no guardes datos, no llames a ningún servicio y no uses datos reales. Escribe en pantalla «Datos ficticios · prototipo». Comprueba el ejemplo antes de entregármelo.',
              'Cierra lo que complicaría el artefacto y deja a la vista que es un piloto.',
              'El panel parece oficial y alguien lo cita en una reunión.'
            ]
          ],
          descartado: [
            ['Pegar una exportación real «para que se vea realista»', 'Pondrías datos de personas en una página que se comparte con un enlace, sin ninguna ventaja para validar el diseño.'],
            ['«Hazme un panel de rotación»', 'Claude elige la definición y puede promediar los porcentajes: la cifra total sale mal y nadie lo detecta.']
          ],
          verifica: [
            'Tecnología sale a 7,5 % y el total a 8,1 %, no a 7,3 %.',
            'Finanzas aparece como «grupo pequeño», sin porcentaje.',
            'Cambias en el código una cifra de bajas y el gráfico y el total se mueven.',
            '«Datos ficticios · prototipo» se ve sin pulsar nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El panel muestra una rotación total de 7,3 %, y a mano te sale 8,1 %. ¿Qué ha pasado probablemente?',
            o: [
              ['Ha sumado también las bajas de Finanzas dos veces', false, 'Eso subiría la cifra, no la bajaría a 7,3 %.'],
              ['Ha promediado los cuatro porcentajes en lugar de sumar bajas y plantillas', true, 'La media de 7,5, 5,0, 9,0 y 7,5 da 7,25, redondeado a 7,3: justo la trampa que avisaba el encargo.'],
              ['Ha redondeado a un decimal y por eso difiere', false, 'El redondeo mueve décimas, no casi un punto entero.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Privado primero, compartir después',
          texto: [
            'Un artefacto empieza <strong>privado</strong>: solo lo ves tú. Compartirlo es una decisión con dos partes: el <strong>alcance</strong> (<em>sharing scope</em>), que es quién puede abrirlo, y el permiso, que es qué puede hacer: ver, comentar o editar. Elige siempre lo mínimo que cubre la necesidad.',
            'Los nombres de las opciones dependen de tu plan. Y en empresa, quien administra la organización decide si se puede compartir hacia fuera; por defecto suele estar desactivado.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Alcance', 'Quién lo abre', 'Cuándo'],
            filas: [
              ['Solo tú', 'Tú', 'Mientras lo construyes'],
              ['Personas concretas', 'Las que invites', 'Un comité de tres personas'],
              ['Tu organización', 'Quien tenga cuenta en ella', 'Una guía para toda la plantilla'],
              ['Cualquiera con el enlace', 'Quien lo reciba', 'Casi nunca: solo contenido público']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Con quién compartes cada artefacto?',
            cajas: ['Personas concretas', 'Tu organización', 'Todavía con nadie'],
            items: [
              ['El panel ficticio de rotación, para las tres personas del comité', 0, 'Un grupo pequeño y conocido: se invita a cada una.'],
              ['La guía de bienvenida ya revisada, para toda la plantilla', 1, 'Es útil para todas las personas de la organización y no lleva datos sensibles.'],
              ['Una calculadora que aún no has probado con tu ejemplo', 2, 'Sin comprobar, no se enseña a nadie.'],
              ['Un panel con los salarios reales por persona', 2, 'No debería existir como artefacto: datos reales de personas sin aprobación.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué datos no entran nunca',
          texto: [
            'La regla de un profesional: en un artefacto, nada de datos personales ni exportaciones reales, salvo que seguridad y protección de datos lo hayan aprobado para ese uso y esa plataforma. Ni nombres, ni salarios, ni motivos de baja.',
            'Y dos escondites. Los archivos adjuntos del chat donde lo creaste: en planes de equipo y empresa, la ayuda avisa de que en los artefactos publicados con el enlace antiguo quien lo abre llega también a ellos. Para no depender de ese detalle, créalo en una conversación sin adjuntos. Y el <strong>almacenamiento compartido</strong> (<em>shared storage</em>), una memoria del artefacto que ven todas las personas que lo usan.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Antes de compartir el panel de rotación con toda la empresa. Hay tres fallos.',
            lineas: [
              'Se creó en una conversación donde habías adjuntado la exportación de bajas, con nombres.',
              'Alcance elegido: «Cualquiera con el enlace», para que lo vea también el proveedor.',
              'Permiso de edición para los doce integrantes del equipo.',
              'Muestra «Datos ficticios · prototipo» y se probó con un caso de resultado conocido.'
            ],
            fallos: [
              [0, 'El chat de origen tenía adjuntos: según cómo se publique, quien abre el artefacto puede llegar a ellos y saldrían nombres de personas.', 'Crear el artefacto en una conversación nueva, sin adjuntos y con datos ficticios.'],
              [1, 'El enlace lo abre cualquiera que lo reciba; para un piloto no hace falta.', 'Personas concretas o tu organización; un proveedor, solo con decisión explícita de quien administra.'],
              [2, 'Doce personas con permiso de edición pueden estropear una fórmula sin que nadie lo note.', 'Ver para todas y editar solo quien lo mantiene.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: alcance mínimo y revocable',
          texto: [
            'El Centro de ayuda de Claude explica que los artefactos son privados por defecto, que al compartir eliges quién los abre y con qué permiso, y que puedes retirar el acceso después.',
            'La guía para administradores añade que la organización decide si se puede compartir hacia fuera. Tú propones la herramienta; la administración marca los límites.'
          ],
          fuente: { nombre: 'Claude Help Center · Share artifacts', url: 'https://support.claude.com/en/articles/9547008-share-artifacts', oficial: true },
          aprende: [
            'Compartir es una decisión explícita, no un efecto secundario de crear.',
            'El permiso mínimo (ver) cubre casi todos los usos; editar es para quien lo mantiene.',
            'Si algo sale mal, se retira el acceso y se revisa qué se vio.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Descubres que un compañero compartió con enlace público un artefacto creado en un chat que tenía adjunta una exportación real. ¿Qué haces primero?',
            o: [
              ['Escribirle un aviso para que lo tenga en cuenta la próxima vez', false, 'Importa, pero después: mientras tanto el enlace sigue abierto.'],
              ['Esperar a ver si alguien lo abre antes de actuar', false, 'Esperar solo alarga la exposición de datos de personas.'],
              ['Retirar el acceso de inmediato, revisar qué datos y adjuntos se vieron y avisar a protección de datos', true, 'Primero se corta el acceso, después se mide el daño y se avisa a quien corresponde.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Con IA dentro, cuándo se queda corto y ¿y con un agente?',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un artefacto que pregunta a Claude',
          texto: [
            'Un <strong>artefacto con IA dentro</strong> pide ayuda a Claude mientras alguien lo usa: la guía de bienvenida puede tener un cuadro donde la persona nueva pregunta «¿cómo pido un día libre?» y Claude contesta con las reglas de la guía.',
            'Cada persona entra con su propia cuenta de Claude y el uso cuenta en su plan, no en el de quien lo creó. La primera vez, el artefacto pide permiso. Y quien llega desde fuera, sin cuenta, ve la guía, pero esa parte no le funciona.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Qué pasa cuando alguien pregunta',
          nodos: [
            ['Persona', 'Abre la guía'],
            ['Artefacto', 'Pide permiso'],
            ['Claude', 'Responde'],
            ['Plan', 'Gasta de su cuenta']
          ],
          pasos: [
            [0, 1, 'Abre la guía y escribe su pregunta', 'La pregunta entra en el artefacto, que la enviará a Claude.'],
            [1, 2, 'La primera vez, el artefacto pide permiso para usar Claude', 'Nadie gasta nada sin darse cuenta: la persona acepta.'],
            [2, 0, 'Claude contesta con su cuenta', 'Entra con su propia cuenta; no hace falta ninguna clave.'],
            [0, 3, 'El uso se descuenta de su propio plan', 'Si 40 personas lo usan, son 40 planes; no el de quien lo creó.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · La guía de bienvenida incluye el cuadro de preguntas a Claude. Selección quiere enviar el enlace también a las personas candidatas, que todavía no tienen cuenta en la empresa.',
            datos: [
              ['Función con IA', 'Un cuadro que consulta a Claude'],
              ['Quien lo abre', 'Candidaturas externas, sin cuenta'],
              ['Contenido', 'Reglas internas ficticias'],
              ['Objetivo', 'Que se hagan una idea antes de empezar']
            ],
            o: [
              ['Enviarlo a todas las candidaturas: la guía se verá y el cuadro les responderá', false, 'La parte que usa Claude no funciona para quien llega desde fuera: pensarían que está rota.'],
              ['Hacer una versión de la guía sin el cuadro de preguntas para las candidaturas y dejar el cuadro para quien ya está dentro', true, 'Cada público recibe lo que le funciona; el cuadro con IA se queda en la organización.'],
              ['Pedirles que creen una cuenta de Claude para usar la guía', false, 'Exigir una cuenta a quien aún no es empleado es desproporcionado para una guía.']
            ],
            experto: 'Se piensa por quién lo abre. Lo que depende de una cuenta no se ofrece a quien no la tiene.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo un artefacto se queda corto',
          texto: [
            'Un artefacto brilla en lo pequeño, rápido y de vida corta. Se queda corto cuando aparecen cuatro señales: datos reales, permisos por persona, actualización automática y años de vida. Entonces hace falta un <strong>proyecto de código</strong> (<em>code project</em>): una carpeta con archivos, historial, pruebas y una persona responsable.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Señal', 'Por qué un artefacto no basta'],
            filas: [
              ['Datos reales del sistema de RR. HH.', 'Exigen aprobación, control de acceso y trazabilidad.'],
              ['Cada responsable ve solo su área', 'Los permisos por persona se diseñan y se prueban.'],
              ['Se actualiza cada mes', 'Alguien debe repetir el proceso y comprobarlo.'],
              ['Lo usarán cientos de personas durante años', 'Necesita responsable, pruebas y mantenimiento.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Basta un artefacto o toca un proyecto de código?',
            cajas: ['Un artefacto', 'Un proyecto de código'],
            items: [
              ['Un simulador de presupuesto de formación con datos inventados, para una reunión', 0, 'Vida corta, datos ficticios y una reunión.'],
              ['El panel de rotación real, actualizado cada mes y visible solo para cada responsable', 1, 'Datos reales, permisos por persona y vida larga.'],
              ['Una calculadora de vacaciones para probar la idea con el equipo', 0, 'Es un prototipo para validar uso.'],
              ['Una aplicación para toda la plantilla con acceso por cuenta y soporte', 1, 'Producto con usuarios, pruebas y mantenimiento.'],
              ['Un diagrama del proceso de incorporación para el comité', 0, 'Se enseña una vez y se descarta o se rehace.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Cuando el panel pasa a datos reales, el trabajo lo hace mejor un agente (3.1) dentro de un proyecto de código con Claude Code (Bloque 5): lee la exportación nueva de <code>entradas/</code>, regenera la página, ejecuta las pruebas del ejemplo y las trampas y deja el resultado en <code>borradores/</code>. Tú revisas y lo mueves a <code>entregables/</code>.',
            'Cuesta más: gasta más tokens, necesita su CLAUDE.md (2.7) y exige que alguien revise lo que entrega. Para una calculadora de una tarde, el artefacto sigue ganando; el agente compensa cuando el panel se repite cada mes y hay que comprobarlo siempre igual.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Un equipo que mantiene el panel cada mes',
          encargo: 'Encargo: actualizar el panel de rotación con la exportación de noviembre',
          jefe: { nombre: 'el agente principal', hace: 'reparte, junta los informes y deja el panel en borradores/' },
          equipo: [
            ['Revisor de datos', 'perfila la exportación nueva y cuadra los totales'],
            ['Constructor', 'actualiza la página del panel con las cifras nuevas'],
            ['Probador', 'repite el ejemplo conocido y las trampas']
          ],
          carpeta: ['entradas/', 'borradores/', 'entregables/'],
          pasos: [
            ['encargo', 'Le das el encargo y la carpeta', 'Dices el objetivo, qué significa «hecho» y qué carpeta puede leer y cuál escribir. Las reglas fijas están en su CLAUDE.md.'],
            ['reparte', 'Reparte tres notas', 'Cada subagente recibe una nota que se entiende sola, porque no ha oído tu conversación.'],
            ['trabajan', 'Cada uno hace lo suyo', 'El revisor perfila, el constructor actualiza la página y el probador comprueba las cifras conocidas.'],
            ['informes', 'Vuelve un resumen corto de cada uno', 'El principal solo ve sus informes: por eso cada nota debe pedir qué pruebas fallaron.'],
            ['entrega', 'Deja el panel en borradores/ y tú revisas', 'Tú pasas las pruebas a mano y, si todo cuadra, lo mueves a entregables/. La responsabilidad no se delega.']
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'El encargo mensual al agente',
          donde: 'agente',
          situacion: 'Das este encargo al agente de tu proyecto el primer día hábil de cada mes. La exportación está ya en entradas/ y su CLAUDE.md lleva la definición de rotación y la regla de no escribir datos de personas.',
          piezas: [
            [
              'OBJETIVO: actualiza el panel de rotación de [mes] con la exportación de entradas/. La rotación total usa la suma de bajas y la de plantillas, no la media de porcentajes.',
              'Dice qué se entrega y repite la regla que más se rompe.',
              'El agente hace «un panel» a su manera y promedia porcentajes.'
            ],
            [
              'CARPETAS: lee solo entradas/. Escribe solo en borradores/, con nombres tipo 2026-11-panel-rotacion-v1.html. No modifiques ni borres nada de entradas/ y no escribas en entregables/.',
              'Protege los originales y deja claro dónde está lo que debes revisar.',
              'Se mezclan originales y resultados, o se pisa la única copia buena.'
            ],
            [
              'HECHO CUANDO: el perfil de la exportación está en la nota, el ejemplo conocido y las trampas pasan, y los grupos de menos de 5 bajas salen como «grupo pequeño».',
              'Da un criterio de «terminado» que puedes comprobar sin fiarte del agente.',
              'El agente para cuando le parece suficiente y nadie sabe qué falta.'
            ],
            [
              'LÍMITES: no uses datos externos; si falta un dato, escribe «falta» y sigue con el resto. No compartas ni envíes nada y no copies nombres ni identificadores a ningún archivo.',
              'Cierra las tres formas típicas de salirse del camino: inventar, enviar sin permiso y copiar datos de personas.',
              'Un panel con cifras inventadas y publicado antes de que nadie lo revise.'
            ],
            [
              'INFORME FINAL: dime qué archivos has creado, qué pruebas pasan y cuáles no, y qué no has podido verificar. Máximo diez líneas.',
              'Te da un resumen para revisar en dos minutos sin abrir todo.',
              'Tienes que abrir cada archivo para saber qué ha pasado.'
            ]
          ],
          descartado: [
            ['«Actualiza el panel» sin más', 'No dice dónde leer, dónde escribir ni cuándo está hecho: el agente decide y mezcla carpetas.'],
            ['Darle permiso para publicar el panel o compartirlo', 'Compartir lo decide una persona tras revisar: un agente no firma lo que no se ha comprobado.']
          ],
          verifica: [
            'entradas/ está igual que antes del encargo.',
            'Todo lo nuevo está en borradores/ y el nombre lleva fecha y versión.',
            'Las pruebas que fallan están en la nota, no escondidas.',
            'Pasas tú el ejemplo y las trampas antes de mover nada a entregables/.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este es el encargo de otro equipo a su agente para mantener un panel. Hay tres fallos.',
            lineas: [
              'Lee todas las exportaciones de la carpeta del equipo.',
              'Guarda el panel donde quieras, con el nombre que te parezca.',
              'Si falta algún dato, estímalo con lo que parezca razonable.',
              'Cuando termines, publica el panel para todo el comité.',
              'Deja una nota con las pruebas que no pasen.'
            ],
            fallos: [
              [1, 'Sin carpeta ni nombre acordados, en dos meses nadie sabe cuál es la versión buena y se pueden pisar originales.', 'Escribir solo en borradores/, con nombres con fecha y versión.'],
              [2, 'Estimar un dato que falta convierte un hueco en una cifra inventada que parece real.', '«Si falta un dato, escribe falta y sigue con el resto».'],
              [3, 'El panel llega al comité sin que nadie lo haya revisado.', 'Dejarlo en borradores/ y que lo publique una persona después de revisarlo.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Respuesta en el chat o artefacto?',
      cajas: ['Respuesta en el chat', 'Artefacto'],
      items: [
        ['Qué significa «rotación voluntaria» en una frase', 0, 'Es una consulta corta que se lee una vez.'],
        ['Una calculadora de antigüedad que el equipo usará todas las semanas', 1, 'Se toca, se reutiliza y se envía.'],
        ['Una guía de bienvenida con pasos que se marcan', 1, 'Es interactiva y se reparte con un enlace.'],
        ['Una idea de tres frases para el asunto de un correo', 0, 'No se reutiliza ni se toca.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Una calculadora hecha como artefacto, ¿qué es por dentro?',
      o: [
        ['Un programa instalado en tu ordenador por Claude', false, 'No se instala nada: se abre en el navegador.'],
        ['Una página web de un solo archivo (HTML, CSS y JavaScript) que se ejecuta en el navegador', true, 'Por eso funciona sin instalar y calcula con el código de la página.'],
        ['Una conexión directa al sistema de RR. HH. que lee las cifras', false, 'La página solo usa los datos que se escriben en ella.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Este encargo de calculadora producirá un resultado difícil de comprobar. ¿Qué línea?',
      lineas: [
        'Crea una calculadora de coste de formación para el equipo de RR. HH.',
        'Entradas: precio por plaza, número de plazas y descuento.',
        'Usa solo datos ficticios y límites claros.',
        'Calcula el coste con la fórmula típica y dime el resultado.'
      ],
      fallo: 3,
      porque: '«La fórmula típica» la decide Claude y no hay ejemplo con resultado conocido para comprobarla.',
      arreglo: 'Escribir la fórmula exacta y un ejemplo numérico hecho a mano.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los pasos de construir y compartir un artefacto.',
      pasos: [
        ['Calcular a mano un ejemplo con resultado conocido', 'Es con lo que se compara después.'],
        ['Escribir el encargo con fórmula, ejemplo y límites', 'Lo que no escribes, lo inventa Claude.'],
        ['Pedir los cambios de uno en uno y repetir el ejemplo', 'Así se sabe qué lo rompió.'],
        ['Elegir el alcance mínimo y el permiso de ver', 'Compartir es una decisión explícita.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un panel de rotación ficticio muestra un total de 7,3 %. Tu cuenta a mano da 44 bajas entre 540 de plantilla media.',
      datos: [
        ['Panel', 'Total 7,3 %'],
        ['A mano', '44 / 540'],
        ['Ejemplo conocido', '8,1 %'],
        ['Uso', 'Un comité mañana']
      ],
      o: [
        ['Dejarlo: la diferencia es de menos de un punto', false, 'Un punto es mucho en una tasa de rotación y delata un cálculo equivocado.'],
        ['Cambiar el color del gráfico para que no se note', false, 'Esconder el problema no lo arregla.'],
        ['Señalar que el total debe usar la suma de bajas y plantillas, pedir la corrección y repetir el ejemplo', true, 'La causa probable es promediar porcentajes; se corrige y se vuelve a comprobar.']
      ],
      experto: 'Un ejemplo con resultado conocido detecta el error en diez segundos; sin él, el 7,3 % habría llegado al comité.'
    },
    {
      tipo: 'elegir',
      p: 'Vas a enseñar un panel ficticio a tres personas del comité. ¿Qué alcance eliges?',
      o: [
        ['Invitar solo a esas tres personas, con permiso de ver', true, 'El alcance mínimo que cubre la necesidad.'],
        ['«Cualquiera con el enlace», para que no haya problemas de acceso', false, 'Lo abre cualquiera que lo reciba, dentro o fuera de la empresa.'],
        ['Toda la organización, con permiso de edición', false, 'Más gente y más permisos de los que hacen falta.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Vas a compartir esta calculadora con toda la empresa. Hay tres fallos.',
      lineas: [
        'Se creó en una conversación con la exportación de bajas adjunta.',
        'Alcance: «Cualquiera con el enlace», con permiso de edición.',
        'Usa almacenamiento compartido para guardar las consultas de cada persona.',
        'Muestra «Datos ficticios · prototipo» y se probó con un caso conocido.'
      ],
      fallos: [
        [0, 'Quien abre el artefacto puede llegar a los adjuntos del chat: aparecería la exportación.', 'Crearlo en una conversación nueva, sin adjuntos.'],
        [1, 'Cualquiera lo abre y puede cambiarlo: pierdes el control del cálculo.', 'Tu organización, con permiso de ver y edición solo para quien lo mantiene.'],
        [2, 'Lo que guarda cada persona lo ven todas las que usan el artefacto.', 'Quitar el almacenamiento compartido o avisar de qué se guarda y quién lo ve.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué puede ir dentro de un artefacto de rotación?',
      cajas: ['Puede ir', 'No va'],
      items: [
        ['Cifras por área totalmente inventadas', 0, 'Son ficticias: no exponen a nadie.'],
        ['Una exportación real con nombres y motivos de baja', 1, 'Datos reales de personas, salvo aprobación expresa.'],
        ['La etiqueta «Datos ficticios · prototipo» visible', 0, 'Evita que se tome por una cifra oficial.'],
        ['El porcentaje de un área con dos bajas, sin etiquetar', 1, 'Una cifra tan pequeña puede señalar a personas.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · La guía de bienvenida lleva un cuadro de preguntas que usa Claude. Quieres enviarla por enlace a personas ya contratadas que aún no tienen cuenta de Claude.',
      datos: [
        ['Función con IA', 'Cuadro que consulta a Claude'],
        ['Quien lo abre', 'Personas sin cuenta de Claude'],
        ['Consumo', 'Cuenta en el plan de cada persona'],
        ['Objetivo', 'Que lean la guía antes de empezar']
      ],
      o: [
        ['Enviarlo igual: la guía se abre y el cuadro funcionará para todas', false, 'Sin cuenta, la parte con Claude no responde.'],
        ['Ofrecer la guía sin el cuadro a quien no tiene cuenta, y el cuadro solo a quien sí', true, 'Cada persona recibe lo que le funciona.'],
        ['Cargar el consumo al plan de quien creó el artefacto para que funcione a todas', false, 'El uso cuenta en el plan de cada persona; no se puede reasignar así.']
      ],
      experto: 'Se piensa por quién lo abre y con qué cuenta. Lo que depende de una cuenta no se ofrece a quien no la tiene.'
    },
    {
      tipo: 'mejorar',
      p: 'Reescribe este encargo de una guía de bienvenida para poder probarla.',
      original: 'Hazme una guía de bienvenida interactiva para nuevas incorporaciones.',
      modelo: 'Crea un artefacto: guía de bienvenida para personas que se incorporan a una empresa ficticia (no técnicas).\nCONTENIDO (FICTICIO, escrito en la página): cinco pasos, con título y dos líneas cada uno: equipo, herramientas, calendario, vacaciones y contactos.\nCOMPORTAMIENTO: cada paso se puede marcar como hecho y arriba se muestra «pasos hechos: X de 5».\nEJEMPLO PARA COMPROBAR: marcar 2 pasos → «pasos hechos: 2 de 5»; marcar los 5 → «guía completada».\nLÍMITES: no guardes datos, no llames a ningún servicio, sin nombres ni datos reales. Comprueba el ejemplo antes de entregarlo.',
      mira: [
        'Dice para quién es y qué contiene, con texto ficticio.',
        'Da un comportamiento exacto en lugar de «interactiva».',
        'Incluye un ejemplo con resultado conocido para comprobar.',
        'Fija límites: sin guardar, sin servicios y sin datos reales.'
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un artefacto con IA dentro lo usan 40 personas. ¿Contra qué plan cuenta el uso de cada consulta?',
      o: [
        ['Contra el plan de quien creó el artefacto', false, 'Es justo lo contrario de lo que explica el Centro de ayuda.'],
        ['Contra una clave que el creador pega dentro de la página', false, 'No hacen falta claves, y pegar una sería un riesgo de seguridad.'],
        ['Contra el plan de cada persona que lo usa, que entra con su propia cuenta', true, 'Cada persona usa su cuenta y gasta de su plan.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · El panel de rotación gusta. Ahora piden cifras reales actualizadas cada mes, visibles solo para cada responsable de su área, y que dure años.',
      datos: [
        ['Datos', 'Reales, del sistema de RR. HH.'],
        ['Acceso', 'Cada responsable ve solo su área'],
        ['Frecuencia', 'Cada mes'],
        ['Vida útil', 'Años']
      ],
      o: [
        ['Pasar a un proyecto de código mantenido con un agente, con carpetas, pruebas, permisos mínimos y revisión humana; el artefacto queda como el prototipo del diseño', true, 'Datos reales, permisos por persona y vida larga piden un proyecto con responsable y pruebas.'],
        ['Seguir con el artefacto y pegar la exportación cada mes', false, 'Mezcla datos reales con una herramienta pensada para prototipos y repite el trabajo a mano.'],
        ['Dar al agente acceso a todo el disco compartido para que encuentre los datos', false, 'Un permiso amplio expone datos que la tarea no necesita.']
      ],
      experto: 'Datos reales, permisos por persona y vida larga: ya no es un prototipo. Se supervisa al agente, se limitan sus permisos y el artefacto sirvió para acordar qué construir.'
    }
  ],
  hazlo: {
    titulo: 'Diseña un artefacto y su ficha de decisión',
    minutos: 40,
    enunciado: 'Elige una herramienta pequeña de tu trabajo (una calculadora, un panel con datos inventados o una guía de bienvenida). Escribe a mano: el encargo completo (para quién, entradas y salidas, fórmula o comportamiento exacto, ejemplo con resultado conocido y límites), tres trampas con lo que debe salir en cada una, y una ficha de decisión con cuatro líneas: por qué un artefacto y no un archivo o el chat, con quién lo compartirías y con qué permiso, qué datos no entrarían nunca y qué señal te haría pasar a un proyecto de código con un agente. Pega todo en el prompt para que Claude lo revise como una persona escéptica de seguridad. Después, si tu plan lo permite, pide el artefacto con datos ficticios y pásale tu ejemplo y las tres trampas.',
    prompt: 'Actúa como una persona escéptica de seguridad y calidad que decide si un equipo puede compartir un artefacto de Claude. Voy a pegarte mi encargo y mi ficha. Evalúalos con esta rúbrica y no los reescribas: señala.\n\nRÚBRICA: 1) Encargo: ¿fórmula o comportamiento exacto y ejemplo con resultado conocido? 2) Pruebas: ¿tres trampas con lo que debe salir en cada una? 3) Datos: ¿solo ficticios, sin exportaciones reales ni nombres? 4) Alcance: ¿el mínimo que cubre la necesidad, con permiso de ver? 5) Decisión: ¿razona por qué artefacto, y qué señal haría pasar a un proyecto de código con un agente?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué dato o permiso podría causar el mayor problema si el enlace llegase a quien no debe.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo.\n\nENCARGO Y FICHA: [pega aquí tu encargo, tus tres trampas y tu ficha de decisión]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu trabajo por ti.',
      'El dato o permiso que más daño haría si el enlace llegase a quien no debe.',
      'Tu ficha de decisión final, con la señal que te haría pasar a un proyecto de código.'
    ],
    rubrica: [
      [
        'Encargo',
        'Pide «una calculadora» o «un panel» sin fórmula ni ejemplo.',
        'Entradas, salidas, fórmula exacta y un ejemplo con resultado conocido.',
        'Y límites claros (sin guardar, sin servicios, hipótesis visible) y petición de comprobar el ejemplo.'
      ],
      [
        'Pruebas',
        'Solo mira que «se ve bien».',
        'Un caso conocido comprobado a mano.',
        'Y tres trampas con el resultado esperado escrito antes de probar.'
      ],
      [
        'Datos',
        'Pega una exportación real o nombres para que parezca realista.',
        'Datos inventados y declarados como ficticios en pantalla.',
        'Y comprueba adjuntos del chat y almacenamiento compartido, y evita grupos pequeños.'
      ],
      [
        'Alcance',
        'Enlace abierto y permiso de edición para todos.',
        'Alcance acotado y permiso de ver.',
        'Y dice quién mantiene el artefacto, quién edita y cómo se retiraría el acceso.'
      ],
      [
        'Decisión',
        'Todo es artefacto, o todo es proyecto de código, sin criterio.',
        'Justifica por vida útil, tipo de datos y permisos.',
        'Y nombra la señal concreta que le haría pasar a un proyecto con un agente y qué supervisión exigiría.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · What are artifacts and how do I use them?',
      url: 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them',
      oficial: true,
      minutos: 12,
      busca: 'Qué tipos de artefacto existen, cómo se editan por versiones, qué cambia con tu plan y cómo funcionan los que usan Claude.'
    },
    {
      titulo: 'Claude Help Center · Share artifacts',
      url: 'https://support.claude.com/en/articles/9547008-share-artifacts',
      oficial: true,
      minutos: 10,
      busca: 'Los niveles de acceso, quién puede abrirlo, qué ve quien lo abre y cómo se retira el acceso.'
    },
    {
      titulo: 'Claude Help Center · Artifacts admin guide for Team and Enterprise plans',
      url: 'https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans',
      oficial: true,
      minutos: 12,
      busca: 'Qué puede activar o desactivar la administración de tu organización: compartir hacia fuera, conectores y retención de datos.'
    },
    {
      titulo: 'Claude lanzó su propio office. ¿Adiós Microsoft? (EDteam, en castellano)',
      youtube: '5w9SS8DMr1Y',
      oficial: false,
      minutos: 21,
      busca: 'Los artefactos nuevos de noviembre de 2026 (documentos, presentaciones, hojas de cálculo, pizarra y datos) y qué plan hace falta para cada uno. Es lo que hay hoy; el vídeo de la lección 1 da la idea básica.'
    },
    {
      titulo: 'Collaborate on artifacts in Claude (Claude, oficial, en inglés)',
      youtube: 'kJA3fQnntpY',
      oficial: true,
      minutos: 3,
      busca: 'Cómo compartir un artefacto con permisos de lector, comentarista o editor, y pedir a Claude que aplique los comentarios. Va con la lección 3, «compartirlo con cabeza».'
    }
  ],
  glosario: [
    ['Artefacto (artifact)', 'Resultado que Claude crea y que se abre junto a la conversación: se toca, se mejora por versiones, se guarda y se puede compartir.'],
    ['Página web de un solo archivo', 'Una pequeña aplicación con HTML, CSS y JavaScript juntos, que se ejecuta en el navegador sin instalar nada.'],
    ['Panel de datos (dashboard)', 'Una pantalla con cifras y gráficos para mirar de un vistazo.'],
    ['Versión', 'Cada estado guardado de un artefacto tras un cambio; permite volver atrás.'],
    ['Trampa (edge case)', 'Caso extremo o raro (un cero, un campo vacío) que se prueba para encontrar fallos que el ejemplo normal no ve.'],
    ['Alcance de uso compartido (sharing scope)', 'Quién puede abrir un artefacto y qué puede hacer: ver, comentar o editar.'],
    ['Almacenamiento compartido (shared storage)', 'Memoria de un artefacto que ven todas las personas que lo usan.'],
    ['Artefacto con IA dentro', 'Artefacto que pide ayuda a Claude mientras se usa; cada persona usa su cuenta y su plan.'],
    ['Proyecto de código (code project)', 'Carpeta con archivos, historial, pruebas y una persona responsable, para lo que ya no cabe en un artefacto.']
  ],
  repaso: [
    ['¿Qué es un artefacto y en qué se diferencia de una respuesta en el chat?', 'Un resultado que se abre junto a la conversación, se toca, se mejora por versiones, se guarda y se comparte; la respuesta del chat solo se lee.'],
    ['¿Cuándo un artefacto, un archivo o el chat?', 'Chat para leer ahora, archivo para llevarlo a otro programa y editarlo allí, artefacto para algo que se toca y se abre con un enlace.'],
    ['¿Qué lleva el encargo de una calculadora?', 'Para quién, entradas y salidas, fórmula exacta, un ejemplo con resultado conocido y límites.'],
    ['¿Por qué se pide un cambio cada vez?', 'Para saber qué cambio rompió algo; se repite el ejemplo conocido tras cada versión.'],
    ['¿Cómo se comparte con cabeza?', 'Alcance mínimo, permiso de ver, sin datos de personas y revisando adjuntos del chat y almacenamiento compartido.'],
    ['Si un artefacto llama a Claude, ¿quién gasta y quién entra?', 'Cada persona entra con su cuenta y gasta de su plan; quien llega desde fuera, sin cuenta, no puede usar esa parte.'],
    ['¿Cuándo se queda corto un artefacto?', 'Con datos reales, permisos por persona, actualización cada mes o años de vida: toca un proyecto de código.'],
    ['¿Qué haría un agente con el panel y qué cuesta?', 'Lee entradas/, regenera, prueba y deja en borradores/; cuesta más tokens, necesita CLAUDE.md y revisión humana.']
  ],
  fuentes: [
    ['Claude Help Center · What are artifacts and how do I use them?', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them'],
    ['Claude Help Center · Share artifacts', 'https://support.claude.com/en/articles/9547008-share-artifacts'],
    ['Claude Help Center · Artifacts admin guide for Team and Enterprise plans', 'https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans'],
    ['Anthropic (YouTube) · Tips for building AI agents', 'https://www.youtube.com/watch?v=LP5OCa20Zpg'],
    ['Anthropic (YouTube) · The future of agentic coding with Claude Code', 'https://www.youtube.com/watch?v=iF9iV4xponk']
  ]
};
