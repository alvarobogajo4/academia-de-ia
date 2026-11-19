// Pilar 02, lección "Elegir modelo según la tarea" (formato v3: entender, decidir, practicar, aplicar)
// Precios y modelos: js/datos/modelos.js (referencia oficial de la API). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // Trabajo de referencia: 3.000 comentarios, lotes de 50, ~55 tokens por comentario, 60 de respuesta
  const TRABAJO = { entrada: 3000 * 55 + 60 * 600, salida: 3000 * 60 };
  const coste = (m) => TRABAJO.entrada / 1e6 * m.entrada + TRABAJO.salida / 1e6 * m.salida;
  const nombre = (id) => MODELOS.find(m => m.id === id).nombre;

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Se paga por tokens, en dos precios', d: 'Cada modelo tiene un precio por millón de tokens de entrada (lo que lee) y otro de salida (lo que escribe), y el de salida es varias veces mayor. Por eso pedir respuestas cortas y estructuradas ahorra más que recortar el prompt.' },
    { t: 'Más capaz no es mejor para todo', d: 'Un modelo más capaz razona mejor en problemas difíciles, pero en una tarea acotada (elegir uno de siete temas) suele acertar igual que uno pequeño. Pagas la diferencia sin recibir nada a cambio.' },
    { t: 'El esfuerzo es una segunda palanca', d: `El parámetro ${codigo('effort')} (low · medium · high · xhigh · max) regula cuánto piensa un mismo modelo antes de responder. En Opus 5.5 el valor por defecto es medium. Primero eliges el modelo; después ajustas el esfuerzo.` },
    { t: 'El coste real es por tarea terminada', d: 'Un modelo barato que se equivoca obliga a repetir, revisar a mano o corregir después. La guía oficial de costes recomienda medir el coste por tarea bien hecha, no por petición.' },
    { t: 'La calidad se mide, no se intuye', d: 'La única forma de saber si un modelo barato basta es compararlo con tu conjunto de referencia (pilar 03): unos casos etiquetados por ti con la respuesta correcta.' },
    { t: 'Otras palancas que se suman', d: 'La caché abarata la parte del prompt que se repite en cada petición y la Batch API aplica un 50 % de descuento a los trabajos que pueden esperar. Se combinan con elegir bien el modelo, no lo sustituyen.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Los cuatro modelos, frente a frente',
    cols: ['Precio y perfil', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Haiku 5.5', celdas: ['El más barato: $0,10 / $0,50 por millón (entrada · salida).', 'Mucho volumen y tarea acotada y comprobable: clasificar, extraer, etiquetar.', 'La salida la lee dirección, hay matices o razonamiento de varios pasos, o no has medido su acierto con tu referencia.'] },
      { nombre: 'Sonnet 5.5', celdas: ['$2 / $10. El equilibrio entre coste y capacidad.', 'El día a día: análisis, código, resúmenes con criterio, conversación con tu equipo.', 'Son miles de casos simples (Haiku basta) o un problema muy difícil donde ya se ha atascado.'] },
      { nombre: 'Opus 5.5', celdas: ['$4 / $20. Trabajo exigente.', 'Pocas piezas de alto impacto: el informe para el comité, agentes largos, razonamiento complejo.', 'Es volumen repetitivo: pagarías mucho más por el mismo resultado.'] },
      { nombre: 'Fable 5.2', celdas: ['$8 / $40. El más capaz.', 'Problemas muy difíciles o tareas largas donde un error sale muy caro: una auditoría, una metodología.', 'Lo usas “por si acaso”. Si Opus resuelve bien la tarea, Fable solo cuesta el doble.'] },
    ],
    nota: `<span class="text-white">Precios oficiales de la API a ${MODELOS_FECHA}.</span> La pregunta no es “¿cuál es el mejor modelo?”, sino “¿cuál es el más barato que mantiene la calidad que esta tarea necesita?”.`,
  };

  const ARBOL = {
    id: 'modelos-arbol',
    titulo: '¿Qué modelo para esta tarea?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿La tarea tiene varias etapas muy distintas (por ejemplo, clasificar miles de casos y luego redactar un informe)?', ayuda: 'Cada etapa puede llevar su propio modelo.', si: 'mezcla', no: 'q2' },
      q2: { p: '¿Se repite muchas veces con una respuesta acotada y fácil de comprobar?', ayuda: 'Clasificar comentarios, extraer campos, etiquetar puestos.', si: 'q3', no: 'q4' },
      q3: { p: '¿Has comprobado con tu conjunto de referencia que el modelo barato acierta como el capaz?', si: 'haiku', no: 'medir' },
      q4: { p: '¿Un error tendría consecuencias serias (auditoría, inspección, decisión de dirección) y el problema es muy difícil?', si: 'fable', no: 'q5' },
      q5: { p: '¿Es una pieza de alto impacto o con mucho razonamiento: lo que lee dirección, un agente largo?', si: 'opus', no: 'sonnet' },
    },
    resultados: {
      mezcla: { t: 'Un modelo por etapa', porque: 'El volumen va al modelo barato que mantiene la calidad y la pieza final, al capaz. Es la mezcla que da margen en un servicio.', ojo: 'Decide cada etapa por separado con este mismo árbol y documenta la decisión en docs/presupuesto.md.' },
      haiku: { t: 'Haiku 5.5', porque: 'Volumen, tarea acotada y acierto medido: pagas una fracción por el mismo resultado.', ojo: 'Vigila los casos de baja confianza y repite la medición si cambias el prompt o los datos.' },
      medir: { t: 'Mide antes de decidir', porque: 'Sin conjunto de referencia, elegir Haiku es una apuesta. Haz la tarea con Sonnet sobre una muestra, compara con Haiku y decide con el porcentaje de acierto.', ojo: 'Mientras tanto, Sonnet es el punto de partida seguro.' },
      fable: { t: 'Fable 5.2', porque: 'Pocas veces, mucha dificultad y un error muy caro: aquí el coste del modelo es pequeño frente al del error.', ojo: 'Compruébalo con Opus primero; si resuelve bien, quédate en Opus.' },
      opus: { t: 'Opus 5.5', porque: 'Alto impacto o razonamiento complejo: el matiz y la fiabilidad compensan el precio.', ojo: 'Ajusta el esfuerzo antes de subir de modelo: en muchas tareas medium basta.' },
      sonnet: { t: 'Sonnet 5.5', porque: 'Es el equilibrio para el trabajo diario: análisis, código y conversación.', ojo: 'Si se atasca en un problema concreto, sube a Opus solo para esa tarea, no para todo el proyecto.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'La factura de la API se ha disparado y nadie sabe por qué.', causa: 'Todo el pipeline usa el modelo más potente, incluido el volumen.', arreglo: 'Mide el coste por etapa y pasa las tareas de volumen a un modelo barato tras compararlo con tu referencia.' },
    { sintoma: 'Hemos bajado a Haiku y ahora hay que revisar a mano la mitad de los resultados.', causa: 'El modelo barato no mantiene la calidad en esta tarea, o no se midió antes de cambiar.', arreglo: 'Calcula el coste por tarea terminada (incluida tu revisión). Si sale más caro, vuelve a Sonnet o mejora el prompt con ejemplos.' },
    { sintoma: 'El resumen para el comité suena genérico.', causa: 'La pieza de más impacto se generó con el modelo barato del volumen.', arreglo: 'Usa un modelo por etapa: el barato clasifica, el capaz redacta.' },
    { sintoma: 'Dos meses seguidos los resultados cambian sin haber tocado nada.', causa: 'Se cambió de modelo (o de versión) sin volver a medir.', arreglo: 'Anota modelo y versión en docs/presupuesto.md y repite la medición contra la referencia en cada cambio.' },
    { sintoma: 'Respuestas lentas y caras en preguntas sencillas del equipo.', causa: 'Modelo o esfuerzo excesivos para consultas cortas.', arreglo: 'Baja de modelo o de esfuerzo para las consultas; reserva lo potente para el análisis.' },
    { sintoma: '“Usamos Fable porque es el mejor.”', causa: 'Elección por prestigio, no por la tarea.', arreglo: 'Pasa cada tarea por el árbol de decisión: el mejor modelo es el más barato que cumple la calidad que necesitas.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = () => Object.fromEntries(MODELOS.map(m => [m.id, m.nombre]));

  const CASOS_1 = [
    { s: 'Clasificar 3.000 comentarios en ocho temas fijos.', ok: 'haiku', por: 'Mucho volumen, tarea acotada y fácil de verificar en una muestra: es el caso de uso de Haiku.' },
    { s: 'Redactar el resumen ejecutivo de la encuesta para el comité de dirección.', ok: 'opus', por: 'Una sola pieza, de alto impacto, donde el matiz importa: merece el modelo exigente.' },
    { s: 'Escribir y depurar el script de limpieza de la exportación de People Connect.', ok: 'sonnet', por: 'Código del día a día: Sonnet es rápido y capaz. Si se atasca, sube a Opus.' },
    { s: 'Extraer fecha y motivo de 500 cartas de baja ya digitalizadas.', ok: 'haiku', por: 'Extracción repetitiva con un formato claro: volumen y tarea simple.' },
    { s: 'Responder dudas del equipo sobre las definiciones de KPI en el Project.', ok: 'sonnet', por: 'Conversación con criterio pero sin gran dificultad: el equilibrio de Sonnet.' },
    { s: 'Revisar a fondo el modelo de brecha salarial antes de presentarlo a una auditoría.', ok: 'fable', por: 'Pocas veces, mucha dificultad y un error muy caro: aquí se justifica el modelo más capaz.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Etiquetar 20.000 titulares de prensa como positivos, negativos o neutros para el SPY.', ok: 'haiku', por: 'Volumen enorme y respuesta cerrada. Mide antes su acierto con 100 titulares etiquetados por ti.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Revisar si tu backtest tiene fuga de información del futuro antes de la defensa.', ok: 'fable', por: 'Problema sutil, difícil y con un error que invalida el trabajo: se justifica el más capaz.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Escribir el script que descarga y limpia las tablas de Eurostat.', ok: 'sonnet', por: 'Código del día a día.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> La nota de conclusiones que acompañará al panel de Power BI.', ok: 'opus', por: 'Pieza única de alto impacto, con matices sobre qué comparaciones son válidas.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Asignar 400 denominaciones de puesto a grupos profesionales.', ok: 'haiku', por: 'Volumen y lista cerrada; los casos dudosos van a revisión humana.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Resumir cada mañana las incidencias de la noche para el jefe de turno.', ok: 'sonnet', por: 'Tarea diaria con algo de criterio y poco volumen: Sonnet basta y responde rápido.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Diseñar el agente que coordina tres áreas y decide a quién avisar en cada incidencia.', ok: 'opus', por: 'Agente largo con varias decisiones encadenadas: necesita razonamiento fiable.' },
  ];

  const OPCIONES_3 = { bien: 'Decisión correcta', subir: 'Debería subir de modelo', bajar: 'Debería bajar de modelo', medir: 'Falta medir antes de decidir' };
  const CASOS_3 = [
    { s: '“Clasificamos los 3.000 comentarios con Opus, por si acaso.”', ok: 'bajar', por: 'Tarea acotada de volumen: prueba Haiku contra tu referencia. Si acierta igual, pagas mucho menos.' },
    { s: '“Pasamos la clasificación a Haiku porque es más barato.” (sin ninguna prueba)', ok: 'medir', por: 'Puede ser la decisión correcta, pero sin medir es una apuesta. Compara con tu conjunto de referencia.' },
    { s: '“Haiku clasifica y Opus redacta el informe del comité.”', ok: 'bien', por: 'Un modelo por etapa: volumen barato y pieza final con el capaz.' },
    { s: '“El resumen para el comité lo genera Haiku, que ya teníamos configurado para clasificar.”', ok: 'subir', por: 'La pieza de más impacto no debería heredar el modelo del volumen por comodidad.' },
    { s: '“Revisamos la metodología de brecha salarial para la auditoría con Haiku para ahorrar.”', ok: 'subir', por: 'Error muy caro y problema difícil: aquí ahorrar en el modelo es el gasto más caro.' },
    { s: '“Respondemos las dudas del equipo con Fable.”', ok: 'bajar', por: 'Consultas sencillas: Sonnet basta, y responde más rápido y barato.' },
  ];

  const RETO_SOLUCION = `# Modelo por etapa · análisis de la encuesta de clima

| Etapa | Volumen | Modelo | Por qué |
|---|---|---|---|
| Cribar comentarios vacíos o repetidos | 3.000 | Ninguno (Python) | Es una regla: no necesita IA. |
| Clasificar en temas | ~2.400 | Haiku 5.5 | Volumen y lista cerrada. Acierto medido: [X] % frente a mi referencia de 30. |
| Revisar los de confianza baja | ~150 | Sonnet 5.5 | Casos ambiguos: más criterio, poco volumen. |
| Redactar conclusiones para el comité | 1 | Opus 5.5 | Pieza única de alto impacto. |

## Cómo lo comprobé
- Referencia: 30 comentarios etiquetados a mano (datos ficticios).
- Comparé Haiku con Sonnet sobre la referencia; bajé a Haiku porque el acierto fue similar.
- Repito la medición si cambio el prompt, el modelo o la versión.

## Coste
- Estimación de la clasificación con cada modelo: ver la gráfica de esta lección.
- Se puede abaratar más con caché del prompt y con la Batch API (50 % de descuento) si no corre prisa.`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que diseñe y pruebe el modelo por etapa',
    encargo: 'Quiero saber qué modelo usar en cada paso del análisis de la encuesta, con datos y no por intuición.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Cuánto costará el Copiloto al mes y si la calidad aguanta al abaratar. La leerá quien apruebe el presupuesto.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Mi volumen real, qué etapas hay y qué significa “bien clasificado” aquí. Lo doy yo.',
      '<span class="text-white">¿Cómo se verifica?</span> Con mi conjunto de referencia: el modelo barato se acepta solo si acierta como el capaz.',
      '<span class="text-white">¿Qué riesgo hay?</span> Decidir por precio sin medir, o usar datos reales en la prueba. Datos ficticios y medición obligatoria.',
    ],
    partes: [
      { etiqueta: 'Contexto y volumen', texto: 'Estoy diseñando el análisis mensual de comentarios de la encuesta de clima: unos 3.000 comentarios al mes. Las etapas son: cribar, clasificar en siete temas, revisar los dudosos y redactar las conclusiones para el comité.', por: 'El volumen y las etapas son lo que decide el modelo. Sin ellos, Claude solo puede darte una respuesta genérica (“depende”).' },
      { etiqueta: 'La tarea: propuesta por etapa', texto: 'Propón un modelo para cada etapa (o ninguno, si la etapa se resuelve con Python) y estima el coste mensual con los precios de js/datos/modelos.js.', por: 'Obligar a considerar “ninguno” evita usar IA donde basta una regla. Citar el archivo de precios ancla las cifras a una fuente única en lugar de a la memoria del modelo.' },
      { etiqueta: 'El criterio: medir antes de bajar', texto: 'Para la etapa de clasificar, no aceptes un modelo barato sin compararlo: ejecuta Sonnet y Haiku sobre datos/ficticios/referencia.csv, calcula el porcentaje de acierto de cada uno frente a tema_correcto y enséñame los fallos de cada uno.', por: 'Convierte la elección en un experimento. Ver los fallos, no solo el porcentaje, te dice si los errores son graves o tolerables.' },
      { etiqueta: 'Formato y entregable', texto: 'Devuelve una tabla (etapa | modelo | coste estimado | por qué) y guárdala en docs/presupuesto.md, en la sección “Modelo por etapa”, con la fecha y los porcentajes de acierto.', por: 'La decisión queda escrita y fechada: cuando cambien los precios o el prompt, sabrás qué volver a medir.' },
    ],
    descartado: '“¿Qué modelo de Claude es mejor para analizar encuestas?” Obtendrías una opinión general sin tu volumen, sin tus etapas y sin medición. Tampoco pido “usa siempre el más barato”: sin referencia no sabría si la calidad aguanta.',
    cierre: 'Usa el mismo prompt en cualquier proyecto con volumen: cambia las etapas y el archivo de referencia. Siempre con datos ficticios en la prueba.',
  };

  const AMBITOS = {
    intro: 'El método es el mismo en cualquier ámbito: separar etapas, poner el volumen en el modelo barato que mantiene la calidad y reservar el capaz para lo que tiene impacto.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Sentimiento de titulares para tu TFM de trading sobre el SPY.', cambia: 'El volumen (miles de titulares) va a Haiku tras medirlo con una muestra etiquetada; la revisión de la metodología del backtest, a un modelo capaz.', riesgo: 'Un etiquetado algo peor puede cambiar las señales del modelo. Mide cuánto cambia el resultado del backtest, no solo el acierto del etiquetado.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Panel de asequibilidad con datos de Eurostat.', cambia: 'Casi todo es código y cálculo: Sonnet para los scripts, Python para los cálculos y un modelo capaz solo para la nota de conclusiones.', riesgo: 'Pedir a un modelo que “calcule” ratios en lugar de hacerlo en código: el coste sube y la exactitud baja.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo y auditoría salarial.', cambia: 'Asignar puestos a grupos profesionales puede ir a un modelo barato con revisión humana; la revisión de la metodología, al más capaz.', riesgo: 'Ahorrar en la pieza que se presenta ante una auditoría. Ahí el error cuesta mucho más que el modelo.' },
    ],
  };

  window.LECCIONES['economia/modelos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "elegir-modelo" (una sola fuente)
    html: () => {
      const max = Math.max(...MODELOS.map(coste));
      return `
      ${encargo({
        cita: 'Pongo siempre el modelo más potente, por si acaso. ¿Hago mal?',
        quien: 'Tú, preparando el análisis de la encuesta.',
        texto: 'Para escribir el informe del comité, quizá no. Para clasificar 3.000 comentarios en ocho temas, estás pagando a un catedrático para que ordene fichas. Elegir modelo por tarea es la palanca de coste más grande que tienes, y no exige renunciar a calidad: exige medirla.',
      })}

      ${etapa(1, 'Entender', 'Qué modelos hay, cuánto cuesta el mismo trabajo con cada uno y qué determina el coste de verdad.')}

      <section class="space-y-4">
        ${apartado('Cuatro modelos, cuatro usos')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[40rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Modelo</th><th class="p-3 font-medium">$ / millón (entrada · salida)</th><th class="p-3 font-medium">Para</th></tr></thead>
            <tbody class="text-tinta/90">${MODELOS.map(m => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-medium text-white">${m.nombre}</td><td class="p-3 tabular-nums">$${String(m.entrada).replace('.', ',')} · $${String(m.salida).replace('.', ',')}</td><td class="p-3">${m.para}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="text-xs text-tenue">Precios oficiales de la API a ${MODELOS_FECHA}. Todos con 1 millón de tokens de contexto. Haiku: precio para peticiones de hasta 100K tokens.</p>

        <div class="rounded-lg border border-borde bg-panel p-5">
          <p class="font-medium text-white">El mismo trabajo con cada modelo</p>
          <p class="text-sm text-tenue">Clasificar los 3.000 comentarios en lotes de 50 (estimación).</p>
          <ul class="mt-4 space-y-3">
            ${MODELOS.map(m => `<li class="grid grid-cols-[6.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-sm">
              <span class="text-white">${m.nombre}</span>
              <span class="h-2.5 bg-borde"><span class="block h-2.5 bg-senal" style="width:${Math.max(1, coste(m) / max * 100)}%"></span></span>
              <span class="text-right tabular-nums text-white">$${coste(m).toFixed(2).replace('.', ',')}</span></li>`).join('')}
          </ul>
        </div>
      </section>

      ${esquema({
        titulo: 'un modelo por etapa en el análisis de la encuesta',
        nodos: [
          { quien: 'Datos', t: 'Exportación', d: '3.000 comentarios, ficticios para practicar.' },
          { quien: 'Código', t: 'Cribar', d: 'Python quita vacíos y repetidos: sin IA.' },
          { quien: 'Claude', t: `Clasificar · ${nombre('haiku')}`, d: 'Volumen y lista cerrada, acierto medido.' },
          { quien: 'Claude', t: `Revisar dudosos · ${nombre('sonnet')}`, d: 'Pocos casos, más criterio.' },
          { quien: 'Claude', t: `Redactar · ${nombre('opus')}`, d: 'Una pieza de alto impacto.' },
          { quien: 'Tú', t: 'Revisar y entregar', d: 'Compruebas cifras antes del comité.' },
        ],
        nota: 'Cada etapa tiene su modelo, o ninguno. El coste total lo marca la etapa de más volumen; la calidad percibida, la última. Por eso se optimizan por separado.',
      })}

      ${aFondo('Qué determina el coste y la calidad', A_FONDO)}

      ${etapa(2, 'Decidir', 'La pregunta no es cuál es el mejor modelo, sino cuál es el más barato que mantiene la calidad que esta tarea necesita. Y eso se mide.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${caja('Cómo elige un arquitecto', `
        <p><span class="text-white">1. Fija la calidad con el modelo capaz.</span> Haz la tarea con un modelo potente sobre una muestra y revisa el resultado: esa es tu referencia.</p>
        <p><span class="text-white">2. Prueba uno más barato con la misma muestra.</span> Si mantiene la calidad, baja. Si no, quédate.</p>
        <p><span class="text-white">3. Mide el coste por tarea terminada, no por petición.</span> Un modelo barato que se equivoca y obliga a repetir no es barato. (Es la recomendación oficial de Anthropic.)</p>
        <p><span class="text-white">4. Ajusta el esfuerzo antes de cambiar de modelo.</span> En la API, ${codigo('effort')} regula cuánto piensa un mismo modelo; en Opus 5.5 su valor por defecto es “medium”.</p>
      `)}

      ${sintomas('Síntomas de un modelo mal elegido', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto. Los casos salen de tu trabajo y de otros ámbitos: el criterio es el mismo.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Las tareas del Copiloto')}
        ${decide({ id: 'modelos-1', titulo: 'Seis tareas del Copiloto', opciones: OPCIONES(), casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Si dudas, recorre el árbol de decisión de arriba.</p>
        ${decide({ id: 'modelos-2', titulo: 'Siete tareas de cuatro proyectos distintos', opciones: OPCIONES(), casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica decisiones ajenas')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un equipo te cuenta cómo ha elegido los modelos. ¿Está bien?</p>
        ${decide({ id: 'modelos-3', titulo: 'Seis decisiones de un equipo', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña el modelo por etapa del análisis de la encuesta',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Para el análisis mensual de 3.000 comentarios, escribe una tabla con cada etapa (cribar, clasificar, revisar dudosos, redactar), el modelo que usarías (o ninguno), el porqué y cómo comprobarías que la calidad aguanta. Después compárala con la solución.',
        pistas: [
          '¿Qué etapa no necesita IA en absoluto?',
          '¿Qué etapa concentra casi todo el volumen y, por tanto, casi todo el coste?',
          '¿Con qué compararías el modelo barato antes de aceptarlo?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'La etapa más barata es la que no usa IA: cribar con Python reduce el volumen antes de pagar tokens.',
          'Bajar a Haiku está justificado por una medición, no por el precio.',
          'La revisión de los dudosos con un modelo intermedio es el punto medio entre todo barato y todo caro.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora con tus datos: un experimento para decidir con pruebas y el prompt para que Claude te ayude a diseñarlo.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: diseñar y medir el modelo por etapa')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Experimento: Haiku contra Sonnet en tu clasificación',
        tiempo: '25 min',
        donde: 'En people-analytics, con Claude Code. Usa el comando /model para cambiar de modelo (si tu plan ofrece varios).',
        pasos: [
          { t: 'Elige Sonnet para la sesión', copiar: '/model', espera: 'Un selector de modelos. Elige Sonnet.' },
          { t: 'Clasifica una muestra de 40 comentarios', copiar: 'Clasifica los primeros 40 comentarios no vacíos de datos/ficticios/comentarios_clima.csv en uno de estos temas: salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera, otro. Lee solo esas 40 filas. Guarda el resultado en salidas/clasif_sonnet.csv con las columnas id_respuesta y tema.', espera: 'El archivo con 40 filas clasificadas.' },
          { t: 'Cambia a Haiku y repite exactamente lo mismo', detalle: 'Escribe /model, elige Haiku y pega el mismo prompt cambiando solo el nombre del archivo de salida a salidas/clasif_haiku.csv.', espera: 'Un segundo archivo con las mismas 40 filas.' },
          { t: 'Compara los dos resultados', copiar: 'Compara salidas/clasif_sonnet.csv y salidas/clasif_haiku.csv con Python: porcentaje de coincidencia y la lista de comentarios donde difieren, con el texto de cada uno.', espera: 'Un porcentaje y una lista corta de diferencias.' },
          { t: 'Juzga tú los desacuerdos y decide', detalle: 'Lee los comentarios donde difieren: ¿quién acertó? Si Haiku acierta casi siempre, es tu modelo para esta etapa. Anótalo:', copiar: 'Añade a docs/presupuesto.md una sección “Modelo por etapa” con esta decisión: clasificación de comentarios con [modelo], porque en una muestra de 40 coincidió en un [X] % con Sonnet y los desacuerdos fueron [describe].', espera: 'Una decisión de modelo apoyada en una prueba, no en una intuición.' },
        ],
      })}

      ${plantilla('Plantilla: sección “Modelo por etapa” de docs/presupuesto.md', `## Modelo por etapa (fecha: AAAA-MM-DD)

| Etapa | Volumen/mes | Modelo | Coste estimado | Por qué | Cómo lo medí |
|---|---|---|---|---|---|
| … | … | … | … | … | … |

- Conjunto de referencia: [archivo y número de casos].
- Repetir la medición si cambia el prompt, el modelo o su versión.`, 'Una tabla así convierte la elección de modelo en una decisión documentada que otra persona puede revisar.')}

      ${hazloAhora({
        minutos: 15,
        texto: 'En Claude.ai, haz la misma petición real de tu trabajo con dos modelos distintos (por ejemplo, redactar el correo con los resultados de una encuesta para los mandos intermedios). Compara: ¿la diferencia de calidad justifica la diferencia de coste o de límite de uso?',
        entregable: 'tu propia tabla “tarea → modelo”, basada en pruebas con tu trabajo real.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('elegir-modelo', 'Elegir modelo según la tarea', 'La comparativa de los cuatro modelos, las preguntas para decidir y los síntomas de una mala elección.')}

      ${versionCliente('Un servicio bien diseñado usa varios modelos: el barato para el volumen y el potente para lo que lee dirección. Esa mezcla es tu margen: el cliente paga por el resultado, no por los tokens.')}

      ${piezaInsignia('El presupuesto del Copiloto ya tiene modelo por etapa, decidido con un experimento: volumen con el modelo barato que mantiene la calidad, redacción final con el potente.')}

      ${repaso([
        { p: '¿Cuál es el método para bajar de modelo sin perder calidad?', r: 'Fijar la calidad con el modelo capaz sobre una muestra, probar el barato con la misma muestra y bajar solo si mantiene la calidad.' },
        { p: '¿Por qué se mide el coste por tarea terminada y no por petición?', r: 'Porque un modelo barato que falla y obliga a repetir puede acabar costando más.' },
        { p: '¿Qué tarea de tu cierre es la candidata natural para Haiku?', r: 'La de mucho volumen, acotada y fácil de comprobar: clasificar comentarios o extraer campos.' },
        { p: '¿Qué ajustas antes de subir de modelo?', r: 'El esfuerzo (effort): a veces el mismo modelo pensando más basta.' },
        { p: 'Haiku clasifica bien pero el resumen del comité suena genérico. ¿Qué cambias?', r: 'Usar un modelo por etapa: el barato para clasificar y uno capaz para redactar la pieza final.' },
        { p: 'Cambias de versión de modelo. ¿Qué haces antes de darlo por bueno?', r: 'Repetir la medición contra tu conjunto de referencia y anotar la versión y el resultado.' },
      ])}

      ${fuente(`modelos y precios: referencia oficial de la API de Claude (${MODELOS_FECHA}); criterio de coste por tarea terminada y effort: guía oficial de optimización de costes. Ver docs/fuentes.md.`)}
    `;
    },
  };
})();
