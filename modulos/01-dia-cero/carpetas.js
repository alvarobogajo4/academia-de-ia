// Pilar 01, lección "Carpetas: el repositorio de un proyecto de datos de HR" (formato v3: entender → decidir → practicar → aplicar)
// Caso: el cierre mensual de People Analytics → pieza 1 del proyecto insignia. Casos de otros ámbitos: trading, vivienda, brecha salarial, operaciones.

(function () {
  const { encargo, apartado, caja, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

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

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Git no guarda carpetas vacías', d: 'Solo guarda archivos. Por eso cada carpeta lleva un README.md de una línea: así existe en todos los ordenadores que clonen el proyecto y, de paso, explica qué va dentro.' },
    { t: '.gitignore decide qué no se sube', d: 'Un archivo de texto en la raíz con una ruta por línea (<span class="font-mono text-[13px]">datos/crudos/</span>, <span class="font-mono text-[13px]">datos/procesados/</span>, <span class="font-mono text-[13px]">.env</span>). Git deja de ver lo que coincide con esas rutas.' },
    { t: 'Ignorar no borra el pasado', d: 'Si un archivo ya se subió en un commit, añadirlo después a .gitignore no lo quita del historial: sigue en cada copia del repositorio. Por eso el .gitignore se escribe <span class="text-white">antes del primer commit</span>.' },
    { t: 'Privado no significa seguro para datos personales', d: 'Un repositorio privado se copia entero en cada ordenador que lo clona, con todo su historial. Los datos de personas no van a git, tampoco a uno privado.' },
    { t: 'Regenerable es reproducible', d: 'Si datos/procesados/ y salidas/ salen de los crudos con un comando, perder un archivo no es grave y cualquier cifra se puede rastrear hasta su origen. Si se hicieron a mano, no.' },
    { t: 'Claude lee la estructura', d: 'Al empezar, Claude explora el proyecto como un compañero nuevo. Nombres que dicen qué hay dentro y un mapa en CLAUDE.md hacen que acierte antes y gaste menos contexto buscando.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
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

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES_1 = { crudos: 'datos/crudos', ficticios: 'datos/ficticios', procesados: 'datos/procesados', src: 'src', notebooks: 'notebooks', salidas: 'salidas', docs: 'docs', claude: '.claude' };
  const CASOS_1 = [
    { s: 'Exportacion_plantilla_2025-10.xlsx, tal cual sale de People Connect.', ok: 'crudos', por: 'Es el original: no se toca y no va a git. Todo lo demás se puede regenerar a partir de él.' },
    { s: 'plantilla_limpia_2025-10.csv, generada por tu script de limpieza.', ok: 'procesados', por: 'Es un resultado intermedio: si se pierde, se vuelve a generar con un comando.' },
    { s: 'limpiar.py, que corrige fechas y unifica nombres de departamento.', ok: 'src', por: 'Es código que se ejecuta cada mes: va al pipeline y a git.' },
    { s: 'exploracion_absentismo.ipynb, donde pruebas ideas.', ok: 'notebooks', por: 'Es exploración. Cuando un cálculo funciona, se pasa a src/ para que forme parte del cierre.' },
    { s: 'informe_cierre_2025-10.pdf para el comité de dirección.', ok: 'salidas', por: 'Es lo que se entrega. Con la fecha en el nombre, cada mes queda archivado.' },
    { s: 'diccionario_kpi.md con cómo se calcula cada indicador.', ok: 'docs', por: 'Es conocimiento del proyecto. Además, lo subirás como conocimiento a tu Project de Claude.ai.' },
    { s: 'plantilla_300_inventados.csv para hacer pruebas.', ok: 'ficticios', por: 'Datos inventados con la forma de los reales: con ellos se desarrolla y se enseña.' },
    { s: 'Una regla para Claude que solo aplica cuando trabaja con datos.', ok: 'claude', por: 'Las reglas por zona viven en .claude/rules/. La crearás en la lección de scaffolding.' },
  ];

  const OPCIONES_2 = { crudos: 'datos/crudos', ficticios: 'datos/ficticios', procesados: 'datos/procesados', src: 'src', salidas: 'salidas', docs: 'docs', otro: 'Repositorio propio' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> spy_diario.csv, descargado del proveedor de datos de mercado.', ok: 'crudos', por: 'Es el original de una fuente externa. Aunque no sea personal, se guarda intacto: si el proveedor corrige una serie, sabrás con qué versión trabajaste.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> backtest.py, que simula la estrategia sobre el histórico.', ok: 'src', por: 'Código que produce los resultados del TFM: versionado y reproducible.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> rendimientos_diarios.parquet, calculado a partir de los precios.', ok: 'procesados', por: 'Se regenera con un comando desde los precios: no hace falta en git.' },
    { s: '<span class="text-tenue">Vivienda ·</span> La tabla de precios de vivienda descargada de Eurostat el 3 de marzo.', ok: 'crudos', por: 'Es el original, con su fecha de descarga anotada. Al ser pública y pequeña podrías versionarla para que otro reproduzca el panel; lo que no puede es modificarse.' },
    { s: '<span class="text-tenue">Vivienda ·</span> panel_asequibilidad.pbix, el panel de Power BI que se presenta.', ok: 'salidas', por: 'Es el entregable. Ojo: es un archivo binario, git guarda versiones pero no muestra qué cambió dentro.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Tabla de media y mediana por sexo y grupo profesional para la mesa de igualdad.', ok: 'salidas', por: 'Es un entregable agregado. Si algún grupo es muy pequeño, se oculta antes de entregarla.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> 500 salarios inventados para comprobar que el cálculo funciona.', ok: 'ficticios', por: 'Inventados: con ellos se prueba el método sin tocar un solo salario real.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Notas de la reunión sobre qué indicadores quiere el jefe de operaciones.', ok: 'docs', por: 'Es una decisión del proyecto que alguien necesitará consultar.' },
    { s: '<span class="text-tenue">Tú ·</span> Meter tu TFM de trading como subcarpeta del proyecto de People Analytics.', ok: 'otro', por: 'Distinto objetivo, distintos datos y distinto ritmo: cada uno merece su repositorio, su CLAUDE.md y su historial.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', mover: 'Mover a otra carpeta', renombrar: 'Renombrar con fecha', src: 'Pasar a src/ como script', gitignore: 'Sacar de git (.gitignore)', secreto: 'Fuera: a .env, nunca a git' };
  const CASOS_3 = [
    { s: 'Exportacion_HRIS_oct.xlsx, suelta en la raíz del proyecto.', ok: 'mover', por: 'Es un original: va a datos/crudos/, donde no se toca y no se sube.' },
    { s: 'Un .gitignore con datos/crudos/ y datos/procesados/.', ok: 'bien', por: 'Justo lo que protege los datos. Compruébalo con git status antes de cada commit.' },
    { s: 'salidas/informe_FINAL_v2_bueno.docx y salidas/informe_FINAL_v3.docx.', ok: 'renombrar', por: 'Las versiones las guarda git. En el nombre, la fecha del cierre: informe_cierre_2025-10.docx.' },
    { s: 'calculo_rotacion.ipynb es lo único que calcula la rotación del cierre.', ok: 'src', por: 'Si el cierre depende de él, ya no es exploración: pásalo a un script en src/.' },
    { s: 'datos/procesados/ aparece en GitHub con todos sus CSV.', ok: 'gitignore', por: 'Se regeneran con un comando: añádelos al .gitignore. Y si contienen datos personales, trátalo como un incidente.' },
    { s: 'docs/claves.txt con la clave de la API de Claude.', ok: 'secreto', por: 'Los secretos van en .env, que está en .gitignore. Una clave subida a git se da por comprometida: hay que cambiarla.' },
    { s: 'Un README.md de una línea en cada carpeta.', ok: 'bien', por: 'Hace que la carpeta exista en git y que cualquiera, persona o IA, sepa qué va dentro.' },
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

  // ---------- Etapa 4 · Aplicar ----------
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
      { etiqueta: 'Contexto: el proyecto, sus datos y quién lo usará', texto: 'Voy a empezar {{PROYECTO}}: {{QUÉ HACE EN DOS FRASES}}. Los datos de origen son {{FUENTE}} y {{SON / NO SON}} datos personales. Lo usaré yo en dos ordenadores sincronizados con GitHub, y quizá un compañero.', por: 'La fuente y si hay datos personales cambian la estructura entera. Dos ordenadores y un compañero significan que todo lo necesario debe estar en git, y nada sensible.' },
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

  window.LECCIONES['dia-cero/carpetas'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "estructura-proyecto" (una sola fuente)
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      ${etapa(1, 'Entender', 'Por qué un proyecto de datos se organiza así, qué hace git con cada carpeta y qué no se puede deshacer.')}

      <section class="space-y-4">
        ${apartado('Un sitio para cada cosa, y cada sitio con una regla')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">En un proyecto de datos de RR. HH. la estructura no es estética: decide <span class="text-white">qué datos personales se pueden tocar</span>, qué se puede regenerar y qué se entrega. Claude lee tu proyecto como un compañero nuevo: si los nombres dicen qué hay dentro, acierta más y gasta menos contexto buscando.</p>
        ${dondeVa(CARPETAS, ['crudos', 'ficticios'],
          '<span class="text-white">La separación que más importa:</span> crudos frente a ficticios. Con los datos reales en una sola carpeta, en el pilar 06 podrás bloquearla con una única regla. Y con datos ficticios puedes desarrollar, enseñar el proyecto a tu jefe o a un cliente y pedir ayuda a Claude sin exponer a nadie.')}
      </section>

      ${esquema({
        titulo: 'el viaje de los datos por las carpetas',
        nodos: [
          { quien: 'Datos', t: 'datos/crudos/', d: 'El original, intacto y fuera de git.' },
          { quien: 'Código', t: 'src/ limpia', d: 'Fechas, nombres, duplicados.' },
          { quien: 'Datos', t: 'datos/procesados/', d: 'Regenerable con un comando.' },
          { quien: 'Código', t: 'src/ calcula', d: 'KPI según CLAUDE.md.' },
          { quien: 'Tú', t: 'salidas/', d: 'Informe con fecha, revisado.' },
        ],
        nota: 'Mientras desarrollas, datos/ficticios/ ocupa el lugar de los crudos: el mismo código funciona con los dos. Cada flecha es código en src/, nunca un paso a mano; por eso cualquier cifra de salidas/ se puede rastrear hasta el original.',
      })}

      ${aFondo('Lo que pasa por debajo: git, .gitignore y el historial', A_FONDO)}

      ${etapa(2, 'Decidir', 'Dónde va cada archivo y qué se sube. La comparativa, el árbol de preguntas y los síntomas de una estructura mal pensada.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una estructura mal pensada', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto sin ayuda. Los casos salen de tu cierre mensual y de otros proyectos: el criterio es el mismo.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu cierre mensual')}
        ${decide({ id: 'carpetas-1', titulo: 'Ocho archivos de tu cierre mensual', opciones: OPCIONES_1, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Trading, vivienda, brecha salarial y operaciones. Hay una opción nueva: a veces la respuesta es que no va en este proyecto.</p>
        ${decide({ id: 'carpetas-2', titulo: 'Nueve archivos de cinco proyectos', opciones: OPCIONES_2, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica un proyecto desordenado')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Esto es lo que encuentras al heredar la carpeta “cierre_rrhh” de un compañero. Decide qué hacer con cada cosa.</p>
        ${decide({ id: 'carpetas-3', titulo: 'Siete hallazgos en una carpeta heredada', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña la estructura de tu TFM de trading',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Tu TFM entrena un modelo de machine learning sobre precios diarios del SPY y evalúa una estrategia con backtesting. Dibuja su estructura de carpetas como un árbol, con una línea por carpeta que diga qué va dentro y si va a git, y escribe su .gitignore. Después compárala con la solución.',
        pistas: [
          '¿Dónde guardas los modelos entrenados? ¿Se pueden regenerar?',
          'Dentro de tres meses tendrás que explicar qué configuración produjo cada cifra de la memoria. ¿Dónde queda registrado?',
          '¿Qué regla del proyecto es tan importante que debería estar en CLAUDE.md desde el primer día?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'modelos/ fuera de git: se regeneran con entrenar.py y una semilla fija, y suelen ser pesados.',
          'experimentos/ es lo que separa un TFM defendible de uno que “funcionó una vez”: cada prueba con sus parámetros y su resultado.',
          'No hay datos/ficticios/: los precios de mercado no son datos personales. La estructura se adapta al riesgo real, no a una plantilla.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: la estructura del Copiloto, el prompt para diseñarla con Claude y la prueba de que “habla”.')}

      ${plantilla('Plantilla: estructura de un proyecto de datos de RR. HH.', ESTRUCTURA, 'Pégala en docs/ o en tu CLAUDE.md como mapa del proyecto.')}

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

      ${hazloAhora({
        minutos: 15,
        texto: 'Abre la carpeta donde preparas hoy el cierre mensual. Sin mover nada, haz un inventario en una hoja: cada archivo, a cuál de las ocho carpetas iría y si contiene datos personales. Marca las versiones duplicadas (“FINAL”, “FINAL_v2”…) y anota cuál es la buena. Recorre el árbol de decisión con los dos archivos que más dudas te generen.',
        entregable: 'el mapa de migración de tu carpeta real. Es la primera prueba para tu caso de negocio: muestra el riesgo de hoy (versiones y datos personales dispersos).',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('estructura-proyecto', 'Estructura de un proyecto de datos', 'Las ocho carpetas comparadas, las preguntas para decidir dónde va cada archivo y los síntomas de una estructura mal pensada.')}

      ${versionCliente('Esta estructura es tu estándar de entrega: todos tus clientes reciben las mismas carpetas, con las mismas reglas. Quien herede el proyecto lo entiende en cinco minutos. Eso es lo que venden las consultoras serias: método, no solo resultados.')}

      ${piezaInsignia('El Copiloto ya tiene su repositorio, con .gitignore, datos ficticios y diccionario de datos. Siguiente lección: las reglas que Claude leerá en cada sesión.')}

      ${repaso([
        { p: '¿Por qué los datos reales del HRIS van en una carpeta separada de todo lo demás?', r: 'Para que no se toquen ni se suban a git, y para poder protegerlos con una sola regla de permisos (pilar 06).' },
        { p: '¿Para qué sirven los datos ficticios si ya tienes los reales?', r: 'Para desarrollar, probar y enseñar el proyecto (a tu jefe, a un cliente o a Claude) sin exponer datos personales.' },
        { p: '¿Qué diferencia datos/procesados de datos/crudos?', r: 'Los procesados se regeneran con un comando a partir de los crudos; los crudos son el original y no se pueden recuperar si se estropean.' },
        { p: 'Subiste un archivo con datos personales y luego lo añadiste al .gitignore. ¿Está resuelto?', r: 'No. Sigue en el historial de cada copia del repositorio. Hay que limpiar el historial y tratarlo como incidente; por eso el .gitignore va antes del primer commit.' },
        { p: 'El cierre depende de un notebook. ¿Qué haces?', r: 'Pasar ese cálculo a un script en src/: lo que el proceso necesita cada vez tiene que ser código versionado y reproducible.' },
      ])}

      ${fuente('estructura basada en prácticas habituales de proyectos de datos, documentación de git sobre .gitignore y recomendaciones de organización de Claude Code (code.claude.com/docs/en/memory).')}
    `,
  };
})();
