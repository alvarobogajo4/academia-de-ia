// Tema 13.4 · Programa, script, librería, paquete y SDK: qué es cada cosa — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Módulo 13 · Fundamentos técnicos. Pedido por el alumno: no sabe qué es un «Client SDK» ni un «Agent SDK». Se parte de la cocina
// (programa, script, librería, paquete) y se sube a la escalera de Claude: Claude.ai, Claude Code, Client SDK y Agent SDK.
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
//   directa: x-api-key (o Authorization: Bearer), anthropic-version (por ejemplo 2026-10-21) y content-type: application/json;
//   el SDK las envía solo.
// - docs.python.org/3/library/venv.html: `python -m venv .venv`; activar con `.venv\Scripts\Activate.ps1` (Windows PowerShell) o
//   `source .venv/bin/activate` (macOS/Linux); un venv no es portable (se recrea con `pip install -r requirements.txt`).
// - packaging.python.org (Installing packages): pip instala desde PyPI; versión exacta con `==`; `pip install -r requirements.txt`;
//   se recomienda un entorno virtual por proyecto.
// No confirmado en documentación y por tanto no afirmado: casos concretos de typosquatting en paquetes de IA (se explica el riesgo
// general, que documenta la comunidad de Python, sin citar ejemplos).
window.LECCIONES_V5['13-04'] = {
  id: '13-04', modulo: '13', orden: 4, formato: 7,
  titulo: 'Programa, script, librería, paquete y SDK: qué es cada cosa',
  subtitulo: 'La cocina de la programación explicada desde cero, la escalera de Claude (Claude.ai, Claude Code, Client SDK y Agent SDK) y cómo leer un script ajeno sin arriesgarte',
  minutos: 42, minPractica: 40, dominios: ['D1', 'D2'],
  aprender: [
    ['Entender el vocabulario', 'Qué es un programa, un script, una librería, un paquete, una dependencia, una versión y un SDK, con una cocina como comparación.'],
    ['Distinguir los cuatro escalones de Claude', 'Claude.ai, Claude Code, Client SDK y Agent SDK: qué hace cada uno, quién escribe la lógica y cuándo se usa.'],
    ['Usar código ajeno con cabeza', 'Pedir a Claude que explique un script antes de ejecutarlo, comprobar paquetes y clave y probarlo con datos ficticios.'],
  ],

  apertura: {
    encargo: [
      'Un compañero de <strong>Finanzas</strong> te manda por correo un archivo <code>resumir_informes.py</code> y te dice: «lo hice con el SDK de Claude; resume los informes trimestrales en un minuto, pruébalo». Adjunta también un <code>requirements.txt</code>. Tú trabajas con Excel, Power BI y algo de Python, pero no sabes qué es un «SDK» ni qué hay dentro de ese archivo.',
      'Tu responsable lo ve interesante: «si funciona, lo ampliamos a todo el equipo». Antes de ejecutar nada en tu ordenador de la empresa, necesitas entender qué es cada pieza, qué hace el script, si es seguro y a qué escalón de Claude pertenece. Y quizá, dentro de un mes, explicárselo a TI.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Te llega un script de Python ajeno que «usa el SDK de Claude». ¿Qué haces antes de ejecutarlo?',
        o: [
          ['Lo ejecuto con los informes reales, que para eso lo hizo mi compañero', false, 'Un script puede leer, borrar o enviar archivos: se ejecuta con datos ficticios y tras entenderlo. Sesión 3.'],
          ['Se lo pido a Claude para que me explique qué hace, reviso los paquetes y de dónde sale la clave, y lo pruebo en un entorno aparte con datos ficticios', true, 'Entender, comprobar y probar en pequeño, en ese orden. Sesión 3.'],
          ['Lo borro: lo que no hice yo no me fío', false, 'Es excesivo y pierdes un caso útil: con método se revisa en diez minutos. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La cocina', minutos: 12,
      recuerda: { h: 'escalon',
        p: 'Según 01.4, ¿qué se prueba primero ante una tarea nueva: el escalón más sencillo o el más potente?',
        r: 'El más sencillo que resuelva la tarea; se sube de escalón solo cuando el anterior se queda corto.' },
      titulo: 'Programa, script, librería, paquete y SDK desde cero',
      pregunta: '¿Qué es cada cosa, dicho sin jerga?',
      problema: 'El script de tu compañero de Finanzas está lleno de palabras que no dominas: «script», «librería», «paquete», «SDK». Antes de abrirlo necesitas el vocabulario, sin dar nada por sabido.',
      idea: [
        'Piensa en una <strong>cocina</strong>. Un <strong>programa</strong> (o <strong>aplicación</strong>) es el restaurante entero: tiene carta, cocina, camareros y funciona solo, como Excel o Power BI. Un <strong>script</strong> es una receta corta que ejecutas tú cuando la necesitas: un archivo de texto con instrucciones, como <code>resumir_informes.py</code> (la terminación <code>.py</code> indica que está escrito en <strong>Python</strong>, un lenguaje de programación). Tú lo lanzas, hace su tarea y termina.',
        'Una <strong>librería</strong> (en inglés <strong>library</strong>) son <strong>ingredientes ya preparados</strong>: código que otra persona escribió para una tarea concreta y que reutilizas en vez de hacerlo desde cero, como comprar la masa de hojaldre en lugar de amasarla. Un <strong>paquete</strong> (<strong>package</strong>) es la bolsa en la que se distribuye esa librería: se descarga de un almacén público con un comando, <code>pip</code> para Python y <code>npm</code> para JavaScript. Si tu script necesita una librería para funcionar, esa librería es una <strong>dependencia</strong> (<strong>dependency</strong>), y cada una tiene una <strong>versión</strong> (<code>2.18.0</code>, por ejemplo) porque se actualizan con el tiempo y a veces cambian cosas.',
        'Falta el último término. Un <strong>SDK</strong> (<strong>Software Development Kit</strong>, «kit de desarrollo de software») es la librería que un proveedor publica para que uses <strong>su servicio</strong> desde tu código sin escribir a mano cada petición: la caja de «cocina lista para usar» de ese proveedor. Y la <strong>terminal</strong> o <strong>línea de comandos</strong> (<strong>CLI</strong>, <em>command-line interface</em>) es la pantalla de texto desde la que escribes órdenes como <code>pip install anthropic</code>: es donde se instala y se ejecuta casi todo.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'La cocina de la programación', items: [
        ['Programa o aplicación', 'El restaurante entero: funciona solo y tiene muchas partes.', 'Excel, Power BI, Claude.ai'],
        ['Script', 'Una receta corta que ejecutas tú.', 'resumir_informes.py'],
        ['Librería y paquete', 'Ingredientes preparados (librería) y la bolsa en la que se descargan (paquete).', 'pip install anthropic'],
        ['SDK', 'El kit que un proveedor ofrece para usar su servicio desde tu código.', 'El SDK de Anthropic'],
      ] },
      porDentro: [
        'Los paquetes viven en <strong>almacenes públicos</strong>: <strong>PyPI</strong> (Python Package Index) para Python y el registro de npm para JavaScript. Cuando escribes <code>pip install anthropic</code>, pip busca el paquete llamado <code>anthropic</code> en PyPI, lo descarga y lo coloca donde Python lo encuentra. Después, dentro del script, <code>import anthropic</code> lo trae para usarlo. Cada paquete puede depender a su vez de otros, así que instalar uno suele traer varios.',
        'Un <strong>entorno virtual</strong> (<strong>venv</strong>) es una carpeta propia del proyecto donde se instalan esos paquetes, para que los de un proyecto no choquen con los de otro. Es como tener una cocina por proyecto en lugar de una despensa común. Y un <strong>requirements.txt</strong> es la lista de la compra: una línea por paquete, a veces con la versión exacta (<code>anthropic==2.18.0</code>), para poder reconstruir el mismo entorno en otro ordenador.',
      ],
      dilo: {
        termino: 'Dependencia', en: 'dependency',
        define: 'Librería que un programa necesita para funcionar y que se instala aparte; cada una tiene su versión y puede traer a su vez otras dependencias.',
        equipo: 'El script necesita instalar un par de librerías; están en el requirements.txt y las instalamos en un entorno aparte.',
        tecnico: 'Dependencias directas y transitivas resueltas por pip desde PyPI; entorno virtual por proyecto y versiones fijadas en requirements.txt.',
        direccion: 'Cada librería externa es código de terceros que ejecutamos con nuestros datos: por eso se revisa de dónde viene y se fija su versión.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué es cada cosa de la cocina?',
          cajas: ['Programa o aplicación', 'Script', 'Librería o paquete', 'SDK'],
          items: [
            ['Power BI Desktop', 0, 'Es un restaurante entero: muchas partes que funcionan solas.'],
            ['Un archivo limpiar_exportacion.py de 40 líneas que lanzas tú', 1, 'Una receta corta que ejecutas cuando la necesitas.'],
            ['pandas, que se instala con pip install pandas', 2, 'Código ajeno reutilizable, distribuido como paquete.'],
            ['El kit de Anthropic para llamar a Claude desde Python', 3, 'La librería de un proveedor para usar su servicio sin escribir las peticiones a mano.'],
          ] },
      ],
      llevate: 'Programa = restaurante; script = receta que ejecutas tú; librería = ingredientes preparados; paquete = cómo se descargan (pip, npm); SDK = el kit de un proveedor para usar su servicio. Todo se instala y se ejecuta desde la terminal.',
    },
    {
      id: 's2', corto: 'La escalera', minutos: 13,
      recuerda: { h: 'verificar',
        p: 'Según 01.5, ¿cuándo se da por terminado algo que ha hecho Claude?',
        r: 'Cuando se ha comprobado de forma independiente (ejecutándolo, contrastándolo con la fuente o con una prueba), no cuando Claude dice que está bien.' },
      titulo: 'Los cuatro escalones de Claude y cómo se instala un paquete',
      pregunta: '¿Qué son el «Client SDK» y el «Agent SDK», y en qué se diferencian de Claude.ai y de Claude Code?',
      problema: 'El script de tu compañero dice usar «el SDK de Claude». Hay dos con nombres parecidos y no sabes cuál es, ni en qué se distingue de lo que ya usas a diario.',
      idea: [
        'Claude se puede usar en <strong>cuatro escalones</strong>, de más cómodo a más a medida. <strong>Claude.ai</strong> es la aplicación: abres el chat y escribes; una persona está en cada paso. <strong>Claude Code</strong> es un agente que trabaja en tu terminal sobre tus carpetas, también con una persona delante que aprueba lo que hace. Hasta aquí no escribes código: usas productos ya hechos.',
        'Los dos siguientes son <strong>librerías para programadores</strong>. El <strong>Client SDK</strong> es el paquete <code>anthropic</code> (en Python; hay otros lenguajes): desde tu propio programa llamas a Claude con una instrucción y recibes su respuesta, y <strong>tú escribes la lógica</strong> de qué hacer con ella. El <strong>Agent SDK</strong> es el paquete <code>claude-agent-sdk</code>: te da <strong>el motor de Claude Code como librería</strong> (el mismo bucle de agente, herramientas para leer y editar archivos o ejecutar comandos, permisos y contexto) para construir <strong>tus propios agentes que trabajan solos</strong>, sin que nadie esté delante.',
      ],
      visual: { tipo: 'tabla', titulo: 'La escalera de Claude', ancho: 760, cab: ['Escalón', 'Qué es', 'Quién escribe la lógica', 'Cuándo'], filas: [
        ['Claude.ai', 'App de chat', 'Tú, en conversación', 'Persona en cada paso'],
        ['Claude Code', 'Agente en tu terminal', 'Tú, aprobando cada acción', 'Trabajo sobre carpetas con una persona delante'],
        ['Client SDK (anthropic)', 'Librería para llamar a la API', 'Tu programa', 'Una llamada concreta dentro de tu código'],
        ['Agent SDK (claude-agent-sdk)', 'El motor de Claude Code como librería', 'Tu programa fija el objetivo y los límites', 'Agente desatendido con archivos y comandos'],
      ] },
      porDentro: [
        'Debajo de los dos SDK hay una <strong>API</strong> (<em>Application Programming Interface</em>): la puerta por la que un programa habla con el servicio de Anthropic, que está en <code>https://api.anthropic.com</code>. Se podría llamar a mano, con una petición HTTP escrita a pelo (por ejemplo con <code>curl</code>, una herramienta de terminal), indicando la clave, la versión de la API y el cuerpo en JSON. El SDK hace exactamente eso por ti: pone las cabeceras, da forma a la petición, reintenta si hay un fallo temporal y te devuelve la respuesta ya ordenada. Dos formas de pedir lo mismo, abajo.',
        'La <strong>clave de API</strong> (<strong>API key</strong>) es la contraseña con la que Anthropic sabe quién hace la petición y a quién cobrar el uso. Nunca se escribe dentro del script: se guarda en una <strong>variable de entorno</strong> llamada <code>ANTHROPIC_API_KEY</code> y el SDK la lee solo. En el Agent SDK, la documentación avisa de que no carga archivos <code>.env</code> por sí mismo: la variable tiene que estar puesta en la terminal desde la que ejecutas el script. Además, Anthropic no permite que un producto de terceros ofrezca el inicio de sesión de claude.ai: se usa clave de API.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La misma petición a mano y con el Client SDK',
        situacion: 'Resumir en una frase un texto ficticio. A la izquierda de cada decisión, lo que escribes; a la derecha, lo que hace el SDK por ti.',
        decisiones: [
          ['¿Qué hay que escribir a mano con curl?', 'La dirección de la API, tres cabeceras (clave, versión y tipo de contenido) y un cuerpo en JSON con el modelo, el máximo de tokens y el mensaje. Y luego leer tú el JSON que vuelve.'],
          ['¿Y con el Client SDK en Python?', 'Instalas el paquete y escribes cuatro líneas: creas el cliente (toma la clave de la variable de entorno), llamas a messages.create con modelo, máximo de tokens y mensaje, y recorres message.content para leer el texto.'],
          ['¿Cuándo conviene lo manual?', 'Casi nunca en un proyecto: sirve para entender qué ocurre por debajo y para depurar. El SDK da reintentos, tipos y manejo de errores ya hechos.'],
        ],
        resultado: { nombre: 'La misma petición, dos formas (datos ficticios)',
          texto: '# Forma 1 · a mano, con curl (terminal de macOS/Linux; en Windows PowerShell las comillas cambian)\ncurl https://api.anthropic.com/v1/messages \\\n  -H "x-api-key: $ANTHROPIC_API_KEY" \\\n  -H "anthropic-version: 2026-10-21" \\\n  -H "content-type: application/json" \\\n  -d \'{"model": "MODELO_VIGENTE", "max_tokens": 200,\n       "messages": [{"role": "user", "content": "Resume en una frase: las ventas del T3 subieron un 4 % por el canal online."}]}\'\n\n# Forma 2 · con el Client SDK en Python (después de: pip install anthropic)\nimport os\nfrom anthropic import Anthropic\n\nclient = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))\nmessage = client.messages.create(\n    model="MODELO_VIGENTE",\n    max_tokens=200,\n    messages=[{"role": "user", "content": "Resume en una frase: las ventas del T3 subieron un 4 % por el canal online."}],\n)\nfor block in message.content:\n    if block.type == "text":\n        print(block.text)\n\n# MODELO_VIGENTE: copia el nombre del modelo de la documentación oficial el día que lo uses; cambian con los meses.' },
        clave: 'El SDK no añade magia: hace la misma petición que harías a mano, con la clave, la versión y los reintentos resueltos. Tú te quedas con la lógica.' },
      dilo: {
        termino: 'Client SDK frente a Agent SDK', en: 'Client SDK vs Agent SDK',
        define: 'El Client SDK (paquete anthropic) es la librería para llamar a la API de Claude desde tu código y escribir tú la lógica; el Agent SDK (paquete claude-agent-sdk) es el motor de Claude Code como librería, para construir agentes que se ejecutan solos con herramientas, permisos y contexto.',
        equipo: 'Con el Client SDK pedimos una respuesta a Claude dentro de nuestro programa; con el Agent SDK le damos un objetivo y herramientas y trabaja solo.',
        tecnico: 'Client SDK: cliente de la Messages API, el bucle de herramientas lo escribes tú o usas el tool runner beta; Agent SDK: bucle de agente, herramientas integradas (Read, Edit, Bash…), permisos, hooks, subagentes y sesiones de Claude Code, ejecutado en un proceso que tú operas.',
        direccion: 'Hay un escalón para cada necesidad: producto ya hecho para personas, una llamada puntual dentro de un proceso, o un agente autónomo con límites. Subimos de escalón solo si el anterior se queda corto.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿A qué escalón de Claude corresponde cada situación?',
          cajas: ['Claude.ai', 'Claude Code', 'Client SDK', 'Agent SDK'],
          items: [
            ['Pegas un contrato en el chat y le preguntas por las cláusulas de rescisión', 0, 'Una persona conversando con la app.'],
            ['En tu terminal, sobre una carpeta de exportaciones, le pides que prepare un análisis y apruebas cada acción', 1, 'Agente interactivo en tu terminal, con una persona al mando.'],
            ['Un script que, para cada fila de un Excel, llama a Claude para clasificar el comentario y guarda la etiqueta', 2, 'Una llamada concreta dentro de tu programa; la lógica es tuya.'],
            ['Un proceso nocturno que lee una carpeta de informes, ejecuta código para cuadrar cifras y escribe un resumen sin nadie delante', 3, 'Agente desatendido con archivos y comandos: el motor de Claude Code como librería.'],
          ] },
        { tipo: 'elegir', p: 'Tu compañero dice «instala el SDK de Claude para Python». ¿Qué comando es el del Client SDK?',
          o: [
            ['pip install claude-agent-sdk', false, 'Ese es el Agent SDK, el motor de agentes.'],
            ['pip install anthropic', true, 'Es el paquete del Client SDK de Python.'],
            ['npm install anthropic', false, 'npm es para JavaScript, y el paquete de TypeScript se llama @anthropic-ai/sdk.'],
          ] },
      ],
      llevate: 'Cuatro escalones: Claude.ai (app), Claude Code (agente en tu terminal), Client SDK (anthropic: una llamada dentro de tu programa) y Agent SDK (claude-agent-sdk: agentes autónomos). El SDK hace por ti lo que harías a mano con curl; la clave va en una variable de entorno.',
    },
    {
      id: 's3', corto: 'Con criterio', minutos: 14,
      titulo: 'Cuándo usar cada escalón y cómo revisar un script ajeno',
      pregunta: '¿Cómo decides el escalón y cómo compruebas que un script que te mandan es seguro?',
      problema: 'Ya sabes qué es el script de tu compañero. Ahora hay que decidir si encaja en el escalón correcto y, sobre todo, si es seguro ejecutarlo con la clave y los datos de tu empresa.',
      idea: [
        'La regla para elegir escalón es la <strong>persona en el bucle</strong>. Si una persona está en cada paso, Claude.ai o Claude Code. Si hay <strong>una llamada concreta dentro de un programa</strong> que ya tienes (clasificar cada fila, resumir cada informe), el Client SDK. Si necesitas un <strong>agente desatendido</strong> que lea archivos, ejecute código y decida sus pasos, el Agent SDK, con permisos mínimos. Subes de escalón solo cuando el anterior no basta: cada uno añade mantenimiento y riesgo.',
        'El riesgo de usar código ajeno tiene tres caras. <strong>El script</strong>: puede hacer más de lo que dice (leer carpetas, enviar datos fuera, borrar archivos). <strong>Los paquetes</strong>: instalar es ejecutar código de terceros; los nombres parecidos al real (<strong>typosquatting</strong>), los paquetes abandonados o las versiones sin fijar son vías de entrada. <strong>La clave</strong>: si está escrita dentro del script, se filtra con él y gasta tu presupuesto. La defensa es el método de <strong>entender, comprobar y probar en pequeño</strong>, en un entorno aparte y con datos ficticios.',
      ],
      porDentro: [
        'Qué se mira en un <code>requirements.txt</code>: que cada nombre sea el del paquete oficial (<code>anthropic</code>, <code>claude-agent-sdk</code>; un nombre casi igual con una letra cambiada es una alarma), que las versiones estén fijadas con <code>==</code> para que mañana no se instale otra distinta, que no haya paquetes que no sepas explicar y que la página del paquete en PyPI muestre autor, enlace al repositorio y actividad reciente. Un paquete sin mantenimiento durante años y sin repositorio visible no es automáticamente malo, pero no lo metas en un proceso de empresa sin pensar.',
        'Qué se mira en el script: de dónde lee (<strong>carpetas, rutas</strong>), a dónde escribe, si llama a direcciones de internet que no sean la de Anthropic, si ejecuta comandos del sistema (<code>os.system</code>, <code>subprocess</code>), de dónde saca la clave (debe ser <code>os.environ</code>, nunca un texto pegado) y si, en el caso del Agent SDK, qué herramientas permite (<code>allowed_tools</code>, <code>permission_mode</code>). Un detalle de la documentación: <code>allowed_tools</code> solo <em>preaprueba</em> herramientas; el agente puede seguir usando otras sujetas al modo de permisos. Para <em>limitar</em> de verdad, se usa <code>tools</code>.',
      ],
      recorrido: {
        titulo: 'Revisar el script de Finanzas de principio a fin',
        situacion: 'Script ficticio de un compañero. Los informes de prueba son inventados. Todo se hace en una carpeta aparte, con un entorno virtual nuevo y sin la clave de la empresa hasta tener claro qué hace.',
        pasos: [
          ['Tú', 'Pides a Claude que lea y explique el script (sin ejecutarlo)',
            'Actúa como revisor técnico y de seguridad. Te pego un script de Python y su requirements.txt que me ha enviado un compañero. NO lo ejecutes ni lo modifiques.\n\nQUIERO:\n1. Explicación en lenguaje llano, paso a paso, de qué hace el script, para una persona que no programa (qué lee, qué envía a Claude, qué escribe).\n2. Tabla de todo lo que toca fuera del propio script: carpetas que lee y escribe, direcciones de internet a las que se conecta, comandos del sistema que ejecuta, variables de entorno que usa.\n3. De dónde saca la clave de la API y si hay alguna clave o dato sensible escrito dentro.\n4. Lista de paquetes del requirements.txt: para cada uno, qué es, si es el nombre oficial y si ves alguna señal de alarma (nombre parecido al de otro, versión sin fijar).\n5. Veredicto: ¿seguro de probar con datos ficticios, solo con cambios o no lo ejecutaría? Con el motivo.\n\nLÍMITES: no inventes lo que no ves en el código; si algo depende de un paquete que no puedes inspeccionar, dilo.\n\n[pega aquí resumir_informes.py]\n[pega aquí requirements.txt]',
            'Pides primero entender, sin ejecutar: es el escalón de menor riesgo. Y exiges tabla de lo que toca fuera del script y límites a lo que Claude puede afirmar.'],
          ['Claude', 'Lo que devuelve (resumen del resultado de la revisión)',
            'Qué hace: recorre la carpeta «informes/», envía el texto de cada PDF a Claude con la instrucción «resume en 5 puntos», y escribe un resumen por archivo en «resumenes/».\nToca: lee informes/*.pdf; escribe en resumenes/; se conecta solo a la API de Anthropic; no ejecuta comandos del sistema.\nClave: la toma de la variable de entorno ANTHROPIC_API_KEY (correcto).\nPaquetes: anthropic==2.18.0 (oficial), pypdf (lectura de PDF, habitual), python-dotenv (carga un archivo .env), requestss==2.31.0 (¡nombre parecido a «requests»! revisar).\nVeredicto: probar con datos ficticios tras revisar «requestss».',
            'La revisión de Claude señala algo que tú no habrías visto a simple vista: un nombre de paquete con una letra de más.'],
          ['Tú', 'Compruebas por tu cuenta lo que dice Claude',
            '1. Abres pypi.org y buscas «requestss» y «requests»: «requests» es el paquete conocido de peticiones web; «requestss» aparece sin repositorio claro, o no aparece.\n2. Compruebas que el script no usa ninguna librería de peticiones web (solo anthropic y pypdf): ese paquete sobra.\n3. Se lo preguntas a tu compañero y quitas la línea.',
            'Nunca te quedas con la palabra de Claude: contrastas en la fuente (PyPI) y con la persona que lo escribió. Es el hábito de verificar del tema 01.5.'],
          ['Tú', 'Entorno aparte e instalación con versiones fijadas',
            'En Windows (PowerShell), dentro de una carpeta nueva «prueba-resumen»:\npy -m venv .venv\n.venv\\Scripts\\Activate.ps1\npip install -r requirements.txt\n\nEn macOS o Linux:\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt',
            'El venv deja los paquetes en esa carpeta y no toca el resto del ordenador. Si PowerShell bloquea la activación, la documentación de Python indica permitir scripts locales para tu usuario; consúltalo con TI antes en un equipo de empresa.'],
          ['Tú', 'Clave y datos ficticios',
            'La clave que uses es una clave de pruebas, con límite de gasto bajo, que te dé TI o que crees en tu cuenta de la API aprobada, nunca la de producción.\nPonla solo en esta terminal: $env:ANTHROPIC_API_KEY = "clave-de-pruebas"  (PowerShell)  ·  export ANTHROPIC_API_KEY=clave-de-pruebas  (macOS/Linux)\nPon en informes/ tres PDF inventados de una página, con cifras simples que conoces.',
            'Datos ficticios y clave limitada: si algo sale mal, no pierdes nada real. La variable existe solo mientras la terminal esté abierta.'],
          ['Tú', 'Ejecutas y verificas',
            'python resumir_informes.py\n\nComprobación: abres resumenes/ y contrastas cada resumen con el PDF original. Las cifras de los 5 puntos deben coincidir con las del documento. Anotas qué cuesta una ejecución mirando el consumo en la consola de la API.\nResultado: 3 de 3 correctos; coste de una ejecución irrelevante. Decisión: se puede pasar a una prueba con 10 informes reales no sensibles, con permiso de TI.',
            'Probar en pequeño, verificar con la fuente y medir el coste antes de ampliar.'],
        ],
        clave: 'Entender sin ejecutar, comprobar paquetes y clave, instalar en un entorno aparte, probar con datos ficticios y una clave limitada y contrastar la salida con el original. Y solo entonces ampliar.',
      },
      dilo: {
        termino: 'Cadena de suministro de software', en: 'software supply chain',
        define: 'Conjunto de librerías y paquetes de terceros de los que depende un programa; cada uno es código ajeno que se ejecuta con tus permisos y tus datos, así que su origen y su versión importan.',
        equipo: 'Antes de instalar algo que no conocemos miramos de quién es, si el nombre es el oficial y fijamos la versión.',
        tecnico: 'Dependencias directas y transitivas con versiones fijadas (==) y hashes si procede, revisión del origen en PyPI, entorno virtual por proyecto y auditoría de dependencias con herramientas como pip-audit.',
        direccion: 'El código externo que usamos es una puerta de entrada: lo inventariamos, lo revisamos al incorporarlo y lo mantenemos al día.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Un compañero de Educación te pasa un script que, para cada alumno de un Excel, pide a Claude un comentario de evaluación. ¿Qué escalón y qué precauciones?',
          datos: [
            ['Tarea', 'Una llamada a Claude por cada alumno, la misma instrucción cada vez'],
            ['Quién decide', 'El programa; nadie está delante'],
            ['Datos', 'Notas y comentarios de alumnos: datos personales'],
            ['Volumen', '1.200 alumnos al trimestre'],
          ],
          o: [
            ['Agent SDK con acceso a todo el disco, para que «se apañe»', false, 'La tarea es una llamada repetida y definida: un agente con tantos permisos añade riesgo y coste sin necesidad.'],
            ['Client SDK: una llamada por alumno desde el script, con la clave en variable de entorno, datos personales solo si el uso está aprobado, y revisión de una muestra de comentarios', true, 'Escalón mínimo que cubre la tarea; la lógica es tuya; los datos personales exigen aprobación del DPD y verificación por muestreo.'],
            ['Claude.ai: pegar los 1.200 alumnos de uno en uno', false, '1.200 repeticiones a mano son un proceso, no una conversación.'],
          ],
          experto: 'La tarea es repetitiva y bien definida: Client SDK, no agente. Y con datos personales de alumnos, primero el uso aprobado por el DPD y una muestra verificada por una persona.' },
        { tipo: 'auditar', p: 'Esto llega en un correo: un requirements.txt y tres líneas del script. Hay tres fallos.',
          lineas: [
            'requirements.txt: anthropic',
            'requirements.txt: pandass',
            'script: client = Anthropic(api_key="sk-ant-xxxxxxxx")',
            'script: for f in glob.glob("C:/Users/*/Documents/*.pdf"): ...',
            'script: print(message.content)',
          ],
          fallos: [
            [1, '«pandass» no es el nombre de «pandas»: puede ser un paquete con nombre engañoso (typosquatting) o un error de tecleo.', 'Comprobar el nombre en PyPI, usar el oficial y fijar la versión.'],
            [2, 'La clave está escrita dentro del script: se filtra con el archivo y gasta presupuesto.', 'Leerla de la variable de entorno y rotar la que ya se haya expuesto.'],
            [3, 'Recorre los documentos de todos los usuarios del equipo: toca muchos más datos de los necesarios.', 'Limitar a una carpeta de entrada concreta y revisarla antes.'],
          ] },
      ],
      llevate: 'El escalón se elige por la persona en el bucle: Claude.ai o Claude Code con una persona; Client SDK para una llamada dentro de un programa; Agent SDK para un agente desatendido con permisos mínimos. Un script ajeno se entiende primero, se prueba en un entorno aparte y con datos ficticios.',
    },
  ],

  taller: {
    intro: 'Tres escenarios de elección, una auditoría de un script de agente y un prompt de revisión que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Finanzas. Quieres que cada mañana, al llegar un Excel de posiciones, se genere un comentario de 5 líneas sobre las variaciones más grandes, sin que nadie lance nada.',
        datos: [
          ['Entrada', 'Un Excel que llega a una carpeta cada mañana'],
          ['Tarea', 'Calcular variaciones con código y redactar un comentario'],
          ['Decide', 'Nadie: se ejecuta solo, y una persona lo revisa después'],
          ['Datos', 'Posiciones de cartera (confidenciales)'],
        ],
        o: [
          ['Abrir Claude.ai cada mañana y pegar el Excel', false, 'Funciona hoy, pero depende de que alguien lo haga todos los días y de que pegue datos confidenciales en un chat.'],
          ['Un script programado: pandas calcula las variaciones y el Client SDK solo redacta el comentario; revisión humana del resultado', true, 'El cálculo es determinista (código) y Claude solo hace lo que no se programa: redactar. Escalón mínimo.'],
          ['Un agente con el Agent SDK y permiso para ejecutar cualquier comando', false, 'Más potencia y riesgo de la necesaria: el flujo es fijo y no hace falta que el agente decida los pasos.'],
        ],
        experto: 'Lo que se puede calcular con código, se calcula con código; Claude, solo donde hace falta lenguaje. Y como el flujo es fijo, Client SDK, no agente.' },
      { tipo: 'escenario', p: 'Escenario 2 · RR. HH. y datos. Quieres un asistente nocturno que explore una carpeta de exportaciones del sistema de RR. HH., detecte inconsistencias entre archivos con código y deje un informe.',
        datos: [
          ['Tarea', 'Explorar varios archivos, ejecutar comprobaciones con código y decidir cuáles más'],
          ['Autonomía', 'Nadie delante; los pasos dependen de lo que encuentre'],
          ['Datos', 'Exportaciones con datos personales (de ficticios en las pruebas)'],
          ['Entorno', 'Máquina de la empresa con permisos de TI'],
        ],
        o: [
          ['Agent SDK, solo con lectura de la carpeta y escritura del informe en otra carpeta; permisos mínimos; ejecución en un entorno aprobado por TI', true, 'Los pasos dependen de lo que encuentra, justo el caso de un agente; los permisos acotados reducen el riesgo.'],
          ['Client SDK: una llamada por archivo, sin más', false, 'No puede explorar ni ejecutar comprobaciones de forma autónoma sin que escribas tú todo el bucle.'],
          ['Claude Code ejecutado a mano cada noche', false, 'Requiere a una persona delante para aprobar acciones: no es desatendido.'],
        ],
        experto: 'Si los pasos dependen de lo que el agente descubre y nadie está delante, es el Agent SDK. La seguridad no viene del escalón sino de los permisos mínimos y del entorno.' },
      { tipo: 'auditar', p: 'Auditoría · Script de un agente con el Agent SDK que revisa informes de gastos. Hay cuatro fallos.',
        lineas: [
          'import asyncio\nfrom claude_agent_sdk import query, ClaudeAgentOptions',
          'options = ClaudeAgentOptions(allowed_tools=["Read", "Glob", "Bash"], permission_mode="bypassPermissions")',
          'prompt = "Revisa los gastos de la carpeta y corrige lo que veas mal"',
          'os.environ["ANTHROPIC_API_KEY"] = "sk-ant-xxxxxxxx"',
          'requirements.txt: claude-agent-sdk (sin versión)',
        ],
        fallos: [
          [1, 'Permite ejecutar comandos de terminal y se salta las confirmaciones: un agente desatendido con casi todos los poderes.', 'Solo las herramientas de lectura; si hace falta escribir, una carpeta de salida concreta y modo de permisos que pida confirmación.'],
          [2, '«Corrige lo que veas mal» no limita qué puede tocar ni qué significa «mal».', 'Instrucción acotada: leer, comparar con la política y escribir un informe aparte; no modifica los originales.'],
          [3, 'Clave escrita dentro del script.', 'Variable de entorno puesta en la terminal; rotar la clave expuesta.'],
          [4, 'Sin versión fijada, mañana se puede instalar otra con comportamientos distintos.', 'Fijar con == la versión probada.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este prompt para que Claude te explique un script ajeno antes de ejecutarlo.',
        original: 'Mira este script y dime si está bien.',
        modelo: 'Actúa como revisor técnico y de seguridad. Te pego un script de Python y su requirements.txt que me ha enviado un compañero. NO lo ejecutes ni lo modifiques.\nQUIERO: 1) qué hace, en lenguaje llano y paso a paso; 2) tabla de lo que toca fuera del script (carpetas, direcciones de internet, comandos, variables de entorno); 3) de dónde saca la clave de la API y si hay datos sensibles escritos dentro; 4) cada paquete: qué es, si el nombre es el oficial y señales de alarma; 5) veredicto: probar con datos ficticios, probar con cambios o no ejecutar, con el motivo.\nLÍMITES: no inventes lo que no ves en el código; si algo no se puede comprobar, dilo.',
        mira: [
          'Un papel concreto (revisor técnico y de seguridad) y la orden de no ejecutar.',
          'Un formato de salida con partes numeradas, incluida la tabla de lo que toca fuera.',
          'La clave y los paquetes revisados expresamente.',
          'Un veredicto con motivo y un límite contra la invención.',
        ] },
    ],
  },

  practica: [
    ['Haz tu glosario de la cocina (sin gastar tokens)', 'Con tus palabras y un ejemplo de tu trabajo, escribe qué es un programa, un script, una librería, un paquete, una dependencia, un SDK y la terminal. Si no puedes dar un ejemplo, es que aún no lo tienes.', 10],
    ['Revisa un script o un requirements.txt tuyo o de ejemplo', 'Con el prompt de revisión: pide a Claude que explique un script que tengas (o uno inventado de 20 líneas) y comprueba cada paquete en PyPI. Anota qué te dijo Claude y qué comprobaste tú.', 15],
    ['Opcional: tu primer entorno virtual', 'En una carpeta nueva crea un venv, actívalo, instala el paquete anthropic y comprueba la versión con pip show anthropic. Si tu ordenador de empresa lo restringe, hazlo en el personal.', 20],
  ],
  entregable: {
    titulo: 'La ficha de revisión de un script ajeno y la elección de escalón',
    enunciado: 'Elige un script o una propuesta de automatización con Claude (real o inventada, de cualquiera de tus ámbitos) y entrega una ficha que diga qué escalón de Claude corresponde y por qué, qué hace el script, qué paquetes usa y su veredicto, de dónde saca la clave y qué datos toca, y cómo lo probarías en pequeño y con datos ficticios.',
    entrega: [
      'El escalón elegido (Claude.ai, Claude Code, Client SDK o Agent SDK) con la razón y el escalón inferior que descartaste.',
      'La tabla de lo que toca el script: carpetas, direcciones, comandos, variables de entorno y clave.',
      'La lista de paquetes con su comprobación en PyPI y las versiones fijadas.',
      'El plan de prueba: entorno aparte, datos ficticios, clave limitada, qué verificarás con la fuente y el veredicto.',
    ],
    rubrica: [
      ['Escalón', 'Elegido por lo que suena potente.', 'Elegido por la persona en el bucle y descartando el escalón inferior.', 'Y justifica el riesgo y el mantenimiento que añade cada escalón.'],
      ['Entender el script', 'Dice que parece bien.', 'Explica qué lee, qué envía y qué escribe, con la tabla de lo que toca.', 'Y detecta lo que el script hace además de lo que dice.'],
      ['Paquetes y clave', 'Instala lo que pone el archivo.', 'Comprueba cada nombre en PyPI, fija versiones y localiza dónde está la clave.', 'Y propone entorno aparte, clave limitada y rotación si estuvo expuesta.'],
      ['Prueba', 'Ejecuta con datos reales.', 'Prueba con datos ficticios y contrasta con la fuente.', 'Y mide coste, define permisos mínimos y el criterio para ampliar.'],
    ],
    revisar: 'Actúa como responsable de seguridad de una empresa que revisa la ficha de un script ajeno antes de darle permiso de ejecución. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la ficha completa: escalón, tabla de lo que toca, paquetes y plan de prueba]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿darías permiso para probarlo? ¿Con qué condiciones?\nNo rehagas la ficha: señala.',
  },

  errores: [
    ['Confundir el Client SDK (una llamada en tu programa) con el Agent SDK (un agente autónomo).', 'Comprueba el paquete: anthropic frente a claude-agent-sdk; y quién escribe la lógica.'],
    ['Ejecutar un script ajeno con datos y claves reales para «ver si funciona».', 'Entenderlo primero, probarlo en un entorno aparte con datos ficticios y una clave limitada.'],
    ['Escribir la clave de la API dentro del script o en un archivo que se comparte.', 'Variable de entorno; y si se expuso, rotarla.'],
    ['Instalar paquetes sin mirar el nombre ni la versión.', 'Comprobar el nombre en PyPI, fijar versiones con == y usar un entorno virtual por proyecto.'],
  ],
  clave: {
    frases: [
      { cuando: 'Alguien te manda un script', frase: 'Explícame qué hace antes de ejecutarlo: qué lee, qué envía y qué escribe.', evita: '«Ejecútalo a ver qué pasa».' },
      { cuando: 'Te dicen «usa el SDK»', frase: '¿Cuál: el Client SDK, que es una llamada dentro del programa, o el Agent SDK, que es un agente autónomo?', evita: 'Dar por hecho que «el SDK de Claude» es uno solo.' },
      { cuando: 'Instalas un paquete', frase: '¿Es el nombre oficial, está en PyPI con repositorio y fijo su versión?', evita: 'Copiar el pip install de un correo sin mirarlo.' },
      { cuando: 'Usas una clave de API', frase: 'La clave va en una variable de entorno, nunca dentro del código.', evita: 'Pegarla en el script «solo para probar».' },
    ],
    ejemplos: [
      ['Mira este script y dime si está bien.', 'Actúa como revisor de seguridad, no lo ejecutes y dime qué lee, qué envía, qué paquetes usa y de dónde saca la clave.', 'pides un análisis acotado y verificable en lugar de una opinión vaga.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un proceso nocturno debe leer una carpeta, ejecutar comprobaciones con código y decidir qué más mirar sin nadie delante. ¿Qué escalón?',
        o: [['Client SDK: una llamada y listo', false, 'No hace el bucle de agente ni ejecuta herramientas por sí solo.'], ['Claude.ai con una persona pegando archivos', false, 'No es desatendido.'], ['Agent SDK, con permisos mínimos', true, 'Agente desatendido con archivos y comandos: su caso de uso, siempre acotado.']] },
      { tipo: 'detectar', p: '¿Qué línea es un riesgo en este requirements.txt de un script que usa el Client SDK?',
        lineas: ['anthropic==2.18.0', 'pypdf==5.1.0', 'anthropicc==1.0.0', 'pandas==2.2.3'],
        fallo: 2, porque: '«anthropicc» no es el paquete oficial «anthropic»: nombre engañoso (posible typosquatting).', arreglo: 'Quitarlo o sustituirlo por el nombre oficial y comprobar en PyPI.' },
    ],
  },
  chuleta: {
    titulo: 'Programa, script, librería, paquete y SDK',
    puntos: [
      'Cocina: programa = restaurante; script = receta que ejecutas tú; librería = ingredientes; paquete = bolsa (pip, npm); SDK = kit de un proveedor para usar su servicio.',
      'Escalera: Claude.ai, Claude Code, Client SDK (anthropic) y Agent SDK (claude-agent-sdk). Se elige por la persona en el bucle y se sube solo si el anterior no basta.',
      'Script ajeno: entender sin ejecutar, comprobar paquetes y clave, entorno aparte, datos ficticios y contrastar con la fuente.',
    ],
    plantilla: 'Revisión de un script ajeno antes de ejecutarlo',
  },
  entrevista: [
    ['¿Qué es un SDK y cuál es la diferencia entre el Client SDK y el Agent SDK de Anthropic?',
     'Un SDK es la librería que un proveedor publica para usar su servicio desde tu código sin escribir las peticiones a mano. El Client SDK (paquete anthropic) es el acceso directo a la API: tú escribes la lógica y, si hay herramientas, el bucle. El Agent SDK (claude-agent-sdk) es el motor de Claude Code como librería: bucle de agente, herramientas integradas, permisos, hooks y sesiones, para construir agentes que trabajan solos en un proceso que tú operas. Para una llamada dentro de un proceso, Client SDK; para un agente autónomo con archivos y comandos, Agent SDK.',
     'Que sepas distinguir los dos y explicarlo con un criterio de decisión, sin confundir los nombres.'],
    ['Un compañero te envía un script que usa la API de Claude. ¿Cómo lo revisas antes de ejecutarlo?',
     'Primero lo entiendo sin ejecutarlo: se lo pido explicado a Claude con una tabla de lo que toca fuera (carpetas, direcciones, comandos, variables) y lo contrasto yo leyendo el código. Compruebo los paquetes del requirements.txt en PyPI (nombre oficial, mantenimiento, versión fijada) y de dónde saca la clave: variable de entorno, no escrita dentro. Lo pruebo en un entorno virtual aparte, con datos ficticios y una clave con límite de gasto, y verifico la salida contra la fuente antes de ampliar.',
     'Método de seguridad práctico: entender, comprobar y probar en pequeño, sin confiar ciegamente ni en el compañero ni en la IA.'],
    ['¿Qué riesgos tiene instalar paquetes de terceros y cómo los reduces?',
     'Cada paquete es código ajeno que se ejecuta con tus permisos y tus datos. Los riesgos habituales son nombres engañosos parecidos a los oficiales, paquetes abandonados y versiones sin fijar que cambian de un día para otro. Lo reduzco con un entorno virtual por proyecto, comprobando el nombre y el repositorio en PyPI, fijando versiones con == en requirements.txt, instalando solo lo necesario y, en una empresa, con inventario de dependencias y revisión periódica.',
     'Conciencia de la cadena de suministro de software, sin alarmismo y con medidas concretas.'],
    ['¿Cuándo usarías Claude.ai, Claude Code, el Client SDK o el Agent SDK?',
     'Con una persona en cada paso, Claude.ai para conversar y trabajar con documentos y Claude Code para trabajar sobre carpetas con aprobación. Una llamada concreta dentro de un programa o proceso ya existente, Client SDK. Un agente desatendido que lee archivos, ejecuta código y decide sus pasos, Agent SDK, siempre con permisos mínimos y un entorno aprobado. Empiezo por el escalón más sencillo que resuelva la tarea y subo solo cuando se queda corto.',
     'Criterio de arquitectura basado en la autonomía y el riesgo, no en el gusto por una herramienta.'],
  ],
  esencial: {
    resumen: [
      'Programa = restaurante entero; script = receta corta que ejecutas tú; librería = ingredientes reutilizables; paquete = cómo se distribuye (pip para Python, npm para JavaScript); dependencia = librería que tu código necesita; SDK = kit de un proveedor para usar su servicio.',
      'La escalera: Claude.ai (app), Claude Code (agente en tu terminal), Client SDK (paquete anthropic: una llamada dentro de tu programa; la lógica es tuya) y Agent SDK (paquete claude-agent-sdk: el motor de Claude Code como librería para agentes autónomos).',
      'Un SDK hace por ti lo que harías a mano con curl: cabeceras, versión, formato y reintentos. La clave va en la variable de entorno ANTHROPIC_API_KEY, nunca dentro del script.',
      'Cada proyecto, su entorno virtual (python -m venv .venv) y un requirements.txt con versiones fijadas (==); el nombre de cada paquete se comprueba en PyPI.',
      'Un script ajeno se entiende primero (sin ejecutar), se prueba en un entorno aparte con datos ficticios y una clave limitada, y su salida se contrasta con la fuente.',
    ],
    tabla: { titulo: 'Qué escalón de Claude usar', cab: ['Si…', 'Usa', 'Ojo con'], filas: [
      ['Una persona conversa o trabaja con documentos en cada paso', 'Claude.ai', 'Datos sensibles: solo en la cuenta aprobada'],
      ['Una persona trabaja sobre carpetas y aprueba cada acción', 'Claude Code', 'Permisos y carpeta de trabajo acotada'],
      ['Una llamada concreta dentro de un programa o proceso', 'Client SDK (anthropic)', 'Clave en variable de entorno y coste por llamada'],
      ['Un agente desatendido con archivos, comandos y pasos propios', 'Agent SDK (claude-agent-sdk)', 'Permisos mínimos y entorno aprobado por TI'],
      ['El script o los paquetes vienen de otra persona', 'Entender, comprobar y probar en pequeño', 'Nombres engañosos, versiones sin fijar y claves dentro del código'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'chat', nombre: 'Revisión de un script ajeno antes de ejecutarlo', uso: 'Para entender qué hace un script que te mandan, qué paquetes usa y si es seguro probarlo, sin ejecutarlo.',
        texto: 'Actúa como revisor técnico y de seguridad. Te pego un script de [lenguaje] y su [requirements.txt / package.json] que me ha enviado [una persona de mi equipo]. NO lo ejecutes ni lo modifiques.\n\nCONTEXTO: trabajo en [mi área] y quiero saber si puedo probarlo en mi ordenador de empresa. No programo a nivel experto: explícamelo en lenguaje llano.\n\nQUIERO:\n1. Qué hace, paso a paso (qué lee, qué envía a Claude u otros servicios, qué escribe).\n2. Una tabla de todo lo que toca fuera del propio script: carpetas que lee y escribe, direcciones de internet, comandos del sistema, variables de entorno.\n3. De dónde saca la clave de la API y si hay claves o datos sensibles escritos dentro.\n4. Cada paquete de la lista de dependencias: qué es, si el nombre es el oficial y si ves una señal de alarma (nombre parecido, sin versión fijada, función innecesaria).\n5. Veredicto: probar con datos ficticios / probar con cambios (cuáles) / no ejecutar. Con el motivo.\n\nLÍMITES: no inventes lo que no aparece en el código; si algo no se puede comprobar solo con leerlo, dilo y dime cómo comprobarlo yo (por ejemplo, mirando el paquete en PyPI).\n\n[pega aquí el script]\n[pega aquí la lista de dependencias]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Entorno virtual y requirements.txt en cinco pasos', uso: 'Para preparar un proyecto de Python limpio e instalar sus paquetes sin tocar el resto del ordenador.',
        texto: '1. Carpeta nueva para el proyecto y abrir la terminal dentro.\n2. Crear el entorno: py -m venv .venv  (Windows)  ·  python3 -m venv .venv  (macOS/Linux)\n3. Activarlo: .venv\\Scripts\\Activate.ps1  (Windows PowerShell)  ·  source .venv/bin/activate  (macOS/Linux)\n4. Instalar: pip install -r requirements.txt   (o, para un paquete suelto: pip install anthropic)\n5. Comprobar la versión: pip show anthropic\n\nEJEMPLO de requirements.txt con versiones fijadas (ficticio; usa las versiones que hayas probado):\nanthropic==[versión probada]\npypdf==[versión probada]\n\nNOTAS: si PowerShell bloquea la activación, consulta con TI antes de cambiar la política de ejecución. Un entorno virtual no se copia a otro ordenador: se recrea con pip install -r requirements.txt.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de control antes de ejecutar código ajeno', uso: 'Para repasar antes de lanzar un script o instalar paquetes que no has escrito tú.',
        texto: '[ ] Sé explicar con mis palabras qué lee, qué envía y qué escribe el script\n[ ] Tabla de lo que toca fuera del script revisada (carpetas, direcciones, comandos, variables)\n[ ] La clave de la API se lee de una variable de entorno; no hay claves escritas en el código\n[ ] Cada paquete: nombre oficial comprobado en PyPI, repositorio visible, versión fijada con ==\n[ ] Entorno virtual propio para esta prueba\n[ ] Clave de pruebas con límite de gasto bajo\n[ ] Datos ficticios en la primera ejecución\n[ ] Salida contrastada con la fuente (cifras, hechos)\n[ ] Coste de una ejecución medido\n[ ] Permiso de TI o del responsable antes de pasar a datos reales' },
    ],
  },
  repaso: [
    ['¿Qué es un script y qué es una librería?', 'Un script es una receta corta (un archivo de código) que ejecutas tú; una librería es código ya hecho por otros que reutilizas, distribuido como paquete (pip, npm).'],
    ['¿Qué es un SDK?', 'La librería que un proveedor publica para usar su servicio desde tu código sin escribir las peticiones a mano.'],
    ['¿En qué se diferencian el Client SDK y el Agent SDK de Anthropic?', 'Client SDK (anthropic): llamas a la API desde tu programa y escribes tú la lógica. Agent SDK (claude-agent-sdk): el motor de Claude Code como librería, para agentes autónomos con herramientas, permisos y contexto.'],
    ['¿Dónde va la clave de la API?', 'En una variable de entorno (ANTHROPIC_API_KEY), nunca escrita dentro del script; si se expuso, se rota.'],
    ['¿Qué haces antes de ejecutar un script ajeno?', 'Lo entiendes sin ejecutarlo, compruebas los paquetes en PyPI y la clave, lo instalas en un entorno virtual aparte y lo pruebas con datos ficticios y una clave limitada, contrastando la salida con la fuente.'],
  ],
  masAlla: [
    ['Otros lenguajes y gestores', 'Los SDK de cliente existen en siete lenguajes (Python, TypeScript, C#, Go, Java, PHP y Ruby). En JavaScript el gestor es npm y el paquete se llama @anthropic-ai/sdk; el del Agent SDK, @anthropic-ai/claude-agent-sdk. Herramientas como uv gestionan el entorno virtual y los paquetes en un solo paso.'],
    ['Agent SDK frente a Managed Agents', 'La documentación distingue el Agent SDK (el agente corre en un proceso que tú operas) de Managed Agents (Anthropic aloja el agente en un entorno gestionado). Más control frente a menos infraestructura propia; se retomará con los agentes de producción.'],
    ['Auditar dependencias', 'En proyectos serios se usan herramientas de auditoría de dependencias, fijado con hashes y revisiones periódicas. Para empezar, basta el hábito: nombre oficial, versión fijada, entorno aparte.'],
  ],
  glosario: [
    ['Programa (aplicación)', 'Software completo que funciona solo, como Excel o Power BI.'],
    ['Script', 'Archivo de código corto que ejecutas tú para una tarea concreta.'],
    ['Librería (library)', 'Código reutilizable escrito por otros para una tarea concreta.'],
    ['Paquete (package)', 'Forma en la que se distribuye una librería: pip (Python) o npm (JavaScript).'],
    ['Dependencia', 'Librería que un programa necesita para funcionar, con su versión.'],
    ['SDK (Software Development Kit)', 'Kit que un proveedor ofrece para usar su servicio desde tu código.'],
    ['Client SDK', 'Librería oficial (anthropic) para llamar a la API de Claude desde tu programa.'],
    ['Agent SDK', 'Librería (claude-agent-sdk) con el motor de Claude Code para construir agentes autónomos.'],
    ['Entorno virtual (venv)', 'Carpeta propia de un proyecto donde se instalan sus paquetes sin mezclarlos con otros.'],
    ['requirements.txt', 'Lista de paquetes (y versiones) que necesita un proyecto de Python.'],
    ['Variable de entorno', 'Valor guardado en la terminal o el sistema que un programa puede leer, como la clave de la API.'],
    ['Typosquatting', 'Publicar un paquete con un nombre casi idéntico al de uno conocido para que alguien lo instale por error.'],
  ],
  fuentes: [
    ['Claude Agent SDK · Overview', 'https://code.claude.com/docs/en/agent-sdk/overview'],
    ['Claude Agent SDK · Quickstart', 'https://code.claude.com/docs/en/agent-sdk/quickstart'],
    ['Claude Platform · SDKs, CLI y librerías', 'https://platform.claude.com/docs/en/cli-sdks-libraries/overview'],
    ['Claude Platform · Python SDK', 'https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python'],
    ['Claude Platform · API overview', 'https://platform.claude.com/docs/en/api/overview'],
    ['Python · venv, entornos virtuales', 'https://docs.python.org/3/library/venv.html'],
    ['Python Packaging User Guide · Installing packages', 'https://packaging.python.org/en/latest/tutorials/installing-packages/'],
  ],
};
