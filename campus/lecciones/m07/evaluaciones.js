// Lección 07.2 · Evaluaciones (formato v5: solo datos)
// Fuente: Claude Docs · Define success criteria and build evaluations (verificada el 2026-11-25).
window.LECCIONES_V5['07-02'] = {
  id: '07-02', modulo: '07', orden: 2,
  titulo: 'Evaluaciones',
  subtitulo: 'Saber con datos si tu sistema funciona, y si un cambio lo mejora o lo empeora',
  minutos: 25, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Definir el éxito', 'Criterios específicos, medibles, alcanzables y relevantes.'],
    ['Elegir cómo corregir', 'Con código, con un modelo o con personas, y sus ventajas.'],
    ['Construir un conjunto de pruebas', 'Muchos casos, incluidos los raros, corregidos de forma automática.'],
  ],
  idea: {
    texto: [
      'Sin evaluación, cada cambio de prompt o de modelo es una apuesta. Una <strong>evaluación</strong> es un conjunto de casos con el resultado esperado y una forma de corregirlos. La documentación de Anthropic empieza por los <strong>criterios de éxito</strong>: deben ser específicos, medibles, alcanzables y relevantes. «Que clasifique bien» no es un criterio; «acierta al menos el 90 % de 200 comentarios etiquetados» sí.',
      'Para corregir hay tres caminos. <strong>Con código</strong> (coincidencia exacta, por ejemplo): el más rápido y fiable, pero sin matices. <strong>Con un modelo</strong>: rápido y flexible para juicios complejos, si antes compruebas que corrige bien. <strong>Con personas</strong>: la mejor calidad, pero lento y caro; la guía aconseja evitarlo cuando se pueda. Y un principio: <strong>más casos corregidos automáticamente valen más que pocos corregidos a mano</strong>.',
    ],
    visual: { tipo: 'tabla', titulo: 'Tres formas de corregir', ancho: 640, cab: ['Método', 'Ventaja', 'Límite', 'Ejemplo'], filas: [
      ['Código', 'Rápido y fiable', 'Sin matices', '¿La categoría coincide con la etiqueta?'],
      ['Modelo (con rúbrica)', 'Rápido y flexible', 'Hay que validar al corrector', '¿El resumen recoge las 3 causas sin inventar?'],
      ['Personas', 'Máxima calidad', 'Lento y caro', 'Revisión final de un informe para dirección'],
    ] },
  },
  pasos: [
    ['Escribe los criterios', 'Qué es éxito, con un número: precisión, formato, privacidad, tiempo, coste.'],
    ['Reúne casos', 'Reales (anonimizados) o generados, con la respuesta esperada. Incluye casos raros: vacíos, larguísimos, ambiguos.'],
    ['Automatiza la corrección', 'Código cuando se pueda; modelo con rúbrica cuando haga falta juicio.'],
    ['Mide la línea base', 'Ejecuta el sistema actual y guarda el resultado.'],
    ['Cambia una cosa y vuelve a medir', 'Prompt, modelo o herramienta: solo se queda si mejora.'],
  ],
  regla: 'nada se cambia en producción <strong>sin medirlo antes y después</strong> con el mismo conjunto de pruebas.',
  antesDespues: [
    ['«He mejorado el prompt del clasificador; ahora va mejor» (probado con tres comentarios).',
     '200 comentarios etiquetados: el prompt anterior acierta 168 (84 %), el nuevo 181 (90,5 %). Se cambia.',
     'Medir, no opinar'],
    ['Probar solo con comentarios normales.',
     'Añadir 30 casos raros: vacíos, en otro idioma, con insultos, con datos personales, ambiguos entre dos categorías.',
     'Los casos raros son los que fallan en producción'],
  ],
  decision: { cab: ['Si el resultado…', 'Corrige con'], filas: [
    ['Tiene una respuesta exacta (categoría, cifra)', 'Código.'],
    ['Es texto que debe cumplir criterios', 'Modelo con rúbrica detallada y salida acotada (correcto/incorrecto o 1-5).'],
    ['Es de alto impacto y poco volumen', 'Personas, sobre una muestra.'],
    ['Contiene datos personales', 'Incluye un criterio de privacidad.'],
    ['Dudas del corrector-modelo', 'Compáralo con correcciones humanas en una muestra.'],
  ] },
  alarma: 'si usas casos reales de RR. HH. para evaluar, anonimízalos antes. Un conjunto de pruebas con comentarios identificables es un fichero de datos personales más, y se comparte y se copia mucho.',
  errores: [
    ['Probar con tres ejemplos.', 'Decenas o cientos de casos.'],
    ['Criterios vagos.', 'Específicos y con número.'],
    ['Corrector-modelo sin validar.', 'Compararlo con personas en una muestra.'],
    ['Cambiar varias cosas a la vez.', 'Una cada vez.'],
    ['Sin casos raros.', 'Vacíos, largos, ambiguos y maliciosos.'],
  ],
  practica: [
    ['Escribe tus criterios', 'Para un clasificador de comentarios de encuesta, define 4 criterios con número.', 10],
    ['Construye 30 casos', 'Con comentarios ficticios: 25 normales y 5 raros, cada uno con su categoría correcta.', 15],
    ['Rúbrica para un modelo', 'Escribe la rúbrica para corregir resúmenes de encuesta con la plantilla.', 10],
  ],
  esencial: {
    resumen: [
      'Criterios de éxito: específicos, medibles, alcanzables y relevantes.',
      'Corregir con código (rápido), modelo (flexible, validándolo) o personas (calidad, caro).',
      'Más casos automáticos mejor que pocos a mano; incluye casos raros.',
      'Línea base, un cambio, volver a medir.',
    ],
    tabla: { titulo: 'Criterios habituales', cab: ['Criterio', 'Ejemplo'], filas: [
      ['Fidelidad a la tarea', '≥ 90 % de acierto'], ['Coherencia', 'Mismo caso, misma respuesta'], ['Privacidad', '0 datos personales en la salida'], ['Latencia', '< 3 s por caso'], ['Coste', '< 0,002 $ por caso'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de evaluación', uso: 'Antes de poner un sistema en producción.',
        texto: 'Sistema: [nombre]\nCriterios de éxito:\n1. [criterio] ≥ [umbral]\n2. [criterio] ≥ [umbral]\nCasos: [n] normales + [n] raros (vacíos, largos, ambiguos, maliciosos)\nCorrección: [código / modelo con rúbrica / personas]\nLínea base: [resultado] el [fecha]\nCambios probados: [cambio] → [resultado] → [se queda / se descarta]' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Corrector con rúbrica', uso: 'Para que un modelo corrija respuestas.',
        texto: 'Corrige la respuesta según esta rúbrica:\n1. [criterio]: cumple / no cumple\n2. [criterio]: cumple / no cumple\n3. [criterio]: cumple / no cumple\nPiensa primero en cada criterio y cita el fragmento que lo justifica.\nTermina con una sola línea: CORRECTO si cumple todos, INCORRECTO si no.\n<respuesta>\n[texto]\n</respuesta>\n<referencia>\n[respuesta esperada]\n</referencia>' },
    ],
  },
  repaso: [
    ['¿Qué cuatro propiedades deben tener los criterios de éxito?', 'Específicos, medibles, alcanzables y relevantes.'],
    ['¿Cuál es la forma más rápida y fiable de corregir?', 'Con código, cuando hay una respuesta exacta.'],
    ['¿Qué recomienda la guía entre volumen y calidad de casos?', 'Priorizar el volumen: más casos corregidos automáticamente.'],
  ],
  masAlla: [
    ['Validar al corrector', 'Un modelo que corrige también se equivoca. Compara sus notas con las de personas en una muestra antes de fiarte de él a escala, y dale rúbricas detalladas con salidas acotadas.'],
    ['Evaluar agentes', 'En agentes, evalúa tareas completas de varios pasos con resultado comprobable y lee las transcripciones para entender por qué fallan (lección 06.6).'],
  ],
  glosario: [
    ['Evaluación', 'Conjunto de casos con resultado esperado y forma de corregirlos.'],
    ['Línea base', 'Resultado del sistema actual, para comparar los cambios.'],
    ['Rúbrica', 'Lista de criterios para corregir una respuesta.'],
  ],
  fuentes: [
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
