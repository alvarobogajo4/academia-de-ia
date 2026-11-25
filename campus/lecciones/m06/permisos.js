// Lección 06.8 · Permisos y sandbox (formato v5: solo datos)
// Fuentes: Claude Code · Permissions y Sandboxing (verificadas el 2026-11-25).
window.LECCIONES_V5['06-08'] = {
  id: '06-08', modulo: '06', orden: 8,
  titulo: 'Permisos y sandbox',
  subtitulo: 'Qué puede hacer el agente, qué tiene que preguntarte y qué no puede tocar aunque lo intente',
  minutos: 25, minPractica: 25, dominios: ['D2', 'D5'],
  aprender: [
    ['Escribir reglas allow, ask y deny', 'Con la sintaxis Herramienta(especificador) y en el archivo adecuado.'],
    ['Saber qué regla gana', 'Se evalúan en orden: denegar, preguntar y permitir. La primera que coincide decide.'],
    ['Entender el sandbox', 'Un límite del sistema operativo para los comandos de terminal: archivos y red.'],
  ],
  idea: {
    texto: [
      'Los <strong>permisos</strong> deciden si Claude puede usar una herramienta: <strong>allow</strong> (sin preguntar), <strong>ask</strong> (te pregunta) y <strong>deny</strong> (nunca). Se escriben como <code>Bash(npm run *)</code> o <code>Read(./.env)</code>. El orden es fijo: primero se miran las de denegar, luego las de preguntar y luego las de permitir; la primera que coincide decide. Por eso una denegación amplia no se puede «abrir» con un permiso más concreto.',
      'El <strong>sandbox</strong> es otra capa: un límite que pone el sistema operativo a los comandos de terminal. Por defecto pueden escribir solo en la carpeta de trabajo y salir a internet solo a los dominios que autorices. Ojo: funciona en macOS, Linux y WSL2; <strong>en Windows nativo los comandos se ejecutan sin sandbox</strong>, y para tenerlo hay que usar Claude Code dentro de WSL2.',
    ],
    visual: { tipo: 'tabla', titulo: 'Dónde se escriben los permisos', ancho: 620, cab: ['Archivo', 'Alcance', '¿Se comparte?'], filas: [
      ['Ajustes gestionados', 'Toda la organización; no se pueden anular', 'Los pone la empresa'],
      ['~/.claude/settings.json', 'Tú, en todos los proyectos', 'No'],
      ['.claude/settings.json', 'El proyecto', 'Sí, en git'],
      ['.claude/settings.local.json', 'Tú, en este proyecto', 'No'],
    ] },
  },
  pasos: [
    ['Empieza por lo que nunca debe pasar', 'deny: leer .env, borrar en masa, forzar pushes, leer la carpeta de originales si no hace falta.'],
    ['Después lo que quieres vigilar', 'ask: commits, pushes, instalar paquetes, cambiar de rama.'],
    ['Por último lo seguro y repetido', 'allow: las pruebas, el servidor local, leer git. Menos preguntas sin perder control.'],
    ['Ponlo en el archivo correcto', 'Las reglas del equipo en .claude/settings.json; lo tuyo en settings.local.json.'],
    ['Pruébalo', 'Pide justo lo prohibido y comprueba que se niega. Revisa con /permissions qué reglas están activas.'],
  ],
  regla: 'primero <strong>deny</strong> para lo inaceptable, después <strong>ask</strong> para lo delicado y al final <strong>allow</strong> para lo seguro y repetido.',
  antesDespues: [
    ['Pulsar «Sí, no volver a preguntar» a todo durante una semana: settings.local.json acaba con decenas de reglas que nadie revisa.',
     'Revisar /permissions una vez por semana, quitar lo que sobra y subir a .claude/settings.json solo lo que debe compartir el equipo.',
     'Los permisos también se mantienen'],
    ['Confiar en que «Bash(curl *)» en deny impide cualquier salida a internet.',
     'Las reglas de Bash comparan el texto del comando y la documentación avisa de que no son un límite de seguridad. Para límites reales: sandbox (en WSL2, macOS o Linux) y permisos de lectura.',
     'Cada capa protege lo que protege'],
  ],
  decision: { cab: ['Si quieres…', 'Usa'], filas: [
    ['Que nunca lea secretos', 'deny Read(./.env) y Read(./.env.*).'],
    ['Que pregunte antes de publicar', 'ask Bash(git push *).'],
    ['Menos interrupciones con las pruebas', 'allow Bash(npm run test) o el comando concreto.'],
    ['Limitar de verdad qué tocan los comandos', 'Sandbox (macOS, Linux o WSL2).'],
    ['Imponer reglas a toda la empresa', 'Ajustes gestionados (los configura TI).'],
    ['Reglas más finas que un patrón', 'Hook PreToolUse (lección 06.7).'],
  ] },
  alarma: 'tu portátil de empresa es Windows: si activas el sandbox ahí sin WSL2, los comandos siguen sin aislamiento. En ese equipo, tu protección real son los permisos deny, los hooks y trabajar con copias de datos seudonimizadas.',
  errores: [
    ['Aceptar «no volver a preguntar» a todo.', 'Revisar /permissions con regularidad.'],
    ['Intentar abrir una excepción dentro de un deny.', 'Deny gana siempre: reescribe la regla.'],
    ['Tomar las reglas de Bash como seguridad total.', 'Combinar con sandbox, permisos de lectura y hooks.'],
    ['Reglas personales en el archivo del equipo.', 'Lo tuyo, en settings.local.json.'],
    ['Suponer que hay sandbox en Windows.', 'Solo con WSL2.'],
  ],
  practica: [
    ['Audita tus permisos', 'Abre .claude/settings.json y settings.local.json de un proyecto: clasifica cada regla en «mantener», «mover» o «quitar».', 10],
    ['Escribe la política mínima', 'Con la plantilla, define deny, ask y allow para un proyecto con datos de RR. HH.', 10],
    ['Comprueba el orden', 'Añade un allow concreto dentro de un deny amplio en un proyecto de prueba y comprueba que gana el deny.', 5],
  ],
  esencial: {
    resumen: [
      'allow, ask, deny con la sintaxis Herramienta(especificador).',
      'Orden: deny → ask → allow; la primera coincidencia decide.',
      'Archivos: gestionados > usuario > proyecto > local (lo gestionado no se anula).',
      'Sandbox: límite del sistema para comandos (macOS, Linux, WSL2; no Windows nativo).',
    ],
    tabla: { titulo: 'Ejemplos de reglas', cab: ['Regla', 'Efecto'], filas: [
      ['deny Read(./.env)', 'Nunca lee el .env'], ['ask Bash(git push *)', 'Pregunta antes de publicar'], ['allow Bash(npm run *)', 'Ejecuta los scripts sin preguntar'], ['deny Bash(rm -rf *)', 'Bloquea borrados en masa'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Política de permisos para un proyecto de RR. HH.', uso: '.claude/settings.json',
        texto: '{\n  "permissions": {\n    "allow": [\n      "Bash(python pruebas/cuadrar.py)",\n      "Bash(git status)",\n      "Bash(git diff *)"\n    ],\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)",\n      "Bash(pip install *)"\n    ],\n    "deny": [\n      "Read(./.env)",\n      "Read(./.env.*)",\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)"\n    ]\n  }\n}' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Revisar permisos con Claude', uso: 'Revisión periódica.',
        texto: 'Lee .claude/settings.json y .claude/settings.local.json.\nPara cada regla dime: qué permite o bloquea, si es demasiado amplia y si debería estar en el otro archivo.\nPropón la versión mínima. No cambies nada sin que lo apruebe.' },
    ],
  },
  repaso: [
    ['¿En qué orden se evalúan las reglas?', 'Deny, después ask y después allow; la primera que coincide decide.'],
    ['¿Qué diferencia hay entre permisos y sandbox?', 'Los permisos deciden si una herramienta se usa; el sandbox limita lo que un comando en ejecución puede tocar.'],
    ['¿Funciona el sandbox en Windows nativo?', 'No: los comandos se ejecutan sin sandbox; hay que usar WSL2.'],
  ],
  masAlla: [
    ['Capas que no se cubren', 'El sandbox se aplica a los comandos de terminal y sus procesos. Las herramientas de archivos, los servidores MCP y los hooks se ejecutan fuera de él: para ellos mandan los permisos.'],
    ['El sandbox tampoco es perfecto', 'La documentación avisa de que filtra la red por nombre de dominio y de que no es un aislamiento completo. Por eso se combina con permisos y con trabajar en copias.'],
    ['Activarlo', 'Con /sandbox (pestañas de modo, excepciones y configuración) o con sandbox.enabled en los ajustes. En modo «auto-permitir», los comandos dentro del sandbox no preguntan, pero las reglas deny y ask siguen aplicando.'],
  ],
  glosario: [
    ['allow / ask / deny', 'Listas de reglas para permitir sin preguntar, preguntar o prohibir.'],
    ['Sandbox', 'Límite del sistema operativo que restringe qué archivos y qué red usan los comandos.'],
    ['Ajustes gestionados', 'Configuración que impone la organización y no se puede anular.'],
  ],
  fuentes: [
    ['Claude Code · Permissions', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Code · Sandboxing', 'https://code.claude.com/docs/en/sandboxing'],
  ],
};
