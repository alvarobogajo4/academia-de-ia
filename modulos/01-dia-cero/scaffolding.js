// Pilar 01, lección "Scaffolding: el esqueleto del pipeline antes que la lógica" (formato v3)
// Caso: el cierre mensual de People Analytics → pieza 1 del proyecto insignia (cierre del Día Cero).
// Fuente de las reglas por zona: code.claude.com/docs/en/memory (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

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

  // Orden correcto del Día Cero (para el ejercicio de ordenar)
  const ORDEN = [
    ['Crear la carpeta y la estructura', 'Sin sitio para cada cosa, lo demás se desordena.'],
    ['Datos ficticios y diccionario de datos', 'Para trabajar sin tocar datos reales desde el primer minuto.'],
    ['CLAUDE.md con las definiciones', 'Antes del código: el código debe nacer siguiendo tus reglas.'],
    ['Esqueleto del pipeline (funciones vacías)', 'Revisar el diseño cuando cambiarlo es gratis.'],
    ['Entorno de Python', 'Las librerías del proyecto, aisladas y reproducibles.'],
    ['.gitignore', 'Antes del primer commit: lo que entra en el historial ya no se borra fácilmente.'],
    ['Primer commit', 'La foto del punto de partida limpio.'],
  ];

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Un pipeline es una cadena de etapas', d: 'Cada etapa hace una sola cosa y tiene una <span class="text-white">entrada</span> y una <span class="text-white">salida</span> definidas (un archivo o una tabla). Si sabes qué entra y qué sale de cada una, puedes probarlas, cambiarlas y repartirlas por separado.' },
    { t: 'El esqueleto es el contrato', d: 'Nombre de cada función, sus parámetros y un docstring con lo que recibe y devuelve. El cuerpo, de momento, es <span class="font-mono text-[13px]">raise NotImplementedError</span>: si alguien lo ejecuta antes de tiempo, falla con un mensaje claro en lugar de dar un resultado a medias.' },
    { t: 'El orquestador no calcula', d: '<span class="font-mono text-[13px]">cierre.py</span> solo llama a las etapas en orden. Si contiene cálculos, la arquitectura se está mezclando: la lógica vive en cada etapa.' },
    { t: 'Se valida en las fronteras', d: 'Al pasar de una etapa a la siguiente se comprueba lo esencial: columnas esperadas, número de empleados, que no haya fechas imposibles. Cuando algo falla, sabes en qué etapa fue.' },
    { t: 'Plan antes que código', d: 'Pedir “enséñame el plan antes de escribir” (o usar el modo plan de Claude Code) hace que apruebes el diseño cuando cambiarlo cuesta un minuto. Para cambiar una línea no hace falta: el plan es para decisiones de estructura.' },
    { t: 'Reproducible desde el primer día', d: 'El entorno virtual (<span class="font-mono text-[13px]">.venv</span>) y <span class="font-mono text-[13px]">requirements.txt</span> hacen que otra persona, o tu otro portátil, ejecute lo mismo con las mismas librerías. El <span class="font-mono text-[13px]">.gitignore</span> va antes del primer commit: lo que entra en el historial queda ahí.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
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

  // ---------- Etapa 3 · Practicar ----------
  const FORMAS = { explorar: 'Explorar (notebook o prototipo)', directo: 'Pedirlo directamente', script: 'Script único', pipeline: 'Pipeline con esqueleto' };
  const CASOS_1 = [
    { s: 'Te llega por primera vez una exportación de People Connect del módulo de formación. No sabes qué columnas ni qué calidad tiene.', ok: 'explorar', por: 'Antes de diseñar nada, hay que mirar los datos: un notebook es la herramienta perfecta para eso.' },
    { s: 'El cierre mensual: cargar la exportación, limpiarla, calcular los KPI y redactar el informe, cada mes.', ok: 'pipeline', por: 'Recurrente, de varias etapas y lo revisará dirección: es el caso de libro del esqueleto.' },
    { s: 'Renombrar las columnas de un Excel para pegarlo hoy en otra plantilla.', ok: 'directo', por: 'Pequeño, único y de usar y tirar.' },
    { s: 'Cada lunes, partir la exportación de ausencias en un Excel por responsable.', ok: 'script', por: 'Un solo paso que se repite: un script claro basta.' },
    { s: 'Una demo para el jueves de cómo la IA agrupa los comentarios de la encuesta.', ok: 'explorar', por: 'Prototipo para enseñar una idea, con fecha de caducidad. Si se aprueba, se rehace con esqueleto.' },
  ];
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Comprobar si un indicador técnico tiene alguna señal antes de dedicarle semanas.', ok: 'explorar', por: 'Es una hipótesis: primero se explora. Si funciona, se construye.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Cada semana: descargar precios, calcular variables, entrenar, hacer el backtest y generar el informe.', ok: 'pipeline', por: 'Varias etapas que se repiten, y entre “dividir” y “entrenar” hay una frontera crítica (no mezclar futuro y pasado) que debe validarse.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Actualizar cada trimestre el panel de Power BI con tres tablas de Eurostat.', ok: 'pipeline', por: 'Descargar, armonizar y exportar son etapas distintas y se repite: un pipeline evita rehacerlo a mano cada trimestre.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Calcular una sola vez la mediana del ratio precio/renta para un post.', ok: 'directo', por: 'Una cifra, una vez. Diseñar un esqueleto sería más largo que la tarea.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> El registro retributivo anual, con validaciones y el informe para la mesa de igualdad.', ok: 'pipeline', por: 'Varias etapas, alta exigencia de trazabilidad y lo revisarán otras personas.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Unir cada mes los CSV de incidencias de dos plantas en uno solo.', ok: 'script', por: 'Un paso repetitivo: un script.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Entender por qué suben las incidencias en una planta, sin saber aún qué buscar.', ok: 'explorar', por: 'Investigación abierta: primero se mira, después se construye.' },
  ];

  const DIAG = { ok: 'Está bien', mezcla: 'Mezcla responsabilidades', sobra: 'Sobra: sobrediseño', falta: 'Le falta una validación' };
  const CASOS_3 = [
    { s: '“pipeline.py: una función de 300 líneas que descarga, calcula variables, entrena y dibuja gráficos.”', ok: 'mezcla', por: 'Cuatro responsabilidades en una función: imposible de probar por partes. Son cuatro etapas.' },
    { s: '“descargar.py devuelve una tabla con fecha, cierre ajustado y volumen, y comprueba que no hay fechas duplicadas.”', ok: 'ok', por: 'Una responsabilidad, salida definida y validación en su frontera.' },
    { s: '“utils_fechas.py, utils_fechas2.py, helpers.py y misc.py para tres funciones pequeñas.”', ok: 'sobra', por: 'Archivos sin responsabilidad clara. Un solo módulo de utilidades basta.' },
    { s: '“entrenar.py recibe los datos y entrena, sin comprobar que el periodo de prueba es posterior al de entrenamiento.”', ok: 'falta', por: 'Es la frontera más peligrosa de un proyecto de trading: sin esa validación, el futuro se cuela en el entrenamiento.' },
    { s: '“informe.py lee resultados/metricas.csv y escribe el informe; no recalcula nada.”', ok: 'ok', por: 'Presenta, no calcula: si cambias el informe, no tocas las cifras.' },
    { s: '“Una carpeta config/ con seis archivos YAML para un proyecto con dos parámetros.”', ok: 'sobra', por: 'Infraestructura para un problema que no existe. Dos parámetros caben en una línea.' },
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

  // ---------- Etapa 4 · Aplicar ----------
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

  window.LECCIONES['dia-cero/scaffolding'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "esqueleto-pipeline" (una sola fuente)
    html: () => `
      ${encargo({
        cita: 'Le pedí a Claude “hazme el cierre mensual” y me devolvió un script de 400 líneas. Funciona, creo. No sabría decir qué hace cada parte.',
        quien: 'Tú, la primera vez que lo intentas sin esqueleto.',
        texto: 'Un script enorme es imposible de revisar, de explicar a tu jefe y de arreglar cuando algo falla. El scaffolding (andamio) es diseñar primero las piezas vacías, con su nombre y su función, y rellenarlas después una a una. Así Claude no inventa la arquitectura: la decides tú. Y, igual de importante, saber cuándo no hace falta.',
      })}

      ${etapa(1, 'Entender', 'Qué es un pipeline, qué hace cada pieza del esqueleto y por qué se diseña vacío.')}

      <section class="space-y-4">
        ${apartado('El pipeline del cierre, pieza a pieza')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Cinco etapas en ${codigo('src/')}, más el entorno, una regla por zona y el ${codigo('.gitignore')}. Se crean <span class="text-white">vacías</span>: nombre, entradas, salidas y una frase de lo que harán.</p>
        ${dondeVa(PIEZAS_PIPE, ['cierre', 'regla', 'git'],
          '<span class="text-white">Por qué vacías:</span> en el esqueleto ves el diseño entero en una pantalla. Si algo no encaja (falta una etapa, sobra otra), lo cambias en un minuto. Con 400 líneas escritas, ese mismo cambio cuesta una tarde.')}
      </section>

      ${esquema({
        titulo: 'el cierre mensual como cadena de etapas',
        nodos: [
          { quien: 'Datos', t: 'Exportación', d: 'People Connect, en datos/crudos/.' },
          { quien: 'Código', t: 'cargar.py', d: 'Comprueba columnas.' },
          { quien: 'Código', t: 'limpiar.py', d: 'Cuadra el número de empleados.' },
          { quien: 'Código', t: 'kpis.py', d: 'Fórmulas de CLAUDE.md.' },
          { quien: 'Claude', t: 'informe.py', d: 'Redacta con cifras citadas.' },
          { quien: 'Tú', t: 'Revisar', d: 'Antes de enviarlo.' },
        ],
        nota: 'cierre.py solo llama a estas etapas en orden. Cada flecha es una frontera donde se comprueba algo: si falla, sabes exactamente dónde. Y cada caja podrá ser, en el pilar 05, un agente distinto.',
      })}

      ${aFondo('Cómo funciona un buen esqueleto', A_FONDO)}

      ${etapa(2, 'Decidir', 'No todo merece un esqueleto. Lo difícil es saber cuándo explorar, cuándo pedirlo de una vez y cuándo diseñar etapas.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de haber arrancado mal un proyecto', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Ordenar, elegir y diagnosticar, primero con tu cierre y después con proyectos de otros ámbitos.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu trabajo en RR. HH.')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Primero, ordena el Día Cero: pulsa los pasos en el orden en que los harías. Si te equivocas, verás por qué.</p>
        <div class="rounded-lg border border-borde bg-panel p-5">
          <div id="sc-opciones" class="flex flex-wrap gap-2"></div>
          <ol id="sc-orden" class="mt-4 space-y-2"></ol>
          <p id="sc-nota" class="mt-3 min-h-[1.5rem] text-sm leading-relaxed" aria-live="polite"></p>
          <button id="sc-reset" type="button" class="mt-2 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
        </div>
        ${decide({ id: 'scaff-1', titulo: 'Cinco encargos de RR. HH.: ¿cómo los arrancas?', opciones: FORMAS, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">El mismo criterio en trading, vivienda, brecha salarial y operaciones. Si dudas, recorre el árbol de decisión.</p>
        ${decide({ id: 'scaff-2', titulo: 'Siete trabajos de cuatro ámbitos', opciones: FORMAS, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica un esqueleto mal planteado')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Este es el diseño que alguien propuso para su TFM de trading. ¿Qué le pasa a cada pieza?</p>
        ${decide({ id: 'scaff-3', titulo: 'Seis piezas del esqueleto de un proyecto de trading', opciones: DIAG, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña el esqueleto del panel trimestral de vivienda',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Cada trimestre actualizas un panel de Power BI con tres tablas de Eurostat (precios de vivienda, renta disponible e IPC armonizado). Escribe en un documento el esqueleto: archivos, funciones, qué entra y qué sale de cada una, y qué se comprueba en cada frontera. Sin código.',
        pistas: [
          '¿Qué etapas tienen una responsabilidad propia? Piensa en descargar, armonizar, calcular y exportar.',
          '¿Qué podría cambiar Eurostat entre un trimestre y otro, y dónde lo detectarías?',
          '¿Qué cifra de control te diría que todo el pipeline ha funcionado?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Cuatro etapas y un orquestador: cada una cambia por un motivo distinto (Eurostat, armonización, fórmulas, formato de Power BI).',
          'Cada etapa dice qué comprueba al terminar: es lo que hace que un fallo diga dónde está.',
          'La cifra de control compara con una fuente externa: la mejor prueba de que todo el recorrido es correcto.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: el prompt para pedir el esqueleto, la construcción paso a paso y el primer commit.')}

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

      ${caja('Pensar a escala', `
        <p><span class="text-white">Con un equipo:</span> el esqueleto es el contrato. Una persona puede rellenar ${codigo('kpis.py')} mientras otra hace ${codigo('informe.py')}, sin pisarse, porque las entradas y salidas ya están acordadas.</p>
        <p><span class="text-white">Con agentes:</span> cada etapa será, en el pilar 05, el trabajo de un agente distinto (limpiador, analista, redactor). Un buen esqueleto hoy es un buen reparto de agentes mañana.</p>
      `)}

      ${hazloAhora({
        minutos: 20,
        texto: 'Escribe en docs/proceso-actual.md cómo haces hoy el cierre mensual, paso a paso: qué haces, con qué herramienta (Excel, Power BI, People Connect…), cuánto tardas y qué parte es manual o repetitiva. Marca qué pasos son exploración y cuáles se repiten igual cada mes.',
        entregable: 'el mapa de tu proceso actual con tiempos. Es la base del caso de negocio (“hoy son X horas al mes; con el Copiloto, Y”) y te dice qué etapas merecen esqueleto.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('esqueleto-pipeline', 'Esqueleto o no: cómo arrancar un proyecto', 'Las seis formas de empezar, las preguntas del árbol y los síntomas de un mal arranque, en una página.')}

      ${versionCliente('El esqueleto es tu propuesta técnica. Antes de programar, enseñas al cliente las etapas, lo que hará cada una y qué se comprueba entre ellas, y se aprueba un plan, no un script. Reduce malentendidos y te permite presupuestar por etapas.')}

      ${piezaInsignia('Día Cero completo: el Copiloto tiene estructura, datos ficticios, reglas, esqueleto del pipeline con sus contratos, entorno y su primer commit. Desde aquí, cada pilar rellena piezas.')}

      ${repaso([
        { p: '¿Por qué se crean las funciones vacías antes de escribir la lógica?', r: 'Para revisar el diseño completo cuando cambiarlo cuesta un minuto, y para que Claude siga tu arquitectura en vez de inventarla.' },
        { p: '¿Por qué el .gitignore va antes del primer commit?', r: 'Porque lo que entra en el historial de git ya no se borra fácilmente: si los datos crudos se cuelan en un commit, quedan ahí.' },
        { p: '¿Cuándo se carga .claude/rules/datos.md?', r: 'Solo cuando Claude lee o edita archivos que coinciden con datos/**. El resto del tiempo no ocupa contexto.' },
        { p: 'Te llega una exportación de un módulo que nunca has visto. ¿Esqueleto primero?', r: 'No: primero exploras (notebook o prototipo). No se pueden diseñar etapas de algo que aún no entiendes.' },
        { p: '¿Qué es una “frontera” en un pipeline y qué se hace en ella?', r: 'El paso de una etapa a la siguiente. Se comprueba lo esencial (columnas, filas, totales) para que un fallo diga en qué etapa ocurrió.' },
        { p: '¿Cuándo no merece la pena pedir el plan antes del código?', r: 'En cambios pequeños de una línea o una errata. El plan es para decisiones de estructura o cambios de varios archivos.' },
      ])}

      ${fuente('reglas por zona: documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory), consultada en noviembre de 2026.')}
    `,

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
