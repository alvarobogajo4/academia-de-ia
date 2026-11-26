// Lección 01.A1 · Por dentro: el transformer y la atención (formato v5: solo datos)
// Fuentes: Vaswani et al. «Attention Is All You Need» (arXiv 1706.03762) y Anthropic «Tracing the thoughts of a large language model». Verificadas el 2026-11-26.
window.LECCIONES_V5['01-07'] = {
  id: '01-07', modulo: '01', orden: 'A1',
  titulo: 'Por dentro: el transformer y la atención',
  subtitulo: 'La arquitectura en la que se basan los modelos actuales, explicada para poder contarla en una entrevista',
  minutos: 20, minPractica: 15, dominios: ['D1'],
  aprender: [
    ['Explicar qué es un transformer', 'Una red basada en atención que procesa el texto en paralelo.'],
    ['Entender la atención', 'Cada palabra «mira» a las demás para decidir qué le importa.'],
    ['Saber qué sabemos y qué no', 'La interpretabilidad empieza a ver cómo «piensa» por dentro.'],
  ],
  idea: {
    texto: [
      'En 2017, el artículo <strong>«Attention Is All You Need»</strong> propuso el <strong>transformer</strong>: una red que se basa solo en <strong>atención</strong>, sin procesar el texto palabra a palabra en serie como los modelos anteriores. Al poder trabajar en paralelo, se entrena mucho más rápido; con él batieron el récord de traducción automática. Los grandes modelos de lenguaje actuales parten de esa idea.',
      'La <strong>atención</strong> es el mecanismo por el que cada token decide en qué otros tokens fijarse. En «el informe que pidió la directora no cuadra», para entender «cuadra» el modelo atiende sobre todo a «informe». Repetido en muchas capas, eso permite captar relaciones lejanas en el texto. Y la investigación de interpretabilidad de Anthropic muestra que, dentro, el modelo usa conceptos compartidos entre idiomas y a veces planifica antes de escribir.',
    ],
    visual: { tipo: 'tabla', titulo: 'Lo que tienes que saber contar', ancho: 640, cab: ['Concepto', 'En una frase'], filas: [
      ['Transformer', 'Arquitectura basada en atención que procesa el texto en paralelo (2017)'],
      ['Atención', 'Cada token pondera qué otros tokens son relevantes para él'],
      ['Capas', 'La atención se repite muchas veces, refinando la representación'],
      ['Generación', 'El modelo produce el siguiente token, lo añade y repite'],
      ['Interpretabilidad', 'Estudiar qué ocurre dentro: conceptos, planificación, cálculo'],
    ] },
  },
  pasos: [
    ['Aprende la frase corta', '«Un transformer es una red basada en atención que procesa el texto en paralelo.»'],
    ['Pon el ejemplo de la atención', 'Una frase de tu trabajo donde una palabra depende de otra lejana.'],
    ['Une con la generación', 'Genera token a token usando lo que la atención ha relacionado (lección 01.1).'],
    ['Añade lo que se sabe por dentro', 'Conceptos compartidos entre idiomas, planificación al rimar.'],
    ['Cierra con el límite', 'Ni sus creadores entienden del todo cada respuesta: por eso se verifica.'],
  ],
  regla: 'en una entrevista basta con <strong>una frase precisa, un ejemplo y un límite</strong>; no hace falta matemática.',
  antesDespues: [
    ['«La IA usa redes neuronales muy avanzadas que aprenden de internet».',
     '«Los modelos actuales se basan en el transformer, una arquitectura de 2017 basada en atención: cada palabra pondera qué otras son relevantes. Eso permite entrenar en paralelo y captar relaciones lejanas. Aun así, ni sus creadores entienden del todo cada respuesta, por eso diseño con verificación.»',
     'Precisión y criterio'],
  ],
  decision: { cab: ['Si te preguntan…', 'Responde con'], filas: [
    ['¿Qué es un transformer?', 'La frase corta + el año + la idea de atención.'],
    ['¿Por qué funcionan tan bien?', 'Atención para relaciones lejanas y entrenamiento en paralelo a gran escala.'],
    ['¿Entienden lo que dicen?', 'Lo que muestra la interpretabilidad y por qué igualmente hay que verificar.'],
    ['Detalles matemáticos', 'Reconoce el límite de tu rol: decides y diriges, no entrenas modelos.'],
  ] },
  alarma: 'no inventes detalles técnicos en una entrevista. «Eso queda fuera de mi rol, pero lo que sí sé es…» demuestra más criterio que una respuesta improvisada.',
  errores: [
    ['Explicaciones vagas («redes muy avanzadas»).', 'Transformer + atención + ejemplo.'],
    ['Atribuirle comprensión humana.', 'Lo que se sabe y lo que no.'],
    ['Improvisar matemáticas.', 'Reconocer el límite del rol.'],
  ],
  practica: [
    ['Tu explicación en 60 segundos', 'Graba o escribe tu explicación del transformer con una frase, un ejemplo y un límite.', 10],
    ['Pruébala con Claude', 'Pide a Claude que te haga de entrevistador técnico sobre este tema y corrija tu respuesta.', 5],
  ],
  esencial: {
    resumen: [
      'Transformer (2017): arquitectura basada solo en atención, entrenable en paralelo.',
      'Atención: cada token pondera qué otros tokens le importan.',
      'Generación: siguiente token, una y otra vez.',
      'Interpretabilidad: conceptos compartidos entre idiomas, planificación; aún se entiende poco.',
    ],
    tabla: { titulo: 'Tu respuesta de entrevista', cab: ['Parte', 'Contenido'], filas: [
      ['Frase', 'Red basada en atención, en paralelo'], ['Ejemplo', 'Una palabra que depende de otra lejana'], ['Límite', 'Nadie lo entiende del todo: verifico'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Entrevistador técnico', uso: 'Para ensayar preguntas de entrevista sobre IA.',
        texto: 'Actúa como entrevistador técnico para un puesto de [especialista en IA y automatización en empresa].\nHazme una pregunta sobre [tema] y espera mi respuesta.\nDespués: puntúa de 1 a 5, di qué faltó y da una respuesta modelo de 4-5 líneas sin jerga innecesaria.\nSigue con la siguiente pregunta, más difícil.' },
    ],
  },
  repaso: [
    ['¿Qué es un transformer?', 'Una arquitectura de red basada en atención, sin procesar el texto en serie, que se puede entrenar en paralelo; se propuso en 2017.'],
    ['¿Qué hace la atención?', 'Permite que cada token pondere qué otros tokens del texto son relevantes para él.'],
    ['¿Qué ha encontrado la interpretabilidad de Anthropic?', 'Que el modelo usa conceptos compartidos entre idiomas y a veces planifica antes de escribir, por ejemplo la rima de un verso.'],
  ],
  masAlla: [
    ['El artículo original', 'El transformer original era un codificador-decodificador para traducción: logró 28,4 BLEU en inglés-alemán (más de 2 puntos sobre el mejor anterior) y 41,8 en inglés-francés tras 3,5 días en ocho GPU.'],
    ['Cálculo mental', 'Al sumar 36+59, el modelo estudiado usa caminos en paralelo (uno aproxima, otro calcula la última cifra), pero si le preguntas cómo lo hizo describe el método escolar de «llevarse una». Su explicación no coincide con su proceso interno: otra razón para verificar.'],
  ],
  glosario: [
    ['Transformer', 'Arquitectura de red neuronal basada en atención.'],
    ['Atención', 'Mecanismo que pondera la relevancia de cada token para los demás.'],
    ['Interpretabilidad', 'Investigación sobre lo que ocurre dentro de un modelo.'],
  ],
  fuentes: [
    ['Vaswani et al. · Attention Is All You Need (2017)', 'https://arxiv.org/abs/1706.03762'],
    ['Anthropic · Tracing the thoughts of a large language model', 'https://www.anthropic.com/research/tracing-thoughts-language-model'],
  ],
};
