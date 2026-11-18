// Modelos y precios de Claude: SOLO datos. Un único sitio para actualizarlos.
// Fuente: referencia oficial de la API de Claude (tabla de modelos en caché a 2026-11-03). Ver docs/fuentes.md.
// Precios en dólares por millón de tokens (MTok), API directa de Anthropic.

const MODELOS_FECHA = '3 de noviembre de 2026';

const MODELOS = [
  { id: 'haiku', nombre: 'Haiku 5.5', api: 'claude-haiku-5-5', entrada: 0.10, salida: 0.50, cache: null,
    nota: 'Precio para peticiones de hasta 100K tokens (por encima: $0,50 / $2,50).',
    para: 'Tareas sencillas y de mucho volumen: clasificar, extraer, etiquetar.' },
  { id: 'sonnet', nombre: 'Sonnet 5.5', api: 'claude-sonnet-5-5', entrada: 2, salida: 10, cache: 0.10,
    para: 'El día a día: análisis, código, resúmenes con criterio. Rápido y capaz.' },
  { id: 'opus', nombre: 'Opus 5.5', api: 'claude-opus-5-5', entrada: 4, salida: 20, cache: 0.20,
    para: 'Trabajo exigente: razonamiento complejo, informes para dirección, agentes largos.' },
  { id: 'fable', nombre: 'Fable 5.2', api: 'claude-fable-5-2', entrada: 8, salida: 40, cache: 0.20,
    para: 'El más capaz: problemas muy difíciles y tareas largas donde el error sale caro.' },
];

// Todos con ventana de contexto de 1 millón de tokens. Batch API: 50 % de descuento (se suma al de caché).
const CONTEXTO_TOKENS = 1000000;
const DESCUENTO_BATCH = 0.5;
