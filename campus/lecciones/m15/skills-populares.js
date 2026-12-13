// Tema 6.2 (módulo 15, id 15-02) · Qué skills usa la gente — FORMATO v11 (docs/guia-redaccion.md § v11). Bloque 6 (docs/plan-estudios-v11.md).
// Enseña a leer un ranking de skills con criterio: qué hace cada una de las más instaladas, quién la publica y qué NO dice una cifra de instalaciones.
// La revisión de seguridad antes de instalar es el tema 6.3; aquí no se instala nada de terceros.
// Fuentes consultadas el 2026-12-13:
// - skills.sh (https://skills.sh/), directorio de skills de Vercel (no oficial de Anthropic): «The Agent Skills Directory»; instala con
//   `npx skills add <owner/repo>`; pestaña All Time con 1.665.371 en total. Top del día: 1 find-skills (vercel-labs/skills, 4,8 M) · 2 agent-browser
//   (vercel-labs, 2,0 M) · 3 design-mobile-apps (2,0 M) · 4-6 y 9 cuatro skills de heygen-com/hyperframes · 7 reddit-automation (1,7 M) · 8 grill-me
//   (mattpocock/skills, 1,7 M) · 10 grill-with-docs (mattpocock/skills, 1,5 M) · 11-14 más skills de mattpocock/skills · 15 frontend-design
//   (anthropics/skills, 1,2 M). La página NO define qué cuenta como «instalación». Las cifras cambian a diario: se presentan como foto del día.
// - Fichas en skills.sh: find-skills («descubrir e instalar skills del ecosistema abierto»); grill-me («entrevista implacable que pone a prueba
//   planes y diseños con preguntas sistemáticas»); frontend-design (interfaces de calidad de producción que evitan la estética genérica de IA);
//   skill-creator (anthropics, 460,8 K: crear, probar y mejorar skills con evaluación); vercel-react-best-practices (985,8 K: rendimiento de React
//   y Next.js, 70 reglas); web-design-guidelines (977,7 K: audita código de interfaz contra las pautas de Vercel; no descarga reglas de la red).
// - Repositorio oficial https://github.com/anthropics/skills: «These skills are provided for demonstration and educational purposes only»;
//   skills de documentos docx, pdf, pptx y xlsx; en Claude Code: /plugin marketplace add anthropics/skills y
//   /plugin install document-skills@anthropic-agent-skills (o example-skills@anthropic-agent-skills).
// - Comandos de Claude Code (tema 6.1): /plugin; en la lista que aparece al escribir / se ven las skills disponibles.
// Sin vídeo: no se buscó uno porque el ranking cambia cada día; la página en vivo es la demostración. Datos ficticios en el caso de empresa.
window.LECCIONES_V5['15-02'] = {
  id: '15-02', modulo: '15', orden: 2, formato: 11, etiqueta: '6.2', revisado: '2026-12-13T12:00:00Z',
  titulo: 'Qué skills usa la gente: las más instaladas y qué hace cada una',
  subtitulo: 'Leer un ranking de skills con criterio: qué hace cada una, quién la publica y qué no te dice una cifra de instalaciones',
  minutos: 50,
  dominios: ['D2', 'D3'],
  portada: {
    podras: [
      'Explicar qué hacen las skills más instaladas y quién publica cada una.',
      'Leer un ranking sin confundir «muy instalada» con «buena para ti» ni con «segura».',
      'Distinguir las tres formas de conseguir una skill: el repositorio oficial, el instalador de skills.sh y copiar la carpeta.',
      'Rellenar una ficha de decisión antes de instalar nada y pedir a Claude recomendaciones con fuentes comprobadas.',
    ],
    porque: 'Cada semana aparecen cientos de skills nuevas. Quien instala lo que está de moda acaba con un Claude lento, confuso y con código ajeno ejecutándose en su ordenador. Quien sabe leer un ranking elige tres o cuatro que de verdad usa, y puede justificarlo ante su empresa.',
    requisitos: ['Tema 6.1 (el mapa de piezas)', 'Claude Code instalado', 'Navegador'],
    proyecto: 'Elegirás las skills que necesita tu Copiloto de People Analytics: las de documentos para Excel, Word y PowerPoint, y una para poner a prueba tus planes.',
  },
  lecciones: [
    { id: 'mirar', mov: 'mirar', titulo: 'Míralo hecho', minutos: 10, pantallas: [
      { tipo: 'caso', titulo: 'El ranking en vivo: skills.sh', clase: 'web',
        fuente: { nombre: 'skills.sh · The Agent Skills Directory (de Vercel)', url: 'https://skills.sh/', oficial: false },
        contexto: 'Es el directorio de skills más conocido. Lo publica Vercel, una empresa de alojamiento web; no es de Anthropic. Ordena las skills por número de instalaciones y cambia cada día. Ábrelo en otra pestaña y mira tres cosas.',
        mira: [
          'La pestaña «All Time»: el total de instalaciones y quién publica las diez primeras.',
          'En cuántos de los diez primeros puestos aparece Anthropic, la empresa que creó Claude.',
          'La ficha de cualquier skill: instalaciones, fecha en que apareció, estrellas en GitHub y el repositorio de origen.',
        ],
        aprende: [
          'El 13-12-2026, los diez primeros puestos venían de pocos editores y la skill de Anthropic mejor situada era la 15.ª.',
          'Una cifra de instalaciones mide popularidad, no calidad ni seguridad.',
          'Cada skill tiene un origen concreto: el repositorio que vas a revisar antes de instalar.',
        ],
        pruebalo: 'Apunta las tres primeras skills de hoy y quién las publica. Al final del tema sabrás leer qué te dicen y qué no.' },
      { tipo: 'idea', titulo: 'Seis skills muy instaladas, en una frase',
        texto: ['Estas son seis de las más instaladas cuyas fichas hemos comprobado. Fíjate en que hacen cosas muy distintas: el ranking mezcla herramientas de diseño, de programación y de trabajo.'],
        visual: { tipo: 'tabla', cab: ['Skill', 'Quién la publica', 'Qué hace'], filas: [
          ['find-skills', 'Vercel', 'Busca e instala otras skills del directorio cuando las necesitas.'],
          ['grill-me', 'Un divulgador independiente', 'Te hace preguntas sin parar para poner a prueba un plan o un diseño.'],
          ['frontend-design', 'Anthropic', 'Diseña interfaces web cuidadas, sin el aspecto genérico de «hecho con IA».'],
          ['web-design-guidelines', 'Vercel', 'Revisa el código de una interfaz contra unas pautas de diseño y accesibilidad.'],
          ['vercel-react-best-practices', 'Vercel', '70 reglas para que webs hechas con React y Next.js vayan rápidas.'],
          ['skill-creator', 'Anthropic', 'Te ayuda a crear, probar y mejorar tus propias skills.'],
        ] } },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: 'Eres analista de datos de RR. HH. y no programas webs con React. ¿Cuál de estas skills populares es la menos útil para ti ahora?',
        o: [
          ['vercel-react-best-practices: reglas de rendimiento para webs hechas con React.', true, 'Exacto: es muy popular, pero resuelve un problema que no tienes. Popular no significa útil para ti.'],
          ['skill-creator: crear tus propias skills.', false, 'Te servirá en el tema 6.4 para montar tu skill de informe mensual.'],
          ['grill-me: poner a prueba un plan con preguntas.', false, 'Útil antes de presentar un proyecto: te obliga a ver los huecos de tu plan.'],
        ] } },
    ] },
    { id: 'dentro', mov: 'dentro', titulo: 'Por dentro', minutos: 12, pantallas: [
      { tipo: 'consola', titulo: 'Qué pasa cuando pides a Claude «búscame una skill»', barra: 'Terminal de VS Code, carpeta de tu proyecto', carpeta: '.claude/skills/', limite: 200000,
        intro: 'Escena simplificada: pides una skill para revisar la accesibilidad de tu web. Fíjate en el paso 4: es el que separa a un profesional de alguien que instala a ciegas.',
        inicio: 'Seis pasos. Observa qué cambia en la carpeta de skills y cuánta memoria ocupa una skill instalada que todavía no se usa.',
        nodos: ['Tu petición', 'Busca en el directorio', 'Propone candidatas', 'Revisas', 'Instala', 'Siguiente sesión'],
        pasos: [
          { nodo: 0, fichas: 2900, lineas: [['tu', 'Búscame una skill para revisar la accesibilidad de mi web.']],
            que: 'Tu petición entra en la memoria de trabajo, como siempre.',
            experto: 'Antes de buscar una skill, pregúntate si basta con un buen prompt o una línea en CLAUDE.md. Una skill compensa cuando repites la misma tarea muchas veces.' },
          { nodo: 1, fichas: 4200, lineas: [['herr', 'Consulta el directorio de skills (skills.sh)'], ['gris', '  búsqueda: accesibilidad, interfaz, auditoría']],
            que: 'Claude (o una skill buscadora como find-skills) consulta el directorio por palabras clave y por número de instalaciones.',
            experto: 'Ojo con el bucle: si el buscador recomienda las más instaladas, las populares se vuelven aún más populares. La cifra no te dice si es la mejor para tu caso.' },
          { nodo: 2, fichas: 5100, lineas: [['herr', 'Candidatas'], ['gris', '  web-design-guidelines · Vercel · 977.700 instalaciones\n  otra-skill-a11y · autor desconocido · 3.100 instalaciones']],
            que: 'Te propone opciones con su editor y su cifra de instalaciones.',
            experto: 'Mira primero quién la publica. Una empresa conocida o un repositorio oficial no garantiza nada, pero sí que alguien responde de ella.' },
          { nodo: 3, fichas: 7800, lineas: [['herr', 'Lee el SKILL.md de web-design-guidelines'], ['gris', '  instrucciones de revisión · reglas incluidas en la carpeta\n  no descarga nada de internet'], ['ok', '  Sin scripts que se conecten a la red']],
            que: 'Antes de instalar, lees qué hace de verdad: sus instrucciones, si lleva programas (scripts) y si se conecta a internet.',
            experto: 'Este es el paso que casi todo el mundo se salta. En el tema 6.3 lo convertirás en una revisión completa, con lista de comprobación.' },
          { nodo: 4, fichas: 8000, archivos: [['web-design-guidelines/SKILL.md', 'nuevo']], lineas: [['herr', 'Instala la skill'], ['gris', '  ¿Permites escribir en .claude/skills? → Sí'], ['ok', '  + web-design-guidelines/']],
            que: 'Instalar una skill es, en el fondo, copiar una carpeta con su SKILL.md en una carpeta de skills: la del proyecto o la personal.',
            experto: 'En el proyecto (<code>.claude/skills</code>) la tiene todo el equipo y viaja con git; en la personal (<code>~/.claude/skills</code>) solo tú, en todos tus proyectos.' },
          { nodo: 5, fichas: 3000, vuelta: true, lineas: [['herr', 'Nueva sesión'], ['gris', '  lee CLAUDE.md\n  lee las descripciones de las skills (incluida la nueva)'], ['ok', '  el cuerpo de la skill solo se cargará cuando la uses']],
            que: 'En la siguiente sesión, de la skill nueva solo entra su descripción. El resto se carga cuando la usas.',
            experto: 'Pocas líneas por skill, pero se suman: con 40 skills instaladas, Claude lee 40 descripciones en cada sesión y le cuesta más elegir la buena. Instala pocas y borra las que no uses.' },
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'escenario', p: 'Tienes 40 skills instaladas «por si acaso». Notas que Claude a veces elige la que no toca. ¿Qué está pasando?',
        datos: [['Skills instaladas', '40'], ['Las que usas', 'Unas 5'], ['Síntoma', 'Elige la skill equivocada']],
        o: [
          ['Que Claude lee las 40 descripciones en cada sesión y, con tantas parecidas, le cuesta elegir; conviene quitar las que no usas.', true, 'Cada descripción ocupa poco, pero todas compiten por ser elegidas.'],
          ['Que las skills caducan y hay que reinstalarlas.', false, 'No caducan; el problema es tener demasiadas.'],
          ['Que necesitas un modelo más potente.', false, 'El problema está en lo que le das a elegir, no en el modelo.'],
        ],
        experto: 'Un profesional revisa sus skills cada pocos meses, como quien ordena las aplicaciones del móvil.' } },
      { tipo: 'idea', titulo: 'Tres formas de conseguir una skill',
        visual: { tipo: 'tabla', cab: ['Forma', 'Cómo', 'Cuándo'], filas: [
          ['Repositorio oficial de Anthropic', 'En Claude Code: <code>/plugin marketplace add anthropics/skills</code> y después instalar sus paquetes', 'Las de documentos (Excel, Word, PowerPoint y PDF) y los ejemplos oficiales.'],
          ['Instalador de skills.sh', '<code>npx skills add</code> seguido del repositorio', 'Skills de otros editores del directorio, después de revisarlas.'],
          ['Copiar la carpeta', 'Copiar la carpeta con su SKILL.md a <code>.claude/skills</code> o <code>~/.claude/skills</code>', 'Skills de tu equipo o tuyas; también en Claude.ai, subiendo un ZIP (tema 3.x).'],
        ] },
        texto: [
          'Las tres acaban igual: una carpeta con un SKILL.md en una carpeta de skills. Lo que cambia es de dónde viene y quién la mantiene.',
          'Anthropic avisa en su repositorio de que sus skills son ejemplos «con fines de demostración y educativos». Oficial no significa «hecho a tu medida»: también se revisa y se adapta.',
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: 'Una skill tiene 2 millones de instalaciones. ¿Qué sabes de ella con ese dato?',
        o: [
          ['Que es segura: con tanta gente usándola, alguien habría visto un problema.', false, 'No se puede deducir. Mucha gente instala sin revisar.'],
          ['Que funciona bien para cualquier tarea parecida.', false, 'Instalarla no es usarla, y servir a otros no es servirte a ti.'],
          ['Solo que se ha instalado muchas veces. La página ni siquiera explica qué cuenta como instalación.', true, 'Exacto: es popularidad, no calidad ni seguridad.'],
        ] } },
    ] },
    { id: 'hazlo', mov: 'hazlo', titulo: 'Hazlo tú', minutos: 20, pantallas: [
      { tipo: 'taller', titulo: 'Analiza tres skills sin instalar ninguna',
        intro: 'Vas a hacer lo que hace un profesional antes de instalar: mirar, comparar y decidir por escrito. Hoy no se instala nada de terceros. Marca cada paso al terminarlo.',
        pasos: [
          { hacer: 'Abre skills.sh y apunta las cinco primeras de «All Time»', detalle: 'Nombre, editor e instalaciones.',
            que: 'Es tu foto del día. Mañana puede ser distinta: por eso se apunta la fecha.',
            experto: 'Mira también la pestaña de tendencia: lo que sube muy rápido suele ser una moda o una campaña, y merece más prudencia, no menos.' },
          { hacer: 'Abre la ficha de <code>frontend-design</code> y sigue el enlace a su repositorio', detalle: 'Busca la carpeta de la skill y abre su SKILL.md.',
            que: 'La ficha resume; el SKILL.md es lo que Claude leerá de verdad. Lee la cabecera: nombre y descripción.',
            experto: 'Lee la descripción como la leería Claude: ¿queda claro cuándo usarla y cuándo no? Si no lo entiendes tú, Claude tampoco la elegirá bien.' },
          { hacer: 'Haz lo mismo con <code>web-design-guidelines</code>', detalle: 'Las dos tratan de diseño. Apunta en qué se diferencian.',
            que: 'Una crea interfaces; la otra revisa interfaces que ya existen. Mismo tema, trabajos distintos.',
            experto: 'Antes de instalar dos skills parecidas, decide cuál responde a tu problema. Dos skills que se solapan confunden a Claude.' },
          { hacer: 'Mira si alguna lleva programas: busca carpetas <code>scripts</code> o archivos .py, .js o .sh', detalle: 'Solo mirar, no ejecutar.',
            que: 'Una skill solo con texto da instrucciones. Una con scripts puede ejecutar código en tu ordenador cuando Claude la usa.',
            experto: 'No es malo que lleve código: las de documentos lo necesitan para crear archivos de Excel. Pero el código se lee antes de confiar en él (tema 6.3).' },
          { hacer: 'En Claude Code, escribe <code>/</code> y mira qué skills tienes ya', detalle: 'Sal con Esc.',
            que: 'Verás las skills del proyecto, las personales y las de los plugins que tengas instalados.',
            experto: 'Si hay alguna que no reconoces o no usas, apúntala: es candidata a desinstalarse.' },
          { hacer: 'Rellena la ficha de decisión de una skill', detalle: 'Qué problema resuelve · quién la publica · si lleva código o se conecta a internet · si la usarías más de una vez al mes · si la instalarías en el portátil de empresa.',
            que: 'Escribir la decisión te obliga a justificarla, y te sirve para explicársela a tu empresa.',
            experto: 'En una empresa seria, esta ficha es lo que se presenta a TI o a seguridad para aprobar una herramienta. Acostúmbrate a hacerla.' },
        ],
        problemas: [
          ['La ficha de skills.sh no enlaza al repositorio', 'Busca el nombre del editor y de la skill en GitHub; si no encuentras el origen, no la instales.'],
          ['El SKILL.md está en inglés y es largo', 'Pide a Claude: «Resume en castellano qué hace esta skill, cuándo se usa y si ejecuta código», pegándole el texto.'],
          ['No ves ninguna skill al escribir /', 'Abriste Claude Code en otra carpeta, o todavía no tienes skills ni plugins: es normal.'],
          ['Te tienta instalar algo «para probar»', 'Hoy no. En el tema 6.3 aprenderás a probar una skill sin riesgo.'],
        ],
        rubrica: [
          ['Lectura del ranking', 'Copias la lista sin más.', 'Apuntas editor, cifra y fecha.', 'Explicas qué dice la cifra y qué no dice.'],
          ['Qué hace cada skill', 'Te quedas con el nombre.', 'Explicas su trabajo en una frase.', 'Distingues skills parecidas por su trabajo real.'],
          ['Riesgo', 'No miras si lleva código.', 'Detectas si lleva scripts o se conecta a la red.', 'Explicas qué podría hacer ese código y qué revisarías.'],
          ['Decisión', 'Instalarías todo lo popular.', 'Rellenas la ficha de una skill.', 'La ficha está lista para presentarla a tu empresa.'],
        ] },
      { tipo: 'prompt', titulo: 'Pedir a Claude que te recomiende skills', donde: 'agente',
        situacion: 'Quieres skills para preparar informes de plantilla en Excel y presentaciones para dirección. El mismo encargo, en tres niveles.',
        resultados: {
          b: ['Lo que obtendrías: una lista de moda', 'Claude te nombra las más populares o las que recuerda, sin decirte si te sirven ni de dónde vienen.'],
          p: ['Lo que obtendrías: una recomendación útil', 'Opciones ajustadas a tu tarea, con su origen y comparadas en una tabla. Con 5 piezas.'],
          e: ['Lo que obtendrías: una recomendación defendible', 'Además, comprobada en fuentes actuales, con riesgos señalados y la opción de no instalar nada si no hace falta.'],
        },
        piezas: [
          ['¿Qué skills me recomiendas?', 'para qué tarea, con qué herramientas y con qué criterios. Claude te dará las más conocidas.', '', 'b'],
          ['Preparo cada mes un informe de plantilla en Excel y una presentación de diez diapositivas para dirección.', 'La tarea concreta decide qué skill sirve.', 'Te recomienda skills de programación web.'],
          ['Trabajo con Claude Code en un portátil de empresa; los datos son confidenciales.', 'El contexto cambia qué es aceptable.', 'Te propone skills que suben datos a servicios externos.'],
          ['Busca primero en el repositorio oficial de Anthropic y después en el directorio skills.sh.', 'Empezar por lo oficial reduce riesgos.', 'Empieza por lo más popular.'],
          ['Dame una tabla: skill, quién la publica, qué hace en una frase, si lleva código y si se conecta a internet.', 'Las columnas son tu ficha de decisión.', 'Recibes descripciones sueltas.'],
          ['Recomienda como máximo tres.', 'Menos skills, mejor elección.', 'Te llena la carpeta de skills.'],
          ['Comprueba cada skill en su SKILL.md actual y enlaza la fuente. Si no puedes comprobarla, dilo.', 'Los directorios cambian a diario y lo que Claude recuerda puede estar desfasado.', 'Te recomienda skills que ya no existen o han cambiado.', 'e'],
          ['No instales nada: solo recomienda.', 'Primero se decide; instalar es otro paso, con revisión (tema 6.3).', 'Instala sin que lo hayas decidido.', 'e'],
          ['Si un buen prompt o una línea en CLAUDE.md resuelve lo mismo, dímelo en vez de recomendar una skill.', 'La mejor skill a veces es ninguna.', 'Acabas con skills que no necesitas.', 'e'],
        ],
        descartado: [['Instalar las diez primeras del ranking', 'Popularidad no es utilidad: muchas resuelven problemas que no tienes.'], ['Buscar tú solo en el directorio sin criterio', 'Se puede, pero con la tabla y los filtros llegas antes y con argumentos.']],
        verifica: ['Cada skill recomendada tiene un enlace que funciona.', 'La tabla dice si lleva código o se conecta a internet.', 'No se ha instalado nada.'] },
    ] },
    { id: 'empresa', mov: 'empresa', titulo: 'Llévalo a tu empresa', minutos: 8, pantallas: [
      { tipo: 'idea', titulo: 'Las skills que de verdad usaría un analista de RR. HH.',
        texto: ['De todo el ranking, solo unas pocas encajan con tu día a día. Esta sería una primera selección, siempre con datos ficticios hasta que tu empresa apruebe qué se puede usar.'],
        visual: { tipo: 'tabla', cab: ['Necesidad', 'Skill', 'Antes de usarla'], filas: [
          ['Informes en Excel', 'xlsx (Anthropic)', 'Revisar sus scripts y probar con un archivo ficticio.'],
          ['Presentación para dirección', 'pptx (Anthropic)', 'Comprobar que respeta la plantilla de tu empresa.'],
          ['Poner a prueba el plan de un proyecto', 'grill-me', 'Es solo texto: riesgo bajo; aun así, leer su SKILL.md.'],
          ['Tu propio informe mensual', 'skill-creator (Anthropic)', 'La usarás en el tema 6.4 para crear tu skill.'],
        ] } },
      { tipo: 'oficina', titulo: '¿Y con un agente? Revisar skills antes de proponerlas a TI',
        encargo: 'Encargo: evaluar tres skills candidatas y preparar sus fichas para TI',
        jefe: { nombre: 'el agente principal', hace: 'reparte, une las fichas y entrega' },
        equipo: [
          ['Lector', 'lee cada SKILL.md y resume qué hace'],
          ['Revisor de código', 'busca scripts, conexiones a internet y permisos'],
          ['Comparador', 'comprueba si alguna se solapa con otra o con CLAUDE.md'],
        ],
        carpeta: ['candidatas/', 'fichas/', 'propuesta.md'],
        pasos: [
          ['encargo', 'Das un solo encargo', 'Tres skills, la ficha de decisión como formato y una regla: no instalar nada.'],
          ['reparte', 'El principal reparte', 'Cada subagente recibe solo lo suyo, con su memoria vacía.'],
          ['trabajan', 'Cada uno en su mesa', 'El revisor de código solo tiene herramientas de lectura: no puede ejecutar nada.'],
          ['informes', 'Vuelven los resúmenes', 'Tres fichas y una lista de dudas.'],
          ['entrega', 'Tú revisas y lo presentas', 'La propuesta va a TI; la decisión final es de tu empresa, no del agente.'],
        ] },
    ] },
  ],
  test: [
    { tipo: 'elegir', p: '¿Quién publica el directorio skills.sh?', o: [
      ['Anthropic, la empresa que creó Claude.', false, 'No: es de Vercel. Por eso aparece como fuente no oficial.'],
      ['Vercel, una empresa de alojamiento web.', true, 'Su pie de página lo dice. Es útil, pero no es la fuente oficial de Anthropic.'],
      ['Nadie: se genera solo a partir de GitHub.', false, 'Lo mantiene una empresa concreta.'],
    ] },
    { tipo: 'clasificar', p: 'Clasifica cada afirmación sobre una skill con millones de instalaciones.', cajas: ['Lo puedes saber por la cifra', 'No lo puedes saber por la cifra'], items: [
      ['Que se ha instalado muchas veces', 0, 'Es lo único que dice el número.'],
      ['Que es segura', 1, 'Mucha gente instala sin revisar.'],
      ['Que te sirve para tu tarea', 1, 'Depende de tu problema, no de los demás.'],
      ['Que la gente la usa a menudo', 1, 'Instalar no es usar.'],
    ] },
    { tipo: 'elegir', p: '¿Qué hace la skill grill-me?', o: [
      ['Te hace preguntas sin parar para poner a prueba un plan o un diseño.', true, 'Sirve para encontrar huecos en un plan antes de presentarlo.'],
      ['Diseña interfaces web.', false, 'Eso es frontend-design.'],
      ['Busca e instala otras skills.', false, 'Eso es find-skills.'],
    ] },
    { tipo: 'escenario', p: 'Encuentras una skill que te encaja. Lleva una carpeta scripts con un archivo .sh que descarga algo de internet.',
      datos: [['Encaja con tu tarea', 'Sí'], ['Lleva código', 'Sí, un script'], ['Se conecta a internet', 'Sí']],
      o: [
        ['Instalarla: si encaja, merece la pena.', false, 'Encajar no la hace segura.'],
        ['Descartarla siempre: nunca se instala nada con código.', false, 'Demasiado estricto: las de documentos llevan código y son útiles.'],
        ['No instalarla todavía: leer qué descarga y por qué, y decidir con la revisión del tema 6.3.', true, 'El código que se conecta a internet es lo primero que se revisa.'],
      ],
      experto: 'La pregunta no es «¿lleva código?», sino «¿sé qué hace ese código y lo aceptaría mi empresa?».' },
    { tipo: 'elegir', p: '¿Qué tienen en común las tres formas de conseguir una skill (repositorio oficial, skills.sh o copiar la carpeta)?', o: [
      ['Todas suben tus datos a la nube.', false, 'Instalar una skill no sube tus datos.'],
      ['Todas pasan por la tienda de Anthropic.', false, 'skills.sh es de Vercel, y copiar una carpeta no pasa por ninguna tienda.'],
      ['Todas acaban en una carpeta con un SKILL.md dentro de una carpeta de skills.', true, 'Lo que cambia es el origen y quién la mantiene.'],
    ] },
    { tipo: 'detectar', p: '¿Qué línea de esta ficha de decisión no sirve para decidir?', lineas: [
      'Problema que resuelve: crear el informe mensual en Excel.',
      'Quién la publica: Anthropic (repositorio oficial).',
      'Lleva código: sí, scripts para generar archivos de Excel.',
      'Motivo para instalarla: es de las más populares.',
      'Uso previsto: una vez al mes, con datos ficticios hasta tener aprobación.',
    ], fallo: 3, porque: 'La popularidad no justifica nada ante tu empresa: no dice si resuelve tu problema ni si es segura.', arreglo: 'Motivo para instalarla: ahorra unas dos horas al mes y su código solo trabaja con archivos locales.' },
    { tipo: 'elegir', p: 'Anthropic dice en su repositorio que sus skills son «con fines de demostración y educativos». ¿Qué significa para ti?', o: [
      ['Que no se pueden usar.', false, 'Se pueden usar; el aviso pide criterio, no prohibición.'],
      ['Que son ejemplos: se revisan y se adaptan a tu caso como cualquier otra.', true, 'Oficial no significa hecho a tu medida.'],
      ['Que son de pago.', false, 'El aviso no habla de precio.'],
    ] },
    { tipo: 'escenario', p: 'Tienes instaladas 35 skills y usas unas 4. ¿Qué haces?',
      datos: [['Instaladas', '35'], ['Usadas', '4'], ['Síntoma', 'Claude a veces elige mal']],
      o: [
        ['Instalar find-skills para que elija mejor.', false, 'Añade otra skill más al problema.'],
        ['Desinstalar las que no usas y dejar las 4 con buenas descripciones.', true, 'Menos opciones parecidas, mejor elección y menos memoria ocupada.'],
        ['Ponerlas todas en CLAUDE.md.', false, 'Ocuparían memoria en todas las sesiones.'],
      ],
      experto: 'Una carpeta de skills ordenada también es más fácil de auditar.' },
    { tipo: 'ordenar', p: 'Ordena lo que hace un profesional antes de instalar una skill.', pasos: [
      ['Definir el problema', 'Qué tarea repetida quiere resolver.'],
      ['Buscar candidatas', 'Primero en lo oficial, después en directorios.'],
      ['Leer el SKILL.md y el código', 'Qué hace de verdad y si se conecta a internet.'],
      ['Rellenar la ficha de decisión', 'Justificarla por escrito.'],
      ['Instalar y probar con datos ficticios', 'Solo después de decidir.'],
    ] },
    { tipo: 'elegir', p: 'Pides a Claude que te recomiende skills. ¿Qué pieza del encargo evita que acabes con skills innecesarias?', o: [
      ['«Dame las más populares».', false, 'Es justo lo que lleva a instalar de más.'],
      ['«Instálalas directamente para ahorrar tiempo».', false, 'Instalar sin decidir es el problema, no la solución.'],
      ['«Si un buen prompt o una línea en CLAUDE.md resuelve lo mismo, dímelo».', true, 'La mejor skill a veces es ninguna.'],
    ] },
  ],
  profundizar: [
    { titulo: 'skills.sh: el directorio en vivo', url: 'https://skills.sh/', oficial: false, minutos: 10, busca: 'Compara la pestaña «All Time» con la de tendencia: qué sube rápido y quién lo publica.' },
    { titulo: 'Repositorio oficial de skills de Anthropic', url: 'https://github.com/anthropics/skills', oficial: true, minutos: 15, busca: 'El aviso de «demostración y educativos» y las instrucciones para instalar sus paquetes en Claude Code.' },
    { titulo: 'Skills en Claude Code', url: 'https://code.claude.com/docs/en/skills', oficial: true, minutos: 15, busca: 'Dónde se guarda cada skill: proyecto, personal o plugin.' },
    { titulo: 'Plugins y marketplaces', url: 'https://code.claude.com/docs/en/plugins', oficial: true, minutos: 10, busca: 'Qué es un marketplace y por qué «un plugin puede ejecutar código con tus privilegios».' },
  ],
  glosario: [
    ['Directorio de skills', 'Página que lista skills de muchos editores, como skills.sh (de Vercel).'],
    ['Instalaciones', 'Cuántas veces se ha instalado una skill. Mide popularidad, no calidad ni seguridad.'],
    ['Editor', 'Quien publica y mantiene una skill: una empresa, una persona o un repositorio oficial.'],
    ['Marketplace', 'Catálogo de plugins que se añade a Claude Code para instalar desde él.'],
    ['Ficha de decisión', 'Problema, editor, código, conexión a internet y uso previsto: lo que justifica instalar una skill.'],
    ['Script', 'Programa que lleva una skill y que se ejecuta en tu ordenador cuando Claude la usa.'],
  ],
  repaso: [
    ['¿Qué te dice una cifra de instalaciones?', 'Solo que se ha instalado mucho: no dice si es útil, segura ni usada.'],
    ['¿Por qué no conviene instalar muchas skills?', 'Claude lee todas las descripciones en cada sesión y le cuesta más elegir.'],
    ['¿Qué miras primero en una skill?', 'Quién la publica, qué dice su SKILL.md y si lleva código o se conecta a internet.'],
    ['¿Qué significa que las skills de Anthropic sean «de demostración»?', 'Que son ejemplos: se revisan y se adaptan como cualquier otra.'],
  ],
  fuentes: [
    'skills.sh, directorio de Vercel (no oficial de Anthropic): https://skills.sh/ y fichas de find-skills, grill-me, frontend-design, skill-creator, vercel-react-best-practices y web-design-guidelines (consultado el 2026-12-13; cifras del día)',
    'Anthropic · Repositorio de skills: https://github.com/anthropics/skills (2026-12-13)',
    'Claude Code · Skills: https://code.claude.com/docs/en/skills (2026-12-13)',
    'Claude Code · Plugins: https://code.claude.com/docs/en/plugins (2026-12-13)',
  ],
};
