// Guía del módulo 13 (bloque 2 del plan v9, 2026-12-09): apertura y cierre del módulo «El vocabulario técnico, desde cero».
// La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['13'] = {
  porque: [
    'Para usar Claude como un experto y, después, construir con él, hay palabras que aparecen en todas partes: API, JSON, SDK, repositorio, servidor, la nube. Si no las entiendes de verdad, cada tema avanzado se convierte en un muro. Este módulo las explica desde cero, con comparaciones de la vida diaria, y sube poco a poco hasta el nivel con el que hablarás con TI y con un cliente.',
    'No vas a programar. Vas a entender lo suficiente para decidir, pedir bien, revisar lo que te entregan y detectar un riesgo antes de que sea un problema: una clave de API pegada en un chat, un CSV que rompe las tildes, un repositorio de GitHub que no conviene instalar o unos datos personales que acaban en un servidor que nadie controla.',
  ],
  caso: 'Seis situaciones de una empresa: una página interna de RR. HH. que da error, una exportación en CSV que llega mal a Excel, un analista que quiere clasificar miles de comentarios con la API de Claude, un script de un compañero que «usa el SDK de Claude», un enlace de GitHub a una skill que alguien quiere instalar y un HRBP que pregunta «¿dónde vive este panel?».',
  requisitos: [
    'Haber hecho el módulo 01 (cómo funciona la IA, tokens y coste).',
    'Ningún conocimiento técnico previo: todo se explica desde cero.',
    'Opcional: acceso a Claude para probar los prompts con datos ficticios.',
  ],
  diagnostico: [
    { l: '13-01', p: 'Una página interna devuelve el código 403. ¿Qué significa?',
      o: ['Que la página no existe', 'Que el servidor ha entendido quién eres pero no tienes permiso', 'Que el servidor está caído', 'Que tu conexión es lenta'], c: 1 },
    { l: '13-02', p: 'Un flujo necesita leer siempre los mismos campos de cada respuesta de Claude. ¿Qué formato pides?',
      o: ['Un párrafo bien redactado', 'JSON con campos fijos y null para lo que falte', 'Una tabla en Markdown', 'Un PDF'], c: 1 },
    { l: '13-03', p: 'Un compañero te pide tu clave de la API de Claude por Teams «para probar una cosa». ¿Qué haces?',
      o: ['Se la mandas, es de confianza', 'No la compartes: cada uno con su clave, y la tuya solo en una variable de entorno o un gestor de secretos', 'Se la mandas y luego la cambias', 'La pegas en un documento compartido'], c: 1 },
    { l: '13-04', p: '¿Qué es un SDK?',
      o: ['Un tipo de base de datos', 'Un kit de un proveedor (librerías y herramientas) para usar su servicio desde tu código sin escribir las peticiones a mano', 'Un lenguaje de programación', 'Un servidor en la nube'], c: 1 },
    { l: '13-05', p: 'Antes de instalar una skill desde un enlace de GitHub, ¿qué miras primero?',
      o: ['Cuántas estrellas tiene', 'Quién lo publica, cuándo se actualizó, qué archivos ejecutan código y qué permisos o claves pide', 'Que el README esté en español', 'Nada: si está en GitHub es seguro'], c: 1 },
    { l: '13-06', p: 'Pides a Claude que analice un Excel con su ejecución de código. ¿Dónde se ejecuta ese código?',
      o: ['En tu portátil', 'En un contenedor aislado de Anthropic', 'En el servidor de tu empresa', 'En el propio Excel'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'La web es petición y respuesta: un navegador pide a un servidor por una URL y recibe un código de estado y un contenido.',
      'El formato lo elige quien lo lee: Markdown para personas, CSV para tablas, JSON para máquinas, YAML para configuración.',
      'Una API es una ventanilla para programas: dirección, método, cabeceras, cuerpo y una clave que es como dinero.',
      'Script, librería, paquete y SDK son piezas para reutilizar trabajo; el Client SDK llama a la API y el Agent SDK construye agentes.',
      'Git guarda el historial; GitHub lo comparte. Antes de instalar algo de un repositorio, se lee y se revisa.',
      'Cada pieza se ejecuta en un sitio (tu equipo, el navegador, un servidor o la nube) y los datos viajan: hay que saber adónde.',
    ],
    decision: { titulo: 'Qué tema repasar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['Una página o un informe web da error y no sabes por qué', '13.1 · Cómo funciona la web'],
      ['Las tildes se rompen o Excel estropea una exportación', '13.2 · Formatos de datos'],
      ['Te hablan de la API, de claves o de límites y te pierdes', '13.3 · Qué es una API'],
      ['No distingues una librería de un SDK o del Agent SDK', '13.4 · Programa, librería y SDK'],
      ['Te pasan un enlace de GitHub para instalar algo', '13.5 · Git y GitHub'],
      ['Seguridad pregunta dónde están los datos de tu solución', '13.6 · Dónde se ejecuta cada cosa'],
    ] },
  },
  proyecto: {
    titulo: 'El glosario técnico de tu equipo',
    enunciado: 'Prepara para tu equipo una guía de una o dos páginas con los conceptos de este módulo aplicados a vuestro trabajo: qué formatos usáis y sus trampas, qué APIs o servicios tocáis, qué instaláis y desde dónde, y dónde se ejecuta y guarda cada herramienta. Debe entenderla alguien sin formación técnica.',
    entrega: [
      'Seis conceptos explicados con una comparación y un ejemplo de vuestro trabajo.',
      'Un esquema de «dónde está cada cosa» de una herramienta real del equipo (con datos ficticios).',
      'Tres reglas de seguridad: claves, datos personales e instalar desde GitHub.',
      'Un prompt para que Claude explique un término nuevo al equipo con este mismo método.',
    ],
    rubrica: [
      ['Claridad', 'Definiciones copiadas.', 'Cada concepto con comparación y ejemplo propio.', 'Y lo entendería alguien sin formación técnica a la primera.'],
      ['Aplicación', 'Genérico.', 'Ligado a herramientas y datos del equipo.', 'Y señala trampas reales que ya os han pasado.'],
      ['Seguridad', 'Sin reglas.', 'Claves, datos personales e instalaciones.', 'Y cada regla con su porqué y a quién preguntar.'],
    ],
    revisar: 'Actúa como formador de un equipo sin perfil técnico que revisa una guía de conceptos técnicos. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<guia>\n[pega aquí tu guía]\n</guia>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta. Señala cualquier término que siga sin explicar.',
  },
};
