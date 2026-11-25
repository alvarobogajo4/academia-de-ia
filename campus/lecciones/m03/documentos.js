// Lección 03.6 · Documentos y archivos (formato v5: solo datos)
// Fuente: Claude Help Center · Create and edit files with Claude (verificada el 2026-11-25).
window.LECCIONES_V5['03-06'] = {
  id: '03-06', modulo: '03', orden: 6,
  titulo: 'Documentos y archivos',
  subtitulo: 'Pedir a Claude archivos de verdad: Excel con fórmulas, Word, PowerPoint y PDF',
  minutos: 15, minPractica: 25, dominios: ['D3'],
  aprender: [
    ['Saber qué archivos puede crear', 'Excel, Word, PowerPoint, PDF, CSV y gráficos, además de análisis con Python.'],
    ['Pedirlos bien', 'Estructura, formato y comprobaciones, como con cualquier encargo.'],
    ['Trabajar con seguridad', 'Qué datos subir y por qué vigilar la tarea mientras se ejecuta.'],
  ],
  idea: {
    texto: [
      'Con la capacidad de <strong>crear y editar archivos</strong>, Claude no te da un texto para copiar: genera el archivo. Puede crear hojas de cálculo (.xlsx), presentaciones (.pptx), documentos (.docx) y PDF, además de CSV, gráficos y análisis con Python. Los archivos se descargan o se guardan en Google Drive, con un máximo de 30 MB por archivo.',
      'Para hacerlo, Claude trabaja en un entorno aislado donde ejecuta código. Eso tiene una consecuencia de seguridad que el centro de ayuda explica: un contenido malicioso (por ejemplo, un documento con instrucciones escondidas) podría intentar que Claude envíe datos fuera. Por eso recomienda <strong>vigilar la tarea</strong> mientras se ejecuta y tener cuidado con lo que subes.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué pedir según el archivo', ancho: 640, cab: ['Archivo', 'Pide que…', 'Comprueba'], filas: [
      ['Excel', 'Use fórmulas (no valores pegados), una hoja por tema y una de supuestos', 'Que las fórmulas recalculen y los totales cuadren'],
      ['Word', 'Siga una estructura de títulos y la plantilla de la marca', 'Que no añada afirmaciones nuevas'],
      ['PowerPoint', 'Una idea por diapositiva, con la cifra y su fuente', 'Que cada cifra coincida con el análisis'],
      ['PDF', 'Sea la versión final para enviar', 'Paginación y que no se corten tablas'],
    ] },
  },
  pasos: [
    ['Activa la capacidad', 'Ajustes › Capacidades: crear y editar archivos (en muchos planes ya viene activada).'],
    ['Describe el archivo', 'Tipo, hojas o secciones, formato, y para quién es.'],
    ['Pide cálculos con fórmulas', 'En Excel, que el archivo calcule: así puedes revisar y cambiar los datos.'],
    ['Revisa el archivo, no el chat', 'Ábrelo, comprueba fórmulas y cifras clave.'],
    ['Itera sobre el mismo archivo', '«En la hoja Resumen, añade la variación frente al mes anterior».'],
  ],
  regla: 'pide <strong>archivos que calculen y se puedan revisar</strong>, no resultados pegados.',
  antesDespues: [
    ['«Hazme un Excel con la rotación» y recibir valores fijos que nadie puede comprobar.',
     '«Crea un Excel con hoja Datos (la exportación ficticia), hoja Supuestos (definición de rotación) y hoja Resumen con fórmulas que calculen la rotación por área. Nada de valores pegados».',
     'Fórmulas, no valores'],
    ['Pedir una presentación y copiar luego las cifras a mano.',
     'Pedir el análisis en Excel y después la presentación a partir de ese Excel, con la fuente de cada cifra en la nota de la diapositiva.',
     'Una cadena: datos → análisis → presentación'],
  ],
  decision: { cab: ['Si necesitas…', 'Pide'], filas: [
    ['Analizar y que se pueda revisar', 'Excel con fórmulas y hoja de supuestos.'],
    ['Un documento para leer o firmar', 'Word con la plantilla de marca.'],
    ['Presentar resultados', 'PowerPoint a partir del análisis ya revisado.'],
    ['Enviar una versión cerrada', 'PDF.'],
    ['Datos para otro sistema', 'CSV con columnas definidas.'],
  ] },
  alarma: 'no subas archivos de origen desconocido junto a datos sensibles en la misma tarea: un documento con instrucciones escondidas podría intentar que Claude saque información. Con datos de RR. HH., trabaja con datos seudonimizados o ficticios y vigila lo que hace.',
  errores: [
    ['Excel con valores pegados.', 'Fórmulas y hoja de supuestos.'],
    ['Revisar solo la respuesta del chat.', 'Abrir y revisar el archivo.'],
    ['Presentaciones con cifras sin fuente.', 'Fuente de cada cifra en la nota.'],
    ['Subir exportaciones reales con datos personales.', 'Datos seudonimizados o ficticios.'],
  ],
  practica: [
    ['Excel que calcula', 'Pide el Excel de rotación de la plantilla con datos ficticios. Cambia un dato y comprueba que el resumen se recalcula.', 15],
    ['De Excel a presentación', 'Pide tres diapositivas a partir de ese Excel con la fuente en las notas.', 10],
  ],
  esencial: {
    resumen: [
      'Claude crea Excel, Word, PowerPoint, PDF, CSV y gráficos (máx. 30 MB por archivo).',
      'Excel con fórmulas y hoja de supuestos; revisa el archivo, no el chat.',
      'Cadena: datos → análisis → presentación.',
      'Vigila la tarea y no mezcles archivos dudosos con datos sensibles.',
    ],
    tabla: { titulo: 'Archivo según el uso', cab: ['Uso', 'Archivo'], filas: [
      ['Analizar', 'Excel'], ['Leer o firmar', 'Word'], ['Presentar', 'PowerPoint'], ['Enviar cerrado', 'PDF'], ['Otro sistema', 'CSV'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Excel de análisis revisable', uso: 'Cualquier análisis de indicadores.',
        texto: 'Crea un Excel con:\n- Hoja «Datos»: los datos adjuntos sin modificar.\n- Hoja «Supuestos»: definiciones y parámetros ([indicador] = [fórmula], periodo, perímetro).\n- Hoja «Resumen»: [indicadores] por [dimensión], calculados con fórmulas que usen Datos y Supuestos. Nada de valores pegados.\n- Hoja «Comprobaciones»: totales que cuadren con los datos.\nAl terminar, dime qué comprobaciones pasan.' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Presentación a partir de un análisis', uso: 'Después de revisar el Excel.',
        texto: 'A partir del Excel [nombre], crea [n] diapositivas con la skill de marca.\nUna idea por diapositiva: título con la conclusión, la cifra y un gráfico simple.\nEn las notas de cada diapositiva, la hoja y celda de donde sale cada cifra.' },
    ],
  },
  repaso: [
    ['¿Por qué pedir fórmulas en lugar de valores?', 'Para poder revisar el cálculo y que se recalcule al cambiar los datos.'],
    ['¿Qué riesgo de seguridad señala el centro de ayuda?', 'Que un contenido malicioso intente que Claude envíe datos fuera; por eso hay que vigilar la tarea.'],
    ['¿En qué orden harías análisis y presentación?', 'Primero el análisis en Excel revisado; después la presentación a partir de él.'],
  ],
  masAlla: [
    ['Acceso a internet del entorno', 'Según el plan, el entorno donde Claude ejecuta código puede acceder solo a gestores de paquetes aprobados o a ninguna red; en empresa, los propietarios pueden permitir dominios concretos.'],
    ['Consume más uso', 'Crear archivos gasta más del límite de uso del plan que una conversación normal (lección 04.6).'],
  ],
  glosario: [
    ['Hoja de supuestos', 'Hoja de un Excel con las definiciones y parámetros que usan las fórmulas.'],
    ['Inyección de instrucciones', 'Contenido que intenta dar órdenes al modelo escondido dentro de datos o documentos.'],
  ],
  fuentes: [
    ['Claude Help Center · Create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
  ],
};
