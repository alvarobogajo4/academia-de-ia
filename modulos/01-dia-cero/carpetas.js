// Pilar 01, lección "Carpetas: el repositorio de un proyecto de datos de HR" (formato v4, piloto: la lección como academia)
// Recorrido en pestañas: míralo en una sesión real → cómo se dice en el chat → pruébalo → arregla un proyecto heredado → entiéndelo → aplícalo.
// Caso: el cierre mensual de People Analytics → pieza 1 del proyecto insignia. Casos de otros ámbitos: trading, vivienda, brecha salarial, operaciones.

(function () {
  const { encargo, apartado, caja, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, recamara } = window.Piezas;

  const CARPETAS = [
    { id: 'crudos', donde: 'datos/crudos/', quien: 'Las exportaciones originales del HRIS, tal cual llegan.', cuando: 'Nadie las modifica y no van a git. Si algo sale mal, se vuelve a ellas.' },
    { id: 'ficticios', donde: 'datos/ficticios/', quien: 'Datos inventados con la misma forma que los reales.', cuando: 'Para desarrollar, probar y enseñar el proyecto sin exponer a nadie.' },
    { id: 'procesados', donde: 'datos/procesados/', quien: 'Lo que sale de tu limpieza: tablas listas para calcular.', cuando: 'Se regeneran con un comando, así que tampoco van a git.' },
    { id: 'src', donde: 'src/', quien: 'El código del pipeline: cargar, limpiar, calcular, redactar.', cuando: 'Lo que hace el trabajo cada mes. Sí va a git.' },
    { id: 'notebooks', donde: 'notebooks/', quien: 'Exploraciones y pruebas.', cuando: 'El borrador. Lo que funciona se pasa a src/.' },
    { id: 'salidas', donde: 'salidas/', quien: 'Informes, gráficos y tablas que se entregan.', cuando: 'El resultado de cada cierre, con fecha en el nombre.' },
    { id: 'docs', donde: 'docs/', quien: 'Diccionario de datos, definiciones, decisiones y fuentes.', cuando: 'Lo que un compañero nuevo necesita leer el primer día.' },
    { id: 'claude', donde: '.claude/', quien: 'Reglas por zona, skills, agentes y permisos del proyecto.', cuando: 'La configuración de cómo trabaja la IA aquí (pilares 04 a 06).' },
  ];
  const ESTRUCTURA = `people-analytics/
├── CLAUDE.md
├── .gitignore         ← datos/crudos/, datos/procesados/, .env
├── datos/
│   ├── crudos/        ← originales del HRIS (fuera de git)
│   ├── ficticios/     ← inventados, para desarrollar
│   └── procesados/    ← regenerables (fuera de git)
├── src/               ← el pipeline del cierre
├── notebooks/         ← exploración
├── salidas/           ← informes y gráficos entregables
├── docs/              ← diccionario de datos y decisiones
└── .claude/           ← reglas, skills y agentes`;
  const A_FONDO = [
    { t: 'Git no guarda carpetas vacías', d: 'Solo guarda archivos. Por eso cada carpeta lleva un README.md de una línea: así existe en todos los ordenadores que clonen el proyecto y, de paso, explica qué va dentro.' },
    { t: '.gitignore decide qué no se sube', d: 'Un archivo de texto en la raíz con una ruta por línea (<span class="font-mono text-[13px]">datos/crudos/</span>, <span class="font-mono text-[13px]">datos/procesados/</span>, <span class="font-mono text-[13px]">.env</span>). Git deja de ver lo que coincide con esas rutas.' },
    { t: 'Ignorar no borra el pasado', d: 'Si un archivo ya se subió en un commit, añadirlo después a .gitignore no lo quita del historial: sigue en cada copia del repositorio. Por eso el .gitignore se escribe <span class="text-white">antes del primer commit</span>.' },
    { t: 'Privado no significa seguro para datos personales', d: 'Un repositorio privado se copia entero en cada ordenador que lo clona, con todo su historial. Los datos de personas no van a git, tampoco a uno privado.' },
    { t: 'Regenerable es reproducible', d: 'Si datos/procesados/ y salidas/ salen de los crudos con un comando, perder un archivo no es grave y cualquier cifra se puede rastrear hasta su origen. Si se hicieron a mano, no.' },
    { t: 'Claude lee la estructura', d: 'Al empezar, Claude explora el proyecto como un compañero nuevo. Nombres que dicen qué hay dentro y un mapa en CLAUDE.md hacen que acierte antes y gaste menos contexto buscando.' },
  ];
  const COMPARATIVA = {
    titulo: 'Las ocho carpetas, frente a frente',
    cols: ['Qué guarda y si va a git', 'Úsala cuando', 'No la uses cuando'],
    filas: [
      { nombre: 'datos/crudos/', celdas: ['El original tal cual llega. Fuera de git.', 'Es la exportación del sistema (People Connect, un proveedor, Eurostat) sin tocar.', 'Ya lo has limpiado o modificado: eso es un procesado.'] },
      { nombre: 'datos/ficticios/', celdas: ['Datos inventados con la forma de los reales. Sí va a git.', 'Desarrollas, pruebas, enseñas el proyecto o pides ayuda a Claude.', 'Contienen algo copiado de los reales, aunque sea “solo una muestra”.'] },
      { nombre: 'datos/procesados/', celdas: ['Resultados intermedios. Fuera de git.', 'Se pueden regenerar con un comando desde los crudos.', 'Los has corregido a mano: entonces no se pueden regenerar y el arreglo debe ir al código.'] },
      { nombre: 'src/', celdas: ['El código que ejecuta el proceso. Sí va a git.', 'Es un paso que el cierre necesita siempre.', 'Es una prueba de una tarde: eso es un notebook.'] },
      { nombre: 'notebooks/', celdas: ['Exploración. Va a git si no muestra datos reales en sus salidas.', 'Pruebas una idea o un gráfico.', 'El cierre depende de él: pásalo a src/.'] },
      { nombre: 'salidas/', celdas: ['Lo que se entrega, con fecha en el nombre.', 'Es un informe, gráfico o tabla para otra persona.', 'Es un paso intermedio que nadie lee: va a procesados.'] },
      { nombre: 'docs/', celdas: ['Diccionario, definiciones, decisiones, fuentes. Sí va a git.', 'Es conocimiento que alguien necesitará leer.', 'Son reglas que Claude debe seguir siempre: van en CLAUDE.md.'] },
      { nombre: '.claude/', celdas: ['Configuración de la IA: reglas por zona, skills, agentes, permisos.', 'Cambia cómo trabaja Claude en este proyecto.', 'Son tus preferencias personales: van en tu configuración de usuario.'] },
    ],
    nota: '<span class="text-white">La pregunta que decide casi todo:</span> ¿se puede regenerar con un comando? Si sí, no hace falta guardarlo en git. Si no, o es un original (crudos) o es trabajo tuyo (código y documentos).',
  };
  const ARBOL = {
    id: 'carpetas-donde',
    titulo: '¿Dónde guardo este archivo?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Lo has escrito tú (código, configuración o documentación)?', ayuda: 'Frente a datos o resultados que salen de un sistema o de un cálculo.', si: 'q2', no: 'q5' },
      q2: { p: '¿Configura cómo trabaja Claude en el proyecto?', ayuda: 'Reglas por zona, skills, agentes, permisos.', si: 'claude', no: 'q3' },
      q3: { p: '¿Es código que el proceso ejecuta cada vez?', si: 'src', no: 'q4' },
      q4: { p: '¿Es una exploración o prueba que aún no forma parte del proceso?', si: 'notebooks', no: 'docs' },
      q5: { p: '¿Se entrega a otra persona (informe, gráfico, tabla)?', si: 'salidas', no: 'q6' },
      q6: { p: '¿Son datos inventados?', si: 'ficticios', no: 'q7' },
      q7: { p: '¿Se puede regenerar con un comando a partir de otros datos?', si: 'procesados', no: 'crudos' },
    },
    resultados: {
      claude: { t: '.claude/', porque: 'Es la configuración de la IA del proyecto y la comparte el equipo.', ojo: 'Los ajustes solo tuyos van en .claude/settings.local.json, que no se sube.' },
      src: { t: 'src/', porque: 'Lo que el proceso necesita cada vez tiene que ser código versionado, no un notebook ni un paso a mano.', ojo: 'Nada de rutas a datos reales escritas dentro del código: léelas de la configuración.' },
      notebooks: { t: 'notebooks/', porque: 'Es el borrador: libertad para probar sin romper el proceso.', ojo: 'Un notebook guarda sus salidas: si muestra datos reales, límpialas antes de hacer commit.' },
      docs: { t: 'docs/', porque: 'Es conocimiento para personas: diccionario de datos, decisiones, fuentes.', ojo: 'Si es una regla que Claude debe cumplir siempre, va en CLAUDE.md, no aquí.' },
      salidas: { t: 'salidas/', porque: 'Lo entregado queda archivado, con fecha en el nombre, y se puede rehacer desde src/.', ojo: 'Si la salida contiene datos individuales, tampoco va a git. Lo que se entrega a dirección, mejor agregado.' },
      ficticios: { t: 'datos/ficticios/', porque: 'Con datos inventados se desarrolla, se prueba y se enseña sin exponer a nadie. Pueden ir a git.', ojo: 'Inventados de verdad: una “muestra anonimizada” de los reales no es ficticia.' },
      procesados: { t: 'datos/procesados/', porque: 'Si se regenera con un comando, perderlo no es grave: no hace falta guardarlo en git.', ojo: 'Si alguna vez lo corriges a mano, deja de ser regenerable: lleva la corrección al código.' },
      crudos: { t: 'datos/crudos/', porque: 'Es un original que no se puede rehacer: se guarda intacto, fuera de git, y es la carpeta que protegerás con permisos.', ojo: 'Anota de dónde salió y cuándo (en docs/fuentes.md): dentro de un año nadie lo recordará.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Hay tres archivos “plantilla_FINAL” y nadie sabe cuál es el bueno.', causa: 'No hay separación entre el original y lo procesado, y los cambios se hacen a mano.', arreglo: 'El original en datos/crudos/; todo lo demás se regenera desde src/. Las versiones las guarda git, no el nombre del archivo.' },
    { sintoma: 'git status muestra la exportación del HRIS como archivo nuevo.', causa: 'Falta el .gitignore o no incluye datos/crudos/.', arreglo: 'Añade la ruta al .gitignore antes de hacer commit y comprueba que desaparece de git status.' },
    { sintoma: 'Subí un Excel con datos personales, lo borré, y sigue en el historial.', causa: 'Borrar un archivo no lo quita de los commits anteriores.', arreglo: 'Avisa a quien gestione el repositorio y a protección de datos: hay que limpiar el historial y tratarlo como incidente. Prevención: .gitignore desde el primer commit.' },
    { sintoma: 'No consigo reproducir el informe del mes pasado.', causa: 'Parte del cálculo vive en un notebook o en pasos manuales.', arreglo: 'Pasa cada paso del cierre a src/ y deja en salidas/ solo lo que se puede regenerar.' },
    { sintoma: 'Claude busca por todo el proyecto antes de encontrar algo.', causa: 'Carpetas con nombres genéricos (“varios”, “nuevo”) y sin README.', arreglo: 'Nombres que digan qué hay dentro, un README por carpeta y el mapa del proyecto en CLAUDE.md.' },
    { sintoma: 'No puedo enseñar el proyecto a mi jefe sin enseñar datos de personas.', causa: 'No hay datos ficticios: todo se desarrolló sobre los reales.', arreglo: 'Crea datos/ficticios/ con la misma forma y desarrolla siempre sobre ellos.' },
  ];
  const RETO_SOLUCION = `trading-spy/
├── CLAUDE.md          ← regla clave: nunca datos posteriores a la fecha de predicción
├── .gitignore         ← datos/crudos/, datos/procesados/, modelos/, .env
├── datos/
│   ├── crudos/        ← precios del proveedor, tal cual (fecha de descarga en docs/)
│   └── procesados/    ← rendimientos y variables (se regeneran)
├── src/
│   ├── preparar.py    ← crudos → procesados
│   ├── entrenar.py    ← entrena con semilla fija
│   └── backtest.py    ← evalúa solo fuera de muestra
├── modelos/           ← modelos entrenados (se regeneran, fuera de git)
├── experimentos/      ← un registro por prueba: parámetros y resultado
├── notebooks/         ← exploración
├── salidas/           ← gráficos y tablas de la memoria del TFM
└── docs/              ← fuentes, decisiones y bibliografía`;
  const COMENTADO = {
    titulo: 'Que Claude proponga la estructura y la justifique',
    encargo: 'Empiezo un proyecto nuevo y quiero la estructura bien desde el principio.',
    planteamiento: [
      '<span class="text-white">¿Qué quiero de verdad?</span> No carpetas: reglas. Cada carpeta existe porque lo que hay dentro se trata de una forma distinta (se sube o no, se regenera o no).',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué datos son reales, cuáles son sensibles y quién usará el proyecto. Se lo digo.',
      '<span class="text-white">¿Cómo sé que es buena?</span> Si dos carpetas tienen la misma regla, sobra una. Si una carpeta no tiene regla, sobra.',
      '<span class="text-white">¿Qué riesgo hay?</span> El primer commit. Pido el .gitignore antes de crear nada.',
    ],
    partes: [
      { etiqueta: 'Contexto: el proyecto, sus datos y quién lo usará', texto: 'Voy a empezar {{PROYECTO}}: {{QUÉ HACE EN DOS FRASES}}. Los datos de origen son {{FUENTE}} y {{SON / NO SON}} datos personales. Lo usaré yo y quizá una compañera, y se compartirá con las herramientas de la empresa (SharePoint y Teams), no con GitHub.', por: 'La fuente y si hay datos personales cambian la estructura entera. Decir cómo se compartirá evita que Claude dé por hecho GitHub, que en un proyecto de la empresa no es una opción.' },
      { etiqueta: 'Restricciones que no se negocian', texto: 'Restricciones: los originales nunca se modifican; nada con datos personales ni secretos va a git; todo resultado se tiene que poder regenerar con un comando desde los originales.', por: 'Son las tres reglas que hacen un proyecto de datos reproducible y seguro. Dichas al principio, Claude diseña a partir de ellas en lugar de añadirlas al final.' },
      { etiqueta: 'La tarea: proponer antes de crear', texto: 'Propón la estructura de carpetas como un árbol. Al lado de cada carpeta, una línea con qué va dentro, si va a git y por qué. Propón también el .gitignore. No crees nada todavía.', por: '“No crees nada todavía” te deja revisar el diseño cuando cambiarlo es gratis. Pedir el porqué de cada carpeta te obliga a ti a entenderla.' },
      { etiqueta: 'El criterio de calidad', texto: 'Cada carpeta debe tener una regla distinta (qué contiene, si va a git, si se regenera). Si dos carpetas tendrían la misma regla, fusiónalas. Nada de carpetas “por si acaso”.', por: 'Es el criterio de la comparativa de esta lección, convertido en instrucción. Evita las estructuras de plantilla con quince carpetas vacías.' },
    ],
    descartado: '“Créame la estructura de un proyecto de datos.” Saldría una plantilla genérica con carpetas que no necesitas, sin pensar en qué va a git ni en qué datos son sensibles, y ya creada: revisarla cuesta más que diseñarla.',
    cierre: 'Úsalo al empezar cualquier proyecto. Cuando estés de acuerdo con el árbol, pídele que lo cree con un README por carpeta y haz el primer commit solo después de comprobar git status.',
  };
  const AMBITOS = {
    intro: 'La estructura cambia con el ámbito, pero las preguntas son las mismas: qué es original, qué se regenera, qué se entrega y qué no debe salir del ordenador.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading con machine learning sobre el SPY.', cambia: 'Aparecen dos carpetas nuevas: <span class="text-white">modelos/</span> (entrenados, se regeneran, fuera de git) y <span class="text-white">experimentos/</span> (un registro por prueba con sus parámetros y resultado), para saber qué configuración produjo cada cifra de la memoria.', riesgo: 'Probar cien variantes y quedarse con la mejor sin registrarlas: el resultado parece mejor de lo que es. El registro de experimentos lo hace visible.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel de asequibilidad con datos de Eurostat.', cambia: 'Los datos son públicos y pequeños: pueden ir a git para que otro reproduzca el panel, con la fecha de descarga anotada. El .pbix es binario: git guarda versiones, pero las medidas DAX conviene documentarlas aparte en texto.', riesgo: 'Eurostat revisa series a posteriori: sin la fecha de descarga, dos versiones del panel darán cifras distintas sin explicación.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo y la auditoría salarial.', cambia: 'Los crudos son salarios individuales: mejor fuera del proyecto, en una ubicación protegida que el script lee. En el proyecto, solo ficticios para desarrollar y salidas agregadas.', riesgo: 'Un CSV de salarios en una carpeta sincronizada o en un commit es una fuga de datos sensibles. La estructura es tu primera barrera.' },
    ],
  };
  // ---------- Recámara de prompts: los de esta lección, listos para un proyecto real ----------
  // [[frase|id]] = vocabulario de arquitecto (js/datos/glosario.js)
  const RECAMARA = [
    {
      id: 'estructura-nueva',
      titulo: 'Diseñar la estructura de un proyecto nuevo',
      cuando: 'El primer día de cualquier proyecto de datos, antes de que exista ningún archivo.',
      texto: `Voy a empezar {{PROYECTO}}: {{QUÉ HACE, EN DOS FRASES}}. Los datos de origen salen de {{People Connect / otra fuente}} y {{son / no son}} datos personales. Lo usaremos {{quién}} y se compartirá con las herramientas de la empresa (SharePoint y Teams), no con GitHub.

[[Restricciones no negociables|restriccion]]: los originales nunca se modifican; nada con datos personales ni secretos entra en el repositorio; todo resultado tiene que ser [[regenerable|regenerable]] con un comando desde los originales.

[[Propón antes de crear|proponer]]: la estructura como un árbol, con una línea por carpeta (qué contiene, si entra en el repositorio y por qué) y el .gitignore. Cada carpeta debe tener una regla distinta; si dos comparten regla, fusiónalas. No crees nada todavía.`,
    },
    {
      id: 'reorganizar-heredado',
      titulo: 'Reorganizar un proyecto heredado sin romper nada',
      cuando: 'Te dejan una carpeta desordenada (o es la tuya de hace un año) y tiene que seguir funcionando.',
      texto: `Antes de cambiar nada, haz un [[inventario|inventario]] y solo informa: ¿el proyecto está en git? ¿Hay datos personales, secretos o rutas de mi ordenador en algún archivo o en el historial?

Después clasifica cada archivo contra esta estructura objetivo: {{PEGA EL ÁRBOL}}. Lo que no sepas clasificar, márcalo: no decidas por mí qué versión es la buena.

Cuando lo apruebe, hazlo de forma [[reversible|reversible]]: rama nueva y git mv. No borres nada; lo dudoso va a revisar/.

[[Criterio de aceptación|aceptacion]]: con los datos ficticios, el proceso da las mismas cifras antes y después. Si algo se convierte de notebook a script, haz una [[prueba de paridad|paridad]] antes de retirar el notebook.`,
    },
    {
      id: 'revisar-antes-commit',
      titulo: 'Revisar qué se sube antes del primer commit',
      cuando: 'Antes del primer commit y cada vez que añadas una carpeta o un tipo de archivo nuevo.',
      texto: `Antes de hacer commit, ejecuta git status y lista todo lo que entraría en el repositorio. Señala cualquier archivo con datos personales, secretos o rutas de mi ordenador, y cualquier resultado que no sea [[regenerable|regenerable]].

Aplica [[minimización de datos|minimizacion]]: si algo no es imprescindible en el repositorio, propón sacarlo con el .gitignore. No hagas commit hasta que lo confirme.`,
    },
    {
      id: 'adaptar-tipo',
      titulo: 'Adaptar la estructura a otro tipo de proyecto',
      cuando: 'El proyecto no es un pipeline de datos: un panel de Power BI, un modelo de machine learning, una app para el equipo.',
      texto: `Adapta esta estructura base a {{TIPO DE PROYECTO}}: {{PEGA EL ÁRBOL BASE}}.

Dime qué carpetas añades, cuáles sobran y por qué. Mantén una única [[fuente de verdad|fuente]] para cada dato: los originales en un solo sitio y todo lo demás derivado de ellos. Si los datos viven fuera del proyecto (SharePoint), [[apunta a ellos, no los copies|apuntar]].

Señala los riesgos propios de este tipo de proyecto y cómo los cubre la estructura. [[Propón antes de crear|proponer]]: no crees nada todavía.`,
    },
  ];

  // ---------- 1 · Míralo: una sesión real ----------
  const SESION_ARRANQUE = {
    id: 'carpetas-arranque',
    titulo: 'Arrancar el repositorio del Copiloto',
    situacion: 'Carpeta people-analytics vacía, abierta en VS Code, con Claude Code arrancado en el terminal. Así lo haría alguien con experiencia, incluido el primer error típico.',
    turnos: [
      { de: 'tu', t: 'Créame la estructura de un proyecto de datos de RR. HH.' },
      { de: 'claude', t: '<p>Creo la estructura estándar de un proyecto de ciencia de datos:</p><p class="font-mono text-[12px] text-tenue">● data/raw · data/external · data/interim · data/processed · models/ · reports/figures · references/ · src/features · src/visualization · setup.py …</p><p>14 carpetas creadas.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Una plantilla genérica, en inglés, con carpetas que no vas a usar (models, external) y ya creada: revisarla cuesta más que diseñarla. Y lo grave: no sabe que tus datos son personales, así que no ha pensado qué no debe ir a git.' },
      { de: 'tu', t: 'Para. Deshaz lo que has creado.\nAntes de crear nada: es el cierre mensual de RR. HH., los datos salen de People Connect y son datos personales. Los originales nunca se modifican ni van a git.\nPropón la estructura como un árbol, con una línea por carpeta: qué va dentro, si va a git y por qué. Propón también el .gitignore. No crees nada todavía.' },
      { de: 'claude', t: '<p>Borro las 14 carpetas. Propuesta:</p><p class="whitespace-pre font-mono text-[12px] text-tenue">datos/crudos/      originales de People Connect · NO va a git\ndatos/ficticios/   inventados, misma forma · sí\ndatos/procesados/  salen de los crudos con un script · NO\nsrc/ · notebooks/ · salidas/ · docs/ · .claude/</p><p>.gitignore: datos/crudos/*, datos/procesados/*, .env</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Tres frases cambiaron el resultado: qué datos son (personales), qué regla no se negocia (originales intactos, fuera de git) y “propón, no crees”. Ahora revisas cuando cambiar es gratis.' },
      { de: 'tu', t: '¿Por qué separas datos/procesados de salidas? Si tuvieran la misma regla, fusiónalas.' },
      { de: 'claude', t: '<p>Tienen reglas distintas: procesados se regenera y no lo lee nadie, así que no va a git; salidas es lo que se entrega a personas, con fecha en el nombre. Las mantengo separadas.</p>' },
      { de: 'mentor', t: 'Preguntar el porqué no es desconfianza: es como aprendes la estructura. Y la pregunta “si tienen la misma regla, fusiónalas” evita carpetas por si acaso.' },
      { de: 'tu', t: 'De acuerdo. Primero el .gitignore. Después crea las carpetas con un README.md de una línea en cada una que diga qué va dentro y si va a git.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Write .gitignore\n● Write datos/crudos/README.md … (8 README)</p><p>Estructura creada.</p>' },
      { de: 'tu', t: 'Ejecuta git status y dime si aparece algún archivo de datos. No hagas commit todavía.' },
      { de: 'claude', t: '<p>Aparecen .gitignore y los 8 README. De datos/crudos/ solo el README: el .gitignore funciona. Ningún dato.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Comprobar antes del primer commit es la costumbre que te salva: lo que se sube una vez queda en el historial aunque luego lo borres. Ahora sí: “Haz el primer commit: Estructura del Copiloto”.' },
    ],
  };

  // ---------- 2 · Cómo se dice ----------
  const FRASES = {
    titulo: 'Ocho frases para estructurar un proyecto con Claude Code',
    intro: 'Claude crea las carpetas en segundos. Lo que marca la diferencia es lo que le dices. Cada idea de la lección, convertida en la frase que escribes.',
    frases: [
      { idea: 'Proponer antes de crear', frase: 'Propón la estructura de carpetas como un árbol, con una línea por carpeta: qué va dentro, si va a git y por qué. No crees nada todavía.', nota: 'Revisas cuando cambiar es gratis.' },
      { idea: 'Dar el contexto que lo cambia todo', frase: 'Los datos salen de People Connect y son datos personales. Los originales nunca se modifican ni van a git.', nota: 'Sin esto, Claude diseña para un proyecto cualquiera.' },
      { idea: 'El .gitignore, lo primero', frase: 'Antes de crear nada más, escribe el .gitignore: fuera datos/crudos/, datos/procesados/, .env y .claude/settings.local.json.', nota: 'Lo que se sube una vez queda en el historial.' },
      { idea: 'Comprobar antes del commit', frase: 'Ejecuta git status y dime si aparece algún archivo de datos. No hagas commit todavía.' },
      { idea: 'Preguntar dónde va algo', frase: 'Me ha llegado la exportación de noviembre de People Connect. ¿En qué carpeta va según los README del proyecto, y puede ir a git?', nota: 'Si duda, el README de esa carpeta necesita una línea más.' },
      { idea: 'Entender el porqué (y podar)', frase: '¿Por qué separas datos/procesados de salidas? Si dos carpetas tienen la misma regla, fusiónalas.' },
      { idea: 'Datos para trabajar sin riesgo', frase: 'Crea datos/ficticios/plantilla.csv con 300 empleados inventados y las mismas columnas que la exportación de People Connect. Sin nombres ni DNI.' },
      { idea: 'Ordenar algo que ya existe', frase: 'Antes de mover nada, haz un inventario: cada archivo, a qué carpeta iría y por qué. Después muévelos con git mv en una rama nueva. No borres nada.', nota: 'Lo verás entero en la pestaña Arréglalo.' },
    ],
  };

  // ---------- 3 · Pruébalo ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const PERSONAL = /(dni|nombre|salario|sueldo|nomina|personal|emplead|baja medica|direccion|telefono)/;
  const DONDE = {
    secreto: { t: '.env (fuera del proyecto compartido)', git: 'Nunca.', porque: 'Es un secreto: una clave, una contraseña o un token. Va en .env, que está en el .gitignore.', ojo: 'Si alguna vez se subió a git, dala por comprometida y cámbiala: sigue en el historial.' },
    claude: { t: 'CLAUDE.md o .claude/', git: 'Sí (salvo .claude/settings.local.json, que es solo tuyo).', porque: 'Configura cómo trabaja Claude en este proyecto. Una regla para todo el proyecto va en CLAUDE.md; una que solo aplica a una carpeta, en .claude/rules/; skills, agentes y permisos, en .claude/.', ojo: 'Una instrucción no es una barrera: si Claude no debe tocar los datos nunca, eso se bloquea con permisos (pilar 06).' },
    anonimizada: { t: 'datos/crudos/ (no es ficticio)', git: 'No.', porque: 'Una muestra “anonimizada” de datos reales sigue saliendo de personas reales: a menudo se puede reidentificar.', ojo: 'Si necesitas datos para trabajar sin riesgo, pide a Claude datos inventados con la misma forma.' },
    notebook: { t: 'notebooks/', git: 'Sí, si sus salidas no muestran datos reales.', porque: 'Es exploración: libertad para probar sin romper el proceso.', ojo: 'Si el cierre depende de este notebook, ya no es exploración: pásalo a src/.' },
    procesados: { t: 'datos/procesados/', git: 'No: se regenera con un comando.', porque: 'Es un resultado intermedio que sale de los originales con tu código.', ojo: 'Si lo corriges a mano deja de ser regenerable: lleva la corrección al script.' },
    src: { t: 'src/', git: 'Sí.', porque: 'Es código que el proceso ejecuta: tiene que estar versionado y ser reproducible.', ojo: 'Nada de rutas a datos reales ni claves escritas dentro del código.' },
    ficticios: { t: 'datos/ficticios/', git: 'Sí.', porque: 'Datos inventados con la forma de los reales: con ellos desarrollas, pruebas y enseñas sin exponer a nadie.' },
    salidas: { t: 'salidas/', git: 'Sí, si es agregado; no, si tiene datos individuales.', porque: 'Es lo que se entrega a otra persona. Con la fecha en el nombre, cada cierre queda archivado.', ojo: 'Las versiones las guarda git: nada de “FINAL_v2” en el nombre.' },
    docs: { t: 'docs/', git: 'Sí.', porque: 'Es conocimiento para personas: diccionario de datos, definiciones, decisiones o fuentes.', ojo: 'Si es una regla que Claude debe cumplir siempre, va en CLAUDE.md.' },
    crudos: { t: 'datos/crudos/', git: 'No.', porque: 'Es un original de un sistema o de un proveedor: se guarda intacto y todo lo demás se regenera a partir de él.', ojo: 'Anota en docs/fuentes.md de dónde salió y cuándo.' },
  };
  // Reglas en orden: la primera que encaja decide
  const REGLAS = [
    ['secreto', /(clave|contrasena|password|token|api ?key|credencial|secret)/],
    ['claude', /((regla|instruccion|norma)s?\b.{0,40}claude|claude.{0,40}(regla|instruccion|norma)|skill|subagente|agente|settings|permisos)/],
    ['anonimizada', /(anonimiz|seudonimiz|muestra de (los )?(datos )?reales)/],
    ['notebook', /(notebook|ipynb|jupyter)/],
    ['procesados', /(procesad|intermedi|parquet|\b(csv|tabla|archivo|fichero|datos|excel)\b.{0,40}(genera|sale|resultado|limpi|unir|unid|cruz|calcul|agreg))/],
    ['src', /(\.py\b|\.r\b|\bscript|codigo|funcion|pipeline|macro)/],
    ['ficticios', /(inventad|ficticio|falso|simulad|sintetic|de prueba|para probar)/],
    ['salidas', /(informe|presentacion|\.pdf|pptx|powerpoint|docx|grafico|comite|direccion|entregable|pbix|dashboard|panel)/],
    ['docs', /(diccionario|documentacion|notas|acta|reunion|decision|definicion|readme|manual|fuentes|metodologia)/],
    ['notebook', /(explorar|exploracion|probar una idea|borrador)/],
    ['procesados', /(limpi|calculad|agregad|unid[oa]s?|cruzad)/],
    ['crudos', /(export|original|descarg|people connect|hris|sap|tal cual|extraccion|me llega|me manda|me envia|eurostat|proveedor|nomina|excel)/],
  ];
  const RESPONDEDOR = {
    id: 'carpetas-donde-va',
    titulo: '¿Dónde va este archivo?',
    intro: 'Descríbelo con tus palabras y te digo en qué carpeta va, si puede ir a git y por qué. Funciona con las reglas de esta lección, sin IA: si no lo tiene claro, te da la frase para preguntárselo a Claude Code.',
    placeholder: 'Por ejemplo: el Excel de nóminas que me manda Administración cada mes',
    ejemplos: ['La exportación de bajas de People Connect, tal cual', 'El CSV que genera mi script de limpieza', 'Un notebook donde pruebo gráficos de absentismo', 'El PDF del informe para el comité', '300 empleados inventados para hacer pruebas', 'Un txt con la clave de la API'],
    responder(texto) {
      const n = norm(texto);
      const regla = REGLAS.find(([, re]) => re.test(n));
      if (!regla) return null;
      const r = { ...DONDE[regla[0]] };
      if (PERSONAL.test(n) && ['crudos', 'procesados', 'salidas'].includes(regla[0]))
        r.ojo = `Contiene datos personales: fuera de git siempre, y en el pilar 06 bloquearás su carpeta con permisos. ${r.ojo || ''}`;
      return r;
    },
    preguntaClaude: (texto) => `Tengo este archivo: "${texto}". Según la estructura y los README de este proyecto, ¿en qué carpeta debería ir y por qué? ¿Puede ir a git? Si contiene datos personales o secretos, dímelo. No lo muevas todavía.`,
  };

  const PROYECTOS = {
    id: 'carpetas-proyectos',
    titulo: 'La estructura cambia con el proyecto',
    intro: 'Las preguntas son siempre las mismas (qué es original, qué se regenera, qué se entrega, qué no debe salir del ordenador). Las respuestas, no. Elige un tipo de proyecto.',
    opciones: [
      { id: 'cierre', t: 'Cierre mensual (HR)', arbol: null, cambia: 'Es la base: crudos y ficticios separados, todo regenerable desde src/, salidas con fecha.', prompt: 'Voy a empezar el proyecto del cierre mensual de RR. HH. con exportaciones de People Connect (datos personales). Propón la estructura como un árbol, con una línea por carpeta: qué va dentro, si va a git y por qué, y el .gitignore. No crees nada todavía.' },
      { id: 'powerbi', t: 'Panel de Power BI', arbol: `panel-rotacion/
├── CLAUDE.md
├── datos/
│   ├── crudos/        ← exportaciones (fuera de git)
│   └── modelo/        ← tablas limpias que lee Power BI (se regeneran)
├── src/               ← scripts que preparan las tablas
├── informe/
│   └── rotacion.pbix  ← el panel (binario)
└── docs/
    └── medidas_dax.md ← cada medida DAX, en texto`, cambia: 'El .pbix es binario: git guarda versiones pero no enseña qué cambió. Por eso las medidas DAX se documentan en texto en docs/, y las tablas que lee el panel se preparan con scripts, no a mano en Power Query.', prompt: 'Voy a crear un panel de Power BI de rotación con datos de People Connect. Propón una estructura de carpetas donde las tablas que lee Power BI se generen con scripts y las medidas DAX queden documentadas en texto. Una línea por carpeta: qué va y si va a git. No crees nada todavía.' },
      { id: 'trading', t: 'TFM de trading', arbol: null, cambia: 'Aparecen modelos/ (se regeneran, fuera de git) y experimentos/ (un registro por prueba). No hay ficticios: los precios no son datos personales. La regla clave va a CLAUDE.md: nada posterior a la fecha de la señal.', prompt: 'Voy a empezar mi TFM: un modelo de machine learning sobre precios diarios del SPY evaluado con backtesting. Propón la estructura como un árbol: dónde van los datos del proveedor, los modelos entrenados y el registro de experimentos, qué va a git y por qué. No crees nada todavía.' },
      { id: 'app', t: 'App para el equipo', arbol: `consulta-plantilla/
├── CLAUDE.md
├── app/               ← la aplicación (Streamlit)
├── src/               ← lógica: cálculos y acceso a datos
├── tests/             ← pruebas de la lógica
├── datos/ficticios/   ← para desarrollar y hacer demos
├── requirements.txt   ← dependencias con versión
└── .streamlit/
    └── secrets.toml   ← credenciales (fuera de git)`, cambia: 'La usan otras personas: aparecen tests/, dependencias fijadas y secretos. La app nunca lleva datos dentro: los lee de una fuente protegida al ejecutarse.', prompt: 'Voy a crear una pequeña app en Streamlit para que mi equipo consulte KPI de plantilla. Propón la estructura: separa la app de la lógica, incluye tests y dime dónde van las credenciales para que nunca lleguen a git. Una línea por carpeta. No crees nada todavía.' },
      { id: 'puntual', t: 'Análisis de una tarde', arbol: `2026-11-absentismo-logistica/
├── analisis.ipynb
├── conclusiones.md
└── datos/            ← la exportación (fuera de git o fuera de OneDrive)`, cambia: 'No todo merece la estructura completa. Para una pregunta puntual basta una carpeta con fecha, el notebook y las conclusiones. Lo que sí se mantiene: los datos personales no van a una carpeta sincronizada sin control.', prompt: 'Tengo que responder hoy una pregunta puntual sobre el absentismo de Logística. Propón la estructura mínima que necesito y dime qué hacer con la exportación para no dejar datos personales sueltos. No crees nada todavía.' },
    ],
  };

  // ---------- 4 · Arréglalo ----------
  const HEREDADO = {
    id: 'carpetas-heredado',
    titulo: 'La carpeta “cierre_rrhh” de un compañero',
    intro: 'Te toca hacer el cierre con la carpeta que dejó un compañero. Pulsa cada línea que te parezca mal.',
    lineas: [
      { t: 'cierre_rrhh/' },
      { t: '├── Exportacion_PeopleConnect_oct.xlsx', fallo: 'El original, suelto en la raíz: se puede modificar sin querer y acaba en git. Va a datos/crudos/.' },
      { t: '├── informe_FINAL.docx' },
      { t: '├── informe_FINAL_v2_bueno.docx', fallo: 'Versiones en el nombre: nadie sabe cuál es la buena. Las versiones las guarda git; el nombre lleva la fecha del cierre.' },
      { t: '├── calculo_rotacion.ipynb', fallo: 'Es lo único que calcula la rotación: el cierre depende de un notebook. Pásalo a src/ y comprueba que da la misma cifra.' },
      { t: '├── limpiar.py' },
      { t: '├── claves.txt', fallo: 'Un secreto en un archivo de texto del proyecto. Va en .env, fuera de git; si alguna vez se subió, la clave se cambia.' },
      { t: '├── datos/' },
      { t: '│   ├── plantilla_limpia.csv', fallo: 'Procesados mezclados con originales en la misma carpeta: ¿cuál se puede regenerar y cuál no? Van a datos/procesados/.' },
      { t: '│   └── muestra_anonimizada.csv', fallo: 'Una “muestra anonimizada” de reales no es ficticia: puede reidentificarse. Se trata como original o se sustituye por datos inventados.' },
      { t: '├── varios/', fallo: 'Un nombre que no dice qué hay dentro: ni tú ni Claude sabréis qué guardar ahí.' },
      { t: '└── .gitignore            (vacío)', fallo: 'Un .gitignore vacío no protege nada: todo lo anterior se sube a git.' },
    ],
  };

  const SESION_ARREGLO = {
    id: 'carpetas-arreglo',
    titulo: 'Ordenar la carpeta heredada sin romper nada',
    situacion: 'La carpeta “cierre_rrhh” de arriba, abierta con Claude Code. El orden importa: primero mirar, después decidir, al final mover.',
    turnos: [
      { de: 'tu', t: 'He heredado este proyecto. Antes de tocar nada: ¿está en git? ¿Hay algún archivo con datos personales o secretos en el historial? Solo mira y dime.' },
      { de: 'claude', t: '<p>Sí, es un repositorio con 23 commits.</p><p>⚠ claves.txt está en el historial desde el commit 3.<br>⚠ Exportacion_PeopleConnect_oct.xlsx se subió en el commit 7.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Esto no se arregla moviendo archivos: es un incidente. Cambia la clave hoy, y avisa a quien gestione el repositorio y a protección de datos. Claude puede ayudarte a limpiar el historial, pero la decisión no es solo tuya.' },
      { de: 'tu', t: 'Haz un inventario: cada archivo, a qué carpeta iría según esta estructura y por qué.\n[pega el árbol del Copiloto]\nNo muevas nada.' },
      { de: 'claude', t: '<p class="whitespace-pre font-mono text-[12px] text-tenue">Exportacion_…xlsx      → datos/crudos/\nplantilla_limpia.csv   → datos/procesados/\ncalculo_rotacion.ipynb → src/rotacion.py (convertir)\ninforme_FINAL*.docx    → ¿cuál es el bueno? (preguntar)\nvarios/                → revisar contenido</p>' },
      { de: 'tu', t: 'Crea una rama ordenar-estructura. Mueve con git mv según el inventario. No borres nada: lo dudoso, a una carpeta revisar/.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● git switch -c ordenar-estructura\n● git mv … (9 archivos)</p><p>En revisar/ quedan los dos informe_FINAL: no sé cuál es el bueno.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Rama y git mv: todo se puede deshacer y cada archivo conserva su historial. Y lo que Claude no puede saber (qué informe es el bueno) no lo decide: te lo deja a ti.' },
      { de: 'tu', t: 'Pasa calculo_rotacion.ipynb a src/rotacion.py y comprueba que da la misma cifra que el notebook con los datos ficticios.' },
      { de: 'claude', t: '<p>Notebook: 3,1 %. src/rotacion.py: 3,1 %. Coinciden.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Antes de jubilar el notebook, la prueba de que el script hace lo mismo. Sin esa comprobación, “ordenar” puede cambiar las cifras del cierre sin que nadie lo note.' },
    ],
  };

  const COMENTADO_ARREGLO = {
    titulo: 'Reorganizar un proyecto que ya existe',
    encargo: 'Esta carpeta es un caos y el cierre es la semana que viene.',
    planteamiento: [
      '<span class="text-white">¿Qué quiero de verdad?</span> Orden sin perder nada y sin cambiar ninguna cifra.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué versión de cada archivo es la buena y qué datos son sensibles. Le pido que pregunte.',
      '<span class="text-white">¿Cómo sé que ha ido bien?</span> El cierre da las mismas cifras antes y después.',
      '<span class="text-white">¿Qué riesgo hay?</span> Borrar algo, o datos personales ya subidos a git. Primero se mira; después se mueve.',
    ],
    partes: [
      { etiqueta: 'Mirar antes de tocar', texto: 'Antes de cambiar nada, revisa este proyecto: ¿está en git? ¿Hay datos personales o secretos en algún archivo o en el historial? Solo informa.', por: 'Un dato personal ya subido no se arregla moviéndolo. Saberlo primero cambia el plan.' },
      { etiqueta: 'Inventario contra la estructura objetivo', texto: 'Haz un inventario: cada archivo, a qué carpeta de esta estructura iría y por qué: [pega el árbol]. Marca lo que no sepas clasificar.', por: 'Decides sobre una lista, no sobre movimientos ya hechos.' },
      { etiqueta: 'Mover de forma reversible', texto: 'Cuando lo apruebe, crea una rama y mueve con git mv. No borres nada: lo dudoso va a revisar/.', por: 'La rama y git mv hacen que todo se pueda deshacer y que cada archivo conserve su historial.' },
      { etiqueta: 'Demostrar que nada cambió', texto: 'Al terminar, ejecuta el cierre con los datos ficticios y compara las cifras con las de antes de reorganizar.', por: 'Ordenar no puede cambiar resultados. Si cambian, algo se rompió.' },
    ],
    descartado: '“Ordena esta carpeta.” Claude movería y quizá borraría duplicados con su criterio, sin mirar el historial y sin comprobar que el cierre da lo mismo.',
    cierre: 'Sirve para cualquier proyecto heredado: el tuyo de hace un año también cuenta.',
  };

  window.LECCIONES['dia-cero/carpetas'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "estructura-proyecto" y la sección Recámara los leen de aquí
    html: ({ pilar }) => {
      PROYECTOS.opciones[0].arbol = ESTRUCTURA;
      PROYECTOS.opciones[2].arbol = RETO_SOLUCION;
      return `
      ${encargo(pilar.encargo)}

      ${enUnMinuto([
        { t: 'Una carpeta, una regla', d: 'Cada carpeta existe porque lo de dentro se trata distinto: se sube a git o no, se regenera o no, se entrega o no.' },
        { t: 'Los datos reales, aparte', d: 'Los originales de People Connect en una sola carpeta, intactos y fuera de git. Para trabajar, datos inventados.' },
        { t: 'Claude crea; tú decides', d: 'Las carpetas las crea Claude en segundos. Tu trabajo es pedirlo con el contexto justo y comprobar antes del primer commit.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'dia-cero/carpetas',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Una sesión real, paso a paso', html: `
            ${sesionReal(SESION_ARRANQUE)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">El primer prompt falló por falta de contexto,</span> no por falta de técnica: Claude no sabía que los datos eran personales.</p>
              <p><span class="text-white">“No crees nada todavía”</span> es la frase que más tiempo ahorra al empezar cualquier proyecto.</p>
              <p><span class="text-white">git status antes del primer commit,</span> siempre.</p>
              <p><span class="text-white">¿Y en la empresa, sin GitHub?</span> git funciona igual en tu ordenador. Cómo se comparte con SharePoint y Teams, en la <a href="#dia-cero/compartir" class="text-senal underline underline-offset-4">lección siguiente</a>.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: 'Pregunta dónde va algo y adáptalo', html: `
            ${respondedor(RESPONDEDOR)}
            ${selectorProyecto(PROYECTOS)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un proyecto heredado, desordenado', html: `
            ${encuentraFallos(HEREDADO)}
            ${sesionReal(SESION_ARREGLO)}
            <section class="space-y-4">
              ${apartado('Así lo haría yo: el prompt para reorganizar')}
              ${promptComentado(COMENTADO_ARREGLO)}
            </section>
          ` },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Por qué funciona así (consulta)', html: `
            ${dondeVa(CARPETAS, ['crudos', 'ficticios'], '<span class="text-white">La separación que más importa:</span> crudos frente a ficticios. Con los datos reales en una sola carpeta, en el pilar 06 podrás bloquearla con una única regla.')}
            ${esquema({
              titulo: 'el viaje de los datos por las carpetas',
              nodos: [
                { quien: 'Datos', t: 'datos/crudos/', d: 'El original, intacto y fuera de git.' },
                { quien: 'Código', t: 'src/ limpia', d: 'Fechas, nombres, duplicados.' },
                { quien: 'Datos', t: 'datos/procesados/', d: 'Regenerable con un comando.' },
                { quien: 'Código', t: 'src/ calcula', d: 'KPI según CLAUDE.md.' },
                { quien: 'Tú', t: 'salidas/', d: 'Informe con fecha, revisado.' },
              ],
              nota: 'Mientras desarrollas, datos/ficticios/ ocupa el lugar de los crudos: el mismo código funciona con los dos. Cada flecha es código en src/, nunca un paso a mano.',
            })}
            ${aFondo('Lo que pasa por debajo: git, .gitignore y el historial', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de una estructura mal pensada', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu repositorio y tu carpeta real', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: que Claude proponga la estructura')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Creamos el repositorio del Copiloto',
              tiempo: '30 min',
              donde: 'En tu ordenador, con VS Code y Claude Code. Solo datos ficticios.',
              pasos: [
                { t: 'Crea la carpeta del proyecto y ábrela en VS Code', detalle: 'En PowerShell, dentro de tu carpeta de proyectos:', copiar: 'mkdir people-analytics; cd people-analytics; code .', espera: 'VS Code se abre con la carpeta vacía.' },
                { t: 'Arranca Claude Code dentro del proyecto', detalle: 'Abre el terminal de VS Code (Ctrl + ñ) y escribe:', copiar: 'claude', espera: 'Claude te pregunta si confías en la carpeta. Di que sí: es tu proyecto.' },
                { t: 'Pide la estructura, con una nota en cada carpeta', detalle: 'La nota (README) hace que cualquiera, persona o IA, sepa qué va dentro sin preguntar, y que la carpeta exista en git.', copiar: 'Crea esta estructura de carpetas: datos/crudos, datos/ficticios, datos/procesados, src, notebooks, salidas, docs y .claude. En cada una, un README.md de una sola línea que diga qué va dentro y si va a git o no (datos/crudos y datos/procesados no van). No crees código todavía.', espera: 'Ocho carpetas, cada una con su README.md de una línea.' },
                { t: 'Escribe el .gitignore antes de nada más', detalle: 'Antes del primer commit: lo que se sube una vez queda en el historial.', copiar: 'Crea un .gitignore que excluya el contenido de datos/crudos/ y datos/procesados/ (pero no sus README.md), y también .env y .claude/settings.local.json.', espera: 'El .gitignore existe. Más adelante comprobarás con git status que los datos no aparecen.' },
                { t: 'Genera datos ficticios con la forma de tu HRIS', detalle: 'Así desarrollas sin tocar a nadie real.', copiar: 'Crea datos/ficticios/plantilla.csv con 300 empleados inventados de 2025 y estas columnas: id_empleado, departamento (5 departamentos), pais, puesto, fecha_alta, fecha_baja (vacía si sigue activo), tipo_baja (voluntaria | involuntaria), jornada, salario_bruto_anual, genero. Sin nombres ni DNI. Que la rotación voluntaria anual ronde el 12 %.', espera: 'El archivo existe. Ábrelo y comprueba que las columnas son esas y que no hay nombres.' },
                { t: 'Escribe el diccionario de datos', detalle: 'Es el documento que más tiempo ahorra en un equipo de datos: qué significa cada columna.', copiar: 'Crea docs/diccionario-datos.md describiendo cada columna de datos/ficticios/plantilla.csv: tipo, valores posibles, ejemplo y si es un dato personal. Usa una tabla.', espera: 'Una tabla con las 10 columnas. Revisa la de “dato personal”: salario y género deben estar marcados.' },
                { t: 'Comprueba que la estructura “habla”', copiar: 'Me acaba de llegar la exportación de noviembre de People Connect. ¿En qué carpeta la guardo y por qué? ¿Puede ir a git?', espera: 'Te dice datos/crudos, y que no va a git, apoyándose en los README. Si duda, mejora el README de esa carpeta.' },
              ],
            })}
            ${plantilla('Plantilla: estructura de un proyecto de datos de RR. HH.', ESTRUCTURA, 'Pégala en tu CLAUDE.md como mapa del proyecto.')}
            ${hazloAhora({
              minutos: 15,
              texto: 'Abre la carpeta donde preparas hoy el cierre mensual y pásale a Claude Code el prompt de la pestaña Arréglalo, solo hasta el inventario: que mire y clasifique, sin mover nada. Lee el resultado: ¿hay datos personales donde no deberían? ¿Versiones duplicadas?',
              entregable: 'el mapa de tu carpeta real y la lista de riesgos de hoy: la primera prueba para tu caso de negocio.',
            })}
            ${retoConSolucion({
              titulo: 'Diseña la estructura de tu TFM de trading',
              nivel: 'sin ayuda',
              enunciado: 'Escribe el prompt que le darías a Claude Code para tu TFM (machine learning sobre el SPY con backtesting) y, antes de mirar la solución, dibuja el árbol que esperas que te proponga.',
              pistas: ['¿Dónde van los modelos entrenados? ¿Se pueden regenerar?', 'Dentro de tres meses tendrás que explicar qué configuración produjo cada cifra. ¿Dónde queda registrado?', '¿Qué regla es tan importante que va en CLAUDE.md desde el primer día?'],
              solucion: RETO_SOLUCION,
              comentarios: ['modelos/ fuera de git: se regeneran con una semilla fija.', 'experimentos/ separa un TFM defendible de uno que “funcionó una vez”.', 'No hay datos/ficticios/: los precios no son personales. La estructura se adapta al riesgo real.'],
            })}
            ${fichaEnlace('estructura-proyecto', 'Estructura de un proyecto de datos', 'Las ocho carpetas comparadas, las preguntas para decidir dónde va cada archivo y los síntomas de una estructura mal pensada.')}
            ${versionCliente('Esta estructura es tu estándar de entrega: todos tus clientes reciben las mismas carpetas, con las mismas reglas. Y saber reorganizar un proyecto heredado sin perder nada es un servicio en sí mismo: casi todos los clientes empiezan con una carpeta “cierre_rrhh”.')}
            ${piezaInsignia('El Copiloto ya tiene su repositorio, con .gitignore, datos ficticios y diccionario de datos. Siguiente lección: las reglas que Claude leerá en cada sesión.')}
            ${repaso([
              { p: '¿Por qué los datos reales del HRIS van en una carpeta separada de todo lo demás?', r: 'Para que no se toquen ni se suban a git, y para poder protegerlos con una sola regla de permisos (pilar 06).' },
              { p: '¿Para qué sirven los datos ficticios si ya tienes los reales?', r: 'Para desarrollar, probar y enseñar el proyecto (a tu jefe, a un cliente o a Claude) sin exponer datos personales.' },
              { p: '¿Qué diferencia datos/procesados de datos/crudos?', r: 'Los procesados se regeneran con un comando a partir de los crudos; los crudos son el original y no se pueden recuperar si se estropean.' },
              { p: 'Subiste un archivo con datos personales y luego lo añadiste al .gitignore. ¿Está resuelto?', r: 'No. Sigue en el historial de cada copia del repositorio. Hay que limpiar el historial y tratarlo como incidente; por eso el .gitignore va antes del primer commit.' },
              { p: 'El cierre depende de un notebook. ¿Qué haces?', r: 'Pasar ese cálculo a un script en src/: lo que el proceso necesita cada vez tiene que ser código versionado y reproducible.' },
            ])}
          ` },
        ],
      })}

      ${fuente('estructura basada en prácticas habituales de proyectos de datos, documentación de git sobre .gitignore y recomendaciones de organización de Claude Code (code.claude.com/docs/en/memory).')}
    `;
    },
  };
})();
