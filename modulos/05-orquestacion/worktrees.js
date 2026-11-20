// Pilar 05, lección "Aislar trabajos arriesgados en copias del proyecto (worktrees)" (formato v4)
// Probar un cambio de definición sin romper el cierre que funciona, y trabajar en dos cosas a la vez.
// Fuente: code.claude.com/docs/en/worktrees, /common-workflows y /sub-agents (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'wt-rotacion',
    titulo: 'Cambiar la definición de rotación sin tocar el cierre de este mes',
    situacion: 'Dirección pregunta si la rotación debería excluir los fines de contrato temporal. Quieres probarlo, pero el cierre de noviembre se entrega el viernes con la definición actual y no puede romperse.',
    turnos: [
      { de: 'tu', t: 'claude --worktree rotacion-sin-temporales' },
      { de: 'claude', t: '<p>Creado el worktree en <span class="font-mono text-[13px]">.claude/worktrees/rotacion-sin-temporales/</span>, en la rama <span class="font-mono text-[13px]">worktree-rotacion-sin-temporales</span>. Es una copia de trabajo aparte del mismo repositorio: lo que cambie aquí no toca tu carpeta principal.</p><p>Aviso: es un checkout nuevo; los archivos que git ignora (.env, .venv) no están aquí.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Aquí está la trampa: tu proyecto lee los datos desde RUTA_DATOS en .env, y .env no viaja con git. Sin él, el cálculo falla, o algo peor: alguien copia los datos dentro del worktree “para que funcione”. La solución es un archivo .worktreeinclude, no copiar datos.' },
      { de: 'tu', t: 'Sal sin crear nada. En la carpeta principal, crea un .worktreeinclude que copie solo .env (nada de datos) y añade .claude/worktrees/ al .gitignore. Después lo vuelvo a abrir.' },
      { de: 'claude', t: '<p>Hecho: .worktreeinclude con una línea, <span class="font-mono text-[13px]">.env</span>, y <span class="font-mono text-[13px]">.claude/worktrees/</span> en .gitignore. Los datos siguen en SharePoint: el worktree los leerá por RUTA_DATOS, igual que la carpeta principal.</p><p>Recuerda crear el entorno de Python dentro del worktree: .venv no se copia.</p>' },
      { de: 'tu', t: 'En este worktree, cambia en CLAUDE.md y en src/kpis.py la rotación para excluir los fines de contrato temporal. Después ejecuta el cierre con los datos ficticios y compara la rotación con la de la carpeta principal: tabla por departamento, antes | después | diferencia. No hagas commit.' },
      { de: 'claude', t: '<p>Rotación total: <b>11,8 % → 8,9 %</b>. La diferencia se concentra en Logística (−7,1 puntos) y Producción (−4,3), donde están la mayoría de los temporales. En Oficinas, sin cambios.</p><p>Tabla completa en salidas/comparativa_rotacion.md (dentro del worktree).</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Has probado un cambio de definición con el cierre real intacto en la carpeta principal. Y tienes una tabla para que decida dirección, no una opinión. Si lo aprueban, se integra la rama; si no, se borra el worktree y no queda rastro.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para trabajar aislado',
    intro: 'Unas se escriben en la terminal y otras en el chat.',
    frases: [
      { idea: 'Abrir una sesión aislada (terminal)', frase: 'claude --worktree {nombre-del-cambio}', nota: 'Crea .claude/worktrees/{nombre}/ con su propia rama. Con el mismo nombre otra vez, lo reabre.' },
      { idea: 'Pedirlo desde el chat', frase: 'Haz este cambio en un worktree aparte: no quiero tocar la carpeta principal hasta comparar resultados.', nota: 'Claude crea el worktree y trabaja dentro sin que salgas de la sesión.' },
      { idea: 'Comparar antes de integrar', frase: 'Ejecuta el proceso en el worktree y en la carpeta principal con los mismos datos ficticios y dame una tabla: antes | después | diferencia.', nota: 'La prueba de paridad del pilar 01, aplicada a un cambio que sí debe cambiar cifras: sabes cuánto y dónde.' },
      { idea: 'Que los agentes no se pisen', frase: 'Usa un worktree para cada agente que vaya a modificar archivos.', nota: 'Cada subagente edita su copia: dos agentes no pueden escribir a la vez en el mismo archivo.' },
      { idea: 'Integrar lo aprobado', frase: 'Dirección ha aprobado el cambio. Haz commit en la rama del worktree, intégrala en main y dime qué archivos cambian.', nota: 'El cambio entra en el historial con su commit: trazable.' },
      { idea: 'Descartar sin rastro', frase: 'No seguimos con esta idea: elimina el worktree y su rama.', nota: 'Probar sale gratis si descartar también lo es.' },
    ],
  };

  // ---------- Pruébalo: ¿hace falta un worktree? ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const SALIDAS = {
    datos: { t: 'Nada en git: los datos se quedan donde viven', porque: 'Un worktree es una copia del código del repositorio, no de los datos. Los datos se siguen leyendo desde su ruta (RUTA_DATOS en .env, que .worktreeinclude copia).', ojo: 'Nunca copies datos reales dentro de un worktree “para que funcione”.' },
    paralelo: { t: 'Un worktree por sesión', porque: 'Dos trabajos a la vez en la misma carpeta se pisan: uno cambia un archivo que el otro está usando. Cada sesión en su worktree, con su rama.', ojo: 'Cada worktree necesita su entorno (.venv): no se copia.' },
    agentes: { t: 'Subagentes con isolation: worktree', porque: 'Si varios agentes van a modificar archivos a la vez, cada uno en su copia temporal. Si no cambian nada, la copia se borra sola.', ojo: 'Para agentes que solo leen (un revisor) no hace falta: no pueden pisarse.' },
    experimento: { t: 'Un worktree para el experimento', porque: 'Es un cambio que quieres probar y comparar antes de decidir, mientras lo que funciona sigue intacto en la carpeta principal.', ojo: 'Compara con los mismos datos ficticios y una tabla antes | después. Si no se aprueba, se borra.' },
    rama: { t: 'Un commit previo o una rama', porque: 'Un solo cambio, sin otro trabajo en marcha: una rama normal, o incluso un commit previo como punto de vuelta, es suficiente.', ojo: 'Si a mitad necesitas atender otra cosa urgente, entonces sí: abre un worktree para lo urgente.' },
    nada: { t: 'No hace falta aislar nada', porque: 'Leer, preguntar o analizar sin modificar archivos no puede romper nada.', ojo: 'Si el análisis acaba en cambios, decide entonces dónde hacerlos.' },
  };
  const REGLAS = [
    ['datos', /(datos (reales|crudos)|exportacion|copiar (los )?datos|people connect|excel de (nomina|plantilla))/],
    ['agentes', /(agentes|subagentes|varios agentes|refactor.*(muchos|varios) archivos)/],
    ['paralelo', /(a la vez|mientras|al mismo tiempo|dos (cosas|trabajos|tareas|sesiones)|urgente|en paralelo)/],
    ['experimento', /(probar|prueba|experiment|cambiar (la )?definicion|nueva definicion|y si|comparar|no se si|arriesgad|sin romper)/],
    ['nada', /(solo (leer|mirar|preguntar|analizar)|explicame|entender|revisar sin|consultar)/],
    ['rama', /(corregir|errata|cambio pequeno|un cambio|arreglar|anadir una columna|renombrar)/],
  ];
  const RESPONDEDOR = {
    id: 'wt-aislar',
    titulo: '¿Necesito aislar este trabajo?',
    etiqueta: 'Lo que toca',
    intro: 'Describe lo que vas a hacer y te digo si conviene un worktree, una rama normal o nada. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: probar una nueva definición de absentismo sin romper el cierre',
    ejemplos: ['Probar una nueva definición de rotación sin romper el cierre', 'Arreglar el cierre urgente mientras sigo con el panel', 'Tres agentes que van a modificar archivos', 'Corregir una errata en el informe', 'Explícame qué hace kpis.py', 'Copiar la exportación de People Connect al worktree'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SALIDAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Voy a hacer esto: "${texto}". ¿Conviene hacerlo en un worktree aparte, en una rama normal o directamente? Ten en cuenta si hay otro trabajo en marcha, si quiero comparar resultados antes de decidir y si el proyecto necesita .env o un entorno de Python para funcionar.`,
  };

  // ---------- Arréglalo ----------
  const MONTAJE = {
    id: 'wt-montaje',
    titulo: 'El montaje de worktrees de un compañero',
    intro: 'Te pide ayuda porque “los worktrees no le funcionan y le han llenado OneDrive”. Pulsa lo que esté mal.',
    lineas: [
      { t: 'C:/Users/marta/OneDrive - Empresa/people-analytics/', fallo: 'Repositorio dentro de una carpeta sincronizada: el sincronizador y git tocan .git a la vez, y cada worktree multiplica los archivos que sube OneDrive. Proyecto en una carpeta local.' },
      { t: '  .claude/worktrees/rotacion/' },
      { t: '  .claude/worktrees/rotacion/datos/crudos/plantilla_nov.xlsx', fallo: 'Datos reales copiados dentro del worktree. Se leen desde su sitio con RUTA_DATOS; nunca se copian.' },
      { t: '  .claude/worktrees/prueba1/  (de hace 3 meses)', fallo: 'Worktrees olvidados: cada uno es una copia del proyecto. Al acabar, se integra o se borra.' },
      { t: '  .claude/worktrees/prueba2/  (de hace 3 meses)', fallo: 'Lo mismo: nombres sin significado y sin cerrar. Pon nombres que digan qué se prueba.' },
      { t: '  .gitignore: datos/, .venv/, .env' , fallo: 'Falta .claude/worktrees/: sin esa línea, git ve las copias como archivos nuevos del proyecto.' },
      { t: '  .worktreeinclude: (no existe)', fallo: 'Sin él, el .env no llega al worktree, el proceso no encuentra RUTA_DATOS… y por eso copió los datos.' },
      { t: '  .worktreeinclude (propuesto): .env' },
      { t: '  primer commit: (ninguno)', fallo: 'Un worktree parte de un commit: sin ningún commit no se puede crear.' },
      { t: '  .venv/ en la carpeta principal' },
      { t: '  en el worktree: "ModuleNotFoundError: pandas"', fallo: 'Cada worktree es un checkout nuevo: el entorno de Python se crea dentro (o se instala requirements.txt).' },
    ],
  };

  // ---------- Entiéndelo ----------
  const A_FONDO = [
    { t: 'Un repositorio, varias carpetas de trabajo', d: 'Un worktree es otra carpeta con el mismo repositorio git, en su propia rama. No duplica el historial: comparte .git con la carpeta principal. Lo que cambias en una no aparece en la otra hasta que integras la rama.' },
    { t: 'Dónde y cómo los crea Claude Code', d: 'Con <span class="font-mono text-[13px]">claude --worktree nombre</span> (o <span class="font-mono text-[13px]">-w</span>) se crea <span class="font-mono text-[13px]">.claude/worktrees/nombre/</span> en la rama <span class="font-mono text-[13px]">worktree-nombre</span>. Por defecto parte de la rama principal del remoto; para partir de lo que tienes en local, <span class="font-mono text-[13px]">"worktree": {"baseRef": "head"}</span> en los ajustes.' },
    { t: 'Lo que no viaja con git, no está', d: 'Un worktree es un checkout limpio: .env, .venv y los datos ignorados no aparecen. Para copiar archivos ignorados concretos (como .env) existe <span class="font-mono text-[13px]">.worktreeinclude</span>, con la sintaxis de .gitignore. El entorno de Python se crea dentro.' },
    { t: 'Al salir, decides', d: 'Si no cambiaste nada, el worktree se borra. Si hay cambios, Claude pregunta si lo conservas o lo eliminas; para volver: <span class="font-mono text-[13px]">claude --worktree nombre --resume</span>. Eliminar borra la carpeta, la rama y su trabajo.' },
    { t: 'También para agentes', d: 'Un subagente con <span class="font-mono text-[13px]">isolation: worktree</span> trabaja en una copia temporal, que se borra sola si no cambia nada. Es lo que evita que dos agentes que editan a la vez se pisen.' },
    { t: 'Requisitos', d: 'Hace falta un repositorio git con al menos un commit. Funciona igual sin remoto: es git en local, también dentro de la empresa.' },
  ];
  const COMPARATIVA = {
    titulo: 'Cuatro formas de no romper lo que funciona',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Commit previo', celdas: ['Una foto antes de cambiar, para volver si sale mal.', 'Un cambio pequeño y sin otro trabajo en marcha.', 'Quieres comparar versiones lado a lado o trabajar en dos cosas.'] },
      { nombre: 'Rama', celdas: ['Una línea de trabajo aparte en la misma carpeta.', 'Un cambio de varios pasos, de uno en uno.', 'Necesitas la versión estable a la vez (cambiar de rama cambia los archivos de la carpeta).'] },
      { nombre: 'Worktree', celdas: ['Otra carpeta del mismo repositorio, con su rama.', 'Probar algo arriesgado con lo estable intacto, o dos sesiones a la vez.', 'Es una errata: crear el entorno y luego cerrarlo cuesta más que el cambio.'] },
      { nombre: 'Copiar la carpeta', celdas: ['Duplicar el proyecto a mano.', 'Nunca en un proyecto con git.', 'Siempre: dos historiales que divergen, datos duplicados y nadie sabe cuál es la buena.'] },
    ],
    nota: 'En los cuatro casos, los datos no se mueven: el código cambia, los datos siguen en su sitio.',
  };
  const ARBOL = {
    id: 'wt-arbol',
    titulo: '¿Aíslo este trabajo?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Vas a modificar archivos?', si: 'q2', no: 'nada' },
      q2: { p: '¿Varios agentes van a modificar archivos a la vez?', si: 'agentes', no: 'q3' },
      q3: { p: '¿Hay otro trabajo en marcha que no quieres interrumpir?', ayuda: 'El cierre del mes, un cambio a medias, una urgencia.', si: 'paralelo', no: 'q4' },
      q4: { p: '¿Quieres comparar el resultado con la versión actual antes de decidir?', si: 'experimento', no: 'q5' },
      q5: { p: '¿Es un cambio de varios pasos?', si: 'rama', no: 'commit' },
    },
    resultados: {
      nada: { t: 'No hace falta aislar', porque: 'Leer y analizar no cambia nada.', ojo: 'Si acaba en cambios, decide entonces.' },
      agentes: { t: 'Subagentes con isolation: worktree', porque: 'Cada agente edita su copia y no se pisan.', ojo: 'Después hay que integrar cada rama: revisa los cambios de uno en uno.' },
      paralelo: { t: 'Un worktree para el trabajo nuevo', porque: 'Lo que estaba en marcha sigue intacto en su carpeta.', ojo: '.worktreeinclude con .env y un entorno de Python dentro.' },
      experimento: { t: 'Worktree y tabla antes | después', porque: 'Comparas lado a lado con los mismos datos y decides con cifras.', ojo: 'Si no se aprueba, elimínalo: no dejes worktrees olvidados.' },
      rama: { t: 'Una rama normal', porque: 'Un trabajo cada vez, de varios pasos: la rama basta.', ojo: 'Si surge una urgencia a mitad, ábrela en un worktree.' },
      commit: { t: 'Commit y adelante', porque: 'Un cambio pequeño: el commit previo es tu punto de vuelta.', ojo: 'Compruébalo antes del siguiente commit.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'En el worktree el proceso no encuentra los datos.', causa: 'El .env no se copia: es un archivo ignorado.', arreglo: '.worktreeinclude con .env en la raíz del proyecto. Nunca copiar los datos.' },
    { sintoma: '“ModuleNotFoundError” en el worktree.', causa: 'El entorno de Python (.venv) no se copia.', arreglo: 'Crear el entorno dentro del worktree desde requirements.txt.' },
    { sintoma: 'git status muestra cientos de archivos nuevos en .claude/worktrees/.', causa: 'Falta .claude/worktrees/ en .gitignore.', arreglo: 'Añadirlo y no hacer commit de esas carpetas.' },
    { sintoma: 'El disco u OneDrive se llena.', causa: 'Worktrees olvidados, o el proyecto dentro de una carpeta sincronizada.', arreglo: 'Integrar o borrar al terminar; proyecto en carpeta local.' },
    { sintoma: '“Can only use --worktree in a git repository”.', causa: 'La carpeta no es un repositorio git (o no tiene ningún commit).', arreglo: 'git init y un primer commit (lección de Carpetas).' },
  ];
  const AMBITOS = {
    intro: 'Aislar sirve en cualquier proyecto con algo que funciona y no se puede romper.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Probar otra forma de calcular la volatilidad en el TFM.', cambia: 'Worktree con la variante y backtest de las dos versiones con los mismos datos.', riesgo: 'Comparar con periodos distintos: fija el mismo rango de fechas en las dos.' },
      { ambito: 'Brecha salarial', caso: 'Probar a incluir complementos variables en la retribución.', cambia: 'Worktree con la definición nueva y tabla de brecha antes | después por categoría.', riesgo: 'Que la versión de prueba llegue a un informe oficial: nombra el worktree y las salidas como prueba.' },
      { ambito: 'Operaciones', caso: 'Reorganizar el código del panel de incidencias mientras sigue en uso.', cambia: 'Refactor en un worktree con prueba de paridad; el panel se sigue generando desde la carpeta principal.', riesgo: 'Integrar sin la paridad: misma salida antes y después, o no entra.' },
    ],
  };

  const COMENTADO = {
    titulo: 'Probar una definición nueva sin tocar lo oficial',
    encargo: 'Dirección pregunta cómo cambiaría el absentismo si no contaran las bajas de menos de 3 días.',
    planteamiento: [
      '¿Qué decisión apoya? Si cambiar la definición oficial de absentismo.',
      '¿Qué no puede pasar? Que el cierre del mes salga con una definición a medio cambiar.',
      '¿Cómo se verifica? Misma entrada, dos definiciones, una tabla de diferencias.',
      '¿Riesgos? Que la versión de prueba se confunda con la oficial, o que se copien datos para “hacerla funcionar”.',
    ],
    partes: [
      { etiqueta: 'Dónde trabajar', texto: 'Haz esto en un worktree aparte llamado absentismo-sin-bajas-cortas. La carpeta principal no se toca: ahí está el cierre de este mes.', por: 'Lo oficial queda intacto mientras pruebas.' },
      { etiqueta: 'El cambio', texto: 'En ese worktree, cambia la definición de absentismo en CLAUDE.md y en src/kpis.py para excluir las bajas de menos de 3 días naturales. Nada más.', por: 'Un solo cambio: si la cifra se mueve, sabes por qué.' },
      { etiqueta: 'La comparación', texto: 'Ejecuta el cierre en el worktree y en la carpeta principal con los mismos datos ficticios. Dame una tabla por departamento: antes | después | diferencia, y explica las tres diferencias mayores.', por: 'Dirección decide con una tabla, no con una opinión.' },
      { etiqueta: 'Límites', texto: 'Los datos se leen por RUTA_DATOS: no copies ningún dato al worktree. No hagas commit ni integres nada hasta que lo apruebe.', por: 'Apuntar, no copiar; y la decisión es de quien la tiene que tomar.' },
    ],
    descartado: 'Cambiar la fórmula directamente en la carpeta principal “y si no gusta lo deshago”: mientras tanto, cualquier cierre que se ejecute usa una definición no aprobada. Tampoco duplicar la carpeta del proyecto: dos historiales que nadie sabe reconciliar.',
    cierre: 'Este patrón (aislar, cambiar una cosa, comparar, decidir) sirve para cualquier cambio de definición, no solo de KPI.',
  };
  const WORKTREEINCLUDE = `# .worktreeinclude: archivos ignorados por git que SÍ se copian a cada worktree
# Solo configuración. Nunca datos.
.env`;
  const GITIGNORE_LINEA = `# Copias de trabajo de Claude Code: no entran en el repositorio
.claude/worktrees/`;
  const RETO_SOLUCION = `1. claude --worktree tablero-rediseno  → el rediseño, aparte.
   La carpeta principal sigue generando el tablero cada lunes.
2. Antes: .worktreeinclude con .env y .claude/worktrees/ en
   .gitignore; en el worktree, crear .venv desde requirements.txt.
3. Paridad: mismas cifras en el tablero viejo y en el nuevo con
   los mismos datos ficticios (solo cambia la presentación).
4. Si el viernes llega una urgencia del tablero viejo: se arregla
   en la carpeta principal, se hace commit y luego se integra
   en la rama del worktree.
5. Al terminar: integrar la rama en main y eliminar el worktree.`;

  const RECAMARA = [
    {
      id: 'wt-probar',
      titulo: 'Probar un cambio arriesgado en una copia aislada',
      cuando: 'Cambios de definición, reorganizaciones o cualquier cosa que no quieras que toque lo que está en producción.',
      texto: `Haz este cambio en un worktree aparte llamado {{nombre-que-diga-que-se-prueba}}: {{CAMBIO}}. La carpeta principal no se toca.

Es un [[cambio reversible|reversible]]: si no se aprueba, se elimina el worktree y su rama.

Los datos se leen por RUTA_DATOS ([[apunta, no copies|apuntar]]). Ejecuta el proceso en las dos carpetas con los mismos datos ficticios y dame una tabla antes | después | diferencia.

[[Criterio de aceptación|aceptacion]]: {{QUÉ TIENE QUE PASAR PARA INTEGRARLO}}. No hagas commit ni integres hasta que lo apruebe.`,
    },
    {
      id: 'wt-preparar',
      titulo: 'Preparar un proyecto para trabajar con worktrees',
      cuando: 'Una vez por proyecto, antes del primer worktree.',
      texto: `Prepara este proyecto para usar worktrees de Claude Code:

1. Comprueba que hay al menos un commit y que el proyecto no está en una carpeta sincronizada.
2. Añade .claude/worktrees/ al .gitignore.
3. Crea un .worktreeinclude solo con la configuración que hace falta para ejecutar (.env). [[Minimización de datos|minimizacion]]: ningún archivo de datos.
4. Dime cómo se crea el entorno de Python dentro de un worktree desde requirements.txt.

Enséñame los cambios antes de hacerlos.`,
    },
    {
      id: 'wt-agentes',
      titulo: 'Agentes que editan sin pisarse',
      cuando: 'Varios agentes van a modificar archivos a la vez.',
      texto: `Vas a repartir {{TRABAJO}} entre {{N}} subagentes. Cada uno que modifique archivos trabaja en su propio worktree; los que solo leen, no lo necesitan.

Cada uno con un [[encargo autosuficiente|encargo]] y un alcance que no se solape con los demás (archivos o carpetas distintos).

Al terminar, enséñame los cambios de cada rama por separado y una [[prueba de paridad|paridad]] de los resultados antes de integrar ninguna.`,
    },
  ];

  window.LECCIONES['orquestacion/worktrees'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "aislar-trabajos" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Quería probar otra fórmula de rotación y, cuando me di cuenta, el cierre del mes ya salía con la fórmula a medias.',
        quien: 'Lo que pasa cuando experimentas en la misma carpeta que usas para producir.',
        texto: 'Un arquitecto separa lo que funciona de lo que está probando. Un worktree es otra carpeta del mismo proyecto, en su propia rama: pruebas, comparas con cifras y decides. Además, es lo que permite trabajar en dos cosas a la vez o que varios agentes editen sin pisarse.',
      })}

      ${enUnMinuto([
        { t: 'Lo estable no se toca', d: 'El experimento va en otra carpeta del mismo repositorio. Si sale bien, se integra; si no, se borra.' },
        { t: 'Lo ignorado no viaja', d: '.env y .venv no están en el worktree. .worktreeinclude copia la configuración; los datos, nunca.' },
        { t: 'Decide con una tabla', d: 'Mismo proceso, mismos datos, dos versiones: antes | después | diferencia.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/worktrees',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Otra rotación, sin romper el cierre', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Un worktree por experimento</span>, con un nombre que diga qué se prueba.</p>
              <p><span class="text-white">.worktreeinclude con .env</span> para que funcione sin copiar datos.</p>
              <p><span class="text-white">Tabla antes | después</span> para que decida quien tiene que decidir.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Terminal y chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Hace falta aislar?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Worktrees que llenan OneDrive', html: encuentraFallos(MONTAJE) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Cómo funciona (consulta)', html: `
            ${esquema({
              titulo: 'probar un cambio de definición',
              nodos: [
                { quien: 'Tú', t: 'claude -w', d: 'Worktree con nombre claro.' },
                { quien: 'Código', t: 'Copia limpia', d: '.env por .worktreeinclude.' },
                { quien: 'Claude', t: 'Un cambio', d: 'CLAUDE.md y kpis.py.' },
                { quien: 'Datos', t: 'Mismos datos', d: 'Ficticios, por RUTA_DATOS.' },
                { quien: 'Claude', t: 'Tabla', d: 'Antes | después | diferencia.' },
                { quien: 'Tú', t: 'Integrar o borrar', d: 'Decisión con cifras.' },
              ],
              nota: 'La carpeta principal sigue funcionando durante todo el recorrido.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un worktree mal montado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu primer experimento aislado', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: una definición nueva, sin tocar lo oficial')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Preparamos el proyecto y probamos una definición',
              tiempo: '25 min',
              donde: 'En people-analytics (carpeta local, con al menos un commit), con datos ficticios.',
              pasos: [
                { t: 'Prepara el proyecto', copiar: 'Prepara este proyecto para worktrees: añade .claude/worktrees/ al .gitignore y crea un .worktreeinclude solo con .env. Enséñame los dos cambios y haz commit.', espera: 'Dos líneas nuevas y un commit. Ningún archivo de datos en .worktreeinclude.' },
                { t: 'Abre el worktree', detalle: 'En una terminal, dentro de la carpeta del proyecto:', copiar: 'claude --worktree absentismo-sin-bajas-cortas', espera: 'Claude arranca dentro de .claude/worktrees/absentismo-sin-bajas-cortas/.' },
                { t: 'Crea el entorno', copiar: 'Crea el entorno de Python de este worktree desde requirements.txt y comprueba que se lee RUTA_DATOS.', espera: 'pandas instalado y la ruta de datos encontrada, sin copiar nada.' },
                { t: 'Cambia y compara', detalle: 'Usa el prompt comentado de arriba.', espera: 'Una tabla por departamento con antes, después y diferencia.' },
                { t: 'Decide y cierra', copiar: 'No vamos a cambiar la definición todavía. Guarda la tabla en docs/decisiones.md de la carpeta principal y elimina el worktree y su rama.', espera: 'La decisión documentada en main; el worktree desaparece.' },
              ],
            })}
            ${plantilla('Plantilla: .worktreeinclude', WORKTREEINCLUDE, 'Sintaxis de .gitignore. Solo se copian los archivos que, además de estar aquí, git ignora.')}
            ${plantilla('Línea para tu .gitignore', GITIGNORE_LINEA)}
            ${hazloAhora({
              minutos: 15,
              texto: 'Piensa en una definición de tu trabajo que alguien ha cuestionado alguna vez (rotación, absentismo, plantilla media, coste por empleado). Escribe en una línea el cambio que probarías y qué tabla llevarías a la reunión.',
              entregable: 'tu próximo experimento aislado, listo para lanzarlo cuando lo pidan.',
            })}
            ${retoConSolucion({
              titulo: 'Rediseñar el tablero semanal sin dejar de enviarlo',
              nivel: 'sin ayuda',
              enunciado: 'Cada lunes envías un tablero de ausencias. Te piden rediseñarlo entero (dos semanas de trabajo), pero no puede dejar de enviarse ni un lunes. Describe cómo lo organizarías.',
              pistas: ['¿Dónde se sigue generando el tablero de cada lunes?', '¿Qué necesita el worktree para funcionar?', '¿Qué haces si hay una urgencia en el tablero viejo a mitad del rediseño?'],
              solucion: RETO_SOLUCION,
              comentarios: ['Lo estable sigue en la carpeta principal todo el tiempo.', 'La paridad de cifras demuestra que el rediseño solo cambia la presentación.', 'Las urgencias se arreglan en main y se llevan a la rama del rediseño.'],
            })}
            ${fichaEnlace('aislar-trabajos', 'Aislar trabajos: commit, rama o worktree', 'Cuándo usar cada uno, las preguntas para decidir y los síntomas de un worktree mal montado.')}
            ${versionCliente('Con un cliente, nunca se experimenta sobre lo que usa en producción: los cambios se prueban aparte y se presentan con su tabla de impacto antes de integrarlos. Es lo que le da confianza para pedirte el siguiente cambio.')}
            ${piezaInsignia('El Copiloto ya admite experimentos: cambios de definición probados en paralelo, comparados con cifras y aprobados antes de tocar el cierre oficial.')}
            ${repaso([
              { p: '¿Qué es un worktree?', r: 'Otra carpeta de trabajo del mismo repositorio git, en su propia rama. Comparte el historial con la carpeta principal.' },
              { p: '¿Por qué no aparece .env en un worktree nuevo y cómo se arregla?', r: 'Porque git lo ignora y el worktree es un checkout limpio. Con .worktreeinclude, que copia archivos ignorados concretos.' },
              { p: '¿Qué no se copia nunca a un worktree?', r: 'Los datos. Se siguen leyendo desde su sitio con RUTA_DATOS.' },
              { p: '¿Cuándo usas isolation: worktree en un subagente?', r: 'Cuando varios agentes van a modificar archivos a la vez. Los que solo leen no lo necesitan.' },
              { p: '¿Qué pasa al salir de un worktree con cambios?', r: 'Claude pregunta si lo conservas o lo eliminas. Conservado, se reabre con claude --worktree nombre --resume.' },
            ])}
          ` },
        ],
      })}

      ${fuente('worktrees: documentación oficial de Claude Code (code.claude.com/docs/en/worktrees, /common-workflows y /sub-agents), consultada en noviembre de 2026. Las cifras de la sesión son ilustrativas.')}
    `,
  };
})();
