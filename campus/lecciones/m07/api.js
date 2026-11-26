// Lección 07.A1 · La API de Claude (formato v5: solo datos)
// Fuentes: Claude Docs · Working with messages, Authentication y Structured outputs (verificadas el 2026-11-25).
window.LECCIONES_V5['07-01'] = {
  id: '07-01', modulo: '07', orden: 'A1',
  titulo: 'La API de Claude',
  subtitulo: 'Claude dentro de tus programas: una petición, una respuesta, y todo lo demás lo controlas tú',
  minutos: 25, minPractica: 30, dominios: ['D3'],
  aprender: [
    ['Entender una petición', 'Modelo, máximo de tokens, instrucciones de sistema y mensajes.'],
    ['Saber qué devuelve', 'El contenido y el motivo por el que terminó (stop_reason).'],
    ['Proteger la clave', 'En el servidor y en un gestor de secretos; nunca en una página web.'],
  ],
  idea: {
    texto: [
      'La <strong>API</strong> es la forma de usar Claude desde tus propios programas. Cada petición lleva el <strong>modelo</strong>, el <strong>máximo de tokens</strong> de la respuesta, unas <strong>instrucciones de sistema</strong> opcionales y la lista de <strong>mensajes</strong> (de usuario y de asistente). La API <strong>no recuerda nada</strong>: en cada llamada envías la conversación completa. Eso que en el chat parece memoria, aquí lo gestionas tú.',
      'La respuesta trae el contenido y un <strong>stop_reason</strong> que dice por qué terminó: porque acabó (end_turn), porque se quedó sin tokens (max_tokens) o porque se negó (refusal). Un programa serio lo comprueba siempre. Hay SDK oficiales para Python, TypeScript, Java, Go, C#, PHP y Ruby. Y la clave de la API es un secreto: la documentación insiste en no llamar a la API desde el navegador, porque cualquiera que cargue la página podría leerla.',
    ],
    visual: { tipo: 'tabla', titulo: 'Anatomía de una petición', ancho: 620, cab: ['Campo', 'Para qué', 'Ejemplo'], filas: [
      ['model', 'Qué modelo responde', 'claude-sonnet-5-5'],
      ['max_tokens', 'Tope de la respuesta', '1000'],
      ['system', 'Instrucciones fijas del sistema', 'Eres analista de People Analytics…'],
      ['messages', 'La conversación completa', '[{role: "user", content: "…"}]'],
      ['output_config', 'Formato JSON obligatorio, esfuerzo…', 'Esquema de salida'],
    ] },
  },
  pasos: [
    ['Consigue una clave', 'En la Consola de la plataforma; guárdala en un gestor de secretos o en .env (fuera de git).'],
    ['Instala el SDK de tu lenguaje', 'Python o TypeScript para empezar.'],
    ['Escribe la primera petición', 'Modelo, max_tokens, system y un mensaje.'],
    ['Comprueba stop_reason', 'Si es max_tokens, la respuesta está cortada; si es refusal, trátalo aparte.'],
    ['Pide salidas estructuradas', 'Si otro programa va a leer la respuesta, exige JSON con un esquema.'],
  ],
  regla: 'la API no recuerda ni protege por ti: <strong>tú envías el contexto, compruebas cómo terminó y guardas la clave</strong>.',
  antesDespues: [
    ['Una web que llama a la API desde el navegador con la clave en el código.',
     'La web llama a tu servidor; el servidor, con la clave guardada como secreto, llama a la API.',
     'La clave nunca sale del servidor'],
    ['Leer la respuesta como texto libre y buscar la cifra con expresiones regulares.',
     'Salida estructurada con esquema JSON: {"area": "…", "rotacion": 0.0, "bajas": 0}. Se lee directamente.',
     'Formato garantizado'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Es una tarea puntual', 'Usa el chat o Claude Code; no necesitas la API.'],
    ['Debe ejecutarse sola o dentro de un proceso', 'API.'],
    ['Otro programa lee la respuesta', 'Salida estructurada con esquema.'],
    ['Tienes una web o app', 'Llamadas desde tu servidor, nunca desde el navegador.'],
    ['Necesitas un agente completo', 'Agent SDK o Managed Agents antes que escribir el bucle tú.'],
  ] },
  alarma: 'una clave de la API filtrada permite gastar a tu cargo y, según su alcance, acceder a datos de tu organización. Nunca en el código, nunca en git, nunca en el navegador; si sospechas de una fuga, desactívala y crea otra.',
  errores: [
    ['Clave en el código o en el navegador.', 'Gestor de secretos y llamadas desde el servidor.'],
    ['Suponer que la API recuerda la conversación.', 'Enviar el historial en cada llamada.'],
    ['Ignorar stop_reason.', 'Comprobarlo siempre.'],
    ['Parsear texto libre.', 'Salidas estructuradas.'],
  ],
  practica: [
    ['Lee una petición', 'Con la plantilla, identifica cada campo y qué cambiarías para que responda en JSON.', 10],
    ['Tu primera llamada', 'Si tienes acceso a la API, ejecuta el ejemplo con datos ficticios y muestra stop_reason. Si no, pide a Claude Code que te explique el código línea a línea.', 15],
    ['Diseña el esquema', 'Escribe el esquema JSON de salida para clasificar comentarios de una encuesta.', 5],
  ],
  esencial: {
    resumen: [
      'Petición: model, max_tokens, system y messages; la API no guarda estado.',
      'Respuesta: contenido y stop_reason (end_turn, max_tokens, refusal…).',
      'Salidas estructuradas con esquema JSON cuando otro programa lee la respuesta.',
      'Clave en un gestor de secretos y llamadas desde el servidor.',
    ],
    tabla: { titulo: 'stop_reason', cab: ['Valor', 'Qué hacer'], filas: [
      ['end_turn', 'Respuesta completa'], ['max_tokens', 'Cortada: sube el tope o pide menos'], ['refusal', 'Tratar como rechazo, no como respuesta'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Primera petición en Python', uso: 'Clasificar un comentario de encuesta (datos ficticios).',
        texto: '# pip install anthropic · la clave se lee de la variable ANTHROPIC_API_KEY\nimport anthropic\n\ncliente = anthropic.Anthropic()\nrespuesta = cliente.messages.create(\n    model="claude-sonnet-5-5",\n    max_tokens=300,\n    system="Clasificas comentarios de encuestas de clima. Responde solo con una categoría: liderazgo, carga de trabajo, salario, desarrollo u otra.",\n    messages=[{"role": "user", "content": "No veo posibilidades de crecer en mi área."}],\n)\nprint(respuesta.stop_reason)\nprint(respuesta.content[0].text)' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Instrucciones de sistema para un proceso', uso: 'El campo system de una integración.',
        texto: 'Eres [rol] dentro de [proceso].\nRecibes [qué entrada] y devuelves [qué salida, formato exacto].\nReglas: [3-5 reglas concretas].\nSi la entrada no permite hacer la tarea, devuelve [salida de error definida].' },
    ],
  },
  repaso: [
    ['¿Qué cuatro campos básicos tiene una petición?', 'model, max_tokens, system (opcional) y messages.'],
    ['¿Recuerda la API las conversaciones?', 'No: es sin estado; hay que enviar el historial en cada llamada.'],
    ['¿Por qué no llamar a la API desde el navegador?', 'Porque cualquiera que cargue la página podría leer la clave.'],
  ],
  masAlla: [
    ['Salidas estructuradas', 'Con output_config.format y un esquema JSON, la respuesta queda obligada a cumplirlo. Cada objeto debe declarar additionalProperties: false, y algunas construcciones (oneOf, esquemas recursivos…) no se admiten.'],
    ['Parámetros que ya no se usan', 'En los modelos recientes, temperature, top_p y top_k no se admiten. Si copias ejemplos antiguos, quítalos.'],
    ['Del bucle a los agentes', 'Si tu programa necesita herramientas y varios pasos, la plataforma ofrece el Agent SDK y Managed Agents, que ya traen el bucle de agente (lecciones 06.1 y 07.4).'],
  ],
  glosario: [
    ['API', 'Interfaz para usar Claude desde programas.'],
    ['SDK', 'Librería oficial que facilita llamar a la API desde un lenguaje.'],
    ['stop_reason', 'Motivo por el que terminó la respuesta.'],
    ['Sin estado', 'Que no guarda nada entre llamadas.'],
  ],
  fuentes: [
    ['Claude Docs · Working with messages', 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages'],
    ['Claude Docs · Authentication', 'https://platform.claude.com/docs/en/manage-claude/authentication'],
    ['Claude Docs · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
  ],
};
