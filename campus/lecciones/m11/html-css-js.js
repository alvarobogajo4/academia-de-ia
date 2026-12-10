// Tema 11.2 · HTML, CSS y JavaScript: qué hay dentro de un artefacto o de una página — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-10).
// Módulo 11 · Tecnología para consultores. Va un paso más allá de 11.1 (piezas de una web) y de 13.1 (la web desde cero): ahora se abre la página.
// Las tres capas (estructura, aspecto, comportamiento), leer el código y las herramientas de desarrollo, pedir a Claude un cambio señalando la capa,
// y revisar una mini web antes de entregarla (accesibilidad básica, datos incrustados, dependencias externas).
// Fuentes verificadas el 2026-12-10 (documentación oficial MDN Web Docs):
// - MDN · Basic HTML syntax: elemento = etiqueta de apertura + contenido + etiqueta de cierre; atributo = información extra en la etiqueta de
//   apertura, con valor entre comillas; el atributo class da un nombre para apuntar al elemento con CSS o JavaScript.
// - MDN · Basic CSS selectors: un selector es el patrón que dice a qué elementos se aplica una regla; de tipo (p), de clase (.nombre) y de id (#nombre);
//   un id debe usarse una sola vez por página.
// - MDN · Introduction to the DOM: el DOM es la representación en memoria de la página como árbol de objetos; JavaScript lo lee y modifica
//   (document.querySelector, textContent, addEventListener); el DOM no es parte del lenguaje JavaScript.
// - MDN · What are browser developer tools: se abren con F12 o Ctrl+Mayús+I (Windows/Linux) o con clic derecho > Inspeccionar; Inspector/Elements muestra
//   el HTML en ejecución y el CSS aplicado, editable en vivo sin guardar cambios; Console ejecuta JavaScript sobre la página y muestra errores;
//   Network lista las peticiones con su código de estado.
// - MDN · HTML accessibility: las imágenes necesitan texto alternativo en alt; las decorativas, alt vacío; cada campo de formulario se asocia a su
//   label con for e id.
// - MDN · Color contrast (WCAG 2.x AA): 4,5:1 para texto normal y 3:1 para texto grande (18 pt, o 14 pt en negrita); 3:1 para componentes de interfaz.
// Lo que NO se afirma: cómo muestra cada versión de Claude el código de un artefacto (se remite a 03.5), ni cifras de rendimiento de ningún servicio.
window.LECCIONES_V5['11-07'] = {
  id: '11-07', modulo: '11', orden: 2, formato: 7,
  titulo: 'HTML, CSS y JavaScript: qué hay dentro de un artefacto o de una página',
  subtitulo: 'Las tres capas de una página, cómo abrir el código y localizar qué falla, cómo pedir a Claude un cambio en la capa correcta y qué revisar antes de entregarla',
  minutos: 40, minPractica: 35, dominios: ['D1'],
  aprender: [
    ['Distinguir las tres capas', 'HTML es la estructura, CSS el aspecto y JavaScript el comportamiento, con una comparación de la vida real.'],
    ['Abrir y leer una página', 'Ver el código y las herramientas de desarrollo (F12) para localizar un texto, un color o un botón.'],
    ['Pedir y revisar con criterio', 'Pedir a Claude un cambio señalando la capa, y revisar accesibilidad, datos incrustados y dependencias antes de entregar.'],
  ],

  apertura: {
    encargo: [
      'Has pedido a Claude un <strong>artefacto</strong> (una página interactiva dentro del chat) con un resumen de la plantilla por departamento. Se ve bien, pero tu responsable pide tres cambios: que el título diga «Plantilla a cierre de trimestre», que el azul sea el de la marca y que el botón «Exportar» deje de hacer nada raro al pulsarlo. Y una compañera de formación quiere llevarse la página y publicarla en la intranet.',
      'Tú no programas. Si pides «cámbialo» a ciegas, Claude reescribe media página y rompe lo que funcionaba. Te toca <strong>saber qué hay dentro</strong>, localizar dónde está cada cosa y pedir el cambio justo; después, revisar la página antes de entregarla.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Quieres cambiar el color del botón «Exportar». ¿Cómo lo pides?',
        o: [
          ['«Arregla el diseño de la página»', false, 'Es vago: Claude puede rehacer más de lo necesario. Sesión 2.'],
          ['«En el CSS, cambia solo el color de fondo de la clase del botón Exportar al azul de marca #1B4F9C; no toques el HTML ni el JavaScript»', true, 'Señala la capa, el elemento y el límite. Sesiones 1 y 2.'],
          ['«Pon el botón azul y revisa todo lo demás de paso»', false, 'Mezcla un cambio concreto con una revisión abierta y no se puede comprobar. Sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 12,
      titulo: 'Las tres capas de una página',
      pregunta: '¿De qué está hecha una página por dentro?',
      problema: 'Tu responsable pide tres cambios distintos (un texto, un color, un botón). Antes de pedir nada hay que saber que cada uno vive en un sitio diferente.',
      idea: [
        'Piensa en una <strong>casa</strong>. Primero están los <strong>muros y las habitaciones</strong> (qué hay y cómo está organizado). Después, la <strong>pintura y los muebles</strong> (cómo se ve). Y por último, la <strong>instalación eléctrica</strong>: el interruptor que enciende la luz (qué ocurre cuando haces algo). Una página web tiene esas tres capas: <strong>HTML</strong> (<em>HyperText Markup Language</em>) es la estructura, <strong>CSS</strong> (<em>Cascading Style Sheets</em>) es el aspecto y <strong>JavaScript</strong> es el comportamiento. Un artefacto de Claude es una página de este tipo, normalmente con las tres capas juntas en un solo archivo.',
        'Cada capa tiene su vocabulario. En HTML, un <strong>elemento</strong> es una pieza de la página (un párrafo, un botón, una tabla) y se marca con <strong>etiquetas</strong> (<strong>tags</strong>) de apertura y de cierre, como <code>&lt;p&gt;</code> y <code>&lt;/p&gt;</code>. Un <strong>atributo</strong> es información extra dentro de la etiqueta (<code>class="boton"</code>). En CSS, un <strong>selector</strong> dice a qué elementos se aplica una regla: por tipo (<code>p</code>), por clase (<code>.boton</code>) o por identificador (<code>#titulo</code>). En JavaScript, una <strong>función</strong> es un bloque de instrucciones con nombre y un <strong>evento</strong> es algo que ocurre (un clic) y que dispara una función.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las tres capas, con la comparación de la casa', items: [
        ['HTML · estructura', 'Los muros y habitaciones. Dice qué hay: un título, una tabla, un botón. Si falta algo o está en el sitio equivocado, se arregla aquí.'],
        ['CSS · aspecto', 'La pintura y los muebles. Dice cómo se ve: colores, tamaños, márgenes, tipografía. Si el azul no es el de marca, se arregla aquí.'],
        ['JavaScript · comportamiento', 'La instalación eléctrica. Dice qué pasa al actuar: calcular totales, filtrar, exportar. Si el botón hace algo raro, se arregla aquí.'],
      ] },
      porDentro: [
        'Cuando el navegador recibe el HTML, lo convierte en el <strong>DOM</strong> (<em>Document Object Model</em>): un <strong>árbol</strong> en memoria con un nodo por cada elemento. Según MDN, JavaScript no cambia el archivo, cambia ese árbol: busca un elemento (<code>document.querySelector</code>), le cambia el texto o el estilo y reacciona a eventos (<code>addEventListener</code>). Por eso lo que ves en pantalla puede diferir del archivo original: es el DOM, ya modificado.',
        'Una consecuencia práctica: la <strong>consola del navegador</strong> (<em>console</em>) es un lugar donde puedes ejecutar JavaScript sobre la página abierta y donde el navegador anota los errores. Un error rojo en la consola suele ser la pista de que el comportamiento falla, aunque la página «se vea bien».',
      ],
      dilo: {
        termino: 'Separación de estructura, aspecto y comportamiento', en: 'separation of concerns (HTML / CSS / JS)',
        define: 'Cada capa se ocupa de una cosa: el HTML de qué hay, el CSS de cómo se ve y el JavaScript de qué hace. Así un cambio se hace en una sola capa sin romper las otras.',
        equipo: 'Antes de pedir un cambio decidimos si es de contenido, de aspecto o de comportamiento: cada uno vive en un sitio.',
        tecnico: 'Contenido semántico en HTML, presentación en hojas de estilo con selectores y clases, lógica en scripts que manipulan el DOM y responden a eventos.',
        direccion: 'Pedir cambios por capas reduce errores y el coste de revisión: se cambia solo lo necesario y se comprueba rápido.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿En qué capa vive cada cambio?',
          cajas: ['HTML (estructura)', 'CSS (aspecto)', 'JavaScript (comportamiento)'],
          items: [
            ['Cambiar el título «Plantilla» por «Plantilla a cierre de trimestre»', 0, 'Es contenido de un elemento de la estructura.'],
            ['Poner el fondo de la cabecera en el azul de la marca', 1, 'Un color es aspecto: una regla CSS.'],
            ['Que el botón Exportar descargue los datos filtrados', 2, 'Es lo que ocurre al hacer clic: comportamiento.'],
            ['Añadir una columna nueva a la tabla', 0, 'Una columna es una pieza más de la estructura (y sus datos, a veces, vienen del JavaScript).'],
            ['Aumentar el tamaño de letra de la tabla', 1, 'Tamaño de letra: CSS.'],
          ] },
        { tipo: 'elegir', p: 'MDN dice que JavaScript trabaja sobre el DOM. ¿Qué es el DOM?',
          o: [
            ['El árbol en memoria que el navegador construye a partir del HTML y que JavaScript puede leer y modificar', true, 'Es la representación de la página que usan los scripts.'],
            ['Un lenguaje de programación para dar estilo a las páginas', false, 'Eso describe CSS, y CSS no es un lenguaje de programación.'],
            ['El servidor donde se guarda la página', false, 'El DOM vive en el navegador, no en el servidor.'],
          ] },
      ],
      llevate: 'HTML es qué hay, CSS cómo se ve y JavaScript qué hace. El navegador convierte el HTML en el DOM y JavaScript trabaja sobre él. Cada cambio vive en una capa.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 13,
      recuerda: { h: 'piezas',
        p: 'Vas a pedir a Claude un cambio en la página. Según 02.1, ¿qué piezas lleva un buen prompt?',
        r: 'Rol, contexto, tarea, formato, límites y verificación: aquí, el cambio exacto, la capa, lo que no debe tocar y cómo comprobarlo.' },
      titulo: 'Abrir la página, localizar y pedir el cambio justo',
      pregunta: '¿Cómo encuentras dónde está un texto, un color o un botón, y cómo se lo pides a Claude?',
      problema: 'Los tres cambios del encargo tienen que ir a su capa. Hay que abrir la página, localizar cada pieza y escribir tres peticiones precisas.',
      idea: [
        'Para <strong>ver el código</strong> de cualquier página abierta, pulsa <strong>F12</strong> (o Ctrl+Mayús+I) en Windows, o haz clic derecho sobre un elemento y elige <strong>Inspeccionar</strong>. Se abren las <strong>herramientas de desarrollo</strong> (<em>DevTools</em>). Las tres pestañas que necesitas: <strong>Elementos</strong> (<em>Elements</em>, o Inspector en Firefox) muestra el HTML y el CSS aplicado a lo que señalas; <strong>Consola</strong> (<em>Console</em>) muestra errores; <strong>Red</strong> (<em>Network</em>) lista las peticiones y sus códigos (13.1). Los cambios que haces ahí son <strong>de prueba</strong>: no se guardan.',
        'Para <strong>localizar</strong>: haz clic en el icono de la flecha de las herramientas y pulsa sobre el botón o el texto en la página; la pestaña Elementos salta a su línea. Allí ves su etiqueta, su <strong>clase</strong> y, a la derecha, las reglas CSS que le afectan. Con eso ya puedes pedir: «el botón con la clase <code>btn-exportar</code>». En un artefacto de Claude, si tu versión te deja ver el código, o si le pides el archivo completo (03.5), buscas con Ctrl+F el texto que quieres cambiar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué buscar y dónde pedirlo', ancho: 760, cab: ['Quieres cambiar…', 'Dónde mirar', 'Qué decirle a Claude'], filas: [
        ['Un texto', 'Elementos: el texto está dentro de una etiqueta (título, párrafo, botón).', '«En el HTML, cambia el texto del título principal a…»'],
        ['Un color o un tamaño', 'Elementos: panel de estilos; la regla con la clase del elemento.', '«En el CSS, en la regla de la clase …, cambia el color a #1B4F9C»'],
        ['Qué hace un botón', 'Consola (errores) y el script: la función que escucha el clic.', '«En el JavaScript, la función del clic de Exportar…»'],
        ['Algo que no carga', 'Red: la línea con 404 u otro código.', '«El recurso … da 404: ¿ruta mal escrita o dependencia externa?»'],
      ] },
      porDentro: [
        'Un <strong>selector</strong> CSS es la «dirección» de una regla: <code>p</code> afecta a todos los párrafos, <code>.boton</code> a todos los elementos con esa clase y <code>#titulo</code> al único con ese identificador (MDN avisa de que un <code>id</code> debe usarse una sola vez por página). Por eso, para pedir un cambio de color, conviene decir <strong>la clase</strong> del elemento: si dices «los botones», puede cambiar todos.',
        'Pedir un cambio es repetir la receta de 02.1 con una pieza más: <strong>la capa</strong>. Cambio exacto, capa, lo que <strong>no</strong> debe tocar y cómo comprobarlo. Y Claude puede equivocarse: tú compruebas en la página y mirando la consola, no fiándote de su explicación.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Los tres cambios del encargo, cada uno en su capa',
        situacion: 'Artefacto con un resumen de plantilla por departamento (datos ficticios), con las tres capas en un solo archivo. Clases inventadas.',
        decisiones: [
          ['El título. ¿Qué capa y cómo se pide?', 'HTML: es contenido. «Cambia solo el texto del título principal (el elemento h1) a "Plantilla a cierre de trimestre". No toques estilos ni scripts.»'],
          ['El azul de marca. ¿Capa y alcance?', 'CSS: es aspecto. Se localiza la clase del botón con Inspeccionar, se pide el color en hexadecimal y se limita: «solo la clase btn-exportar».'],
          ['El botón «Exportar». ¿Por dónde se empieza?', 'Por la Consola: se pulsa con ella abierta y se copia el error. Se pide a Claude el diagnóstico con el error y la función, no «arréglalo».'],
          ['¿Cómo se comprueba?', 'Se recarga, se mira el título y el color a ojo, se pulsa el botón con la consola abierta y no debe salir ningún error rojo.'],
        ],
        resultado: { nombre: 'Petición de cambio por capa', texto: 'Eres un desarrollador front-end que me ayuda a modificar una página de un solo archivo. No sé programar: explícame lo que cambies en lenguaje llano.\n\nContexto: es un resumen de plantilla por departamento (datos ficticios), con HTML, CSS y JavaScript en el mismo archivo.\n\nCambios (solo estos tres):\n1. HTML: cambia el texto del título principal a "Plantilla a cierre de trimestre".\n2. CSS: en la regla de la clase btn-exportar, cambia el color de fondo a #1B4F9C. No cambies otras clases.\n3. JavaScript: al pulsar Exportar sale este error en la consola: [pega el mensaje exacto]. Dime la causa y propón el arreglo mínimo, sin reescribir la función.\n\nFormato: devuélveme solo los fragmentos que cambian, indicando en qué capa están, no el archivo entero.\nLímites: no cambies nada más, no añadas librerías y no pongas datos reales.\nVerificación: dime qué debo ver en la página y en la consola después de cada cambio.' },
        clave: 'Un cambio, una capa, un límite y una comprobación. Localizas con Inspeccionar, pides con la clase del elemento y compruebas con la consola abierta.' },
      dilo: {
        termino: 'Inspeccionar elemento', en: 'inspect element / developer tools',
        define: 'Herramienta del navegador que muestra el código vivo de la página y los estilos que afectan a un elemento, y permite probar cambios temporales y ver errores.',
        equipo: 'Si no sabemos dónde está algo, lo inspeccionamos: nos dice la etiqueta, la clase y el estilo, y así pedimos el cambio exacto.',
        tecnico: 'DevTools: Elements para el DOM y el CSS calculado, Console para errores y evaluación de JavaScript, Network para peticiones y códigos de estado.',
        direccion: 'Localizar antes de pedir acorta las revisiones: se encarga solo lo necesario y se verifica con la propia página.',
      },
      comprueba: [
        { tipo: 'mejorar', p: 'Mejora esta petición a Claude sobre una página.',
          original: 'El botón se ve mal y no va bien, arréglalo.',
          modelo: 'Eres un desarrollador front-end que me ayuda a modificar una página de un solo archivo. No sé programar.\nContexto: botón con la clase btn-exportar de un resumen de datos ficticios.\nCambios: (1) CSS: color de fondo #1B4F9C y letra blanca solo en esa clase; (2) JavaScript: al pulsarlo sale este error en consola: [mensaje exacto]; dime la causa y el arreglo mínimo.\nFormato: solo los fragmentos que cambian, indicando la capa.\nLímites: no toques otras clases ni añadas librerías.\nVerificación: qué debo ver en la página y en la consola.',
          mira: [
            'Separa el aspecto del comportamiento y señala la capa de cada uno.',
            'Nombra el elemento (su clase) y pega el error exacto.',
            'Fija el límite de lo que no se toca.',
            'Pide cómo comprobarlo.',
          ] },
        { tipo: 'elegir', p: 'Quieres saber por qué un logotipo no aparece. ¿Dónde miras primero?',
          o: [
            ['En la pestaña Red de F12: busca la petición de la imagen y mira su código (un 404 indica ruta o archivo mal)', true, 'Una imagen es otro recurso que se pide aparte.'],
            ['En la regla de color del CSS', false, 'El color no hace que una imagen desaparezca.'],
            ['Reinstalas el navegador', false, 'Es desproporcionado y no ataca la causa.'],
          ] },
      ],
      llevate: 'F12 o Inspeccionar para localizar; Elementos para el texto y el estilo, Consola para errores, Red para recursos. Pide a Claude el cambio por capa, con la clase, el límite y la comprobación.',
    },
    {
      id: 's3', corto: 'Revisar', minutos: 15,
      recuerda: { h: 'verificar',
        p: 'Claude te devuelve una página y te dice que «ya está lista para entregar». Según 01.5, ¿qué haces?',
        r: 'Lo trato como una hipótesis: lo compruebo yo en la página, con la consola abierta y con una lista de revisión, antes de entregar nada.' },
      titulo: 'Revisar una mini web antes de entregarla a un cliente',
      pregunta: '¿Qué compruebas en una página para que sea accesible, no filtre datos y no dependa de nada frágil?',
      problema: 'Tu compañera quiere llevarse el artefacto a la intranet, y un cliente de formación podría recibir otra página parecida. Antes de entregar hay que revisarla: no basta con que «se vea bien».',
      idea: [
        'Una revisión tiene cuatro bloques. <strong>Accesibilidad</strong> (<em>accessibility</em>): que la use cualquier persona, también con lector de pantalla o poca visión. Lo básico, según MDN: cada imagen con texto alternativo (<code>alt</code>; vacío si es decorativa), cada campo de formulario asociado a su etiqueta (<code>label</code> con <code>for</code>) y un <strong>contraste</strong> suficiente entre letra y fondo (4,5:1 para texto normal y 3:1 para texto grande, según WCAG AA). <strong>Datos incrustados</strong>: todo lo que está en el HTML o en el JavaScript lo ve cualquiera que abra el archivo. <strong>Dependencias</strong>: recursos de otros sitios (un script o una fuente cargados de una dirección externa, una <strong>CDN</strong> o red de distribución de contenido). <strong>Rendimiento</strong>: que no pida cosas de más ni cargue datos enormes.',
        'El punto que más se olvida: <strong>el código de una página no es secreto</strong>. Si un artefacto lleva dentro una tabla con una fila por empleado, una clave de acceso o una dirección interna, quien reciba el archivo puede verlo con F12 aunque «no se muestre» en pantalla. Ocultar con CSS no protege nada. Y si la página carga un script de una dirección externa, depende de ese sitio: si cambia o cae, tu página se rompe; y si se sustituye por uno malicioso, ejecuta código ajeno con tus datos delante.',
      ],
      visual: { tipo: 'tabla', titulo: 'Lista de revisión de una mini web', ancho: 780, cab: ['Bloque', 'Qué mirar', 'Cómo se comprueba'], filas: [
        ['Accesibilidad', 'alt en imágenes, label en campos, contraste, se puede usar con el teclado.', 'Inspeccionar el HTML y probar con la tecla Tab.'],
        ['Datos incrustados', 'Filas por persona, claves, direcciones internas dentro del HTML o del JavaScript.', 'Ctrl+F en el código: buscar nombres, «key», «token», «http».'],
        ['Dependencias', 'Scripts, estilos y fuentes cargados de direcciones externas.', 'Pestaña Red: dominios distintos al tuyo; buscar «src=» y «href=».'],
        ['Rendimiento', 'Tamaño de los datos incrustados y número de peticiones.', 'Pestaña Red: cuántas peticiones y qué pesan.'],
      ] },
      porDentro: [
        'Sobre el <strong>contraste</strong>: la regla del 4,5:1 aplica al texto normal; el texto grande (18 pt o 14 pt en negrita) admite 3:1, y los componentes de interfaz (iconos, bordes de campos) también 3:1. No se calcula a ojo: se usa un comprobador de contraste, o se le pide a Claude el cálculo y se confirma con la herramienta. Sobre <strong>etiquetas de formulario</strong>: sin la asociación <code>for</code>/<code>id</code>, un lector de pantalla puede anunciar solo «campo de texto», y con ella el clic en la etiqueta también activa el campo.',
        'Sobre las <strong>dependencias externas</strong>: no son malas por sí mismas (muchas páginas cargan librerías de una CDN), pero hay que saber cuáles son, de dónde vienen y si la empresa permite cargar código de ese sitio. Para una intranet o un cliente con requisitos de seguridad, la regla práctica es: lista las direcciones externas, pregunta a TI cuáles se aceptan y, si no, pide a Claude una versión sin ellas o con el recurso incluido en la entrega. La confirmación final, de TI.',
      ],
      recorrido: {
        titulo: 'De «se ve bien» a una página lista para entregar',
        situacion: 'Artefacto ficticio de un resumen salarial por departamento para un cliente de consultoría de RR. HH. Datos inventados. Claude ayuda a revisar; decide una persona.',
        pasos: [
          ['Persona', 'El encargo', 'Una compañera quiere enviar al cliente el archivo HTML del resumen de plantilla y salarios por departamento, para que lo abra en su equipo.', 'Antes de enviar, se abre el código: lo que ves en pantalla no es todo lo que viaja.'],
          ['Tú', 'Inspección del archivo (F12 y Ctrl+F)', 'Buscas «salario», «http» y «key» en el código.\nHallazgos: (1) una lista de 240 filas con id de empleado y salario, aunque la pantalla muestra solo la media por departamento; (2) un script cargado de una dirección externa; (3) tres imágenes sin alt; (4) un campo «Departamento» sin etiqueta asociada; (5) texto gris claro sobre fondo blanco en las notas.', 'La media se ve, pero los 240 salarios individuales viajan en el archivo: se pueden leer con F12.'],
          ['Tú', 'El prompt para Claude (revisión)', 'Rol: eres un revisor de calidad web con foco en accesibilidad y seguridad de datos.\n\nContexto: página de un solo archivo con HTML, CSS y JavaScript (datos ficticios en este ejemplo). Va a un cliente externo.\n\nTarea: revisa el código que pego abajo y devuélveme una tabla con: bloque (accesibilidad, datos incrustados, dependencias, rendimiento), hallazgo, riesgo (alto, medio, bajo), línea o fragmento afectado y arreglo mínimo.\nFormato: tabla y, después, una lista de lo que debo confirmar con TI.\nLímites: no reescribas la página; no inventes problemas que no veas en el código; marca como [A COMPROBAR] lo que no puedas saber.\nVerificación: al final, di qué cinco comprobaciones debo hacer yo en el navegador.\n\n[pega aquí el código]', 'Pide hallazgos con riesgo y fragmento afectado, y obliga a separar lo visto de lo supuesto.'],
          ['Claude', 'La salida (resumida)', '1. Datos incrustados · ALTO: array con 240 registros con id y salario individual en el script; la página solo muestra medias. Arreglo: incrustar solo las medias por departamento (con grupos mínimos).\n2. Dependencias · MEDIO: script cargado de un dominio externo. Arreglo: confirmar con TI o incluir el recurso en la entrega.\n3. Accesibilidad · MEDIO: tres imágenes sin alt; campo sin label; contraste del texto gris [A COMPROBAR con un comprobador].\n4. Rendimiento · BAJO: sin hallazgos relevantes.\nPor confirmar: si el cliente puede ver salarios por persona; si el dominio externo está permitido.', 'Ojo de experto: Claude señala el riesgo, pero no sabe si ese cliente tiene derecho a ver datos individuales ni qué dominios permite su empresa. Eso es una decisión humana.'],
          ['Persona', 'La decisión y el registro', 'Decisión: no se entrega esa versión. Se regenera con solo las medias por departamento (sin grupos de menos de 5 personas), se añaden alt y label, se corrige el contraste con un comprobador y se pide a TI confirmar el dominio externo.\nRegistro: qué se encontró, qué se cambió y quién aprobó la entrega.', 'La entrega lleva una nota de revisión: es lo que distingue una página revisada de una que «se ve bien».'],
        ],
        clave: 'Se abre el código, se buscan datos, dependencias y accesibilidad, se usa a Claude para ordenar los hallazgos y se decide con TI y con el responsable del cliente. Que algo no se muestre no significa que no esté.',
      },
      dilo: {
        termino: 'Datos incrustados y dependencias externas', en: 'embedded data and third-party dependencies',
        define: 'Los datos incrustados son los que van dentro del propio archivo, visibles o no; las dependencias externas son recursos que la página carga de otros sitios y de los que depende para funcionar y para ser segura.',
        equipo: 'El archivo es lo que se ve y también todo lo que lleva dentro: antes de enviarlo abrimos el código y miramos qué datos y qué enlaces externos tiene.',
        tecnico: 'Revisión estática: datos serializados en el HTML o en el JavaScript, scripts y hojas de estilo cargados de terceros (CDN), contenido sin sanear y recursos sin versión fijada.',
        direccion: 'Una página entregada a un cliente es un producto: revisamos accesibilidad, datos y terceros para no filtrar información ni depender de lo que no controlamos.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Fragmentos de una página que vas a entregar a un cliente. ¿Qué línea es un riesgo de datos?',
          lineas: [
            'Un título «Resumen por departamento» y una tabla con las medias.',
            'Una constante en el script con 300 filas de id_empleado y salario_bruto, que la tabla agrupa.',
            'Una imagen del logotipo con alt="Logotipo de la consultora".',
            'Un campo de filtro con su etiqueta asociada.',
          ],
          fallo: 1, porque: 'Aunque la pantalla solo muestre las medias, las filas individuales viajan en el archivo y se leen con F12.', arreglo: 'Incrustar solo los agregados con un tamaño mínimo de grupo; los datos individuales no salen.' },
        { tipo: 'clasificar', p: '¿A qué bloque de la revisión pertenece cada hallazgo?',
          cajas: ['Accesibilidad', 'Datos incrustados', 'Dependencias'],
          items: [
            ['Una imagen del informe sin texto alternativo', 0, 'Falta el alt.'],
            ['Una clave de una API escrita en el JavaScript', 1, 'Quien abra el archivo la ve y la puede usar.'],
            ['Un script cargado de un dominio que no controlas', 2, 'La página depende de un tercero.'],
            ['Texto gris claro sobre fondo blanco que no llega al 4,5:1', 0, 'Es un problema de contraste.'],
          ] },
      ],
      llevate: 'Una página se revisa en cuatro bloques: accesibilidad, datos incrustados, dependencias y rendimiento. Todo lo que está en el archivo se puede leer con F12; las dependencias externas se listan y se confirman con TI.',
    },
  ],

  taller: {
    intro: 'Tres escenarios en sectores distintos, una auditoría de un prompt de revisión y una petición de cambio que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Finanzas. Un analista monta una página con la cartera de un cliente ficticio y quiere enviarla por correo.',
        datos: [
          ['Contenido', 'Posiciones por valor con importes; el cliente solo debe ver las suyas'],
          ['Cómo está hecha', 'Un archivo HTML con los datos de 12 clientes en una variable de JavaScript, y un selector de cliente'],
          ['Propuesta', 'Enviar el archivo a cada cliente, que elige el suyo en el selector'],
          ['Contexto', 'Los datos de todos viajan en el mismo archivo'],
        ],
        o: [
          ['Generar un archivo por cliente con solo sus datos, o servirlo detrás de un acceso por identidad con el filtrado en el servidor', true, 'El filtrado de un selector es solo aspecto: los datos de los demás siguen en el archivo y se leen con F12.'],
          ['Dejarlo: el selector oculta los datos de los demás', false, 'Ocultar en pantalla no es proteger.'],
          ['Cambiar los nombres de los clientes por números en el JavaScript', false, 'Seudonimizar el código no impide cruzar los importes con otras fuentes y sigue siendo dato de todos.'],
        ],
        experto: 'Lo que viaja en el archivo lo puede leer quien lo recibe. El filtrado por persona se hace antes de que el dato llegue a su navegador.' },
      { tipo: 'escenario', p: 'Escenario 2 · Educación. Una academia ficticia publica un test con una página; algunas familias usan lector de pantalla.',
        datos: [
          ['Problema', 'Los campos de respuesta no tienen etiqueta y los iconos de ayuda no tienen texto'],
          ['Contraste', 'Texto gris #AAAAAA sobre blanco'],
          ['Teclado', 'El botón Enviar solo funciona con el ratón'],
          ['Plazo', 'Se publica el viernes'],
        ],
        o: [
          ['Añadir label con for e id a cada campo, texto alternativo a los iconos, subir el contraste a 4,5:1 y usar un botón real que funcione con teclado, antes de publicar', true, 'Son las comprobaciones básicas de accesibilidad.'],
          ['Publicar el viernes y arreglarlo si alguien se queja', false, 'Excluye a usuarios desde el primer día y es más caro corregirlo después.'],
          ['Poner un aviso diciendo que la página no es compatible con lectores de pantalla', false, 'Reconoce el problema pero no lo resuelve.'],
        ],
        experto: 'La accesibilidad básica no es un extra: son tres o cuatro comprobaciones baratas que se hacen antes de entregar, no después de la queja.' },
      { tipo: 'escenario', p: 'Escenario 3 · RR. HH. y datos. Una página de un panel de formación carga un gráfico desde una dirección externa; el viernes deja de verse.',
        datos: [
          ['Síntoma', 'El gráfico no sale; el resto sí'],
          ['Consola', 'Un error de carga del script externo'],
          ['Red', 'La petición de ese script devuelve 404'],
          ['Contexto', 'La página va a un cliente el lunes'],
        ],
        o: [
          ['Confirmar en Red que el recurso externo ya no existe y pedir una versión que use un recurso incluido en la entrega, aprobada por TI', true, 'La causa está en una dependencia externa; se elimina o se fija.'],
          ['Cambiar el color del gráfico en el CSS', false, 'El fallo es de carga, no de aspecto.'],
          ['Enviar la página igualmente: el resto funciona', false, 'Entregarías un panel roto y dependiente de un tercero.'],
        ],
        experto: 'Las dependencias externas son un riesgo de continuidad: se listan, se aprueban y, para una entrega a cliente, se incluyen en la entrega o se fijan.' },
      { tipo: 'auditar', p: 'Auditoría · Prompt de un compañero para pedir a Claude un cambio en una página. Hay tres fallos.',
        lineas: [
          'Eres un experto en web. Mejora esta página, que la veo fea y no del todo bien.',
          'Contexto: es el informe de salarios de nuestra plantilla, con nombres y salarios reales de las 200 personas. Aquí tienes el archivo completo:',
          '[archivo pegado con los datos reales]',
          'Cambia lo que haga falta, añade las librerías que te parezcan y rehaz el JavaScript si lo ves mejor.',
          'Cuando acabes, dime que está listo.',
        ],
        fallos: [
          [1, 'Se pegan datos personales y salariales reales de empleados en el chat.', 'Usar datos ficticios o agregados con un archivo de muestra; trabajar con el Claude aprobado y las reglas de datos de la empresa.'],
          [3, 'Se da carta blanca: cambios sin límites, librerías nuevas y reescritura del script.', 'Un cambio por capa, con lo que no se toca y sin librerías nuevas sin aprobación.'],
          [4, 'No pide verificación: «dime que está listo» es fiarse de la afirmación.', 'Pedir qué debo ver en la página y en la consola, y comprobarlo.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora esta petición de cambio.',
        original: 'Haz que la tabla se vea más profesional.',
        modelo: 'Eres un desarrollador front-end que me ayuda a retocar una página de un solo archivo. No sé programar.\nContexto: tabla de plantilla por departamento (datos ficticios).\nCambio solo de CSS: cabecera de la tabla con fondo #1B4F9C y texto blanco, filas alternas en gris muy claro, texto de 16 px y contraste mínimo 4,5:1.\nLímites: no cambies el HTML ni el JavaScript ni añadas librerías.\nFormato: solo la regla CSS que cambia.\nVerificación: dime qué debo ver y cómo comprobar el contraste.',
        mira: [
          'Capa concreta (solo CSS) y elementos concretos.',
          'Valores medibles (color, tamaño, contraste), no «profesional».',
          'Lo que no se toca.',
          'Cómo se comprueba.',
        ] },
    ],
  },

  practica: [
    ['Abre una página y localiza tres cosas', 'Con F12 e Inspeccionar, localiza en una página de tu trabajo (un informe, una intranet) un texto, un color y un botón. Anota la etiqueta y la clase de cada uno. Sin gastar tokens.', 10],
    ['Pide un cambio por capa', 'Pide a Claude un cambio de texto, otro de color y otro de comportamiento sobre un artefacto con datos ficticios, usando la plantilla del tema. Comprueba cada uno con la consola abierta.', 15],
    ['Opcional: revisa una mini web', 'Con la lista de revisión, busca en un archivo HTML (con datos ficticios) datos incrustados, dependencias externas, imágenes sin alt y campos sin label. Después pide a Claude su revisión y compara.', 15],
  ],
  entregable: {
    titulo: 'Informe de revisión de una mini web antes de entregarla',
    enunciado: 'Elige un artefacto o una página sencilla con datos ficticios o agregados (puede ser uno que hayas creado con Claude) y prepara un informe de revisión de una página: qué capa tiene cada cosa, qué hallazgos tiene en accesibilidad, datos incrustados y dependencias, y qué decides.',
    entrega: [
      'Tres cosas localizadas (un texto, un color y un botón) con su capa, su etiqueta y su clase.',
      'Hallazgos de la lista de revisión (accesibilidad, datos incrustados, dependencias, rendimiento), cada uno con su gravedad y cómo lo comprobaste.',
      'Una petición de cambio a Claude, por capa y con límites, para arreglar el hallazgo más grave.',
      'La decisión final (entregar, entregar con cambios o no entregar), con quién debe confirmarla (TI, protección de datos, el cliente).',
    ],
    rubrica: [
      ['Capas', 'Mezcla el contenido, el aspecto y el comportamiento al pedir.', 'Localiza cada cosa en su capa y pide el cambio en esa capa.', 'Y pide con la clase del elemento, un límite y una comprobación en la página y en la consola.'],
      ['Revisión', 'Solo dice que «se ve bien».', 'Revisa accesibilidad, datos y dependencias con la lista.', 'Y distingue lo que se ve de lo que viaja en el archivo, y comprueba cada hallazgo en el navegador.'],
      ['Datos', 'No se plantea qué datos lleva el archivo.', 'Identifica datos incrustados y propone agregarlos o quitarlos.', 'Y fija un tamaño mínimo de grupo y quién valida qué cliente puede ver qué.'],
      ['Uso de Claude', 'Pide «arréglalo» sin límites ni comprobación.', 'Da el cambio exacto y el límite.', 'Y marca hipótesis, pide verificación y confirma lo crítico con TI.'],
    ],
    revisar: 'Actúa como un revisor de calidad web con foco en accesibilidad y seguridad de datos. Evalúa este informe con la rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<informe>\n[pega aquí tu informe: tres localizaciones, hallazgos, petición de cambio y decisión]\n</informe>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿entregarías la página tal como se describe? ¿Con qué condición?\nNo rehagas el informe: señala.',
  },

  errores: [
    ['Pedir «arréglalo» sin decir la capa, el elemento ni lo que no se toca.', 'Un cambio por petición, con la capa, la clase y el límite.'],
    ['Creer que lo que no se ve en pantalla no está: datos ocultos con CSS o filtrados por un selector.', 'Todo lo que está en el archivo se lee con F12: los datos que no deben salir no se incrustan.'],
    ['Fiarse de que «se ve bien» y no abrir la consola ni la pestaña Red.', 'Probar el botón con la consola abierta y mirar si hay errores o recursos con 404.'],
    ['Entregar una página con scripts externos sin saber de dónde vienen.', 'Listar las direcciones externas y confirmarlas con TI, o incluir el recurso en la entrega.'],
  ],
  clave: {
    frases: [
      { cuando: 'Pides un cambio a Claude en una página', frase: 'Dime en qué capa está y cambia solo eso: texto en el HTML, color en el CSS, comportamiento en el JavaScript.', evita: '«Arréglalo» o «mejóralo».' },
      { cuando: 'No sabes dónde está algo en la página', frase: 'Lo inspecciono con F12 para ver su etiqueta y su clase antes de pedir el cambio.', evita: 'Adivinar o pedir que se reescriba todo.' },
      { cuando: 'Vas a entregar una página a un cliente', frase: 'Abro el código y reviso datos incrustados, dependencias externas y accesibilidad.', evita: '«Se ve bien, la mando».' },
      { cuando: 'Algo no se ve en pantalla', frase: 'Que no se vea no significa que no esté: está en el archivo y se puede leer.', evita: 'Ocultar datos con estilos o con un selector.' },
    ],
    ejemplos: [
      ['Cambia el diseño del botón y arregla lo que falle.', 'En el CSS, cambia el color de fondo de .btn-exportar a #1B4F9C; no toques el HTML ni el JavaScript y dime qué debo ver.', 'señala la capa, el elemento, el valor, el límite y la comprobación.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un botón no hace nada al pulsarlo. ¿Qué pestaña de F12 miras primero?',
        o: [['Consola: suele mostrar el error del script', true, 'El comportamiento es JavaScript y sus fallos aparecen allí.'], ['Solo Elementos, para ver el color', false, 'El color es aspecto, no comportamiento.'], ['Ninguna: se reinstala el navegador', false, 'No ataca la causa.']] },
      { tipo: 'detectar', p: '¿Qué línea de esta lista de revisión es un riesgo?',
        lineas: ['Imágenes con texto alternativo.', 'Campos con su etiqueta asociada.', 'Una clave de acceso a un servicio escrita en el JavaScript.', 'Texto con contraste de 4,5:1.'],
        fallo: 2, porque: 'Quien reciba el archivo puede leer la clave con F12 y usarla.', arreglo: 'No incrustar claves en una página; usar un servidor que las guarde y confirmar con TI.' },
    ],
  },
  chuleta: {
    titulo: 'HTML, CSS y JavaScript: qué hay dentro de una página',
    puntos: [
      'HTML es qué hay, CSS cómo se ve y JavaScript qué hace. Cada cambio se pide en su capa, con la clase del elemento, un límite y una comprobación.',
      'F12 o Inspeccionar: Elementos para texto y estilo, Consola para errores y Red para recursos. Los cambios ahí son de prueba y no se guardan.',
      'Antes de entregar: accesibilidad (alt, label, contraste), datos incrustados, dependencias externas y rendimiento. Todo lo que está en el archivo se puede leer.',
    ],
    plantilla: 'Petición de cambio por capa a Claude',
  },
  entrevista: [
    ['Un cliente te pide que un cuadro de mando en HTML «cambie de color y no se rompa nada». ¿Cómo lo abordas?',
     'Primero identifico la capa: un color es CSS. Localizo con las herramientas de desarrollo la clase del elemento y pido el cambio solo en esa regla, con un límite explícito de no tocar HTML ni JavaScript. Después compruebo en la página y en la consola que no hay errores nuevos, y guardo la versión anterior para poder volver. Si el cambio lo hace un asistente de IA, lo verifico yo: no me fío de que «no ha tocado nada más».',
     'Método por capas, localización antes de pedir, y verificación de que no hay regresiones.'],
    ['¿Qué revisarías antes de entregar a un cliente una mini web generada con IA?',
     'Cuatro bloques. Datos incrustados: abro el código y busco filas individuales, claves y direcciones internas, porque lo que no se ve se puede leer. Dependencias: listo scripts y recursos de terceros y confirmo cuáles acepta el cliente o TI. Accesibilidad básica: alt en imágenes, label en formularios, contraste (4,5:1 para texto normal) y uso con teclado. Y rendimiento: peso de los datos y número de peticiones. Dejo la revisión por escrito y quién aprobó la entrega.',
     'Revisión estructurada, con foco en datos y terceros, no solo en lo estético.'],
    ['Un compañero dice que ocultó los salarios individuales de la página con CSS. ¿Es seguro?',
     'No. El CSS solo cambia cómo se ve: los datos siguen en el archivo y se leen con F12 o abriendo el código. Para que no salgan, hay que no incluirlos: generar la página solo con agregados, con un mínimo de tamaño de grupo, o servir los datos detrás de un acceso por identidad donde el servidor filtre. Lo valida TI y protección de datos.',
     'Que entiendes que el cliente ve todo lo que se le envía y que el control está en el servidor.'],
    ['¿Para qué sirve la consola del navegador a alguien que no programa?',
     'Para ver si algo falla: un error rojo al pulsar un botón o al cargar un recurso me da la pista y el mensaje exacto para pedir ayuda. Con ese mensaje, el diagnóstico con Claude o con quien programa es mucho más rápido que decir «no funciona».',
     'Utilidad práctica de las herramientas de desarrollo para un perfil no técnico.'],
  ],
  esencial: {
    resumen: [
      'Una página tiene tres capas: HTML (estructura: qué hay), CSS (aspecto: cómo se ve) y JavaScript (comportamiento: qué hace). Un artefacto de Claude suele llevar las tres en un archivo.',
      'El navegador convierte el HTML en el DOM, un árbol en memoria; JavaScript lo lee y modifica. Una clase o un identificador son los nombres con los que CSS y JavaScript apuntan a un elemento.',
      'Con F12 o Inspeccionar localizas elementos y estilos (Elementos), errores (Consola) y recursos (Red). Los cambios hechos ahí son de prueba y no se guardan.',
      'Para pedir un cambio a Claude: capa, elemento (con su clase), valor exacto, lo que no se toca y cómo comprobarlo.',
      'Antes de entregar: accesibilidad (alt, label, contraste 4,5:1 y 3:1), datos incrustados (se leen con F12), dependencias externas y rendimiento; confirma lo crítico con TI.',
    ],
    tabla: { titulo: 'Qué revisar antes de entregar una página', cab: ['Bloque', 'Qué buscas', 'Si aparece, qué haces'], filas: [
      ['Datos incrustados', 'Filas por persona, claves, direcciones internas', 'Quítalos: solo agregados; las claves no van en la página'],
      ['Dependencias', 'Scripts y fuentes de otros dominios', 'Listalos, confirma con TI o inclúyelos en la entrega'],
      ['Imágenes', 'Falta de alt', 'Texto alternativo; alt vacío si es decorativa'],
      ['Formularios', 'Campo sin label asociada', 'label con for e id'],
      ['Contraste', 'Texto claro sobre fondo claro', '4,5:1 (texto normal) o 3:1 (grande) con un comprobador'],
      ['Consola y Red', 'Errores y 404', 'Corrige el recurso o el script antes de entregar'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Petición de cambio por capa a Claude', uso: 'Para pedir un cambio concreto en una página o artefacto sin que Claude reescriba lo demás.',
        texto: 'Eres un desarrollador front-end que me ayuda a modificar una página de un solo archivo. No sé programar: explica lo que cambies en lenguaje llano.\n\nCONTEXTO:\n- Qué es la página: [resumen / formulario / panel] con datos ficticios o agregados\n- Elemento a cambiar: [texto, botón o tabla] con la clase [nombre de la clase, si la conozco]\n- Mensaje de la consola, si hay error: [mensaje exacto]\n\nCAMBIO (solo uno por capa):\n- HTML: [texto o estructura que cambia]\n- CSS: [regla, valor exacto; por ejemplo color #1B4F9C]\n- JavaScript: [comportamiento esperado y el actual]\n\nFORMATO: devuelve solo los fragmentos que cambian, indicando la capa; no el archivo entero.\nLÍMITES: no cambies nada más, no añadas librerías ni cargues recursos externos, no incluyas datos reales ni claves.\nVERIFICACIÓN: dime qué debo ver en la página y en la consola después del cambio, y qué podría haberse roto.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de revisión de una mini web', uso: 'Antes de entregar una página a un cliente o publicarla en la intranet.',
        texto: '[ ] Datos incrustados: sin filas por persona, claves ni direcciones internas (Ctrl+F en el código)\n[ ] Dependencias externas listadas y aprobadas por TI: [lista]\n[ ] Imágenes con alt (vacío si son decorativas)\n[ ] Campos de formulario con su etiqueta asociada\n[ ] Contraste 4,5:1 en texto normal, 3:1 en grande (comprobado con herramienta)\n[ ] Se puede usar con la tecla Tab\n[ ] Consola sin errores y Red sin 404\n[ ] Quién revisó, cuándo y quién aprobó la entrega: [registro]' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Revisión de una página con Claude', uso: 'Para ordenar los hallazgos de una revisión; la comprobación es tuya.',
        texto: 'Eres un revisor de calidad web con foco en accesibilidad y seguridad de datos.\n\nCONTEXTO: página de un solo archivo para [cliente interno o externo]; los datos que ves son ficticios.\nTAREA: revisa el código y devuelve una tabla con bloque (accesibilidad, datos incrustados, dependencias, rendimiento), hallazgo, riesgo (alto, medio, bajo), fragmento afectado y arreglo mínimo.\nFORMATO: tabla y después una lista de lo que debo confirmar con TI.\nLÍMITES: no reescribas la página; no inventes problemas; marca como [A COMPROBAR] lo que no puedas saber.\nVERIFICACIÓN: indica cinco comprobaciones que debo hacer en el navegador.\n\n[pega aquí el código]' },
    ],
  },
  repaso: [
    ['¿Qué hace cada capa de una página?', 'HTML: estructura (qué hay). CSS: aspecto (cómo se ve). JavaScript: comportamiento (qué hace al actuar).'],
    ['¿Qué es el DOM?', 'El árbol que el navegador construye en memoria a partir del HTML; JavaScript lo lee y lo modifica.'],
    ['¿Cómo localizas dónde está un texto, un color o un botón?', 'Con F12 o clic derecho > Inspeccionar: la pestaña Elementos muestra la etiqueta, la clase y los estilos del elemento que señalas.'],
    ['¿Por qué ocultar datos con CSS no protege nada?', 'Porque los datos siguen en el archivo y se leen con F12; el CSS solo cambia cómo se ve.'],
    ['¿Qué cuatro bloques revisas antes de entregar una página?', 'Accesibilidad (alt, label, contraste), datos incrustados, dependencias externas y rendimiento.'],
  ],
  masAlla: [
    ['Frameworks y compilación', 'Muchas webs profesionales no se escriben a mano en un solo archivo: usan herramientas que generan el HTML, CSS y JavaScript finales. Lo verás en el bloque de webs con Claude Code; lo que has aprendido sigue valiendo, porque al final el navegador recibe estas tres capas.'],
    ['Accesibilidad más allá de lo básico', 'Lo de este tema es el mínimo (alt, label, contraste, teclado). Las pautas completas se llaman WCAG; si un cliente pide cumplimiento formal, se hace una auditoría específica. Hoy no lo afirmamos más allá de lo visto en MDN.'],
    ['Seguridad de una página', 'Esta lección cubre lo que se ve al abrir el archivo. Qué pasa cuando hay un servidor, inicio de sesión y claves es el terreno de 11.1 y 13.1.'],
  ],
  glosario: [
    ['HTML', 'Lenguaje que describe la estructura de una página mediante elementos y etiquetas.'],
    ['CSS', 'Lenguaje que describe el aspecto de una página mediante reglas con selectores.'],
    ['JavaScript', 'Lenguaje que da comportamiento a la página: reacciona a eventos y modifica el DOM.'],
    ['Etiqueta y atributo', 'La etiqueta marca el inicio y el fin de un elemento; el atributo añade información dentro de la etiqueta de apertura.'],
    ['Clase y selector', 'La clase es un nombre que se da a elementos; el selector es el patrón que dice a qué elementos se aplica una regla CSS (tipo, .clase, #id).'],
    ['DOM', 'Árbol en memoria que representa la página; JavaScript lo lee y modifica.'],
    ['Consola', 'Pestaña de las herramientas de desarrollo que muestra errores y ejecuta JavaScript sobre la página.'],
    ['CDN', 'Red de servidores desde la que una página carga recursos de terceros, como librerías o fuentes.'],
  ],
  fuentes: [
    ['MDN · Basic HTML syntax', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax'],
    ['MDN · Basic CSS selectors', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors'],
    ['MDN · Introduction to the DOM', 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction'],
    ['MDN · What are browser developer tools?', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools'],
    ['MDN · HTML accessibility', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML'],
    ['MDN · Color contrast', 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast'],
  ],
};
