// VERIFICADO 2026-12-11 (web): subagentes integrados Explore (solo lectura), Plan y general-purpose; delegación automática por description o petición explícita; los propios empiezan en segundo plano, /tasks para verlos y pararlos, Ctrl+B pasa a segundo plano; reanudación con su historial; conversación principal para ida y vuelta, subagente para salidas largas, skills para prompts reutilizables (sub-agents, interactive-mode).
// Tema 12.8 (módulo 06, id 06-15) · Cuándo se crea un subagente y cómo verlo trabajar — FORMATO 10, tema NUEVO (2026-12-11).
// Cuatro lecciones: quién decide lanzar un subagente, cómo reconocerlo y verlo trabajar, varios a la vez + el caso real de esta academia, y cuándo NO crearlo.
// Supone lo explicado en 12.1-12.7 (agente, subagente, orquestador, description, tools, model, tokens y las formas de trabajo de 12.3). Analogía: la mini oficina de 12.3.
// Datos de los ejemplos: todos ficticios. Caso real: el del propio repositorio (sesión principal que lanzó 4 subagentes redactores para el Bloque 4; dos fallaron
// —límite de uso y bloqueo— y se reanudaron con un mensaje; sus informes se verificaron contra la documentación oficial antes de publicar). Es un hecho del proyecto, sin fuente web.
// Hábito candidato (lección l3): «pide el informe que necesitas, con formato» (id sugerido 'informe' en campus/js/datos/habitos.js; NO añadido aquí).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/sub-agents
//   1. Claude decide delegar leyendo la description de cada subagente (delegación automática) y también se puede pedir de forma explícita («usa el subagente X»).
//   2. Existen subagentes integrados (nombres que se citan en el tema: Explore, Plan y general-purpose) y su función aproximada (buscar y leer, preparar un plan, tareas de varios pasos).
//   3. Un subagente trabaja con su propio contexto y a la conversación principal solo vuelve su resultado final.
//   4. Se puede reanudar un subagente con un mensaje y pedir varios a la vez; cómo se ven y cómo se detienen en la interfaz (el tema lo dice sin gesto concreto de teclado).
//   5. Orientación de cuándo usar un subagente frente al hilo principal o una skill (el tema la resume como criterio general; sin cifras).
// B) https://code.claude.com/docs/en/interactive-mode
//   6. Primer plano y segundo plano: una tarea puede seguir en segundo plano mientras haces otra cosa y se avisa al terminar; cómo se ve y cómo se interrumpe.
// C) Anthropic aconseja no complicar: empezar por lo más simple (building-effective-agents, ya verificado en 12.3).
// Vídeos (IDs verificados por el encargo): 0hsbPBLgMKQ (MoureDev, es, desde 677) en la lección l2; e18sdZLwP7o (Nate Herk, en, desde 339) en «Para profundizar».
window.LECCIONES_V5['06-15'] = {
  id: '06-15',
  modulo: '06',
  orden: 8,
  formato: 10,
  etiqueta: '12.8',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Cuándo se crea un subagente y cómo verlo trabajar',
  subtitulo: 'Quién decide lanzarlo, cómo reconocerlo en tu pantalla y en los vídeos, qué recibe de vuelta el agente principal y cuándo es mejor no crearlo',
  minutos: 50,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Distinguir si un subagente lo lanzó Claude por su cuenta o lo pediste tú, y por qué.',
      'Reconocer en tu pantalla, o en un vídeo, que un subagente está trabajando y leer su informe final.',
      'Pedir un subagente de forma explícita y decir qué informe quieres recibir.',
      'Decidir cuándo no crear un subagente porque basta el hilo principal o unas instrucciones guardadas.'
    ],
    porque: 'Quien ve un vídeo de agentes sin entender qué ocurre solo copia pasos. Quien sabe quién lanza cada subagente, qué recibe de vuelta el principal y cuándo sobra puede supervisar el trabajo, controlar el coste y explicar a un cliente por qué su solución lleva dos ayudantes y no seis.',
    requisitos: [
      'Haber visto 12.7 (crear tu primer subagente: archivo, name, description, tools y model).',
      'Conocer la mini oficina de 12.3: la jefa, las mesas, la nota y el informe.'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics una regla de lanzamiento: qué tareas se delegan en un subagente, cuáles se quedan en el hilo principal y qué informe vuelve de cada una.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Quién decide lanzar un subagente',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Dos formas de que un subagente se ponga a trabajar',
          texto: [
            'En la oficina, una mesa trabaja porque alguien le pasa una nota. Hay dos maneras. La primera: tú pides algo y la jefa decide por su cuenta que una mesa lo haga mejor. La segunda: tú nombras la mesa en tu petición y la jefa obedece.',
            'En ninguna de las dos el subagente se despierta solo. Siempre lo lanza el agente principal, y lo hace porque tú se lo pediste con palabras o porque la petición encaja con lo que dice la ficha de esa mesa.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Lo decide Claude', 'Lees tu petición, compara con la ficha de cada mesa y elige.'],
              ['Lo pides tú', 'Escribes «usa el subagente revisor» y la jefa lo lanza.'],
              ['Nadie lo lanza solo', 'Un subagente sin petición no hace nada.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La ficha decide: la delegación automática',
          texto: [
            'Cuando Claude elige la mesa por su cuenta, se llama <strong>delegación automática</strong> (<em>automatic delegation</em>). Compara lo que le pides con la <em>description</em>, la frase de la ficha de cada subagente que viste en 12.7. Si encaja, delega.',
            'Por eso una ficha vaga como «ayuda con cosas» casi nunca se usa, y una concreta como «revisa que cada cifra de un informe aparezca en su tabla; úsalo antes de entregar» se lanza justo cuando toca.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Creaste un subagente revisor y Claude nunca lo usa por su cuenta. ¿Qué es lo primero que revisas?',
            o: [
              ['La description: si no dice con claridad cuándo usarlo, Claude no sabe que encaja', true, 'La delegación automática compara tu petición con la description. Una ficha concreta, con el «cuándo», es lo que lo activa.'],
              ['El modelo asignado: seguro que es demasiado pequeño', false, 'El modelo no decide si se delega. La decisión sale de lo que dice la ficha, no de lo potente que sea la mesa.'],
              ['El número de herramientas permitidas: necesita todas', false, 'Las herramientas limitan lo que puede hacer la mesa una vez lanzada; no cambian si Claude la elige o no.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los que ya vienen en la oficina y los tuyos',
          texto: [
            'Claude Code trae algunas mesas ya montadas, los <strong>subagentes integrados</strong> (<em>built-in subagents</em>). Los que verás citados en vídeos son Explore, para buscar y leer archivos; Plan, para investigar y preparar un plan; y general-purpose, para tareas de varios pasos.',
            'No los escribiste tú ni están en tu carpeta <code>.claude/agents/</code>. Los tuyos, los de 12.7, añaden mesas con tu criterio y tu formato de informe. Cuando veas un subagente con otro nombre en un vídeo, mira si es uno integrado o uno que el autor creó.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Tipo', 'Quién lo escribió', 'Para qué sirve mejor'],
            filas: [
              ['Explore', 'Viene con Claude Code', 'Buscar y leer sin cambiar nada'],
              ['Plan', 'Viene con Claude Code', 'Investigar y preparar un plan'],
              ['general-purpose', 'Viene con Claude Code', 'Tareas de varios pasos sin ficha propia'],
              ['Los tuyos', 'Tú, en .claude/agents/', 'Tu criterio y tu formato de informe']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Quién lanza el subagente en cada caso?',
            cajas: ['Claude por su cuenta', 'Tú, de forma explícita'],
            items: [
              ['Le pides «revisa este informe» y aparece tu subagente revisor sin nombrarlo', 0, 'La petición encaja con su description: delegación automática.'],
              ['Escribes «usa el subagente revisor sobre este informe»', 1, 'Lo nombras tú: no depende de que la ficha encaje.'],
              ['Le pides entender una carpeta grande y aparece una mesa de búsqueda y lectura', 0, 'Claude decide que una mesa aparte lee mejor sin llenar su memoria.'],
              ['Quieres asegurarte de que se use sí o sí tu subagente de formato', 1, 'Cuando no puedes dejarlo al azar, lo nombras tú.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cómo reconocerlo trabajando y qué vuelve de él',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Qué verás cuando un subagente trabaja',
          texto: [
            'En Claude Code, un subagente aparece como una tarea aparte dentro de la conversación: ves su nombre, ves que está en marcha y, al terminar, ves su resultado. No lees todo lo que hizo por dentro, igual que la jefa no lee el cuaderno de cada mesa.',
            'Es lo que verás en los vídeos cuando el autor dice «mira, ha lanzado un agente»: una línea con el nombre de la mesa, una señal de progreso y, al final, un resumen que pasa a la conversación principal.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Su nombre', 'Quién ha sido lanzado: uno integrado o uno tuyo.'],
              ['Su progreso', 'Que sigue trabajando, o que ya ha terminado.'],
              ['Su informe final', 'Lo único que vuelve a la conversación principal.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Del encargo al informe, paso a paso',
          nodos: [['Tú', 'haces el encargo'], ['Agente principal', 'la jefa'], ['Subagente', 'una mesa']],
          pasos: [
            [0, 1, 'Pides algo', 'Tu petición llega al agente principal, que decide si la hace él o la reparte.'],
            [1, 2, 'Lanza la mesa', 'Le pasa una nota con el objetivo, el material y el formato. La mesa no ha oído tu conversación.'],
            [2, 2, 'Trabaja aparte', 'Lee, busca y prueba en su propia memoria. Todo ese ruido se queda en su mesa.'],
            [2, 1, 'Devuelve su informe', 'Solo el informe final llega a la jefa: no los archivos que leyó ni los intentos fallidos.'],
            [1, 0, 'Te lo cuenta', 'La jefa usa ese informe para contestarte. Lo que no esté en el informe, ella no lo sabe.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un subagente ha leído 40 archivos. ¿Qué recibe el agente principal?',
            o: [
              ['Los 40 archivos, para poder comprobarlos', false, 'Eso llenaría su memoria. Ahorrarse esa lectura es justo el motivo de usar un subagente.'],
              ['Un resumen de lo que hizo la mesa, paso a paso, sin más', false, 'Un paso a paso es más ruido. La jefa necesita el resultado, no el diario de la mesa.'],
              ['Solo su informe final: lo que la mesa decida contar', true, 'Es lo único que vuelve. Por eso importa pedirle un informe claro y con el formato justo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Delante o detrás: primer y segundo plano',
          texto: [
            'Una mesa puede trabajar en <strong>primer plano</strong> (<em>foreground</em>): la jefa espera su informe antes de seguir. O en <strong>segundo plano</strong> (<em>background</em>): sigue trabajando mientras tú haces otra cosa y se te avisa cuando termina. Los subagentes propios que lanza Claude ya empiezan en segundo plano; con <code>/tasks</code> los ves y puedes pararlos.',
            'Con la primera ves el resultado enseguida y puedes contestar a una pregunta que te haga. Con la segunda no te bloqueas, pero tendrás que mirar el resultado cuando llegue el aviso.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Por qué importa el formato del informe',
          texto: [
            'Como el informe es lo único que vuelve, su formato decide lo que la jefa puede hacer después. Un informe de cuatro frases sin cifras no sirve para comprobar nada. Uno con una tabla, las fuentes y una lista «no comprobado» sí.',
            'Por eso, además de pedir la tarea, pide siempre cómo quieres el informe: qué debe contener, en qué orden y qué debe decir cuando no sepa algo.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta es una nota a un subagente que revisa una exportación ficticia de bajas. Una línea hará que su informe sea poco útil. ¿Cuál?',
            lineas: [
              'Objetivo: listar fechas imposibles y duplicados en bajas-ejemplo.csv.',
              'Material: solo ese archivo; no abras ninguno más.',
              'Límites: no modifiques ningún dato.',
              'Informe: cuéntame lo que hayas visto.'
            ],
            fallo: 3,
            porque: 'Un informe libre puede salir largo, sin filas concretas ni nada que comprobar. Y es lo único que verá la jefa.',
            arreglo: 'Pedir una tabla con hallazgo, fila y gravedad, y una lista aparte «No comprobado».'
          }
        },
        {
          tipo: 'video',
          youtube: '0hsbPBLgMKQ',
          desde: 677,
          titulo: 'Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 11:17: en castellano y con pantalla real, Brais Moure muestra cómo un agente reparte trabajo entre varios ayudantes y cómo se ve en la terminal. Es un directo largo: quédate con ese tramo y fíjate en el nombre de cada mesa y en el informe que vuelve.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Primer plano o segundo plano?',
            cajas: ['Primer plano', 'Segundo plano'],
            items: [
              ['Necesitas el resultado de la mesa para decidir el siguiente paso', 0, 'Si no puedes avanzar sin él, la jefa espera.'],
              ['Mientras la mesa revisa 30 informes, tú sigues con otra tarea', 1, 'Trabaja a la vez y avisa al terminar.'],
              ['La mesa puede necesitar hacerte una pregunta a mitad de camino', 0, 'En primer plano la conversación sigue abierta; en segundo plano no.'],
              ['Un análisis largo que no bloquea lo que estás haciendo', 1, 'No hace falta esperar delante: el aviso llega cuando termina.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Varios a la vez, pararlos y el caso real de esta academia',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Varios subagentes a la vez',
          texto: [
            'Puedes pedir varias mesas a la vez, igual que en la forma «paralelizar» de 12.3. Verás varias tareas en marcha, cada una con su nombre, y los informes irán llegando según terminen: no tienen por qué llegar en el orden en que salieron.',
            'Sirve cuando las partes son independientes: cuatro áreas, cuatro temas, cuatro archivos. Cada mesa cuesta su propia lectura, así que el gasto crece con el número de mesas. Tardas lo que la más lenta, pero pagas la suma.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Pararlo, o reanudarlo con un mensaje',
          texto: [
            'Si ves que una mesa va por mal camino, interrúmpela cuanto antes: cada minuto que trabaja en la dirección equivocada es gasto. El gesto exacto depende de tu versión de Claude Code, así que mira la ayuda de tu pantalla antes de fiarte de un vídeo.',
            'Si una mesa se queda a medias, por ejemplo porque alcanzó un límite de uso o se bloqueó, no tienes por qué empezar de cero: puedes reanudarla con un mensaje que diga qué falta y seguir donde se quedó.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Lanzaste cuatro mesas y una se detiene a la mitad. Las otras tres terminaron bien. ¿Qué haces?',
            o: [
              ['Lanzo otra vez las cuatro, para asegurarme de que todas usen el mismo método', false, 'Repites el gasto de las tres que ya terminaron bien sin ninguna razón.'],
              ['Entrego las tres que salieron bien y me olvido de la cuarta', false, 'Entregarías el trabajo incompleto sin avisar de lo que falta.'],
              ['Reanudo la cuarta con un mensaje que diga qué le falta, y reviso las cuatro al final', true, 'Aprovechas lo ya hecho, gastas solo lo que falta y compruebas el conjunto antes de entregar.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Caso real de esta academia: cuatro redactores a la vez',
          encargo: 'Redactar cuatro temas del Bloque 4 a la vez',
          jefe: { nombre: 'la sesión principal', hace: 'reparte los temas, reanuda a los que fallan y verifica' },
          equipo: [['Redactor A', 'un tema del Bloque 4'], ['Redactor B', 'un tema del Bloque 4'], ['Redactor C', 'un tema del Bloque 4'], ['Redactor D', 'un tema del Bloque 4']],
          carpeta: ['campus/lecciones/', 'informes/'],
          pasos: [
            ['encargo', 'Pides cuatro temas en una sola petición', 'Los temas son independientes: ninguno necesita lo que escriba otro. Por eso se pueden hacer a la vez.'],
            ['reparte', 'La sesión principal lanza cuatro redactores', 'Cada uno recibe una nota con su tema, la guía de redacción, el modelo a imitar y el informe que debe devolver.'],
            ['trabajan', 'Trabajan en paralelo, pero dos fallan', 'Uno alcanza su límite de uso y otro se queda bloqueado. Las otras dos mesas terminan su archivo sin problema.'],
            ['reparte', 'Se reanudan las dos con un mensaje', 'En vez de empezar de cero, se les escribe qué falta y continúan desde donde se quedaron.'],
            ['informes', 'Vuelven cuatro informes cortos', 'Cada informe dice qué archivo escribió, qué avisos quedan y qué datos están sin confirmar.'],
            ['entrega', 'La sesión principal verifica antes de publicar', 'Comprueba los datos de los informes contra la documentación oficial. Un informe es lo que la mesa cree haber hecho, no la prueba de que sea cierto.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena lo que ocurrió en el caso real, de principio a fin.',
            pasos: [
              ['Se piden cuatro temas independientes en una sola petición', 'Sin dependencias entre las partes, se pueden hacer a la vez.'],
              ['Se lanzan cuatro redactores con una nota cada uno', 'Cada mesa trabaja con su tema, su guía y su formato de informe.'],
              ['Dos fallan: límite de uso y bloqueo', 'Es normal que algo falle cuando varias mesas trabajan a la vez.'],
              ['Las dos se reanudan con un mensaje', 'Se aprovecha lo hecho; solo se paga lo que falta.'],
              ['La sesión principal verifica los datos antes de publicar', 'El informe de la mesa no es la prueba: lo comprueba una fuente oficial.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: el informe se verifica, no se cree',
          texto: [
            'En este proyecto, el trabajo de los redactores no se publicó tal como llegó. Cada dato concreto de sus informes, como un nombre de función o un comando, se comprobó contra la documentación oficial. Lo que no se pudo comprobar se marcó como «por confirmar».',
            'Es la misma regla que en un equipo humano: quien recibe un informe sigue siendo responsable de lo que firma. Delegar el trabajo no es delegar la responsabilidad.'
          ],
          fuente: { nombre: 'Claude Code · Subagents', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true },
          aprende: [
            'Pedir a la mesa que marque lo que no pudo comprobar.',
            'Verificar los datos concretos contra una fuente oficial antes de publicar.',
            'Un fallo de una mesa se arregla reanudándola, no repitiendo todo el trabajo.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir un subagente de forma explícita, con el informe que quieres',
          donde: 'agente',
          situacion: 'Tienes tres exportaciones ficticias de bajas, una por trimestre, y un subagente revisor ya creado como en 12.7. Quieres que lo use sí o sí, a la vez sobre las tres, y recibir un informe que puedas comparar.',
          piezas: [
            [
              'Usa el subagente revisor-bajas, una vez por archivo, y lanza los tres a la vez: bajas-t1.csv, bajas-t2.csv y bajas-t3.csv.',
              'Lo nombras para no depender de que la ficha encaje, y dices cuántos y sobre qué.',
              'Claude decide por su cuenta si usa el revisor, lo hace él mismo o abre un número de mesas distinto.'
            ],
            [
              'Cada uno solo debe abrir su archivo y no modificar nada.',
              'Fija el material y el límite: evita que dos mesas lean lo mismo o toquen los datos.',
              'Una mesa lee todos los archivos o corrige filas por su cuenta.'
            ],
            [
              'Cada uno debe devolverme una tabla con hallazgo, fila y gravedad (alta, media o baja), y una lista aparte «No comprobado».',
              'El informe es lo único que vuelve; con el mismo formato en las tres podrás juntarlos.',
              'Tres informes con tres formas distintas, imposibles de comparar.'
            ],
            [
              'Cuando terminen, junta las tres tablas en una sola con una columna «archivo» y dime qué hallazgos se repiten en más de un trimestre.',
              'La pregunta final llega al final y convierte tres informes en una conclusión.',
              'Te quedan tres tablas sueltas que tienes que juntar tú.'
            ]
          ],
          descartado: [
            ['«Revisa las bajas», sin nombrar subagente ni formato', 'Dejas al azar si se delega y cómo vuelve el resultado: no puedes comprobarlo.'],
            ['Pedir diez mesas «por si acaso» para ir más rápido', 'Cada mesa extra cuesta su propia lectura y aquí solo hay tres partes independientes.']
          ],
          verifica: [
            'Se ven tres tareas en marcha, una por archivo.',
            'Los tres informes llegan con el mismo formato y con su lista «No comprobado».',
            'Una fila de cada tabla coincide con el archivo original.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta petición para que el subagente se lance y devuelva lo que necesitas.',
            original: 'Mira a ver si encuentras fallos en los informes de absentismo.',
            modelo: 'Usa el subagente revisor-absentismo sobre informe-q1.md. Solo debe abrir ese archivo y no modificar nada. Quiero que devuelva una tabla con hallazgo, línea y gravedad (alta, media o baja), y una lista aparte «No comprobado». Si no encuentra fallos, que lo diga en vez de inventarlos.',
            mira: [
              'Nombra el subagente que debe actuar.',
              'Fija el material y los límites.',
              'Pide el formato exacto del informe.',
              'Permite decir «no encuentro fallos» y separar lo no comprobado.'
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuándo no crear un subagente',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres casos en los que sobra la mesa',
          texto: [
            'Crear un subagente tiene un coste: una nota que escribir, una lectura que se repite y un informe que revisar. Por eso a veces es peor que hacer el trabajo en el hilo principal. Sobra en tres casos habituales.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['La tarea es corta', 'Una sola cosa de unos minutos: escribir la nota cuesta más que hacerla.'],
              ['Necesita toda la conversación', 'La mesa no ha oído nada: si depende de lo que hablasteis, le falta contexto.'],
              ['Las partes dependen entre sí', 'Si una necesita el resultado de la otra, no hay trabajo en paralelo que ganar.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Subagente o hilo principal?',
            cajas: ['Subagente', 'Hilo principal'],
            items: [
              ['Revisar cuatro informes independientes a la vez, cada uno con su formato fijo', 0, 'Partes independientes y un informe claro: la mesa evita ensuciar la memoria principal.'],
              ['Reformular un párrafo según lo que hablamos hace cinco mensajes', 1, 'Depende de la conversación entera: la mesa no la ha oído.'],
              ['Cambiar un nombre de columna en un archivo', 1, 'Es tan corto que escribir la nota cuesta más que hacerlo.'],
              ['Leer 40 archivos para contarme solo dónde está una función', 0, 'Mucho ruido que no necesitas dentro de tu memoria: la mesa lo lee y devuelve una línea.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Subagente o skill',
          texto: [
            'A veces lo que necesitas no es otra mesa, sino una receta. Una <strong>skill</strong> (<em>skill</em>) es un conjunto de instrucciones guardadas que Claude carga cuando hacen falta y aplica él mismo, en su propio hilo. No abre una mesa nueva ni crea otra memoria.',
            'Si lo que quieres es «que siga siempre este formato» o «que use este método», basta una skill. Si lo que quieres es «que alguien haga este trabajo aparte y me devuelva solo el resultado», eso es un subagente.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si lo que necesitas es…', 'Usa'],
            filas: [
              ['Un método o formato que Claude aplica él mismo', 'Skill'],
              ['Un trabajo largo que ensucia la memoria principal', 'Subagente'],
              ['Un trabajo corto que depende de la conversación', 'Hilo principal'],
              ['Varias partes independientes a la vez', 'Subagentes en paralelo']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Quieres que todos los resúmenes de tus informes lleven siempre el mismo formato: titular, tres cifras y una advertencia. Los escribes tú, uno por uno, en la conversación.',
            datos: [
              ['Necesidad', 'Que Claude siga un formato fijo al escribir'],
              ['Trabajo', 'Corto, hecho en la misma conversación'],
              ['Contexto', 'Depende de lo que hablas con Claude'],
              ['Frecuencia', 'Varias veces por semana']
            ],
            o: [
              ['Un subagente redactor al que le pasas cada informe', false, 'Es trabajo corto que depende de tu conversación: la mesa tendría que oírla de nuevo en cada nota.'],
              ['Una skill con el formato, que Claude aplica en su propio hilo', true, 'Lo que repites es un método, no un trabajo aparte. La skill lo guarda sin abrir mesas ni gastar lecturas extra.'],
              ['Cuatro subagentes que escriban cada parte del resumen', false, 'Las partes de un resumen de media página dependen unas de otras: repartirlas cuesta más y lo empeora.']
            ],
            experto: 'Antes de crear una mesa pregunto si lo que repito es un método o un trabajo. Si es un método, lo guardo como skill; solo si es un trabajo que ensucia o que puede ir aparte, un subagente.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat tú ves cada respuesta y la conversación entera es de todos. Con un subagente, el agente principal da el encargo y recibe un informe: ganas una memoria limpia, y varias mesas pueden trabajar a la vez, pero ves menos de lo que ocurre dentro.',
            'Compensa cuando el trabajo es largo, independiente y su informe se puede comprobar. Cuesta tokens de cada lectura repetida, supervisión del informe y mantenimiento de la ficha. Para una tarea corta o muy ligada a la conversación, basta el hilo principal, y Anthropic aconseja empezar siempre por lo más simple.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Un compañero describe cómo usará subagentes en su informe semanal de plantilla (datos ficticios). Hay tres fallos.',
            lineas: [
              'Lanzo un subagente para cambiar el título de la tabla del informe.',
              'Pido tres subagentes a la vez, uno por área, con la misma plantilla de informe.',
              'Pido que cada subagente me devuelva «lo que haya visto», sin formato.',
              'Reviso las tres tablas y compruebo las cifras contra la exportación.',
              'Al segundo subagente le pido que continúe lo que el primero estaba escribiendo, sin pasarle nada.',
              'Si una mesa se atasca, la reanudo con un mensaje de lo que falta.'
            ],
            fallos: [
              [0, 'Es una tarea de segundos: escribir la nota cuesta más que hacerla en el hilo principal.', 'Hacer el cambio directamente en la conversación.'],
              [2, 'Un informe libre sale distinto en cada mesa, no se pueden juntar ni comprobar.', 'Pedir un formato fijo, con tabla y lista «No comprobado».'],
              [4, 'La mesa no ha oído nada de lo que escribió el primero: sin esa información no puede continuar.', 'Pasarle en la nota el texto ya escrito, o hacerlo en el hilo principal.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Quién lanza un subagente?',
      o: [
        ['El agente principal: por decisión de Claude, o porque tú lo nombras', true, 'Las dos vías pasan por el agente principal, que lee tu petición y las fichas.'],
        ['El propio subagente, cuando detecta que le toca', false, 'Un subagente sin petición no hace nada: siempre lo lanza el agente principal.'],
        ['Claude Code, cada vez que pides algo largo', false, 'No hay una regla fija de duración: decide por la petición y por las fichas disponibles.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Delegación automática o petición explícita?',
      cajas: ['Delegación automática', 'Petición explícita'],
      items: [
        ['Claude lanza tu subagente porque su description encaja con lo que pides', 0, 'Se decide leyendo la ficha.'],
        ['Escribes «usa el subagente revisor-bajas sobre este archivo»', 1, 'Lo nombras tú.'],
        ['Una ficha concreta que dice «úsalo antes de entregar un informe»', 0, 'La parte del «cuándo» es lo que activa la delegación.'],
        ['No puedes dejar al azar si se lanza y lo nombras en la petición', 1, 'Cuando no hay margen, lo pides tú.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Un subagente trabajó diez minutos y probó cuatro caminos. ¿Qué recibe el agente principal?',
      o: [
        ['Los cuatro caminos con sus resultados', false, 'Eso llenaría su memoria con lo que se quería evitar.'],
        ['Una copia de la memoria entera de la mesa, por si acaso', false, 'No se copia la memoria: se separan precisamente para no mezclarlas.'],
        ['Solo el informe final que la mesa decidió contar', true, 'Es lo único que vuelve: por eso el formato del informe es parte del encargo.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Nota a un subagente que revisa un informe ficticio. Una línea hará que su informe sea inútil para comprobar. ¿Cuál?',
      lineas: [
        'Objetivo: comprobar que cada cifra del resumen está en la tabla.',
        'Material: resumen-q2.md y tabla-q2.csv.',
        'Límites: no modifiques ningún archivo.',
        'Informe: dime qué te parece.'
      ],
      fallo: 3,
      porque: 'Una opinión libre no se puede comprobar ni juntar con otras: es lo único que verá el principal.',
      arreglo: 'Pedir una lista «cifra, tabla, coincide: sí/no» y una lista aparte «No comprobado».'
    },
    {
      tipo: 'clasificar',
      p: '¿Primer o segundo plano?',
      cajas: ['Primer plano', 'Segundo plano'],
      items: [
        ['Necesitas el resultado para seguir con el siguiente paso', 0, 'La jefa espera el informe antes de seguir.'],
        ['Un análisis largo mientras tú escribes otra cosa', 1, 'No te bloquea y avisa al terminar.'],
        ['La mesa puede tener que hacerte una pregunta', 0, 'En primer plano la conversación sigue abierta.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Hay que resumir los comentarios de una encuesta de clima ficticia de cuatro áreas, que no dependen entre sí, con la misma plantilla de informe.',
      datos: [
        ['Partes', 'Cuatro áreas independientes'],
        ['Informe', 'Una ficha del mismo formato por área'],
        ['Volumen', 'Mucho texto por área'],
        ['Riesgo', 'Medio: revisa una persona después']
      ],
      o: [
        ['Una sola conversación que lea las cuatro áreas seguidas', false, 'Mezcla cuatro áreas en una memoria llena de texto y tarda más.'],
        ['Cuatro subagentes a la vez con la misma plantilla, y una persona que revisa las fichas', true, 'Partes independientes y un informe fijo: el caso que compensa. Tardas lo que la más lenta.'],
        ['Cuatro subagentes que se pasan el resumen en fila', false, 'Las partes no dependen entre sí: ponerlas en fila las hace más lentas sin ganar nada.']
      ],
      experto: 'Antes de lanzar varias mesas, compruebo que las partes son independientes y que el informe es el mismo para todas. Eso permite juntarlas y comprobarlas.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena lo que haces cuando una de varias mesas se detiene a la mitad.',
      pasos: [
        ['Compruebas qué mesas terminaron y cuáles no', 'Sin saber cuál falló no sabes qué reanudar.'],
        ['Reanudas la mesa detenida con un mensaje que diga qué le falta', 'No repites el trabajo ya hecho.'],
        ['Esperas su informe final', 'Solo vuelve el informe, no el trabajo interno.'],
        ['Comparas los informes de todas las mesas', 'Con el mismo formato se pueden juntar y contrastar.'],
        ['Verificas los datos concretos antes de entregar', 'Un informe es lo que la mesa cree haber hecho, no la prueba.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuándo no compensa crear un subagente?',
      o: [
        ['Cuando el trabajo es corto o depende de toda la conversación', true, 'La nota cuesta más que hacerlo, o la mesa no tendría el contexto que necesita.'],
        ['Cuando el trabajo es largo y tiene partes independientes', false, 'Es el caso en el que sí compensa.'],
        ['Cuando quieres un informe con formato fijo', false, 'Un formato fijo es una ventaja de los subagentes, no un motivo para evitarlos.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres que todos los correos de comunicación de resultados que redactas con Claude sigan el mismo esquema: saludo, tres datos y una acción.',
      datos: [
        ['Necesidad', 'Un esquema fijo al escribir'],
        ['Trabajo', 'Corto y en la misma conversación'],
        ['Contexto', 'Cada correo depende de lo que hablas'],
        ['Frecuencia', 'Varias veces por semana']
      ],
      o: [
        ['Una skill con el esquema, aplicada por Claude en su propio hilo', true, 'Es un método que repites, no un trabajo aparte; la skill lo guarda sin abrir otra memoria.'],
        ['Un subagente redactor que reciba cada correo', false, 'Cada correo depende de la conversación y la mesa no la ha oído.'],
        ['Tres subagentes, uno por parte del correo', false, 'Las partes de un correo corto dependen unas de otras y repartirlas lo empeora.']
      ],
      experto: 'Si lo que repito es un método, lo guardo como skill. Si es un trabajo que puede ir aparte y devolver solo un resultado, entonces un subagente.'
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta petición para lanzar un subagente.',
      original: 'Revisa mis informes a ver si hay algo raro.',
      modelo: 'Usa el subagente revisor-informes sobre informe-q3.md. Solo debe abrir ese archivo y no modificar nada. Devuelve una tabla con hallazgo, línea y gravedad (alta, media o baja) y una lista aparte «No comprobado». Si no hay hallazgos, dilo en vez de inventarlos.',
      mira: [
        'Nombra el subagente que debe actuar.',
        'Fija el material y los límites.',
        'Pide el formato exacto del informe.',
        'Permite decir «no hay hallazgos» y separar lo no comprobado.'
      ]
    },
    {
      tipo: 'auditar',
      p: 'Plan de un compañero para usar subagentes con las exportaciones ficticias del mes. Hay dos fallos.',
      lineas: [
        'Lanzo tres subagentes a la vez, uno por exportación, con el mismo formato de informe.',
        'Cada informe debe traer una lista «No comprobado».',
        'Pido un cuarto subagente para sumar dos números de la tabla.',
        'Entrego a dirección el resumen en cuanto los informes llegan, sin revisar.'
      ],
      fallos: [
        [2, 'Es una tarea de segundos: escribir la nota cuesta más que sumar los dos números.', 'Sumarlos en el hilo principal o con una fórmula.'],
        [3, 'Un informe es lo que la mesa cree haber hecho: sin revisión, un error llega a dirección.', 'Una persona comprueba las cifras contra la exportación antes de enviar.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Observa a tus subagentes trabajar en tu propia sesión',
    minutos: 25,
    enunciado: 'En Claude Code, con un subagente tuyo ya creado (como en 12.7) y datos ficticios, pídele que lo use de forma explícita sobre dos archivos a la vez y que te devuelva un informe con formato fijo. Mientras trabaja, anota qué ves: nombre, progreso e informe final. Después comprueba una fila de cada informe contra su archivo y escribe en tres líneas qué le faltaba a tu primera petición.',
    prompt: 'Usa el subagente [nombre-de-tu-subagente] una vez por archivo, a la vez, sobre [archivo-1] y [archivo-2]. Cada uno debe abrir solo su archivo y no modificar nada.\n\nCada uno debe devolverme una tabla con hallazgo, fila y gravedad (alta, media o baja), y una lista aparte «No comprobado». Si no encuentra hallazgos, que lo diga en vez de inventarlos.\n\nCuando terminen, junta las dos tablas en una con una columna «archivo» y dime qué hallazgos aparecen en los dos.',
    donde: 'agente',
    debeSalir: [
      'Una anotación de lo que viste: el nombre de cada tarea, su progreso y su informe.',
      'Dos informes con el mismo formato y su lista «No comprobado».',
      'Una fila de cada informe comprobada contra su archivo.',
      'Tres líneas con lo que mejorarías de tu primera petición.'
    ],
    rubrica: [
      ['Petición explícita', 'Pide «revisa» sin nombrar subagente.', 'Nombra el subagente, el material y los límites.', 'Y dice cuántas mesas, en qué orden y qué hacer si una se atasca.'],
      ['Formato del informe', 'Deja el informe libre.', 'Pide tabla y lista «No comprobado».', 'Y el mismo formato en todas las mesas para poder juntarlos.'],
      ['Observación', 'No anota qué ve.', 'Anota nombre, progreso e informe final.', 'Y distingue qué ve de la mesa y qué no ve de lo que hizo dentro.'],
      ['Verificación', 'Se fía del informe.', 'Comprueba una fila de cada informe contra el archivo.', 'Y marca lo que no pudo comprobar en vez de darlo por bueno.']
    ]
  },
  profundizar: [
    {
      titulo: 'How to Build Claude Subagents Better Than 99% of People (Nate Herk | AI Automation, en inglés)',
      youtube: 'e18sdZLwP7o',
      desde: 339,
      oficial: false,
      busca: 'Desde el minuto 5:39 explica que la description es lo que hace que Claude invoque un subagente por su cuenta. Es un tutorial práctico en pantalla real: sirve para ver la delegación automática funcionando. El de MoureDev, en castellano, es mejor para ver a un agente repartir trabajo entre varias mesas.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo decide Claude cuándo delegar, qué subagentes vienen integrados y cómo pedir uno de forma explícita.'
    },
    {
      titulo: 'Claude Code · Interactive mode',
      url: 'https://code.claude.com/docs/en/interactive-mode',
      oficial: true,
      minutos: 10,
      busca: 'Cómo se ven las tareas en segundo plano en la terminal y cómo se interrumpe lo que está en marcha.'
    }
  ],
  glosario: [
    ['Delegación automática (automatic delegation)', 'Cuando Claude decide por su cuenta lanzar un subagente porque tu petición encaja con la description de su ficha.'],
    ['Petición explícita', 'Cuando nombras tú el subagente que quieres usar: «usa el subagente X».'],
    ['Subagentes integrados (built-in subagents)', 'Mesas que ya vienen con Claude Code, como Explore, Plan y general-purpose.'],
    ['Informe final', 'Lo único que vuelve del subagente al agente principal: el resultado, no todo lo que hizo.'],
    ['Primer plano (foreground)', 'El subagente trabaja y el agente principal espera su informe antes de seguir.'],
    ['Segundo plano (background)', 'El subagente trabaja mientras tú haces otra cosa y se te avisa cuando termina.'],
    ['Skill (skill)', 'Instrucciones guardadas que Claude carga y aplica él mismo en su hilo, sin abrir otra mesa.']
  ],
  repaso: [
    ['¿Quién lanza un subagente?', 'El agente principal, por decisión de Claude (delegación automática, según la description) o porque tú lo nombras en la petición.'],
    ['¿Qué ves cuando un subagente trabaja?', 'Su nombre, su progreso y, al terminar, su informe final; no todo lo que hizo por dentro.'],
    ['¿Qué recibe el agente principal de un subagente?', 'Solo su informe final. Por eso el formato del informe forma parte del encargo.'],
    ['¿Cuándo no compensa un subagente?', 'Con tareas cortas, tareas que necesitan toda la conversación, partes que dependen entre sí o cuando basta una skill.'],
    ['¿Qué haces si una de varias mesas se detiene?', 'La reanudas con un mensaje que diga qué falta, sin repetir las que terminaron, y verificas todos los informes antes de entregar.']
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Claude Code · Interactive mode', 'https://code.claude.com/docs/en/interactive-mode'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents']
  ]
};
