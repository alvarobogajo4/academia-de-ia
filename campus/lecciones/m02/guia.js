// Guía del módulo 02 (formato v7, fase 3 de docs/plan-v7.md, 2026-11-27): apertura y cierre del módulo.
// La pinta campus/js/modulo-v7.js. Diagnóstico: una pregunta por lección (campo l = id de la lección).
window.GUIAS_MODULO['02'] = {
  porque: [
    'Casi todo lo que harás con IA en tu trabajo pasa por una petición. Cuando el resultado no sirve, el problema suele estar en lo que se pidió: el modelo hizo bien otra cosa. Este módulo convierte pedir en una competencia profesional: especificar, estructurar, guiar, corregir y proteger.',
    'Es también el módulo que más se nota fuera: un analista que pide con método obtiene cifras que se pueden defender, entregables que no hay que rehacer y procesos que su equipo puede repetir.',
  ],
  caso: 'Seis encargos reales de un departamento de RR. HH., uno por lección: el resumen del absentismo para el comité de planta, el comunicado del cambio de turnos, la calibración del desempeño, el programa de mentoring, las candidaturas hacia Power BI y la rotación para dirección.',
  requisitos: [
    'Haber usado Claude en el chat, aunque sea de forma básica.',
    'Saber distinguir chat, agente y sistema (lección 01.0, La brújula).',
    'Tener a mano una exportación del sistema de RR. HH. para crear una copia ficticia con la misma forma.',
  ],
  diagnostico: [
    { l: '02-01', p: 'Pides «Resume este informe» y el resumen es correcto pero no sirve para la reunión del comité. ¿Qué faltaba sobre todo?',
      o: ['El formato', 'El contexto: para quién es y qué decisión apoya', 'Un rol de experto', 'Más ejemplos'], c: 1 },
    { l: '02-05', p: 'Llevas tres rondas y Claude repite el mismo error. ¿Qué haces?',
      o: ['Repetir la corrección en mayúsculas', 'Resumir lo acordado, abrir una conversación nueva y llevar la pieza que faltaba a la petición inicial', 'Cambiar de modelo', 'Aceptarlo y corregirlo a mano'], c: 1 },
    { l: '02-02', p: 'Te piden «un análisis de la encuesta de clima con un plan de acción por área». ¿Cómo lo planteas?',
      o: ['Un prompt por secciones muy completo', 'Una cadena: explorar, planificar, validar y ejecutar, revisando cada paso', 'Un esquema corto para no confundir', 'Pedírselo a un agente sin más'], c: 1 },
    { l: '02-03', p: 'Claude imita casi literalmente el único ejemplo que le diste. ¿Cuál es el mejor arreglo?',
      o: ['Quitar el ejemplo', 'Dos o tres ejemplos variados y decir qué imitar', 'Pedir que sea creativo', 'Subir el esfuerzo'], c: 1 },
    { l: '02-04', p: 'Vas a importar en Power BI la clasificación de 800 comentarios. ¿Qué es imprescindible en la petición?',
      o: ['Que sea breve', 'Cabecera fija, valores cerrados con «otro» y solo el CSV', 'Un resumen ejecutivo', 'Un rol de analista'], c: 1 },
    { l: '02-07', p: 'Quieres analizar el absentismo y la exportación trae nombres y diagnósticos. ¿Qué haces antes de subirla?',
      o: ['Nada: la cuenta de empresa es segura', 'Copia con solo las columnas necesarias, IDs en vez de nombres, sin diagnósticos y grupos pequeños agregados', 'Subirla en modo incógnito', 'Pedir que no mire los nombres'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Claude completa lo que falta con lo más probable: especificar bien es dar contexto, tarea, formato, material y límites.',
      'La forma de la petición depende de la complejidad; si no cabe en una, se descompone en una cadena con criterios de aceptación.',
      'Ejemplos para la forma, rol para el enfoque y razonamiento para la lógica; cada palanca para su fallo.',
      'Si una máquina va a leer el resultado, se define como un contrato de datos; lo que falta se marca, nunca se deduce.',
      'Con datos de personas: minimizar, seudonimizar y agregar; cifras con su ficha, y sobre personas concretas decide una persona.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['El resultado es correcto pero no sirve', '02.1 · Contexto'],
      ['No sabes qué falla o el error se repite', '02.2 · Diagnóstico y corrección'],
      ['La tarea no cabe en una petición', '02.3 · Cadena de prompts'],
      ['No suena como vosotros o no tiene criterio', '02.4 · Ejemplos y rol'],
      ['El resultado va a Excel, Power BI o un flujo', '02.5 · Contrato de datos'],
      ['Hay datos de personas', '02.6 · Minimización y cifras trazables'],
    ] },
  },
  proyecto: {
    titulo: 'El kit de peticiones de un proceso de tu equipo',
    enunciado: 'Elige un proceso que tu equipo repite cada mes y en el que la IA pueda ayudar (el informe mensual de rotación, el resumen de la encuesta de onboarding, la clasificación del buzón de RR. HH.). Diseña el kit completo para que cualquier compañero obtenga el mismo resultado, con datos ficticios que imiten tu exportación del sistema de RR. HH. Es la suma de los entregables del módulo, aplicada a un solo proceso.',
    entrega: [
      'La ficha del proceso: qué produce, para quién, con qué frecuencia y qué decisión apoya.',
      'La preparación de los datos: columnas que se quedan, se quitan o se transforman, y el umbral de agregación (02.6).',
      'La cadena de peticiones, cada una con su esquema y su criterio de aceptación (02.1, 02.3).',
      'El banco de ejemplos y el rol, si el resultado tiene un tono o un criterio propio (02.4).',
      'El contrato de datos de cada salida que vaya a Excel, Power BI o un flujo (02.5).',
      'La guía de corrección: los tres fallos más probables y cómo pedir el cambio (02.2).',
    ],
    rubrica: [
      ['Especificación', 'Peticiones sin contexto ni criterio de aceptación.', 'Cada petición tiene las cinco piezas y su criterio de aceptación.', 'Y un compañero sin contexto podría ejecutarla sin preguntar.'],
      ['Arquitectura', 'Un solo prompt enorme.', 'Cadena con pasos de objetivo único que se revisan en minutos.', 'Y justifica dónde hay un punto de control y por qué.'],
      ['Datos', 'Datos personales innecesarios o cifras sin definición.', 'Datos mínimos, seudonimizados y cifras con su ficha.', 'Y deja claro qué no se puede concluir sobre personas.'],
      ['Reutilización', 'Depende de quien lo hizo.', 'Plantillas, ejemplos y contratos listos para copiar.', 'Y propone dónde guardarlo (proyecto o skill) para el módulo 03.'],
      ['Valor', 'No dice qué mejora.', 'Estima el tiempo que ahorra por mes.', 'Y la mejora en calidad o riesgo que ganaría el equipo.'],
    ],
    revisar: 'Actúa como responsable de People Analytics que va a adoptar este kit en su equipo. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<kit>\n[pega aquí la ficha del proceso, la preparación de datos, la cadena, los ejemplos, los contratos y la guía de corrección]\n</kit>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué compañero del equipo tendría más dificultades para usarlo y por qué.',
  },
};
