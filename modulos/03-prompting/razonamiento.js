// Pilar 03, lección "Razonamiento: cuándo hacer pensar al modelo y cómo anclarlo a las cifras" (formato v3)
// Fuentes: referencia oficial de la API (pensamiento adaptativo y effort), guía oficial de costes y "Prompting best practices" (citas). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // Ejemplo resuelto: un problema que sí merece razonar, con cada hipótesis anclada a una comprobación
  const COMENTADO = {
    titulo: 'La plantilla de People Connect no cuadra con Power BI',
    encargo: 'People Connect dice 1.284 personas a 31 de octubre y mi Power BI dice 1.247. ¿Cuál está bien?',
    planteamiento: [
      '<span class="text-white">¿Es una tarea de pensar?</span> Sí: varias causas posibles y una sola real. Subo el esfuerzo a high en la configuración de Claude Code, no escribo “piensa paso a paso”.',
      '<span class="text-white">¿Cómo evito una explicación bonita pero falsa?</span> Cada hipótesis debe venir con la comprobación que la confirma o la descarta, y con la cifra que sale.',
      '<span class="text-white">¿Quién comprueba?</span> El código (pandas) sobre las dos fuentes, no la opinión del modelo.',
      '<span class="text-white">¿Qué datos necesita?</span> Las dos exportaciones con identificador y fechas, sin nombres. Ficticias para practicar.',
    ],
    partes: [
      {
        etiqueta: 'El problema, con las dos cifras exactas',
        texto: 'La plantilla a 31/10/2026 no cuadra: la exportación de People Connect (nuestro SAP de RR. HH.) da 1.284 personas y el informe de Power BI, que lee salidas/plantilla.csv generado por src/kpis.py, da 1.247. Diferencia: 37.',
        por: 'Las dos cifras y la diferencia exacta son el ancla: cualquier explicación tiene que sumar 37. Decir de dónde sale cada número (qué archivo, qué script) le ahorra a Claude adivinar.',
      },
      {
        etiqueta: 'Lo que ya sé, para no repetirlo',
        texto: 'Ya he comprobado que las dos fuentes son del mismo día de corte y que no hay ids duplicados en ninguna.',
        por: 'Descartar lo ya revisado evita que gaste el razonamiento en lo obvio. Es lo que le contarías a un compañero antes de pedirle ayuda.',
      },
      {
        etiqueta: 'La tarea: hipótesis comprobables, no opiniones',
        texto: 'Encuentra la causa. Para cada hipótesis, escribe y ejecuta la comprobación en pandas sobre datos/people_connect_plantilla.csv y salidas/plantilla.csv, y dime cuántas personas explica. Sigue hasta que las explicaciones sumen 37.',
        por: 'Es la diferencia entre “puede ser por las excedencias” y “las excedencias explican 29 de 37, aquí está el cálculo”. La condición de parada (que sumen 37) impide dar por buena una explicación parcial.',
      },
      {
        etiqueta: 'Las pistas de la casa y el formato',
        texto: 'Causas típicas aquí: excedencias y suspensiones de contrato, becarios, expatriados, altas con fecha futura y bajas registradas tarde. Termina con una tabla (causa | personas | comprobación) y di cuál de las dos cifras es la correcta según la definición de plantilla de CLAUDE.md.',
        por: 'Las pistas vienen de tu experiencia con People Connect: orientan sin imponer. Y la pregunta final no es “cuál me gusta”, sino cuál cumple la definición escrita: así la respuesta se puede defender ante dirección.',
      },
    ],
    descartado: '“Piensa paso a paso y dime por qué no cuadra la plantilla.” La frase ya no aporta nada en los modelos actuales (la profundidad se regula con effort) y, sin comprobaciones, obtendrías una lista de causas posibles sin saber cuál es la real.',
    cierre: 'Cuando encuentres la causa, conviértela en una regla en CLAUDE.md (“las excedencias no cuentan en plantilla activa”) y en una comprobación automática del cierre. Así no vuelve a pasar.',
  };

  const LUGARES = [
    { id: 'effort', donde: 'Cuánto piensa', ruta: 'parámetro effort: low · medium · high · xhigh · max', quien: 'Lo decides en la configuración, no en el texto del prompt.', cuando: 'Los modelos actuales piensan por sí mismos (pensamiento adaptativo). En Opus 5.5 el valor por defecto es medium.' },
    { id: 'citas', donde: 'En qué se apoya', ruta: '“cita la cifra exacta de la tabla”', quien: 'Lo pides en el prompt.', cuando: 'Anclar cada afirmación a un dato concreto reduce las conclusiones inventadas y las hace comprobables.' },
    { id: 'codigo', donde: 'Quién comprueba', ruta: 'src/verificar_cifras.py', quien: 'Un script, no otra pregunta al modelo.', cuando: 'El modelo razona y redacta; el código verifica que cada cifra existe.' },
  ];

  const ADENDA = `Al final de cada conclusión, escribe entre corchetes la cifra que la respalda, copiada
exactamente de la tabla, con este formato: [departamento · tema · porcentaje].
Ejemplo: [Logística · carga de trabajo · 34 %].
Si una conclusión no se apoya en una cifra concreta de la tabla, no la incluyas.`;

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Razonar no es verificar', d: 'El modelo puede razonar muy bien y aun así copiar mal una cifra o deducir una conclusión que los datos no sostienen. Pensar más reduce errores de lógica; no garantiza que un número sea el de la tabla.' },
    { t: 'El esfuerzo se configura', d: 'Los modelos actuales deciden cuánto razonar (pensamiento adaptativo). La profundidad se regula con <span class="font-mono text-[13px]">effort</span>: low, medium, high, xhigh o max. En Opus 5.5 el valor por defecto es medium. Escribir “piensa paso a paso” ya no es la palanca.' },
    { t: 'Más esfuerzo cuesta más', d: 'El razonamiento se paga como salida y tarda. Según la guía oficial de costes, en clasificación o conversación un esfuerzo bajo suele bastar; el alto rinde en código, depuración y tareas largas. Se mide contra tu conjunto de referencia.' },
    { t: 'Las citas convierten texto en algo comprobable', d: 'Si cada conclusión termina con la cifra que la respalda, en un formato fijo, un script puede leerla y compararla con los datos. Sin cita, solo puedes fiarte o revisarlo todo a mano.' },
    { t: 'Código para lo exacto, modelo para el juicio', d: 'Que una cifra existe y coincide lo comprueba el código: exacto, rápido y siempre igual. Que una conclusión sea relevante o esté bien explicada lo puede revisar otra pasada del modelo con criterios explícitos, o una persona.' },
    { t: 'La persona decide lo que importa', d: 'Cuando el informe tiene consecuencias (dirección, representación sindical, una inspección), la última revisión es humana. El sistema le ahorra el trabajo mecánico y le señala lo dudoso.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cinco palancas para que el resultado sea fiable',
    cols: ['Qué arregla', 'Úsala cuando', 'No la uses cuando'],
    filas: [
      { nombre: 'Subir effort', celdas: ['Errores de lógica en problemas con varios pasos o varias causas posibles.', 'Depurar un descuadre, revisar una metodología, una tarea larga con muchas piezas.', 'El fallo es una cifra mal copiada o una tarea sencilla de volumen: pagas más y tarda más sin arreglar nada.'] },
      { nombre: 'Pedir citas de cifras', celdas: ['Conclusiones sin respaldo o con números “de memoria”.', 'Cualquier texto con cifras que leerá otra persona.', 'No vas a comprobar las citas: una cita sin verificar da falsa seguridad.'] },
      { nombre: 'Verificar con código', celdas: ['Cifras que no coinciden con los datos, totales que no cuadran.', 'La comprobación es exacta: existe, coincide, suma, está en rango.', 'Lo que hay que juzgar es la calidad o la relevancia: el código no sabe si una conclusión es útil.'] },
      { nombre: 'Otra pasada del modelo', celdas: ['Conclusiones vagas, tono inadecuado, criterios de calidad incumplidos.', 'Revisión con criterios escritos (“¿cita una cifra?, ¿dice dónde?, ¿propone acción?”).', 'Para comprobar números: puede cometer el mismo error que la primera pasada.'] },
      { nombre: 'Revisión de una persona', celdas: ['Decisiones con consecuencias, contexto que no está en los datos.', 'El resultado llega a dirección, a representación sindical o afecta a personas.', 'Revisa cientos de filas mecánicas: ponle delante solo lo dudoso.'] },
      { nombre: 'Cambiar de modelo', celdas: ['El modelo no llega a la calidad que necesitas aunque subas effort.', 'Lo has medido contra tu conjunto de referencia y el actual no alcanza.', 'No has medido: cambias coste por una impresión.'] },
    ],
    nota: '<span class="text-white">La regla que más ahorra:</span> si el error es de números, la solución es código; si es de criterio, otra pasada con criterios escritos o una persona; si es de lógica en un problema difícil, más effort.',
  };

  const ARBOL = {
    id: 'razon-palanca',
    titulo: '¿Qué hago para que este resultado sea fiable?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿El resultado contiene cifras que otra persona va a leer o usar?', si: 'q2', no: 'q4' },
      q2: { p: '¿Cada cifra puede compararse automáticamente con una tabla o un cálculo?', ayuda: 'Por ejemplo: el porcentaje está en salidas/temas_por_departamento.csv.', si: 'citas-codigo', no: 'q3' },
      q3: { p: '¿Es una estimación o una interpretación, no un dato de una tabla?', si: 'persona', no: 'citas-codigo' },
      q4: { p: '¿Es un problema con varias causas posibles o muchos pasos encadenados?', ayuda: 'Depurar un descuadre, auditar una metodología, diseñar un pipeline.', si: 'q5', no: 'q6' },
      q5: { p: '¿Ya lo intentaste con más effort y sigue fallando en tu conjunto de referencia?', si: 'modelo', no: 'effort' },
      q6: { p: '¿El problema es que las respuestas salen vagas o no cumplen tu criterio de calidad?', si: 'pasada', no: 'nada' },
    },
    resultados: {
      'citas-codigo': { t: 'Citas en el prompt + verificador en código', porque: 'Pide que cada conclusión termine con su cifra en un formato fijo y que un script la compare con los datos. Es exacto y no cuesta tokens.', ojo: 'Si el verificador no está en el pipeline, acabará sin ejecutarse: que detenga el proceso si algo no coincide.' },
      persona: { t: 'Revisión de una persona, con lo dudoso señalado', porque: 'Una estimación o una interpretación no se puede comprobar con código. Pide al modelo que marque qué es dato y qué es juicio, y que una persona valide lo segundo.', ojo: 'No la pongas a revisar todo: solo lo que el sistema no puede comprobar.' },
      modelo: { t: 'Probar un modelo más capaz', porque: 'Si con más effort sigue fallando en tu referencia, el límite es el modelo. Mide el nuevo contra la misma referencia antes de cambiar.', ojo: 'Mira el coste por tarea terminada, no por petición.' },
      effort: { t: 'Subir effort en la configuración', porque: 'Los problemas con varias causas o muchos pasos son donde pensar más rinde. Empieza por high y mide.', ojo: 'Si el fallo es una cifra mal copiada, más effort no lo arregla: eso es trabajo del verificador.' },
      pasada: { t: 'Otra pasada con criterios escritos', porque: 'Una revisión que compruebe criterios explícitos (“¿cita una cifra?, ¿dice dónde?, ¿propone una acción?”) mejora la calidad del texto.', ojo: 'Antes revisa el prompt: muchas veces falta el criterio de calidad en la primera pasada.' },
      nada: { t: 'Déjalo como está y mide', porque: 'Una tarea sencilla y sin cifras no necesita capas extra. Comprueba por muestreo con tu conjunto de referencia.', ojo: 'Si un día empieza a llevar cifras, vuelve a la primera pregunta.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Una cifra del informe no coincide con la tabla.', causa: 'Nadie compara las cifras del texto con los datos; se confía en que el modelo copie bien.', arreglo: 'Citas en formato fijo y un verificador en código que detenga el proceso si algo no coincide.' },
    { sintoma: 'He subido effort a max y sigue saliendo un 41 % donde la tabla dice 34 %.', causa: 'Se usa la palanca equivocada: es un error de cifra, no de razonamiento.', arreglo: 'Vuelve al esfuerzo de partida y añade el verificador.' },
    { sintoma: 'La clasificación cuesta el triple desde que subí el esfuerzo, y acierta lo mismo.', causa: 'Esfuerzo alto en una tarea acotada de volumen.', arreglo: 'Baja a low y compruébalo contra tu conjunto de referencia.' },
    { sintoma: 'Le pedí a Claude que revisara las cifras y dijo que estaban bien. No lo estaban.', causa: 'Se usó otra pasada del modelo para algo exacto.', arreglo: 'Las cifras las comprueba el código; la segunda pasada, solo la calidad del texto.' },
    { sintoma: 'El texto explica muy bien por qué no cuadra la plantilla, pero la causa era otra.', causa: 'Hipótesis sin comprobación: una explicación convincente no es una explicación comprobada.', arreglo: 'Pide que cada hipótesis venga con su comprobación en código y cuántos casos explica.' },
    { sintoma: 'Mi responsable revisa 300 filas cada mes y ya no las mira.', causa: 'La revisión humana se usa para lo mecánico.', arreglo: 'Que el sistema compruebe lo exacto y solo le lleguen los casos dudosos.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const PALANCAS = { effort: 'Subir effort', codigo: 'Citas + verificar con código', pasada: 'Otra pasada con criterios', persona: 'Revisión de una persona', modelo: 'Medir otro modelo' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> El resumen dice que el Sharpe del modelo es 1,8; el notebook de resultados dice 1,4.', ok: 'codigo', por: 'Es una cifra que existe en tus resultados: cítala en formato fijo y compárala con un script.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Encontrar por qué el backtest da mejores resultados con los datos de 2024 que con los de 2023.', ok: 'effort', por: 'Varias causas posibles (fuga de información, cambio de régimen, parámetros): un problema donde pensar más rinde.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> La nota afirma que España es “el país menos asequible de la UE”.', ok: 'codigo', por: 'Es una afirmación comprobable con la tabla de ratio precio/renta: que cite el valor y el ranking, y el código lo verifica.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Las conclusiones de la nota trimestral son correctas pero no dicen nada nuevo.', ok: 'pasada', por: 'Es un problema de criterio: una revisión con criterios escritos (¿novedad?, ¿cifra?, ¿implicación?) y, antes, revisar el prompt.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> El informe interpreta que la brecha de un grupo profesional se debe a la antigüedad.', ok: 'persona', por: 'Es una interpretación causal con consecuencias legales: la valida una persona, con el dato y el juicio separados.' },
    { s: '<span class="text-tenue">Operaciones ·</span> El modelo clasifica incidencias con un 70 % de acierto en tu referencia, también con effort alto.', ok: 'modelo', por: 'Ya probaste la palanca del esfuerzo: mide un modelo más capaz contra la misma referencia.' },
    { s: '<span class="text-tenue">Operaciones ·</span> El resumen semanal de incidencias dice “se resolvieron 214”; el sistema registra 241.', ok: 'codigo', por: 'Un total exacto: lo comprueba el código, no otra lectura.' },
  ];

  const DIAGNOSTICO = { bien: 'Bien planteado', palanca: 'Palanca equivocada', sobra: 'Sobra: gasto sin beneficio', falta: 'Falta una comprobación' };
  const CASOS_3 = [
    { s: '“Uso effort max para clasificar los 3.000 comentarios, por si acaso.”', ok: 'sobra', por: 'Tarea acotada de volumen: más coste y tiempo sin mejora medida.' },
    { s: '“Pido que cada conclusión cite su cifra entre corchetes, y ahí lo dejo.”', ok: 'falta', por: 'Las citas sin verificador dan falsa seguridad: falta el script que las compara con los datos.' },
    { s: '“Para comprobar los totales del informe, le pido a Claude en otra sesión que los revise.”', ok: 'palanca', por: 'Los totales son exactos: los comprueba el código.' },
    { s: '“Antes de cambiar de modelo, mido el actual con effort high contra mis 30 casos etiquetados.”', ok: 'bien', por: 'Medir antes de cambiar, con la misma referencia: es el método.' },
    { s: '“Una persona revisa a mano las 300 filas del cierre cada mes.”', ok: 'palanca', por: 'La revisión humana para lo mecánico se acaba saltando: el código comprueba y la persona ve solo lo dudoso.' },
    { s: '“Para depurar el descuadre de plantilla subo a high y pido una comprobación en pandas por hipótesis.”', ok: 'bien', por: 'Problema de varias causas (effort alto) y cada hipótesis verificada con código.' },
  ];

  const RETO_SOLUCION = `Encargo: nota trimestral de asequibilidad de la vivienda (Eurostat), 1 página, para publicar.

Capa 1 · Prompt (prompts/nota_trimestral.md)
- Cada afirmación con cifra termina en [país · indicador · año · valor], copiado de salidas/ratios.csv.
- Separa en dos bloques: "Datos" (comparables con la tabla) e "Interpretación" (juicio).
- Si una conclusión no se apoya en una cifra de la tabla, no la incluyas.

Capa 2 · Configuración
- effort: medium (redactar sobre datos ya calculados). Se medirá contra 5 notas anteriores revisadas.

Capa 3 · Verificador (src/verificar_nota.py)
- Extrae cada [país · indicador · año · valor] y lo compara con salidas/ratios.csv.
- Comprueba también los rankings ("el más", "el menos") recalculándolos.
- Si algo no coincide, el proceso se detiene.

Capa 4 · Segunda pasada (criterios escritos)
- ¿Cada conclusión dice algo que no estaba en la nota anterior?
- ¿Se mezclan series nominales y reales?

Capa 5 · Persona
- Tú revisas solo el bloque "Interpretación" antes de publicar.`;

  // ---------- Etapa 4 · Aplicar ----------
  const AMBITOS = {
    intro: 'En cualquier ámbito, la pregunta es la misma: ¿el posible error es de lógica, de número o de criterio? Cada uno tiene su palanca.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Informe de resultados de tu TFM de trading.', cambia: 'Cada métrica (rentabilidad, Sharpe, drawdown) se cita con su periodo y se verifica contra el archivo de resultados del backtest. El effort alto se reserva para investigar resultados sospechosamente buenos.', riesgo: 'Un razonamiento brillante sobre un backtest con fuga de información sigue siendo falso. La comprobación de fechas va en código, no en el texto.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Nota trimestral con datos de Eurostat.', cambia: 'Las citas llevan país, indicador y año; el verificador recalcula también rankings (“el más”, “el menos”), que es donde más se equivoca un texto.', riesgo: 'Afirmar comparaciones entre series no comparables. Que el modelo separe dato de interpretación y tú revises la interpretación.' },
      { ambito: 'Brecha salarial', caso: 'Informe para la mesa de igualdad.', cambia: 'Las cifras (media, mediana por grupo) se verifican con código; las explicaciones causales se marcan como interpretación y las valida una persona.', riesgo: 'Una explicación convincente de por qué existe una brecha puede tener consecuencias legales: nunca sin revisión humana.' },
    ],
  };

  window.LECCIONES['prompting/razonamiento'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "razonamiento-verificar"
    html: () => `
      ${encargo({
        cita: 'El informe decía que el 41 % de Logística se quejaba de la carga de trabajo. En la tabla ponía 34 %. Nadie lo vio hasta la reunión.',
        quien: 'La situación que no puede pasarte delante del comité.',
        texto: 'Los modelos razonan muy bien, pero un informe para dirección no puede depender de que “suela acertar”. La arquitectura correcta separa papeles: el modelo interpreta y redacta, cada afirmación se ancla a una cifra concreta, y un script comprueba que esas cifras existen. Y cuánto piensa el modelo se decide en la configuración, no escribiendo “piensa paso a paso”.',
      })}

      ${etapa(1, 'Entender', 'Qué controla cada palanca: cuánto piensa el modelo, en qué se apoya y quién comprueba el resultado.')}

      <section class="space-y-4">
        ${apartado('Tres decisiones sobre el razonamiento')}
        ${dondeVa(LUGARES, ['citas', 'codigo'])}
      </section>

      ${esquema({
        titulo: 'quién hace qué en un informe fiable',
        nodos: [
          { quien: 'Datos', t: 'Tabla calculada', d: 'Las cifras salen del código, no del modelo.' },
          { quien: 'Claude', t: 'Interpreta y redacta', d: 'Con el effort que pide la tarea.' },
          { quien: 'Claude', t: 'Cita cada cifra', d: 'En un formato fijo que un script puede leer.' },
          { quien: 'Código', t: 'Verifica', d: 'Cada cita existe y coincide; si no, se detiene.' },
          { quien: 'Tú', t: 'Revisas el juicio', d: 'Solo lo que el código no puede comprobar.' },
        ],
        nota: 'Cada paso atrapa un tipo de error distinto. Si quitas el verificador, ningún esfuerzo del modelo lo sustituye; si quitas tu revisión, nadie valida las interpretaciones.',
      })}

      ${aFondo('Razonar, citar y verificar: qué hace cada cosa', A_FONDO)}

      ${caja('Lo que ha cambiado con los modelos actuales', `
        <p><span class="text-white">Ya no se escribe “piensa paso a paso”.</span> Los modelos actuales deciden cuánto razonar (pensamiento adaptativo) y la profundidad se ajusta con ${codigo('effort')}. La guía oficial considera esa frase redundante en el mejor caso.</p>
        <p><span class="text-white">Tampoco se pide “muestra tu razonamiento” dentro de la respuesta</span> para obtener calidad: el razonamiento ocurre igualmente. Si necesitas una justificación para el lector, pide una explicación breve y concreta, como las citas de cifras.</p>
        <p><span class="text-white">Más esfuerzo no siempre es mejor:</span> según la guía oficial de costes, en tareas de conversación o clasificación un esfuerzo bajo suele bastar; el alto rinde en código y tareas largas. Se mide, como todo.</p>
      `)}

      ${etapa(2, 'Decidir', 'Cuando un resultado no es fiable, la tentación es “que piense más”. Muchas veces la palanca correcta es otra.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de usar la palanca equivocada', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Primero el esfuerzo de cada tarea, después qué palanca usar en otros ámbitos y, por último, diagnosticar decisiones ajenas.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Cuánto esfuerzo pide cada tarea?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Orientativo: el punto de partida razonable antes de medir.</p>
        ${decide({
          id: 'razon-1',
          titulo: 'Cinco tareas del Copiloto',
          opciones: { low: 'low', medium: 'medium', high: 'high', max: 'max' },
          casos: [
            { s: 'Clasificar comentarios en siete temas, por lotes.', ok: 'low', por: 'Tarea acotada y de volumen: un esfuerzo bajo suele mantener la calidad con mucho menos coste. Compruébalo con tu conjunto de referencia.' },
            { s: 'Responder dudas del equipo sobre cómo se calcula un KPI.', ok: 'low', por: 'Consulta sencilla sobre un documento corto: no necesita deliberar.' },
            { s: 'Redactar las conclusiones para el comité a partir de la tabla.', ok: 'medium', por: 'Requiere criterio, pero sobre datos ya calculados. Es el valor por defecto de Opus 5.5.' },
            { s: 'Encontrar por qué el script del cierre da una plantilla distinta a la de People Connect.', ok: 'high', por: 'Depurar código con varias causas posibles: aquí pensar más rinde.' },
            { s: 'Auditar la metodología de brecha salarial antes de una inspección.', ok: 'max', por: 'Raro, difícil y con un error muy caro: se justifica el máximo, sabiendo que cuesta más y tarda más.' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Qué palanca, en otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Pregúntate primero si el posible error es de número, de lógica o de criterio. Si dudas, recorre el árbol.</p>
        ${decide({ id: 'razon-2', titulo: 'Siete situaciones de cuatro proyectos', opciones: PALANCAS, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica las decisiones de un compañero')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Seis decisiones de un analista que monta su primer informe con IA. ¿Cuáles están bien y qué falla en las demás?</p>
        ${decide({ id: 'razon-3', titulo: 'Seis decisiones sobre fiabilidad', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña las capas de fiabilidad de una nota de Eurostat',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Vas a publicar cada trimestre una nota de una página sobre asequibilidad de la vivienda en la UE, con cifras y rankings sacados de tus tablas de Eurostat. Decide qué pides en el prompt, qué effort usas, qué comprueba el código, si hace falta una segunda pasada y qué revisas tú. Escríbelo en capas.',
        pistas: [
          '¿Qué tipo de afirmaciones son las más peligrosas en una nota así? Piensa en “el más” y “el menos”.',
          '¿Qué parte de la nota es dato y qué parte es interpretación? ¿Quién valida cada una?',
          '¿Redactar sobre datos ya calculados es una tarea de esfuerzo alto?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'El verificador recalcula los rankings: un texto puede copiar bien cada cifra y aun así ordenar mal.',
          'Separar “Datos” e “Interpretación” en el prompt hace que tu revisión sea corta: solo lees el segundo bloque.',
          'El effort se queda en medium y se mide; subirlo no arreglaría ninguno de los errores típicos de esta nota.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: un caso que sí merece razonar, la regla de citas y el verificador en el pipeline.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: cuando sí hay que pensar')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Conclusiones con cifra citada y un verificador automático',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code. Sobre el prompt del resumen de la lección 1.',
        pasos: [
          { t: 'Añade la regla de citas al prompt', detalle: 'Pega el bloque de abajo al final de prompts/resumen_direccion.md.', espera: 'El prompt exige una cifra entre corchetes en cada conclusión.' },
          { t: 'Genera la versión 2 del resumen', copiar: 'Sigue las instrucciones de prompts/resumen_direccion.md usando como datos salidas/temas_por_departamento.csv. Guarda el resultado en salidas/resumen_v2.md.', espera: 'Conclusiones que terminan con [departamento · tema · porcentaje].' },
          { t: 'Escribe el verificador', copiar: 'Escribe src/verificar_cifras.py que lea un resumen, extraiga cada cita entre corchetes con el formato [departamento · tema · porcentaje] y compruebe con pandas que ese porcentaje coincide con salidas/temas_por_departamento.csv. Que muestre cada cita con OK o NO COINCIDE y termine con error si alguna falla.', espera: 'Un script que revisa todas las cifras del resumen en un segundo.' },
          { t: 'Ponlo a prueba con un error a propósito', detalle: 'Abre salidas/resumen_v2.md y cambia a mano una cifra (por ejemplo, 34 % por 41 %). Después:', copiar: 'Ejecuta src/verificar_cifras.py sobre salidas/resumen_v2.md.', espera: 'El verificador marca la cifra cambiada como NO COINCIDE. Vuelve a dejarla bien y comprueba que todo sale OK.' },
          { t: 'Añádelo al pipeline', copiar: 'Añade a src/cierre.py una etapa final que ejecute la verificación de cifras sobre el resumen y detenga el cierre si alguna cifra no coincide.', espera: 'El Copiloto ya no puede entregar un resumen con una cifra que no está en los datos.' },
        ],
      })}

      ${plantilla('Plantilla: regla de citas para prompts de informe', ADENDA)}

      ${hazloAhora({
        minutos: 10,
        texto: 'La próxima vez que pidas un análisis en Claude.ai sobre un archivo del trabajo, añade: “cita entre corchetes la cifra o fila del archivo en la que se apoya cada afirmación”. Después comprueba tú tres citas al azar contra el archivo.',
        entregable: 'el hábito de verificar por muestreo: lo que distingue a un analista que usa IA de uno que se fía de ella.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('razonamiento-verificar', 'Razonar, citar y verificar', 'Las palancas de fiabilidad comparadas, las preguntas para elegir y los síntomas de una mala elección.')}

      ${versionCliente('“Cada cifra del informe se comprueba automáticamente contra los datos antes de entregarse” es una garantía que puedes ofrecer por escrito. En informes de RR. HH. que llegan a dirección o a representación sindical, esa garantía vale tanto como el análisis.')}

      ${piezaInsignia('El Copiloto ya no puede entregar cifras inventadas: cada conclusión cita su dato y una etapa de verificación detiene el cierre si alguna no coincide.')}

      ${repaso([
        { p: '¿Cómo se controla hoy cuánto razona el modelo?', r: 'Con el parámetro effort en la configuración (y el pensamiento adaptativo), no con frases como “piensa paso a paso”.' },
        { p: '¿Por qué pedir que cada conclusión cite su cifra?', r: 'Porque ancla la afirmación a un dato concreto y la hace comprobable por código.' },
        { p: '¿Quién verifica las cifras del informe: otro modelo o un script?', r: 'Un script: es exacto, rápido y da siempre el mismo resultado.' },
        { p: 'Subes effort a max y la cifra sigue mal. ¿Qué ha pasado?', r: 'Usaste la palanca de la lógica para un error de número. Las cifras se arreglan con citas y verificación en código.' },
        { p: '¿Para qué sí sirve una segunda pasada del modelo?', r: 'Para revisar la calidad del texto con criterios escritos (¿cita?, ¿dice dónde?, ¿propone acción?), no para comprobar números.' },
        { p: '¿Qué debe revisar la persona y qué no?', r: 'Las interpretaciones y lo que tiene consecuencias. Lo mecánico lo comprueba el código y solo le llega lo dudoso.' },
      ])}

      ${fuente('referencia oficial de la API de Claude (pensamiento adaptativo, effort y su valor por defecto en Opus 5.5), guía oficial de optimización de costes y guía “Prompting best practices” (anclar respuestas en citas), consultadas en noviembre de 2026.')}
    `,
  };
})();
