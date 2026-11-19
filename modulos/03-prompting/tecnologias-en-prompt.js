// Pilar 03, lección "Pedir tecnologías con criterio: prompts para construir" (formato v3)
// Caso: llevar los KPI del Copiloto a Power BI con medidas DAX fieles a CLAUDE.md, y elegir la tecnología de cada entrega.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const PIEZAS_PETICION = [
    { id: 'objetivo', donde: 'Objetivo y usuario', ruta: 'qué problema resuelve y para quién', quien: '“Que dirección vea la rotación mensual en el portal que ya usa.”', cuando: 'Sin esto, Claude elige la solución más genérica.' },
    { id: 'stack', donde: 'Tecnología y por qué', ruta: 'Power BI, Excel, Python, Streamlit…', quien: 'La eliges tú, con su motivo.', cuando: 'Si no la dices, Claude elegirá una que quizá tu empresa no admite. La sección Tecnologías te ayuda a decidir.' },
    { id: 'restricciones', donde: 'Restricciones', ruta: 'datos personales, entorno, permisos', quien: '“Sin servidores nuevos; datos solo agregados.”', cuando: 'Las del entorno real de la empresa, que Claude no puede adivinar.' },
    { id: 'hecho', donde: 'Cuándo está terminado', ruta: 'cómo se comprueba', quien: '“La rotación de marzo coincide con el cálculo en Python.”', cuando: 'Una prueba concreta, no “que funcione bien”.' },
    { id: 'plan', donde: 'Plan antes que código', ruta: '“enséñame el plan antes de escribir”', quien: 'Apruebas el diseño cuando cambiarlo es gratis.', cuando: 'Lo practicaste en el scaffolding: vale para todo lo que se construye.' },
  ];

  const A_FONDO = [
    { t: 'La tecnología la elige el usuario final', d: 'La mejor herramienta es la que tu destinatario ya abre cada día. Un panel excelente en una herramienta que nadie usa vale menos que un Excel bien hecho.' },
    { t: 'La frecuencia lo cambia todo', d: 'Lo que se hace una vez se puede resolver en un notebook o a mano en Excel. Lo que se repite cada semana o cada mes merece un script o una consulta de Power Query que lo haga igual siempre.' },
    { t: 'Excel y Power Query', d: 'Power Query graba los pasos de limpieza y los repite al pulsar “Actualizar”. Es automatización sin programar, dentro de la herramienta que ya usa todo el mundo.' },
    { t: 'Power BI', d: 'Modelo de datos y medidas DAX para paneles que se consultan, no se editan. Compartirlo dentro de la empresa suele depender de licencias y de cómo lo tenga configurado IT: pregúntalo antes de prometerlo.' },
    { t: 'Python: script, notebook y Streamlit', d: 'El script ejecuta un proceso de principio a fin sin interfaz; el notebook sirve para explorar y enseñar pasos; Streamlit convierte tu código en una pequeña web para una demo o una herramienta interna. Los tres necesitan Python instalado donde se ejecuten.' },
    { t: 'Una “app de verdad” es otro proyecto', d: 'Usuarios, permisos, base de datos, servidor, copias de seguridad y mantenimiento. Casi nunca es el primer paso: primero se demuestra el valor con algo más sencillo.' },
    { t: 'Plan antes que código', d: 'Pídelo siempre que haya varios archivos, datos personales o una decisión de diseño (qué columnas, qué tablas). Para un cambio de una línea, sobra.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Seis formas de entregar, frente a frente',
    cols: ['Para quién y cada cuánto', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Excel / Power Query', celdas: ['Personas que filtran, comentan y devuelven. Cualquier frecuencia.', 'El destinatario necesita tocar los datos; o quieres repetir una limpieza sin programar.', 'Lo consulta mucha gente a la vez, o hay datos individuales que no deben circular por correo.'] },
      { nombre: 'Power BI', celdas: ['Dirección y mandos que consultan. Se actualiza solo.', 'Ya es el estándar de la empresa y el resultado se mira, no se edita.', 'Es un análisis de una sola vez, o nadie tiene licencia o acceso para verlo.'] },
      { nombre: 'Script de Python', celdas: ['Nadie lo “usa”: se ejecuta. Cada semana o cada mes.', 'Un proceso repetido sin interfaz: generar archivos, calcular, preparar datos.', 'Hay que explorar y aún no sabes qué pasos tendrá: empieza por un notebook.'] },
      { nombre: 'Notebook', celdas: ['Tú (y quien revise tu análisis). Una vez.', 'Exploras datos, pruebas ideas o enseñas un análisis paso a paso.', 'Se va a repetir cada mes: el estado oculto entre celdas lo hace frágil.'] },
      { nombre: 'Streamlit', celdas: ['Unas pocas personas, para una demo o una herramienta interna.', 'Quieres enseñar una idea en horas o que tu equipo suba un archivo y vea un resultado.', 'Va a tener muchos usuarios, cuentas y permisos, o datos personales sin un servidor aprobado.'] },
      { nombre: 'App de verdad', celdas: ['Muchos usuarios, cada día, con roles distintos.', 'El valor ya está demostrado y hace falta escalar con permisos y mantenimiento.', 'Aún no has probado que alguien lo use: es el error más caro.'] },
    ],
    nota: '<span class="text-white">Cuatro preguntas deciden casi siempre:</span> ¿quién lo usa?, ¿cada cuánto?, ¿con qué datos? y ¿qué permite la empresa? La tecnología “más potente” rara vez es la respuesta.',
  };

  const ARBOL = {
    id: 'tecno-arbol',
    titulo: '¿Qué tecnología para esta entrega?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es un análisis puntual o una exploración que no se repetirá?', ayuda: 'Por ejemplo: “¿hay relación entre antigüedad y bajas?”, una sola vez.', si: 'notebook', no: 'q2' },
      q2: { p: '¿Lo consumen personas que ya trabajan con Power BI?', ayuda: 'Dirección, un panel corporativo, mandos que ya tienen acceso.', si: 'powerbi', no: 'q3' },
      q3: { p: '¿El destinatario necesita editar, filtrar o comentar el resultado y devolverlo?', si: 'excel', no: 'q4' },
      q4: { p: '¿Necesita una interfaz: que alguien suba algo, pulse botones o explore?', si: 'q5', no: 'script' },
      q5: { p: '¿Habrá muchos usuarios, cuentas con permisos o uso diario en producción?', si: 'app', no: 'streamlit' },
    },
    resultados: {
      notebook: { t: 'Notebook (o Excel, si lo haces a mano)', porque: 'Para explorar, la rapidez y ver cada paso importan más que la robustez.', ojo: 'Si al final se repite cada mes, pásalo a un script: el notebook no es un proceso.' },
      powerbi: { t: 'Power BI', porque: 'Entregas donde ya miran. Las medidas DAX deben seguir las definiciones de CLAUDE.md.', ojo: 'Comprueba con una cifra de control que Power BI y Python calculan lo mismo, y confirma con IT cómo se comparte.' },
      excel: { t: 'Excel (con Power Query o generado por script)', porque: 'Es la herramienta de trabajo del destinatario: filtra, comenta y devuelve sin aprender nada.', ojo: 'Solo los datos que esa persona debe ver. Un Excel con datos individuales que viaja por correo es un riesgo.' },
      script: { t: 'Script de Python', porque: 'Un proceso repetido sin interfaz: se ejecuta igual cada vez y se puede programar.', ojo: 'Pide plan antes del código y una cifra de control para saber que está terminado.' },
      streamlit: { t: 'Streamlit', porque: 'Una web pequeña en Python, en horas, reutilizando tu código: ideal para demos y herramientas internas.', ojo: 'Si maneja datos personales, debe ejecutarse en un entorno aprobado por IT, no en un servicio público.' },
      app: { t: 'Una aplicación de verdad (proyecto aparte)', porque: 'Usuarios, permisos y uso diario exigen base de datos, despliegue y mantenimiento.', ojo: 'Antes, demuestra el valor con algo más simple. Y plan antes del código, siempre.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Hice un panel precioso y nadie lo abre.', causa: 'La tecnología se eligió por gusto, no por lo que usa el destinatario.', arreglo: 'Entrega donde ya trabaja (Power BI o Excel) y pon el usuario en la petición.' },
    { sintoma: 'La cifra de Power BI no coincide con la de Python.', causa: 'Dos implementaciones del mismo KPI sin una definición común ni comprobación.', arreglo: 'Definición única en CLAUDE.md y una cifra de control que compare ambas cada mes.' },
    { sintoma: 'El notebook del análisis es ahora el proceso mensual y solo funciona en mi portátil.', causa: 'Una exploración se convirtió en producción sin pasarla a script.', arreglo: 'Pide a Claude que lo convierta en un script con sus pasos y una cifra de control.' },
    { sintoma: 'Claude me montó una app con login y base de datos para algo que usan tres personas.', causa: 'La petición no decía tecnología, usuarios ni alcance.', arreglo: 'Especifica tecnología y restricciones, y pide el plan antes del código.' },
    { sintoma: 'IT ha bloqueado la herramienta que construimos.', causa: 'No se tuvo en cuenta qué permite la empresa (instalaciones, servidores, servicios externos).', arreglo: 'Escribe las restricciones del entorno en la petición y consulta a IT antes de construir.' },
    { sintoma: 'Cada mes hay que retocar el Excel a mano antes de enviarlo.', causa: 'El último paso (formato, filtros, nombres) no está automatizado.', arreglo: 'Que Power Query o el script generen el archivo final con su formato.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES_2 = { excel: 'Excel / Power Query', powerbi: 'Power BI', script: 'Script de Python', notebook: 'Notebook', streamlit: 'Streamlit', app: 'App de verdad' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Explorar si las señales del modelo habrían funcionado en 2022.', ok: 'notebook', por: 'Exploración puntual: ver pasos, probar y descartar. Si funciona, después vendrá el script.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Reentrenar el modelo y generar las señales cada noche, sin intervención.', ok: 'script', por: 'Proceso repetido sin interfaz: un script programado, con sus comprobaciones.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> El panel de asequibilidad que presentas y actualizas cuando sale un dato nuevo de Eurostat.', ok: 'powerbi', por: 'Se consulta, no se edita, y ya está construido en Power BI.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Una web pública donde miles de visitantes eligen país y ven su evolución.', ok: 'app', por: 'Muchos usuarios y uso continuo: despliegue, rendimiento y mantenimiento. Es otro proyecto.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> La mesa de igualdad revisa la tabla de brecha por grupo profesional y deja comentarios.', ok: 'excel', por: 'Necesitan comentar y devolver. Solo datos agregados, nunca individuales.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Una demo para el comité: cómo cambia la brecha si se excluyen los complementos.', ok: 'streamlit', por: 'Interacción para unas pocas personas, en horas, con datos ficticios o agregados.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Limpiar cada semana, dentro de Excel, el mismo listado de incidencias que llega con columnas desordenadas.', ok: 'excel', por: 'Power Query graba los pasos y los repite con “Actualizar”, sin programar.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Que 300 técnicos consulten a diario su planificación, cada uno con su usuario y su rol.', ok: 'app', por: 'Usuarios, permisos y uso diario: una aplicación de verdad, con IT desde el principio.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', vaga: 'Es vaga: reescríbela', falta: 'Falta algo importante', peligro: 'Sobra o es peligrosa' };
  const CASOS_3 = [
    { s: '“Hazme un dashboard de rotación.”', ok: 'vaga', por: 'Sin usuario, sin tecnología y sin prueba de terminado: Claude elegirá por ti.' },
    { s: '“Lo usará el comité de dirección, que consulta Power BI cada lunes.”', ok: 'bien', por: 'Usuario, frecuencia y tecnología en una frase.' },
    { s: '“Conéctate a People Connect con mis credenciales y descarga los datos.”', ok: 'peligro', por: 'Credenciales personales y acceso a un sistema crítico sin autorización de IT. Se trabaja con la exportación.' },
    { s: '“Que quede bonito y moderno.”', ok: 'vaga', por: 'No se puede comprobar. Di qué debe ver el usuario y en qué orden.' },
    { s: 'La petición no dice cómo comprobar que las cifras son correctas.', ok: 'falta', por: 'Falta el “terminado cuando”: una cifra de control que coincida con el cálculo de referencia.' },
    { s: '“Usa datos/ficticios/ hasta que yo lo apruebe.”', ok: 'bien', por: 'Restricción clara que protege los datos reales mientras se construye.' },
    { s: '“Despliégalo en un servidor en la nube para que lo vea todo el mundo.”', ok: 'peligro', por: 'Datos de RR. HH. en un servicio no aprobado y abierto. Primero, IT y el entorno corporativo.' },
  ];

  const RETO_SOLUCION = `PETICIÓN 1 · Excel por responsable (lo usan los mandos)
Objetivo: que cada responsable reciba el día 3 de cada mes un Excel con la plantilla
y las bajas de su equipo del mes anterior, para revisarlo y comentarlo.
Tecnología: script de Python (pandas + openpyxl) que lee la exportación de People Connect
y genera un .xlsx por responsable. Motivo: los mandos trabajan en Excel.
Restricciones:
- Solo leer el archivo exportado; nada de conexión directa a People Connect.
- Cada Excel, solo con las personas de ese equipo. Sin salarios.
- Deja los archivos en salidas/AAAA-MM/ para revisarlos antes de enviarlos.
- Datos ficticios hasta mi visto bueno.
Terminado cuando: la suma de filas de todos los Excel = filas de la exportación,
y un test comprueba que nadie aparece en el equipo equivocado.
Antes de escribir código, enséñame el plan.

PETICIÓN 2 · Resumen para dirección (lo consulta el comité)
Objetivo: que el comité vea plantilla, altas, bajas y rotación voluntaria por
departamento en Power BI, que es lo que ya usa.
Tecnología: Power BI con medidas DAX, alimentado por CSV agregados que genera el
mismo pipeline de Python.
Restricciones: solo datos agregados; grupos de menos de 5 personas ocultos;
medidas fieles a las definiciones de CLAUDE.md.
Terminado cuando: la rotación de un mes y un departamento coincide en Power BI
y en src/kpis.py.
Antes de escribir nada, enséñame el plan: tablas, columnas y medidas.`;

  // ---------- Etapa 4 · Aplicar ----------
  // Ejemplo resuelto: una petición de construcción que parte de la exportación de People Connect
  const COMENTADO = {
    titulo: 'Un Excel por responsable, cada lunes, desde People Connect',
    encargo: 'Cada lunes paso dos horas partiendo la exportación de ausencias de People Connect en un Excel para cada responsable. ¿Se puede automatizar?',
    planteamiento: [
      '<span class="text-white">¿Qué usa el destinatario?</span> Los responsables viven en Excel. La tecnología la decide el usuario final, no lo que a mí me parezca más moderno.',
      '<span class="text-white">¿Qué puedo tocar?</span> La exportación que yo descargo de People Connect. Conectarse directamente al SAP exige permisos de IT: no lo doy por hecho, lo dejo como fase 2.',
      '<span class="text-white">¿Cómo sé que está terminado?</span> Con una cifra de control: la suma de todos los Excel debe ser igual al total de la exportación.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que un responsable reciba datos de otro equipo. Eso se comprueba, no se supone.',
    ],
    partes: [
      {
        etiqueta: 'Objetivo y usuario',
        texto: 'Objetivo: que cada responsable reciba cada lunes un Excel con las ausencias de su equipo de la semana anterior, para revisarlas. Hoy lo hago a mano partiendo la exportación de People Connect (nuestro SAP de RR. HH.) y me cuesta dos horas.',
        por: 'Quién lo usa y para qué, más el coste actual (dos horas): eso justifica el proyecto y orienta el diseño hacia lo que el responsable necesita revisar, no hacia un informe bonito.',
      },
      {
        etiqueta: 'Tecnología y por qué',
        texto: 'Tecnología: un script de Python con pandas y openpyxl, que lea el archivo que descargo de People Connect y genere un .xlsx por responsable.\nMotivo: los responsables trabajan en Excel y no quiero instalar nada nuevo en sus equipos.',
        por: 'Si no la dices, Claude podría proponerte una web o un panel. Nombrar las librerías (pandas para partir, openpyxl para escribir Excel con formato) acota la solución a lo que ya funciona en tu portátil.',
      },
      {
        etiqueta: 'Restricciones del entorno real',
        texto: 'Restricciones:\n- Nada de conectarse a People Connect ni a su API: solo leer el archivo exportado de la carpeta entrada/.\n- Cada Excel solo contiene personas del equipo de ese responsable.\n- No envíes correos: deja los archivos en salida/AAAA-MM-DD/ y yo los reviso antes de enviarlos.\n- Trabaja con datos/ficticios/ausencias_people_connect.csv hasta que yo lo apruebe.',
        por: 'Son las reglas que Claude no puede adivinar: sin acceso directo al SAP, sin mezclar equipos, sin envíos automáticos y con datos ficticios primero. Cada una protege de un error caro (de seguridad, de privacidad o de reputación).',
      },
      {
        etiqueta: 'Cuándo está terminado',
        texto: 'Terminado cuando:\n- La suma de filas de todos los Excel es igual al número de filas de la exportación.\n- Ninguna persona aparece en el Excel de un responsable que no es el suyo (compruébalo con un test).\n- Se ejecuta con un solo comando: python src/ausencias_semanales.py',
        por: 'Pruebas concretas en lugar de “que funcione bien”. La cifra de control detecta filas perdidas; el test de equipos detecta fugas de datos. Son tu criterio de aceptación.',
      },
      {
        etiqueta: 'Plan antes que código',
        texto: 'Antes de escribir código, enséñame el plan: qué columnas de la exportación usarás para saber el responsable de cada persona, cómo se llamarán los archivos y qué tests escribirás.',
        por: 'Revisar el plan cuesta dos minutos; rehacer el código, una tarde. Además, la pregunta “qué columna indica el responsable” suele destapar el problema real: en People Connect puede haber más de una (responsable directo y funcional).',
      },
    ],
    descartado: '“Conéctate a People Connect y automatiza el envío de ausencias a los responsables.” Pide acceso a un sistema crítico sin autorización de IT y envíos sin revisión humana. Primero se demuestra el valor con la exportación; la conexión directa (por ejemplo, con un MCP aprobado por IT) es una fase 2 con su propio permiso.',
    cierre: 'Este es el patrón para cualquier automatización con People Connect: exportación → script → revisión humana → envío. Cuando funcione con datos ficticios, pide a IT el visto bueno antes de usarlo con datos reales.',
  };

  const PETICION = `Objetivo: que el comité de dirección vea la rotación voluntaria mensual por departamento
en Power BI, que es la herramienta que ya usa.

Tecnología: Power BI con medidas DAX, alimentado por CSV que genera nuestro pipeline de Python.
Motivo: es el estándar de la empresa y no requiere instalar nada nuevo.

Restricciones:
- Los CSV para Power BI solo llevan datos agregados o identificadores, nunca nombres.
- Las medidas deben seguir exactamente las definiciones de KPI de CLAUDE.md.

Terminado cuando:
- La rotación voluntaria de marzo de 2025 en Power BI coincide con la que calcula src/kpis.py.

Antes de escribir nada, enséñame el plan: qué tablas generarás, con qué columnas,
y qué medidas DAX escribirás.`;

  const AMBITOS = {
    intro: 'Las cuatro preguntas (quién, cada cuánto, con qué datos, qué se permite) valen en cualquier ámbito. Cambian las respuestas y el riesgo.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'El notebook es para investigar; el script, para producir señales cada día. En la petición del script, la restricción estrella es temporal: ningún dato posterior a la fecha de cada señal.', riesgo: 'Una demo en Streamlit que “parece funcionar” no es un sistema de inversión. Que la petición diga explícitamente que no ejecuta órdenes reales.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel de asequibilidad con Eurostat.', cambia: 'Power BI para el panel; un script que descarga y prepara las tablas de Eurostat. El “terminado cuando” compara una cifra del panel con la tabla original de Eurostat.', riesgo: 'La opción de publicar un informe de Power BI en la web lo hace accesible a cualquiera: con datos públicos puede valer, con datos de la empresa nunca.' },
      { ambito: 'Brecha salarial', caso: 'La tabla para la mesa de igualdad.', cambia: 'Excel para que la mesa comente, generado por script desde datos agregados. Restricción: grupos de menos de 5 ocultos y ningún salario individual en el archivo.', riesgo: 'Un Excel con salarios individuales reenviado por correo es la fuga más común. La tecnología correcta con los datos incorrectos sigue siendo un error.' },
    ],
  };

  window.LECCIONES['prompting/tecnologias-en-prompt'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "peticion-construccion"
    html: () => `
      ${encargo({
        cita: 'Le pedí a Claude “un dashboard de rotación” y me hizo una página web con gráficos. Precioso. Pero en mi empresa todo está en Power BI y nadie va a abrir una web suelta.',
        quien: 'Tú, descubriendo que la tecnología también se pide.',
        texto: 'Cuando pides que Claude construya algo, el prompt es una especificación. Si no dices qué tecnología, para quién y cómo se comprueba, Claude elige por ti, y elegirá algo razonable en general pero quizá inútil en tu empresa. Un arquitecto especifica: objetivo, tecnología con su porqué, restricciones del entorno y una prueba de “terminado”.',
      })}

      ${etapa(1, 'Entender', 'Las cinco piezas de una petición de construcción, el recorrido de la petición a la entrega y qué ofrece cada tecnología.')}

      <section class="space-y-4">
        ${apartado('Las cinco piezas de una petición de construcción')}
        ${dondeVa(PIEZAS_PETICION, ['stack', 'hecho'], `<span class="text-white">No hace falta ser experto en cada tecnología</span>, sino saber elegir. Para eso está la sección <a href="#tecnologias" class="text-senal underline underline-offset-4">Tecnologías</a>: qué es cada una, cuándo usarla y cómo pedirla. Por ejemplo, <a href="#tecnologias/pandas" class="text-senal underline underline-offset-4">pandas</a> o <a href="#tecnologias/streamlit" class="text-senal underline underline-offset-4">Streamlit</a>.`)}
      </section>

      ${esquema({
        titulo: 'de la petición a la entrega',
        nodos: [
          { quien: 'Tú', t: 'Petición', d: 'Las cinco piezas, con tecnología y prueba.' },
          { quien: 'Claude', t: 'Plan', d: 'Archivos, columnas, tablas y tests.' },
          { quien: 'Tú', t: 'Apruebas o corriges', d: 'Cuando cambiar es gratis.' },
          { quien: 'Claude', t: 'Construye', d: 'Con datos ficticios.' },
          { quien: 'Código', t: 'Comprueba', d: 'Cifra de control y tests.' },
          { quien: 'Tú', t: 'Datos reales', d: 'Con el visto bueno de IT.' },
        ],
        nota: 'Las dos paradas tuyas son las que hacen fiable el resultado: aprobar el plan antes de construir y dar el salto a datos reales solo cuando la comprobación sale bien.',
      })}

      ${aFondo('Qué ofrece cada tecnología, y qué pide a cambio', A_FONDO)}

      ${etapa(2, 'Decidir', 'Excel, Power BI, script, notebook, Streamlit o una aplicación: lo decide quién lo usa, cada cuánto, con qué datos y qué permite tu empresa.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una tecnología mal elegida o mal pedida', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto sin ayuda. Primero las entregas del Copiloto; después, otros proyectos; al final, una petición mal escrita.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Las entregas del Copiloto')}
        ${decide({
          id: 'tecno-1',
          titulo: 'Cinco entregas del Copiloto',
          opciones: { powerbi: 'Power BI', excel: 'Excel', streamlit: 'Streamlit (web en Python)', script: 'Script de Python' },
          casos: [
            { s: 'El panel mensual de rotación que consulta dirección en el portal corporativo.', ok: 'powerbi', por: 'Ya es el estándar de la empresa: la mejor tecnología es la que tu usuario ya usa.' },
            { s: 'Que cada mando reciba los datos de su equipo para revisarlos y comentarlos.', ok: 'excel', por: 'Los mandos trabajan en Excel: pueden filtrar, comentar y devolver el archivo sin aprender nada.' },
            { s: 'Una demo interactiva del análisis de comentarios para la reunión del jueves.', ok: 'streamlit', por: 'Un prototipo web en Python en horas, reutilizando tu código. Para enseñar una idea, no para producción.' },
            { s: 'Que el cierre se ejecute solo el día 2 de cada mes.', ok: 'script', por: 'Automatización sin interfaz: un script de Python programado.' },
            { s: 'Una herramienta interna para que tu equipo suba la exportación de People Connect y vea los errores de calidad.', ok: 'streamlit', por: 'Una pequeña aplicación interna en Python, sin desarrollar una web completa (en un entorno aprobado por IT).' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos, seis opciones')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Si dudas, recorre el árbol de decisión de arriba con cada caso.</p>
        ${decide({ id: 'tecno-2', titulo: 'Ocho entregas de cuatro ámbitos', opciones: OPCIONES_2, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Corrige una petición mal planteada')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero te enseña la petición que va a lanzar a Claude. Decide qué hacer con cada parte.</p>
        ${decide({ id: 'tecno-3', titulo: 'Siete líneas de una petición de construcción', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Un encargo, dos entregas',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Tu responsable quiere dos cosas: que cada mando reciba cada mes la plantilla y las bajas de su equipo para revisarlas, y que el comité de dirección vea el resumen por departamento. Decide la tecnología de cada entrega y escribe las dos peticiones de construcción con sus cinco piezas.',
        pistas: [
          '¿Los mandos y el comité usan la misma herramienta? ¿Editan o consultan?',
          '¿Qué datos ve cada destinatario? Los mandos, su equipo; el comité, solo agregados.',
          'Las dos entregas comparten definiciones: ¿cómo evitas que den cifras distintas?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Dos destinatarios, dos tecnologías: los mandos editan (Excel) y el comité consulta (Power BI).',
          'Un único pipeline de Python alimenta las dos entregas: las definiciones viven en un solo sitio, CLAUDE.md.',
          'Cada petición tiene su “terminado cuando” y su plan antes del código. Ninguna se conecta directamente a People Connect.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tu petición de construcción real: el ejemplo resuelto, el Copiloto en Power BI con su prueba de terminado y la plantilla para tus proyectos.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: una automatización real con People Connect')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Del Copiloto a Power BI, con una prueba de “terminado”',
        tiempo: '40 min',
        donde: 'En people-analytics con Claude Code; el último paso, en Power BI Desktop (gratuito en Windows).',
        pasos: [
          { t: 'Lanza la petición completa y pide el plan', detalle: 'Copia la plantilla de petición de abajo en Claude Code.', espera: 'Claude te enseña el plan: tablas, columnas y medidas. Revísalo y pide cambios si algo no encaja con cómo trabajáis.' },
          { t: 'Aprueba y genera las tablas', copiar: 'Plan aprobado. Genera las tablas en salidas/powerbi/ con un script src/exportar_powerbi.py, a partir de los datos ficticios.', espera: 'Varios CSV en salidas/powerbi/, sin nombres, generados por un script que podrás ejecutar cada mes.' },
          { t: 'Escribe las medidas DAX', copiar: 'Escribe en docs/medidas_dax.md las medidas DAX de plantilla media, bajas voluntarias y rotación voluntaria mensual, siguiendo exactamente las definiciones de CLAUDE.md, con un comentario que explique cada una.', espera: 'Tres medidas comentadas, fieles a tus definiciones.' },
          { t: 'Calcula la cifra de control con Python', copiar: 'Calcula con src/kpis.py la rotación voluntaria de marzo de 2025 del departamento con más plantilla y dime el valor, la plantilla media y las bajas.', espera: 'Tres cifras de control. Apúntalas.' },
          { t: 'Comprueba en Power BI', detalle: 'En Power BI Desktop: carga los CSV de salidas/powerbi/, crea las medidas de docs/medidas_dax.md y filtra marzo de 2025 y ese departamento.', espera: 'Power BI muestra exactamente las mismas cifras que Python. Si no coinciden, pídele a Claude que encuentre la diferencia: suele ser cómo se cuenta la plantilla del último día.' },
        ],
      })}

      ${plantilla('Plantilla: petición de construcción', PETICION)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Dos implementaciones, una definición:</span> el KPI existe en Python y en DAX. La única forma de que no diverjan es que ambas salgan de las definiciones de CLAUDE.md y que una prueba compare sus resultados cada mes.</p>
        <p><span class="text-white">La tecnología la decide el usuario final,</span> no la moda: lo que ya usa dirección (Power BI), lo que manejan los mandos (Excel). Las tecnologías nuevas se proponen cuando resuelven algo que las de siempre no pueden.</p>
      `)}

      ${hazloAhora({
        minutos: 15,
        texto: 'Piensa en algo que te gustaría automatizar en tu trabajo con una exportación de People Connect y recorre el árbol de decisión para elegir la tecnología. Después escribe la petición con las cinco piezas, sin lanzarla todavía. Sobre todo: qué permite tu empresa y cómo sabrás que está terminado.',
        entregable: 'una especificación lista para tu próximo proyecto, que puedes enseñar a tu responsable (y a IT) antes de construir nada.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('peticion-construccion', 'Qué tecnología pedir', 'La comparativa de las seis formas de entregar, las preguntas del árbol y los síntomas, en una página.')}

      ${versionCliente('Las propuestas que se ganan hablan la tecnología del cliente: “tu panel seguirá en Power BI, alimentado automáticamente”. La especificación con prueba de terminado es, además, tu criterio de aceptación: el proyecto se da por entregado cuando las cifras coinciden.')}

      ${piezaInsignia('El Copiloto alimenta Power BI: tablas generadas por script, medidas DAX fieles a CLAUDE.md y una cifra de control que comprueba que Python y Power BI calculan lo mismo.')}

      ${repaso([
        { p: '¿Cuáles son las cinco piezas de una petición de construcción?', r: 'Objetivo y usuario, tecnología y su porqué, restricciones del entorno, cuándo está terminado y plan antes del código.' },
        { p: '¿Qué pasa si no dices la tecnología?', r: 'Claude elige una razonable en general, pero quizá inútil en tu empresa (una web cuando todo está en Power BI).' },
        { p: '¿Cómo te aseguras de que el KPI en Power BI y en Python no diverjan?', r: 'Ambos siguen las definiciones de CLAUDE.md y una cifra de control compara sus resultados.' },
        { p: '¿Qué cuatro preguntas deciden casi siempre la tecnología?', r: '¿Quién lo usa?, ¿cada cuánto?, ¿con qué datos? y ¿qué permite la empresa?' },
        { p: 'Tu notebook de análisis se ha convertido en el proceso mensual. ¿Qué haces?', r: 'Pasarlo a un script con sus pasos y una cifra de control: el notebook sirve para explorar, no para repetir.' },
        { p: '¿Cuándo tiene sentido una aplicación de verdad?', r: 'Cuando el valor ya está demostrado y hay muchos usuarios, permisos y uso diario. Nunca como primer paso.' },
      ])}

      ${fuente('práctica de especificación basada en la guía oficial “Prompting best practices” (ser claro y directo, pedir explícitamente lo que se quiere) y en las lecciones de scaffolding de esta academia.')}
    `,
  };
})();
