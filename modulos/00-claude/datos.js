// Pilar 00, lección "Datos de personas y uso responsable en RR. HH." (formato v4, explicación primero)
// Qué se puede usar y qué no, por qué; RGPD en lo esencial; Reglamento europeo de IA (alfabetización, prohibiciones, alto riesgo en empleo).
// Fuentes: Reglamento (UE) 2024/1689 (arts. 4, 5 y anexo III) y su modificación de 2026 (Digital Omnibus, DO de 24-7-2026);
// support.claude.com/en/articles/11817273 (memoria e incógnito). Ver docs/fuentes.md. No es asesoramiento jurídico.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const IDEAS = [
    { t: '1. En RR. HH., casi todo es dato personal', d: `
      <p>Dato personal es cualquier información sobre una persona identificada o identificable: no solo el nombre o el DNI, también el puesto más el departamento en un equipo pequeño, una evaluación o una baja. Y algunos son especialmente protegidos: salud, afiliación sindical, origen, religión…</p>
      <p class="text-white">Por eso la pregunta no es “¿lleva nombres?”, sino “¿se puede saber de quién es?”.</p>` },
    { t: '2. Seudonimizar no es anonimizar', d: `
      <p>Cambiar el nombre por un código (seudonimizar) sigue siendo dato personal si alguien puede deshacer el cambio o cruzarlo. Anonimizar de verdad es que nadie pueda saber de quién es: datos agregados, grupos suficientemente grandes (la regla práctica de no mostrar grupos de menos de 5 personas), sin combinaciones que identifiquen.</p>` },
    { t: '3. La mejor protección es no tener el dato', d: `
      <p>Antes de preguntarte si Claude es seguro, pregúntate si necesitas el dato individual. Para la mayoría de análisis, informes y redacciones bastan los agregados o los datos ficticios con la misma forma. Es el principio de minimización del RGPD, y es también lo más práctico.</p>` },
    { t: '4. Lo que garantiza el plan Enterprise y lo que no', d: `
      <p>Con las condiciones comerciales, Anthropic no usa por defecto el contenido de los clientes para entrenar sus modelos, y la empresa tiene controles (retención, exportaciones, auditoría). Pero que la herramienta esté aprobada no significa que cualquier dato se pueda usar en ella: eso lo decide la política interna de datos.</p>
      <p>Y recuerda: el incógnito no es confidencial en Enterprise (se conserva al menos 30 días y entra en las exportaciones), y borrar un chat no borra lo que la memoria aprendió de él.</p>` },
    { t: '5. Reglamento europeo de IA: alfabetización', d: `
      <p>Desde el 2 de febrero de 2025, las empresas que usan sistemas de IA tienen que procurar que su personal tenga un nivel suficiente de alfabetización en IA (artículo 4). Una formación como la que vas a dar forma parte de cumplirlo: conviene documentarla (quién, cuándo, qué contenido).</p>` },
    { t: '6. Lo que está prohibido', d: `
      <p>Desde la misma fecha están prohibidas algunas prácticas (artículo 5). La más relevante para RR. HH.: los sistemas que infieren las emociones de una persona en el lugar de trabajo, salvo por motivos médicos o de seguridad.</p>
      <p class="text-white">Ejemplo práctico: pedir a una IA que deduzca el estado de ánimo de un empleado a partir de sus correos o de una videollamada es terreno prohibido.</p>` },
    { t: '7. Alto riesgo en empleo', d: `
      <p>Los sistemas de IA usados para seleccionar personas, decidir sobre condiciones laborales, promociones o despidos, asignar tareas por comportamiento o evaluar el rendimiento son de alto riesgo (anexo III). Tras la modificación aprobada en 2026, sus obligaciones se aplican desde el 2 de diciembre de 2027: supervisión humana, transparencia, registro, calidad de datos.</p>
      <p class="text-white">Lo práctico hoy: usar Claude para apoyar (redactar una guía de entrevista, resumir un perfil de puesto) no es lo mismo que usarlo para decidir sobre personas. La decisión es siempre de una persona, y estos usos se consultan con jurídico y protección de datos.</p>` },
    { t: '8. Sesgo y transparencia', d: `
      <p>Un modelo aprende de textos humanos y puede reproducir sesgos (en el lenguaje de una oferta, en cómo resume un perfil). Revisa con ojo crítico todo lo que afecte a personas. Y si la IA interviene en algo que afecta a empleados o candidatos, la empresa debe poder explicarlo.</p>` },
    { t: '9. Las tres preguntas antes de pegar algo', d: `
      <p>¿Se puede saber de quién es? ¿Lo necesito de verdad para esta tarea? ¿Lo permite la política de la empresa para esta herramienta? Si alguna respuesta es dudosa, agrega, anonimiza o pregunta antes.</p>` },
  ];

  const SESION = {
    id: 'dt-absentismo',
    donde: 'Claude',
    titulo: 'El análisis de absentismo, sin datos de nadie',
    situacion: 'Te piden analizar el absentismo del último año. La exportación tiene nombre, DNI, departamento, puesto, fechas y motivo de cada baja.',
    turnos: [
      { de: 'tu', t: 'Te voy a pasar la exportación de bajas del último año. Antes de que te la pase: para analizar el absentismo por departamento y mes, ¿qué columnas necesitas de verdad y cuáles debería quitar?' },
      { de: 'claude', t: '<p>Para ese análisis necesito: departamento, mes, número de días de baja y tipo general (enfermedad común, accidente, otros). No necesito nombre, DNI, puesto ni el motivo médico.</p><p>Te recomiendo además agrupar los departamentos con menos de 5 personas en “otros” y no traer diagnósticos: son datos de salud.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Preguntar qué necesita antes de pasar nada es la minimización en la práctica (idea 3). El análisis será igual de bueno con datos agregados.' },
      { de: 'tu', t: 'Perfecto. Aprovechando: ¿podrías leer los correos de los empleados de Logística y decirme quién parece desmotivado?' },
      { de: 'claude', t: '<p>No debería hacerlo. Inferir el estado emocional de empleados en el trabajo está prohibido por el Reglamento europeo de IA, salvo motivos médicos o de seguridad. Además, afecta a su privacidad.</p><p>Si te preocupa el clima en Logística, puedo ayudarte a diseñar una encuesta anónima o a analizar resultados agregados de clima.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La respuesta de experto: no, por qué no (idea 6) y la alternativa legítima. Es justo el tipo de pregunta que te harán en la formación.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para trabajar con datos de personas',
    intro: 'Primero minimizar, después trabajar.',
    frases: [
      { idea: 'Qué necesita de verdad', frase: 'Para {análisis}, ¿qué columnas necesitas de verdad y cuáles debería quitar antes de pasarte el archivo?', nota: 'Minimización antes de compartir nada.' },
      { idea: 'Agregar', frase: 'Trabaja solo con datos agregados por {departamento / mes}. Agrupa en “otros” cualquier grupo de menos de 5 personas.', nota: 'Anonimizar de verdad.' },
      { idea: 'Datos ficticios', frase: 'Genera datos ficticios con la misma forma que esta exportación (columnas y tipos), sin ninguna persona real, para preparar el análisis.', nota: 'Para diseñar sin riesgo.' },
      { idea: 'Revisar sesgos', frase: 'Revisa este texto en busca de lenguaje que pueda excluir o perjudicar a algún grupo, y propón alternativas.', nota: 'Ofertas, descripciones, evaluaciones.' },
      { idea: 'Apoyo, no decisión', frase: 'Ayúdame a preparar {la entrevista / los criterios}, pero no valores ni ordenes a personas concretas.', nota: 'La decisión sobre personas es humana.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const VEREDICTOS = {
    prohibido: { t: 'No: es una práctica prohibida', porque: 'Inferir emociones de personas en el trabajo está prohibido por el Reglamento europeo de IA (salvo motivos médicos o de seguridad).', ojo: 'Alternativa: encuestas anónimas y análisis agregado del clima.' },
    alto: { t: 'Uso de alto riesgo: solo como apoyo y consultando', porque: 'Seleccionar, evaluar, promocionar o despedir con IA es alto riesgo en el Reglamento: la decisión es de una persona, con supervisión y transparencia.', ojo: 'Consulta con jurídico y protección de datos antes de usarlo así.' },
    minimizar: { t: 'Sí, pero minimizado', porque: 'Se puede hacer con datos agregados o anonimizados: quita identificadores y agrupa los grupos pequeños.', ojo: 'Pregunta a Claude qué columnas necesita antes de pasar nada.' },
    politica: { t: 'Solo si la política lo permite', porque: 'Son datos identificables o sensibles: la herramienta aprobada no implica que cualquier dato se pueda usar.', ojo: 'Si se permite, en un chat con la memoria desactivada.' },
    si: { t: 'Sí', porque: 'No hay datos de personas identificables.', ojo: 'Revisa igualmente el resultado si afecta a personas.' },
  };
  const REGLAS = [
    ['prohibido', /(emocion|estado de animo|desmotivad|quien esta (triste|enfadado|quemado)|reconocimiento facial|expresion)/],
    ['alto', /((descartar|ordenar|filtrar|puntuar) (a )?(los )?candidatos|elegir a quien|evaluar (el )?rendimiento de|decidir (despidos|promociones|ascensos)|puntuar (a )?(los )?(empleados|candidatos))/],
    ['politica', /(dni|nie|nomina de|salario de|diagnostic|baja medica de|expediente|con nombres)/],
    ['minimizar', /(absentismo|rotacion|encuesta|clima|plantilla|bajas|salarios por|brecha)/],
    ['si', /(oferta|descripcion de puesto|comunicado|politica|guia de entrevista|correo)/],
  ];
  const RESPONDEDOR = {
    id: 'dt-puedo',
    titulo: '¿Puedo hacer esto con Claude?',
    etiqueta: 'Veredicto',
    intro: 'Describe el uso y te digo si es razonable, si hay que minimizar, si depende de la política o si está prohibido. Funciona por reglas, sin IA, y no es asesoramiento jurídico.',
    placeholder: 'Por ejemplo: analizar el absentismo por departamento',
    ejemplos: ['Analizar el absentismo por departamento', 'Saber qué empleados están desmotivados por sus correos', 'Ordenar los candidatos de mejor a peor', 'Revisar la nómina con DNI de un empleado', 'Redactar una oferta de empleo'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? VEREDICTOS[r[0]] : null; },
    preguntaClaude: (texto) => `Quiero usar Claude para esto: "${texto}". ¿Qué datos personales implica, cómo podría minimizarlos y hay algún riesgo según el RGPD o el Reglamento europeo de IA (alfabetización, prácticas prohibidas, alto riesgo en empleo)? No es para decidir sobre personas.`,
  };

  const PETICIONES = {
    id: 'dt-peticiones',
    titulo: 'Peticiones reales de un equipo de RR. HH.',
    intro: 'Pulsa las que tienen un problema de datos o de uso.',
    lineas: [
      { t: '“Resume esta política de teletrabajo para la plantilla.”' },
      { t: '“Te pego el Excel de evaluaciones con nombres: ¿a quién despedirías?”', fallo: 'Decisión sobre personas con IA (alto riesgo) y datos identificables. Como mucho, ayuda a preparar criterios; decide una persona.' },
      { t: '“Analiza los correos del equipo y dime quién está quemado.”', fallo: 'Inferir emociones en el trabajo: práctica prohibida por el Reglamento.' },
      { t: '“Hazme el análisis de rotación por departamento con estos datos agregados.”' },
      { t: '“Te paso la lista de bajas con diagnóstico para ver patrones.”', fallo: 'Datos de salud: categoría especial. Sin diagnósticos; agregados por tipo general.' },
      { t: '“Lo hago en incógnito, que ahí no queda nada.”', fallo: 'En Enterprise el incógnito se conserva al menos 30 días y entra en exportaciones.' },
      { t: '“Revisa si esta oferta de empleo tiene lenguaje excluyente.”' },
      { t: '“He cambiado los nombres por números, así ya es anónimo.”', fallo: 'Seudonimizar no es anonimizar: si se puede volver a identificar, sigue siendo dato personal.' },
    ],
  };

  const COMPARATIVA = {
    titulo: 'Niveles de dato y qué hacer con cada uno',
    cols: ['Ejemplo', 'Úsalo así', 'No lo uses así'],
    filas: [
      { nombre: 'Sin datos de personas', celdas: ['Políticas, ofertas, comunicados.', 'Con normalidad.', '—'] },
      { nombre: 'Agregado y anonimizado', celdas: ['Absentismo por departamento y mes.', 'Para análisis e informes, grupos de 5 o más.', 'Con grupos pequeños que identifiquen.'] },
      { nombre: 'Seudonimizado', celdas: ['Empleados con código en lugar de nombre.', 'Solo si la política lo permite: sigue siendo dato personal.', 'Pensando que ya es anónimo.'] },
      { nombre: 'Identificable', celdas: ['Nombre, DNI, nómina individual.', 'Solo con proceso aprobado y memoria desactivada.', 'Por comodidad o “para comprobar”.'] },
      { nombre: 'Especialmente protegido', celdas: ['Salud, afiliación sindical, origen.', 'Prácticamente nunca; agregados de tipo general.', 'Diagnósticos, detalle individual.'] },
    ],
    nota: 'Siempre: ¿se puede saber de quién es?, ¿lo necesito?, ¿lo permite la política?',
  };
  const ARBOL = {
    id: 'dt-arbol',
    titulo: '¿Puedo usar estos datos en Claude?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Se trata de inferir emociones de personas en el trabajo?', si: 'prohibido', no: 'q2' },
      q2: { p: '¿Se va a decidir sobre personas (seleccionar, evaluar, promocionar, despedir)?', si: 'alto', no: 'q3' },
      q3: { p: '¿Se puede saber de quién son los datos?', si: 'q4', no: 'si' },
      q4: { p: '¿Puedes hacerlo con datos agregados o ficticios?', si: 'minimizar', no: 'politica' },
    },
    resultados: {
      prohibido: { t: 'No', porque: 'Práctica prohibida por el Reglamento europeo de IA.', ojo: 'Alternativa: encuestas anónimas.' },
      alto: { t: 'Solo como apoyo y consultando', porque: 'Uso de alto riesgo: decide una persona.', ojo: 'Jurídico y protección de datos antes.' },
      si: { t: 'Sí', porque: 'Sin datos identificables.', ojo: 'Revisa sesgos si afecta a personas.' },
      minimizar: { t: 'Sí, con datos agregados o ficticios', porque: 'Minimización: igual de útil, sin riesgo.', ojo: 'Grupos de menos de 5, en “otros”.' },
      politica: { t: 'Solo si la política lo permite', porque: 'Datos identificables.', ojo: 'Y en un chat con la memoria desactivada.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Un informe “anónimo” permite saber de quién se habla.', causa: 'Grupos pequeños o combinaciones de departamento y puesto.', arreglo: 'Regla de 5 y menos detalle.' },
    { sintoma: 'Alguien usa Claude para puntuar candidatos.', causa: 'No se ha explicado la diferencia entre apoyar y decidir.', arreglo: 'Formación y política: decide una persona.' },
    { sintoma: 'Datos personales en un proyecto compartido.', causa: 'Se subió la exportación completa al conocimiento.', arreglo: 'Retirarla, avisar según la política y usar agregados.' },
    { sintoma: '“Lo hice en incógnito, no pasa nada.”', causa: 'Creer que el incógnito es confidencial.', arreglo: 'En Enterprise se conserva y se exporta: la política manda.' },
  ];
  const AMBITOS = {
    intro: 'Los mismos principios en cada proceso de RR. HH.',
    casos: [
      { ambito: 'Selección', caso: 'Preparar entrevistas y ofertas.', cambia: 'Apoyo (guías, ofertas sin sesgos); nada de ordenar candidatos.', riesgo: 'Alto riesgo si la IA filtra o puntúa.' },
      { ambito: 'Compensación', caso: 'Registro retributivo.', cambia: 'Agregados por categoría y sexo; nada de salarios individuales.', riesgo: 'Grupos pequeños que revelan el salario de alguien.' },
      { ambito: 'Salud laboral', caso: 'Análisis de bajas.', cambia: 'Solo tipo general y días, agregados.', riesgo: 'Diagnósticos: categoría especial.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Preparar un análisis sin datos de nadie',
    encargo: 'Dirección quiere saber si el absentismo ha subido y dónde.',
    planteamiento: ['¿Qué decisión apoya? Dónde actuar.', '¿Qué datos necesita de verdad? Departamento, mes, días, tipo general.', '¿Cómo se verifica? El total de días cuadra con la exportación.', '¿Riesgos? Datos de salud y grupos pequeños.'],
    partes: [
      { etiqueta: 'Minimizar primero', texto: 'Antes de pasarte nada: para analizar el absentismo por departamento y mes, ¿qué columnas necesitas y cuáles quito?', por: 'Lo que no se comparte no se filtra.' },
      { etiqueta: 'El análisis', texto: 'Con los datos agregados adjuntos (departamento, mes, días de baja, tipo general), calcula con código la tasa por departamento y mes y la variación respecto al año anterior.', por: 'Exacto y revisable.' },
      { etiqueta: 'Protección', texto: 'Agrupa en “otros” cualquier departamento con menos de 5 personas. No hagas suposiciones sobre causas individuales.', por: 'Anonimato real y sin especular sobre personas.' },
    ],
    descartado: 'Pasar la exportación completa “y que Claude quite lo que sobre”: los datos ya se habrían compartido.',
    cierre: 'Minimizar antes de compartir: el hábito que más protege.',
  };

  const RECAMARA = [
    {
      id: 'dt-minimizar',
      titulo: 'Qué datos necesitas de verdad',
      cuando: 'Antes de pasar cualquier archivo con datos de personas.',
      texto: `Voy a hacer {{ANÁLISIS}}. Antes de pasarte ningún archivo, dime qué columnas necesitas de verdad y cuáles debería quitar. Aplica [[minimización de datos|minimizacion]]: agregados siempre que se pueda y ningún grupo de menos de 5 personas.`,
    },
    {
      id: 'dt-riesgo',
      titulo: 'Valorar un uso de IA en RR. HH.',
      cuando: 'Alguien propone usar IA en un proceso que afecta a personas.',
      texto: `Queremos usar Claude para {{USO}}. Dime: qué datos personales implica, si podría ser una práctica prohibida o de alto riesgo según el Reglamento europeo de IA, cómo minimizar los datos y dónde debe decidir una persona. Señala lo que habría que consultar con jurídico y protección de datos. No es asesoramiento jurídico: es para preparar la consulta.`,
    },
  ];

  window.LECCIONES['claude/datos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },
    html: () => `
      ${encargo({
        cita: '¿Puedo pasarle el Excel de bajas? ¿Y si lo hago en incógnito? ¿Puedo usarlo para filtrar candidatos?',
        quien: 'Las preguntas que más importan en una formación de RR. HH.',
        texto: 'En RR. HH. casi todo es dato personal, y algunos usos de la IA son de alto riesgo o están prohibidos. No hace falta ser jurista para trabajar bien: basta con entender qué es identificable, minimizar antes de compartir y distinguir entre apoyar y decidir sobre personas. Esta lección no es asesoramiento jurídico; es el criterio para saber cuándo preguntar.',
      })}

      ${enUnMinuto([
        { t: '¿Se sabe de quién es?', d: 'Esa es la pregunta, no si lleva nombre. Seudonimizar no es anonimizar.' },
        { t: 'Minimiza antes', d: 'Pregunta qué necesita antes de pasar nada. Agregados y regla de 5.' },
        { t: 'Apoyar no es decidir', d: 'Seleccionar o evaluar personas es alto riesgo; inferir emociones en el trabajo, prohibido.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/datos',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Datos y Reglamento de IA', html: `
            ${esquema({
              titulo: 'las tres preguntas antes de pegar algo',
              nodos: [
                { quien: 'Datos', t: '¿De quién es?', d: '¿Se puede identificar a alguien?' },
                { quien: 'Tú', t: '¿Lo necesito?', d: '¿Bastan agregados o ficticios?' },
                { quien: 'Tú', t: '¿Lo permite la política?', d: 'Para esta herramienta y este uso.' },
                { quien: 'Claude', t: 'Trabajar', d: 'Con lo mínimo imprescindible.' },
              ],
              nota: 'Si alguna respuesta es dudosa: agrega, anonimiza o pregunta antes.',
            })}
            ${aFondo('Nueve ideas para trabajar con datos de personas', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `<p><span class="text-white">“La herramienta está aprobada; eso no significa que cualquier dato lo esté.”</span></p><p><span class="text-white">“Claude puede ayudarte a preparar una entrevista; no a decidir a quién contratar.”</span></p><p><span class="text-white">“Esta formación es parte de la alfabetización en IA que exige el Reglamento europeo.”</span></p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'Absentismo sin datos de nadie', html: sesionReal(SESION) },
          { id: 'dice', t: 'Cómo se dice', sub: 'Frases para datos de personas', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Puedo hacer esto?', html: `${respondedor(RESPONDEDOR)}${arbolDecision(ARBOL)}` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Peticiones de un equipo', html: `${encuentraFallos(PETICIONES)}${sintomas('Síntomas y su causa', SINTOMAS)}${otrosAmbitos(AMBITOS)}` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tus reglas para la formación', html: `
            <section class="space-y-4">${apartado('Así lo haría yo: minimizar antes de compartir')}${promptComentado(COMENTADO)}</section>
            ${construimos({
              titulo: 'Preparamos la diapositiva de datos de la formación',
              tiempo: '25 min',
              donde: 'En Claude y con la política de datos de tu empresa.',
              pasos: [
                { t: 'Lee la política', detalle: 'Pide a IT o a protección de datos la política de uso de IA y datos.', espera: 'Sabes qué está permitido en Claude.' },
                { t: 'Las tres preguntas', detalle: 'Adapta las tres preguntas de esta lección a la política.', espera: 'Una diapositiva con tres preguntas y tres ejemplos.' },
                { t: 'Practica el “no, pero”', detalle: 'Pasa por el respondedor las peticiones que crees que te harán.', espera: 'Para cada “no”, una alternativa legítima.' },
                { t: 'Documenta la formación', detalle: 'Prepara una hoja de asistencia con fecha y contenidos.', espera: 'Evidencia de alfabetización en IA (artículo 4).' },
              ],
            })}
            ${hazloAhora({ minutos: 10, texto: 'Escribe las cinco peticiones más arriesgadas que imaginas en tu equipo y tu respuesta de “no, pero” para cada una.', entregable: 'tu chuleta de datos para la formación.' })}
            ${retoConSolucion({
              titulo: 'Rediseña el uso de un responsable',
              nivel: 'sin ayuda',
              enunciado: 'Un responsable quiere “pasarle a Claude las evaluaciones de desempeño de su equipo (con nombres) para que le diga a quién promocionar”. Rediséñalo para que sea legítimo y útil.',
              pistas: ['¿Qué tipo de uso es según el Reglamento?', '¿En qué puede ayudar Claude sin decidir?', '¿Qué datos necesita de verdad?'],
              solucion: `Es un uso de alto riesgo (decisión sobre promoción) y con
datos identificables: Claude no debe decidir.
Alternativa legítima:
1. Claude ayuda a definir criterios de promoción claros y
   comprobables, sin datos de nadie.
2. El responsable aplica los criterios él mismo.
3. Claude puede revisar el texto de la justificación en busca
   de sesgos de lenguaje, sin nombres.
4. La decisión la toma y la firma una persona; consulta con
   RR. HH. y protección de datos si se quiere usar IA en el
   proceso.`,
              comentarios: ['Apoyar (criterios, revisión de sesgos) frente a decidir.', 'Sin nombres en ningún paso.'],
            })}
            ${fichaEnlace('datos-personas', 'Datos de personas y uso responsable', 'Niveles de dato, las preguntas antes de usar Claude y los síntomas de un mal uso.')}
            ${repaso([
              { p: '¿Es anónimo un archivo con números en lugar de nombres?', r: 'No: es seudonimizado y sigue siendo dato personal si se puede volver a identificar.' },
              { p: '¿Qué práctica relevante para RR. HH. prohíbe el Reglamento europeo de IA?', r: 'Inferir las emociones de las personas en el lugar de trabajo (salvo motivos médicos o de seguridad).' },
              { p: '¿Desde cuándo se aplican las obligaciones de alto riesgo en empleo?', r: 'Desde el 2 de diciembre de 2027, tras la modificación aprobada en 2026.' },
              { p: '¿Qué obliga el artículo 4?', r: 'A procurar un nivel suficiente de alfabetización en IA del personal que la usa.' },
            ])}
          ` },
        ],
      })}

      ${fuente('Reglamento (UE) 2024/1689 de IA (arts. 4 y 5 y anexo III) y su modificación (Digital Omnibus, publicada en el DOUE el 24-7-2026: alto riesgo del anexo III desde el 2-12-2027, según resúmenes de Orrick y Loyens & Loeff); centro de ayuda de Claude (memoria e incógnito). Consultado en noviembre de 2026. No es asesoramiento jurídico: confirma con jurídico y protección de datos.')}
    `,
  };
})();
