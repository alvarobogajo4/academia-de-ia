// Guía del módulo 03 (formato v7, 2026-11-27): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['03'] = {
  porque: [
    'En el módulo 02 aprendiste a pedir bien una vez. Este módulo trata de no tener que volver a pedirlo: dejar cada información en su sitio para que Claude trabaje con tus reglas, tus documentos, tus procedimientos y tu marca sin que se los repitas.',
    'Es el paso de usar la IA a organizar el trabajo con IA, y lo que permite que un equipo entero obtenga resultados iguales. Un analista que monta proyectos, skills y archivos auditables no solo trabaja más rápido: deja procesos que otros pueden usar.',
  ],
  caso: 'Seis situaciones de un departamento de RR. HH.: unas instrucciones de perfil de 60 líneas que estorban, una definición de absentismo que Claude sigue recordando, el proyecto compartido de vacaciones y permisos, cinco informes trimestrales con cinco formatos, presentaciones con un azul distinto cada una y un Excel de rotación que nadie pudo recalcular.',
  requisitos: [
    'Haber hecho el módulo 02 (pedir bien), o al menos su diagnóstico.',
    'Tener acceso a proyectos y skills en Claude (en planes de pago) y, si puede ser, a la ejecución de código activada.',
    'Saber qué permite tu empresa sobre proyectos compartidos, memoria y skills de organización (o a quién preguntarlo).',
  ],
  diagnostico: [
    { l: '03-01', p: '¿Dónde pones la definición de rotación que usa tu comité?',
      o: ['En las instrucciones del perfil', 'En las instrucciones del proyecto de People Analytics', 'En la memoria', 'En cada mensaje'], c: 1 },
    { l: '03-02', p: 'Claude sigue usando una definición que cambió hace tres meses. ¿Dónde debe quedar la nueva?',
      o: ['En la memoria, pidiéndole que la recuerde', 'Por escrito en las instrucciones del proyecto, y revisar la memoria', 'En un chat de incógnito', 'En cada mensaje'], c: 1 },
    { l: '03-03', p: 'Vas a compartir un proyecto de consultas con diez personas. ¿Qué haces antes?',
      o: ['Subir todos los documentos que tengas', 'Probarlo con diez preguntas de respuesta conocida, tres trampa', 'Nada: se corrige sobre la marcha', 'Darles a todos permiso para editar'], c: 1 },
    { l: '03-04', p: 'Tu skill del informe trimestral solo se activa cuando la nombras. ¿Qué mejoras?',
      o: ['El procedimiento', 'La descripción: qué hace y cuándo usarla', 'El nombre del zip', 'Nada: siempre hay que nombrarla'], c: 1 },
    { l: '03-05', p: 'Cada presentación sale con un azul distinto. ¿Qué falta?',
      o: ['Un modelo mejor', 'Los colores con su código exacto en una skill de marca', 'Pedir «los colores de la empresa» con más énfasis', 'Hacerlas a mano'], c: 1 },
    { l: '03-06', p: 'El comité querrá recalcular la rotación con otros supuestos. ¿Qué Excel pides?',
      o: ['Uno con los resultados finales', 'Uno con Datos, Supuestos, Resumen con fórmulas y Comprobaciones', 'Uno con gráficos', 'Un CSV'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Cada información en el sitio con el alcance justo: perfil para todo, proyecto para un tema, skill para una tarea y mensaje para hoy.',
      'La memoria es para preferencias; las reglas que deben cumplirse, por escrito; lo delicado, en incógnito.',
      'Un proyecto compartido se monta con lo vigente, instrucciones con sus límites y una prueba de diez preguntas antes de abrirlo.',
      'Los procedimientos repetidos y la marca van en skills: se escriben una vez, se activan por su descripción y tienen dueño y versión.',
      'Los archivos se piden para que calculen y se puedan revisar, y nunca se mezcla lo externo con datos sensibles.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['Repites lo mismo en cada conversación', '03.1 · Dónde va cada cosa'],
      ['Claude recuerda algo antiguo o delicado', '03.2 · La memoria'],
      ['El equipo responde distinto a la misma pregunta', '03.3 · Proyectos'],
      ['Cada persona hace el mismo procedimiento a su manera', '03.4 · Skills'],
      ['Los documentos no tienen la imagen de la empresa', '03.5 · La marca'],
      ['Las cifras no se pueden recalcular o no coinciden', '03.6 · Documentos y archivos'],
    ] },
  },
  proyecto: {
    titulo: 'El espacio de trabajo con IA de un proceso de tu equipo',
    enunciado: 'Elige un proceso de tu equipo que produzca un documento recurrente (el informe mensual de plantilla, las respuestas a consultas, el plan de formación) y monta su espacio de trabajo completo en Claude, con datos ficticios que imiten tu exportación del sistema de RR. HH. Es la suma de los entregables del módulo, aplicada a un solo proceso.',
    entrega: [
      'El reparto de la información: qué va en el perfil, en el proyecto, en skills y en el mensaje (03.1).',
      'La política de memoria del proceso: qué se recuerda y qué va por escrito (03.2).',
      'El proyecto compartido, con sus instrucciones, su conocimiento y la prueba de diez preguntas (03.3).',
      'La skill del procedimiento y la de marca, con su descripción probada (03.4, 03.5).',
      'Un archivo de salida auditable y la comprobación de que recalcula (03.6).',
    ],
    rubrica: [
      ['Organización', 'Todo en un mismo sitio.', 'Cada información con el alcance justo.', 'Y sin duplicados, con fecha de revisión.'],
      ['Proyecto', 'Sin probar ni límites.', 'Probado con diez preguntas y con permisos decididos.', 'Y con quién lo mantiene cuando cambien las fuentes.'],
      ['Skills', 'Procedimiento descrito en cada petición.', 'Skill que se activa sin nombrarla.', 'Y skill de marca con dueño y versión.'],
      ['Salida', 'Valores pegados.', 'Archivo auditable que recalcula.', 'Y la presentación generada desde él.'],
      ['Seguridad', 'Datos personales en sitios permanentes.', 'Ningún dato personal fuera del mensaje.', 'Y lo externo separado de lo sensible.'],
    ],
    revisar: 'Actúa como responsable de un equipo de RR. HH. que va a adoptar este espacio de trabajo. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<espacio>\n[pega aquí el reparto, la política de memoria, el proyecto, las skills y el archivo de salida]\n</espacio>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pasaría si mañana la persona que lo montó se fuera de vacaciones un mes.',
  },
};
