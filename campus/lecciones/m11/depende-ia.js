// Lección 11.6 · ¿Depende de la IA? — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: ¿hace falta IA dentro de la app de vacaciones y permisos? (datos ficticios).
// Lección de método; enlaza con 07.2 (fiabilidad), 07.A2 (coste), 11.3 (datos), 07.1 (evaluación) y 07.4 (retirada de modelos).
// Fuentes: Claude Docs · Pricing y Model deprecations.
window.LECCIONES_V5['11-05'] = {
  id: '11-05', modulo: '11', orden: 6, formato: 7,
  titulo: '¿Depende de la IA?',
  subtitulo: 'IA para construir o IA dentro del producto: dos decisiones con costes y riesgos muy distintos',
  minutos: 22, minPractica: 15, dominios: ['D1', 'D5'],
  aprender: [
    ['Distinguir los dos usos', 'IA que te ayuda a construir frente a IA que funciona cada vez que alguien usa la app.'],
    ['Ver las consecuencias', 'Coste por uso, fallos, datos enviados, calidad y cambios de modelo.'],
    ['Decidir con criterio', 'Poner IA dentro solo donde aporta lo que una regla no puede.'],
  ],

  apertura: {
    encargo: [
      'En la lección 11.3 apuntaste que la <strong>app de vacaciones y permisos</strong> tendría una función con IA: avisar al responsable cuando se solapan demasiadas ausencias en su equipo. Ahora el proveedor te pasa el presupuesto, con una línea nueva: <strong>coste mensual de IA</strong>.',
      'Tu responsable pregunta: «¿Esto necesita IA de verdad?».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Necesita IA el aviso de solapamientos?',
        o: [
          ['Sí: detectar solapamientos es «inteligente»', false, 'Contar cuántas personas de un equipo están ausentes cada día es un cálculo: una regla lo hace siempre igual, gratis y sin enviar datos fuera.'],
          ['No: es una regla (si más del X % del equipo falta el mismo día, avisar)', true, 'Si una regla fija lo resuelve, no pongas IA. Sesión 2.'],
          ['Solo si el equipo es grande', false, 'El tamaño no cambia que sea un cálculo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dos usos', minutos: 7,
      recuerda: { h: 'escalon',
        p: "¿Debe la app llamar a un modelo cada vez que alguien la usa? Según 01.4, ¿qué criterio aplicas?",
        r: "El nivel más pequeño que funciona: si un paso no necesita IA en cada uso, sin ella es más barato, más rápido y más fiable." },
      titulo: 'IA para construir o IA dentro',
      pregunta: '¿Qué diferencia hay entre construir con IA y que la app use IA?',
      problema: 'La app la construirá un agente (IA para construir). La duda es si, una vez hecha, debe llamar a un modelo cada vez que alguien la usa.',
      idea: [
        'Esta academia se construyó con IA, pero <strong>no depende de la IA para funcionar</strong>: si mañana no hubiera Claude, la web seguiría abierta. Eso es <strong>IA para construir</strong>: el coste y el riesgo terminan cuando terminas de construir.',
        'Un buzón que clasifica cada correo con un modelo (módulo 09) es <strong>IA dentro del producto</strong>: cada uso llama al modelo. Y eso trae cinco preguntas: <strong>coste</strong> por uso, qué pasa si el servicio <strong>falla</strong>, qué <strong>datos</strong> salen, cómo se mide la <strong>calidad</strong> y qué pasa cuando el modelo se <strong>retira</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Dos formas de usar IA', ancho: 640, cab: ['', 'IA para construir', 'IA dentro del producto'], filas: [
        ['Coste', 'Mientras construyes', 'Con cada uso, para siempre'],
        ['Si la IA falla', 'Sigue funcionando', 'Necesita plan B'],
        ['Datos', 'Los que usas al construir', 'Los de cada caso, cada vez'],
        ['Mantenimiento', 'El de cualquier app', 'Además: evaluación y cambio de modelo'],
      ] },
      porDentro: [
        'Los modelos se retiran: la documentación de Anthropic publica un calendario de retiradas (lección 07.4). Una app con IA dentro tiene que poder cambiar de modelo y volver a evaluarse; una construida con IA, no.',
        'Las cinco preguntas tienen su lección: coste (07.A2), fallos (07.2), datos (11.3), calidad (07.1) y retirada de modelos (07.4). Esta lección es el punto en que se juntan.',
      ],
      dilo: {
        termino: 'Dependencia de proveedor', en: 'vendor dependency',
        define: 'Grado en que un producto necesita un servicio externo para funcionar, con sus costes, riesgos de disponibilidad y cambios fuera de tu control.',
        equipo: 'Construir con IA no nos ata; poner IA dentro, sí.',
        tecnico: 'Diferenciamos IA en el desarrollo de IA en tiempo de ejecución, que añade coste variable, dependencia de disponibilidad y ciclo de vida de modelos.',
        direccion: 'Distinguimos dónde la IA es una herramienta puntual y dónde es un coste y un riesgo permanentes.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿IA para construir o IA dentro?',
          cajas: ['IA para construir', 'IA dentro del producto'],
          items: [
            ['Un agente construye la app de vacaciones', 0, 'Termina al acabar la construcción.'],
            ['La app resume con IA cada comentario de una solicitud', 1, 'Cada uso llama al modelo.'],
            ['Claude te ayuda a escribir la política de permisos', 0, 'Se usa una vez.'],
            ['El buzón clasifica cada correo con un modelo', 1, 'Con cada correo.'],
          ] },
      ],
      llevate: 'IA para construir no crea dependencia. IA dentro trae coste por uso, fallos, datos, calidad y retirada de modelos.',
    },
    {
      id: 's2', corto: 'Regla o IA', minutos: 8,
      titulo: 'Si una regla lo resuelve, no pongas IA',
      pregunta: '¿Cómo decido si un paso necesita IA?',
      problema: 'La app tiene cuatro funciones: contar días de vacaciones, detectar solapamientos, avisar al responsable y redactar un resumen mensual para RR. HH.',
      idea: [
        'Para cada paso, una pregunta: <strong>¿lo resolvería una regla fija o un cálculo?</strong> Contar días, comparar fechas y aplicar un umbral son reglas: siempre dan lo mismo, no cuestan nada por uso y no envían datos fuera. La IA aporta donde hay que <strong>entender o redactar texto</strong> que no sigue un patrón.',
        'En la app de vacaciones, casi todo son reglas: días, solapamientos y avisos. Solo el resumen mensual en lenguaje natural podría usar IA, y aun así con revisión, porque lo lee dirección. Decir «aquí no hace falta IA» es una de las decisiones que más criterio demuestran.',
      ],
      porDentro: [
        'Una regla es <strong>determinista</strong>: con los mismos datos, el mismo resultado. Un modelo no lo garantiza. Para cálculos que afectan a personas (días que corresponden, ausencias), lo determinista es además lo que se puede explicar y auditar.',
        'Que una regla lo resuelva no significa que la IA no ayude: te ayuda a escribir esa regla (IA para construir). Lo que se evita es pagarla y depender de ella en cada uso.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['IA que revisa las ausencias del equipo y decide si hay demasiadas el mismo día.',
         'Regla: si más del 30 % del equipo tiene ausencia aprobada el mismo día, aviso al responsable. Sin coste por uso, sin enviar datos fuera y con el mismo resultado siempre.',
         'una regla donde basta una regla; la IA, solo donde hay que entender o redactar.'],
      ] },
      dilo: {
        termino: 'Lógica determinista', en: 'deterministic logic',
        define: 'Reglas o cálculos que, con los mismos datos de entrada, producen siempre el mismo resultado, lo que los hace explicables y auditables.',
        equipo: 'Lo que se puede calcular, se calcula; la IA, solo para lo que hay que entender o redactar.',
        tecnico: 'Reglas de negocio en código o en el flujo; LLM solo en pasos de lenguaje no estructurado, con revisión.',
        direccion: 'Usamos IA donde aporta; el resto son reglas sin coste por uso y fáciles de auditar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Regla o IA en cada función de la app?',
          cajas: ['Regla', 'IA (con revisión)'],
          items: [
            ['Contar los días de vacaciones que le quedan a cada persona', 0, 'Un cálculo.'],
            ['Avisar si más del 30 % del equipo falta el mismo día', 0, 'Un umbral.'],
            ['Redactar el resumen mensual de ausencias para RR. HH.', 1, 'Texto en lenguaje natural, revisado.'],
            ['Rechazar solicitudes que se solapan con un bloqueo de fechas', 0, 'Comparar fechas.'],
          ] },
      ],
      llevate: 'Para cada paso: ¿lo resuelve una regla? Si sí, sin IA. La IA, solo donde hay que entender o redactar, y con revisión si lo lee alguien que decide.',
    },
    {
      id: 's3', corto: 'Si va dentro', minutos: 7,
      titulo: 'Si la IA va dentro: coste, plan B y modelo',
      pregunta: '¿Qué tiene que estar resuelto antes de poner IA dentro de una app?',
      problema: 'Decides que el resumen mensual sí lo redacte la IA. El proveedor pregunta qué pasa si el servicio no responde el día del cierre.',
      idea: [
        'Con IA dentro, cinco cosas por escrito. El <strong>coste por uso</strong>: tokens por caso × casos al mes (lección 07.A2). El <strong>plan B</strong> si la IA falla: cola, una persona o un resultado parcial. Los <strong>datos que salen</strong>: solo los necesarios y seudonimizados (11.3). Cómo se mide la <strong>calidad</strong>, con casos de prueba (07.1). Y qué <strong>modelo</strong> se usa y cuándo se revisa (07.4).',
        'Todo cabe en una <strong>ficha de dependencia de IA</strong> de media página. Dirección y TI la necesitan para saber que hay un coste por uso, un proveedor externo y datos que salen de la empresa en cada caso.',
      ],
      porDentro: [
        'El plan B no es un lujo: si el resumen no llega el día del cierre, alguien tiene que poder hacerlo a mano o con una plantilla. Diseñar el fallo antes de que ocurra es lo que hace que una app con IA sea fiable.',
        'El coste por uso suele ser pequeño por caso y crecer con el volumen. Calcularlo al principio evita sorpresas cuando la app pasa de 10 a 400 usuarios.',
      ],
      dilo: {
        termino: 'Degradación controlada', en: 'graceful degradation',
        define: 'Diseño en el que, si una parte del sistema falla (por ejemplo, el servicio de IA), el resto sigue funcionando con una alternativa más simple en lugar de romperse.',
        equipo: 'Si la IA no responde, el resumen sale con la plantilla y lo revisa una persona.',
        tecnico: 'Fallback a plantilla determinista y cola de reintento si el modelo no responde o supera el tiempo.',
        direccion: 'La herramienta funciona aunque falle el servicio de IA: solo perdemos la parte automática.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la ficha de dependencia de IA del resumen mensual.',
          pasos: [
            ['Por qué no basta una regla', 'texto en lenguaje natural.'],
            ['Coste por uso', 'tokens por resumen × resúmenes al mes.'],
            ['Plan B si la IA falla', 'plantilla y revisión de una persona.'],
            ['Datos que salen', 'totales por equipo, sin nombres.'],
            ['Calidad y modelo', 'casos de prueba y fecha de revisión.'],
          ] },
      ],
      llevate: 'Con IA dentro: coste por uso, plan B, datos mínimos, medida de calidad y modelo con fecha de revisión. En una ficha, para dirección y TI.',
    },
  ],

  taller: {
    intro: 'Primero, una función con IA para reconsiderar. Después, la ficha de un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta para que use IA solo donde aporta.',
        original: 'La app usará IA para calcular los días de vacaciones de cada persona, avisar de solapamientos y redactar el resumen mensual.',
        modelo: 'Los días de vacaciones y los avisos de solapamiento son reglas fijas (cálculo y umbral del 30 % del equipo): sin IA.\nSolo el resumen mensual para RR. HH. lo redacta la IA, a partir de los totales por equipo (sin nombres), y lo revisa una persona antes de enviarlo.\nCoste estimado: [tokens por resumen × 12 al año].\nPlan B: si la IA no responde, el resumen sale con una plantilla y lo completa RR. HH.\nModelo: [nombre], con revisión semestral.',
        mira: [
          'Separa reglas de IA, función por función.',
          'La IA solo donde hay que redactar.',
          'Datos mínimos y revisión humana.',
          'Coste, plan B y modelo con fecha de revisión.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tus proyectos', 'Para dos proyectos tuyos, marca qué pasos usan IA dentro y cuáles podrían ser reglas.', 10],
    ['Plan B', 'Escribe qué pasa en uno de ellos si la IA no responde durante una hora.', 5],
  ],
  entregable: {
    titulo: 'La ficha de dependencia de IA de un proyecto tuyo',
    enunciado: 'Elige un proyecto tuyo (del trabajo o personal) y decide, función por función, si usa una regla o IA. Para las funciones con IA dentro, completa la ficha de dependencia. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La lista de funciones, cada una marcada como regla o IA, con su porqué.',
      'La ficha de dependencia de las funciones con IA: coste, plan B, datos, calidad y modelo.',
      'Una función en la que decidiste no usar IA y por qué.',
    ],
    rubrica: [
      ['Regla o IA', 'IA en todo, incluidos cálculos.', 'Reglas donde bastan; IA solo para entender o redactar.', 'Y justifica cada función con lo que aporta la IA frente a la regla.'],
      ['Ficha', 'Sin coste ni plan B.', 'Coste por uso, plan B, datos, calidad y modelo.', 'Y el coste calculado con el volumen real previsto.'],
      ['Personas', 'La IA decide sobre personas sin revisión.', 'Revisión humana donde el resultado lo lee quien decide.', 'Y datos mínimos y seudonimizados en cada envío.'],
    ],
    revisar: 'Actúa como arquitecto de IA que revisa si un proyecto necesita IA dentro del producto. Evalúa mi ficha con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí las funciones, la decisión regla o IA y la ficha de dependencia]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué función con IA convertirías en regla y por qué.',
  },

  errores: [
    ['IA para cálculos.', 'Fórmulas y reglas.'],
    ['Sin plan B.', 'Cola, persona o plantilla.'],
    ['No contar el coste por uso.', 'Tokens × casos al mes.'],
    ['IA decidiendo sobre personas sin revisión.', 'Revisión humana y datos mínimos.'],
  ],
  esencial: {
    resumen: [
      'IA para construir: no crea dependencia. IA dentro: coste, fallos, datos, calidad y modelos.',
      'Si una regla o un cálculo lo resuelve, no pongas IA.',
      'La IA, donde hay que entender o redactar texto, con revisión si lo lee quien decide.',
      'Con IA dentro: ficha de dependencia con coste por uso, plan B, datos, calidad y modelo.',
    ],
    tabla: { titulo: 'Si el paso…', cab: ['Si el paso…', 'Usa'], filas: [
      ['Es un cálculo o una regla', 'Código o flujo, sin IA.'],
      ['Requiere entender o redactar texto', 'IA dentro, con plan B.'],
      ['Solo lo necesitas al construir', 'IA para construir.'],
      ['Es crítico y no puede fallar', 'Regla, o IA con revisión humana.'],
      ['Afecta a decisiones sobre personas', 'Revisión humana y datos mínimos.'],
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
    ['¿Qué es un plan B en una app con IA?', 'Lo que pasa si la IA no responde: una cola, una persona o una plantilla.'],
  ],
  masAlla: [
    ['Lo que más se valora en una entrevista', 'Saber decir «aquí no hace falta IA» demuestra más criterio que poner IA en todo. Es una de las preguntas que mejor separa a un experto de un entusiasta.'],
    ['IA que escribe reglas', 'Muchas veces la mejor forma de usar IA en un producto es para escribir sus reglas, no para ejecutarlas: un agente escribe el cálculo de solapamientos, se prueba y funciona sin IA para siempre.'],
  ],
  glosario: [
    ['IA para construir', 'Usar IA para crear algo que después funciona sin ella.'],
    ['IA dentro del producto', 'IA que se ejecuta cada vez que se usa el producto.'],
    ['Lógica determinista', 'Reglas que dan siempre el mismo resultado con los mismos datos.'],
    ['Degradación controlada', 'Seguir funcionando con una alternativa simple si una parte falla.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Model deprecations', 'https://platform.claude.com/docs/en/about-claude/model-deprecations'],
  ],
};
