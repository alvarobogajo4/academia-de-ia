// Guía del módulo 01 (formato v7, 2026-11-27): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
// Diagnóstico: una pregunta por lección del recorrido (campo l = id de la lección).
window.GUIAS_MODULO['01'] = {
  porque: [
    'Este módulo es la base de todo el máster. Quien entiende cómo funciona un modelo de lenguaje sabe cuándo fiarse, cuánto cuesta, qué darle y dónde usarlo. Quien no lo entiende, usa la IA a ciegas: se cree cifras inventadas, llena conversaciones hasta que fallan o compra proyectos que no necesita.',
    'Al terminarlo no serás programador, pero hablarás de IA con el criterio y el vocabulario de un arquitecto: tokens, ventana de contexto, alucinación, anclaje en fuentes, conjunto de evaluación, RAG. Es lo que te permite defender una decisión ante Informática, ante un proveedor o ante dirección.',
  ],
  caso: 'Ocho situaciones de un departamento de RR. HH. que acaba de adoptar Claude: tres peticiones de una mañana, una cifra de rotación inventada, el coste de clasificar la encuesta de clima, una conversación de tres horas que se contamina, la elección de modelo para el año, las preguntas frecuentes sobre permisos, la guía de herramientas del equipo y la propuesta de un proveedor de «entrenar un modelo».',
  requisitos: [
    'Ninguno técnico: el módulo empieza desde cero.',
    'Tener acceso a Claude (claude.ai o la versión de tu empresa) para hacer los ejercicios.',
    'Tener a mano una exportación del sistema de RR. HH. para crear una copia ficticia con la misma forma.',
  ],
  diagnostico: [
    { l: '01-00', p: 'Necesitas unir doce CSV mensuales de altas en un Excel con totales. ¿Cómo se lo pides a Claude?',
      o: ['Como una pregunta, pegando los archivos y «únemelos»', 'Como encargo a un agente sobre una carpeta con copias (Claude con acceso a la carpeta o Claude Code)', 'En un flujo de Power Automate', 'A mano en Excel'], c: 1 },
    { l: '01-01', p: 'Preguntas a Claude la rotación de tu empresa sin darle datos y responde «en torno al 14 %». ¿Qué ha pasado?',
      o: ['Ha consultado los sistemas de la empresa', 'Ha generado una cifra plausible sin base en tus datos', 'Ha buscado en internet', 'Ha usado datos públicos de tu empresa'], c: 1 },
    { l: '01-02', p: '¿Qué ocupa la ventana de contexto de Claude?',
      o: ['Solo tus mensajes', 'Tus mensajes y los archivos', 'Todo: instrucciones, mensajes, archivos, herramientas y la respuesta', 'Solo la respuesta'], c: 2 },
    { l: '01-03', p: 'Una conversación larga empieza a mezclar datos de tareas anteriores. ¿Qué haces?',
      o: ['Darle más contexto para que se aclare', 'Pedir un resumen del estado y seguir en una conversación nueva', 'Cambiar a un modelo más potente', 'Repetir la instrucción en mayúsculas'], c: 1 },
    { l: '01-04', p: 'Vas a clasificar 5.000 comentarios con categorías cerradas. ¿Cómo eliges el modelo?',
      o: ['El más potente, por seguridad', 'El más barato, sin más', 'Comparando dos modelos en una muestra de casos con respuesta conocida', 'El que use la mayoría'], c: 2 },
    { l: '01-05', p: 'Vas a enviar a la plantilla unas preguntas frecuentes sobre permisos hechas con Claude. ¿Qué verificas a fondo?',
      o: ['Todo, línea a línea', 'Los plazos contra el convenio citado y las cifras contra su fuente', 'Solo el tono', 'Nada, si Claude dice que está bien'], c: 1 },
    { l: '01-06', p: 'Un compañero quiere usar su cuenta personal de IA con datos de la empresa porque la de empresa aún no tiene una función. ¿Qué le dices?',
      o: ['Que vale si borra los archivos después', 'Que no: con datos de la empresa, solo herramientas aprobadas; lo que falte se pide', 'Que vale si cambia los nombres', 'Que vale si es urgente'], c: 1 },
    { l: '01-09', p: 'Un proveedor propone «entrenar un modelo» con 120 páginas de políticas. ¿Qué propones primero?',
      o: ['Aceptar el entrenamiento', 'Montar un RAG', 'Darle las políticas en el contexto con citas y medirlo', 'Esperar a un modelo mejor'], c: 2 },
  ],
  sintesis: {
    ideas: [
      'Antes de pedir, dónde (chat, agente o sistema) y en qué momento: solo el primer mensaje lleva todo el contexto.',
      'Un modelo genera la continuación más probable: sabe lo general, nada de tu empresa que no le des, y puede inventar con tono seguro.',
      'Todo se mide en tokens: la ventana incluye entrada y salida, y el coste es entrada y salida por su precio.',
      'El contexto es un presupuesto de atención: lo justo, una tarea por conversación y relevo cuando se alarga.',
      'Se elige con datos y se verifica según el riesgo: el modelo con una muestra, lo crítico contra la fuente, y los documentos primero en el contexto antes que RAG o entrenamiento.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['No sabes si usar el chat o un agente', '01.0 · La brújula'],
      ['Claude da cifras o datos que no le diste', '01.1 · Cómo funciona y alucinaciones'],
      ['Necesitas estimar si cabe o cuánto cuesta', '01.2 · Tokens, contexto y coste'],
      ['La conversación larga empieza a fallar', '01.3 · Más contexto no es mejor'],
      ['Dudas entre modelos o esfuerzos', '01.4 · Modelos y esfuerzo'],
      ['Vas a enviar algo con cifras o normativa', '01.5 · Verificar'],
      ['Alguien propone entrenar un modelo con documentos', '01.7 · RAG y cuándo no hace falta'],
    ] },
  },
  proyecto: {
    titulo: 'El informe de viabilidad de un caso de IA en tu departamento',
    enunciado: 'Elige un caso real de tu departamento en el que la IA podría ayudar (el buzón de RR. HH., el informe mensual de plantilla, un asistente de políticas) y escribe su informe de viabilidad, como lo haría un arquitecto antes de pedir presupuesto. Con datos ficticios que imiten tu exportación del sistema de RR. HH. Es la suma de los entregables del módulo, aplicada a un solo caso.',
    entrega: [
      'Dónde va el caso (chat, agente o sistema) y qué superficie aprobada usaría (01.0, 01.6).',
      'Qué datos necesita, de dónde salen y cómo se evita que invente (01.1, 01.5).',
      'La estimación de tokens y el coste mensual con dos modelos (01.2, 01.4).',
      'Cómo se gestiona el contexto: qué entra, qué no y si hace falta RAG (01.3, 01.7).',
      'Cómo se mediría la calidad con una muestra y qué se verifica a mano.',
    ],
    rubrica: [
      ['Encaje', 'No justifica dónde va el caso.', 'Elige chat, agente o sistema y una superficie aprobada.', 'Y explica el riesgo propio de ese nivel de autonomía.'],
      ['Fiabilidad', 'Supone que Claude conoce los datos.', 'Define las fuentes y cómo se evita la invención.', 'Y decide qué se verifica a mano según el riesgo.'],
      ['Coste', 'Sin cifras.', 'Tokens y coste mensual con dos modelos.', 'Y propone cómo reducirlo (entrada o salida).'],
      ['Arquitectura', 'Propone entrenar un modelo o RAG sin medir el tamaño.', 'Contexto justo y RAG solo si no cabe.', 'Y justifica con el umbral de unos 200.000 tokens.'],
      ['Medición', 'No dice cómo sabrá si funciona.', 'Muestra de casos con respuesta conocida.', 'Y define el umbral de aciertos para aprobar el piloto.'],
    ],
    revisar: 'Actúa como responsable de Informática que decide si aprueba un piloto de IA. Evalúa este informe de viabilidad con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<informe>\n[pega aquí tu informe de viabilidad]\n</informe>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime si aprobarías el piloto y qué condición pondrías.',
  },
};
