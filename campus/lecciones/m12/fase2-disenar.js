// Proyecto final · Fase 2 · Diseñar arquitectura y seguridad (formato v5: solo datos)
// Integra 06.1-06.2, 07.3, 09.2-09.4, 11.1-11.6.
window.LECCIONES_V5['12-02'] = {
  id: '12-02', modulo: '12', orden: 2,
  titulo: 'Fase 2 · Diseñar la arquitectura y la seguridad',
  subtitulo: 'Qué piezas, qué herramientas, qué datos, qué riesgos y qué pasa si algo falla',
  minutos: 15, minPractica: 75, dominios: ['D1', 'D4', 'D5'],
  aprender: [
    ['Dibujar la arquitectura', 'Piezas, herramientas y dónde interviene la IA.'],
    ['Escribir el modelo de amenazas', 'Qué lee, qué puede hacer y qué podría salir mal.'],
    ['Decidir los controles', 'Permisos mínimos, aprobación humana, plan B y registro.'],
  ],
  idea: {
    texto: [
      'Con la especificación aprobada, diseñas <strong>antes de construir</strong>. Para el asistente de RR. HH., la arquitectura tiene dos partes: <strong>P1</strong>, un proyecto en Claude Code que lee la exportación ficticia, calcula los indicadores con fórmulas, cuadra las cifras y genera el informe; y <strong>P2</strong>, un flujo de Power Automate que recibe consultas, usa un prompt con salida JSON, valida, pide aprobación y registra.',
      'El diseño incluye la <strong>seguridad desde el principio</strong>: un modelo de amenazas de una página, permisos mínimos, aprobación humana para todo lo que sale hacia personas y un plan B si la IA falla. Es la parte que más valoran quienes contratan.',
    ],
    visual: { tipo: 'tabla', titulo: 'Arquitectura del asistente de RR. HH.', ancho: 700, cab: ['Parte', 'Herramienta', 'IA', 'Control clave'], filas: [
      ['P1 · Informe mensual', 'Claude Code + Python/Excel', 'Comentario del informe (revisado)', 'Cuadre automático de cifras; hook que protege los originales'],
      ['P2 · Buzón de consultas', 'Power Automate', 'Prompt con salida JSON', 'Validación, aprobación en Teams, registro'],
      ['Datos', 'Exportación ficticia y lista de SharePoint de prueba', '—', 'Sin datos reales; columnas mínimas'],
      ['Gobierno', 'Inventario y fichas', '—', 'Responsable, suplente y revisión mensual'],
    ] },
  },
  pasos: [
    ['Dibuja las piezas', 'Con la tabla como modelo; una fila por parte.'],
    ['Marca dónde va la IA', 'Solo donde hay que entender o redactar (lección 11.5).'],
    ['Escribe el modelo de amenazas', 'Plantilla de la lección 07.3.'],
    ['Decide los controles', 'Permisos, hooks, aprobación, validación, plan B y registro.'],
    ['Revisa el diseño con Claude', 'Pídele que busque huecos antes de construir.'],
  ],
  regla: 'el diseño está listo cuando <strong>cada riesgo tiene su control</strong> y la IA solo está donde una regla no basta.',
  antesDespues: [
    ['Empezar a construir el flujo y pensar en la seguridad al final.',
     'Modelo de amenazas antes: aparece que los correos pueden traer instrucciones escondidas; el diseño ya incluye contenido marcado como no fiable y aprobación humana.',
     'Seguridad desde el diseño'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Un paso es un cálculo', 'Fórmula o código, sin IA.'],
    ['Algo sale hacia una persona', 'Aprobación humana.'],
    ['La IA puede fallar', 'Plan B: bandeja manual y aviso.'],
    ['Necesitas un conector no aprobado', 'Solicitud a TI o rediseño (lección 09.4).'],
  ] },
  alarma: 'si en el diseño aparece «enviar automáticamente» o «decidir sobre una persona» sin una persona en medio, vuelve a la especificación: el proyecto ya no es verde.',
  errores: [
    ['IA en todos los pasos.', 'Solo donde aporta.'],
    ['Seguridad al final.', 'Modelo de amenazas en el diseño.'],
    ['Sin plan B.', 'Bandeja manual y aviso.'],
  ],
  practica: [
    ['Tu tabla de arquitectura', 'Rellena la tabla para tu caso.', 20],
    ['Modelo de amenazas', 'Una página con la plantilla de la lección 07.3.', 25],
    ['Revisión del diseño', 'Pide a Claude que busque huecos con la plantilla y corrige.', 30],
  ],
  esencial: {
    resumen: [
      'Diseñar antes de construir: piezas, herramientas, IA, controles.',
      'Modelo de amenazas de una página.',
      'Aprobación humana para lo que sale hacia personas; plan B para los fallos.',
      'La IA solo donde una regla no basta.',
    ],
    tabla: { titulo: 'Entregables de la fase 2', cab: ['Entregable', 'Listo si…'], filas: [
      ['Tabla de arquitectura', 'Cada parte con herramienta, IA y control'], ['Modelo de amenazas', 'Cada riesgo con su control'], ['Revisión del diseño', 'Huecos encontrados y resueltos'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Revisión del diseño antes de construir', uso: 'Para encontrar huecos en tu arquitectura.',
        texto: 'Te paso la especificación (SPEC.md) y el diseño (tabla de arquitectura y modelo de amenazas) de mi proyecto.\nBusca huecos como lo haría un responsable de seguridad y un jefe de proyecto exigente:\n1. Requisitos sin pieza que los cumpla.\n2. Riesgos sin control (datos, inyección, permisos, fallos).\n3. Pasos con IA que podrían ser reglas.\n4. Qué pasa si la IA o un conector fallan.\nPara cada hueco: gravedad y qué cambiarías.' },
    ],
  },
  repaso: [
    ['¿Qué debe tener el diseño antes de construir?', 'Las piezas con su herramienta, dónde va la IA y un control para cada riesgo del modelo de amenazas.'],
    ['¿Dónde pones aprobación humana?', 'En todo lo que sale hacia una persona.'],
  ],
  masAlla: [
    ['Si no tienes Power Automate en casa', 'Para el portafolio puedes documentar el diseño del flujo y construirlo en el entorno que te permita tu empresa con datos ficticios, o simular el flujo con un artefacto o un script; lo que se evalúa es el diseño, los controles y las cifras.'],
  ],
  glosario: [
    ['Modelo de amenazas', 'Análisis de qué podría salir mal y cómo se evita.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Docs · Mitigate jailbreaks and prompt injections', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks'],
  ],
};
