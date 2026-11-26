// Lección 07.4 · Desplegar y mantener (formato v5: solo datos)
// Fuentes: Claude Docs · Model deprecations; caso real: este campus (herramientas/construir_web.py). Verificadas el 2026-11-25.
window.LECCIONES_V5['07-07'] = {
  id: '07-07', modulo: '07', orden: 4,
  titulo: 'Desplegar y mantener',
  subtitulo: 'Publicar de forma reproducible y mantener vivo un sistema cuyos modelos cambian',
  minutos: 20, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Publicar con un proceso, no a mano', 'Un script que construye solo lo publicable y comprueba que no van secretos.'],
    ['Planificar el cambio de modelo', 'Ciclo de vida de los modelos y aviso mínimo antes de retirarlos.'],
    ['Mantener con método', 'Evaluación antes de cada cambio, registros y una persona responsable.'],
  ],
  idea: {
    texto: [
      'Desplegar no es «subir los archivos». Es un <strong>proceso reproducible</strong>: un script decide qué se publica, comprueba lo que no debe salir y la plataforma lo ejecuta en cada cambio. Este campus lo hace así: un script construye solo la carcasa (sin lecciones ni secretos), falla si encuentra una clave secreta y añade cabeceras de seguridad; la plataforma de alojamiento lo publica en cada envío al repositorio.',
      'Y mantener un sistema con IA tiene una tarea propia: <strong>los modelos se retiran</strong>. La documentación de Anthropic describe su ciclo: activo, heredado, obsoleto (funciona, pero tiene fecha de retirada) y retirado (las peticiones fallan). Para los modelos públicos avisa con <strong>al menos 60 días</strong>. Quien no lo planifica descubre un día que su proceso ha dejado de funcionar.',
    ],
    visual: { tipo: 'tabla', titulo: 'Ciclo de vida de un modelo', ancho: 600, cab: ['Estado', 'Qué significa', 'Qué haces'], filas: [
      ['Activo', 'Recomendado', 'Usarlo'],
      ['Heredado', 'Sigue disponible, ya no es el recomendado', 'Planificar el cambio'],
      ['Obsoleto', 'Funciona, con fecha de retirada', 'Probar el sustituto con tu evaluación y migrar'],
      ['Retirado', 'Las peticiones fallan', 'Demasiado tarde'],
    ] },
  },
  pasos: [
    ['Automatiza la publicación', 'Un script que construye lo publicable y la plataforma lo ejecuta en cada cambio.'],
    ['Comprueba en cada construcción', 'Que no van secretos ni datos, y que lo que no debe publicarse no está.'],
    ['Anota qué modelo usa cada proceso', 'Y revisa la página de obsolescencias cada mes.'],
    ['Migra con evaluación', 'Prueba el modelo sustituto con tu conjunto de pruebas antes de la fecha.'],
    ['Nombra un responsable', 'Quién recibe los avisos, revisa los registros y decide los cambios.'],
  ],
  regla: 'lo que se publica lo decide <strong>un script que se comprueba solo</strong>; lo que se mantiene, <strong>un calendario y una evaluación</strong>.',
  antesDespues: [
    ['Copiar la carpeta al servidor a mano; una vez se subió el .env con la clave.',
     'Script de construcción que copia solo lo publicable y falla si detecta una clave secreta; publicación automática en cada envío.',
     'Comprobar con código, no con memoria'],
    ['El clasificador de encuestas deja de funcionar un lunes: su modelo se retiró.',
     'Inventario de procesos con su modelo, revisión mensual de obsolescencias y migración probada con evaluación semanas antes.',
     'Planificar la retirada'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Publicas a mano', 'Script de construcción y publicación automática.'],
    ['Hay secretos en el proyecto', 'Comprobación automática que bloquea la publicación.'],
    ['Un modelo que usas pasa a obsoleto', 'Evalúa el sustituto y migra antes de la fecha.'],
    ['Sale un modelo nuevo', 'Pruébalo con tu evaluación; cambia solo si mejora.'],
    ['Nadie revisa los registros', 'Nombra un responsable.'],
  ] },
  alarma: 'un sistema sin responsable se degrada en silencio: modelos que se retiran, costes que suben y errores que nadie lee. Antes de desplegar, decide quién lo mantiene.',
  errores: [
    ['Publicar a mano.', 'Script reproducible.'],
    ['Confiar en acordarse de no subir secretos.', 'Comprobación automática.'],
    ['No saber qué modelo usa cada proceso.', 'Inventario.'],
    ['Migrar de modelo sin evaluar.', 'Evaluación antes de cambiar.'],
    ['Sin responsable.', 'Una persona con nombre.'],
  ],
  practica: [
    ['Lee el script de este campus', 'Abre herramientas/construir_web.py: identifica qué copia, qué excluye y qué comprobación de secretos hace.', 10],
    ['Inventario de modelos', 'Lista tus procesos con IA, el modelo que usa cada uno y su estado en la página de obsolescencias.', 10],
    ['Plan de mantenimiento', 'Rellena la plantilla para uno de tus procesos.', 5],
  ],
  esencial: {
    resumen: [
      'Publicación reproducible: script + comprobaciones + despliegue automático.',
      'Ciclo de los modelos: activo, heredado, obsoleto, retirado; aviso de al menos 60 días.',
      'Inventario de modelos, revisión mensual y migración con evaluación.',
      'Un responsable con nombre.',
    ],
    tabla: { titulo: 'Mantenimiento mensual', cab: ['Tarea', 'Hecho'], filas: [
      ['Revisar obsolescencias', '[ ]'], ['Revisar costes', '[ ]'], ['Revisar registros de errores', '[ ]'], ['Ejecutar la evaluación', '[ ]'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Plan de mantenimiento de un sistema con IA', uso: 'Antes de desplegar.',
        texto: 'Sistema: [nombre] · Responsable: [persona]\nModelo: [id] · Estado: [activo/heredado/obsoleto] · Fecha de retirada: [si la hay]\nPublicación: [script] · Comprobaciones: [secretos, datos, archivos excluidos]\nEvaluación: [n casos] · Última ejecución: [fecha y resultado]\nRevisión mensual: obsolescencias, costes, errores, evaluación\nPlan de migración: [modelo sustituto] probado el [fecha] con resultado [x]' },
    ],
  },
  repaso: [
    ['¿Qué ventaja tiene publicar con un script?', 'Es reproducible y comprueba en cada construcción que no salen secretos ni archivos que no deben.'],
    ['¿Con cuánta antelación avisa Anthropic antes de retirar un modelo público?', 'Al menos 60 días.'],
    ['¿Qué haces cuando un modelo pasa a obsoleto?', 'Probar el sustituto con tu evaluación y migrar antes de la fecha de retirada.'],
  ],
  masAlla: [
    ['Qué pasa al retirarse', 'En la API, una petición a un modelo retirado devuelve un error de «no encontrado». La documentación recomienda migrar antes, probar los sustitutos con tiempo y revisar la página con regularidad.'],
    ['Auditar el uso por modelo', 'Desde la Consola se puede exportar el uso por modelo y por clave, útil para encontrar procesos olvidados que aún usan un modelo antiguo.'],
    ['Este campus', 'La publicación del campus sigue esta lección: herramientas/construir_web.py genera solo la carcasa, comprueba secretos y escribe cabeceras de seguridad, y la plataforma la publica en cada envío.'],
  ],
  glosario: [
    ['Despliegue', 'Poner una versión de un sistema a disposición de sus usuarios.'],
    ['Obsoleto (deprecated)', 'Modelo que sigue funcionando pero tiene fecha de retirada.'],
    ['Reproducible', 'Que se puede repetir igual, sin pasos manuales.'],
  ],
  fuentes: [
    ['Claude Docs · Model deprecations', 'https://platform.claude.com/docs/en/about-claude/model-deprecations'],
  ],
};
