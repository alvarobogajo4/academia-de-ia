// Lección 08.1 · RGPD y datos de personas (formato v5: solo datos)
// Fuentes: RGPD (Reglamento UE 2016/679, texto en el BOE) y nota de prensa de la AEPD sobre IA en el análisis de currículums (verificadas el 2026-11-25).
// No es asesoramiento jurídico: la lección enseña a hacer las preguntas correctas y a llevarlas al DPD.
window.LECCIONES_V5['08-01'] = {
  id: '08-01', modulo: '08', orden: 1,
  titulo: 'RGPD y datos de personas',
  subtitulo: 'Lo que un arquitecto de IA en RR. HH. tiene que saber antes de tocar datos de empleados',
  minutos: 25, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Aplicar los principios del RGPD', 'Licitud, finalidad, minimización, exactitud, conservación, seguridad y responsabilidad proactiva.'],
    ['Reconocer las situaciones de riesgo', 'Decisiones automatizadas y tratamientos que exigen una evaluación de impacto.'],
    ['Diseñar con protección de datos', 'Seudonimizar, minimizar e intervención humana real.'],
  ],
  idea: {
    texto: [
      'Los datos de empleados y candidatos son datos personales, y el RGPD fija los <strong>principios</strong> para tratarlos: licitud, lealtad y transparencia; limitación de la finalidad; minimización; exactitud; limitación del plazo de conservación; integridad y confidencialidad. Ojo con una distinción: los datos <strong>seudonimizados</strong> (identificadores sustituidos por códigos, con la correspondencia guardada aparte) <strong>siguen siendo datos personales</strong>; solo los datos realmente anónimos quedan fuera del reglamento.',
      'Dos artículos importan especialmente en IA. El <strong>artículo 22</strong>: las personas tienen derecho a no ser objeto de decisiones basadas únicamente en tratamiento automatizado que les afecten de forma significativa. Y el <strong>artículo 35</strong>: si un tratamiento puede suponer un alto riesgo, sobre todo con tecnologías nuevas o con evaluación sistemática de personas, hace falta una <strong>evaluación de impacto</strong> antes de empezar. La AEPD lo recordó en 2026 a una empresa que preparaba una IA para puntuar currículums.',
    ],
    visual: { tipo: 'tabla', titulo: 'Garantías que recordó la AEPD (IA para analizar currículums, 2026)', ancho: 640, cab: ['Garantía', 'Qué significa en la práctica'], filas: [
      ['Protección de datos desde el diseño', 'Medidas pensadas desde el inicio del proyecto, según el riesgo'],
      ['Evaluación de impacto', 'Antes de tratar los datos, si puede haber alto riesgo'],
      ['Información clara', 'Candidatos y empleados saben qué se hace y qué papel tiene la herramienta'],
      ['Intervención humana efectiva', 'Quien decide valora críticamente el resultado; no lo adopta sin más'],
      ['Artículo 22', 'Aplica según cómo funcione realmente la herramienta y cuánta intervención humana haya'],
    ] },
  },
  pasos: [
    ['Define la finalidad', 'Para qué exactamente se usarán los datos; nada fuera de eso.'],
    ['Minimiza', 'Solo las columnas necesarias; agrega cuando sea posible.'],
    ['Seudonimiza', 'Sustituye identificadores directos y guarda la correspondencia aparte (sigue siendo dato personal).'],
    ['Comprueba si decide sobre personas', 'Si el resultado afecta de forma significativa a alguien, intervención humana real y consulta del artículo 22.'],
    ['Habla con el DPD', 'Antes de empezar: base jurídica, información a los afectados y si hace falta evaluación de impacto.'],
  ],
  regla: 'datos <strong>mínimos y seudonimizados</strong>, una persona que <strong>decide de verdad</strong> y el <strong>DPD informado antes</strong> de empezar.',
  antesDespues: [
    ['Un modelo que puntúa candidatos y el reclutador entrevista solo a los 10 primeros sin mirar el resto.',
     'La puntuación es una ayuda: el reclutador revisa los criterios, puede consultar a cualquier candidato y decide con su propio juicio. Evaluación de impacto hecha e información a los candidatos.',
     'Intervención humana efectiva'],
    ['Enviar a Claude la exportación con nombre, DNI, salario y bajas médicas para estudiar el absentismo.',
     'Código seudonimizado, área, antigüedad y días de ausencia por tipo, sin diagnóstico. Agregado por área para el informe.',
     'Minimización'],
  ],
  decision: { cab: ['Si el proyecto…', 'Haz esto'], filas: [
    ['Analiza datos agregados sin decidir sobre nadie', 'Minimiza, seudonimiza y documenta la finalidad.'],
    ['Puntúa, clasifica o perfila personas', 'Intervención humana real, consulta del artículo 22 y probable evaluación de impacto.'],
    ['Trata datos de salud u otras categorías especiales', 'DPD antes de nada.'],
    ['Usa una herramienta nueva de IA con datos de empleados', 'Evaluación de impacto si hay alto riesgo.'],
    ['Va a usar los datos para otra cosa', 'Nueva finalidad: consulta antes.'],
  ] },
  alarma: 'esta lección no es asesoramiento jurídico. Las normas internas de tu empresa, la legislación española y los convenios pueden añadir reglas (el artículo 88 permite normas específicas en el ámbito laboral). Cualquier proyecto con datos de personas pasa por el delegado de protección de datos.',
  errores: [
    ['Creer que seudonimizado es anónimo.', 'Sigue siendo dato personal.'],
    ['«Intervención humana» que solo firma.', 'Valoración crítica real.'],
    ['Empezar y consultar después.', 'DPD y evaluación antes.'],
    ['Enviar todas las columnas.', 'Minimización.'],
  ],
  practica: [
    ['Ficha de un proyecto', 'Rellena la plantilla para un análisis de rotación con IA: finalidad, datos, riesgo y preguntas para el DPD.', 15],
    ['Minimiza una exportación', 'Con una exportación ficticia, marca qué columnas sobran para un estudio de absentismo por área.', 10],
  ],
  esencial: {
    resumen: [
      'Principios: licitud, finalidad, minimización, exactitud, conservación, seguridad y responsabilidad proactiva.',
      'Seudonimizado sigue siendo dato personal; solo lo anónimo queda fuera.',
      'Art. 22: derecho a no sufrir decisiones solo automatizadas con efectos significativos.',
      'Art. 35: evaluación de impacto antes de tratamientos de alto riesgo.',
    ],
    tabla: { titulo: 'Preguntas para el DPD', cab: ['Pregunta', 'Por qué'], filas: [
      ['¿Cuál es la base jurídica?', 'Licitud'], ['¿Cómo se informa a los afectados?', 'Transparencia'], ['¿Hace falta evaluación de impacto?', 'Art. 35'], ['¿Hay decisiones automatizadas?', 'Art. 22'], ['¿Cuánto tiempo se guardan?', 'Conservación'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de protección de datos de un proyecto con IA', uso: 'Antes de hablar con el DPD.',
        texto: 'Proyecto: [nombre]\nFinalidad: [para qué, en una frase]\nDatos: [columnas] · ¿Categorías especiales (salud…)?: [sí/no]\nMinimización: [qué se excluye] · Seudonimización: [cómo]\n¿Decide o puntúa a personas?: [sí/no] → intervención humana: [cómo]\nHerramienta de IA: [cuál, dónde se procesan los datos]\nConservación: [plazo]\nInformación a los afectados: [cómo]\nPreguntas para el DPD: [...]' },
    ],
  },
  repaso: [
    ['¿Los datos seudonimizados están fuera del RGPD?', 'No: siguen siendo datos personales; solo los anónimos quedan fuera.'],
    ['¿Qué protege el artículo 22?', 'El derecho a no ser objeto de decisiones basadas únicamente en tratamiento automatizado con efectos significativos.'],
    ['¿Qué pidió la AEPD sobre la IA para currículums?', 'Protección desde el diseño, evaluación de impacto, información clara e intervención humana efectiva.'],
  ],
  masAlla: [
    ['Excepciones del artículo 22', 'El artículo prevé excepciones (necesidad para un contrato, autorización legal con garantías o consentimiento explícito). Su aplicación es una decisión jurídica, no técnica.'],
    ['Exactitud y minimización', 'Una nota técnica de la AEPD de 2026 explica que la exactitud se valora según la finalidad, que exigencias excesivas pueden chocar con la minimización y que los resultados de la IA (inferencias, predicciones) tampoco deben dar una imagen incorrecta o desproporcionada de las personas.'],
  ],
  glosario: [
    ['Seudonimización', 'Tratar datos de forma que no se atribuyan a una persona sin información adicional guardada aparte.'],
    ['Evaluación de impacto (EIPD)', 'Análisis previo de riesgos de un tratamiento para los derechos de las personas.'],
    ['DPD', 'Delegado de protección de datos de la organización.'],
  ],
  fuentes: [
    ['RGPD · Reglamento (UE) 2016/679 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807'],
    ['AEPD · Garantías para utilizar IA en el análisis de currículums', 'https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/agencia-recuerda-garantias-para-utilizar-ia-en-analisis-curriculums'],
    ['AEPD · Calidad, exactitud y minimización en tratamientos con IA', 'https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-analiza-calidad-exactitud-y-minimizacion-de-datos-personales-en-tratamientos-con-ia'],
  ],
};
