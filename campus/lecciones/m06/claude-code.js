// Lección 06.3 · Claude Code (formato v5: solo datos)
// Fuentes: Claude Code overview, permissions y best practices (verificadas el 2026-11-25).
window.LECCIONES_V5['06-03'] = {
  id: '06-03', modulo: '06', orden: 3,
  titulo: 'Claude Code',
  subtitulo: 'Un agente que trabaja en tu proyecto: lee, ejecuta, edita y comprueba, con el nivel de permiso que tú eliges',
  minutos: 25, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Saber qué es y dónde se usa', 'Terminal, editor (VS Code, JetBrains), app de escritorio y web: el mismo agente.'],
    ['Elegir el modo de permisos', 'Preguntar antes de actuar, aceptar ediciones o solo planificar.'],
    ['Trabajar en ciclos cortos', 'Pedir un plan, revisar, ejecutar, comprobar y guardar con git.'],
  ],
  idea: {
    texto: [
      'Claude Code es un <strong>agente</strong>: lee los archivos de tu proyecto, ejecuta comandos, edita y comprueba lo que ha hecho, en un bucle, hasta terminar la tarea. No te devuelve un texto para que lo copies: hace el trabajo en tus archivos. Se usa en la terminal, dentro del editor (VS Code y JetBrains), en la app de escritorio y en la web.',
      'Por eso la pregunta clave no es «¿qué le pido?», sino «<strong>¿cuánto le dejo hacer sin preguntarme?</strong>». Los modos de permisos responden a eso, y lo que aprendiste en el módulo 05 (CLAUDE.md, fases, git) es lo que lo mantiene en el carril.',
    ],
    visual: { tipo: 'tabla', titulo: 'Modos de permisos más usados', ancho: 620, cab: ['Modo', 'Qué hace', 'Cuándo'], filas: [
      ['Por defecto (manual)', 'Pregunta antes de editar archivos y ejecutar la mayoría de comandos', 'Al empezar, o con datos sensibles'],
      ['Aceptar ediciones (acceptEdits)', 'Edita sin preguntar dentro de la carpeta de trabajo', 'Cuando ya confías en el plan'],
      ['Plan', 'Solo lee y propone; no cambia nada', 'Antes de una tarea grande o desconocida'],
      ['Saltar permisos (bypassPermissions)', 'No pregunta casi nada', 'Solo en entornos aislados y desechables'],
    ] },
  },
  pasos: [
    ['Abre Claude Code en la carpeta del proyecto', 'Con su CLAUDE.md y sus permisos (lección 05.1). Claude trabaja sobre esa carpeta.'],
    ['Empieza en modo plan', 'Pide que investigue y proponga un plan sin tocar nada. Revisa el plan antes de aprobarlo.'],
    ['Ejecuta por fases', 'Una fase cada vez; en modo manual o aceptando ediciones según la confianza.'],
    ['Exige evidencia', 'Que ejecute la comprobación y te enseñe la salida: pruebas, totales que cuadran, una captura.'],
    ['Guarda con git', 'Commit al cerrar cada fase: es tu punto de vuelta si la siguiente sale mal.'],
  ],
  regla: '<strong>plan primero, permisos a la medida y evidencia al final</strong>: así se delega en un agente sin perder el control.',
  antesDespues: [
    ['«Arregla el script del informe de rotación» y aceptar todo lo que propone.',
     'Modo plan: «Lee src/informe.py y pruebas/; explica por qué la rotación de marzo no cuadra con People Connect y propón un arreglo. No cambies nada aún». Revisas, apruebas y pides que ejecute pruebas/cuadrar.py.',
     'Entender antes de tocar'],
    ['Una conversación de 4 horas con diez tareas distintas.',
     'Una tarea por sesión, /clear entre tareas y el estado en progreso.md.',
     'Contexto limpio, resultados mejores'],
  ],
  decision: { cab: ['Si…', 'Haz esto en Claude Code'], filas: [
    ['No conoces bien el código o la tarea', 'Modo plan y revisa el plan.'],
    ['El plan está claro y hay git', 'Aceptar ediciones, revisando el resultado.'],
    ['Hay datos personales o acciones irreversibles', 'Modo manual y permisos que bloqueen lo peligroso.'],
    ['Cambias de tarea', '/clear y empezar con contexto limpio.'],
    ['Te dice «ya está»', 'Pide la comprobación ejecutada y su salida.'],
    ['Quieres saltarte todos los permisos', 'Solo en un entorno aislado y desechable, nunca con tus datos.'],
  ] },
  alarma: 'saltar permisos en tu ordenador de trabajo equivale a darle las llaves de todo lo que tú puedes tocar. Si alguna vez lo necesitas, que sea en un entorno aislado sin datos reales.',
  errores: [
    ['Aceptar cambios sin leer el plan.', 'Modo plan para lo grande; revisar antes de aprobar.'],
    ['Mezclar tareas en una sola sesión.', 'Una tarea por sesión y /clear entre ellas.'],
    ['Creer el «terminado» sin ver nada.', 'Comando de comprobación y su salida.'],
    ['Trabajar sin git.', 'Commit al cerrar cada fase.'],
    ['Corregir cinco veces lo mismo en el chat.', 'Pasar la regla a CLAUDE.md (o a un candado).'],
  ],
  practica: [
    ['Prueba el modo plan', 'En un proyecto pequeño, pide en modo plan cómo añadirías una columna «antigüedad en años» a un informe. Lee el plan y anota qué cambiarías.', 10],
    ['Ciclo completo', 'Ejecuta ese plan por fases con commit al final de cada una. Cuenta cuántos commits salen.', 15],
    ['Exige evidencia', 'Al terminar, pide «enséñame la prueba que lo demuestra». Si no hay prueba, pide que la escriba.', 5],
  ],
  esencial: {
    resumen: [
      'Claude Code es un agente: lee, ejecuta, edita y comprueba en tu proyecto.',
      'Se usa en terminal, editor, escritorio y web.',
      'Modos: manual, aceptar ediciones, plan; saltar permisos solo en entornos aislados.',
      'Ciclo: plan → fase → evidencia → commit; /clear entre tareas.',
    ],
    tabla: { titulo: 'Modo según la situación', cab: ['Situación', 'Modo'], filas: [
      ['Tarea nueva o grande', 'Plan'], ['Plan aprobado y con git', 'Aceptar ediciones'], ['Datos sensibles', 'Manual'], ['Entorno desechable', 'Saltar permisos (con cuidado)'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición en modo plan', uso: 'Primer mensaje de una tarea grande en Claude Code.',
        texto: 'Objetivo: [qué quiero conseguir].\nAntes de cambiar nada: lee [archivos o carpetas] y explícame cómo funciona hoy.\nPropón un plan por fases; para cada fase, qué archivos tocarás y cómo comprobaremos que funciona.\nNo edites nada hasta que apruebe el plan.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Cierre de fase con evidencia', uso: 'Al terminar cada fase.',
        texto: 'Antes de dar la fase por terminada:\n1. Ejecuta [comando de comprobación] y enséñame la salida.\n2. Resume qué archivos has cambiado y por qué.\n3. Actualiza progreso.md.\n4. Propón el mensaje de commit (no lo hagas hasta que te lo diga).' },
    ],
  },
  repaso: [
    ['¿Qué diferencia a Claude Code de un chat?', 'Es un agente: trabaja directamente en tus archivos, ejecuta comandos y comprueba, en un bucle hasta terminar.'],
    ['¿Para qué sirve el modo plan?', 'Para que investigue y proponga sin cambiar nada; revisas el plan antes de que actúe.'],
    ['¿Cuándo es aceptable saltarse los permisos?', 'Solo en un entorno aislado y desechable, sin datos reales.'],
  ],
  masAlla: [
    ['Más modos', 'Además de los de la tabla existen el modo auto (un clasificador decide algunas acciones) y dontAsk (rechaza todo lo que habría preguntado). El modo por defecto se fija con defaultMode en el archivo de ajustes.'],
    ['Las carpetas protegidas', 'Incluso saltando permisos, Claude Code sigue protegiendo carpetas como .git y .claude. Es una red de seguridad, no una invitación.'],
    ['En Windows', 'La documentación recomienda instalar Git for Windows para que Claude Code pueda usar Bash; sin él usa PowerShell.'],
  ],
  glosario: [
    ['Modo plan', 'Modo de solo lectura en el que Claude investiga y propone sin cambiar archivos.'],
    ['acceptEdits', 'Modo que acepta ediciones sin preguntar dentro de la carpeta de trabajo.'],
    ['/clear', 'Comando que vacía la conversación para empezar una tarea con contexto limpio.'],
  ],
  fuentes: [
    ['Claude Code · Overview', 'https://code.claude.com/docs/en/overview'],
    ['Claude Code · Permissions', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
