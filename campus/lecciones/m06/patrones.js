// Lección 06.2 · Patrones de agentes (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuente: Anthropic «Building effective agents» (verificada el 2026-11-25).
window.LECCIONES_V5['06-02'] = {
  id: '06-02', modulo: '06', orden: 2,
  titulo: 'Patrones de agentes',
  subtitulo: 'Cinco formas probadas de combinar llamadas al modelo antes de dar autonomía total',
  minutos: 30, minPractica: 50, dominios: ['D1'],
  aprender: [
    ['Reconocer los cinco patrones', 'Encadenar, enrutar, paralelizar, orquestar trabajadores y evaluar-optimizar.'],
    ['Elegir el patrón por la forma de la tarea', 'Pasos en serie, tipos de entrada distintos, partes independientes o calidad que se itera.'],
    ['Combinarlos sin complicarse', 'Empezar por el más simple y añadir piezas solo cuando el resultado lo pida.'],
  ],
  idea: {
    texto: [
      'Entre una sola llamada y un agente autónomo hay un terreno intermedio enorme: los <strong>flujos de trabajo</strong>. La guía de Anthropic describe cinco patrones que aparecen una y otra vez en sistemas que funcionan en producción. Todos usan el mismo ladrillo (un modelo con herramientas) y se diferencian en <strong>quién decide el orden</strong> y <strong>cómo se reparte el trabajo</strong>.',
      'Saber nombrarlos te da vocabulario de arquitecto: cuando alguien pide «un agente», a menudo lo que necesita es una cadena con una comprobación en medio, o un enrutador que mande cada consulta al especialista adecuado.',
    ],
    visual: { tipo: 'tabla', titulo: 'Los cinco patrones', ancho: 680, cab: ['Patrón', 'Cómo funciona', 'Úsalo cuando'], filas: [
      ['Encadenar (prompt chaining)', 'Cada paso usa la salida del anterior; entre pasos puede haber una comprobación en código', 'La tarea se parte en pasos fijos y claros'],
      ['Enrutar (routing)', 'Una primera llamada clasifica la entrada y la manda a un tratamiento especializado', 'Llegan entradas de tipos distintos que se tratan mejor por separado'],
      ['Paralelizar', 'Por secciones (partes independientes a la vez) o por votación (la misma tarea varias veces)', 'Hay partes independientes, o quieres más confianza en una decisión'],
      ['Orquestador y trabajadores', 'Un modelo central parte la tarea sobre la marcha y reparte a trabajadores', 'No sabes de antemano qué subtareas habrá'],
      ['Evaluador-optimizador', 'Uno genera, otro evalúa con criterios y se repite hasta cumplirlos', 'Hay criterios claros y la iteración mejora el resultado'],
    ] },
  },
  pasos: [
    ['Dibuja la tarea', 'Escribe los pasos en cajas. Si van en fila, es una cadena; si hay un «depende de qué llega», es un enrutador.'],
    ['Busca lo independiente', 'Las partes que no dependen unas de otras (áreas, países, encuestas) se pueden hacer en paralelo.'],
    ['Decide si los pasos se conocen', 'Si no puedes enumerarlos antes de empezar, necesitas un orquestador que los decida.'],
    ['Pon una puerta entre pasos', 'Una comprobación en código (el total cuadra, el JSON es válido) antes de seguir evita arrastrar errores.'],
    ['Añade evaluación solo si hay criterios', 'Un evaluador sin criterios escritos solo gasta. Escribe la lista de comprobación antes.'],
  ],
  regla: 'elige el patrón por <strong>la forma de la tarea</strong>, no por lo sofisticado que suena.',
  resuelto: {
    titulo: 'El flujo de revisión de las ofertas de empleo antes de publicarlas',
    situacion: 'Selección publica unas 20 ofertas al mes. Cada una sale de la ficha del puesto y la revisan dos personas: que los requisitos coincidan con la ficha, que no pida nada que discrimine (edad, sexo, nacionalidad sin motivo) y que incluya la retribución inicial del puesto y el convenio aplicable, que el Real Decreto-ley 39/2026 obliga a poner en las ofertas (lección 08.6). Te piden «un agente que lo haga». Las fichas de práctica son ficticias.',
    decisiones: [
      ['¿Agente o flujo?', 'Flujo. Los pasos se conocen de antemano y siempre son los mismos, así que una cadena fija es más barata, más predecible y más fácil de auditar que un agente que decide qué hacer. Y es una tarea de selección: cuanto más predecible, mejor.'],
      ['¿Qué patrón lleva cada parte?', 'Cadena: redactar desde la ficha → comprobar → revisar el lenguaje → publicar. La revisión de lenguaje discriminatorio va por votación: tres revisiones independientes, y si cualquiera marca algo, pasa a una persona. Un falso «todo bien» sale más caro que una revisión de más.'],
      ['¿Dónde pongo puertas en código?', 'Tras redactar: la oferta tiene los campos obligatorios, la retribución inicial coincide con la de la ficha, figura el convenio aplicable y cada requisito aparece en la ficha. Si falla, no sigue. No hace falta un modelo para comparar dos cifras.'],
      ['¿Evaluador-optimizador?', 'Sí, para la claridad del texto, porque hay criterios escritos (lenguaje llano, menos de 400 palabras, funciones antes que requisitos) y como máximo 3 vueltas. Si no aprueba, va a una persona con la lista de fallos.'],
      ['¿Qué no automatizo?', 'La publicación (la aprueba una persona) y cualquier decisión sobre candidatos: elegir o descartar personas es un uso de alto riesgo según el reglamento europeo de IA (lección 08.2), y queda fuera de este flujo.'],
    ],
    resultado: { nombre: 'Diseño del flujo · revisión de ofertas de empleo',
      texto: '1. REDACTAR (modelo) · entrada: ficha del puesto → borrador de oferta en formato fijo\n   PUERTA (código): campos obligatorios presentes · retribución inicial = la de la ficha · convenio aplicable presente · cada requisito existe en la ficha → si falla, vuelve con el motivo\n2. REVISAR LENGUAJE (modelo, votación ×3) · ¿pide algo por edad, sexo, nacionalidad, estado civil o salud sin relación con el puesto?\n   Si una de las tres revisiones marca algo → a una persona de Selección con la frase marcada\n3. MEJORAR CLARIDAD (evaluador-optimizador, máximo 3 vueltas) · criterios: lenguaje llano · menos de 400 palabras · funciones antes que requisitos · sin siglas internas\n   Si no aprueba en 3 vueltas → a una persona con la lista de fallos\n4. APROBAR Y PUBLICAR (persona) · ve la oferta, las tres revisiones y el resultado de la puerta\nFuera del flujo: cribado y valoración de candidaturas (alto riesgo, lección 08.2)\nMedición: % de ofertas que pasan sin intervención, ofertas marcadas por lenguaje, tiempo de la ficha a la publicación' },
    clave: 'se pidió «un agente» y la respuesta experta es una cadena con una puerta en código, una votación donde equivocarse sale caro y un evaluador con límite de vueltas. Cada pieza tiene un motivo, y la decisión sobre personas queda fuera.',
  },
  antesDespues: [
    ['Un único prompt enorme: «lee los 400 comentarios de la encuesta, clasifícalos, resume cada área y redacta el informe».',
     'Cadena con puertas: 1) clasificar cada comentario por tema (en paralelo por lotes); 2) comprobar en código que los 400 tienen tema; 3) resumir por área; 4) redactar. Cada paso se revisa por separado.',
     'Partir en pasos permite comprobar entre ellos'],
    ['Todas las consultas del buzón de RR. HH. van al mismo prompt genérico.',
     'Enrutador: una llamada clasifica (nómina, vacaciones, formación, otra) y cada tipo va a un prompt con sus instrucciones y su documentación.',
     'Cada tipo de entrada, su especialista'],
  ],
  decision: { cab: ['Si la tarea…', 'Patrón'], filas: [
    ['Tiene pasos fijos en orden', 'Encadenar, con comprobaciones entre pasos.'],
    ['Recibe entradas de tipos distintos', 'Enrutar a tratamientos especializados.'],
    ['Tiene partes independientes', 'Paralelizar por secciones.'],
    ['Es una decisión delicada (¿hay sesgo en esta oferta?)', 'Paralelizar por votación: varias revisiones y comparar.'],
    ['No se sabe qué subtareas tendrá', 'Orquestador y trabajadores.'],
    ['Tiene criterios de calidad claros', 'Evaluador-optimizador, con un número máximo de vueltas.'],
  ] },
  alarma: 'cada patrón añade llamadas, coste y tiempo. Si una sola llamada bien preparada da el resultado, no añadas patrones: la guía insiste en empezar por lo simple.',
  errores: [
    ['Un prompt gigante para una tarea de varios pasos.', 'Cadena: un paso por llamada y comprobación entre pasos.'],
    ['Orquestador para pasos que ya conoces.', 'Una cadena fija es más barata y predecible.'],
    ['Evaluador sin criterios escritos.', 'Lista de comprobación concreta antes de iterar.'],
    ['Bucle de mejora sin límite.', 'Máximo de vueltas (por ejemplo, 3).'],
    ['Paralelizar partes que dependen entre sí.', 'Solo lo independiente va en paralelo.'],
  ],
  practica: [
    ['Nombra el patrón', 'Toma tres procesos de tu área (informe mensual, buzón de consultas, revisión de ofertas) y di qué patrón encaja en cada uno y por qué.', 10],
    ['Dibuja una cadena con puertas', 'Para tu informe más repetido, escribe los pasos y qué comprobación en código pondrías entre cada uno.', 10],
    ['Escribe los criterios del evaluador', 'Para un texto que generas a menudo (comunicado, resumen), escribe 5 criterios comprobables.', 5],
  ],
  entregable: {
    titulo: 'El diseño del flujo de un proceso tuyo',
    enunciado: 'Elige un proceso de tu trabajo que alguien quiera «automatizar con un agente» (las consultas de vacaciones y permisos, las cartas de cambio de condiciones, el informe mensual, la revisión de ofertas) y diseña su flujo con los patrones de la lección, como en el ejemplo. No hace falta construirlo. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El flujo paso a paso, con el patrón de cada parte y por qué.',
      'Las puertas en código y los puntos donde decide una persona.',
      'Lo que queda fuera del flujo y cómo medirás si funciona.',
    ],
    rubrica: [
      ['Elección del patrón', 'Un agente autónomo o un prompt gigante sin justificar.', 'El patrón más simple que encaja con la forma de cada parte.', 'Y explica qué patrón más complejo descartó y por qué.'],
      ['Puertas', 'Ninguna comprobación entre pasos.', 'Comprobaciones en código donde hay una respuesta exacta.', 'Y cada puerta dice qué pasa si falla (vuelve, para o va a una persona).'],
      ['Evaluación y votación', 'Evaluador sin criterios o bucle sin límite.', 'Criterios escritos y límite de vueltas.', 'Y usa votación solo donde un error sale caro, con el motivo.'],
      ['Personas', 'No hay ninguna o están en todos los pasos.', 'Una persona aprueba lo que sale fuera y lo que el flujo no resuelve.', 'Y lo que afecta a decisiones sobre personas queda fuera, con su motivo.'],
      ['Medición', 'Sin indicadores.', 'Indicadores de calidad y de tiempo.', 'Y un criterio para decidir si una pieza sobra.'],
    ],
    revisar: 'Actúa como un arquitecto de sistemas de IA que prefiere siempre la solución más simple que funciona. Evalúa el diseño de mi flujo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<flujo>\n[pega aquí el proceso y el diseño completo del flujo]\n</flujo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi diseño que lo justifique y una mejora concreta.\nDime también qué pieza quitarías y qué riesgo no he cubierto.\nNo rediseñes el flujo: señala.',
  },
  esencial: {
    resumen: [
      'Cinco patrones: encadenar, enrutar, paralelizar, orquestador-trabajadores y evaluador-optimizador.',
      'Pasos conocidos → cadena; tipos de entrada → enrutador; partes independientes → paralelo.',
      'Subtareas imprevisibles → orquestador; criterios claros → evaluador con límite de vueltas.',
      'Comprobaciones en código entre pasos para no arrastrar errores.',
    ],
    tabla: { titulo: 'Patrón según la tarea', cab: ['Forma de la tarea', 'Patrón'], filas: [
      ['Pasos en fila', 'Encadenar'], ['Tipos de entrada', 'Enrutar'], ['Partes independientes', 'Paralelizar'], ['Subtareas desconocidas', 'Orquestador'], ['Calidad iterable', 'Evaluador-optimizador'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'sistema', nombre: 'Paso de una cadena', uso: 'Cada eslabón de una cadena: una tarea, una salida comprobable.',
        texto: 'Paso [n] de [total]: [qué hace este paso].\nEntrada: la salida del paso anterior, entre <entrada></entrada>.\nDevuelve solo [formato exacto, p. ej. JSON con campos …].\nSi la entrada no permite hacer el paso, devuelve {"error": "[motivo]"} y no inventes.\n<entrada>\n[salida del paso anterior]\n</entrada>' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Enrutador de consultas', uso: 'Primera llamada que decide a qué especialista va cada entrada.',
        texto: 'Clasifica esta consulta en una sola categoría: nómina, vacaciones, formación, datos personales u otra.\nDevuelve solo JSON: {"categoria": "...", "confianza": "alta|media|baja"}.\nSi dudas entre dos, elige «otra» y confianza baja: la revisará una persona.\n<consulta>\n[texto]\n</consulta>' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Evaluador con criterios', uso: 'Para revisar un borrador antes de la siguiente vuelta.',
        texto: 'Evalúa el borrador con estos criterios. Para cada uno: cumple / no cumple y por qué, citando el fragmento.\n1. [criterio comprobable]\n2. [criterio comprobable]\n3. [criterio comprobable]\nTermina con: APROBADO si cumple todos; si no, la lista de cambios concretos.\n<borrador>\n[texto]\n</borrador>' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un orquestador-trabajadores de la paralelización por secciones?', 'En la paralelización, las partes se definen de antemano; en el orquestador, el modelo decide las subtareas sobre la marcha.'],
    ['¿Para qué sirve una comprobación entre pasos de una cadena?', 'Para detectar un error en un paso antes de que contamine los siguientes.'],
    ['¿Qué necesita un evaluador-optimizador para funcionar?', 'Criterios claros y comprobables, y un límite de vueltas.'],
  ],
  masAlla: [
    ['Votación para decisiones delicadas', 'Ejecutar la misma revisión varias veces (o con enfoques distintos) y comparar reduce el riesgo de que un único fallo decida. Encaja en revisiones de sesgo o de datos personales, donde un falso «todo bien» sale caro.'],
    ['Los patrones se combinan', 'Un sistema real suele ser un enrutador que manda a cadenas, alguna con un paso en paralelo y un evaluador al final. Empieza por una pieza, mide y añade la siguiente solo si mejora.'],
    ['De patrón a agente', 'El agente es el último escalón: el modelo decide los pasos en un bucle con herramientas. Si un orquestador con trabajadores ya resuelve la tarea, no necesitas más autonomía.'],
  ],
  glosario: [
    ['Encadenar', 'Dividir una tarea en pasos donde cada uno usa la salida del anterior.'],
    ['Enrutar', 'Clasificar la entrada y enviarla al tratamiento especializado que le corresponde.'],
    ['Orquestador', 'Modelo que divide una tarea en subtareas y las reparte a trabajadores.'],
    ['Evaluador-optimizador', 'Bucle en el que un modelo genera y otro evalúa con criterios hasta cumplirlos.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['EUR-Lex · Directiva (UE) 2023/970 de transparencia retributiva (artículo 5)', 'https://eur-lex.europa.eu/eli/dir/2023/970/oj'],
    ['BOE · Real Decreto-ley 39/2026 (artículo tercero: ofertas de empleo)', 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24121'],
  ],
};
