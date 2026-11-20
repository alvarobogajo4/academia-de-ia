// Pilar 06, lección "Hooks: reglas que se cumplen siempre" (formato v4)
// Un script que Claude Code ejecuta en cada evento y que puede bloquear: la barrera para lo que depende del contenido.
// Fuentes: code.claude.com/docs/en/hooks-guide y /hooks (ver docs/fuentes.md). Ejemplo real: el hook verificar-js de esta academia.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'hk-dni',
    titulo: 'Que ninguna salida lleve un DNI, pase lo que pase',
    situacion: 'CLAUDE.md dice “ningún DNI en las salidas”, y casi siempre se cumple. Casi. Un permiso no sirve: protege rutas, y salidas/ tiene que poder escribirse. Lo que hay que mirar es el contenido.',
    turnos: [
      { de: 'tu', t: 'Quiero garantizar que nunca se escribe un DNI o NIE en ningún archivo de salidas/. Propón un hook PreToolUse para Write y Edit: un script en Python que lea lo que se va a escribir, busque DNI y NIE y, si encuentra alguno, bloquee la escritura explicando por qué. Enséñame el script y la configuración antes de crearlos.' },
      { de: 'claude', t: '<p>Propuesta:</p><p>· <span class="font-mono text-[13px]">.claude/hooks/sin_dni.py</span>: lee el JSON que llega por la entrada estándar; si la ruta está en salidas/, busca en el contenido (<span class="font-mono text-[13px]">content</span> en Write, <span class="font-mono text-[13px]">new_string</span> en Edit) el patrón de DNI (8 cifras y letra) y de NIE (X, Y o Z, 7 cifras y letra). Si encuentra uno, escribe el motivo en stderr y sale con código 2, que bloquea.</p><p>· En <span class="font-mono text-[13px]">.claude/settings.json</span>: evento PreToolUse, matcher <span class="font-mono text-[13px]">Write|Edit</span>.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'PreToolUse es el momento correcto: antes de escribir. Un PostToolUse llegaría tarde: el archivo ya estaría escrito. Y el código 2 es el que bloquea; cualquier otro código deja pasar la acción.' },
      { de: 'tu', t: 'Créalo. Después, pruébalo: intenta escribir en salidas/prueba.csv una línea con el DNI ficticio 12345678Z, y otra vez sin DNI.' },
      { de: 'claude', t: '<p>Primer intento: <b>bloqueado</b>. El hook ha respondido “Bloqueado: salidas/prueba.csv contiene un DNI o NIE (1 coincidencia). Las salidas solo pueden llevar datos agregados.”</p><p>Segundo intento, sin DNI: escrito correctamente.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Probado en los dos sentidos: bloquea lo que debe y deja pasar lo demás. A partir de aquí no depende de que Claude lo recuerde: se cumple en cualquier modo de permisos, también para Marta, porque va en el settings.json del proyecto.' },
      { de: 'tu', t: '¿Qué no cubre este hook?' },
      { de: 'claude', t: '<p>Tres huecos: un script de Python que ejecutes con Bash y escriba en salidas/ no pasa por Write ni Edit; un DNI escrito con puntos o espacios no coincide con el patrón; y los nombres no se detectan. Para lo primero: que el propio código del cierre compruebe sus salidas antes de guardarlas.</p>' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para los hooks',
    intro: 'Un hook se diseña, se prueba en los dos sentidos y se le preguntan sus huecos.',
    frases: [
      { idea: 'Pedir un hook que bloquea', frase: 'Propón un hook PreToolUse para {herramientas} que bloquee {condición} explicando por qué. Enséñame el script y la configuración antes de crearlos.', nota: 'Antes de la acción, con código 2 para bloquear.' },
      { idea: 'Pedir un hook que comprueba después', frase: 'Añade un hook PostToolUse para Edit|Write que ejecute {comprobación} sobre el archivo cambiado y me avise si falla.', nota: 'No puede deshacer, pero avisa al instante. Como el verificar-js de esta academia.' },
      { idea: 'Probar en los dos sentidos', frase: 'Pruébalo: intenta {acción que debe bloquear} y después {acción que debe pasar}.', nota: 'Un hook que lo bloquea todo también está mal.' },
      { idea: 'Preguntar por los huecos', frase: '¿Qué no cubre este hook? ¿Por qué otro camino podría pasar lo mismo?', nota: 'Todo hook tiene huecos: conócelos.' },
      { idea: 'Ver los hooks activos', frase: '/hooks', nota: 'Visor de solo lectura de los hooks configurados.' },
      { idea: 'Reinyectar normas tras compactar', frase: 'Añade un hook SessionStart con matcher compact que recuerde {normas críticas}.', nota: 'Para que una norma sobreviva a /compact.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const SALIDAS = {
    pre: { t: 'Hook PreToolUse (bloquea antes)', porque: 'Tiene que impedirse antes de que ocurra y depende de lo que se hace, no solo de la ruta: el hook mira la acción y sale con código 2 para bloquearla.', ojo: 'Pruébalo en los dos sentidos y pregunta por sus huecos.' },
    post: { t: 'Hook PostToolUse (comprueba después)', porque: 'Es una comprobación tras cada cambio (sintaxis, formato, pruebas): no puede deshacer, pero avisa a Claude al instante para que corrija.', ojo: 'Si debe impedirse, no sirve: PreToolUse.' },
    permiso: { t: 'Basta un permiso (deny)', porque: 'Depende solo de la ruta o de la herramienta: un deny lo bloquea sin escribir código.', ojo: 'Si es un comando de Bash, se puede rodear: entonces sí, un hook.' },
    inicio: { t: 'Hook SessionStart', porque: 'Es algo que tiene que pasar al empezar (o tras compactar): cargar contexto, recordar normas.', ojo: 'Con matcher compact, se ejecuta tras /compact.' },
    instruccion: { t: 'Basta una instrucción', porque: 'Necesita criterio (estilo, tono, cómo redactar): un hook no razona.', ojo: 'Si no puede fallar nunca, busca la parte comprobable y ponle un hook a esa parte.' },
  };
  const REGLAS = [
    ['inicio', /(al empezar|al iniciar|cada sesion|despues de compactar|tras compact|al abrir)/],
    ['post', /(despues de (editar|guardar|cambiar)|tras (cada|editar)|comprobar la sintaxis|formatear|ejecutar las pruebas|que avise)/],
    ['permiso', /(leer (el )?\.env|editar (la carpeta|datos\/crudos)|tocar datos\/crudos|abrir (la carpeta|el archivo))/],
    ['instruccion', /(tono|estilo|redact|claro|bonito|profesional|breve)/],
    ['pre', /(nunca|bloquear|impedir|dni|nie|nombres|datos personales|que no (escriba|ejecute|envie)|push|enviar|borrar)/],
  ];
  const RESPONDEDOR = {
    id: 'hk-cual',
    titulo: '¿Hook, permiso o instrucción?',
    etiqueta: 'Lo que necesitas',
    intro: 'Describe la regla y te digo si basta una instrucción, un permiso o un hook (y cuál). Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: que nunca se escriba un DNI en las salidas',
    ejemplos: ['Que nunca se escriba un DNI en las salidas', 'Comprobar la sintaxis después de editar cada script', 'No leer el .env', 'Recordar las normas de datos después de compactar', 'Que el informe tenga un tono profesional', 'Que no ejecute el script que envía correos'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SALIDAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero que se cumpla esto: "${texto}". ¿Basta con una instrucción en CLAUDE.md, con un permiso o necesito un hook? Si es un hook, ¿en qué evento, para qué herramientas y qué huecos tendría?`,
  };

  const HOOK_MALO = {
    id: 'hk-config',
    titulo: 'El hook que “no bloquea nada”',
    intro: 'Un compañero montó un hook para impedir escrituras en datos/crudos/ y dice que no funciona. Pulsa lo que esté mal.',
    lineas: [
      { t: '"hooks": {' },
      { t: '  "PostToolUse": [{', fallo: 'PostToolUse se ejecuta después: el archivo ya está escrito y no se puede deshacer. Para impedir, PreToolUse.' },
      { t: '    "matcher": "write|edit",', fallo: 'Los nombres de herramienta van tal cual: Write|Edit. Con minúsculas no coincide con ninguna.' },
      { t: '    "hooks": [{ "type": "command",' },
      { t: '      "command": "python C:/Users/marta/proyecto/hooks/proteger.py" }]', fallo: 'Ruta personal: en otro ordenador no existe. $CLAUDE_PROJECT_DIR/.claude/hooks/proteger.py.' },
      { t: '  }]' },
      { t: '}' },
      { t: '# proteger.py' },
      { t: 'if "datos/crudos" in ruta:' },
      { t: '    print("Prohibido escribir en crudos")', fallo: 'El motivo va a stderr (print(..., file=sys.stderr)): es lo que Claude ve cuando se bloquea.' },
      { t: '    sys.exit(1)', fallo: 'Solo el código 2 bloquea. Con 1, la acción sigue y solo se muestra un aviso.' },
      { t: '# configurado en .claude/settings.local.json', fallo: 'settings.local.json no va a git: el resto del equipo no tiene el hook. Las barreras del proyecto, en .claude/settings.json.' },
    ],
  };

  const SCRIPT = `# .claude/hooks/sin_dni.py: bloquea escribir un DNI o NIE en salidas/
import json, re, sys

datos = json.load(sys.stdin)
entrada = datos.get("tool_input", {})
ruta = (entrada.get("file_path") or "").replace("\\\\", "/")

if "/salidas/" in "/" + ruta:
    texto = entrada.get("content") or entrada.get("new_string") or ""
    patron = r"\\b([0-9]{8}[A-Za-z]|[XYZxyz][0-9]{7}[A-Za-z])\\b"
    encontrados = re.findall(patron, texto)
    if encontrados:
        print(f"Bloqueado: {ruta} contiene DNI o NIE "
              f"(encontrados: {len(encontrados)}). Las salidas solo "
              "pueden llevar datos agregados.", file=sys.stderr)
        sys.exit(2)   # 2 = bloquear; Claude ve el motivo

sys.exit(0)`;
  const CONFIG = `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "python \\"$CLAUDE_PROJECT_DIR/.claude/hooks/sin_dni.py\\"",
            "timeout": 30
          }
        ]
      }
    ]
  }
}`;

  const A_FONDO = [
    { t: 'Un script que se ejecuta siempre', d: '“Hooks are user-defined shell commands… deterministic control: certain actions always happen rather than relying on the LLM to choose to run them.” No los decide el modelo: los ejecuta Claude Code en cada evento.' },
    { t: 'Eventos', d: 'Hay una treintena. Los más útiles: <span class="font-mono text-[13px]">PreToolUse</span> (antes de usar una herramienta; puede bloquear), <span class="font-mono text-[13px]">PostToolUse</span> (después; no deshace), <span class="font-mono text-[13px]">SessionStart</span> (al empezar o tras compactar), <span class="font-mono text-[13px]">UserPromptSubmit</span> y <span class="font-mono text-[13px]">Stop</span>.' },
    { t: 'Cómo habla un hook', d: 'Recibe un JSON por la entrada estándar (herramienta, ruta, contenido). Responde con su código de salida: 0 = sigue; 2 = bloquea y Claude ve el motivo escrito en stderr; otros códigos = la acción sigue con un aviso.' },
    { t: 'Se cumple en cualquier modo', d: 'Un bloqueo de PreToolUse se aplica incluso en bypassPermissions, y actúa antes que las reglas de permisos.' },
    { t: 'Dónde se configuran', d: 'En los mismos archivos que los permisos (.claude/settings.json para el equipo), en un plugin o en la cabecera de una skill o un subagente. <span class="font-mono text-[13px]">$CLAUDE_PROJECT_DIR</span> apunta a la raíz del proyecto. En Windows se ejecutan con Git Bash.' },
    { t: 'Sus límites', d: 'Solo ven lo que pasa por su evento: un script ejecutado con Bash que escribe un archivo no pasa por Write. Un patrón no detecta lo que no describe. Por eso se combinan con el propio código y con el sandbox.' },
  ];
  const COMPARATIVA = {
    titulo: 'Instrucción, permiso o hook',
    cols: ['Quién lo aplica', 'Úsalo para', 'No lo uses para'],
    filas: [
      { nombre: 'Instrucción (CLAUDE.md)', celdas: ['El modelo, casi siempre.', 'Criterio: estilo, método, cómo redactar.', 'Algo que no puede fallar nunca.'] },
      { nombre: 'Permiso (deny)', celdas: ['Claude Code, por ruta o herramienta.', 'Secretos, datos originales, herramientas enteras.', 'Algo que depende del contenido o un comando que se puede rodear.'] },
      { nombre: 'Hook PreToolUse', celdas: ['Un script, antes de la acción.', 'Bloquear según el contenido o el comando completo.', 'Lo que un deny ya resuelve: más código que mantener.'] },
      { nombre: 'Hook PostToolUse', celdas: ['Un script, después de la acción.', 'Comprobar tras cada cambio y avisar (sintaxis, pruebas).', 'Impedir: llega tarde.'] },
    ],
    nota: 'El hook de esta academia (verificar-js) es un PostToolUse: tras cada edición de un .js, comprueba la sintaxis y avisa a Claude si falla.',
  };
  const ARBOL = {
    id: 'hk-arbol',
    titulo: '¿Qué tipo de regla necesito?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Necesita criterio (tono, estilo, cómo redactar)?', si: 'instruccion', no: 'q2' },
      q2: { p: '¿Debe ocurrir al empezar una sesión o tras compactar?', si: 'inicio', no: 'q3' },
      q3: { p: '¿Hay que impedirlo antes de que pase?', si: 'q4', no: 'post' },
      q4: { p: '¿Depende solo de la ruta o de la herramienta (y no es un comando de Bash)?', si: 'permiso', no: 'pre' },
    },
    resultados: {
      instruccion: { t: 'Instrucción en CLAUDE.md', porque: 'Un hook no razona: el criterio es del modelo.', ojo: 'Busca la parte comprobable y ponle un hook a esa parte.' },
      inicio: { t: 'Hook SessionStart', porque: 'Se ejecuta al empezar (matcher compact: tras compactar).', ojo: 'Breve: lo que devuelve entra en el contexto.' },
      post: { t: 'Hook PostToolUse', porque: 'Comprueba tras cada cambio y avisa al momento.', ojo: 'No deshace nada.' },
      permiso: { t: 'Permiso deny', porque: 'Sin código: Claude Code lo bloquea por la ruta.', ojo: 'Pruébalo.' },
      pre: { t: 'Hook PreToolUse', porque: 'Mira el contenido o el comando completo y bloquea con código 2.', ojo: 'Pruébalo en los dos sentidos y conoce sus huecos.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'El hook se ejecuta pero no bloquea.', causa: 'Sale con un código distinto de 2, o es PostToolUse.', arreglo: 'PreToolUse y sys.exit(2), con el motivo en stderr.' },
    { sintoma: 'El hook no se ejecuta nunca.', causa: 'El matcher no coincide (minúsculas, nombre mal escrito) o la ruta del script no existe.', arreglo: 'Write|Edit tal cual y $CLAUDE_PROJECT_DIR en la ruta. Revísalo con /hooks.' },
    { sintoma: 'A mi compañera no le funciona.', causa: 'Está en settings.local.json o usa una ruta personal.', arreglo: '.claude/settings.json y rutas relativas al proyecto.' },
    { sintoma: 'Todo va lento.', causa: 'Un hook pesado en cada herramienta (matcher vacío) o con llamadas de red.', arreglo: 'Matcher concreto y scripts rápidos.' },
  ];
  const AMBITOS = {
    intro: 'El mecanismo es el mismo; cambia el patrón que hay que detectar.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Proyecto con datos de clientes de una gestora.', cambia: 'El hook busca IBAN y números de cuenta en las salidas.', riesgo: 'Formatos con espacios: el patrón tiene que contemplarlos.' },
      { ambito: 'Operaciones', caso: 'Scripts que tocan la configuración de producción.', cambia: 'PreToolUse sobre Bash que bloquea comandos con el nombre del servidor de producción.', riesgo: 'Alias o variables que esconden el nombre: el hook no los ve.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Pedir un hook de protección de datos',
    encargo: 'Dirección pregunta qué garantiza que un informe no lleve datos de personas.',
    planteamiento: [
      '¿Qué decido? Qué patrón bloquear y dónde.',
      '¿Qué no sabe Claude? Qué carpetas son de salida y qué datos son sensibles.',
      '¿Cómo se verifica? Un intento que debe bloquearse y otro que debe pasar.',
      '¿Riesgos? Un hook con huecos que da falsa seguridad.',
    ],
    partes: [
      { etiqueta: 'La regla', texto: 'Quiero garantizar que nunca se escribe un DNI o NIE en ningún archivo de salidas/.', por: 'Concreta y comprobable.' },
      { etiqueta: 'El diseño', texto: 'Propón un hook PreToolUse para Write y Edit: un script en Python que lea lo que se va a escribir y, si encuentra un DNI o NIE en un archivo de salidas/, bloquee con código 2 y explique por qué. En .claude/settings.json, para que lo tenga todo el equipo.', por: 'Evento, herramientas, lenguaje, cómo bloquea y dónde se configura.' },
      { etiqueta: 'La prueba', texto: 'Después de crearlo, pruébalo con un DNI ficticio (debe bloquear) y con un texto sin DNI (debe pasar).', por: 'En los dos sentidos.' },
      { etiqueta: 'Los huecos', texto: 'Dime qué no cubre este hook y cómo cubriría cada hueco.', por: 'Lo que le dices a dirección tiene que ser verdad.' },
    ],
    descartado: 'Añadir “IMPORTANTE: nunca escribas DNI” en mayúsculas en CLAUDE.md: sigue siendo una petición. Y un hook que bloquee cualquier número de 8 cifras: bloquearía también importes y fechas.',
    cierre: 'Regla, diseño, prueba y huecos: el mismo esquema para cualquier hook.',
  };

  const RECAMARA = [
    {
      id: 'hook-bloquear',
      titulo: 'Un hook que bloquea según el contenido',
      cuando: 'Algo no puede pasar nunca y depende de lo que se escribe o del comando completo.',
      texto: `Quiero garantizar que {{REGLA}}. Es una [[barrera técnica|barrera]]: no basta con una instrucción.

Propón un hook PreToolUse para {{HERRAMIENTAS}}: un script que lea la acción y, si {{CONDICIÓN}}, bloquee con código 2 y explique por qué en stderr. En .claude/settings.json, con rutas relativas al proyecto.

Enséñamelo antes de crearlo. Después, pruébalo en los dos sentidos y dime qué no cubre.`,
    },
    {
      id: 'hook-comprobar',
      titulo: 'Un hook que comprueba tras cada cambio',
      cuando: 'Quieres detectar un error en el momento en que se introduce.',
      texto: `Añade un hook PostToolUse para Edit|Write que, cuando cambie un archivo {{TIPO}}, ejecute {{COMPROBACIÓN}} y, si falla, avise a Claude con el error (código 2) para que lo corrija antes de seguir.

Que sea rápido: solo el archivo cambiado. Es una [[puerta de control|puerta]] automática.`,
    },
  ];

  window.LECCIONES['infraestructura/hooks'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "hooks-regla" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: '¿Qué garantiza que el informe no lleva datos de ninguna persona? “Se lo dije a Claude” no es una respuesta.',
        quien: 'La pregunta de protección de datos que llegará.',
        texto: 'Una instrucción se cumple casi siempre; un permiso protege rutas, no contenido. Un hook es un script que Claude Code ejecuta en cada evento, sin que el modelo decida, y que puede bloquear una acción mirando qué se va a hacer. Es la barrera para lo que depende del contenido.',
      })}

      ${enUnMinuto([
        { t: 'Lo ejecuta Claude Code', d: 'No lo decide el modelo: pasa siempre, en cualquier modo de permisos.' },
        { t: 'Antes para impedir', d: 'PreToolUse con código 2 bloquea; PostToolUse llega tarde para impedir, pero avisa.' },
        { t: 'Pruébalo y conoce sus huecos', d: 'Debe bloquear lo que toca y dejar pasar lo demás. Y lo que no ve, cúbrelo con otra capa.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'infraestructura/hooks',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Ningún DNI en las salidas', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">PreToolUse y código 2</span>: antes de escribir, y bloqueando de verdad.</p>
              <p><span class="text-white">Probado en los dos sentidos.</span></p>
              <p><span class="text-white">“¿Qué no cubre?”</span>: lo que dirás a dirección tiene que ser cierto.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para los hooks', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Hook, permiso o instrucción?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'El hook que no bloquea', html: encuentraFallos(HOOK_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Eventos y códigos (consulta)', html: `
            ${esquema({
              titulo: 'un hook PreToolUse',
              nodos: [
                { quien: 'Claude', t: 'Va a escribir', d: 'Write en salidas/informe.csv.' },
                { quien: 'Código', t: 'Hook', d: 'Recibe el JSON con la ruta y el contenido.' },
                { quien: 'Código', t: '¿DNI?', d: 'Busca el patrón.' },
                { quien: 'Código', t: 'exit 2', d: 'Bloquea; el motivo, en stderr.' },
                { quien: 'Claude', t: 'Corrige', d: 'Ve el motivo y agrega los datos.' },
              ],
              nota: 'Si el hook sale con 0, la escritura sigue y pasa a las reglas de permisos.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un hook mal montado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'El hook del Copiloto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: un hook de protección de datos')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Montamos y probamos el hook sin_dni',
              tiempo: '25 min',
              donde: 'En people-analytics, con Claude Code. Un hook es una barrera: revisa el script antes de aceptarlo.',
              pasos: [
                { t: 'Crea el script', copiar: 'Crea .claude/hooks/sin_dni.py con el contenido que te pego.', espera: 'El script en el proyecto.' },
                { t: 'Configúralo', copiar: 'Añade a .claude/settings.json la configuración del hook que te pego, sin tocar los permisos que ya hay.', espera: 'Un PreToolUse con matcher Write|Edit. Compruébalo con /hooks.' },
                { t: 'Prueba que bloquea', copiar: 'Escribe en salidas/prueba.csv la línea "12345678Z;Logística".', espera: 'Bloqueado, con el motivo.' },
                { t: 'Prueba que deja pasar', copiar: 'Escribe en salidas/prueba.csv la línea "Logística;14 bajas".', espera: 'Escrito sin problema.' },
                { t: 'Cierra el hueco de Bash', copiar: 'Añade al cierre (src/) una comprobación que busque DNI y NIE en cada archivo de salidas/ antes de darlo por terminado. Haz commit: "Hook y comprobación de datos personales".', espera: 'Dos capas: el hook para lo que escribe Claude y el código para lo que escribe el cierre.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/hooks/sin_dni.py', SCRIPT, 'Lee la acción por la entrada estándar; código 2 = bloquear.')}
            ${plantilla('Plantilla: configuración en .claude/settings.json', CONFIG, '$CLAUDE_PROJECT_DIR apunta a la raíz del proyecto: funciona en cualquier ordenador.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Escribe tres reglas de tu trabajo que no puedan fallar nunca. Para cada una: ¿instrucción, permiso o hook?, ¿en qué evento?, ¿qué hueco tendría?',
              entregable: 'la lista de barreras de tu proyecto.',
            })}
            ${retoConSolucion({
              titulo: 'El hook que impide enviar correos',
              nivel: 'sin ayuda',
              enunciado: 'El proyecto tiene un script enviar.py y la regla “nada se envía sin que lo revise una persona”. El permiso deny Bash(python enviar.py *) se puede rodear. Diseña el hook: evento, matcher, qué mira y qué hace.',
              pistas: ['¿Qué herramienta usa Claude para ejecutar el script?', '¿Qué variantes del comando debe detectar?', '¿Qué no cubriría?'],
              solucion: `Evento: PreToolUse · matcher: Bash
Mira: tool_input.command. Si contiene "enviar.py" (en cualquier
forma: python enviar.py, python ./src/enviar.py, bash -c "…"),
sale con código 2: "El envío lo hace una persona: revisa
salidas/informe.md y ejecútalo tú fuera de Claude Code."

Huecos: un script distinto que importe enviar.py, o que copie
su código. Capa extra: que enviar.py pida confirmación por
teclado, que un agente no puede dar.`,
              comentarios: ['El hook mira el comando completo, no un patrón exacto.', 'Una confirmación interactiva en el propio script es otra barrera, fuera del alcance del agente.'],
            })}
            ${fichaEnlace('hooks-regla', 'Instrucción, permiso o hook', 'Qué tipo de regla necesitas, los eventos y códigos de un hook y los síntomas de uno mal montado.')}
            ${versionCliente('“¿Qué garantiza que no salen datos personales?” tiene respuesta: un hook que bloquea, probado, con sus huecos documentados y cubiertos por el código. Ese párrafo, con la prueba, es lo que convence a protección de datos.')}
            ${piezaInsignia('El Copiloto tiene su barrera de datos personales: ningún DNI ni NIE llega a salidas/, lo escriba Claude o el cierre.')}
            ${repaso([
              { p: '¿Qué código de salida bloquea una acción en un hook PreToolUse?', r: 'El 2, con el motivo en stderr. Cualquier otro deja pasar la acción.' },
              { p: '¿Por qué no sirve PostToolUse para impedir algo?', r: 'Se ejecuta después: la acción ya ha ocurrido y no se deshace.' },
              { p: '¿Se cumple un bloqueo de hook en modo bypassPermissions?', r: 'Sí: un deny de PreToolUse se cumple en todos los modos.' },
              { p: '¿Qué no ve un hook de Write y Edit?', r: 'Lo que se escribe por otros caminos, como un script ejecutado con Bash.' },
            ])}
          ` },
        ],
      })}

      ${fuente('hooks: documentación oficial de Claude Code (code.claude.com/docs/en/hooks-guide y /hooks), consultada en noviembre de 2026. El script es un ejemplo: revísalo y pruébalo antes de usarlo con datos reales.')}
    `,
  };
})();
