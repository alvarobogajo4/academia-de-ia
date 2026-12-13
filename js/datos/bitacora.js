// Bitácora del proyecto: cómo empezamos y qué vamos incorporando.
// Regla: al cerrar cada paso, se añade una entrada AL FINAL de la lista.
// Campos: fecha, titulo, hicimos (lista), porque, concepto (lo aprendido), pilar (opcional)

const BITACORA = [
  {
    fecha: '2026-11-15', titulo: 'Día cero de la academia',
    hicimos: [
      'Escribimos CLAUDE.md con las reglas del proyecto, entre ellas la "Magia Explicada".',
      'Creamos las carpetas: js, modulos, laboratorio, assets y docs.',
      'Montamos index.html con un menú de 6 pilares.',
    ],
    porque: 'Antes de construir hay que decidir dónde va cada cosa y qué reglas sigue Claude.',
    concepto: 'CLAUDE.md y scaffolding', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-15', titulo: 'Primer pilar completo',
    hicimos: [
      'Consultamos la documentación oficial de Claude Code y anotamos las fuentes en docs/fuentes.md.',
      'Construimos el pilar 01 con el caso de RR. HH., un generador de CLAUDE.md y un test.',
      'El progreso se guarda en el navegador.',
    ],
    porque: 'Un pilar terminado de verdad sirve de modelo para todos los demás.',
    concepto: 'Contrastar con fuentes oficiales', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-15', titulo: 'Temario completo y decisiones de arquitecto',
    hicimos: [
      'Separamos el temario (datos) de la navegación (lógica).',
      'Añadimos las 4 decisiones de arquitecto: comandos, subagente/skill/MCP, memoria y permisos.',
      'Revisamos las herramientas instaladas: frontend-design, Playwright y skill-creator.',
    ],
    porque: 'Los datos cambian más que la lógica; tenerlos aparte evita romper la web al ampliar el temario.',
    concepto: 'Separar datos y lógica',
  },
  {
    fecha: '2026-11-16', titulo: 'Ver la web de verdad',
    hicimos: [
      'Conectamos Playwright y servimos la web con un servidor local.',
      'Las capturas destaparon fallos invisibles en el código: texto cortado y barras de desplazamiento claras.',
      'Descubrimos la caché del navegador (se soluciona con Ctrl+F5).',
    ],
    porque: 'El código puede ser correcto y la pantalla estar mal. Hay que mirar el resultado.',
    concepto: 'Verificar en el navegador real', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Diseño "Sala de control"',
    hicimos: [
      'Usamos la skill frontend-design para planificar el diseño antes de programarlo.',
      'Definimos tokens: cada color comunica un estado (cian disponible, ámbar decisión, verde completado).',
      'Creamos el mapa del sistema de la portada.',
    ],
    porque: 'Un diseño con reglas se mantiene coherente aunque crezca a cien páginas.',
    concepto: 'Tokens de diseño y skills', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Estructura de máster',
    hicimos: [
      'Pasamos a una página por lección, cada una en su propio archivo, con menú desplegable por pilar.',
      'Creamos las piezas compartidas para las lecciones: encargo, por qué/cuándo, práctica, reto y test.',
      'Nuevas secciones: Tecnologías, Mis proyectos, Mi progreso, Chuleta y esta Bitácora.',
    ],
    porque: 'Un archivo por lección permite que el comando /nuevo-modulo cree lecciones sin tocar las existentes.',
    concepto: 'Arquitectura de la información',
  },
  {
    fecha: '2026-11-17', titulo: 'Primer comando: /nuevo-modulo',
    hicimos: [
      'Añadimos a CLAUDE.md el objetivo final (formar a un arquitecto de IA capaz de montar grandes proyectos) y la forma de pensar en cada paso.',
      'Creamos .claude/skills/nuevo-modulo/SKILL.md: 7 pasos fijos para crear cualquier lección, verificación incluida.',
      'Lo configuramos para que solo lo lance el usuario (disable-model-invocation: true), porque crea archivos y cambia la web.',
      'Lo estrenamos con la lección “Comandos personalizados”: simulador de decisiones, anatomía de un comando y constructor.',
      'La prueba automática destapó un fallo: el aviso de riesgo no reconocía “envía” por la tilde. Se corrigió antes de entregar.',
    ],
    porque: 'Quedan 25 lecciones y cada una exige los mismos pasos. Un comando convierte el proceso en algo que no depende de la memoria.',
    concepto: 'Comandos personalizados', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Lección: crear tu primera skill',
    hicimos: [
      'Seguimos la receta de /nuevo-modulo para la lección 3 del pilar 04.',
      'Contrastamos con la documentación oficial cómo carga Claude una skill por capas (unos 100 tokens la descripción, menos de 5.000 las instrucciones, nada los archivos de apoyo hasta que se usan).',
      'Prácticas: simulador de carga por capas y test “¿se activaría la skill?” con el método de valoración de un family office.',
    ],
    porque: 'Comando y skill se parecen por fuera, pero se deciden distinto: el comando lo lanzas tú y la skill la abre Claude cuando encaja con la descripción.',
    concepto: 'Skills y carga por capas', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Recorrido completo de skills',
    hicimos: [
      'Ampliamos el temario: de “crear una skill” a todo su ciclo de vida: buscar, auditar, acotar, probar, usar en agentes y empaquetar.',
      'Dos nuevas decisiones de arquitecto: “Instalar, adaptar o escribir la tuya” (pilar 04) y “Equipar a tus agentes con skills” (pilar 05).',
      'Cada lección pendiente muestra ya su objetivo, para ver el plan completo.',
    ],
    porque: 'Un arquitecto no solo fabrica piezas: sabe encontrarlas, juzgarlas, limitarlas y decidir a qué agente dárselas y cuándo cargarlas.',
    concepto: 'Ciclo de vida de una skill', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Bloque de skills completo, con caso real',
    hicimos: [
      'Auditamos los plugins de finanzas instalados con claude plugin details: ninguno ejecuta código, pero equity-research añade ~1.483 tokens a cada mensaje, initiating-coverage tiene 783 líneas y dos skills están duplicadas en dos plugins.',
      'Construimos 4 lecciones con ese caso como hilo: encontrar skills (escalera de confianza y lectura de fichas), auditar (inspector de plugins con un hook que filtra datos), acotar (doctor de descripciones y skill monstruo) y probar (constructor de evaluaciones).',
      'Todo contrastado con la documentación oficial: marketplaces, seguridad de plugins y buenas prácticas de autoría.',
    ],
    porque: 'Enseñar con datos medidos en tu propio equipo convierte la teoría en criterio: ahora sabes qué cuesta y qué hace cada cosa que tienes instalada.',
    concepto: 'Auditar antes de confiar', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-17', titulo: 'Evaluación de skills y skills en agentes',
    hicimos: [
      'Evaluación del bloque de skills: 8 situaciones reales que mezclan crear, buscar, auditar, acotar y probar.',
      'Lección “Equipar a tus agentes con skills” (pilar 05): precargar (“en el prompt inicial”), bajo demanda (“poco a poco”) o sin skills, con una calculadora de coste para un equipo que criba 300 currículums.',
      'Auditamos el agente real market-researcher: carga sus skills bajo demanda, pero su lista de herramientas no incluye Skill, y según la documentación así no podría usarlas. Queda marcado “a comprobar”.',
    ],
    porque: 'La pregunta “¿en el prompt inicial o poco a poco?” tiene respuesta de arquitecto: precarga lo que el agente usa siempre y deja bajo demanda lo ocasional. Se mide en tokens por ejecución, es decir, en margen.',
    concepto: 'Equipaje de los agentes', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-17', titulo: 'Fundamentos del pilar 05 y limpieza de plugins',
    hicimos: [
      'Desactivamos market-researcher (no desinstalado: reversible). Fin de las skills duplicadas y unos 839 tokens menos en cada mensaje.',
      'Lección “Qué es un agente”: modelo + herramientas + bucle (reunir contexto, actuar, verificar), con la traza real de cómo se creó la lección de comandos, incluido el fallo de la tilde.',
      'Lección “Subagentes y contexto aislado”: simulador de cómo se llena el contexto al analizar decenas de empresas, qué recibe un subagente al arrancar y un doctor de encargos autosuficientes.',
      'Corregimos la chuleta: en versiones recientes, /agents ya no abre un asistente.',
    ],
    porque: 'La lección de equipar agentes con skills necesitaba sus cimientos. Y la documentación cambia: revisarla destapó un dato desactualizado en nuestra propia chuleta.',
    concepto: 'El bucle agéntico y el contexto aislado', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-17', titulo: 'La decisión central: subagente, skill o MCP',
    hicimos: [
      'Lección síntesis de los pilares 04 y 05, basada en la guía oficial “Extend Claude Code”.',
      'Asistente de decisión: cinco preguntas en orden de arquitecto (primero lo que no puede fallar) que llevan a la pieza correcta.',
      'Diseño de sistema: las 8 necesidades de un análisis semanal de 100 empresas, que al resolverse dibujan el plano de arquitectura por capas.',
      'Comparativas oficiales, coste de contexto por pieza, señales para ir añadiendo piezas y el mapa de piezas de esta propia academia.',
    ],
    porque: 'Es la decisión que más repetirás como arquitecto: descomponer un problema en necesidades y dar a cada una la pieza que la resuelve mejor.',
    concepto: 'Asignar cada necesidad a su pieza', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-17', titulo: 'Primer automatismo: el hook verificar-js',
    hicimos: [
      'Creamos un hook PostToolUse (.claude/settings.json) que, tras cada edición de un archivo .js, ejecuta node --check.',
      'Lo escribimos en Node y no en bash: Node ya estaba instalado y lee JSON sin herramientas extra (no había jq).',
      'Si hay error sale con código 2, el único con el que Claude ve el mensaje y puede corregirlo. Mensaje limpio, sin trazas internas, para no gastar contexto.',
      'Prueba de extremo a extremo: un archivo roto a propósito hizo saltar el hook solo; al corregirlo, el hook calló. Archivo de prueba borrado.',
      'De paso corregimos la chuleta: /hooks es un visor de solo lectura, no un configurador.',
    ],
    porque: 'La comprobación de sintaxis dependía de acordarse. Un hook la convierte en garantía: “pon las barreras en hooks”.',
    concepto: 'Hooks: de petición a garantía', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-17', titulo: 'Lección de hooks con el caso real',
    hicimos: [
      'Lección “Hooks: reglas que se cumplen siempre” (pilar 06): los 9 eventos clave, la anatomía de verificar-js, su prueba de extremo a extremo tal como ocurrió, un simulador de códigos de salida, la decisión “falla abierta o falla cerrada” y un constructor de hooks de protección.',
      'La propia lección la verificó nuestro hook al escribirla: sin avisos.',
      'Probamos también el código que genera el constructor. Las tres primeras pruebas fallaban por culpa de la shell, que se comía las barras de las rutas de Windows. El hook bloqueaba, pero por el motivo equivocado. Con una prueba sin shell, bloquea por la razón correcta.',
    ],
    porque: 'Verificar no es ver que algo pasa, sino comprobar por qué pasa. Una protección que funciona por accidente no es una protección.',
    concepto: 'Comprobar el porqué, no solo el resultado', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-17', titulo: 'Permisos en proyectos complejos',
    hicimos: [
      'Lección de decisión de arquitecto: allow, ask y deny, el orden deny → ask → allow, dónde viven las reglas, la confianza del espacio de trabajo y los seis modos.',
      'Evaluador en vivo: editas la política y ves qué decide Claude Code para 10 acciones reales y qué regla gana. Antes de publicarlo, 22 pruebas unitarias contra los ejemplos de la documentación: 22 de 22.',
      'Defensa en capas: CLAUDE.md, permisos, hooks y sandbox, de la más blanda a la más dura.',
      'Hallazgo real: el repositorio git del equipo empieza en la carpeta de usuario completa; la confianza se guarda por la raíz del repositorio. Recomendación: un repositorio propio para cada proyecto.',
    ],
    porque: 'Una política buena reduce las preguntas a las que importan: lo rutinario, libre; lo arriesgado, con pausa; lo prohibido, imposible. Y una sola barrera nunca basta.',
    concepto: 'Política de permisos y defensa en capas', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-18', titulo: 'Aplicamos la lección: repositorio propio y política de permisos',
    hicimos: [
      'git init dentro de APP_IA: el repositorio ya no empieza en la carpeta de usuario, así que confianza, reglas e historial quedan acotados al proyecto.',
      '.gitignore para lo que no debe guardarse: capturas de prueba, ajustes personales (settings.local.json) y secretos (.env).',
      'Política en .claude/settings.json, junto al hook: libre lo rutinario (node --check, servidor local, leer git); con pregunta los commits, deshacer y tocar las propias barreras; prohibido rm -rf, push forzado y leer .env.',
      'La comprobamos con el evaluador de la propia lección: 14 de 14 casos como se esperaba.',
    ],
    porque: 'Una lección no está aprendida hasta que se aplica. Y una barrera que Claude puede quitarse solo no es una barrera: por eso editar permisos y hooks pide tu visto bueno.',
    concepto: 'Proteger las barreras', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-18', titulo: 'Primer commit y lección de memoria',
    hicimos: [
      'Primer commit del repositorio de APP_IA, con .gitattributes para unificar los saltos de línea entre Windows, Mac y Linux.',
      'Lección de decisión de arquitecto “Memoria a corto y largo plazo”: tres horizontes, el mapa de archivos de memoria, un ejercicio de “¿dónde lo guardarías?” y un simulador de qué tiene Claude en contexto tras leer, /compact y /clear.',
      'Traducción entre herramientas: CLAUDE.md, .claude/rules, AGENTS.md y las reglas de Cursor (.cursor/rules y el antiguo .cursorrules).',
      'Hallazgo real: la memoria automática se guarda por repositorio git. Con la raíz en la carpeta de usuario, todos los proyectos compartían memoria; al crear el repositorio de APP_IA copiamos sus 3 notas a la nueva carpeta para no empezar de cero.',
    ],
    porque: 'Cada cambio de infraestructura tiene efectos secundarios. Separar el repositorio era correcto, pero movía la memoria de sitio: un arquitecto busca esas consecuencias antes de que alguien las sufra.',
    concepto: 'Cada cosa en su horizonte de memoria', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-18', titulo: 'Sandbox y datos sensibles',
    hicimos: [
      'Commit de la lección de memoria: un commit por lección, para poder deshacer cada paso por separado.',
      'Lección “Sandbox y datos sensibles”: los dos muros (archivos y red), qué cubre el sandbox y qué no, un simulador de fugas con un agente nocturno de nóminas, cómo se activa, cinco trampas de configuración y los niveles de sensibilidad de los datos.',
      'Hallazgo real: en Windows nativo Claude Code no tiene sandbox (solo macOS, Linux y WSL2). Decisión consciente: la academia no maneja datos sensibles y se protege con permisos, hook y git; los proyectos con datos reales irán a WSL2 o a un contenedor.',
    ],
    porque: 'Las reglas de permisos comparan texto; el sandbox lo aplica el sistema operativo. Para un agente desatendido con datos personales es la capa que no depende de cómo se escriba el comando.',
    concepto: 'Aislamiento real y datos sensibles', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-18', titulo: 'Máster v2: aprender haciendo, con un proyecto insignia',
    hicimos: [
      'Diagnóstico como experto en aprendizaje: la v1 explicaba “sobre” Claude Code, pero no decía dónde va cada pieza ni cómo aplicarla en el trabajo.',
      'Se mantiene la estructura de 6 pilares y se le da un hilo conductor: el Copiloto de People Analytics, un proyecto grande para el trabajo real del alumno, con una pieza por pilar.',
      'Diseño “Cuaderno cálido”: fondo claro, terracota para la acción, violeta solo para las decisiones. Cambio hecho desde los tokens, sin reescribir las lecciones.',
      'Piezas nuevas de lección: dónde va esto, construimos juntos (pasos con copiar y “debe salir”), hazlo ahora en tu trabajo, plantilla, versión cliente, pieza insignia y repaso.',
      'Lección piloto reescrita: “CLAUDE.md y el prompt inicial: dónde va cada cosa”, con la respuesta oficial a qué recibe un subagente.',
    ],
    porque: 'Se aprende lo que se usa. Un caso propio, un sitio claro para cada pieza y un entregable que se usa al día siguiente convierten la información en criterio.',
    concepto: 'Diseño instruccional: del concepto a la aplicación', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-18', titulo: 'Pilar 01 migrado: el Día Cero del Copiloto',
    hicimos: [
      'Las cuatro lecciones del pilar forman ahora una sola obra: al terminarlas, el repositorio del Copiloto de People Analytics existe y funciona.',
      'Carpetas: estructura de un proyecto de datos de RR. HH. (crudos, ficticios, procesados…), datos ficticios y diccionario de datos. Scaffolding: esqueleto del pipeline del cierre, entorno de Python, regla para datos/ y primer commit. La lección de CLAUDE.md se encadena entre ambas.',
      'Test de aplicación (casos, no definiciones) y proyecto del pilar como revisión guiada del repositorio. Corregimos un fallo didáctico: la respuesta correcta era siempre la segunda.',
      'Pieza reutilizable “decide” para los ejercicios de decisión: a la tercera vez que repetíamos el mismo código, se convirtió en pieza.',
      'Cada “Hazlo ahora” alimenta el caso de negocio: inventario de la carpeta real y mapa del proceso actual con tiempos.',
    ],
    porque: 'Un pilar debe dejar algo construido, no solo leído. Y lo que se aprende sobre el propio proyecto se recuerda y se aplica.',
    concepto: 'Aprender construyendo un proyecto real', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-18', titulo: 'Pilar 02 completo: el presupuesto del Copiloto',
    hicimos: [
      'Seis lecciones nuevas en formato v2 alrededor de un caso real: analizar los 3.000 comentarios de la encuesta de clima.',
      'Tokens (calculadora de coste), contexto (simulador de la mesa y la regla “Python procesa, Claude ve resúmenes”), modelos (experimento Haiku contra Sonnet), higiene de sesión y cribado (embudo con alertas a una persona).',
      'Precios oficiales en un único archivo de datos (js/datos/modelos.js), con fecha y fuente, que usan todas las lecciones.',
      'Proyecto del pilar: el presupuesto del Copiloto con retorno en horas y una revisión “de director financiero” antes de presentarlo.',
    ],
    porque: 'Un arquitecto responde a “¿cuánto cuesta?” antes de construir, con cifras medidas. Y las cifras de un análisis de personas siempre salen del código, nunca del modelo.',
    concepto: 'Coste, contexto y la división de trabajo entre código e IA', pilar: 'economia',
  },
  {
    fecha: '2026-11-18', titulo: 'Pilar 03 completo: la biblioteca de prompts del Copiloto',
    hicimos: [
      'Siete lecciones construidas sobre la guía oficial actual de Anthropic, incluida la que marca como anticuados consejos muy difundidos (“piensa paso a paso”, mayúsculas de alarma, “responde solo en JSON”).',
      'Anatomía (constructor de prompts y “¿prompt de 2023 o de 2026?”), etiquetas y plantillas (con defensa ante comentarios que contienen instrucciones), ejemplos y un conjunto de referencia etiquetado a mano para medir, razonamiento con cifras citadas y verificadas por código, salidas estructuradas con cola de revisión humana y peticiones de construcción (KPI en Power BI con cifra de control).',
      'Mejora de la pieza “decide”: ahora muestra bien las opciones con etiquetas en las explicaciones.',
    ],
    porque: 'Un prompt que produce resultados para dirección se trata como el código: archivo, versión, prueba y medición. Y los textos de terceros (encuestas, currículos) son datos, nunca órdenes.',
    concepto: 'Prompts como ingeniería: diseñar, versionar y medir', pilar: 'prompting',
  },
  {
    fecha: '2026-11-18', titulo: 'La academia, en GitHub',
    hicimos: [
      'Antes de publicar, revisamos que el repositorio no contuviera claves, contraseñas ni datos de la empresa.',
      'Repositorio privado academia-de-ia en GitHub, con un README que explica cómo abrirla, cómo usarla en otro ordenador (clone, pull, push) y cómo colaborar (ramas, pull requests, nunca datos reales).',
      'GitHub Pages queda pendiente de decidir: en un repositorio privado requiere plan de pago y la web resultante sería pública.',
    ],
    porque: 'Un proyecto que vive en varios ordenadores y con varias personas necesita una copia central, un historial común y unas reglas de colaboración escritas.',
    concepto: 'Repositorio remoto y trabajo en equipo con git', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-18', titulo: 'El progreso viaja entre ordenadores',
    hicimos: [
      'Decisión de arquitecto: un archivo progreso.json dentro del repositorio, en lugar de usuarios con inicio de sesión en la nube. Gratis, privado y sin servicios nuevos en el ordenador del trabajo. El registro de usuarios queda como futuro proyecto del máster.',
      'Módulo js/sincronizar.js: la web escribe el progreso en el archivo con permiso del usuario (Chrome y Edge) y, al abrirse, gana la versión más reciente. Alternativa manual de exportar e importar.',
      'Prueba de extremo a extremo en un navegador real controlado por el protocolo de DevTools: el modo de captura habitual no espera a las operaciones de disco y la prueba se quedaba parada sin decir por qué.',
    ],
    porque: 'La formación diaria de media hora se reparte entre el portátil y el ordenador del trabajo: el avance tiene que estar donde estés.',
    concepto: 'Elegir la arquitectura más simple que resuelve el problema real', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-19', titulo: 'Prompts comentados: así lo haría el mentor',
    hicimos: [
      'La academia ya sabe que los datos salen de People Connect, el SAP de RR. HH. de la empresa: los casos y los datos ficticios imitarán sus exportaciones.',
      'Nueva pieza promptComentado en js/piezas.js: las preguntas que me hago antes de escribir, el prompt partido en trozos con el porqué de cada uno, lo que descarté y el prompt completo para copiar.',
      'Primer uso en la lección de anatomía del pilar 03: la rotación de octubre a partir de una exportación de bajas de People Connect.',
    ],
    porque: 'Copiar un buen prompt sirve una vez; entender por qué está escrito así sirve para escribir el siguiente. Es la diferencia entre usar la IA y diseñar con ella.',
    concepto: 'Ejemplo resuelto y comentado: aprender el criterio, no solo el resultado', pilar: 'prompting',
  },
  {
    fecha: '2026-11-19', titulo: 'Pilar 03: un prompt comentado en cada lección',
    hicimos: [
      'Etiquetas y plantillas: los motivos reales de salida de la entrevista de People Connect, como plantilla mensual con variables y defensa ante comentarios con instrucciones.',
      'Ejemplos: normalizar las denominaciones de puesto de People Connect a familias profesionales, con cuatro ejemplos difíciles y una salida “revisar”.',
      'Razonamiento: por qué no cuadra la plantilla entre People Connect y Power BI, con esfuerzo alto en la configuración y cada hipótesis comprobada en pandas.',
      'Salidas estructuradas: necesidades de formación desde la evaluación del desempeño, solo agregadas, porque evaluar personas con IA es alto riesgo en el Reglamento europeo de IA.',
      'Tecnologías: un Excel por responsable cada lunes desde la exportación de People Connect, sin conexión directa al SAP hasta que IT lo apruebe.',
    ],
    porque: 'Cada técnica del pilar se ve aplicada a un problema real de RR. HH., con las decisiones de diseño a la vista: qué se incluye, qué se descarta y por qué.',
    concepto: 'Diseñar prompts pensando en el uso, el riesgo y la verificación', pilar: 'prompting',
  },
  {
    fecha: '2026-11-19', titulo: 'Esquemas, fichas en PDF y otros ámbitos',
    hicimos: [
      'Pieza esquema: diagramas de flujo hechos con HTML, en horizontal en pantalla ancha y al imprimir, en vertical en el móvil.',
      'Pieza otrosAmbitos: la misma técnica aplicada a finanzas y mercados, vivienda y macroeconomía y brecha salarial, con lo que cambia en el prompt y el riesgo propio de cada ámbito.',
      'Sección Fichas en PDF: resúmenes de consulta que se descargan con “Guardar como PDF” del navegador. Primera ficha: anatomía de un prompt profesional, comprobada generando el PDF real (2 páginas A4).',
      'Piloto completo en la lección de anatomía del pilar 03.',
    ],
    porque: 'Decisión de arquitecto: los PDF salen de la propia web en lugar de generarse con una librería o guardarse aparte. Sin dependencias nuevas y sin copias que se queden desactualizadas: si cambia la lección, cambia su ficha.',
    concepto: 'Una sola fuente de verdad para el contenido y sus formatos', pilar: 'prompting',
  },
  {
    fecha: '2026-11-19', titulo: 'Formato v3: entender, decidir, practicar, aplicar',
    hicimos: [
      'Diagnóstico del alumno tras hacer la lección de CLAUDE.md: demasiado centrada en RR. HH., poca profundidad y, sobre todo, poca ayuda para decidir cuándo usar cada cosa.',
      'Seis piezas nuevas: etapa, aFondo (cómo funciona por dentro), comparativa (con la columna “no lo uses cuando”), arbolDecision (preguntas de sí/no hasta una recomendación), sintomas (diagnóstico de errores de diseño) y retoConSolucion (práctica sin ayuda con solución plegada).',
      'Lección piloto de CLAUDE.md rehecha en cuatro etapas: niveles de memoria e imports, ocho opciones comparadas, árbol de decisión, seis síntomas, tres niveles de ejercicios (RR. HH., cinco proyectos distintos, corregir un CLAUDE.md de trading), reto del panel de Eurostat, prompt comentado para que Claude te entreviste y casos de otros ámbitos.',
      'Nueva ficha en PDF “Dónde va cada instrucción”, que reutiliza los datos de la lección en lugar de copiarlos. Ajustes de impresión para que tablas y esquemas no se apilen en el PDF.',
    ],
    porque: 'Un experto no se distingue por saber qué es cada herramienta, sino por elegir la adecuada y reconocer cuándo se eligió mal. Eso se aprende comparando, decidiendo y equivocándose en ejercicios, no leyendo definiciones.',
    concepto: 'Criterio de arquitecto: cuándo sí, cuándo no y cómo detectar el error', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-19', titulo: 'Pilar 01 completo en formato v3',
    hicimos: [
      'Carpetas: qué va en cada carpeta y qué va a git, árbol “¿dónde guardo este archivo?”, síntomas como los archivos “FINAL” duplicados o un Excel que sigue en el historial, y reto de diseñar la estructura del TFM de trading.',
      'Scaffolding: la decisión de cómo arrancar un trabajo (notebook, prototipo de usar y tirar, script, pipeline con esqueleto o plan antes del código), con síntomas como el script de 400 líneas o el prototipo convertido en proceso oficial.',
      'Las dos lecciones se rehicieron en paralelo con dos agentes, cada uno en su propio archivo; la revisión, las fichas y las pruebas se hicieron después en la sesión principal.',
      'Validador de datos de lección: comprueba que cada árbol no tiene ramas rotas ni recomendaciones inalcanzables y que cada respuesta correcta existe entre las opciones.',
      'Fichas nuevas en PDF: “Estructura de un proyecto de datos” y “El esqueleto de un pipeline”, generadas con una función común a partir de los datos de cada lección.',
    ],
    porque: 'Repartir trabajo entre agentes solo funciona si cada uno toca archivos distintos y alguien revisa al final. Y una comprobación automática detecta errores que una lectura rápida no ve.',
    concepto: 'Orquestar agentes en paralelo y verificar su trabajo', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-19', titulo: 'Pilar 02 completo en formato v3',
    hicimos: [
      'Tokens: qué palanca usar para bajar el coste (Python sin IA, cribar, lotes, acortar la salida, modelo más barato, Batch, /clear) y un reto de presupuesto con los precios del proyecto.',
      'Contexto: cómo darle la información a Claude (entera, muestra, Python más resultado, bajo demanda, referencia permanente, lotes o subagente).',
      'Modelos: un modelo por etapa, el esfuerzo como segunda palanca y medir contra el conjunto de referencia antes de decidir.',
      'Higiene de sesión: seguir, /compact con foco, /clear, sesión nueva o subagente, y guardar las decisiones en un archivo antes de limpiar.',
      'Cribar: la decisión más rentable del máster, ¿código, regla, IA que escribe el código, IA por registro o persona?',
      'Cinco agentes en paralelo, uno por lección. El validador encontró dos fallos propios (no cargaba todos los datos y confundía limpiar-contexto con contexto): corregidos antes de usarlo. Cinco fichas nuevas, todas en 2 páginas A4.',
    ],
    porque: 'La economía de la IA no es saber precios: es decidir dónde no usarla, cuánto contexto darle y qué modelo merece cada paso.',
    concepto: 'Decidir con el coste delante', pilar: 'economia',
  },
  {
    fecha: '2026-11-19', titulo: 'Pilar 03 completo en formato v3',
    hicimos: [
      'Anatomía: ¿cuánto prompt necesita esta tarea? Seis niveles, de una frase al prompt de producción, y un prompt flojo de absentismo para diagnosticar línea a línea.',
      'Etiquetas y plantillas: chat suelto, plantilla versionada, instrucciones de Project o skill, y cómo aislar datos escritos por terceros.',
      'Ejemplos: regla, ejemplos o conjunto de referencia, con síntomas como el acierto que sube al 98 % porque los ejemplos salen del examen.',
      'Razonamiento: qué palanca según el error (número → código; criterio → otra pasada o persona; lógica → effort).',
      'Salidas estructuradas: el formato según quién lee la salida, una persona o un programa.',
      'Tecnologías: Excel, Power BI, script, notebook, Streamlit o aplicación según quién lo usa, cada cuánto, con qué datos y qué permite la empresa.',
      'Seis fichas nuevas en PDF (quince en total), todas en 2 páginas A4.',
    ],
    porque: 'Escribir buenos prompts no es una técnica: son decisiones. Cuánto contexto, dónde guardarlo, cuándo ejemplos, cómo verificar y qué formato pedir dependen de la tarea, del lector y del riesgo.',
    concepto: 'Prompts como decisiones de diseño', pilar: 'prompting',
  },
  {
    fecha: '2026-11-19', titulo: 'Pilar 04 completo en formato v3: el kit del Copiloto',
    hicimos: [
      'Pilar reorganizado en ocho lecciones: mapa de piezas, comando /cierre-mensual, skill kpi-hr con las definiciones de KPI, acotar y probar una skill, auditar piezas de terceros, servidor MCP propio, plugin para el equipo y test. “Buscar” se unió a “auditar” y “probar” a “acotar”: son el mismo trabajo visto dos veces.',
      'Cada lección en las cuatro etapas del formato v3: comparativa con “no lo uses cuando”, árbol de decisión, síntomas, tres niveles de ejercicios (con casos de trading, vivienda, brecha salarial y operaciones), reto con solución, prompt comentado y su ficha en PDF (siete fichas nuevas, dos páginas A4 cada una).',
      'Lección nueva de MCP con una idea de arquitecto: un servidor propio que solo devuelve agregados de People Connect (nada de filas de personas, grupos de menos de 5 juntos) y un test que lo demuestra.',
      'Lección nueva de plugins que empieza por la pregunta incómoda: si todo pasa en un repositorio, no hace falta plugin.',
      'Comprobado en la documentación oficial que el SDK de MCP para Python ha cambiado a la versión 2 (MCPServer en lugar de FastMCP): la plantilla usa la forma actual.',
      'Primera mezcla de trabajo de los dos ordenadores: git pull trajo el formato v3 hecho en el otro equipo y el único conflicto (la bitácora) se resolvió conservando las dos entradas.',
    ],
    porque: 'El Copiloto deja de depender de una persona: un comando que no se salta pasos, reglas escritas, datos personales que no salen del código y un paquete que otro equipo instala con una línea.',
    concepto: 'Ampliar a Claude con la pieza más simple, y minimizar los datos que ve', pilar: 'conexiones',
  },
  {
    fecha: '2026-11-19', titulo: 'Piloto v4: la lección como academia',
    hicimos: [
      'El alumno pidió lecciones menos de “bajar y leer” y más centradas en lo real: cómo se dice cada cosa en el chat de Claude Code, cómo adaptar la estructura a distintos proyectos y cómo arreglar uno que ya está mal.',
      'Seis piezas nuevas y reutilizables: pestañas (la lección por bloques), la lección en un minuto, sesión real de Claude Code paso a paso (con el error típico y su corrección), “cómo se dice en el chat”, encuentra los fallos, selector de tipo de proyecto y un respondedor.',
      'Piloto en la lección de Carpetas: míralo → cómo se dice → pruébalo → arréglalo → entiéndelo → aplícalo. La teoría v3 se conserva en “Entiéndelo”, como consulta.',
      'Decisión de arquitecto: el respondedor funciona con reglas, sin IA. Conectarlo a Claude exigiría una clave de API dentro de una web que se abre con doble clic, y quedaría a la vista. Cuando duda, da la frase exacta para preguntárselo a Claude Code.',
    ],
    porque: 'Las carpetas las crea Claude en segundos: lo que hay que aprender es qué decirle, cómo comprobar lo que hace y cómo corregir lo que ya existe.',
    concepto: 'Diseñar el aprendizaje alrededor de la tarea real, no del concepto', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-19', titulo: 'Compartir en la empresa, sin GitHub',
    hicimos: [
      'El alumno señaló un hueco: un proyecto de la empresa no se puede compartir por GitHub. Todo el pilar 01 daba por hecho que sí.',
      'Lección nueva en el pilar 01: git en local (git no es GitHub), datos en SharePoint leídos por ruta desde .env (“apuntar, no copiar”), versiones publicadas sin datos y las preguntas para IT. Con sesión real, frases para el chat, respondedor “¿dónde vive esto?” y los riesgos de cómo se comparte hoy.',
      'Corregidas las lecciones que daban por hecho GitHub: Carpetas y el catálogo de plugins del pilar 04, que en la empresa puede ser una carpeta de SharePoint sincronizada (la documentación oficial admite catálogos en carpetas locales).',
    ],
    porque: 'Un arquitecto diseña con las herramientas que la empresa permite, no con las que usaría en casa. Saber qué preguntar a IT y llegar con un plan que protege los datos es lo que hace que un proyecto de IA se apruebe.',
    concepto: 'Diseñar dentro de las restricciones reales de la empresa', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-19', titulo: 'CLAUDE.md, en formato academia',
    hicimos: [
      'La lección de CLAUDE.md pasa al formato de pestañas del piloto: sesión real (el CLAUDE.md inventado frente al escrito con una entrevista, y la prueba tras /clear), ocho frases para el chat, respondedor “¿dónde va esta instrucción?”, CLAUDE.md según el tipo de proyecto, un CLAUDE.md heredado con nueve fallos y su saneamiento con /doctor prompt-audit.',
      'Los ejercicios de clasificar instrucciones se sustituyen por el respondedor y el CLAUDE.md heredado: misma decisión, aplicada a lo que harás de verdad.',
      'Una prueba automática genérica para cualquier lección en pestañas: sesiones, fallos, selectores, respondedores, todos los caminos del árbol, móvil y ficha en PDF.',
    ],
    porque: 'Escribir un CLAUDE.md lleva cinco minutos; lo difícil es que no invente tus reglas, que esté en el sitio correcto y que siga funcionando cuando lo hereda otra persona.',
    concepto: 'Instrucciones persistentes: escribir, probar y sanear', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-20', titulo: 'El progreso, sin comandos, y la Recámara de prompts',
    hicimos: [
      'Diagnóstico: el progreso de un día de estudio no llegó a GitHub porque ese navegador no estaba conectado a progreso.json. La web ahora lo avisa arriba, con un botón para conectarlo.',
      'Dos accesos directos: “Abrir academia” (trae el progreso y abre la web) y “Guardar progreso” (lo sube). Si los dos ordenadores tienen progreso nuevo, se juntan lecciones y pasos de ambos. Probados con un GitHub simulado y dos ordenadores: guardado, conflicto, sin cambios y sin internet.',
      'Recámara de prompts: en cada lección, un desplegable con prompts de arquitecto listos para copiar, con el vocabulario profesional resaltado y explicado; y una sección propia en el menú con todos los prompts y el glosario. Piloto con los cuatro prompts de Carpetas y diez términos.',
    ],
    porque: 'Una herramienta que depende de acordarse de dos comandos acaba fallando el día que más importa. Y el vocabulario de arquitecto se aprende usándolo: tenerlo a mano en cada proyecto lo convierte en costumbre.',
    concepto: 'Quitar fricción del proceso y aprender el lenguaje del oficio usándolo', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-20', titulo: 'Scaffolding en formato academia',
    hicimos: [
      'Sesión real: “hazme el cierre” devuelve 412 líneas; después, el mismo trabajo con plan en una tabla, la duda que Claude saca a la luz (la validación con nómina) y una etapa cada vez probando también el error.',
      'Respondedor “¿cómo arranco este trabajo?” (explorar, pedirlo de una vez, script, pipeline o partir algo existente), el juego de ordenar el Día Cero, etapas según el proyecto y un cierre.py monolítico con siete fallos que se parte en etapas con prueba de paridad.',
      'Recámara con cuatro prompts (esqueleto con contratos, partir un monolito, validaciones en las fronteras, explorar una exportación nueva) y cinco términos nuevos en el glosario.',
    ],
    porque: 'Lo que hace profesional un proceso no es el código, sino que se pueda revisar, repartir y arreglar: etapas con contrato, fronteras validadas y una cifra de control.',
    concepto: 'Diseñar el contrato antes que la lógica', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-20', titulo: 'Pilar 01 con su recámara completa',
    hicimos: [
      'Recámara en CLAUDE.md (escribirlo con una entrevista, comprobar que funciona tras /clear, sanearlo con /doctor prompt-audit y decidir dónde va una instrucción nueva) y en Compartir (plan para compartir en la empresa, desacoplar rutas y datos, preparar una versión para el equipo y el resumen para IT y protección de datos).',
      'El glosario llega a 23 términos, todos usados en algún prompt: regla comprobable, coste fijo de contexto, alcance, barrera técnica, desacoplar, versión publicable, mínimo privilegio y trazabilidad.',
      'La sección Recámara reúne ya 16 prompts del pilar 01, en el orden de las lecciones.',
    ],
    porque: 'Con las cinco lecciones del pilar 01, el arranque de cualquier proyecto (estructura, reglas, esqueleto y forma de compartirlo) queda cubierto por prompts listos para usar y por el vocabulario para escribir los tuyos.',
    concepto: 'Un repertorio profesional que se usa, no se memoriza', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-20', titulo: 'Test del pilar 01 renovado',
    hicimos: [
      'Diez casos que cubren las cinco lecciones, incluida la nueva de compartir en la empresa (git sin GitHub, apuntar en lugar de copiar, el riesgo de git dentro de OneDrive) y cómo se le pide cada cosa a Claude Code.',
      'Ejercicio previo al proyecto: escribir tu propio prompt de arranque sin mirar la Recámara y compararlo.',
      'El proyecto del pilar pasa a ser el repositorio auditado y listo para la empresa, con una checklist de arranque (docs/arranque.md) reutilizable en cualquier proyecto.',
    ],
    porque: 'El test tiene que medir lo que harás de verdad: decidir y saber decirlo. Y el cierre del pilar deja una herramienta propia, la checklist, que sirve para cada proyecto nuevo.',
    concepto: 'Evaluar decisiones aplicadas, no definiciones', pilar: 'dia-cero',
  },
  {
    fecha: '2026-11-20', titulo: 'Ruta del arquitecto y pilar 05 completo',
    hicimos: [
      'Nueva sección “Ruta del arquitecto”: las diez competencias de un arquitecto de IA (con autoevaluación), un plan de 12 meses para dar el salto en la empresa, diez reglas para montar un buen agente y la prueba del arquitecto.',
      'Lección nueva “Patrones: en cadena, en paralelo y con revisor” en formato academia: la encuesta de clima bien diseñada, el respondedor “¿qué patrón necesita?”, un equipo de agentes heredado con 12 fallos y el revisor de cifras del Copiloto.',
      'Lección nueva de worktrees: probar una definición nueva sin romper el cierre, .worktreeinclude para que funcione sin copiar datos y agentes que editan sin pisarse.',
      'Test y proyecto del pilar 05: el equipo de agentes del Copiloto diseñado, medido con un conjunto de referencia, probado en un worktree y documentado. Dos fichas nuevas y siete términos nuevos en el vocabulario.',
    ],
    porque: 'Montar agentes es fácil; montar un sistema que acierta, cuesta lo razonable y se puede revisar, no. Y ser referente exige un plan visible, no solo lecciones terminadas.',
    concepto: 'El patrón más simple que funcione, medido antes de multiplicarlo', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-20', titulo: 'Pilar 05 entero en formato academia',
    hicimos: [
      'Las cuatro lecciones que quedaban en el formato antiguo (qué es un agente, subagentes, subagente/skill/MCP y equipar agentes con skills) pasan a pestañas: sesión real, frases para el chat, respondedor, algo heredado que arreglar, consulta y aplicación.',
      'Cada una con su recámara de prompts y su ficha en PDF. Tres términos nuevos en el vocabulario: criterio de terminado, contexto aislado y precargar una skill.',
      'Hilo común: el criterio de terminado de un agente, el encargo autosuficiente de un subagente, “dónde se garantiza” cada pieza y medir el agente antes y después de cambiar su equipaje.',
    ],
    porque: 'El pilar de orquestación es el que más se usa para montar proyectos grandes: tenía que ser igual de práctico de principio a fin.',
    concepto: 'Cada pieza, con su garantía y su medida', pilar: 'orquestacion',
  },
  {
    fecha: '2026-11-20', titulo: 'Pilar 06 en formato academia, con su test',
    hicimos: [
      'Memoria, permisos, hooks y sandbox pasan a pestañas, cada una con su sesión real: los becarios que vuelven por la memoria automática, la política de permisos antes de que llegue Marta, el hook que bloquea DNI en las salidas y /sandbox en un portátil con Windows.',
      'Cuatro respondedores (¿dónde se recuerda?, ¿allow, ask o deny?, ¿hook, permiso o instrucción?, ¿qué capa me protege?), cuatro fichas y su recámara de prompts.',
      'Test y proyecto del pilar: la política de producción del Copiloto, con memoria ordenada, permisos y barreras probados, inventario honesto de capas y la prueba de que otra persona puede usarlo.',
    ],
    porque: 'Un proyecto no está terminado hasta que otra persona puede usarlo sin depender de ti y sin riesgo. Y ante protección de datos, lo profesional es decir con exactitud qué está cubierto y qué no.',
    concepto: 'Capas de protección: cada una cubre algo y ninguna lo cubre todo', pilar: 'infraestructura',
  },
  {
    fecha: '2026-11-20', titulo: 'Kit de formación: Claude para el equipo de RR. HH.',
    hicimos: [
      'Sección nueva para preparar y dar una sesión de 2 horas (plan Enterprise): qué pedir a IT, manual previo con prompts para sacar la memoria de ChatGPT y Copilot, un test sobre el propio trabajo y un prompt para que Claude redacte las instrucciones de cada persona.',
      'Agenda minuto a minuto con la demo del correo (conector de Microsoft 365) y un proyecto en directo; chuletas del prompt y de dónde va cada cosa, con respondedor y esquemas de pantalla dibujados.',
      'Banco de preguntas difíciles, plan B por si algo falla y cuatro semanas de retos para que no se olvide.',
    ],
    porque: 'Ser referente de IA es también saber enseñarla: la formación se diseña para que cada persona salga con su Claude configurado y una victoria propia, no con una lista de botones.',
    concepto: 'Diseñar una formación: llegar con algo propio, una victoria pronto y recuperar en lugar de releer', pilar: null,
  },  {
    fecha: '2026-11-21', titulo: 'Pilar 00 “Claude a fondo”: el prompt',
    hicimos: [
      'Pilar nuevo al principio del máster para dominar el Claude de cada día (chat, instrucciones, memoria, proyectos, conectores, skills y documentos), con nueve lecciones previstas.',
      'Primera lección, “El prompt a fondo”, con la explicación delante: diez ideas sobre cómo lee Claude un mensaje, por qué el primer mensaje debe ser completo y no largo, y cómo explicarlo en la formación.',
      'Práctica: una sesión en el chat de Claude, un revisor de prompts que dice qué parte falta, un prompt largo que no funciona, síntomas con su causa y la ficha en PDF. La pieza de sesión real ya sirve también para el chat de Claude.',
    ],
    porque: 'Para enseñar Claude a un equipo sin que nada te sorprenda hay que entender por qué funciona cada cosa, no memorizar respuestas.',
    concepto: 'Claude solo sabe lo que ve: el contexto que no se puede adivinar', pilar: 'claude',
  },
  {
    fecha: '2026-11-21', titulo: 'Pilar 00: instrucciones y memoria',
    hicimos: [
      'Lección con la explicación delante: dos autores (instrucciones tuyas, memoria de Claude), todo se suma y si se contradice Claude elige, memoria por proyecto, búsqueda de chats, memoria desactivada en un chat, incógnito y controles de Enterprise.',
      'Práctica: auditar lo que Claude sabe de ti (“¿de dónde lo sacas?”), respondedor de dónde guardar cada cosa, unas instrucciones mal escritas y la configuración de tu propio Claude.',
      'El kit de formación se corrige con lo comprobado: el incógnito no es confidencial en Enterprise (se conserva 30 días y entra en exportaciones) y borrar un chat no borra sus recuerdos.',
    ],
    porque: 'Las preguntas más difíciles de la formación serán de este tipo: “¿por qué sabe esto?”, “¿por qué no lo recuerda?”. Se responden entendiendo quién escribe cada cosa y dónde se guarda.',
    concepto: 'Instrucciones para garantizar, memoria para el contexto que cambia', pilar: 'claude',
  },
  {
    fecha: '2026-11-21', titulo: 'Pilar 00 completo: Claude a fondo',
    hicimos: [
      'Seis lecciones más, todas con la explicación delante: cómo funciona Claude (genera, no consulta; relee la conversación; herramientas, modelos y esfuerzo), proyectos (qué comparten y qué no), conectores (Microsoft 365: ve lo que tú ves, solo lee por defecto, dos llaves en Enterprise, inyección de instrucciones), skills (carga por capas, descripción, cuándo crear una, las que ya existen), documentos y presentaciones (tres caminos para la marca) y datos de personas (minimización, Reglamento europeo de IA).',
      'Cada una con sesión real en el chat de Claude, respondedor, algo que arreglar, recámara de prompts y ficha en PDF.',
      'Test y proyecto del pilar: diez preguntas tal como las harán en la formación y tu Claude configurado como ejemplo para enseñarlo.',
    ],
    porque: 'Para que ninguna pregunta de la formación te sorprenda hay que entender el mecanismo de cada pieza: con él se razona la respuesta, también la de las preguntas que nadie ha previsto.',
    concepto: 'Entender el mecanismo para poder enseñarlo', pilar: 'claude',
  },
  {
    fecha: '2026-11-21', titulo: 'La academia en cualquier dispositivo',
    hicimos: [
      'Publicamos la academia como página privada en claude.ai: se abre en el ordenador, la tablet o el móvil con tu cuenta, sin servidor propio ni git.',
      'El progreso se guarda en el almacén privado de tu cuenta, con copia local para pintar al instante. Al reconciliar: si solo cambió un lado, gana ese lado (así también viaja un reinicio); si cambiaron los dos, se unen y no se pierde nada.',
      'Un script (herramientas/publicar_artifact.py) genera la versión publicada a partir del repositorio, que sigue siendo la única fuente. Tailwind fijado a una versión exacta y fuera los datos personales de los ejemplos.',
    ],
    porque: 'Así lo haría un equipo profesional: una sola fuente de verdad, despliegue repetible con un comando, estado del usuario en la nube con copia local, y una regla de fusión explícita para que estudiar en dos dispositivos nunca borre progreso.',
    concepto: 'Fuente única, despliegue repetible y sincronización con regla de fusión', pilar: null,
  },  {
    fecha: '2026-11-21', titulo: 'Cuentas propias: la base de datos',
    hicimos: [
      'Creamos el proyecto de Supabase (región UE, Irlanda) para que la academia tenga usuarios propios, sin depender de Claude.',
      'Una tabla de progreso con una fila por usuario y reglas por fila (RLS): cada persona solo ve y cambia la suya; un visitante sin sesión no puede ni leer la tabla (comprobado: «permission denied»).',
      'El esquema vive en el repositorio (supabase/esquema.sql) y la configuración pública de conexión en js/config-nube.js.',
    ],
    porque: 'En una web con usuarios, la clave que va en el navegador es pública: la seguridad la ponen las reglas de la base de datos, no esconder claves. Y el esquema en el repositorio permite reconstruir la base de datos igual en otro proyecto.',
    concepto: 'Seguridad por reglas de fila (RLS) y esquema como código', pilar: null,
  },
  {
    fecha: '2026-11-21', titulo: 'Cuentas propias: entrar y sincronizar',
    hicimos: [
      'Pantalla para entrar con tu correo (enlace de acceso, sin contraseñas) y un tercer modo de sincronización: el progreso viaja a tu cuenta de la academia y se ve igual en el móvil, la tablet y el ordenador.',
      'Un solo motor para los dos almacenes en la nube (cuenta de Claude y cuenta propia): misma regla de fusión, solo cambia dónde se guarda. Si entra otra persona en el mismo navegador, su progreso no se mezcla; al salir, el dispositivo lo olvida.',
      'Prueba de seguridad con dos usuarios simulados (supabase/prueba-rls.sql): A ve su fila; B no la ve, no puede cambiarla ni crear filas a nombre de otro. La prueba se deshace sola y no deja datos.',
    ],
    porque: 'La autenticación se delega (correo con enlace de un solo uso) en vez de guardar contraseñas, y la seguridad se prueba con un caso de ataque, no se supone. Separar el motor del almacén permite cambiar de proveedor sin tocar la lógica.',
    concepto: 'Autenticación delegada, pruebas de seguridad y separar lógica de almacén', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Prototipo del máster nuevo: formato v5 y estilo campus',
    hicimos: [
      'Diagnóstico: las lecciones tenían demasiadas piezas y les faltaba un «qué vas a sacar» al principio y un «lo esencial» al final.',
      'Lección piloto «Cuando no te gusta el resultado» en un formato fijo de ocho pasos (qué vas a aprender, idea, cómo se hace, antes y después, tabla de decisión, errores, práctica y lo esencial), con lo profundo plegado en «Para ir más allá».',
      'Lo esencial a un clic: un panel con el resumen, la tabla clave y las plantillas copiables, pintado desde los mismos datos que alimentarán la Biblioteca.',
      'Estilo «campus institucional» (blanco, azul marino, títulos con serifa) en un prototipo aparte, sin tocar la web actual. Contenido apoyado en la guía oficial de prompting de Anthropic.',
    ],
    porque: 'Antes de rehacer decenas de lecciones se valida el molde con una sola: si el formato o el estilo no convencen, cambiarlo cuesta minutos y no semanas.',
    concepto: 'Prototipar antes de migrar y una sola fuente de datos para varias vistas', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Campus v5: el módulo 02 completo',
    hicimos: [
      'Temario del máster en 8 módulos (docs/temario-v5.md), alineado con los dominios de la certificación Claude Certified Architect.',
      'Campus nuevo en campus/, construido al lado de la web antigua: portada, página de módulo, lecciones, Biblioteca, prueba de módulo y manual en PDF.',
      'Módulo 02 «Cómo hablarle a Claude» completo: siete lecciones (piezas, esquemas de prompt, ejemplos y rol, salidas estructuradas, corregir, chat frente a agente y datos de personas) y una prueba de doce casos.',
      'Material descargable desde los mismos datos: plantillas copiables y en .md, pack del módulo y manual A4 con autoevaluación, soluciones y glosario (comprobado generando el PDF real).',
    ],
    porque: 'Un sistema nuevo crece junto al viejo y lo sustituye por partes (patrón «estrangulador»), sin semanas de web a medio migrar. Y separar datos de vistas permite que una lección alimente pantalla, biblioteca y PDF sin copiar nada.',
    concepto: 'Migración gradual y una fuente de datos para varias salidas', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Campus con acceso y Mi progreso',
    hicimos: [
      'Pantalla de acceso con correo y contraseña; el registro libre está desactivado, así que solo entra quien tiene cuenta. Crear o recuperar la contraseña se hace con un enlace por correo.',
      'Progreso del alumno en su cuenta (tabla campus_progreso con reglas por fila; comprobado que un visitante sin sesión no puede leerla). Cada dato lleva su marca de tiempo: entre dispositivos gana el cambio más reciente y la actividad se une (8 pruebas de fusión superadas).',
      'Mi progreso: nivel en el camino a arquitecto, % del máster, ritmo y fecha estimada de fin, racha, calendario de actividad, objetivos diarios y semanales, metas, registro de estudio fuera de la web y cobertura de los dominios de la certificación.',
      'Probado tras el acceso con un simulador de Supabase en el navegador de pruebas, sin usar credenciales reales.',
    ],
    porque: 'La autenticación y los datos de cada alumno se resuelven con reglas en el servidor, no con código en el navegador; y lo que motiva a estudiar se mide (ritmo, racha, metas) en lugar de suponerse.',
    concepto: 'Autenticación, fusión de datos entre dispositivos y probar con dobles (mocks)', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Contenido protegido y módulo 05',
    hicimos: [
      'Las lecciones dejan de ser archivos públicos: cada módulo se empaqueta y se guarda en un almacén privado de Supabase que solo entrega contenido con sesión. Comprobado: sin sesión, el almacén responde «Object not found».',
      'Solo el administrador puede publicar (tabla admins y reglas del almacén), desde una página «Publicar contenido» del propio campus. En local, ?local carga los archivos para trabajar sin publicar.',
      'Módulo 05 «Proyectos grandes»: especificar antes de construir, el prompt inicial de un proyecto enorme, muchas reglas, trabajar por fases y sesiones largas, con su prueba de diez casos y su manual en PDF (33 páginas).',
      'Contenido apoyado en los artículos de Anthropic sobre agentes de larga duración y la documentación de Claude Code, leídos de la fuente (se descartó lo que ya no aparece en las páginas actuales).',
    ],
    porque: 'Una pantalla de acceso no protege nada si el contenido es público: la protección real la pone el servidor. Y en proyectos grandes, el estado debe vivir en archivos (especificación, progreso, git), no en la conversación.',
    concepto: 'Protección en el servidor y estado fuera de la conversación', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Preparado para publicar y módulo 05 completo',
    hicimos: [
      'Script de construcción (herramientas/construir_web.py) que publica solo la carcasa del campus, sin lecciones ni secretos, con cabeceras de seguridad. Su control de secretos busca claves reales, no la palabra (el primer intento bloqueaba por un comentario).',
      'Lección 05.1 «Arrancar un proyecto»: carpetas, CLAUDE.md con /init, git y permisos desde el primer día, con la sintaxis real de permisos de este proyecto.',
      'Lección 05.7 «Caso completo: esta academia»: las decisiones, fases, candados y errores reales del proyecto, sacados del historial de git y de esta bitácora.',
    ],
    porque: 'Lo que se publica se decide con código y se comprueba en cada construcción, no a mano. Y el mejor caso de estudio es el proyecto propio: decisiones reales, alternativas descartadas y errores corregidos.',
    concepto: 'Construcción reproducible y aprender del propio proyecto', pilar: null,
  },  {
    fecha: '2026-11-23', titulo: 'Módulo 06 en marcha: qué es un agente',
    hicimos: [
      'Lección 06.1 «Qué es un agente»: llamada, flujo de trabajo o agente, cuándo compensa cada uno y los límites que se diseñan desde el principio (parada, herramientas mínimas, entorno aislado, revisión humana).',
      'Fuentes leídas antes de escribir: la guía de Anthropic sobre agentes y la página del Claude Agent SDK. Lo que no aparecía en ellas no se cita.',
      'El menú lateral ya no enseña «Prueba del módulo» en los módulos que aún no tienen prueba (fallo visto en la captura).',
    ],
    porque: 'Elegir el nivel de autonomía es la primera decisión de un arquitecto de agentes: más autonomía cuesta más y falla de formas más difíciles de ver, así que solo se da cuando la tarea lo pide.',
    concepto: 'Flujo de trabajo frente a agente', pilar: null,
  },  {
    fecha: '2026-11-25', titulo: 'Temario completo: 53 lecciones en 8 módulos',
    hicimos: [
      'Módulos 01, 03, 04, 06, 07 y 08 escritos en formato v5, cada uno con su prueba de 12 casos prácticos, sus objetivos y su manual en PDF.',
      'Fuentes leídas antes de escribir: documentación de Claude Code y de la API, centro de ayuda de Claude, especificación de MCP, RGPD y AI Act (texto del BOE), Comisión Europea y AEPD. Lo que no se pudo verificar no se cita (por ejemplo, la lista exacta del anexo III del AI Act o la certificación oficial).',
      'Correcciones encontradas al verificar: las sesiones de Cowork se ejecutan en la nube; el sandbox de Claude Code no funciona en Windows nativo; el AI Omnibus aplazó el alto riesgo en empleo al 2 de diciembre de 2027.',
      'Comprobado en el navegador: 53 lecciones sin errores ni texto roto, sin desbordes en móvil, y la construcción web sigue sin incluir lecciones.',
    ],
    porque: 'Un máster vale lo que valen sus fuentes: cada dato concreto (precios, fechas legales, funciones) se lee en la fuente oficial el mismo día, y lo que cambia rápido se enseña como criterio, no como dato que memorizar.',
    concepto: 'Contenido verificado a escala', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Mi plan y módulo 09 (IA y automatización en la empresa)',
    hicimos: [
      'Mi plan: reparte las lecciones pendientes hasta la fecha objetivo según las horas por semana, salta los módulos cuya prueba está aprobada (diagnóstico), programa el repaso espaciado de las preguntas falladas (2, 7 y 21 días) e incluye los hitos de carrera.',
      'El estado nuevo (plan, repaso, hitos) se fusiona entre dispositivos con la misma regla de marca de tiempo; probado con datos de dos dispositivos.',
      'Módulo 09 con 7 lecciones y prueba: mapear procesos, Power Automate + IA (incluido Claude en Microsoft), proceso de extremo a extremo con aprobación humana, ciberseguridad, qué pasa al publicar un HTML, qué está permitido en RR. HH. (art. 64.4.d del Estatuto) y gobierno.',
    ],
    porque: 'Aprender rápido es no estudiar lo que ya sabes y repasar justo antes de olvidar. Y el perfil diferencial no es saber Power Automate o saber IA, sino unirlos con seguridad, legalidad y cifras.',
    concepto: 'Aprendizaje adaptativo y automatización gobernada', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Brújula, sellos y selector de prompts',
    hicimos: [
      'Lección 01.0 «La brújula»: chat (te responde), agente (actúa en tus archivos) o sistema (se ejecuta sin ti), y los cinco momentos de una conversación: empezar, continuar, mejorar, corregir y cerrar.',
      'Sello en 58 prompts del máster (Chat · Agente · Chat o agente · Sistema) y en la cabecera de cada lección, desde los datos de cada plantilla.',
      'Selector de prompts: tres preguntas (dónde, momento, tamaño) y devuelve la plantilla exacta con su porqué; las 30 combinaciones probadas.',
    ],
    porque: 'El alumno no sabía qué estructura usar ni dónde. El problema no eran las plantillas, sino que faltaba la decisión previa: dónde hablas y en qué momento estás.',
    concepto: 'Decidir antes de escribir', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Módulo 10 «Dirigir agentes sin programar» y práctica con Claude',
    hicimos: [
      'Seis lecciones y prueba: ciclo de trabajo (Esc, /rewind y git), mejorar algo que ya existe, revisar sin saber programar, seguir/retomar/empezar de cero, encargar un proyecto completo y diagnosticar atascos.',
      'Botón «Practicar en Claude» en los prompts de chat: copia el prompt y abre claude.ai. Se descartó abrir Claude con el texto en la dirección porque no está documentado oficialmente y los textos no deben viajar en una URL.',
    ],
    porque: 'El objetivo del alumno no es programar, sino dirigir, revisar y aceptar el trabajo de agentes en una empresa: eso se aprende con un método de jefe de proyecto, no con código.',
    concepto: 'Dirigir sin programar', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Módulo 11 «Entender la tecnología sin programar»',
    hicimos: [
      'Seis lecciones y prueba: cómo funciona una web, varios usuarios (autenticación, autorización, claves y reglas por fila), pasarelas de pago, apps para toda la empresa (artefactos, Power Apps o web propia), si depende de la IA y una lista de seguridad y costes.',
      'Primer módulo con el formato pedido por el alumno: textos más cortos, una plantilla principal por lección y casos mixtos (esta academia para lo técnico, RR. HH. para lo de negocio).',
    ],
    porque: 'Para dirigir y encargar proyectos hay que saber nombrar las piezas y exigir evidencia de seguridad, sin necesidad de programar.',
    concepto: 'Arquitectura explicada para quien decide', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Módulo 02 reordenado y una plantilla principal por lección',
    hicimos: [
      'Nuevo orden del módulo 02: chat/agente → piezas → corregir → esquemas → ejemplos → salidas estructuradas → datos de RR. HH. Los identificadores no cambian (se conserva el progreso) y se actualizaron todas las referencias «02.x» del campus, incluida la prueba.',
      'En todas las lecciones queda a la vista una plantilla principal; el resto se pliega en «Más plantillas» y siguen todas en la Biblioteca (136) y en el manual impreso.',
    ],
    porque: 'El alumno se perdía entre demasiadas plantillas y encontraba la diferencia chat/agente y «corregir» demasiado tarde. Reordenar sin cambiar los identificadores evita perder el progreso guardado.',
    concepto: 'Cambiar la estructura sin romper los datos', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'La IA por dentro y modo entrevista',
    hicimos: [
      'Tres lecciones de nivel máster en el módulo 01: el transformer y la atención, cómo se entrena un modelo (preentrenamiento, RLHF, IA constitucional) y embeddings, RAG y cuándo no hacen falta. Fuentes primarias: el artículo original del transformer, artículos de Anthropic y su documentación.',
      'Modo entrevista: 26 preguntas de entrevista con respuesta modelo (contenido protegido, en el módulo 08) más las 228 preguntas de repaso de las lecciones; autoevaluación y repetición de lo que no sabías.',
    ],
    porque: 'Para presentarse como experto hay que saber explicar cómo funciona la IA por dentro y defender decisiones en una entrevista, sin improvisar detalles técnicos.',
    concepto: 'Explicar con precisión y reconocer los límites', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Interactividad: «Decide tú» y tarjetas de repaso',
    hicimos: [
      '«Decide tú» en cada lección: los casos de la prueba del módulo que pertenecen a esa lección, con corrección al momento; los fallos pasan al repaso espaciado. Misma fuente que la prueba: nada que mantener por duplicado.',
      'Tarjetas de repaso con el glosario y las preguntas de repaso de las lecciones completadas (o de un módulo elegido), con el mismo ciclo de 2, 7 y 21 días y sincronizadas en la cuenta.',
      'Cuatro casos nuevos en la prueba del módulo 01 para la brújula y las lecciones 01.7-01.9: ahora las 76 lecciones tienen su «Decide tú».',
    ],
    porque: 'Leer no fija lo aprendido; recordar y decidir sí. Y reutilizar las preguntas que ya existen evita contenido duplicado que se desincroniza.',
    concepto: 'Práctica de recuperación con una sola fuente', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Módulo 12: el proyecto final',
    hicimos: [
      'Cinco fases con entregables y criterios: especificar (situación de partida y SPEC.md), diseñar (arquitectura y modelo de amenazas), construir dirigiendo agentes con datos ficticios, medir y aceptar, y gobernar y presentar (demo de 5 minutos, caso de estudio, LinkedIn, entrevista).',
      'Caso por defecto: asistente de RR. HH. de extremo a extremo (informe con Claude Code + buzón con Power Automate e IA). Los hitos de Mi plan apuntan a sus fases.',
    ],
    porque: 'El máster termina en una prueba de criterio que se puede enseñar: un proyecto completo, seguro, medido y contado sin datos de la empresa.',
    concepto: 'Del aprendizaje a la evidencia profesional', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Campus publicado en Cloudflare Pages',
    hicimos: [
      'Proyecto Pages conectado solo al repositorio academia-de-ia: cada push construye con herramientas/construir_web.py y publica dist en academia-de-ia.pages.dev.',
      'Supabase: Site URL y direcciones de redirección con la dirección pública (se mantiene localhost para desarrollo).',
      'Comprobado desde fuera: cabeceras de seguridad, ninguna lección ni clave en la web. Al comprobarlo apareció un riesgo: las rutas inexistentes devolvían la portada y «Publicar» habría subido esa portada al almacén. Arreglado con una página 404 real, publicar solo desde localhost y una comprobación de que cada archivo es una lección.',
    ],
    porque: 'Una web pública cambia las suposiciones: lo que en local fallaba con un error, en producción puede «funcionar» de forma peligrosa. Se comprueba atacando lo que se publica, no suponiendo.',
    concepto: 'Desplegar y verificar en producción', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Contenido publicado y caché de Supabase',
    hicimos: [
      'El despliegue de Cloudflare se quedó atascado 19 h en la fase final; se relanzó con un commit vacío y se comprobó desde fuera (404 real, nada privado accesible).',
      'Publicados los 12 módulos. En la web pública el módulo 05 seguía mostrando la versión vieja: Supabase guarda cada archivo en caché 1 hora. Arreglado pidiendo el archivo con una marca (?v=) que cambia en cada carga.',
    ],
    porque: '«Publicado» no es «visible»: entre el almacén y el alumno hay cachés. Se verifica mirando lo que recibe el usuario final, no lo que se subió.',
    concepto: 'Cachés y verificación de extremo a extremo', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Academia más profunda: fases 0 y 1',
    hicimos: [
      'Revisión como experto en aprendizaje y director de RR. HH. con IA; plan en cuatro fases (docs/plan-profundidad.md).',
      'Fase 0: el curso del Drive contrastado con la documentación oficial («auto dream», «/dream» y el «95 %» de Tool Search no aparecen; Explore ya no usa Haiku). Vías reales de llevar un HTML a SharePoint. Transparencia retributiva: RDL 39/2026 según despachos, pendiente del BOE.',
      'Fase 1: tres fusiones (progreso trasladado), seis lecciones opcionales, renumeración de referencias, mapa de 12 competencias, catálogo de 25 roles y vista «Mi rol objetivo».',
    ],
    porque: 'Profundizar no es añadir: es quitar lo que no rinde para el objetivo y conectar cada lección con una competencia que alguien contrata.',
    concepto: 'Diseño hacia atrás: del puesto a la competencia y de la competencia a la lección', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Fase 2 · Lección piloto 02.3 en formato v6',
    hicimos: [
      'Motor nuevo de la lección: ejemplo resuelto y entregable con rúbrica de tres niveles, autoevaluación guardada en la cuenta y prompt de revisión con la rúbrica completa.',
      '02.3 Esquemas de prompt rehecha: test de tamaño (cinco señales), cadena explorar → planificar → validar → ejecutar, casos de onboarding, desempeño y clima, y dos casos nuevos en «Decide tú».',
      'Comprobado en ordenador, en móvil (la rúbrica pasa a tarjetas) y en la vista de impresión del manual.',
    ],
    porque: 'Un test demuestra que lo has entendido; un entregable revisado con una rúbrica demuestra que sabes hacerlo, y es lo que se enseña en una entrevista.',
    concepto: 'Ejemplo resuelto, práctica guiada y entregable con rúbrica', pilar: null,
  },  {
    fecha: '2026-11-26', titulo: 'Diseño nuevo del campus («Mezcla»)',
    hicimos: [
      'Tres propuestas con capturas (A clara, B oscura y C mezcla de cuatro referencias reales); el alumno eligió la C.',
      'Sistema de diseño en un solo sitio (tokens de index.html): tinta casi negra, un único naranja para la acción, oro para destacar y verde para lo completado; Archivo y Literata.',
      'Portada nueva: «Hoy toca» con la siguiente lección del plan, cifras clave, mapa de competencias animado y módulos con el actual resaltado.',
    ],
    porque: 'Un buen diseño no decora: dice qué hacer ahora y deja que el color signifique algo.',
    concepto: 'Sistema de diseño con tokens y jerarquía visual', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 2 · Cuatro lecciones clave más en formato v6 (05.2, 09.1, 07.1 y 08.3)',
    hicimos: [
      '05.2 Especificar: SPEC resuelta de la revisión mensual del dato maestro y entregable «La SPEC.md de un proyecto tuyo».',
      '09.1 Mapear procesos: SIPOC, matriz para elegir el primer proceso (certificados, onboarding, calibración) y entregable «Ficha de proceso lista para automatizar».',
      '07.1 Evaluaciones: ficha resuelta de un extractor de cambios del dato maestro (criterio de tolerancia cero, línea base y un cambio medido) y entregable «La ficha de evaluación de un sistema tuyo».',
      '08.3 Caso de negocio: caso resuelto del organigrama mensual (coste completo, ahorro neto, recuperación y criterio de parada) y entregable «Tu caso de negocio en una página». Dos preguntas nuevas en cada prueba.',
    ],
    porque: 'Son las cuatro piezas que forman un portafolio de arquitecto: especificar, elegir el proceso, medir si funciona y convencer a dirección. Los casos pasan a procesos que no tenían ninguno (dato maestro, organigramas, onboarding).',
    concepto: 'Portafolio de entregables evaluados con rúbrica', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 2 · Tanda 3: Microsoft 365, subagentes, hooks y revisión (04.2, 06.4, 06.7 y 10.3)',
    hicimos: [
      '04.2 Microsoft 365: briefing resuelto de la nueva política de movilidad interna con el conector (búsqueda acotada, enlace por dato, solo borradores) y entregable «Un briefing con fuentes».',
      '06.4 Subagentes: equipo resuelto para el informe de movilidad internacional (qué se delega, herramientas de solo lectura, modelo elegido a propósito) y entregable «Un subagente para tu trabajo».',
      '06.7 Hooks: candados resueltos del proyecto de brecha salarial (dos de siete reglas son hooks; grupos de menos de 5 personas) con el script probado de verdad, y entregable «Los candados de tu proyecto».',
      '10.3 Revisar sin programar: acta resuelta del cambio en el formulario de altas y entregable «El acta de revisión de un cambio real». Ocho preguntas nuevas en las pruebas 04, 06 y 10.',
    ],
    porque: 'Son las cuatro decisiones de un arquitecto que no programa: dónde buscar con permisos, a quién delegar y con qué modelo, qué no puede fallar nunca y cómo aceptar un trabajo que no sabe leer.',
    concepto: 'Delegar, blindar y revisar con evidencia', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 2 · Tanda 4: 12 lecciones clave con entregable (03.3, 06.2 y 11.2)',
    hicimos: [
      '03.3 Proyectos bien montados: proyecto compartido de consultas de vacaciones y permisos (conocimiento vigente y sin datos personales, límites en las instrucciones, prueba de diez preguntas) y entregable «Un proyecto listo para compartir».',
      '06.2 Patrones de agentes: flujo resuelto de revisión de ofertas de empleo (cadena, puerta en código, votación para el lenguaje discriminatorio, evaluador con 3 vueltas; la decisión sobre candidatos, fuera) y entregable «El diseño del flujo de un proceso tuyo».',
      '11.2 Varios usuarios: tabla de permisos y prueba de ataque de una app de vacaciones y permisos (el motivo del permiso, en su propio nivel de acceso) y entregable con la misma estructura. Seis preguntas nuevas en las pruebas 03, 06 y 11.',
    ],
    porque: 'Con estas tres, el alumno tiene 12 entregables revisables con rúbrica: un portafolio que cubre especificar, diseñar, delegar, blindar, evaluar, revisar y convencer.',
    concepto: 'Diseñar antes de construir: límites, patrones y permisos', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 2 cerrada: ideas del curso comprobadas y dos opcionales de análisis de datos',
    hicimos: [
      'Ideas del curso del Drive llevadas a sus lecciones solo cuando la documentación oficial las confirma: memoria automática, ámbitos y transporte de MCP, Tool Search, tipos de hook y el campo effort de los subagentes.',
      'Dos lecciones opcionales para la competencia C6: 04.A1 «Cifras que se pueden defender» (perfilar, definir, calcular, cuadrar y presentar) y 04.A2 «Power BI con Claude» (medidas DAX comprobadas en un trimestre a mano y servidor MCP oficial de Power BI).',
      'Plan actualizado: fase 2 hecha y lo pendiente para la fase 3.',
    ],
    porque: 'Un curso de un particular puede inspirar, pero en la academia solo entra lo que confirma la fuente oficial: lo que no aparece («auto dream», «un 95 % menos de contexto») se queda fuera.',
    concepto: 'Verificar antes de enseñar', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 3 · Comprobaciones y lección 09.5: tu HTML en la intranet',
    hicimos: [
      'Comprobadas en fuentes oficiales: el Real Decreto-ley 39/2026 en el BOE, Copilot Chat, la IA de Power Automate, la pestaña de Teams, el elemento web «Insertar» de SharePoint, NIST, ADKAR y Kirkpatrick. Lo que no se pudo leer literal (fechas y umbrales del real decreto, ISO 42001) queda apuntado y fuera de la academia.',
      '09.5 en formato v6: llevar la guía de bienvenida en HTML a la intranet y a Teams (por qué no basta subir el .html, el elemento web «Insertar», la pestaña de Teams) y entregable «La solicitud a TI para publicar un HTML tuyo».',
    ],
    porque: 'Era la pregunta del alumno desde el principio: cómo llevar algo hecho con IA a la web de la empresa. En una empresa, publicar es pedir a TI un alojamiento y un permiso con todo lo que necesitan para aprobarlo.',
    concepto: 'Publicar dentro de las reglas de TI', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 3 · Herramientas de Microsoft, adopción y transparencia retributiva',
    hicimos: [
      '09.2 en formato v6: qué hace Claude, qué Copilot Chat y qué un flujo con «Run a prompt», con el caso de los certificados de empresa y las licencias (flujo premium y créditos de AI Builder).',
      '08.4 en formato v6: plan de adopción del equipo de administración de personal con ADKAR (dónde se atasca cada persona) y Kirkpatrick (si la formación cambia algo). NIST AI RMF en 09.7.',
      'Lección nueva 08.6 «Transparencia retributiva con IA», escrita solo después de leer el articulado del Real Decreto-ley 39/2026 en el BOE: ofertas, solicitudes en dos meses, umbrales del 25 % y del 5 %, y fechas del 8/6/2027 y 8/6/2031. La 06.2 se corrige: retribución inicial y convenio, no «banda».',
    ],
    porque: 'La transparencia retributiva toca de lleno el trabajo del alumno (datos de plantilla y retribución) y es donde un analista con IA aporta más: cifras cuadradas, trazables y sin exponer a nadie, para que decidan las personas.',
    concepto: 'Leer la norma en la fuente antes de enseñarla', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Fase 4 · Comprar IA, entrevistas por rol, CV y LinkedIn y portafolio en el plan',
    hicimos: [
      'Lección nueva 08.7 «Comprar IA»: evaluar dos propuestas de proveedores (una de alto riesgo) con preguntas por escrito, prueba con casos propios, coste completo y una matriz con pesos escrita antes de las demostraciones.',
      'Modo entrevista por rol: 24 preguntas nuevas, cuatro por familia de roles, con respuestas que citan los entregables, y un filtro para preparar un rol concreto.',
      'Guía de CV y LinkedIn en cada rol de «Mi rol objetivo», hecha con el perfil real del alumno y protegida en el almacén privado; los resultados sin medir quedan como huecos.',
      'Hitos de portafolio en «Mi plan» que se marcan solos al llegar a 4, 8 y 12 entregables competentes.',
    ],
    porque: 'La academia ya enseña a hacer; esta fase convierte lo hecho en pruebas para el salto profesional: qué decir en una entrevista, cómo contarlo en el CV y cuánto portafolio llevas.',
    concepto: 'Del aprendizaje a la evidencia profesional', pilar: null,
  },
  {
    fecha: '2026-11-26', titulo: 'Modo oscuro del campus',
    hicimos: [
      'Los colores del diseño pasan a variables con dos versiones, clara y oscura; un botón en la cabecera elige Automático (el del sistema), Claro u Oscuro y se recuerda en el navegador.',
      'La barra lateral y la franja «Hoy toca» siguen oscuras en los dos temas; los bloques destacados se invierten; los pocos colores fijos (errores, sellos) tienen su versión oscura; los PDF salen siempre en claro.',
      'Propuesto con capturas en claro y oscuro antes de aplicarlo, y comprobado en ordenador y en móvil.',
    ],
    porque: 'Se estudia muchas horas y a cualquier hora: el tema oscuro cansa menos de noche. Y tener los colores en variables hace que cualquier cambio de diseño futuro se haga en un solo sitio.',
    concepto: 'Sistema de diseño con tokens: un cambio, todo el sitio', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Formato v7: lecciones por sesiones, lenguaje de experto y temario por bloques',
    hicimos: [
      'Diagnóstico del formato v6 (tablas que repiten la misma idea, demasiadas ideas por lección, primera pregunta al cabo de 25 minutos) y plan v7 en docs/plan-v7.md, revisado tras el comentario del alumno (v7.1).',
      'Lección piloto 02.3 en v7: un encargo de calibración del desempeño que recorre tres sesiones de una idea, «Por dentro» con el mecanismo y «Dilo como un experto» (equipo, perfil técnico y dirección).',
      'Cinco piezas interactivas sin librerías (elegir, clasificar, ordenar, detectar y mejorar) y progreso guardado por sesión.',
      'Navegación: barra lateral que se puede ocultar, panel «Temario» con los 5 bloques y portada agrupada por bloques. Comprobado con Playwright: 82 lecciones sin errores, móvil sin desplazamiento horizontal, modo oscuro y manual en PDF.',
      'Fuentes comprobadas una a una; la frase que atribuía a la guía de Claude Code «explorar, planificar y ejecutar» se corrigió porque la guía no lo dice.',
    ],
    porque: 'Para estudiar de verdad hace falta una idea cada vez, practicar cada pocos minutos y aprender el vocabulario con el que un experto explica y defiende sus decisiones.',
    concepto: 'Diseño instruccional: carga cognitiva, ejemplo resuelto y práctica de recuperación', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 02 completo en formato v7',
    hicimos: [
      'Las otras cinco lecciones del módulo 02 pasan a v7, cada una con un encargo de un proceso de RR. HH. distinto: absentismo para el comité de planta (02.1), comunicado de turnos (02.2), programa de mentoring (02.4), candidaturas hacia Power BI (02.5) y rotación para dirección (02.6).',
      'Cada sesión añade su término del oficio con «Dilo como un experto» (especificación de la tarea, análisis de causa raíz, evaluador-optimizador, few-shot, contrato de datos, supervisión humana, minimización, trazabilidad de una métrica…).',
      'Un entregable con rúbrica nuevo en cada lección: el módulo pasa de 1 a 6 entregables para el portafolio.',
      'Las 16 afirmaciones nuevas comprobadas en la fuente (guía de Anthropic, AI Act y RGPD); dos se matizaron para ajustarse al texto exacto.',
    ],
    porque: 'El módulo 02 es la base de todo lo demás: con él completo, el alumno puede estudiar un módulo entero con el formato nuevo y valorar si migramos el resto así.',
    concepto: 'Verificar cada afirmación en su fuente antes de enseñarla', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Apertura y cierre de módulo (fase 3 del plan v7)',
    hicimos: [
      'Página de apertura del módulo 02: por qué importa, el hilo de casos, requisitos y un diagnóstico de una pregunta por lección que marca en el recorrido qué lecciones ir rápido y cuáles estudiar a fondo.',
      'Página de cierre: las ideas del módulo, qué lección aplicar según el problema, lo esencial lección a lección, el vocabulario del módulo (18 términos) y el estado de los entregables.',
      'Proyecto del módulo con rúbrica: el kit de peticiones de un proceso del equipo, que une los seis entregables.',
      'Los textos del módulo van en el almacén privado, como las lecciones (lecciones/m02/guia.js).',
    ],
    porque: 'Un máster no son lecciones sueltas: cada módulo necesita decir por qué importa, por dónde empezar según lo que ya sabes y cerrar con una pieza que lo demuestre.',
    concepto: 'Diseño de programa: diagnóstico inicial, síntesis y evaluación integradora', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 01 completo en formato v7 y publicado',
    hicimos: [
      'Las ocho lecciones del módulo 01 (Entiende la IA) en v7: cada una con su encargo de RR. HH., tres sesiones de una idea, «Por dentro», «Dilo como un experto», ejercicios interactivos y un entregable con rúbrica.',
      'Apertura del módulo con diagnóstico de ocho preguntas, y cierre con síntesis, vocabulario y el proyecto «Informe de viabilidad de un caso de IA».',
      'Afirmaciones nuevas comprobadas en las fuentes (interpretabilidad, alucinaciones, buenas prácticas de Claude Code, agentes); los precios se mantienen con la verificación del 25 de noviembre.',
      'Publicados en el campus los módulos 01 y 02.',
    ],
    porque: 'El alumno empieza el máster por el módulo 01: sin él en el formato nuevo no podía estudiar con el método nuevo desde el principio.',
    concepto: 'Priorizar por el recorrido real del usuario, no por el orden del plan', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 03 completo en formato v7 y publicado',
    hicimos: [
      'Las seis lecciones del módulo 03 (Organiza tu trabajo) en v7, cada una con su encargo de RR. HH., sesiones de una idea, «Dilo como un experto» y un entregable con rúbrica.',
      'Términos del oficio del módulo: alcance, divulgación progresiva, fuente única de verdad, memoria persistente, retención de datos, base de conocimiento, prueba de aceptación, disparador de activación, riesgo de cadena de suministro, tokens de diseño, modelo auditable e inyección de instrucciones.',
      'Apertura con diagnóstico de seis preguntas y cierre con el proyecto «El espacio de trabajo con IA de un proceso de tu equipo».',
    ],
    porque: 'Es el módulo que convierte pedir bien en organizar el trabajo: lo que permite que un equipo entero obtenga resultados iguales.',
    concepto: 'De la petición al sistema de trabajo', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 05 completo en formato v7',
    hicimos: [
      'Las cinco lecciones del módulo 05 (Proyectos grandes) y la ampliación 05.A1 en v7, con cinco proyectos de RR. HH. distintos: encuesta de clima, dato maestro, certificados, informe de plantilla y cuadro de mando de formación.',
      'Términos del oficio: reproducibilidad, instrucciones persistentes, defensa en profundidad, criterio de aceptación, caso sembrado, especificación, ingeniería de contexto, andamiaje, traspaso entre sesiones, carga condicional, control determinista, precedencia explícita, corte vertical, definición de terminado y punto de restauración.',
      'Datos contrastados de nuevo con las fuentes oficiales: CLAUDE.local.md se añade a mano al .gitignore y añadir «IMPORTANT» probablemente no arregla una regla ignorada.',
      'Apertura con diagnóstico y cierre con el proyecto «Un proyecto de semanas, arrancado y en marcha».',
    ],
    porque: 'Es el módulo donde se tuercen la mayoría de los proyectos con IA: el método (especificar, preparar, repartir reglas y avanzar por fases) separa una demo de un proyecto que se entrega.',
    concepto: 'Gobierno de proyectos largos con agentes', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 04 completo en formato v7',
    hicimos: [
      'Las seis lecciones del módulo 04 (Conecta y trabaja con archivos) y las ampliaciones 04.A1 y 04.A2 en v7, con casos de selección, movilidad interna, el Excel de plantilla, el comité de empresa, la réplica de la base de datos y el cierre trimestral.',
      'Términos del oficio: permisos delegados, mínimo privilegio, inyección de instrucciones, recuperación en origen, consentimiento de administrador, trazabilidad, dependencia aguas abajo, cambio no disruptivo, agente, autonomía graduada, punto de control humano, superficie de herramientas, cuenta de servicio de solo lectura, contexto acumulado, higiene de contexto, perfilado, definición operativa, conciliación y modelo semántico.',
      'Datos contrastados de nuevo: nombres exactos de los ajustes de herramientas, Microsoft 365 conserva lo que entra en un chat guardado, el permiso de borrado de Cowork no cubre el uso del ordenador y roots y sampling de MCP quedaron obsoletos en julio de 2026.',
      'Apertura con diagnóstico y cierre con el proyecto «La propuesta de conexión de un proceso de tu equipo».',
    ],
    porque: 'Es el módulo en el que la IA llega a los datos reales: el criterio de acceso mínimo y aprobación es lo que permite proponerlo a TI y a protección de datos.',
    concepto: 'Conectar con mínimo privilegio', pilar: null,
  },
  {
    fecha: '2026-11-27', titulo: 'Módulo 06 completo en formato v7',
    hicimos: [
      'Las ocho lecciones del módulo 06 (Agentes y Claude Code) y la ampliación 06.A1 en v7, con casos de RR. HH.: la directora que pide «un agente», las ofertas de empleo, el script de rotación, la movilidad internacional, la limpieza de exportaciones, el agente de consultas de plantilla, la brecha salarial y la política de permisos.',
      'Términos del oficio: sistema agéntico, errores en cascada, condición de parada, puerta de control, votación, evaluador-optimizador, agente de programación, modo de permisos, prueba de regresión, aislamiento de contexto, revisión independiente, delegación, carga bajo demanda, procedimiento empaquetado, invocación, consolidación de herramientas, poka-yoke, minimización de datos, control determinista, código de salida, cobertura de control, precedencia de denegación, configuración por capas, sandbox, rama, conflicto de fusión y revisión de código.',
      'Datos corregidos tras contrastar: saltar permisos tampoco pregunta al escribir en .git o .claude, el orden real de prioridad de los ajustes, Explore usa el modelo de la conversación y el efecto del código 2 depende del momento del hook.',
      'Apertura con diagnóstico de ocho preguntas y cierre con el proyecto «El diseño de un agente para un proceso de tu equipo».',
    ],
    porque: 'Es el módulo del salto de «la IA me ayuda» a «la IA hace el trabajo y yo lo superviso», con el criterio para hacerlo con control.',
    concepto: 'Delegar en agentes con control', pilar: null,
  },
  {
    fecha: '2026-11-28', titulo: 'Piloto «recordar al hacer» en la lección 02.3',
    hicimos: [
      'Auditoría del campus (82 lecciones) y plan de mejora pactado: no se recorta ni se reordena el temario; se ataca el problema de recordar lo estudiado al escribir prompts.',
      'Hazlo de memoria (cierre de la 02.3): dos retos, uno de RR. HH. y otro personal (comparar dos ofertas de hipoteca). Se escribe sin mirar, se compara con una lista y lo que falta vuelve a las Tarjetas de repaso en 2 días.',
      'Tarjetas de repaso con dos tipos nuevos: errores frecuentes («¿qué harías en su lugar?») y retos de escribir de memoria, que recuerdan qué faltó la última vez.',
      'Botón «Antes de un prompt» en la barra superior: los puntos que no pueden faltar y la plantilla principal, a mano mientras trabajas.',
    ],
    porque: 'Leer y reconocer no es lo mismo que producir: al escribir un prompt hay que recuperar lo aprendido sin ayuda, y eso solo se entrena practicándolo (práctica de recuperación) y con una ayuda a mano en el momento de uso.',
    concepto: 'Práctica de recuperación y ayudas en el momento de uso', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: 'Una academia para cualquier puesto: limpieza previa',
    hicimos: [
      'El nombre del sistema interno de RR. HH. se sustituye por «el sistema de RR. HH.» en todo el campus (98 menciones en 41 archivos) y la regla de CLAUDE.md pasa a pedir la forma general de una exportación, sin nombres reales de personas, empresas ni sistemas.',
      'Los roles muestran a cualquier persona un «qué falta» general; la versión personal del alumno, su fecha objetivo y la guía de CV se mueven al contenido protegido y solo se ven en la cuenta del propietario.',
      'En las 20 lecciones de la ruta crítica, 33 frases de explicación que citaban el caso de RR. HH. quedan en términos generales; el caso sigue en el encargo, los ejemplos y los ejercicios, que son lo que cambiará por familia de puesto.',
      'Un nombre de persona de aspecto real en un ejercicio se sustituye por un hueco ficticio.',
    ],
    porque: 'Antes de crear casos por familia (Finanzas, Datos, Automatización…), la explicación tiene que valer para todos y no puede llevar datos personales ni nombres internos.',
    concepto: 'Separar método y caso; minimización de datos personales', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: 'Piloto «Lo clave en 2 minutos» en la 02.3',
    hicimos: [
      'Se retira «Hazlo de memoria» (escribir un prompt entero sin mirar): no encaja con el día a día, en el que no hay tiempo para ejercicios largos.',
      'En su lugar, en el cierre: seis frases que no pueden faltar (cuándo, la frase y qué evita), tres ejemplos «así no / así sí» y tres ejercicios de 30 segundos para elegir o encontrar el fallo.',
      'Las frases entran en Tarjetas de repaso como «situación → ¿qué frase pones?», y el botón «Antes de un prompt» muestra la estructura, las frases y la plantilla.',
    ],
    porque: 'Lo que se usa al escribir un prompt son unas pocas decisiones de estructura y frases concretas; se aprenden mejor con ejemplos y repaso corto que con ejercicios largos.',
    concepto: 'Ayudas de trabajo (job aids) y práctica espaciada breve', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: 'Rediseño del campus: sistema «Claustro»',
    hicimos: [
      'Cuatro direcciones visuales prototipadas (portada y lección, escritorio, móvil y oscuro) a partir de referencias: Claude Academy, el catálogo antiguo de Anthropic, Brilliant y Evergreen Nexus University. El alumno eligió la D, «Claustro».',
      'Sistema nuevo en la carcasa del campus: piedra, tinta, verde perenne para la marca y la acción, violeta solo para decisiones de arquitecto y azul petróleo con ✓ para lo completado. Familjen Grotesk en peso medio y Newsreader para leer.',
      'Aplicado por pantallas: portada (panel verde con curva, cifras en marco de líneas, temario como facultades), lección (etapas en píldora, el caso entre líneas, «Dilo como un experto» en verde), Mi progreso, Mi plan, Biblioteca, manual en PDF y acceso.',
      'Arreglos: el botón principal pasa de 3,2:1 a 9:1 de contraste y lo completado de 4,3:1 a 6,1:1; la Biblioteca ya no se sale de ancho en el móvil; el módulo actual de la barra lateral vuelve a leerse.',
    ],
    porque: 'Un máster de referencia necesita una identidad propia que transmita rigor y calidez, sea cómoda para estudiar y convenza a una empresa; y cumplir AA no es opcional.',
    concepto: 'Sistemas de diseño con tokens semánticos y contraste WCAG', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: '«Lo clave en 2 minutos» en la ruta crítica de los módulos 01 y 02',
    hicimos: [
      'Ocho lecciones más con frases que no pueden faltar, ejemplos «así no / así sí» y tres ejercicios de 30 segundos: la brújula, tokens y coste, verificar, las cinco piezas, corregir, ejemplos y rol, salidas estructuradas y datos de personas.',
      'El botón «Antes de un prompt» muestra primero, y abierta, la lección en la que estás; las demás, plegadas.',
    ],
    porque: 'El piloto de la 02.3 funcionó: lo que se usa al escribir son unas pocas frases y decisiones, y se fijan mejor con ejemplos y repaso corto.',
    concepto: 'Ayudas de trabajo y práctica espaciada breve', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: 'Claustro · Medianoche: color y detalles',
    hicimos: [
      'El verde de marca pasa a azul medianoche (elegido entre tres paletas prototipadas); lo completado vuelve a ser verde y el violeta sigue reservado a las decisiones de arquitecto.',
      'Detalles: fondo con resplandor y retícula de puntos, paneles de marca con degradado y sombra, anillos de líneas que se dibujan y texto que entra por capas en la portada (una vez por sesión), barra de avance que se llena, tarjetas que se elevan, progreso de lectura en las lecciones, número de sesión en contorno y palabras clave subrayadas.',
      'Todo respeta «reducir movimiento» y los PDF siguen saliendo en claro.',
    ],
    porque: 'Un azul de tinta transmite rigor ante una empresa y deja destacar el violeta de las decisiones; el movimiento, con mesura, da sensación de producto cuidado sin distraer del estudio.',
    concepto: 'Movimiento con propósito y accesibilidad (prefers-reduced-motion)', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: '«Lo clave en 2 minutos» en toda la ruta crítica',
    hicimos: [
      'Once lecciones más (módulos 03 a 06): dónde va cada cosa, proyectos, skills, Office, uso eficiente, arrancar un proyecto, especificar, fases, qué es un agente, patrones y permisos. Ya son las 20 lecciones de la ruta crítica.',
    ],
    porque: 'La ruta crítica es lo que sostiene el resto del máster: con sus frases clave y ejercicios rápidos, el alumno tiene a mano lo esencial de cada decisión.',
    concepto: 'Ayudas de trabajo y práctica espaciada breve', pilar: null,
  },
  {
    fecha: '2026-11-29', titulo: 'Casos por puesto: cinco familias en las lecciones piloto',
    hicimos: [
      'Nuevo js/casos.js: cada lección puede tener un caso por familia de puesto (Finanzas y control, Datos y BI, Automatización e IA, Consultoría y Formación). El caso cambia solo el encargo, sus preguntas, el problema de cada sesión y el enunciado del entregable; la explicación, las plantillas y la rúbrica son las mismas.',
      'Selector «Caso de…» en la cabecera de la lección, con el aviso «Pendiente de revisión por una persona del ámbito». Se recuerda la familia elegida; si no se elige, se toma la del primer rol objetivo.',
      '15 casos en las tres lecciones piloto (01.5, 02.1 y 02.3). contenido.js acepta ahora archivos con CASOS (aprobado por el alumno), que viajan dentro del paquete protegido de su módulo.',
    ],
    porque: 'Una persona de finanzas o de formación aprende igual de rápido que una de RR. HH. si el encargo se parece a su día a día. Separar el caso de la lección permite añadir familias sin duplicar el método.',
    concepto: 'Separar contenido y variantes (sobrescritura parcial de datos)', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Casos por puesto: módulo 02 completo',
    hicimos: [
      '20 casos más para las cinco familias en 02.3 Ejemplos, rol y razonamiento, 02.4 Salidas estructuradas, 02.5 Cuando no te gusta el resultado y 02.7 Peticiones sobre datos de personas. Las seis lecciones de la ruta crítica del módulo 02 ya tienen caso por familia (35 casos en total).',
      'En datos de personas, cada familia tiene su propio dilema de límites: coste de personal, datos de salud de clientes, productividad de técnicos, anonimato en una encuesta de clima y «compromiso» en la formación.',
    ],
    porque: 'El módulo 02 es donde se aprende a pedir: si el encargo se parece al trabajo de cada uno, las frases y las estructuras se recuerdan mejor.',
    concepto: 'Transferencia: el mismo método en contextos distintos', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Casos por puesto: módulos 01 y 03 completos',
    hicimos: [
      '25 casos más: 01.0 La brújula, 01.2 Tokens y coste, 03.1 Dónde va cada cosa, 03.3 Proyectos y 03.4 Skills, para las cinco familias. Los módulos 01, 02 y 03 ya tienen caso por familia en toda su ruta crítica (60 casos).',
      'En tokens, cada familia clasifica 2.000 textos cortos, el mismo volumen que el caso base: así la estimación de coste verificada de la lección sigue valiendo.',
      'Una frase de la brújula que nombraba el caso de RR. HH. queda en términos generales.',
    ],
    porque: 'Con los tres primeros módulos cubiertos, cualquier perfil puede hacer la base del máster con encargos de su propio trabajo.',
    concepto: 'Plantillas de datos: generar variantes sin repetir la estructura', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Casos por puesto: módulos 04 y 05 completos',
    hicimos: [
      '25 casos más: 04.3 Excel, Word y PowerPoint, 04.6 Uso eficiente, 05.1 Arrancar un proyecto, 05.2 Especificar y 05.5 Trabajar por fases, para las cinco familias. Ya son 85 casos: los módulos 01 a 05 tienen caso por familia en toda su ruta crítica.',
      'Cada familia tiene su propia regla que Claude no puede deducir (qué es un cliente activo, cómo se reparten los costes, cuándo un curso está finalizado) y su propio cruce difícil entre dos sistemas.',
    ],
    porque: 'En los módulos de proyectos el encargo pesa más: arrancar, especificar y planificar se aprenden mejor sobre un proyecto que se parece al tuyo.',
    concepto: 'Conocimiento del dominio: lo que el modelo no puede deducir', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Casos por puesto: toda la ruta crítica',
    hicimos: [
      '15 casos más en 06.1 Qué es un agente, 06.2 Patrones y 06.8 Permisos. Las 20 lecciones de la ruta crítica (módulos 01 a 06) tienen ya caso para las cinco familias: 100 casos, todos pendientes de revisión por una persona del ámbito.',
      'En patrones, la revisión delicada de cada familia se apoya en políticas internas de tu empresa (información confidencial, datos de clientes, cláusulas de riesgo, lenguaje inclusivo), sin afirmaciones legales nuevas.',
      'Dos frases de las explicaciones que nombraban el caso de RR. HH. quedan en términos generales.',
    ],
    porque: 'Con la ruta crítica completa, una persona de cualquier familia puede hacer el núcleo del máster con encargos de su propio trabajo.',
    concepto: 'Cobertura completa antes que profundidad parcial', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Chat y Cowork ya son un solo Claude: temario al día',
    hicimos: [
      'Comprobado en el centro de ayuda oficial: chat y Cowork son una sola conversación. No se elige modo; si la tarea necesita archivos o código, Claude sigue en un entorno aislado en la nube o, con Claude Desktop abierto, en las carpetas de confianza. Claude Code sigue aparte.',
      '01.0 La brújula: chat, agente y sistema pasan de «dónde hablas» a «qué tipo de trabajo es»; la pregunta inicial ya no es dónde, sino cómo se pide (pregunta o encargo). Las tareas programadas entran como sistema.',
      '01.6 El mapa: cuatro superficies (Claude, Claude en Chrome, Claude Code y API). 04.4 pasa a «Claude trabajando con tus archivos», con los permisos Manual y Auto (Auto viene por defecto en Pro, Max, Ultra y Team: para una tarea nueva con datos de personas hay que cambiarlo).',
      'Corregidas las menciones sueltas en otras lecciones, las pruebas, los sellos de las plantillas y el Selector de prompts.',
    ],
    porque: 'Lo pidió el alumno al notar el cambio. Un máster sobre una herramienta que cambia cada pocos meses tiene que revisarse contra la fuente oficial, no contra lo que recordamos.',
    concepto: 'Mantenimiento del contenido: verificar contra fuentes oficiales y fechar cada dato', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Diagnóstico por familia de puesto',
    hicimos: [
      'Nueva sección Diagnóstico (barra lateral y portada): 16 preguntas de decisión, 8 comunes y 8 con encargos de tu puesto, para las seis familias. Las preguntas viajan protegidas en el paquete del módulo 01.',
      'El resultado sale de las competencias de cada lección: qué dominas, qué tienes a medias y qué reforzar, y por qué lección empezar (la primera de la ruta entre las falladas que no has hecho). Debajo, cada respuesta con su porqué y el enlace a la lección.',
      'Las preguntas de la brújula usan ya la nueva forma (qué tipo de trabajo es y cómo se pide, con chat y Cowork unidos). La prueba automática detectó que la respuesta correcta caía demasiado en la opción del medio y se repartió.',
    ],
    porque: 'Un diagnóstico al empezar evita estudiar lo que ya dominas y señala por dónde empezar con encargos de tu propio puesto.',
    concepto: 'Evaluación diagnóstica y validación de los propios ítems (sesgo de posición)', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Módulo 10 en el formato por etapas',
    hicimos: [
      'Las seis lecciones de «Dirigir agentes sin programar» pasan al formato por etapas: encargo, tres sesiones con su «Dilo como un experto» y su ejercicio, taller y cierre. Un mismo hilo de RR. HH. (el panel de onboarding y una herramienta de solicitudes de formación, con datos ficticios) y entregable con rúbrica en todas.',
      'Apertura y cierre del módulo: por qué importa, diagnóstico de 6 preguntas, síntesis, tabla de qué lección aplicar y proyecto final del módulo con rúbrica.',
      'Fuentes de Claude Code contrastadas de nuevo. Dos correcciones: el rewind sí deshace lo que un comando de terminal cambia en archivos que Claude ya había editado (se le escapan los que solo tocó la terminal y los de subagentes) y puede descartar cambios hechos a mano; /rename existe y las sesiones se retoman por nombre. La pregunta de la prueba sobre el rewind se ajustó.',
    ],
    porque: 'Es el siguiente módulo de la ruta y el que convierte al alumno en jefe de proyecto de agentes: pedir, revisar y aceptar sin programar.',
    concepto: 'Revisar el contenido existente contra la fuente antes de migrarlo', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Módulo 11 en el formato por etapas',
    hicimos: [
      'Las seis lecciones de «Entender la tecnología sin programar» pasan al formato por etapas, con un hilo común: una app de vacaciones y permisos para 40 personas (datos ficticios), de las piezas a la auditoría final, y un proyecto personal para la lección de pagos (vender un pack de plantillas, en modo de prueba). Entregable con rúbrica en todas.',
      'Apertura y cierre del módulo con diagnóstico, síntesis, tabla de qué lección aplicar y proyecto: la ficha técnica de una herramienta para el equipo.',
      'Fuentes contrastadas de nuevo y precisadas: Supabase retira sus claves antiguas a principios de 2027 y las tablas nuevas pueden dar permisos por defecto a los visitantes; la API de Claude no conserva por defecto, con excepciones concretas; artefactos con almacenamiento solo en planes de pago y enlace externo solo si el propietario lo activa; en Stripe, solo lo que dice su guía sobre las obligaciones de tarjetas.',
    ],
    porque: 'Es el siguiente módulo de la ruta: el vocabulario para encargar, decidir y aceptar herramientas con datos de personas sin programar.',
    concepto: 'Precisión en las afirmaciones: decir solo lo que dice la fuente', pilar: null,
  },  {
    fecha: '2026-11-29', titulo: 'Módulo 09 en el formato por etapas',
    hicimos: [
      'Las siete lecciones de «IA y automatización en la empresa» pasan al formato por etapas con un hilo común: los certificados de empresa (cifras ficticias), del mapa y la priorización al gobierno y el caso profesional, y una guía HTML para la intranet en la 09.5. Entregable con rúbrica en todas.',
      'Apertura y cierre del módulo con diagnóstico de siete preguntas, síntesis, tabla de qué lección aplicar y proyecto: un proceso automatizado con IA, de la ficha al caso (la base del hito P2).',
      'Fuentes contrastadas de nuevo: Claude en Power Automate (experimental, desactivado por defecto en la UE y Reino Unido, cambios anunciados desde el 9-12-2026), créditos de AI Builder, Copilot Chat y su acceso a datos de trabajo, el conector de aprobaciones, OWASP 2026 en su orden actual, el NIST AI RMF en revisión y la inserción de contenido en SharePoint.',
    ],
    porque: 'Es el módulo que convierte lo aprendido en un proceso real automatizado y gobernado: la pieza central del perfil profesional.',
    concepto: 'Del piloto al sistema gobernado: medir, controlar y documentar', pilar: null,
  },  {
    fecha: '2026-12-01', titulo: 'Hábitos base: el hilo que une las lecciones (piloto en el módulo 02)',
    hicimos: [
      'Catálogo de diez hábitos base (js/datos/habitos.js), cada uno con la sesión donde nace: elegir dónde va, dar la fuente, el contexto justo, verificar según el riesgo, delegar con criterio de terminado, las cinco piezas, diagnosticar antes de corregir, enseñar con ejemplos, el formato según el destino y los datos mínimos.',
      'Las sesiones que necesitan un hábito anterior llevan una pregunta de recuperación («Lo que ya sabes»), con la respuesta plegada y el enlace a su origen. De ese único campo salen «Lo que ya traes» en la apertura, «Vuelve en…» en la sesión de origen, las tarjetas de repaso y el panel de hábitos de Mi progreso.',
      'Piloto en el módulo 02: doce preguntas, dos por lección, que repasan los hábitos del 01 y los de las lecciones anteriores del 02.',
    ],
    porque: 'Lo del módulo 01 se olvida justo cuando la tarea se complica. Recuperarlo con esfuerzo en cada módulo, en vez de releerlo, lo fija; repetir la explicación solo alargaría las lecciones.',
    concepto: 'Currículo en espiral y práctica de recuperación: una sola fuente para el hilo entre lecciones', pilar: null,
  },  {
    fecha: '2026-12-01', titulo: 'Hábitos base en los módulos 03 y 05',
    hicimos: [
      'Veintitrés preguntas de recuperación nuevas: once en el módulo 03 y doce en el 05 (con la lección opcional del caso de la academia). Repasan los hábitos del 01 y el 02 donde de verdad hacen falta: dar la fuente al montar un proyecto, verificar una skill ajena, los datos mínimos antes de dárselos a un agente o diagnosticar antes de insistir.',
      'Tres hábitos nuevos que nacen en estos módulos y ya vuelven dentro de ellos: cada regla en su sitio y en uno solo (03.1), probar con casos de respuesta conocida (03.3) y lo que no puede fallar se impone (05.4).',
      'La prueba comprueba ahora que la lección que cita cada pregunta es la de origen del hábito: encontró una referencia equivocada en el piloto del 02, ya corregida.',
    ],
    porque: 'El 03 y el 05 son donde el trabajo deja de ser una conversación: lo aprendido al pedir se convierte en archivos, reglas y proyectos, y ahí es donde más se olvida.',
    concepto: 'Comprobar automáticamente las referencias cruzadas del contenido', pilar: null,
  },  {
    fecha: '2026-12-01', titulo: 'Hábitos base en los módulos 04 y 06',
    hicimos: [
      'Treinta y dos preguntas de recuperación nuevas: quince en el 04 (con sus dos opcionales) y diecisiete en el 06 (con worktrees). En conectores, agentes y permisos vuelven sobre todo los datos mínimos, imponer lo que no puede fallar, delegar con criterio de terminado y probar con casos conocidos.',
      'Tres hábitos nuevos, dieciséis en total: el nivel más pequeño que funciona (01.4), el permiso mínimo (04.1) y tratar lo que no has escrito tú como dato, no como órdenes (04.1).',
      'Revisadas contra los casos de las familias B a F las sesiones con caso propio, para que ninguna pregunta contradiga el encargo de otra familia.',
    ],
    porque: 'En el 04 y el 06 Claude deja de responder y empieza a actuar: los hábitos de pedir y verificar se convierten en permisos, límites y pruebas.',
    concepto: 'Del hábito al control: lo que en el chat es una frase, en un agente es un permiso', pilar: null,
  },  {
    fecha: '2026-12-01', titulo: 'Hábitos base en los módulos 10, 11 y 09',
    hicimos: [
      'Treinta y cuatro preguntas de recuperación nuevas: once en el 10, diez en el 11 y trece en el 09. Es donde todos los hábitos se juntan en proyectos reales: diagnosticar antes de corregir cuando el agente se atasca, imponer en la base de datos lo que un filtro solo muestra, comprobar el pago contra la pasarela o tratar como dato una solicitud que intenta manipular al flujo.',
      'Dos hábitos nuevos, dieciocho en total: un cambio por ciclo, y guardado (10.1), y si una regla lo resuelve, sin IA (11.5), que vuelve al decidir qué pasos del proceso llevan IA en el 09.',
      'Con esto, todos los módulos migrados al formato por etapas (01 a 06, 09, 10 y 11) están unidos por el mismo hilo: el 07, el 08 y el 12 lo llevarán de serie al migrarlos.',
    ],
    porque: 'Los proyectos de final de ruta son donde se nota si un hábito se ha quedado: el mismo consejo del módulo 01 decide aquí si un flujo es seguro o no.',
    concepto: 'Transferencia: aplicar lo aprendido en un contexto nuevo y más complejo', pilar: null,
  },  {
    fecha: '2026-12-02', titulo: 'Módulo 07 en el formato por etapas, con el hilo de hábitos de serie',
    hicimos: [
      'Las seis lecciones de «Arquitectura en producción» (cuatro y dos opcionales) pasan al formato por etapas con un solo sistema de principio a fin: el extractor de solicitudes de cambio del dato maestro (datos ficticios), que se mide, aprende a fallar, resiste correos de ataque y se publica y mantiene cuando su modelo anuncia la retirada. Entregable con rúbrica en todas; antes, cinco de seis no lo tenían.',
      'Apertura y cierre del módulo con diagnóstico de seis preguntas, síntesis, tabla de qué lección aplicar y proyecto: un sistema con IA listo para producción. Tres preguntas nuevas al final de la prueba.',
      'Fuentes contrastadas de nuevo: el 429 por tope de gasto no trae tiempo de espera y pausa el uso hasta el mes siguiente; el 504 y el 413; los reintentos del SDK (408, 409, 429 y 5xx, de 0,5 a 8 s); los siete motivos de parada; la caché (lectura al 10 %, menos en algunos modelos, y orden herramientas, sistema y mensajes); lotes, obsolescencias y las defensas de la guía contra la inyección (codificar el contenido ajeno, filtrar resultados de herramientas y atacar tu propio sistema).',
      'Primer módulo migrado con los hábitos base de serie: doce preguntas de recuperación (probar, un cambio por ciclo, diagnosticar, formato, lo externo es dato, permiso mínimo, imponer, contexto justo, nivel más pequeño y dar la fuente).',
    ],
    porque: 'Es el módulo que separa una demostración de un sistema en el que una empresa puede confiar: lo que pregunta TI y lo que debe entregar un proveedor.',
    concepto: 'De piloto a producción: medir, fallar bien, defender y mantener', pilar: null,
  },  {
    fecha: '2026-12-02', titulo: 'Módulo 08 en el formato por etapas',
    hicimos: [
      'Las siete lecciones de «Gobierno, negocio y carrera» pasan al formato por etapas con un hilo común: la cartera de propuestas de IA que llega al referente del área (datos ficticios). Ficha para el DPD, clasificación según el AI Act, caso de negocio del organigrama, adopción con ADKAR y Kirkpatrick, caso de estudio para la evaluación anual, transparencia retributiva y compra de dos herramientas. Entregable con rúbrica en todas; antes, tres no lo tenían.',
      'Apertura y cierre del módulo con diagnóstico de siete preguntas, síntesis, tabla de qué lección aplicar y proyecto: la hoja de ruta de IA de tu área. Tres preguntas nuevas al final de la prueba.',
      'Fuentes contrastadas de nuevo: la página del AI Act de la Comisión (actualizada el 27-11-2026; la novena práctica prohibida se aplica desde el 2-12-2026), el Real Decreto-ley 39/2026 (todas las cifras y fechas coinciden) y las notas de la AEPD (la de currículums es un apercibimiento del 23-9-2026).',
      'Doce preguntas de recuperación de hábitos base. La guía personal de CV (protegida) no se ha tocado: sigue pendiente separarla antes de invitar a nadie.',
    ],
    porque: 'Es el módulo que convierte saber construir en saber gobernar, convencer y liderar: lo que hace que una empresa confíe en un referente de IA.',
    concepto: 'Gobierno de la IA: permitido, aprobado, adoptado y demostrado', pilar: null,
  },
  {
    fecha: '2026-12-03', titulo: 'Módulo 12 en el formato por etapas: el recorrido principal completo',
    hicimos: [
      'Las cinco fases del proyecto final pasan al formato por etapas con un hilo común: el asistente de RR. HH. (informe mensual de rotación y buzón de consultas, datos ficticios), o cualquier caso propio que cumpla los mismos criterios. Elegir y especificar, diseñar con un control por riesgo, construir por fases con agentes, medir y evaluar la IA, y gobernar y contar. Entregable con rúbrica en todas; antes, ninguna lo tenía.',
      'Apertura y cierre del módulo con diagnóstico de cinco preguntas, síntesis, tabla de qué fase aplicar y proyecto: tu caso insignia de principio a fin. Tres preguntas nuevas al final de la prueba.',
      'Diez preguntas de recuperación de hábitos base, de los módulos 01 a 11. Con este módulo, todo el recorrido principal está en el formato por etapas; solo quedan en el anterior dos lecciones de ampliación del módulo 01 (01.A1 y 01.A2).',
    ],
    porque: 'El proyecto final es la prueba de criterio que junta todo el máster: un caso medido, seguro, gobernado y contado, que se puede enseñar sin datos de la empresa.',
    concepto: 'Del problema al resultado: especificar, diseñar, construir, medir y gobernar', pilar: null,
  },
  {
    fecha: '2026-12-03', titulo: 'La guía personal de CV, fuera del módulo 08',
    hicimos: [
      'La guía de CV con el perfil real sale del paquete del módulo 08 y pasa a uno propio, privado/personal.js, que solo se descarga si la cuenta es de administrador.',
      'Nueva regla del almacén: lo que está bajo privado/ solo lo leen los administradores (supabase/privado.sql), con su prueba de dos usuarios que se deshace sola (supabase/prueba-privado.sql).',
      'El módulo 08 se publica de nuevo sin la guía. El modo entrevista, que es general, se queda en el módulo.',
    ],
    porque: 'Ocultar algo en pantalla no lo protege: lo protege que el servidor no lo entregue. Era lo que faltaba para poder invitar a otras personas.',
    concepto: 'Seguridad en el servidor, no en la interfaz', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Piloto del formato «caso de empresa primero»: Patrones de orquestación',
    hicimos: [
      'Tras tu valoración (demasiada teoría, test fáciles, pocos prompts profesionales y poca profundidad en lo que se decide), aprobaste un temario nuevo de Agentes de diez lecciones y un formato nuevo. La lección piloto es 06.2 Patrones de orquestación.',
      'Cinco sesiones con cuatro sectores: el mapa de decisión, 300 facturas en una cadena con puertas (finanzas), 12 empresas en paralelo con votación (mercados), un orquestador para un plan de formación (educación) y un evaluador para el informe de absentismo (RR. HH.). Cada una con un caso resuelto de principio a fin para leer sin gastar tokens.',
      'Piezas nuevas: escenarios de decisión con varias variables y auditorías con varios fallos. Banco de siete prompts profesionales, entre ellos el encargo a Claude Code para montar una cadena con puertas.',
      'Fuentes contrastadas: Building effective agents, el sistema de investigación multiagente de Anthropic (agente ≈4× y multiagente ≈15× los tokens de un chat; +90,2 % en su evaluación interna) y la documentación de subagentes y equipos de agentes de Claude Code.',
    ],
    porque: 'La diferencia profesional está en decidir el patrón, delegar bien y saber cuánto cuesta; y se aprende viendo casos completos y decidiendo en escenarios difíciles, no con test fáciles.',
    concepto: 'Flujos frente a agentes: el escalón más bajo que resuelve la tarea', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Plan de estudios por disciplinas y primer tema del bloque de Agentes',
    hicimos: [
      'Aprobaste el plan de estudios v8: 12 bloques de disciplina más orientación y 80 temas, cada concepto importante con su tema a fondo. Añadiste Claude a fondo (proyectos, skills, conectores frente a API, artefactos), Tecnología para consultores (web, HTML, JSON, APIs, bases de datos, nube, identidad) y Ciberseguridad. En lugar de TFM, nueve retos en tu puesto con Claude Enterprise.',
      'Tema 8.1 «Flujo fijo o agente» rehecho: la escalera de autonomía, seis criterios para decidir con su coste, el agente acotado que investiga la caída del margen paso a paso y el memo de decisión para defenderlo ante un cliente.',
      'Nueva parte de cada tema: «Así te lo preguntarán en una entrevista», con respuestas de nivel sénior que también entran en el Modo entrevista. Añadida a 8.1 y a 8.3.',
    ],
    porque: 'Un máster profesional se organiza por lo que se evalúa en una entrevista y se usa en un proyecto, no por las herramientas.',
    concepto: 'Nivel de autonomía: el escalón más bajo que resuelve la tarea', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Tema 8.2: por dentro de un agente',
    hicimos: [
      'Tema nuevo entre «Flujo fijo o agente» y «Patrones de orquestación»: el bucle (reunir contexto, actuar, verificar y repetir) visto mensaje a mensaje en JSON, con el código Python del bucle para leerlo, no para escribirlo.',
      'Herramientas de cliente y de servidor, por qué la descripción decide casi todo, strict para que la entrada siempre cumpla el esquema, el contexto que crece en cada vuelta, la verificación por reglas, los motivos de parada y el presupuesto del agente.',
      'Fuentes contrastadas en la documentación de uso de herramientas de la API, la de motivos de parada y el blog y la guía del Agent SDK. Las lecciones 06.2 a 06.8 pasan a ser 06.3 a 06.9; el progreso no cambia.',
    ],
    porque: 'Para revisar, dirigir o vender un agente hay que saber qué pasa dentro: quién ejecuta cada herramienta, qué ve el modelo, cuándo para y cuánto cuesta cada vuelta.',
    concepto: 'El modelo decide; el sistema ejecuta', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Temas 8.3 alineado y 8.4: subagentes y sistemas de varios agentes',
    hicimos: [
      'Patrones de orquestación (06.3) enlazado con la escalera de autonomía del 8.1 y el bucle del 8.2, sin repetir conceptos.',
      'Tema 8.4 rehecho: qué resuelve un subagente (ruido, paralelismo, herramientas y segunda opinión) y cuándo no usarlo, su configuración completa, una due diligence con tres especialistas en paralelo y una auditoría de seguridad resuelta, y el coste frente a skills y equipos de agentes.',
      'Comprobado en la fuente oficial: la edición vigente es la OWASP Top 10:2025, con códigos distintos de la de 2021; los prompts de auditoría de seguridad la citan así.',
    ],
    porque: 'Repartir el trabajo entre agentes es potente y caro: hay que saber qué resuelve cada especialista y cuándo empeora el resultado.',
    concepto: 'Cada subagente, por un problema concreto', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Tema 8.5: contexto y memoria en tareas largas',
    hicimos: [
      'Tema nuevo: la ingeniería de contexto (la precisión baja al crecer el contexto aunque quepa), cargar justo a tiempo, limpiar resultados, compactar con foco y /clear, la memoria fuera del contexto con sus riesgos y el andamiaje de Anthropic para proyectos de días: lista de funcionalidades comprobables, una por sesión, progreso y rutina de arranque.',
      'Caso resuelto: la migración de 120 informes financieros sesión a sesión. Y un ejemplo real: esta academia se construye con ese mismo método, y por eso sobrevive a cada compactación de la conversación.',
      'Fuentes contrastadas: los artículos de Anthropic sobre ingeniería de contexto y agentes de larga duración, la documentación de ventanas de contexto, edición de contexto y compactación (beta) y herramienta de memoria (estable), y la memoria y los comandos de Claude Code.',
    ],
    porque: 'Un agente que trabaja horas o días no falla por falta de inteligencia, sino por un contexto mal gestionado.',
    concepto: 'Lo que debe sobrevivir, en archivos', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Tema 8.6: agentes en Claude.ai y Claude Enterprise',
    hicimos: [
      'Tema nuevo: las piezas de un agente sin infraestructura (proyecto, skill, conectores, ejecución de código, Research, Cowork y Chrome), cuándo hace falta la API o el Agent SDK, y el gobierno en Team y Enterprise.',
      'Caso resuelto pensado para tu puesto: el asistente de peticiones de People Analytics con instrucciones profesionales, una skill, un conector de solo lectura con la escritura bloqueada y diez pruebas con trampas. Y una política de uso de agentes para el comité de seguridad.',
      'Fuentes contrastadas en el centro de ayuda y en las páginas de planes: permisos por herramienta, Research usa los conectores sin aprobación por llamada, Chrome no se usa con cuentas financieras, y en Enterprise auditoría de 180 días y retención por defecto indefinida.',
    ],
    porque: 'Es lo que ya tienes en tu empresa: saber montarlo con rigor y gobernarlo es lo que te convierte en el referente de IA del área.',
    concepto: 'Un agente de equipo sin código, con el mismo rigor que uno programado', pilar: null,
  },
  {
    fecha: '2026-12-08', titulo: 'Tema 8.7: agentes sin código con n8n, Make y Power Automate',
    hicimos: [
      'Tema nuevo con las dos cosas que pediste: las tres plataformas a fondo (nodo AI Agent de n8n, Run an agent de Make, Copilot Studio y agent flows) y Claude dentro de ellas (como modelo) o por encima (la plataforma como herramienta de Claude).',
      'Caso resuelto de finanzas: el agente de gastos en Power Platform, con instrucciones profesionales, esquema JSON, la política como condiciones del flujo, aprobación del manager solo en las excepciones y veinte pruebas con trampas. Y un agente de inscripciones en n8n para educación.',
      'Fuentes contrastadas en la documentación de n8n, Make y Microsoft Learn: Max Iterations 10 por defecto, revisión humana por herramienta, la zona UE de Make no garantiza la UE con una conexión propia de Anthropic, y en Copilot Studio un servidor MCP trae todas sus herramientas activadas. Dos páginas de Microsoft se contradicen sobre los modelos de Anthropic: la lección lo enseña como ejemplo de por qué hay que comprobarlo en el tenant.',
    ],
    porque: 'En tu empresa conviven Power Automate, Claude Enterprise y la API: saber dónde va cada pieza y cómo se controla es el trabajo del arquitecto.',
    concepto: 'La IA entiende y el flujo impone', pilar: null,
  },
  {
    fecha: '2026-12-09', titulo: 'Plan v9 y módulo 13: el vocabulario técnico, desde cero',
    hicimos: [
      'Nuevo índice del máster (plan v9): 4 niveles, 16 bloques y 96 temas, ordenados de lo simple a lo complejo, a petición tuya: nada se da por sabido.',
      'Módulo 13 con seis temas en tres escalones (desde cero, cómo se usa y nivel profesional): la web, los formatos de datos, qué es una API y la de Anthropic, programa, librería, paquete y SDK (Client SDK y Agent SDK), Git y GitHub, y dónde se ejecuta cada cosa.',
      'Botón «Descargar para subrayar» en cada tema: el tema completo en A4 con margen para notas, repaso y soluciones.',
      'Los temas los redactaron subagentes con un modelo más económico (Sonnet), con fuentes oficiales; yo los revisé, corregí y probé.',
    ],
    porque: 'Sin el vocabulario base, cada tema avanzado es un muro; con él, puedes hablar con TI y con un cliente con precisión.',
    concepto: 'De cero a experto: definir antes de usar', pilar: null,
  },
  {
    fecha: '2026-12-09', titulo: 'Bloque 3: Claude a fondo, con capturas reales',
    hicimos: [
      'El módulo 03 pasa a ser «Claude a fondo» con 11 temas de cero a experto: el mapa de Claude, proyectos, memoria, archivos, artefactos, Research, conectores, skills (con instalación desde ZIP, GitHub o un prompt), la marca, Cowork, Chrome y Office, y Claude en la empresa.',
      'Capturas reales de tu cuenta de Claude, recortadas sin datos personales, con marcas numeradas que explican cada botón; viajan en un paquete protegido, nunca en la web pública.',
      'Cinco lecciones rehechas con su mismo id (tu progreso se conserva) y cinco temas nuevos; los temas los redactaron subagentes Sonnet en dos tandas, tras el límite de uso, y yo los revisé y probé.',
    ],
    porque: 'Para enseñar Claude a tu equipo y usarlo como referente hay que dominar cada pieza y saber cuál usar, con la pantalla delante.',
    concepto: 'Cada pieza de Claude para su trabajo', pilar: null,
  },
  {
    fecha: '2026-12-10', titulo: 'Bloque 1 de cero a experto y dos bloques nuevos: webs y vender',
    hicimos: [
      'Cinco lecciones del módulo 01 rehechas en tres escalones: qué es un modelo y por qué alucina, tokens y coste (con caché y lotes), elegir modelo y esfuerzo con datos, fiabilidad según el riesgo, y embeddings y RAG; con precios y modelos comprobados hoy.',
      'El índice del máster crece a 18 bloques y 112 temas, a petición tuya: «Webs profesionales con Claude Code» (entender, crear, auditar y mantener webs de clientes) y «Vender servicios y productos con IA».',
    ],
    porque: 'Los fundamentos sostienen todo lo demás, y las webs y la venta convierten lo aprendido en servicios que un cliente paga.',
    concepto: 'De los fundamentos al servicio vendible', pilar: null,
  },
  {
    fecha: '2026-12-10', titulo: 'Bloque 5: Claude Code de cero a experto',
    hicimos: [
      'El módulo 05 pasa a ser «Claude Code y proyectos grandes»: instalarlo (Windows y macOS), CLAUDE.md y la memoria del proyecto, trabajar en ciclos con modo plan y puntos de control, permisos y modos, comandos y skills, y plugins y marketplaces (instalar con un comando o un enlace de GitHub y revisarlos antes).',
      'Especificar, el prompt inicial y las fases siguen como cierre del bloque; sus referencias se renumeraron en todo el campus.',
    ],
    porque: 'Claude Code es la herramienta con la que construirás todo lo demás, empezando por las webs para clientes.',
    concepto: 'Herramienta propia dominada antes de construir para otros', pilar: null,
  },
  {
    fecha: '2026-12-10', titulo: 'Rehacer el campus como máster estudiable: diagnóstico y ahorro',
    hicimos: [
      'Diagnóstico: el campus se lee como un artículo (13.1 tiene unas 7.400 palabras y ocho términos nuevos en su primer párrafo), el repaso está escondido y conviven dos numeraciones. Aprobado el temario v10 (v9 con 5 cambios), el progreso anterior pasa a «por revisar» y un motor de lección nuevo con piloto en 13.1.',
      'Capturas de referencia (Brilliant, Boot.dev, Claude Academy, DeepLearning.AI y Duolingo) en propuestas-diseno/referencias/.',
      'CLAUDE.md pasa de unas 4.600 a unas 1.100 palabras: los formatos y la arquitectura se trasladan a docs/formato-lecciones.md y docs/arquitectura-campus.md. Nuevos: subagente redactor-tema (Sonnet), guía de redacción de una página y validador herramientas/validar-tema.js.',
    ],
    porque: 'Lo que se carga en cada sesión se paga en cada sesión. Una comprobación que hace un script no necesita un agente revisor.',
    concepto: 'Contexto mínimo y verificación determinista', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Motor v10 y piloto del tema 2.1',
    hicimos: [
      'Motor de tema v10: portada, lecciones pantalla a pantalla (para seguir hay que responder), animaciones paso a paso, anatomía de una URL, capturas reales con marcas, prompts profesionales anotados, test del tema con un 80 % para aprobar, práctica con rúbrica y «Para profundizar». Fondos A (claro) y B (oscuro con aurora).',
      'El tema 2.1 «Cómo funciona la web» rehecho por el subagente redactor-tema: 4 lecciones, 40 pantallas, 3 prompts profesionales, 12 preguntas de test y 3 capturas de MDN, GitHub y Chrome DevTools. Lo completado antes queda «por revisar».',
      'Catálogo verificado de repositorios, skills, artículos de ingeniería y casos de Anthropic (docs/recursos-profesionales.md). Probado de punta a punta con Playwright: 0 errores en 11 vistas.',
    ],
    porque: 'Un máster se estudia: se responde, se demuestra y se repasa. Y las respuestas correctas siempre en primer lugar enseñan un truco, no el tema: el validador ya lo vigila.',
    concepto: 'Verificar con pruebas reales, no solo leyendo el código', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Revisión de diseño con Impeccable y publicación del piloto',
    hicimos: [
      'Revisión ligera con Impeccable (detector automático y capturas): un aviso de contraste falso en la barra lateral, los títulos del índice del tema cortados (ahora pasan a dos líneas) y la numeración antigua del menú izquierdo como incoherencia principal.',
      'Commit y push a main: Cloudflare Pages publica la carcasa con el motor v10; el contenido del módulo 13 se publica desde «Publicar contenido» con la sesión de administrador.',
    ],
    porque: 'Una revisión barata a tiempo evita publicar defectos visibles; una revisión completa con varios agentes se reserva para cuando cambia el diseño entero.',
    concepto: 'Revisar en proporción al riesgo', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Navegación con la numeración del máster: niveles y bloques',
    hicimos: [
      'El menú lateral, el panel «Temario», la portada, el plan, el progreso y las migas pasan a Nivel I-IV y Bloque N (window.NIVELES y BLOQUES en temario.js). Los módulos que ya siguen el índice v9 se nombran «Bloque N» y sus lecciones «N.orden»; los demás quedan «por rehacer» con su número antiguo debajo.',
      'Un solo ayudante decide cómo se nombra un módulo (C.nombreModulo en nucleo.js) en vez de repetir la regla en ocho vistas. Comprobado con Playwright: 10 vistas sin errores.',
    ],
    porque: 'Dos numeraciones a la vez desorientan. Y una regla de presentación en un único sitio se cambia una vez, no ocho.',
    concepto: 'Una sola fuente de verdad para lo que se repite', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Tema 2.2 en formato v10, hilo de agentes y «subrayar» para temas nuevos',
    hicimos: [
      'Tema 2.2 «Formatos de datos» rehecho por el subagente redactor-tema: 38 pantallas, 12 preguntas de test, 3 prompts profesionales y la primera pantalla «¿Y con un agente?», nueva regla fija del máster.',
      'Script de recorrido reutilizable (Playwright): pasa por todas las pantallas, responde, hace el test y comprueba errores en un tema cualquiera. 2.1 y 2.2: 0 errores.',
      '«Descargar para subrayar» vuelve a funcionar en los temas v10 (25 páginas A4 en el 2.1). Pestañas, manual y packs dicen «Bloque 2» en vez de «módulo 13». Taste-skill anotada como recurso del Bloque 7.',
    ],
    porque: 'Una prueba que se escribe una vez y se repite en cada tema es más barata y más fiable que revisar a mano cada vez.',
    concepto: 'Automatizar la verificación repetida', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Temas 2.3 y 2.4, vídeos verificados y propuestas de agentes y apps de IA',
    hicimos: [
      'Temas 2.3 «Qué es una API» y 2.4 «Programa, script, librería, paquete y SDK» en formato v10, escritos en paralelo por dos subagentes. Precios de la API recomprobados con la referencia oficial (Haiku 5.5 y Sonnet 5.5) y fuentes del 2.4 abiertas una a una.',
      'Pantalla de vídeo en el motor: miniatura y, solo al pulsar, el reproductor de YouTube sin cookies. 64 vídeos comprobados con oEmbed (docs/videos-recomendados.md); los temas 2.1 a 2.4 llevan uno dentro y dos en «Para profundizar».',
      'Investigación verificada de 15 apps de IA conectables a Claude (docs/apps-ia-conectables.md) y dos propuestas de temario: bloque 12 de agentes con 16 temas y bloque 10 ampliado con apps de IA.',
    ],
    porque: 'Un vídeo bueno vale más que mil palabras, pero un enlace roto o inventado resta confianza: por eso cada ID se comprueba antes de publicarlo.',
    concepto: 'Paralelizar con subagentes y verificar cada fuente', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 2 completo en formato v10: temas 2.5 y 2.6',
    hicimos: [
      'Temas 2.5 «Git y GitHub» y 2.6 «Dónde se ejecuta cada cosa» en formato v10. La portada del 2.5 se reescribió: soltaba ocho palabras técnicas antes de explicar ninguna. Enlaces comprobados uno a uno y notas «por confirmar» resueltas.',
      'El validador ya compara palabras completas: antes «rama» casaba dentro de «programa». La pieza «mejorar» ahora desbloquea «Continuar» al comparar con el experto (antes dejaba la lección atascada).',
      'Vídeos verificados añadidos al 2.5 (cursos de consulta) y al 2.6 (qué es un servidor).',
    ],
    porque: 'Un validador que da falsas alarmas acaba ignorándose; uno preciso se respeta. Y una pieza que no avisa al motor rompe la lección sin que nadie lo vea hasta que un alumno se atasca.',
    concepto: 'Afinar las comprobaciones automáticas', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Tema 2.7 «Anatomía de un proyecto» y pruebas de navegador sin el MCP',
    hicimos: [
      'Tema 2.7 en formato v10: carpetas, README, CLAUDE.md, settings.json y subagentes explicados sobre esta misma academia. Enlaces oficiales comprobados (200) y vídeo verificado sobre cómo se crea un subagente.',
      'El conector Playwright (MCP) no arrancaba: usamos Playwright como librería con un script propio (.playwright-mcp/probar-temas.js). Recorre cada tema entero, hace el test y devuelve errores de consola.',
      'Recorridos los 7 temas del Bloque 2: todas las pantallas pintan, ninguna queda bloqueada, test 12/12 y consola sin errores.',
    ],
    porque: 'Una herramienta caída no debe parar la verificación: si conoces lo que hay debajo (aquí, la librería Playwright), montas el plan B en minutos.',
    concepto: 'Plan B de verificación', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'La mini oficina de agentes: nueva pantalla del motor v10',
    hicimos: [
      'Aprobadas las ampliaciones del Bloque 12 (agentes, 19 temas: hablarles, continuar su trabajo, ordenar lo que producen y optimizarlos) y del Bloque 10 (apps de IA conectables).',
      'Nueva pantalla «oficina»: el agente orquestador como jefa, los subagentes en sus mesas (cada una, su contexto) y una carpeta ordenada. Reutilizable: cada tema pone su equipo, su encargo y sus pasos. Primera aparición en el tema 2.7.',
      'Probada en tema claro, oscuro y móvil (en el móvil la carpeta tapaba a la jefa: corregido). El validador comprueba equipo y fases.',
    ],
    porque: 'Una imagen fija que se repite en todo el bloque ayuda a reconocer lo que se ve en los vídeos: quién reparte, quién trabaja aparte y qué vuelve. Y hacerla pieza del motor, no un dibujo suelto, permite reutilizarla sin copiar código.',
    concepto: 'Componente reutilizable', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 3 en formato v10: temas 3.1 «El mapa de Claude» y 3.2 «Proyectos»',
    hicimos: [
      'Temas 3.1 y 3.2 reescritos en formato v10 por dos subagentes en paralelo; la mini oficina aparece en el escalón «agente» del mapa y al decidir cuándo pasar de proyecto a agente.',
      'Enlaces oficiales comprobados (200). Los hábitos que nacían en sesiones v7 apuntan ahora a la lección v10 equivalente (sin cambiar su id).',
      'Error encontrado en la prueba: una fecha «revisado» posterior a la hora actual dejaba el tema recién hecho como «por revisar». Corregido.',
    ],
    porque: 'Repartir dos temas independientes entre dos subagentes ahorra tiempo sin mezclar contextos; la revisión final (enlaces, navegador, fechas) sigue siendo del responsable.',
    concepto: 'Paralelizar y revisar', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Temas 3.3 «Memoria» y 3.4 «Archivos y documentos» en formato v10, con datos verificados',
    hicimos: [
      'Tema 3.3: qué recuerda Claude, cómo verlo, pausarlo o borrarlo, dónde vive cada regla y cómo continuar el trabajo de un agente con notas de relevo (idea respaldada por el artículo de Anthropic sobre agentes de larga duración).',
      'Tema 3.4: qué hace Claude con cada archivo, pedir Excel o Word revisables, cifras defendibles, datos de personas y carpetas entradas/borradores/entregables cuando trabaja un agente; mini oficina incluida.',
      'Cada dato de producto que los redactores dejaron «por confirmar» se comprobó leyendo la ayuda oficial: se corrigió el límite visual de los PDF, se añadió el de 500 MB y los «estilos» se presentan como función que la ayuda actual ya no menciona. También se confirmaron los datos del 3.2.',
    ],
    porque: 'Quien redacta sin internet escribe de memoria; por eso cada cifra pasa por una segunda comprobación contra la fuente antes de publicarse.',
    concepto: 'Separar redactar de verificar', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Temas 3.5 «Artefactos» y 3.6 «Búsqueda web y Research» en formato v10',
    hicimos: [
      'Tema 3.5: qué es un artefacto, cuándo elegirlo frente a un archivo o un chat, pedirlo e iterarlo, compartirlo sin exponer datos y artefactos con IA dentro.',
      'Tema 3.6: búsqueda web frente a Research, pedir una investigación, verificar citas y, con la mini oficina, cómo Research trabaja como un equipo de agentes (según el artículo de ingeniería de Anthropic, unas 15 veces más tokens que un chat).',
      'Datos de producto contrastados con la ayuda oficial: se matizaron las versiones de un artefacto y el acceso a los adjuntos del chat, y el nombre del botón Research.',
      'Un corte de red bloqueó una prueba de navegador; se repitió al volver la conexión.',
    ],
    porque: 'Lo que el redactor escribe de memoria suele estar casi bien; el «casi» es justo lo que un cliente detecta. Verificar contra la fuente convierte un texto plausible en uno defendible.',
    concepto: 'Defendible frente a plausible', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Temas 3.7 «Conectores» y 3.8 «Skills» en formato v10; la lección de marca se fusiona en skills',
    hicimos: [
      'Tema 3.7: qué es un conector, el directorio, cómo añadir uno, permisos mínimos, qué decide la empresa y un equipo de agentes que lee sin permiso de envío.',
      'Tema 3.8: qué es una skill, instalarla (ZIP, GitHub o preparada por Claude), revisarla antes de instalar, crear la primera y la skill de marca; diferencia entre skill, subagente y comando.',
      'La lección 03-05 «La marca en un solo sitio» se fusiona en el 3.8 (FUSIONADAS): quien la había completado conserva el progreso, como «por revisar». El Bloque 3 queda en 10 temas, del 3.1 al 3.10.',
      'Verificación contra la ayuda oficial: entre roles de empresa gana el más permisivo (no el más estricto); la ayuda sí avisa de instrucciones escondidas en conectores personalizados; las skills de Claude.ai se cargan en Claude Code en un sentido.',
    ],
    porque: 'Fusionar sin cambiar los id protege el progreso de quien estudia: el contenido se reorganiza y nadie pierde lo que ya hizo.',
    concepto: 'Migrar sin romper', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 3 completo en formato v10: temas 3.9 «Más autonomía» y 3.10 «Claude en la empresa»',
    hicimos: [
      'Tema 3.9: la escalera de autonomía (Cowork, Claude in Chrome y Claude en Office), cómo supervisarlos y cómo hablar a un agente: encargo con límites y criterio de «hecho», y un archivo de estado para continuar tareas largas.',
      'Tema 3.10: planes, roles, qué pasa con tus datos (entrenamiento, retención, exportación), uso responsable con datos de personas, consumo y cómo proponer un caso de uso; con agentes, la gobernanza crece con la autonomía.',
      'Verificación contra la ayuda oficial: Office lo despliega la administración (no se cita AppSource para usuarios), Cowork corre en la nube, existe el plan Ultra y en Enterprise el asiento no incluye el uso. Se quitó una referencia a un tema que aún no existía.',
      'Los 10 temas del Bloque 3 se recorrieron en el navegador: test 12/12 y consola sin errores.',
    ],
    porque: 'Un bloque terminado es un bloque comprobado de punta a punta: contenido, datos, navegación y progreso del alumno.',
    concepto: 'Definición de «hecho»', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Criterio de calidad para los vídeos y reparto del Bloque 4',
    hicimos: [
      'Nueva regla del alumno: los vídeos de YouTube deben tener valor (autoridad, demostración o caso real, actuales), nunca los primeros de una búsqueda; con dos sobre lo mismo, se dice para qué sirve mejor cada uno. Escrita en CLAUDE.md, en la guía de redacción y en el agente redactor-tema.',
      'Aprobado el reparto del Bloque 4: 4.1 absorbe «Esquemas de prompt», 4.4 «Ingeniería de contexto» y 4.5 «Prompts de producción» son temas nuevos, y «Peticiones sobre datos de personas» se fusiona en el 3.10 (con su hábito y sus preguntas del diagnóstico).',
      'La búsqueda de vídeos pasa a un subagente de investigación propio, separado de la redacción.',
    ],
    porque: 'Separar quien escribe de quien busca vídeos permite aplicar a cada tarea su propio criterio, y el redactor no rellena con lo primero que encuentra.',
    concepto: 'Un criterio escrito, aplicado por todos', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Temas 4.1 «Anatomía de una instrucción» y 4.4 «Ingeniería de contexto» en formato v10, con vídeos de calidad',
    hicimos: [
      'Tema 4.1: las piezas de una instrucción profesional, esquemas reutilizables (absorbe «Esquemas de prompt») e instrucciones a un agente.',
      'Tema 4.4 (nuevo): qué ve el modelo, el orden, cuándo compactar o empezar de cero y cómo dar contexto a un agente y continuar su trabajo.',
      'Primeros vídeos elegidos con el criterio nuevo: charlas de Anthropic (Prompting 101, Prompting for Agents) y de la conferencia AI Engineer, dos por tema y cada uno con para qué sirve mejor.',
      'El selector de prompts apuntaba a una lección fusionada: ahora apunta a las plantillas del 4.1 y muestra la numeración nueva.',
    ],
    porque: 'Las piezas que dependen de otras (el selector busca plantillas por nombre) se rompen en silencio al reorganizar; probar la integración, no solo el tema, lo detecta.',
    concepto: 'Dependencias ocultas', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 4 completo en formato v10: temas 4.2, 4.3, 4.5 (nuevo) y 4.6',
    hicimos: [
      'Tema 4.2 «Ejemplos y razonamiento», 4.3 «Salidas estructuradas y contratos de datos» (con oficina de dos subagentes que comparten un contrato), 4.5 «Prompts de producción» (nuevo: instrucciones de sistema, plantillas, versiones y limpieza) y 4.6 «Diagnosticar y mejorar un prompt» (con casos de prueba y trazas de agente).',
      'Cuatro subagentes redactores en paralelo; dos se cortaron (límite de uso y bloqueo) y se reanudaron sin perder el encargo.',
      'Datos verificados en la documentación oficial: el «pensamiento extendido» ya es una función heredada (hoy razonamiento adaptativo con esfuerzo) y el énfasis en mayúsculas solo se documenta para algunos modelos; el texto se ajustó.',
      'Vídeos con valor: charlas de Anthropic y casos reales de la conferencia AI Engineer, cada uno con para qué sirve mejor.',
    ],
    porque: 'Repartir el trabajo entre agentes acelera, pero cada entrega se verifica igual: lo que un redactor sin internet da por cierto se contrasta con la fuente antes de publicarse.',
    concepto: 'Paralelizar sin perder el control', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 12, primera tanda: temas 12.1, 12.2 y 12.3 (la mini oficina) en formato v10',
    hicimos: [
      'Mapa aprobado: las 19 lecciones de los módulos 06 y 10 se reparten en los 19 temas del Bloque 12; las absorbidas pasarán a FUSIONADAS al reescribir su tema.',
      '12.1 Qué es un agente (bucle, herramientas, parada), 12.2 ¿Hace falta un agente? (cuatro preguntas y escalera) y 12.3 La mini oficina: una animación de oficina por cada patrón de Anthropic y otra para lo que se pierde entre mesas.',
      'Vídeos con la regla nueva de castellano primero: MoureDev para el bucle y para ver una mini oficina montada en directo; Barry Zhang (Anthropic) donde no hay equivalente en castellano. Catálogo del bloque en docs/videos-bloque12.md.',
    ],
    porque: 'Un subagente investigador con criterios escritos encuentra mejores vídeos que una búsqueda rápida, y dejar el catálogo por escrito evita repetir la búsqueda en cada tema.',
    concepto: 'Investigar una vez, reutilizar muchas', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 12, segunda tanda: 12.4 Hablarle a un agente, 12.5 Continuar el trabajo y 12.6 Ordenar lo que producen',
    hicimos: [
      '12.4 compara la misma petición para un chat, un proyecto y un agente, y enseña el encargo completo, el ciclo de trabajo y cómo pedir mejoras sin romper nada (absorbe 10-05 y 10-02).',
      '12.5 enseña a seguir, retomar o empezar de cero, a continuar con un subagente que ya terminó y a dejar notas de relevo (absorbe 10-06 «Cuando el agente se atasca»).',
      '12.6 (nuevo): carpetas, nombres, borradores frente a entregables y reglas de la carpeta en CLAUDE.md.',
      'Las lecciones del antiguo módulo 10 pasan al Bloque 12; tres lecciones fusionadas en FUSIONADAS, el selector y la entrevista apuntan a los temas nuevos.',
      'Arreglado un fallo visible: la página del módulo mostraba «NaN h» porque los temas v10 no tienen minutos de práctica.',
    ],
    porque: 'Reorganizar sin romper el progreso exige mover por id, no por archivo: los id se conservan, lo fusionado se registra y se prueba que el avance antiguo aparece «por revisar».',
    concepto: 'Migraciones que conservan el progreso', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Bloque 12, tercera tanda: 12.7 Tu primer subagente, 12.8 Cómo verlo trabajar y 12.9 Subagentes que ahorran tokens',
    hicimos: [
      '12.7: el archivo de un subagente paso a paso (revisor de cifras de solo lectura), con el vídeo de MoureDev creando el suyo; absorbe la lección 06-03 «Claude Code», que ya cubre el Bloque 5.',
      '12.8 (nuevo): quién lanza un subagente, primer y segundo plano, el informe como lo único que vuelve y el caso real de los cuatro redactores en paralelo de esta academia.',
      '12.9 (nuevo): un subagente ahorra contexto, no necesariamente dinero; cuándo compensa y el caso del redactor de esta academia.',
      'Corregido tras verificar: el comando /agents ya no abre un asistente (hoy se pide a Claude o se escribe el archivo) y los subagentes propios empiezan en segundo plano.',
    ],
    porque: 'La documentación de herramientas que cambian cada mes caduca rápido: por eso cada dato se contrasta el día que se publica y se anota la versión.',
    concepto: 'Verificar contra la versión actual', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Vídeos de los Bloques 2 y 3 renovados, novedades de Claude en el Bloque 3 y temas 12.10-12.12',
    hicimos: [
      'Vídeos de los Bloques 2 y 3 sustituidos según la revisión aprobada: 21 de 30 en castellano (EDteam, MoureDev, Platzi, Datademia, Fazt); fuera un anuncio de 37 s, un vídeo de 18 s y otros flojos.',
      'Novedades de finales de 2026 añadidas tras verificarlas: página única Plugins (3.7), tipos nuevos de artefacto (3.5), Cowork y chat en una sola Claude (3.9) y Proyectos nuevos en beta para Team y Enterprise (3.2).',
      '12.10 Equipos de agentes (la mini oficina completa, worktrees y agent teams), 12.11 Skills, hooks y comandos (absorbe 06-07 Hooks) y 12.12 Claude Agent SDK.',
      'Corregido tras verificar: en el Agent SDK, allowed_tools autoriza pero no restringe; el solo lectura exige disallowed_tools.',
    ],
    porque: 'Un dato que parece obvio (una lista de herramientas «permitidas») puede significar otra cosa en la documentación: verificar evita enseñar una configuración insegura.',
    concepto: 'Leer la letra pequeña de la seguridad', pilar: null,
  },
  {
    fecha: '2026-12-11', titulo: 'Diseño «Sala de control» en todo el campus y vídeos dentro de un recuadro',
    hicimos: [
      'Fondo nuevo: liso y azul marino, con un solo haz de luz ámbar; fuera los puntitos, los anillos y la aurora. Oscuro por defecto y claro como opción.',
      'Títulos en Spectral y texto en Manrope; ámbar para lo que está en marcha y verde para lo comprobado.',
      'Vídeos como un vídeo normal: reproductor incrustado (sin cookies) en un recuadro, «Por qué este vídeo» debajo y al lado la lista «Vídeos de este tema», que cambia el vídeo sin salir de la lección.',
      'Prototipos y referencias (Linear, Raycast, Brilliant y el método del artículo de Lorena Bordonaba) en propuestas-diseno/v11.',
    ],
    porque: 'Cambiar el motor y los tokens de diseño, y no cada tema, aplica el diseño a todo lo publicado de una vez: es más barato, más coherente y no toca el contenido.',
    concepto: 'Diseño por sistema, no pantalla a pantalla', pilar: null,
  },
  {
    fecha: '2026-12-12', titulo: 'Skills de diseño revisadas antes de instalar, limpieza del proyecto y mapa de carpetas',
    hicimos: [
      'Skills landing-page-design y figma-designer leídas antes de instalarlas a nivel usuario; el plugin scroll-world se revisó, se instaló y se quitó por ser de pago (≈27 $ por web).',
      'Limpieza: fuera ≈55 MB de capturas de prueba, cachés, propuestas de diseño superadas (v7 a v11 c3) y referencias-v11. Lo que estaba en git sigue en el historial.',
      'Nuevo docs/mapa-del-proyecto.md: el árbol de todo el proyecto con qué hay en cada carpeta.',
      'Error aprendido: con .playwright-mcp se borró también probar-temas.js, el script de pruebas por tema, que no estaba en git. Lección: un archivo útil no puede vivir en una carpeta ignorada.',
      'Recuperado: reescrito en herramientas/probar-temas.js (ya en git), con su propio servidor y un simulador de Supabase. Resultado: 35 de 35 temas v10 de principio a fin sin errores.',
    ],
    porque: 'Una skill son instrucciones que la IA obedecerá: se lee como se revisa una librería. Y antes de borrar se comprueba qué usa cada archivo, incluidos los que git no guarda.',
    concepto: 'Revisar antes de instalar y antes de borrar', pilar: null,
  },
  {
    fecha: '2026-12-12', titulo: 'Higgsfield analizado, desinstalado y su método de skills aprovechado',
    hicimos: [
      'CLI y 9 skills de Higgsfield revisadas e instaladas; precio oficial analizado: el plan gratis da 0 créditos y desde el terminal todo se paga (Starter 19 $/mes, 270 créditos; un vídeo de 5 s en 720p cuesta 30). Desinstalado.',
      'Nuevo docs/buenas-practicas-skills.md con lo aprovechable: descripción con «Úsala cuando / NO para», regla de las 300 líneas, escenarios de prueba (evals), validador automático y aprobaciones explícitas.',
    ],
    porque: 'De una herramienta que no te vas a quedar se puede aprender igualmente: el valor de un repositorio profesional está a menudo en cómo se mantiene, no en lo que hace.',
    concepto: 'Aprender el método, no solo la herramienta', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Propuesta v11 «aprender haciendo» y prototipo del tema 7.5',
    hicimos: [
      'Decisión del alumno: sigue siendo un máster, pero se enseña desde la práctica (vídeos, casos reales, prompts profesionales) sin dejar de entender cómo funciona la IA. Por ahora es solo para él.',
      'Investigación: tutoriales oficiales de Anthropic para RR. HH., documentación oficial de plugins en castellano, rankings no oficiales de skills, MDN HTTP Observatory para analizar webs reales y repositorios de agentes para ver cómo se organizan.',
      'docs/plan-estudios-v11.md: cada tema en cinco movimientos (Míralo hecho, Por dentro, Hazlo tú, Compruébalo, Llévalo a tu empresa), bloque nuevo de skills, plugins y MCP, y bloque de automatización de procesos ampliado con casos resueltos.',
      'Prototipo propuestas-diseno/v12/taller-web.html: probado en escritorio y móvil, con 0 errores y sin desbordamiento a 390 px.',
      'Descripciones de redactor-tema y /nuevo-modulo reescritas con «Úsalo cuando / NO para».',
    ],
    porque: 'Antes de rehacer 100 temas se prueba el método en uno con un prototipo barato: si no convence, se cambia una página, no el máster entero.',
    concepto: 'Prototipo antes de escalar', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Prototipo 7.5, segunda versión: más explicativo y con capa experta',
    hicimos: [
      'El alumno aprobó el plan v11 y pidió más explicación y más práctica de experto, usando las skills de diseño figma-designer, design-taste-frontend y frontend-design.',
      'Plan de diseño antes de programar: un solo elemento llamativo (la consola de «Por dentro», con bucle, terminal simulada, archivos y memoria avanzando a la vez) y el resto sobrio; se quitaron los rasgos de «página hecha por IA» (tarjetas para todo, etiquetas en mayúsculas, puntos medios, flechas en botones, bordes en un solo lado).',
      'Contenido nuevo: objetivos del tema, glosario de seis palabras, capas «Qué está pasando» y «Nivel experto» en cada paso, escalera del encargo (principiante, profesional, experto), cuatro preguntas de situación y una rúbrica con la que el alumno puntúa su propia web.',
      'Escalas de espaciado, radio y tipo como variables CSS, botones con todos sus estados, iconos Phosphor y áreas táctiles de 44 px.',
      'Probado a 1280, 820 y 390 px: 0 errores, 0 px de desbordamiento, ningún control por debajo de 44 px. La revisión de capturas encontró y corrigió cuatro detalles (formato 9.800, barra de la consola en móvil, etiqueta de archivo y alineación en tableta).',
    ],
    porque: 'Las skills de diseño dan reglas, pero no todas valen para un máster: se aplicaron las que encajan (escalas, estados, contraste) y se descartaron las de webs comerciales (una sección por pantalla, fotos). Elegir qué regla aplicar también es criterio de arquitecto.',
    concepto: 'Aplicar una guía de estilo con criterio', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Fondo «red de agentes» y vista previa del resultado',
    hicimos: [
      'Tres fondos probados en la página real con un selector (red de agentes, rejilla con foco y aurora). El alumno eligió la red de agentes; los otros dos se quitaron.',
      'Cabecera con la web que vas a construir al lado del título (datos ficticios): enseñar el resultado desde el primer segundo.',
      'El fondo se atenúa al bajar, se detiene con la pestaña oculta y se queda quieto si el sistema pide menos movimiento. 0 errores a 1280, 820 y 390 px.',
    ],
    porque: 'Para decidir algo visual, se enseñan las opciones en su sitio real y elige el cliente; describirlas con palabras no basta.',
    concepto: 'Comparar opciones en contexto', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Motor v11: cinco movimientos, taller, caso real y escalera de prompts',
    hicimos: [
      'El motor de temas pinta ahora también el formato 11: el tema va en Míralo hecho, Por dentro, Hazlo tú, Compruébalo (test) y Llévalo a tu empresa, y cierra con Para ir más allá.',
      'Tres pantallas nuevas: taller paso a paso con «Qué está pasando» y «Nivel experto», caso real con su fuente, y prompt en escalera (principiante, profesional y experto).',
      'Numeración v11 en la barra lateral, sin cambiar ningún id: tu progreso se conserva.',
      'Tema de prueba fijo (herramientas/fixtures) y opción --motor en probar-temas.js; el validador conoce las reglas v11.',
      'Resultado: 36 de 36 temas sin errores, y cada tema cuenta como completado al llegar al final (comprobación nueva).',
      'Error mío detectado por las pruebas: un comentario se tragó una llave en progreso.js. Se corrigió antes de guardar; también un fallo antiguo del panel de progreso con los temas v10.',
    ],
    porque: 'Cambiar el motor de un producto en uso es como cambiar el motor de un coche en marcha: se añade lo nuevo sin tocar lo que funciona y se prueba todo lo anterior (prueba de regresión) antes de guardar.',
    concepto: 'Prueba de regresión', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Tema 7.5, piloto v11: construye tu web con Claude Code',
    hecho: [
      'Primer tema completo con el método «aprender haciendo»: vídeo, seis palabras clave, sala de control del bucle del agente, taller de 6 pasos, encargo en escalera, test de 10 preguntas y el paso a tu empresa.',
      'Nueva pantalla «consola»: recrea paso a paso lo que hace Claude Code (terminal, archivos, memoria usada y vueltas del bucle).',
      'Módulo 14 = Bloque 7 «Taller de webs», añadido al temario y a la ruta sin cambiar ningún id.',
      'Datos comprobados en la documentación oficial. Corrección: el modo plan no es «solo lectura»; las ediciones esperan tu aprobación, pero un comando de terminal sí podría cambiar archivos.',
      'Caso oficial de Anthropic («Ask the Company») en lugar de la antigua página de tutoriales de RR. HH., que ya no existe.',
      'Pruebas: 37 de 37 temas sin errores. Las capturas mostraron la terminal demasiado estrecha en escritorio y se rehízo su rejilla. Fallo detectado por las pruebas: una fecha de revisión futura dejaba el tema «por revisar».',
    ],
    porque: 'Enseñar una herramienta con datos falsos crea malos hábitos difíciles de quitar. Por eso cada afirmación técnica del tema sale de la documentación oficial y está fechada.',
    concepto: 'Fuente primaria', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Tema 6.1: el mapa de piezas de Claude Code',
    hecho: [
      'Abre el Bloque 6 «Skills, plugins y MCP en la práctica» (módulo 15), como marca el orden de construcción aprobado.',
      'Siete piezas, una pregunta cada una: CLAUDE.md, skill, comando, subagente, hook, MCP y plugin, con datos de la documentación oficial.',
      'El caso práctico es la propia carpeta .claude de esta academia: sus permisos, su hook, su subagente redactor y su skill.',
      'Idea central: una instrucción escrita es una petición; un permiso o un hook es una garantía.',
      'Sin vídeo: no había ninguno con valor que comparara todas las piezas; se usa la página oficial en castellano. Pruebas: tema sin errores y regresión completa.',
    ],
    porque: 'Elegir la pieza equivocada es la causa más común de que un sistema con Claude falle o gaste de más. Aprenderlo sobre un proyecto real, el tuyo, lo hace concreto.',
    concepto: 'Petición frente a garantía', pilar: null,
  },
  {
    fecha: '2026-12-13', titulo: 'Tema 6.2: qué skills usa la gente y cómo leer un ranking',
    hecho: [
      'Ranking real de skills.sh (de Vercel, no de Anthropic) consultado hoy: los diez primeros puestos vienen de pocos editores y la mejor skill de Anthropic es la 15.ª.',
      'Seis skills muy instaladas explicadas en una frase, con su editor, y comprobadas en sus fichas.',
      'Consola nueva: qué pasa al pedir «búscame una skill» y por qué tener 40 skills instaladas empeora la elección.',
      'Taller sin instalar nada: analizar tres skills y rellenar una ficha de decisión lista para presentar a TI.',
      'Pruebas: tema sin errores y capturas revisadas; se quitó un enlace que marcaba la casilla del taller al pulsarlo.',
    ],
    porque: 'Una cifra de instalaciones mide popularidad, no calidad ni seguridad. Decidir con una ficha escrita es lo que permite defender una herramienta ante una empresa.',
    concepto: 'Ficha de decisión', pilar: null,
  },
];
