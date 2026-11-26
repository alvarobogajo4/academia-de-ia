// Lección 08.7 · Comprar IA (formato v6: ejemplo resuelto + entregable con rúbrica)
// Lección de método: aplica a la compra lo verificado en 08.1 (RGPD), 08.2 (AI Act), 07.1 (evaluaciones), 08.3 (caso de negocio) y 11.2 (seguridad). Proveedores y cifras: ficticios.
window.LECCIONES_V5['08-07'] = {
  id: '08-07', modulo: '08', orden: 7,
  titulo: 'Comprar IA',
  subtitulo: 'Evaluar la propuesta de un proveedor con tus datos, tus riesgos y tus números, no con su demostración',
  minutos: 25, minPractica: 55, dominios: ['D1', 'D5'],
  aprender: [
    ['Clasificar antes de evaluar', 'Qué riesgo tiene el uso (AI Act y RGPD) y, con eso, qué hay que exigir.'],
    ['Hacer las preguntas que importan', 'Datos, seguridad, calidad medida, coste completo y salida.'],
    ['Decidir con una matriz', 'Criterios con peso, prueba con tus casos y quién firma.'],
  ],
  idea: {
    texto: [
      'Cada vez más, el trabajo de un referente de IA en RR. HH. no es construir, sino <strong>decidir qué se compra</strong>. Los proveedores llegan con demostraciones impecables, pero una demostración se hace con sus datos y sus casos fáciles. La pregunta de un experto es otra: <strong>¿funciona con nuestros casos, con nuestros datos y dentro de nuestras reglas, y cuánto cuesta de verdad?</strong>',
      'El método reúne lo que ya sabes. Primero, <strong>clasificar el uso</strong>: si la herramienta criba o puntúa candidaturas o evalúa a personas, es de alto riesgo según el AI Act (lección 08.2), con supervisión humana e información a la representación; y el RGPD pide un contrato de encargo del tratamiento (art. 28) y, si el riesgo es alto, una evaluación de impacto (art. 35). Después, <strong>probar con tus casos</strong> (lección 07.1), sumar el <strong>coste completo</strong> (lección 08.3) y decidir con una <strong>matriz de criterios</strong> que puedas enseñar a quien firma.',
    ],
    visual: { tipo: 'tabla', titulo: 'Las cinco preguntas de compra', ancho: 680, cab: ['Pregunta', 'Qué pides al proveedor'], filas: [
      ['¿Qué riesgo tiene el uso?', 'Para qué decide o recomienda sobre personas, y cómo interviene una persona'],
      ['¿Qué pasa con los datos?', 'Dónde se guardan, cuánto tiempo, si entrenan con ellos y qué subencargados hay'],
      ['¿Funciona con nuestros casos?', 'Una prueba con vuestro conjunto de casos y criterios, no su demostración'],
      ['¿Cuánto cuesta de verdad?', 'Licencias, integración, mantenimiento y horas de supervisión'],
      ['¿Cómo salimos?', 'Exportar los datos, borrarlos al terminar y plazo de preaviso'],
    ] },
  },
  pasos: [
    ['Clasifica el uso', 'Con 08.1 y 08.2: ¿decide o recomienda sobre personas? Eso fija las exigencias.'],
    ['Escribe los criterios antes de ver demostraciones', 'Con su peso: así no te enamora la mejor presentación.'],
    ['Envía las preguntas por escrito', 'Datos, seguridad, calidad, coste y salida; las respuestas, por escrito.'],
    ['Prueba con tus casos', 'Tu conjunto de casos ficticios o seudonimizados, con tus criterios de éxito.'],
    ['Puntúa y deja que firmen quienes deben', 'Matriz con la puntuación y la recomendación; DPD, Legal, TI y, si toca, la representación.'],
  ],
  regla: 'no compres la demostración: <strong>compra lo que funciona con tus casos, dentro de tus reglas y con su coste completo</strong>.',
  resuelto: {
    titulo: 'Dos propuestas para RR. HH.: un cribado de candidaturas y un asistente de consultas',
    situacion: 'Dirección te pasa dos propuestas de proveedores (ficticios). «Talentia» ofrece puntuar automáticamente las candidaturas de selección y ordenar a las personas candidatas. «Respondo» ofrece un asistente en Teams que responde las consultas de empleados sobre vacaciones y permisos con la política de la empresa. Te piden una recomendación en dos semanas.',
    decisiones: [
      ['¿Qué riesgo tiene cada una?', 'Talentia puntúa y ordena candidaturas: es un uso de alto riesgo del ámbito del empleo según el AI Act, con supervisión humana real e información a la representación; y por el RGPD, contrato de encargo, evaluación de impacto y cuidado con las decisiones solo automatizadas (art. 22). Respondo informa, no decide sobre personas: riesgo menor, pero maneja consultas que pueden incluir datos personales.'],
      ['¿Qué pregunto por escrito?', 'A las dos: dónde se guardan los datos y cuánto tiempo, si entrenan modelos con ellos, qué subencargados usan y cómo se sale (exportar y borrar). A Talentia, además: cómo interviene una persona antes de descartar a nadie, qué documentación entrega para la evaluación de impacto y cómo han medido sesgos. A Respondo: qué hace cuando la política no responde la pregunta.'],
      ['¿Cómo pruebo la calidad?', 'No con su demostración. A Respondo le paso 40 preguntas ficticias con su respuesta correcta, 10 de ellas trampa (lección 03.3): acierta 36 y en las 4 que no sabe, lo dice. A Talentia le pediría una prueba con candidaturas ficticias, pero antes hay que resolver si la empresa quiere un uso de alto riesgo y con qué garantías.'],
      ['¿Cuánto cuesta de verdad?', 'Respondo: licencia, 20 h de puesta en marcha, 2 h al mes de mantenimiento de la política y revisión mensual de una muestra de respuestas. Frente a las horas que hoy dedica el equipo a esas consultas, se paga en el primer año (con las cifras ficticias del caso de negocio, lección 08.3).'],
      ['¿Qué recomiendo?', 'Respondo: piloto de tres meses con criterios de parada. Talentia: no por ahora. No porque la IA en selección esté prohibida, sino porque exige un trabajo de gobierno (evaluación de impacto, supervisión, información) que hay que decidir y preparar antes, con Legal, el DPD y la representación legal.'],
    ],
    resultado: { nombre: 'Matriz de evaluación · dos propuestas de IA para RR. HH. (proveedores y cifras ficticios)',
      texto: 'CRITERIO (peso)                           | RESPONDO          | TALENTIA\nRiesgo del uso y garantías (25 %)         | 4 · informa, no decide | 1 · alto riesgo sin plan de gobierno\nDatos: ubicación, retención, entrenamiento (20 %) | 4 · UE, 30 días, no entrena | 3 · UE, retención sin definir\nCalidad con nuestros casos (25 %)         | 4 · 36/40, dice «no lo sé» | 0 · sin prueba (bloqueada por el riesgo)\nCoste completo (15 %)                     | 4 · se paga en el año 1 | 2 · licencia + gobierno sin estimar\nSalida: exportar, borrar, preaviso (15 %) | 3 · exporta; borrado a 90 días | 2 · sin cláusula de borrado\nPUNTUACIÓN (sobre 4)                      | 3,85              | 1,45\n\nRECOMENDACIÓN\n- Respondo: piloto de 3 meses en administración de personal. Parada si acierta menos de 34/40 o hay un incidente con datos.\n- Talentia: no por ahora. Antes, decidir con Legal, el DPD y la representación legal si se quiere un uso de alto riesgo y con qué garantías (evaluación de impacto, supervisión humana, información).\nFIRMAN: dirección de RR. HH., DPD, Legal y TI.' },
    clave: 'la matriz se escribe antes de ver las demostraciones, y el criterio de riesgo pesa tanto como la calidad. Decir «no por ahora» con argumentos es tan valioso como decir que sí.',
  },
  antesDespues: [
    ['«La demostración fue espectacular; el proveedor dice que su IA no tiene sesgos».',
     '«En nuestra prueba con 40 casos ficticios acierta 36; nos han dado por escrito la retención de datos y los subencargados; el coste completo se paga en el primer año».',
     'Pruebas con tus casos, respuestas por escrito'],
    ['Comparar herramientas por número de funciones.',
     'Matriz con cinco criterios con peso, decidida antes de las demostraciones.',
     'Decidir con criterios, no con impresiones'],
  ],
  decision: { cab: ['Si la herramienta…', 'Exige'], filas: [
    ['Puntúa, criba o evalúa a personas', 'Tratarla como alto riesgo: evaluación de impacto, supervisión humana, información; con Legal y el DPD.'],
    ['Trata datos personales de la empresa', 'Contrato de encargo del tratamiento y respuestas por escrito sobre retención y subencargados.'],
    ['Promete calidad', 'Prueba con tu conjunto de casos y tus criterios de éxito.'],
    ['Tiene un precio por licencia', 'Coste completo: integración, mantenimiento y supervisión.'],
    ['Se va a usar mucho tiempo', 'Cláusulas de salida: exportar, borrar y preaviso.'],
  ] },
  alarma: 'no subas datos reales de empleados o candidatos a una prueba de un proveedor sin contrato y sin el visto bueno del DPD. Para probar, casos ficticios o seudonimizados; los datos reales, solo cuando el contrato esté firmado.',
  errores: [
    ['Decidir por la demostración.', 'Prueba con tus casos.'],
    ['Aceptar «no tiene sesgos» o «es seguro» de palabra.', 'Por escrito y con evidencias.'],
    ['Comparar solo licencias.', 'Coste completo.'],
    ['Olvidar la salida.', 'Exportar, borrar y preaviso en el contrato.'],
    ['Decidir solo en RR. HH.', 'DPD, Legal, TI y, si toca, la representación.'],
  ],
  practica: [
    ['Clasifica tres herramientas', 'Piensa en tres herramientas con IA que te hayan ofrecido o que conozcas para RR. HH. y clasifica su uso con 08.1 y 08.2.', 10],
    ['Tus preguntas por escrito', 'Adapta las cinco preguntas de compra a una de ellas, en forma de correo al proveedor.', 15],
    ['Tu matriz', 'Escribe los criterios y sus pesos antes de ver ninguna demostración.', 10],
  ],
  entregable: {
    titulo: 'La evaluación de una herramienta de IA para tu área',
    enunciado: 'Elige una herramienta de IA que tu área esté valorando o podría valorar (o dos alternativas para el mismo problema) y haz su evaluación como en el ejemplo: clasificación del riesgo, preguntas por escrito, plan de prueba con tus casos, coste completo, matriz con pesos y recomendación. Sin datos reales en ninguna prueba. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La clasificación del uso y lo que exige (AI Act y RGPD).',
      'Las preguntas al proveedor y el plan de prueba con tus casos.',
      'La matriz con pesos, el coste completo, la recomendación y quién firma.',
    ],
    rubrica: [
      ['Riesgo', 'No se clasifica el uso.', 'Uso clasificado y exigencias identificadas.', 'Y si es de alto riesgo, el plan de gobierno previo (evaluación de impacto, supervisión, información).'],
      ['Datos y contrato', 'No se pregunta.', 'Retención, entrenamiento, subencargados y contrato de encargo.', 'Y cláusulas de salida (exportar, borrar, preaviso).'],
      ['Calidad', 'Se fía de la demostración.', 'Prueba con casos propios y criterios de éxito.', 'Con casos trampa y un criterio de tolerancia cero.'],
      ['Coste', 'Solo la licencia.', 'Coste completo.', 'Y comparado con el valor en horas o errores evitados.'],
      ['Decisión', 'Opinión sin criterios.', 'Matriz con pesos escrita antes de las demostraciones.', 'Y recomendación con criterio de parada y quién firma.'],
    ],
    revisar: 'Actúa como el responsable de compras de tecnología de una multinacional, junto a su DPD, exigentes y con poco tiempo. Evalúa mi evaluación de proveedor con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<evaluacion>\n[pega aquí tu evaluación completa]\n</evaluacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi evaluación que lo justifique y una mejora concreta.\nDime también qué respuesta del proveedor te haría parar la compra.\nNo reescribas la evaluación y no des asesoramiento jurídico: señala.',
  },
  esencial: {
    resumen: [
      'Clasificar el uso primero: si puntúa o evalúa a personas, alto riesgo.',
      'Preguntas por escrito: datos, seguridad, calidad, coste y salida.',
      'Probar con tus casos, no con la demostración.',
      'Matriz con pesos escrita antes; firman RR. HH., DPD, Legal y TI.',
    ],
    tabla: { titulo: 'Señales de alarma en una propuesta', cab: ['Si el proveedor…', 'Significa'], filas: [
      ['No dice por escrito si entrena con tus datos', 'Riesgo de datos sin resolver'], ['Solo enseña su demostración', 'Calidad sin medir'], ['No tiene cláusula de borrado', 'Salida difícil'], ['Dice que su IA «decide sola»', 'Sin supervisión humana'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Preguntas por escrito a un proveedor de IA', uso: 'Antes de cualquier prueba.',
        texto: 'Uso: [qué hará la herramienta] · ¿Decide, recomienda o informa sobre personas? [ ]\nDatos: ¿dónde se guardan? ¿cuánto tiempo? ¿entrenáis modelos con nuestros datos? ¿qué subencargados intervienen?\nSeguridad: ¿quién accede a nuestros datos? ¿cómo se separan de los de otros clientes? ¿qué certificaciones tenéis?\nPersonas: ¿cómo interviene una persona antes de cualquier decisión que afecte a alguien?\nCalidad: ¿aceptáis una prueba con nuestros casos y nuestros criterios?\nCoste: licencia, integración, mantenimiento y lo que tendremos que supervisar.\nSalida: ¿cómo exportamos los datos? ¿cuándo y cómo se borran al terminar? ¿preaviso?\nPor favor, respuestas por escrito.' },
    ],
  },
  repaso: [
    ['¿Por qué escribir la matriz de criterios antes de ver demostraciones?', 'Para decidir con criterios y pesos propios, no con la mejor presentación.'],
    ['¿Qué exige una herramienta que puntúa candidaturas?', 'Tratarla como alto riesgo del AI Act (supervisión humana, información) y, por el RGPD, contrato de encargo y evaluación de impacto.'],
    ['¿Con qué datos se prueba una herramienta antes del contrato?', 'Con casos ficticios o seudonimizados, nunca con datos reales.'],
  ],
  masAlla: [
    ['Construir o comprar', 'Lo que has construido en este máster (un proyecto, un flujo, un subagente) también compite con lo que se compra. Ponlo en la misma matriz: a veces lo propio gana en coste y control; a veces el proveedor gana en mantenimiento.'],
    ['Esta lección en tu carrera', 'Evaluar y recomendar compras de IA es una tarea de los roles de gobierno y de producto. Una matriz bien hecha es una pieza de portafolio que se entiende en cualquier entrevista (lección 08.5).'],
  ],
  glosario: [
    ['Encargado del tratamiento', 'Quien trata datos personales por cuenta de la empresa, con un contrato (RGPD, art. 28).'],
    ['Matriz de evaluación', 'Tabla de criterios con peso para comparar alternativas de forma objetiva.'],
    ['Cláusula de salida', 'Lo que el contrato dice sobre exportar y borrar los datos al terminar.'],
  ],
  fuentes: [
    ['RGPD · Reglamento (UE) 2016/679 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807'],
    ['Reglamento (UE) 2024/1689 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079'],
  ],
};
