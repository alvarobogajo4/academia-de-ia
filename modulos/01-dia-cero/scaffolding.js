// Pilar 01, lección "Scaffolding: el esqueleto del pipeline antes que la lógica" (formato v4: la lección como academia)
// Recorrido en pestañas: míralo → cómo se dice → pruébalo → arregla un script monolítico → entiéndelo → aplícalo. Con su recámara de prompts.
// Fuente de las reglas por zona: code.claude.com/docs/en/memory (ver docs/fuentes.md). Caso: el cierre mensual (pieza 1 del proyecto insignia).

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, recamara } = window.Piezas;

  const PIEZAS_PIPE = [
    { id: 'cierre', donde: 'src/cierre.py', quien: 'El director de orquesta.', cuando: 'Llama a las demás etapas en orden. Leyéndolo, se entiende el cierre entero en 30 segundos.' },
    { id: 'cargar', donde: 'src/cargar.py', quien: 'Lee la exportación del HRIS.', cuando: 'Comprueba que están las columnas esperadas antes de seguir.' },
    { id: 'limpiar', donde: 'src/limpiar.py', quien: 'Corrige fechas, unifica departamentos, quita duplicados.', cuando: 'Escribe en datos/procesados/.' },
    { id: 'kpis', donde: 'src/kpis.py', quien: 'Calcula los indicadores con las definiciones de CLAUDE.md.', cuando: 'Una función por KPI: fácil de comprobar una a una.' },
    { id: 'informe', donde: 'src/informe.py', quien: 'Monta tablas, gráficos y el texto para dirección.', cuando: 'Escribe en salidas/.' },
    { id: 'entorno', donde: 'requirements.txt y .venv/', quien: 'Las librerías del proyecto (pandas…), aisladas del resto del ordenador.', cuando: 'Cualquiera reproduce tu entorno con un comando.' },
    { id: 'regla', donde: '.claude/rules/datos.md', quien: 'Reglas que Claude carga solo al tocar archivos de datos/.', cuando: 'No ocupan contexto el resto del tiempo.' },
    { id: 'git', donde: '.gitignore', quien: 'La lista de lo que nunca entra en el historial.', cuando: 'Se crea antes del primer commit, no después.' },
  ];
  const REGLA_DATOS = `---
paths:
  - "datos/**"
---
# Reglas para los datos
- Nunca modifiques ni borres nada de datos/crudos/.
- Lee los crudos solo para cargarlos; escribe siempre en datos/procesados/.
- Antes de guardar un procesado, comprueba que el número de empleados cuadra con el original.
- Ningún archivo de salida lleva nombres ni DNI.`;
  const GITIGNORE = `# Datos reales y regenerables: nunca al historial
datos/crudos/
datos/procesados/
# Entorno de Python y secretos
.venv/
.env
# Ajustes personales de Claude Code
.claude/settings.local.json`;
  const ORDEN = [
    ['Crear la carpeta y la estructura', 'Sin sitio para cada cosa, lo demás se desordena.'],
    ['Datos ficticios y diccionario de datos', 'Para trabajar sin tocar datos reales desde el primer minuto.'],
    ['CLAUDE.md con las definiciones', 'Antes del código: el código debe nacer siguiendo tus reglas.'],
    ['Esqueleto del pipeline (funciones vacías)', 'Revisar el diseño cuando cambiarlo es gratis.'],
    ['Entorno de Python', 'Las librerías del proyecto, aisladas y reproducibles.'],
    ['.gitignore', 'Antes del primer commit: lo que entra en el historial ya no se borra fácilmente.'],
    ['Primer commit', 'La foto del punto de partida limpio.'],
  ];
  const A_FONDO = [
    { t: 'Un pipeline es una cadena de etapas', d: 'Cada etapa hace una sola cosa y tiene una <span class="text-white">entrada</span> y una <span class="text-white">salida</span> definidas (un archivo o una tabla). Si sabes qué entra y qué sale de cada una, puedes probarlas, cambiarlas y repartirlas por separado.' },
    { t: 'El esqueleto es el contrato', d: 'Nombre de cada función, sus parámetros y un docstring con lo que recibe y devuelve. El cuerpo, de momento, es <span class="font-mono text-[13px]">raise NotImplementedError</span>: si alguien lo ejecuta antes de tiempo, falla con un mensaje claro en lugar de dar un resultado a medias.' },
    { t: 'El orquestador no calcula', d: '<span class="font-mono text-[13px]">cierre.py</span> solo llama a las etapas en orden. Si contiene cálculos, la arquitectura se está mezclando: la lógica vive en cada etapa.' },
    { t: 'Se valida en las fronteras', d: 'Al pasar de una etapa a la siguiente se comprueba lo esencial: columnas esperadas, número de empleados, que no haya fechas imposibles. Cuando algo falla, sabes en qué etapa fue.' },
    { t: 'Plan antes que código', d: 'Pedir “enséñame el plan antes de escribir” (o usar el modo plan de Claude Code) hace que apruebes el diseño cuando cambiarlo cuesta un minuto. Para cambiar una línea no hace falta: el plan es para decisiones de estructura.' },
    { t: 'Reproducible desde el primer día', d: 'El entorno virtual (<span class="font-mono text-[13px]">.venv</span>) y <span class="font-mono text-[13px]">requirements.txt</span> hacen que otra persona, o tu otro portátil, ejecute lo mismo con las mismas librerías. El <span class="font-mono text-[13px]">.gitignore</span> va antes del primer commit: lo que entra en el historial queda ahí.' },
  ];
  const COMPARATIVA = {
    titulo: 'Seis formas de empezar a construir, frente a frente',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Pedirlo de una vez', celdas: ['“Hazme X” en un mensaje y usar lo que salga.', 'Es una tarea pequeña, única y de usar y tirar: renombrar columnas hoy.', 'Se repetirá, lo leerá otra persona o lleva más de un paso.'] },
      { nombre: 'Notebook', celdas: ['Celdas que ejecutas y miras una a una (Jupyter).', 'Exploras una exportación nueva o buscas qué está pasando en los datos.', 'Es un proceso mensual: el orden de las celdas oculta errores y no se automatiza bien.'] },
      { nombre: 'Prototipo de usar y tirar', celdas: ['Algo rápido para comprobar si una idea funciona o enseñarla.', 'Hay una demo el jueves o no sabes si la idea vale la pena.', 'Piensas usarlo después tal cual: se reescribe con esqueleto antes de ser oficial.'] },
      { nombre: 'Script único', celdas: ['Un archivo que hace un solo paso, de principio a fin.', 'Tarea repetitiva de un paso: convertir un formato, partir un Excel.', 'Tiene varias etapas con validaciones distintas: acaba siendo un script de 400 líneas.'] },
      { nombre: 'Pipeline con esqueleto', celdas: ['Etapas separadas con entradas y salidas acordadas, diseñadas vacías primero.', 'Proceso recurrente de varias etapas que otros usarán o revisarán.', 'Aún no sabes qué etapas hay: primero explora. Y no crees etapas que no tienen responsabilidad propia.'] },
      { nombre: 'Plan antes del código', celdas: ['Pedir el plan (o el modo plan) y aprobarlo antes de crear archivos.', 'El cambio toca varios archivos o decide la estructura.', 'Es un cambio de una línea o una errata: el plan solo añade espera.'] },
    ],
    nota: '<span class="text-white">Explorar y construir son fases distintas.</span> Casi todos los proyectos sanos pasan por las dos: primero un notebook o prototipo para entender, después un pipeline para repetir. El error es saltarse la primera o quedarse a vivir en ella.',
  };
  const ARBOL = {
    id: 'scaff-arranque',
    titulo: '¿Cómo arranco este trabajo?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Todavía no sabes qué forma tienen los datos o si la idea funciona?', ayuda: 'Una exportación de un módulo nuevo, una hipótesis que nadie ha probado.', si: 'explorar', no: 'q2' },
      q2: { p: '¿Lo harás una sola vez?', si: 'q3', no: 'q4' },
      q3: { p: '¿Es corto: un paso y unas decenas de líneas?', si: 'directo', no: 'script-plan' },
      q4: { p: '¿Tiene varias etapas distintas (cargar, limpiar, calcular, informar)?', si: 'q5', no: 'script' },
      q5: { p: '¿Lo usará o revisará otra persona, o quieres automatizarlo con agentes más adelante?', si: 'pipeline', no: 'pipeline-ligero' },
    },
    resultados: {
      explorar: { t: 'Explora primero: notebook o prototipo', porque: 'No puedes diseñar etapas de algo que aún no entiendes. Explorar es barato y te dice qué etapas hacen falta.', ojo: 'Pon fecha de caducidad: cuando sepas qué hay que hacer, se rehace con esqueleto. Un prototipo no se convierte en el proceso oficial.' },
      directo: { t: 'Pídelo directamente', porque: 'Para algo corto y único, diseñar un esqueleto cuesta más que el propio trabajo.', ojo: 'Si lo vuelves a pedir el mes que viene, ya no es único: guárdalo como script.' },
      'script-plan': { t: 'Un script, con plan antes', porque: 'Aunque sea una sola vez, si es largo conviene aprobar el enfoque antes de que Claude escriba cien líneas.', ojo: 'Revisa el plan como revisarías el esqueleto: qué entra, qué sale y cómo sabrás que está bien.' },
      script: { t: 'Un script único reutilizable', porque: 'Un solo paso que se repite: un archivo claro con su entrada y su salida basta.', ojo: 'Si empiezas a añadirle pasos, es el momento de partirlo en etapas.' },
      pipeline: { t: 'Pipeline con esqueleto y plan', porque: 'Proceso recurrente, de varias etapas y compartido: el esqueleto es el contrato que permite revisarlo, repartirlo y, después, asignar cada etapa a un agente.', ojo: 'Valida en cada frontera y no inventes etapas sin responsabilidad propia.' },
      'pipeline-ligero': { t: 'Pipeline ligero', porque: 'Tiene etapas, así que sepáralas, pero sin ceremonia: funciones en uno o dos archivos, con una validación entre etapas.', ojo: 'Si otra persona va a usarlo, o crece, pásalo al esqueleto completo antes de que sea tarde.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Tengo un script de 400 líneas que funciona, creo.', causa: 'Se pidió todo de una vez, sin diseñar las etapas.', arreglo: 'Pide a Claude que proponga el esqueleto a partir del script, apruébalo y reparte el código etapa a etapa.' },
    { sintoma: 'El notebook da otro resultado si lo ejecuto de arriba abajo.', causa: 'Las celdas se ejecutaron en desorden y hay estado oculto.', arreglo: 'Reinicia y ejecuta todo; si es un proceso que se repite, pásalo a un pipeline.' },
    { sintoma: 'El prototipo de la demo acabó siendo el proceso oficial.', causa: 'Nadie decidió cuándo dejaba de ser prototipo.', arreglo: 'Reescríbelo con esqueleto, validaciones y una cifra de control antes de usarlo para decisiones.' },
    { sintoma: 'Para cambiar el informe tengo que tocar el cálculo.', causa: 'Dos responsabilidades en la misma etapa.', arreglo: 'Sepáralas: kpis.py calcula y guarda; informe.py solo lee y presenta.' },
    { sintoma: 'Tengo quince archivos para algo que hace una cosa.', causa: 'Sobrediseño: etapas o carpetas sin responsabilidad propia.', arreglo: 'Junta lo que siempre cambia a la vez. Una etapa existe si tiene entrada, salida y motivo para cambiar propios.' },
    { sintoma: 'Ha fallado y no sé en qué etapa.', causa: 'No hay comprobaciones entre etapas.', arreglo: 'Valida en cada frontera (columnas, filas, totales) y haz que falle con un mensaje que diga dónde.' },
    { sintoma: 'Le pedí un cambio y Claude reorganizó medio proyecto.', causa: 'Cambio de estructura sin plan previo.', arreglo: 'Para cambios de varios archivos, pide el plan primero (o usa el modo plan) y apruébalo.' },
  ];
  const RETO_SOLUCION = `# Esqueleto · panel trimestral de vivienda (Eurostat → Power BI)

src/actualizar.py   → orquestador: llama a las etapas en orden. Sin cálculos.

src/descargar.py
  descargar_tablas(codigos, carpeta) -> lista de archivos en datos/crudos/AAAA-TT/
  Valida: cada código de tabla ha devuelto datos; guarda la fecha de descarga.

src/armonizar.py
  armonizar(archivos) -> tabla larga: pais, anio, indicador, valor, unidad
  Valida: países con código ISO de dos letras, años 2015 en adelante,
  sin duplicados pais-anio-indicador.

src/calcular.py
  deflactar(tabla, ipc) -> series reales base 2015
  ratio_precio_renta(tabla) -> indicador nuevo
  Valida: el índice vale 100 en 2015 para cada país.

src/exportar.py
  exportar_powerbi(tabla, carpeta) -> CSV en datos/procesados/powerbi/
  Valida: mismas filas que la tabla de entrada; ningún valor inventado (los huecos siguen vacíos).

Cifra de control: el índice de un país elegido coincide con el que muestra Eurostat en su web.`;
  const COMENTADO = {
    titulo: 'Pedir el esqueleto del cierre, con contratos y plan',
    encargo: 'Quiero automatizar el cierre mensual, pero no quiero otro script que no entiendo.',
    planteamiento: [
      '<span class="text-white">¿Qué decido yo y qué Claude?</span> Yo decido las etapas y qué entra y sale de cada una. Claude escribe la estructura. La lógica, después.',
      '<span class="text-white">¿Qué necesita saber?</span> Cómo hago hoy el cierre (docs/proceso-actual.md) y las definiciones (CLAUDE.md). Le digo dónde están en lugar de copiarlas.',
      '<span class="text-white">¿Cómo sabré que el diseño es bueno?</span> Si puedo explicar cada etapa en una frase y sé qué se comprueba entre una y otra.',
      '<span class="text-white">¿Qué no debe hacer?</span> Escribir lógica todavía, instalar nada o tocar datos/crudos.',
    ],
    partes: [
      { etiqueta: 'Contexto: dónde está la información', texto: 'Vamos a montar el esqueleto del cierre mensual de People Analytics. Mi proceso actual está en docs/proceso-actual.md y las definiciones de KPI en CLAUDE.md.', por: 'Apuntar a los archivos es mejor que pegar su contenido: Claude los lee y tú no duplicas información que podría quedarse desactualizada.' },
      { etiqueta: 'Lo que quiero: estructura, no lógica', texto: 'Crea en src/ una etapa por responsabilidad (cargar, limpiar, kpis, informe) y un orquestador cierre.py que solo las llame en orden. En cada función: nombre, parámetros, un docstring en español con qué recibe y qué devuelve, y raise NotImplementedError.', por: 'Pedir explícitamente “sin lógica” evita las 400 líneas. NotImplementedError hace que, si algo se ejecuta antes de tiempo, falle con claridad.' },
      { etiqueta: 'Los contratos entre etapas', texto: 'Para cada frontera entre etapas, escribe en el docstring qué comprobación se hará: columnas esperadas, número de empleados que debe cuadrar o totales de control.', por: 'Es lo que convierte un esqueleto en un diseño: cuando algo falle, sabrás en qué etapa. Y es lo que permitirá repartir las etapas entre agentes en el pilar 05.' },
      { etiqueta: 'El proceso y los límites', texto: 'Antes de crear archivos, enséñame el plan: una tabla con archivo, funciones, entrada, salida y comprobación. Señala las dudas que tengas sobre mi proceso. No instales nada ni toques datos/crudos.', por: 'La tabla se revisa en dos minutos. Pedirle que señale dudas saca a la luz los pasos que tú das por supuestos (como la validación con nómina).' },
    ],
    descartado: '“Hazme el cierre mensual en Python.” Saldría un script completo, probablemente correcto en parte, con una arquitectura que no has elegido y difícil de revisar. Tampoco le pido que use un framework de pipelines: para cinco etapas, funciones de Python bastan.',
    cierre: 'Sirve para cualquier proceso recurrente: cambia el contexto y las etapas. Si dudas de cuántas etapas hacen falta, pídele que proponga dos alternativas (más y menos etapas) con sus ventajas.',
  };
  const AMBITOS = {
    intro: 'Las etapas cambian con el ámbito; lo que no cambia es separar responsabilidades y validar en cada frontera.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'Etapas: descargar, calcular variables, <span class="text-white">dividir por fechas</span>, entrenar, backtest e informe. La etapa de dividir merece existir sola porque es donde se juega la validez del resultado.', riesgo: 'Fuga de información del futuro entre etapas. Valida en la frontera que todas las fechas de prueba son posteriores a las de entrenamiento.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel trimestral de Eurostat en Power BI.', cambia: 'Etapas: descargar por código de tabla, armonizar países y años, calcular (deflactar, ratios) y exportar para Power BI. El orquestador se ejecuta una vez por trimestre.', riesgo: 'Eurostat puede cambiar una tabla o su metodología. Valida columnas y años al descargar, y que el índice base siga valiendo 100.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo anual.', cambia: 'La <span class="text-white">primera etapa es agregar o anonimizar</span>: después de ella, ninguna etapa ve datos individuales. Luego, medias y medianas por sexo y grupo, y el informe.', riesgo: 'Datos salariales individuales. El orden de las etapas es tu protección: si la anonimización no va primero, todo lo demás los toca.' },
    ],
  };
  // ---------- Recámara de prompts ([[frase|id]] = vocabulario de js/datos/glosario.js) ----------
  const RECAMARA = [
    {
      id: 'esqueleto-contratos',
      titulo: 'Pedir el esqueleto de un proceso, con contratos entre etapas',
      cuando: 'Un proceso que se repite y tiene varias etapas (el cierre, un informe trimestral, un registro anual), antes de escribir la lógica.',
      texto: `Vamos a montar el esqueleto de {{PROCESO}}. Cómo lo hago hoy está en {{docs/proceso-actual.md}} y las definiciones, en CLAUDE.md.

Crea en src/ una etapa por [[responsabilidad única|responsabilidad]] y un [[orquestador|orquestador]] que solo las llame en orden, sin cálculos. En cada función: nombre, parámetros, un docstring en español con qué recibe y qué devuelve, y raise NotImplementedError. Nada de lógica todavía.

Para cada frontera, escribe el [[contrato|contrato]]: qué entra, qué sale y qué se comprueba al pasar ([[validar en la frontera|frontera]]: columnas, número de filas, totales).

[[Propón antes de crear|proponer]]: enséñame el plan como una tabla (archivo, funciones, entrada, salida, comprobación) y señala tus dudas sobre mi proceso. No instales nada ni toques datos/crudos/.`,
    },
    {
      id: 'partir-monolito',
      titulo: 'Partir un script enorme en etapas sin cambiar los resultados',
      cuando: 'Tienes un script de cientos de líneas que funciona pero nadie entiende, o un notebook del que depende el proceso.',
      texto: `Antes de tocar {{ARCHIVO}}, ejecútalo con los datos ficticios y guarda sus resultados como referencia en salidas/referencia/. Esa es nuestra [[cifra de control|control]].

Propón cómo partirlo en etapas con una [[responsabilidad única|responsabilidad]] cada una y un [[orquestador|orquestador]]: qué líneas van a cada etapa y qué [[contrato|contrato]] tiene cada frontera. No muevas código todavía.

Cuando lo apruebe, hazlo de forma [[reversible|reversible]] en una rama nueva, etapa a etapa. [[Criterio de aceptación|aceptacion]]: después de cada etapa, [[prueba de paridad|paridad]] contra la referencia; si algo cambia, detente y enséñamelo.`,
    },
    {
      id: 'validaciones-frontera',
      titulo: 'Añadir validaciones entre etapas',
      cuando: 'El proceso falla “en algún sitio” y no sabes dónde, o va a usarlo otra persona.',
      texto: `Revisa src/ y propón una validación para cada frontera entre etapas ([[validar en la frontera|frontera]]): columnas esperadas, número de empleados que debe cuadrar con el original, fechas imposibles, totales de control.

Cada validación debe fallar con un mensaje que diga en qué etapa y qué esperaba frente a lo que encontró. No arregles datos en silencio: si algo no cuadra, el proceso se detiene.

Añade también una [[cifra de control|control]] final que pueda comprobar una persona (por ejemplo, la plantilla a final de mes frente a People Connect). Enséñame el plan antes de cambiar nada.`,
    },
    {
      id: 'explorar-nuevo',
      titulo: 'Explorar una exportación nueva antes de diseñar nada',
      cuando: 'Te llega por primera vez un archivo de un módulo que no conoces y aún no sabes qué etapas hacen falta.',
      texto: `Es la primera vez que trabajo con {{EXPORTACIÓN}}. Antes de diseñar ningún proceso, quiero entenderla. Trabaja en notebooks/ y con [[minimización de datos|minimizacion]]: no muestres filas con datos personales, solo recuentos, tipos y ejemplos inventados.

Dime: columnas y tipos, valores vacíos por columna, valores raros o fuera de rango, duplicados y qué columnas parecen identificar a personas.

Al final, propón qué etapas necesitaría un proceso con estos datos y qué comprobaría en cada frontera. Esto es exploración: no crees nada en src/.`,
    },
  ];

  // ---------- 1 · Míralo ----------
  const SESION = {
    id: 'scaff-sesion',
    titulo: 'Del script de 400 líneas al esqueleto aprobado',
    situacion: 'Proyecto people-analytics con estructura, datos ficticios y CLAUDE.md. El primer intento es el que hace casi todo el mundo.',
    turnos: [
      { de: 'tu', t: 'Hazme el cierre mensual en Python.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Write cierre.py (412 líneas)</p><p>El script carga la exportación, limpia los datos, calcula rotación, absentismo y antigüedad, y genera un Excel con gráficos.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Puede que funcione. Pero la arquitectura la ha decidido Claude, no tú, y para revisar 412 líneas necesitas una tarde. Si mañana falla, no sabrás en qué parte. Y si quieres cambiar el informe, tocarás el cálculo.' },
      { de: 'tu', t: 'Descarta ese archivo. Primero el esqueleto: una etapa por responsabilidad en src/ (cargar, limpiar, kpis, informe) y un orquestador cierre.py sin cálculos. Solo funciones con docstring y raise NotImplementedError. Enséñame el plan como una tabla antes de crear nada.' },
      { de: 'claude', t: '<p class="whitespace-pre font-mono text-[12px] text-tenue">archivo     función               entrada → salida              comprueba\ncargar.py   cargar(ruta)          xlsx → DataFrame              columnas esperadas\nlimpiar.py  limpiar(df)           DataFrame → procesados/       nº empleados = original\nkpis.py     rotacion(df, mes) …   procesados → kpis.csv         plantilla cuadra\ninforme.py  redactar(kpis)        kpis.csv → salidas/           ninguna cifra sin fuente</p><p>Duda: ¿hay algún paso de validación con nómina que no aparece en docs/proceso-actual.md?</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Una tabla que revisas en dos minutos, en lugar de 412 líneas. Y Claude pregunta por lo que no sabe: ese paso de nómina es justo lo que se habría perdido.' },
      { de: 'tu', t: 'Sí: después de limpiar, la plantilla debe cuadrar con el total de nómina del mes. Añádelo como comprobación de limpiar.py. Crea los archivos.' },
      { de: 'claude', t: '<p class="font-mono text-[12px] text-tenue">● Write src/cargar.py · limpiar.py · kpis.py · informe.py · cierre.py</p><p>Cinco archivos, 74 líneas en total, sin lógica.</p>' },
      { de: 'tu', t: 'Rellena solo cargar.py. Que falle con un mensaje claro si falta alguna columna de las de docs/diccionario-datos.md. Pruébalo con los datos ficticios y con una copia a la que le quites la columna fecha_baja.' },
      { de: 'claude', t: '<p>Con los ficticios: 300 filas cargadas. Sin fecha_baja: <span class="font-mono text-[12px]">ValueError: cargar.py · falta la columna fecha_baja (esperadas: 10, encontradas: 9)</span>.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Una etapa cada vez, con su prueba de error. El mensaje dice en qué etapa y qué falta: cuando algo falle dentro de seis meses, lo sabrás en un segundo.' },
    ],
  };

  // ---------- 2 · Cómo se dice ----------
  const FRASES = {
    titulo: 'Ocho frases para construir por etapas',
    intro: 'Lo que separa “pedir código” de diseñar un proceso que otros pueden revisar.',
    frases: [
      { idea: 'Esqueleto, no lógica', frase: 'Crea solo el esqueleto: funciones con nombre, parámetros, docstring y raise NotImplementedError. Nada de lógica todavía.' },
      { idea: 'El plan, en una tabla', frase: 'Antes de crear archivos, enséñame el plan como una tabla: archivo, funciones, entrada, salida y qué se comprueba.' },
      { idea: 'Que pregunte lo que no sabe', frase: 'Señala las dudas que tengas sobre mi proceso antes de diseñarlo.', nota: 'Saca a la luz los pasos que tú das por supuestos.' },
      { idea: 'Una etapa cada vez', frase: 'Rellena solo cargar.py y pruébalo con los datos ficticios. No toques las demás etapas.' },
      { idea: 'Probar también el error', frase: 'Pruébalo con una copia de los datos a la que le falte una columna: debe fallar con un mensaje que diga en qué etapa y qué falta.' },
      { idea: 'El orquestador no calcula', frase: 'Revisa cierre.py: si hay algún cálculo dentro, muévelo a la etapa que le corresponde.' },
      { idea: 'Explorar antes de diseñar', frase: 'Esto es exploración: trabaja en notebooks/ y no crees nada en src/ todavía.' },
      { idea: 'Cuando el cambio es grande', frase: 'Este cambio toca varios archivos: usa el modo plan y espera a que lo apruebe.', nota: 'En Claude Code, Shift+Tab alterna los modos; el modo plan no cambia nada hasta que apruebas.' },
    ],
  };

  // ---------- 3 · Pruébalo ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ARRANQUES = {
    explorar: { t: 'Explora primero: notebook o prototipo', porque: 'Todavía no sabes qué forma tienen los datos o si la idea funciona: no se pueden diseñar etapas de algo que no entiendes.', ojo: 'Ponle fecha de caducidad. Cuando sepas qué hay que hacer, se rehace con esqueleto: un prototipo no se convierte en el proceso oficial.' },
    directo: { t: 'Pídelo directamente', porque: 'Es pequeño y de una sola vez: diseñar un esqueleto costaría más que la tarea.', ojo: 'Si lo vuelves a pedir el mes que viene, guárdalo como script.' },
    script: { t: 'Un script único', porque: 'Es un solo paso que se repite: un archivo claro, con su entrada y su salida, basta.', ojo: 'Si empiezas a añadirle pasos, es el momento de partirlo en etapas.' },
    pipeline: { t: 'Pipeline con esqueleto y plan', porque: 'Se repite, tiene varias etapas y otras personas lo usarán o revisarán: el esqueleto es el contrato que permite revisarlo, repartirlo y, más adelante, asignar cada etapa a un agente.', ojo: 'Valida en cada frontera y no inventes etapas sin responsabilidad propia.' },
    partir: { t: 'Pártelo en etapas, con prueba de paridad', porque: 'Ya existe y funciona, pero nadie lo entiende: se reorganiza sin cambiar resultados.', ojo: 'Guarda antes los resultados actuales como referencia; después de cada etapa, compara.' },
  };
  const REGLAS = [
    ['partir', /(script de \d+|\d{3,} lineas|monolit|nadie entiende|no entiendo (el|mi)|heredad|dependo de un notebook|depende de un notebook)/],
    ['explorar', /(primera vez|nunca he visto|no se (que|si)|no conozco|investigar|entender por que|hipotesis|demo|prototipo|probar si)/],
    ['directo', /(una (sola )?vez|solo hoy|hoy|puntual|para un post|rapido)/],
    ['pipeline', /((cada|todos los) (mes|trimestre|ano|semana)|mensual|trimestral|anual|semanal|cierre|registro|informe).*(y |, )|cargar|limpiar.*calcular|varias etapas|varios pasos/],
    ['script', /(cada (lunes|dia|semana|mes)|todos los (lunes|dias|meses)|partir|unir|convertir|renombrar|separar)/],
    ['pipeline', /(mensual|trimestral|anual|cierre|registro retributivo)/],
  ];
  const RESPONDEDOR = {
    id: 'scaff-arranque',
    titulo: '¿Cómo arranco este trabajo?',
    etiqueta: 'Cómo arrancarlo',
    intro: 'Describe el encargo con tus palabras y te digo si toca explorar, pedirlo de una vez, un script, un pipeline con esqueleto o partir algo que ya existe. Funciona por reglas, sin IA; si duda, te da la frase para Claude Code.',
    placeholder: 'Por ejemplo: cada trimestre cargo, limpio y calculo el absentismo para el comité',
    ejemplos: ['Una exportación del módulo de formación que nunca he visto', 'Cada mes cargo, limpio, calculo los KPI y redacto el informe', 'Renombrar columnas de un Excel solo hoy', 'Cada lunes partir las ausencias en un Excel por responsable', 'Un script de 400 líneas que nadie entiende', 'Una demo para el jueves'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? ARRANQUES[r[0]] : null;
    },
    preguntaClaude: (texto) => `Tengo este encargo: "${texto}". Antes de escribir nada, dime cómo lo arrancarías: explorar primero, hacerlo directamente, un script único o un pipeline con esqueleto por etapas. Justifícalo y, si es un pipeline, enséñame el plan como una tabla.`,
  };

  const PROYECTOS = {
    id: 'scaff-proyectos',
    titulo: 'Las etapas cambian con el proyecto',
    intro: 'Separar responsabilidades y validar en cada frontera es universal. Qué etapas hay, y cuál es la frontera peligrosa, depende del proyecto.',
    opciones: [
      { id: 'cierre', t: 'Cierre mensual (HR)', arbol: `src/cierre.py    → orquestador (sin cálculos)
src/cargar.py    → valida columnas
src/limpiar.py   → plantilla = nómina del mes
src/kpis.py      → fórmulas de CLAUDE.md
src/informe.py   → ninguna cifra sin fuente`, cambia: 'La frontera clave es limpiar → kpis: si la plantilla no cuadra con nómina, nada de lo que viene después vale.', prompt: 'Crea el esqueleto del cierre mensual: cargar, limpiar, kpis e informe, con un orquestador sin cálculos. En cada frontera, qué se comprueba; después de limpiar, la plantilla debe cuadrar con el total de nómina. Enséñame el plan antes de crear archivos.' },
      { id: 'trading', t: 'TFM de trading', arbol: `src/descargar.py   → precios, sin fechas duplicadas
src/variables.py   → indicadores
src/dividir.py     → prueba siempre posterior a entrenamiento
src/entrenar.py    → semilla fija
src/backtest.py    → solo fuera de muestra
src/informe.py     → lee métricas, no recalcula`, cambia: 'Aparece una etapa propia, dividir, porque ahí se juega la validez del TFM. Su contrato: todas las fechas de prueba son posteriores a las de entrenamiento.', prompt: 'Crea el esqueleto de mi TFM: descargar, variables, dividir, entrenar, backtest e informe. La etapa dividir debe validar que todas las fechas de prueba son posteriores a las de entrenamiento. Solo estructura y contratos; enséñame el plan.' },
      { id: 'vivienda', t: 'Panel de vivienda', arbol: null, cambia: 'Cuatro etapas que cambian por motivos distintos (Eurostat, armonización, fórmulas, formato de Power BI) y una cifra de control contra la web de Eurostat.', prompt: 'Crea el esqueleto del panel trimestral de vivienda: descargar por código de tabla, armonizar países y años, calcular (deflactar, ratios) y exportar para Power BI. Cifra de control: el índice de un país coincide con el de Eurostat. Enséñame el plan.' },
      { id: 'brecha', t: 'Brecha salarial', arbol: `src/agregar.py    → PRIMERA etapa: después, nadie ve salarios individuales
src/calcular.py   → medias y medianas por sexo y grupo
src/validar.py    → ningún grupo de menos de 5
src/informe.py    → registro con su formato oficial`, cambia: 'El orden de las etapas es la protección: agregar va primero, así ninguna etapa posterior toca datos individuales.', prompt: 'Crea el esqueleto del registro retributivo. La primera etapa agrega los salarios: ninguna etapa posterior debe recibir datos individuales. Valida que ningún grupo tenga menos de 5 personas. Enséñame el plan antes de crear archivos.' },
    ],
  };

  // ---------- 4 · Arréglalo ----------
  const MONOLITO = {
    id: 'scaff-monolito',
    titulo: 'El cierre.py de 412 líneas, visto por encima',
    intro: 'El índice del script que te ha tocado mantener. Pulsa lo que te parezca un problema de diseño.',
    lineas: [
      { t: 'cierre.py  (412 líneas, una sola función: main)', fallo: 'Todo en una función: no se puede probar una parte sin ejecutar todo. Cada responsabilidad, en su etapa.' },
      { t: '  L1-20     imports y ruta = "C:/Users/…/Exportacion.xlsx"', fallo: 'Ruta personal escrita en el código: en otro ordenador no funciona. Va a .env o como parámetro.' },
      { t: '  L21-80    carga y limpieza mezcladas' },
      { t: '  L81-140   df = df[df.departamento != "Becarios"]', fallo: 'Una decisión puntual (“este mes sin becarios”) escondida en el código para siempre. Si es una regla, va en CLAUDE.md o como parámetro; si era de un mes, sobra.' },
      { t: '  L141-260  cálculo de KPI y formato del Excel intercalados', fallo: 'Calcular y presentar mezclados: para cambiar un color del informe tocas las fórmulas. kpis.py calcula; informe.py presenta.' },
      { t: '  L261-300  try: … except: pass', fallo: 'Un error se traga en silencio: el cierre “termina bien” con datos incompletos. Si algo falla, el proceso debe detenerse y decir dónde.' },
      { t: '  L301-412  gráficos y envío del correo a dirección', fallo: 'El envío dentro del cálculo: cada prueba puede mandar un correo. Enviar es un paso aparte que decides tú (un comando que solo lanzas tú, pilar 04).' },
      { t: '  (no hay ninguna comprobación de totales)', fallo: 'Sin validación en las fronteras ni cifra de control, nadie sabe si el resultado es correcto.' },
    ],
  };

  const SESION_PARTIR = {
    id: 'scaff-partir',
    titulo: 'Partir el monolito sin cambiar las cifras',
    situacion: 'El cierre.py de arriba funciona. Hay que reorganizarlo sin que el cierre de este mes dé otras cifras.',
    turnos: [
      { de: 'tu', t: 'Antes de tocar cierre.py, ejecútalo con los datos ficticios y guarda sus resultados en salidas/referencia/. No cambies nada más.' },
      { de: 'claude', t: '<p>Referencia guardada: kpis_referencia.csv (rotación voluntaria 3,1 %, absentismo 4,7 %, plantilla media 287,5).</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Sin una referencia, “reorganizar” puede cambiar cifras sin que nadie lo note. Esto es lo primero, siempre.' },
      { de: 'tu', t: 'Propón cómo partirlo en cargar, limpiar, kpis e informe, con un orquestador. Qué líneas van a cada etapa y qué se comprueba en cada frontera. El envío del correo sácalo fuera. No muevas código todavía.' },
      { de: 'claude', t: '<p class="whitespace-pre font-mono text-[12px] text-tenue">L1-80    → cargar.py + limpiar.py (ruta pasa a .env)\nL81-140  → regla de becarios: ¿es permanente? (pregunta)\nL141-260 → kpis.py (cálculo) / informe.py (formato)\nL261-300 → quitar except: pass; fallar con mensaje\nL301-412 → informe.py (gráficos); el correo, fuera</p>' },
      { de: 'tu', t: 'Lo de los becarios era solo de septiembre: quítalo. Hazlo en una rama nueva, etapa a etapa, y después de cada una compara con salidas/referencia/. Si algo cambia, detente.' },
      { de: 'claude', t: '<p>cargar + limpiar: plantilla media 289,0 frente a 287,5 de la referencia. Me detengo: la diferencia son los 3 becarios que antes se excluían.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La prueba de paridad ha hecho su trabajo: la diferencia está explicada (era la regla que acabas de quitar). Ahora decides si actualizar la referencia. Lo que no puede pasar es que cambie sin que lo sepas.' },
    ],
  };

  window.LECCIONES['dia-cero/scaffolding'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "esqueleto-pipeline" y la Recámara los leen de aquí
    html: () => {
      PROYECTOS.opciones[2].arbol = RETO_SOLUCION;
      return `
      ${encargo({
        cita: 'Le pedí a Claude “hazme el cierre mensual” y me devolvió un script de 400 líneas. Funciona, creo. No sabría decir qué hace cada parte.',
        quien: 'Tú, la primera vez que lo intentas sin esqueleto.',
        texto: 'Un script enorme es imposible de revisar, de explicar a tu jefe y de arreglar cuando algo falla. El scaffolding (andamio) es diseñar primero las piezas vacías, con su nombre y su función, y rellenarlas después una a una. Así la arquitectura la decides tú, no Claude. Y, igual de importante, saber cuándo no hace falta.',
      })}

      ${enUnMinuto([
        { t: 'Primero el plano, después las paredes', d: 'Funciones vacías con su entrada y su salida: ves el diseño entero en una pantalla y cambiarlo cuesta un minuto.' },
        { t: 'Una etapa, una responsabilidad', d: 'Cargar, limpiar, calcular, presentar. El orquestador solo las llama. Entre cada una, una comprobación.' },
        { t: 'Explorar no es construir', d: 'Lo que aún no entiendes se explora en un notebook. Lo que se repite se construye con esqueleto.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'dia-cero/scaffolding',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Del script de 400 líneas al esqueleto', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">“Enséñame el plan como una tabla”</span> convierte 400 líneas en dos minutos de revisión.</p>
              <p><span class="text-white">Pedirle que señale sus dudas</span> saca los pasos que tú das por supuestos (como la validación con nómina).</p>
              <p><span class="text-white">Una etapa cada vez, probando también el error.</span> El mensaje de fallo dice dónde.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: 'Cómo arrancar cada trabajo', html: `
            ${respondedor(RESPONDEDOR)}
            <section class="space-y-3">
              ${apartado('Ordena el Día Cero')}
              <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Pulsa los pasos en el orden en que los harías al empezar un proyecto. Si te equivocas, verás por qué.</p>
              <div class="rounded-lg border border-borde bg-panel p-5">
                <div id="sc-opciones" class="flex flex-wrap gap-2"></div>
                <ol id="sc-orden" class="mt-4 space-y-2"></ol>
                <p id="sc-nota" class="mt-3 min-h-[1.5rem] text-sm leading-relaxed" aria-live="polite"></p>
                <button id="sc-reset" type="button" class="mt-2 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
              </div>
            </section>
            ${selectorProyecto(PROYECTOS)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un script monolítico heredado', html: `
            ${encuentraFallos(MONOLITO)}
            ${sesionReal(SESION_PARTIR)}
          ` },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Por qué funciona así (consulta)', html: `
            ${dondeVa(PIEZAS_PIPE, ['cierre', 'regla', 'git'], '<span class="text-white">Por qué vacías:</span> en el esqueleto ves el diseño entero en una pantalla. Si algo no encaja, lo cambias en un minuto; con 400 líneas escritas, ese cambio cuesta una tarde.')}
            ${esquema({
              titulo: 'el cierre mensual como cadena de etapas',
              nodos: [
                { quien: 'Datos', t: 'Exportación', d: 'People Connect, en datos/crudos/.' },
                { quien: 'Código', t: 'cargar.py', d: 'Comprueba columnas.' },
                { quien: 'Código', t: 'limpiar.py', d: 'Cuadra con nómina.' },
                { quien: 'Código', t: 'kpis.py', d: 'Fórmulas de CLAUDE.md.' },
                { quien: 'Claude', t: 'informe.py', d: 'Redacta con cifras citadas.' },
                { quien: 'Tú', t: 'Revisar', d: 'Antes de enviarlo.' },
              ],
              nota: 'cierre.py solo llama a estas etapas en orden. Cada flecha es una frontera donde se comprueba algo. Y cada caja podrá ser, en el pilar 05, un agente distinto.',
            })}
            ${aFondo('Cómo funciona un buen esqueleto', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de haber arrancado mal un proyecto', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu esqueleto y el primer commit', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: pedir el esqueleto con contratos')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Montamos el esqueleto y hacemos el primer commit',
              tiempo: '30 min',
              donde: 'Sobre tu proyecto people-analytics, con Claude Code.',
              pasos: [
                { t: 'Pide el esqueleto, con plan antes de escribir', detalle: 'Pedir el plan primero es un hábito de arquitecto: apruebas el diseño, no el código. Puedes usar el prompt comentado de arriba o esta versión corta:', copiar: 'Crea el esqueleto del pipeline del cierre mensual en src/, SIN lógica todavía: cargar.py, limpiar.py, kpis.py, informe.py y cierre.py. En cada archivo, solo las funciones con su nombre, sus parámetros, un docstring en español con lo que harán (entrada y salida) y raise NotImplementedError. cierre.py llama a las demás en orden. Enséñame el plan antes de crear los archivos.', espera: 'Claude te enseña el plan (archivos y funciones). Lo apruebas y aparecen cinco archivos sin cálculos.' },
                { t: 'Revisa el esqueleto tú', detalle: 'Abre src/cierre.py. ¿Entiendes el recorrido del cierre en 30 segundos? ¿Falta algo de tu proceso real (por ejemplo, una validación con nómina)? Es el momento barato de pedir cambios.', espera: 'Puedes explicar en voz alta qué hace cada etapa sin mirar el código.' },
                { t: 'Prepara el entorno de Python', detalle: 'Un entorno virtual es una caja con las librerías de este proyecto, separada del resto del ordenador. Deja que Claude lo cree:', copiar: 'Crea un entorno virtual .venv, instala pandas y openpyxl y guarda las dependencias en requirements.txt.', espera: 'Existe la carpeta .venv y un requirements.txt con pandas y openpyxl.' },
                { t: 'Crea la regla para la carpeta de datos', detalle: 'Crea el archivo .claude/rules/datos.md y pega la plantilla de abajo. Solo se cargará cuando Claude trabaje con archivos de datos/.', espera: 'El archivo existe en .claude/rules/. Empieza por las líneas --- con paths.' },
                { t: 'Inicializa git con el .gitignore antes de nada', copiar: 'Inicializa git en este proyecto. Crea un .gitignore que excluya datos/crudos/, datos/procesados/, .venv/, .env y .claude/settings.local.json. Enséñamelo antes de hacer ningún commit.', espera: 'Te enseña el .gitignore. Comprueba que datos/crudos/ está en la lista.' },
                { t: 'Haz el primer commit y compruébalo', copiar: 'Haz el primer commit con el mensaje "Día Cero del Copiloto de People Analytics". Después dime qué archivos han entrado y confirma que no hay nada de datos/crudos ni de .venv.', espera: 'Un commit con la estructura, los README, los datos ficticios, el diccionario, CLAUDE.md, src/ y la regla. Nada de crudos ni de .venv.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/rules/datos.md', REGLA_DATOS, 'La cabecera paths hace que la regla solo se cargue al leer o editar archivos de datos/.')}
            ${plantilla('Plantilla: .gitignore de un proyecto de datos de RR. HH.', GITIGNORE)}
            ${hazloAhora({
              minutos: 20,
              texto: 'Escribe en docs/proceso-actual.md cómo haces hoy el cierre mensual, paso a paso: qué haces, con qué herramienta (Excel, Power BI, People Connect…), cuánto tardas y qué parte es manual o repetitiva. Pasa cada paso por el respondedor de la pestaña Pruébalo.',
              entregable: 'el mapa de tu proceso con tiempos: la base del caso de negocio (“hoy son X horas al mes; con el Copiloto, Y”) y la lista de etapas que merecen esqueleto.',
            })}
            ${retoConSolucion({
              titulo: 'Diseña el esqueleto del panel trimestral de vivienda',
              nivel: 'sin ayuda',
              enunciado: 'Cada trimestre actualizas un panel de Power BI con tres tablas de Eurostat (precios de vivienda, renta disponible e IPC armonizado). Escribe el esqueleto: archivos, funciones, qué entra y qué sale de cada una y qué se comprueba en cada frontera. Sin código.',
              pistas: ['¿Qué etapas tienen una responsabilidad propia?', '¿Qué podría cambiar Eurostat entre un trimestre y otro, y dónde lo detectarías?', '¿Qué cifra de control te diría que todo ha funcionado?'],
              solucion: RETO_SOLUCION,
              comentarios: ['Cuatro etapas y un orquestador: cada una cambia por un motivo distinto.', 'Cada etapa dice qué comprueba al terminar: un fallo dice dónde está.', 'La cifra de control compara con una fuente externa.'],
            })}
            ${fichaEnlace('esqueleto-pipeline', 'Esqueleto o no: cómo arrancar un proyecto', 'Las seis formas de empezar, las preguntas del árbol y los síntomas de un mal arranque, en una página.')}
            ${versionCliente('El esqueleto es tu propuesta técnica: antes de programar, el cliente aprueba las etapas, lo que hará cada una y qué se comprueba entre ellas. Y partir el script heredado de un cliente sin cambiar sus cifras es, en sí mismo, un servicio que se paga.')}
            ${piezaInsignia('Día Cero completo: el Copiloto tiene estructura, datos ficticios, reglas, esqueleto del pipeline con sus contratos, entorno y su primer commit. Desde aquí, cada pilar rellena piezas.')}
            ${repaso([
              { p: '¿Por qué se crean las funciones vacías antes de escribir la lógica?', r: 'Para revisar el diseño completo cuando cambiarlo cuesta un minuto, y para que Claude siga tu arquitectura en vez de inventarla.' },
              { p: '¿Por qué el .gitignore va antes del primer commit?', r: 'Porque lo que entra en el historial de git ya no se borra fácilmente: si los datos crudos se cuelan en un commit, quedan ahí.' },
              { p: '¿Cuándo se carga .claude/rules/datos.md?', r: 'Solo cuando Claude lee o edita archivos que coinciden con datos/**. El resto del tiempo no ocupa contexto.' },
              { p: 'Te llega una exportación de un módulo que nunca has visto. ¿Esqueleto primero?', r: 'No: primero exploras (notebook o prototipo). No se pueden diseñar etapas de algo que aún no entiendes.' },
              { p: '¿Qué es una “frontera” en un pipeline y qué se hace en ella?', r: 'El paso de una etapa a la siguiente. Se comprueba lo esencial (columnas, filas, totales) para que un fallo diga en qué etapa ocurrió.' },
              { p: '¿Cuándo no merece la pena pedir el plan antes del código?', r: 'En cambios pequeños de una línea o una errata. El plan es para decisiones de estructura o cambios de varios archivos.' },
            ])}
          ` },
        ],
      })}

      ${fuente('reglas por zona y modo plan: documentación oficial de Claude Code (code.claude.com/docs/en/memory y /permissions), consultada en noviembre de 2026.')}
    `;
    },

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      let hechos = [];
      const mezcla = [3, 0, 5, 2, 6, 1, 4];
      const pintar = (nota = '', ok = true) => {
        $('#sc-opciones').innerHTML = mezcla.filter(i => !hechos.includes(i)).map(i =>
          `<button type="button" data-i="${i}" class="rounded-md border border-borde px-3 py-1.5 text-sm text-tinta/90 hover:border-senal">${ORDEN[i][0]}</button>`).join('');
        $('#sc-orden').innerHTML = hechos.map((i, n) => `
          <li class="flex gap-3 rounded-md border border-ok/40 bg-ok/[.05] p-3 text-sm">
            <span class="tabular-nums text-ok">${n + 1}</span>
            <span><span class="text-white">${ORDEN[i][0]}</span> <span class="text-tenue">· ${ORDEN[i][1]}</span></span></li>`).join('');
        const nota$ = $('#sc-nota');
        nota$.textContent = hechos.length === ORDEN.length ? 'Orden perfecto: así se monta un Día Cero.' : nota;
        nota$.className = `mt-3 min-h-[1.5rem] text-sm leading-relaxed ${hechos.length === ORDEN.length || ok ? 'text-ok' : 'text-[#B91C1C]'}`;
        raiz.querySelectorAll('#sc-opciones [data-i]').forEach(b => (b.onclick = () => {
          const i = +b.dataset.i, toca = hechos.length;
          if (i === toca) { hechos.push(i); pintar(); }
          else pintar(`Todavía no. Antes va “${ORDEN[toca][0]}”: ${ORDEN[toca][1]}`, false);
        }));
      };
      $('#sc-reset').onclick = () => { hechos = []; pintar(); };
      pintar();
    },
  };
})();
