// Lección 06.4 · Claude Code — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el script del informe de rotación da en marzo una cifra que no cuadra con el sistema de RR. HH.
// Fuentes verificadas el 2026-11-27: Claude Code · Overview (terminal, VS Code, JetBrains, app de escritorio y web; en Windows
// nativo se recomienda Git for Windows para usar Bash, si no usa PowerShell), Permissions (modos default/manual, acceptEdits,
// plan, auto, dontAsk y bypassPermissions; bypassPermissions no pregunta ni siquiera al escribir en .git o .claude) y Best practices.
window.LECCIONES_V5['06-03'] = {
  id: '06-03', modulo: '06', orden: 4, formato: 7,
  titulo: 'Claude Code',
  subtitulo: 'Un agente que trabaja en tu proyecto: lee, ejecuta, edita y comprueba, con el nivel de permiso que tú eliges',
  minutos: 26, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Saber qué es y dónde se usa', 'Terminal, editor (VS Code, JetBrains), app de escritorio y web: el mismo agente.'],
    ['Elegir el modo de permisos', 'Preguntar antes de actuar, aceptar ediciones, solo planificar o más autonomía.'],
    ['Trabajar en ciclos cortos', 'Pedir un plan, revisar, ejecutar, comprobar y guardar con git.'],
  ],

  apertura: {
    encargo: [
      'El script de Python que genera el informe mensual de rotación da para marzo un <strong>3,1 %</strong>, y el sistema de RR. HH. dice <strong>2,7 %</strong>. Dirección ya ha visto las dos cifras. El script lo escribió una compañera que ya no está en el equipo.',
      'Abres Claude Code en la carpeta del proyecto y tu primer impulso es escribir «arregla el script del informe de rotación» y aceptar lo que proponga.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo empiezas?',
        o: [
          ['«Arregla el script» y aceptar los cambios para ir rápido', false, 'Claude cambiará algo que haga cuadrar marzo, pero no sabrás qué ni si rompe otros meses.'],
          ['En modo plan: que lea el script y las pruebas, explique por qué no cuadra y proponga el arreglo sin tocar nada', true, 'Entender antes de tocar. El modo plan solo lee y propone. Sesiones 2 y 3.'],
          ['Reescribir el script desde cero con Claude', false, 'Perderías lo que funciona y abrirías errores nuevos en todos los meses.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 8,
      titulo: 'Un agente que trabaja en tus archivos',
      pregunta: '¿En qué se diferencia Claude Code del chat?',
      problema: 'En el chat tendrías que copiar el script, pegarlo, copiar la respuesta y probarla tú. Con Claude Code, el agente lo hace en tu carpeta.',
      idea: [
        'Claude Code es un <strong>agente</strong> (lección 06.1): lee los archivos de tu proyecto, ejecuta comandos, edita y comprueba lo que ha hecho, en un bucle, hasta terminar la tarea. No te devuelve un texto para que lo copies: <strong>hace el trabajo en tus archivos</strong>.',
        'Es el mismo agente en varios sitios: la terminal, el editor (VS Code y JetBrains), la app de escritorio y la web. Por eso la pregunta clave no es «¿qué le pido?», sino «<strong>¿cuánto le dejo hacer sin preguntarme?</strong>».',
      ],
      porDentro: [
        'El bucle se apoya en la «verdad del entorno»: después de editar, Claude puede ejecutar el script o las pruebas y ver si la cifra de marzo cuadra. Esa señal real es lo que le permite corregirse, y lo que tú le pides como evidencia.',
        'En Windows, la documentación recomienda instalar Git for Windows para que Claude Code pueda usar Bash; si no está, usa PowerShell. Es un detalle práctico para tu portátil de empresa.',
      ],
      dilo: {
        termino: 'Agente de programación', en: 'coding agent',
        define: 'Agente de IA que opera directamente sobre un proyecto de software: lee y edita archivos, ejecuta comandos y pruebas, y usa sus resultados para decidir el siguiente paso.',
        equipo: 'Claude Code no me da código para copiar: trabaja en la carpeta y comprueba lo que hace.',
        tecnico: 'Agente en bucle sobre el repositorio, con herramientas de lectura, edición y shell, y verificación por ejecución.',
        direccion: 'Podemos mantener y corregir nuestros scripts de análisis más rápido, con control de cada cambio.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué hace Claude Code que no hace el chat?',
          o: [
            ['Escribe mejor código', false, 'El modelo puede ser el mismo; la diferencia es dónde trabaja.'],
            ['Lee y edita tus archivos, ejecuta comandos y comprueba el resultado en un bucle', true, 'Es un agente sobre tu proyecto.'],
            ['Funciona sin conexión', false, 'No: sigue necesitando el modelo en la nube.'],
          ] },
      ],
      llevate: 'Claude Code es un agente: lee, ejecuta, edita y comprueba en tu proyecto. La pregunta es cuánto le dejas hacer sin preguntarte.',
    },
    {
      id: 's2', corto: 'Modos', minutos: 9,
      recuerda: { h: 'permisos',
        p: "El agente va a trabajar sobre datos de bajas. Según 04.1, ¿qué le dejas hacer sin preguntarte?",
        r: "Leer, sí. Escribir o lo que no se puede deshacer, con tu aprobación. Lo que no hace falta, bloqueado." },
      titulo: 'Cuánto le dejas hacer sin preguntar',
      pregunta: '¿Qué modo de permisos uso en cada momento?',
      problema: 'El script toca datos de bajas. Primero quieres entender el problema; después, que haga el arreglo; y no quieres que haga nada irreversible sin preguntarte.',
      idea: [
        'Los <strong>modos de permisos</strong> responden a cuánta autonomía das. <strong>Por defecto</strong> (manual): pregunta antes de editar y de ejecutar la mayoría de comandos. <strong>Plan</strong>: solo lee y propone; no edita. <strong>Aceptar ediciones</strong> (acceptEdits): edita sin preguntar dentro de la carpeta de trabajo.',
        'Hay más. <strong>Auto</strong>: sin preguntas rutinarias, con un clasificador que revisa las acciones. <strong>dontAsk</strong>: rechaza todo lo que habría preguntado. Y <strong>saltar permisos</strong> (bypassPermissions): no pregunta casi nada, ni siquiera al escribir en carpetas sensibles como .git o .claude. Este último, solo en entornos aislados y desechables.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Modos más usados', items: [
        ['Plan', 'Solo lee y propone.', 'Entender por qué no cuadra marzo'],
        ['Por defecto (manual)', 'Pregunta antes de editar y ejecutar.', 'Datos sensibles o tarea nueva'],
        ['Aceptar ediciones', 'Edita sin preguntar en la carpeta.', 'Plan aprobado y con git'],
        ['Saltar permisos', 'Casi no pregunta.', 'Solo en un entorno aislado y desechable'],
      ] },
      porDentro: [
        'Los modos se combinan con las reglas de permisos (lección 06.12): un «deny» sigue mandando aunque estés en un modo más permisivo. El modo por defecto se puede fijar con defaultMode en los ajustes del proyecto.',
        'Saltar permisos en tu ordenador de trabajo equivale a darle las llaves de todo lo que tú puedes tocar. La documentación lo deja claro: en ese modo no hay confirmación ni para escribir en las carpetas protegidas.',
      ],
      dilo: {
        termino: 'Modo de permisos', en: 'permission mode',
        define: 'Configuración que fija el nivel de autonomía de un agente: qué acciones puede ejecutar sin confirmación, cuáles requieren aprobación y cuáles se rechazan.',
        equipo: 'Primero en modo plan para entender; después aceptando ediciones, con git; nunca saltando permisos con datos reales.',
        tecnico: 'plan para investigación, acceptEdits tras aprobar el plan, default con datos sensibles; bypassPermissions solo en contenedores desechables.',
        direccion: 'El nivel de autonomía de la IA se decide por tarea y se sube solo cuando hay control.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué modo usarías en cada momento?',
          cajas: ['Plan', 'Por defecto (manual)', 'Aceptar ediciones'],
          items: [
            ['Entender por qué no cuadra marzo, sin tocar nada', 0, 'Solo leer y proponer.'],
            ['Aplicar el arreglo aprobado, con git y pruebas', 2, 'Confías en el plan.'],
            ['Primera vez que trabajas con la exportación de bajas real', 1, 'Datos sensibles: que pregunte.'],
            ['Explorar un proyecto que no conoces', 0, 'Investigar antes de actuar.'],
          ] },
      ],
      llevate: 'Plan para entender, manual con datos sensibles, aceptar ediciones con un plan aprobado y git. Saltar permisos, solo en entornos desechables.',
    },
    {
      id: 's3', corto: 'El ciclo', minutos: 9,
      recuerda: { h: 'probar',
        p: "El arreglo funciona. Según 03.2, ¿qué tienes que repetir antes de darlo por bueno?",
        r: "Las pruebas de respuesta conocida, también las de lo que ya funcionaba: un cambio puede romper lo de al lado." },
      titulo: 'Plan, fase, evidencia y commit',
      pregunta: '¿Cómo trabajo con Claude Code sin perder el control?',
      problema: 'En modo plan, Claude encuentra la causa: el script cuenta como baja voluntaria las jubilaciones, que en el sistema de RR. HH. tienen otro código desde enero. Ahora toca arreglarlo.',
      idea: [
        'El ciclo es el del módulo 05, aplicado a cada tarea. <strong>Plan</strong>: que investigue y proponga sin tocar. <strong>Fase</strong>: una cada vez, en el modo que toque. <strong>Evidencia</strong>: que ejecute la comprobación y te enseñe la salida (aquí, que marzo da 2,7 % y los demás meses no cambian). <strong>Commit</strong>: el punto de vuelta.',
        'Y entre tareas, <strong>/clear</strong>: una conversación limpia por tarea. Si algo se tuerce a mitad, <strong>Esc</strong> detiene a Claude conservando lo hecho y <strong>/rewind</strong> vuelve atrás en el código o en la conversación (lección 05.9).',
      ],
      porDentro: [
        'Pedir evidencia es especialmente importante aquí: arreglar marzo es fácil; lo difícil es no romper los otros once meses. Una prueba que recalcula todos los meses contra el sistema de RR. HH. convierte «creo que funciona» en «funciona».',
        'Si corriges dos veces lo mismo, no es un error puntual: es una regla que falta en CLAUDE.md («las jubilaciones no son bajas voluntarias; código JUB desde 2026») o, si es inaceptable, un candado (lección 05.2).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Arregla el script del informe de rotación» y aceptar todo lo que propone.',
         'Modo plan: «Lee src/informe.py y pruebas/; explica por qué la rotación de marzo da 3,1 % y el sistema de RR. HH. 2,7 %, y propón un arreglo. No cambies nada aún». Revisas el plan, apruebas y pides que ejecute pruebas/cuadrar.py para los doce meses.',
         'entender antes de tocar, y exigir que la comprobación cubra todos los meses, no solo el que fallaba.'],
      ] },
      dilo: {
        termino: 'Prueba de regresión', en: 'regression test',
        define: 'Comprobación que verifica que un cambio no ha estropeado lo que ya funcionaba, volviendo a ejecutar los casos anteriores tras cada modificación.',
        equipo: 'Al arreglar marzo, comprobamos que los otros once meses siguen igual.',
        tecnico: 'Tras el fix, ejecutamos la batería de conciliación de todos los periodos contra el HRIS antes del commit.',
        direccion: 'Cada corrección se comprueba contra todos los meses: lo que estaba bien sigue bien.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el ciclo para arreglar el script.',
          pasos: [
            ['Modo plan: entender la causa y proponer el arreglo', 'sin tocar nada.'],
            ['Revisar y aprobar el plan', 'corregir un plan cuesta una frase.'],
            ['Aplicar el arreglo', 'aceptando ediciones, con git.'],
            ['Ejecutar la comprobación de los doce meses', 'evidencia, no afirmación.'],
            ['Commit y regla nueva en CLAUDE.md', 'punto de vuelta y que no se repita.'],
          ] },
      ],
      llevate: 'Plan, fase, evidencia y commit, con /clear entre tareas. La evidencia cubre también lo que ya funcionaba.',
    },
  ],

  taller: {
    intro: 'Primero, una petición para el modo plan. Después, un ciclo completo en un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para empezar en modo plan.',
        original: 'Añade al informe una columna de antigüedad en años y que quede bien.',
        modelo: 'Objetivo: añadir al informe la antigüedad media en años por área.\nAntes de cambiar nada: lee src/informe.py y datos/trabajo/ y explícame de dónde sale hoy cada columna.\nPropón un plan por fases; para cada una, qué archivos tocarás y cómo comprobaremos que funciona (por ejemplo, la antigüedad de 3 personas calculada a mano).\nNo edites nada hasta que apruebe el plan.',
        mira: [
          '«Que quede bien» se cambia por un objetivo concreto.',
          'Primero entender lo que hay.',
          'Plan con archivos y comprobación por fase.',
          'No edita hasta la aprobación.',
        ] },
    ],
  },

  practica: [
    ['Prueba el modo plan', 'En un proyecto pequeño, pide en modo plan cómo añadirías una columna «antigüedad en años» a un informe. Lee el plan y anota qué cambiarías.', 10],
    ['Ciclo completo', 'Ejecuta ese plan por fases con commit al final de cada una. Cuenta cuántos commits salen.', 15],
    ['Exige evidencia', 'Al terminar, pide «enséñame la prueba que lo demuestra». Si no hay prueba, pide que la escriba.', 5],
  ],
  entregable: {
    titulo: 'Un ciclo completo con Claude Code',
    enunciado: 'En un proyecto de prueba con datos ficticios (un script de informe, por ejemplo), haz una tarea completa con el ciclo de la lección y documenta cada paso.',
    entrega: [
      'La petición en modo plan y el plan que propuso Claude, con lo que cambiaste.',
      'El modo que usaste en cada fase y por qué.',
      'La evidencia final (comando y salida) y los commits.',
    ],
    rubrica: [
      ['Plan', 'Empieza editando.', 'Modo plan y plan revisado.', 'Y corrige algo del plan antes de aprobarlo.'],
      ['Modos', 'Siempre el mismo, o saltar permisos.', 'Modo según la fase.', 'Y explica por qué no usó uno más permisivo.'],
      ['Evidencia', '«Ya está».', 'Comando y salida.', 'Y la prueba cubre lo que ya funcionaba (regresión).'],
    ],
    revisar: 'Actúa como tech lead que revisa cómo trabaja alguien con Claude Code. Evalúa mi ciclo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ciclo>\n[pega aquí la petición, el plan, los modos, la evidencia y los commits]\n</ciclo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué regla debería pasar a CLAUDE.md.',
  },

  errores: [
    ['Aceptar cambios sin leer el plan.', 'Modo plan para lo grande; revisar antes de aprobar.'],
    ['Mezclar tareas en una sola sesión.', 'Una tarea por sesión y /clear entre ellas.'],
    ['Creer el «terminado» sin ver nada.', 'Comando de comprobación y su salida, también sobre lo que ya funcionaba.'],
    ['Saltar permisos en el portátil de trabajo.', 'Solo en entornos aislados y desechables.'],
  ],
  esencial: {
    resumen: [
      'Claude Code es un agente: lee, ejecuta, edita y comprueba en tu proyecto. Terminal, editor, escritorio y web.',
      'Modos: plan (solo lee), manual, aceptar ediciones, auto, dontAsk y saltar permisos (solo en entornos aislados).',
      'Ciclo: plan → fase → evidencia → commit; /clear entre tareas; Esc y /rewind si se tuerce.',
      'La evidencia incluye comprobar que lo que funcionaba sigue funcionando.',
    ],
    tabla: { titulo: 'En Claude Code, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['No conoces bien el código o la tarea', 'Modo plan y revisa el plan.'],
      ['El plan está claro y hay git', 'Aceptar ediciones, revisando el resultado.'],
      ['Hay datos personales o acciones irreversibles', 'Modo manual y permisos que bloqueen lo peligroso.'],
      ['Cambias de tarea', '/clear y empezar con contexto limpio.'],
      ['Te dice «ya está»', 'Pide la comprobación ejecutada y su salida.'],
      ['Quieres saltarte todos los permisos', 'Solo en un entorno aislado y desechable, nunca con tus datos.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición en modo plan', uso: 'Primer mensaje de una tarea grande en Claude Code.',
        texto: 'Objetivo: [qué quiero conseguir].\nAntes de cambiar nada: lee [archivos o carpetas] y explícame cómo funciona hoy.\nPropón un plan por fases; para cada fase, qué archivos tocarás y cómo comprobaremos que funciona.\nNo edites nada hasta que apruebe el plan.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Cierre de fase con evidencia', uso: 'Al terminar cada fase.',
        texto: 'Antes de dar la fase por terminada:\n1. Ejecuta [comando de comprobación] y enséñame la salida, también para lo que ya funcionaba.\n2. Resume qué archivos has cambiado y por qué.\n3. Actualiza progreso.md.\n4. Propón el mensaje de commit (no lo hagas hasta que te lo diga).' },
    ],
  },
  repaso: [
    ['¿Qué diferencia a Claude Code de un chat?', 'Es un agente: trabaja directamente en tus archivos, ejecuta comandos y comprueba, en un bucle hasta terminar.'],
    ['¿Para qué sirve el modo plan?', 'Para que investigue y proponga sin cambiar nada; revisas el plan antes de que actúe.'],
    ['¿Qué hace el modo de saltar permisos con carpetas como .git?', 'Tampoco pregunta: por eso solo se usa en entornos aislados y desechables.'],
    ['¿Qué es una prueba de regresión?', 'Comprobar que un cambio no ha estropeado lo que ya funcionaba.'],
  ],
  masAlla: [
    ['El modo por defecto del proyecto', 'Se fija con defaultMode en los ajustes. En proyectos con datos de personas, conviene que sea el manual o plan.'],
    ['Auto y dontAsk', 'El modo auto deja que un clasificador revise las acciones en lugar de preguntarte; dontAsk rechaza todo lo que habría necesitado tu permiso, útil para ejecuciones sin nadie delante.'],
  ],
  glosario: [
    ['Modo plan', 'Modo de solo lectura en el que Claude investiga y propone sin cambiar archivos.'],
    ['acceptEdits', 'Modo que acepta ediciones sin preguntar dentro de la carpeta de trabajo.'],
    ['/clear', 'Comando que vacía la conversación para empezar una tarea con contexto limpio.'],
    ['Prueba de regresión', 'Comprobar que lo que funcionaba sigue funcionando tras un cambio.'],
  ],
  fuentes: [
    ['Claude Code · Overview', 'https://code.claude.com/docs/en/overview'],
    ['Claude Code · Permissions', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
