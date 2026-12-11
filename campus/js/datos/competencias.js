// Mapa de competencias y catálogo de roles (plan «Academia más profunda», docs/plan-profundidad.md, 2026-11-26).
// SOLO DATOS. Es público (no lleva contenido de lecciones): títulos de competencias, roles y qué lecciones trabajan cada competencia.
// - COMPETENCIAS: 12, comunes a todos los roles.
// - LECCION_COMPETENCIAS: id de lección → competencias que trabaja (la primera es la principal).
// - ROLES: cada rol con su familia, nivel realista, prioridad (1 = encaje directo), competencias clave e importantes y qué falta fuera de la academia
//   (en general, para cualquier persona; la versión personal vive en lecciones/personal/cv-roles.js, solo para administradores).

window.COMPETENCIAS = [
  { id: 'C1', titulo: 'Descubrir y priorizar procesos', detalle: 'Mapear un proceso, medir su coste y decidir qué automatizar primero (valor/esfuerzo, BPMN, SIPOC, process mining).' },
  { id: 'C2', titulo: 'Especificar soluciones', detalle: 'Requisitos y criterios de aceptación comprobables antes de construir; encargos que otro puede ejecutar.' },
  { id: 'C3', titulo: 'Comunicarse con la IA', detalle: 'Elegir chat, agente o sistema; dar el contexto justo; pedir, corregir y estructurar la salida.' },
  { id: 'C4', titulo: 'Automatizar procesos con IA', detalle: 'Flujos con IA (Power Automate, conectores, salidas estructuradas) con validación, aprobación humana y registro.' },
  { id: 'C5', titulo: 'Dirigir agentes sin programar', detalle: 'Encargar, revisar y aceptar el trabajo de agentes como un jefe de proyecto exigente.' },
  { id: 'C6', titulo: 'Analizar datos con IA y verificar cifras', detalle: 'Usar la IA para analizar datos de personas y negocio con cifras trazables y comprobadas.' },
  { id: 'C7', titulo: 'Evaluar la calidad y medir el impacto', detalle: 'Evaluaciones con casos etiquetados, cifras de antes y después y fallos documentados.' },
  { id: 'C8', titulo: 'Proteger datos y sistemas', detalle: 'Mínimo privilegio, datos mínimos, inyección de instrucciones, usuarios y claves.' },
  { id: 'C9', titulo: 'Gobierno, normativa y ética', detalle: 'RGPD, AI Act, representación de los trabajadores, inventario, responsables y revisión.' },
  { id: 'C10', titulo: 'Evaluar y comprar soluciones de IA', detalle: 'Elegir entre construir y comprar, preguntar al proveedor y revisar datos, coste y dependencia.' },
  { id: 'C11', titulo: 'Caso de negocio y comunicación a dirección', detalle: 'Coste, ahorro y riesgo en cifras; contarlo en cinco minutos a quien decide.' },
  { id: 'C12', titulo: 'Liderar la adopción y formar', detalle: 'Que el equipo lo use de verdad: formación, normas de uso y medición de la adopción.' },
];

window.LECCION_COMPETENCIAS = {
  // 01 · Entiende la IA
  '01-00': ['C3', 'C5'], '01-01': ['C3'], '01-02': ['C3'], '01-03': ['C3'], '01-04': ['C3', 'C10'], '01-05': ['C6', 'C7'],
  '01-06': ['C3', 'C10'], '01-09': ['C3', 'C10'], '01-07': ['C3'], '01-08': ['C3'],
  // 02 · Cómo hablarle a Claude
  '02-01': ['C3', 'C2'], '02-05': ['C3', 'C7'], '02-08': ['C3'], '02-09': ['C3', 'C7'], '02-03': ['C3'], '02-04': ['C3', 'C4'], '02-07': ['C6', 'C8'],
  // 03 · Organiza tu trabajo
  '03-01': ['C3', 'C5'], '03-02': ['C3'], '03-03': ['C3', 'C12'], '03-04': ['C5', 'C12'], '03-05': ['C12'], '03-06': ['C3', 'C6'], '03-07': ['C3', 'C4'], '03-08': ['C6', 'C3'], '03-09': ['C8', 'C4'], '03-10': ['C5', 'C8'], '03-11': ['C9', 'C10', 'C6', 'C8'],
  // 04 · Conecta y trabaja con archivos
  '04-01': ['C4', 'C8'], '04-02': ['C4'], '04-03': ['C6'], '04-04': ['C5'], '04-05': ['C4', 'C8'], '04-06': ['C3'], '04-07': ['C6', 'C7'], '04-08': ['C6', 'C4'],
  // 05 · Proyectos grandes
  '05-09': ['C5'], '05-10': ['C8', 'C5'], '05-11': ['C5', 'C12'], '05-12': ['C5', 'C10'], '05-01': ['C5', 'C2'], '05-02': ['C2'], '05-03': ['C2', 'C5'], '05-04': ['C5'], '05-05': ['C5', 'C2'], '05-07': ['C5'],
  // 06 · Agentes y Claude Code
  '13-01': ['C8'], '13-02': ['C6', 'C4'], '13-03': ['C4', 'C10'], '13-04': ['C5', 'C10'], '13-05': ['C5', 'C8'], '13-06': ['C8', 'C10'],
  '06-01': ['C5', 'C4'], '06-10': ['C5', 'C4'], '06-02': ['C4', 'C5'], '06-03': ['C5'], '06-04': ['C5'], '06-11': ['C5', 'C6'], '06-12': ['C5', 'C8'], '06-13': ['C4', 'C10'], '06-05': ['C5'], '06-06': ['C4', 'C5'],
  '06-07': ['C5', 'C8'], '06-08': ['C8', 'C5'], '06-09': ['C5'],
  // 07 · Arquitectura en producción
  '07-02': ['C7'], '07-03': ['C7', 'C4'], '07-05': ['C8'], '07-07': ['C4', 'C9'], '07-01': ['C4'], '07-04': ['C11'],
  // 08 · Gobierno, negocio y carrera
  '08-01': ['C9', 'C8'], '08-02': ['C9'], '08-03': ['C11', 'C1'], '08-04': ['C12', 'C11'], '08-05': ['C11'], '08-06': ['C9', 'C6'], '08-07': ['C11', 'C9'],
  // 09 · IA y automatización en la empresa
  '09-01': ['C1'], '09-02': ['C4'], '09-03': ['C4', 'C2'], '09-04': ['C8'], '09-05': ['C8', 'C4'], '09-06': ['C9'], '09-07': ['C9', 'C12'],
  // 10 · Dirigir agentes sin programar
  '10-01': ['C5', 'C2'], '06-14': ['C5', 'C8'], '06-15': ['C5'], '06-16': ['C5', 'C11'], '06-17': ['C4', 'C5'], '10-03': ['C5', 'C7'], '10-04': ['C5'], 
  // 11 · Entender la tecnología sin programar
  '11-01': ['C10', 'C2'], '11-02': ['C8'], '11-03': ['C10', 'C8'], '11-04': ['C10', 'C4'], '11-05': ['C1', 'C10'], '11-06': ['C8', 'C10'], '11-07': ['C10', 'C2'],
  // 12 · Proyecto final
  '12-01': ['C1', 'C2'], '12-02': ['C4', 'C8'], '12-03': ['C5', 'C6'], '12-04': ['C7', 'C6', 'C11'], '12-05': ['C11', 'C9', 'C12'],
};

window.FAMILIAS_ROL = {
  A: 'Personas y RR. HH.', B: 'Finanzas y control', C: 'Datos y BI', D: 'Automatización e IA', E: 'Consultoría', F: 'Formación',
};

// prioridad: 1 = encaje directo con lo que enseña la academia · 2 = con algo más de experiencia o una certificación · 3 = opcional o más adelante
window.ROLES = [
  { id: 'people-analytics', familia: 'A', titulo: 'People Analytics Specialist (sénior)', nivel: 'Medio', prioridad: 1, clave: ['C6', 'C7', 'C11'], importante: ['C3', 'C8', 'C9'], falta: 'Casos de análisis con IA y cifras verificadas en un portafolio; conocer bien los indicadores de RR. HH. de tu organización.' },
  { id: 'hr-data-reporting', familia: 'A', titulo: 'HR Data & Reporting Specialist', nivel: 'Medio', prioridad: 2, clave: ['C6', 'C4'], importante: ['C8', 'C7', 'C11'], falta: 'Experiencia con reporting automatizado y con la calidad del dato maestro de un sistema de RR. HH.' },
  { id: 'workforce-planning', familia: 'A', titulo: 'Workforce Planning Analyst', nivel: 'Medio', prioridad: 2, clave: ['C6', 'C11'], importante: ['C7', 'C1'], falta: 'Experiencia en planificación de plantilla y escenarios; la academia aporta la automatización y la IA.' },
  { id: 'hris-analyst', familia: 'A', titulo: 'HRIS Analyst', nivel: 'Júnior o medio', prioridad: 2, clave: ['C4', 'C8', 'C2'], importante: ['C6', 'C10'], falta: 'Conocimiento funcional de un sistema de RR. HH. concreto: se aprende en el puesto.' },
  { id: 'hr-automation', familia: 'A', titulo: 'HR Automation Specialist (Power Platform + IA)', nivel: 'Medio', prioridad: 1, clave: ['C1', 'C4', 'C5'], importante: ['C2', 'C8', 'C9'], falta: 'Un portafolio con dos procesos automatizados y medidos.' },
  { id: 'hr-digital', familia: 'A', titulo: 'HR Digital Transformation / HR Tech Specialist', nivel: 'Medio', prioridad: 2, clave: ['C10', 'C12', 'C1'], importante: ['C9', 'C11', 'C2'], falta: 'Experiencia con proveedores de tecnología de RR. HH. y con proyectos de adopción.' },
  { id: 'total-rewards', familia: 'A', titulo: 'Compensation & Benefits / Total Rewards Analyst', nivel: 'Júnior o medio', prioridad: 2, clave: ['C6', 'C9'], importante: ['C8', 'C11'], falta: 'Registro retributivo, brecha salarial y la normativa de transparencia retributiva vigente en tu país.' },
  { id: 'talent-intelligence', familia: 'A', titulo: 'Talent Intelligence / Talent Acquisition Analytics', nivel: 'Júnior o medio', prioridad: 3, clave: ['C6', 'C9'], importante: ['C7', 'C10'], falta: 'Gobierno muy sólido: la IA en selección es de alto riesgo según el AI Act.' },
  { id: 'hr-fpa', familia: 'B', titulo: 'HR FP&A / People Cost Analyst', nivel: 'Medio', prioridad: 2, clave: ['C6', 'C11'], importante: ['C4', 'C7'], falta: 'Bases de control de gestión y de costes de personal; la academia aporta la automatización y la IA.' },
  { id: 'fpa', familia: 'B', titulo: 'FP&A / Business Controller Analyst', nivel: 'Júnior o medio', prioridad: 3, clave: ['C6', 'C11'], importante: ['C4'], falta: 'Contabilidad de gestión y control presupuestario: vienen de la formación y la experiencia, no de la academia.' },
  { id: 'financial-data', familia: 'B', titulo: 'Financial Data Analyst (banca o inversión)', nivel: 'Júnior o medio', prioridad: 3, clave: ['C6', 'C7'], importante: ['C3', 'C11'], falta: 'Conocimiento del sector financiero y un portafolio de análisis con datos públicos.' },
  { id: 'bi-analyst', familia: 'C', titulo: 'BI Analyst / Power BI Developer', nivel: 'Medio', prioridad: 2, clave: ['C6', 'C2'], importante: ['C4', 'C11'], falta: 'Dominio de una herramienta de BI (por ejemplo, Power BI); la academia aporta la IA aplicada.' },
  { id: 'business-data', familia: 'C', titulo: 'Business Data Analyst', nivel: 'Medio', prioridad: 2, clave: ['C6', 'C11'], importante: ['C1', 'C3'], falta: 'Casos de negocio con datos de áreas distintas de RR. HH.' },
  { id: 'data-governance', familia: 'C', titulo: 'Data Quality / Data Governance Analyst', nivel: 'Júnior o medio', prioridad: 2, clave: ['C8', 'C9', 'C6'], importante: ['C1'], falta: 'Marcos de gobierno del dato (fuera del objetivo principal de la academia).' },
  { id: 'analytics-engineer', familia: 'C', titulo: 'Analytics Engineer', nivel: 'Júnior', prioridad: 3, clave: ['C6', 'C5'], importante: ['C2', 'C7'], falta: 'SQL y modelado de datos avanzados: fuera del objetivo «sin programar».' },
  { id: 'power-platform', familia: 'D', titulo: 'Intelligent Automation / Power Platform Specialist', nivel: 'Júnior o medio', prioridad: 1, clave: ['C4', 'C1'], importante: ['C2', 'C8', 'C10'], falta: 'Una certificación oficial de Power Platform (comprueba cuál sigue vigente).' },
  { id: 'ai-business-analyst', familia: 'D', titulo: 'AI Automation Specialist / AI Business Analyst', nivel: 'Júnior o medio', prioridad: 2, clave: ['C2', 'C3', 'C4', 'C7'], importante: ['C1', 'C5'], falta: 'Dos casos especificados, construidos y evaluados.' },
  { id: 'ai-product', familia: 'D', titulo: 'AI Product Analyst / Product Owner júnior', nivel: 'Júnior', prioridad: 3, clave: ['C2', 'C7', 'C11'], importante: ['C5', 'C12'], falta: 'Historias de usuario y priorización de producto; ayudan los proyectos propios.' },
  { id: 'ai-adoption', familia: 'D', titulo: 'AI Adoption & Enablement Specialist', nivel: 'Júnior o medio', prioridad: 2, clave: ['C12', 'C3'], importante: ['C11', 'C9'], falta: 'Un programa de formación en IA medido en un equipo real.' },
  { id: 'ai-governance', familia: 'D', titulo: 'Responsible AI / AI Governance Analyst', nivel: 'Júnior', prioridad: 2, clave: ['C9', 'C8', 'C10'], importante: ['C7'], falta: 'ISO/IEC 42001 y el marco de riesgos de IA del NIST.' },
  { id: 'process-analyst', familia: 'D', titulo: 'Process Analyst / Process Improvement (BPM)', nivel: 'Júnior o medio', prioridad: 2, clave: ['C1', 'C2'], importante: ['C4', 'C11'], falta: 'BPMN, SIPOC y minería de procesos (process mining).' },
  { id: 'consultor-data-ai', familia: 'E', titulo: 'Consultor júnior / asociado de Data & AI', nivel: 'Júnior', prioridad: 1, clave: ['C1', 'C2', 'C11'], importante: ['C3', 'C4', 'C10'], falta: 'Saber presentar tus casos como propuestas para un cliente; ayuda la experiencia comercial.' },
  { id: 'consultor-hr-transformation', familia: 'E', titulo: 'Consultor de HR Transformation / People Advisory', nivel: 'Júnior', prioridad: 2, clave: ['C1', 'C12', 'C11'], importante: ['C9', 'C10'], falta: 'Procesos de RR. HH. de extremo a extremo y gestión del cambio.' },
  { id: 'consultor-power-platform', familia: 'E', titulo: 'Consultor funcional de Microsoft Power Platform', nivel: 'Júnior', prioridad: 2, clave: ['C4', 'C2'], importante: ['C1', 'C8'], falta: 'Una certificación de Power Platform.' },
  { id: 'ai-trainer', familia: 'F', titulo: 'AI Trainer / Learning Designer', nivel: 'Júnior o medio', prioridad: 3, clave: ['C12', 'C3'], importante: ['C11'], falta: 'Un programa formativo propio, diseñado y medido, como prueba de diseño instruccional.' },
];
