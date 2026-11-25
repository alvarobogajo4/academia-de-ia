// Lección 02.5 · Ejemplos, rol y razonamiento (formato v5: solo datos)
window.LECCIONES_V5['02-03'] = {
  id: '02-03', modulo: '02', orden: 5,
  titulo: 'Ejemplos, rol y razonamiento',
  subtitulo: 'Tres palancas para guiar el resultado cuando las instrucciones no bastan',
  minutos: 15, minPractica: 20, dominios: ['D3'],
  aprender: [
    ['Dar ejemplos que guían', 'Que Claude imite el tono y la estructura sin copiar el contenido.'],
    ['Asignar un rol útil', 'Una frase con puesto, público y criterio, no un adorno.'],
    ['Pedir razonamiento con cabeza', 'Cuándo pedir que analice antes de concluir y cuándo subir o bajar el esfuerzo.'],
  ],
  idea: {
    texto: [
      'Las instrucciones describen; los ejemplos enseñan. La guía de Anthropic los señala como una de las formas más fiables de orientar el formato, el tono y la estructura, siempre que sean relevantes, variados y estén separados del resto (por ejemplo, entre etiquetas). Recomienda de tres a cinco.',
      'El rol orienta el enfoque: una sola frase sobre quién responde y para quién cambia qué considera importante. Y el razonamiento sirve cuando la tarea es un análisis o una decisión: pedir que ordene los hechos antes de concluir reduce los saltos lógicos.',
    ],
    visual: { tipo: 'tarjetas', titulo: 'Qué palanca usar según lo que falla', items: [
      ['Ejemplos', 'Falla la forma: tono, estructura o extensión.', '2-3 ejemplos variados y qué imitar'],
      ['Rol', 'Falla el enfoque: respuesta genérica, sin criterio.', 'Puesto + público + criterio'],
      ['Razonamiento', 'Falla la lógica: concluye sin justificar o se equivoca.', 'Hechos primero, conclusión después'],
    ] },
  },
  pasos: [
    ['Diagnostica qué falla', 'Forma (ejemplos), enfoque (rol) o lógica (razonamiento). Usar las tres a la vez para todo alarga la petición sin mejorarla.'],
    ['Ejemplos: variados y con instrucción', 'Dos o tres, distintos entre sí, entre etiquetas. Di qué imitar («el tono y la extensión») y qué no («no el contenido»). Con un solo ejemplo, tenderá a copiarlo.'],
    ['Rol: una frase con tres datos', 'Puesto, público y criterio: «Actúas como responsable de formación que revisa planes antes de aprobar presupuesto». Sin superlativos.'],
    ['Razonamiento: ordena el análisis', 'Pide primero los hechos, después la interpretación, y que los separe. Para decisiones, que termine con una recomendación clara.'],
    ['Ajusta el esfuerzo', 'En Claude puedes elegir cuánto razona antes de responder (el esfuerzo). Súbelo si la respuesta se queda corta en tareas difíciles; bájalo en tareas sencillas para ir más rápido y gastar menos.'],
  ],
  regla: '<strong>instrucción para el qué, ejemplo para el cómo.</strong> Si no consigues describir el tono que quieres, no lo describas: enséñalo.',
  antesDespues: [
    ['Escribe los mensajes de bienvenida con un tono cálido.',
     'Escribe mensajes de bienvenida para nuevas incorporaciones. Imita el tono y la extensión de estos ejemplos, no su contenido:\n<ejemplos>\n<ejemplo>[mensaje real 1, de Operaciones]</ejemplo>\n<ejemplo>[mensaje real 2, de Finanzas]</ejemplo>\n</ejemplos>',
     'Ejemplos variados, separados y con qué imitar'],
    ['Dime si este plan de formación está bien.',
     'Actúas como responsable de formación que revisa planes antes de aprobar presupuesto. Revisa el plan adjunto: primero enumera los hechos (coste, horas, público), después tu valoración, separando ambas cosas. Termina con: aprobar, aprobar con cambios o rechazar.',
     'Rol con criterio + hechos antes que valoración + decisión'],
    ['Eres el mejor experto mundial en RR. HH. con 30 años de experiencia.',
     'Actúas como HR Business Partner que prepara una conversación difícil con un mando intermedio. El objetivo es que el mando entienda el impacto de su estilo en el equipo.',
     'Un rol útil dice qué hace y para quién, no cuánto sabe'],
  ],
  decision: { filas: [
    ['El formato o el tono no son los que quieres', 'Añade dos o tres ejemplos y di qué imitar.'],
    ['Copia los ejemplos casi literalmente', 'Hazlos más variados y escribe «imita el tono, no el contenido».'],
    ['La respuesta es genérica, sin criterio', 'Añade un rol con puesto, público y criterio.'],
    ['Concluye sin justificar o se equivoca al analizar', 'Pide hechos primero, interpretación después; o sube el esfuerzo.'],
    ['Tarda o razona de más en algo sencillo', 'Baja el esfuerzo o usa un modelo más ligero.'],
    ['Necesitas el mismo estilo en muchas peticiones', 'Guarda los ejemplos en un proyecto o en una skill (módulo 03).'],
  ] },
  errores: [
    ['Dar un solo ejemplo.', 'Dos o tres, distintos entre sí.'],
    ['Rol de adorno («el mejor experto del mundo»).', 'Puesto, público y criterio en una frase.'],
    ['Pedir razonamiento para todo.', 'Solo en análisis y decisiones; en lo sencillo, sobra.'],
    ['Ejemplos con datos reales de personas.', 'Anonimízalos antes de usarlos.'],
    ['Mezclar ejemplos y material sin separar.', 'Cada ejemplo entre etiquetas.'],
  ],
  practica: [
    ['Crea tu banco de ejemplos', 'Reúne tres ejemplos buenos de un documento que repites (ofertas, comunicados, informes), anonimízalos y guárdalos para reutilizarlos.', 10],
    ['Prueba con y sin rol', 'Haz la misma petición dos veces, sin rol y con un rol de una frase. Compara qué cambia en el enfoque.', 5],
    ['Separa hechos e interpretación', 'Pide un análisis de un documento tuyo con hechos y valoración separados. Comprueba que los hechos están en el documento.', 5],
  ],
  esencial: {
    resumen: [
      'Ejemplos para la forma, rol para el enfoque, razonamiento para la lógica.',
      'De tres a cinco ejemplos, variados y entre etiquetas; di qué imitar.',
      'Rol en una frase: puesto, público y criterio.',
      'En análisis: hechos primero, interpretación después. Ajusta el esfuerzo a la dificultad.',
    ],
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Petición con ejemplos', uso: 'Cuando el tono o la estructura importan más que describirlos.',
        texto: '[Tarea].\nImita [el tono / la estructura / la extensión] de estos ejemplos, no su contenido:\n<ejemplos>\n<ejemplo>[ejemplo 1]</ejemplo>\n<ejemplo>[ejemplo 2, distinto del primero]</ejemplo>\n<ejemplo>[ejemplo 3]</ejemplo>\n</ejemplos>' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Rol útil en una frase', uso: 'Al principio de la petición o en las instrucciones del proyecto.',
        texto: 'Actúas como [puesto] que [qué hace y para quién], y tu criterio principal es [qué valoras al decidir].' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Hechos antes que conclusiones', uso: 'Análisis, revisiones y decisiones.',
        texto: 'Analiza [material] en este orden:\n1. Hechos: lo que dice el material, con la referencia de dónde sale.\n2. Interpretación: tu valoración, marcada como tal.\n3. Recomendación: [opciones posibles], con el motivo principal.\nSi falta información para decidir, dilo en lugar de suponerla.' },
    ],
  },
  repaso: [
    ['La respuesta tiene buen contenido pero el tono no es el vuestro. ¿Qué palanca usas?', 'Ejemplos: dos o tres reales y variados, diciendo que imite el tono y no el contenido.'],
    ['¿Qué tres datos debe tener un rol útil?', 'Puesto, público y criterio: qué hace, para quién y qué valora al decidir.'],
    ['¿Cuándo bajarías el esfuerzo?', 'En tareas sencillas (reescribir, formatear, dudas puntuales): responde antes y consume menos.'],
  ],
  masAlla: [
    ['Claude puede ayudarte con los ejemplos', 'La guía de Anthropic sugiere pedirle a Claude que evalúe si tus ejemplos son relevantes y variados, o que genere más a partir de los tuyos. Revisa siempre que no introduzca patrones que no quieres.'],
    ['Ejemplos de razonamiento', 'Además de ejemplos del resultado, puedes dar ejemplos del proceso: un caso resuelto con el problema, el método y la respuesta. Sirve para tareas de análisis que repites con el mismo método.'],
    ['Pedir que verifique, con medida', 'Pedir que revise su propio trabajo ayuda en cálculos y código. Con los modelos más recientes, pedir comprobaciones en exceso puede alargar la respuesta sin mejorarla: una comprobación concreta vale más que «revísalo todo varias veces».'],
  ],
  glosario: [
    ['Ejemplos (few-shot)', 'Casos del resultado esperado que se incluyen en la petición para guiar forma y tono.'],
    ['Rol', 'Frase que indica desde qué puesto, para quién y con qué criterio responde Claude.'],
    ['Esfuerzo', 'Ajuste de cuánto razona Claude antes de responder; más esfuerzo, más calidad en tareas difíciles y más consumo.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
  ],
};
