// VERIFICADO 2026-12-11 (web): agent teams experimentales y desactivados por defecto (CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1), sesión líder, lista de tareas compartida y mensajes entre compañeros (agent-teams); ~7× tokens con compañeros en modo plan (costs); claude --worktree nombre para sesiones en paralelo (common-workflows); subagentes con contexto propio (sub-agents).
// Tema 12.10 (módulo 06, id 06-09) · Equipos de agentes: montar tu mini oficina, repartir el trabajo y trabajar en paralelo — FORMATO 10 (2026-12-11).
// Reescribe el v7 «Worktrees» (06.A1, formato 7) y conserva su material bien explicado: worktree = otra copia de trabajo del proyecto en su carpeta y su rama,
// claude --worktree nombre, hace falta al menos un commit, paralelizar solo lo independiente, revisar y unir de una en una con pruebas entre medias, limpiar al terminar.
// Cuatro lecciones: del subagente al equipo; trabajar a la vez dentro de una sesión (carpetas propias y el fallo de la mesa compartida);
// varias sesiones a la vez con worktrees y equipos de agentes (función experimental); cuándo no compensa y los dos prompts del equipo.
// Supone 12.1-12.9 (agente, subagente, orquestador, mini oficina de 12.3, encargos, retomar, carpetas 12.6, ficha del subagente 12.7, verlos trabajar 12.8, tokens 12.9) y git del Bloque 5.
// Caso: informe mensual de RR. HH. con cuatro mesas (extractor, analista, redactor, revisor). Datos y nombres de archivo ficticios. Analogía única: la mini oficina.
// Hábito candidato (lección l2): «un dueño por archivo: cada mesa escribe solo en su carpeta» (id sugerido 'dueno' en campus/js/datos/habitos.js; NO añadido aquí).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/sub-agents
//   1. Un subagente es un archivo Markdown con cabecera (name y description obligatorios; tools y model opcionales) en .claude/agents/; trabaja con su propio contexto y devuelve un resumen.
//   2. Los subagentes de una misma sesión trabajan sobre la carpeta del proyecto (misma copia de archivos) salvo que se les aísle; existe un ajuste de aislamiento en un worktree (isolation: worktree, ya verificado el 2026-11-27 para la v7).
// B) https://code.claude.com/docs/en/common-workflows (sección de worktrees) y página de worktrees:
//   3. claude --worktree nombre (o -w) crea el worktree en .claude/worktrees/nombre/ y una rama worktree-nombre; el repositorio necesita al menos un commit;
//      .worktreeinclude copia archivos ignorados por git (como un .env local). Verificado el 2026-11-27 para la v7; volver a comprobar con la versión actual.
// C) https://code.claude.com/docs/en/agent-teams
//   4. Los equipos de agentes (agent teams) son una función EXPERIMENTAL en la que varias sesiones de Claude coordinan como compañeros de equipo; cómo se activan y sus límites no se citan aquí.
// D) https://code.claude.com/docs/en/costs
//   5. Anthropic indica que los equipos de agentes gastan en torno a 7 veces más tokens que una sesión normal cuando los compañeros trabajan en modo plan. Cifra por confirmar.
// E) https://www.anthropic.com/engineering/building-effective-agents (ya verificado en 12.3): patrón orquestador-trabajadores (un modelo central reparte subtareas) y consejo de empezar por lo más simple.
// Vídeos (IDs facilitados por el encargo, comprobados por quien lo encarga; docs/videos-bloque12.md § 12.10): 0hsbPBLgMKQ (MoureDev, es, desde 3772), tqXkPbGvnNg (Nicolas Neira, es, desde 93),
//   vDVSGVpB2vc (Nate Herk, en; el título exacto no consta en el repositorio: el de aquí es descriptivo, COMPROBAR con oEmbed).
window.LECCIONES_V5['06-09'] = {
  id: '06-09',
  modulo: '06',
  orden: 10,
  formato: 10,
  etiqueta: '12.10',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Equipos de agentes: montar tu mini oficina, repartir el trabajo y trabajar en paralelo',
  subtitulo: 'De un subagente a un equipo con jefa y cuatro mesas, cómo evitar que se pisen los archivos y cuándo no compensa montarlo',
  minutos: 60,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Diseñar un equipo de una jefa y de dos a cuatro mesas para un informe mensual de RR. HH., cada una con su ficha, sus herramientas mínimas y su formato de informe.',
      'Escribir la nota de la jefa: quién hace qué, en qué orden y qué debe volver de cada mesa.',
      'Evitar que dos mesas escriban el mismo archivo, con una carpeta propia para cada una, y saber cuándo hace falta una copia aparte del proyecto.',
      'Decidir cuándo un equipo no compensa y empezar siempre por una mesa.'
    ],
    porque: 'Aquí se junta lo de todo el bloque: la mini oficina que viste en los vídeos es un equipo como este. Un cliente no paga por tener cuatro agentes, paga por un informe que sale cada mes, revisado y sin sorpresas. Saber repartir el trabajo, controlar el coste y no dejar que las mesas se pisen es lo que separa una demostración de un proceso.',
    requisitos: [
      'Haber visto 12.3 (la mini oficina), 12.6 (carpetas) y 12.7 y 12.8 (la ficha de un subagente y verlo trabajar).',
      'Saber qué es git, el control de versiones del Bloque 5, y haber hecho un commit.'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics el diseño de su oficina: qué mesas tiene el informe mensual, qué escribe cada una, en qué carpeta y quién revisa antes de que salga.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'De una mesa a un equipo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Una jefa y varias mesas, cada una con su trabajo',
          texto: [
            'Ya sabes crear una mesa: un subagente con su ficha. Un <strong>equipo</strong> (<em>team</em>) es una jefa, el agente que reparte el trabajo, y de dos a cuatro mesas especializadas. Cada mesa hace una sola cosa y devuelve un informe corto.',
            'Pongamos el informe mensual ficticio de plantilla y bajas. Una mesa saca los datos, otra calcula, otra escribe el texto y otra comprueba. Más de cuatro mesas, al principio, son más cosas que revisar que trabajo ganado.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['extractor', 'Lee la exportación y deja los datos limpios.'],
              ['analista', 'Calcula las cifras del mes y la comparación con el anterior.'],
              ['redactor', 'Escribe el texto del informe con esas cifras.'],
              ['revisor', 'Recalcula cada cifra y avisa de lo que no cuadra.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'El informe mensual, repartido entre cuatro mesas',
          encargo: 'Informe mensual de plantilla y bajas con datos ficticios',
          jefe: { nombre: 'la jefa (el agente principal)', hace: 'reparte el trabajo en orden y recibe un informe de cada mesa' },
          equipo: [
            ['extractor', 'lee exportacion.csv y escribe datos-limpios.csv'],
            ['analista', 'calcula las cifras del mes y las guarda en cifras.md'],
            ['redactor', 'escribe el texto del informe a partir de cifras.md'],
            ['revisor', 'solo lee: recalcula cada cifra y devuelve una tabla']
          ],
          carpeta: ['datos/', 'cifras/', 'borrador/', 'revision/'],
          pasos: [
            ['encargo', 'Pides el informe del mes', 'Dices qué quieres, para quién es y qué mesas intervienen. Con datos ficticios, sin nada real.'],
            ['reparte', 'La jefa da la primera nota', 'Solo al extractor, porque las demás mesas necesitan sus datos limpios. Hay un orden: no todo se puede hacer a la vez.'],
            ['trabajan', 'El extractor limpia los datos', 'Trabaja en su mesa y deja el resultado en la carpeta datos/. Su memoria se llena de filas; la de la jefa, no.'],
            ['informes', 'Vuelve un informe corto', 'Cuántas filas había, cuántas se descartaron y por qué. Solo eso llega a la jefa.'],
            ['reparte', 'Siguen analista, redactor y revisor', 'Cada uno recibe su nota cuando tiene lo que necesita: el analista los datos, el redactor las cifras, el revisor el borrador.'],
            ['entrega', 'La jefa te entrega el informe y la revisión', 'Tú decides si sale. El equipo prepara; la responsabilidad de lo que se envía sigue siendo tuya.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cada tarea del informe mensual, ¿a qué mesa va?',
            cajas: ['analista', 'revisor'],
            items: [
              ['Calcular la rotación del mes y compararla con el mes anterior', 0, 'Es producir una cifra nueva: trabajo del analista.'],
              ['Recalcular cada cifra del borrador y marcar las que no cuadran', 1, 'Comprobar lo que otro ha hecho es del revisor, con solo lectura.'],
              ['Obtener las bajas por departamento a partir de los datos limpios', 0, 'Es un cálculo: trabajo del analista.'],
              ['Avisar de que una cifra del texto no coincide con la tabla', 1, 'Quien revisa informa; no reescribe.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cada mesa necesita su ficha',
          texto: [
            'Cada mesa tiene su archivo, como viste en 12.7: <em>name</em>, <em>description</em>, <em>tools</em> y un cuerpo con las instrucciones. Lo nuevo es que ahora las fichas se complementan: lo que escribe una es lo que lee la siguiente.',
            'Por eso, además de las <strong>herramientas mínimas</strong> (<em>least privilege</em>), importa fijar el <strong>formato de informe</strong>: la tabla o la lista que esa mesa devuelve siempre igual. Sin un formato fijo, la jefa no puede juntar los informes.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Mesa', 'Herramientas mínimas', 'Informe que devuelve'],
            filas: [
              ['extractor', 'leer y escribir en datos/', 'Filas leídas, descartadas y motivo'],
              ['analista', 'leer datos/ y escribir en cifras/', 'Tabla de cifras con su cálculo'],
              ['redactor', 'leer cifras/ y escribir en borrador/', 'Borrador y cifras usadas'],
              ['revisor', 'solo leer', 'Cifra, valor, recálculo y estado']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La nota de la jefa: quién, en qué orden y qué vuelve',
          texto: [
            'El equipo funciona o falla según la nota que escribe la jefa. Una buena nota tiene tres partes: quién hace qué, en qué orden (qué depende de qué) y qué debe volver de cada mesa.',
            'Las mesas no han oído tu conversación: solo saben su ficha y la nota. Si el orden no está escrito, la jefa puede lanzar al redactor antes de que existan las cifras, y el texto saldrá con números inventados.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta es la nota de una jefa a su equipo del informe mensual ficticio. Una línea hará que el informe salga con cifras que nadie comprobó. ¿Cuál?',
            lineas: [
              'Extractor: limpia exportacion.csv y deja datos-limpios.csv; devuélveme filas leídas y descartadas.',
              'Analista: con datos-limpios.csv, calcula plantilla y bajas del mes; devuélveme una tabla con su cálculo.',
              'Redactor: con las cifras del analista, escribe el borrador; devuélveme las cifras usadas.',
              'Todos a la vez, y cuando terminéis me enviáis el informe a mí y a dirección.'
            ],
            fallo: 3,
            porque: 'Lanzar todo a la vez rompe el orden (el redactor no tiene aún las cifras) y el informe se envía sin la mesa que revisa.',
            arreglo: 'Escribir el orden (extractor, analista, redactor), añadir el revisor y dejar que el informe te llegue solo a ti antes de salir.'
          }
        },
        {
          tipo: 'video',
          youtube: '0hsbPBLgMKQ',
          desde: 3772,
          titulo: 'Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en 1:02:52, «El orquestador y su equipo de subagentes»: en castellano y con pantalla real, Brais Moure monta la mini oficina de verdad. Es un directo de unas dos horas; quédate con ese tramo y fíjate en qué dice la nota a cada mesa y en qué informe vuelve. Hacia 1:25:52 enseña las copias separadas del proyecto, que verás en la lección 3.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'El redactor del equipo escribe un texto con cifras que no coinciden con las del analista. ¿Qué parte de la oficina falló con más probabilidad?',
            o: [
              ['El modelo del redactor era demasiado pequeño', false, 'El tamaño del modelo no explica cifras distintas a las que tenía delante: lo normal es que no las tuviera.'],
              ['La nota de la jefa: no decía que el redactor debía usar solo las cifras del analista, ni en qué orden', true, 'Es el fallo típico: sin orden ni fuente de las cifras, la mesa rellena con lo que cree. La nota es lo que une al equipo.'],
              ['El revisor tenía demasiadas herramientas', false, 'El revisor actúa después y no escribe cifras. Un exceso de herramientas es otro riesgo, pero no explica esto.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Trabajar a la vez sin pisarse los archivos',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres maneras de trabajar a la vez',
          texto: [
            'Hay tres formas de que varias mesas trabajen a la vez, de menos a más pesada. Primera: varios subagentes dentro de una sola sesión, que comparten la carpeta del proyecto. Segunda: varias sesiones completas de Claude Code, cada una con su copia del proyecto. Tercera: un equipo de sesiones que se coordinan entre sí, que es una función experimental.',
            'Empieza siempre por la primera. Las otras dos solo compensan cuando un fallo concreto te lo pide. En esta lección vemos la primera; en la siguiente, las otras dos.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Forma', 'Qué comparte', 'Cuándo'],
            filas: [
              ['Subagentes en una sesión', 'La carpeta del proyecto', 'Siempre primero'],
              ['Varias sesiones con copias aparte', 'Solo el historial del proyecto', 'Tareas largas y separadas'],
              ['Equipo de agentes (experimental)', 'Se coordinan entre ellas', 'Por confirmar, con cuidado']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El riesgo de la primera: una sola mesa de trabajo común',
          texto: [
            'Los subagentes de una misma sesión trabajan sobre la <em>misma carpeta del proyecto</em>. Es como si todas las mesas tuvieran una sola pizarra: si dos escriben en el mismo sitio a la vez, la última borra lo de la primera, y nadie avisa.',
            'El problema no es que trabajen a la vez. Es que dos escriban el mismo archivo. Lo que cada mesa lee puede compartirse sin riesgo; lo que escribe debe ser solo suyo.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'El fallo: dos mesas escriben el mismo archivo',
          encargo: 'Resumen de plantilla y de bajas, preparados a la vez',
          jefe: { nombre: 'la jefa', hace: 'lanza las dos mesas a la vez, sin decirles dónde guardar' },
          equipo: [['analista-plantilla', 'calcula las cifras de plantilla'], ['analista-bajas', 'calcula las cifras de bajas']],
          carpeta: ['resumen.md'],
          pasos: [
            ['encargo', 'Pides las dos partes a la vez', 'Son independientes, así que se pueden hacer a la vez. Pero la nota no dice dónde escribir cada una.'],
            ['reparte', 'La jefa lanza las dos mesas', 'Las dos reciben la misma instrucción vaga: «guarda el resultado en resumen.md».'],
            ['trabajan', 'Las dos escriben en resumen.md', 'La primera guarda sus cifras. La segunda, al guardar las suyas, sobrescribe el archivo entero.'],
            ['informes', 'Las dos informan «hecho»', 'Cada mesa cree haber cumplido, y es verdad: su trabajo salió bien. Ninguna sabe que la otra lo borró.'],
            ['entrega', 'Solo queda una de las dos partes', 'El resumen tiene las bajas y falta la plantilla. Sin una comprobación, podrías enviarlo así.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Las dos mesas informaron «hecho» y aun así falta la mitad del resumen. ¿Por qué no avisó ninguna?',
            o: [
              ['Porque una de las dos mintió en su informe', false, 'Ninguna mintió: cada una escribió bien su parte. El fallo está en dónde escribieron.'],
              ['Porque el equipo es demasiado grande', false, 'Con dos mesas ya ocurre. No es cuestión de tamaño, sino de que compartan el archivo.'],
              ['Porque cada mesa ve su propio trabajo, no el de la otra: no sabe que sobrescribió algo', true, 'Cada mesa tiene su memoria. Quien escribe sin ver lo que otro escribió, lo pisa sin saberlo. Se arregla antes, con la estructura.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'El arreglo: cada mesa, su carpeta, y la jefa junta',
          encargo: 'El mismo resumen, ahora con una carpeta por mesa',
          jefe: { nombre: 'la jefa', hace: 'asigna una carpeta a cada mesa y junta los resultados al final' },
          equipo: [['analista-plantilla', 'escribe solo en informes/plantilla.md'], ['analista-bajas', 'escribe solo en informes/bajas.md']],
          carpeta: ['informes/plantilla.md', 'informes/bajas.md', 'resumen.md'],
          pasos: [
            ['encargo', 'Pides lo mismo', 'El encargo no cambia. Cambia la nota: ahora dice dónde escribe cada mesa.'],
            ['reparte', 'La nota fija un archivo por mesa', 'Cada mesa recibe «escribe solo en tu archivo y no toques el de la otra». Es la regla de carpetas de 12.6.'],
            ['trabajan', 'Trabajan a la vez, cada una en lo suyo', 'No hay nada que pisar: cada archivo tiene un solo dueño.'],
            ['informes', 'Vuelven dos informes con su archivo', 'Cada informe dice qué archivo escribió, así la jefa sabe dónde mirar.'],
            ['entrega', 'La jefa junta los dos en resumen.md', 'Solo ella escribe el archivo final. El resultado tiene las dos partes y puedes comprobar cada una por separado.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Una compañera diseña su equipo de informes ficticios. Hay dos fallos que harán que las mesas se pisen.',
            lineas: [
              'El extractor escribe solo en datos/ y el analista solo en cifras/.',
              'El redactor y el revisor guardan sus resultados en informe-mensual.md.',
              'Cada informe de mesa dice qué archivo ha escrito.',
              'Dos analistas trabajan a la vez y las dos guardan en cifras/total.md.',
              'La jefa es la única que escribe el archivo final.'
            ],
            fallos: [
              [1, 'Dos mesas distintas comparten un mismo archivo: la segunda pisará a la primera.', 'Cada una a su carpeta: borrador/ para el redactor y revision/ para el revisor.'],
              [3, 'Dos analistas guardando a la vez en el mismo archivo es el fallo de las dos mesas.', 'Un archivo por analista, por ejemplo cifras/plantilla.md y cifras/bajas.md.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Varias sesiones a la vez: worktrees y equipos de agentes',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuando no basta una carpeta propia: una copia entera del proyecto',
          texto: [
            'A veces cada mesa no solo escribe un informe: cambia muchos archivos del proyecto, durante horas. Ahí una carpeta no basta. Lo que necesitas es que cada sesión de Claude tenga su <strong>copia de trabajo</strong> del proyecto, y eso en git se llama <strong>worktree</strong> (<em>worktree</em>).',
            'Un worktree es el mismo proyecto en otra carpeta, en su propia <strong>rama</strong> (<em>branch</em>), una línea de trabajo separada. Cada sesión cambia lo suyo sin tocar lo de la otra. Al terminar, tú decides qué ramas se unen a la principal.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Dos sesiones, dos copias, una sola versión final',
          nodos: [['Proyecto', 'rama principal'], ['Sesión A', 'su copia y su rama'], ['Sesión B', 'su copia y su rama'], ['Tú', 'revisas y unes']],
          pasos: [
            [0, 1, 'Se crea la copia de A', 'La sesión A recibe su carpeta y su rama, a partir del último commit de la rama principal.'],
            [0, 2, 'Se crea la copia de B', 'La sesión B recibe otra carpeta y otra rama. No comparte archivos con A mientras trabaja.'],
            [1, 3, 'A termina y te avisa', 'Sus cambios están en su rama, no en la principal. Todavía no ha tocado nada de lo que funciona.'],
            [2, 3, 'B termina y te avisa', 'Lo mismo: sus cambios esperan en su rama a que tú los revises.'],
            [3, 0, 'Unes una rama y luego la otra', 'De una en una, y comprobando el proyecto tras cada unión. Así sabes qué cambio rompió algo, si pasa.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Dos sesiones largas de Claude Code van a cambiar muchos archivos del mismo proyecto durante horas. ¿Qué evita que se pisen?',
            o: [
              ['Que cada sesión use un modelo distinto', false, 'El modelo no cambia dónde se escribe: las dos seguirían editando los mismos archivos.'],
              ['Que cada sesión tenga su worktree: su carpeta y su rama', true, 'Cada una cambia su copia y a la principal solo llega lo que tú revisas y unes.'],
              ['Que una espere a que la otra termine', false, 'Funcionaría, pero ya no es trabajar a la vez: es lo que querías evitar.']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'Cómo se pide una sesión con su propio worktree',
          intro: 'En Claude Code se arranca con un comando. Datos de la documentación oficial, por confirmar con tu versión.',
          partes: [
            ['claude', 'El programa', 'Abre Claude Code, como siempre.'],
            [' --worktree', 'La opción', 'Pide una copia de trabajo nueva para esta sesión.'],
            [' informe-bajas', 'El nombre', 'Con él se llama la carpeta, dentro de .claude/worktrees/, y la rama, que se llamará worktree-informe-bajas.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Lo que debes saber antes de usarlo',
          texto: [
            'Para crear un worktree, el proyecto necesita <strong>al menos un commit</strong>, un punto guardado en git. Sin él no hay nada de lo que copiar. Y la copia no incluye lo que git no sigue, como un archivo de claves local: se puede pedir aparte, con un archivo <code>.worktreeinclude</code>.',
            'Paraleliza solo tareas que no tocan los mismos archivos y no abras más sesiones de las que puedas revisar. Con dos o tres tienes bastante: cada una te deja un conjunto de cambios que entender antes de unirlo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena cómo juntas el trabajo de dos sesiones que han terminado, cada una en su worktree.',
            pasos: [
              ['Revisas los cambios de la primera rama', 'Como el trabajo de un compañero: qué cambió y si hay evidencia.'],
              ['La unes a la rama principal y compruebas que todo funciona', 'Comprobar entre medias te dice si algo se rompe y por qué.'],
              ['Revisas los cambios de la segunda rama', 'Por separado, no a la vez.'],
              ['La unes y vuelves a comprobar', 'Ahora con las dos juntas: si falla, es la combinación.'],
              ['Eliminas los worktrees que ya no usas', 'Orden: no dejes copias olvidadas.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La tercera forma: equipos de agentes (experimental)',
          texto: [
            'Claude Code incluye una función experimental llamada <strong>equipos de agentes</strong> (<em>agent teams</em>): varias sesiones completas que se coordinan entre sí como compañeras. Por confirmar: comprueba su página antes de usarla, porque una función experimental puede cambiar.',
            'Su coste es la advertencia importante. La página de costes de Anthropic indica que gasta mucho más que una sesión normal: en torno a siete veces más tokens cuando los compañeros trabajan en modo plan (cifra por confirmar). Es la opción para cuando ya dominas las otras dos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué forma de trabajo en paralelo eliges?',
            cajas: ['Subagentes en una sesión', 'Worktrees, una sesión por copia'],
            items: [
              ['Tres mesas que escriben un informe cada una en su carpeta, en minutos', 0, 'Tareas cortas con archivos propios: basta una sesión.'],
              ['Dos tareas de horas que cambian muchos archivos del proyecto', 1, 'Mucho cambio durante mucho tiempo: cada una necesita su copia y su rama.'],
              ['Revisar cuatro exportaciones ficticias con el mismo formato de informe', 0, 'Mucho trabajo de lectura y un informe corto: subagentes.'],
              ['Probar dos soluciones a la vez para quedarte con la mejor', 1, 'Dos intentos independientes, cada uno en su rama, y comparas al final.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuándo no compensa, y los dos prompts del equipo',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Lo que cuesta un equipo',
          texto: [
            'Un equipo tiene tres costes que una sola mesa no tiene. Coordinar: alguien escribe el orden y cada nota. Tokens: cada mesa lee lo suyo y todas suman. Revisar: cada informe de cada mesa debe leerlo una persona.',
            'Por eso la regla de 12.3 sigue valiendo: empieza con una mesa. Añade otra solo cuando un fallo concreto lo pida, por ejemplo, que el mismo agente escribe y revisa sus cifras y se da la razón. Un equipo de cuatro mesas «por si acaso» es el error más caro.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Coordinación', 'Más notas, más orden que escribir, más cosas que pueden fallar.'],
              ['Tokens', 'Cada mesa lee su parte; el gasto es la suma de todas.'],
              ['Revisión', 'Más informes que leer antes de entregar nada.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu informe mensual de absentismo ficticio es una tabla de seis cifras y un párrafo, y lo haces en veinte minutos con un solo agente.',
            datos: [
              ['Tarea', 'Informe de seis cifras y un párrafo'],
              ['Tiempo', 'Veinte minutos con un solo agente'],
              ['Fallo previo', 'Ninguno: las cifras cuadran siempre'],
              ['Riesgo', 'Bajo: lo revisas tú después']
            ],
            o: [
              ['Un equipo de cuatro mesas, para que sea más profesional', false, 'Sin ningún fallo que lo pida, solo añades coordinación, tokens y revisión.'],
              ['Un equipo de dos sesiones con worktrees, para ahorrar tiempo', false, 'Veinte minutos no justifican copias del proyecto ni uniones de ramas.'],
              ['Un solo agente y tu revisión; una segunda mesa solo si un día falla', true, 'Es la regla de empezar por lo simple: añade una mesa cuando un fallo lo pida.']
            ],
            experto: 'Antes de montar un equipo pregunto qué fallo concreto arregla cada mesa nueva. Si no hay fallo, no hay mesa: es solo coste de coordinación y de revisión.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat tú haces todo el recorrido: escribes cada nota y lees cada respuesta. Con un equipo, la jefa reparte y tú lees los informes: ganas tiempo en trabajos largos con partes independientes y un formato fijo, y ves menos de lo que ocurre dentro.',
            'Compensa si el trabajo se repite cada mes y su resultado se puede comprobar. Cuesta tokens de cada mesa, supervisión de cada informe y mantenimiento de las fichas. Para un trabajo puntual, un solo agente o el chat basta, y Anthropic aconseja empezar siempre por lo más simple.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'La nota de la jefa al equipo del informe mensual',
          donde: 'agente',
          situacion: 'Tienes cuatro subagentes creados, como en 12.7: extractor, analista, redactor y revisor. Con la exportación ficticia de plantilla y bajas del mes, quieres que la jefa reparta el trabajo en orden, cada mesa en su carpeta, y que el informe te llegue solo a ti.',
          piezas: [
            [
              'Prepara el informe mensual de plantilla y bajas con datos ficticios, usando los subagentes extractor, analista, redactor y revisor, en este orden.',
              'Nombra las mesas y el orden: la jefa no tiene que adivinar quién va primero.',
              'Claude decide por su cuenta qué mesas usa, y puede lanzar al redactor antes de que existan las cifras.'
            ],
            [
              'Extractor: lee exportacion.csv y escribe solo datos/datos-limpios.csv. Devuélveme filas leídas, filas descartadas y el motivo.',
              'Cada mesa tiene su entrada, su archivo de salida y su informe.',
              'Dos mesas escriben el mismo archivo y una pisa a la otra.'
            ],
            [
              'Analista: con datos-limpios.csv calcula plantilla, bajas y rotación del mes; escribe solo cifras/cifras.md. Devuélveme una tabla con cada cifra y su cálculo.',
              'El informe de cada cifra trae su cálculo y puede comprobarse.',
              'Un informe con números sin cuenta que nadie puede verificar.'
            ],
            [
              'Redactor: usa solo las cifras de cifras/cifras.md; escribe solo borrador/informe.md. Devuélveme las cifras que has usado.',
              'Usar solo esas cifras evita que invente números nuevos.',
              'Un texto bonito con cifras que no son las del analista.'
            ],
            [
              'Revisor: solo lectura. Recalcula cada cifra del borrador; escribe solo revision/revision.md. Devuélveme una tabla con cifra, valor, recálculo y estado, y una lista «No comprobado».',
              'Quien revisa no escribe el informe y devuelve una tabla que se puede leer deprisa.',
              'Un «parece correcto» sin ninguna cuenta detrás.'
            ],
            [
              'Un paso cada vez: no lances la siguiente mesa hasta tener el informe de la anterior. Si una mesa falla, dime cuál y por qué antes de seguir. El informe me llega solo a mí.',
              'Fija el orden, la parada ante un fallo y quién recibe el resultado.',
              'Si algo falla, el equipo sigue y entrega un informe sin que lo sepas.'
            ]
          ],
          descartado: [
            ['«Hazme el informe con un equipo de agentes», sin mesas, orden ni carpetas', 'Dejas al azar quién hace qué y dónde escribe: es el fallo de las dos mesas con el mismo archivo.'],
            ['Pedir ocho mesas, una por cifra', 'Cada mesa extra suma tokens y un informe más que revisar; aquí cuatro bastan.']
          ],
          verifica: [
            'Cada mesa ha escrito solo en su carpeta y no hay un archivo compartido.',
            'Las cifras del borrador coinciden con las de cifras.md y con la exportación.',
            'La revisión trae su lista «No comprobado» y la has leído antes de enviar nada.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta nota de la jefa para que el equipo no se pise y el orden quede claro.',
            original: 'Haced entre todos el resumen de absentismo del mes y guardadlo.',
            modelo: 'Prepara el resumen de absentismo del mes con datos ficticios, usando los subagentes analista y revisor, en este orden. Analista: lee absentismo.csv, escribe solo cifras/absentismo.md y devuélveme una tabla con cada cifra y su cálculo. Revisor: solo lectura; recalcula cada cifra, escribe solo revision/absentismo.md y devuélveme cifra, valor, recálculo y estado, más una lista «No comprobado». Un paso cada vez; si una mesa falla, dímelo antes de seguir.',
            mira: [
              'Nombra las mesas y el orden.',
              'Una carpeta o un archivo de salida para cada mesa.',
              'El formato exacto del informe de cada una.',
              'Qué hacer si una mesa falla.'
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'La ficha de una mesa del equipo: el revisor',
          donde: 'sistema',
          situacion: 'Vas a crear el archivo del revisor en .claude/agents/revisor-informe.md. Debe ser de solo lectura, fijo en su formato y escribir su informe en su propia carpeta. Datos y nombres ficticios.',
          piezas: [
            [
              '---\nname: revisor-informe\ndescription: Revisa las cifras de un borrador de informe mensual de RR. HH. Úsalo siempre antes de entregar un informe; no lo uses para escribir ni para calcular desde cero.\ntools: Read, Grep, Glob\nmodel: haiku\n---',
              'La cabecera dice cuándo usarlo y cuándo no, y limita las herramientas a leer y buscar.',
              'Una ficha vaga («ayuda con informes») que Claude casi nunca lanza, con todas las herramientas por defecto.'
            ],
            [
              'Eres el revisor de un equipo que prepara el informe mensual de RR. HH. con datos ficticios. Solo lees: no modifiques ningún archivo.',
              'Fija su papel y su límite, que además refuerza la herramienta que le falta.',
              'Una mesa que «ayuda» corrigiendo y acaba reescribiendo el borrador sin avisar.'
            ],
            [
              'Para cada cifra del borrador, búscala en la exportación o en cifras/cifras.md y recalcúlala.',
              'Dice qué comprobar y contra qué: la evidencia, no la impresión.',
              'Un «parece correcto» que no se puede verificar.'
            ],
            [
              'Devuelve una tabla con las columnas cifra, valor del borrador, valor recalculado y estado (coincide o no coincide). Después, una lista «No comprobado» con lo que no hayas podido verificar. Si todo coincide, dilo; no inventes fallos.',
              'El formato fijo permite a la jefa juntar los informes; «No comprobado» separa lo seguro de lo dudoso.',
              'Un informe libre, distinto cada vez, que no se puede comparar.'
            ],
            [
              'Guarda tu resultado solo en revision/revision.md. No escribas en ninguna otra carpeta.',
              'Un archivo, un dueño: así no pisa a las demás mesas.',
              'El revisor y el redactor guardando en el mismo archivo.'
            ]
          ],
          descartado: [
            ['Dar al revisor todas las herramientas «por si acaso»', 'Con escribir y editar puede cambiar lo que debería solo comprobar. Menos herramientas, menos riesgo.'],
            ['Un revisor que además reescribe el borrador', 'Quien escribe y revisa lo suyo tiende a darlo por bueno: el revisor debe informar, no corregir.']
          ],
          verifica: [
            'Le pides revisar un borrador con una cifra cambiada a propósito: la tabla marca «no coincide».',
            'El archivo del borrador no ha cambiado y solo existe revision/revision.md como salida.',
            'Una fila de la tabla coincide con la exportación original.'
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: un orquestador que reparte y una persona que responde',
          texto: [
            'Anthropic describe como patrón de agentes el <strong>orquestador con trabajadores</strong> (<em>orchestrator-workers</em>): un modelo central divide la tarea y la reparte a otros. Lo recomienda para tareas cuyas partes no se pueden prever de antemano, y avisa de que se empiece por la solución más simple.',
            'En un equipo de verdad, quien reparte el trabajo no firma por todos: revisa lo que le llega y responde del resultado. Con un equipo de mesas pasa igual: cuanto más reparte la jefa, más importa tu revisión final.'
          ],
          fuente: { nombre: 'Anthropic · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Empezar por una mesa y añadir otra solo cuando un fallo lo pida.',
            'Dar a la jefa el orden y a cada mesa su informe y su carpeta.',
            'Revisar siempre antes de entregar: delegar el trabajo no es delegar la responsabilidad.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Un compañero describe su plan para montar un equipo con el informe mensual ficticio. Hay tres fallos.',
            lineas: [
              'Empiezo con un solo subagente revisor y añado el analista cuando vea un fallo concreto.',
              'Creo cinco mesas desde el primer día, por si acaso hacen falta.',
              'Cada mesa escribe solo en su carpeta y dice qué archivo escribió.',
              'El revisor puede editar el borrador, así lo corrige directamente.',
              'Envío el informe a dirección en cuanto la jefa dice que está listo.',
              'Compruebo una cifra de cada tabla contra la exportación antes de entregar.'
            ],
            fallos: [
              [1, 'Cinco mesas sin un fallo que las pida solo suman coordinación, tokens y revisión.', 'Empezar con una o dos mesas y añadir otra cuando falle algo concreto.'],
              [3, 'Quien revisa y corrige su propio trabajo tiende a darlo por bueno, y además puede cambiar lo que debía comprobar.', 'Revisor de solo lectura que informa; corrige otra mesa o tú.'],
              [4, 'Un informe es lo que el equipo cree haber hecho; sin revisión, un error llega a dirección.', 'Una persona comprueba las cifras contra la exportación antes de enviar.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué dos cosas debe fijar la nota de la jefa a su equipo, además de quién hace qué?',
      o: [
        ['El orden de las mesas y el informe que debe volver de cada una', true, 'Sin orden, una mesa puede trabajar sin sus datos; sin informe fijo, la jefa no puede juntar nada.'],
        ['El modelo y la temperatura de cada mesa', false, 'Eso va en la ficha de cada mesa; no es lo que une al equipo.'],
        ['Cuántos días tardará cada mesa', false, 'No es lo que decide que el equipo funcione: lo decide el orden y el informe.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué mesa del informe mensual hace cada tarea?',
      cajas: ['extractor', 'redactor', 'revisor'],
      items: [
        ['Dejar la exportación sin duplicados ni fechas imposibles', 0, 'Es limpiar los datos de partida: el extractor.'],
        ['Escribir el texto del informe usando solo las cifras recibidas', 1, 'Es producir el texto: el redactor.'],
        ['Recalcular cada cifra del borrador, sin modificar nada', 2, 'Comprobar sin escribir es del revisor, de solo lectura.'],
        ['Descartar las filas con una fecha de baja anterior al alta', 0, 'Es limpieza de datos: el extractor.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Nota a dos mesas que trabajan a la vez en un resumen ficticio. Una línea hará que una pise a la otra. ¿Cuál?',
      lineas: [
        'Analista de plantilla: guarda solo en informes/plantilla.md.',
        'Analista de bajas: guarda el resultado en resumen.md.',
        'Analista de plantilla: guarda también tu resultado en resumen.md.',
        'Cada uno me devuelve una tabla con su cálculo.'
      ],
      fallo: 2,
      porque: 'Tanto la línea 2 como la 3 guardan en resumen.md: cuando las dos escriben el mismo archivo, la segunda borra lo de la primera.',
      arreglo: 'Un archivo por mesa y que solo la jefa escriba resumen.md.'
    },
    {
      tipo: 'elegir',
      p: 'Dos mesas informan «hecho» y falta la mitad del resumen. ¿Qué es lo más probable?',
      o: [
        ['Que una escribió sobre el archivo de la otra', true, 'Cada mesa ve solo lo suyo: si comparten archivo, la segunda sobrescribe sin saberlo.'],
        ['Que la jefa olvidó lanzar una mesa', false, 'Las dos informaron «hecho»: las dos trabajaron.'],
        ['Que el modelo se equivocó en las cifras', false, 'Faltan cifras enteras, no cifras erróneas: es un fallo de dónde se escribe.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Dos tareas de horas, una que rehace la limpieza de una exportación ficticia y otra que añade un informe nuevo, cambian muchos archivos distintos del mismo proyecto.',
      datos: [
        ['Duración', 'Horas por tarea'],
        ['Archivos', 'Distintos entre las dos tareas'],
        ['Git', 'El proyecto tiene varios commits'],
        ['Revisión', 'Una persona revisa cada rama']
      ],
      o: [
        ['Dos subagentes en la misma sesión, los dos escribiendo en la carpeta del proyecto', false, 'Tareas largas con muchos cambios en una sola carpeta: se mezclan y no sabrás qué hizo cada una.'],
        ['Dos sesiones, cada una en su worktree, y revisar y unir una a una', true, 'Cada sesión cambia su copia y su rama; tú unes de una en una con comprobaciones entre medias.'],
        ['Un equipo de agentes experimental, por ser lo más nuevo', false, 'Es una función experimental y más cara; solo compensa cuando ya dominas las otras formas.']
      ],
      experto: 'Para tareas largas y separadas, una copia de trabajo por sesión. Subagentes en una sola sesión, para tareas cortas con archivos propios. Y lo experimental, solo cuando lo simple ya no basta.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena cómo montas tu equipo, de menos a más.',
      pasos: [
        ['Empiezas con una sola mesa, la que más fallos evita', 'Es lo más simple y se puede comprobar.'],
        ['Anotas un fallo concreto que esa mesa no resuelve', 'Sin un fallo concreto, no hay motivo para otra mesa.'],
        ['Añades la mesa que arregla ese fallo, con su ficha y su carpeta', 'Cada mesa nueva tiene una razón y un archivo propio.'],
        ['Escribes el orden y el informe de cada mesa en la nota de la jefa', 'Con varias mesas, la nota es lo que las une.'],
        ['Revisas los informes antes de entregar', 'La responsabilidad sigue siendo tuya.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Qué hace un archivo .worktreeinclude?',
      o: [
        ['Une las ramas de todos los worktrees', false, 'Unir ramas lo haces tú, tras revisar cada una.'],
        ['Borra los worktrees que ya no se usan', false, 'Limpiarlos es un paso aparte, que haces tú al terminar.'],
        ['Indica qué archivos que git no sigue, como unas claves locales, se copian al worktree', true, 'La copia de un worktree solo trae lo que git sigue; este archivo pide lo demás (dato por confirmar en la documentación).']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Subagentes en una sesión o worktrees?',
      cajas: ['Subagentes en una sesión', 'Worktrees'],
      items: [
        ['Tres informes cortos, cada uno en su carpeta, en unos minutos', 0, 'Tareas cortas con archivos propios.'],
        ['Dos cambios grandes del proyecto durante horas', 1, 'Mucho cambio durante mucho tiempo: una copia por sesión.'],
        ['Probar dos soluciones distintas a la vez y quedarte con la mejor', 1, 'Dos intentos aparte, comparados al final.'],
        ['Revisar cuatro exportaciones ficticias con el mismo formato', 0, 'Mucha lectura y un informe corto por mesa.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuál es el aviso más importante sobre los equipos de agentes?',
      o: [
        ['Que son una función experimental y gastan bastante más que una sesión normal (por confirmar en la página de costes)', true, 'Por eso se dejan para cuando lo simple ya no basta, y se comprueba su página antes de usarla.'],
        ['Que solo funcionan con datos reales', false, 'No depende de los datos; en la academia, todo con datos ficticios.'],
        ['Que obligan a usar siempre worktrees', false, 'No hay esa obligación: son formas distintas de trabajar en paralelo.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Diseño de un equipo para el informe mensual ficticio. Hay dos fallos.',
      lineas: [
        'El extractor solo escribe en datos/ y el analista solo en cifras/.',
        'El revisor y el redactor guardan sus resultados en informe.md.',
        'La nota de la jefa dice el orden y el informe de cada mesa.',
        'Cada mesa recibe todas las herramientas, para que no se quede corta.'
      ],
      fallos: [
        [1, 'Dos mesas distintas escriben el mismo archivo: una pisará a la otra.', 'El redactor en borrador/ y el revisor en revision/.'],
        [3, 'Más herramientas de las necesarias permiten cambios que nadie pidió.', 'Herramientas mínimas: el revisor solo lee, el extractor solo escribe en datos/.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta nota de la jefa a su equipo de dos mesas.',
      original: 'Haced el informe de rotación y mandádmelo.',
      modelo: 'Prepara el informe de rotación del mes con datos ficticios, con los subagentes analista y revisor, en este orden. Analista: lee datos/bajas.csv, escribe solo cifras/rotacion.md y devuelve una tabla con cada cifra y su cálculo. Revisor: solo lectura, recalcula cada cifra, escribe solo revision/rotacion.md y devuelve cifra, valor, recálculo y estado, más una lista «No comprobado». Un paso cada vez; si una mesa falla, avísame antes de seguir.',
      mira: [
        'Nombra las mesas y el orden.',
        'Un archivo de salida por mesa.',
        'El formato del informe de cada una.',
        'Qué hacer si una mesa falla.'
      ]
    }
  ],
  hazlo: {
    titulo: 'Diseña la oficina del informe mensual de tu equipo',
    minutos: 35,
    enunciado: 'Elige un informe mensual de RR. HH. con datos ficticios y diseña su equipo de tres mesas como máximo. Para cada mesa, escribe su ficha (cabecera con descripción, herramientas mínimas y formato de informe) y su carpeta de salida. Después, redacta la nota de la jefa con el orden. Si tienes Claude Code, ejecútalo con datos ficticios, comprueba que ninguna mesa escribe fuera de su carpeta y anota en tres líneas qué mesa quitarías y por qué.',
    prompt: 'Diseña la oficina de agentes para este informe mensual de RR. HH. con datos ficticios: [describe el informe en dos líneas].\n\nEquipo de [2 o 3] mesas como máximo. Para cada mesa dame:\n1. Su ficha completa: name, description (cuándo usarla y cuándo no), tools mínimas y el cuerpo con sus instrucciones.\n2. El archivo o carpeta donde escribe solo ella.\n3. El informe que devuelve, con su formato exacto y una lista «No comprobado».\n\nDespués escribe la nota de la jefa: quién hace qué, en qué orden, qué debe volver de cada mesa y qué hacer si una falla.\n\nAl final, dime qué mesa quitarías si hubiera que empezar con una sola y por qué.',
    donde: 'agente',
    debeSalir: [
      'Un equipo de dos o tres mesas, cada una con su ficha y herramientas mínimas.',
      'Una carpeta o archivo de salida distinto para cada mesa.',
      'La nota de la jefa con orden, informes y qué hacer si una mesa falla.',
      'Tres líneas con la mesa que quitarías y por qué.'
    ],
    rubrica: [
      ['Reparto del trabajo', 'Todas las mesas hacen casi lo mismo.', 'Cada mesa hace una cosa distinta y clara.', 'Y justifica cada mesa con un fallo concreto que evita.'],
      ['Archivos sin pisarse', 'Dos mesas escriben el mismo archivo.', 'Cada mesa tiene su carpeta.', 'Y solo la jefa escribe el archivo final.'],
      ['Nota de la jefa', 'Dice «haced el informe».', 'Dice mesas, orden e informe.', 'Y dice qué hacer si una mesa falla y quién recibe el resultado.'],
      ['Coste y verificación', 'No habla de coste ni de revisión.', 'Revisa las cifras antes de entregar.', 'Y propone empezar con una mesa y añadir otra solo si falla algo.']
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Code: Worktrees + Subagentes para programar 10x más rápido y en paralelo (Nicolas Neira, en castellano)',
      youtube: 'tqXkPbGvnNg',
      desde: 93,
      oficial: false,
      busca: 'Desde 1:33, en 18 minutos: qué son los worktrees y en qué se diferencian de los subagentes (hacia 4:18) y cómo evitar conflictos (17:11). Es el mejor para entender el paralelismo; el de MoureDev, para ver la oficina completa montada.'
    },
    {
      titulo: 'How to Build Claude Agent Teams Better Than 99% of People (Nate Herk, en inglés)',
      youtube: 'vDVSGVpB2vc',
      oficial: false,
      busca: 'Tutorial práctico en pantalla real de los equipos de agentes con una vista dividida en tmux; hacia 4:32 enseña cómo darles instrucciones. Es la alternativa en inglés para ver la función experimental funcionando; no lo uses como fuente de datos, solo para ver el flujo.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'La ficha de un subagente, sus herramientas y cómo trabaja con su propio contexto.'
    },
    {
      titulo: 'Claude Code · Common workflows (worktrees)',
      url: 'https://code.claude.com/docs/en/common-workflows',
      oficial: true,
      minutos: 10,
      busca: 'Cómo se crea un worktree con claude --worktree, dónde queda y qué hace falta antes (un commit).'
    },
    {
      titulo: 'Claude Code · Agent teams',
      url: 'https://code.claude.com/docs/en/agent-teams',
      oficial: true,
      minutos: 10,
      busca: 'Qué es un equipo de agentes, que sigue siendo experimental y sus límites. Por confirmar antes de usarlo.'
    },
    {
      titulo: 'Claude Code · Manage costs effectively',
      url: 'https://code.claude.com/docs/en/costs',
      oficial: true,
      minutos: 10,
      busca: 'Cuánto más gastan los equipos de agentes que una sesión normal y cómo controlarlo.'
    }
  ],
  glosario: [
    ['Equipo (team)', 'Una jefa (el agente principal) y de dos a cuatro mesas especializadas, cada una con su ficha y su informe.'],
    ['Nota de la jefa', 'El encargo que dice quién hace qué, en qué orden y qué debe volver de cada mesa.'],
    ['Herramientas mínimas (least privilege)', 'Dar a cada mesa solo lo que necesita: un revisor solo lee.'],
    ['Formato de informe', 'La tabla o lista que una mesa devuelve siempre igual, para poder juntar y comprobar los informes.'],
    ['Worktree', 'Copia de trabajo del proyecto, en otra carpeta y su propia rama, para que una sesión no pise a otra.'],
    ['Rama (branch)', 'Línea de trabajo separada dentro de un proyecto git, que no afecta a la principal hasta que se une.'],
    ['Equipos de agentes (agent teams)', 'Función experimental de Claude Code en la que varias sesiones se coordinan como compañeras (por confirmar).']
  ],
  repaso: [
    ['¿Qué lleva un equipo de agentes?', 'Una jefa y de dos a cuatro mesas especializadas, cada una con su ficha, herramientas mínimas, carpeta propia y formato de informe.'],
    ['¿Qué debe decir la nota de la jefa?', 'Quién hace qué, en qué orden y qué debe volver de cada mesa, y qué hacer si una falla.'],
    ['¿Qué falla si dos mesas escriben el mismo archivo?', 'La segunda sobrescribe a la primera sin avisar. Se arregla con una carpeta o archivo por mesa y que solo la jefa escriba el final.'],
    ['¿Cuándo hace falta un worktree?', 'Cuando varias sesiones largas cambian muchos archivos del proyecto: cada una necesita su copia y su rama.'],
    ['¿Cuándo no compensa un equipo?', 'Con trabajos cortos o sin un fallo concreto que lo pida: empieza con una mesa y añade otra cuando algo falle.']
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Claude Code · Common workflows (worktrees)', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · Agent teams (experimental, por confirmar)', 'https://code.claude.com/docs/en/agent-teams'],
    ['Claude Code · Manage costs effectively (por confirmar)', 'https://code.claude.com/docs/en/costs'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents']
  ]
};
