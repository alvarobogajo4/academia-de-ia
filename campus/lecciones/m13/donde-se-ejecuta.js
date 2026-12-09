// Tema 13.6 · Dónde se ejecuta cada cosa: tu equipo, el navegador, un servidor o la nube — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Casos: RR. HH. (panel de rotación), finanzas (informe de cartera), educación y mercados. Nivel «desde cero»: sin dar nada por sabido.
// Fuentes verificadas el 2026-12-09:
// - NIST SP 800-145 (csrc.nist.gov/pubs/sp/800/145/final): la nube es un modelo de acceso por red, a demanda, a un conjunto compartido de recursos
//   configurables (redes, servidores, almacenamiento, aplicaciones y servicios) que se aprovisionan y liberan con poco esfuerzo; cinco características
//   esenciales, tres modelos de servicio (SaaS, PaaS, IaaS) y cuatro de despliegue. Las definiciones de los tres modelos son las del propio documento
//   (el resumen de la web solo los nombra; la redacción de cada uno se explica con palabras sencillas).
// - Claude Code · Data usage (code.claude.com/docs/en/data-usage): «Claude Code runs locally»; para hablar con el modelo envía por la red los prompts del
//   usuario y las salidas del modelo (TLS 1.2+); conservación en planes comerciales (Team, Enterprise y API): 30 días estándar y cero retención para
//   cuentas cualificadas de Claude for Enterprise (no incluida en el plan estándar); las transcripciones de sesión se guardan en local en
//   ~/.claude/projects/ durante 30 días por defecto; las sesiones en la nube (cloud sessions) corren en máquinas virtuales gestionadas por Anthropic.
// - Claude Code · Security (code.claude.com/docs/en/security): modo manual con permisos de solo lectura al inicio; pide permiso para leer o escribir
//   fuera de la carpeta de trabajo; las sesiones en la nube usan una máquina virtual aislada de Anthropic; Remote Control: la ejecución y el acceso a
//   archivos se quedan en local.
// - Claude Platform Docs · Code execution tool (platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool): ejecuta Bash y Python en un
//   contenedor aislado; el contenedor no tiene acceso a internet; cada petición usa un contenedor nuevo salvo que se reutilice; datos del contenedor
//   retenidos hasta 30 días (no elegible para cero retención de datos).
// - Claude Help Center · Artifacts (support.claude.com/en/articles/9487310): cuando un artefacto llama a Claude, «la app se ejecuta en la infraestructura
//   de Anthropic» y cada persona entra con su cuenta; puede guardar datos entre sesiones (personales o compartidos; 100 MB y 25.000 documentos por defecto);
//   conviene comprobar si usa almacenamiento compartido antes de escribir algo sensible. NO se afirma que corra en el navegador ni que esté aislado porque
//   esa página no lo dice (comprobar si se necesita citarlo).
// - Microsoft Learn · Power Automate (learn.microsoft.com/en-us/power-automate/flow-types y overview-cloud): tres tipos de flujos (en la nube, de escritorio
//   y acciones generativas en vista previa); los flujos en la nube se disparan por un evento, por un botón o por una programación y usan conectores para
//   unir servicios; los flujos de escritorio automatizan tareas en la web o en el escritorio; los entornos separan el trabajo en desarrollo del que está listo.
window.LECCIONES_V5['13-06'] = {
  id: '13-06', modulo: '13', orden: 6, formato: 7,
  titulo: 'Dónde se ejecuta cada cosa: tu equipo, el navegador, un servidor o la nube',
  subtitulo: 'Saber dónde corre cada pieza y dónde quedan los datos es lo primero que te preguntará seguridad, y lo que separa «tengo un script» de «tengo una solución»',
  minutos: 40, minPractica: 35, dominios: ['D1', 'D5'],
  aprender: [
    ['Distinguir los lugares', 'Tu equipo, el navegador, un servidor, la nube y un contenedor: qué es cada uno y dónde quedan los datos.'],
    ['Ver dónde corre cada herramienta', 'Claude.ai, un artefacto, la ejecución de código, Claude Code, la API y Power Automate: qué corre en tu equipo y qué en la nube.'],
    ['Dibujar y defender el esquema', 'Las preguntas de seguridad por cada lugar, latencia y coste, qué cambia con datos personales y el esquema «dónde está cada cosa».'],
  ],

  apertura: {
    encargo: [
      'Una <strong>HRBP</strong> (la persona de RR. HH. que acompaña a un área de negocio) ve que cada mes alguien pega la exportación de rotación en un Excel, lo limpia y lo manda por correo. Quiere <strong>un panel que se actualice solo</strong>. Te lo pide con tres palabras: «¿Dónde vive esto?».',
      'No sabes aún qué contestar: ¿en tu ordenador?, ¿en el correo?, ¿en Power BI?, ¿en algún sitio de Claude?, ¿en un servidor de TI? Y seguridad querrá saber dónde acaban los datos de las personas. Te toca aprender a responder: «cada pieza vive aquí, y los datos quedan allí».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'La HRBP pregunta «¿dónde vive esto?». ¿Cuál es la mejor respuesta?',
        o: [
          ['«En la nube», y ya está', false, 'La nube no es un lugar único: hay que decir qué pieza y qué proveedor. Sesiones 1 y 3.'],
          ['«Depende» y cambiar de tema', false, 'No decide nada. La respuesta útil es un esquema. Sesión 3.'],
          ['Un esquema: la exportación vive aquí, el script corre allí, el informe se publica en tal sitio, y los datos personales quedan en tal lugar y por tanto tiempo', true, 'Es lo que seguridad necesita para aprobar. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 12,
      titulo: 'Cocinar en casa, en un restaurante o pedir a domicilio',
      pregunta: '¿Qué significa que algo «se ejecuta» en un sitio, y qué sitios hay?',
      problema: 'Antes de contestar a la HRBP necesitas el vocabulario: tu equipo, el navegador, el servidor, la nube y el contenedor, y qué pasa con los datos en cada uno.',
      idea: [
        'Un programa «se ejecuta» en el ordenador que hace el trabajo de verdad. Piensa en la comida. <strong>Cocinar en casa</strong>: tú pones los ingredientes, el fogón y el tiempo; si te vas, nadie cocina. Es <strong>ejecutar en local</strong>: en tu ordenador. <strong>La cocina de un restaurante</strong>: un equipo que no ves cocina por ti cuando se lo pides. Es un <strong>servidor</strong> (un ordenador que está siempre encendido y atiende peticiones de otros). <strong>Pedir a domicilio</strong>: la cocina es de otro, la usas solo cuando la necesitas y pagas por lo que usas. Es la <strong>nube</strong> (<em>cloud</em>).',
        'Hay dos lugares más. El <strong>navegador</strong> (Chrome, Edge) también ejecuta programas: los de una página web, en una pestaña, con permisos limitados. Y un <strong>contenedor</strong> (<em>container</em>) es una caja aislada donde se ejecuta un programa sin tocar el resto del ordenador: como cocinar en una cabina cerrada que se tira al terminar. Para los datos vale la misma regla: <strong>están donde se guardan</strong>, no donde los miras. Un Excel en tu escritorio está en tu equipo; un Excel en SharePoint, en la nube de Microsoft aunque lo veas en tu pantalla.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, items: [
        ['Tu equipo (local)', 'Cocinar en casa. Se ejecuta en tu ordenador. Los datos están en tu disco, salvo lo que tú mandes fuera.'],
        ['El navegador', 'La mesa de tu pestaña: ejecuta el código de una página web con permisos limitados. Lo que ves puede venir de otro sitio.'],
        ['Un servidor', 'La cocina del restaurante: un ordenador siempre encendido que atiende peticiones. Puede ser de tu empresa o alquilado.'],
        ['La nube', 'Pedir a domicilio: servidores de otro que alquilas y usas cuando hace falta. Los datos están en el centro de datos del proveedor.'],
        ['Un contenedor', 'Una cabina cerrada: una caja aislada para ejecutar un programa. Puede estar en tu equipo o en la nube.'],
      ] },
      porDentro: [
        'La definición de referencia de nube la da el <strong>NIST</strong> (el instituto de estándares de EE. UU.) en su documento SP 800-145: un modelo para acceder, por red y a demanda, a un conjunto compartido de recursos configurables (servidores, almacenamiento, aplicaciones) que se activan y liberan con poco esfuerzo. Y distingue tres niveles de servicio que conviene saber decir: <strong>SaaS</strong> (<em>Software as a Service</em>), usas una aplicación ya hecha, como Claude.ai o Power BI Service; <strong>PaaS</strong> (<em>Platform as a Service</em>), el proveedor da la plataforma y tú pones tu programa, como una plataforma de automatización; <strong>IaaS</strong> (<em>Infrastructure as a Service</em>), alquilas ordenadores, almacenamiento y redes y tú instalas lo que quieras.',
        'Cuanto más abajo (de SaaS a IaaS), más control tienes y más responsabilidad: en SaaS el proveedor mantiene casi todo; en IaaS, las actualizaciones y la seguridad del sistema son tuyas. Que algo esté «en la nube» no dice si es de tu empresa o de un tercero, ni en qué país: hay que preguntarlo.',
      ],
      dilo: {
        termino: 'La nube', en: 'cloud computing',
        define: 'Uso, por red y a demanda, de servidores y servicios que son de un proveedor y se alquilan según el uso, en lugar de tener y mantener tus propios ordenadores.',
        equipo: 'Está en la nube: o sea, en servidores de un proveedor; ahora toca decir cuál, en qué región y quién puede acceder.',
        tecnico: 'Modelo de servicio SaaS, PaaS o IaaS (NIST SP 800-145) con la región y el proveedor concretos, y el reparto de responsabilidades de cada nivel.',
        direccion: 'No compramos ni mantenemos equipos: usamos los de un proveedor con contrato, y sabemos dónde están nuestros datos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Dónde se ejecuta o dónde están los datos en cada caso?',
          cajas: ['Tu equipo', 'La nube'],
          items: [
            ['Un script de Python que ejecutas en tu portátil sobre un CSV de tu disco', 0, 'Se ejecuta en local y los datos están en tu disco.'],
            ['Un Excel guardado en SharePoint que abres desde Teams', 1, 'Lo ves en tu pantalla, pero el archivo está en la nube de Microsoft.'],
            ['Una conversación en Claude.ai', 1, 'El modelo y la conversación están en servidores de Anthropic.'],
            ['Un documento de Word guardado en el escritorio sin sincronizar', 0, 'Está solo en tu disco.'],
          ] },
      ],
      llevate: 'Local = tu ordenador; servidor = un ordenador siempre encendido que atiende peticiones; nube = servidores de otro que alquilas (SaaS, PaaS o IaaS según cuánto te dan hecho); contenedor = una caja aislada. Los datos están donde se guardan, no donde los miras.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      recuerda: { h: 'donde',
        p: 'Según 01.0, antes de pedirle algo a Claude hay que decidir dónde va lo que escribes. ¿Qué dos preguntas te ayudan a decidirlo?',
        r: 'Cuánto vale la pena que persista y quién lo va a leer: no es lo mismo una duda puntual en el chat que una instrucción para un agente.' },
      titulo: 'Dónde corre cada cosa cuando usas Claude y Power Automate',
      pregunta: '¿Qué corre en tu equipo y qué en la nube en cada herramienta que usas?',
      problema: 'La HRBP quiere ver el panel con Claude y Power Automate de por medio. Antes de proponer nada, tienes que saber dónde corre cada una de las herramientas que ya usas.',
      idea: [
        'Sin entrar en detalles de cada producto, hay una regla simple: <strong>el modelo de Claude siempre corre en la nube de Anthropic</strong>. Lo que cambia es <strong>dónde corre lo demás</strong>. En <strong>Claude.ai y Claude Enterprise</strong>, la conversación y el modelo están en la nube de Anthropic. En <strong>Claude Code</strong>, el programa corre en tu ordenador y lee tus archivos allí, pero para pensar envía a la nube lo que necesita (tus mensajes y el contexto que reúna). Con la <strong>API</strong> (la puerta para que tu propio programa hable con el modelo), tu programa corre donde tú lo pongas, y el modelo, en la nube.',
        'La <strong>ejecución de código de Claude</strong> corre en un contenedor aislado de Anthropic, sin acceso a internet. Un <strong>artefacto</strong> es una pequeña aplicación o página que Claude crea; cuando llama a Claude, esa parte corre en la infraestructura de Anthropic y cada persona entra con su cuenta. Y <strong>Power Automate</strong> es un servicio de Microsoft: sus flujos en la nube corren en la nube de Microsoft y se disparan por un evento, un botón o una hora; los flujos de escritorio automatizan tareas en tu ordenador.',
      ],
      visual: { tipo: 'tabla', titulo: 'Dónde corre cada herramienta', ancho: 760, cab: ['Herramienta', 'Qué corre en tu equipo', 'Qué corre en la nube'], filas: [
        ['Claude.ai / Claude Enterprise', 'Solo la pantalla (navegador o app)', 'Modelo y conversaciones, en Anthropic'],
        ['Claude Code', 'El programa, tus archivos y los comandos que apruebas', 'El modelo; llega lo que se envía como contexto'],
        ['Ejecución de código de Claude', 'Nada: tú subes y descargas archivos', 'Contenedor aislado de Anthropic'],
        ['API (tu programa)', 'Tu programa, donde lo ejecutes', 'El modelo, en Anthropic'],
      ] },
      porDentro: [
        'Claude Code merece un matiz porque se malinterpreta: <strong>corre en local</strong>, pero eso no significa que nada salga de tu equipo. Para obtener respuesta, envía por la red tus mensajes y el contexto que reúne (por ejemplo, el contenido de los archivos que lee); la documentación lo llama datos de prompts y salidas del modelo, cifrados en tránsito. En los planes comerciales (Team, Enterprise y API), Anthropic indica una conservación estándar de 30 días y no entrena con ese contenido salvo que la empresa lo ofrezca; hay una opción de cero retención para cuentas cualificadas de Enterprise, que no viene en el plan estándar. En tu disco, Claude Code guarda también las transcripciones de sesión en local, 30 días por defecto.',
        'Dos precisiones más. La ejecución de código por API usa contenedores sin internet y los datos del contenedor se conservan hasta 30 días; la documentación indica que no es elegible para cero retención. Y Power Automate no es una sola cosa: un flujo en la nube corre en Microsoft; uno de escritorio, en un equipo con el agente instalado. <strong>Los nombres, las regiones y los plazos cambian</strong>: comprueba siempre la página oficial y la configuración de tu empresa, y apunta la fecha.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Dónde corre cada pieza de un informe mensual de cartera',
        situacion: 'Un analista de mercados ficticio prepara cada mes el informe de una cartera con datos de ejemplo. Quiere saber dónde corre cada paso antes de pedir permiso a TI.',
        decisiones: [
          ['¿Dónde está la exportación?', 'En una carpeta de la empresa en la nube (SharePoint u OneDrive): archivo CSV, solo lectura.'],
          ['¿Dónde se calcula?', 'Un script de Python en su portátil, que lee el CSV sincronizado y escribe un Excel de resultados. Se ejecuta en local.'],
          ['¿Dónde se redacta el comentario?', 'En Claude Enterprise: pega solo las cifras agregadas, nunca las posiciones por cliente. Corre en la nube de Anthropic.'],
          ['¿Dónde se publica?', 'Un flujo en la nube de Power Automate guarda el informe en SharePoint y avisa al equipo. Corre en la nube de Microsoft.'],
        ],
        resultado: { nombre: 'Mapa del informe de cartera', donde: 'ambos',
          texto: 'Exportación (CSV) → SharePoint de la empresa (nube de Microsoft)\nCálculo → script de Python en el portátil (local)\nComentario → Claude Enterprise, solo cifras agregadas (nube de Anthropic)\nPublicación → flujo en la nube de Power Automate + SharePoint (nube de Microsoft)\nDatos con cliente: nunca salen de SharePoint ni llegan a Claude.' },
        clave: 'Cada paso tiene su lugar y su regla de datos. Lo que sale a la nube de un proveedor se decide, no se supone.' },
      dilo: {
        termino: 'Contexto enviado', en: 'prompt data / context sent to the model',
        define: 'El texto, los archivos y los resultados de herramientas que tu programa o tu conversación mandan al modelo para que conteste; es lo que viaja a la nube aunque el programa corra en local.',
        equipo: 'Aunque Claude Code corra en tu ordenador, lo que lee y escribes en el chat viaja a la nube para que el modelo conteste.',
        tecnico: 'Los datos que entran en el contexto del modelo salen del equipo por TLS; el límite se controla con permisos de lectura, carpetas de trabajo y la política de retención del plan.',
        direccion: 'Sabemos qué información sale de nuestros equipos al usar IA y bajo qué condiciones contractuales se trata.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Un compañero dice: «Claude Code corre en mi portátil, así que mis archivos no salen de él». ¿Qué le contestas?',
          o: [
            ['Es correcto: si corre en local, nada sale', false, 'El programa es local, pero lo que lee y se incluye en el contexto se envía a la nube para que el modelo conteste.'],
            ['El programa corre en tu equipo, pero lo que lee y escribes viaja a la nube de Anthropic como contexto; por eso se limita la carpeta y se evitan datos que no hacen falta', true, 'Es lo que dice la documentación: el programa es local, el modelo no.'],
            ['Solo viaja si usas el chat de Claude.ai', false, 'Claude Code también envía los mensajes y el contexto al modelo.'],
          ] },
      ],
      llevate: 'El modelo de Claude siempre está en la nube de Anthropic. Lo que cambia es dónde corre lo demás: en Claude Code, en tu equipo (pero envía contexto); en la ejecución de código, en un contenedor de Anthropic; en Power Automate, en la nube de Microsoft.',
    },
    {
      id: 's3', corto: 'Nivel profesional', minutos: 16,
      recuerda: { h: 'verificar',
        p: 'Según 01.5, ¿cómo decides cuánto verificar lo que te da Claude?',
        r: 'Según el riesgo: lo que tiene dinero, personas o consecuencias legales se comprueba contra la fuente; lo trivial, por encima.' },
      titulo: 'RR. HH.: «¿dónde vive este panel?», contestado con un esquema',
      pregunta: '¿Qué preguntas hace seguridad por cada lugar y cómo se dibuja la respuesta?',
      problema: 'La HRBP quiere un panel de rotación que se actualice solo. Hay que contestarle con un esquema que seguridad, TI y dirección entiendan y puedan aprobar.',
      idea: [
        'Por cada lugar donde corre algo o se guarda algo, seguridad hace cuatro preguntas: <strong>¿dónde se guardan los datos?</strong> (país o región y proveedor), <strong>¿quién accede?</strong> (personas, cuentas de servicio, el proveedor), <strong>¿cuánto tiempo se conservan?</strong> y <strong>¿qué pasa con ellos al terminar?</strong> Ahí entra la <strong>residencia de datos</strong>: el lugar físico y legal donde están. Después vienen dos criterios prácticos: <strong>latencia</strong> (lo que tarda en responder: un servidor lejano o un modelo grande tardan más) y <strong>coste</strong> (local suele ser gratis pero lo mantienes tú; la nube cobra por uso).',
        'Cuando los datos son <strong>personales</strong> (nombre, ID de empleado, salario, ausencias, salud), todo se endurece: base jurídica y finalidad, minimizar (enviar solo lo imprescindible, mejor agregado o seudonimizado), consultar al delegado de protección de datos y no sacar nada a un sitio sin contrato. El <strong>esquema de «dónde está cada cosa»</strong> reúne todo: cajas por lugar, flechas de datos, qué datos viajan y quién es el responsable de cada caja.',
      ],
      porDentro: [
        'En un esquema de propuesta, cada caja lleva cuatro datos: qué pieza es, dónde corre (tu equipo, servidor de TI, nube de Microsoft, nube de Anthropic), qué datos tiene o recibe, y quién responde de ella. Cada flecha lleva el tipo de dato (agregado o individual) y si va cifrada. Si no puedes rellenar una casilla, es una pregunta abierta para TI o para el proveedor, no una suposición. Así la respuesta a «¿dónde vive esto?» es una hoja, no un debate.',
        'Dos trampas habituales: llamar «local» a algo que se sincroniza con la nube sin darte cuenta (carpetas de OneDrive), y dar por hecho que un proveedor «en la UE» procesa todo en la UE. Se confirma con el contrato, la configuración del tenant y la documentación de cada proveedor.',
      ],
      recorrido: {
        titulo: 'El panel de rotación, desde el esquema hasta la propuesta',
        situacion: 'Empresa ficticia con 3.000 empleados. Datos inventados. La exportación mensual del sistema de RR. HH. se transforma con un script y se publica en un informe de Power BI.',
        pasos: [
          ['Tú', 'Preguntas previas a TI y a seguridad (antes de dibujar)',
            '1. ¿La exportación del sistema de RR. HH. se puede automatizar o la pide una persona cada mes? ¿A qué carpeta va?\n2. ¿Dónde se ejecutan los scripts aprobados: portátil, servidor de TI o nube de Microsoft?\n3. ¿Power BI está en nuestro tenant y en qué región?\n4. ¿Hay datos individuales en el panel o solo agregados por área y mes?\n5. ¿Quién puede ver cada área del panel?',
            'Las respuestas decidirán el esquema. Lo que no se sabe, queda como pregunta abierta.'],
          ['Tú', 'El prompt para que Claude prepare el esquema (Claude Enterprise)',
            'Eres un arquitecto de soluciones que prepara una propuesta para seguridad y TI de una empresa.\n\nCONTEXTO: panel mensual de rotación para una HRBP. Flujo previsto: exportación mensual del sistema de RR. HH. (CSV) → script de Python que calcula la rotación por área y mes → informe de Power BI para los responsables. Datos: inventados en esta fase; en producción serían datos de personas.\n\nTAREA: produce un esquema de «dónde está cada cosa» con una tabla de estas columnas: pieza, dónde se ejecuta (equipo, servidor de TI, nube de Microsoft, nube de Anthropic), dónde se guardan los datos, qué datos (individuales o agregados), quién accede, cuánto tiempo se conservan y quién es el responsable.\n\nFORMATO: una tabla y, debajo, una lista de «preguntas abiertas para TI» con todo lo que no puedas saber.\n\nLÍMITES: no supongas regiones, plazos ni permisos que no te haya dado; escribe «por confirmar». Propón la alternativa con menos datos personales (agregar antes de salir del sistema de origen).\n\nVERIFICACIÓN: al final, añade tres comprobaciones que haré yo (por ejemplo: región del tenant, retención del plan, permisos del informe).',
            'Rol, contexto, tarea, formato, límites («por confirmar») y verificación. Claude prepara el borrador; lo que se sabe de la empresa lo ponen las personas.'],
          ['Claude', 'Salida de ejemplo (borrador)',
            'PIEZA · DÓNDE SE EJECUTA · DATOS · ACCESO · CONSERVACIÓN · RESPONSABLE\nExportación del sistema de RR. HH. · sistema de origen · individuales · TI y People Analytics · según política · TI\nScript de Python · servidor de TI aprobado (por confirmar) · individuales de entrada, agregados de salida · cuenta de servicio · no guardar copia local · People Analytics\nAlmacén de agregados · nube de Microsoft (región por confirmar) · agregados por área y mes · People Analytics · 24 meses (por confirmar) · TI\nInforme de Power BI · nube de Microsoft · solo agregados (áreas con 10+ personas) · HRBP y responsables · según permisos · People Analytics\nPREGUNTAS ABIERTAS PARA TI: región del tenant, retención de la exportación, quién ejecuta el script, regla de mínimo de personas.',
            'Lo que no sabe, lo deja «por confirmar»: eso es lo que revisa una persona.'],
          ['Tú', 'Decisión y revisión',
            '- El script corre en el servidor de TI con cuenta de servicio, no en portátiles.\n- El informe publica solo agregados; las áreas con menos de 10 personas se agrupan.\n- Claude no recibe datos individuales: solo se le pide el esquema y, si hace falta, ayuda con el código sobre datos inventados.\n- Se pregunta a TI y al delegado de protección de datos antes de pasar a producción.',
            'Minimizar y agregar antes de que el dato salga de su sitio. Lo demás se resuelve con TI.'],
          ['Tú', 'El esquema que entra en la propuesta',
            'Sistema de RR. HH. (origen) → Exportación mensual → Servidor de TI (script, cuenta de servicio) → Almacén de agregados (nube de Microsoft) → Informe de Power BI (nube de Microsoft) → Responsables de área.\nEn cada flecha: tipo de dato y cifrado en tránsito. En cada caja: región, acceso, retención y responsable.\nClaude (nube de Anthropic): solo ayuda a diseñar, sin datos reales.',
            'Una hoja para seguridad, otra explicación de tres frases para dirección.'],
        ],
        clave: 'Primero las preguntas a TI; después el esquema con un lugar, un acceso, una retención y un responsable por caja; y la IA recibe solo lo mínimo.',
      },
      dilo: {
        termino: 'Esquema de ubicación de datos', en: 'data flow diagram',
        define: 'Dibujo que muestra cada pieza de una solución, dónde se ejecuta, qué datos recibe y guarda, quién accede y quién responde de ella.',
        equipo: 'Esta es la hoja con cada pieza, dónde corre y dónde quedan los datos; lo que no sabemos está marcado como pregunta abierta.',
        tecnico: 'Diagrama de flujo de datos con cada componente, su entorno de ejecución, región, categoría de dato (individual o agregado), controles de acceso, retención y propietario.',
        direccion: 'Sabemos dónde vive cada pieza y dónde quedan los datos de las personas; la propuesta se puede auditar.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Escenario · Educación. Un centro quiere que Claude resuma encuestas de satisfacción del alumnado. Contienen comentarios libres con nombres de profesores y alumnos.',
          datos: [
            ['Datos', 'Comentarios libres con nombres y a veces datos de salud'],
            ['Plataforma', 'Claude Enterprise aprobado por el centro'],
            ['Volumen', '2.500 respuestas al curso'],
            ['Riesgo', 'Datos personales de menores'],
          ],
          o: [
            ['Pegar todas las respuestas tal cual en Claude Enterprise', false, 'Envía datos personales de menores sin minimizar ni consultar al delegado de protección de datos.'],
            ['Quitar o sustituir los nombres antes, resumir por temas, y consultar al delegado de protección de datos; el informe publica solo temas agregados', true, 'Minimiza antes de salir del origen y documenta dónde quedan los datos.'],
            ['No usar IA nunca con encuestas', false, 'Es posible con seudonimización y los controles adecuados; descartarlo pierde un caso útil.'],
          ],
          experto: 'Lo primero es dónde quedan los datos de menores. Si tengo que enviarlos a un proveedor, los minimizo antes y lo apruebo con quien corresponda.' },
        { tipo: 'auditar', p: 'Esquema propuesto por un compañero para el panel de rotación. Hay tres fallos.',
          lineas: [
            'Script en el portátil personal de la analista.',
            'Exportación en una carpeta de OneDrive personal «porque es más cómodo».',
            'Informe de Power BI con la lista de personas que se han ido, con su nombre.',
            'Claude Enterprise para redactar el comentario con las cifras agregadas.',
            'Responsable de cada pieza anotado en el esquema.',
          ],
          fallos: [
            [0, 'Un portátil personal queda fuera del gobierno de la empresa: si la persona se va, el panel desaparece.', 'Script en un servidor de TI con cuenta de servicio.'],
            [1, 'Datos de personas en una nube personal.', 'Carpeta de la empresa con permisos y retención definidos.'],
            [2, 'Datos individuales en un informe que ven muchos.', 'Solo agregados, con un mínimo de personas por grupo.'],
          ] },
        { tipo: 'mejorar', p: 'Mejora este prompt para que Claude te dibuje un esquema de ubicación de datos.',
          original: 'Dibújame dónde va todo en mi proyecto de datos de empleados.',
          modelo: 'Eres un arquitecto de soluciones que prepara una propuesta para seguridad y TI.\nCONTEXTO: [flujo: exportación del sistema de RR. HH. → script → informe]. Datos: [inventados / agregados / individuales].\nTAREA: una tabla con pieza, dónde se ejecuta, dónde se guardan los datos, qué datos, quién accede, conservación y responsable.\nLÍMITES: no supongas regiones ni plazos; «por confirmar». Propón la alternativa con menos datos personales.\nFORMATO: tabla y lista de preguntas abiertas para TI.\nVERIFICACIÓN: tres comprobaciones que haré yo.',
          mira: [
            'Quién es y para quién prepara el esquema.',
            'El flujo con las piezas y el tipo de datos.',
            'Qué columnas lleva la tabla.',
            'Lo que no sabe, como «por confirmar», y una verificación final.',
          ] },
      ],
      llevate: 'Por cada lugar: dónde se guardan los datos, quién accede, cuánto tiempo y en qué región. Con datos personales, minimizar y agregar antes de que salgan de su sitio. La respuesta a «¿dónde vive esto?» es un esquema con un responsable por caja.',
    },
  ],

  taller: {
    intro: 'Dos escenarios, una auditoría de un esquema y un prompt que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Finanzas. Un analista quiere que Claude Code revise un modelo de valoración. La carpeta del proyecto contiene también un archivo con claves de acceso a una fuente de datos de mercado.',
        datos: [
          ['Herramienta', 'Claude Code en el portátil del analista'],
          ['Carpeta', 'Modelo, datos de ejemplo y un archivo con claves'],
          ['Política', 'Las claves no pueden salir de la empresa'],
          ['Plan', 'Claude Enterprise de la empresa (planes comerciales)'],
        ],
        o: [
          ['Dejarlo así: como Claude Code corre en local, no pasa nada', false, 'Lo que lee y se pone en el contexto viaja a la nube de Anthropic: las claves no deben estar donde pueda leerlas.'],
          ['Sacar el archivo de claves de la carpeta de trabajo, trabajar solo con la carpeta del modelo y confirmar con TI las condiciones de retención del plan', true, 'Limita lo que puede leer y verifica dónde y cuánto tiempo se conserva lo enviado.'],
          ['Cambiar a Claude.ai gratuito para no usar el equipo local', false, 'Un plan de consumo tiene otras condiciones de uso y retención; empeora el problema.'],
        ],
        experto: 'Un programa local no es una burbuja: lo que lee se envía como contexto. Limito la carpeta, quito lo sensible y confirmo la retención del plan.' },
      { tipo: 'escenario', p: 'Escenario 2 · RR. HH. Un equipo propone montar el panel en un servidor propio alquilado a un proveedor pequeño, «para no depender de Microsoft».',
        datos: [
          ['Datos', 'Agregados de rotación y, para el cálculo, datos individuales'],
          ['Equipo', 'Sin personal de sistemas'],
          ['Alternativa', 'Power BI y Power Automate del tenant ya aprobado por TI'],
          ['Riesgo', 'Seguridad, actualizaciones y copias de seguridad'],
        ],
        o: [
          ['Aceptar: el servidor propio da más control', false, 'Más control es más responsabilidad: sin personal de sistemas, las actualizaciones y las copias quedan sin dueño.'],
          ['Rechazar y quedarse en el entorno aprobado por TI (SaaS / PaaS) salvo que haya una razón concreta, con el esquema de ubicación de datos', true, 'Menos piezas que mantener y gobierno ya existente; se justifica con el esquema.'],
          ['Hacerlo en el portátil de la analista y publicarlo por correo', false, 'Es lo que se quiere evitar: sin servidor, sin gobierno y con datos por correo.'],
        ],
        experto: 'Cuanto más abajo en SaaS-PaaS-IaaS, más trabajo y riesgo propios. Elijo el nivel más alto que cumple los requisitos y lo justifico con el esquema.' },
      { tipo: 'auditar', p: 'Auditoría · Respuesta de un compañero a seguridad sobre dónde corre su agente de consultas de empleados. Hay tres fallos.',
        lineas: [
          '«El agente corre en la nube, así que está en Europa».',
          '«Los datos no se guardan en ningún sitio, solo pasan».',
          '«Lo ejecutamos en un contenedor, así que es seguro».',
          '«Responsable: el equipo de People Analytics».',
          '«Retención: por confirmar con TI».',
        ],
        fallos: [
          [0, '«La nube» no es una región: hay que decir proveedor, región y qué se procesa dónde.', 'Indicar proveedor y región de cada pieza, comprobada en la documentación y el contrato.'],
          [1, 'Los datos siempre quedan en algún sitio (registros, historial, contenedor); la documentación suele indicar plazos.', 'Listar dónde quedan registros y copias y por cuánto tiempo.'],
          [2, 'Un contenedor aísla el programa, no decide qué datos entran ni quién accede.', 'Controlar los datos de entrada y el acceso; el contenedor es una capa más.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora esta pregunta a Claude para entender dónde se ejecuta una herramienta.',
        original: '¿Es seguro usar Claude Code con mis archivos?',
        modelo: 'Actúa como asesor de seguridad.\nCONTEXTO: uso Claude Code en mi portátil de trabajo, con Claude Enterprise de mi empresa, para ayudarme con un script sobre datos de ejemplo.\nTAREA: dime qué corre en mi equipo, qué se envía a la nube de Anthropic y qué se guarda en mi disco.\nFORMATO: tres listas cortas.\nLÍMITES: cita solo lo que figure en la documentación oficial de Anthropic y marca «por confirmar» lo demás.\nVERIFICACIÓN: indica en qué página oficial puedo comprobar cada punto.',
        mira: [
          'Rol y plan concreto.',
          'La pregunta se reparte en tres: qué corre, qué se envía y qué se guarda.',
          'Solo documentación oficial; lo demás, «por confirmar».',
          'Pide la página para verificar.',
        ] },
    ],
  },

  practica: [
    ['Haz el mapa de una herramienta que usas', 'Elige una (Claude.ai, Claude Code, Power Automate o Power BI) y escribe qué corre en tu equipo, qué en la nube, dónde quedan los datos y dónde lo puedes comprobar.', 15],
    ['Dibuja el esquema de un proceso tuyo', 'Con la plantilla: una tabla con pieza, dónde se ejecuta, datos, acceso, conservación y responsable; y una lista de preguntas abiertas para TI.', 20],
    ['Opcional: pídele a Claude un borrador con datos inventados', 'Con el prompt de la plantilla y sin datos reales; contrasta lo que dice con la documentación oficial.', 15],
  ],
  entregable: {
    titulo: 'El esquema «dónde está cada cosa» de una solución',
    enunciado: 'Elige un proceso de cualquiera de tus ámbitos (panel de rotación, informe de cartera, encuestas de un centro) y prepara su esquema de ubicación: cada pieza, dónde se ejecuta, qué datos tiene, quién accede, cuánto tiempo se conservan, quién responde y las preguntas abiertas para TI, con una explicación de tres frases para dirección.',
    entrega: [
      'La tabla con todas las piezas y las cuatro preguntas de seguridad por cada una.',
      'Qué cambia si los datos son personales y cómo los minimizas.',
      'Las preguntas abiertas para TI y para el proveedor.',
      'La explicación a dirección en tres frases.',
    ],
    rubrica: [
      ['Lugares', 'Dice «en la nube» sin más.', 'Nombra proveedor y tipo de lugar de cada pieza.', 'Y distingue qué corre en local y qué envía contexto a la nube.'],
      ['Datos', 'No dice dónde quedan.', 'Dónde se guardan, quién accede y cuánto tiempo.', 'Y minimiza y agrega antes de que salgan del origen.'],
      ['Honestidad', 'Afirma lo que no sabe.', 'Marca lo que está por confirmar.', 'Y cita la fuente oficial de cada dato concreto.'],
      ['Comunicación', 'Solo texto técnico.', 'Una hoja entendible por seguridad.', 'Y una versión de tres frases para dirección.'],
    ],
    revisar: 'Actúa como responsable de seguridad que revisa una propuesta antes de aprobarla. Evalúa el esquema con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<esquema>\n[pega aquí el esquema completo, las preguntas abiertas y la explicación a dirección]\n</esquema>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿qué le preguntarías a TI antes de aprobarlo?\nNo rediseñes la solución: señala.',
  },

  errores: [
    ['Decir «está en la nube» como si fuera un lugar.', 'Decir proveedor, región y qué pieza.'],
    ['Creer que un programa local no manda nada fuera.', 'Mirar qué se envía como contexto al modelo y limitar la carpeta y los datos.'],
    ['Dar por hecho dónde se procesa o cuánto se conserva.', 'Comprobarlo en la documentación oficial y el contrato, y anotar la fecha.'],
    ['Montar la solución en un portátil o una cuenta personal.', 'Entorno de la empresa, cuenta de servicio y responsable.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te preguntan dónde vive una solución', frase: 'Pieza por pieza: dónde corre, dónde quedan los datos, quién accede y cuánto tiempo.', evita: '«Está en la nube».' },
      { cuando: 'Usas una herramienta local con IA', frase: 'El programa corre aquí, pero lo que lee se envía al modelo como contexto.', evita: '«Es local, no sale nada».' },
      { cuando: 'Hay datos de personas', frase: 'Agregar o seudonimizar antes de salir del origen, y consultar al delegado de protección de datos.', evita: 'Pegar la exportación entera «por probar».' },
      { cuando: 'No sabes un dato del esquema', frase: 'Por confirmar con TI; esto es lo que he comprobado y esta es la fuente.', evita: 'Rellenar la casilla con una suposición.' },
    ],
    ejemplos: [
      ['«Mis datos están seguros porque está en la nube».', '«Los datos están en la región X del proveedor Y, con acceso para estos roles y conservación de Z».', 'cambias una impresión por algo que se puede comprobar.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un script de Python que corre en tu portátil llama a la API de Claude con un texto. ¿Dónde se ejecuta cada cosa?',
        o: [['Todo en tu portátil, incluido el modelo', false, 'El modelo no corre en tu equipo.'], ['El script en tu portátil; el modelo, en la nube de Anthropic, y el texto viaja hasta allí', true, 'Es la separación de lugar que hay que tener clara.'], ['Todo en la nube porque usa una API', false, 'Tu script corre donde tú lo ejecutes.']] },
      { tipo: 'detectar', p: '¿Qué línea del esquema de un panel de personas es un riesgo?',
        lineas: ['Script en un servidor de TI con cuenta de servicio.', 'Exportación en una carpeta de la empresa con permisos definidos.', 'Informe con el nombre de cada persona que se ha ido.', 'Responsable anotado en cada caja.'],
        fallo: 2, porque: 'Datos individuales en un informe de muchos lectores.', arreglo: 'Publicar solo agregados con un mínimo de personas por grupo.' },
    ],
  },
  chuleta: {
    titulo: 'Dónde se ejecuta cada cosa',
    puntos: [
      'Local = tu equipo; servidor = siempre encendido y atiende peticiones; nube = servidores de un proveedor que alquilas (SaaS, PaaS, IaaS); contenedor = caja aislada.',
      'El modelo de Claude corre siempre en la nube de Anthropic; Claude Code corre en local pero envía el contexto que lee.',
      'Por cada pieza: dónde se guardan los datos, quién accede, cuánto tiempo y quién responde. Con datos personales, minimizar y agregar.',
    ],
    plantilla: 'Esquema «dónde está cada cosa»',
  },
  entrevista: [
    ['Un cliente te pregunta «¿dónde vive la solución que propones?». ¿Cómo respondes?',
     'Con un esquema, no con una frase: cada pieza con dónde se ejecuta (equipo, servidor de TI, nube de Microsoft, nube de Anthropic), dónde se guardan sus datos y en qué región, si son individuales o agregados, quién accede, cuánto tiempo se conservan y quién responde de ella. Lo que no sé lo dejo como pregunta abierta para TI, no lo supongo. Y propongo la variante que menos datos personales mueve.',
     'Que contestes con una estructura y con honestidad sobre lo desconocido.'],
    ['Claude Code corre en local. ¿Significa que mis archivos no salen del equipo?',
     'No. El programa y los comandos se ejecutan en el equipo, pero para que el modelo conteste se envía por la red lo que escribes y el contexto que reúne, como el contenido de los archivos que lee. Por eso limito la carpeta de trabajo, saco lo sensible, reviso los permisos y confirmo la retención del plan de la empresa en la documentación oficial.',
     'Que no confundas dónde corre el programa con dónde se procesan los datos.'],
    ['¿Qué diferencia hay entre SaaS, PaaS e IaaS y por qué importa?',
     'Es cuánto te da hecho el proveedor. En SaaS usas una aplicación terminada; en PaaS pones tu programa en su plataforma; en IaaS alquilas la infraestructura y tú instalas y mantienes el resto. Cuanto más abajo, más control y más responsabilidad de seguridad y mantenimiento. Elijo el nivel más alto que cumple los requisitos y lo justifico en el esquema.',
     'Criterio de arquitectura y de reparto de responsabilidades (NIST SP 800-145).'],
    ['¿Qué cambia cuando los datos son personales?',
     'Hay que tener base jurídica y finalidad, minimizar y agregar o seudonimizar antes de que salgan de su sitio, consultar al delegado de protección de datos y no enviar nada a un lugar sin contrato. Documento dónde se guardan, quién accede y cuánto tiempo, y lo contrasto con la documentación oficial del proveedor y con la configuración de la empresa.',
     'Madurez en protección de datos, sin dogmas ni atajos.'],
  ],
  esencial: {
    resumen: [
      'Local es tu equipo; un servidor es un ordenador siempre encendido que atiende peticiones; la nube son servidores de un proveedor que alquilas (SaaS, PaaS o IaaS según NIST); un contenedor es una caja aislada.',
      'Los datos están donde se guardan, no donde los miras: un archivo en SharePoint está en la nube aunque lo veas en tu pantalla.',
      'El modelo de Claude corre en la nube de Anthropic. Claude Code corre en tu equipo, pero envía como contexto lo que escribes y lee; la ejecución de código usa un contenedor aislado de Anthropic; Power Automate corre en la nube de Microsoft.',
      'Por cada pieza, seguridad pregunta dónde se guardan los datos, quién accede, cuánto tiempo y en qué región; con datos personales, minimizar y agregar antes de que salgan.',
      'Se contesta con un esquema «dónde está cada cosa», con lo desconocido como pregunta abierta, y se comprueba en la documentación oficial y en tu tenant.',
    ],
    tabla: { titulo: 'Qué lugar elegir según lo que necesitas', cab: ['Si…', 'Lugar', 'Ojo con'], filas: [
      ['Pruebas con datos inventados o un cálculo puntual', 'Tu equipo (local)', 'No dejes datos de personas en el equipo ni en una nube personal'],
      ['Compartir un informe con varias personas', 'Nube de la empresa (SaaS) con permisos', 'Quién accede y región del tenant'],
      ['Un proceso que se repite solo', 'Flujo en la nube o servidor de TI con cuenta de servicio', 'Responsable, retención y registros'],
      ['Hablar con el modelo desde tu programa', 'Tu programa donde lo apruebe TI + API del modelo en la nube', 'Qué datos viajan y las condiciones del plan'],
      ['Ejecutar código que Claude escribe', 'Contenedor aislado', 'Sin internet; datos del contenedor retenidos hasta 30 días según la documentación'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'chat', nombre: 'Esquema «dónde está cada cosa»', uso: 'Para que Claude prepare el borrador del esquema de ubicación de una solución antes de hablar con TI.',
        texto: 'Eres un arquitecto de soluciones que prepara una propuesta para seguridad y TI de [tu empresa].\n\nCONTEXTO: [qué hace la solución y para quién]. Flujo previsto: [origen] → [script o herramienta] → [destino o informe]. Datos: [inventados / agregados / individuales].\n\nTAREA: produce una tabla con estas columnas: pieza, dónde se ejecuta (equipo, servidor de TI, nube de Microsoft, nube de Anthropic, otro), dónde se guardan los datos, qué datos (individuales o agregados), quién accede, cuánto tiempo se conservan y quién es el responsable.\n\nFORMATO: una tabla y, debajo, una lista de «preguntas abiertas para TI».\n\nLÍMITES: no supongas regiones, plazos ni permisos que no te haya dado; escribe «por confirmar». Propón la alternativa con menos datos personales.\n\nVERIFICACIÓN: al final, tres comprobaciones que haré yo contra la documentación oficial y la configuración de mi empresa.' },
      { tipo: 'Lista', secundaria: true, nombre: 'Las cuatro preguntas de seguridad por cada lugar', uso: 'Para revisar cada pieza de una solución antes de la reunión con TI.',
        texto: '[ ] ¿Dónde se guardan los datos? (proveedor, país o región)\n[ ] ¿Quién accede? (personas, cuentas de servicio, proveedor)\n[ ] ¿Cuánto tiempo se conservan y qué pasa al terminar? (plazo, borrado)\n[ ] ¿Qué datos entran? (individuales o agregados; ¿hace falta enviar tanto?)\n[ ] ¿Quién es responsable de esta pieza?\n[ ] ¿Qué he confirmado en la documentación oficial y qué queda por confirmar? (fecha)' },
      { tipo: 'Lista', secundaria: true, nombre: 'Si los datos son personales', uso: 'Para endurecer cualquier esquema que toque datos de personas.',
        texto: '[ ] Finalidad y base jurídica definidas\n[ ] Se envía solo lo imprescindible (agregar o seudonimizar antes de salir del origen)\n[ ] Nada en equipos o nubes personales\n[ ] Delegado de protección de datos consultado antes de pasar a producción\n[ ] Contrato y condiciones del plan del proveedor revisados (retención, uso para entrenar)\n[ ] Pruebas con datos inventados antes de usar datos reales' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre un servidor y la nube?', 'Un servidor es un ordenador siempre encendido que atiende peticiones, y puede ser tuyo; la nube son servidores de un proveedor que alquilas y usas a demanda.'],
    ['¿Qué significan SaaS, PaaS e IaaS?', 'Aplicación ya hecha, plataforma donde pones tu programa e infraestructura que alquilas; cuanto más abajo, más control y más responsabilidad.'],
    ['Claude Code corre en tu equipo. ¿Qué sale de él?', 'Lo que escribes y el contexto que reúne (por ejemplo, el contenido de los archivos que lee), que se envía al modelo en la nube de Anthropic.'],
    ['¿Qué cuatro preguntas hace seguridad por cada lugar?', 'Dónde se guardan los datos, quién accede, cuánto tiempo se conservan y en qué región; y quién es responsable.'],
    ['¿Cómo contestas a «¿dónde vive esto?»', 'Con un esquema pieza por pieza, con lo desconocido como pregunta abierta y verificado en la documentación oficial.'],
  ],
  masAlla: [
    ['Regiones y residencia', 'Muchos proveedores permiten elegir región, pero que una pieza esté en la UE no garantiza que todo el procesamiento lo esté. Se confirma en el contrato y la documentación de cada proveedor. Lo verás de nuevo en 13.7.'],
    ['Contenedores en tu equipo', 'Un contenedor también puede ejecutarse en tu propio ordenador o servidor, no solo en la nube. Se usa para repetir el mismo entorno en cualquier sitio; la documentación de Claude Code habla de «dev containers» como una capa extra de aislamiento.'],
    ['Verificar siempre', 'Plazos de conservación, regiones, planes y nombres de producto cambian. Contrasta con la documentación oficial y con la configuración de tu tenant, y anota la fecha de la comprobación.'],
  ],
  glosario: [
    ['Local', 'Se ejecuta en tu propio ordenador.'],
    ['Servidor', 'Ordenador siempre encendido que atiende peticiones de otros.'],
    ['Nube (cloud)', 'Servidores y servicios de un proveedor que se usan por red y a demanda, según el uso.'],
    ['SaaS, PaaS, IaaS', 'Aplicación ya hecha, plataforma donde pones tu programa e infraestructura alquilada (NIST SP 800-145).'],
    ['Contenedor (container)', 'Caja aislada donde se ejecuta un programa sin tocar el resto del ordenador.'],
    ['Residencia de datos', 'Lugar físico y legal donde se guardan y procesan los datos.'],
  ],
  fuentes: [
    ['NIST SP 800-145 · The NIST Definition of Cloud Computing', 'https://csrc.nist.gov/pubs/sp/800/145/final'],
    ['Claude Code · Data usage', 'https://code.claude.com/docs/en/data-usage'],
    ['Claude Code · Security', 'https://code.claude.com/docs/en/security'],
    ['Claude Platform Docs · Code execution tool', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool'],
    ['Claude Help Center · What are artifacts and how do I use them?', 'https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them'],
    ['Microsoft Learn · What is Power Automate? (tipos de flujos)', 'https://learn.microsoft.com/en-us/power-automate/flow-types'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
  ],
};
