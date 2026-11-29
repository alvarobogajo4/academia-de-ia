// Proyecto final · Fase 1 · Elegir el caso y especificarlo (formato v5: solo datos)
// Integra 05.2, 08.1, 08.2, 09.1, 09.6, 10.5 y 11.5. Sin datos reales: todo con datos ficticios con forma del sistema de RR. HH.
window.LECCIONES_V5['12-01'] = {
  id: '12-01', modulo: '12', orden: 1,
  titulo: 'Fase 1 · Elegir el caso y especificarlo',
  subtitulo: 'Un problema real de RR. HH., medido, con su especificación y sus criterios de aceptación',
  minutos: 15, minPractica: 90, dominios: ['D1', 'D5'],
  aprender: [
    ['Elegir un caso que demuestre criterio', 'Frecuente, medible, con IA donde aporta y con riesgos controlables.'],
    ['Especificarlo como un profesional', 'Requisitos numerados con criterio de aceptación.'],
    ['Dejar claros los límites', 'Datos ficticios, semáforo legal y dependencia de la IA.'],
  ],
  idea: {
    texto: [
      'El proyecto final es tu <strong>caso insignia</strong>: lo que contarás en entrevistas y en LinkedIn. La propuesta por defecto es el <strong>asistente de RR. HH. de extremo a extremo</strong>: un informe mensual que se genera y se cuadra solo (P1, con Claude Code) y un buzón de consultas que se clasifica y responde con aprobación humana (P2, con Power Automate e IA). Puedes cambiar el caso si cumple los mismos criterios.',
      'Esta fase no construye nada: <strong>mide la situación de partida y escribe la especificación</strong>. Con ella decides qué hace la IA y qué no, qué datos se usan (siempre ficticios en el portafolio) y cómo sabrás que está terminado.',
    ],
    visual: { tipo: 'tabla', titulo: 'Criterios para elegir el caso', ancho: 640, cab: ['Criterio', 'El asistente de RR. HH.'], filas: [
      ['Frecuente', 'Informe mensual y decenas de consultas por semana'],
      ['Medible', 'Horas por informe, minutos por consulta, errores'],
      ['IA donde aporta', 'Entender consultas y redactar; cálculos con fórmulas'],
      ['Riesgo controlable', 'Semáforo verde: administrativo, con aprobación humana'],
      ['Demostrable sin datos reales', 'Exportación ficticia con forma del sistema de RR. HH.'],
    ] },
  },
  pasos: [
    ['Elige y escribe el caso en una frase', 'Problema, para quién y qué cambia.'],
    ['Mide la situación actual', 'Una semana: tiempos, volumen y errores (puedes estimar con tu experiencia y marcarlo).'],
    ['Déjate entrevistar', 'Plantilla de la lección 10.5 hasta tener SPEC.md.'],
    ['Añade los apartados obligatorios', 'Datos ficticios, semáforo legal (09.6), ficha de dependencia de IA (11.5).'],
    ['Revisa cada criterio', 'Que se pueda comprobar con una evidencia concreta.'],
  ],
  regla: 'no se construye nada hasta tener <strong>situación de partida medida y especificación con criterios comprobables</strong>.',
  antesDespues: [
    ['«Mi proyecto final es usar IA en RR. HH.».',
     '«Asistente de RR. HH.: informe de rotación de 16 h a menos de 3 h al mes con cifras cuadradas, y buzón de consultas de 14 a menos de 6 min por consulta con aprobación humana. Datos ficticios con forma del sistema de RR. HH.».',
     'Un caso con cifras de partida'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Tu caso decide sobre personas', 'Cámbialo o déjalo en sugerencia con decisión humana (semáforo ámbar).'],
    ['No puedes medir la situación actual', 'Estima con tu experiencia y márcalo como estimación.'],
    ['Necesitas datos', 'Genera una exportación ficticia (fase 3).'],
    ['El caso es enorme', 'Recórtalo a lo que puedas terminar en 6-8 semanas.'],
  ] },
  alarma: 'nada de la empresa en el proyecto: ni datos, ni capturas, ni nombres de sistemas internos. El portafolio se construye con datos ficticios; lo que apliques en tu trabajo lo cuentas como resultado, sin detalles.',
  errores: [
    ['Caso sin cifras de partida.', 'Medir o estimar y marcarlo.'],
    ['Especificación sin criterios comprobables.', 'Una evidencia por criterio.'],
    ['Datos reales «solo para probar».', 'Ficticios siempre.'],
  ],
  practica: [
    ['Tu caso en una frase', 'Escríbelo con problema, usuarios y resultado esperado.', 10],
    ['Mide o estima', 'Rellena la tabla de partida de la plantilla.', 20],
    ['SPEC.md', 'Entrevista con Claude hasta tener la especificación completa con criterios.', 60],
  ],
  esencial: {
    resumen: [
      'Caso insignia: frecuente, medible, IA donde aporta, riesgo controlable, demostrable sin datos reales.',
      'Fase 1 = medir y especificar; no se construye.',
      'SPEC.md con requisitos y criterios de aceptación comprobables.',
      'Apartados obligatorios: datos ficticios, semáforo legal y dependencia de IA.',
    ],
    tabla: { titulo: 'Entregables de la fase 1', cab: ['Entregable', 'Listo si…'], filas: [
      ['Caso en una frase', 'Dice problema, usuarios y resultado'], ['Situación de partida', 'Cifras medidas o estimadas'], ['SPEC.md', 'Cada requisito con criterio comprobable'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'SPEC.md del proyecto final', uso: 'Documento base del proyecto.',
        texto: '# [Nombre del proyecto]\n## Problema y situación de partida\n- [proceso]: [tiempo/volumen/errores hoy] (medido / estimado)\n## Usuarios\n- [perfil]: [qué hará]\n## Requisitos\nR1. [requisito] — Aceptación: [evidencia comprobable]\nR2. [...]\n## Datos\n- Solo datos ficticios con forma de exportación del sistema de RR. HH.: [columnas]\n## Legal y riesgos\n- Semáforo: [verde/ámbar] porque [...]; DPD / comité: [no aplica / previsto]\n## Dependencia de IA\n- IA dentro en: [pasos]; plan B: [...]; coste estimado: [...]\n## Fuera de alcance\n- [...]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Situación de partida', uso: 'Para medir antes de construir.',
        texto: 'Proceso | Volumen | Tiempo por unidad | Errores | Fuente (medido/estimado)\nInforme de rotación | 1/mes | [h] | [n/trimestre] | [...]\nBuzón de consultas | [n]/semana | [min] | [...] | [...]' },
    ],
  },
  repaso: [
    ['¿Qué cinco criterios debe cumplir el caso?', 'Frecuente, medible, IA donde aporta, riesgo controlable y demostrable sin datos reales.'],
    ['¿Qué se entrega en la fase 1?', 'El caso en una frase, la situación de partida y SPEC.md con criterios comprobables.'],
  ],
  masAlla: [
    ['Alternativas de caso', 'Otros casos que cumplen los criterios: preparación automática del cuadro de mando de absentismo con comentarios revisados; asistente de políticas internas con citas; clasificación de comentarios de la encuesta de clima con evaluación.'],
  ],
  glosario: [
    ['Caso insignia', 'El proyecto principal de tu portafolio, que demuestra tu criterio de principio a fin.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
