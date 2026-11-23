// Pilar 01, lección "Compartir en la empresa: git en local, SharePoint y lo que permite IT" (formato v4)
// Caso: el Copiloto en una empresa con Microsoft 365 (SharePoint, Teams, OneDrive) y sin GitHub permitido para proyectos internos.
// Idea central: git no es GitHub. Cada cosa vive en su sitio: el método con el código, los datos en el almacenamiento aprobado, los entregables donde los lee el equipo.

(function () {
  const { encargo, apartado, caja, codigo, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, dondeVa, recamara } = window.Piezas;

  // ---------- Dónde vive cada cosa ----------
  const LUGARES = [
    { id: 'metodo', donde: 'El método', ruta: 'C:\\proyectos\\people-analytics (con git en local)', quien: 'Código, CLAUDE.md, skills, prompts, docs.', cuando: 'En tu disco, fuera de carpetas sincronizadas. git guarda el historial sin salir del ordenador.' },
    { id: 'datos', donde: 'Los datos', ruta: 'SharePoint · biblioteca “RR. HH. – Datos People Analytics”', quien: 'Exportaciones de People Connect, con acceso solo para quien deba verlas.', cuando: 'No se copian al proyecto: el proyecto apunta a ellos con una ruta en .env.' },
    { id: 'publicado', donde: 'Lo publicado', ruta: 'SharePoint · “Copiloto/versiones”', quien: 'Un .zip del método por versión (sin datos ni .env).', cuando: 'Es como lo recibe Marta. Cada versión con fecha y una nota de cambios.' },
    { id: 'entregables', donde: 'Los entregables', ruta: 'Teams · canal del equipo o SharePoint “Informes”', quien: 'El informe del cierre, agregado.', cuando: 'Donde dirección y el equipo ya leen las cosas.' },
    { id: 'secretos', donde: 'Los secretos', ruta: '.env en cada ordenador', quien: 'Claves de API, rutas personales.', cuando: 'Nunca se comparten por Teams ni por correo: cada persona tiene el suyo.' },
  ];

  // ---------- Recámara de prompts ([[frase|id]] = vocabulario de js/datos/glosario.js) ----------
  const RECAMARA = [
    {
      id: 'compartir-plan',
      titulo: 'Plan para compartir un proyecto dentro de la empresa',
      cuando: 'Una compañera tiene que usar tu proyecto y no podéis usar GitHub.',
      texto: `En mi empresa tenemos {{SharePoint, Teams y OneDrive}}; no podemos usar GitHub para proyectos internos y {{no sé si hay / hay}} servidor de código. Los datos de People Connect son personales y viven en una biblioteca de SharePoint con [[mínimo privilegio|minimo-privilegio]]: solo accede quien lo necesita.

Propón cómo compartir este proyecto con {{QUIÉN}}: dónde vive el código, dónde los datos, cómo le llega cada [[versión publicable|version-publicable]] y cómo me devuelve sus cambios.

[[Restricciones no negociables|restriccion]]: los datos no se copian al proyecto ni viajan en ninguna versión ([[apunta, no copies|apuntar]]); nada en cuentas personales; las claves no se comparten.

Devuelve el circuito en pasos numerados y, aparte, las preguntas que debo hacer a IT antes de montarlo. No cambies nada todavía.`,
    },
    {
      id: 'compartir-desacoplar',
      titulo: 'Desacoplar rutas y datos del código',
      cuando: 'El proyecto solo funciona en tu ordenador, o tiene rutas como C:/Users/tu-nombre escritas dentro.',
      texto: `Revisa src/ y [[desacopla la configuración del código|desacoplar]]: cualquier ruta de mi ordenador, nombre de carpeta de SharePoint o parámetro que cambie entre personas pasa a .env.

Crea un .env.ejemplo con cada variable, una línea que explique qué poner y ningún valor real. Los datos se leen desde RUTA_DATOS: [[apunta, no copies|apuntar]].

[[Criterio de aceptación|aceptacion]]: con los datos ficticios, el proceso da las mismas cifras que antes del cambio, y una búsqueda de "C:/Users" en src/ no devuelve nada.`,
    },
    {
      id: 'compartir-version',
      titulo: 'Preparar una versión para el equipo',
      cuando: 'Cada vez que quieras que otra persona use la última versión del método.',
      texto: `Prepara una [[versión publicable|version-publicable]] del proyecto: un zip sin datos/, sin .env y sin .git, llamado {{nombre_AAAA-MM-DD}}.zip, con un CAMBIOS.md que diga qué cambia, por qué y qué tiene que hacer quien lo instale.

Antes de crearlo, lista todos los archivos que entrarían y aplica [[minimización de datos|minimizacion]]: señala cualquiera con datos de personas, claves o rutas personales. No lo crees hasta que lo confirme.

Para la [[trazabilidad|trazabilidad]], anota en CAMBIOS.md el commit del que sale la versión.`,
    },
    {
      id: 'compartir-it',
      titulo: 'Resumen del proyecto para IT y protección de datos',
      cuando: 'Antes de que el proyecto use datos reales, o cuando IT pregunte qué es eso que estás montando.',
      texto: `Redacta una página para IT y para la persona de protección de datos sobre {{PROYECTO}}, en lenguaje no técnico:

- Qué hace y qué decisión apoya.
- Qué datos usa, de dónde salen y dónde viven ([[mínimo privilegio|minimo-privilegio]]: quién accede y por qué).
- Qué ve la IA y qué no ([[minimización de datos|minimizacion]]), y qué controles lo garantizan.
- Cómo se comparte con el equipo y cómo se registra cada cambio ([[trazabilidad|trazabilidad]]).
- Lo que necesito que me confirmen.

No exageres los controles: si algo aún no está montado, dilo.`,
    },
  ];

  // ---------- 1 · Míralo ----------
  const SESION = {
    id: 'compartir-sesion',
    titulo: 'Conectar el Copiloto con los datos de SharePoint',
    situacion: 'El proyecto people-analytics ya tiene su estructura. Las exportaciones reales de People Connect están en una biblioteca de SharePoint sincronizada en tu portátil. Primer intento, y cómo se corrige.',
    turnos: [
      { de: 'tu', t: 'Copia la exportación de octubre de la carpeta de SharePoint a datos/crudos/ y calcula la rotación.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Copy …\\Empresa\\RRHH - Datos People Analytics\\Exportacion_2026-10.xlsx → datos/crudos/</p><p>Rotación voluntaria de octubre: 3,1 %.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Funciona, pero ahora hay dos copias de datos personales: la de SharePoint, con sus permisos, y una en tu disco que no controla nadie. Si mañana comprimes el proyecto para Marta, viaja dentro. Los datos no se mueven al proyecto: el proyecto apunta a donde viven.' },
      { de: 'tu', t: 'Borra la copia de datos/crudos/.\nLos datos se quedan en SharePoint. Crea un .env con RUTA_DATOS apuntando a la carpeta sincronizada, haz que src/ lea las exportaciones desde esa ruta y añade a CLAUDE.md: "Los datos reales viven en SharePoint (RUTA_DATOS en .env). Nunca se copian al proyecto."' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Delete datos/crudos/Exportacion_2026-10.xlsx\n● Write .env  (RUTA_DATOS=C:\\Users\\…\\RRHH - Datos People Analytics)\n● Write .env.ejemplo  (RUTA_DATOS=ruta a tu carpeta sincronizada)\n● Edit src/cargar.py · Edit CLAUDE.md</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Un solo sitio para los datos, con los permisos de la empresa. Y .env.ejemplo dice qué tiene que configurar Marta sin enseñarle tu ruta ni ninguna clave.' },
      { de: 'tu', t: 'Ejecuta el cierre con los datos ficticios y comprueba que no cambia nada. Después, ¿hay alguna ruta mía escrita a mano en el código?' },
      { de: 'claude', t: '<p>Cierre con ficticios: mismas cifras que antes. No quedan rutas personales en src/: todo sale de RUTA_DATOS.</p>' },
      { de: 'tu', t: 'Prepara la versión para compartir: un zip del proyecto sin datos/, sin .env y sin .git, con una nota de cambios. Llámalo copiloto_2026-11-19.zip.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Write CAMBIOS.md\n● Create salidas/publicar/copiloto_2026-11-19.zip (34 archivos, 0 de datos)</p><p>Listo para subir a SharePoint, en Copiloto/versiones.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Sin servidor de código, este es el circuito: git en tu ordenador para el historial, y versiones publicadas en SharePoint para el equipo. Cuando seáis más de dos tocando el código, es el momento de pedir a IT un repositorio de empresa.' },
    ],
  };

  // ---------- 2 · Cómo se dice ----------
  const FRASES = {
    titulo: 'Siete frases para trabajar con datos de la empresa',
    intro: 'Lo que le dices a Claude Code cuando el proyecto vive en la empresa y no en GitHub.',
    frases: [
      { idea: 'Que los datos no se muevan', frase: 'Los datos reales viven en SharePoint (RUTA_DATOS en .env). No los copies al proyecto: léelos desde esa ruta.', nota: 'Una copia más es un sitio más sin permisos de la empresa.' },
      { idea: 'Que no haya rutas tuyas en el código', frase: 'Revisa src/: ¿hay alguna ruta de mi ordenador escrita a mano? Pásalas a .env y crea un .env.ejemplo sin valores reales.' },
      { idea: 'Historial sin salir del ordenador', frase: 'Inicializa git en este proyecto, en local. No añadas ningún remoto.', nota: 'git funciona sin GitHub: el historial se queda en tu disco.' },
      { idea: 'Preparar una versión para el equipo', frase: 'Prepara un zip del proyecto para compartir: sin datos/, sin .env y sin .git, con una nota de cambios en CAMBIOS.md. Enséñame la lista de archivos antes de crearlo.' },
      { idea: 'Comprobar que no se cuela nada', frase: 'Lista todos los archivos del zip y dime si alguno contiene datos de personas, claves o rutas personales.' },
      { idea: 'Recibir una versión de un compañero', frase: 'He descomprimido la versión de Marta en otra carpeta. Compárala con mi proyecto y dime qué ha cambiado en src/ y en .claude/ antes de juntar nada.' },
      { idea: 'Preparar la conversación con IT', frase: 'Resume en una página qué hace el Copiloto, qué datos usa, dónde se guardan y quién accede, para presentárselo a IT y a protección de datos.' },
    ],
  };

  // ---------- 3 · Pruébalo ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const DONDE = {
    secreto: { t: '.env en tu ordenador', git: 'Nunca se comparte.', porque: 'Es un secreto o algo personal (una clave, tu ruta). Cada persona tiene su propio .env; al equipo solo llega .env.ejemplo, sin valores.', ojo: 'Pegar una clave en un chat de Teams la deja en el historial de la empresa: si pasa, se cambia.' },
    datos: { t: 'SharePoint, biblioteca de datos con acceso restringido', git: 'No: ni al repositorio ni dentro del zip.', porque: 'Son datos de personas: viven en el almacenamiento aprobado por la empresa, con sus permisos. El proyecto los lee desde ahí con RUTA_DATOS.', ojo: 'Sincronizar esa biblioteca en tu portátil está bien si la empresa lo permite; copiar el archivo al proyecto, no.' },
    entregable: { t: 'Teams o SharePoint “Informes”', git: 'No hace falta.', porque: 'Es lo que leen otras personas: va donde ya lo buscan, con el historial de versiones de SharePoint.', ojo: 'Antes de subirlo, que esté agregado: ningún grupo de menos de 5 personas.' },
    metodo: { t: 'El proyecto (git en local) y, al publicar, el zip en SharePoint', git: 'Sí, en local.', porque: 'Código, CLAUDE.md, skills y prompts son el método: tienen historial en tu ordenador y llegan al equipo como versión publicada.', ojo: 'Si más de una persona cambia el código a la vez, pedid a IT un repositorio de empresa (Azure DevOps encaja con Microsoft 365).' },
    ficticios: { t: 'El proyecto (datos/ficticios/)', git: 'Sí.', porque: 'Son inventados: viajan con el método para que cualquiera pueda probarlo sin acceso a los datos reales.' },
    project: { t: 'Un Project de Claude.ai', git: 'No aplica.', porque: 'Instrucciones y conocimiento para quien usa Claude en la web: se comparten dentro de la organización si vuestro plan lo permite.', ojo: 'Al conocimiento de un Project, solo documentos sin datos personales.' },
    github: { t: 'No: en la empresa, GitHub personal no', git: '—', porque: 'Un repositorio en tu cuenta personal saca el trabajo de la empresa fuera de sus sistemas, aunque sea privado.', ojo: 'Para un proyecto personal o de cliente propio, GitHub sí. Para tu empresa, lo que diga IT.' },
  };
  const REGLAS = [
    ['github', /github|gitlab|bitbucket/],
    ['secreto', /(clave|contrasena|password|token|api ?key|credencial|secret|\.env|mi ruta)/],
    ['project', /(project de claude|claude\.ai|instrucciones para (el )?equipo en la web)/],
    ['ficticios', /(inventad|ficticio|falso|simulad|de prueba)/],
    ['entregable', /(informe|presentacion|\.pdf|pptx|powerpoint|grafico|comite|direccion|entregable|pbix|panel|dashboard)/],
    ['datos', /(export|people connect|hris|sap|nomina|plantilla real|datos reales|datos de (los )?emplead|salario|bajas|ausencias|excel de)/],
    ['metodo', /(script|\.py|codigo|claude\.md|skill|comando|prompt|pipeline|agente|documentacion|diccionario|readme|plugin|\.claude)/],
  ];
  const RESPONDEDOR = {
    id: 'compartir-donde-vive',
    titulo: '¿Dónde vive esto en la empresa?',
    intro: 'Describe una cosa del proyecto y te digo dónde debe vivir en una empresa con Microsoft 365 y sin GitHub. Funciona por reglas, sin IA; si duda, te da la frase para Claude Code.',
    placeholder: 'Por ejemplo: la exportación de bajas que descargo de People Connect',
    ejemplos: ['La exportación de bajas de People Connect', 'Mi script de limpieza y el CLAUDE.md', 'El informe del cierre para dirección', 'La clave de la API de Claude', 'Subirlo a mi GitHub privado', 'Las instrucciones que usa Marta en Claude.ai'],
    responder(texto) {
      const regla = REGLAS.find(([, re]) => re.test(norm(texto)));
      return regla ? DONDE[regla[0]] : null;
    },
    preguntaClaude: (texto) => `En este proyecto trabajamos con SharePoint y Teams, sin GitHub. ¿Dónde debería vivir "${texto}": en el proyecto con git en local, en SharePoint, en Teams o en .env? ¿Contiene datos personales o secretos? No muevas nada todavía.`,
  };

  const QUIEN = {
    id: 'compartir-quien',
    titulo: 'Cómo se comparte según quién lo usa',
    intro: 'La forma de compartir crece con el número de personas que tocan el método. Elige tu situación.',
    opciones: [
      { id: 'solo', t: 'Solo tú', arbol: `C:\\proyectos\\people-analytics\\   ← git en local
SharePoint\\RR. HH. – Datos\\       ← exportaciones (sincronizada)
Teams · canal People Analytics     ← informes`, cambia: 'git en local te da historial y poder deshacer. Nada más que montar. Copia de seguridad: la versión publicada en SharePoint cada vez que cambies algo importante.', prompt: 'Inicializa git en este proyecto, en local y sin remoto. Comprueba que .env y datos/crudos/ están en el .gitignore y haz el primer commit.' },
      { id: 'marta', t: 'Tú y Marta', arbol: `Tú:    C:\\proyectos\\people-analytics\\  (git local)
Marta: C:\\proyectos\\people-analytics\\  (su copia)
SharePoint\\Copiloto\\versiones\\
  ├── copiloto_2026-11-19.zip
  └── CAMBIOS.md`, cambia: 'Una persona mantiene el método (tú) y publica versiones; la otra lo usa. Si Marta mejora algo, te lo pasa y tú lo integras. Funciona mientras solo una persona cambie el código.', prompt: 'Prepara la versión para Marta: zip sin datos/, .env ni .git, con CAMBIOS.md explicando qué cambia y cómo instalarla. Enséñame la lista de archivos antes de crearlo.' },
      { id: 'equipo', t: 'Todo el equipo', arbol: `Repositorio de empresa (Azure DevOps, pedido a IT)
  └── people-analytics   ← todos con git: ramas y revisiones
SharePoint\\RR. HH. – Datos\\   ← igual que antes
Teams                         ← informes`, cambia: 'Varias personas cambiando el código a la vez: los zips se pisan. Es el momento de pedir a IT un repositorio de empresa. Lo que ya sabes de git sirve igual; cambia el servidor, no la forma de trabajar.', prompt: 'Redacta la petición a IT para un repositorio de código interno para el proyecto Copiloto de People Analytics: para qué es, quién accede, que no contendrá datos personales y por qué no basta con SharePoint.' },
      { id: 'cliente', t: 'Un cliente externo', arbol: `Tu GitHub privado o el repositorio del cliente
  └── copiloto-pyme       ← el método, sin datos
Almacenamiento del cliente   ← sus datos, nunca en tu repositorio`, cambia: 'Fuera de tu empresa, el método es tuyo y GitHub privado vuelve a ser una buena opción. Los datos siguen siendo del cliente y viven en sus sistemas.', prompt: 'Prepara el método del Copiloto como un repositorio independiente para un cliente: sin datos, sin referencias a tu empresa ni a People Connect, con definiciones.md como plantilla para adaptar.' },
    ],
  };

  // ---------- 4 · Arréglalo ----------
  const FALLOS = {
    id: 'compartir-fallos',
    titulo: 'Cómo se comparte hoy el cierre en tu equipo',
    intro: 'Una situación habitual. Pulsa lo que te parezca un riesgo.',
    lineas: [
      { t: 'OneDrive/Escritorio/cierre/        ← proyecto con git dentro', fallo: 'Un repositorio git dentro de una carpeta sincronizada: OneDrive sube y baja a la vez cientos de archivos pequeños de .git, y con dos ordenadores puede romperlo. El proyecto, en una carpeta local; lo que se comparte, publicado aparte.' },
      { t: '  ├── datos/Exportacion_oct.xlsx     ← copia de SharePoint', fallo: 'Una segunda copia de datos personales fuera de la biblioteca con permisos. El proyecto debe leerlos desde SharePoint, no copiarlos.' },
      { t: '  ├── limpiar.py' },
      { t: '  └── config.py   RUTA = "C:/Users/tu-nombre/…"', fallo: 'Una ruta personal escrita en el código: en el ordenador de Marta no funciona, y enseña tu estructura de carpetas. Va a .env, con un .env.ejemplo.' },
      { t: 'git remote → github.com/tu-usuario/cierre', fallo: 'Un proyecto de la empresa en una cuenta personal, aunque sea privada. Fuera, salvo que IT diga otra cosa.' },
      { t: 'Correo: “te paso limpiar_v3_marta.py”', fallo: 'Versiones por correo: nadie sabe cuál es la última. Una versión publicada en SharePoint, con fecha y CAMBIOS.md.' },
      { t: 'Teams: “la clave de la API es sk-ant-…”', fallo: 'Una clave en un chat queda en el historial de la empresa. Se da por comprometida y se cambia; cada persona usa su propio .env.' },
      { t: 'Teams · canal: informe_cierre_2026-10.pdf (agregado)' },
    ],
  };

  const PREGUNTAS_IT = `Preguntas para IT (Copiloto de People Analytics)

1. ¿Puedo usar git en local en mi portátil para versionar código sin datos?
2. ¿Tenemos un servidor de código de empresa (Azure DevOps, GitHub Enterprise…)?
   ¿Cómo se pide un repositorio?
3. ¿Dónde deben vivir las exportaciones de People Connect: qué biblioteca de SharePoint
   y con qué permisos? ¿Se puede sincronizar en el portátil?
4. ¿Hay política sobre extensiones de IA (plugins, servidores MCP, conectores)?
5. ¿Puedo publicar versiones del método (sin datos) en una carpeta de SharePoint
   para que las use mi equipo?
6. ¿A quién aviso si alguna vez un dato personal acaba donde no debe?`;

  const COMENTADO = {
    titulo: 'Pedir a Claude un plan para compartir el proyecto en la empresa',
    encargo: 'Marta tiene que poder hacer el cierre, y no podemos usar GitHub.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Cómo llega el método a Marta y dónde viven los datos, sin salir de los sistemas de la empresa.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué herramientas tenemos (Microsoft 365, sin servidor de código) y qué prohíbe IT. Se lo digo.',
      '<span class="text-white">¿Cómo se verifica?</span> Marta prepara el cierre con la versión publicada sin que yo le explique nada más.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que proponga GitHub o copiar datos “para que sea más fácil”. Lo descarto por escrito.',
    ],
    partes: [
      { etiqueta: 'Contexto y restricciones', texto: 'En mi empresa tenemos SharePoint, Teams y OneDrive. No podemos usar GitHub para proyectos internos y no sé si hay servidor de código. Los datos de People Connect son personales y viven en una biblioteca de SharePoint con acceso restringido.', por: 'Las restricciones reales cambian la arquitectura entera. Sin ellas, Claude propondrá lo estándar: GitHub.' },
      { etiqueta: 'La tarea', texto: 'Propón cómo compartir este proyecto con una compañera que lo usará para hacer el cierre: dónde vive el código, dónde los datos, cómo le llega cada versión y cómo me devuelve sus cambios.', por: 'Las cuatro preguntas cubren el ciclo completo, no solo “cómo se lo paso”.' },
      { etiqueta: 'Lo que no se negocia', texto: 'Los datos no se copian al proyecto ni viajan en ninguna versión. Nada de cuentas personales. Las claves no se comparten.', por: 'Las reglas que protegen a las personas, dichas antes de que Claude diseñe.' },
      { etiqueta: 'Formato', texto: 'Devuelve el circuito en pasos numerados y, aparte, la lista de preguntas que debo hacer a IT antes de montarlo. No cambies nada todavía.', por: 'Separa lo que puedes hacer ya de lo que depende de IT.' },
    ],
    descartado: '“¿Cómo comparto mi proyecto con una compañera?” La respuesta casi segura: súbelo a GitHub. Correcta en general y equivocada en tu empresa.',
    cierre: 'Vale para cualquier proyecto interno: cambia las herramientas que tenéis y quién lo usará.',
  };

  // ---------- 5 · Entiéndelo ----------
  const A_FONDO = [
    { t: 'git no es GitHub', d: 'git es un programa que guarda el historial de una carpeta en tu disco: funciona sin internet y sin cuenta. GitHub, Azure DevOps o GitLab son servidores donde se sube ese historial para compartirlo. Puedes usar lo primero sin lo segundo.' },
    { t: 'El historial de SharePoint no es git', d: 'SharePoint y OneDrive guardan versiones de cada archivo, y es útil para documentos. Pero no agrupan cambios de varios archivos en un “commit” con su porqué, ni permiten ramas. Para un informe basta; para código, no.' },
    { t: 'Carpetas sincronizadas y .git no se llevan bien', d: 'La carpeta .git tiene cientos de archivos pequeños que cambian a la vez. Un sincronizador que los sube y baja mientras git trabaja puede dejar el repositorio inconsistente, sobre todo con dos ordenadores. Proyecto en una carpeta local; lo compartido, publicado aparte.' },
    { t: 'Apuntar, no copiar', d: 'El proyecto lee los datos desde donde viven (una ruta en .env). Así hay una sola copia, con los permisos que decide la empresa, y el proyecto se puede comprimir y compartir sin riesgo.' },
    { t: 'Claude Code trabaja sobre tu carpeta', d: 'Lee y edita los archivos del proyecto en tu ordenador. Si los datos están dentro del proyecto, los puede leer; si están fuera y el código los lee por ruta, Claude ve lo que el código le muestre. En el pilar 06 lo cierras con permisos.' },
    { t: 'IT no es un obstáculo, es un aliado', d: 'Saben qué almacenamiento está aprobado, qué servidor existe y qué dice la política de datos. Llegar con preguntas concretas y un plan que protege los datos te convierte en la persona de confianza para proyectos de IA.' },
  ];

  const COMPARATIVA = {
    titulo: 'Seis formas de guardar y compartir, en una empresa',
    cols: ['Para qué sirve', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'git en local', celdas: ['Historial del código en tu disco.', 'Siempre, para el método: deshacer, ver qué cambió y por qué.', 'Para datos personales: no van al repositorio.'] },
      { nombre: 'Servidor de código de empresa', celdas: ['Compartir el historial con el equipo, con permisos de la empresa.', 'Varias personas cambian el código.', 'Solo lo usas tú: git en local basta.'] },
      { nombre: 'SharePoint (biblioteca)', celdas: ['Archivos con permisos y versiones.', 'Datos de People Connect, versiones publicadas del método, documentación.', 'Varias personas editan el mismo código a la vez: se pisan.'] },
      { nombre: 'Teams', celdas: ['Conversación y archivos del equipo.', 'Entregables agregados y avisos de “nueva versión”.', 'Para claves, datos individuales o versiones de código por mensaje.'] },
      { nombre: 'Correo', celdas: ['Enviar algo puntual.', 'Avisar de que hay algo nuevo, con un enlace.', 'Para mover archivos de trabajo: en una semana hay cinco versiones.'] },
      { nombre: 'GitHub personal', celdas: ['Tus proyectos personales y de clientes propios.', 'El proyecto es tuyo (esta academia, tu TFM).', 'El proyecto es de la empresa, aunque el repositorio sea privado.'] },
    ],
    nota: 'La pregunta que lo decide: ¿de quién es esto y quién debe poder verlo? Lo de la empresa vive en sistemas de la empresa; lo tuyo, donde quieras.',
  };

  const ARBOL = {
    id: 'compartir-arbol',
    titulo: '¿Dónde vive esto?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es un secreto o algo solo tuyo (una clave, tu ruta)?', si: 'env', no: 'q2' },
      q2: { p: '¿Contiene datos de personas reales?', si: 'datos', no: 'q3' },
      q3: { p: '¿Es algo que leen otras personas (informe, presentación)?', si: 'entregable', no: 'q4' },
      q4: { p: '¿Varias personas cambian este código a la vez?', si: 'servidor', no: 'local' },
    },
    resultados: {
      env: { t: '.env en tu ordenador', porque: 'Cada persona tiene el suyo; al equipo solo llega .env.ejemplo sin valores.', ojo: 'Nunca por Teams ni por correo.' },
      datos: { t: 'SharePoint, biblioteca con acceso restringido', porque: 'El almacenamiento aprobado por la empresa, con sus permisos. El proyecto apunta a él.', ojo: 'Ni copias en el proyecto ni dentro de un zip.' },
      entregable: { t: 'Teams o SharePoint “Informes”', porque: 'Donde ya lo busca quien lo lee, con historial de versiones.', ojo: 'Agregado: ningún grupo de menos de 5.' },
      servidor: { t: 'Repositorio de empresa (pedido a IT)', porque: 'Con varias personas, los zips se pisan: hace falta historial compartido.', ojo: 'Mientras llega, una sola persona integra los cambios.' },
      local: { t: 'git en local + versiones publicadas en SharePoint', porque: 'Historial para ti; versión cerrada y fechada para el equipo.', ojo: 'El proyecto, fuera de carpetas sincronizadas.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Marta y yo tenemos cifras distintas del mismo mes.', causa: 'Cada uno usa una versión distinta del script, recibida por correo.', arreglo: 'Una versión publicada en SharePoint con fecha y CAMBIOS.md; una sola persona integra los cambios.' },
    { sintoma: 'git dice que el repositorio está dañado.', causa: 'El proyecto con .git está dentro de una carpeta de OneDrive sincronizada en dos ordenadores.', arreglo: 'Saca el proyecto a una carpeta local; comparte versiones publicadas.' },
    { sintoma: 'En el ordenador de Marta el código no encuentra los datos.', causa: 'Una ruta personal escrita en el código.', arreglo: 'La ruta en .env y un .env.ejemplo que diga qué configurar.' },
    { sintoma: 'Hay exportaciones de People Connect en cinco carpetas distintas.', causa: 'Cada persona copia los datos a su proyecto.', arreglo: 'Una biblioteca de SharePoint con permisos; los proyectos leen de ahí.' },
    { sintoma: 'IT pregunta qué es eso que tienes en GitHub.', causa: 'Un proyecto de la empresa en una cuenta personal.', arreglo: 'Retíralo, avisa a IT y plantea el circuito con las herramientas aprobadas.' },
  ];

  window.LECCIONES['dia-cero/compartir'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "compartir-empresa" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Nada de la empresa en cuentas personales, tampoco en un GitHub privado. ¿Cómo pensáis compartir esa herramienta?',
        quien: 'IT, cuando les cuentas que estás montando el Copiloto.',
        texto: 'Todo lo que has visto de git sigue valiendo, pero en tu empresa la pregunta cambia: no es “¿va a git?”, sino “¿dónde vive cada cosa?”. El método, en tu ordenador con git en local. Los datos de People Connect, en SharePoint con sus permisos. Los informes, en Teams. Y una forma ordenada de que las versiones lleguen a Marta.',
      })}

      ${enUnMinuto([
        { t: 'git no es GitHub', d: 'git guarda el historial en tu disco, sin internet ni cuenta. GitHub es solo un sitio donde subirlo, y en la empresa no es el tuyo.' },
        { t: 'Cada cosa en su sitio', d: 'Método con el código. Datos en SharePoint con permisos. Informes en Teams. Claves en .env, de cada uno.' },
        { t: 'Apuntar, no copiar', d: 'El proyecto lee los datos donde viven. Así hay una sola copia y el proyecto se comparte sin riesgo.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'dia-cero/compartir',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Conectar el Copiloto con SharePoint', html: `
            ${sesionReal(SESION)}
            ${dondeVa(LUGARES, ['metodo', 'datos', 'publicado'], 'Las cinco piezas del circuito. Cada una vive en un sitio distinto porque se protege y se comparte de forma distinta.')}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: 'Dónde vive cada cosa', html: `
            ${respondedor(RESPONDEDOR)}
            ${selectorProyecto(QUIEN)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Cómo se comparte hoy', html: `
            ${encuentraFallos(FALLOS)}
            <section class="space-y-4">
              ${apartado('Así lo haría yo: el plan para compartir')}
              ${promptComentado(COMENTADO)}
            </section>
          ` },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Por qué funciona así (consulta)', html: `
            ${esquema({
              titulo: 'el circuito del Copiloto en la empresa',
              nodos: [
                { quien: 'Datos', t: 'SharePoint', d: 'Exportaciones de People Connect, con permisos.' },
                { quien: 'Código', t: 'Tu proyecto', d: 'Lee los datos por RUTA_DATOS. git en local.' },
                { quien: 'Claude', t: 'Claude Code', d: 'Trabaja sobre tu carpeta local.' },
                { quien: 'Tú', t: 'Publicas una versión', d: 'Zip sin datos en SharePoint, con CAMBIOS.md.' },
                { quien: 'Tú', t: 'Marta la usa', d: 'Con su .env y sus permisos de SharePoint.' },
              ],
              nota: 'Los datos nunca entran en el circuito de las versiones: cada persona los lee desde SharePoint con sus propios permisos.',
            })}
            ${aFondo('Lo que hay debajo', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un proyecto mal compartido', SINTOMAS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu circuito y la charla con IT', html: `
            ${plantilla('Preguntas para IT', PREGUNTAS_IT, 'Llévalas escritas. Las respuestas deciden el circuito: si hay servidor de código, se usa; si no, git en local más versiones en SharePoint.')}
            ${construimos({
              titulo: 'El Copiloto, listo para compartir en la empresa',
              tiempo: '30 min',
              donde: 'En el portátil del trabajo, con Claude Code. Solo datos ficticios en el proyecto.',
              pasos: [
                { t: 'Saca el proyecto de las carpetas sincronizadas', detalle: 'Crea C:\\proyectos\\ y mueve ahí people-analytics (o créalo ahí si aún no existe).', espera: 'El proyecto fuera de OneDrive y de cualquier carpeta de SharePoint sincronizada.' },
                { t: 'git en local, sin remoto', copiar: 'Inicializa git en este proyecto, en local y sin ningún remoto. Comprueba que .env, datos/crudos/ y datos/procesados/ están en el .gitignore y haz el primer commit.', espera: 'git log muestra un commit; git remote no muestra nada.' },
                { t: 'Apunta a los datos, no los copies', copiar: 'Los datos reales viven en SharePoint. Crea un .env con RUTA_DATOS (te digo la ruta de mi carpeta sincronizada) y un .env.ejemplo sin valores reales. Haz que src/ lea desde RUTA_DATOS y añade a CLAUDE.md: "Los datos reales viven en SharePoint (RUTA_DATOS en .env). Nunca se copian al proyecto."', espera: 'Ninguna ruta personal en src/ y el cierre con ficticios da las mismas cifras.' },
                { t: 'Publica la primera versión', copiar: 'Prepara un zip del proyecto sin datos/, sin .env y sin .git, con CAMBIOS.md. Lista los archivos y dime si alguno contiene datos de personas, claves o rutas personales. Llámalo copiloto_AAAA-MM-DD.zip.', espera: 'Un zip limpio. Súbelo a una carpeta de SharePoint de tu equipo (por ejemplo, Copiloto/versiones).' },
                { t: 'Habla con IT', detalle: 'Con las preguntas de arriba. Apunta las respuestas en docs/decisiones.md.', espera: 'Sabes qué está permitido, y IT sabe que existe el proyecto y cómo protege los datos.' },
              ],
            })}
            ${hazloAhora({
              minutos: 10,
              texto: 'Mira cómo se comparte hoy el cierre en tu equipo: ¿cuántas copias de la exportación de People Connect hay?, ¿hay scripts o Excels circulando por correo?, ¿alguna clave en un chat? Apúntalo sin cambiar nada: es tu punto de partida.',
              entregable: 'el mapa de riesgos actual, la mejor justificación para proponer el circuito del Copiloto.',
            })}
            ${fichaEnlace('compartir-empresa', 'Compartir un proyecto en la empresa', 'Seis formas de guardar y compartir, las preguntas para decidir dónde vive cada cosa y los síntomas de un proyecto mal compartido.')}
            ${versionCliente('Con un cliente es igual: su método puede vivir en tu repositorio, pero sus datos viven en sus sistemas y con sus permisos. Explicarlo así en la primera reunión da más confianza que cualquier demo.')}
            ${piezaInsignia('El Copiloto ya sabe vivir en la empresa: git en local, datos en SharePoint leídos por ruta, versiones publicadas sin datos y las preguntas para IT preparadas.')}
            ${repaso([
              { p: '¿Qué diferencia hay entre git y GitHub?', r: 'git guarda el historial en tu ordenador; GitHub es un servidor donde subirlo. Puedes usar git sin GitHub.' },
              { p: '¿Por qué el proyecto no debe estar dentro de una carpeta sincronizada de OneDrive?', r: 'Porque el sincronizador y git tocan a la vez los archivos de .git y el repositorio puede quedar inconsistente.' },
              { p: '¿Qué significa “apuntar, no copiar”?', r: 'Que el proyecto lee los datos desde SharePoint con una ruta en .env, en lugar de guardar una copia.' },
              { p: '¿Qué lleva un zip de versión, y qué no?', r: 'El método (código, CLAUDE.md, skills, docs, datos ficticios) y CAMBIOS.md. Nunca datos reales, .env ni .git.' },
              { p: '¿Cuándo pides a IT un repositorio de empresa?', r: 'Cuando más de una persona cambia el código a la vez.' },
            ])}
          ` },
        ],
      })}

      ${fuente('documentación de git (funcionamiento local, sin servidor) y de Microsoft 365 sobre bibliotecas de SharePoint, permisos e historial de versiones. Las preguntas a IT y el circuito dependen de la política de tu empresa.')}
    `,
  };
})();
