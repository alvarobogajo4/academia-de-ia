// Tema 7.5 (módulo 14, id 14-05) · Construye tu web con Claude Code — FORMATO v11, piloto del método «aprender haciendo»
// (plan docs/plan-estudios-v11.md; prototipo aprobado propuestas-diseno/v12/taller-web.html; formato en docs/guia-redaccion.md § v11).
// Cinco movimientos: Míralo hecho (vídeo + seis palabras) → Por dentro (consola del bucle del agente) → Hazlo tú (taller y escalera
// del encargo) → Compruébalo (test) → Llévalo a tu empresa (página de bienvenida, «¿Y con un agente?» y caso oficial).
// Datos ficticios: «[tu nombre]» y una persona inventada en los ejemplos. Ningún nombre real de empresa ni sistema interno.
// Fuentes verificadas el 2026-12-13 (documentación oficial de Claude Code):
// - Modos de permisos (https://code.claude.com/docs/en/permission-modes): Mayús+Tab recorre default (Manual), acceptEdits y plan
//   (y bypassPermissions y auto donde estén disponibles). En el modo plan, Claude lee, ejecuta comandos para explorar y escribe un plan;
//   sus ediciones con las herramientas de archivo quedan bloqueadas hasta que apruebas, PERO un comando de terminal durante el plan
//   sí puede cambiar archivos. En Manual, pregunta antes de editar, ejecutar comandos o salir a la red. Desde la v2.1.283, las sesiones
//   interactivas de terminal y VS Code arrancan en modo auto. → El tema NO dice «el modo plan solo lee» (error del prototipo, corregido).
// - Modo interactivo (https://code.claude.com/docs/en/interactive-mode): Esc para la respuesta o la herramienta en curso y conserva
//   lo hecho; doble Esc con el campo vacío abre el menú para volver atrás (rewind).
// - Memoria (https://code.claude.com/docs/en/memory): /init genera un CLAUDE.md inicial analizando el proyecto; si ya existe, sugiere
//   mejoras. Claude lee CLAUDE.md al empezar cada sesión.
// - Comandos (https://code.claude.com/docs/en/commands): /compact resume la conversación para liberar contexto; /clear empieza una
//   conversación con el contexto vacío (la memoria del proyecto se mantiene); /context muestra el uso del contexto como una cuadrícula.
// - Permisos (https://code.claude.com/docs/en/permissions y /settings): reglas allow, ask y deny en .claude/settings.json (proyecto).
// - Caso «Ask the Company» (https://academy.claude.com/use-cases/ask-the-company), oficial de Anthropic: agente de preguntas internas
//   con Cowork, conectores, un proyecto, una skill, un artefacto y una tarea programada; la página dice que el mismo enfoque sirve para
//   la incorporación de personas nuevas. No hay tutorial oficial de RR. HH. (la antigua página de tutoriales redirige a academy.claude.com/tutorials).
// - Vídeos (oEmbed verificado el 2026-12-13): P-8mWMur0GI «How to build and publish a website with Claude Code», Gyunay Aliev | AI Automations;
//   pKO8BFKWET4 «How I Build Websites That Don't Look AI (Full Workflow)», Adrien | AI Designer. No oficiales, en inglés.
// - MDN HTTP Observatory (https://developer.mozilla.org/en-US/observatory), de Mozilla, oficial.
// PENDIENTE: minutos exactos de «qué mirar» en el vídeo (hay que verlo entero) y un vídeo equivalente en castellano.
window.LECCIONES_V5['14-05'] = {
  id: '14-05', modulo: '14', orden: 5, formato: 11, etiqueta: '7.5', revisado: '2026-12-13T12:00:00Z',
  titulo: 'Construye tu web con Claude Code',
  subtitulo: 'De una carpeta vacía a una página tuya que se ve bien en el móvil, entendiendo qué hace Claude en cada paso y cómo lo pediría un experto',
  minutos: 70,
  dominios: ['D2', 'D3'],
  portada: {
    podras: [
      'Explicar el bucle que sigue un agente: leer, planificar, actuar, comprobar y corregir.',
      'Escribir un encargo con objetivo, contenido, límites y criterios que se puedan comprobar.',
      'Revisar un plan antes de aprobarlo y corregir a Claude con datos, no con «no me gusta».',
      'Dejar el proyecto listo para seguir otro día: versión guardada y reglas en CLAUDE.md.',
    ],
    porque: 'Casi todo lo que harás con Claude Code en una empresa sigue este mismo bucle. Quien sabe pedir, revisar el plan y comprobar el resultado entrega trabajo que se puede defender ante un cliente; quien solo dice «hazme una web» entrega algo genérico que nadie puede evaluar.',
    requisitos: ['Claude Code instalado (tema 5.1)', 'VS Code abierto', 'Unos 70 minutos'],
    proyecto: 'Es tu primera pieza visible. En «Llévalo a tu empresa» la conviertes en la página de bienvenida para personas que se incorporan (caso 13.3).',
  },
  lecciones: [
    { id: 'mirar', mov: 'mirar', titulo: 'Míralo hecho', minutos: 12, pantallas: [
      { tipo: 'video', youtube: 'P-8mWMur0GI', titulo: 'Mira a alguien hacerlo de principio a fin', canal: 'Gyunay Aliev | AI Automations', minutos: 20, idioma: 'en', oficial: false,
        porque: 'Antes de ninguna explicación, mira el recorrido completo: de una carpeta vacía a una web publicada. No hace falta entenderlo todo. Fíjate en cuatro cosas: qué contexto le da antes de pedir nada, en qué momentos para a mirar el resultado en el navegador, qué palabras usa cuando algo no le gusta y qué paso añadirías tú (guardar versiones, comprobar el móvil, revisar permisos).' },
      { tipo: 'idea', titulo: 'Seis palabras que vas a oír',
        texto: ['En el vídeo y en el resto del tema salen estas seis palabras. Léelas ahora: el resto se entiende mucho mejor.'],
        visual: { tipo: 'tarjetas', items: [
          ['Contexto (context)', 'La memoria de trabajo de Claude en esta conversación. Lo que no está ahí, no lo sabe.'],
          ['Ficha (token)', 'El trozo de texto con el que se mide esa memoria y lo que cuesta usarla.'],
          ['Herramienta (tool)', 'Una acción que Claude puede hacer: leer un archivo, escribirlo o ejecutar un comando.'],
          ['Agente (agent)', 'Un modelo que repite «decidir, actuar, comprobar» hasta acabar la tarea.'],
          ['Modo plan (plan mode)', 'Claude explora y propone un plan; sus ediciones de archivos esperan a que lo apruebes.'],
          ['CLAUDE.md', 'Un archivo con las reglas del proyecto que Claude lee al empezar cada sesión.'],
        ] } },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: 'Ayer trabajaste con Claude Code en tu web. Hoy abres una sesión nueva. ¿Qué sabe Claude de lo que hablasteis ayer?',
        o: [
          ['Todo: recuerda la conversación de ayer.', false, 'No. Cada sesión empieza con la memoria de trabajo (contexto) vacía.'],
          ['Nada de nada, ni siquiera las reglas del proyecto.', false, 'Casi: la conversación no, pero sí lee CLAUDE.md al empezar.'],
          ['Solo lo que esté escrito en CLAUDE.md, que lee al empezar cada sesión.', true, 'Exacto. Por eso las reglas que no quieres repetir van en CLAUDE.md, no en la conversación.'],
        ] } },
    ] },
    { id: 'dentro', mov: 'dentro', titulo: 'Por dentro', minutos: 12, pantallas: [
      { tipo: 'consola', titulo: 'Qué hizo Claude Code mientras el vídeo avanzaba', barra: 'Terminal de VS Code, carpeta mi-web', carpeta: 'mi-web/', limite: 200000,
        intro: 'Claude Code no «escribe una web» de golpe. Repite un bucle (loop): mira, decide, actúa con una herramienta y comprueba. Avanza paso a paso y observa a la vez las cuatro cosas que cambian.',
        inicio: 'Seis pasos. En el quinto, Claude encuentra un fallo y vuelve atrás: ese regreso es lo que lo convierte en un agente.',
        nodos: ['Tu petición', 'Lee la carpeta', 'Planifica', 'Escribe archivos', 'Comprueba', 'Corrige o termina'],
        pasos: [
          { nodo: 0, fichas: 1200, lineas: [['tu', 'Crea la web de una sola página de [tu nombre], analista de datos de RR. HH. … Antes de escribir código, propón un plan.']],
            que: 'Tu encargo entra en la memoria de trabajo (contexto). Todo lo que escribes ocupa fichas (tokens) y se queda ahí durante toda la sesión.',
            experto: 'Un encargo completo al principio ahorra correcciones. Cada corrección también ocupa memoria y mezcla ideas viejas con nuevas.' },
          { nodo: 1, fichas: 2600, lineas: [['herr', 'Lee la carpeta mi-web/'], ['gris', '  0 archivos']],
            que: 'Usa una herramienta (tool) para ver qué hay. No «ve» tu ordenador: solo lo que le devuelven sus herramientas.',
            experto: 'Lo único que lee siempre al empezar es CLAUDE.md. Por eso ahí van las reglas que no quieres repetir en cada sesión.' },
          { nodo: 2, fichas: 4100, lineas: [['herr', 'Plan'], ['gris', '  1. index.html con 4 secciones\n  2. estilos: 2 tipografías, 3 colores\n  3. comprobar consola y 390 px'], ['gris', '  ¿Sigo con este plan?'], ['tu', 'Sí, pero la sección de proyectos va antes que las herramientas.']],
            que: 'Decide qué hacer y en qué orden. Como el encargo lo pide, se para y espera tu visto bueno. Tú corriges el orden antes de que exista una sola línea.',
            experto: 'Mayús + Tab cambia el modo de permisos. En el modo plan, Claude explora y propone; sus ediciones de archivos esperan a tu aprobación. Ojo: un comando de terminal durante el plan sí podría cambiar algo, así que lee lo que ejecuta.' },
          { nodo: 3, fichas: 9800, archivos: [['index.html', 'nuevo']], lineas: [['herr', 'Escribe index.html'], ['gris', '  (en modo manual) ¿Permites crear este archivo? → Sí'], ['ok', '  + 214 líneas']],
            que: 'Usa la herramienta de escritura. Según el modo de permisos, te pregunta antes o lo hace directamente: tú eliges el modo.',
            experto: 'Las reglas de permisos se pueden fijar en .claude/settings.json: qué se permite, qué se pregunta y qué se prohíbe. En un proyecto de cliente se fijan antes de empezar (tema 5.4).' },
          { nodo: 4, fichas: 12500, lineas: [['herr', 'Comprueba la página'], ['ok', '  consola sin errores'], ['aviso', '  a 390 px, la lista de herramientas se sale por la derecha']],
            que: 'Mira el resultado contra los criterios del encargo y encuentra un fallo. Sin este paso, habría dicho «listo» con el fallo dentro.',
            experto: 'Este paso solo existe si el encargo tiene criterios que se pueden comprobar. «390 px» lo hace posible; «que quede bien», no.' },
          { nodo: 5, fichas: 14000, vuelta: true, archivos: [['index.html', 'cambiado']], lineas: [['herr', 'Corrige index.html'], ['ok', '  3 líneas cambiadas'], ['herr', 'Comprueba de nuevo'], ['ok', '  consola sin errores, nada se sale a 390 px'], ['herr', 'Informe'], ['gris', '  Comprobado: consola y ancho de 390 px.\n  Sin comprobar: lectores de pantalla.']],
            que: 'Vuelve atrás con lo aprendido, corrige y comprueba otra vez. Ese regreso es lo que hace que sea un agente (bloque 12). Al final dice qué comprobó y qué no.',
            experto: 'Lee siempre la línea «sin comprobar»: ahí está tu trabajo. Con /context ves cuánta memoria llevas usada; si la conversación se alarga, /compact la resume y /clear empieza de cero.' },
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'escenario', p: 'En el paso 5, Claude encontró que la lista se salía a 390 px. ¿Qué hizo diferente a un simple chat?',
        datos: [['Lo que pediste', 'Una web que no se desborde a 390 px'], ['Lo que encontró', 'Un fallo en el móvil'], ['Lo que hizo', 'Corrigió y comprobó otra vez']],
        o: [
          ['Escribió mejor código a la primera.', false, 'No: el primer intento tenía un fallo. Lo distinto es lo que pasó después.'],
          ['Comprobó su resultado contra un criterio, vio el fallo y volvió atrás a corregirlo: repitió el bucle.', true, 'Eso es un agente: decide, actúa, comprueba y corrige hasta cumplir el criterio.'],
          ['Te pidió a ti que encontraras el fallo.', false, 'No: lo encontró él, porque el encargo le dio un criterio que podía comprobar.'],
        ],
        experto: 'Un agente sin criterios comprobables no tiene con qué comparar: el bucle se queda en «escribir y decir listo».' } },
      { tipo: 'idea', titulo: 'El modo plan, bien explicado',
        texto: [
          'Muchos vídeos dicen que en el modo plan «Claude solo lee». No es exacto. Según la documentación oficial, Claude explora, puede ejecutar comandos para investigar y escribe un plan; sus ediciones de archivos quedan bloqueadas hasta que lo apruebas.',
          'Pero un comando de terminal que ejecute mientras planifica sí podría cambiar algo. Por eso un profesional no aprueba a ciegas: lee el plan y lo que ejecuta. Además, en versiones recientes la sesión puede arrancar en modo automático; comprueba en qué modo estás antes de empezar.',
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: '¿Qué afirmación sobre el modo plan es correcta?',
        o: [
          ['Claude propone un plan y sus ediciones de archivos esperan a que lo apruebes, pero un comando de terminal podría cambiar algo.', true, 'Exacto: así lo describe la documentación oficial. Por eso se lee el plan y lo que ejecuta.'],
          ['Claude solo lee: es imposible que cambie nada.', false, 'Es lo que dicen muchos vídeos, pero no es exacto: un comando de terminal sí podría cambiar archivos.'],
          ['Claude escribe el código más rápido, sin pararse a preguntar.', false, 'Al revés: el modo plan sirve para frenar y revisar antes de tocar archivos.'],
        ] } },
    ] },
    { id: 'hazlo', mov: 'hazlo', titulo: 'Hazlo tú', minutos: 30, pantallas: [
      { tipo: 'taller', titulo: 'Tu web, paso a paso',
        intro: 'Marca cada paso al terminarlo; queda guardado en tu progreso. Cada paso tiene dos capas: «Qué está pasando», para entenderlo, y «Nivel experto», para hacerlo como un profesional.',
        pasos: [
          { hacer: 'Crea una carpeta vacía llamada <code>mi-web</code>', detalle: 'Una carpeta por proyecto.',
            que: 'Claude solo ve la carpeta en la que lo abres. Si está vacía, no se distrae con archivos ajenos ni gasta memoria leyéndolos.',
            experto: 'Escribe <code>git init</code> antes de empezar. Así cada cambio de Claude queda registrado y puedes deshacerlo. Sin esto, un error no tiene marcha atrás.' },
          { hacer: 'Ábrela en VS Code y abre la terminal', detalle: 'Menú Terminal, Nueva terminal. Abajo debe aparecer la ruta de <code>mi-web</code>.',
            que: 'La terminal es donde escribes órdenes al ordenador. Abierta dentro de VS Code, ya está «situada» en tu carpeta.',
            experto: 'Trabaja con el editor y la terminal a la vez: ves cada archivo que Claude cambia y lo revisas antes de aceptar el siguiente paso.' },
          { hacer: 'Escribe <code>claude</code> y pulsa Intro', detalle: 'Si dice que no reconoce el comando, vuelve al tema 5.1.',
            que: 'Arrancas una sesión: una conversación con memoria propia que empieza vacía. Lo que hablaste ayer en otra sesión no está aquí.',
            experto: 'Comprueba en qué modo de permisos estás y cámbialo con Mayús + Tab. Para un cambio grande, el modo plan: Claude propone y sus ediciones esperan a tu aprobación.' },
          { hacer: 'Pega el encargo de nivel experto', detalle: 'Está en la pantalla siguiente. Te propondrá un plan: no digas «sí» sin leerlo.',
            que: 'El encargo entra en la memoria de trabajo y se queda ahí toda la sesión. Lo que digas al principio guía todo lo demás.',
            experto: 'Si va por mal camino, pulsa Esc: para lo que esté haciendo y conserva lo hecho. Con el campo vacío, Esc dos veces abre el menú para volver a un punto anterior.' },
          { hacer: 'Abre <code>index.html</code> en el navegador y en vista móvil', detalle: 'Clic derecho, Inspeccionar, icono del móvil. Nada debe salirse por los lados.',
            que: 'Compruebas tú lo que Claude dice que ha comprobado. Su informe es una pista, no una prueba.',
            experto: 'Si algo falla, descríbelo con datos: «a 390 px, la lista de herramientas se sale por la derecha». Un dato concreto se corrige a la primera.' },
          { hacer: 'Escribe <code>/init</code> y guarda la versión', detalle: '/init genera CLAUDE.md con las reglas del proyecto. Después pídele: «haz un commit con lo hecho».',
            que: 'CLAUDE.md es la memoria que sobrevive entre sesiones. Mañana Claude lo leerá y sabrá qué colores, tono y reglas tiene tu web.',
            experto: 'En un proyecto de cliente, CLAUDE.md es el contrato: qué no se toca, qué se comprueba siempre y qué hay que preguntar antes. Se revisa como cualquier otro archivo.' },
        ],
        problemas: [
          ['Te escribe el código sin proponer un plan', 'Pulsa Esc y escribe: «Para. Primero el plan, como pide el encargo».'],
          ['Se ve bien en el ordenador, pero no en el móvil', '«Revisa la vista de 390 px: [lo que ves]. Corrígelo sin cambiar el diseño de escritorio».'],
          ['Te pide permiso para ejecutar algo que no entiendes', 'Responde que no y pregúntale qué hace ese comando. Los permisos se ven en el tema 5.4.'],
          ['Las respuestas empeoran tras mucho rato de conversación', 'La memoria está llena de intentos viejos. Usa /compact para resumirla, o /clear y empieza con un encargo limpio.'],
        ],
        rubrica: [
          ['Contenido', 'Textos genéricos que podría haber escrito cualquiera.', 'Dice qué haces y cómo contactarte.', 'Cada proyecto tiene un resultado con cifra y se entiende en 30 segundos.'],
          ['Se ve bien en cualquier pantalla', 'En el móvil algo se sale o hay que hacer zoom.', 'Se ve bien a 390 px y en el ordenador.', 'Además, buen contraste y se puede usar solo con el teclado.'],
          ['Cómo trabajaste con Claude', 'Aceptaste lo primero que salió.', 'Revisaste el plan antes de aprobarlo.', 'Plan revisado, correcciones con datos y comprobación tuya al final.'],
          ['Listo para seguir otro día', 'Solo existe el archivo.', 'Hay versiones guardadas con git.', 'Versiones guardadas y CLAUDE.md con las reglas del proyecto.'],
        ] },
      { tipo: 'prompt', titulo: 'El encargo, del nivel principiante al experto', donde: 'agente',
        situacion: 'Quieres una web personal de una página para que un responsable de equipo entienda qué haces. El mismo encargo, escrito en tres niveles.',
        resultados: {
          b: ['Lo que obtendrías: una web genérica', 'Claude inventa tu contenido, elige el diseño y da por buena la primera versión. Nadie puede decir si está bien, porque no dijiste qué era «bien».'],
          p: ['Lo que obtendrías: una web correcta y tuya', 'Con tu contenido, un plan que apruebas y una comprobación al final. Es el mínimo profesional: 6 piezas.'],
          e: ['Lo que obtendrías: una web que puedes defender', 'Además, Claude sabe qué no debe hacer, a qué se tiene que parecer y con qué preguntas la vas a revisar. Las 3 piezas nuevas son las que separan a un experto.'],
        },
        piezas: [
          ['Hazme una web personal que quede bonita.', 'para quién es, qué contenido lleva, con qué tecnología y cómo se comprueba. Claude rellenará cada hueco con lo más genérico.', '', 'b'],
          ['Crea la web de una sola página de [tu nombre], analista de datos de RR. HH. Es para que un responsable de equipo entienda en 30 segundos qué hago y cómo contactarme.', 'El público decide el tono y el orden.', 'Sale un «portafolio» que podría ser de cualquiera.'],
          ['Secciones: presentación (2 líneas), tres proyectos con su resultado medible, herramientas que uso y contacto por correo (enlace mailto, sin formulario).', 'Si no le das el contenido, se lo inventa. Se descarta el formulario porque necesita un servidor y trata datos personales.', 'Claude inventa proyectos y cifras.'],
          ['Un único archivo index.html con HTML, CSS y JavaScript, sin librerías ni dependencias externas.', 'Se abre con doble clic y no se rompe con el tiempo. Con muchas páginas o un blog, un framework como Astro (tema 7.2).', 'Puede montar un proyecto con dependencias que no sabrás mantener.'],
          ['Sobria y profesional: una tipografía para títulos y otra para texto, una paleta de 3 colores con buen contraste y diseño adaptable desde 390 px de ancho.', '«Que quede bonita» no se puede comprobar; «390 px» y «contraste» sí.', 'No hay forma de decir si el diseño cumple.'],
          ['Antes de escribir código, propón un plan corto (secciones y estilo) y espera mi visto bueno.', 'Corregir un plan cuesta una línea; corregir una web hecha cuesta tiempo y memoria. Es el ciclo plan, cambio y prueba del tema 5.3.', 'Construye directamente y corriges sobre lo hecho.'],
          ['Al terminar, comprueba que no hay errores en la consola y que nada se desborda a 390 px. Dime qué has comprobado y qué no.', 'Le obliga a revisar su trabajo y a decirte lo que queda sin comprobar.', 'Dirá «listo» aunque el móvil se vea mal.'],
          ['No instales nada, no crees más archivos que index.html y no cargues imágenes ni fuentes de otras webs. Si necesitas algo de esto, pregúntame antes.', 'Lo que no prohíbes, puede pasar. Un experto marca el perímetro antes de empezar, no después del problema.', 'Puede añadir piezas externas que no has revisado.', 'e'],
          ['Toma como referencia de estilo [una web que te guste]: fíjate en el espaciado y la jerarquía de los títulos. No copies sus textos ni sus imágenes.', 'Una referencia concreta dice más que diez adjetivos. Pedir «no copies» evita problemas de derechos.', 'El estilo queda a su gusto, no al tuyo.', 'e'],
          ['Daré la web por buena si: se entiende qué hago en 30 segundos, cada proyecto tiene una cifra, el contacto funciona con un clic y todo el texto se lee sin hacer zoom en el móvil.', 'Son las preguntas con las que revisarás el resultado. Escritas antes, Claude puede trabajar para cumplirlas.', 'Revisas con criterios que Claude no conocía.', 'e'],
        ],
        descartado: [['Pedir la web por partes, sección a sección', 'Cada petición suelta pierde la visión de conjunto; mejor un encargo completo y un plan que revisas.'], ['Un constructor visual o WordPress', 'Para una página personal sobra; se elige cuando hay muchas páginas o alguien sin perfil técnico debe editarla (tema 7.2).']],
        verifica: ['Abre la web a 390 px: nada se sale por los lados.', 'La consola del navegador no muestra errores.', 'El informe final de Claude dice qué comprobó y qué no.'] },
    ] },
    { id: 'empresa', mov: 'empresa', titulo: 'Llévalo a tu empresa', minutos: 12, pantallas: [
      { tipo: 'idea', titulo: 'El mismo patrón, en un proceso de RR. HH.',
        texto: [
          'Con el mismo encargo, cambiando objetivo y contenido, puedes hacer la página de bienvenida para las personas que se incorporan: primer día, a quién preguntar, documentos y primeras tareas. Es el inicio del caso 13.3, «Incorporar a una persona nueva».',
          'Cambian cuatro cosas del encargo: el público (quien llega la semana que viene), el contenido (ficticio hasta que RR. HH. lo valide), un límite nuevo (ningún nombre ni dato real en la página) y un criterio nuevo (encontrar a quién preguntar en 10 segundos).',
        ] },
      { tipo: 'oficina', titulo: '¿Y con un agente? Cuando haya 30 incorporaciones al mes',
        encargo: 'Encargo: preparar la página de bienvenida de cada incorporación de la semana',
        jefe: { nombre: 'el agente principal', hace: 'reparte, revisa y entrega' },
        equipo: [
          ['Lector', 'lee las altas de la semana (datos ficticios) y saca lo necesario'],
          ['Redactor', 'escribe cada página con la plantilla aprobada'],
          ['Revisor', 'comprueba que no hay datos personales de más ni enlaces rotos'],
        ],
        carpeta: ['altas/', 'paginas/', 'informe.md'],
        pasos: [
          ['encargo', 'Das un solo encargo al agente principal', 'Objetivo, plantilla aprobada, límites (ningún dato real de más) y cuándo está hecho.'],
          ['reparte', 'El principal reparte el trabajo', 'Cada subagente empieza con su mesa vacía y solo con lo que le toca.'],
          ['trabajan', 'Cada uno trabaja en su mesa', 'El lector extrae, el redactor escribe y el revisor comprueba. El ruido de cada mesa no llega al principal.'],
          ['informes', 'Vuelven solo los resúmenes', 'Cada subagente devuelve unas líneas: qué hizo y qué duda tiene.'],
          ['entrega', 'El principal entrega y tú revisas', 'Las páginas quedan en su carpeta con un informe. Una persona de RR. HH. las aprueba antes de enviarlas.'],
        ] },
      { tipo: 'caso', titulo: 'Así lo plantea Anthropic: un agente de preguntas internas', clase: 'empresa',
        fuente: { nombre: 'Claude Academy · Build an «Ask the Company» agent', url: 'https://academy.claude.com/use-cases/ask-the-company', oficial: true },
        contexto: 'Es un caso de uso oficial: un agente que responde preguntas internas con las fuentes de la empresa (directorio de equipos, glosario, documento de «dónde está cada cosa»). Está pensado para equipos técnicos, pero la propia página dice que el mismo enfoque sirve para la incorporación de personas nuevas.',
        mira: [
          'Qué piezas de Claude usa: Cowork, conectores, un proyecto, una skill, un artefacto y una tarea programada.',
          'Cómo pide que cite la fuente de cada respuesta y que nombre a un responsable cuando no está seguro.',
          'La tarea semanal que recoge las preguntas sin respuesta: así el sistema mejora con el uso.',
        ],
        aprende: [
          'Tu página de bienvenida es la versión sencilla; este caso es hacia donde crece.',
          'Citar la fuente y nombrar a un responsable es lo que hace que la gente se fíe.',
          'Antes de usar datos reales de tu empresa, pregunta qué está permitido (bloque 8).',
        ],
        pruebalo: 'Escribe tres preguntas que haría una persona en su primera semana y comprueba si tu página las responde en 10 segundos.' },
    ] },
  ],
  test: [
    { tipo: 'elegir', p: '¿Qué hace el modo plan de Claude Code?', o: [
      ['Solo lee: es imposible que cambie nada.', false, 'No es exacto: un comando de terminal durante el plan sí podría cambiar archivos.'],
      ['Explora y propone un plan; sus ediciones de archivos esperan tu aprobación, aunque un comando de terminal podría cambiar algo.', true, 'Así lo describe la documentación oficial.'],
      ['Escribe el código sin preguntar para ir más rápido.', false, 'Es justo lo contrario: sirve para revisar antes de tocar archivos.'],
    ] },
    { tipo: 'escenario', p: 'Claude Code empieza a escribir código sin enseñarte el plan que pediste. ¿Qué haces?',
      datos: [['Lo que pediste', 'Un plan antes del código'], ['Lo que pasa', 'Escribe index.html directamente'], ['Cuánto lleva', 'Unos segundos']],
      o: [
        ['Pulsar Esc, que lo para y conserva lo hecho, y pedirle el plan primero.', true, 'Esc interrumpe sin perder la conversación. Luego le recuerdas lo que pide el encargo.'],
        ['Esperar a que acabe y corregir después.', false, 'Corregir una web hecha cuesta más tiempo y memoria que corregir un plan.'],
        ['Cerrar VS Code y empezar otra vez.', false, 'Pierdes la sesión entera. Esc basta.'],
      ],
      experto: 'Parar pronto es barato; cuanto más avanza por el camino equivocado, más cuesta volver.' },
    { tipo: 'ordenar', p: 'Ordena los pasos del bucle que sigue Claude Code al construir tu web.', pasos: [
      ['Recibe tu petición', 'Todo empieza en el contexto: tu encargo.'],
      ['Lee la carpeta', 'Usa una herramienta para ver qué hay.'],
      ['Planifica', 'Decide qué hacer y, si se lo pides, espera tu visto bueno.'],
      ['Escribe los archivos', 'Actúa con la herramienta de escritura.'],
      ['Comprueba el resultado', 'Lo compara con los criterios del encargo.'],
      ['Corrige o termina', 'Si algo falla, vuelve atrás; si no, informa.'],
    ] },
    { tipo: 'detectar', p: '¿Qué línea de este encargo hace imposible comprobar el resultado?', lineas: [
      'Crea una web de una página para presentar mi trabajo a responsables de equipo.',
      'Secciones: presentación, tres proyectos con su resultado y contacto por correo.',
      'Un único archivo index.html sin dependencias externas.',
      'Que quede moderna y bonita.',
      'Al terminar, dime qué has comprobado y qué no.',
    ], fallo: 3, porque: '«Moderna y bonita» depende del gusto: ni tú ni Claude podéis decir si se cumple.', arreglo: 'Una tipografía para títulos y otra para texto, 3 colores con buen contraste y diseño adaptable desde 390 px.' },
    { tipo: 'clasificar', p: 'Clasifica cada criterio: ¿se puede comprobar o no?', cajas: ['Se puede comprobar', 'No se puede comprobar'], items: [
      ['Nada se desborda a 390 px de ancho', 0, 'Es sí o no: se mira en la vista móvil.'],
      ['Que transmita confianza', 1, 'Depende de quién la mire.'],
      ['La consola del navegador no muestra errores', 0, 'Se ve en la consola: hay errores o no.'],
      ['Que quede moderna', 1, 'Es una opinión, no un criterio.'],
      ['El contacto funciona con un clic', 0, 'Se pulsa y se comprueba.'],
    ] },
    { tipo: 'elegir', p: '¿Para qué sirve el comando /init?', o: [
      ['Para instalar Claude Code.', false, 'No: se instala antes (tema 5.1).'],
      ['Para borrar la conversación y empezar de cero.', false, 'Eso es /clear.'],
      ['Para generar un CLAUDE.md analizando el proyecto; si ya existe, propone mejoras.', true, 'Así lo describe la documentación oficial.'],
    ] },
    { tipo: 'elegir', p: 'La barra de memoria marca 14.000 de 200.000 fichas al terminar tu web. ¿Qué significa?', o: [
      ['Que la web es demasiado grande.', false, 'Al contrario: ha usado una parte pequeña.'],
      ['Que esta tarea usa una parte pequeña del contexto; en proyectos grandes se llena, por eso conviene una carpeta por proyecto y resumir con /compact.', true, 'La memoria tiene un límite: lo que entra en ella se gestiona.'],
      ['Que te quedan 186.000 euros de crédito.', false, 'Las fichas miden memoria y coste, pero no son euros.'],
    ] },
    { tipo: 'auditar', p: 'Este encargo tiene dos problemas serios. Encuéntralos.', lineas: [
      'Crea una web de una página para el equipo de selección.',
      'Incluye un formulario que guarde los correos de los candidatos.',
      'Diseño adaptable desde 390 px.',
      'Usa las librerías y servicios externos que quieras.',
      'Al terminar, dime qué has comprobado.',
    ], fallos: [
      [1, 'Recoge datos personales sin decir dónde se guardan, quién los ve ni cuánto tiempo.', 'Quitar el formulario (contacto por correo) o decidir antes con RR. HH. y protección de datos dónde y cómo se guardan.'],
      [3, 'Sin límites, puede añadir piezas externas que nadie ha revisado.', 'No instales nada ni cargues recursos de otras webs; si lo necesitas, pregúntame antes.'],
    ] },
    { tipo: 'escenario', p: 'Llevas una hora de conversación y las respuestas de Claude empeoran: mezcla ideas viejas con nuevas.',
      datos: [['Tiempo de sesión', 'Más de una hora'], ['Síntoma', 'Mezcla intentos viejos'], ['Memoria', 'Muy ocupada']],
      o: [
        ['Repetir la petición con más énfasis.', false, 'Añade más texto a una memoria ya llena: empeora.'],
        ['Cambiar de modelo.', false, 'El problema no es el modelo, es lo que hay en la memoria.'],
        ['Resumir con /compact, o empezar con /clear y un encargo limpio; CLAUDE.md se mantiene.', true, 'Así se gestiona el contexto en un proyecto largo.'],
      ],
      experto: 'Un experto abre una sesión nueva por tarea y deja en CLAUDE.md lo que debe sobrevivir.' },
    { tipo: 'elegir', p: 'Claude te pide permiso para ejecutar un comando que no entiendes. ¿Qué haces?', o: [
      ['Aceptar: si lo propone, será seguro.', false, 'Aprobar sin entender es como firmar sin leer.'],
      ['Cambiar a un modo que no pregunte nunca.', false, 'Quitas la barrera justo cuando no entiendes lo que pasa.'],
      ['Responder que no y preguntarle qué hace ese comando antes de decidir.', true, 'Entender antes de aprobar es la regla básica de los permisos (tema 5.4).'],
    ] },
  ],
  profundizar: [
    { titulo: 'Modos de permisos de Claude Code', url: 'https://code.claude.com/docs/en/permission-modes', oficial: true, minutos: 10, busca: 'Qué hace cada modo y en cuál arranca tu versión.' },
    { titulo: 'Memoria y CLAUDE.md', url: 'https://code.claude.com/docs/en/memory', oficial: true, minutos: 10, busca: 'Qué genera /init y qué archivos lee Claude al empezar.' },
    { titulo: 'MDN HTTP Observatory: analiza la seguridad de una web real', url: 'https://developer.mozilla.org/en-US/observatory', oficial: true, minutos: 10, busca: 'Pasa la web de una empresa conocida y compara su nota con la tuya cuando la publiques (tema 7.8).' },
    { titulo: 'Las skills de Anthropic, por dentro', url: 'https://github.com/anthropics/skills', oficial: true, minutos: 15, busca: 'Abre la skill de diseño de interfaces y mira cómo describe cuándo se usa (bloque 6).' },
    { titulo: 'How I Build Websites That Don’t Look AI (Full Workflow)', youtube: 'pKO8BFKWET4', canal: 'Adrien | AI Designer', idioma: 'en', oficial: false, minutos: 25, busca: 'Qué decide el diseñador y qué deja a la IA para evitar el aspecto genérico.' },
  ],
  glosario: [
    ['Contexto (context)', 'La memoria de trabajo de Claude en una conversación.'],
    ['Ficha (token)', 'El trozo de texto con el que se mide esa memoria y su coste.'],
    ['Herramienta (tool)', 'Una acción que Claude puede hacer: leer, escribir o ejecutar.'],
    ['Agente (agent)', 'Un modelo que repite decidir, actuar y comprobar hasta acabar.'],
    ['Modo plan (plan mode)', 'Claude propone un plan; sus ediciones de archivos esperan tu aprobación.'],
    ['Modo de permisos', 'La regla de cuándo Claude pregunta antes de actuar; se cambia con Mayús + Tab.'],
    ['CLAUDE.md', 'Archivo con las reglas del proyecto que Claude lee al empezar cada sesión.'],
    ['/compact', 'Comando que resume la conversación para liberar memoria.'],
  ],
  repaso: [
    ['¿Qué convierte a Claude Code en un agente?', 'Que repite el bucle: actúa, comprueba contra un criterio y corrige hasta cumplirlo.'],
    ['¿Por qué «390 px» y no «que se vea bien en el móvil»?', 'Porque se puede comprobar: es sí o no.'],
    ['¿Qué hace Esc mientras Claude trabaja?', 'Lo para y conserva lo hecho, para que lo redirijas.'],
    ['¿Qué tres piezas añade un encargo experto?', 'Límites, una referencia concreta y criterios de aceptación.'],
  ],
  fuentes: [
    'Claude Code · Modos de permisos: https://code.claude.com/docs/en/permission-modes (consultado el 2026-12-13)',
    'Claude Code · Modo interactivo: https://code.claude.com/docs/en/interactive-mode (2026-12-13)',
    'Claude Code · Memoria: https://code.claude.com/docs/en/memory (2026-12-13)',
    'Claude Code · Comandos: https://code.claude.com/docs/en/commands (2026-12-13)',
    'Claude Code · Permisos y ajustes: https://code.claude.com/docs/en/permissions y https://code.claude.com/docs/en/settings (2026-12-13)',
    'Claude Academy · Ask the Company: https://academy.claude.com/use-cases/ask-the-company (2026-12-13)',
    'Vídeo no oficial: «How to build and publish a website with Claude Code», Gyunay Aliev | AI Automations (oEmbed verificado el 2026-12-13)',
  ],
};
