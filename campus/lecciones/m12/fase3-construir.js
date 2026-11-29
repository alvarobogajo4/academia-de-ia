// Proyecto final · Fase 3 · Construir por fases con agentes (formato v5: solo datos)
// Integra 05.1-10.4, 06.3, 06.7-06.8, 09.3 y 10.1-10.4.
window.LECCIONES_V5['12-03'] = {
  id: '12-03', modulo: '12', orden: 3,
  titulo: 'Fase 3 · Construir por fases con agentes',
  subtitulo: 'Datos ficticios, esqueleto, P1 y P2: cada fase con su evidencia y su commit',
  minutos: 15, minPractica: 240, dominios: ['D2', 'D5'],
  aprender: [
    ['Preparar datos ficticios realistas', 'Una exportación con la forma del sistema de RR. HH., sin nadie real.'],
    ['Construir dirigiendo', 'Ciclo pedir → plan → actuar → comprobar → guardar.'],
    ['Dejar rastro', 'Bitácora, progreso y commits que cuentan la historia.'],
  ],
  idea: {
    texto: [
      'Construyes como has aprendido: <strong>un proyecto con su esqueleto</strong> (CLAUDE.md, permisos, hook que protege los originales, git), <strong>datos ficticios</strong> generados con la forma de la exportación del sistema de RR. HH. y <strong>fases cortas</strong>, cada una con su evidencia y su commit. Primero P1 (el informe), después P2 (el buzón).',
      'Tu papel no es escribir código: es <strong>dirigir y revisar</strong>. Plan antes de actuar, Esc si se desvía, evidencia antes de guardar, las cuatro preguntas de revisión y /clear tras dos correcciones fallidas. La bitácora de cada fase será la materia prima de tu caso de estudio.',
    ],
    visual: { tipo: 'tabla', titulo: 'Fases de construcción', ancho: 680, cab: ['Fase', 'Resultado', 'Evidencia'], filas: [
      ['0 · Esqueleto', 'Carpetas, CLAUDE.md, permisos, hook, git', 'Intento de editar originales bloqueado'],
      ['1 · Datos ficticios', 'Exportación de 300 empleados ficticios', 'Columnas y fechas como el sistema de RR. HH.; ningún nombre real'],
      ['2 · Cálculo (P1)', 'Rotación y absentismo por área con fórmulas', 'Prueba de cuadre que pasa'],
      ['3 · Informe (P1)', 'Informe con comentario revisado', 'Informe generado y revisado'],
      ['4 · Flujo (P2)', 'Buzón: prompt JSON, validación, aprobación, registro', 'Tres casos normales y tres raros con su resultado'],
    ] },
  },
  pasos: [
    ['Monta el esqueleto', 'Plantilla de la lección 05.1 y hook de originales (06.7).'],
    ['Genera los datos ficticios', 'Con la plantilla de esta lección; revisa que no haya nadie real.'],
    ['Construye P1 por fases', 'Plan, fase, evidencia, commit; una cosa cada vez.'],
    ['Construye P2', 'Diseño del 09.3 y prueba con casos raros.'],
    ['Anota cada fase', 'Bitácora: qué se hizo, por qué y qué falló.'],
  ],
  regla: '<strong>una fase, una evidencia, un commit</strong>; y la bitácora al día.',
  antesDespues: [
    ['Pedir «construye el asistente de RR. HH. completo» en una sola sesión.',
     'Cinco fases de una o dos sesiones, cada una con su evidencia. La fase 2 falló en el cuadre por un formato de fecha; quedó en la bitácora como aprendizaje.',
     'Fases cortas y fallos documentados'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El agente se desvía', 'Esc y redirige.'],
    ['Dos correcciones fallidas', '/clear y petición nueva.'],
    ['Una cifra no cuadra', 'Diagnostica antes de corregir (lección 10.6).'],
    ['Termina una fase', 'Evidencia, cuatro preguntas, commit y bitácora.'],
  ] },
  alarma: 'revisa los datos ficticios antes de usarlos: que no se cuele ningún nombre, documento o dato real, aunque sea «de ejemplo». Un portafolio con datos de personas reales invalida todo el proyecto.',
  errores: [
    ['Todo en una sesión.', 'Fases cortas.'],
    ['Sin evidencia por fase.', 'Prueba o captura antes del commit.'],
    ['Bitácora al final.', 'Al cerrar cada fase.'],
  ],
  practica: [
    ['Esqueleto y datos', 'Fases 0 y 1 con sus evidencias.', 60],
    ['P1', 'Fases 2 y 3 del informe.', 90],
    ['P2', 'Fase 4 del buzón con seis casos de prueba.', 90],
  ],
  esencial: {
    resumen: [
      'Esqueleto con permisos y hook; datos ficticios con forma del sistema de RR. HH.',
      'P1 y después P2, en fases cortas con evidencia y commit.',
      'Dirigir y revisar: plan, Esc, evidencia, cuatro preguntas, /clear.',
      'Bitácora en cada fase.',
    ],
    tabla: { titulo: 'Entregables de la fase 3', cab: ['Entregable', 'Listo si…'], filas: [
      ['Repositorio con historial', 'Un commit por fase con mensaje claro'], ['Datos ficticios', 'Revisados: nadie real'], ['P1 y P2 funcionando', 'Con sus evidencias'], ['Bitácora', 'Una entrada por fase'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Generar una exportación ficticia', uso: 'Fase 1: datos para el proyecto sin personas reales.',
        texto: 'Genera datos/originales/exportacion_ficticia.csv con 300 empleados FICTICIOS con la forma de una exportación de un HRIS:\nColumnas: id_empleado (E-000001…), area, puesto, fecha_alta (dd/mm/aaaa), fecha_baja (vacía si activo), tipo_baja (voluntaria/no voluntaria/vacía), jornada, centro.\nSin nombres ni documentos de identidad. Distribución realista: 5 áreas, rotación anual entre 8 % y 15 %.\nIncluye 5 casos raros a propósito (fecha mal formada, área vacía, baja anterior al alta…) y lístalos en datos/casos_raros.md.\nNo modifiques nada fuera de datos/.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Entrada de bitácora por fase', uso: 'Al cerrar cada fase.',
        texto: 'Fase [n] · [fecha]\nObjetivo: [...]\nEvidencia: [prueba / captura / cifra]\nQué falló y cómo se resolvió: [...]\nDecisión tomada y alternativa descartada: [...]\nCommit: [mensaje]' },
    ],
  },
  repaso: [
    ['¿Qué incluye el esqueleto del proyecto?', 'Carpetas, CLAUDE.md, permisos, hook que protege los originales y git.'],
    ['¿Qué tres cosas cierran cada fase?', 'La evidencia, el commit y la entrada de bitácora.'],
  ],
  masAlla: [
    ['Los casos raros a propósito', 'Incluir datos mal formados en la exportación ficticia te permite demostrar que tu sistema los detecta: es una evidencia potente en una entrevista.'],
  ],
  glosario: [
    ['Datos ficticios', 'Datos inventados con la forma de los reales, sin ninguna persona real.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Hooks guide', 'https://code.claude.com/docs/en/hooks-guide'],
  ],
};
