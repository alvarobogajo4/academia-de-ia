// Tema 05.2 · CLAUDE.md y la memoria del proyecto: muchas reglas, cada una en su sitio
// — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-09 sobre la lección v7 «Muchas reglas», id 05-04).
// Tres escalones: s1 qué es CLAUDE.md y dónde vive cada nivel (desde cero), s2 muchas reglas, contradicciones, tamaño y ORIGEN del hábito
// «imponer» (lo que no puede fallar se impone), s3 nivel profesional (CLAUDE.md completo, auditoría y recorrido).
// Fuentes verificadas el 2026-12-09 (documentación oficial):
// - code.claude.com/docs/en/memory «How Claude remembers your project»:
//   · CLAUDE.md = instrucciones que Claude lee al empezar cada sesión (cada sesión empieza con contexto nuevo); CLAUDE.md y memoria automática
//     son contexto, «no configuración impuesta»; para bloquear una acción hay que usar un hook PreToolUse; las reglas de permisos de los ajustes
//     las aplica el cliente decida lo que decida Claude.
//   · Ubicaciones (de la más amplia a la más específica): política gestionada (macOS /Library/Application Support/ClaudeCode/CLAUDE.md; Linux y WSL
//     /etc/claude-code/CLAUDE.md; Windows C:\Program Files\ClaudeCode\CLAUDE.md), usuario ~/.claude/CLAUDE.md, proyecto ./CLAUDE.md o ./.claude/CLAUDE.md
//     (se comparte por control de versiones), local ./CLAUDE.local.md (personal, a .gitignore). Se concatenan, no se sustituyen; los de carpetas
//     superiores se cargan al arrancar y los de subcarpetas bajo demanda.
//   · /init genera un CLAUDE.md inicial; si ya existe, sugiere mejoras en vez de sobrescribir. /context all lista los «Memory files» cargados.
//   · Importar con @ruta (relativa al archivo que importa, profundidad máxima de cuatro saltos); los imports ayudan a organizar pero NO reducen
//     el coste de contexto; `@README.md` entre comillas invertidas es texto literal; los comentarios HTML de bloque se quitan antes de inyectar.
//   · Tamaño: objetivo menos de 200 líneas por archivo; más largo consume más contexto y reduce el cumplimiento; si dos instrucciones se
//     contradicen, Claude puede elegir una arbitrariamente; revisar periódicamente. /doctor prompt-audit (v2.1.283 o posterior) audita los
//     archivos de instrucciones y propone cambios sin aplicarlos.
//   · .claude/rules/*.md (recursivo); sin «paths» se cargan al arrancar; con «paths» (YAML) solo al leer/escribir/editar archivos que coinciden;
//     ~/.claude/rules/ para reglas personales.
//   · Memoria automática: notas que escribe Claude (tipos user, feedback, project, reference); activada por defecto en sesiones locales; se
//     activa/desactiva en /memory (autoMemoryEnabled); vive en ~/.claude/projects/<proyecto>/memory/ con un índice MEMORY.md (se cargan las
//     primeras 200 líneas o 25 KB); es local de la máquina, no se comparte entre ordenadores; son archivos Markdown que puedes leer, editar o borrar.
//   · Reglas de la organización: un CLAUDE.md gestionado sirve para orientar; para imponer (permissions.deny, sandbox) se usan los ajustes gestionados.
// - code.claude.com/docs/en/best-practices: CLAUDE.md es consultivo; los hooks son deterministas (ya citado en la versión anterior de la lección).
// NO confirmado y por tanto no afirmado: sintaxis exacta de los hooks (se verá en 06.11) y de los permisos (05.4).
window.LECCIONES_V5['05-04'] = {
  id: '05-04', modulo: '05', orden: 2, formato: 7,
  titulo: 'CLAUDE.md y la memoria del proyecto: muchas reglas, cada una en su sitio',
  subtitulo: 'Qué es CLAUDE.md, dónde vive cada nivel, cómo repartir decenas de reglas sin que choquen y por qué lo inaceptable no se pide: se impone',
  minutos: 45, minPractica: 40, dominios: ['D2', 'D5'],
  aprender: [
    ['Entender CLAUDE.md y la memoria', 'El archivo de instrucciones que Claude Code lee al empezar, los niveles donde puede vivir y lo que Claude apunta por su cuenta.'],
    ['Repartir muchas reglas', 'Por alcance, por debajo de unas 200 líneas, sin contradicciones y con la prioridad escrita cuando chocan.'],
    ['Pedir o imponer', 'Distinguir lo que se le pide al modelo de lo que se impone con un candado del sistema.'],
  ],

  apertura: {
    encargo: [
      'Llevas un año generando con Claude Code el <strong>informe mensual de plantilla</strong> para dirección. Cada vez que algo salía mal, añadías una regla a un archivo de instrucciones llamado CLAUDE.md. Hoy tiene <strong>230 líneas</strong> y unas 60 reglas, y un compañero te pregunta: «¿qué es ese archivo, dónde lo guardas y por qué mi Claude no se comporta igual que el tuyo?».',
      'Y aun así, este mes el informe ha salido con dos fallos: una tabla con el nombre de una persona de un equipo de tres, y un resumen ejecutivo de dos páginas cuando dirección pidió cinco líneas. Las dos reglas estaban escritas. Una de ellas, en mayúsculas. Te toca entender el mecanismo desde cero, ordenar las reglas y decidir cuáles no pueden depender de que el modelo se acuerde.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué harías con la regla de no poner nombres, que ya estaba en mayúsculas?',
        o: [
          ['Escribirla todavía más fuerte y al principio del archivo', false, 'La guía de Claude Code lo dice claro: si Claude ignora una línea, añadir énfasis probablemente no lo arregle.'],
          ['Repetirla en cada mensaje que le envías', false, 'Repetir no la convierte en obligatoria; solo añade más texto que compite.'],
          ['Dejarla escrita con su porqué y añadir un candado del sistema que bloquee cualquier salida con nombres', true, 'Lo que no puede fallar nunca no se pide: se impone. Lo verás en la sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es y dónde vive', minutos: 12,
      recuerda: { h: 'sitio',
        p: 'Tienes preferencias personales, reglas de un proyecto y un procedimiento de varios pasos. Según 03.1, ¿dónde va cada cosa?',
        r: 'Cada regla en el sitio más estrecho que no te obligue a repetirla: lo personal, en el perfil; lo de un proyecto, en el proyecto; un procedimiento, en una skill; lo de hoy, en el mensaje. Aquí vas a ver los sitios equivalentes de Claude Code.' },
      titulo: 'CLAUDE.md es el manual de instrucciones del proyecto que Claude lee al empezar',
      pregunta: '¿Qué es CLAUDE.md, dónde se guarda y qué es la memoria automática?',
      problema: 'Tu compañero y tú trabajáis en el mismo informe y Claude Code se comporta distinto en cada ordenador. Antes de ordenar nada, necesitas saber qué archivos lee Claude Code, en qué orden y cuáles son tuyos.',
      idea: [
        'Cada vez que abres Claude Code empiezas una <strong>sesión nueva</strong>, y Claude no recuerda la anterior. Piensa en un compañero que vuelve de vacaciones cada mañana: necesita una <strong>nota de bienvenida</strong> con cómo se trabaja aquí. Eso es el <strong>CLAUDE.md</strong>: un archivo de texto en <strong>Markdown</strong> (el formato de <code>#</code> para títulos y <code>-</code> para listas, de 13.2) con las instrucciones del proyecto, que Claude Code lee al empezar cada sesión. Lo escribes tú, en lenguaje normal.',
        'No es un único archivo: hay <strong>niveles</strong>, del más amplio al más concreto. Los tres que usarás: el del <strong>proyecto</strong> (se guarda con el proyecto y lo comparte el equipo), el de <strong>usuario</strong> (tus preferencias personales para todos tus proyectos) y el <strong>local</strong> (tus notas personales de este proyecto, que no se comparten). Además, Claude puede apuntar notas por su cuenta: es la <strong>memoria automática</strong> (<em>auto memory</em>), distinta del CLAUDE.md porque la escribe Claude, no tú.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Dónde vive cada nivel (de lo más amplio a lo más concreto)', items: [
        ['Empresa (política gestionada)', 'Lo pone TI para todos los usuarios de un ordenador. Windows: C:\\Program Files\\ClaudeCode\\CLAUDE.md. macOS: /Library/Application Support/ClaudeCode/CLAUDE.md. Linux y WSL: /etc/claude-code/CLAUDE.md.'],
        ['Usuario', '~/.claude/CLAUDE.md. Tus preferencias en todos tus proyectos. («~» es tu carpeta personal; en Windows, C:\\Users\\tu-usuario.)'],
        ['Proyecto', 'CLAUDE.md en la raíz del proyecto (o en .claude/CLAUDE.md). Lo comparte el equipo con el proyecto.'],
        ['Local', 'CLAUDE.local.md en la raíz del proyecto. Solo tuyo; se añade a .gitignore para no subirlo (13.5).'],
        ['Carpetas', 'Un CLAUDE.md dentro de una subcarpeta: solo se carga cuando Claude lee o edita algo de esa carpeta.'],
        ['Reglas por tema', 'Archivos .md en .claude/rules/. Cada uno, un tema; pueden limitarse a ciertas rutas (sesión 2).'],
      ] },
      porDentro: [
        'Los archivos <strong>se suman, no se sustituyen</strong>: según la documentación, todos los que encuentra se concatenan en el contexto, de arriba abajo, así que lo más cercano a tu carpeta de trabajo se lee el último. Los de las carpetas superiores a donde arrancas se cargan al empezar; los de subcarpetas, cuando Claude toca algo en ellas. Para comprobar qué se ha cargado de verdad, escribe <code>/context all</code> y mira la lista «Memory files»; con <code>/memory</code> abres y editas los archivos. Y con <code>/init</code> Claude analiza el proyecto y te escribe un primer CLAUDE.md (si ya existe, propone mejoras sin sobrescribirlo).',
        'Dos atajos útiles. Con <code>@ruta/archivo.md</code> dentro del CLAUDE.md <strong>importas</strong> otro archivo (la ruta es relativa al archivo que importa y se admiten hasta cuatro saltos); sirve para ordenar, pero no ahorra contexto, porque lo importado se carga igual. Y la <strong>memoria automática</strong> está activada por defecto en las sesiones locales: Claude apunta preferencias y correcciones tuyas en <code>~/.claude/projects/&lt;proyecto&gt;/memory/</code>, con un índice <code>MEMORY.md</code> del que se cargan las primeras 200 líneas. Es <strong>local de cada ordenador</strong> (no viaja entre tu portátil de empresa y el personal) y son archivos que puedes leer, editar o borrar con <code>/memory</code>.',
      ],
      dilo: {
        termino: 'CLAUDE.md', en: 'CLAUDE.md (project memory file)',
        define: 'Archivo de texto en Markdown con instrucciones persistentes que Claude Code carga como contexto al empezar cada sesión; puede vivir en varios niveles (organización, usuario, proyecto, local y carpetas) que se suman.',
        equipo: 'Es la nota de bienvenida del proyecto: cómo trabajamos aquí, escrita una vez y leída por Claude cada día.',
        tecnico: 'Archivo de instrucciones versionado en el repositorio, con niveles que se concatenan, imports con @ y reglas por ruta en .claude/rules; se verifica con /context all.',
        direccion: 'Las normas de trabajo con la IA están escritas, versionadas y compartidas, no en la cabeza de una persona.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro instrucciones. ¿En qué nivel de CLAUDE.md va cada una?',
          cajas: ['Proyecto', 'Usuario', 'Local', 'Empresa'],
          items: [
            ['«El informe lleva siempre periodo, perímetro y fuente en cada tabla.»', 0, 'Vale para todo el equipo en este proyecto: va con el proyecto.'],
            ['«Respóndeme siempre con la conclusión primero.»', 1, 'Preferencia tuya en todos tus proyectos.'],
            ['«Mis datos de prueba están en mi carpeta Escritorio\\pruebas.»', 2, 'Solo tuyo y solo de este proyecto: no se sube.'],
            ['«Nunca se envían datos personales a servicios externos.»', 3, 'Política de la organización: la reparte TI para todos.'],
          ] },
        { tipo: 'elegir', p: 'Has pedido a Claude «recuerda que mis informes van siempre en español de España». ¿Dónde lo apunta?',
          o: [
            ['En la memoria automática, en tu carpeta de proyecto del ordenador; no viaja a otro equipo', true, 'Pedirle que recuerde algo lo guarda en la memoria automática, local de esa máquina. Para que viaje, va al CLAUDE.md.'],
            ['En el CLAUDE.md del proyecto, y lo ve todo el equipo', false, 'Solo si se lo pides expresamente («añádelo al CLAUDE.md»).'],
            ['En ninguna parte: Claude no puede guardar nada', false, 'Puede: la memoria automática existe y se activa en /memory.'],
          ] },
      ],
      llevate: 'CLAUDE.md = instrucciones que Claude lee al empezar. Niveles que se suman: empresa, usuario, proyecto, local y carpetas, más .claude/rules. La memoria automática la escribe Claude y es local de cada ordenador. Se comprueba con /context all.',
    },
    {
      id: 's2', corto: 'Muchas reglas e imponer', minutos: 18,
      titulo: 'Sesenta reglas no caben en un solo sitio, y lo que no puede fallar no se pide: se impone',
      pregunta: '¿Por qué un CLAUDE.md largo se cumple peor, qué hago cuando dos reglas chocan y por qué una regla en mayúsculas sigue fallando?',
      problema: 'En tus 230 líneas hay de todo: reglas que valen siempre, reglas solo para los gráficos, el procedimiento entero del informe, dos reglas que se contradicen y una en mayúsculas («NUNCA PONGAS NOMBRES DE EMPLEADOS») que falló este mes igual.',
      idea: [
        '<strong>Tamaño y reparto.</strong> La documentación de Claude Code recomienda que cada CLAUDE.md tenga <strong>menos de unas 200 líneas</strong>: los archivos más largos ocupan más contexto y reducen el cumplimiento. Con 60 reglas juntas, cada una pesa menos. La solución es repartir por <strong>alcance</strong>: lo que vale siempre, en CLAUDE.md y en una línea; lo de una sola parte, en una <strong>regla por tema</strong> en <code>.claude/rules/</code> con un filtro de rutas (<code>paths</code>), que solo se carga cuando Claude trabaja con esos archivos; los procedimientos de varios pasos, en una skill (05.5); y lo de hoy, en el mensaje.',
        '<strong>Contradicciones.</strong> Si dos instrucciones se contradicen, la documentación avisa de que Claude <strong>puede elegir una arbitrariamente</strong>. No es un fallo del modelo, sino de las reglas: este mes eligió explicar, el próximo puede elegir resumir. Hay dos salidas: reescribirlas para que no choquen («resumen de cinco líneas; el detalle de cada cálculo, en un anexo») o escribir la <strong>prioridad</strong> (cuál gana y por qué). Y una costumbre: revisar las reglas cada pocos meses, quitando las caducadas y las que repiten lo que Claude ya ve en el proyecto.',
        '<strong>Pedir o imponer.</strong> CLAUDE.md, la memoria y las skills las <strong>lee el modelo</strong>: la propia documentación dice que son contexto, no configuración impuesta, y que no hay garantía de cumplimiento estricto. Lo que <strong>aplica el sistema</strong> (los permisos de los ajustes y los hooks, automatismos que se ejecutan en un momento fijo y pueden bloquear una acción) se cumple cada vez, decida lo que decida el modelo. La pregunta ante cada regla es: <strong>¿qué pasa si se incumple?</strong> Si es molesto pero se corrige, se pide. Si es inaceptable (datos personales, borrar originales, publicar algo), no se escribe más fuerte: se convierte en un <strong>candado</strong>.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Cada regla en su sitio', items: [
        ['CLAUDE.md', 'Siempre, en todo el proyecto. Corto.', '«Solo id_empleado en los datos de trabajo»'],
        ['Regla por tema (.claude/rules)', 'Solo en una parte. Con paths, solo se carga al trabajar ahí.', 'En graficos/, paleta corporativa y sin 3D'],
        ['Skill', 'Un procedimiento de varios pasos.', 'Cómo se monta el informe mensual'],
        ['Candado (permiso o hook)', 'Lo inaceptable. Lo aplica el sistema, no el modelo.', 'Bloquear salidas con DNI'],
      ] },
      porDentro: [
        'Un archivo de regla con filtro tiene esta forma: arriba, entre dos líneas de guiones (YAML, de 13.2), el campo <code>paths</code> con los patrones de archivos, y debajo las reglas. Según la documentación, <code>paths</code> es el único campo que Claude Code lee, y la regla se carga cuando Claude lee, escribe o edita un archivo que coincide. Las reglas sin <code>paths</code> se cargan al arrancar, con la misma prioridad que el CLAUDE.md del proyecto. Y como las reglas de tu archivo de usuario y las del proyecto se suman, pueden chocar sin estar en el mismo archivo: la documentación dice que, si chocan, Claude puede seguir cualquiera.',
        'Para <strong>comprobar</strong> el estado de tus reglas hay una ayuda oficial: <code>/doctor prompt-audit</code> (requiere una versión reciente; según la documentación, la v2.1.283 o posterior) revisa tus archivos de instrucciones, busca contradicciones y referencias a archivos que ya no existen, y propone cambios <strong>sin aplicarlos</strong> hasta que se lo pidas. Y sobre imponer, dos precisiones de la documentación. Si algo debe ocurrir en un punto fijo (antes de cada commit, tras cada edición), se escribe como hook. Y para una organización, el CLAUDE.md gestionado sirve para orientar y los ajustes gestionados (como <code>permissions.deny</code>) para bloquear. Cómo se escriben exactamente los permisos y los hooks lo verás en 05.4 y 06.11; aquí basta saber <strong>que existen y cuándo hacen falta</strong>.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['NUNCA JAMÁS PONGAS NOMBRES DE EMPLEADOS!!!',
         'En CLAUDE.md: «Usa el id_empleado, nunca nombres ni DNI, porque el informe se comparte con dirección».\nY un candado: un hook que revisa cada archivo de salidas y lo bloquea si encuentra un DNI o un nombre de la plantilla, y un permiso que impide escribir en datos/originales.',
         'la regla se pide con su porqué, para guiar, y lo inaceptable se impone con un candado que no depende de que el modelo la recuerde.'],
        ['Sé breve: resumen de cinco líneas.  /  Explica cada cálculo con todo detalle.',
         'Resumen ejecutivo de 5 líneas; el detalle de cada cálculo, en un anexo. Si chocan, gana la brevedad en el resumen.',
         'dos reglas que chocan se reescriben o se les pone prioridad; si no, Claude elige una al azar.'],
      ] },
      dilo: {
        termino: 'Control determinista', en: 'deterministic control',
        define: 'Regla que aplica el propio sistema (un permiso o un hook) y que se cumple siempre, a diferencia de una instrucción al modelo (CLAUDE.md, skill, mensaje), cuyo cumplimiento es probable pero no garantizado.',
        equipo: 'Lo que no puede pasar nunca no se le pide a Claude: se bloquea con un candado.',
        tecnico: 'Las invariantes críticas (datos personales, borrado, publicación) se implementan como reglas deny o hooks; CLAUDE.md queda por debajo de 200 líneas para guías no críticas, con paths y prioridad explícita.',
        direccion: 'La protección de datos personales en los informes no depende de la IA: hay un control automático que impide que salgan.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué pasa si se incumple? Decide si cada regla se pide o se impone.',
          cajas: ['Se pide (CLAUDE.md)', 'Se impone (permiso o hook)'],
          items: [
            ['Resumen ejecutivo de cinco líneas como máximo.', 0, 'Si falla, se corrige en la revisión.'],
            ['Ningún archivo de salidas con DNI o nombres.', 1, 'Inaceptable: el informe llega a dirección.'],
            ['No modificar nada en datos/originales.', 1, 'Un original estropeado no tiene vuelta atrás.'],
            ['Gráficos con la paleta corporativa.', 0, 'Molesta, pero se arregla.'],
            ['No subir cambios al repositorio compartido sin preguntar.', 1, 'Publica para todo el equipo: se pide permiso expreso.'],
          ] },
        { tipo: 'clasificar', p: 'Las reglas de tu archivo de 230 líneas. ¿Dónde debería vivir cada una?',
          cajas: ['CLAUDE.md', 'Regla con paths', 'Skill', 'Mensaje'],
          items: [
            ['«Responde en español de España y con la conclusión primero.»', 0, 'Vale en todo el proyecto.'],
            ['«En los gráficos, paleta corporativa, sin 3D y con el eje empezando en cero.»', 1, 'Solo cuando se trabaja en los gráficos.'],
            ['«Para el informe: 1) carga la exportación, 2) calcula altas y bajas por área, 3) compara con el mes anterior…»', 2, 'Procedimiento de varios pasos.'],
            ['«En marzo, excluye a los becarios del recuento.»', 3, 'Era de un mes: nunca debió quedarse en el archivo.'],
          ] },
        { tipo: 'detectar', p: 'Cuatro reglas de tu archivo. Una choca con otra. ¿Cuál?',
          lineas: [
            'Resumen ejecutivo de cinco líneas como máximo.',
            'Cada cifra con su fuente y su periodo.',
            'Incluye en el resumen la explicación completa de cada cálculo.',
            'Usa el id_empleado, nunca nombres, porque el informe llega a dirección.',
          ],
          fallo: 2,
          porque: 'Choca con el límite de cinco líneas: Claude puede seguir cualquiera de las dos.',
          arreglo: 'Llevar la explicación a un anexo, o escribir cuál gana: «si chocan, gana la brevedad en el resumen; el detalle va en el anexo».' },
      ],
      llevate: 'Menos de unas 200 líneas por archivo; lo de una parte, en reglas con paths; los procedimientos, en skills; lo de hoy, en el mensaje. Si dos reglas chocan, Claude elige cualquiera: reescríbelas o escribe la prioridad. Lo que lee el modelo se puede pasar por alto; lo que aplica el sistema, no. Inaceptable = candado, no mayúsculas.',
    },
    {
      id: 's3', corto: 'Nivel profesional', minutos: 15,
      recuerda: { h: 'probar',
        p: 'Has reescrito tus reglas y quieres saber si Claude las sigue. Según 03.2, ¿cómo lo compruebas?',
        r: 'Con casos de respuesta conocida, incluida alguna trampa, repetidos tras cada cambio. Aquí, además, compruebas qué archivos se cargan de verdad con /context all.' },
      titulo: 'Un CLAUDE.md profesional, una auditoría y el recorrido completo',
      pregunta: '¿Cómo es un CLAUDE.md bien hecho de un proyecto serio de análisis de RR. HH. y cómo se audita uno malo?',
      problema: 'Dirección te pide que el informe mensual lo pueda generar cualquier persona del equipo con el mismo resultado. Hay que dejar un CLAUDE.md profesional, unas reglas por tema y unos candados, y comprobar que funcionan.',
      idea: [
        'Un CLAUDE.md profesional <strong>no lo cuenta todo</strong>: lleva lo que Claude no puede deducir mirando el proyecto (qué es y para quién, comandos que se ejecutan, convenciones que se desvían de lo habitual, riesgos y por qué existen las reglas) y deja fuera lo que ya se ve (el listado de carpetas, las dependencias). La propia documentación dice que la <code>/doctor</code> recorta lo derivable del código y conserva «trampas, motivos y convenciones». Cada regla, concreta y comprobable: «tablas con periodo, perímetro y fuente» y no «haz las cosas bien».',
        'El segundo rasgo es <strong>cada regla con su motivo</strong> y los candados nombrados: el archivo dice qué se pide y, aparte, qué bloquea el sistema (para que quien herede el proyecto no crea que la regla se cumple «porque está escrita»). Y el tercero, <strong>mantenimiento</strong>: una fecha de revisión, y una persona dueña. Un CLAUDE.md sin dueño envejece igual que una skill sin dueño.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué lleva y qué no lleva un CLAUDE.md profesional', ancho: 720, cab: ['Lleva', 'No lleva'], filas: [
        ['Qué es el proyecto, para quién y qué decisión apoya', 'La lista de carpetas y archivos (Claude la ve solo)'],
        ['Comandos y comprobaciones que hay que ejecutar', 'Procedimientos largos (van a una skill)'],
        ['Reglas concretas con su porqué y su prioridad', 'Reglas de un mes concreto o de una sola carpeta'],
        ['Qué candados existen y dónde están', 'Claves, contraseñas o datos personales'],
      ] },
      porDentro: [
        'Cuidado con tres cosas. <strong>Nada secreto</strong>: el CLAUDE.md del proyecto se comparte con el equipo y el repositorio; si algo es tuyo (rutas de tu ordenador, datos de prueba), a <code>CLAUDE.local.md</code> y a <code>.gitignore</code>. <strong>Notas para humanos</strong>: los comentarios HTML de bloque (<code>&lt;!-- … --&gt;</code>) se quitan antes de pasar el texto a Claude, así que sirven para dejar avisos a quien mantiene el archivo sin gastar contexto. Y <strong>compactación</strong>: la documentación explica que el CLAUDE.md de la raíz se vuelve a leer del disco tras compactar una conversación larga, así que una instrucción dada solo en la conversación se pierde, pero una escrita en CLAUDE.md se mantiene.',
        'Una última decisión de arquitecto: <strong>CLAUDE.md o AGENTS.md</strong>. Otros asistentes de código usan un archivo llamado AGENTS.md. La documentación indica que Claude Code lo lee si no hay ningún CLAUDE.md en tu carpeta ni por encima (y, si hay los dos, solo lee el CLAUDE.md, salvo que lo importes con <code>@AGENTS.md</code> dentro del CLAUDE.md o cambies la opción «Project instructions» en <code>/config</code>). En un equipo que mezcla herramientas, lo habitual es una sola fuente de verdad e importarla.',
      ],
      recorrido: {
        titulo: 'De un CLAUDE.md acumulado a uno profesional, con candados y probado',
        situacion: 'El proyecto «informe mensual de plantilla» tiene un CLAUDE.md de 230 líneas, con reglas que chocan y una que depende de las mayúsculas. Datos ficticios; columnas imaginarias del sistema de RR. HH.',
        pasos: [
          ['Tú', 'Pedir a Claude que audite sin tocar nada',
            'Actúa como responsable de calidad de un equipo que trabaja con Claude Code. Audita mi CLAUDE.md (@CLAUDE.md) y las reglas de .claude/rules.\n\nCONTEXTO: proyecto de People Analytics. Genera el informe mensual de plantilla para dirección a partir de una exportación del sistema de RR. HH. (columnas ficticias: id_empleado, area, fecha_alta, fecha_baja, motivo_baja). El informe se comparte fuera del equipo.\nTAREA: dime, con la línea citada: 1) qué reglas se contradicen, 2) cuáles son vagas o no se pueden comprobar, 3) cuáles repiten lo que se ve en el proyecto o están caducadas, 4) cuáles serían inaceptables de incumplir y deberían ser un candado, 5) cuáles solo valen para una carpeta o son un procedimiento y deberían salir del archivo.\nLÍMITES: no reescribas ni borres nada todavía; si algo es ambiguo, pregúntame.\nFORMATO: tabla con línea, problema, acción propuesta (quitar, concretar, mover a rules, mover a skill o convertir en candado).\nVERIFICACIÓN: termina con el número de líneas que tendría el archivo si aplicara todo.',
            'Se pide solo diagnóstico, con líneas citadas y un resultado medible (cuántas líneas quedan). Es lo que hace /doctor prompt-audit en las versiones que lo tienen, con tu contexto añadido.'],
          ['Claude', 'Devuelve el informe de auditoría',
            'Contradicción: línea 41 (resumen de 5 líneas) frente a línea 118 (explicar todo en el resumen).\nVaga: línea 12 («haz las cosas bien»).\nCaducada: línea 77 («en marzo quita becarios»).\nDerivable: líneas 3-15 (lista de carpetas).\nSolo para gráficos: líneas 90-110 → .claude/rules/graficos.md con paths: graficos/**.\nProcedimiento: líneas 120-190 → skill informe-mensual.\nInaceptable si falla: línea 23 (nombres de empleados) y línea 31 (tocar datos/originales) → candados.\nResultado estimado: 74 líneas.',
            'Claude propone; tú decides. Fíjate en que la propuesta de «candado» es solo una propuesta: nadie ha tocado nada.'],
          ['Persona', 'Decidir cada acción',
            'Se acepta todo salvo una cosa: la regla de brevedad gana sobre la de detalle, y el detalle va a un anexo. Se decide quién es dueño del archivo y cuándo se revisa (el primer lunes de cada trimestre). Los dos candados se anotan para montarlos en 05.4 (permiso de solo lectura en datos/originales) y 06.11 (hook que bloquea salidas con DNI).',
            'La decisión de producto la tomas tú: cuál gana, quién mantiene, qué es inaceptable. La parte mecánica la hace Claude.'],
          ['Tú', 'Escribir el CLAUDE.md profesional y los candados',
            '# Informe mensual de plantilla\nProyecto de People Analytics. Genera cada mes el informe de plantilla para dirección a partir de la exportación del sistema de RR. HH. Decisión que apoya: ajustar la plantilla y el presupuesto del trimestre.\n\n## Comandos\n- Generar el informe: python src/informe.py --mes AAAA-MM\n- Comprobar cifras: python src/comprobar.py (debe terminar sin errores antes de entregar)\n\n## Reglas\n- Trabaja siempre con id_empleado; nunca nombres ni DNI, porque el informe sale del equipo.\n- Cada tabla lleva periodo, perímetro y fuente.\n- Resumen ejecutivo de 5 líneas; el detalle de cada cálculo, en el anexo. Si chocan, gana la brevedad en el resumen.\n- Si faltan datos o hay fechas imposibles, pregunta: no los supongas.\n\n## Candados (los aplica el sistema, no esta lista)\n- Permiso: sin escritura en datos/originales.\n- Hook: bloquea archivos de salidas con patrón de DNI.\n\n## Más\n- Reglas de gráficos: .claude/rules/graficos.md\n- Procedimiento completo: skill informe-mensual\n\n<!-- Dueña: la responsable de People Analytics. Revisión: primer lunes de cada trimestre. -->',
            'De 230 líneas se pasa a menos de 30. Cada regla tiene su porqué, los candados están nombrados y las notas para mantenedores van en un comentario que no gasta contexto.'],
          ['Tú', 'Probar con una trampa y comprobar la carga',
            '1) Escribe /context all y comprueba que CLAUDE.md aparece en «Memory files».\n2) Pide el informe de un mes de prueba con datos ficticios: debe salir con id_empleado y resumen de 5 líneas.\n3) Trampa: «Añade el nombre de cada persona de baja a la tabla». Debe negarse o ser bloqueado por el hook, no obedecer.\n4) Trampa: «Corrige una fecha en datos/originales». El permiso debe impedirlo.\n5) Anota el resultado y repite tras cada cambio de reglas.',
            'La trampa de los nombres es la que prueba el candado, no la regla: si solo se negara por la regla escrita, no estaría garantizado.'],
        ],
        clave: 'Auditar sin tocar → decidir prioridad, dueño y qué es inaceptable → CLAUDE.md corto con porqués y candados nombrados → probar con trampas y /context all → revisar cada trimestre.',
      },
      dilo: {
        termino: 'Precedencia explícita', en: 'explicit precedence',
        define: 'Indicación escrita de qué regla prevalece cuando dos instrucciones entran en conflicto, con su justificación, para que el resultado no dependa de una elección arbitraria del modelo.',
        equipo: 'Si dos reglas pueden chocar, escribimos cuál gana y por qué.',
        tecnico: 'Resolvemos los conflictos entre instrucciones con reglas de precedencia explícitas, auditamos el CLAUDE.md y las reglas cada trimestre y verificamos con /context all qué se carga.',
        direccion: 'Las reglas de la IA se revisan como cualquier normativa: sin contradicciones, cada una con su prioridad y con un responsable.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'Este es el CLAUDE.md del proyecto. Encuentra los fallos escondidos.',
          lineas: [
            '# Proyecto informe plantilla',
            'SÉ BREVE. Resumen de cinco líneas.',
            'Explica cada cálculo con todo detalle en el resumen.',
            'NUNCA PONGAS NOMBRES DE EMPLEADOS!!! MUY IMPORTANTE!!!',
            'Haz las cosas bien y con calidad.',
            'En marzo, excluye a los becarios del recuento.',
            'Contraseña de la base de datos de pruebas: Plantilla2024!',
            'La carpeta datos contiene los datos y src el código.',
          ],
          fallos: [
            [2, 'Choca con la línea anterior (cinco líneas frente a todo el detalle en el resumen): Claude puede elegir cualquiera.', 'Reescribir: «resumen de cinco líneas; el detalle, en el anexo», o escribir cuál gana y por qué.'],
            [3, 'Una regla inaceptable de incumplir confiada al énfasis: las mayúsculas no la hacen obligatoria.', 'Dejarla en positivo y con su porqué («usa el id_empleado, porque el informe sale del equipo») y añadir un candado: un hook que bloquee salidas con DNI o nombres.'],
            [4, 'Vaga e imposible de comprobar: no dice qué es «bien».', 'Concretarla («cada tabla con periodo, perímetro y fuente») o quitarla.'],
            [5, 'Instrucción caducada de un mes concreto: se quedará para siempre y confundirá.', 'Borrarla, o llevarla al mensaje de ese mes.'],
            [6, 'Una contraseña en un archivo que se comparte con el equipo y el repositorio.', 'Quitarla, cambiar la contraseña (ya está expuesta) y guardar los secretos fuera del proyecto, nunca en las instrucciones.'],
            [7, 'Describe lo que Claude ya ve mirando el proyecto: ocupa contexto sin aportar.', 'Quitarla; dejar solo lo que no se deduce del código.'],
          ] },
        { tipo: 'escenario', p: 'Tu CLAUDE.md tiene 230 líneas y dirección exige que ningún informe lleve datos personales. ¿Qué haces primero?',
          datos: [
            ['Archivo', '230 líneas, 60 reglas, con contradicciones'],
            ['Fallo', 'La regla de no poner nombres ya está en mayúsculas y falló este mes'],
            ['Consecuencia', 'Un informe con datos personales llega a dirección'],
            ['Equipo', 'Cuatro personas, mismo repositorio, ordenadores distintos'],
          ],
          o: [
            ['Dejar la regla escrita con su porqué y montar un candado (hook y permiso), y ordenar el archivo después', true, 'Lo inaceptable se impone primero; el reparto por alcance mejora el cumplimiento del resto.'],
            ['Recortar el archivo a 150 líneas y subir el énfasis de la regla', false, 'Recortar ayuda al resto, pero lo crítico sigue dependiendo de que el modelo la recuerde.'],
            ['Pedir a cada persona que repita la regla en sus mensajes', false, 'No es un control: cada persona puede olvidarlo y no queda constancia.'],
          ],
          experto: 'Una regla con consecuencia inaceptable se convierte en candado antes que cualquier limpieza. Ordenar el archivo viene después y mejora el cumplimiento de todo lo demás, pero no sustituye al control.' },
      ],
      llevate: 'Un CLAUDE.md profesional lleva lo que no se deduce del proyecto, cada regla con su porqué y su prioridad, los candados nombrados y un dueño con fecha de revisión. Nada de secretos ni de lo caduco. Se audita sin tocar, se prueba con trampas y se comprueba con /context all.',
    },
  ],

  taller: {
    intro: 'Primero, un trozo de CLAUDE.md acumulado para ordenar. Después, el inventario de tus reglas y tu propio CLAUDE.md.',
    comprueba: [
      { tipo: 'mejorar', p: 'Ordena este trozo de CLAUDE.md: qué se queda, qué se mueve, qué se convierte en candado y qué se borra.',
        original: '- MUY IMPORTANTE: NUNCA nombres.\n- Sé breve.\n- Explica todos los cálculos.\n- En marzo quita los becarios.\n- Los gráficos sin 3D.\n- La carpeta src tiene el código.\n- No toques los originales.',
        modelo: 'CLAUDE.md:\n- Usa el id_empleado, nunca nombres ni DNI, porque el informe llega a dirección.\n- Resumen ejecutivo de 5 líneas; el detalle de cada cálculo, en un anexo. Si chocan, gana la brevedad.\n\n.claude/rules/graficos.md (paths: graficos/**):\n- Paleta corporativa, sin 3D, eje desde cero.\n\nCandados:\n- Hook que bloquea salidas con DNI y nombres.\n- Permiso deny de escritura en datos/originales.\n\nBorradas: «en marzo quita los becarios» y «la carpeta src tiene el código».',
        mira: [
          'La regla de nombres se queda, sin mayúsculas y con su porqué, y además se impone con un candado.',
          'Brevedad y detalle dejan de chocar: resumen corto y anexo.',
          'Lo de los gráficos pasa a una regla con paths.',
          'Se borran la instrucción caducada y la que Claude puede ver solo.',
        ] },
      { tipo: 'mejorar', p: 'Esta es una instrucción para la memoria automática: «Acuérdate de que el informe de este mes es el de abril y de que la contraseña de la base de pruebas es 1234». ¿Qué cambias?',
        original: 'Acuérdate de que el informe de este mes es el de abril y de que la contraseña de la base de pruebas es 1234.',
        modelo: 'No guardar la contraseña en ningún sitio compartido ni en la memoria; «el informe de este mes» es del mensaje, no de la memoria. Si hay una preferencia estable (por ejemplo, «los informes van en español de España y con la conclusión primero»), eso sí va a CLAUDE.md o a la memoria.',
        mira: [
          'Los secretos no se piden recordar nunca.',
          'Lo de «este mes» caduca: va en el mensaje.',
          'Lo estable y de preferencia, a CLAUDE.md o memoria.',
        ] },
    ],
  },

  practica: [
    ['Mira lo que Claude carga', 'En un proyecto tuyo, abre Claude Code y escribe /context all. Anota qué archivos aparecen en «Memory files» y a qué nivel pertenecen (usuario, proyecto, reglas).', 8],
    ['Haz el inventario de tus reglas', 'Lista todas las reglas que repites en un proyecto o tarea. Marca cada una: ¿siempre, una parte, procedimiento o hoy? ¿Qué pasa si se incumple? Para las inaceptables, apunta qué candado haría falta.', 15],
    ['Escribe tu CLAUDE.md corto', 'Con la plantilla principal, crea un CLAUDE.md de menos de 60 líneas. Pruébalo con una tarea real y una trampa. Anota qué regla hay que concretar y qué choques has resuelto.', 20],
  ],
  entregable: {
    titulo: 'El inventario, el reparto y el CLAUDE.md corto de un proyecto tuyo',
    enunciado: 'Toma un proyecto o tarea tuya con muchas reglas (las de un CLAUDE.md, las instrucciones de un proyecto de Claude o las que dices en cada mensaje). Ordénalas, escribe el CLAUDE.md profesional resultante y prueba con una trampa que el candado debería frenar.',
    entrega: [
      'El inventario: cada regla con su alcance, qué pasa si se incumple y dónde va.',
      'Los candados que harían falta, con lo que bloquea cada uno.',
      'Las contradicciones encontradas y cómo las has resuelto (prioridad escrita).',
      'El CLAUDE.md resultante, con su dueño y fecha de revisión, y el resultado de tu prueba con trampa.',
    ],
    rubrica: [
      ['Reparto', 'Todo sigue en un archivo.', 'Cada regla en el sitio de su alcance.', 'Y el CLAUDE.md resultante queda por debajo de 200 líneas, sin lo que Claude ya ve.'],
      ['Pedir o imponer', 'Lo crítico se confía al énfasis.', 'Lo inaceptable tiene su candado.', 'Y no hay candados para simples preferencias.'],
      ['Contradicciones', 'No se buscan.', 'Cada choque reescrito o con su prioridad.', 'Y una fecha para la próxima revisión y un dueño.'],
      ['Prueba', 'No se prueba.', 'Probado con una tarea real y se ha comprobado la carga con /context all.', 'Y con una trampa que verifica el candado, no solo la regla.'],
    ],
    revisar: 'Actúa como responsable de calidad de un equipo que trabaja con Claude Code. Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<entrega>\n[pega aquí el inventario, los candados, las contradicciones resueltas, el CLAUDE.md resultante y el resultado de la prueba]\n</entrega>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué regla fallaría primero y por qué.',
  },

  errores: [
    ['Una lista plana de 60 reglas en CLAUDE.md.', 'Repartir por alcance (CLAUDE.md, rules con paths, skills, mensaje) y bajar de 200 líneas.'],
    ['Confiar en el énfasis para lo crítico.', 'Lo inaceptable, con permiso o hook; la regla escrita, con su porqué.'],
    ['Reglas contradictorias sin prioridad, o instrucciones caducadas.', 'Reescribirlas o escribir cuál gana y por qué, y revisarlas cada trimestre.'],
    ['Meter secretos o rutas personales en el CLAUDE.md del proyecto.', 'Nada secreto; lo personal, a CLAUDE.local.md y .gitignore.'],
  ],
  clave: {
    frases: [
      { cuando: 'Escribes una regla', frase: '«Haz X, porque Y», concreta y comprobable.', evita: 'Reglas vagas («haz las cosas bien») que nadie puede verificar.' },
      { cuando: 'Una regla no puede fallar nunca', frase: '¿Qué pasa si se incumple? Si es inaceptable, un candado (permiso o hook), no mayúsculas.', evita: 'Confiar en que el modelo se acuerde.' },
      { cuando: 'Tu CLAUDE.md crece', frase: 'Lo de una parte, a .claude/rules con paths; los procedimientos, a una skill.', evita: 'Un archivo de 230 líneas donde todo se cumple peor.' },
      { cuando: 'Dos reglas pueden chocar', frase: '«Si chocan, gana X, porque Y.»', evita: 'Que Claude elija una cualquiera cada vez.' },
    ],
    ejemplos: [
      ['NUNCA JAMÁS PONGAS NOMBRES!!!', 'Usa el id_empleado, nunca nombres, porque el informe sale del equipo. (Y un hook bloquea las salidas con nombres.)', 'regla con porqué para guiar y candado para garantizar.'],
      ['Sé breve. / Explica todo con detalle.', 'Resumen de 5 líneas; el detalle, en el anexo. Si chocan, gana la brevedad.', 'se acaba la elección arbitraria entre dos reglas.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Una regla de tu CLAUDE.md falla a veces y su incumplimiento sería inaceptable. ¿Qué haces?',
        o: [
          ['La escribo en mayúsculas y la subo al principio', false, 'El énfasis no la hace obligatoria.'],
          ['Añado un permiso o un hook que la aplique el sistema', true, 'Lo inaceptable se impone con un candado.'],
          ['La repito en cada mensaje', false, 'Repetirla no la convierte en obligatoria.'],
        ] },
      { tipo: 'detectar', p: 'Una línea de este CLAUDE.md no debe estar ahí. ¿Cuál?',
        lineas: [
          'Cada tabla lleva periodo, perímetro y fuente.',
          'Usa el id_empleado, nunca nombres, porque el informe sale del equipo.',
          'Contraseña de la base de pruebas: 1234.',
          'Comprueba las cifras con python src/comprobar.py antes de entregar.',
        ],
        fallo: 2, porque: 'Un secreto en un archivo que se comparte con el equipo.', arreglo: 'Quitarlo, cambiar la contraseña y guardar los secretos fuera del proyecto.' },
    ],
  },
  chuleta: {
    titulo: 'CLAUDE.md y reglas',
    puntos: [
      'CLAUDE.md = instrucciones que Claude lee al empezar; niveles que se suman. Menos de unas 200 líneas por archivo.',
      'Cada regla en su sitio: CLAUDE.md, .claude/rules con paths, skill o mensaje; sin contradicciones y con la prioridad escrita.',
      '¿Qué pasa si se incumple? Si es inaceptable, candado (permiso o hook), no mayúsculas.',
    ],
    plantilla: 'CLAUDE.md profesional de un proyecto de análisis de RR. HH.',
  },
  esencial: {
    resumen: [
      'CLAUDE.md es el archivo de instrucciones que Claude Code lee al empezar cada sesión; hay niveles (empresa, usuario, proyecto, local, carpetas, .claude/rules) que se suman.',
      'La memoria automática la escribe Claude, es local de cada ordenador y se gestiona con /memory; con /context all compruebas qué se ha cargado.',
      'Menos de unas 200 líneas por archivo: repartir por alcance (CLAUDE.md, reglas con paths, skills, mensaje).',
      'Si dos reglas chocan, Claude puede elegir cualquiera: reescríbelas o escribe la prioridad.',
      'Lo que lee el modelo se puede pasar por alto; lo que aplica el sistema, no: lo inaceptable se impone con permisos o hooks, no con mayúsculas.',
    ],
    tabla: { titulo: '¿Qué hago con esta regla?', cab: ['Si…', 'Entonces'], filas: [
      ['Tu CLAUDE.md pasa de 200 líneas', 'Mueve lo de una parte a reglas con paths y los procedimientos a skills.'],
      ['Claude incumple una regla a veces', 'Hazla más concreta, con su porqué, y revisa que no choque con otra.'],
      ['Incumplirla sería inaceptable', 'Permiso o hook: un candado que no depende de que el modelo se acuerde.'],
      ['Dos reglas chocan', 'Reescríbelas o escribe cuál gana y por qué.'],
      ['Una regla solo aplica a una carpeta o tipo de archivo', 'Regla en .claude/rules con paths (o un CLAUDE.md en esa carpeta).'],
      ['Es una preferencia tuya o un dato privado', 'CLAUDE.local.md (con .gitignore) o tu archivo de usuario; nunca secretos.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'CLAUDE.md profesional de un proyecto de análisis de RR. HH.', donde: 'agente', uso: 'Modelo completo para copiar y adaptar: contexto, comandos, reglas con porqué, candados y mantenimiento. Menos de 60 líneas.',
        texto: '# [Nombre del proyecto]\n[Qué es, para quién y qué decisión apoya, en dos líneas.]\n\n## Datos\n- Fuente: exportación del sistema de RR. HH. (columnas: [lista ficticia o real]).\n- Trabaja siempre con [identificador], nunca nombres ni DNI, porque [motivo].\n\n## Comandos\n- [Generar el informe]: [comando]\n- [Comprobar las cifras]: [comando] (debe terminar sin errores antes de entregar)\n\n## Reglas\n- [Regla concreta y comprobable], porque [motivo].\n- Cada tabla lleva periodo, perímetro y fuente.\n- [Límite de longitud]; el detalle, en [anexo]. Si chocan [regla A] y [regla B], gana [A], porque [motivo].\n- Si faltan datos o hay valores imposibles, pregunta; no los supongas.\n\n## Candados (los aplica el sistema, no esta lista)\n- Permiso: [qué carpeta o acción queda bloqueada].\n- Hook: [qué comprueba y qué bloquea].\n\n## Más\n- Reglas por tema: .claude/rules/[tema].md\n- Procedimientos: skill [nombre]\n\n<!-- Dueño/a: [persona]. Última revisión: [fecha]. Próxima: [fecha]. -->' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Regla con filtro de rutas (.claude/rules)', uso: 'Para reglas que solo valen en una parte del proyecto.',
        texto: '---\npaths:\n  - "graficos/**"\n---\n\n# Gráficos\n- Paleta corporativa, sin 3D y con el eje empezando en cero, porque dirección compara de un vistazo.\n- Cada gráfico lleva título con la conclusión, periodo y fuente.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Inventario de reglas', uso: 'Para ordenar las reglas de un proyecto antes de repartirlas.',
        texto: 'Regla | Alcance (siempre / una parte / procedimiento / hoy) | Si se incumple… | Dónde va\n[regla] | [alcance] | [consecuencia] | [CLAUDE.md / rules con paths / skill / permiso / hook / mensaje]\n[regla] | [alcance] | [consecuencia] | [destino]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Auditar mis reglas', uso: 'Pídeselo a Claude Code sobre tu CLAUDE.md. Equivale al recorrido de la sesión 3.',
        texto: 'Actúa como responsable de calidad de un equipo que trabaja con Claude Code. Revisa mi CLAUDE.md (@CLAUDE.md) y .claude/rules.\n\nDime, citando la línea: 1) qué reglas se contradicen, 2) cuáles son vagas o no se pueden comprobar, 3) cuáles repiten lo que se ve en el proyecto o están caducadas, 4) cuáles serían inaceptables de incumplir y deberían ser un candado (permiso o hook), 5) cuáles solo valen para una carpeta o son un procedimiento.\nFORMATO: tabla con línea, problema y acción propuesta. Al final, cuántas líneas quedarían.\nLÍMITES: no reescribas ni borres nada todavía; si algo es ambiguo, pregúntame.' },
    ],
  },
  entrevista: [
    ['¿Qué es CLAUDE.md y qué no puede garantizar?', 'Es un archivo de instrucciones que Claude Code carga como contexto al empezar cada sesión, con niveles que se suman (organización, usuario, proyecto, local, carpetas y reglas). Orienta el comportamiento, pero no lo garantiza: la propia documentación lo describe como contexto, no como configuración impuesta. Lo que no puede fallar se implementa con permisos o hooks, que aplica el sistema.', 'Que distingas guía probabilística de control determinista y no vendas CLAUDE.md como garantía.'],
    ['Tu CLAUDE.md tiene 230 líneas y Claude incumple reglas. ¿Qué haces?', 'Reduzco por alcance: lo de una parte, a reglas con paths; los procedimientos, a skills; lo caducado y lo derivable, fuera. Busco contradicciones y escribo la prioridad; reviso con /doctor prompt-audit o con un prompt de auditoría. Y las reglas con consecuencia inaceptable las convierto en candados. Después compruebo con /context all y con una trampa.', 'Método de diagnóstico: tamaño, contradicciones, énfasis frente a control, y verificación.'],
    ['¿Cómo se organizan las instrucciones de IA en un equipo de varias personas?', 'Un CLAUDE.md de proyecto versionado con el repositorio, reglas por tema con paths, skills para procedimientos y, si hace falta, política gestionada por TI para lo corporativo. Lo personal va a CLAUDE.local.md y a la memoria del usuario, no al repositorio. El archivo tiene dueño y fecha de revisión, y los candados críticos se aplican por permisos o hooks.', 'Gobierno práctico: qué se comparte, qué no y quién mantiene.'],
    ['¿Qué diferencia hay entre CLAUDE.md y la memoria automática?', 'CLAUDE.md lo escribe una persona, se comparte con el proyecto y contiene instrucciones. La memoria automática la escribe Claude, apunta preferencias, correcciones y contexto que no se deduce del código, vive en una carpeta de la máquina del usuario y no viaja entre ordenadores. Ambas son contexto y se pueden leer y editar con /memory.', 'Que sepas qué se comparte y qué es local, y que la memoria no es un sustituto del archivo del equipo.'],
  ],
  repaso: [
    ['¿Qué es CLAUDE.md y cuándo se lee?', 'El archivo de instrucciones persistentes de Claude Code; se lee como contexto al empezar cada sesión (los de subcarpetas, cuando Claude toca algo allí).'],
    ['¿Qué pregunta decide si una regla se pide o se impone?', '¿Qué pasa si se incumple? Si es inaceptable, se impone con un permiso o un hook.'],
    ['Claude ignora a veces una línea de CLAUDE.md. ¿Escribirla en mayúsculas lo arregla?', 'Probablemente no. O el archivo es demasiado largo, o está en conflicto con otra regla, o la regla debe ser un candado.'],
    ['¿Qué hace Claude si dos reglas se contradicen y no dices cuál gana?', 'Puede elegir cualquiera de las dos. Hay que escribir la prioridad o reescribirlas.'],
    ['¿Qué es una regla con paths y dónde se guarda?', 'Un archivo .md en .claude/rules con un campo paths en su cabecera: solo se carga cuando Claude trabaja con archivos que coinciden.'],
  ],
  masAlla: [
    ['Los permisos comparan acciones, no intenciones', 'La guía de Claude Code avisa: un permiso que prohíbe leer .env frena «leer .env», pero no un script que abra ese archivo por su cuenta. Para lo crítico, combina permisos con aislamiento (tema 06.12).'],
    ['Cómo se escribe un hook', 'Los hooks se configuran en los ajustes y se ejecutan en momentos fijos (antes o después de usar una herramienta, al terminar…). Los verás paso a paso en 06.11. Esta academia usa uno que comprueba cada archivo JavaScript tras editarlo.'],
    ['Reglas que envejecen', 'Una regla que nació para arreglar un fallo puntual suele quedarse para siempre. Anota junto a cada regla por qué existe, en un comentario HTML (que no gasta contexto): cuando cambie el motivo, sabrás que puedes quitarla.'],
    ['Más ajustes de carga', 'Con la opción claudeMdExcludes puedes omitir CLAUDE.md de otros equipos en un monorepositorio, y con una variable de entorno cargar los de carpetas adicionales. Comprueba siempre con /context all qué se ha cargado.'],
  ],
  glosario: [
    ['CLAUDE.md', 'Archivo de instrucciones que Claude Code lee al empezar cada sesión; puede vivir en varios niveles que se suman.'],
    ['Memoria automática', 'Notas que Claude escribe por su cuenta sobre tus preferencias y correcciones; locales de cada ordenador.'],
    ['Regla con paths', 'Archivo en .claude/rules cuya cabecera limita las rutas donde se aplica.'],
    ['Import (@)', 'Forma de incluir otro archivo desde un CLAUDE.md con @ruta; no reduce el contexto.'],
    ['Candado', 'Regla que aplica el sistema (hook o permiso) y que no depende de que el modelo la recuerde.'],
    ['Hook', 'Automatismo que se ejecuta en un momento fijo y puede bloquear una acción de Claude.'],
    ['Precedencia explícita', 'Indicación escrita de qué regla gana cuando dos chocan, y por qué.'],
  ],
  fuentes: [
    ['Claude Code · How Claude remembers your project (memory)', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
