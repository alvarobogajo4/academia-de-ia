// Lección 01.3 · Más contexto no es mejor (formato v5: solo datos)
// Fuentes: Anthropic «Effective context engineering for AI agents» y Claude Docs · Context windows (verificadas el 2026-11-25).
window.LECCIONES_V5['01-03'] = {
  id: '01-03', modulo: '01', orden: 3,
  titulo: 'Más contexto no es mejor',
  subtitulo: 'La atención del modelo es limitada: lo que sobra en la conversación empeora la respuesta',
  minutos: 20, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Entender el «deterioro del contexto»', 'Por qué la precisión baja a medida que la conversación crece.'],
    ['Dar el contexto justo', 'El conjunto más pequeño de información útil que consigue el resultado.'],
    ['Gestionar conversaciones largas', 'Empezar de nuevo con un resumen, notas fuera de la conversación y tareas separadas.'],
  ],
  idea: {
    texto: [
      'Es tentador pensar que cuanto más le des a Claude, mejor. No es así. Anthropic llama <strong>deterioro del contexto</strong> (context rot) a un efecto medido: a medida que aumentan los tokens, al modelo le cuesta más recordar y usar con precisión cada dato. El contexto es un recurso limitado con rendimientos decrecientes, como un <strong>presupuesto de atención</strong>.',
      'El objetivo que propone Anthropic es claro: <strong>el conjunto más pequeño de información relevante</strong> que consigue el resultado. Para trabajos largos, tres técnicas: <strong>compactar</strong> (resumir y seguir), <strong>tomar notas fuera</strong> de la conversación (un archivo de progreso) y <strong>separar en subtareas</strong> con contexto limpio. Es lo que viste en el módulo 05, ahora con su porqué.',
    ],
    visual: { tipo: 'tabla', titulo: 'Contexto que ayuda frente a contexto que estorba', ancho: 620, cab: ['Ayuda', 'Estorba'], filas: [
      ['La definición exacta del indicador', 'Tres versiones antiguas de la definición'],
      ['Las 5 columnas que necesita la pregunta', 'Las 60 columnas de la exportación'],
      ['Dos ejemplos buenos del formato', 'Veinte reglas para casos raros'],
      ['El estado actual del trabajo', 'Toda la conversación de ayer con sus errores'],
    ] },
  },
  pasos: [
    ['Antes de enviar, recorta', 'Pregúntate de cada bloque: «¿necesita esto para esta tarea?». Si no, fuera.'],
    ['Una tarea por conversación', 'Cambiar de tema en la misma conversación arrastra información que ya no sirve.'],
    ['Cuando se alarga, resume y empieza de nuevo', 'Pide un resumen del estado y de las decisiones, y ábrelo en una conversación nueva.'],
    ['Deja el estado en un archivo', 'Progreso, decisiones y definiciones en un documento que se lee al empezar, no en el chat.'],
    ['Carga los datos cuando hagan falta', 'Mejor «el archivo está en…» y que lo lea al necesitarlo que pegarlo todo al principio.'],
  ],
  regla: 'busca <strong>la menor cantidad de información que consigue el resultado</strong>; lo que sobra resta atención a lo que importa.',
  antesDespues: [
    ['Una conversación de 3 horas en la que se analizó la rotación, luego el absentismo y luego se redactó un comunicado. El comunicado mezcla cifras de rotación.',
     'Tres conversaciones. Al cerrar el análisis de rotación: «resume las conclusiones y cifras en 10 líneas», y ese resumen es lo único que pasa a la siguiente.',
     'Una tarea, un contexto limpio'],
    ['Un proyecto con 40 documentos «por si acaso».',
     'El proyecto con los 6 documentos de referencia que se usan siempre; el resto se adjunta cuando una tarea concreta lo necesita.',
     'Cargar cuando hace falta'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Las respuestas empeoran en una conversación larga', 'Resumen del estado y conversación nueva.'],
    ['Cambias de tarea', 'Conversación nueva (o /clear en Claude Code).'],
    ['Pegas un archivo enorme', 'Filtra lo que la tarea necesita.'],
    ['Hay muchas reglas para casos raros', 'Sustitúyelas por dos o tres ejemplos buenos.'],
    ['El trabajo dura varios días', 'Archivo de progreso fuera de la conversación.'],
  ] },
  alarma: 'un error que se quedó en la conversación sigue ahí: si Claude se equivocó y lo corregiste, la versión equivocada también ocupa contexto y puede reaparecer. Tras varias correcciones, empezar de nuevo con lo aprendido suele funcionar mejor.',
  errores: [
    ['Pegarlo todo «por si acaso».', 'Solo lo que la tarea necesita.'],
    ['Varias tareas en la misma conversación.', 'Una conversación por tarea.'],
    ['Arrastrar una conversación con muchos errores.', 'Resumen y conversación nueva.'],
    ['Listas largas de reglas para casos raros.', 'Pocos ejemplos canónicos.'],
    ['El estado del trabajo solo en el chat.', 'Archivo de progreso.'],
  ],
  practica: [
    ['Haz dieta de contexto', 'Toma tu último prompt largo y quita todo lo que no necesitaba. ¿Cuánto se reduce? ¿Cambia el resultado?', 10],
    ['Practica el relevo', 'En una conversación larga, pide el resumen con la plantilla y continúa en una nueva. Compara la calidad.', 5],
    ['Reglas por ejemplos', 'Sustituye cinco reglas de formato por dos ejemplos bien hechos.', 5],
  ],
  esencial: {
    resumen: [
      'Deterioro del contexto: más tokens, menos precisión al recordar y usar cada dato.',
      'Objetivo: el conjunto más pequeño de información útil.',
      'Conversaciones largas: compactar, notas fuera y subtareas con contexto limpio.',
      'Una tarea por conversación; los datos, cuando hagan falta.',
    ],
    tabla: { titulo: 'Tres técnicas para trabajos largos', cab: ['Técnica', 'Cómo'], filas: [
      ['Compactar', 'Resumen del estado y seguir en limpio'], ['Notas fuera', 'progreso.md o un documento del proyecto'], ['Subtareas', 'Conversaciones o subagentes con contexto propio'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Resumen para el relevo', uso: 'Antes de cambiar a una conversación nueva.',
        texto: 'Vamos a seguir en una conversación nueva. Resume en menos de 15 líneas:\n- Objetivo de la tarea.\n- Decisiones tomadas y por qué.\n- Cifras y definiciones acordadas.\n- Lo que queda por hacer.\n- Errores que ya corregimos (para no repetirlos).\nNo incluyas nada más.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de dieta de contexto', uso: 'Antes de enviar una petición grande.',
        texto: '¿Necesita cada documento para ESTA tarea?\n¿Necesita todas las columnas y filas?\n¿Hay versiones antiguas que puedan confundir?\n¿Puedo sustituir reglas por 2-3 ejemplos?\n¿Esta conversación tiene restos de otra tarea?' },
    ],
  },
  repaso: [
    ['¿Qué es el deterioro del contexto?', 'La pérdida de precisión del modelo al recordar y usar información a medida que crece el número de tokens.'],
    ['¿Cuál es el objetivo al preparar el contexto?', 'Dar el conjunto más pequeño de información relevante que consigue el resultado.'],
    ['¿Qué haces cuando una conversación larga empieza a dar peores respuestas?', 'Pedir un resumen del estado y seguir en una conversación nueva.'],
  ],
  masAlla: [
    ['De ingeniería de prompts a ingeniería de contexto', 'Anthropic presenta la ingeniería de contexto como el paso siguiente: no solo escribir bien la petición, sino decidir qué información entra en cada momento, incluidas instrucciones, herramientas, ejemplos e historial.'],
    ['Cargar «justo a tiempo»', 'En lugar de cargarlo todo, el agente guarda referencias ligeras (rutas, consultas, enlaces) y lee el dato cuando lo necesita. Claude Code lo hace así: lee CLAUDE.md al empezar y busca el resto de archivos según los necesita.'],
    ['Subagentes y contexto limpio', 'Un subagente explora con su propio contexto y devuelve un resumen corto. El artículo menciona resúmenes de unos pocos miles de tokens frente a exploraciones mucho mayores (lección 06.4).'],
  ],
  glosario: [
    ['Deterioro del contexto', 'Pérdida de precisión a medida que aumenta la cantidad de tokens en el contexto.'],
    ['Compactar', 'Resumir la parte anterior de una conversación para seguir con menos tokens.'],
    ['Ingeniería de contexto', 'Decidir qué información entra en el contexto del modelo en cada momento.'],
  ],
  fuentes: [
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
  ],
};
