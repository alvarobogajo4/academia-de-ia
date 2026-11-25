// Lección 02.3 · Cuando no te gusta el resultado (formato v5: solo datos; nació como prototipo/leccion-piloto.html)
window.LECCIONES_V5['02-05'] = {
  id: '02-05', modulo: '02', orden: 3,
  titulo: 'Cuando no te gusta el resultado',
  subtitulo: 'Diagnostica qué ha fallado y pide el cambio para que salga bien a la siguiente',
  minutos: 15, minPractica: 20, dominios: ['D3'],
  aprender: [
    ['Diagnosticar', 'Reconocer cuál de las cinco causas explica un resultado que no encaja.'],
    ['Pedir el cambio', 'Usar la fórmula qué · dónde · qué mantener · por qué, en lugar de «mejóralo».'],
    ['Decidir', 'Saber cuándo seguir en la conversación y cuándo empezar de cero.'],
  ],
  idea: {
    texto: [
      'Claude responde con lo que sabe de tu encargo. Si el resultado no te convence, casi nunca es «mala suerte»: le faltaba algo que tú tenías en la cabeza.',
      'Por eso «mejóralo» funciona mal: le obliga a adivinar qué querías. Lo que funciona es nombrar el fallo y darle la pieza que faltaba.',
    ],
    visual: { tipo: 'tarjetas', titulo: 'Las cinco causas de un resultado que no encaja', items: [
      ['Contexto', 'No sabía para quién ni para qué era.', 'Di el público, el uso y el porqué'],
      ['Criterio', 'No sabía cómo es un resultado «bueno» para ti.', 'Di cómo lo vas a juzgar'],
      ['Ejemplo', 'Se lo describiste, pero no se lo enseñaste.', 'Adjunta un ejemplo de lo que te gusta'],
      ['Formato', 'Extensión, estructura o tono sin concretar.', 'Di lo que quieres, no lo que no quieres'],
      ['Tamaño', 'La tarea era demasiado grande para un solo paso.', 'Divide: primero el índice, luego cada parte'],
    ] },
  },
  pasos: [
    ['Nombra el fallo concreto', 'No «no me gusta», sino qué exactamente: «el tono es frío para operarios de planta», «la tabla mezcla 2025 y 2026».'],
    ['Pide el cambio con la fórmula', 'Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo]. El motivo le permite aplicar la corrección a casos que no has previsto.'],
    ['Si no sabes qué falla, pide una crítica', 'Dale criterios y que se revise: «Revísalo como lo leería [público] con estos criterios y dime los tres problemas principales». Después eliges qué corregir.'],
    ['Corrige el origen, no solo el síntoma', 'Si el mismo fallo se repite, la pieza que falta debe ir en la petición inicial, en las instrucciones del proyecto o en una skill. Tras dos o tres rondas sin mejora, resume y empieza de nuevo.'],
  ],
  regla: 'un «mejóralo» obliga a Claude a adivinar. Di <strong>qué cambiar, qué mantener y por qué</strong>.',
  antesDespues: [
    ['Mejóralo.', 'Hazlo más directo: lo leerán operarios de planta en el móvil. Mantén la estructura y las fechas. Máximo 6 líneas.', 'Contexto + qué mantener + formato'],
    ['No seas tan formal.', 'Escribe como le hablarías a un compañero en la cafetería: frases cortas y de tú.', 'En positivo: qué hacer, no qué evitar'],
    ['Esto no es lo que quería.', 'Quería decidir entre dos proveedores, no un resumen de cada uno. Haz una tabla comparativa con coste, plazo y riesgo, y termina con tu recomendación.', 'Criterio: qué decisión apoya'],
    ['¿Puedes revisar el informe?', 'Cambia en el informe las cifras de rotación para que usen la plantilla media del año, no la de diciembre. No toques el resto.', 'Verbo de acción: que lo cambie, no que lo sugiera'],
  ],
  decision: { filas: [
    ['Es demasiado largo', 'Da un límite concreto («máximo 150 palabras») y di qué sobra.'],
    ['Inventa datos o cifras', 'Pide que use solo tu material, que cite de dónde sale cada cifra y que diga «no consta» si falta.'],
    ['Ignora una regla', 'Repite la regla con su porqué. Si pasa siempre, llévala a las instrucciones del proyecto.'],
    ['Cambia cosas que no pediste', 'Di qué debe quedarse igual: «solo el apartado 2; el resto idéntico».'],
    ['Repite el mismo error ronda tras ronda', 'La conversación arrastra el malentendido: resume lo acordado y empieza una nueva.'],
    ['Está bien hecho, pero no es lo que querías', 'Faltaba el criterio: explica qué decisión debe apoyar o para qué lo usarás.'],
    ['Un agente sugiere en vez de hacer', 'Usa un verbo de acción: «cambia», «crea», «corrige», no «¿podrías sugerir…?».'],
    ['Un agente hace de más', 'Pide la solución mínima: «solo lo necesario para X; nada de extras».'],
  ] },
  alarma: 'si corriges lo mismo en cada conversación, el problema no está en la respuesta sino en el encargo: llévalo a tus instrucciones, al proyecto o a una skill.',
  errores: [
    ['Decir «mejóralo» o «no me convence».', 'Nombra el fallo y usa la fórmula.'],
    ['Mandar diez correcciones en diez mensajes.', 'Junta todos los cambios en un mensaje, en lista.'],
    ['Pedir en negativo («no uses tecnicismos»).', 'Pide en positivo y con un modelo: «como se lo explicarías a alguien nuevo».'],
    ['No decir qué mantener.', 'Indica lo que estaba bien, o lo cambiará también.'],
    ['Corregir siempre lo mismo en cada conversación.', 'Lleva la corrección a tus instrucciones, al proyecto o a una skill.'],
  ],
  practica: [
    ['Diagnostica un resultado real', 'Elige algo de esta semana que no te convenció. ¿Cuál de las cinco causas fue? Escribe la corrección con la fórmula y pruébala.', 10],
    ['Pide una autocrítica con criterios', 'Sobre un texto tuyo, usa la plantilla de autocrítica con tres criterios propios. Elige solo dos de los cambios que proponga.', 5],
    ['Arregla el origen', 'Reescribe la petición inicial de ese caso incluyendo la pieza que faltaba. Abre una conversación nueva y compara.', 5],
  ],
  esencial: {
    resumen: [
      'El resultado refleja lo que Claude sabía: si falla, falta contexto, criterio, ejemplo, formato o dividir la tarea.',
      'Fórmula: cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo].',
      'Pide en positivo y con verbos de acción.',
      'Si el fallo se repite, corrige el origen: petición inicial, proyecto o skill.',
    ],
    tabla: { titulo: 'Diagnóstico: causa → arreglo', cab: ['Causa', 'Arreglo'], filas: [
      ['Contexto', 'Di el público, el uso y el porqué.'], ['Criterio', 'Di cómo lo vas a juzgar.'], ['Ejemplo', 'Adjunta un ejemplo de lo que te gusta.'],
      ['Formato', 'Di lo que quieres, no lo que no quieres.'], ['Tamaño', 'Divide: primero el índice, luego cada parte.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', donde: 'ambos', nombre: 'Corrección precisa', uso: 'Para pedir un cambio sobre algo ya creado.',
        texto: 'Cambia [qué] en [dónde].\nMantén [lo que estaba bien].\nMotivo: [para quién es / por qué importa].\n[Límite concreto: extensión, formato…]' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Autocrítica con criterios', uso: 'Cuando notas que algo falla pero no sabes qué.',
        texto: 'Revisa tu respuesta como la leería [público].\nCriterios:\n1. [criterio]\n2. [criterio]\n3. [criterio]\nDime los tres problemas principales, ordenados por importancia. No reescribas nada todavía.' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Empezar de nuevo sin perder lo hecho', uso: 'Cuando la conversación arrastra un malentendido o se ha alargado mucho.',
        texto: 'Resume en una lista lo que hemos decidido hasta ahora (objetivo, reglas, formato y lo que no ha funcionado), para continuar en una conversación nueva.' },
    ],
  },
  repaso: [
    ['Claude te entrega un informe correcto, pero no sirve para la reunión de mañana. ¿Qué causa es la más probable?', 'Criterio: no sabía qué decisión debía apoyar. Explícale para qué lo usarás.'],
    ['¿Por qué añadir el motivo a una corrección?', 'Porque Claude generaliza a partir del porqué y aplica la corrección a casos que no has previsto.'],
    ['Llevas tres rondas y vuelve el mismo error. ¿Qué haces?', 'Resumir lo acordado y empezar una conversación nueva; y llevar la pieza que faltaba a la petición inicial o al proyecto.'],
  ],
  masAlla: [
    ['¿Cambia algo con un agente?', 'Sí, en tres cosas. Los agentes siguen las instrucciones al pie de la letra: si pides «sugiere», sugerirán; usa verbos de acción. Tienden a resumir poco después de actuar: si quieres un informe de lo hecho, pídelo. Y lo que corrijas a menudo debe quedar escrito en su archivo de instrucciones (por ejemplo, CLAUDE.md), porque cada sesión empieza sin recordar la anterior.'],
    ['Lenguaje demasiado enfático', 'Con modelos recientes, las mayúsculas y los «SIEMPRE» o «NUNCA» repetidos pueden hacer que apliquen una regla de más. Mejor una instrucción tranquila con su porqué.'],
  ],
  glosario: [
    ['Iterar', 'Mejorar un resultado en rondas sucesivas, dando en cada una la información que faltaba.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
  ],
};
