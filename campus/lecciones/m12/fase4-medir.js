// Proyecto final · Fase 4 · Evaluar y medir (formato v5: solo datos)
// Integra 07.1, 07.A2, 08.3 y 10.3.
window.LECCIONES_V5['12-04'] = {
  id: '12-04', modulo: '12', orden: 4,
  titulo: 'Fase 4 · Evaluar y medir',
  subtitulo: 'Cifras de antes y después, calidad de la IA, coste y aceptación criterio a criterio',
  minutos: 15, minPractica: 90, dominios: ['D5'],
  aprender: [
    ['Medir el resultado', 'Antes y después con el mismo método.'],
    ['Evaluar la parte de IA', 'Casos con respuesta esperada, incluidos los raros.'],
    ['Aceptar con evidencia', 'Acta de aceptación criterio a criterio.'],
  ],
  idea: {
    texto: [
      'Un proyecto sin cifras es una anécdota. En esta fase mides el <strong>resultado</strong> (horas por informe, minutos por consulta, errores detectados) con el mismo método que la situación de partida, y <strong>evalúas la IA</strong>: por ejemplo, 50 consultas ficticias con su categoría correcta, contando aciertos y qué pasó con los casos raros.',
      'Sumas el <strong>coste</strong> (uso de IA, licencias, horas de mantenimiento y revisión) y cierras con el <strong>acta de aceptación</strong>: cada criterio de la especificación con su evidencia. Lo que no pase queda como pendiente, con honestidad: también eso demuestra criterio.',
    ],
    visual: { tipo: 'tabla', titulo: 'Ejemplo de resultados (cifras ficticias)', ancho: 640, cab: ['Indicador', 'Antes', 'Después', 'Cómo se midió'], filas: [
      ['Horas por informe', '16 h', '2,5 h', 'Cronometrado en 2 ciclos'],
      ['Errores detectados por el cuadre', '—', '5 de 5 casos raros', 'Casos raros de la exportación'],
      ['Minutos por consulta', '14', '5', '40 consultas de prueba'],
      ['Acierto de categoría', '—', '46/50 (92 %)', 'Conjunto etiquetado'],
      ['Borradores aprobados sin cambios', '—', '78 %', 'Registro de aprobaciones'],
    ] },
  },
  pasos: [
    ['Mide igual que al principio', 'Mismo método y mismo periodo.'],
    ['Evalúa la IA', '50 casos etiquetados, incluidos raros; aciertos y fallos.'],
    ['Suma el coste', 'Uso, licencias y horas de personas.'],
    ['Rellena el acta de aceptación', 'Criterio, evidencia y si pasa.'],
    ['Documenta los pendientes', 'Lo que no pasó y qué harías.'],
  ],
  regla: '<strong>cada cifra con su método</strong> y cada criterio con su evidencia; lo que no pasa, se dice.',
  antesDespues: [
    ['«Ahorra mucho tiempo y funciona muy bien».',
     '«De 16 a 2,5 h por informe (2 ciclos cronometrados); 92 % de acierto en 50 consultas etiquetadas; 2 criterios pendientes de 14».',
     'Cifras con método'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Una cifra es estimada', 'Márcala como estimación.'],
    ['La IA falla en un tipo de caso', 'Documenta y propone mejora; no lo escondas.'],
    ['Un criterio no pasa', 'Pendiente con plan.'],
  ] },
  alarma: 'no infles los resultados: en una entrevista te preguntarán cómo mediste. Una cifra modesta bien medida vale más que una espectacular sin método.',
  errores: [
    ['Cifras sin método.', 'Cada una con cómo se midió.'],
    ['Evaluar con tres ejemplos.', '50 casos etiquetados.'],
    ['Esconder lo que no funciona.', 'Pendientes con plan.'],
  ],
  practica: [
    ['Mide', 'Cronometra dos ciclos del informe y 40 consultas de prueba.', 40],
    ['Evalúa', 'Etiqueta 50 consultas ficticias y cuenta aciertos.', 30],
    ['Acta', 'Rellena el acta de aceptación con la plantilla de la lección 10.5.', 20],
  ],
  esencial: {
    resumen: [
      'Medir antes y después con el mismo método.',
      'Evaluar la IA con casos etiquetados, incluidos los raros.',
      'Coste completo: uso, licencias y personas.',
      'Acta de aceptación y pendientes con honestidad.',
    ],
    tabla: { titulo: 'Entregables de la fase 4', cab: ['Entregable', 'Listo si…'], filas: [
      ['Tabla de resultados', 'Cada cifra con su método'], ['Evaluación de la IA', '50 casos y aciertos'], ['Coste', 'Por piezas'], ['Acta de aceptación', 'Criterio a criterio'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Evaluar la clasificación del buzón', uso: 'Para medir la parte de IA del proyecto.',
        texto: 'En pruebas/consultas_etiquetadas.csv hay 50 consultas ficticias con su categoría correcta.\nEjecuta el mismo prompt del flujo sobre cada una y compara con la etiqueta.\nDevuélveme: aciertos sobre 50, tabla de fallos (consulta, esperada, obtenida) y qué patrón ves en los fallos.\nNo cambies el prompt: solo mide.' },
    ],
  },
  repaso: [
    ['¿Cómo deben medirse las cifras de después?', 'Con el mismo método y periodo que la situación de partida.'],
    ['¿Qué haces con un criterio que no pasa?', 'Dejarlo como pendiente con plan, sin esconderlo.'],
  ],
  masAlla: [
    ['De la evaluación a la mejora', 'Con los fallos clasificados puedes mejorar el prompt y volver a medir con los mismos 50 casos: el ciclo de la lección 07.1, que también es una buena historia para la entrevista.'],
  ],
  glosario: [
    ['Conjunto etiquetado', 'Casos con su respuesta correcta conocida, para evaluar.'],
  ],
  fuentes: [
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
