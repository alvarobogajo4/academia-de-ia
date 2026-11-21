// Kit de formación "Claude para el equipo de RR. HH." (sesión de 2 horas, plan Enterprise).
// Solo datos. La sección #formacion (js/formacion.js) los pinta.
// Fuentes oficiales en docs/fuentes.md (bloque "Kit de formación"). Los menús pueden cambiar de nombre: los esquemas son orientativos.

// ---------- Antes de la sesión: lo que hay que pedir a IT (plan Enterprise) ----------
const FORM_IT = [
  { t: 'Conector de Microsoft 365', d: 'Un propietario de la organización en Claude lo añade (Organization settings › Connectors) y un administrador global de Microsoft Entra da el consentimiento único para la empresa. Sin ese consentimiento, nadie puede conectarlo. Por defecto solo lee: enviar correos o editar archivos exige que el administrador lo apruebe aparte.', critico: true },
  { t: 'Ejecución de código y skills', d: 'Las skills (y crear Word, Excel o PowerPoint) necesitan la ejecución de código activada en la organización. Pregunta también si las personas pueden crear sus propias skills o solo las publica un administrador.', critico: true },
  { t: 'Memoria', d: 'En Team y Enterprise, los propietarios la activan o desactivan para toda la organización (Organization settings › Capabilities). Después, cada persona decide en Ajustes › Your Claude. Pregunta si está activada y si se puede importar memoria.' },
  { t: 'Claude Design y Slides', d: 'En Enterprise vienen desactivados por defecto: los activa un administrador, que además puede subir el sistema de diseño de la empresa (la plantilla corporativa) para que todo el mundo lo use.' },
  { t: 'Política de datos', d: 'Qué datos de personas se pueden usar en Claude y cuáles no. Llévalo por escrito a la sesión: es la primera pregunta que te harán.' },
  { t: 'Una cuenta de prueba', d: 'Prueba la demo entera, con tu cuenta, dos días antes y el mismo día por la mañana.' },
];

// ---------- Manual previo: lo que cada persona trae hecho (30-40 min) ----------
const FORM_PREVIO_INTRO = 'Antes de la sesión, cada persona prepara sus instrucciones con la ayuda de Claude. Así la sesión empieza con algo suyo, no con una pantalla en blanco. Nada de datos de empleados, de salud ni de candidatos en ningún paso: solo información sobre ti y tu trabajo.';
const FORM_PREVIO = [
  {
    t: 'Paso 1 · Lo que sabe ChatGPT de ti',
    d: 'Si usas ChatGPT, pégale este prompt. Revisa la respuesta y borra cualquier dato personal o de otras personas antes de guardarla.',
    prompt: `Quiero llevarme a otro asistente lo que sabes de mí en el ámbito laboral. Haz una lista de todo lo que recuerdas o has deducido sobre:
- mi puesto, mi equipo y mis responsabilidades;
- las tareas que te pido con más frecuencia;
- cómo prefiero que me respondas (tono, extensión, formato, idioma);
- las herramientas y documentos con los que trabajo;
- lo que me molesta o no quiero que hagas.

Agrúpalo por esos apartados, en frases cortas. No incluyas datos personales de otras personas, ni de salud, ni nada que no sea de trabajo. Si algo lo deduces y no te lo dije yo, márcalo con (deducido).`,
  },
  {
    t: 'Paso 2 · Lo que sabe Copilot de ti',
    d: 'Pega el mismo prompt en Copilot. Además, en Copilot abre Configuración › Personalización › Recuerdos guardados y copia lo que sea de trabajo. Si no usas alguno de los dos, salta ese paso.',
    prompt: null,
  },
  {
    t: 'Paso 3 · Test sobre ti',
    d: 'Responde estas preguntas en un documento, con tus palabras. No hace falta que esté bonito: lo ordenará Claude.',
    preguntas: [
      '¿Cuál es tu puesto y qué decisiones apoya tu trabajo?',
      '¿Cuáles son las 5 tareas que más se repiten en tu semana?',
      '¿Con quién trabajas más (por puesto, no por nombre) y qué te suelen pedir?',
      '¿Qué te quita más tiempo o te frustra?',
      '¿Cómo te gusta recibir la información: tablas, puntos, texto corrido? ¿Largo o corto?',
      '¿Qué tono usas por escrito con empleados, con responsables y con dirección?',
      '¿En qué idioma trabajas y en cuál escribes a cada interlocutor?',
      '¿Qué herramientas usas (People Connect, Excel, Power BI, Outlook, Teams…)?',
      '¿Qué no quieres que haga nunca la IA (inventar datos, ser demasiado formal, usar anglicismos…)?',
      '¿Qué te gustaría que la IA te quitara de encima en tres meses?',
    ],
  },
  {
    t: 'Paso 4 · Claude redacta tus instrucciones',
    d: 'Abre un chat nuevo en Claude, pega este prompt y, debajo, todo lo de los pasos 1, 2 y 3. Claude separará lo que va en tus instrucciones de cuenta de lo que va en otros sitios, y te preguntará lo que falte.',
    prompt: `Vas a ayudarme a escribir mis instrucciones personales para Claude (Ajustes › Your Claude). Debajo te pego lo que saben de mí ChatGPT y Copilot y mis respuestas a un test sobre mi trabajo.

Haz esto en orden:
1. Antes de escribir nada, hazme las preguntas que necesites, de una en una, sobre lo que falte o se contradiga. Máximo 5.
2. Después, clasifica toda la información:
   a) Instrucciones de cuenta: quién soy, cómo trabajo y cómo quiero que me respondas. Vale para cualquier conversación.
   b) Para un proyecto: lo que solo importa en un tema concreto (por ejemplo, selección o nóminas). Lista de temas.
   c) Descartado: datos de otras personas, datos sensibles, cosas puntuales o caducadas.
3. Redacta las instrucciones de cuenta: menos de 200 palabras, en frases claras y comprobables ("respóndeme en tablas cuando compares opciones", no "sé claro"). Sin datos de otras personas.

Devuélveme las tres partes por separado. La parte a) tiene que estar lista para copiar y pegar.

[PEGA AQUÍ LO DE LOS PASOS 1, 2 Y 3]`,
  },
  {
    t: 'Paso 5 · Comprueba que tienes el conector',
    d: 'En Claude, abre Customize › Connectors, elige Microsoft 365 y entra con tu cuenta de trabajo. Si no aparece o da error, avisa antes de la sesión: lo resolvemos o usarás el plan B.',
    prompt: null,
  },
];

// ---------- La sesión: 2 horas ----------
const FORM_AGENDA = [
  { min: '0-10', t: 'Por qué estamos aquí', objetivo: 'Que cada persona sepa qué se llevará: su Claude configurado y respuestas reales a su correo.', hacer: ['Pregunta a mano alzada: ¿quién ha usado ChatGPT, Copilot, Claude? Ajusta el ritmo.', 'La promesa: “en dos horas tendréis vuestro Claude configurado y diez respuestas a vuestro correo hechas con él”.', 'Las reglas de datos, en una diapositiva: qué no se pega nunca.'] },
  { min: '10-25', t: 'Cómo funciona Claude (15 minutos)', objetivo: 'Un modelo mental, no una lista de botones.', hacer: ['Claude no “sabe” de ti: solo ve lo que hay en la conversación, tus instrucciones, la memoria, el proyecto y lo que conecte.', 'El mapa: cuenta, proyecto, chat, memoria, skills y conectores (chuleta “Dónde va cada cosa”).', 'Por qué se equivoca y por qué olvida en conversaciones largas.'] },
  { min: '25-45', t: 'Bloque 1 · Tus instrucciones', objetivo: 'Primera victoria: Claude responde como tú quieres.', hacer: ['Cada persona pega en Ajustes › Your Claude las instrucciones que trajo (paso 4 del manual).', 'Prueba en un chat nuevo: “¿Qué sabes de mí y cómo vas a responderme?”.', 'Memoria: cómo se activa, qué guarda, cómo se revisa y cuándo usar incógnito. Importar la memoria (opcional).', 'Quien no trajo nada: usa el prompt del paso 4 en directo con el test respondido en 5 minutos.'] },
  { min: '45-70', t: 'Bloque 2 · Hablar con Claude', objetivo: 'Saber construir un prompt y, sobre todo, cómo seguir después.', hacer: ['Las cuatro partes del prompt (chuleta del prompt), con un ejemplo de RR. HH. antes y después.', 'Primer mensaje completo en lo que no se puede adivinar; después, se mejora conversando.', 'Ejercicio por parejas (10 min): cada uno trae un prompt que le salió mal y la pareja lo reescribe con las cuatro partes.', 'Las seis formas de continuar una conversación.'] },
  { min: '70-75', t: 'Pausa', objetivo: 'Descanso real: sin pantallas.', hacer: [] },
  { min: '75-95', t: 'Bloque 3 · Conector de Microsoft 365, en directo', objetivo: 'Ver a Claude trabajar con su propio correo.', hacer: ['Demo en tu pantalla con el prompt “10 preguntas de mi correo”.', 'Cada persona lo lanza con su cuenta. Comentad: ¿las respuestas suenan a ti? Si no, ¿qué falta en tus instrucciones?', 'Qué puede y qué no puede hacer el conector (solo lee por defecto; ve lo que tú ya ves).'] },
  { min: '95-110', t: 'Bloque 4 · Proyecto, skill y presentaciones', objetivo: 'Saber qué herramienta usar para cada necesidad.', hacer: ['Creamos juntos un proyecto “Consultas de empleados”: instrucciones y una política pública como conocimiento.', 'Skill: cuándo merece la pena una, cuáles hay ya hechas (plugin de Recursos Humanos, crear archivos) y cómo se crea una de marca.', 'Presentaciones con la plantilla de la empresa: Claude Design o Slides, Claude para PowerPoint o una skill de marca.'] },
  { min: '110-120', t: 'Cierre: recordar para no olvidar', objetivo: 'Recuperación y compromiso.', hacer: ['Tres preguntas sin mirar: ¿dónde va algo que vale para todos tus chats?, ¿qué haces si la respuesta no te convence?, ¿qué no se pega nunca?', 'El reto de la semana 1.', 'Dónde preguntar dudas (canal de Teams y una hora de consulta semanal).'] },
];

const FORM_DEMO_CORREO = `Revisa mi correo de las últimas 4 semanas en Outlook. Encuentra las 10 preguntas o peticiones que más se repiten de otras personas hacia mí (agrupa las parecidas).

Para cada una, dame:
1. La pregunta tipo, resumida en una línea, y cuántas veces aparece aproximadamente.
2. Una respuesta modelo escrita como yo lo haría, siguiendo mis instrucciones.
3. Qué información o documento haría falta para responderla siempre bien.

No incluyas nombres de personas ni datos personales: solo la pregunta tipo. Devuélvelo en una tabla.`;

const FORM_PROYECTO = {
  nombre: 'Consultas de empleados',
  instrucciones: `Este proyecto sirve para preparar respuestas a consultas habituales de empleados sobre vacaciones, permisos y procedimientos de RR. HH.

- Responde siempre a partir de los documentos del proyecto. Si la respuesta no está en ellos, dilo y sugiere a quién preguntar; no la inventes.
- Cita el documento y el apartado del que sale cada respuesta.
- Tono cercano y claro, en el idioma de la consulta.
- Nunca des respuestas sobre casos individuales de salud, conflictos, sanciones o despidos: indica que lo gestiona una persona de RR. HH.
- Entrega un borrador para que yo lo revise; no es la respuesta final.`,
  conocimiento: 'Documentos públicos para la plantilla: política de vacaciones, calendario laboral, procedimiento de permisos. Nunca listados de empleados.',
};

// ---------- Chuleta del prompt ----------
const FORM_PROMPT_PARTES = [
  { t: 'Contexto', d: 'Qué situación es, para quién es y qué datos tiene Claude delante. Es lo que no puede adivinar.', ej: 'Soy técnica de selección. Tengo que enviar a los candidatos finalistas de un puesto de almacén la información de la última entrevista.' },
  { t: 'Tarea', d: 'Qué quieres exactamente, con un verbo claro.', ej: 'Redacta el correo de convocatoria.' },
  { t: 'Formato', d: 'Cómo lo quieres recibir: extensión, estructura, tono, idioma.', ej: 'Máximo 120 palabras, tono cercano, con la fecha, la dirección y qué deben traer en una lista.' },
  { t: 'Criterio', d: 'Cómo sabrás que está bien, o qué no debe hacer.', ej: 'Que no prometa nada sobre el resultado del proceso. Si falta algún dato, déjalo entre corchetes.' },
];
const FORM_CONTINUAR = [
  { t: 'Corregir con el porqué', ej: '“Más corto: lo leerán en el móvil.”', d: 'El porqué le ayuda a acertar también en lo siguiente.' },
  { t: 'Pedir variantes', ej: '“Dame tres versiones: más formal, más cercana y muy breve.”', d: 'Elegir entre opciones es más fácil que describir lo que quieres.' },
  { t: 'Que te pregunte él', ej: '“Antes de responder, hazme las preguntas que necesites.”', d: 'Para cuando no sabes qué contexto darle.' },
  { t: 'Pedir crítica', ej: '“¿Qué le falta a este texto para un comité de dirección?”', d: 'Claude revisa muy bien, también su propio borrador.' },
  { t: 'Señalar lo concreto', ej: '“El segundo párrafo, sí. El tercero suena a robot: reescríbelo.”', d: 'Mejor que “mejóralo”.' },
  { t: 'Empezar de nuevo', ej: 'Chat nuevo con un resumen: “Resume lo que hemos decidido para empezar un chat nuevo”.', d: 'Cuando cambias de tema o la conversación se ha alargado mucho.' },
];
const FORM_PROMPT_DUDAS = [
  { p: '¿Prompt inicial largo o corto?', r: 'Ni lo uno ni lo otro: completo en lo que Claude no puede adivinar (contexto, para quién, datos y formato) y nada más. Lo demás se ajusta conversando. Un primer mensaje sin contexto obliga a corregir tres veces; uno con páginas de reglas genéricas diluye lo importante.' },
  { p: '¿Sirve decirle “actúa como un experto”?', r: 'Ayuda poco por sí solo. Funciona mucho mejor el contexto concreto: quién lee el resultado, para qué decisión y con qué datos.' },
  { p: '¿Y si no sé qué decirle?', r: 'Dile el objetivo y pídele que te haga preguntas antes de responder. Es la forma más rápida de aprender qué contexto necesita.' },
  { p: '¿Cuándo empiezo un chat nuevo?', r: 'Cuando cambias de tema o la conversación es muy larga: Claude trabaja peor con mucho texto acumulado. Pídele un resumen y empieza de cero con él.' },
  { p: '¿Español o inglés?', r: 'Escribe en el idioma en que quieres la respuesta. Claude trabaja muy bien en español.' },
  { p: '¿Cómo evito que se invente cosas?', r: 'Dale los datos o documentos, pide que cite de dónde sale cada afirmación y dile que, si no lo sabe, lo diga. Y las cifras, compruébalas siempre.' },
];

// ---------- Dónde va cada cosa ----------
const FORM_DONDE = [
  { t: 'Instrucciones de cuenta', ruta: 'Ajustes › Your Claude', si: 'Quién eres, cómo trabajas, cómo quieres las respuestas (tono, formato, idioma). Vale para todos tus chats.', no: 'Datos de otras personas, temas concretos (van a un proyecto), cosas puntuales.' },
  { t: 'Memoria', ruta: 'Ajustes › Your Claude', si: 'Lo que Claude aprende de tus conversaciones de trabajo. Revísala de vez en cuando y borra lo que no valga.', no: 'Reglas que quieres garantizar (van en instrucciones). Para un tema delicado, desactiva Memoria en el “+” antes del primer mensaje.' },
  { t: 'Proyecto: instrucciones', ruta: 'Dentro del proyecto · Instrucciones', si: 'Cómo trabajar en un tema concreto (selección, nóminas, consultas): reglas, tono, qué no hacer.', no: 'Lo que vale para todo (cuenta) o un documento largo (conocimiento).' },
  { t: 'Proyecto: conocimiento', ruta: 'Dentro del proyecto · Archivos', si: 'Documentos de referencia que se usan en todos los chats del proyecto: políticas, plantillas, guías.', no: 'Datos personales de empleados o candidatos.' },
  { t: 'El chat', ruta: 'El mensaje', si: 'Lo de hoy: la tarea, los datos de esta vez, las correcciones.', no: 'Algo que repetirás en cada chat: a instrucciones o a un proyecto.' },
  { t: 'Skill', ruta: 'Customize › Skills', si: 'Un procedimiento que repites en cualquier chat o proyecto: formato de informe, plantilla de marca, pasos de un proceso.', no: 'Información sobre ti (cuenta) o sobre un tema (proyecto).' },
  { t: 'Conector', ruta: 'Customize › Connectors', si: 'Acceso a información viva de un sistema: correo, calendario, SharePoint, Teams.', no: 'Documentos fijos de referencia: súbelos al proyecto.' },
];

// ---------- Esquemas de pantalla (dibujados, orientativos) ----------
const FORM_PANTALLAS = [
  { t: 'Tus instrucciones y tu memoria', ruta: ['Ajustes', 'Your Claude'], zonas: ['Instrucciones para Claude: un cuadro de texto donde pegas tus instrucciones de cuenta', 'Memoria: activar o desactivar, ver y gestionar lo que recuerda', 'Importar memoria: pegar lo que sacaste de ChatGPT o Copilot'], nota: 'Si tu organización ha desactivado la memoria, no verás esa opción.' },
  { t: 'Conectar Microsoft 365', ruta: ['Customize', 'Connectors'], zonas: ['Lista de conectores disponibles', 'Microsoft 365 › Conectar › cuenta de trabajo', 'Una vez conectado, en el chat puedes pedir que busque en Outlook, OneDrive, SharePoint o Teams'], nota: 'Solo aparece si el administrador lo ha activado y Microsoft ha dado el consentimiento.' },
  { t: 'Añadir una skill', ruta: ['Customize', 'Skills'], zonas: ['Skills de la organización y tuyas, con su interruptor', 'Botón + › Create skill: creándola conversando con Claude o subiendo un ZIP', 'Publish to org: compartirla con la organización (si está permitido)'], nota: 'Necesita la ejecución de código activada.' },
  { t: 'Un proyecto', ruta: ['Projects', 'Nuevo proyecto'], zonas: ['Nombre y descripción', 'Instrucciones del proyecto (Set project instructions)', 'Archivos de conocimiento', 'Los chats del proyecto, con su propia memoria'], nota: 'Se puede compartir con el equipo: con permiso de lectura se ve todo pero no se edita.' },
];

// ---------- Preguntas difíciles ----------
const FORM_FAQ = [
  { cat: 'Lo básico', p: '¿En qué se diferencia Claude de Copilot o de ChatGPT?', r: 'Los tres son asistentes basados en modelos de lenguaje. Copilot está integrado en Microsoft 365; Claude destaca en redacción, análisis y documentos largos, y se organiza con proyectos, skills y conectores (incluido Microsoft 365). Usad la herramienta que la empresa ha aprobado para cada uso.' },
  { cat: 'Lo básico', p: '¿Claude aprende de lo que le cuento?', r: 'El modelo no cambia con tus conversaciones. Lo que “recuerda” sale de tus instrucciones, de la memoria (si está activada), de los proyectos y de lo que haya en el chat.' },
  { cat: 'Lo básico', p: '¿Usa nuestras conversaciones para entrenar?', r: 'Con el plan Enterprise rigen las condiciones comerciales de Anthropic: por defecto no usa el contenido de los clientes para entrenar. Confirmad con IT la configuración concreta de la empresa.' },
  { cat: 'Lo básico', p: '¿Por qué se ha inventado un dato?', r: 'Porque genera texto probable, no consulta una base de datos. Dale los documentos, pide que cite la fuente y que diga “no lo sé” si no está. Las cifras, verifícalas siempre.' },
  { cat: 'Lo básico', p: '¿Por qué en una conversación muy larga empeora?', r: 'Todo lo acumulado compite por su atención. Pide un resumen y empieza un chat nuevo con él.' },
  { cat: 'Lo básico', p: 'Me dice que he llegado al límite de uso.', r: 'Los planes tienen límites por periodo. Ayuda empezar chats nuevos en vez de alargar uno, no repetir archivos grandes y usar proyectos para el material de referencia.' },
  { cat: 'Instrucciones y memoria', p: '¿Qué diferencia hay entre instrucciones de cuenta, de proyecto y memoria?', r: 'Cuenta: quién eres y cómo quieres las respuestas, en todos los chats. Proyecto: cómo trabajar en un tema. Memoria: lo que Claude aprende solo de tus conversaciones de trabajo; cada proyecto tiene la suya.' },
  { cat: 'Instrucciones y memoria', p: '¿Cuánto deben ocupar mis instrucciones?', r: 'Poco: lo que vale siempre. Unas 150-200 palabras suelen bastar. Si crecen, seguramente hay cosas que van en un proyecto.' },
  { cat: 'Instrucciones y memoria', p: 'Le dije algo hace semanas y lo sigue aplicando.', r: 'Seguramente está en la memoria. Revísala en Ajustes › Your Claude y borra lo que no valga. Para cosas puntuales, dilo: “solo para hoy”.' },
  { cat: 'Instrucciones y memoria', p: '¿Puedo pasar mi historial de ChatGPT a Claude?', r: 'El historial, no. La memoria, sí: Claude tiene un importador (Ajustes › Your Claude › importar). Es experimental y se centra en lo laboral; revisa lo que importa.' },
  { cat: 'Instrucciones y memoria', p: '¿Qué es un chat de incógnito?', r: 'Un chat que no se guarda en tu historial ni en la memoria; sigue usando tus instrucciones. Ojo: en Enterprise se conserva al menos 30 días y entra en las exportaciones de la organización, así que no es confidencial. Para no generar memoria en un chat normal, desactiva Memoria en el botón “+” antes del primer mensaje.' },
  { cat: 'Instrucciones y memoria', p: 'Si borro un chat, ¿se borra lo que Claude aprendió de él?', r: 'No: los recuerdos generados siguen ahí. Hay que borrarlos en Ajustes › Your Claude › Manage o pedírselo en el chat.' },
  { cat: 'Proyectos', p: '¿Cuándo creo un proyecto?', r: 'Cuando trabajas a menudo en un tema con los mismos documentos y las mismas reglas: selección, consultas de empleados, un informe recurrente.' },
  { cat: 'Proyectos', p: '¿Por qué no sabe lo que hablé en otro chat del mismo proyecto?', r: 'Los chats no se comparten entre sí. Lo que deba saberse en todos, ponlo en las instrucciones o en los archivos del proyecto.' },
  { cat: 'Proyectos', p: '¿Puedo compartir un proyecto con mi equipo?', r: 'Sí. Con permiso de lectura ven instrucciones y conocimiento y pueden chatear; con permiso de edición, pueden cambiarlos.' },
  { cat: 'Proyectos', p: '¿Cuántos documentos puedo subir?', r: 'Bastantes: cuando el conocimiento crece, Claude cambia solo a un modo de búsqueda que amplía la capacidad. Mejor pocos y buenos que muchos y repetidos.' },
  { cat: 'Prompts', p: '¿Hay que escribir prompts larguísimos?', r: 'No. Completo en lo que no puede adivinar (contexto, tarea, formato, criterio) y luego se mejora conversando.' },
  { cat: 'Prompts', p: 'No me sale lo que quiero.', r: 'Di qué falla y por qué, señala el trozo concreto, pide tres variantes o pídele que te pregunte lo que necesita.' },
  { cat: 'Conectores', p: '¿Qué es un conector?', r: 'Un acceso de Claude a un sistema: con el de Microsoft 365 puede buscar en tu correo, calendario, OneDrive, SharePoint y Teams. Ve lo que tú ya puedes ver.' },
  { cat: 'Conectores', p: '¿Puede enviar correos por mí?', r: 'Por defecto, no: solo lee. Las acciones de escritura las tiene que aprobar el administrador. Y aunque se pudiera, lo que se envía lo revisas tú.' },
  { cat: 'Conectores', p: '¿Ve todo SharePoint?', r: 'Ve lo mismo a lo que tú ya tienes acceso, ni más ni menos. No se puede limitar a unos sitios concretos.' },
  { cat: 'Conectores', p: 'No me aparece el conector.', r: 'Lo tiene que activar el administrador de Claude y aprobarlo el de Microsoft. Si ya está, en Customize › Connectors entra con tu cuenta de trabajo.' },
  { cat: 'Skills', p: '¿Qué es una skill?', r: 'Un manual de instrucciones que Claude carga cuando la tarea lo necesita: cómo hacer un informe con nuestro formato, cómo aplicar la plantilla de marca, los pasos de un proceso.' },
  { cat: 'Skills', p: '¿Cuándo merece la pena crear una skill personal?', r: 'Cuando explicas el mismo procedimiento por tercera vez, en chats o proyectos distintos. Si es información sobre ti, va en tus instrucciones; si es un tema con documentos, en un proyecto.' },
  { cat: 'Skills', p: '¿Qué skills hay ya hechas que nos sirvan?', r: 'Las de crear documentos (Word, Excel, PowerPoint, PDF), que Claude usa solo. El plugin oficial de Recursos Humanos, con skills de selección, manual del empleado, comparativa salarial, planificación de la organización, people analytics y preparación de entrevistas. Y las que publiquen compañeros en la biblioteca de la organización.' },
  { cat: 'Skills', p: 'Mi skill no se activa.', r: 'Revisa la descripción: Claude decide usarla leyendo qué hace y cuándo usarla. Mientras tanto, pídesela por su nombre.' },
  { cat: 'Skills', p: '¿Una skill puede ser peligrosa?', r: 'Puede llevar instrucciones o scripts. Instala solo skills de fuentes de confianza o aprobadas por la organización, y léelas antes.' },
  { cat: 'Presentaciones', p: '¿Cómo hago que siempre use la plantilla de la empresa?', r: 'Tres caminos: Claude Design o Slides con el sistema de diseño de la empresa (lo sube un administrador), Claude para PowerPoint sobre la plantilla corporativa, o una skill de marca con colores, tipografías y reglas.' },
  { cat: 'Presentaciones', p: 'No veo Claude Design.', r: 'En Enterprise viene desactivado por defecto: lo activa el administrador.' },
  { cat: 'Datos y seguridad', p: '¿Puedo subir un Excel con datos de empleados?', r: 'Sigue la política de la empresa. Por defecto: nada de datos identificables de personas (nombres, DNI, salarios individuales, salud). Trabaja con datos agregados o anonimizados.' },
  { cat: 'Datos y seguridad', p: '¿Puedo usar Claude para decidir sobre candidatos o empleados?', r: 'Como apoyo, sí; para decidir, no. Los sistemas de IA usados en selección o evaluación de personas son de alto riesgo según el Reglamento europeo de IA: la decisión es siempre de una persona.' },
  { cat: 'Datos y seguridad', p: '¿Esta formación es obligatoria por ley?', r: 'El Reglamento europeo de IA obliga a las empresas a procurar un nivel suficiente de alfabetización en IA de quienes la usan (artículo 4). Esta formación forma parte de eso.' },
];

// ---------- Plan B ----------
const FORM_PLANB = [
  { si: 'El conector de Microsoft 365 no está activado o falla', haz: 'Usa 10 correos ficticios preparados (sin nombres reales) pegados en el chat con el mismo prompt. El aprendizaje es el mismo: ¿suenan las respuestas a ti?' },
  { si: 'Alguien no trajo sus instrucciones', haz: 'Que responda el test del paso 3 en 5 minutos y use el prompt del paso 4 en directo.' },
  { si: 'La memoria está desactivada en la organización', haz: 'Explica qué es y por qué está así; las instrucciones de cuenta cubren lo esencial.' },
  { si: 'Claude Design no está activado', haz: 'Enseña Claude para PowerPoint o crea en directo una skill de marca con los colores y tipografías corporativas.' },
  { si: 'Alguien llega al límite de uso', haz: 'Que siga con su pareja de ejercicio en una sola pantalla.' },
  { si: 'Pregunta que no sabes responder', haz: '“No lo sé, lo compruebo y os lo mando.” Apúntala y respóndela en el canal: genera más confianza que improvisar.' },
];

// ---------- Después: cuatro semanas para que no se olvide ----------
const FORM_SEGUIMIENTO = [
  { s: 'Semana 1', reto: 'Usa Claude con tus instrucciones en tres tareas reales. Si alguna respuesta no suena a ti, ajusta las instrucciones.' },
  { s: 'Semana 2', reto: 'Rescata un prompt que te salió mal y reescríbelo con las cuatro partes. Compártelo en el canal.' },
  { s: 'Semana 3', reto: 'Crea un proyecto para tu tema más repetido, con sus instrucciones y sus documentos.' },
  { s: 'Semana 4', reto: 'Si explicas algo por tercera vez, conviértelo en skill. Si no, comparte tu mejor prompt del mes.' },
];

// ---------- Por qué está diseñada así ----------
const FORM_PRINCIPIOS = [
  { t: 'Llegar con algo propio', d: 'El manual previo hace que cada persona piense en su trabajo antes de la sesión. Lo que generas tú se recuerda mejor que lo que te cuentan.' },
  { t: 'Una victoria pronto', d: 'En el minuto 45 cada persona ya tiene su Claude respondiendo como quiere. La motivación sostiene el resto de la sesión.' },
  { t: 'Pocas ideas, aplicadas', d: 'Cuatro bloques, una idea principal en cada uno y siempre con su propio trabajo. La memoria de trabajo es limitada: menos diapositivas, más práctica.' },
  { t: 'Ejemplo, después práctica', d: 'Primero lo ves hecho en tu pantalla y después lo hacen ellos. Por parejas, para que se ayuden y pierdan el miedo a preguntar.' },
  { t: 'Recordar, no releer', d: 'Las tres preguntas del cierre y los retos semanales obligan a recuperar lo aprendido: es lo que lo fija.' },
  { t: 'Seguridad psicológica', d: 'Decir desde el principio qué datos no se usan nunca y que no hay preguntas tontas. El miedo a equivocarse frena más que la falta de conocimiento.' },
];
