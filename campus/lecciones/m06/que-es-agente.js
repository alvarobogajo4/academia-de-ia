// Lección 06.1 · Qué es un agente (formato v5: solo datos)
// Fuentes: Anthropic «Building effective agents» y Claude Agent SDK overview (verificadas el 2026-11-23).
window.LECCIONES_V5['06-01'] = {
  id: '06-01', modulo: '06', orden: 1,
  titulo: 'Qué es un agente',
  subtitulo: 'Una llamada, un flujo o un agente: elegir el nivel de autonomía que la tarea necesita, y ni uno más',
  minutos: 20, minPractica: 25, dominios: ['D1'],
  aprender: [
    ['Distinguir los tres niveles', 'Una llamada al modelo, un flujo de trabajo con pasos fijos y un agente que decide sus propios pasos.'],
    ['Saber cuándo merece la pena un agente', 'Tareas abiertas cuyo número de pasos no se puede prever, a cambio de más coste, más latencia y errores que se acumulan.'],
    ['Poner los límites desde el diseño', 'Condición de parada, entorno de pruebas, permisos y puntos de revisión humana.'],
  ],
  idea: {
    texto: [
      'Anthropic llama <strong>sistemas agénticos</strong> a todo lo que combina un modelo con herramientas, y distingue dos tipos. En un <strong>flujo de trabajo</strong> (workflow), el código decide el camino: paso 1, paso 2, paso 3, siempre igual. En un <strong>agente</strong>, el modelo decide el camino: elige qué herramienta usar, mira el resultado y decide el siguiente paso, hasta terminar o llegar a un límite.',
      'La pieza básica de ambos es el <strong>modelo aumentado</strong>: un modelo con acceso a búsqueda, herramientas y memoria. La regla de la guía es clara: empieza por la solución más simple y añade complejidad solo cuando mejore el resultado. Muchas tareas se resuelven con una sola llamada bien preparada; un agente cambia coste y tiempo por capacidad, y eso solo compensa cuando el problema es abierto.',
    ],
    visual: { tipo: 'tabla', titulo: 'Tres niveles de autonomía', ancho: 640, cab: ['Nivel', 'Quién decide los pasos', 'Ejemplo en People Analytics'], filas: [
      ['Una llamada', 'Nadie: una petición, una respuesta', 'Resumir los comentarios abiertos de la encuesta de clima'],
      ['Flujo de trabajo', 'El código, con pasos fijos', 'Cada lunes: leer la exportación, calcular rotación, redactar el resumen y comprobar que cuadra'],
      ['Agente', 'El modelo, según lo que va encontrando', '«Averigua por qué sube la rotación en Logística»: decide qué cruzar, qué revisar y cuándo tiene la respuesta'],
    ] },
  },
  pasos: [
    ['Escribe la tarea en una frase', 'Si puedes enumerar los pasos de antemano, es un flujo de trabajo. Si los pasos dependen de lo que se vaya encontrando, puede ser un agente.'],
    ['Prueba primero lo más simple', 'Una llamada con buen contexto y ejemplos. Sube de nivel solo si el resultado no llega, y anota por qué.'],
    ['Define cuándo termina', 'Qué es «hecho» (con una comprobación) y un límite de seguridad: número máximo de pasos, tiempo o coste.'],
    ['Decide qué puede tocar', 'Herramientas mínimas, permisos que bloquean lo peligroso y datos de prueba antes que datos reales.'],
    ['Pon puntos de revisión', 'Dónde se para a pedirte confirmación: antes de borrar, enviar, publicar o cuando se bloquea.'],
  ],
  regla: 'usa <strong>el nivel más bajo que resuelva la tarea</strong>; un agente se gana su sitio cuando los pasos no se pueden prever.',
  antesDespues: [
    ['«Montemos un agente que haga el informe mensual de absentismo».',
     'El informe tiene siempre los mismos pasos: leer la exportación de People Connect, calcular la tasa por área, comparar con el mes anterior y redactar. Flujo de trabajo: más barato, más rápido y da lo mismo cada mes.',
     'Pasos previsibles → flujo, no agente'],
    ['Un agente con acceso a todas las carpetas compartidas y sin límite de pasos.',
     'Acceso solo a datos/trabajo (copias seudonimizadas), máximo 30 pasos, y confirmación antes de escribir fuera de salidas/.',
     'La autonomía se da con límites, no a cambio de ellos'],
  ],
  decision: { cab: ['Si la tarea…', 'Elige'], filas: [
    ['Se resuelve con una respuesta', 'Una llamada, con buen contexto y ejemplos.'],
    ['Tiene pasos fijos que se repiten', 'Flujo de trabajo: el código encadena los pasos y comprueba entre ellos.'],
    ['Tiene pasos que dependen de lo que se encuentra', 'Agente, con condición de parada y límites.'],
    ['Necesita resultados idénticos cada vez', 'Flujo de trabajo: el agente es menos predecible.'],
    ['Toca datos de personas o acciones que no se deshacen', 'Agente solo con permisos mínimos, datos de prueba primero y confirmación humana.'],
    ['Aún no sabes si funciona', 'Prototipo en un entorno aislado antes de darle acceso real.'],
  ] },
  alarma: 'en un agente los errores se acumulan: un dato mal leído en el paso 3 contamina todo lo que viene después. Por eso la guía de Anthropic recomienda probarlo mucho en un entorno aislado y con barreras antes de dejarlo trabajar solo.',
  errores: [
    ['Usar un agente para una tarea de pasos fijos.', 'Flujo de trabajo: más barato, rápido y predecible.'],
    ['Agente sin condición de parada.', '«Hecho» con su comprobación y un máximo de pasos.'],
    ['Darle todas las herramientas «por si acaso».', 'Solo las que la tarea necesita.'],
    ['Probarlo directamente con datos reales.', 'Entorno aislado y datos ficticios primero.'],
    ['No ver qué ha decidido en cada paso.', 'Que muestre su plan y sus pasos: la transparencia es un principio de diseño.'],
  ],
  practica: [
    ['Clasifica tus tareas', 'Elige cinco tareas de tu semana y clasifica cada una: llamada, flujo o agente. Justifica cada una en una línea.', 10],
    ['Baja un nivel', 'De las que marcaste como agente, ¿alguna se resuelve con un flujo? Escribe sus pasos fijos.', 5],
    ['Diseña los límites de tu primer agente', 'Para una tarea que sí sea de agente, rellena la ficha de diseño: objetivo, cuándo termina, herramientas, qué no puede tocar y cuándo te pregunta.', 10],
  ],
  esencial: {
    resumen: [
      'Sistema agéntico = modelo + herramientas. Flujo: el código decide los pasos. Agente: los decide el modelo.',
      'Empieza por lo más simple; sube de nivel solo si mejora el resultado.',
      'Un agente compensa en tareas abiertas; cuesta más, tarda más y sus errores se acumulan.',
      'Diseño: condición de parada, herramientas mínimas, entorno aislado, revisión humana y pasos visibles.',
    ],
    tabla: { titulo: 'Qué nivel elegir', cab: ['Tarea', 'Nivel'], filas: [
      ['Una respuesta', 'Llamada'], ['Pasos fijos', 'Flujo de trabajo'], ['Pasos imprevisibles', 'Agente'], ['Resultado idéntico siempre', 'Flujo de trabajo'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de diseño de un agente', uso: 'Antes de montar cualquier agente.',
        texto: 'Objetivo: [qué debe conseguir, en una frase]\n¿Por qué no basta un flujo?: [qué pasos no se pueden prever]\nTermina cuando: [resultado + cómo se comprueba]\nLímite de seguridad: [máx. pasos / tiempo / coste]\nHerramientas: [solo las necesarias]\nNo puede tocar: [carpetas, datos, acciones]\nMe pregunta antes de: [borrar, enviar, publicar, cuando se bloquea]\nSe prueba en: [entorno aislado con datos ficticios]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo a un agente con límites', uso: 'Para delegar una tarea abierta en Claude Code o Cowork.',
        texto: 'Objetivo: [qué quiero saber o conseguir].\nContexto: [de dónde salen los datos, qué significa cada campo].\nTrabaja solo con [carpeta]; no modifiques [originales].\nAntes de empezar, enséñame tu plan en pasos.\nPara y pregúntame si [condición de bloqueo] o antes de [acción irreversible].\nHas terminado cuando [criterio comprobable]; enséñame la evidencia.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un flujo de trabajo de un agente?', 'En el flujo, el código fija los pasos; en el agente, el modelo decide los pasos según lo que va encontrando.'],
    ['¿Cuándo compensa un agente?', 'En tareas abiertas cuyo número de pasos no se puede prever, y cuando hay confianza y límites para dejarle decidir.'],
    ['¿Qué tres principios propone Anthropic para diseñar agentes?', 'Mantener el diseño simple, hacer visibles sus pasos de planificación y cuidar la interfaz con sus herramientas (documentarlas y probarlas).'],
  ],
  masAlla: [
    ['El modelo aumentado', 'La pieza de partida de todo sistema agéntico: un modelo que puede buscar, usar herramientas y recordar. El propio modelo decide qué buscar, qué herramienta usar y qué guardar. MCP es una de las formas de conectarle herramientas (lo verás en el módulo 04).'],
    ['La «verdad del entorno»', 'Un agente funciona porque en cada paso recibe un resultado real: la salida de un comando, el contenido de un archivo, una prueba que pasa o falla. Sin esas señales no sabe si va bien. Por eso un agente sin forma de comprobar su trabajo es un agente a ciegas.'],
    ['Dónde los vas a encontrar', 'Claude Code es un agente que trabaja en tu ordenador. El Claude Agent SDK ofrece ese mismo bucle de agente, sus herramientas y su gestión del contexto como librería para construir los tuyos. En la API también puedes escribir tú el bucle. Lo verás en las lecciones 06.3 y 07.A1.'],
    ['Frameworks, con cuidado', 'La guía recomienda empezar con la API directamente: muchos patrones son pocas líneas. Un framework ahorra código, pero puede ocultar qué se envía al modelo y complicar encontrar errores.'],
  ],
  glosario: [
    ['Sistema agéntico', 'Cualquier combinación de modelo y herramientas: incluye flujos de trabajo y agentes.'],
    ['Flujo de trabajo', 'Sistema en el que el código fija los pasos y el modelo resuelve cada uno.'],
    ['Agente', 'Sistema en el que el modelo decide sus pasos y qué herramientas usar hasta terminar.'],
    ['Condición de parada', 'Regla que dice cuándo termina el agente: tarea comprobada o límite de pasos, tiempo o coste.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Agent SDK · Overview', 'https://code.claude.com/docs/en/agent-sdk/overview'],
  ],
};
