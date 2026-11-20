// Pilar 06, lección "Sandbox y datos sensibles" (formato v4)
// Capas de protección para datos de personas: minimizar, permisos, hooks, sandbox (WSL2 en Windows) y entorno aislado.
// Fuente: code.claude.com/docs/en/sandboxing (ver docs/fuentes.md). Situación real: la academia trabaja en Windows 11 nativo, sin sandbox.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'sb-windows',
    titulo: '“Activa el sandbox”, en un portátil de empresa con Windows',
    situacion: 'Protección de datos pregunta qué impide que un comando ejecutado por la IA lea o envíe datos de nómina. Tienes permisos y un hook; quieres añadir el sandbox.',
    turnos: [
      { de: 'tu', t: '/sandbox' },
      { de: 'claude', t: '<p>En Windows nativo el sandbox no está disponible: los comandos se ejecutarían sin él. Está disponible en macOS, en Linux y en WSL2 (Linux dentro de Windows).</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Aquí es fácil equivocarse: creer que lo has activado y contarlo así. En tu portátil, hoy, la protección son los permisos, el hook y, sobre todo, qué datos tiene el proyecto. Dilo tal cual.' },
      { de: 'tu', t: 'Haz un inventario de las capas que protegen hoy los datos personales en este proyecto: qué cubre cada una y qué queda sin cubrir. Ten en cuenta que estoy en Windows sin WSL2.' },
      { de: 'claude', t: '<p><b>1. Minimización</b>: el proyecto lee la exportación por RUTA_DATOS y trabaja con agregados; los ficheros individuales no están en la carpeta. Cubre: lo que no está, no se filtra.</p><p><b>2. Permisos</b>: deny Read y Edit sobre .env y datos/crudos/. Cubre las herramientas de Claude (Read, Edit, Write).</p><p><b>3. Hook sin_dni</b>: bloquea DNI y NIE en salidas/.</p><p><b>Sin cubrir</b>: un comando de Bash (por ejemplo, un script de Python) podría leer cualquier archivo al que tenga acceso tu usuario y conectarse a internet. Eso es lo que cubriría el sandbox.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Una respuesta honesta para protección de datos: qué está cubierto, por qué capa y qué no. Ahora decides si el hueco justifica el esfuerzo de WSL2, o si se cierra de otra forma.' },
      { de: 'tu', t: 'Si lo monto en WSL2, ¿qué configuración propondrías?' },
      { de: 'claude', t: '<p>Sandbox activado con <span class="font-mono text-[13px]">failIfUnavailable</span> (si no puede activarse, no arranca) y <span class="font-mono text-[13px]">allowUnsandboxedCommands: false</span> (sin vía de escape). Red: lista de dominios vacía salvo el repositorio de paquetes de Python. Archivos: <span class="font-mono text-[13px]">denyRead</span> para la carpeta de nóminas individuales.</p><p>Ojo: el sandbox envuelve los comandos (Bash), no Read ni WebFetch: esos los siguen controlando los permisos.</p>' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para proteger datos sensibles',
    intro: 'Primero el inventario honesto; después, las capas que faltan.',
    frases: [
      { idea: 'Inventario de capas', frase: 'Haz un inventario de las capas que protegen los datos personales en este proyecto: qué cubre cada una y qué queda sin cubrir.', nota: 'Lo que le dirás a protección de datos sale de aquí.' },
      { idea: 'Minimizar antes de proteger', frase: '¿Qué datos personales necesita de verdad este proyecto? Propón cómo trabajar con agregados o seudónimos en lugar de datos individuales.', nota: 'La mejor protección es no tener el dato.' },
      { idea: 'Activar el sandbox', frase: '/sandbox', nota: 'En macOS, Linux y WSL2. En Windows nativo no está disponible.' },
      { idea: 'Cerrar las vías de escape', frase: 'Configura el sandbox con failIfUnavailable y sin permitir comandos fuera del sandbox.', nota: 'Si no se puede activar, que no arranque; y que no pueda saltárselo.' },
      { idea: 'Limitar la red', frase: 'Deja la red del sandbox cerrada salvo {dominios imprescindibles}.', nota: 'Un dominio amplio (como github.com) permite sacar datos.' },
      { idea: 'Documentar para IT', frase: 'Resume las capas de protección en una página para IT y protección de datos, sin exagerar: lo que no está montado, dilo.', nota: 'La recámara de la lección Compartir tiene el prompt completo.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const CAPAS = {
    minimizar: { t: 'Minimización: que el dato no esté', porque: 'Si el proyecto no tiene el dato individual (trabaja con agregados o seudónimos), no hay nada que filtrar. Es la capa más fuerte y la más barata.', ojo: 'Empieza siempre por aquí: ¿de verdad necesitas nombres, DNI o salarios individuales?' },
    permiso: { t: 'Permisos (deny Read / Edit)', porque: 'Impiden que las herramientas de Claude lean o editen rutas concretas, en cualquier sistema.', ojo: 'No cubren lo que haga un comando de Bash: un script puede leer el archivo igualmente.' },
    hook: { t: 'Hook', porque: 'Bloquea según el contenido (un DNI en una salida) o el comando completo.', ojo: 'Solo ve su evento; un patrón no detecta lo que no describe.' },
    sandbox: { t: 'Sandbox (macOS, Linux o WSL2)', porque: 'El sistema operativo limita qué archivos pueden tocar los comandos y a qué dominios se pueden conectar, también lo que no prevés.', ojo: 'En Windows nativo no está disponible. No cubre Read, WebFetch ni los servidores MCP.' },
    entorno: { t: 'Entorno aislado (contenedor, máquina virtual)', porque: 'Todo el proceso, no solo los comandos, en un entorno separado sin acceso a tus archivos ni a la red de la empresa.', ojo: 'Más trabajo de montaje: para proyectos con datos muy sensibles o que lanzan agentes sin supervisión.' },
  };
  const REGLAS = [
    ['minimizar', /(necesito (los )?(nombres|dni)|datos individuales|salarios individuales|nombre y apellidos|todo el fichero|toda la exportacion)/],
    ['sandbox', /(script|comando|bash|python|conectarse|internet|la red|enviar fuera|subir a)/],
    ['entorno', /(sin supervision|toda la noche|agente autonomo|desconocido|de terceros|no confio)/],
    ['hook', /(en las salidas|dni en|contenga|escriba (un )?dni)/],
    ['permiso', /(leer (el )?(\.env|archivo|fichero)|(abrir|abra) (el )?(excel|fichero)|editar (los )?(crudos|originales))/],
  ];
  const RESPONDEDOR = {
    id: 'sb-capa',
    titulo: '¿Qué capa me protege de esto?',
    etiqueta: 'La capa',
    intro: 'Describe el riesgo y te digo qué capa lo cubre: minimizar, permisos, hook, sandbox o un entorno aislado. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: que un script de Python suba datos a internet',
    ejemplos: ['Que un script de Python suba datos a internet', 'Que Claude abra el Excel con los DNI', 'Que una salida contenga un DNI', 'Necesito los nombres y apellidos para el análisis', 'Un agente que trabaje solo toda la noche'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? CAPAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Me preocupa este riesgo con datos personales: "${texto}". ¿Qué capa lo cubre en este proyecto (minimización, permisos, hook, sandbox o entorno aislado)? Ten en cuenta mi sistema operativo y dime qué queda sin cubrir.`,
  };

  const PLAN_MALO = {
    id: 'sb-plan',
    titulo: 'El “plan de seguridad” que alguien presentó a protección de datos',
    intro: 'Cada línea es una afirmación. Pulsa las que no son ciertas.',
    lineas: [
      { t: '1. Activamos el sandbox en los portátiles (Windows 11).', fallo: 'En Windows nativo el sandbox no está disponible: los comandos se ejecutan sin él. Hace falta WSL2.' },
      { t: '2. Con el sandbox, Claude no puede leer las nóminas.', fallo: 'El sandbox envuelve los comandos de Bash. La herramienta Read la controlan los permisos: hace falta deny Read.' },
      { t: '3. Hay deny Read sobre datos/individual/.' },
      { t: '4. La red está limitada a github.com, que es de confianza.', fallo: 'Un dominio amplio permite sacar datos (por ejemplo, a un repositorio propio). Solo los dominios imprescindibles.' },
      { t: '5. El sandbox también protege los servidores MCP.', fallo: 'Los servidores MCP locales y los hooks se ejecutan fuera del sandbox.' },
      { t: '6. CLAUDE.md prohíbe enviar datos fuera.', fallo: 'Es una instrucción, no un control: no se puede presentar como garantía.' },
      { t: '7. El análisis trabaja con datos agregados por departamento.' },
      { t: '8. Usamos datos reales en las pruebas para que sean realistas.', fallo: 'Las pruebas, con datos ficticios con la forma de la exportación. Los reales, solo en producción y con permiso.' },
      { t: '9. Si el sandbox falla al arrancar, se sigue sin él.', fallo: 'failIfUnavailable: si no puede activarse, no se trabaja. Seguir sin él en silencio es lo peor.' },
    ],
  };

  const A_FONDO = [
    { t: 'Capas, no una única barrera', d: 'Cada capa cubre algo distinto: minimizar (que el dato no esté), permisos (las herramientas de Claude), hooks (el contenido), sandbox (los comandos) y un entorno aislado (todo el proceso). Ninguna lo cubre todo.' },
    { t: 'Qué hace el sandbox', d: 'Una frontera que aplica el sistema operativo alrededor de los comandos (Bash, PowerShell) y de los procesos que lanzan: solo pueden escribir en la carpeta de trabajo y conectarse a los dominios permitidos. Está desactivado por defecto; se activa con <span class="font-mono text-[13px]">/sandbox</span>.' },
    { t: 'Dónde funciona', d: 'macOS, Linux y WSL2. <span class="text-white">En Windows nativo, los comandos se ejecutan sin sandbox</span>: es tu caso hoy, y el de esta academia. Para tenerlo, WSL2.' },
    { t: 'Qué queda fuera', d: 'Read, Edit, Write, WebFetch y WebSearch los controlan los permisos, no el sandbox; los hooks y los servidores MCP locales se ejecutan fuera. Y lee casi todo por defecto: hay que cerrar con <span class="font-mono text-[13px]">denyRead</span> lo sensible.' },
    { t: 'Sus límites', d: 'Un dominio amplio permitido (como github.com) deja sacar datos; hay que cerrar los dos muros, archivos y red. Para aislar todo el proceso: contenedor o máquina virtual.' },
    { t: 'Lo honesto es lo profesional', d: 'Ante protección de datos se dice qué está montado y qué no. Exagerar los controles es peor que reconocer un hueco con su plan.' },
  ];
  const COMPARATIVA = {
    titulo: 'Las cinco capas',
    cols: ['Qué cubre', 'Úsala para', 'No cubre'],
    filas: [
      { nombre: 'Minimización', celdas: ['Que el dato no esté en el proyecto.', 'Siempre, lo primero: agregados y seudónimos.', 'Nada que necesites de verdad en individual.'] },
      { nombre: 'Permisos', celdas: ['Las herramientas de Claude, por ruta.', 'Secretos y ficheros sensibles.', 'Lo que haga un comando o un script.'] },
      { nombre: 'Hooks', celdas: ['Acciones según su contenido.', 'DNI en salidas, comandos peligrosos.', 'Lo que no pasa por su evento.'] },
      { nombre: 'Sandbox', celdas: ['Archivos y red de los comandos.', 'Contener lo imprevisto de Bash.', 'Read, WebFetch, MCP y hooks. Windows nativo.'] },
      { nombre: 'Entorno aislado', celdas: ['Todo el proceso.', 'Datos muy sensibles o agentes sin supervisión.', 'Nada dentro, pero cuesta montarlo.'] },
    ],
    nota: 'En un portátil de empresa con Windows, hoy: minimización, permisos y hooks. Sandbox, cuando haya WSL2.',
  };
  const ARBOL = {
    id: 'sb-arbol',
    titulo: '¿Qué nivel de protección necesita este proyecto?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Puedes trabajar con agregados o datos ficticios?', si: 'minimo', no: 'q2' },
      q2: { p: '¿Habrá agentes trabajando sin supervisión o con código de terceros?', si: 'entorno', no: 'q3' },
      q3: { p: '¿Tienes WSL2, macOS o Linux?', si: 'sandbox', no: 'windows' },
    },
    resultados: {
      minimo: { t: 'Minimiza y protege lo básico', porque: 'Sin datos individuales, el riesgo baja tanto que bastan permisos y un hook de salidas.', ojo: 'Comprueba que los agregados no identifican a nadie (regla de 5).' },
      entorno: { t: 'Entorno aislado (contenedor o máquina virtual)', porque: 'Sin una persona delante, el sistema tiene que estar contenido entero.', ojo: 'Habla con IT: es infraestructura, no configuración.' },
      sandbox: { t: 'Permisos + hooks + sandbox', porque: 'Los comandos quedan contenidos en archivos y red.', ojo: 'failIfUnavailable, sin vía de escape y dominios mínimos.' },
      windows: { t: 'Permisos + hooks, y plan para WSL2', porque: 'En Windows nativo no hay sandbox: cubre lo que puedas y documenta el hueco.', ojo: 'Dilo así a protección de datos: qué está cubierto y qué no.' },
    },
  };
  const SINTOMAS = [
    { sintoma: '“Activé el sandbox” y un script leyó un archivo protegido.', causa: 'Windows nativo (sin sandbox) o el archivo no estaba en denyRead.', arreglo: 'WSL2, y denyRead para lo sensible.' },
    { sintoma: 'Claude leyó un fichero sensible con el sandbox activado.', causa: 'Read lo controlan los permisos, no el sandbox.', arreglo: 'deny Read sobre esa ruta.' },
    { sintoma: 'Protección de datos no se fía del proyecto.', causa: 'Se presentaron controles que no existen o sin probar.', arreglo: 'Inventario honesto con lo cubierto, lo no cubierto y el plan.' },
    { sintoma: 'Las pruebas usan datos reales.', causa: 'No hay datos ficticios con la forma de la exportación.', arreglo: 'datos/ficticios/ desde el Día Cero (pilar 01).' },
  ];
  const AMBITOS = {
    intro: 'Las capas son las mismas; cambia qué dato es el sensible.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Análisis con datos de clientes de una gestora.', cambia: 'Seudónimos de cliente con código antes de cualquier análisis; red cerrada salvo la fuente de cotizaciones.', riesgo: 'Que un dominio de datos de mercado demasiado amplio sirva para sacar información.' },
      { ambito: 'Salud laboral', caso: 'Análisis de bajas por incapacidad temporal.', cambia: 'Son datos de salud (categoría especial): solo agregados, nunca diagnósticos, y entorno aislado si hay detalle individual.', riesgo: 'Grupos pequeños que permiten deducir la enfermedad de una persona.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Inventario honesto de protección',
    encargo: 'Protección de datos pide una descripción de los controles del Copiloto.',
    planteamiento: [
      '¿Qué decido? Qué capas añadir y qué contar.',
      '¿Qué no sabe Claude? Qué sistema operativo usas y qué datos son de verdad sensibles.',
      '¿Cómo se verifica? Cada capa, probada; cada hueco, nombrado.',
      '¿Riesgos? Prometer controles que no existen.',
    ],
    partes: [
      { etiqueta: 'Situación', texto: 'Trabajo en Windows 11 sin WSL2. El proyecto usa datos de plantilla de People Connect.', por: 'El sistema operativo cambia qué capas existen.' },
      { etiqueta: 'Inventario', texto: 'Haz un inventario de las capas que protegen los datos personales: minimización, permisos, hooks y sandbox. Para cada una: qué cubre, cómo lo has comprobado y qué queda sin cubrir.', por: 'Con su prueba, no de memoria.' },
      { etiqueta: 'Propuesta', texto: 'Propón cómo cerrar los huecos por orden de coste: primero minimizar, después permisos y hooks, después WSL2 o un entorno aislado.', por: 'Lo barato y fuerte primero.' },
      { etiqueta: 'Honestidad', texto: 'No exageres: si algo no está montado o no lo has probado, dilo.', por: 'Es lo que protege tu credibilidad.' },
    ],
    descartado: 'Pedir “haz el proyecto seguro”: no hay forma de comprobarlo y la respuesta será una lista genérica. Y presentar el sandbox como activado en un portátil con Windows nativo.',
    cierre: 'El resultado se convierte, casi sin cambios, en la página para IT de la lección Compartir.',
  };
  const SANDBOX_CONFIG = `{
  "sandbox": {
    "enabled": true,
    "failIfUnavailable": true,
    "allowUnsandboxedCommands": false,
    "filesystem": {
      "denyRead": ["./datos/individual"]
    },
    "network": {
      "allowedDomains": ["pypi.org", "files.pythonhosted.org"]
    }
  }
}`;

  const RECAMARA = [
    {
      id: 'sandbox-inventario',
      titulo: 'Inventario de capas de protección',
      cuando: 'Antes de usar datos reales, o cuando protección de datos pregunte.',
      texto: `Trabajo en {{SISTEMA OPERATIVO}}. Haz un inventario de las capas que protegen los datos personales de este proyecto: [[minimización de datos|minimizacion]], permisos, hooks y sandbox.

Para cada capa: qué cubre, cómo lo has comprobado y qué queda sin cubrir. Después, propón cómo cerrar los huecos por orden de coste.

No exageres: si algo no está montado o no lo has probado, dilo.`,
    },
    {
      id: 'sandbox-minimizar',
      titulo: 'Minimizar los datos de un proyecto',
      cuando: 'Antes de proteger: la mejor capa es no tener el dato.',
      texto: `Revisa qué datos personales usa este proyecto y para qué. Aplica [[minimización de datos|minimizacion]]: propón cómo trabajar con agregados o seudónimos en lugar de datos individuales, y qué columnas pueden desaparecer desde la carga.

Los datos siguen donde viven ([[apunta, no copies|apuntar]]). [[Criterio de aceptación|aceptacion]]: los KPI salen iguales con los datos minimizados.`,
    },
  ];

  window.LECCIONES['infraestructura/sandbox'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "capas-proteccion" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: '¿Qué impide que un script que lance la IA lea las nóminas y las mande fuera?',
        quien: 'Protección de datos, en la reunión de aprobación.',
        texto: 'Los permisos protegen las herramientas de Claude; los hooks, el contenido. Pero un comando puede ejecutar cualquier cosa. El sandbox pone una frontera del sistema operativo alrededor de los comandos, y no está disponible en Windows nativo. Esta lección es saber qué capa cubre qué, y contarlo con honestidad.',
      })}

      ${enUnMinuto([
        { t: 'Primero, que el dato no esté', d: 'Agregados y seudónimos: lo que no está no se filtra.' },
        { t: 'Cada capa cubre algo', d: 'Permisos para las herramientas, hooks para el contenido, sandbox para los comandos, entorno aislado para todo.' },
        { t: 'En Windows, sin sandbox', d: 'Hace falta WSL2. Hasta entonces, dilo tal cual a protección de datos.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'infraestructura/sandbox',
        items: [
          { id: 'mira', t: 'Míralo', sub: '/sandbox en Windows', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Comprueba qué existe en tu sistema</span> antes de contarlo.</p>
              <p><span class="text-white">Inventario por capas</span>: qué cubre cada una y qué no.</p>
              <p><span class="text-white">El sandbox envuelve comandos</span>; Read sigue siendo cosa de los permisos.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para proteger', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Qué capa me protege?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un plan de seguridad con errores', html: encuentraFallos(PLAN_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Las cinco capas (consulta)', html: `
            ${esquema({
              titulo: 'las capas alrededor de los datos',
              nodos: [
                { quien: 'Datos', t: 'Minimizar', d: 'Agregados, seudónimos.' },
                { quien: 'Código', t: 'Permisos', d: 'Read y Edit por ruta.' },
                { quien: 'Código', t: 'Hooks', d: 'Contenido de las acciones.' },
                { quien: 'Código', t: 'Sandbox', d: 'Archivos y red de los comandos.' },
                { quien: 'Tú', t: 'Entorno aislado', d: 'Todo el proceso.' },
              ],
              nota: 'De izquierda a derecha, cada capa es más cara de montar. Empieza por la izquierda.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de una protección mal planteada', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'El inventario del Copiloto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: el inventario honesto')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Inventario y plan de protección del Copiloto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code.',
              pasos: [
                { t: 'Minimiza', detalle: 'Usa el prompt “Minimizar los datos de un proyecto” de la recámara.', espera: 'Columnas que desaparecen desde la carga y los KPI iguales.' },
                { t: 'Inventario', detalle: 'Usa el prompt comentado de arriba.', espera: 'Una tabla de capas con lo cubierto, lo probado y lo que falta.' },
                { t: 'Documenta', copiar: 'Guarda el inventario en docs/proteccion-datos.md, con la fecha y el plan para los huecos. Haz commit.', espera: 'El documento listo para IT.' },
              ],
            })}
            ${plantilla('Plantilla: sandbox en .claude/settings.json (WSL2, macOS o Linux)', SANDBOX_CONFIG, 'En Windows nativo no tiene efecto: los comandos se ejecutan sin sandbox. Ajusta denyRead a tus rutas sensibles y deja en la red solo lo imprescindible.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Pregunta a IT si en tu portátil de empresa se puede usar WSL2. Mientras tanto, anota qué datos individuales usa tu proyecto real y si podrías trabajar con agregados.',
              entregable: 'la respuesta de IT y tu lista de datos a minimizar.',
            })}
            ${retoConSolucion({
              titulo: 'Las capas del análisis de bajas por incapacidad',
              nivel: 'sin ayuda',
              enunciado: 'Te piden analizar las bajas por incapacidad temporal del último año (incluye diagnósticos). Trabajas en Windows sin WSL2. Diseña las capas de protección.',
              pistas: ['¿Qué tipo de dato es un diagnóstico?', '¿Qué parte del dato necesitas de verdad?', '¿Qué no podrás garantizar en tu portátil?'],
              solucion: `1. Minimizar (lo decisivo): datos de salud = categoría especial.
   Sin diagnósticos ni nombres: agregados por departamento y
   mes (días de baja, número de procesos), regla de 5.
   El detalle individual no entra en el proyecto.
2. Permisos: deny Read/Edit sobre cualquier ruta con detalle.
3. Hook: bloquear DNI, NIE y nombres de enfermedades en salidas/.
4. Sandbox: no disponible en Windows nativo → documentarlo.
5. Si alguien necesita el detalle individual: no en este
   portátil; entorno aislado aprobado por IT y protección de
   datos.`,
              comentarios: ['Con datos de salud, minimizar no es una opción: es la base.', 'Lo que no puedes garantizar en tu equipo, no se hace en tu equipo.'],
            })}
            ${fichaEnlace('capas-proteccion', 'Capas de protección de datos', 'Minimizar, permisos, hooks, sandbox y entorno aislado: qué cubre cada capa y cuál necesita tu proyecto.')}
            ${versionCliente('El inventario de capas, con lo cubierto, lo probado y lo pendiente, es el documento que firma protección de datos del cliente. Un proveedor que dice “esto no está cubierto y este es el plan” inspira más confianza que uno que dice que todo es seguro.')}
            ${piezaInsignia('El Copiloto está listo para producción: datos minimizados, permisos, hook de datos personales e inventario honesto de lo que cubre cada capa.')}
            ${repaso([
              { p: '¿Funciona el sandbox en Windows nativo?', r: 'No: los comandos se ejecutan sin él. Hace falta WSL2 (o macOS, o Linux).' },
              { p: '¿Protege el sandbox de que Claude lea un archivo con Read?', r: 'No: Read lo controlan los permisos. El sandbox envuelve los comandos.' },
              { p: '¿Cuál es la capa más fuerte y barata?', r: 'La minimización: que el dato individual no esté en el proyecto.' },
              { p: '¿Por qué no permitir github.com en la red del sandbox?', r: 'Un dominio amplio permite sacar datos. Solo los imprescindibles.' },
            ])}
          ` },
        ],
      })}

      ${fuente('sandbox: documentación oficial de Claude Code (code.claude.com/docs/en/sandboxing), consultada en noviembre de 2026.')}
    `,
  };
})();
