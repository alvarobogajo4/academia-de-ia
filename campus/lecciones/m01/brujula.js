// Lección 01.0 · La brújula: chat, agente o sistema (formato v5: solo datos)
// Fuentes: Anthropic «Building effective agents», Claude Code · Best practices y Claude Help Center · Cowork (verificadas el 2026-11-25).
// Es la lección de referencia del sello de cada prompt (Chat · Agente · Chat o agente · Sistema) y del selector de prompts.
window.LECCIONES_V5['01-00'] = {
  id: '01-00', modulo: '01', orden: 0,
  titulo: 'La brújula: chat, agente o sistema',
  subtitulo: 'Antes de escribir un prompt, dos preguntas: dónde estás hablando y en qué momento de la conversación estás',
  minutos: 20, minPractica: 20, dominios: ['D1', 'D3'],
  aprender: [
    ['Distinguir los tres sitios', 'Chat (te responde), agente (actúa en tus archivos) y sistema (se ejecuta sin ti).'],
    ['Reconocer los cinco momentos', 'Empezar, continuar, mejorar, corregir y cerrar: cada uno con su forma de pedir.'],
    ['Escribir sin repetir el contexto', 'Cuando el contexto ya está dado, el prompt solo dice qué cambia, cómo lo reconocerás y qué no tocar.'],
  ],
  idea: {
    texto: [
      'Toda la confusión entre prompts desaparece con una pregunta previa: <strong>¿dónde estoy hablando?</strong> En un <strong>chat</strong> (claude.ai o el chat de tu empresa) conversas: Claude responde, redacta o analiza lo que le das, y <strong>tú</strong> decides qué haces con ello. En un <strong>agente</strong> (Claude Code, Cowork) le encargas un trabajo: Claude <strong>actúa</strong> en tus archivos o tu proyecto, en varios pasos, y tú revisas el resultado. En un <strong>sistema</strong> (un paso de Power Automate o una llamada a la API) el prompt queda escrito dentro de un proceso y <strong>se ejecuta solo, sin ti</strong>, cada vez que llega un caso.',
      'La segunda pregunta es <strong>¿en qué momento estoy?</strong> Solo el primer mensaje necesita todo el contexto. Después, cada mensaje es un <strong>cambio sobre lo que ya hay</strong>: qué quieres distinto, cómo sabrás que está bien y qué no se debe tocar. Ese es el error más común: escribir cada mensaje como si fuera el primero, o, al revés, pedir «mejóralo» sin decir qué ni cómo. En cada lección verás un sello en cada prompt (Chat, Agente, Chat o agente, Sistema) y el selector de prompts te da la plantilla exacta para tu situación.',
    ],
    visual: { tipo: 'tabla', titulo: 'Los tres sitios donde hablas con Claude', ancho: 700, cab: ['', 'Chat', 'Agente', 'Sistema'], filas: [
      ['Qué es', 'Una conversación', 'Un encargo que Claude ejecuta', 'Un paso dentro de un proceso automático'],
      ['Ejemplos', 'claude.ai, chat de la empresa', 'Claude Code, Cowork', 'Prompt en Power Automate, API'],
      ['Quién actúa', 'Tú, con lo que te responde', 'Claude, en tus archivos', 'El proceso, sin ti'],
      ['Úsalo para', 'Pensar, redactar, analizar lo que adjuntas', 'Crear o cambiar archivos, proyectos y webs en varios pasos', 'Lo que se repite igual muchas veces'],
      ['Cómo se escribe', 'Pregunta o petición completa', 'Encargo con límites, plan y comprobación', 'Instrucción fija con salida exacta (JSON)'],
      ['Riesgo típico', 'Creer lo que dice sin comprobar', 'Que toque lo que no debe', 'Que falle sin que nadie lo vea'],
    ] },
  },
  pasos: [
    ['Pregúntate qué necesitas al final', 'Una respuesta o un texto → chat. Archivos creados o cambiados → agente. Algo que se repite solo → sistema.'],
    ['Pregúntate en qué momento estás', 'Empezar, continuar (retomar otro día), mejorar algo que ya existe, corregir un resultado o cerrar la sesión.'],
    ['Empezar: da el contexto completo', 'Objetivo, datos, formato, límites y cómo se comprueba (módulo 02 para el chat, 05.3 para el agente).'],
    ['Después: pide en forma de cambio', 'Qué cambia + cómo lo reconoceré + qué no tocar. Nada de repetir el contexto inicial.'],
    ['Cierra dejando el estado por escrito', 'Resumen o archivo de progreso: así el siguiente «continuar» es una línea.'],
  ],
  regla: 'primero <strong>dónde</strong> (chat, agente o sistema), después <strong>cuándo</strong> (empezar, continuar, mejorar, corregir, cerrar); y tras el primer mensaje, <strong>pide cambios, no repitas contexto</strong>.',
  antesDespues: [
    ['En Claude Code, sobre la web que ya funciona: «Mejora la página de inicio».',
     '«En la página de inicio, las tarjetas de módulos se ven todas iguales y no sé cuál toca. Quiero que el módulo en curso destaque y muestre su avance. No cambies el menú lateral ni los colores. Antes de tocar nada, dime qué archivos cambiarás. Al terminar, enséñame una captura a 1280 y a 390 px».',
     'Mejorar = qué cambia + cómo lo reconoceré + qué no tocar'],
    ['Abrir una conversación nueva y pegar otra vez las 40 líneas del contexto del proyecto.',
     'En un agente: «Lee CLAUDE.md y progreso.md. Hoy toca la fase 3: [qué]. Antes de empezar, resume en 3 líneas dónde estamos». El contexto vive en los archivos, no en tu mensaje.',
     'Continuar = apuntar al estado, no reescribirlo'],
    ['Pedir en el chat «organiza estos 12 Excel de mi carpeta».',
     'Eso es trabajo de agente: Cowork o Claude Code sobre una carpeta con copias. En el chat, pide «¿cómo organizarías estos archivos?» y aplícalo tú.',
     'Si hay que actuar sobre archivos, agente'],
  ],
  decision: { cab: ['Si necesitas…', 'Habla con'], filas: [
    ['Una respuesta, una idea, un texto o un análisis de algo que adjuntas', 'Chat.'],
    ['Que se creen o cambien archivos, una web o un proyecto', 'Agente.'],
    ['Que algo se repita igual cada día o con cada correo', 'Sistema (flujo o API).'],
    ['Pensar el diseño de algo que luego construirá un agente', 'Chat para pensar, agente para construir.'],
    ['Mejorar algo que ya existe en tu proyecto', 'Agente, con un prompt de mejora.'],
    ['No lo tienes claro', 'Empieza en el chat preguntando cómo lo harías; si la respuesta es «crea o cambia archivos», pásalo a un agente.'],
  ] },
  alarma: 'el mismo texto no sirve en los tres sitios. Un prompt de chat pegado en un agente le da libertad para tocar archivos sin límites; un prompt de agente pegado en un flujo de Power Automate se ejecutará cientos de veces sin nadie que revise. Mira siempre el sello antes de copiar una plantilla.',
  errores: [
    ['Pedir en el chat trabajo que requiere actuar sobre archivos.', 'Agente.'],
    ['Repetir todo el contexto en cada mensaje.', 'Pedir cambios: qué, cómo lo reconoceré, qué no tocar.'],
    ['«Mejóralo» sin más.', 'Decir qué no te gusta, qué quieres y cómo se comprueba.'],
    ['Copiar un prompt de agente dentro de un flujo.', 'Prompt de sistema con salida exacta.'],
    ['Cerrar la sesión sin dejar el estado escrito.', 'Resumen o progreso.md.'],
  ],
  practica: [
    ['Clasifica tu semana', 'Escribe diez cosas que has pedido a Claude esta semana y marca dónde deberían haber ido: chat, agente o sistema.', 5],
    ['Reescribe una mejora', 'Toma una petición vaga que hayas hecho («mejora esto») y reescríbela con la plantilla de mejora.', 10],
    ['Prueba el selector', 'Abre el selector de prompts con tres situaciones reales tuyas y compara su plantilla con lo que habrías escrito.', 5],
  ],
  esencial: {
    resumen: [
      'Chat: conversas y decides tú. Agente: Claude actúa en tus archivos. Sistema: el prompt se ejecuta solo dentro de un proceso.',
      'Cinco momentos: empezar, continuar, mejorar, corregir y cerrar.',
      'Solo el primer mensaje lleva todo el contexto; después, pide cambios.',
      'Mira el sello de cada plantilla antes de usarla.',
    ],
    tabla: { titulo: 'Momento y forma de pedir', cab: ['Momento', 'El prompt dice…'], filas: [
      ['Empezar', 'Todo: objetivo, datos, formato, límites y comprobación'],
      ['Continuar', '«Lee el estado» + qué toca hoy'],
      ['Mejorar', 'Qué cambia + cómo lo reconoceré + qué no tocar'],
      ['Corregir', 'Qué está mal, dónde y cómo debería ser'],
      ['Cerrar', 'Deja el estado por escrito'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición de mejora sobre algo que ya existe', uso: 'Cuando el proyecto, la web o el informe ya funcionan y quieres mejorar una parte.',
        texto: 'En [parte concreta: página, archivo, informe], ahora [qué pasa hoy / qué no me gusta, con un ejemplo].\nQuiero que [resultado concreto].\nLo reconoceré porque [cómo se comprueba: captura, cifra, prueba].\nNo cambies [lo que debe seguir igual].\nAntes de tocar nada, dime qué archivos vas a cambiar y tu plan en 3 pasos.' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Siguiente paso en la misma conversación', uso: 'Para seguir sin repetir el contexto.',
        texto: 'Bien. Ahora [siguiente paso concreto].\nMantén [lo que ya está bien].\nCambia solo [qué].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Retomar un proyecto en una sesión nueva', uso: 'Primer mensaje del día en un proyecto que ya existe.',
        texto: 'Lee CLAUDE.md y progreso.md.\nResume en 3 líneas dónde estamos y qué queda pendiente.\nHoy quiero [objetivo de la sesión].\nNo empieces hasta que confirme tu resumen.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre hablar con el chat y con un agente?', 'En el chat Claude responde y tú actúas; en un agente Claude actúa en tus archivos o proyecto en varios pasos.'],
    ['¿Qué es un prompt de «sistema» en este máster?', 'Uno que vive dentro de un flujo o de la API y se ejecuta solo, sin ti, cada vez que llega un caso.'],
    ['¿Qué tres cosas lleva una petición de mejora?', 'Qué cambia, cómo lo reconocerás y qué no se debe tocar.'],
  ],
  masAlla: [
    ['Por qué el agente necesita límites', 'Un agente decide sus pasos y usa herramientas sobre tus archivos. La guía de agentes de Anthropic insiste en condiciones de parada, entornos aislados y puntos de revisión humana (lección 06.1). Por eso sus prompts llevan siempre «no toques» y «enséñame la evidencia».'],
    ['Continuar no es repetir', 'La guía de buenas prácticas de Claude Code recomienda limpiar la conversación entre tareas y guardar lo importante en archivos que se leen al empezar. Así cada sesión nueva arranca con una línea en lugar de un párrafo (lecciones 05.3 y 05.6).'],
    ['Cowork y Claude Code', 'Los dos son agentes. Cowork no requiere terminal y es ideal para trabajo con documentos; Claude Code es más potente para proyectos, webs y código. El sello «Agente» vale para ambos.'],
  ],
  glosario: [
    ['Chat', 'Conversación en la que Claude responde y tú decides qué hacer.'],
    ['Agente', 'Claude actuando en tus archivos o proyecto en varios pasos.'],
    ['Sistema', 'Prompt fijo dentro de un proceso automático que se ejecuta sin ti.'],
    ['Petición de mejora', 'Mensaje que pide un cambio sobre algo que ya existe, sin repetir el contexto inicial.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Help Center · Get started with Claude Cowork', 'https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork'],
  ],
};
