// Tema 3.4 (módulo 03, id 03-06) · Archivos y documentos: Excel, Word, PowerPoint, PDF y análisis de datos — FORMATO 10, rehecho el 2026-12-11 sobre la versión v8 del 2026-12-09.
// Cuatro lecciones: qué hace Claude con un archivo, pedir Excel/Word/PowerPoint/PDF que se puedan revisar, análisis de datos con cifras que se defienden, y datos de personas + cuándo pasa a ser trabajo de un agente (con carpetas).
// Caso conductor: el Excel de rotación por área para el comité y la presentación que sale de él (exportación ficticia de 2.412 filas con la forma de las de un sistema de RR. HH.), más un caso de finanzas (informe trimestral en PDF).
// Analogía única: un compañero nuevo al que dejas una carpeta sobre la mesa; puede leerla o trabajar con ella (abrir el Excel, hacer cuentas y devolverte otro documento).
// Usa lo explicado antes: CSV y JSON (2.2), subagentes y CLAUDE.md (2.7), mapa chat / proyecto / agente (3.1) y contexto y proyectos (3.2).
// HÁBITOS: este tema es el origen de los hábitos «verificar» y «datos» si js/datos/habitos.js apunta a '03-06:s2' y '03-06:s4' → actualizar a '03-06:l2', '03-06:l3' y '03-06:l4'.
// Vídeos: según docs/videos-bloques2-3.md (propuesta aprobada, aplicada el 2026-12-11; IDs comprobados con oEmbed).
// Fuentes oficiales (verificadas por última vez el 2026-12-09 en la versión anterior; esta redacción se hizo SIN acceso a internet y no las ha vuelto a abrir):
// - Claude Help Center · What kinds of documents can I upload to Claude? https://support.claude.com/en/articles/8241126-what-kinds-of-documents-can-i-upload-to-claude-ai
// - Claude Help Center · Create and edit files with Claude https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
// - Claude Docs · Reduce hallucinations https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
// POR CONFIRMAR antes de publicar (datos concretos de producto, cambian con los planes y la versión):
// CONFIRMADO el 2026-12-11 en el Centro de ayuda (8241126 y 12111783): 20 archivos y 500 MB por archivo en un chat (Enterprise puede bajarlo); 30 MB al crear y descargar, y en proyectos;
//   PDF hasta 1.000 páginas (visual solo si tiene ≤100); DOCX solo texto; XLSX requiere «código y creación de archivos»; crear archivos gasta más límite; aviso de instrucciones escondidas.
// - De los documentos que no son PDF, Claude extrae solo el texto y no interpreta las imágenes incrustadas.
// - Tipos admitidos: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON y XLSX (el XLSX requiere ejecución de código y creación de archivos activadas); imágenes JPEG, PNG, GIF y WebP.
// - Crea .xlsx, .pptx, .docx y PDF, además de gráficos y scripts; la capacidad se activa en Configuración > Capacidades (en Team y Enterprise, la gestiona la administración de la organización); crear archivos gasta más límite de uso.
// - Advertencia del Centro de ayuda: alguien puede añadir instrucciones de forma discreta en archivos o webs externos para que Claude ejecute código no confiable o envíe datos a terceros; recomienda vigilar y parar a Claude si accede a datos de forma inesperada.
// - Nombres de botones y menús de las capturas («Subir o añadir archivos», «Plugins») pueden haber cambiado.
// - La regla de no mostrar grupos de menos de cinco personas es una convención habitual de People Analytics, NO una cifra oficial de Anthropic ni una norma legal: la fija cada empresa.
window.LECCIONES_V5['03-06'] = {
  id: '03-06',
  modulo: '03',
  orden: 4,
  formato: 10,
  etiqueta: '3.4',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Archivos y documentos: Excel, Word, PowerPoint, PDF y análisis de datos',
  subtitulo: 'Subir un archivo, pedir otro que se pueda revisar, defender cada cifra y cuidar los datos de personas, hasta saber cuándo el trabajo lo hace mejor un agente',
  minutos: 60,
  dominios: ['D3', 'D5'],
  portada: {
    podras: [
      'Saber qué hace Claude con un archivo que subes y qué no puede leer.',
      'Pedir el formato adecuado (Excel, Word, PowerPoint o PDF) y un Excel que otra persona pueda comprobar y cambiar.',
      'Comprobar una cifra antes de llevarla a un comité, con tres pruebas que se hacen en minutos.',
      'Subir solo los datos de personas que la tarea necesita y reconocer cuándo el trabajo con archivos debe pasar a un agente y quedar ordenado en carpetas.'
    ],
    porque: 'En una empresa, un Excel bonito con una cifra mal calculada llega a dirección con aspecto de verdad. Y un archivo con datos de personas subido de más es un problema de confidencialidad. Quien sabe pedir el archivo correcto, comprobarlo y proteger los datos convierte a Claude en una herramienta de trabajo y no en una fuente de sustos.',
    requisitos: [
      'Conocer los formatos CSV y JSON del tema 2.2.',
      'Haber visto el mapa chat / proyecto / agente (3.1) y los proyectos (3.2).'
    ],
    proyecto: 'Dejas montado el método del Copiloto de People Analytics para analizar una exportación: petición de Excel revisable, comprobación de la cifra, datos mínimos y carpetas de trabajo para el informe mensual.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué hace Claude con un archivo',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Leer la carpeta o trabajar con ella',
          texto: [
            'Tienes la exportación de plantilla de tu sistema de RR. HH. en un Excel. Piensa en un compañero nuevo al que dejas esa carpeta sobre la mesa. Puede hacer dos cosas distintas: leerla y contestarte con lo que dice, o trabajar con ella: abrir el Excel, hacer cuentas con una calculadora y devolverte otro documento.',
            'Claude hace las dos. Al subir un archivo, su texto entra en el contexto, la mesa de trabajo de la conversación (tema 3.2). Y si la tarea exige calcular, Claude escribe un programa y lo ejecuta sobre el archivo.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'El recorrido de un archivo',
          nodos: [
            ['Tú', 'Subes el archivo'],
            ['Claude', 'Lee el texto'],
            ['Programa', 'Calcula si hace falta'],
            ['Archivo nuevo', 'Excel, Word, PDF…']
          ],
          pasos: [
            [0, 1, 'Subes la exportación desde el cuadro de mensaje', 'El archivo no se pega en el texto: se adjunta, y Claude extrae lo que contiene.'],
            [1, 2, 'Si hay que calcular, Claude escribe un programa y lo ejecuta', 'Sumar y dividir miles de filas es trabajo de un programa, no de una frase escrita de memoria.'],
            [2, 3, 'El resultado se guarda en un archivo nuevo', 'Puede ser un Excel, un Word, una presentación, un PDF o un gráfico.'],
            [3, 0, 'Tú lo descargas y lo revisas', 'Que Claude lo haya creado no significa que esté bien: la comprobación es tuya.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'El taller con las puertas cerradas',
          texto: [
            'El programa no se ejecuta en tu ordenador, sino en un <strong>entorno aislado</strong> (<em>sandbox</em>, «cajón de arena»): un taller con las puertas cerradas donde Claude puede crear y abrir archivos sin tocar nada tuyo. Gracias a él crea de verdad Excel (.xlsx), Word (.docx), PowerPoint (.pptx) y PDF, además de gráficos.',
            'Esa capacidad se activa en Configuración; en equipos y empresas la gestiona quien administra la organización. Y crear archivos gasta más de tu límite de uso que una conversación normal. Si no te aparece, pregunta a TI.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué hace Claude en cada caso: leer el archivo o trabajar con él con un programa?',
            cajas: ['Lo lee', 'Ejecuta un programa'],
            items: [
              ['Resumir en cinco líneas un informe en PDF de 20 páginas', 0, 'Basta con leer su texto.'],
              ['Calcular la rotación por área de una exportación con miles de filas', 1, 'Hay que sumar y dividir: mejor con un programa que de memoria.'],
              ['Contestar «¿qué dice la cláusula de teletrabajo?» sobre un Word', 0, 'Es una pregunta de lectura.'],
              ['Dibujar un gráfico de barras con los datos de un CSV', 1, 'Un gráfico se genera ejecutando un programa.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'No todos los archivos se leen igual',
          texto: [
            'Antes de subir un archivo, mira qué sacará Claude de él: lo que no extrae, para Claude no existe. La tabla resume lo que publica el Centro de ayuda; los detalles de cada plan pueden cambiar, así que compruébalos en tu cuenta.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Archivo', 'Qué saca Claude', 'Cuidado'],
            filas: [
              ['PDF', 'Texto; si tiene 100 páginas o menos, también lo visual', 'Las tablas pueden perder su forma'],
              ['Word y similares', 'Solo el texto', 'No interpreta imágenes incrustadas'],
              ['Excel y CSV', 'Los datos, con un programa', 'El Excel necesita la capacidad activada'],
              ['Imagen (JPEG, PNG…)', 'Lo que se ve', 'La letra pequeña puede leerse mal']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Subes un Word con un gráfico de rotación pegado como imagen y preguntas por él. ¿Qué esperas?',
            o: [
              ['Que Claude interprete el gráfico igual que el texto', false, 'De los documentos que no son PDF, Claude extrae solo el texto y no interpreta las imágenes incrustadas.'],
              ['Que lea el texto y quizá no vea el gráfico: subo también la imagen o los datos con los que se hizo', true, 'Es el matiz que describe el Centro de ayuda: lo que no se extrae no entra.'],
              ['Que rechace el archivo por tener imágenes', false, 'No lo rechaza: simplemente no interpreta esa parte.']
            ]
          }
        },
        {
          tipo: 'captura',
          id: 'claude-menu-mas',
          titulo: 'Dónde se sube un archivo',
          pie: 'Menú + del cuadro de mensaje. También puedes arrastrar el archivo a la conversación. La pantalla puede variar según tu plan.',
          fuente: { nombre: 'Claude.ai (captura propia, 2026-12-09)', url: 'https://claude.ai' },
          marcas: [
            [5, 10, 'Subir o añadir archivos: elige el archivo de tu ordenador (Excel, PDF, Word, CSV…).'],
            [5, 43, 'Plugins: un submenú con conectores y el apartado de archivos.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Los límites existen',
          texto: [
            'El Centro de ayuda publica límites que cambian con el plan: en un chat, hasta 20 archivos por conversación y 500 MB por archivo; al crear y descargar archivos, 30 MB por archivo; un PDF admite hasta 1.000 páginas. En una empresa, además, TI puede poner límites más estrictos a las subidas.',
            'Si tu tarea no cabe (por ejemplo, 40 exportaciones cada mes), no fuerces el chat. Es la señal de que el trabajo pide otra herramienta; lo verás en la última lección.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'Finanzas · Un analista sube el PDF de 140 páginas del informe trimestral de una empresa ficticia y pide a Claude los ingresos por segmento para llevarlos a un comité de inversión.',
            datos: [
              ['Archivo', 'PDF de 140 páginas con tablas'],
              ['Riesgo', 'En un PDF largo, Claude lee sobre todo texto, y las tablas pueden perder su forma'],
              ['Uso', 'Las cifras irán a un comité'],
              ['Plazo', 'Hoy']
            ],
            o: [
              ['Copiar las cifras que dé Claude al Excel y presentarlas', false, 'Sin comprobar contra el documento, un error de lectura llegaría al comité.'],
              ['Resumir todo con Claude y no abrir el PDF', false, 'Pasado el límite de 100 páginas, Claude procesa solo texto: lo importante hay que verificarlo.'],
              ['Pedir las cifras con la página de origen, compararlas con el PDF original y comprobar que los segmentos suman el total', true, 'Mantiene la trazabilidad y detecta cualquier error de lectura.']
            ],
            experto: 'Con tablas de un PDF largo: cifra con su página, comparación con el original y suma de las partes contra el total. Si existe el Excel de origen, es mejor usarlo que el PDF.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Pedir un archivo que se pueda revisar',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'El destino decide el formato',
          texto: [
            'Un mismo resultado se entrega de formas distintas según quién lo recibe. Antes de pedir el archivo, pregúntate quién lo va a abrir y qué hará con él.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Formato', 'Para qué', 'Quién lo recibe'],
            filas: [
              ['Excel', 'Analizar y probar otros escenarios', 'Quien va a tocar los números'],
              ['Word', 'Leer, comentar o firmar', 'Quien edita el texto'],
              ['PowerPoint', 'Presentar en una reunión', 'Un comité o la dirección'],
              ['PDF', 'Enviar una versión cerrada', 'Quien solo debe leerla']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué formato pides en cada caso?',
            cajas: ['Excel', 'Word', 'PowerPoint', 'PDF'],
            items: [
              ['Las cifras que dirección quiere cambiar y recalcular en la propia reunión', 0, 'Quien las toca necesita cálculo vivo: Excel.'],
              ['La política de teletrabajo que el equipo legal comentará con cambios', 1, 'Se edita y se comenta: Word.'],
              ['Cinco diapositivas para el comité de dirección', 2, 'Se presenta en una reunión: PowerPoint.'],
              ['La versión final que se envía a la plantilla y no debe modificarse', 3, 'Una versión cerrada: PDF.'],
              ['Una tabla de 2.400 filas para revisar un dato concreto', 0, 'Filas y columnas que se ordenan y filtran: Excel.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cálculo vivo o números escritos a mano',
          texto: [
            'Un Excel de análisis puede estar hecho de dos maneras. Con <strong>fórmulas</strong> (<em>formulas</em>): cálculos vivos como <code>=SUMA(B2:B9)</code>, que se actualizan si cambia un dato. O con <strong>valores pegados</strong> (<em>hardcoded values</em>): números escritos a mano que no se mueven nunca.',
            'El año pasado, un Excel precioso llegó al comité con valores pegados. Alguien preguntó «¿y si quitamos las bajas por jubilación?» y nadie pudo recalcular sin rehacerlo todo. Por eso se pide siempre un Excel con fórmulas, y se comprueba en el archivo, no en lo que dice el chat.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro hojas, cuatro funciones',
          texto: [
            'Un Excel de análisis revisable separa cuatro hojas, como una oficina separa lo que llega, las reglas, el trabajo y el control. En la hoja de <strong>supuestos</strong> (<em>assumptions</em>) están las definiciones y los parámetros que usan las fórmulas. Separar así datos, supuestos y cálculos hace el Excel <strong>auditable</strong> (<em>auditable</em>): cualquiera ve qué se usó y puede cambiarlo.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Datos', 'La exportación, sin tocar.'],
              ['Supuestos', 'Qué cuenta como baja voluntaria, el periodo y el perímetro.'],
              ['Resumen', 'Los indicadores, con fórmulas que usan Datos y Supuestos.'],
              ['Comprobaciones', 'Totales que deben coincidir con los datos.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta petición de Excel producirá un archivo difícil de revisar. ¿Qué línea?',
            lineas: [
              'Crea un Excel con una hoja «Datos» con la exportación adjunta, sin modificar.',
              'En una hoja «Supuestos», pon la definición de rotación y el periodo.',
              'En la hoja «Resumen», escribe directamente los resultados finales por área.',
              'Añade una hoja «Comprobaciones» con los totales.'
            ],
            fallo: 2,
            porque: '«Escribe directamente los resultados» invita a pegar valores: el Resumen no se moverá si cambian los datos o los supuestos.',
            arreglo: '«En la hoja Resumen, calcula la rotación por área con fórmulas que usen Datos y Supuestos; nada de valores pegados».'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Pedir el Excel de rotación revisable',
          donde: 'chat',
          situacion: 'Subes una exportación ficticia de plantilla y bajas de 2026 (2.412 filas, sin nombres ni DNI) y pides el Excel que verá el comité. Tú lo comprobarás abriendo el archivo.',
          piezas: [
            [
              'Eres analista de People Analytics. Te adjunto una exportación ficticia y sin datos personales de plantilla y bajas de 2026.',
              'Le das un papel y dejas claro que los datos no llevan nombres ni identificadores reales.',
              'Claude responde como un experto genérico y no sabe si debe tratar los datos con cuidado.'
            ],
            [
              'Crea un Excel con cuatro hojas. «Datos»: la exportación tal cual, sin modificar. «Supuestos»: rotación = bajas voluntarias / plantilla media; periodo 2026; perímetro España.',
              'Separa los datos de las reglas y deja el criterio escrito donde cualquiera puede cambiarlo.',
              'Las definiciones quedan escondidas dentro de las fórmulas y nadie puede probar otro criterio.'
            ],
            [
              '«Resumen»: rotación por área, con fórmulas que usen Datos y Supuestos. Nada de valores pegados.',
              'Obliga a que el resultado esté vivo: si cambia un dato, el Resumen se mueve.',
              'Un Excel bonito con números escritos a mano que no se pueden recalcular.'
            ],
            [
              '«Comprobaciones»: el total de bajas coincide con Datos y la suma de las áreas coincide con el total.',
              'Convierte la revisión en celdas que se ponen en verde o en rojo, no en un «parece bien».',
              'Nadie sabe si faltan o sobran filas hasta que el comité lo descubre.'
            ],
            [
              'Si un dato no está en el archivo, escribe «falta» y no lo supongas. Al terminar, dime qué comprobaciones pasan y cuáles no.',
              'Prohíbe rellenar huecos y te da un informe de lo comprobado antes de abrir nada.',
              'Claude completa lo que falta con algo razonable y lo presenta como un dato real.'
            ]
          ],
          descartado: [
            ['«Hazme un Excel con la rotación por área»', 'No dice cómo calcular ni cómo comprobar: Claude elige una definición y escribe resultados que no se pueden revisar.'],
            ['Pedir la tabla en el chat y copiarla tú a Excel', 'Pierdes las fórmulas y las comprobaciones, y tecleas errores a mano.']
          ],
          verifica: [
            'Abres el archivo, cambias un dato de «Datos» y miras si el «Resumen» se mueve.',
            'Haces clic en una celda del Resumen y compruebas que contiene una fórmula, no un número.',
            'Las comprobaciones salen en verde o te dicen cuál falla.',
            'Una cifra del Resumen coincide con tu cálculo a mano sobre la exportación.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Word, PowerPoint y PDF',
          texto: [
            'Con Word y PowerPoint el riesgo cambia: no es que no se recalculen, sino que Claude añada afirmaciones nuevas o que las cifras no coincidan con el Excel. Por eso la presentación se genera a partir del Excel ya revisado, con la hoja y la celda de origen de cada cifra en las notas.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Archivo', 'Pide que…', 'Comprueba'],
            filas: [
              ['Word', 'Siga los títulos que le das', 'Que no añada afirmaciones nuevas'],
              ['PowerPoint', 'Una idea por diapositiva y la celda de origen en las notas', 'Que cada cifra coincide con el Excel'],
              ['PDF', 'Parta del documento final ya revisado', 'Que es la versión que debe salir'],
              ['CSV', 'Solo si otro sistema lo va a leer', 'Que separadores y columnas son los esperados']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena la cadena de trabajo para que ninguna cifra se copie a mano.',
            pasos: [
              ['Subir la exportación ficticia o con los datos mínimos', 'Todo parte de los datos de origen.'],
              ['Pedir el Excel de cuatro hojas con fórmulas', 'El análisis se construye una vez, con cálculo vivo.'],
              ['Revisar el Excel: cambiar un dato, ver las comprobaciones y mirar una cifra a mano', 'La revisión humana va antes de que nada salga del Excel.'],
              ['Generar la presentación desde el Excel revisado, con la celda de origen en las notas', 'Cada cifra de la diapositiva sale de una celda comprobada.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe esta petición para que la presentación no tenga cifras copiadas a mano.',
            original: 'Hazme una presentación con los datos de rotación.',
            modelo: 'A partir del Excel rotacion-2026.xlsx (ya revisado), crea 5 diapositivas.\nUna idea por diapositiva: título con la conclusión, la cifra y un gráfico simple.\nEn las notas de cada diapositiva, la hoja y la celda de donde sale cada cifra.\nNo incluyas datos de personas. Al terminar, lista las cifras que aparecen para que las compare con el Excel.',
            mira: [
              'Parte del Excel revisado, no de datos sueltos.',
              'Una idea por diapositiva, con la cifra.',
              'Cada cifra con su origen en las notas.',
              'Protege los datos y pide la lista de cifras para comprobar.'
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Análisis de datos y cifras que se defienden',
      minutos: 17,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Generar un número no es calcularlo',
          texto: [
            'Un modelo de lenguaje no calcula cuando escribe un número en texto: lo genera, y puede fallar sin avisar. Cuando ejecuta un programa, la cifra sale de una ejecución que se puede repetir y revisar.',
            'La regla: los cálculos, con programa o fórmula; las explicaciones, con lenguaje. Pide siempre que Claude te enseñe el cálculo, no solo el resultado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Claude te contesta en el chat «la rotación de 2026 es del 5,4 %», sin más. ¿Qué haces?',
            o: [
              ['Pido que me enseñe el cálculo con el programa y compruebo de dónde salen numerador y denominador', true, 'Una cifra solo se defiende si se ve cómo se ha obtenido.'],
              ['La uso: el 5,4 % es un número razonable', false, 'Que parezca razonable no la hace correcta: sin cálculo visible no se puede defender.'],
              ['Le pregunto de nuevo hasta que me dé el mismo número dos veces', false, 'Repetir una respuesta generada no demuestra que esté bien calculada.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Mirar los datos antes de calcular',
          texto: [
            'Antes de la primera cifra, <strong>perfila</strong> la exportación (<em>data profiling</em>): descríbela sin calcular nada. Cuántas filas y columnas hay, cuántos vacíos, cuántos códigos repetidos y si hay valores raros.',
            'Las exportaciones de un sistema de RR. HH. cuentan <strong>eventos</strong> (<em>events</em>), no personas: una recontratación o un cambio de sociedad puede dar dos filas a la misma persona. Contar filas da una cifra que parece exacta y no lo es.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'Un perfil devuelto por Claude',
          intro: 'Resumen de lo que Claude devuelve al perfilar la exportación ficticia, sin calcular ningún indicador. Al unir los trozos sale el perfil completo.',
          partes: [
            ['Filas: 2.412 · Columnas: 11\n', 'El tamaño', 'Cuántas filas tiene el archivo. Ojo: son filas, no personas.'],
            ['Vacíos: «motivo_baja» 9 filas · «area» 0\n', 'Los vacíos', 'Nueve bajas sin motivo: habrá que decidir si cuentan como voluntarias.'],
            ['Códigos de empleado repetidos: 12\n', 'Los repetidos', 'Son recontrataciones y cambios de sociedad: 2.412 filas son 2.400 personas distintas.'],
            ['Fechas fuera de rango: 0', 'Los valores raros', 'Ninguna fecha imposible: los datos de fechas son fiables.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En este perfil, ¿qué línea afecta directamente al denominador de la rotación?',
            lineas: [
              'Filas: 2.412 · Columnas: 11',
              'Vacíos en «motivo_baja»: 9 filas',
              'Códigos de empleado repetidos: 12',
              'Fechas de alta entre 02/01/2025 y 30/12/2026'
            ],
            fallo: 2,
            porque: 'Si hay personas repetidas, 2.412 no son 2.412 personas: el denominador estaría inflado.',
            arreglo: 'Contar personas distintas por código de empleado: 2.400.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Perfil, definición y cálculo en dos pasos',
          donde: 'chat',
          situacion: 'Trabajas con una copia ficticia (o con los nombres cambiados por códigos y solo las columnas mínimas) de la exportación. Primero pides solo el perfil; cuando lo has leído, confirmas la definición y pides el cálculo con el programa. La decisión final es tuya.',
          piezas: [
            [
              'TAREA 1, sin calcular indicadores: dime filas y columnas, vacíos por columna, códigos de empleado repetidos y valores fuera de rango (fechas imposibles, antigüedades negativas). Cuando termines, espera a que te confirme la definición.',
              'El perfil va primero y sin cálculos: obliga a describir lo que hay en lugar de suponerlo.',
              'Claude calcula directamente con las 2.412 filas y la cifra sale inflada sin que nadie lo vea.'
            ],
            [
              'TAREA 2. Indicador: rotación voluntaria 2026 por área. Numerador = personas distintas con baja voluntaria en 2026. Denominador = plantilla media del año (media entre inicio y fin). Quedan fuera los traslados entre sociedades del grupo, que no son bajas. Perímetro: España.',
              'La definición escrita elimina las interpretaciones: numerador, denominador, exclusiones y perímetro.',
              'Cada analista (y cada ejecución) calcula la rotación a su manera.'
            ],
            [
              'Calcula con un programa contando personas distintas, no filas, y enséñame el cálculo.',
              'Obliga a usar un programa y a que se vea cómo se hizo.',
              'La cifra aparece en texto, sin forma de repetirla ni de revisarla.'
            ],
            [
              'Comprueba que las filas usadas coinciden con las de la exportación, explicando lo excluido y su motivo, y que la suma de las áreas es igual al total.',
              'Te da la comparación hecha para que la verifiques tú.',
              'No sabes si se perdió o se añadió alguna fila por el camino.'
            ],
            [
              'LÍMITES: no uses datos externos. Si algo no está en el archivo, escribe «falta». Al final, lista qué no has podido comprobar.',
              'Frena la invención y te devuelve la lista de lo no comprobado.',
              'Claude rellena huecos con cifras «habituales del sector» que parecen reales.'
            ]
          ],
          descartado: [
            ['Pedir «la rotación» sin definirla', 'Claude elige una definición y no sabrás cuál: dos informes distintos darán dos cifras distintas.'],
            ['Pedir perfil y cálculo en el mismo mensaje', 'Si el perfil encuentra algo raro, ya habrá calculado encima y no tendrás ocasión de corregir la definición.']
          ],
          verifica: [
            'El perfil coincide con lo que ves al abrir la exportación (filas y columnas).',
            'La definición escrita es la tuya, no una que Claude haya inventado.',
            'Filas usadas más excluidas dan el total de filas de la exportación.',
            'Revisas a mano varios casos contra el sistema de origen.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres pruebas para una cifra',
          texto: [
            'Una cifra aguanta una pregunta incómoda si pasa tres pruebas. La de <strong>recálculo</strong>: cambias un dato en el Excel y miras si el resultado se mueve. La de <strong>cuadre</strong> (<em>reconciliation</em>): los totales coinciden con la fuente y cada diferencia tiene una explicación. Y la de muestra: revisas a mano unos pocos casos en el sistema de origen.',
            'Las tres son distintas y ninguna sustituye a las demás. Un Excel puede recalcular bien y estar mal definido; un total puede cuadrar con una muestra equivocada.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Recálculo', 'Cambia un dato: si el Resumen no se mueve, hay valores pegados.'],
              ['Cuadre', '2.412 filas − 12 repetidas = 2.400 personas.'],
              ['Muestra', 'Cinco bajas revisadas a mano en el sistema de origen.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'De la exportación a la ficha de la cifra',
          nodos: [
            ['Exportación', '2.412 filas'],
            ['Cálculo', 'Con programa'],
            ['Pruebas', 'Recálculo, cuadre, muestra'],
            ['Ficha', 'La cifra y su origen']
          ],
          pasos: [
            [0, 1, 'Calculas 128 bajas voluntarias entre una plantilla media de 2.380: 5,4 %', 'De 132 bajas se restan 4 traslados entre sociedades. El numerador cuenta personas, no filas.'],
            [1, 2, 'Cambias en Datos una baja «voluntaria» a «jubilación»: el Resumen baja unos 0,04 puntos', 'Es la prueba de que el Excel calcula de verdad y no tiene números pegados.'],
            [2, 3, 'Anotas definición, perímetro, fuente, pruebas pasadas y lo no comprobado', 'Una ficha deja escrito por qué la cifra es esa, para que nadie tenga que fiarse de ti.'],
            [3, 0, 'Si dirección cuestiona la cifra, vuelves a la exportación', 'Todo el camino se puede repetir: es lo que hace defendible el 5,4 %.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena el método completo para una cifra que va a dirección.',
            pasos: [
              ['Perfilar la exportación sin calcular', 'Filas, vacíos, duplicados y rangos.'],
              ['Escribir la definición del indicador', 'Numerador, denominador, periodo y exclusiones.'],
              ['Calcular con programa o fórmula', 'Contando personas distintas.'],
              ['Pasar las tres pruebas', 'Recálculo, cuadre y muestra a mano.'],
              ['Presentar con la ficha de la cifra', 'Definición, fuente y lo no comprobado.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: permitir el «no consta»',
          texto: [
            'La guía oficial de Anthropic para reducir invenciones propone tres hábitos que aquí se traducen directamente. Dejar que Claude diga que no sabe algo, apoyarse en citas literales del material y verificar cada afirmación contra su fuente.',
            'La propia guía avisa de que estas técnicas reducen los errores pero no los eliminan del todo. Por eso el cuadre y la muestra a mano no se saltan nunca, por bien escrito que esté el prompt.'
          ],
          fuente: { nombre: 'Claude Docs · Reduce hallucinations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', oficial: true },
          aprende: [
            'Un prompt que permite «falta» o «no consta» evita cifras inventadas.',
            'Pedir la página o la celda de origen convierte una afirmación en algo comprobable.',
            'Ninguna técnica sustituye la comprobación humana de lo que va a dirección.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Esta petición de análisis tiene tres fallos.',
            lineas: [
              'Calcula la tasa de rotación de 2026 y dímela redondeada.',
              'Si falta algún dato, estímalo con lo habitual del sector.',
              'Hazme un Excel con los resultados escritos en la hoja Resumen.',
              'Dime qué comprobaciones has hecho.'
            ],
            fallos: [
              [0, 'No hay definición ni perfil previo: Claude interpretará qué es rotación y contará filas.', 'Definición escrita con numerador, denominador, periodo y exclusiones, y perfil antes de calcular.'],
              [1, 'Invita a inventar: una estimación «habitual» presentada como dato.', 'Permitir «falta» y no usar datos externos.'],
              [2, 'Resultados escritos, no fórmulas: no se podrá recalcular.', 'Fórmulas que usen Datos y Supuestos, nada de valores pegados.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Datos de personas, carpetas y cuándo pasa a ser trabajo de un agente',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Subir solo lo que la tarea necesita',
          texto: [
            'Para calcular la rotación no hacen falta nombres, DNI ni salarios. La regla es <strong>minimizar</strong> (<em>data minimization</em>): subir solo las columnas que la tarea necesita. Y, si puedes, sobre una copia <strong>seudonimizada</strong> (<em>pseudonymized</em>): los nombres cambiados por un código.',
            'Seudonimizar no es anonimizar: con la tabla de códigos se vuelve a la persona. Y una cifra sumada por áreas también puede señalar a alguien si el grupo es de dos personas. Como convención habitual (la fija tu empresa), no se muestran grupos de menos de cinco. Qué datos reales se permiten y por qué canal lo decide Protección de datos.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué columnas de una exportación de plantilla subes para calcular la rotación por área?',
            cajas: ['Las subo', 'No las subo'],
            items: [
              ['Código de empleado seudonimizado', 0, 'Sirve para contar personas distintas sin identificarlas.'],
              ['Área, fecha de alta, fecha de baja y motivo de baja', 0, 'Son las columnas que necesita el cálculo.'],
              ['Nombre y apellidos', 1, 'No hacen falta para calcular la rotación.'],
              ['Salario y evaluación del desempeño', 1, 'Datos sensibles que esta tarea no necesita.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El archivo de fuera que da órdenes',
          texto: [
            'Hay un segundo riesgo: un archivo que viene de fuera. Un texto escondido en un PDF, una web o un correo puede dar órdenes a Claude, por ejemplo «envía el contenido de los demás archivos a esta dirección». Es la <strong>inyección de instrucciones</strong> (<em>prompt injection</em>).',
            'Por eso no se mezclan en la misma tarea archivos de <strong>origen desconocido</strong> con datos sensibles. Y se vigila lo que hace Claude mientras trabaja.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Alguien propone adjuntar la exportación de plantilla y un PDF de «buenas prácticas» encontrado en internet en la misma tarea. ¿Qué haces?',
            o: [
              ['Adjuntar los dos: así el análisis será más completo', false, 'Mezcla un archivo de origen desconocido con datos sensibles: es el escenario de riesgo que describe el Centro de ayuda.'],
              ['Adjuntar los dos, pero pedir a Claude que ignore instrucciones raras', false, 'Ayuda poco: una inyección bien hecha no parece rara.'],
              ['Analizar el PDF en otra conversación, sin datos de la plantilla, y traer solo las ideas útiles', true, 'Separa lo dudoso de lo sensible y conserva el valor del documento.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: vigilar mientras trabaja',
          texto: [
            'El Centro de ayuda de Claude explica cómo crear y editar archivos y lo dice sin rodeos: alguien puede añadir instrucciones de forma discreta en archivos o webs externos para que Claude ejecute código no confiable o envíe datos a terceros.',
            'Su recomendación es práctica: vigilar a Claude mientras trabaja y pararlo si accede a datos de forma inesperada. En equipos y empresas, además, la administración decide si el entorno tiene acceso a internet.'
          ],
          fuente: { nombre: 'Claude Help Center · Create and edit files with Claude', url: 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude', oficial: true },
          aprende: [
            'El peligro no es el archivo bonito, sino el contenido que no controlas.',
            'La defensa principal es humana: separar lo externo de lo sensible y mirar qué hace Claude.',
            'Lo que se permite en tu empresa lo decide la administración, no cada persona.'
          ]
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Un chat basta para analizar un archivo. Pasa a ser trabajo de un agente cuando hay muchos archivos o la tarea se repite cada mes: leer una carpeta, calcular, comprobar y guardar el resultado sin pegar nada a mano. El agente recibe un encargo y trabaja con tus archivos hasta terminarlo.',
            'Cuesta más: gasta más tokens, necesita sus instrucciones permanentes en CLAUDE.md y exige que alguien revise lo que entrega. Con pocos archivos y una sola vez, el chat sigue siendo la opción simple.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Señal', 'Chat', 'Agente'],
            filas: [
              ['Un archivo, una vez', 'Basta adjuntar', 'Montaje que no compensa'],
              ['Doce exportaciones cada mes', 'Pegar y repetir a mano', 'Lee la carpeta y trabaja solo'],
              ['Hay que comprobar el resultado', 'Lo haces tú', 'Lo comprueba y tú revisas el informe'],
              ['Datos de personas', 'Solo los necesarios', 'Permisos mínimos y controlados']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Cada mes llegan doce exportaciones ficticias (una por sociedad del grupo) y hay que dejar un Excel de rotación y cinco diapositivas. Hoy lo hace una persona en el chat durante una mañana.',
            datos: [
              ['Archivos', 'Doce exportaciones, de entrada, cada mes'],
              ['Trabajo', 'Perfilar, calcular, comprobar y redactar'],
              ['Riesgo', 'Datos de personas en varios archivos'],
              ['Decisión', '¿Chat o agente?']
            ],
            o: [
              ['Pasar a un agente con encargo claro, carpetas ordenadas, permisos mínimos, datos agregados y revisión humana del resultado', true, 'Archivos repetidos cada mes y comprobaciones: encaja con un agente, supervisado y con datos mínimos.'],
              ['Seguir en el chat pegando cada exportación, cada mes', false, 'Repites el trabajo y mueves datos de personas por conversaciones sueltas.'],
              ['Dar al agente acceso a todo el disco compartido para que lo encuentre solo', false, 'Un permiso amplio expone datos que la tarea no necesita: los permisos se dan mínimos.']
            ],
            experto: 'Se sube de herramienta porque el trabajo lo pide (repetición y comprobación), no por imagen. Se asume el coste de supervisión y se limita qué ve el agente.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Tres carpetas según el estado del archivo',
          texto: [
            'Un agente produce muchos archivos. Si caen todos en la misma carpeta, en dos meses nadie sabe cuál es la versión buena. Se ordena según el estado del archivo: <strong>entradas</strong> (lo que llega, solo se lee), <strong>borradores</strong> (lo que produce el agente, por revisar) y entregables (lo revisado, lo que se envía).',
            'Reglas: el agente solo escribe en borradores y nunca en entradas, para que el original siempre exista. Solo una persona mueve un archivo a entregables, después de revisarlo. Y el nombre dice fecha, tema y versión: <code>2026-11-rotacion-v2.xlsx</code>.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Carpeta', 'Quién escribe', 'Qué hay'],
            filas: [
              ['entradas/', 'Nadie (solo se lee)', 'Exportaciones y tablas tal como llegaron'],
              ['borradores/', 'El agente', 'Excel, notas y diapositivas por revisar'],
              ['entregables/', 'Tú, tras revisar', 'Lo que se envía al comité']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué carpeta va cada archivo?',
            cajas: ['entradas/', 'borradores/', 'entregables/'],
            items: [
              ['La exportación original de noviembre, tal como llegó', 0, 'Es el original: se conserva sin tocar.'],
              ['El Excel de rotación que acaba de generar el agente', 1, 'Lo produce el agente y nadie lo ha revisado.'],
              ['La presentación que ya has comprobado y aprobado', 2, 'Revisada por una persona: lista para enviar.'],
              ['La nota del agente con las comprobaciones que no pasaron', 1, 'Es un resultado del agente que tú debes leer antes de decidir.'],
              ['La tabla agregada de octubre que usa como referencia', 0, 'Es un dato de partida que el agente solo lee.']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Un equipo que revisa, calcula y redacta',
          encargo: 'Encargo: informe de rotación de noviembre con doce exportaciones',
          jefe: { nombre: 'el agente principal', hace: 'reparte, junta los informes y entrega en borradores/' },
          equipo: [
            ['Revisor de datos', 'perfila cada exportación y cuadra los totales'],
            ['Analista de cálculo', 'calcula la rotación con un programa y la define por escrito'],
            ['Redactor', 'prepara el borrador del informe con la plantilla']
          ],
          carpeta: ['entradas/', 'borradores/', 'entregables/'],
          pasos: [
            ['encargo', 'Le das el encargo y la carpeta', 'El encargo dice el objetivo, qué es «hecho» y qué carpeta puede leer y cuál puede escribir. Las reglas fijas ya están en su CLAUDE.md.'],
            ['reparte', 'Reparte tres notas', 'Cada subagente recibe una nota que se entiende sola, porque no ha oído tu conversación: qué mirar, qué devolver y qué no tocar.'],
            ['trabajan', 'Cada uno trabaja en lo suyo', 'El revisor perfila las doce exportaciones; el analista calcula con un programa; el redactor aplica la plantilla.'],
            ['informes', 'Vuelve un resumen corto de cada uno', 'El principal no ve todo el trabajo, solo sus informes. Por eso cada nota debe pedir qué incluir y qué comprobaciones falló.'],
            ['entrega', 'Deja el borrador en borradores/ y tú revisas', 'Tú pasas las tres pruebas y, si todo cuadra, mueves el archivo a entregables/. La responsabilidad no se delega.']
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'El encargo mensual a un agente',
          donde: 'agente',
          situacion: 'Das este encargo al agente de tu proyecto el primer día hábil de cada mes. Las doce exportaciones ficticias están en entradas/. Su CLAUDE.md ya tiene la definición de rotación y la regla de no escribir datos de personas.',
          piezas: [
            [
              'OBJETIVO: prepara el borrador del informe de rotación de [mes] con las exportaciones de entradas/: un Excel de cuatro hojas (Datos, Supuestos, Resumen con fórmulas y Comprobaciones) y una nota con las diapositivas propuestas.',
              'Dice qué se entrega, con el formato que ya sabes revisar.',
              'El agente decide por su cuenta qué informe hacer y en qué formato.'
            ],
            [
              'CARPETAS: lee solo entradas/. Escribe solo en borradores/, con nombres tipo 2026-11-rotacion-v1.xlsx. No modifiques ni borres nada en entradas/ y no escribas en entregables/.',
              'Protege los originales y deja claro dónde está lo que debes revisar.',
              'Se mezclan originales y resultados, o se sobrescribe la única copia buena.'
            ],
            [
              'HECHO CUANDO: cada exportación tiene su perfil, la definición está escrita en Supuestos, el Resumen usa fórmulas y las comprobaciones pasan, o la nota dice cuáles no y por qué.',
              'Da un criterio de «terminado» que puedes comprobar sin fiarte del agente.',
              'El agente se detiene cuando le parece suficiente y nadie sabe qué falta.'
            ],
            [
              'LÍMITES: no uses datos externos; si falta un dato, escribe «falta» y sigue con el resto. No envíes nada por correo ni lo compartas. No copies nombres ni identificadores a ningún archivo.',
              'Cierra las tres formas típicas de salirse del camino: inventar, enviar sin permiso y copiar datos de personas.',
              'Un informe con cifras inventadas, enviado antes de que nadie lo revise.'
            ],
            [
              'INFORME FINAL: dime qué archivos has creado, qué comprobaciones pasan y cuáles no, y qué no has podido verificar. Máximo diez líneas.',
              'Te da un resumen para revisar en dos minutos sin abrir todo.',
              'Tienes que abrir cada archivo para saber qué ha pasado.'
            ]
          ],
          descartado: [
            ['«Prepara el informe de noviembre» sin más', 'No dice dónde leer, dónde escribir ni cuándo está hecho: el agente elige y mezcla carpetas.'],
            ['Darle permiso para enviar el informe al comité', 'La entrega la decide una persona después de revisar: un agente no firma lo que no se ha comprobado.']
          ],
          verifica: [
            'Entradas/ está igual que antes del encargo (nada modificado ni borrado).',
            'Todo lo nuevo está en borradores/ y los nombres llevan fecha y versión.',
            'Las comprobaciones que fallan están en la nota, no escondidas.',
            'Pasas tú las tres pruebas antes de mover nada a entregables/.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este es el encargo de otro equipo a su agente. Hay tres fallos.',
            lineas: [
              'Lee todas las exportaciones de la carpeta del equipo.',
              'Guarda los resultados donde quieras, con el nombre que te parezca.',
              'Si falta algún dato, estímalo con lo que parezca razonable.',
              'Cuando termines, envía el informe al comité por correo.',
              'Deja una nota con las comprobaciones que no pasen.'
            ],
            fallos: [
              [1, 'Sin carpeta ni nombre acordados, en dos meses nadie sabe cuál es la versión buena y pueden pisarse originales.', 'Escribir solo en borradores/, con nombres con fecha y versión.'],
              [2, 'Estimar un dato que falta convierte un hueco en una cifra inventada que parece real.', '«Si falta un dato, escribe falta y sigue con el resto».'],
              [3, 'El informe llega al comité sin que nadie lo haya revisado.', 'Dejarlo en borradores/ y que lo envíe una persona después de revisarlo.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿Qué hace Claude en cada caso: leer el archivo o ejecutar un programa?',
      cajas: ['Lo lee', 'Ejecuta un programa'],
      items: [
        ['Resumir un contrato en Word en cuatro líneas', 0, 'Basta con leer su texto.'],
        ['Calcular la antigüedad media por área de 2.400 filas', 1, 'Es un cálculo sobre muchas filas: mejor con un programa.'],
        ['Responder qué dice el apartado 3 de una política en PDF', 0, 'Es una pregunta de lectura.'],
        ['Dibujar un gráfico con las bajas por mes', 1, 'Un gráfico se genera ejecutando un programa.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Dónde ejecuta Claude el programa con el que analiza o crea un archivo?',
      o: [
        ['En tu ordenador, con acceso a todos tus archivos', false, 'No: el programa no corre en tu equipo.'],
        ['En un entorno aislado, separado del resto, donde puede crear y abrir archivos', true, 'Es el «taller con las puertas cerradas»: puede trabajar sin tocar nada tuyo.'],
        ['En el sistema de RR. HH. de tu empresa', false, 'Claude no ejecuta nada dentro del sistema de RR. HH.; trabaja con el archivo que subes.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Esta petición de Excel producirá un archivo difícil de revisar. ¿Qué línea?',
      lineas: [
        'Hoja «Datos»: la exportación sin modificar.',
        'Hoja «Supuestos»: la definición del indicador.',
        'Hoja «Resumen»: pega los resultados finales por área.',
        'Hoja «Comprobaciones»: totales que cuadran.'
      ],
      fallo: 2,
      porque: 'Pegar los resultados es dejar valores escritos: no se recalcularán si cambia un dato.',
      arreglo: '«En Resumen, calcula con fórmulas que usen Datos y Supuestos».'
    },
    {
      tipo: 'clasificar',
      p: '¿Qué formato pides?',
      cajas: ['Excel', 'Word', 'PowerPoint', 'PDF'],
      items: [
        ['Cifras que un comité querrá probar con otros escenarios', 0, 'Quien las toca necesita cálculo vivo.'],
        ['Una política que se edita con comentarios', 1, 'Se edita y se comenta: Word.'],
        ['Cinco diapositivas para dirección', 2, 'Se presenta en una reunión.'],
        ['Un comunicado final que no debe modificarse', 3, 'Versión cerrada: PDF.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Claude te devuelve el Excel de rotación y dice «he usado fórmulas». El comité lo verá mañana.',
      datos: [
        ['Archivo', 'Excel con cuatro hojas'],
        ['Lo que dice Claude', '«He usado fórmulas y las comprobaciones pasan»'],
        ['Uso', 'Un comité que preguntará «¿y si…?»'],
        ['Tiempo', 'Diez minutos']
      ],
      o: [
        ['Abrir el archivo, cambiar un dato en Datos y comprobar que el Resumen se mueve y las comprobaciones siguen en verde', true, 'Es la prueba de diez segundos que confirma que el cálculo está vivo.'],
        ['Confiar en la frase de Claude y llevarlo al comité', false, 'Puede haber pegado valores sin que lo notes en el chat.'],
        ['Pedirle que lo confirme una segunda vez', false, 'Repetir la pregunta no comprueba el archivo.']
      ],
      experto: 'Se verifica el archivo, no la declaración del modelo. Con diez minutos, la prueba de recálculo y una cifra a mano valen más que cualquier confirmación.'
    },
    {
      tipo: 'elegir',
      p: 'Una exportación tiene 2.412 filas y 12 códigos de empleado repetidos. ¿Cuántas personas hay y por qué importa?',
      o: [
        ['2.412: cada fila es una persona', false, 'Las exportaciones cuentan eventos: una persona puede aparecer dos veces.'],
        ['2.424: se suman las repetidas', false, 'Las repetidas no suman personas, restan filas.'],
        ['2.400: el denominador debe contar personas distintas, no filas', true, 'Si se cuentan filas, el denominador se infla y la tasa sale baja.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena el método para una cifra que va a dirección.',
      pasos: [
        ['Perfilar la exportación sin calcular', 'Se mira lo que hay antes de calcular.'],
        ['Escribir la definición del indicador', 'Para que el cálculo no dependa de interpretaciones.'],
        ['Calcular con programa o fórmula', 'Contando personas.'],
        ['Pasar recálculo, cuadre y muestra a mano', 'Tres pruebas distintas.'],
        ['Presentar con la ficha de la cifra', 'Definición, fuente y lo no comprobado.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Esta petición tiene tres fallos.',
      lineas: [
        'Te adjunto la exportación completa del sistema de RR. HH., con nombres y salarios.',
        'Calcula la rotación de 2026 con esta definición: [numerador / denominador / exclusiones].',
        'Si falta algún dato, estímalo con lo habitual del sector.',
        'Escribe los resultados directamente en la hoja Resumen.',
        'Dime qué comprobaciones has hecho.'
      ],
      fallos: [
        [0, 'Sube datos personales y salarios que el cálculo no necesita.', 'Copia seudonimizada con solo las columnas necesarias.'],
        [2, 'Invita a inventar: una estimación «habitual» presentada como dato.', 'Permitir «falta» y no usar datos externos.'],
        [3, 'Resultados escritos, no fórmulas: no se podrá recalcular.', 'Fórmulas que usen Datos y Supuestos.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Subes estas columnas para calcular el absentismo por área?',
      cajas: ['Las subo', 'No las subo'],
      items: [
        ['Código de empleado seudonimizado', 0, 'Permite contar personas sin identificarlas.'],
        ['Área y días de ausencia por periodo', 0, 'Es lo que necesita el cálculo.'],
        ['Nombre y apellidos', 1, 'No aportan al cálculo.'],
        ['Diagnóstico médico de la baja', 1, 'Dato muy sensible que la tarea no necesita.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres que Claude revise un PDF de «buenas prácticas» de otra empresa y, a la vez, el Excel de bajas de tu plantilla.',
      datos: [
        ['Archivo A', 'PDF de origen desconocido'],
        ['Archivo B', 'Excel con datos de plantilla'],
        ['Riesgo', 'Un texto escondido podría dar órdenes a Claude'],
        ['Objetivo', 'Sacar ideas útiles del PDF para tu informe']
      ],
      o: [
        ['Subir los dos y pedir que ignore órdenes raras', false, 'Una inyección bien hecha no parece rara.'],
        ['Analizar el PDF solo, en otra conversación y sin datos de plantilla, y traer solo las ideas', true, 'Separa lo no fiable de lo sensible.'],
        ['Subir los dos pero solo si el PDF es corto', false, 'La longitud no hace seguro un archivo de origen desconocido.']
      ],
      experto: 'No se mezcla lo que no se controla con lo que se debe proteger. Y se vigila lo que hace Claude mientras trabaja.'
    },
    {
      tipo: 'clasificar',
      p: '¿En qué carpeta va cada archivo del informe mensual?',
      cajas: ['entradas/', 'borradores/', 'entregables/'],
      items: [
        ['La exportación del mes, tal como llegó', 0, 'Original: se conserva sin tocar.'],
        ['El Excel que acaba de generar el agente', 1, 'Producto del agente, sin revisar.'],
        ['El informe en PDF ya aprobado por ti', 2, 'Revisado por una persona.'],
        ['La nota del agente con lo que no pasó las comprobaciones', 1, 'Resultado del agente que tú debes leer.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Tu informe de rotación lo hace un analista en un chat, una vez al mes, con un solo archivo y en 20 minutos. ¿Pasas a un agente?',
      o: [
        ['Sí: un agente siempre es mejor que un chat', false, 'Un agente cuesta más y exige supervisión: no compensa si el trabajo es pequeño.'],
        ['Sí, para que parezca más avanzado ante dirección', false, 'La complejidad no se justifica por imagen.'],
        ['No: con pocos archivos y poco tiempo, el chat con una buena petición sigue siendo lo simple; se revisará cuando crezca el trabajo', true, 'Se sube de herramienta cuando el trabajo lo pide (muchos archivos o repetición), no antes.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Diseña y revisa el análisis mensual de una exportación',
    minutos: 45,
    enunciado: 'Elige un indicador que presentes a menudo (rotación, absentismo, un informe financiero trimestral). Con una exportación ficticia, escribe a mano: las columnas que subirías y las que dejarías fuera (con su motivo), la definición del indicador, la petición de Excel con cuatro hojas, las pruebas que harías (recálculo, cuadre y muestra) y las tres carpetas donde guardarías lo que se produce cada mes (entradas, borradores y entregables) con tres nombres de archivo de ejemplo. Pega todo en el prompt para que Claude lo revise como un controller financiero escéptico. Después, si tu plan lo permite, pide el Excel con datos ficticios y pásale las tres pruebas.',
    prompt: 'Actúa como un controller financiero escéptico que revisa un análisis antes de un comité. Voy a pegarte mi diseño de un análisis mensual con Claude. Evalúalo con esta rúbrica y no lo reescribas: señala.\n\nRÚBRICA: 1) Datos: ¿solo las columnas necesarias, sin datos de personas de más? 2) Definición: ¿numerador, denominador, periodo, perímetro y exclusiones por escrito? 3) Archivo: ¿cuatro hojas con fórmulas y sin valores pegados? 4) Pruebas: ¿recálculo, cuadre con la fuente y muestra a mano? 5) Carpetas: ¿entradas, borradores y entregables con quién escribe en cada una?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué pregunta del comité no podría responder con este diseño.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que puedo subir datos de personas.\n\nDISEÑO: [pega aquí columnas que subes y que dejas fuera, definición, petición de Excel, pruebas, carpetas y nombres de archivo]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu diseño por ti.',
      'La pregunta del comité que tu diseño no sabría responder.',
      'La ficha de una cifra con definición, fuente, pruebas pasadas y lo no comprobado.'
    ],
    rubrica: [
      [
        'Datos',
        'Sube la exportación completa, con nombres o salarios que la tarea no necesita.',
        'Solo las columnas necesarias, con código seudonimizado, y dice qué deja fuera.',
        'Y explica el motivo de cada columna excluida, el canal permitido y cómo evita grupos pequeños.'
      ],
      [
        'Definición y archivo',
        'Pide «la tasa» sin definirla o acepta un Excel con valores pegados.',
        'Definición por escrito y Excel de cuatro hojas con fórmulas.',
        'Y los supuestos se pueden cambiar sin tocar fórmulas, con comprobaciones que avisan solas.'
      ],
      [
        'Pruebas',
        'No comprueba nada o solo confía en lo que dice Claude.',
        'Hace recálculo, cuadre y muestra a mano.',
        'Y deja anotado lo no comprobado y por qué, en la ficha de la cifra.'
      ],
      [
        'Carpetas',
        'Todo en una sola carpeta, con nombres sueltos.',
        'Entradas, borradores y entregables con la regla de quién escribe en cada una.',
        'Y nombres con fecha y versión, y un responsable que mueve a entregables tras revisar.'
      ],
      [
        'Revisión de lo que dice Claude',
        'Acepta la evaluación sin contrastarla.',
        'Comprueba al menos una crítica en su propio diseño.',
        'Y distingue lo verificado de lo que Claude supone.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · What kinds of documents can I upload to Claude?',
      url: 'https://support.claude.com/en/articles/8241126-what-kinds-of-documents-can-i-upload-to-claude-ai',
      oficial: true,
      minutos: 10,
      busca: 'Tipos de archivo admitidos, límites de tamaño y de páginas, y qué extrae Claude de cada uno; compáralo con lo que ves en tu plan.'
    },
    {
      titulo: 'Claude Help Center · Create and edit files with Claude',
      url: 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude',
      oficial: true,
      minutos: 12,
      busca: 'Qué formatos crea Claude, cómo se activa la capacidad y la advertencia sobre archivos de origen desconocido.'
    },
    {
      titulo: 'Claude Docs · Reduce hallucinations',
      url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations',
      oficial: true,
      minutos: 15,
      busca: 'Las técnicas básicas (permitir «no lo sé», citas literales, verificar) y la aclaración de que reducen los errores pero no los eliminan.'
    },
    {
      titulo: 'Claude for Excel: Auditoría de datos paso a paso (Caso real) (Emmanuel Romero, en castellano)',
      youtube: 'WAoFRklR5YA',
      oficial: false,
      minutos: 16,
      busca: 'Desde el minuto 4:11, un caso real: auditar un informe de ventas con errores escondidos usando tres instrucciones. Es lo más cercano a «defender cada cifra»; usa el complemento de Excel, no el chat, pero el método es el mismo.'
    },
    {
      titulo: 'Claude para análisis de datos de punta a punta | Clase completa soyhenry (Henry, en castellano)',
      youtube: 'tW0LkbBrRP0',
      oficial: false,
      minutos: 61,
      busca: 'Una clase en directo: limpiar, explorar y convertir un conjunto de datos en un informe con Claude, de principio a fin. Es larga: sirve para ver el proceso completo, mientras que el vídeo anterior se centra en revisar cifras.'
    }
  ],
  glosario: [
    ['Entorno aislado (sandbox)', 'Espacio separado donde Claude ejecuta programas y crea archivos sin tocar tu ordenador.'],
    ['Fórmula', 'Cálculo vivo en una celda, como =SUMA(B2:B9), que se actualiza si cambia un dato.'],
    ['Valores pegados (hardcoded)', 'Números escritos a mano en una celda: no se actualizan nunca.'],
    ['Hoja de supuestos', 'Hoja del Excel con las definiciones y parámetros que usan las fórmulas.'],
    ['Auditable', 'Que cualquiera puede ver cómo se obtuvo cada cifra y cambiar los supuestos.'],
    ['Perfilar (data profiling)', 'Describir una exportación (filas, vacíos, repetidos, valores raros) antes de calcular nada.'],
    ['Cuadre (reconciliation)', 'Comprobar que los totales del análisis coinciden con los de la fuente, explicando cada diferencia.'],
    ['Minimizar datos', 'Subir solo las columnas que la tarea necesita.'],
    ['Seudonimizar', 'Cambiar los nombres por un código; no es anonimizar, porque la tabla de códigos permite volver a la persona.'],
    ['Inyección de instrucciones (prompt injection)', 'Texto escondido en un archivo o una web que intenta dar órdenes al modelo.'],
    ['entradas / borradores / entregables', 'Tres carpetas según el estado del archivo: original, producido por revisar y revisado para enviar.']
  ],
  repaso: [
    ['¿Qué hace Claude con un archivo que subes?', 'Lo lee como contexto y, si hay que calcular, ejecuta un programa en un entorno aislado; además puede crear archivos nuevos.'],
    ['¿Qué cuatro hojas tiene un Excel revisable?', 'Datos, Supuestos, Resumen con fórmulas y Comprobaciones.'],
    ['¿Cómo compruebas que un Excel tiene fórmulas y no valores pegados?', 'Cambiando un dato de la hoja Datos y viendo si el Resumen se mueve.'],
    ['¿Qué haces antes de calcular un indicador?', 'Perfilar la exportación, escribir la definición, calcular con programa contando personas distintas y pasar las tres pruebas.'],
    ['¿Qué tres pruebas respaldan una cifra?', 'Recálculo, cuadre con la fuente y muestra revisada a mano.'],
    ['¿Qué datos de personas subes?', 'Solo las columnas necesarias, seudonimizadas, y nunca mezcladas con archivos de origen desconocido.'],
    ['¿Cuándo pasa un análisis de archivos a ser trabajo de un agente?', 'Cuando hay muchos archivos o la tarea se repite cada mes y hace falta comprobar el resultado, con permisos mínimos y revisión humana.'],
    ['¿Cómo se ordenan los archivos que produce un agente?', 'Entradas (solo se leen), borradores (los escribe el agente) y entregables (los mueve una persona tras revisar).']
  ],
  fuentes: [
    ['Claude Help Center · What kinds of documents can I upload to Claude?', 'https://support.claude.com/en/articles/8241126-what-kinds-of-documents-can-i-upload-to-claude-ai'],
    ['Claude Help Center · Create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
    ['Anthropic (YouTube) · Tips for building AI agents', 'https://www.youtube.com/watch?v=LP5OCa20Zpg'],
    ['Anthropic (YouTube) · Building more effective AI agents', 'https://www.youtube.com/watch?v=uhJJgc-0iTQ']
  ]
};
