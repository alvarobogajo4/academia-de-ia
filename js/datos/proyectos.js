// Proyectos reales que construiremos aplicando el curso, pensados para poder venderse a clientes.
// estado: 'propuesta' | 'en-curso' | 'terminado'

const PROYECTOS = [
  {
    id: 'analizador-empresas', nombre: 'Analizador de empresas y carteras', estado: 'propuesta',
    cliente: 'Inversores particulares, asesores financieros independientes y clubs de inversión.',
    problema: 'Revisar cientos de empresas y varias carteras a mano lleva horas y se hace sin método.',
    solucion: 'Criba automática con datos de mercado, análisis de los finalistas con IA, comparación frente a rivales y seguimiento diario de carteras.',
    cobro: 'Suscripción mensual por usuario; plan superior con informes semanales.',
    pilares: ['economia', 'conexiones', 'orquestacion'],
    tecnologias: ['python', 'pandas', 'claude-api', 'mcp-tec', 'postgresql'],
  },
  {
    id: 'vigia-noticias', nombre: 'Vigía de noticias y mercados', estado: 'propuesta',
    cliente: 'Pequeñas gestoras, family offices y analistas que siguen muchas posiciones.',
    problema: 'Las noticias relevantes para una cartera se pierden entre cientos de titulares diarios.',
    solucion: 'Agentes que leen noticias, las relacionan con cada posición y envían solo lo importante, con su impacto explicado.',
    cobro: 'Suscripción por número de carteras vigiladas.',
    pilares: ['orquestacion', 'prompting', 'infraestructura'],
    tecnologias: ['python', 'claude-api', 'rag', 'fastapi'],
  },
  {
    id: 'panel-rrhh', nombre: 'Panel de rotación de plantilla', estado: 'propuesta',
    cliente: 'Pymes de 50 a 500 empleados sin equipo de análisis de datos.',
    problema: 'La empresa pierde gente y no sabe en qué departamentos ni por qué.',
    solucion: 'Panel que lee el Excel de RR. HH., calcula la rotación y explica las causas probables, con datos anonimizados.',
    cobro: 'Instalación por proyecto más una cuota mensual de mantenimiento.',
    pilares: ['dia-cero', 'prompting', 'infraestructura'],
    tecnologias: ['python', 'pandas', 'chartjs', 'rgpd'],
  },
  {
    id: 'cribado-cv', nombre: 'Cribado de candidatos con privacidad', estado: 'propuesta',
    cliente: 'Consultoras de selección y departamentos de RR. HH.',
    problema: 'Leer 300 currículums por oferta es lento y poco homogéneo.',
    solucion: 'Equipo de agentes que puntúa cada CV con criterios fijos y justificados, sin enviar datos personales sin anonimizar.',
    cobro: 'Precio por proceso de selección o suscripción por volumen.',
    pilares: ['orquestacion', 'infraestructura', 'prompting'],
    tecnologias: ['python', 'claude-api', 'validacion', 'rgpd', 'supabase'],
  },
  {
    id: 'informe-pyme', nombre: 'Informe financiero mensual para pymes', estado: 'propuesta',
    cliente: 'Gestorías y asesorías que llevan la contabilidad de muchas pymes.',
    problema: 'El cliente recibe números, pero no entiende cómo va su negocio.',
    solucion: 'A partir de la contabilidad, un informe mensual en lenguaje claro con alertas y comparativa con meses anteriores.',
    cobro: 'La gestoría lo revende a sus clientes; cuota por empresa y mes.',
    pilares: ['prompting', 'conexiones', 'economia'],
    tecnologias: ['python', 'pandas', 'claude-api', 'stripe'],
  },
];
