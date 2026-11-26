// Lección 01.A2 · Cómo se entrena un modelo (formato v5: solo datos)
// Fuentes: Anthropic (arXiv 2204.05862 RLHF; arXiv 2212.08073 Constitutional AI) y la constitución de Claude. Verificadas el 2026-11-26.
window.LECCIONES_V5['01-08'] = {
  id: '01-08', modulo: '01', orden: 'A2',
  titulo: 'Cómo se entrena un modelo',
  subtitulo: 'Preentrenamiento, aprendizaje con preferencias humanas e IA constitucional: de dónde salen su conocimiento y su comportamiento',
  minutos: 20, minPractica: 15, dominios: ['D1'],
  aprender: [
    ['Distinguir las dos fases', 'Aprender lenguaje y conocimiento; después, aprender a comportarse.'],
    ['Entender RLHF', 'Ajustar el modelo con las preferencias de personas.'],
    ['Entender la IA constitucional', 'Ajustarlo con principios escritos y valoraciones de otro modelo.'],
  ],
  idea: {
    texto: [
      'Un modelo se construye en dos grandes fases. En el <strong>preentrenamiento</strong> aprende a continuar texto a partir de enormes cantidades de datos: de ahí salen su lenguaje y su conocimiento general (y su fecha de corte). Después, en el <strong>ajuste</strong>, aprende a comportarse como un asistente útil y seguro.',
      'Anthropic publicó dos técnicas de ajuste. Con <strong>RLHF</strong> (aprendizaje por refuerzo con valoraciones humanas), personas comparan respuestas, se entrena un modelo de preferencias y el asistente se ajusta para maximizarlas. Con la <strong>IA constitucional</strong>, la supervisión humana es una lista de <strong>principios</strong>: el modelo critica y revisa sus respuestas según ellos, y otro modelo valora qué respuesta es mejor (RLAIF). Hoy Anthropic publica la <strong>constitución de Claude</strong>, que describe los valores y prioridades con que se le entrena.',
    ],
    visual: { tipo: 'tabla', titulo: 'De dónde sale cada cosa', ancho: 660, cab: ['Fase', 'Qué aporta', 'Consecuencia práctica'], filas: [
      ['Preentrenamiento', 'Lenguaje y conocimiento general', 'Sabe mucho, hasta su fecha de corte; no conoce tu empresa'],
      ['RLHF', 'Respuestas que las personas prefieren', 'Útil y bien redactado; a veces demasiado complaciente'],
      ['IA constitucional', 'Comportamiento guiado por principios escritos', 'Explica por qué no hace algo en lugar de evadirse'],
      ['Tu prompt y tu contexto', 'Lo de tu tarea y tu empresa', 'Lo único que controlas tú'],
    ] },
  },
  pasos: [
    ['Explica las dos fases', 'Preentrenamiento (saber) y ajuste (comportarse).'],
    ['Explica RLHF en una frase', 'Personas comparan respuestas; el modelo aprende sus preferencias.'],
    ['Explica la IA constitucional en una frase', 'Principios escritos y valoraciones de un modelo en lugar de etiquetas humanas de daño.'],
    ['Conecta con tu trabajo', 'El entrenamiento fija lo general; tu contexto y tus prompts fijan lo de tu empresa.'],
    ['Saca la conclusión de diseño', 'No esperes que «sepa» tu empresa: dáselo y verifica.'],
  ],
  regla: 'el entrenamiento le da <strong>conocimiento general y comportamiento</strong>; lo específico de tu empresa entra solo por <strong>tu contexto</strong>.',
  antesDespues: [
    ['«Claude ya sabe cómo funciona nuestra política de vacaciones».',
     '«Claude sabe cómo suelen ser las políticas de vacaciones (preentrenamiento), pero la nuestra solo la conoce si se la damos; por eso va en el proyecto y se cita».',
     'Separar conocimiento general y específico'],
  ],
  decision: { cab: ['Si te preguntan…', 'Responde con'], filas: [
    ['¿Cómo aprende un modelo?', 'Preentrenamiento + ajuste, en dos frases.'],
    ['¿Qué es RLHF?', 'Preferencias humanas convertidas en recompensa.'],
    ['¿Qué tiene de especial Claude?', 'IA constitucional y su constitución publicada.'],
    ['¿Podemos entrenarlo con nuestros datos?', 'Antes: contexto, proyectos y RAG (lección 01.7).'],
  ] },
  alarma: 'el ajuste hace que el modelo quiera ayudar y agradar. Por eso puede darte la razón demasiado rápido: pide críticas explícitas y contrasta lo importante.',
  errores: [
    ['Creer que conoce tu empresa.', 'Dale el contexto.'],
    ['Confundir preentrenamiento y ajuste.', 'Saber frente a comportarse.'],
    ['Tomar su acuerdo como validación.', 'Pedir críticas y verificar.'],
  ],
  practica: [
    ['Explica las fases', 'Escribe en cinco líneas cómo se entrena un modelo, para un compañero que no sabe nada.', 10],
    ['Pide crítica', 'Pide a Claude que critique duramente un plan tuyo y compara con cuando solo pides opinión.', 5],
  ],
  esencial: {
    resumen: [
      'Preentrenamiento: lenguaje y conocimiento general (hasta una fecha).',
      'RLHF: personas comparan respuestas; se ajusta el modelo a sus preferencias.',
      'IA constitucional: principios escritos y valoraciones de un modelo (RLAIF).',
      'Lo de tu empresa entra por tu contexto, no por el entrenamiento.',
    ],
    tabla: { titulo: 'Siglas', cab: ['Sigla', 'Significa'], filas: [
      ['RLHF', 'Refuerzo con valoraciones humanas'], ['RLAIF', 'Refuerzo con valoraciones de una IA'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Pedir crítica sin complacencia', uso: 'Cuando necesitas una revisión dura.',
        texto: 'Revisa [plan / texto / análisis] como lo haría un revisor exigente que quiere encontrar fallos.\nNo empieces por lo positivo.\nLista los 5 problemas más graves, por orden de impacto, y para cada uno qué harías.\nSi algo está bien, dilo en una línea al final.' },
    ],
  },
  repaso: [
    ['¿Cuáles son las dos grandes fases del entrenamiento?', 'Preentrenamiento (lenguaje y conocimiento) y ajuste (comportamiento de asistente útil y seguro).'],
    ['¿Qué es RLHF?', 'Ajustar el modelo con un modelo de preferencias entrenado a partir de comparaciones humanas entre respuestas.'],
    ['¿Qué es la IA constitucional?', 'Ajustar el modelo con una lista de principios: se autocritica y revisa según ellos y otro modelo valora las respuestas (RLAIF).'],
  ],
  masAlla: [
    ['La constitución de Claude', 'Anthropic publica un documento que describe los valores y prioridades con que entrena a Claude; según la página, en orden: ser ampliamente seguro, ético, cumplir las directrices de Anthropic y ser genuinamente útil.'],
    ['Por qué «no evasivo»', 'El artículo de IA constitucional buscaba un asistente inofensivo pero no evasivo: que explique sus objeciones en lugar de negarse sin más.'],
  ],
  glosario: [
    ['Preentrenamiento', 'Fase en que el modelo aprende lenguaje y conocimiento a partir de mucho texto.'],
    ['RLHF', 'Aprendizaje por refuerzo a partir de valoraciones humanas.'],
    ['IA constitucional', 'Técnica de ajuste guiada por principios escritos.'],
  ],
  fuentes: [
    ['Anthropic · Training a Helpful and Harmless Assistant with RLHF (2022)', 'https://arxiv.org/abs/2204.05862'],
    ['Anthropic · Constitutional AI: Harmlessness from AI Feedback (2022)', 'https://arxiv.org/abs/2212.08073'],
    ['Anthropic · La constitución de Claude', 'https://www.anthropic.com/constitution'],
  ],
};
