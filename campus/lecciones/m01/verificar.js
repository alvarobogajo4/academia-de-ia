// Lección 01.5 · Qué hace bien y cómo verificar (formato v5: solo datos)
// Fuente: Claude Docs · Reduce hallucinations (verificada el 2026-11-25).
window.LECCIONES_V5['01-05'] = {
  id: '01-05', modulo: '01', orden: 5,
  titulo: 'Qué hace bien y cómo verificar',
  subtitulo: 'En qué tareas puedes apoyarte, en cuáles tienes que comprobar y cómo hacerlo sin rehacer el trabajo',
  minutos: 20, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Saber dónde brilla y dónde falla', 'Redactar, resumir, estructurar y razonar frente a cifras, nombres y datos concretos.'],
    ['Aplicar las técnicas oficiales', 'Permitir «no lo sé», citas literales, verificar con citas, varias respuestas y limitarse a tus documentos.'],
    ['Verificar con método', 'Comprobar lo crítico contra la fuente, no releerlo todo.'],
  ],
  idea: {
    texto: [
      'Claude es excelente <strong>trabajando sobre lo que le das</strong>: resumir, reorganizar, redactar, clasificar, explicar, escribir código y razonar sobre datos. Es menos fiable cuando tiene que <strong>aportar datos concretos de memoria</strong>: cifras, fechas, nombres, citas o normativa exacta. Ahí es donde aparecen las alucinaciones.',
      'La guía oficial de Anthropic propone técnicas que las reducen: <strong>permitir que diga «no lo sé»</strong>, pedir <strong>citas literales</strong> antes de analizar documentos largos, <strong>verificar con citas</strong> (y retirar lo que no tenga una), comparar <strong>varias respuestas</strong> a la misma pregunta y <strong>limitarse a los documentos</strong> que le das. La propia guía avisa: reducen el problema, no lo eliminan. Lo crítico se comprueba.',
    ],
    visual: { tipo: 'tabla', titulo: 'Nivel de confianza por tipo de tarea', ancho: 620, cab: ['Tarea', 'Confianza', 'Qué verificar'], filas: [
      ['Redactar un comunicado a partir de tus puntos', 'Alta', 'Tono y que no añada nada'],
      ['Resumir un documento que le das', 'Alta con citas', 'Dos o tres citas al azar'],
      ['Calcular indicadores con código sobre tus datos', 'Alta si ejecuta el código', 'Un total contra la fuente'],
      ['Dar cifras, fechas o normativa de memoria', 'Baja', 'Todo, contra la fuente oficial'],
    ] },
  },
  pasos: [
    ['Separa lo crítico', 'Marca qué partes del resultado tendrían consecuencias si fueran falsas: cifras, nombres, normativa.'],
    ['Ánclalo a fuentes', 'Que trabaje con tus documentos y cite el fragmento en que se basa cada afirmación.'],
    ['Pide los cálculos con código', 'Para cifras, que ejecute el cálculo (Excel, Python) en lugar de calcular «de cabeza».'],
    ['Cuadra contra la fuente', 'Un total, un recuento o una cifra clave contra la exportación original.'],
    ['Pregunta dos veces lo dudoso', 'Si dos respuestas a la misma pregunta no coinciden, hay que comprobarlo.'],
  ],
  regla: 'confía en Claude para <strong>trabajar sobre tus datos</strong>; verifica siempre lo que <strong>aporta de memoria</strong> y las cifras que vas a presentar.',
  antesDespues: [
    ['«¿Cuántos días de permiso por matrimonio da el convenio?» y copiar la respuesta en un comunicado.',
     'Adjuntar el convenio: «Responde solo con el texto del convenio y cita el artículo literal. Si no aparece, dilo». Y comprobar el artículo citado.',
     'La normativa, siempre con la fuente delante'],
    ['Presentar la tasa de absentismo que dio Claude sin más.',
     'Pedir el cálculo con código, ver la fórmula usada y cuadrar el total de días de ausencia con la exportación.',
     'Las cifras se cuadran'],
  ],
  decision: { cab: ['Si el resultado…', 'Verifica así'], filas: [
    ['Es un texto redactado con tus puntos', 'Léelo: que no añada afirmaciones nuevas.'],
    ['Es un resumen de un documento', 'Citas por punto y comprueba algunas.'],
    ['Contiene cifras que vas a presentar', 'Cálculo con código y cuadre contra la fuente.'],
    ['Cita normativa o hechos externos', 'Contra la fuente oficial, todo.'],
    ['Es una decisión importante', 'Varias respuestas y revisión humana.'],
  ] },
  alarma: 'en RR. HH. un dato falso puede afectar a personas: un porcentaje de brecha salarial, un plazo legal o una cifra de despidos mal calculada. Ninguna cifra sale de tu mesa sin cuadrarla con su fuente.',
  errores: [
    ['Pedir normativa o cifras de memoria.', 'Dar la fuente y pedir cita.'],
    ['Releerlo todo sin método.', 'Verificar solo lo crítico, a fondo.'],
    ['Calcular «de cabeza» en el chat.', 'Cálculo con código ejecutado.'],
    ['Creer que las técnicas eliminan los errores.', 'Reducen; lo crítico se comprueba igual.'],
  ],
  practica: [
    ['Clasifica un informe', 'En un informe reciente, marca cada afirmación como «trabajo sobre mis datos» o «aportado de memoria». ¿Cuántas de las segundas verificaste?', 10],
    ['Verifica con citas', 'Pide un resumen con citas de un documento ficticio y retira los puntos sin cita.', 10],
    ['Cuadra una cifra', 'Pide un indicador con código sobre una exportación ficticia y cuadra el total a mano.', 5],
  ],
  esencial: {
    resumen: [
      'Fuerte trabajando sobre lo que le das; débil aportando datos concretos de memoria.',
      'Técnicas oficiales: «no lo sé», citas literales, verificar con citas, varias respuestas, solo tus documentos.',
      'Reducen las alucinaciones, no las eliminan.',
      'Cifras con código y cuadradas contra la fuente.',
    ],
    tabla: { titulo: 'Técnicas contra las alucinaciones', cab: ['Técnica', 'Cómo pedirla'], filas: [
      ['Permitir «no lo sé»', '«Si no lo sabes, dilo»'], ['Citas literales', '«Extrae primero las citas relevantes»'], ['Verificar con citas', '«Retira lo que no tenga cita»'], ['Varias respuestas', 'Preguntar 2-3 veces y comparar'], ['Solo tus documentos', '«Usa solo el texto adjunto»'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Respuesta anclada a documentos', uso: 'Preguntas sobre convenios, políticas o actas.',
        texto: 'Responde solo con la información del documento entre <documento></documento>; no uses conocimiento externo.\n1. Extrae primero las citas literales relevantes para la pregunta.\n2. Responde basándote solo en esas citas, indicando cuál respalda cada afirmación.\n3. Si el documento no lo dice, responde «no consta en el documento».\nPregunta: [pregunta]\n<documento>\n[texto]\n</documento>' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de verificación antes de presentar', uso: 'Antes de enviar un informe o una presentación.',
        texto: '[ ] Cada cifra tiene su fuente (archivo, periodo, perímetro).\n[ ] Los cálculos se hicieron con código y los he visto.\n[ ] He cuadrado al menos un total contra la exportación.\n[ ] La normativa citada está comprobada en la fuente oficial.\n[ ] No hay nombres ni datos personales innecesarios.' },
    ],
  },
  repaso: [
    ['¿En qué es más fiable Claude?', 'Trabajando sobre información que le das: resumir, redactar, reorganizar, calcular con código.'],
    ['Nombra tres técnicas oficiales contra las alucinaciones.', 'Permitir «no lo sé», pedir citas literales y verificar con citas (también: varias respuestas y limitarse a los documentos).'],
    ['¿Eliminan estas técnicas los errores?', 'No: los reducen. Lo crítico hay que comprobarlo.'],
  ],
  masAlla: [
    ['Citas primero en documentos largos', 'La guía recomienda, para documentos muy largos, pedir primero que extraiga las citas relevantes y después que trabaje solo con ellas. Separar «encontrar» de «analizar» reduce lo inventado.'],
    ['Refinar preguntando', 'Otra técnica de la guía: usar las respuestas de Claude como base para preguntas de seguimiento que comprueben o amplíen lo dicho, detectando incoherencias.'],
    ['Habilidades de verificación', 'Si usas skills como «verificación de cifras de RR. HH.», estás convirtiendo esta lección en un procedimiento que se repite igual cada vez (lección 06.5).'],
  ],
  glosario: [
    ['Verificar con citas', 'Pedir que cada afirmación se respalde con un fragmento literal y retirar lo que no lo tenga.'],
    ['Cuadrar', 'Comprobar que una cifra coincide con su fuente original.'],
  ],
  fuentes: [
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
