// Lección 04.3 · Claude en Excel, Word y PowerPoint (formato v5: solo datos)
// Fuentes: Claude Help Center · Create and edit files, Use skills y Use Cowork safely (verificadas el 2026-11-25).
// Nota: no hay un artículo de disponibilidad de los complementos leído; la lección remite al centro de ayuda.
window.LECCIONES_V5['04-03'] = {
  id: '04-03', modulo: '04', orden: 3,
  titulo: 'Claude en Excel, Word y PowerPoint',
  subtitulo: 'Dos caminos: que Claude cree los archivos o que trabaje dentro de ellos con los complementos',
  minutos: 15, minPractica: 25, dominios: ['D3', 'D4'],
  aprender: [
    ['Distinguir los dos caminos', 'Crear archivos desde el chat o trabajar dentro de Office con los complementos de Claude.'],
    ['Elegir según la tarea', 'Archivo nuevo frente a modificar uno que ya usa tu equipo.'],
    ['Mantener el formato', 'Skills de marca y de formato también dentro de los complementos.'],
  ],
  idea: {
    texto: [
      'Hay dos formas de que Claude trabaje con Excel, Word y PowerPoint. La primera ya la conoces (lección 03.6): <strong>pedir el archivo</strong> desde el chat o Cowork, y Claude lo crea con sus skills de Office. La segunda son los <strong>complementos de Claude</strong> para Excel, PowerPoint, Word y Outlook: Claude trabaja <strong>dentro</strong> del archivo que tienes abierto.',
      'El centro de ayuda indica que las skills también se aplican en esos complementos (tu skill de marca o de formato funciona dentro de Excel o PowerPoint) y que Cowork puede generar hojas y presentaciones que luego se editan con ellos, pasando datos entre aplicaciones. La disponibilidad depende de tu plan y de lo que haya aprobado tu empresa: compruébalo en el centro de ayuda y con TI.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué camino elegir', ancho: 620, cab: ['Situación', 'Camino'], filas: [
      ['Necesitas un archivo nuevo desde cero', 'Crear el archivo desde el chat o Cowork'],
      ['Tienes un Excel del equipo con su estructura', 'Complemento dentro de Excel'],
      ['Quieres ajustar una presentación ya hecha', 'Complemento dentro de PowerPoint'],
      ['Análisis y luego presentación', 'Cowork crea los archivos; los ajustas con los complementos'],
    ] },
  },
  pasos: [
    ['Decide si es nuevo o existente', 'Nuevo: pedir el archivo. Existente: trabajar dentro con el complemento.'],
    ['Comprueba qué tienes aprobado', 'Complementos y capacidades según tu plan y tu empresa.'],
    ['Pide con la misma estructura de siempre', 'Qué quieres, sobre qué hoja o diapositiva, con qué formato y cómo se comprueba.'],
    ['Aplica tus skills', 'Marca y formato también dentro de los complementos.'],
    ['Revisa en el propio archivo', 'Fórmulas, cifras y estilos, antes de compartir.'],
  ],
  regla: 'archivo nuevo, <strong>pídelo</strong>; archivo que ya usa tu equipo, <strong>trabaja dentro</strong> respetando su estructura.',
  antesDespues: [
    ['Pedir en el chat un Excel nuevo cada mes, que rompe los enlaces del cuadro de mando del equipo.',
     'Con el complemento, dentro del Excel del equipo: «En la hoja Mensual, añade la columna de noviembre siguiendo las mismas fórmulas que octubre».',
     'Respetar la estructura existente'],
    ['Copiar cifras de un Excel a una presentación a mano.',
     'Cowork prepara el análisis y la presentación; con el complemento de PowerPoint ajustas títulos y diseño.',
     'Pasar datos entre aplicaciones sin copiar a mano'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El archivo no existe', 'Pídelo desde el chat o Cowork.'],
    ['El archivo existe y otros dependen de él', 'Complemento, sin cambiar su estructura.'],
    ['Necesitas la marca', 'Skill de marca (funciona en los complementos).'],
    ['No tienes los complementos aprobados', 'Crea el archivo desde el chat y ajústalo tú.'],
    ['Son datos de personas', 'Agregados y seudonimizados, en ambos caminos.'],
  ] },
  alarma: 'un Excel del equipo suele alimentar otros archivos o cuadros de mando. Antes de pedir cambios dentro, dile a Claude qué no puede tocar (nombres de hojas, columnas, rangos con nombre) y guarda una copia.',
  errores: [
    ['Rehacer desde cero un archivo que otros usan.', 'Trabajar dentro, respetando su estructura.'],
    ['Cambios sin copia previa.', 'Copia antes de modificar.'],
    ['Dar por hecho que tienes los complementos.', 'Comprobar plan y aprobación.'],
    ['Olvidar la marca.', 'Skill de marca activa.'],
  ],
  practica: [
    ['Elige el camino', 'Lista tres tareas con Office de tu mes y decide para cada una: crear o trabajar dentro.', 5],
    ['Cambio respetuoso', 'Con un Excel ficticio, escribe el prompt para añadir un mes nuevo sin tocar nombres de hojas ni columnas.', 10],
    ['Prueba lo que tengas', 'Usa el camino que tengas disponible y revisa fórmulas y formato en el archivo.', 10],
  ],
  esencial: {
    resumen: [
      'Dos caminos: crear archivos (chat o Cowork) o trabajar dentro (complementos de Excel, Word, PowerPoint y Outlook).',
      'Las skills también se aplican en los complementos.',
      'Archivo existente: respetar su estructura y guardar copia.',
      'Disponibilidad según plan y aprobación de la empresa.',
    ],
    tabla: { titulo: 'Crear o trabajar dentro', cab: ['Archivo', 'Camino'], filas: [
      ['Nuevo', 'Crear'], ['Existente del equipo', 'Complemento'], ['Análisis + presentación', 'Cowork + complementos'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Cambio dentro de un Excel existente', uso: 'Con el complemento de Excel o sobre un archivo subido.',
        texto: 'En este Excel, [cambio] en la hoja [nombre].\nNo cambies: nombres de hojas, encabezados, rangos con nombre ni fórmulas de otras hojas.\nSigue el mismo patrón de fórmulas que [columna o fila de referencia].\nAl terminar, dime qué celdas has cambiado y comprueba que [total] cuadra.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los dos caminos para trabajar con Office?', 'Pedir que Claude cree el archivo, o trabajar dentro del archivo con los complementos.'],
    ['¿Funcionan las skills dentro de los complementos?', 'Sí, según el centro de ayuda se aplican en los complementos de Excel, PowerPoint, Word y Outlook.'],
    ['¿Qué haces antes de cambiar un Excel del equipo?', 'Guardar copia y decir qué no puede tocar.'],
  ],
  masAlla: [
    ['Cowork y los complementos', 'El centro de ayuda describe que, durante una sesión de Cowork, los complementos pueden pasar datos entre aplicaciones, y que las hojas y presentaciones que genera Cowork se pueden editar después con ellos.'],
  ],
  glosario: [
    ['Complemento', 'Extensión que añade Claude dentro de una aplicación de Office.'],
    ['Rango con nombre', 'Conjunto de celdas de Excel con un nombre que usan otras fórmulas.'],
  ],
  fuentes: [
    ['Claude Help Center · Create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
    ['Claude Help Center · Use skills in Claude', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
  ],
};
