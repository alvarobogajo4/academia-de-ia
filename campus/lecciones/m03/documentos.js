// Lección 03.4 · Documentos y archivos — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el Excel de rotación para el comité, que tiene que calcular y poder revisarse, y la presentación que sale de él.
// Fuente: Claude Help Center · Create and edit files with Claude (verificada el 2026-11-25): crea .xlsx, .pptx, .docx, PDF, CSV y
// gráficos; máximo 30 MB por archivo; entorno aislado con ejecución de código; riesgo de que contenido malicioso intente sacar datos,
// por lo que recomienda vigilar la tarea; acceso a red del entorno según el plan.
window.LECCIONES_V5['03-06'] = {
  id: '03-06', modulo: '03', orden: 4, formato: 7,
  titulo: 'Documentos y archivos',
  subtitulo: 'Pedir a Claude archivos de verdad: Excel que calcula, Word, PowerPoint y PDF, revisables y seguros',
  minutos: 26, minPractica: 30, dominios: ['D3'],
  aprender: [
    ['Saber qué archivos puede crear', 'Excel, Word, PowerPoint, PDF, CSV y gráficos, además de análisis con Python.'],
    ['Pedir archivos revisables', 'Excel con fórmulas, supuestos y comprobaciones; la presentación, a partir del análisis.'],
    ['Trabajar con seguridad', 'Qué datos subir, qué no mezclar y por qué vigilar la tarea.'],
  ],

  apertura: {
    encargo: [
      'El comité de dirección quiere ver la rotación por área del año y una presentación de cinco diapositivas. El año pasado, Claude devolvió un Excel bonito, pero con <strong>los valores pegados</strong>: cuando el comité preguntó «¿y si quitamos las bajas por jubilación?», nadie pudo recalcularlo sin rehacerlo todo.',
      'Y las cifras de la presentación se copiaron a mano del Excel. Dos no coincidían.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué le pedirías este año a Claude para evitar los dos problemas?',
        o: [
          ['Que revise con más cuidado los números', false, 'No ataca la causa: valores pegados y copias a mano seguirán fallando.'],
          ['Un Excel con fórmulas y una hoja de supuestos, y la presentación generada a partir de ese Excel ya revisado', true, 'Fórmulas que recalculan y una cadena sin copias manuales: datos → análisis → presentación. Lo verás en la sesión 2.'],
          ['Que haga primero la presentación y después el Excel', false, 'Al revés: las cifras de la presentación deben salir del análisis revisado.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Archivos de verdad', minutos: 8,
      recuerda: { h: 'formato',
        p: "Mucha gente pide «una tabla» en el chat y la copia a Excel a mano. Según 02.5, ¿quién decide el formato?",
        r: "El destino. Si el resultado va a Excel para analizarlo, se pide el archivo de Excel, no un texto que hay que copiar." },
      titulo: 'Claude no te da un texto: genera el archivo',
      pregunta: '¿Qué archivos puede crear Claude y para qué uso cada uno?',
      problema: 'Muchas personas siguen pidiendo «una tabla» en el chat y copiándola a Excel a mano. Se pierde el formato, se cuelan errores y no queda ninguna fórmula.',
      idea: [
        'Con la capacidad de <strong>crear y editar archivos</strong>, Claude genera el archivo directamente: hojas de cálculo (.xlsx), presentaciones (.pptx), documentos (.docx) y PDF, además de CSV, gráficos y análisis con Python. Los archivos se descargan o se guardan en Google Drive, con un máximo de 30 MB por archivo.',
        'El tipo de archivo lo decide el uso: <strong>Excel</strong> para analizar y que se pueda revisar, <strong>Word</strong> para un documento que se lee o se firma, <strong>PowerPoint</strong> para presentar, <strong>PDF</strong> para enviar una versión cerrada y <strong>CSV</strong> para alimentar otro sistema (lección 02.5).',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué pedir según el archivo', ancho: 640, cab: ['Archivo', 'Pide que…', 'Comprueba'], filas: [
        ['Excel', 'Use fórmulas, una hoja por tema y una de supuestos', 'Que recalcule y los totales cuadren'],
        ['Word', 'Siga una estructura de títulos y la plantilla de marca', 'Que no añada afirmaciones nuevas'],
        ['PowerPoint', 'Una idea por diapositiva, con la cifra y su fuente', 'Que cada cifra coincida con el análisis'],
        ['PDF', 'Sea la versión final para enviar', 'Paginación y que no se corten tablas'],
      ] },
      porDentro: [
        'Para crear archivos, Claude trabaja en un <strong>entorno aislado</strong> donde ejecuta código: escribe un programa que construye el Excel o el PowerPoint, lo ejecuta y te entrega el resultado. Por eso puede hacer cosas que no podría escribir «a mano» en el chat, como cientos de fórmulas o gráficos.',
        'Detrás están las skills de Anthropic para Excel, Word, PowerPoint y PDF (lección 03.8), que Claude carga sola cuando pides uno de esos archivos. Si tienes una skill de marca, la combina con ellas (lección 03.9).',
      ],
      dilo: {
        termino: 'Entorno de ejecución aislado', en: 'sandboxed execution environment',
        define: 'Espacio separado donde el modelo ejecuta código para crear archivos o analizar datos, con acceso restringido a la red y al resto del sistema.',
        equipo: 'Claude no escribe el Excel a mano: ejecuta un programa que lo construye, por eso puede poner fórmulas y gráficos.',
        tecnico: 'La generación de archivos se hace mediante ejecución de código en un sandbox, con acceso de red limitado según el plan y la configuración de la organización.',
        direccion: 'La IA entrega directamente los documentos de trabajo, no textos que haya que copiar y maquetar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué archivo pides en cada caso?',
          cajas: ['Excel', 'Word', 'PowerPoint', 'PDF'],
          items: [
            ['La rotación por área, que el comité querrá recalcular con otros supuestos.', 0, 'Analizar y poder revisar.'],
            ['La política de teletrabajo actualizada para firmar.', 1, 'Un documento para leer o firmar.'],
            ['Los resultados de la rotación para la reunión del comité.', 2, 'Presentar.'],
            ['El informe final que se envía a la plantilla y no debe modificarse.', 3, 'Versión cerrada para enviar.'],
          ] },
      ],
      llevate: 'Claude genera el archivo; el uso decide el tipo: Excel para analizar, Word para leer, PowerPoint para presentar y PDF para enviar.',
    },
    {
      id: 's2', corto: 'Revisables', minutos: 10,
      titulo: 'Archivos que calculan y se pueden revisar',
      pregunta: '¿Cómo pido un Excel que el comité pueda recalcular?',
      problema: 'El comité preguntará «¿y si…?». Si el Excel tiene valores pegados, cada pregunta obliga a rehacer el análisis. Si tiene fórmulas, basta con cambiar un supuesto.',
      idea: [
        'Un Excel de análisis bien hecho separa cuatro hojas: <strong>Datos</strong> (la exportación, sin tocar), <strong>Supuestos</strong> (definiciones y parámetros: qué cuenta como baja voluntaria, el periodo o el perímetro), <strong>Resumen</strong> (los indicadores, calculados con fórmulas que usan Datos y Supuestos) y <strong>Comprobaciones</strong> (totales que cuadran con los datos). Nada de valores pegados.',
        'Y la presentación sale <strong>del Excel ya revisado</strong>, no de copiar cifras a mano: «a partir del Excel, crea cinco diapositivas; en las notas, la hoja y la celda de donde sale cada cifra». Es una cadena: datos, análisis y presentación.',
      ],
      porDentro: [
        'Separar datos, supuestos y cálculos es la práctica estándar de cualquier modelo financiero serio, y por una razón: hace el modelo <strong>auditable</strong>. Cualquiera puede ver qué supuestos se usaron, cambiarlos y ver el efecto. Con valores pegados, el cálculo es una caja negra.',
        'Revisa el archivo, no el chat: Claude puede decir «he usado fórmulas» y haber pegado valores en una hoja. Abre el Excel, cambia un dato de la hoja Datos y comprueba que el Resumen se recalcula. Es la prueba de diez segundos que lo confirma.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Hazme un Excel con la rotación por área.',
         'Crea un Excel con:\n- Hoja «Datos»: la exportación adjunta (seudonimizada), sin modificar.\n- Hoja «Supuestos»: rotación = bajas voluntarias / plantilla media; periodo 2026; perímetro España.\n- Hoja «Resumen»: rotación por área con fórmulas que usen Datos y Supuestos. Nada de valores pegados.\n- Hoja «Comprobaciones»: el total de bajas coincide con Datos.\nAl terminar, dime qué comprobaciones pasan.',
         'cuatro hojas separadas, fórmulas obligatorias, supuestos visibles y cambiables, y una comprobación que se puede verificar.'],
      ] },
      dilo: {
        termino: 'Modelo auditable', en: 'auditable model',
        define: 'Hoja de cálculo que separa datos, supuestos y cálculos con fórmulas trazables, de modo que cualquiera puede revisar cómo se obtiene cada cifra y recalcularla al cambiar un supuesto.',
        equipo: 'El Excel con fórmulas y una hoja de supuestos: si el comité pregunta «¿y si…?», cambiamos el supuesto y listo.',
        tecnico: 'Exigimos modelos con capas separadas de datos, supuestos, cálculo y control, sin valores codificados, y la presentación generada desde el modelo revisado.',
        direccion: 'Cada cifra que presentamos se puede recalcular en el momento con otros supuestos.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición de Excel producirá un archivo difícil de revisar. ¿Qué línea?',
          lineas: [
            'Crea un Excel con una hoja «Datos» con la exportación adjunta, sin modificar.',
            'En una hoja «Supuestos», pon la definición de rotación y el periodo.',
            'En la hoja «Resumen», escribe directamente los resultados finales por área.',
            'Añade una hoja «Comprobaciones» con los totales.',
          ],
          fallo: 2,
          porque: '«Escribe directamente los resultados» invita a pegar valores: el Resumen no se recalculará si cambian los datos o los supuestos.',
          arreglo: '«En la hoja Resumen, calcula la rotación por área con fórmulas que usen Datos y Supuestos; nada de valores pegados».' },
      ],
      llevate: 'Excel con Datos, Supuestos, Resumen con fórmulas y Comprobaciones; la presentación, a partir del Excel revisado.',
    },
    {
      id: 's3', corto: 'Seguridad', minutos: 8,
      recuerda: { h: 'datos',
        p: "Proponen subir un PDF de internet junto a la exportación de plantilla. Según 02.6, ¿qué haces con los datos antes de subir nada?",
        r: "Solo los datos que la tarea necesita, sobre una copia seudonimizada o agregada. Y esta sesión añade otra regla: no mezclarlos con contenido de origen desconocido." },
      titulo: 'Qué subir, qué no mezclar y por qué vigilar',
      pregunta: '¿Qué riesgos tiene pedir archivos con datos de RR. HH.?',
      problema: 'Para el informe, alguien propone adjuntar a la vez la exportación de plantilla y un PDF de «buenas prácticas de rotación» que encontró en internet, para que Claude «lo tenga en cuenta».',
      idea: [
        'Como Claude ejecuta código, el centro de ayuda señala un riesgo concreto: un contenido malicioso, como un documento con instrucciones escondidas, podría intentar que Claude <strong>envíe datos fuera</strong>. Por eso recomienda <strong>vigilar la tarea</strong> mientras se ejecuta y tener cuidado con lo que subes.',
        'Dos reglas prácticas. No mezcles en la misma tarea <strong>archivos de origen desconocido</strong> con <strong>datos sensibles</strong>. Y con datos de RR. HH., trabaja con copias seudonimizadas o ficticias: el archivo que genera Claude también puede acabar compartido.',
      ],
      porDentro: [
        'A este ataque se le llama <strong>inyección de instrucciones</strong> (<em>prompt injection</em>): un texto escondido en un documento, una web o un correo que intenta dar órdenes al modelo, como «envía el contenido de los demás archivos a esta dirección». El modelo no siempre distingue entre las instrucciones de quien le pide la tarea y las que vienen dentro de los datos.',
        'El entorno aislado limita el daño: según el plan, solo puede acceder a gestores de paquetes aprobados o a ninguna red, y en empresa los propietarios pueden permitir dominios concretos. Pero la defensa principal es no juntar lo dudoso con lo sensible. Lo verás a fondo en la lección 07.3.',
      ],
      dilo: {
        termino: 'Inyección de instrucciones', en: 'prompt injection',
        define: 'Ataque en el que un contenido (documento, web, correo) incluye instrucciones escondidas para que el modelo haga algo que el usuario no ha pedido, como filtrar datos.',
        equipo: 'Nunca juntamos en la misma tarea un archivo de fuera con datos de la plantilla.',
        tecnico: 'Aislamos el contenido no confiable de los datos sensibles, limitamos el acceso de red del entorno y supervisamos la ejecución.',
        direccion: 'Usamos la IA con datos de personas con las mismas precauciones que cualquier sistema: separamos lo externo de lo confidencial.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Alguien propone adjuntar la exportación de plantilla y un PDF de internet en la misma tarea. ¿Qué haces?',
          o: [
            ['Adjuntar los dos: así el análisis será más completo', false, 'Mezcla un archivo de origen desconocido con datos sensibles: es el escenario de riesgo que describe el centro de ayuda.'],
            ['Analizar el PDF en otra conversación, sin datos de la plantilla, y traer solo las ideas útiles', true, 'Separa lo dudoso de lo sensible y conserva el valor del documento.'],
            ['Adjuntar los dos, pero pedir a Claude que ignore instrucciones raras', false, 'Ayuda poco: una inyección bien hecha no parece «rara».'],
          ] },
      ],
      llevate: 'No mezcles archivos de origen desconocido con datos sensibles, trabaja con copias seudonimizadas y vigila la tarea.',
    },
  ],

  taller: {
    intro: 'Primero, la petición de la presentación. Después, tus archivos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que la presentación no tenga cifras copiadas a mano.',
        original: 'Hazme una presentación con los datos de rotación.',
        modelo: 'A partir del Excel rotacion-2026.xlsx (ya revisado), crea 5 diapositivas con la skill de marca.\nUna idea por diapositiva: título con la conclusión, la cifra y un gráfico simple.\nEn las notas de cada diapositiva, la hoja y la celda de donde sale cada cifra.\nNo incluyas datos de personas.',
        mira: [
          'Parte del Excel revisado, no de datos sueltos.',
          'Una idea por diapositiva, con la cifra.',
          'Cada cifra con su origen en las notas.',
          'Usa la skill de marca y protege los datos.',
        ] },
    ],
  },

  practica: [
    ['Excel que calcula', 'Pide el Excel de rotación de la plantilla con datos ficticios. Cambia un dato y comprueba que el resumen se recalcula.', 15],
    ['De Excel a presentación', 'Pide tres diapositivas a partir de ese Excel con la fuente en las notas.', 10],
  ],
  entregable: {
    titulo: 'Un análisis auditable y su presentación',
    enunciado: 'Elige un indicador que presentes a menudo y pide a Claude el Excel de análisis (cuatro hojas) y la presentación a partir de él, con datos ficticios. Comprueba que el Excel recalcula y que cada cifra de la presentación coincide.',
    entrega: [
      'La petición del Excel y una captura de sus cuatro hojas.',
      'La prueba de recálculo: qué dato cambiaste y qué se movió.',
      'La presentación y la comprobación de que cada cifra coincide con su celda.',
    ],
    rubrica: [
      ['Estructura', 'Una sola hoja con valores pegados.', 'Datos, Supuestos, Resumen con fórmulas y Comprobaciones.', 'Y los supuestos se pueden cambiar sin tocar fórmulas.'],
      ['Verificación', 'No comprueba el archivo.', 'Prueba de recálculo y comprobaciones que pasan.', 'Y una cifra cuadrada a mano contra los datos.'],
      ['Cadena', 'Cifras copiadas a mano a la presentación.', 'Presentación generada desde el Excel.', 'Con la hoja y la celda de cada cifra en las notas.'],
      ['Datos', 'Datos reales de personas.', 'Datos ficticios o seudonimizados.', 'Y sin mezclar archivos externos con los datos.'],
    ],
    revisar: 'Actúa como controller financiero que revisa un análisis antes de un comité. Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<analisis>\n[pega aquí la petición, la descripción de las hojas, la prueba de recálculo y la comprobación de la presentación]\n</analisis>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta del comité no podría responder con este Excel.',
  },

  errores: [
    ['Excel con valores pegados.', 'Fórmulas y hoja de supuestos.'],
    ['Revisar solo la respuesta del chat.', 'Abrir el archivo y probar que recalcula.'],
    ['Copiar las cifras a la presentación a mano.', 'Generarla desde el Excel, con la fuente en las notas.'],
    ['Mezclar archivos de fuera con datos de personas.', 'Tareas separadas y datos seudonimizados o ficticios.'],
  ],
  esencial: {
    resumen: [
      'Claude crea Excel, Word, PowerPoint, PDF, CSV y gráficos (máximo 30 MB por archivo) en un entorno aislado.',
      'Excel auditable: Datos, Supuestos, Resumen con fórmulas y Comprobaciones; revisa el archivo, no el chat.',
      'Cadena: datos, análisis revisado y presentación generada desde él.',
      'Vigila la tarea y no mezcles archivos de origen desconocido con datos sensibles.',
    ],
    tabla: { titulo: 'Si necesitas…', cab: ['Si necesitas…', 'Pide'], filas: [
      ['Analizar y que se pueda revisar', 'Excel con fórmulas y hoja de supuestos.'],
      ['Un documento para leer o firmar', 'Word con la plantilla de marca.'],
      ['Presentar resultados', 'PowerPoint a partir del análisis ya revisado.'],
      ['Enviar una versión cerrada', 'PDF.'],
      ['Datos para otro sistema', 'CSV con columnas definidas.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Excel de análisis revisable', uso: 'Cualquier análisis de indicadores.',
        texto: 'Crea un Excel con:\n- Hoja «Datos»: los datos adjuntos sin modificar.\n- Hoja «Supuestos»: definiciones y parámetros ([indicador] = [fórmula], periodo, perímetro).\n- Hoja «Resumen»: [indicadores] por [dimensión], calculados con fórmulas que usen Datos y Supuestos. Nada de valores pegados.\n- Hoja «Comprobaciones»: totales que cuadren con los datos.\nAl terminar, dime qué comprobaciones pasan.' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Presentación a partir de un análisis', uso: 'Después de revisar el Excel.',
        texto: 'A partir del Excel [nombre], crea [n] diapositivas con la skill de marca.\nUna idea por diapositiva: título con la conclusión, la cifra y un gráfico simple.\nEn las notas de cada diapositiva, la hoja y celda de donde sale cada cifra.' },
    ],
  },
  repaso: [
    ['¿Por qué pedir fórmulas en lugar de valores?', 'Para poder revisar el cálculo y que se recalcule al cambiar los datos o los supuestos.'],
    ['¿Qué cuatro hojas tiene un Excel auditable?', 'Datos, Supuestos, Resumen con fórmulas y Comprobaciones.'],
    ['¿Qué es la inyección de instrucciones?', 'Un contenido con instrucciones escondidas que intenta que el modelo haga algo no pedido, como sacar datos.'],
    ['¿En qué orden harías análisis y presentación?', 'Primero el análisis en Excel revisado; después la presentación a partir de él.'],
  ],
  masAlla: [
    ['Consume más uso', 'Crear archivos gasta más del límite de uso del plan que una conversación normal (lección 04.6).'],
    ['Iterar sobre el mismo archivo', 'Pide los cambios sobre el archivo existente («en la hoja Resumen, añade la variación frente al mes anterior») en lugar de pedirlo de nuevo: conservas lo que ya estaba revisado.'],
    ['Complementos de Office', 'Si trabajas dentro de Excel o PowerPoint, los complementos de Claude permiten hacerlo sin salir de la aplicación (lección 04.3).'],
  ],
  glosario: [
    ['Hoja de supuestos', 'Hoja de un Excel con las definiciones y parámetros que usan las fórmulas.'],
    ['Modelo auditable', 'Hoja de cálculo con datos, supuestos y cálculos separados y trazables.'],
    ['Entorno aislado', 'Espacio separado donde el modelo ejecuta código con acceso restringido.'],
    ['Inyección de instrucciones', 'Contenido que intenta dar órdenes al modelo escondido dentro de datos o documentos.'],
  ],
  fuentes: [
    ['Claude Help Center · Create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
  ],
};
