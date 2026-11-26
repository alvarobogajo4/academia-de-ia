// Lección 11.5 · ¿Depende de la IA? (formato v5: solo datos)
// Lección de método; enlaza con 07.2 (fiabilidad), 07.A2 (coste), 11.2 (datos) y 07.4 (obsolescencia de modelos).
window.LECCIONES_V5['11-05'] = {
  id: '11-05', modulo: '11', orden: 5,
  titulo: '¿Depende de la IA?',
  subtitulo: 'IA para construir o IA dentro del producto: dos decisiones con costes y riesgos muy distintos',
  minutos: 15, minPractica: 15, dominios: ['D1', 'D5'],
  aprender: [
    ['Distinguir los dos usos', 'IA que te ayuda a construir frente a IA que funciona cada vez que alguien usa la app.'],
    ['Ver las consecuencias', 'Coste por uso, disponibilidad, datos enviados, calidad y cambios de modelo.'],
    ['Decidir con criterio', 'Poner IA dentro solo donde aporta lo que una regla no puede.'],
  ],
  idea: {
    texto: [
      'Esta academia se construyó con IA, pero <strong>no depende de la IA para funcionar</strong>: si mañana no hubiera Claude, la web seguiría abierta. Eso es <strong>IA para construir</strong>. En cambio, el buzón automatizado del módulo 09 llama a un modelo con cada correo: es <strong>IA dentro del producto</strong>, y eso cambia todo.',
      'Con IA dentro aparecen cinco preguntas: <strong>coste</strong> por cada uso (lección 07.A2), qué pasa si el servicio <strong>falla</strong> (07.2), qué <strong>datos</strong> se envían (11.2), cómo se mide la <strong>calidad</strong> (07.1) y qué pasa cuando el modelo se <strong>retira</strong> (07.4). Si una regla fija resuelve el paso, no pongas IA.',
    ],
    visual: { tipo: 'tabla', titulo: 'Dos formas de usar IA', ancho: 660, cab: ['', 'IA para construir', 'IA dentro del producto'], filas: [
      ['Ejemplo', 'Esta academia', 'Buzón de RR. HH. que clasifica correos'],
      ['Coste', 'Mientras construyes', 'Con cada uso, para siempre'],
      ['Si la IA falla', 'Sigue funcionando', 'Necesita plan B'],
      ['Datos', 'Los que usas al construir', 'Los de cada caso, cada vez'],
      ['Mantenimiento', 'El de cualquier web', 'Además: evaluación y cambio de modelo'],
    ] },
  },
  pasos: [
    ['Marca dónde interviene la IA', 'Al construir, al usar, o en ambos.'],
    ['Para cada paso con IA dentro', 'Pregunta si una regla fija lo resolvería.'],
    ['Calcula el coste por uso', 'Tokens × casos al mes.'],
    ['Diseña el plan B', 'Qué ocurre si la IA no responde: cola, persona o resultado parcial.'],
    ['Apunta modelo y fecha de revisión', 'Para la retirada de modelos.'],
  ],
  regla: 'usa IA para construir sin miedo; <strong>ponla dentro del producto solo donde una regla no basta</strong>, y con plan B.',
  antesDespues: [
    ['Usar IA para calcular el total de días de ausencia de cada empleado.',
     'Fórmula fija para el cálculo; IA solo para redactar el comentario del informe, con revisión.',
     'Regla donde basta una regla'],
  ],
  decision: { cab: ['Si el paso…', 'Usa'], filas: [
    ['Es un cálculo o una regla', 'Código o flujo, sin IA.'],
    ['Requiere entender o redactar texto', 'IA dentro, con plan B.'],
    ['Solo lo necesitas al construir', 'IA para construir.'],
    ['Es crítico y no puede fallar', 'IA con revisión humana o sin IA.'],
  ] },
  alarma: 'cuando presentes un proyecto, deja claro si la IA está dentro del producto. Dirección y TI necesitan saber que hay un coste por uso, un proveedor externo y datos que salen de la empresa en cada caso.',
  errores: [
    ['IA para cálculos.', 'Fórmulas.'],
    ['Sin plan B.', 'Cola, persona o resultado parcial.'],
    ['No contar el coste por uso.', 'Tokens × casos.'],
  ],
  practica: [
    ['Clasifica tus proyectos', 'Para P1 y P2 de Mi plan, marca qué pasos usan IA dentro y cuáles podrían ser reglas.', 10],
    ['Plan B', 'Escribe qué pasa en P2 si la IA no responde durante una hora.', 5],
  ],
  esencial: {
    resumen: [
      'IA para construir: no crea dependencia. IA dentro: coste, fallos, datos, calidad y modelos.',
      'Si una regla lo resuelve, no pongas IA.',
      'Con IA dentro: coste por uso, plan B, datos mínimos, evaluación y revisión de modelo.',
    ],
    tabla: { titulo: 'Las cinco preguntas de la IA dentro', cab: ['Pregunta', 'Lección'], filas: [
      ['¿Cuánto cuesta por uso?', '07.A2'], ['¿Y si falla?', '07.2'], ['¿Qué datos salen?', '11.2'], ['¿Cómo medimos la calidad?', '07.1'], ['¿Y si retiran el modelo?', '07.4'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de dependencia de IA', uso: 'Para cada proyecto que presentes.',
        texto: 'Proyecto: [nombre]\nIA para construir: [sí/no]\nIA dentro del producto: [pasos]\nPor qué no basta una regla: [motivo]\nCoste por uso: [tokens × casos/mes = €]\nPlan B si la IA falla: [...]\nDatos que se envían: [campos; seudonimizados]\nCómo se mide la calidad: [evaluación]\nModelo y fecha de revisión: [...]' },
    ],
  },
  repaso: [
    ['¿Depende esta academia de la IA para funcionar?', 'No: se construyó con IA, pero funciona sin ella.'],
    ['¿Qué cambia cuando la IA está dentro del producto?', 'Hay coste por uso, riesgo de fallo, datos enviados en cada caso, calidad que medir y modelos que se retiran.'],
    ['¿Cuándo no deberías poner IA en un paso?', 'Cuando una regla fija o un cálculo lo resuelve.'],
  ],
  masAlla: [
    ['Lo que más se valora en una entrevista', 'Saber decir «aquí no hace falta IA» demuestra más criterio que poner IA en todo. Es una de las preguntas que mejor separa a un experto de un entusiasta.'],
  ],
  glosario: [
    ['IA para construir', 'Usar IA para crear algo que después funciona sin ella.'],
    ['IA dentro del producto', 'IA que se ejecuta cada vez que se usa el producto.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Model deprecations', 'https://platform.claude.com/docs/en/about-claude/model-deprecations'],
  ],
};
