// Lección 07.1 · Evaluaciones (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuente: Claude Docs · Define success criteria and build evaluations (verificada el 2026-11-25).
window.LECCIONES_V5['07-02'] = {
  id: '07-02', modulo: '07', orden: 1,
  titulo: 'Evaluaciones',
  subtitulo: 'Saber con datos si tu sistema funciona, y si un cambio lo mejora o lo empeora',
  minutos: 30, minPractica: 55, dominios: ['D5'],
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
  resuelto: {
    titulo: 'Evaluar un extractor de solicitudes de cambio del dato maestro',
    situacion: 'Administración de personal recibe cada mes unas 300 solicitudes de cambio por correo (cambio de centro, de jornada, de responsable). Has preparado un prompt que lee cada solicitud y devuelve los campos para cargarla en el sistema de RR. HH. Antes de usarlo, quieres saber si es fiable y si un prompt mejorado lo es más. Para practicar: 40 solicitudes ficticias con la misma forma.',
    decisiones: [
      ['¿Qué es «funcionar»?', 'Cuatro criterios con número: campos exactos ≥ 95 % (código de empleado, campo afectado, valor nuevo, fecha de efecto); 0 solicitudes inventadas cuando falta un dato (debe responder «falta: …»); el motivo resumido cumple la rúbrica en ≥ 90 %; y 0 datos que no estaban en el correo.'],
      ['¿Con qué casos?', '30 normales y 10 raros: dos cambios en un mismo correo, fecha escrita como «el lunes que viene», un código de empleado con un dígito de más, una solicitud sin fecha y un correo que no es una solicitud. Cada caso con su respuesta correcta escrita antes de probar.'],
      ['¿Cómo corrijo cada criterio?', 'Los campos, con código: comparar con la respuesta correcta campo a campo (una fórmula en Excel basta). El motivo, con un modelo y una rúbrica de tres puntos, y lo valido comparándolo conmigo en 10 casos. Nada a mano salvo esa muestra.'],
      ['¿Qué cambio pruebo?', 'Solo uno: añadir al prompt «si falta un dato, escribe falta: [campo] y no lo deduzcas». Mismo conjunto de 40 casos antes y después.'],
    ],
    resultado: { nombre: 'Ficha de evaluación · extractor de cambios del dato maestro',
      texto: 'Sistema: extractor de solicitudes de cambio → campos para el sistema de RR. HH.\nCriterios de éxito:\n1. Campos exactos (código, campo, valor nuevo, fecha de efecto) ≥ 95 %\n2. Solicitudes con dato inventado = 0 (si falta, «falta: [campo]»)\n3. Motivo resumido cumple la rúbrica ≥ 90 %\n4. Datos que no estaban en el correo = 0\nCasos: 30 normales + 10 raros (dos cambios en un correo, fecha relativa, código erróneo, sin fecha, no es una solicitud)\nCorrección: criterios 1, 2 y 4 con código (comparar con la respuesta correcta); criterio 3 con modelo y rúbrica, validado contra mi corrección en 10 casos (coincidimos en 9)\nLínea base (prompt v1): campos 147 de 160 (92 %) · inventados 3 · motivo 37 de 40 (92,5 %) · datos ajenos 0\nCambio probado (v2: «si falta un dato, escribe falta: … y no lo deduzcas»): campos 154 de 160 (96 %) · inventados 0 · motivo 37 de 40 (92,5 %) · datos ajenos 0 → se queda\nSiguiente cambio a probar: separar los correos con dos cambios antes de extraer\nDecisión: v2 pasa a piloto con revisión humana de todas las cargas durante un mes' },
    clave: 'la cifra que decide no es la media, sino el criterio que no puede fallar: la v1 acertaba el 92 % de los campos, pero inventaba 3 fechas, y una fecha de efecto inventada en el sistema de RR. HH. es un error de nómina.',
  },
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
    ['Escribe tus criterios', 'Para un asistente que responde dudas sobre la política de movilidad interna, define 4 criterios con número. Uno debe ser el que no puede fallar nunca.', 10],
    ['Diez casos raros', 'Para ese asistente, escribe 10 preguntas difíciles con su respuesta correcta: ambiguas, fuera de la política, con datos personales, en otro idioma, que piden una excepción.', 15],
    ['Rúbrica para un modelo', 'Escribe con la plantilla «Corrector con rúbrica» la rúbrica que corregiría sus respuestas, y decide qué criterio corregirías con código en su lugar.', 10],
  ],
  entregable: {
    titulo: 'La ficha de evaluación de un sistema tuyo',
    enunciado: 'Elige un sistema con IA que uses o quieras usar en tu trabajo (un extractor, un clasificador, un asistente de dudas, un generador de informes) y escribe su ficha de evaluación completa. Construye los casos con datos ficticios o seudonimizados y mide al menos la línea base. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Los criterios de éxito, con número, y cuál es el que no puede fallar.',
      'El conjunto de casos: al menos 30, con un mínimo de 5 raros, cada uno con su respuesta correcta.',
      'Cómo se corrige cada criterio (código, modelo con rúbrica o personas) y la línea base medida.',
    ],
    rubrica: [
      ['Criterios', 'Vagos («que funcione bien») o sin número.', 'Cuatro o más, con número y umbral.', 'Y distingue el criterio crítico (tolerancia cero) de los de media.'],
      ['Casos', 'Menos de 30, o solo casos normales.', '30 o más, con al menos 5 raros y su respuesta correcta.', 'Y los raros salen de fallos reales posibles del proceso (fechas relativas, datos que faltan, peticiones fuera de alcance).'],
      ['Corrección', 'Todo a mano o todo con un modelo sin validar.', 'Código donde hay respuesta exacta; modelo con rúbrica donde hace falta juicio.', 'Y el corrector-modelo está validado contra una muestra corregida por una persona.'],
      ['Medición', 'Sin línea base.', 'Línea base medida y guardada con fecha.', 'Y al menos un cambio probado de uno en uno, con su decisión (se queda o se descarta).'],
      ['Datos', 'Casos con datos reales identificables.', 'Ficticios o seudonimizados.', 'Y un criterio de privacidad dentro de la propia evaluación.'],
    ],
    revisar: 'Actúa como un responsable de calidad de sistemas de IA, exigente. Evalúa mi ficha de evaluación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí tu ficha: sistema, criterios, casos, corrección y resultados]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi ficha que lo justifique y una mejora concreta.\nDime también qué tres casos raros añadirías tú y por qué.\nNo reescribas la ficha: señala.',
  },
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
