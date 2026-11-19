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
];
