// Lección 02.2 · Las piezas de una buena petición (formato v5: solo datos)
window.LECCIONES_V5['02-01'] = {
  id: '02-01', modulo: '02', orden: 2,
  titulo: 'Las piezas de una buena petición',
  subtitulo: 'Contexto, tarea, formato, material y límites: lo que Claude necesita para acertar a la primera',
  minutos: 15, minPractica: 25, dominios: ['D3'],
  aprender: [
    ['Reconocer las cinco piezas', 'Saber qué responde cada una y cuál falta en una petición que no funciona.'],
    ['Elegir la extensión', 'Corta, media o por secciones, según la complejidad de la tarea y no su importancia.'],
    ['Aplicar la prueba del compañero', 'Detectar los huecos antes de enviar, no después de ver el resultado.'],
  ],
  idea: {
    texto: [
      'Piensa en Claude como en un compañero muy capaz que acaba de llegar: sabe mucho de casi todo, pero nada de tu empresa, de tu público ni de tu criterio. Lo que no le das, lo rellena con suposiciones razonables, que no siempre son las tuyas.',
      'Anthropic lo resume en una prueba sencilla: si un colega con poco contexto se confundiría con tu petición, Claude también. Las cinco piezas son la forma de no dejar huecos.',
    ],
    visual: { tipo: 'tarjetas', titulo: 'Las cinco piezas', items: [
      ['Contexto', 'Para qué es, quién lo va a leer y qué situación hay detrás.', '«Lo presento al comité para decidir si reforzamos turnos»'],
      ['Tarea', 'Qué quieres, con un verbo y un entregable concretos.', '«Compara en una tabla…», no «info sobre…»'],
      ['Formato', 'Extensión, estructura, tono y tipo de archivo.', '«Máximo 150 palabras, tono cercano»'],
      ['Material', 'Documentos, datos o ejemplos. Mejor adjuntar que describir.', '«Adjunto la exportación de People Connect»'],
      ['Límites', 'Qué no debe hacer y cuándo preguntar.', '«Si algo no consta, dilo; no lo deduzcas»'],
    ] },
    nota: ['La pieza que más se olvida', 'el contexto. Explicar <strong>para qué</strong> pides algo permite a Claude decidir bien en los casos que no has previsto. Con la norma sola, solo acierta en los casos que has previsto.'],
  },
  pasos: [
    ['Empieza por el objetivo y el público', 'Una o dos frases: qué decisión o tarea apoya el resultado y quién lo va a leer. Es lo que orienta todo lo demás.'],
    ['Escribe la tarea con un verbo y un entregable', 'Redacta, resume, compara, analiza, revisa… y di qué sale: «una tabla de tres proveedores con coste, plazo y riesgo».'],
    ['Fija el formato', 'Extensión, estructura, tono y tipo de archivo. Si tienes un ejemplo de lo que te gusta, adjúntalo: enseña más que cualquier descripción.'],
    ['Adjunta el material y ordénalo', 'Con documentos largos, pon el documento primero y la pregunta al final. La guía de Anthropic indica que así mejora la calidad de la respuesta.'],
    ['Cierra con límites y preguntas', 'Qué no debe incluir o deducir. En tareas complejas, termina con «antes de empezar, hazme las preguntas que necesites».'],
  ],
  regla: 'la extensión de una petición depende de la <strong>complejidad</strong> de la tarea (reglas, material, pasos), no de su importancia. Un correo urgente al director puede pedirse en dos frases.',
  antesDespues: [
    ['Resume este informe.', 'Te adjunto el informe de absentismo del tercer trimestre (12 páginas). Lo presentaré en 5 minutos al comité de planta, que quiere saber si debe reforzar algún turno. Resume en 5 puntos lo que afecta a esa decisión, con la cifra y la página de donde sale cada una. Si algo no consta en el informe, dilo.', 'Contexto y criterio: qué decisión apoya el resumen'],
    ['Analiza estos datos.', 'Adjunto la exportación de People Connect de altas y bajas de 2026, anonimizada (departamento, fecha de alta, fecha de baja, motivo). Calcula la rotación por departamento y trimestre, explica la fórmula que usas y avísame de fechas incoherentes antes de calcular. Entrega una tabla y tres conclusiones.', 'Material descrito, fórmula visible y qué hacer ante datos raros'],
    ['Escribe una oferta para analista.', 'Redacta una oferta para Analista de People Analytics (Barcelona, híbrido, reporta a la Dirección de RR. HH.). Separa requisitos imprescindibles (SQL, Power BI) y valorables (Python). Tono directo, máximo 300 palabras y lenguaje inclusivo. Toma como modelo de tono la oferta adjunta.', 'Datos concretos y un ejemplo de tono en lugar de describirlo'],
  ],
  decision: { filas: [
    ['Es una pregunta o una tarea sencilla', 'Petición corta: una o dos frases con la tarea y el formato.'],
    ['Hay material y un resultado concreto', 'Petición media: un párrafo con contexto, pasos numerados y formato.'],
    ['Hay muchas reglas o varios archivos', 'Petición por secciones (lección 02.4) y pide un plan antes de producir.'],
    ['No sabes bien qué quieres', 'Pide primero opciones o preguntas: «propón tres enfoques» o «hazme las preguntas que necesites».'],
    ['Repites el mismo contexto cada día', 'No es trabajo de la petición: llévalo a tus instrucciones o a un proyecto (módulo 03).'],
  ] },
  alarma: 'si tu petición no pasa la prueba del compañero (alguien capaz pero sin contexto se confundiría), Claude rellenará los huecos con suposiciones y el resultado parecerá correcto sin serlo.',
  errores: [
    ['Pedir sin decir para qué es.', 'Empieza por el objetivo y por quién lo va a leer.'],
    ['Verbos vagos: «mira», «haz algo con», «info sobre».', 'Un verbo y un entregable: «compara en una tabla…».'],
    ['Describir un documento en lugar de adjuntarlo.', 'Adjunta el material; describe solo lo que no está en él.'],
    ['Poner la pregunta antes de un documento largo.', 'Documento primero, pregunta al final.'],
    ['Pedirlo todo en un mensaje enorme.', 'Divide: primero el plan o el índice, después cada parte.'],
  ],
  practica: [
    ['Audita tres peticiones tuyas', 'Busca tres peticiones que hiciste esta semana. Marca qué piezas tenían y cuál faltaba en la que peor salió.', 10],
    ['Reescribe la peor', 'Rehazla con la plantilla de las cinco piezas, ábrela en una conversación nueva y compara los dos resultados.', 10],
    ['Pasa la prueba del compañero', 'Antes de enviar tu próxima petición importante, usa la plantilla «Prueba del compañero nuevo» y añade lo que Claude diga que falta.', 5],
  ],
  esencial: {
    resumen: [
      'Cinco piezas: contexto, tarea, formato, material y límites.',
      'La que más se olvida es el contexto: para quién es y para qué.',
      'Adjunta en lugar de describir; con documentos largos, la pregunta al final.',
      'La extensión depende de la complejidad: corta, media o por secciones.',
    ],
    tabla: { titulo: 'Las cinco piezas de una petición', cab: ['Pieza', 'Pregunta que responde'], filas: [
      ['Contexto', '¿Para qué es, para quién y qué hay detrás?'], ['Tarea', '¿Qué verbo y qué entregable?'], ['Formato', '¿Qué extensión, estructura, tono y archivo?'],
      ['Material', '¿Con qué datos, documentos o ejemplos trabaja?'], ['Límites', '¿Qué no debe hacer y cuándo debe preguntar?'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Petición de cinco piezas', uso: 'Para cualquier tarea con un resultado concreto.',
        texto: 'CONTEXTO: [para qué es, quién lo leerá, qué hay detrás]\nTAREA: [verbo + entregable concreto]\nFORMATO: [extensión, estructura, tono, tipo de archivo]\nMATERIAL: [adjunto X / datos pegados abajo]\nLÍMITES: [qué no debe hacer o incluir]\n\nAntes de empezar, hazme las preguntas que necesites.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Prueba del compañero nuevo', uso: 'Pégala justo después de tu petición para que Claude detecte los huecos antes de empezar.',
        texto: 'Antes de hacer nada: lee mi petición como la leería un compañero capaz que acaba de llegar y no conoce mi trabajo. Dime qué información te falta o qué podrías interpretar de varias maneras. No empieces la tarea todavía.' },
    ],
  },
  repaso: [
    ['¿Qué pieza se olvida más y por qué importa?', 'El contexto (para quién y para qué). Con él, Claude decide bien en los casos que no has previsto; sin él, supone.'],
    ['Tienes un informe de 40 páginas y una pregunta. ¿En qué orden los pones?', 'Primero el documento y la pregunta al final: la guía de Anthropic indica que mejora la calidad con documentos largos.'],
    ['¿Qué decide si una petición debe ser corta o por secciones?', 'La complejidad de la tarea (reglas, material y pasos), no su importancia.'],
  ],
  masAlla: [
    ['Por qué funciona explicar el porqué', 'La guía de Anthropic pone un ejemplo: en lugar de prohibir los puntos suspensivos sin más, explicar que el texto lo leerá un sintetizador de voz. Con el motivo, Claude entiende la intención y la aplica también a casos parecidos que no habías mencionado.'],
    ['Los modelos recientes hacen lo que pides, no más', 'Siguen las instrucciones con mucha precisión. Si quieres que vaya más allá (más detalle, más opciones, propuestas que no has pedido), pídelo de forma explícita: no lo deducirá.'],
    ['Rol en una frase', 'Una frase al principio, como «Actúas como analista de People Analytics que prepara material para la dirección», orienta el enfoque y el tono. Lo verás a fondo en la lección 02.5.'],
  ],
  glosario: [
    ['Prompt', 'La petición que se le da al modelo: instrucciones, contexto y material.'],
    ['Contexto', 'Información sobre la situación: para qué es el resultado, para quién y qué hay detrás.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
  ],
};
