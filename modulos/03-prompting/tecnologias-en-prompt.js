// Pilar 03, lección "Pedir tecnologías con criterio: prompts para construir" (formato v2)
// Caso: llevar los KPI del Copiloto a Power BI con medidas DAX fieles a CLAUDE.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso, promptComentado } = window.Piezas;

  // Ejemplo resuelto: una petición de construcción que parte de la exportación de People Connect
  const COMENTADO = {
    titulo: 'Un Excel por responsable, cada lunes, desde People Connect',
    encargo: 'Cada lunes paso dos horas partiendo la exportación de ausencias de People Connect en un Excel para cada responsable. ¿Se puede automatizar?',
    planteamiento: [
      '<span class="text-white">¿Qué usa el destinatario?</span> Los responsables viven en Excel. La tecnología la decide el usuario final, no lo que a mí me parezca más moderno.',
      '<span class="text-white">¿Qué puedo tocar?</span> La exportación que yo descargo de People Connect. Conectarse directamente al SAP exige permisos de IT: no lo doy por hecho, lo dejo como fase 2.',
      '<span class="text-white">¿Cómo sé que está terminado?</span> Con una cifra de control: la suma de todos los Excel debe ser igual al total de la exportación.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que un responsable reciba datos de otro equipo. Eso se comprueba, no se supone.',
    ],
    partes: [
      {
        etiqueta: 'Objetivo y usuario',
        texto: 'Objetivo: que cada responsable reciba cada lunes un Excel con las ausencias de su equipo de la semana anterior, para revisarlas. Hoy lo hago a mano partiendo la exportación de People Connect (nuestro SAP de RR. HH.) y me cuesta dos horas.',
        por: 'Quién lo usa y para qué, más el coste actual (dos horas): eso justifica el proyecto y orienta el diseño hacia lo que el responsable necesita revisar, no hacia un informe bonito.',
      },
      {
        etiqueta: 'Tecnología y por qué',
        texto: 'Tecnología: un script de Python con pandas y openpyxl, que lea el archivo que descargo de People Connect y genere un .xlsx por responsable.\nMotivo: los responsables trabajan en Excel y no quiero instalar nada nuevo en sus equipos.',
        por: 'Si no la dices, Claude podría proponerte una web o un panel. Nombrar las librerías (pandas para partir, openpyxl para escribir Excel con formato) acota la solución a lo que ya funciona en tu portátil.',
      },
      {
        etiqueta: 'Restricciones del entorno real',
        texto: 'Restricciones:\n- Nada de conectarse a People Connect ni a su API: solo leer el archivo exportado de la carpeta entrada/.\n- Cada Excel solo contiene personas del equipo de ese responsable.\n- No envíes correos: deja los archivos en salida/AAAA-MM-DD/ y yo los reviso antes de enviarlos.\n- Trabaja con datos/ficticios/ausencias_people_connect.csv hasta que yo lo apruebe.',
        por: 'Son las reglas que Claude no puede adivinar: sin acceso directo al SAP, sin mezclar equipos, sin envíos automáticos y con datos ficticios primero. Cada una protege de un error caro (de seguridad, de privacidad o de reputación).',
      },
      {
        etiqueta: 'Cuándo está terminado',
        texto: 'Terminado cuando:\n- La suma de filas de todos los Excel es igual al número de filas de la exportación.\n- Ninguna persona aparece en el Excel de un responsable que no es el suyo (compruébalo con un test).\n- Se ejecuta con un solo comando: python src/ausencias_semanales.py',
        por: 'Pruebas concretas en lugar de “que funcione bien”. La cifra de control detecta filas perdidas; el test de equipos detecta fugas de datos. Son tu criterio de aceptación.',
      },
      {
        etiqueta: 'Plan antes que código',
        texto: 'Antes de escribir código, enséñame el plan: qué columnas de la exportación usarás para saber el responsable de cada persona, cómo se llamarán los archivos y qué tests escribirás.',
        por: 'Revisar el plan cuesta dos minutos; rehacer el código, una tarde. Además, la pregunta “qué columna indica el responsable” suele destapar el problema real: en People Connect puede haber más de una (responsable directo y funcional).',
      },
    ],
    descartado: '“Conéctate a People Connect y automatiza el envío de ausencias a los responsables.” Pide acceso a un sistema crítico sin autorización de IT y envíos sin revisión humana. Primero se demuestra el valor con la exportación; la conexión directa (por ejemplo, con un MCP aprobado por IT) es una fase 2 con su propio permiso.',
    cierre: 'Este es el patrón para cualquier automatización con People Connect: exportación → script → revisión humana → envío. Cuando funcione con datos ficticios, pide a IT el visto bueno antes de usarlo con datos reales.',
  };

  const PIEZAS_PETICION = [
    { id: 'objetivo', donde: 'Objetivo y usuario', ruta: 'qué problema resuelve y para quién', quien: '“Que dirección vea la rotación mensual en el portal que ya usa.”', cuando: 'Sin esto, Claude elige la solución más genérica.' },
    { id: 'stack', donde: 'Tecnología y por qué', ruta: 'Power BI, Excel, Python, Streamlit…', quien: 'La eliges tú, con su motivo.', cuando: 'Si no la dices, Claude elegirá una que quizá tu empresa no admite. La sección Tecnologías te ayuda a decidir.' },
    { id: 'restricciones', donde: 'Restricciones', ruta: 'datos personales, entorno, permisos', quien: '“Sin servidores nuevos; datos solo agregados.”', cuando: 'Las del entorno real de la empresa, que Claude no puede adivinar.' },
    { id: 'hecho', donde: 'Cuándo está terminado', ruta: 'cómo se comprueba', quien: '“La rotación de marzo coincide con el cálculo en Python.”', cuando: 'Una prueba concreta, no “que funcione bien”.' },
    { id: 'plan', donde: 'Plan antes que código', ruta: '“enséñame el plan antes de escribir”', quien: 'Apruebas el diseño cuando cambiarlo es gratis.', cuando: 'Lo practicaste en el scaffolding: vale para todo lo que se construye.' },
  ];

  const PETICION = `Objetivo: que el comité de dirección vea la rotación voluntaria mensual por departamento
en Power BI, que es la herramienta que ya usa.

Tecnología: Power BI con medidas DAX, alimentado por CSV que genera nuestro pipeline de Python.
Motivo: es el estándar de la empresa y no requiere instalar nada nuevo.

Restricciones:
- Los CSV para Power BI solo llevan datos agregados o identificadores, nunca nombres.
- Las medidas deben seguir exactamente las definiciones de KPI de CLAUDE.md.

Terminado cuando:
- La rotación voluntaria de marzo de 2025 en Power BI coincide con la que calcula src/kpis.py.

Antes de escribir nada, enséñame el plan: qué tablas generarás, con qué columnas,
y qué medidas DAX escribirás.`;

  window.LECCIONES['prompting/tecnologias-en-prompt'] = {
    html: () => `
      ${encargo({
        cita: 'Le pedí a Claude “un dashboard de rotación” y me hizo una página web con gráficos. Precioso. Pero en mi empresa todo está en Power BI y nadie va a abrir una web suelta.',
        quien: 'Tú, descubriendo que la tecnología también se pide.',
        texto: 'Cuando pides que Claude construya algo, el prompt es una especificación. Si no dices qué tecnología, para quién y cómo se comprueba, Claude elige por ti, y elegirá algo razonable en general pero quizá inútil en tu empresa. Un arquitecto especifica: objetivo, tecnología con su porqué, restricciones del entorno y una prueba de “terminado”.',
      })}

      <section class="space-y-4">
        ${apartado('Las cinco piezas de una petición de construcción')}
        ${dondeVa(PIEZAS_PETICION, ['stack', 'hecho'], `<span class="text-white">No hace falta ser experto en cada tecnología</span>, sino saber elegir. Para eso está la sección <a href="#tecnologias" class="text-senal underline underline-offset-4">Tecnologías</a>: qué es cada una, cuándo usarla y cómo pedirla. Por ejemplo, <a href="#tecnologias/pandas" class="text-senal underline underline-offset-4">pandas</a> o <a href="#tecnologias/streamlit" class="text-senal underline underline-offset-4">Streamlit</a>.`)}
      </section>

      <section class="space-y-4">
        ${apartado('Así lo haría yo: una automatización real con People Connect')}
        ${promptComentado(COMENTADO)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿qué tecnología para cada entrega?')}
        ${decide({
          id: 'tecnologia',
          titulo: 'Cinco entregas del Copiloto',
          opciones: { powerbi: 'Power BI', excel: 'Excel', streamlit: 'Streamlit (web en Python)', script: 'Script de Python' },
          casos: [
            { s: 'El panel mensual de rotación que consulta dirección en el portal corporativo.', ok: 'powerbi', por: 'Ya es el estándar de la empresa: la mejor tecnología es la que tu usuario ya usa.' },
            { s: 'Que cada mando reciba los datos de su equipo para revisarlos y comentarlos.', ok: 'excel', por: 'Los mandos trabajan en Excel: pueden filtrar, comentar y devolver el archivo sin aprender nada.' },
            { s: 'Una demo interactiva del análisis de comentarios para la reunión del jueves.', ok: 'streamlit', por: 'Un prototipo web en Python en horas, reutilizando tu código. Para enseñar una idea, no para producción.' },
            { s: 'Que el cierre se ejecute solo el día 2 de cada mes.', ok: 'script', por: 'Automatización sin interfaz: un script de Python programado.' },
            { s: 'Una herramienta interna para que tu equipo suba la exportación y vea los errores de calidad.', ok: 'streamlit', por: 'Una pequeña aplicación interna en Python, sin desarrollar una web completa.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Del Copiloto a Power BI, con una prueba de “terminado”',
        tiempo: '40 min',
        donde: 'En people-analytics con Claude Code; el último paso, en Power BI Desktop (gratuito en Windows).',
        pasos: [
          { t: 'Lanza la petición completa y pide el plan', detalle: 'Copia la plantilla de petición de abajo en Claude Code.', espera: 'Claude te enseña el plan: tablas, columnas y medidas. Revísalo y pide cambios si algo no encaja con cómo trabajáis.' },
          { t: 'Aprueba y genera las tablas', copiar: 'Plan aprobado. Genera las tablas en salidas/powerbi/ con un script src/exportar_powerbi.py, a partir de los datos ficticios.', espera: 'Varios CSV en salidas/powerbi/, sin nombres, generados por un script que podrás ejecutar cada mes.' },
          { t: 'Escribe las medidas DAX', copiar: 'Escribe en docs/medidas_dax.md las medidas DAX de plantilla media, bajas voluntarias y rotación voluntaria mensual, siguiendo exactamente las definiciones de CLAUDE.md, con un comentario que explique cada una.', espera: 'Tres medidas comentadas, fieles a tus definiciones.' },
          { t: 'Calcula la cifra de control con Python', copiar: 'Calcula con src/kpis.py la rotación voluntaria de marzo de 2025 del departamento con más plantilla y dime el valor, la plantilla media y las bajas.', espera: 'Tres cifras de control. Apúntalas.' },
          { t: 'Comprueba en Power BI', detalle: 'En Power BI Desktop: carga los CSV de salidas/powerbi/, crea las medidas de docs/medidas_dax.md y filtra marzo de 2025 y ese departamento.', espera: 'Power BI muestra exactamente las mismas cifras que Python. Si no coinciden, pídele a Claude que encuentre la diferencia: suele ser cómo se cuenta la plantilla del último día.' },
        ],
      })}

      ${plantilla('Plantilla: petición de construcción', PETICION)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Dos implementaciones, una definición:</span> el KPI existe en Python y en DAX. La única forma de que no diverjan es que ambas salgan de las definiciones de CLAUDE.md y que una prueba compare sus resultados cada mes.</p>
        <p><span class="text-white">La tecnología la decide el usuario final,</span> no la moda: lo que ya usa dirección (Power BI), lo que manejan los mandos (Excel). Las tecnologías nuevas se proponen cuando resuelven algo que las de siempre no pueden.</p>
      `)}

      ${hazloAhora({
        minutos: 15,
        texto: 'Piensa en algo que te gustaría automatizar en tu trabajo y escribe la petición con las cinco piezas, sin lanzarla todavía. Sobre todo: qué tecnología encaja en tu empresa (y por qué) y cómo sabrás que está terminado.',
        entregable: 'una especificación lista para tu próximo proyecto, que puedes enseñar a tu responsable antes de construir nada.',
      })}

      ${versionCliente('Las propuestas que se ganan hablan la tecnología del cliente: “tu panel seguirá en Power BI, alimentado automáticamente”. La especificación con prueba de terminado es, además, tu criterio de aceptación: el proyecto se da por entregado cuando las cifras coinciden.')}

      ${piezaInsignia('El Copiloto alimenta Power BI: tablas generadas por script, medidas DAX fieles a CLAUDE.md y una cifra de control que comprueba que Python y Power BI calculan lo mismo.')}

      ${repaso([
        { p: '¿Cuáles son las cinco piezas de una petición de construcción?', r: 'Objetivo y usuario, tecnología y su porqué, restricciones del entorno, cuándo está terminado y plan antes del código.' },
        { p: '¿Qué pasa si no dices la tecnología?', r: 'Claude elige una razonable en general, pero quizá inútil en tu empresa (una web cuando todo está en Power BI).' },
        { p: '¿Cómo te aseguras de que el KPI en Power BI y en Python no diverjan?', r: 'Ambos siguen las definiciones de CLAUDE.md y una cifra de control compara sus resultados.' },
      ])}

      ${fuente('práctica de especificación basada en la guía oficial “Prompting best practices” (ser claro y directo, pedir explícitamente lo que se quiere) y en las lecciones de scaffolding de esta academia.')}
    `,
  };
})();
