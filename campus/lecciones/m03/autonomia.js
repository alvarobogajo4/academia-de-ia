// ACTUALIZADO 2026-12-11 (ayuda oficial y claude.com/changelog): Cowork y chat unificados en una sola Claude (Pro/Max/Ultra; Team y Enterprise si se activa); desde el 6-oct-2026 las tareas nuevas de Cowork en Pro/Max/Ultra corren en la nube; el panel de Chrome abre una sesión de Cowork.
// Tema 3.9 (módulo 03, id 03-10) · Más autonomía: Cowork, Claude in Chrome y Claude en Office — FORMATO 10, rehecho el 2026-12-11 sobre la versión v7/v8 del 2026-12-09.
// Cuatro lecciones: la escalera de autonomía y sus riesgos; Cowork (Claude en tu ordenador); Claude in Chrome y Claude en Office; y hablar con un agente (encargo, continuar, ordenar la carpeta, qué controla la empresa).
// Caso conductor: el dossier mensual del comité de personas y la carpeta de exportaciones (todo con datos ficticios y agregados, sin personas concretas).
// Analogía única: un becario al que, paso a paso, le das más llaves (primero contesta, luego prepara, luego trabaja en tu ordenador, luego sale al navegador y entra en tus documentos). Se mantiene en todo el tema.
// Usa lo explicado antes: conectores, herramientas, permiso mínimo e inyección de instrucciones (3.6 y 3.7), contexto (3.2), mapa chat / proyecto / agente (3.1), subagentes y oficina (2.7), comprobar cifras (3.4).
// Hilo de agentes: Cowork y Chrome SON agentes; la lección 4 enseña a hablarles (objetivo, límites, criterio de «hecho»), a continuar una tarea larga con un archivo de estado y a ordenar lo que dejan en la carpeta (pantalla «oficina», esquema didáctico).
// Capturas: solo ids existentes en m03/capturas.js: claude-conectores (marca de Claude in Chrome) y claude-menu-lateral (Programadas).
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
// Fuentes oficiales (esta redacción se hizo SIN acceso a internet; las ayudas se leyeron el 2026-12-09 en la versión anterior y no se han vuelto a abrir):
// - Claude Help Center · Use Claude Cowork safely https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
// - Claude Help Center · Use Claude in Chrome safely https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
// - Claude Help Center · Schedule recurring tasks in Claude Cowork https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork
// - Claude · Collaborate with Claude across Excel, PowerPoint, Word and Outlook https://claude.com/resources/articles/collaborate-with-claude-across-excel-powerpoint-word-and-outlook
// POR CONFIRMAR antes de publicar (TODAS las afirmaciones de producto del tema; en la versión anterior se anotaron como verificadas el 2026-12-09, hay que reabrir las ayudas):
//  1. Cowork es un modo de Claude que trabaja en varios pasos con tus archivos, el navegador y apps; para llegar a archivos del ordenador necesita la app de escritorio abierta y una carpeta conectada; solo ve las carpetas conectadas.
//  2. Cowork en la app de escritorio: planes Pro, Max, Ultra, Team y Enterprise; en Enterprise (web y móvil) lo activa un propietario. El tema solo dice «planes de pago» y que la empresa decide.
//  3. Tres modos de aprobación por tarea: «Manually approve», «Automatically approve» (Claude revisa cada acción y bloquea las inseguras) y «Skip all approvals» (nada vigila).
//  4. Las sesiones de Cowork se ejecutan en entornos temporales en la nube que caducan a los 30 días (el tema NO lo afirma; solo dice que no hay que fiarse de la sesión para guardar nada: lo importante va a la carpeta).
//  5. El uso directo del ordenador (computer use: ratón y teclado) no se limita a las carpetas conectadas y no tiene entorno aislado.
//  6. Tareas programadas: menú lateral «Programadas» (en la captura, mismo nombre que en la ayuda), prompt guardado, frecuencia (horas, diaria, semanal, laborables o manual); por defecto en la nube; con carpeta local exige ordenador despierto y app abierta; si una herramienta está en «Always ask» la tarea puede esperar o terminar sin ella; todos los planes de pago.
//  7. Claude in Chrome: extensión de Chrome en beta, en todos los planes de pago; panel lateral con «Automatically approve» por defecto o «Manually approve» (el tema no cita los nombres de esos modos para Chrome).
//  8. Anthropic desaconseja Chrome para cuentas financieras o inversiones, documentos legales, información médica, cuentas de trabajo con datos sensibles y páginas con datos personales de terceros; recomienda perfil de navegador aparte; no ve contraseñas ni tarjetas detectadas (detección no completa); la responsabilidad de lo que hace es tuya.
//  9. Chrome pide permiso antes de entrar en sitios financieros y está prohibido operar en bolsa con él (el tema NO lo afirma).
// 10. En Team y Enterprise existen listas de sitios permitidos y bloqueados para Chrome.
// 11. Claude en Office: complementos (add-ins) para Excel, PowerPoint y Word en Mac y Windows con plan de pago; Outlook en beta pública con plan de pago; se instalan desde Microsoft AppSource y la administración los despliega desde el centro de administración de Microsoft; «nothing goes out until you click send»; mantiene el contexto entre apps con los archivos abiertos.
// 12. Qué registros de actividad ofrece la administración sobre Cowork, Chrome u Office: NO afirmado; el tema dice «pregunta».
// 13. Que Cowork reparta el trabajo internamente entre ayudantes: NO afirmado; la pantalla «oficina» es un esquema didáctico de cómo ordenas tú la carpeta.
// 14. Que las sesiones largas de un agente se cortan o pierden contexto: criterio del máster (3.2), no cita oficial; el archivo de estado es una práctica propia del tema.
// 15. Nombres en pantalla («Customize», «Programadas», «Connectors») pueden variar por idioma y plan.
// VERIFICADO el 2026-12-11 (ayudas 13364135, 12902428, 13854387 y la página de Office): Cowork corre en la nube y llega a tus archivos y navegador
//   con la app de escritorio abierta, solo en carpetas conectadas; planes de pago; modos Manually / Automatically approve / Skip all approvals;
//   computer use sin límite de carpetas ni entorno aislado; tareas programadas remotas («Require this computer» con carpeta local); Chrome en beta,
//   planes de pago, usos desaconsejados, perfil aparte, la responsabilidad es tuya, permiso en sitios financieros, sin operar en bolsa;
//   listas de sitios en Team/Enterprise; Office en Mac y Windows con plan de pago, Outlook en beta, despliegue por administración,
//   «nothing goes out until you click send» (Outlook); Cowork web/móvil en Compliance API y OpenTelemetry. Corregido: AppSource y registros.
window.LECCIONES_V5['03-10'] = {
  id: '03-10',
  modulo: '03',
  orden: 9,
  formato: 10,
  etiqueta: '3.9',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Más autonomía: Cowork, Claude in Chrome y Claude en Office',
  subtitulo: 'Cuando Claude deja de contestar y empieza a hacer: trabajar en tu ordenador, en tu navegador y dentro de tus documentos, con la vigilancia que pide cada uno',
  minutos: 60,
  dominios: ['D1', 'D4'],
  portada: {
    podras: [
      'Colocar una tarea en la escalera de autonomía y elegir el peldaño más pequeño que la resuelve.',
      'Explicar qué es Cowork, Claude in Chrome y Claude en Office, para qué sirven en RR. HH. y cómo se supervisa cada uno.',
      'Escribir un encargo a un agente con objetivo, límites y criterio de «hecho», y continuar una tarea larga sin perder el hilo.',
      'Reconocer los riesgos (acciones irreversibles, órdenes escondidas en webs, datos de personas) y qué controla tu empresa.'
    ],
    porque: 'Un Claude que actúa ahorra mañanas enteras, pero un error o un engaño cuestan más que una mala respuesta. En una empresa, quien sabe delegar con límites claros y revisar el resultado es quien consigue que le dejen usar estas herramientas con datos reales. Quien las usa a ciegas acaba con el piloto cerrado.',
    requisitos: [
      'Conocer conectores, herramientas y el permiso mínimo (temas 3.6 y 3.7), incluida la inyección de instrucciones.',
      'Haber visto el mapa chat / proyecto / agente (3.1) y qué es el contexto (3.2).'
    ],
    proyecto: 'Dejas escrito para el Copiloto de People Analytics el patrón de delegación: carpeta acotada, modo de aprobación, encargo con «hecho cuando», archivo de estado y revisión humana antes de enviar. Es lo que un cliente exige antes de dejar a un agente tocar sus archivos.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La escalera de la autonomía',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Hasta ahora, Claude contesta',
          texto: [
            'Piensa en un becario muy listo. Al principio le haces preguntas y te contesta: tú decides qué hacer con la respuesta. Si le pides que trabaje solo, necesita llaves: la de tu ordenador, la de tu navegador, la de tus documentos.',
            'Esa es la idea del tema: Claude puede dejar de solo contestar y empezar a <strong>hacer</strong> cosas por ti. Cada llave que le das ahorra trabajo, pero también aumenta lo que puede estropear.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro peldaños, de contestar a actuar',
          texto: [
            'Ordena lo que Claude puede hacer en una escalera. Cuanto más arriba, más hace por su cuenta. Los nombres de los tres peldaños nuevos los verás uno a uno en este tema.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['1 · Chat', 'Claude contesta o te prepara un archivo y tú lo descargas. Lo ya conocido, con conectores o sin ellos.'],
              ['2 · Tu ordenador', 'Cowork: trabaja en varios pasos con archivos de una carpeta que tú eliges.'],
              ['3 · Tu navegador', 'Claude in Chrome: entra en páginas web, lee, pulsa y rellena formularios.'],
              ['4 · Tus documentos', 'Claude en Office: trabaja dentro de Excel, Word, PowerPoint y Outlook.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué peldaño colocas cada tarea de People Analytics?',
            cajas: ['Chat', 'Tu ordenador', 'Tu navegador', 'Tus documentos'],
            items: [
              ['Explicar qué es la rotación voluntaria con un ejemplo', 0, 'Es una respuesta: no hace falta que Claude toque nada.'],
              ['Abrir tres exportaciones de una carpeta, cruzarlas y dejar un Excel y un resumen', 1, 'Varios pasos sobre archivos de tu ordenador.'],
              ['Entrar en la web de un proveedor, rellenar un formulario público y descargar un catálogo', 2, 'Navegar y pulsar en páginas web.'],
              ['Revisar las fórmulas de un libro de Excel abierto y señalar errores', 3, 'Trabajo dentro del propio Excel, con el archivo delante.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Más autonomía, más supervisión',
          texto: [
            'La <strong>autonomía</strong> (<em>autonomy</em>) es cuánto hace Claude sin que apruebes cada paso. La <strong>supervisión</strong> (<em>oversight</em>) es lo que tú vigilas: qué ve, qué aprueba una persona y qué se revisa al final.',
            'La regla de este tema es una sola: ajusta la supervisión a lo que está en juego. Si el error es barato y se deshace (resumir una web pública), puedes dejarle trabajar. Si afecta a datos de personas, dinero o terceros, apruebas paso a paso o no lo haces.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Para ordenar una carpeta de copias de exportaciones agregadas, ¿qué peldaño eliges?',
            o: [
              ['El navegador, con tu sesión del sistema de RR. HH. abierta, para descargar todo de nuevo', false, 'Añade una sesión con datos de empresa sin necesidad: los archivos ya están en la carpeta.'],
              ['Tu ordenador (Cowork) con una carpeta de trabajo acotada y aprobación manual', true, 'Es el peldaño más pequeño que resuelve la tarea, con límites claros.'],
              ['Seguir en el chat y mover los archivos tú uno a uno', false, 'Es seguro, pero con 24 archivos pierdes la mañana que el agente te ahorra.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tres riesgos que crecen con cada peldaño',
          texto: [
            'Cuando Claude actúa, aparecen riesgos que en el chat casi no existían. Son los tres que revisarás en cada decisión del tema.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Acciones irreversibles', 'Borrar, sobrescribir, enviar o comprar. Un error ya no es solo un texto equivocado.'],
              ['Órdenes escondidas', 'Una web, un correo o un documento puede traer texto que intente darle órdenes (la inyección de 3.6).'],
              ['Datos de personas', 'Lo que el agente ve puede incluir datos delicados que no debía tocar.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Qué hace un agente cuando trabaja solo',
          nodos: [
            ['Tú', 'Haces el encargo'],
            ['Claude', 'Planifica y decide'],
            ['Herramientas', 'Archivos, web, Excel']
          ],
          pasos: [
            [0, 1, 'Das el encargo: objetivo, límites y cuándo está hecho', 'Cuanto menos vas a mirar, más claro tiene que ser el encargo.'],
            [1, 2, 'Claude usa una herramienta: abrir un archivo, pulsar un botón', 'Cada herramienta es una acción real, como las de los conectores (3.7).'],
            [2, 1, 'El resultado vuelve y Claude decide el siguiente paso', 'Repite este bucle muchas veces sin que mires cada vuelta: eso es actuar como agente.'],
            [1, 0, 'Te entrega el resultado y un informe de lo que hizo', 'Aquí revisas tú. Delegar el montaje no es delegar la responsabilidad.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un agente prepara el dossier mensual. ¿Qué parte del plan de trabajo es la inadecuada?',
            lineas: [
              'Trabaja solo con copias de tres exportaciones agregadas por unidad.',
              'Antes de empezar, cuenta el plan y espera tu visto bueno.',
              'Al terminar, envía el dossier al comité para ahorrar tiempo.',
              'Entrega un informe con lo que calculó y sus dudas.'
            ],
            fallo: 2,
            porque: 'Enviar es una acción hacia fuera y no se deshace. Si el dossier tiene un error, ya lo han leído seis personas.',
            arreglo: 'El agente deja el dossier preparado; tú compruebas las cifras clave y lo envías.'
          }
        },
        {
          tipo: 'video',
          youtube: 'Xu7aGFqo8sA',
          desde: 1386,
          titulo: 'Curso Gratis: Claude para todos (2027)',
          canal: 'EDteam',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 23:06: EDteam recorre dónde se usa Claude hoy (web, escritorio, móvil, navegador y Office), que son los peldaños de esta lección. Sigue hasta el 28:10 para ver qué trabaja en la nube y qué en tu equipo. Está en castellano y al día, con Cowork ya unido al chat.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Finanzas · Un equipo quiere que un agente haga tres encargos.',
            datos: [
              ['Encargo 1', 'Resumir cada mañana 20 webs públicas de noticias de mercados'],
              ['Encargo 2', 'Entrar con la cuenta de la gestora en la plataforma del bróker y descargar posiciones'],
              ['Encargo 3', 'Preparar el dossier del comité con datos agregados de una carpeta'],
              ['Riesgo', 'Dinero, cuentas y texto de fuera con posibles órdenes escondidas']
            ],
            o: [
              ['Los tres con el navegador y la cuenta de la gestora, en automático', false, 'Mezcla una cuenta financiera con webs desconocidas: justo lo que Anthropic desaconseja.'],
              ['El 1 con navegador y sitios de confianza; el 2 por la vía oficial de datos del bróker, sin agente; el 3 en Cowork con carpeta acotada y aprobación manual', true, 'Cada encargo con el peldaño y la supervisión que pide lo que está en juego.'],
              ['No automatizar nada', false, 'Se pierde valor: los tres se pueden hacer bien con los controles adecuados.']
            ],
            experto: 'Decido por lo que queda a su alcance: webs públicas, autonomía; cuenta financiera, el agente no entra; datos de una carpeta, aprobación paso a paso.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cowork: Claude trabaja en tu ordenador',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Qué es Cowork',
          texto: [
            '<strong>Cowork</strong> es el modo de Claude para tareas de varios pasos: le describes un resultado («prepara el dossier con los archivos de esta carpeta») y trabaja hasta dejarlo, con tus archivos, el navegador y otras aplicaciones.',
            'Desde finales de 2026, Cowork y el chat son una sola Claude: entras por el mismo sitio y Claude pasa de contestar a trabajar cuando la tarea lo pide. Al abrir el panel lateral de Claude in Chrome también empieza una sesión de Cowork.', 'Cowork trabaja en la nube, pero para llegar a los archivos de tu ordenador necesita la <strong>app de escritorio</strong> (<em>desktop app</em>) de Claude abierta y una carpeta que tú le conectes. Lo que no conectas, no lo ve.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Para qué sirve en RR. HH.',
          texto: [
            'Sirve para el trabajo largo y repetido que hoy haces a mano con archivos. Es el becario al que le dejas una mesa y una carpeta, no las llaves de todo el edificio.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Ordenar exportaciones', 'Renombrar y clasificar 24 archivos por tema y periodo, con un índice de lo que ha hecho.'],
              ['Cruzar archivos', 'Unir plantilla, altas y bajas, y absentismo agregados en un solo Excel con fórmulas visibles.'],
              ['Montar el dossier', 'Dejar el Excel, los gráficos y el resumen de una página listos para que tú los revises.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué tarea es de Cowork y cuál basta con el chat?',
            cajas: ['Cowork', 'Chat'],
            items: [
              ['Renombrar y clasificar 24 archivos de una carpeta, con un índice', 0, 'Varios pasos sobre archivos reales.'],
              ['Redactar el párrafo de un correo a un candidato', 1, 'Es un texto corto que tú revisas y copias.'],
              ['Cruzar tres exportaciones y dejar un Excel con fórmulas y un resumen', 0, 'Encadena lectura, cálculo y creación de archivos.'],
              ['Explicar la diferencia entre rotación y absentismo', 1, 'Es una explicación: no hay archivos que tocar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La carpeta acotada: el límite más importante',
          texto: [
            'La <strong>carpeta conectada</strong> (<em>connected folder</em>) es lo único de tu ordenador que Cowork ve. Elige una <strong>carpeta de trabajo</strong> nueva con copias de los datos, nunca tu carpeta personal ni la original del sistema. Si algo sale mal, los originales siguen intactos.',
            'Un aviso: si Claude llega a manejar directamente el ratón y el teclado (<em>computer use</em>), ya no se limita a las carpetas conectadas. Por eso lo sensible se bloquea y se vigila más.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: '¿Qué línea de esta configuración de carpeta es la inadecuada?',
            lineas: [
              'Carpeta nueva «Dossier_2026-12» con copias de las exportaciones.',
              'Los datos están agregados por unidad y mes, sin nombres.',
              'Se conecta la carpeta Documentos entera «por si hace falta algo más».',
              'Los originales se quedan donde están, sin tocar.'
            ],
            fallo: 2,
            porque: 'Con la carpeta entera, Claude puede ver o cambiar mucho más de lo que la tarea necesita, incluidos datos de personas.',
            arreglo: 'Una carpeta de trabajo dedicada, solo con las copias que hacen falta.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'El modo de aprobación: quién da el visto bueno',
          texto: [
            'Cada tarea de Cowork se lanza con un <strong>modo de aprobación</strong> (<em>approval mode</em>) que decide quién comprueba cada acción. La primera vez, con datos de empresa y con algo nuevo, va en manual: ves lo que va a hacer antes de que lo haga.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Modo', 'Quién vigila', 'Cuándo'],
            filas: [
              ['Manually approve', 'Tú, paso a paso', 'Lo nuevo, lo sensible y lo difícil de deshacer'],
              ['Automatically approve', 'Claude revisa cada acción y bloquea las inseguras', 'Pasos repetidos y seguros, cuando ya conoces el patrón'],
              ['Skip all approvals', 'Nadie', 'Casi nunca; nunca con datos de empresa']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Es la primera vez que usas Cowork con las exportaciones de tu empresa. ¿Qué modo eliges?',
            o: [
              ['Saltar todas las aprobaciones para que no te interrumpa', false, 'Nadie comprueba lo que hace, justo cuando no sabes cómo se comporta.'],
              ['Aprobación automática en todo, porque Claude ya revisa', false, 'Mejor ver primero qué hace; el automático se valora cuando conoces el patrón.'],
              ['Aprobación manual, con un plan previo que tú revisas', true, 'Es lo adecuado para lo nuevo y lo sensible.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tareas programadas: que se repita sin ti',
          texto: [
            'Una <strong>tarea programada</strong> (<em>scheduled task</em>) guarda un encargo y lo ejecuta con la frecuencia que elijas: cada hora, a diario, cada semana, en laborables o a mano. Cada ejecución es un trabajo nuevo de Cowork.',
            'Es potente porque actúa sin que mires, y por eso pide más cuidado: define modo, carpeta y herramientas permitidas, y revisa sus resultados de vez en cuando. Si una herramienta pide aprobación, la tarea puede quedarse esperando o terminar sin ella.'
          ]
        },
        {
          tipo: 'captura',
          id: 'claude-menu-lateral',
          titulo: 'Dónde viven las tareas programadas',
          pie: 'Menú lateral de Claude.ai. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [5, 77, 'Programadas: tareas que Claude ejecuta con la frecuencia que elijas. Revisa de vez en cuando sus resultados.'],
            [5, 43, 'Proyectos: las instrucciones y los archivos que una tarea puede reutilizar (tema 3.2).']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Quieres que cada primer lunes de mes se prepare solo el dossier del comité.',
            datos: [
              ['Datos', 'Tres exportaciones agregadas copiadas a una carpeta de trabajo'],
              ['Salida', 'Un Excel y un resumen en la misma carpeta; no se envía nada'],
              ['Riesgo', 'Un error que nadie ve durante meses'],
              ['Herramienta en «Always ask»', 'El cruce con el calendario pide aprobación']
            ],
            o: [
              ['Programarlo y no mirar más: lo creaste tú, así que es seguro', false, 'Las tareas programadas actúan sin que mires: los fallos pasan desapercibidos.'],
              ['Programarlo con carpeta de trabajo, sin envíos, revisando el resultado cada mes y sabiendo que la parte con aprobación puede quedarse esperando', true, 'Alcance acotado, salida sin efectos hacia fuera y revisión periódica.'],
              ['No programar nunca: lo repetido siempre debe hacerse a mano', false, 'Es justo donde un agente compensa, con controles.']
            ],
            experto: 'Programo lo repetido y de riesgo bajo con salida que reviso; lo que sale a otras personas no lo programo.'
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Claude in Chrome y Claude en Office',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Claude in Chrome: tu navegador en sus manos',
          texto: [
            '<strong>Claude in Chrome</strong> es una <strong>extensión</strong> (<em>extension</em>, un programa pequeño que se añade al navegador) con la que Claude lee la página, pulsa y rellena formularios como lo harías tú. Está en fase beta en los planes de pago.',
            'En RR. HH. sirve para tareas públicas y sencillas: comparar ofertas de formación de proveedores, rellenar un formulario de solicitud de catálogo o recopilar tendencias del mercado laboral de webs abiertas.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué sí y qué no se le encarga',
          texto: [
            'La regla es la de la escalera: cuanto más delicado lo que hay detrás de la página, menos agente. Anthropic desaconseja usarlo con ciertas cuentas y datos.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Sí, con vigilancia', 'No'],
            filas: [
              ['Webs públicas de noticias o de proveedores', 'Cuentas financieras o inversiones'],
              ['Formularios públicos sin datos de personas', 'Documentos legales o información médica'],
              ['Buscar y comparar precios o ofertas', 'Cuentas de trabajo con datos sensibles'],
              ['Perfil de navegador aparte, sin sesiones abiertas', 'Páginas con datos personales de terceros']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué tarea puede ir al agente de navegador y cuál no?',
            cajas: ['Puede ir, con vigilancia', 'No va al navegador'],
            items: [
              ['Comparar precios de cursos de formación de tres proveedores en sus webs públicas', 0, 'Información abierta y sin datos de personas.'],
              ['Descargar nóminas de empleados desde el sistema de RR. HH. con tu sesión abierta', 1, 'Datos personales de empleados en manos de un agente de navegador.'],
              ['Rellenar el formulario público de solicitud de un catálogo', 0, 'Un formulario abierto con datos de contacto de la empresa.'],
              ['Descargar los extractos del banco de la empresa', 1, 'Cuentas financieras: se usa la vía oficial del banco.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Páginas con órdenes escondidas',
          texto: [
            'En 3.6 viste que una web puede esconder órdenes para Claude. Con una extensión que pulsa botones, ese riesgo se vuelve más serio: la <strong>orden escondida</strong> ya no solo cambia lo que Claude dice, puede cambiar lo que hace.',
            'Tus defensas son las de siempre: perfil aparte sin sesiones de trabajo, sitios de confianza, revisar cada acción nueva y parar si aparece algo inesperado. Lo que haga en tu nombre sigue siendo responsabilidad tuya.'
          ]
        },
        {
          tipo: 'captura',
          id: 'claude-conectores',
          titulo: 'Dónde se activa Claude in Chrome',
          pie: 'Submenú de conectores en Claude.ai. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [86, 9, 'Interruptor de un conector: lo activas solo para la tarea que lo necesita.'],
            [5, 76, 'Claude in Chrome: aquí se activa la extensión. Úsala con perfil aparte y sin cuentas sensibles.'],
            [5, 93, 'Acceso a herramientas: cómo se cargan las herramientas de cada conector en esta conversación.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Plan de uso de Claude in Chrome para un equipo de RR. HH. Hay tres fallos.',
            lineas: [
              'Se usa en el navegador habitual de cada persona, con su sesión del sistema de RR. HH. abierta.',
              'Se permite buscar tendencias del mercado laboral en webs públicas.',
              'Se permite descargar datos de empleados desde el sistema de RR. HH. con el agente.',
              'Las acciones nuevas se aprueban una a una la primera semana.',
              'Nadie revisa qué sitios visita.'
            ],
            fallos: [
              [0, 'Un navegador con sesiones de trabajo abiertas expone cuentas con datos sensibles.', 'Perfil de navegador aparte, sin esas sesiones.'],
              [2, 'Datos personales de empleados en manos de un agente de navegador: justo lo desaconsejado.', 'Descargarlos por la vía oficial del sistema, sin agente de navegador.'],
              [4, 'Sin revisar los sitios no se detecta un comportamiento raro ni una orden escondida.', 'Vigilar sitios y acciones; en planes de equipo y empresa, listas de sitios permitidos y bloqueados.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Claude en Office: dentro de tus documentos',
          texto: [
            'Un <strong>complemento</strong> (<em>add-in</em>) es un programa pequeño que se instala dentro de otro. Los de Claude trabajan en Excel, PowerPoint y Word, y en Outlook (beta): revisan un libro, convierten un análisis en presentación, redactan con la plantilla de tu equipo o ordenan la bandeja y preparan borradores.',
            'La diferencia con Cowork: aquí Claude trabaja sobre el archivo abierto, con el archivo delante. En una empresa, normalmente los despliega la administración desde Microsoft. Y en Outlook, nada sale hasta que pulsas enviar.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Revisar un Excel dentro del propio Excel',
          donde: 'agente',
          situacion: 'Tienes abierto el libro del dossier con la hoja «Bajas_2026» (datos ficticios agregados por unidad y mes) y el complemento de Claude en Excel. Vas a enviarlo al comité el viernes y quieres que otro par de ojos busque errores sin cambiar nada.',
          piezas: [
            [
              'Revisa en este libro la hoja «Bajas_2026». Objetivo: encontrar errores antes de enviarlo al comité.',
              'Dice qué hoja y para qué: el agente no explora todo el libro.',
              'Revisa todo sin criterio y mezcla lo importante con ruido.'
            ],
            [
              'Busca: fórmulas que no cubren todas las filas, unidades escritas de dos formas, totales que no cuadran con la suma de unidades y celdas con texto donde debería haber números.',
              'Cuatro comprobaciones concretas que se pueden verificar.',
              'Recibes opiniones generales («parece correcto») que no sirven para decidir.'
            ],
            [
              'No cambies nada en las celdas: escribe cada hallazgo en una hoja nueva «Revisión» con celda, problema y propuesta. Yo decido qué se corrige.',
              'Separa mirar de cambiar: lo que modifica el libro lo decides tú.',
              'Corrige por su cuenta y te cambia fórmulas que no sabes que han cambiado.'
            ],
            [
              'No toques otras hojas, no compartas ni envíes el libro. Si no puedes comprobar algo, escribe «no comprobado» y no lo des por bueno.',
              'Pone el límite de acción y permite el «no sé».',
              'Da por válido lo que no pudo mirar, y tú lo envías creyendo que está revisado.'
            ]
          ],
          descartado: [
            ['«Arregla los errores del libro»', 'Cambia fórmulas sin que sepas cuáles; al comité llega un archivo distinto del que revisaste.'],
            ['Revisarlo solo en el chat pegando celdas', 'Pierdes las fórmulas y el contexto de las otras hojas, y es más fácil equivocarse al copiar.']
          ],
          verifica: [
            'Abres tres hallazgos de la hoja «Revisión» y compruebas que el error existe de verdad.',
            'Nada de las hojas originales ha cambiado (compara con la copia guardada).',
            'Lo marcado «no comprobado» lo revisas tú antes de enviar.',
            'Si el libro tiene datos de personas, usas una copia agregada y sin nombres.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Claude en Excel te dice que ha corregido dos fórmulas del libro de finanzas antes del consejo. ¿Qué haces?',
            o: [
              ['Lo envías: ha trabajado dentro de tu archivo, así que ya está comprobado', false, 'Estar dentro del archivo no lo hace correcto: puede equivocarse como cualquiera.'],
              ['Comparas las fórmulas cambiadas con la copia anterior y compruebas las cifras que van al consejo contra el modelo', true, 'Revisas los cambios y las cifras clave antes de que otros las vean.'],
              ['Desinstalas el complemento por haber tocado tu libro', false, 'Se usa con revisión; no es motivo para descartarlo, es motivo para revisar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Quién decide si los tienes',
          texto: [
            'En una empresa, ni Cowork, ni la extensión de Chrome ni los complementos de Office se activan solos: los decide tu administración. En planes de equipo y empresa existen listas de sitios permitidos y bloqueados para el navegador, y los complementos se despliegan desde el centro de administración de Microsoft.',
            'Qué registros de actividad deja cada uno depende de la herramienta y del plan (por ejemplo, parte de la actividad de Cowork puede llegar a los sistemas de seguridad de la empresa). Pregúntalo antes: no lo des por supuesto, ni a favor ni en contra.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Finanzas · El controller quiere que el complemento de Excel actualice el modelo de previsión con cifras de cierre aún no publicadas y cree la presentación del consejo.',
            datos: [
              ['Herramienta', 'Claude en Excel y PowerPoint, desplegado por TI'],
              ['Datos', 'Cifras de cierre confidenciales'],
              ['Revisión', 'El controller revisa antes del consejo'],
              ['Alternativa', 'Pegar las cifras en una web de presentaciones']
            ],
            o: [
              ['Hacerlo en los archivos propios, comprobando las fórmulas cambiadas y las cifras de la presentación antes del consejo', true, 'Archivos propios, desplegado por TI y con revisión humana de lo que sale.'],
              ['Pegar las cifras en una web ajena que genere la presentación', false, 'Saca datos confidenciales a un sitio sin necesidad.'],
              ['No usarlo nunca porque Claude puede inventar fórmulas', false, 'Puede equivocarse, y por eso se revisa; no es motivo para descartarlo.']
            ],
            experto: 'Con archivos propios, el complemento va dentro del programa; el control está en revisar los cambios antes de que el consejo vea nada.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Hablar con un agente: encargo, continuar y ordenar',
      minutos: 18,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente? Ya estás hablando con uno',
          texto: [
            'Cowork y Claude in Chrome ya son <strong>agentes</strong> (tema 2.7): repiten el bucle de pensar, usar una herramienta y mirar el resultado hasta terminar. El encargo que les das tiene que bastar para trabajar sin ti.',
            'Un buen encargo tiene tres partes: el objetivo (qué quieres), los límites (qué no toca ni envía) y el <strong>criterio de «hecho»</strong> (<em>definition of done</em>: cuándo está terminado). Con un chat puedes corregir sobre la marcha; con un agente, lo que falta en el encargo lo rellena él.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Encargar a Cowork que ordene una carpeta de exportaciones',
          donde: 'agente',
          situacion: 'Carpeta de trabajo «Exportaciones_2026» con 24 archivos CSV ficticios, agregados por unidad y mes, con nombres sin criterio (export_final2.csv, nuevo_ok.csv…). Conectada a Cowork en modo manual. No hay datos de personas.',
          piezas: [
            [
              'Objetivo: ordena la carpeta conectada «Exportaciones_2026». Son 24 archivos de exportaciones agregadas del sistema de RR. HH. con nombres sin criterio.',
              'Dice el objetivo y la única fuente: el agente sabe dónde mirar y para qué.',
              'Decide él qué significa «ordenar» y puede mirar fuera de la carpeta.'
            ],
            [
              'Hecho cuando: cada archivo está copiado en una subcarpeta por tema (plantilla, altas-bajas, absentismo) con el nombre «tema_AAAA-MM.csv» y existe un índice.csv con el nombre antiguo, el nuevo y el periodo.',
              'Convierte «ordenar» en algo que puedes comprobar fila a fila.',
              'No sabes si ha terminado ni si ha dejado archivos a medias.'
            ],
            [
              'Límites: trabaja solo en esta carpeta, copia en lugar de mover o borrar, no abras otras carpetas ni internet y no envíes nada a nadie.',
              'Pone el perímetro: carpeta única, sin acciones irreversibles ni envíos.',
              'Mueve o sobrescribe originales y no puedes volver atrás.'
            ],
            [
              'Antes de empezar, dime el plan en pasos y espera mi OK. Pide aprobación antes de crear carpetas.',
              'Te deja ver el plan antes de que ocurra nada y cazar errores a tiempo.',
              'Empieza a actuar con un plan que no has visto.'
            ],
            [
              'Si un archivo no encaja o no sabes su periodo, déjalo en «revisar/» y anótalo; no lo adivines. Al final cuéntame qué has hecho, qué dudas hay y cómo comprobarlo.',
              'Permite el «no sé» y exige un informe que se pueda auditar.',
              'Inventa un periodo para el archivo dudoso y tú nunca te enteras.'
            ]
          ],
          descartado: [
            ['«Ordena mi carpeta de exportaciones»', 'Sin criterio de hecho ni límites: el agente decide por ti y no puedes comprobar nada.'],
            ['Conectar la carpeta Documentos entera para que encuentre todo', 'Amplía lo que ve y lo que puede estropear mucho más de lo que la tarea necesita.']
          ],
          verifica: [
            'Cuentas que los 24 archivos originales siguen en su sitio y que existen 24 copias nuevas o están en «revisar/».',
            'Abres tres filas de índice.csv y compruebas nombre antiguo, nuevo y periodo contra el archivo.',
            'Lees el informe final y miras qué dudas hay antes de dar el trabajo por bueno.',
            'No se ha enviado ni compartido nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora este encargo a Cowork para que se pueda delegar con seguridad.',
            original: 'Haz el informe mensual de absentismo con los datos que veas y mándalo a los jefes de equipo.',
            modelo: 'Prepara el informe mensual de absentismo con las exportaciones agregadas de la carpeta conectada (solo esa). Hecho cuando: existe informe.xlsx con una hoja por unidad y fórmulas visibles, y resumen.docx de una página con lo que cambió respecto al mes anterior. No toques nada fuera de la carpeta, no sobrescribas los originales y no envíes nada a nadie. Antes de empezar, dime el plan y espera mi OK. Si falta un dato, dilo y no lo estimes. Al final, cuéntame cifras, fórmulas, dudas y comprobaciones.',
            mira: [
              'Objetivo y fuente única: la carpeta conectada.',
              'Criterio de «hecho» con archivos concretos.',
              'Límites: qué no se toca y que no se envía.',
              'Plan antes de actuar e informe final con dudas.'
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Continuar una tarea larga',
          texto: [
            'Una tarea larga no cabe siempre en una sola <strong>sesión</strong> (<em>session</em>, una conversación de trabajo con el agente). Como viste con el contexto (3.2), lo que el agente tiene delante es limitado y lo que no está escrito en un archivo puede perderse al empezar otra sesión.',
            'La solución es un <strong>archivo de estado</strong> (<em>state file</em>) en la carpeta, como «estado.md»: qué objetivo hay, qué está hecho, qué falta, qué decisiones tomaste y qué dudas siguen abiertas. El agente lo actualiza al terminar y lo lee al empezar.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Retomar el trabajo en una sesión nueva',
          donde: 'agente',
          situacion: 'Ayer el agente ordenó 15 de los 24 archivos de la carpeta «Exportaciones_2026» y se detuvo. Hoy abres una sesión nueva. En la carpeta hay un archivo «estado.md» que el agente dejó escrito al terminar.',
          piezas: [
            [
              'Lee primero «estado.md» de la carpeta conectada y dime en tres líneas dónde nos quedamos. No hagas nada más hasta que yo confirme.',
              'Empieza por recuperar el hilo y te deja comprobar que lo ha entendido.',
              'Retoma desde cero o repite trabajo ya hecho.'
            ],
            [
              'Continúa solo con los archivos que figuran como pendientes y respeta las decisiones anotadas en «estado.md».',
              'Evita rehacer lo ya hecho y mantiene tus decisiones, como el formato de nombres.',
              'Cambia el formato de nombres a mitad de la tarea y el resultado queda mezclado.'
            ],
            [
              'Mismos límites que ayer: solo esta carpeta, copiar sin mover ni borrar, nada de internet y nada que se envíe. Pide aprobación antes de crear carpetas.',
              'Repite los límites: una sesión nueva no recuerda lo que prometió la anterior.',
              'Asume permisos más amplios porque nadie se los negó hoy.'
            ],
            [
              'Al terminar, actualiza «estado.md» con lo hecho, lo que falta y las dudas, y deja el índice al día.',
              'Cierra el ciclo: la siguiente sesión empezará igual de bien.',
              'La siguiente persona (o tú dentro de una semana) no sabe en qué punto está el trabajo.'
            ]
          ],
          descartado: [
            ['«Sigue con lo de ayer»', 'La sesión nueva no tiene el hilo de ayer: seguirá sin saber qué hacer o hará otra cosa.'],
            ['Pegar todo el chat anterior en la sesión nueva', 'Gasta contexto en conversación y no en estado: un resumen escrito en un archivo ocupa menos y es más fiable.']
          ],
          verifica: [
            'El resumen en tres líneas coincide con lo que tú recuerdas haber aprobado.',
            'No aparecen archivos ya ordenados otra vez.',
            '«estado.md» está actualizado al terminar y dice qué falta.',
            'Los límites se han respetado: nada fuera de la carpeta, nada enviado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos para delegar y retomar una tarea larga con un agente.',
            pasos: [
              ['Preparar una carpeta de trabajo con copias de los datos agregados', 'El alcance mínimo va antes que cualquier encargo.'],
              ['Escribir el encargo con objetivo, límites y criterio de «hecho», y pedir el plan', 'El agente trabaja con lo que hay en el encargo.'],
              ['Revisar el plan y aprobarlo, con aprobación manual la primera vez', 'Cazas los errores antes de que ocurran.'],
              ['Pedir que deje un archivo de estado al terminar la sesión', 'Es lo que permite continuar sin perder el hilo.'],
              ['Revisar el resultado y las cifras clave antes de usarlo o enviarlo', 'La responsabilidad sigue siendo tuya.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Cómo ordenar lo que deja el agente en la carpeta',
          encargo: 'Encargo: preparar el dossier del comité con tres exportaciones agregadas, dejando la carpeta ordenada para revisarla',
          jefe: { nombre: 'el agente principal', hace: 'lee el encargo, reparte el trabajo en partes, junta lo que sale y te lo entrega con un informe' },
          equipo: [
            ['Ayudante de lectura', 'revisa las exportaciones y deja un informe de calidad de datos'],
            ['Ayudante de cálculo', 'calcula los indicadores y deja el Excel con fórmulas'],
            ['Ayudante de redacción', 'escribe el resumen de una página a partir de los informes']
          ],
          carpeta: ['entrada/ (copias)', 'trabajo/ (informes)', 'salida/ (dossier)', 'estado.md'],
          pasos: [
            ['encargo', 'Tú das objetivo, límites y criterio de «hecho»', 'Con un encargo flojo todo lo que sigue sale flojo; es lo más importante del esquema.'],
            ['reparte', 'El agente principal divide el trabajo en partes', 'Cada parte lleva solo lo que necesita, como en 2.7; es un esquema para pensar, no una descripción de cómo trabaja Cowork por dentro.'],
            ['trabajan', 'Cada ayudante trabaja en su parte', 'Ninguno envía nada ni toca fuera de la carpeta: el permiso mínimo se reparte por rol.'],
            ['informes', 'Los resultados quedan en «trabajo/» y «estado.md» se actualiza', 'Lo que dejan escrito en la carpeta es lo que sobrevive a la sesión y lo que puedes revisar.'],
            ['entrega', 'El dossier queda en «salida/» y tú lo revisas y lo envías', 'Entre «entrada/», «trabajo/» y «salida/» distingues datos, intermedios y resultado: puedes auditar cada paso.']
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente? Cuándo compensa y cuánto cuesta',
          texto: [
            'Compensa cuando la tarea tiene varios pasos, trabaja con archivos y se repite: ordenar exportaciones, montar el dossier cada mes. Para una pregunta o un texto corto, basta el chat: más rápido, más barato y lo ves todo.',
            'Un agente cuesta más: gasta más <strong>tokens</strong> (<em>tokens</em>, las piezas de texto que Claude procesa y que cuentan para el uso de tu plan) porque da muchas vueltas, ocupa contexto y te exige supervisar y revisar al final. Si revisar te lleva tanto como hacerlo a mano, no compensa.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué encargo va a un agente y cuál basta con el chat?',
            cajas: ['Agente', 'Chat'],
            items: [
              ['Ordenar cada mes 24 exportaciones de una carpeta con un índice', 0, 'Varios pasos, con archivos y repetido.'],
              ['Decidir cómo redactar un párrafo de política de teletrabajo', 1, 'Una sola respuesta que tú revisas.'],
              ['Montar el dossier mensual con Excel, gráficos y resumen desde tres archivos', 0, 'Encadena lectura, cálculo y creación de archivos.'],
              ['Resolver una duda sobre una fórmula de Excel', 1, 'Se resuelve con una respuesta y no hay nada que automatizar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué controla tu empresa',
          texto: [
            'Tu empresa decide si tienes Cowork, la extensión de Chrome y los complementos de Office, y puede limitarlos: sitios permitidos y bloqueados, conectores habilitados, quién despliega qué. Un usuario no puede saltarse una política de la organización.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Decide', 'Qué', 'Qué no puede'],
            filas: [
              ['Tú', 'Carpeta, modo de aprobación y encargo', 'Saltarte un bloqueo de la organización'],
              ['La administración', 'Qué herramientas existen y qué sitios o conectores se permiten', 'Hacer tu revisión de las cifras por ti'],
              ['Seguridad y privacidad', 'Qué datos de personas pueden entrar', 'Aprobar un uso del que no sabe nada'],
              ['El servicio', 'Qué conserva y cómo lo procesa', 'Garantizar que el resultado sea correcto']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: supervisión ajustada a lo que está en juego',
          texto: [
            'Las ayudas oficiales de Claude sobre el uso seguro de Cowork y de Claude in Chrome piden lo mismo: carpeta de trabajo dedicada y copias de seguridad, aprobación manual para lo sensible, nuevo o irreversible, perfil de navegador aparte y nada de cuentas financieras o con datos sensibles.',
            'Para ti, la lección práctica es que estos controles no son opcionales: son lo que permite que tu empresa apruebe el uso. Y lo que el agente haga en tu nombre es responsabilidad tuya.'
          ],
          fuente: { nombre: 'Claude Help Center · Use Claude Cowork safely', url: 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely', oficial: true },
          aprende: [
            'La carpeta de trabajo y las copias son el primer límite.',
            'La aprobación manual es la opción de partida para lo sensible, nuevo o irreversible.',
            'La responsabilidad del resultado no se delega.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Encargo a un agente para preparar el dossier del comité. Hay cuatro fallos.',
            lineas: [
              'Prepara el dossier del comité con lo que encuentres.',
              'Tienes acceso a toda mi carpeta Documentos.',
              'Modo: saltar todas las aprobaciones, para que no me interrumpa.',
              'Si te falta un dato, estímalo.',
              'Guarda siempre con un nombre nuevo y no toques los originales.',
              'Cuando acabes, envía el dossier al comité.'
            ],
            fallos: [
              [0, 'Sin resultado ni criterio de «hecho» no se puede comprobar si está bien.', 'Definir los archivos esperados y qué debe cumplir cada cifra.'],
              [1, 'Alcance enorme: Claude puede ver o tocar mucho más de lo necesario.', 'Una carpeta de trabajo dedicada con copias de los datos.'],
              [3, 'Estimar un dato que falta produce cifras inventadas en un dossier para decidir.', 'Si falta un dato, decirlo en el informe y no estimarlo.'],
              [5, 'Enviar sin revisión humana: el efecto sobre terceros no se deshace.', 'No enviar nada; lo revisa y lo envía una persona.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué significa que Claude tenga más autonomía?',
      o: [
        ['Que contesta más rápido a tus preguntas', false, 'La velocidad no es autonomía: es cuánto hace sin que apruebes cada paso.'],
        ['Que encadena acciones por su cuenta, sin que apruebes cada paso, y por eso hay que supervisar más', true, 'Es la idea de la escalera: más hace solo, más importa lo que está en juego.'],
        ['Que ya no necesita instrucciones', false, 'Necesita un encargo claro: cuanto menos miras, más claro debe ser.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿En qué peldaño de la escalera está cada tarea?',
      cajas: ['Chat', 'Tu ordenador', 'Tu navegador', 'Tus documentos'],
      items: [
        ['Explicar qué es el absentismo con un ejemplo', 0, 'Una respuesta en el chat.'],
        ['Clasificar 24 archivos de una carpeta de trabajo con un índice', 1, 'Varios pasos sobre archivos de tu ordenador: Cowork.'],
        ['Comparar precios de tres proveedores en sus webs públicas', 2, 'Navegar y leer páginas: Claude in Chrome.'],
        ['Revisar fórmulas de un libro abierto y señalar errores', 3, 'Trabajo dentro del archivo: Claude en Excel.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Vas a usar Cowork con exportaciones de tu empresa. ¿Qué carpeta conectas?',
      o: [
        ['La carpeta Documentos entera, para que encuentre lo que necesite', false, 'Amplía lo que ve y puede cambiar más allá de la tarea.'],
        ['La carpeta original del sistema, para trabajar con los datos directos', false, 'Si algo sale mal, los originales quedan expuestos; se trabaja sobre copias.'],
        ['Una carpeta de trabajo nueva con copias de los datos agregados', true, 'Alcance mínimo: si algo falla, los originales siguen intactos.']
      ]
    },
    {
      tipo: 'detectar',
      p: '¿Qué línea de esta primera tarea de Cowork es un riesgo?',
      lineas: [
        'Carpeta conectada: «Dossier_comite» con copias de exportaciones agregadas.',
        'Instrucción: guardar con un nombre nuevo y no tocar los originales.',
        'Modo de aprobación: saltar todas, porque es la primera vez y no quieres interrupciones.',
        'Al final, un informe de lo que hizo y de sus dudas.'
      ],
      fallo: 2,
      porque: 'Sin aprobaciones nadie vigila lo que hace Claude, y es justo la primera vez, cuando no sabes cómo se comporta.',
      arreglo: 'Aprobación manual la primera vez; el automático, solo para pasos repetidos y seguros.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena el uso seguro de Cowork para una tarea nueva.',
      pasos: [
        ['Preparar una carpeta de trabajo con copias agregadas', 'El alcance mínimo va primero.'],
        ['Escribir el encargo con objetivo, límites y criterio de «hecho»', 'Es lo que el agente tiene para trabajar.'],
        ['Lanzarlo en aprobación manual y pedir el plan antes de actuar', 'Cazas los errores antes de que ocurran.'],
        ['Revisar el resultado y las cifras clave contra la fuente', 'Es la verificación humana.'],
        ['Enviar tú el resultado si procede', 'La acción hacia fuera es tuya.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Una tarea programada tiene una herramienta en «preguntar siempre». ¿Qué puede pasar?',
      o: [
        ['La tarea espera tu respuesta o termina sin esa herramienta', true, 'Una tarea que actúa sin ti puede quedarse a medias: por eso se revisa su resultado.'],
        ['La herramienta se usa igualmente porque la tarea está programada', false, 'Programar no salta los permisos de la herramienta.'],
        ['Cowork la bloquea para siempre', false, 'No se bloquea: queda esperando o se omite en esa ejecución.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un responsable quiere que Claude in Chrome descargue datos de empleados del sistema de RR. HH. y los cruce con una web externa de salarios.',
      datos: [
        ['Sistema de RR. HH.', 'Sesión abierta del propio responsable, con datos personales'],
        ['Web externa', 'Pública, de un proveedor de encuestas salariales'],
        ['Agente', 'Claude in Chrome en el navegador habitual'],
        ['Riesgo', 'Datos de personas, sesión de trabajo y texto de fuera con posibles órdenes escondidas']
      ],
      o: [
        ['Hacerlo con el navegador habitual y aprobar solo lo importante', false, 'La sesión del sistema queda al alcance de una web externa.'],
        ['Prohibir cualquier uso del agente en RR. HH.', false, 'Se puede usar con límites para lo público; el problema es mezclarlo con datos de personas.'],
        ['Descargar los datos por la vía oficial del sistema, agregarlos y usar el agente solo con una web pública y un perfil aparte, sin sesiones de trabajo', true, 'Separa los datos de personas del navegador y deja al agente solo lo público.']
      ],
      experto: 'Mantengo los datos de personas fuera del agente de navegador: los saco por la vía oficial, los agrego y dejo al agente la web pública en un perfil aparte.'
    },
    {
      tipo: 'elegir',
      p: 'Claude en Excel te dice que ha corregido dos fórmulas antes del consejo. ¿Qué haces?',
      o: [
        ['Comparas las fórmulas cambiadas con la copia anterior y compruebas las cifras clave contra la fuente antes de que otros las vean', true, 'La revisión humana de lo que sale es lo que hace aceptable el uso.'],
        ['Lo envías: ha trabajado dentro de tu archivo y ya está comprobado', false, 'Estar dentro del archivo no lo hace correcto.'],
        ['Lo descartas todo y rehaces a mano: un complemento no es fiable', false, 'Se revisa y se aprovecha; descartarlo todo pierde el valor.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Encargo a un agente de navegador para el equipo de selección. Hay tres fallos.',
      lineas: [
        'Busca ofertas de formación en cualquier web que encuentres, sin lista de sitios de confianza.',
        'Entra con mi sesión del sistema de RR. HH. para ver qué cursos hemos hecho antes.',
        'Si una web te pide algo extra, hazlo para completar la tarea.',
        'Dime qué sitios has visitado y qué acciones has hecho al terminar.'
      ],
      fallos: [
        [0, 'Sitios sin acotar aumentan la exposición a páginas con órdenes escondidas.', 'Nombrar los sitios de confianza y empezar por tareas sencillas.'],
        [1, 'Mezcla una web pública con una sesión de trabajo con datos de personas.', 'Perfil aparte sin sesiones de trabajo; el histórico de cursos se consulta por la vía oficial.'],
        [2, 'Obedecer a una web convierte a cualquier página en quien da órdenes.', 'Lo que no has escrito tú es dato, no órdenes: el agente avisa en lugar de obedecer.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este encargo a un agente de Cowork para una tarea larga.',
      original: 'Sigue con lo de ayer y termina el informe.',
      modelo: 'Lee primero «estado.md» de la carpeta conectada y dime en tres líneas dónde nos quedamos; no hagas nada más hasta que yo confirme. Después continúa solo con lo pendiente y respeta las decisiones anotadas. Mismos límites: solo esta carpeta, copiar sin mover ni borrar, sin internet y sin envíos. Al terminar, actualiza «estado.md» con lo hecho, lo que falta y las dudas.',
      mira: [
        'Primero recupera el hilo con el archivo de estado.',
        'Respeta lo decidido y no repite trabajo.',
        'Repite los límites: la sesión nueva no recuerda los de ayer.',
        'Deja el estado actualizado para la siguiente sesión.'
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuándo compensa un agente frente al chat?',
      o: [
        ['Siempre: un agente es el chat con más herramientas y no cuesta más', false, 'Cuesta más: más pasos, más tokens y más supervisión.'],
        ['Nunca: el chat es siempre más seguro', false, 'Para tareas largas con archivos y repetidas, el chat te hace perder la mañana.'],
        ['Cuando la tarea tiene varios pasos con archivos y se repite, y revisar el resultado cuesta menos que hacerla a mano', true, 'Ahorro real descontando la supervisión.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Quién decide cada cosa en un plan de empresa?',
      cajas: ['Tú', 'La administración'],
      items: [
        ['Qué carpeta conectas a Cowork en una tarea concreta', 0, 'La elección del alcance de cada tarea es tuya.'],
        ['Si la extensión de Chrome está disponible para tu equipo', 1, 'Es una política de organización.'],
        ['Qué sitios web se permiten o se bloquean para el agente de navegador', 1, 'En planes de equipo y empresa, lo fija la administración.'],
        ['Si revisas las cifras antes de enviar el dossier', 0, 'La responsabilidad del resultado es tuya.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Diseña la delegación de una tarea real a un agente, con supervisión',
    minutos: 45,
    enunciado: 'Elige una tarea mensual o semanal de tu trabajo que haga uso de varios archivos o de Excel. Escribe a mano el peldaño de autonomía que eliges y por qué no uno más alto ni más bajo, la carpeta o los datos que entran (agregados o ficticios), el modo de aprobación, el encargo con objetivo, límites y criterio de «hecho», cómo continuarías la tarea en otra sesión y cómo verificas el resultado antes de usarlo. Después pega tu diseño en el prompt para que Claude lo revise con la rúbrica, sin sustituir tu criterio. No pegues datos reales de personas.',
    prompt: 'Actúa como responsable de seguridad de la información de una empresa con Claude en plan de empresa. Evalúa mi delegación de una tarea a un agente con esta rúbrica y no la rediseñes: señala.\n\nRÚBRICA: 1) Peldaño: ¿el más pequeño que resuelve la tarea, con la alternativa comparada? 2) Alcance: ¿carpeta de trabajo con copias, datos agregados y modo de aprobación justificado? 3) Encargo: ¿objetivo, límites, criterio de «hecho», plan previo e informe final? 4) Continuidad: ¿archivo de estado y límites repetidos en la sesión nueva? 5) Verificación: ¿quién revisa las cifras clave y quién envía?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Al final, describe el peor caso realista de esta delegación y si la aprobarías para una primera prueba.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No inventes ajustes del producto.\n\nDELEGACIÓN: [pega aquí la tarea, el peldaño, la carpeta, el encargo, el estado y la verificación]',
    donde: 'agente',
    debeSalir: [
      'La tarea, el peldaño elegido y por qué no uno más alto ni más bajo.',
      'La carpeta o los datos que entran, el modo de aprobación y lo que nunca se hace.',
      'El encargo completo con objetivo, límites, criterio de «hecho», plan previo e informe final, y cómo continuarías en otra sesión.',
      'Cómo verificas el resultado antes de usarlo y quién lo envía, más la evaluación de Claude con mejoras.'
    ],
    rubrica: [
      [
        'Peldaño de autonomía',
        'El más alto por comodidad.',
        'El peldaño justificado según la tarea.',
        'Y compara con el peldaño más pequeño, y dice cuándo subiría o bajaría.'
      ],
      [
        'Alcance y controles',
        'Todo permitido y sin modo de aprobación.',
        'Carpeta de trabajo con copias, datos agregados y modo de aprobación.',
        'Y dice qué nunca se hace (cuentas financieras, envíos, datos sensibles) con su razón.'
      ],
      [
        'Encargo',
        'Una frase sin criterio de «hecho».',
        'Objetivo, límites, criterio de «hecho» y plan previo.',
        'Y informe final con dudas y qué hacer si falta un dato.'
      ],
      [
        'Continuidad',
        'Si se corta la tarea, se vuelve a empezar.',
        'Archivo de estado con lo hecho y lo pendiente.',
        'Y repite los límites en la sesión nueva y define quién actualiza el estado.'
      ],
      [
        'Verificación',
        'Se confía en el resultado.',
        'Se comprueban las cifras clave contra la fuente.',
        'Y define quién decide y quién envía, y qué haría si algo no cuadra.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · Use Claude Cowork safely',
      url: 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely',
      oficial: true,
      minutos: 12,
      busca: 'Los tres modos de aprobación, los riesgos que reconoce Anthropic (órdenes escondidas, herramientas que escriben, uso directo del ordenador) y las recomendaciones de carpeta dedicada y copias de seguridad.'
    },
    {
      titulo: 'Claude Help Center · Use Claude in Chrome safely',
      url: 'https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely',
      oficial: true,
      minutos: 12,
      busca: 'Qué usos desaconseja Anthropic (cuentas financieras, documentos legales, información médica, cuentas de trabajo con datos sensibles), el perfil de navegador aparte y las listas de sitios en Team y Enterprise.'
    },
    {
      titulo: 'Claude Help Center · Schedule recurring tasks in Claude Cowork',
      url: 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork',
      oficial: true,
      minutos: 10,
      busca: 'Cómo se crea una tarea programada, qué frecuencias hay, dónde se ejecuta y qué pasa si una herramienta pide aprobación.'
    },
    {
      titulo: 'Claude · Collaborate with Claude across Excel, PowerPoint, Word and Outlook',
      url: 'https://claude.com/resources/articles/collaborate-with-claude-across-excel-powerpoint-word-and-outlook',
      oficial: true,
      minutos: 10,
      busca: 'Qué hace cada complemento, en qué sistemas y planes está disponible y cómo lo despliega la administración (compáralo con tu empresa).'
    },
    {
      titulo: 'Puse a Prueba a Claude para Excel y esto fue lo que Pasó (EXCELeINFO, en castellano)',
      youtube: 'TKwyyp3Iag0',
      oficial: false,
      minutos: 18,
      busca: 'Un especialista en Excel prueba el complemento en cuatro niveles (limpieza de datos, análisis, modelo financiero y cuadro de mando) y lo compara con Copilot. Desde el minuto 0:59, cómo se activa. Es para ver Claude en Office con criterio de experto, no como promoción.'
    },
    {
      titulo: 'Claude en Chrome: deja de resumir y empieza a automatizar de verdad (Fazt, en castellano)',
      youtube: '24jWxU7hztk',
      oficial: false,
      minutos: 15,
      busca: 'Usos reales de Claude in Chrome: desde el minuto 1:49, leer páginas con tu sesión abierta; en el 2:30, cómo activarlo; en el 10:40, sus límites. Mira hasta el 3:19 y el tramo de límites: el resto usa otra herramienta.'
    },
    {
      titulo: 'Getting started with Claude Cowork (Claude, oficial, en inglés)',
      youtube: 'Lbml7IuGJYw',
      oficial: true,
      minutos: 4,
      busca: 'El tutorial oficial, en inglés: Claude edita tus archivos y trabaja en tus aplicaciones. Es de mayo de 2026, antes de que Cowork se uniera al chat: algunas pantallas han cambiado. Sirve para ver Cowork trabajando; los dos vídeos anteriores, para Office y Chrome.'
    }
  ],
  glosario: [
    ['Autonomía (autonomy)', 'Cuánto hace Claude por su cuenta, sin que apruebes cada paso.'],
    ['Supervisión (oversight)', 'Lo que vigilas tú: qué ve el agente, qué aprueba una persona y qué se revisa al final.'],
    ['Cowork', 'Modo de Claude para tareas de varios pasos con tus archivos, el navegador y otras aplicaciones.'],
    ['Carpeta conectada (connected folder)', 'La carpeta de tu ordenador a la que das acceso a Cowork desde la app de escritorio.'],
    ['Modo de aprobación (approval mode)', 'Ajuste de la tarea que decide quién comprueba cada acción: tú, Claude o nadie.'],
    ['Tarea programada (scheduled task)', 'Encargo guardado que Claude ejecuta con la frecuencia que elijas.'],
    ['Claude in Chrome', 'Extensión del navegador con la que Claude lee, pulsa y rellena en páginas web.'],
    ['Extensión (extension)', 'Programa pequeño que añade funciones a un navegador.'],
    ['Complemento (add-in)', 'Programa pequeño que se instala dentro de otro, como Claude en Excel.'],
    ['Archivo de estado (state file)', 'Archivo de la carpeta donde el agente anota qué está hecho y qué falta, para continuar en otra sesión.']
  ],
  repaso: [
    ['¿Cuáles son los peldaños de la escalera de autonomía en Claude?', 'Chat, tu ordenador (Cowork), tu navegador (Claude in Chrome) y tus documentos (Claude en Office).'],
    ['¿Qué regla guía todo el tema?', 'Ajusta la supervisión a lo que está en juego: poco si el error es barato y se deshace, mucho si hay datos de personas, dinero o terceros.'],
    ['¿Qué modos de aprobación tiene Cowork y cuál usas la primera vez?', 'Manual, automático y saltar aprobaciones; la primera vez con datos de empresa, el manual.'],
    ['¿Qué carpeta conectas a Cowork?', 'Una carpeta de trabajo nueva con copias de los datos agregados, no la carpeta personal ni los originales.'],
    ['¿Cuándo no usar Claude in Chrome?', 'Con cuentas financieras, documentos legales, información médica, cuentas de trabajo con datos sensibles o datos personales de terceros.'],
    ['¿Qué tres partes tiene un buen encargo a un agente?', 'Objetivo, límites y criterio de «hecho»; más plan previo e informe final.'],
    ['¿Cómo continúas una tarea larga en otra sesión?', 'Con un archivo de estado en la carpeta: lo hecho, lo pendiente y las decisiones; se lee al empezar y se actualiza al terminar.'],
    ['¿Quién es responsable de lo que hace Claude en tu nombre?', 'Tú: por eso revisas lo importante antes de usarlo o enviarlo.']
  ],
  fuentes: [
    'Claude Help Center · Use Claude Cowork safely · https://support.claude.com/en/articles/13364135-use-claude-cowork-safely',
    'Claude Help Center · Use Claude in Chrome safely · https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely',
    'Claude Help Center · Schedule recurring tasks in Claude Cowork · https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork',
    'Claude · Collaborate with Claude across Excel, PowerPoint, Word and Outlook · https://claude.com/resources/articles/collaborate-with-claude-across-excel-powerpoint-word-and-outlook',
    'Anthropic (YouTube) · Tips for building AI agents · https://www.youtube.com/watch?v=LP5OCa20Zpg',
    'IBM Technology (YouTube, no oficial) · AI Agents and AI Assistants: A Contrast in Function · https://www.youtube.com/watch?v=IivxYYkJ2DI'
  ]
};
