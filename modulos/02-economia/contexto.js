// Pilar 02, lección "La ventana de contexto: la mesa de trabajo de Claude" (formato v3)
// Fuente: code.claude.com/docs/en/context-window (ver docs/fuentes.md). Precios y ventana: js/datos/modelos.js
// Pregunta central: ¿cómo llega cada información a la mesa de Claude (entera, muestra, Python, bajo demanda, lotes, subagente)?

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const MESA = [
    { id: 'inicio', donde: 'Antes de que escribas nada', ruta: 'prompt del sistema, CLAUDE.md, MEMORY.md, descripciones de skills y herramientas', quien: 'Se carga solo al empezar.', cuando: 'Es el “coste fijo” de cada sesión. Por eso CLAUDE.md debe ser corto.' },
    { id: 'archivos', donde: 'Lo que Claude lee', ruta: 'archivos, salidas de comandos, reglas con paths', quien: 'Entra cada vez que Claude abre algo.', cuando: 'Aquí es donde un analista de datos se juega la mesa: leer un CSV de 12.000 filas la llena.' },
    { id: 'conversacion', donde: 'La conversación', ruta: 'tus mensajes y sus respuestas', quien: 'Crece con cada intercambio.', cuando: 'Cada mensaje nuevo viaja con todo lo anterior.' },
    { id: 'subagente', donde: 'Fuera de tu mesa: un subagente', ruta: 'su propia ventana de contexto', quien: 'Lee lo pesado en su mesa y te devuelve solo el resumen.', cuando: 'Para investigar mucho sin llenar la tuya (pilar 05).' },
  ];

  // Simulador: cifras ilustrativas (orden de magnitud), basadas en el ejemplo de la documentación
  const ACCIONES = [
    { id: 'inicio', t: 'Empezar la sesión', tok: 9000, nota: 'Coste fijo: sistema, CLAUDE.md, memoria y descripciones de skills.' },
    { id: 'csv300', t: 'Leer plantilla.csv entera (300 filas)', tok: 15000, nota: 'Un archivo pequeño: se nota, pero cabe.' },
    { id: 'csv12k', t: 'Leer la exportación real entera (12.000 filas)', tok: 480000, nota: 'Media mesa ocupada por filas que Claude no necesita ver: para calcular, basta con que Python las lea.' },
    { id: 'python', t: 'Pedir a Python un resumen por departamento', tok: 1500, nota: 'Python lee las 12.000 filas fuera de la mesa; a Claude solo le llega la tabla resumen.' },
    { id: 'charla', t: 'Conversar 20 mensajes más', tok: 12000, nota: 'La conversación crece, y cada mensaje reenvía todo lo anterior.' },
  ];

  const A_FONDO = [
    { t: 'Es la mesa, no la memoria', d: `Los modelos actuales tienen una ventana de ${(CONTEXTO_TOKENS / 1e6).toLocaleString('es-ES')} millón de tokens. Es lo que Claude tiene delante <span class="text-white">en esta conversación</span>; al cerrarla, la mesa se vacía. Lo que debe durar va a archivos (CLAUDE.md, docs/), no a la conversación.` },
    { t: 'Cada mensaje reenvía la mesa', d: 'El modelo no “recuerda” la conversación: cada petición le envía todo lo acumulado. Por eso una sesión larga encarece y ralentiza cada mensaje nuevo. La caché de prompts abarata la parte que se repite, pero no la hace gratis.' },
    { t: 'Más contexto no es mejor', d: 'Cuanto más ruido hay sobre la mesa, más fácil es que lo importante pase desapercibido. La meta no es llenar la ventana, sino que esté lo necesario y nada más.' },
    { t: 'Leer con herramientas también ocupa', d: 'Cuando Claude Code abre un archivo, su contenido entra en la mesa. Buscar un término o leer solo un tramo entra mucho menos que abrirlo entero.' },
    { t: 'Al llenarse, se compacta', d: 'Cuando la mesa se acerca al límite, Claude Code resume la conversación para seguir trabajando, y en el resumen se pierden detalles. Por eso conviene una tarea por sesión (lección <a href="#economia/limpiar-contexto" class="text-senal underline underline-offset-4">Higiene de sesión</a>).' },
    { t: 'Lo que no sube, no sale', d: 'Lo que Python procesa en tu ordenador sin mostrarlo en el chat no se envía al modelo. Decidir qué sube a la mesa es también decidir qué datos personales salen.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Siete formas de dar información a Claude',
    cols: ['Cómo funciona', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Entera en la mesa', celdas: ['Pegas el contenido o Claude abre el archivo completo.', 'Es corto y es justo sobre lo que trabajas: un informe de dos páginas, un borrador.', 'Son miles de filas o un documento largo del que solo importa una parte.'] },
      { nombre: 'Una muestra', celdas: ['Cabecera, tipos de columna y unas pocas filas.', 'Claude necesita entender la estructura para escribir código o una consulta.', 'Quieres conclusiones sobre el conjunto: una muestra no lo representa.'] },
      { nombre: 'Python procesa, Claude ve el resultado', celdas: ['Claude escribe el script; Python lee las filas fuera de la mesa y devuelve una tabla pequeña.', 'Es un cálculo exacto: contar, sumar, medias, filtrar, cruzar.', 'Hay que juzgar el sentido de cada texto: eso no lo resuelve una suma.'] },
      { nombre: 'Bajo demanda', celdas: ['Claude lo busca o abre el tramo que necesita cuando le hace falta.', 'Es referencia larga que solo importa a ratos: un manual, la normativa, el código.', 'Se necesita en cada paso: acabará abriéndose entero varias veces.'] },
      { nombre: 'Referencia permanente', celdas: ['En CLAUDE.md o importado con @: se carga en cada sesión.', 'Es corto y hace falta casi siempre: definiciones de KPI, diccionario de columnas.', 'Es largo o se usa poco: ocupa la mesa en todas las sesiones.'] },
      { nombre: 'Por lotes', celdas: ['Un script envía los elementos en grupos con el mismo prompt y junta los resultados.', 'Claude debe juzgar cada elemento y son muchos: comentarios, CV, descripciones de puesto.', 'Basta con un cálculo (Python) o caben todos holgadamente en una sola petición.'] },
      { nombre: 'Un subagente', celdas: ['Lee lo pesado en su propia mesa y te devuelve solo la conclusión.', 'Hay que leer mucho material y solo te interesa el resumen.', 'Necesitas los detalles en tu conversación para seguir trabajando con ellos.'] },
    ],
    nota: '<span class="text-white">Casi siempre se combinan:</span> una muestra para entender el archivo, Python para calcular, la conclusión en la mesa. Lo que se evita es la opción por defecto de “súbelo todo y pregunta”.',
  };

  const ARBOL = {
    id: 'contexto-como',
    titulo: '¿Cómo le doy esta información a Claude?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Lo que necesitas es un cálculo exacto (contar, sumar, medias, filtrar)?', ayuda: 'La plantilla media, la rotación por departamento, el drawdown de una serie.', si: 'python', no: 'q2' },
      q2: { p: '¿Claude solo necesita entender la estructura (columnas, tipos, formatos)?', ayuda: 'Por ejemplo, antes de escribir el script que procesará una exportación nueva.', si: 'muestra', no: 'q3' },
      q3: { p: '¿Es información corta que hará falta en casi todas las sesiones?', ayuda: 'Definiciones de KPI, diccionario de columnas, criterios del proyecto.', si: 'referencia', no: 'q4' },
      q4: { p: '¿Hay que leer mucho material y a ti solo te interesa la conclusión?', ayuda: 'Cuarenta artículos, todos los archivos de una carpeta, un manual completo.', si: 'subagente', no: 'q5' },
      q5: { p: '¿Claude tiene que juzgar uno a uno muchos elementos?', ayuda: 'Clasificar 3.000 comentarios, revisar 300 descripciones de puesto.', si: 'lotes', no: 'q6' },
      q6: { p: '¿Es un documento largo del que solo hará falta una parte, y no siempre?', si: 'demanda', no: 'entera' },
    },
    resultados: {
      python: { t: 'Python procesa, Claude ve el resultado', porque: 'Python hace el cálculo exacto sobre todas las filas fuera de la mesa; a Claude solo le llega una tabla pequeña que puede interpretar.', ojo: 'Pide que te enseñe cuántas filas ha leído el script: así compruebas que no se ha perdido ninguna.' },
      muestra: { t: 'Una muestra: cabecera y unas filas', porque: 'Con la forma de los datos basta para escribir el código. Leer el resto solo llenaría la mesa.', ojo: 'Elige filas de ejemplo sin datos personales, y no saques conclusiones del conjunto a partir de la muestra.' },
      referencia: { t: 'Referencia permanente en CLAUDE.md', porque: 'Si hace falta casi siempre, mejor que esté desde el principio y escrita una sola vez.', ojo: 'Solo si es corta: cada línea ocupa la mesa en todas las sesiones y en todos los subagentes.' },
      subagente: { t: 'Un subagente que lee y resume', porque: 'Lee en su propia mesa y te devuelve una página. La tuya queda libre para trabajar con la conclusión.', ojo: 'Pídele que cite de dónde sale cada afirmación: tú no has visto el material original.' },
      lotes: { t: 'Por lotes, con el mismo prompt', porque: 'Cada lote cabe holgado y recibe la misma instrucción, así el criterio es igual para todos y el coste es predecible.', ojo: 'Criba antes con Python lo que no necesita IA (vacíos, duplicados, respuestas de una palabra): lección <a href="#economia/cribar" class="text-senal underline underline-offset-4">Cribar</a>.' },
      demanda: { t: 'Bajo demanda: que lo busque cuando haga falta', porque: 'Solo entra en la mesa el tramo útil, y solo cuando se necesita.', ojo: 'Dile dónde está el documento y qué contiene (por ejemplo, en CLAUDE.md), o no sabrá que existe.' },
      entera: { t: 'Entera en la mesa', porque: 'Es corta y es el objeto del trabajo: tenerla completa delante es lo útil.', ojo: 'Antes de pegarla, quita lo que no haga falta, sobre todo datos personales.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'A media tarde va lento y se olvida de cosas que le dije al principio.', causa: 'La mesa está llena: conversación larga, archivos leídos y quizá ya compactada.', arreglo: 'Guarda lo importante en un archivo, empieza una sesión nueva y trabaja una tarea por sesión.' },
    { sintoma: 'El límite de uso se me acaba antes de lo normal.', causa: 'Archivos grandes leídos en el chat y una conversación larga que se reenvía entera en cada mensaje.', arreglo: 'Que Python procese los datos y Claude vea solo resultados; sesiones cortas.' },
    { sintoma: 'Las cifras que me da no cuadran con mi Excel.', causa: 'Claude ha calculado “leyendo” filas en lugar de ejecutar un cálculo.', arreglo: 'Pide un script que calcule y enseñe el número de filas procesadas.' },
    { sintoma: 'Las conclusiones sobre los comentarios son genéricas o sesgadas.', causa: 'Solo vio una muestra, o un texto tan largo que lo importante se diluyó.', arreglo: 'Clasificación por lotes de todos los comentarios con el mismo prompt, y después Python agrega.' },
    { sintoma: 'No encuentra un dato que está en el archivo.', causa: 'El archivo es largo y el dato quedó enterrado, o solo leyó una parte.', arreglo: 'Que lo busque con una búsqueda o un filtro de Python, en vez de “leerlo todo”.' },
    { sintoma: 'En la conversación han aparecido nombres y DNI.', causa: 'Se subió la exportación tal cual para hacer una pregunta agregada.', arreglo: 'Agrega o anonimiza antes; la pregunta se responde igual con una tabla resumen.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const CASOS_1 = [
    { s: 'Calcular la plantilla media por departamento de 12.000 filas.', ok: 'python', por: 'Es un cálculo exacto sobre muchas filas: Python lo hace sin error y sin ocupar la mesa.' },
    { s: 'Entender qué columnas tiene la exportación nueva de People Connect.', ok: 'claude', por: 'Basta con que lea la cabecera y unas pocas filas: poco contexto, y es justo lo que necesita saber.' },
    { s: 'Revisar el diccionario de KPI antes de escribir el código.', ok: 'claude', por: 'Es un documento corto y es conocimiento que debe tener en la mesa.' },
    { s: 'Encontrar los empleados con fecha de baja anterior a la de alta.', ok: 'python', por: 'Una validación fila a fila: Python la hace exacta; Claude escribe el código y lee solo los casos encontrados.' },
    { s: 'Redactar las conclusiones del informe a partir de la tabla de KPI.', ok: 'claude', por: 'Es trabajo de criterio sobre un resultado ya pequeño: ahí la IA aporta.' },
    { s: 'Buscar patrones en cinco años de bajas.', ok: 'python', por: 'Python agrega (por año, departamento, antigüedad) y Claude interpreta las tablas resultantes.' },
  ];

  const FORMAS = { entera: 'Entera', muestra: 'Muestra', python: 'Python + resultado', demanda: 'Bajo demanda', referencia: 'Referencia permanente', lotes: 'Por lotes', subagente: 'Subagente' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Calcular el drawdown máximo de quince años de precios diarios del SPY.', ok: 'python', por: 'Cálculo exacto sobre miles de filas. Claude escribe el código y lee la cifra.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Revisar cuarenta artículos sobre momentum para saber qué señales funcionan.', ok: 'subagente', por: 'Mucho material del que solo quieres la conclusión, con su cita.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Entender una tabla nueva de Eurostat antes de cargarla en Power BI.', ok: 'muestra', por: 'Cabecera, códigos y unas filas bastan para escribir la carga.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> El año base y el deflactor que usa todo el proyecto.', ok: 'referencia', por: 'Corto y necesario en cada sesión: CLAUDE.md.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Clasificar por tema 2.400 comentarios de la encuesta de igualdad.', ok: 'lotes', por: 'Hay que juzgar cada texto y son muchos: lotes con el mismo prompt.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Media y mediana salarial por sexo y grupo profesional.', ok: 'python', por: 'Cálculo exacto sobre datos sensibles: que nunca suban a la mesa, solo la tabla agregada.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Consultar el manual de 80 páginas del ERP solo cuando aparece un error concreto.', ok: 'demanda', por: 'Referencia larga que hace falta a ratos: que busque el apartado del error.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Resumir el informe de incidencias de esta semana, de dos páginas.', ok: 'entera', por: 'Corto y es justo el objeto del trabajo.' },
  ];

  const DIAGNOSTICO = { bien: 'Bien hecho', python: 'Debió calcularlo Python', lotes: 'Debió ir por lotes', sesion: 'Debió empezar sesión nueva', anonimizar: 'Debió quitar datos personales antes' };
  const CASOS_3 = [
    { s: 'Al empezar, pidió a Claude la cabecera y cinco filas de la exportación de People Connect.', ok: 'bien', por: 'Justo lo necesario para entender la estructura.' },
    { s: 'Pegó las 12.000 filas en el chat para que calculara la plantilla media.', ok: 'python', por: 'Un cálculo exacto sobre muchas filas es trabajo de Python; en la mesa, además, puede equivocarse.' },
    { s: 'Tras tres horas con el cálculo de rotación, en la misma sesión empezó a redactar la nota para el comité.', ok: 'sesion', por: 'Tarea nueva, mesa nueva: la conversación anterior solo ocupa sitio y se reenvía en cada mensaje.' },
    { s: 'Para “entender” los motivos de salida, le pasó los 50 primeros comentarios y pidió conclusiones sobre toda la plantilla.', ok: 'lotes', por: 'Cincuenta comentarios no representan al conjunto. Todos, por lotes, y después Python agrega.' },
    { s: 'Subió la exportación con nombres y DNI para preguntar la antigüedad media.', ok: 'anonimizar', por: 'Para una media no hace falta ningún dato identificativo: lo que no sube a la mesa no sale.' },
    { s: 'Pidió que leyera el diccionario de datos, de dos páginas, antes de escribir el código.', ok: 'bien', por: 'Corto y necesario para la tarea.' },
  ];

  const RETO_SOLUCION = `Plan de contexto · capítulo de resultados del TFM

1. Precios diarios del SPY (unas 3.800 filas) → Python.
   Claude no los ve: recibe las métricas por periodo (rentabilidad, Sharpe, drawdown)
   en una tabla de unas 20 filas.
2. 25 indicadores calculados → muestra para entender las columnas;
   Python resume su importancia en el modelo en una tabla corta.
3. 40 artículos en PDF → un subagente.
   Devuelve una página: qué dice cada uno sobre tus señales, con la cita.
4. Código del modelo → bajo demanda.
   Claude abre el archivo concreto cuando hay que explicar una decisión.
5. Definiciones (periodo de entrenamiento y de prueba, métricas) → CLAUDE.md.
   Hacen falta en todas las sesiones.
6. Borrador del capítulo → entero en la mesa: es corto y es el objeto del trabajo.

Sesiones: una para resumir los artículos, otra para redactar.`;

  // ---------- Etapa 4 · Aplicar ----------
  const PLANTILLA_REGLAS = `## Contexto y datos
- No leas archivos de datos completos en el chat: procésalos con Python y muéstrame solo resultados agregados.
- Para entender un archivo nuevo, lee solo la cabecera, los tipos y 5 filas.
- Documentos de referencia largos (manuales, normativa): búscalos y lee solo la parte necesaria, cuando haga falta.
- Una tarea por sesión: si cambiamos de tarea, propón empezar una sesión nueva.`;

  const COMENTADO = {
    titulo: 'Analizar una exportación grande sin subirla a la mesa',
    encargo: 'Necesito la rotación por departamento y mes de la exportación de plantilla de People Connect.',
    planteamiento: [
      '<span class="text-white">¿Qué necesita ver Claude?</span> La forma de los datos para escribir el código, y el resultado para interpretarlo. Las 12.000 filas, no.',
      '<span class="text-white">¿Quién calcula?</span> Python: es exacto y trabaja fuera de la mesa.',
      '<span class="text-white">¿Cómo compruebo?</span> Con el número de filas leídas y unos pocos ejemplos de lo raro.',
      '<span class="text-white">¿Qué datos salen?</span> Solo agregados y ejemplos sin identificador.',
    ],
    partes: [
      { etiqueta: 'El límite, lo primero', texto: 'En datos/ficticios/plantilla_people_connect.csv hay una exportación de People Connect (nuestro SAP de RR. HH.) de unas 12.000 filas. No leas el archivo entero en el chat.', por: 'Si el límite va al final, puede que Claude ya haya abierto el archivo. Decirlo primero marca la forma de trabajar desde el principio.' },
      { etiqueta: 'Conocer la forma', texto: 'Primero enséñame solo la cabecera, el tipo de cada columna y 5 filas de ejemplo.', por: 'Es la muestra: lo justo para escribir un código correcto. Además, te deja revisar la estructura antes de calcular nada.' },
      { etiqueta: 'El cálculo, fuera de la mesa', texto: 'Después escribe en src/ un script con pandas que calcule la plantilla media y la rotación voluntaria por departamento y mes, con las definiciones de CLAUDE.md, y ejecútalo.', por: 'Python lee las 12.000 filas en tu ordenador; a la conversación solo vuelve lo que el script imprime. Y el script queda guardado para el mes que viene.' },
      { etiqueta: 'Qué vuelve a la mesa', texto: 'Enséñame solo la tabla resultante (departamento × mes) y cuántas filas ha leído el script.', por: 'La tabla es lo que Claude interpretará. El número de filas es tu comprobación de que no se ha perdido ninguna por el camino.' },
      { etiqueta: 'Lo raro, contado y sin identificar', texto: 'Si encuentras filas raras (fechas imposibles, departamentos vacíos), no las arregles: cuéntalas y enséñame como mucho 5 ejemplos sin id_empleado.', por: 'Decides tú qué hacer con los errores, con la información justa. Cinco ejemplos sin identificador bastan para entender el problema.' },
    ],
    descartado: '“Lee este CSV y dime la rotación por departamento.” Llena la mesa, el cálculo se hace “leyendo” en lugar de ejecutando, los datos personales entran en la conversación y el mes que viene hay que repetirlo todo.',
    cierre: 'El patrón forma → script → resultado sirve para cualquier archivo grande: precios del SPY, tablas de Eurostat o el registro retributivo.',
  };

  const AMBITOS = {
    intro: 'La decisión es la misma en cualquier ámbito: qué necesita ver Claude para aportar, y qué puede quedarse fuera.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'TFM de trading: precios, indicadores y bibliografía.', cambia: 'Las series largas se quedan en Python y Claude recibe métricas por periodo; la bibliografía la resume un subagente con citas; el código se abre bajo demanda.', riesgo: 'Pedir a Claude métricas “mirando” la serie: rentabilidades y drawdowns se calculan, no se estiman.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Tablas de Eurostat para el panel de Power BI.', cambia: 'Las tablas son anchas y llevan códigos y marcas de dato provisional o estimado: una muestra con esas marcas es más útil que mil filas.', riesgo: 'Que las marcas de dato provisional se pierdan al resumir y una cifra provisional se presente como definitiva.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo con salarios individuales.', cambia: 'Los datos individuales no suben nunca a la mesa: Python calcula medias y medianas por grupo y Claude ve solo la tabla.', riesgo: 'Una tabla “agregada” con grupos de una o dos personas sigue mostrando salarios individuales: oculta los grupos de menos de 5.' },
    ],
  };

  window.LECCIONES['economia/contexto'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "ventana-contexto" (una sola fuente)
    html: () => `
      ${encargo({
        cita: 'Le pasé a Claude la exportación de plantilla de cinco años. A media tarde iba lento, se le olvidaban cosas que le había dicho y el límite de uso se me acabó antes de lo normal.',
        quien: 'Tú, la primera vez que trabajas con un fichero grande.',
        texto: 'No es un fallo de Claude: es la mesa de trabajo. Todo lo que Claude ve en una sesión ocupa sitio en su ventana de contexto, y cada mensaje nuevo se envía con todo lo que hay encima. La habilidad clave de un analista que trabaja con IA es decidir qué sube a la mesa y qué se queda en Python.',
      })}

      ${etapa(1, 'Entender', 'Qué ocupa la mesa de Claude, por qué cada mensaje la reenvía entera y qué pasa cuando se llena.')}

      <section class="space-y-4">
        ${apartado('Qué ocupa la mesa')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Los modelos actuales tienen una ventana de <span class="text-white">${(CONTEXTO_TOKENS / 1e6).toLocaleString('es-ES')} millón de tokens</span>. Parece infinita, pero la documentación es clara: la conversación vieja desplaza a los archivos que necesitas después y <span class="text-white">cuesta tokens en cada mensaje</span>.</p>
        ${dondeVa(MESA, 'archivos', `<span class="text-white">La regla del analista:</span> Claude no necesita ver los datos para analizarlos. Necesita saber su forma (columnas, tipos) y recibir los resultados. El cálculo sobre las filas lo hace Python, fuera de la mesa.`)}
      </section>

      ${esquema({
        titulo: 'qué viaja en cada mensaje',
        nodos: [
          { quien: 'Fijo', t: 'Arranque', d: 'Sistema, CLAUDE.md, memoria, skills.' },
          { quien: 'Claude', t: 'Archivos leídos', d: 'Todo lo que ha abierto en la sesión.' },
          { quien: 'Tú y Claude', t: 'Conversación', d: 'Cada mensaje y cada respuesta.' },
          { quien: 'Tú', t: 'Mensaje nuevo', d: 'Lo que escribes ahora.' },
          { quien: 'Claude', t: 'Respuesta', d: 'Se suma a la mesa para el siguiente.' },
        ],
        nota: 'Al enviar un mensaje no viaja solo lo que acabas de escribir: viaja todo lo anterior. Cada archivo que Claude abre y cada vuelta de la conversación hace más pesado el mensaje siguiente.',
      })}

      <section class="space-y-4">
        ${apartado('La mesa, en vivo')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Pulsa acciones y mira cuánto ocupan y cuánto cuesta, después, cada mensaje (con Sonnet 5.5, a $${MODELOS.find(m => m.id === 'sonnet').entrada} por millón de tokens de entrada, sin contar el descuento de caché). Cifras ilustrativas.</p>
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-2 p-5">
            ${ACCIONES.map(a => `<button type="button" data-ac="${a.id}" class="block w-full rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-senal">${a.t}</button>`).join('')}
            <button id="cx-reset" type="button" class="pt-1 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <div class="flex justify-between text-sm"><span class="text-tenue">Mesa ocupada</span><span id="cx-total" class="tabular-nums text-white"></span></div>
            <div class="mt-1 h-2 bg-borde"><div id="cx-barra" class="h-2 bg-senal transition-[width] duration-300" style="width:0%"></div></div>
            <p class="mt-3 text-sm"><span class="text-tenue">Cada mensaje que envíes ahora reenvía la mesa y cuesta unos</span> <span id="cx-msg" class="font-medium tabular-nums text-white"></span></p>
            <ul id="cx-log" class="mt-4 space-y-1.5 text-sm"></ul>
          </div>
        </div>
      </section>

      ${aFondo('Cómo funciona la ventana de contexto', A_FONDO)}

      ${etapa(2, 'Decidir', 'Para cada información, una pregunta: ¿cómo llega a Claude? Entera, en muestra, procesada por Python, bajo demanda, como referencia, por lotes o a través de un subagente.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una mesa mal gestionada', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Del caso de RR. HH. a otros proyectos, y después a diagnosticar una sesión que se torció.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Lo lee Claude o lo procesa Python?')}
        ${decide({
          id: 'contexto-1',
          titulo: 'Seis tareas con datos de RR. HH.',
          opciones: { claude: 'Que lo lea Claude', python: 'Que lo procese Python y Claude vea el resultado' },
          casos: CASOS_1,
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Las siete formas, en cinco proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Ahora con todas las opciones de la comparativa. Si dudas, recorre el árbol de decisión.</p>
        ${decide({ id: 'contexto-2', titulo: 'Ocho necesidades de información', opciones: FORMAS, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica una sesión que se torció')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Esto es lo que hizo un compañero en una tarde con el cierre mensual. Decide qué estuvo bien y qué debió hacer distinto.</p>
        ${decide({ id: 'contexto-3', titulo: 'Seis decisiones de una tarde de trabajo', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Planifica la mesa del capítulo de resultados de tu TFM',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Quieres que Claude te ayude a escribir el capítulo de resultados de tu TFM de trading. Tienes quince años de precios diarios del SPY, 25 indicadores calculados, 40 artículos en PDF, el código del modelo y el borrador del capítulo. Para cada fuente, decide cómo llega a Claude y cuántas sesiones usarías.',
        pistas: [
          '¿Qué de todo esto es cálculo exacto y qué es lectura con criterio?',
          '¿Qué necesitas en cada sesión y qué solo de vez en cuando?',
          '¿De qué material solo te interesa la conclusión?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Ninguna fila de precios entra en la mesa: las métricas se calculan y Claude interpreta la tabla.',
          'Los artículos son el caso típico de subagente: mucho material, conclusión corta y con citas para poder comprobarla.',
          'Separar resumir y redactar en dos sesiones evita que la conversación de los artículos se reenvíe en cada párrafo del capítulo.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'En tu proyecto: el prompt para analizar sin subir los datos, la comprobación con /context y la regla en CLAUDE.md.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: forma, script y resultado')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Comprobamos con /context la diferencia entre leer y procesar',
        tiempo: '15 min',
        donde: 'En tu proyecto people-analytics, con Claude Code.',
        pasos: [
          { t: 'Mira la mesa al empezar', detalle: 'Abre una sesión nueva y escribe:', copiar: '/context', espera: 'Un desglose por categorías (sistema, archivos de memoria, herramientas…) y el total usado. Apunta el total.' },
          { t: 'Haz que Claude lea el archivo entero', copiar: 'Lee entero datos/ficticios/comentarios_clima.csv y dime cuántos comentarios hay por departamento.', espera: 'Te da la tabla. Ahora escribe /context otra vez: el total ha subido mucho.' },
          { t: 'Empieza de cero con /clear y hazlo al estilo analista', copiar: 'Sin leer el CSV en el chat, escribe y ejecuta un script de Python que cuente los comentarios por departamento y enséñame solo la tabla resultante.', espera: 'La misma tabla. Escribe /context: el total ha subido mucho menos. Mismo resultado, una fracción de la mesa.' },
          { t: 'Conviértelo en regla del proyecto', detalle: 'Añade a tu CLAUDE.md el bloque de la plantilla de abajo.', espera: 'A partir de ahora, Claude trabajará así por defecto en este proyecto.' },
        ],
      })}

      ${plantilla('Plantilla: reglas de contexto para tu CLAUDE.md', PLANTILLA_REGLAS, 'Cuatro reglas cortas que aplican la comparativa de esta lección por defecto en todo el proyecto.')}

      ${hazloAhora({
        minutos: 15,
        texto: 'En el Claude.ai de tu empresa, la próxima vez que vayas a subir una exportación grande, prepara antes una tabla dinámica agregada (por mes y departamento, por ejemplo) y sube esa en su lugar. Compara la respuesta con la que obtendrías subiendo el fichero entero: suele ser igual de útil, más rápida y sin datos individuales.',
        entregable: 'un hábito que ahorra límite de uso y protege datos personales a la vez: agregar antes de subir.',
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En el Copiloto,</span> ninguna etapa le pasará filas a Claude: Python carga, limpia y calcula; Claude recibe tablas pequeñas y redacta. Es más barato, más rápido y más fácil de auditar.</p>
        <p><span class="text-white">Con datos personales,</span> esta regla también es de privacidad: lo que no sube a la mesa no se envía al modelo.</p>
      `)}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('ventana-contexto', 'Cómo dar información a Claude', 'Las siete formas, las preguntas para elegir y los síntomas de una mesa mal gestionada, en una página.')}

      ${versionCliente('“Tus datos no salen enteros hacia la IA: se procesan en tu entorno y solo se envían resultados agregados.” Es una frase que tranquiliza a cualquier responsable de protección de datos, y es verdad gracias a esta arquitectura.')}

      ${piezaInsignia('Regla de arquitectura del Copiloto: Python procesa las filas, Claude ve resúmenes. Escrita en CLAUDE.md y comprobada con /context.')}

      ${repaso([
        { p: '¿Por qué una conversación larga encarece cada mensaje nuevo?', r: 'Porque cada mensaje se envía con todo el contexto acumulado encima: la mesa entera viaja en cada petición.' },
        { p: '¿Qué comando de Claude Code muestra cuánto ocupa la mesa?', r: '/context, con un desglose por categorías.' },
        { p: 'Tienes 12.000 filas y quieres la rotación por departamento. ¿Qué ve Claude?', r: 'La forma de los datos y la tabla resultante. El cálculo fila a fila lo hace Python, fuera del contexto.' },
        { p: '¿Cuándo usarías lotes en lugar de Python?', r: 'Cuando Claude tiene que juzgar cada elemento (el sentido de un comentario) y son muchos. Si basta con contar o sumar, Python.' },
        { p: 'Quieres la conclusión de cuarenta artículos sin llenar tu mesa. ¿Qué usas?', r: 'Un subagente: los lee en su propia ventana y te devuelve una página con citas.' },
        { p: '¿Por qué “más contexto” no garantiza mejores respuestas?', r: 'Porque el ruido diluye lo importante. La meta es que en la mesa esté lo necesario y nada más.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Explore the context window” (code.claude.com/docs/en/context-window), consultada en noviembre de 2026. Cifras del simulador ilustrativas; ventana y precios en js/datos/modelos.js.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const precio = MODELOS.find(m => m.id === 'sonnet').entrada;
      let total = 0, log = [];
      const pintar = () => {
        $('#cx-total').textContent = `${total.toLocaleString('es-ES')} tokens de ${CONTEXTO_TOKENS.toLocaleString('es-ES')}`;
        $('#cx-barra').style.width = Math.min(100, total / CONTEXTO_TOKENS * 100) + '%';
        $('#cx-barra').className = `h-2 transition-[width] duration-300 ${total > CONTEXTO_TOKENS / 3 ? 'bg-[#B91C1C]' : 'bg-senal'}`;
        $('#cx-msg').textContent = '$' + (total / 1e6 * precio).toFixed(3).replace('.', ',');
        $('#cx-log').innerHTML = log.map(([t, n, nota]) => `<li class="rounded-md border border-borde bg-fondo px-3 py-2"><span class="text-white">${t}</span> <span class="tabular-nums text-tenue">+${n.toLocaleString('es-ES')}</span><span class="block text-xs text-tenue">${nota}</span></li>`).join('') || '<li class="text-tenue">La mesa está vacía.</li>';
      };
      raiz.querySelectorAll('[data-ac]').forEach(b => (b.onclick = () => {
        const a = ACCIONES.find(x => x.id === b.dataset.ac);
        total += a.tok; log.unshift([a.t, a.tok, a.nota]); pintar();
      }));
      $('#cx-reset').onclick = () => { total = 0; log = []; pintar(); };
      pintar();
    },
  };
})();
