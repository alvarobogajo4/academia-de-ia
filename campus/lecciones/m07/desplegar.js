// Lección 07.4 · Desplegar y mantener — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: el extractor de cambios del dato maestro pasa a ser de todo el equipo y su modelo anuncia retirada (datos ficticios).
// Fuentes: Claude Docs · Model deprecations; caso real: este campus (herramientas/construir_web.py). Verificadas el 2026-12-02.
window.LECCIONES_V5['07-07'] = {
  id: '07-07', modulo: '07', orden: 4, formato: 7,
  titulo: 'Desplegar y mantener',
  subtitulo: 'Publicar de forma reproducible y mantener vivo un sistema cuyos modelos cambian',
  minutos: 27, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Publicar con un proceso, no a mano', 'Un script que construye solo lo publicable y comprueba que no salen secretos.'],
    ['Planificar el cambio de modelo', 'El ciclo de vida de los modelos y el aviso mínimo antes de retirarlos.'],
    ['Mantener con método', 'Un responsable, una revisión mensual y una evaluación antes de cada cambio.'],
  ],

  apertura: {
    encargo: [
      'El extractor ha superado su evaluación, sabe fallar y resiste los correos de ataque. Ahora lo va a usar <strong>todo el equipo de Administración de personal</strong>. Hasta hoy lo ejecutabas tú, copiando archivos a mano al servidor de pruebas.',
      'Y el mismo día, en la página de obsolescencias de modelos, ves que el modelo que usa el extractor pasa a <strong>obsoleto</strong>, con fecha de retirada dentro de ocho semanas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué haces con el aviso de obsolescencia?',
        o: [
          ['Nada hasta que deje de funcionar: aún quedan ocho semanas', false, 'El día de la retirada las peticiones fallan: el fichero de esa noche no saldrá.'],
          ['Cambiar ya al modelo sustituto en el código', false, 'Sin medir, no sabes si el sustituto extrae igual de bien.'],
          ['Probar el sustituto con la evaluación de 07.1 y migrar antes de la fecha', true, 'El aviso está para eso. Sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Publicar', minutos: 9,
      recuerda: { h: 'imponer',
        p: "«No subir nunca la clave» es una regla que no puede fallar. Según 05.4, ¿basta con acordarse?",
        r: "No: lo que no puede fallar se impone. En un despliegue, eso es una comprobación automática que bloquea la publicación si encuentra un secreto." },
      titulo: 'Publicar con un proceso, no a mano',
      pregunta: '¿Qué tiene que tener un despliegue para que no dependa de tu memoria?',
      problema: 'Para publicar, copias la carpeta del extractor al servidor. Un compañero lo hizo una vez y subió también el archivo .env con la clave de la API.',
      idea: [
        'Desplegar no es «subir los archivos». Es un <strong>proceso reproducible</strong>: un script decide qué se publica, <strong>comprueba lo que no debe salir</strong> (secretos, datos, archivos de trabajo) y falla si lo encuentra. La plataforma lo ejecuta en cada cambio del repositorio, igual cada vez, sin pasos manuales.',
        'Este campus lo hace así. Un script construye solo la carcasa de la web, sin lecciones ni datos; <strong>falla si encuentra una clave secreta</strong>; añade cabeceras de seguridad; y la plataforma de alojamiento lo publica en cada envío al repositorio. Nadie tiene que acordarse de nada.',
      ],
      porDentro: [
        'Que sea reproducible también sirve para volver atrás: si una versión falla, se publica la anterior desde el repositorio. Y deja rastro: cada publicación corresponde a un cambio con fecha y autor.',
        'Las comprobaciones del script son tus candados: si mañana alguien añade un archivo con una clave, la publicación se detiene sola. Es la misma idea que un hook (lección 06.11), aplicada al despliegue.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Copiar la carpeta al servidor a mano; una vez se subió el .env con la clave.',
         'Script de construcción que copia solo lo publicable, falla si detecta una clave secreta y se ejecuta en cada envío al repositorio.',
         'la comprobación la hace el código, no la memoria de quien publica.'],
      ] },
      dilo: {
        termino: 'Despliegue continuo', en: 'continuous deployment',
        define: 'Práctica en la que cada cambio aprobado en el repositorio se construye, se comprueba y se publica automáticamente, siempre por el mismo proceso.',
        equipo: 'Nadie sube archivos a mano: se publica solo, y si algo no cuadra, se para.',
        tecnico: 'Pipeline de build con allowlist de archivos, escaneo de secretos que rompe la construcción y despliegue en cada push a main.',
        direccion: 'Publicar no depende de una persona ni de su memoria, y cada versión queda registrada.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Lo hace el script de publicación o depende de una persona?',
          cajas: ['Lo hace el script', 'Depende de una persona'],
          items: [
            ['Copiar solo los archivos publicables', 0, 'Lista fija en el script.'],
            ['Detener la publicación si hay una clave secreta', 0, 'Comprobación automática.'],
            ['Decidir si el cambio está listo para publicarse', 1, 'Eso es revisión: una persona aprueba el cambio.'],
            ['Recordar no subir el .env', 0, 'Si depende de recordarlo, acabará fallando.'],
          ] },
      ],
      llevate: 'Lo que se publica lo decide un script que comprueba solo lo que no debe salir y se ejecuta en cada cambio. Nadie sube archivos a mano.',
    },
    {
      id: 's2', corto: 'Modelos que se retiran', minutos: 9,
      recuerda: { h: 'probar',
        p: "Vas a cambiar el modelo del extractor. Según 03.2, ¿qué repites antes de darlo por bueno?",
        r: "Las pruebas de respuesta conocida, igual que antes del cambio. Aquí son los 40 casos de la evaluación de 07.1, con los ataques de 07.3." },
      titulo: 'Los modelos se retiran: planificarlo',
      pregunta: '¿Qué pasa cuando el modelo que usas deja de existir?',
      problema: 'Ocho semanas parecen mucho. Pero el extractor no es el único proceso del equipo con IA, y nadie sabe qué modelo usa cada uno.',
      idea: [
        'Mantener un sistema con IA tiene una tarea propia: <strong>los modelos se retiran</strong>. La documentación de Anthropic describe cuatro estados: <strong>activo</strong> (recomendado), <strong>heredado</strong> (ya no recibe actualizaciones), <strong>obsoleto</strong> (funciona, pero tiene sustituto y fecha de retirada) y <strong>retirado</strong> (las peticiones fallan). Para los modelos públicos avisa con <strong>al menos 60 días</strong>.',
        'El método: un <strong>inventario</strong> de qué modelo usa cada proceso, una <strong>revisión mensual</strong> de la página de obsolescencias y, cuando uno pasa a obsoleto, <strong>probar el sustituto con tu evaluación</strong> semanas antes de la fecha. Solo se cambia si cumple los mismos criterios.',
      ],
      visual: { tipo: 'tabla', titulo: 'Ciclo de vida de un modelo', ancho: 600, cab: ['Estado', 'Qué significa', 'Qué haces'], filas: [
        ['Activo', 'Recomendado', 'Usarlo'],
        ['Heredado', 'Sin actualizaciones; puede pasar a obsoleto', 'Planificar el cambio'],
        ['Obsoleto', 'Funciona, con sustituto y fecha de retirada', 'Evaluar el sustituto y migrar'],
        ['Retirado', 'Las peticiones fallan', 'Demasiado tarde'],
      ] },
      porDentro: [
        'En la API, una petición a un modelo retirado devuelve un error 404 de «no encontrado». La documentación recomienda migrar al sustituto antes de la fecha, probarlo a fondo con tiempo y revisar la página con regularidad.',
        'Para encontrar procesos olvidados, la Consola permite exportar el uso por clave de API y por modelo: si aparece un modelo obsoleto, hay un proceso que alguien tiene que migrar.',
      ],
      dilo: {
        termino: 'Obsolescencia de modelos', en: 'model deprecation',
        define: 'Fase en la que un modelo sigue funcionando pero tiene sustituto y fecha de retirada, a partir de la cual las peticiones fallan.',
        equipo: 'El modelo del extractor se retira en ocho semanas: probamos el sustituto con la evaluación y migramos antes.',
        tecnico: 'Inventario de modelos por proceso, revisión mensual de deprecations y migración validada con el eval set completo.',
        direccion: 'Los cambios de modelo están planificados: ningún proceso se para por una retirada.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la migración del extractor a un modelo nuevo.',
          pasos: [
            ['Ver el aviso en la revisión mensual de obsolescencias', 'con su fecha de retirada.'],
            ['Pasar la evaluación de 07.1 con el modelo sustituto', 'los 40 casos y los ataques.'],
            ['Comparar con la línea base', 'el criterio de tolerancia cero manda.'],
            ['Cambiar el modelo y publicar con el proceso automático', 'semanas antes de la fecha.'],
            ['Actualizar el inventario de modelos', 'para la próxima revisión.'],
          ] },
      ],
      llevate: 'Activo, heredado, obsoleto, retirado; al menos 60 días de aviso. Inventario, revisión mensual y migración probada con tu evaluación antes de la fecha.',
    },
    {
      id: 's3', corto: 'Mantener', minutos: 9,
      titulo: 'Un responsable y una revisión mensual',
      pregunta: '¿Qué hace falta para que el sistema siga sano dentro de un año?',
      problema: 'El extractor funciona y está publicado. Pero los avisos de error te llegan solo a ti, nadie mira el coste y tú cambiarás de puesto en algún momento.',
      idea: [
        'Un sistema sin responsable <strong>se degrada en silencio</strong>: modelos que se retiran, costes que suben y errores que nadie lee. Antes de desplegar se decide <strong>quién lo mantiene</strong>, con nombre y suplente, y quién recibe los avisos.',
        'Y una <strong>revisión mensual</strong> breve, siempre con lo mismo: obsolescencias de modelos, coste del mes, registros de errores (con sus request-id) y la evaluación ejecutada de nuevo. Si una cifra empeora, algo cambió; si el sistema ya no aporta, se retira. Es lo mismo que pide la lección 09.7 para un flujo, aplicado a una integración.',
      ],
      porDentro: [
        'Volver a ejecutar la evaluación cada mes detecta cambios que no has hecho tú: los datos de entrada cambian (un formulario nuevo, otra forma de escribir las fechas) y el acierto puede bajar sin que nadie toque el sistema.',
        'El plan de mantenimiento cabe en media página y es lo primero que pide quien hereda el sistema. Sin él, el responsable nuevo tiene que adivinar.',
      ],
      dilo: {
        termino: 'Responsable del sistema', en: 'system owner',
        define: 'Persona con nombre que responde de un sistema en producción: recibe los avisos, revisa sus cifras, decide los cambios y su retirada.',
        equipo: 'El extractor tiene responsable y suplente, y cada mes se revisa con la misma lista.',
        tecnico: 'Ownership explícito con on-call, revisión mensual de deprecations, coste, logs y regresión del eval set.',
        direccion: 'El sistema tiene dueño y revisión mensual: no depende de quien lo construyó.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de este plan de mantenimiento falta o falla?',
          lineas: [
            'Responsable: la persona que lo construyó.',
            'Revisión mensual: obsolescencias, coste, errores y evaluación.',
            'Avisos de error: al correo de quien lo construyó.',
            'Plan de migración: probar el sustituto con la evaluación.',
          ],
          fallo: 2, porque: 'Si los avisos solo llegan a una persona, el día que no está nadie se entera de que el fichero no ha salido.', arreglo: 'Avisos a un buzón del equipo, con responsable y suplente con nombre.' },
      ],
      llevate: 'Un responsable con nombre y suplente, avisos al equipo y una revisión mensual: obsolescencias, coste, errores y evaluación.',
    },
  ],

  taller: {
    intro: 'Primero, completa un plan de mantenimiento a medias. Después, el de un sistema tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Completa este plan de mantenimiento del extractor.',
        original: 'Lo mantiene quien lo hizo. Si falla, se arregla.',
        modelo: 'Sistema: extractor de cambios del dato maestro · Responsable: [persona] · Suplente: [persona]\nModelo: [id] · Estado: activo · Revisión de obsolescencias: mensual\nPublicación: script automático en cada cambio; falla si hay secretos\nAvisos de error: buzón del equipo, con request-id\nRevisión mensual: obsolescencias, coste del mes, errores y evaluación (40 casos + 10 ataques)\nMigración: probar el sustituto con la evaluación al menos 4 semanas antes de la retirada\nCriterio de retirada: si en dos revisiones seguidas no cumple los criterios o ya no se usa',
        mira: [
          'Responsable y suplente con nombre.',
          'Avisos a un buzón del equipo.',
          'Revisión mensual con la evaluación.',
          'Plan de migración y criterio de retirada.',
        ] },
    ],
  },

  practica: [
    ['Lee el script de este campus', 'Abre herramientas/construir_web.py: qué copia, qué excluye y qué comprobación de secretos hace.', 10],
    ['Inventario de modelos', 'Lista tus procesos con IA, el modelo que usa cada uno y su estado en la página de obsolescencias.', 10],
    ['Plan de mantenimiento', 'Rellena la plantilla para uno de tus procesos.', 15],
  ],
  entregable: {
    titulo: 'El plan de despliegue y mantenimiento de un sistema tuyo',
    enunciado: 'Elige un sistema con IA que vaya a usar más gente que tú y escribe cómo se publica y cómo se mantiene, con la plantilla. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Cómo se publica: qué proceso, qué se excluye y qué se comprueba.',
      'Qué modelo usa, su estado y el plan de migración.',
      'Responsable, suplente, avisos y la revisión mensual.',
    ],
    rubrica: [
      ['Publicación', 'A mano.', 'Script reproducible que excluye lo que no debe salir.', 'Y comprobación automática de secretos que detiene la publicación.'],
      ['Modelos', 'No sabe qué modelo usa.', 'Inventario con estado y revisión mensual.', 'Y migración probada con la evaluación antes de la fecha.'],
      ['Responsable', 'Nadie, o solo quien lo construyó.', 'Responsable y suplente con nombre; avisos al equipo.', 'Y un plan de media página que puede seguir otra persona.'],
      ['Revisión', 'Sin revisión.', 'Mensual: obsolescencias, coste, errores y evaluación.', 'Y criterio escrito para retirar el sistema.'],
    ],
    revisar: 'Actúa como responsable de plataforma que va a heredar este sistema con IA. Evalúa mi plan con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí la publicación, el modelo, el responsable y la revisión]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué te faltaría para poder mantenerlo tú sin preguntar a nadie.',
  },

  errores: [
    ['Publicar a mano.', 'Script reproducible con comprobaciones.'],
    ['No saber qué modelo usa cada proceso.', 'Inventario y revisión mensual.'],
    ['Migrar de modelo sin evaluar.', 'Evaluación antes de cambiar.'],
    ['Sin responsable, o avisos a una sola persona.', 'Responsable, suplente y buzón del equipo.'],
  ],
  esencial: {
    resumen: [
      'Publicación reproducible: script, comprobaciones automáticas y despliegue en cada cambio.',
      'Ciclo de los modelos: activo, heredado, obsoleto y retirado; al menos 60 días de aviso.',
      'Inventario de modelos, revisión mensual y migración probada con la evaluación.',
      'Responsable y suplente con nombre, avisos al equipo y criterio de retirada.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Publicas a mano', 'Script de construcción y publicación automática.'],
      ['Hay secretos en el proyecto', 'Comprobación automática que bloquea la publicación.'],
      ['Un modelo que usas pasa a obsoleto', 'Evalúa el sustituto y migra antes de la fecha.'],
      ['Sale un modelo nuevo', 'Pruébalo con tu evaluación; cambia solo si mejora.'],
      ['Nadie revisa los registros', 'Responsable con nombre y revisión mensual.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Plan de mantenimiento de un sistema con IA', uso: 'Antes de desplegar.',
        texto: 'Sistema: [nombre] · Responsable: [persona] · Suplente: [persona]\nModelo: [id] · Estado: [activo/heredado/obsoleto] · Fecha de retirada: [si la hay]\nPublicación: [script] · Comprobaciones: [secretos, datos, archivos excluidos]\nAvisos: [buzón del equipo]\nEvaluación: [n casos] · Última ejecución: [fecha y resultado]\nRevisión mensual: obsolescencias, coste, errores, evaluación\nPlan de migración: [modelo sustituto] probado el [fecha] con resultado [x]\nCriterio de retirada: [cuándo se apaga]' },
    ],
  },
  repaso: [
    ['¿Qué ventaja tiene publicar con un script?', 'Es reproducible y comprueba en cada construcción que no salen secretos ni archivos que no deben.'],
    ['¿Con cuánta antelación avisa Anthropic antes de retirar un modelo público?', 'Al menos 60 días.'],
    ['¿Qué haces cuando un modelo pasa a obsoleto?', 'Probar el sustituto con tu evaluación y migrar antes de la fecha de retirada.'],
    ['¿Qué se revisa cada mes?', 'Obsolescencias, coste, registros de errores y la evaluación.'],
  ],
  masAlla: [
    ['Qué pasa al retirarse', 'En la API, una petición a un modelo retirado devuelve un error 404 de «no encontrado». El proceso no se degrada: se para.'],
    ['Auditar el uso por modelo', 'Desde la Consola se puede exportar el uso por modelo y por clave, útil para encontrar procesos olvidados que aún usan un modelo antiguo.'],
    ['Este campus', 'La publicación del campus sigue esta lección: herramientas/construir_web.py genera solo la carcasa, comprueba secretos y escribe cabeceras de seguridad, y la plataforma la publica en cada envío.'],
  ],
  glosario: [
    ['Despliegue', 'Poner una versión de un sistema a disposición de sus usuarios.'],
    ['Despliegue continuo', 'Publicar automáticamente cada cambio aprobado, siempre por el mismo proceso.'],
    ['Obsoleto (deprecated)', 'Modelo que sigue funcionando pero tiene fecha de retirada.'],
    ['Responsable del sistema', 'Persona que responde de un sistema en producción.'],
  ],
  fuentes: [
    ['Claude Docs · Model deprecations', 'https://platform.claude.com/docs/en/about-claude/model-deprecations'],
  ],
};
