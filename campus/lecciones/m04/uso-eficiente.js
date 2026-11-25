// Lección 04.6 · Uso eficiente (formato v5: solo datos)
// Fuentes: Claude Help Center · How do usage and length limits work y Usage limit best practices (verificadas el 2026-11-25).
window.LECCIONES_V5['04-06'] = {
  id: '04-06', modulo: '04', orden: 6,
  titulo: 'Uso eficiente',
  subtitulo: 'Cómo funcionan los límites de uso y cómo sacar más trabajo de tu plan',
  minutos: 15, minPractica: 15, dominios: ['D5'],
  aprender: [
    ['Entender los límites', 'Límite de sesión de 5 horas, límites semanales y límite de longitud.'],
    ['Saber qué consume más', 'Conversaciones largas, adjuntos, herramientas, modelo, esfuerzo y tareas de varios pasos.'],
    ['Aplicar los hábitos oficiales', 'Agrupar, ser concreto, proyectos, conversaciones nuevas y apagar lo que no usas.'],
  ],
  idea: {
    texto: [
      'Los planes de pago tienen un <strong>límite por sesión de 5 horas</strong> y <strong>límites semanales</strong>, que ves en Ajustes › Uso. Lo que haces en claude.ai, Claude Code y la app de escritorio cuenta para el mismo límite. Además está el <strong>límite de longitud</strong>: la ventana de contexto de cada conversación (lección 01.2).',
      'Lo que más consume: la longitud de los mensajes y de la conversación, los adjuntos, las herramientas (búsqueda web, investigación, conectores), el modelo elegido, el nivel de esfuerzo, los artefactos y las tareas de varios pasos. La buena noticia: los hábitos que ahorran uso son los mismos que dan mejores resultados.',
    ],
    visual: { tipo: 'tabla', titulo: 'Hábitos recomendados por el centro de ayuda', ancho: 640, cab: ['Hábito', 'Por qué ahorra'], filas: [
      ['Agrupar preguntas relacionadas en un mensaje', 'Menos vueltas sobre el mismo contexto'],
      ['Ser concreto y revisar antes de enviar', 'Menos correcciones'],
      ['Proyectos para material de referencia', 'El contenido en caché cuenta menos'],
      ['Conversación nueva para trabajo distinto', 'No arrastras contexto que no sirve'],
      ['Apagar conectores y búsqueda que no usas', 'Menos herramientas en cada mensaje'],
      ['Menos esfuerzo o sin razonamiento cuando basta', 'Menos tokens de salida'],
      ['Instrucciones de proyecto cortas y sin archivos sobrantes', 'Menos contexto fijo'],
    ] },
  },
  pasos: [
    ['Mira tu uso', 'Ajustes › Uso: cuánto llevas de la sesión y de la semana.'],
    ['Planifica antes de escribir', 'Un mensaje completo mejor que cinco a medias.'],
    ['Separa conversaciones', 'Una por tarea; el material fijo, en un proyecto.'],
    ['Apaga lo que no usas', 'Conectores, búsqueda web, archivos sobrantes del proyecto.'],
    ['Ajusta modelo y esfuerzo', 'Lo pesado para lo difícil; lo ligero para lo sencillo.'],
  ],
  regla: '<strong>planifica, agrupa y limpia</strong>: lo que ahorra uso es lo mismo que mejora las respuestas.',
  antesDespues: [
    ['Cinco mensajes seguidos: «hazme un resumen», «más corto», «con tabla», «añade el área», «quita la introducción».',
     'Un mensaje: «Resumen de 5 líneas con tabla por área, sin introducción».',
     'Pedir completo a la primera (módulo 02)'],
    ['Un proyecto con 20 archivos y diez conectores activos para todo.',
     'Proyecto con los 5 archivos que se usan; conectores activados solo en las conversaciones que los necesitan.',
     'Menos contexto fijo'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Llegas al límite a menudo', 'Revisa conversaciones largas, adjuntos y herramientas activas.'],
    ['Repites el mismo material', 'Proyecto (el contenido en caché cuenta menos).'],
    ['La conversación es muy larga', 'Resumen y conversación nueva.'],
    ['La tarea es sencilla', 'Modelo ligero y menos esfuerzo.'],
    ['Usas Cowork', 'Agrupa el trabajo relacionado en una tarea.'],
  ] },
  alarma: 'los límites los puede cambiar Anthropic y no se publican como número de mensajes. No planifiques una entrega importante contando con «me quedan X mensajes»: mira el uso en Ajustes y deja margen.',
  errores: [
    ['Muchos mensajes cortos de corrección.', 'Un mensaje completo.'],
    ['Conversaciones eternas.', 'Una por tarea.'],
    ['Todo activado siempre.', 'Conectores y búsqueda solo cuando hacen falta.'],
    ['Modelo y esfuerzo máximos para todo.', 'Ajustar por tarea.'],
  ],
  practica: [
    ['Auditoría de hábitos', 'Revisa tus cinco últimas conversaciones: ¿cuántos mensajes eran correcciones? ¿Cuántas mezclaban tareas?', 10],
    ['Limpia un proyecto', 'Quita archivos sobrantes y acorta las instrucciones de tu proyecto principal.', 5],
  ],
  esencial: {
    resumen: [
      'Límite de sesión de 5 horas + límites semanales; se ven en Ajustes › Uso.',
      'claude.ai, Claude Code y escritorio comparten el mismo límite.',
      'Consume más: conversaciones largas, adjuntos, herramientas, modelo, esfuerzo y tareas largas.',
      'Agrupar, ser concreto, proyectos, conversaciones nuevas y apagar lo que no se usa.',
    ],
    tabla: { titulo: 'Qué consume más', cab: ['Factor', 'Cómo reducirlo'], filas: [
      ['Conversación larga', 'Conversación nueva'], ['Adjuntos', 'Solo lo necesario'], ['Herramientas', 'Apagar las que no uses'], ['Modelo y esfuerzo', 'Ajustar por tarea'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Lista de uso eficiente', uso: 'Antes de una sesión larga de trabajo.',
        texto: '[ ] ¿Tengo el mensaje completo planificado (tarea, contexto, formato)?\n[ ] ¿El material fijo está en un proyecto?\n[ ] ¿Solo están activos los conectores que necesito?\n[ ] ¿Es una conversación nueva para esta tarea?\n[ ] ¿Modelo y esfuerzo adecuados a la dificultad?' },
    ],
  },
  repaso: [
    ['¿Qué límites tienen los planes de pago?', 'Un límite por sesión de 5 horas y límites semanales, además del límite de longitud de cada conversación.'],
    ['¿Por qué ayudan los proyectos a ahorrar uso?', 'Porque el material de referencia en caché cuenta menos.'],
    ['¿Cuentan Claude Code y claude.ai para el mismo límite?', 'Sí, comparten el límite.'],
  ],
  masAlla: [
    ['Gestión automática del contexto', 'Con la ejecución de código activada, las conversaciones largas se resumen automáticamente para seguir trabajando; aun así, una conversación nueva con un buen resumen suele rendir mejor.'],
    ['Más uso', 'El centro de ayuda describe créditos de uso y paquetes para ampliar el uso en planes de pago.'],
  ],
  glosario: [
    ['Límite de sesión', 'Cantidad de uso disponible en una ventana de 5 horas.'],
    ['Caché', 'Contenido ya procesado que se reutiliza y cuenta menos.'],
  ],
  fuentes: [
    ['Claude Help Center · How do usage and length limits work?', 'https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work'],
    ['Claude Help Center · Usage limit best practices', 'https://support.claude.com/en/articles/9797557-usage-limit-best-practices'],
  ],
};
