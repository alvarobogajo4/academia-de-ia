// Lección 10.1 · El ciclo de trabajo con un agente (formato v5: solo datos)
// Fuentes: Claude Code · Best practices, Checkpointing y Common workflows (verificadas el 2026-11-26).
window.LECCIONES_V5['10-01'] = {
  id: '10-01', modulo: '10', orden: 1,
  titulo: 'El ciclo de trabajo con un agente',
  subtitulo: 'Pedir, planificar, actuar, comprobar y guardar: y cómo frenar o deshacer cuando algo se tuerce',
  minutos: 20, minPractica: 30, dominios: ['D2', 'D5'],
  aprender: [
    ['Seguir un ciclo fijo', 'Cada encargo pasa por pedir, plan, actuar, comprobar y guardar.'],
    ['Frenar a tiempo', 'Esc detiene al agente y conserva lo hecho hasta ese momento.'],
    ['Deshacer con seguridad', '/rewind para volver atrás y git para lo que el rewind no cubre.'],
  ],
  idea: {
    texto: [
      'Dirigir un agente no consiste en escribir el prompt perfecto, sino en seguir un <strong>ciclo</strong> que te deja revisar en cada vuelta: <strong>pedir</strong> (qué quieres y cómo lo reconocerás), <strong>plan</strong> (el agente propone antes de tocar nada), <strong>actuar</strong>, <strong>comprobar</strong> (con evidencia: una prueba, una captura, una cifra) y <strong>guardar</strong> (commit en git). Así nunca hay que fiarse a ciegas: en cada paso ves algo concreto.',
      'Y cuando algo se tuerce hay tres frenos. <strong>Esc</strong> detiene a Claude en mitad de una acción y conserva lo que ya hizo. <strong>/rewind</strong> (o Esc dos veces con el cuadro de texto vacío) abre un menú para volver atrás el código, la conversación o ambos, a un punto anterior. Y <strong>git</strong> es la red de seguridad final: la documentación avisa de que el rewind no deshace lo que cambiaron los comandos de terminal y de que no sustituye al control de versiones.',
    ],
    visual: { tipo: 'flujo', titulo: 'El ciclo de cada encargo', items: [
      ['Pedir', 'Qué quieres, cómo lo reconocerás y qué no tocar'],
      ['Plan', 'Modo plan o «dime tu plan antes de tocar nada»'],
      ['Actuar', 'El agente trabaja; tú puedes frenar con Esc'],
      ['Comprobar', 'Evidencia: prueba, captura a varios anchos, cifra que cuadra'],
      ['Guardar', 'Commit con mensaje claro; si no vale, /rewind o git'],
    ] },
  },
  pasos: [
    ['Pide con la plantilla de mejora o de encargo', 'Resultado, comprobación y límites (lección 01.0).'],
    ['Exige el plan antes de actuar', 'Modo plan (Mayús+Tab) o «antes de tocar nada, dime qué archivos cambiarás».'],
    ['Mira mientras trabaja', 'Si ves que va por mal camino, Esc y redirige: no esperes a que termine.'],
    ['Pide la evidencia', '«Enséñame la salida de la prueba» o «haz una captura a 1280 y 390 px».'],
    ['Guarda o deshaz', 'Si está bien, commit. Si no, /rewind al punto anterior o vuelve al último commit.'],
  ],
  regla: '<strong>nada se da por hecho sin evidencia, y nada se guarda sin revisar</strong>: el ciclo es lo que te permite dirigir sin programar.',
  antesDespues: [
    ['Pedir cinco cambios a la vez y descubrir al final que uno rompió la página de acceso.',
     'Un cambio por ciclo: pedir, plan, actuar, captura, commit. Si el tercero rompe algo, vuelves al commit del segundo.',
     'Ciclos cortos, errores pequeños'],
    ['Ver que el agente empieza a reescribir un archivo que no tocaba y esperar a que acabe.',
     'Esc al momento: «Para. No toques js/acceso.js; el cambio es solo en js/plan.js».',
     'Frenar a tiempo'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El agente va por mal camino', 'Esc y redirige.'],
    ['El resultado no vale y quieres volver atrás', '/rewind al punto anterior.'],
    ['El cambio incluía comandos de terminal', 'Vuelve al último commit con git (el rewind no los cubre).'],
    ['Dice «terminado» sin pruebas', 'Pide la evidencia antes de guardar.'],
    ['Está bien', 'Commit con un mensaje que diga qué y por qué.'],
  ] },
  alarma: 'el rewind solo conoce los cambios hechos con las herramientas de edición de Claude. Lo que cambie un comando de terminal, otra sesión o tú a mano no se deshace. Por eso cada ciclo termina en un commit: es el único punto de vuelta completo.',
  errores: [
    ['Muchos cambios en un solo encargo.', 'Un cambio por ciclo.'],
    ['Esperar a que acabe para corregir.', 'Esc a tiempo.'],
    ['Aceptar sin evidencia.', 'Prueba, captura o cifra.'],
    ['Fiarlo todo al rewind.', 'Commit al cerrar cada ciclo.'],
  ],
  practica: [
    ['Un ciclo completo', 'En un proyecto de prueba, pide un cambio pequeño siguiendo los cinco pasos y termina con un commit.', 15],
    ['Practica los frenos', 'Pide un cambio, pulsa Esc a mitad, redirige; después usa /rewind para volver al punto anterior.', 10],
    ['Comprueba el límite', 'Pide un cambio que use un comando de terminal y observa qué recupera el rewind y qué no.', 5],
  ],
  esencial: {
    resumen: [
      'Ciclo: pedir → plan → actuar → comprobar → guardar.',
      'Esc detiene y conserva; /rewind (o Esc Esc) vuelve atrás código o conversación.',
      'El rewind no deshace comandos de terminal: commit al cerrar cada ciclo.',
      'Un cambio por ciclo y evidencia antes de guardar.',
    ],
    tabla: { titulo: 'Los tres frenos', cab: ['Freno', 'Para qué'], filas: [
      ['Esc', 'Detener a mitad y redirigir'], ['/rewind o Esc Esc', 'Volver a un punto anterior'], ['git', 'Punto de vuelta completo'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Redirigir tras pulsar Esc', uso: 'Cuando paras al agente porque iba por mal camino.',
        texto: 'Para. Lo que estabas haciendo no es lo que quiero porque [motivo].\nMantén [lo que sí está bien].\nEl cambio es solo en [archivo o parte]; no toques [lo demás].\nDime tu nuevo plan en 3 pasos antes de seguir.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir la evidencia', uso: 'Antes de aceptar un cambio.',
        texto: 'Antes de darlo por bueno:\n1. Ejecuta [prueba o comando] y enséñame la salida.\n2. Haz una captura de [página] a 1280 y a 390 px.\n3. Dime en lenguaje sencillo qué archivos has cambiado y por qué.\nNo hagas commit hasta que te lo diga.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los cinco pasos del ciclo?', 'Pedir, plan, actuar, comprobar y guardar.'],
    ['¿Qué hace Esc mientras el agente trabaja?', 'Lo detiene y conserva lo hecho hasta ese momento.'],
    ['¿Por qué no basta el rewind?', 'Porque no deshace lo que cambiaron los comandos de terminal ni otras sesiones; git sí es un punto de vuelta completo.'],
  ],
  masAlla: [
    ['Qué guarda un punto de control', 'Claude Code crea un punto de control antes de cada mensaje tuyo y guarda los últimos 100 durante unos 30 días. El menú de rewind permite restaurar código y conversación, solo uno de los dos, o resumir desde un punto.'],
    ['Evidencia automática', 'La guía de buenas prácticas propone dar siempre al agente una comprobación que pueda ejecutar (una prueba, una captura) y, para que nunca se olvide, un hook que la exija al terminar (lección 06.7).'],
  ],
  glosario: [
    ['Ciclo de trabajo', 'Secuencia pedir → plan → actuar → comprobar → guardar.'],
    ['Punto de control', 'Instantánea automática que permite volver atrás con /rewind.'],
    ['Commit', 'Punto guardado en git al que siempre se puede volver.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Checkpointing', 'https://code.claude.com/docs/en/checkpointing'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
  ],
};
