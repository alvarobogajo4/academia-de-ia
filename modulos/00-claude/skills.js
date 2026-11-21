// Pilar 00, lección "Skills en Claude: cuándo crear una y cuáles hay ya hechas" (formato v4, explicación primero)
// Cómo carga Claude una skill (carga por capas), cuándo compensa, cómo se crea y se comparte, y cuáles existen ya.
// Fuentes: support.claude.com/en/articles/12512176, /12512180, /12512198, /13119606; platform.claude.com (Agent Skills, carga por capas);
// claude.com/marketplace/plugins/human-resources. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const IDEAS = [
    { t: '1. Una skill es un manual que Claude abre cuando lo necesita', d: `
      <p>Una skill es una carpeta con un archivo SKILL.md: un nombre, una descripción y unas instrucciones (y, a veces, plantillas o scripts). Enseña a Claude a hacer algo concreto a tu manera: el informe con vuestro formato, una presentación con vuestra marca, los pasos de un proceso.</p>` },
    { t: '2. Carga por capas: por eso cuesta poco tener muchas', d: `
      <p>Claude no lee todas tus skills en cada conversación. Al empezar solo ve el nombre y la descripción de cada una (unas decenas de palabras). Cuando tu petición encaja con una descripción, abre sus instrucciones; y si las instrucciones remiten a una plantilla o un script, solo entonces los usa.</p>
      <p class="text-white">Consecuencia clave: la descripción es lo que decide si una skill se usa. Una descripción vaga es una skill que nunca se activa.</p>` },
    { t: '3. La descripción dice qué hace y cuándo usarla', d: `
      <p>“Informes” no sirve. “Crea el informe mensual de RR. HH. con el formato de la empresa: portada, tres KPI, comentario y anexos. Úsala cuando pidan el informe mensual o un informe para dirección” sí: Claude sabe qué hace y en qué situaciones encaja.</p>` },
    { t: '4. Skill frente a proyecto e instrucciones', d: `
      <p>Instrucciones de cuenta: quién eres y cómo te gusta trabajar. Proyecto: el contexto y los documentos de un tema. Skill: una forma de hacer algo que se aplica en cualquier tema o proyecto.</p>
      <p class="text-white">Pregunta para decidir: ¿es información (proyecto) o un procedimiento que repites (skill)?</p>` },
    { t: '5. Cuándo merece la pena crear una', d: `
      <p>Cuando explicas el mismo procedimiento por tercera vez, en chats o proyectos distintos; cuando el resultado tiene que salir siempre igual (un formato, una marca); o cuando quieres que tu equipo lo haga como tú.</p>
      <p>Cuando no: algo puntual, o información que cambia (eso va a un proyecto o a la memoria).</p>` },
    { t: '6. Muchas ya existen', d: `
      <p>Las que usa Claude para crear archivos (Word, Excel, PowerPoint, PDF) son skills integradas: las elige solo cuando encajan. Anthropic publica además un plugin de Recursos Humanos con seis skills (selección, manual del empleado, comparativa salarial, planificación de la organización, people analytics y preparación de entrevistas). Y en Team y Enterprise, la organización puede tener una biblioteca de skills publicadas por compañeros.</p>` },
    { t: '7. Cómo se crea', d: `
      <p>La forma más fácil es conversando: en Customize › Skills › + › Create skill, Claude te hace preguntas y la redacta. También se puede subir un ZIP con la carpeta. Requisito: la ejecución de código tiene que estar activada en la organización.</p>` },
    { t: '8. Compartir en la organización', d: `
      <p>Con “Publish to org” una skill personal se publica en la biblioteca de la organización (si la empresa lo permite y, según su configuración, tras una revisión). Los propietarios también pueden publicarlas para todos y decidir si las personas pueden crear las suyas.</p>` },
    { t: '9. Una skill es código de confianza', d: `
      <p>Una skill puede llevar instrucciones y scripts. Instala solo skills de fuentes de confianza o aprobadas por la organización, y léelas antes: una skill maliciosa podría pedir a Claude cosas que tú no quieres.</p>` },
  ];

  const SESION = {
    id: 'sk-informe',
    donde: 'Claude',
    titulo: 'De explicar el formato cada mes a una skill',
    situacion: 'Cada mes explicas a Claude el formato del informe de absentismo. A la tercera vez, lo conviertes en skill.',
    turnos: [
      { de: 'tu', t: 'Quiero crear una skill con el formato de nuestro informe mensual de absentismo, para no explicarlo cada mes. Hazme las preguntas que necesites, de una en una.' },
      { de: 'claude', t: '<p>Primera pregunta: ¿qué secciones tiene el informe y en qué orden?</p><p><span class="text-tenue">[…cinco preguntas más: KPI, gráficos, tono, a quién va, qué no debe incluir…]</span></p>' },
      { de: 'mentor', tipo: 'bien', t: 'Que pregunte es la mejor forma de crear una skill: saca lo que tú haces sin pensar.' },
      { de: 'claude', t: '<p>Propuesta de skill <b>informe-absentismo</b>.</p><p><b>Descripción</b>: “Crea el informe mensual de absentismo de RR. HH. con el formato de la empresa: resumen ejecutivo, tasa por departamento con su variación, causas agregadas y recomendaciones. Úsala cuando pidan el informe de absentismo o un resumen de absentismo para dirección.”</p><p><b>Instrucciones</b>: [secciones, fórmula de la tasa, tono, nada de datos individuales, grupos de menos de 5 en “otros”]</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La descripción dice qué hace y cuándo: es lo único que Claude verá hasta que la necesite (idea 2).' },
      { de: 'tu', t: 'En un chat nuevo: prepara el informe de absentismo de octubre con estos datos agregados.' },
      { de: 'claude', t: '<p><span class="text-tenue">[Usa la skill informe-absentismo]</span></p><p>Informe de absentismo · octubre 2026 […con el formato acordado]</p>' },
      { de: 'mentor', tipo: 'bien', t: 'No la has nombrado: la ha elegido por la descripción. Esa es la prueba de que está bien escrita.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para crear y usar skills',
    intro: 'Crear, probar, mejorar y compartir.',
    frases: [
      { idea: 'Crear conversando', frase: 'Quiero crear una skill para {procedimiento}. Hazme las preguntas que necesites, de una en una.', nota: 'Saca lo implícito.' },
      { idea: 'Mejorar la descripción', frase: 'Reescribe la descripción de la skill {nombre} para que diga qué hace y cuándo usarla, con las palabras que usaría alguien al pedirlo.', nota: 'La descripción decide si se activa.' },
      { idea: 'Probar que se activa', frase: '{Petición normal, sin nombrar la skill}', nota: 'Si no la usa sola, la descripción falla.' },
      { idea: 'Usarla a propósito', frase: 'Usa la skill {nombre} para {tarea}.', nota: 'Mientras afinas la descripción.' },
      { idea: 'Revisar una ajena', frase: 'Antes de instalarla, lee esta skill y dime qué hace, qué pide hacer a Claude y si hay algo que te parezca arriesgado.', nota: 'Una skill es código de confianza.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const OPCIONES = {
    skill: { t: 'Crea una skill', porque: 'Es un procedimiento que repites o un resultado que tiene que salir siempre igual, en cualquier tema.', ojo: 'Descripción con qué hace y cuándo usarla.' },
    existente: { t: 'Usa una que ya existe', porque: 'Crear archivos ya lo hacen las skills integradas; para RR. HH., mira el plugin oficial; y busca en la biblioteca de tu organización.', ojo: 'Léela antes de instalarla.' },
    proyecto: { t: 'Mejor un proyecto', porque: 'Es información de un tema (documentos, reglas de ese tema), no un procedimiento.', ojo: 'Lección de proyectos.' },
    cuenta: { t: 'Mejor tus instrucciones', porque: 'Es sobre ti o sobre cómo quieres las respuestas en general.', ojo: 'Corto y comprobable.' },
    nada: { t: 'No hace falta', porque: 'Es puntual: crear una skill cuesta más que pedirlo.', ojo: 'A la tercera vez, sí.' },
  };
  const REGLAS = [
    ['existente', /(crear (un )?(excel|word|powerpoint|pdf)|presentacion|seleccion de personal|manual del empleado|entrevista|comparativa salarial)/],
    ['cuenta', /(prefiero|mi tono|respondeme|en espanol|soy )/],
    ['proyecto', /(politica|convenio|documentos de|consultas sobre|el tema de)/],
    ['nada', /(una vez|hoy|puntual)/],
    ['skill', /(cada mes|siempre igual|mismo formato|formato de|plantilla|marca|pasos|procedimiento|tercera vez|lo explico)/],
  ];
  const RESPONDEDOR = {
    id: 'sk-merece',
    titulo: '¿Merece una skill?',
    etiqueta: 'Lo que toca',
    intro: 'Describe lo que quieres que Claude haga y te digo si merece una skill, si ya existe una o si va en otro sitio. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: el informe mensual con el mismo formato cada mes',
    ejemplos: ['El informe mensual con el mismo formato cada mes', 'Crear un Excel con los datos', 'La política de vacaciones', 'Prefiero respuestas breves', 'Preparar una entrevista de selección', 'Traducir este correo hoy'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? OPCIONES[r[0]] : null; },
    preguntaClaude: (texto) => `Estoy pensando en crear una skill para esto: "${texto}". ¿Merece la pena una skill, existe ya alguna que lo haga, o va mejor en un proyecto o en mis instrucciones? Explícamelo.`,
  };

  const SKILL_MALA = {
    id: 'sk-mala',
    titulo: 'La skill que nunca se activa',
    intro: 'Así escribió un compañero su skill de presentaciones. Pulsa cada línea con un problema.',
    lineas: [
      { t: 'name: Mi Skill De Presentaciones 2', fallo: 'El nombre va en minúsculas, con guiones y sin espacios (por ejemplo, presentaciones-marca).' },
      { t: 'description: Presentaciones.', fallo: 'No dice qué hace ni cuándo usarla: Claude casi nunca la elegirá.' },
      { t: '---' },
      { t: 'Usa los colores corporativos: azul #003B71 y blanco.' },
      { t: 'Usa los colores de la otra presentación que te pasé.', fallo: 'La skill no ve tus conversaciones. Lo que necesite, escrito o adjunto en la carpeta de la skill.' },
      { t: 'Haz las presentaciones bonitas y profesionales.', fallo: 'Instrucción que no se puede comprobar. Mejor: “máximo 6 líneas por diapositiva, una idea por diapositiva”.' },
      { t: 'Incluye siempre la lista de empleados del área en la última diapositiva.', fallo: 'Datos de personas en una skill que se aplicará a cualquier presentación.' },
      { t: 'Tipografía: la corporativa; logo arriba a la derecha.' },
    ],
  };

  const COMPARATIVA = {
    titulo: 'Skill frente a las otras piezas',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Instrucciones de cuenta', celdas: ['Quién eres y cómo quieres las respuestas.', 'Vale para todo lo que haces.', 'Es un procedimiento concreto.'] },
      { nombre: 'Proyecto', celdas: ['Contexto y documentos de un tema.', 'Un tema con información propia.', 'El procedimiento se usa en muchos temas.'] },
      { nombre: 'Skill personal', celdas: ['Un procedimiento tuyo que Claude carga cuando encaja.', 'Lo repites o tiene que salir siempre igual.', 'Es algo puntual o información que cambia.'] },
      { nombre: 'Skill de la organización', celdas: ['Publicada para todos.', 'El equipo debe hacerlo igual (marca, formato).', 'Solo lo usas tú.'] },
      { nombre: 'Skill o plugin existente', celdas: ['Hecha por Anthropic o por otros.', 'Ya resuelve lo que necesitas.', 'No sabes qué hace: léela antes.'] },
    ],
    nota: 'Las skills de crear archivos ya están integradas: no hace falta crear una para “hacer un Excel”.',
  };
  const ARBOL = {
    id: 'sk-arbol',
    titulo: '¿Creo una skill?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es algo puntual?', si: 'nada', no: 'q2' },
      q2: { p: '¿Es información de un tema (documentos, reglas de ese tema)?', si: 'proyecto', no: 'q3' },
      q3: { p: '¿Existe ya una skill que lo haga (integrada, plugin o de tu organización)?', si: 'existente', no: 'q4' },
      q4: { p: '¿Debe hacerlo igual todo el equipo?', si: 'org', no: 'personal' },
    },
    resultados: {
      nada: { t: 'No hace falta', porque: 'Pídelo en el chat.', ojo: 'A la tercera vez, piensa en una skill.' },
      proyecto: { t: 'Un proyecto', porque: 'La información de un tema vive en un proyecto.', ojo: 'Una skill puede usarse dentro del proyecto si hay un procedimiento.' },
      existente: { t: 'Usa la que existe', porque: 'No reinventes.', ojo: 'Léela y pruébala antes.' },
      org: { t: 'Skill publicada en la organización', porque: 'Todos con el mismo procedimiento.', ojo: 'Pásala por la revisión que tenga la empresa.' },
      personal: { t: 'Skill personal', porque: 'Tu procedimiento, en cualquier chat.', ojo: 'Prueba que se activa sin nombrarla.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Mi skill no se activa.', causa: 'La descripción no dice qué hace y cuándo usarla.', arreglo: 'Reescríbela con las palabras que usaría alguien al pedirlo.' },
    { sintoma: 'Se activa cuando no toca.', causa: 'Descripción demasiado amplia.', arreglo: 'Acota el “cuándo”.' },
    { sintoma: 'No puedo crear skills.', causa: 'La ejecución de código está desactivada, o la empresa no permite skills propias.', arreglo: 'Pregunta a IT.' },
    { sintoma: 'El resultado no sigue el formato.', causa: 'Instrucciones vagas o que dependen de una conversación.', arreglo: 'Instrucciones comprobables y plantillas dentro de la skill.' },
  ];
  const AMBITOS = {
    intro: 'Skills que suelen compensar en RR. HH.',
    casos: [
      { ambito: 'Comunicación interna', caso: 'Comunicados a la plantilla.', cambia: 'Skill con el tono, la estructura y lo que no se dice.', riesgo: 'Que se use para comunicados delicados sin revisión.' },
      { ambito: 'Selección', caso: 'Descripciones de puesto.', cambia: 'Skill con la estructura de la empresa y lenguaje inclusivo.', riesgo: 'Requisitos discriminatorios heredados de plantillas antiguas.' },
      { ambito: 'Marca', caso: 'Presentaciones y documentos.', cambia: 'Skill de marca con colores, tipografías y reglas.', riesgo: 'Que contradiga la plantilla oficial de PowerPoint.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Crear la skill de comunicados',
    encargo: 'Siempre redactas los comunicados a la plantilla con el mismo estilo.',
    planteamiento: ['¿Qué procedimiento repito? Estructura, tono y comprobaciones de cada comunicado.', '¿Qué no sabe Claude? Lo que hacemos sin pensarlo.', '¿Cómo se verifica? Un comunicado nuevo sale igual sin explicarlo.', '¿Riesgos? Una descripción vaga, o comunicados delicados sin revisión.'],
    partes: [
      { etiqueta: 'Objetivo', texto: 'Quiero crear una skill para redactar los comunicados de RR. HH. a la plantilla con nuestro estilo.', por: 'Qué hace.' },
      { etiqueta: 'Que pregunte', texto: 'Hazme las preguntas que necesites, de una en una: estructura, tono, extensión, canales y qué no se dice nunca.', por: 'Saca lo implícito.' },
      { etiqueta: 'Descripción', texto: 'La descripción tiene que decir qué hace y cuándo usarla, con las palabras que usaría alguien al pedirlo (comunicado, aviso, anuncio a la plantilla).', por: 'Es lo que decide si se activa.' },
      { etiqueta: 'Límites', texto: 'Incluye en las instrucciones: nada de datos de personas, y los comunicados sobre despidos, sanciones o salud siempre como borrador para revisión.', por: 'Lo sensible no se automatiza.' },
    ],
    descartado: 'Escribir yo el SKILL.md de cero: me olvidaría de lo que hago sin pensar, y la descripción saldría corta.',
    cierre: 'Después, pruébala en un chat nuevo sin nombrarla.',
  };
  const SKILL_EJEMPLO = `---
name: comunicados-rrhh
description: Redacta comunicados de RR. HH. para la plantilla
  (avisos, anuncios, cambios de horario o de procedimiento) con
  el estilo de la empresa. Úsala cuando pidan un comunicado, un
  aviso o un anuncio para empleados.
---

# Comunicados de RR. HH.

## Estructura
1. Titular de una línea con lo que cambia.
2. Qué cambia, desde cuándo y a quién afecta.
3. Qué tiene que hacer cada persona (si algo).
4. A quién preguntar.

## Estilo
- Tono cercano y directo; frases cortas.
- Máximo 150 palabras salvo que se pida otra cosa.
- Fechas y horas siempre concretas.

## Nunca
- Datos de personas concretas.
- Afirmar algo que no esté en la información recibida:
  si falta, déjalo entre corchetes.
- Comunicados sobre despidos, sanciones o salud: solo
  borrador, marcado "PARA REVISIÓN".`;

  const RECAMARA = [
    {
      id: 'sk-crear',
      titulo: 'Crear una skill conversando',
      cuando: 'Has explicado el mismo procedimiento tres veces.',
      texto: `Quiero crear una skill para {{PROCEDIMIENTO}}. Hazme las preguntas que necesites, de una en una.

La descripción tiene que decir qué hace y cuándo usarla, con las palabras que usaría alguien al pedirlo. Las instrucciones, [[comprobables|comprobable]], sin depender de ninguna conversación. Sin datos de personas ([[minimización de datos|minimizacion]]).`,
    },
    {
      id: 'sk-revisar',
      titulo: 'Revisar una skill antes de instalarla',
      cuando: 'Te pasan una skill o la encuentras en internet.',
      texto: `Antes de instalar esta skill, léela entera y dime: qué hace, cuándo se activará según su descripción, qué le pide hacer a Claude y si hay algo arriesgado (enviar información, leer datos que no necesita, scripts que no entiendes). Aplica [[mínimo privilegio|minimo-privilegio]]: ¿pide más de lo que necesita?`,
    },
  ];

  window.LECCIONES['claude/skills'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },
    html: () => `
      ${encargo({
        cita: '¿Cuándo es bueno crear una skill personal? ¿En qué se diferencia de un proyecto? ¿Hay skills ya hechas para RR. HH.?',
        quien: 'Las preguntas que te harán sobre skills.',
        texto: 'Una skill es un manual que Claude abre solo cuando lo necesita. Entender cómo las carga (primero solo el nombre y la descripción) explica casi todo: por qué la descripción es lo más importante, por qué puedes tener muchas sin coste y cuándo una skill es mejor que un proyecto.',
      })}

      ${enUnMinuto([
        { t: 'Se carga por capas', d: 'Al principio solo ve nombre y descripción. Abre el resto cuando tu petición encaja.' },
        { t: 'Procedimiento, no información', d: 'Una forma de hacer algo en cualquier tema. La información de un tema va en un proyecto.' },
        { t: 'A la tercera vez', d: 'Cuando explicas lo mismo por tercera vez, o tiene que salir siempre igual.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/skills',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Cómo carga Claude una skill', html: `
            ${esquema({
              titulo: 'carga por capas de una skill',
              nodos: [
                { quien: 'Claude', t: 'Al empezar', d: 'Solo nombre y descripción de cada skill.' },
                { quien: 'Tú', t: 'Tu petición', d: '“Prepara el informe de absentismo”.' },
                { quien: 'Claude', t: 'Encaja', d: 'Abre las instrucciones de esa skill.' },
                { quien: 'Código', t: 'Si hace falta', d: 'Plantillas o scripts de la skill.' },
                { quien: 'Claude', t: 'Resultado', d: 'Con tu procedimiento.' },
              ],
              nota: 'Por eso puedes tener muchas skills sin llenar el contexto, y por eso la descripción decide todo.',
            })}
            ${aFondo('Nueve ideas para entender las skills', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `<p><span class="text-white">“Las instrucciones dicen quién eres; el proyecto, de qué tema hablamos; la skill, cómo se hace algo.”</span></p><p><span class="text-white">“Claude ve el índice de tus manuales y abre el que toca. Si el título del manual es malo, no lo abre nunca.”</span></p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'Crear la skill del informe', html: sesionReal(SESION) },
          { id: 'dice', t: 'Cómo se dice', sub: 'Frases para skills', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Merece una skill?', html: `${respondedor(RESPONDEDOR)}${arbolDecision(ARBOL)}` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Una skill que no se activa', html: `${encuentraFallos(SKILL_MALA)}${sintomas('Síntomas de una skill que falla', SINTOMAS)}${otrosAmbitos(AMBITOS)}` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu primera skill', html: `
            <section class="space-y-4">${apartado('Así lo haría yo: la skill de comunicados')}${promptComentado(COMENTADO)}</section>
            ${construimos({
              titulo: 'Creamos y probamos tu primera skill',
              tiempo: '30 min',
              donde: 'En Claude, con la ejecución de código activada.',
              pasos: [
                { t: 'Elige el procedimiento', detalle: 'Lo que has explicado a Claude más de dos veces.', espera: 'Un procedimiento concreto.' },
                { t: 'Créala conversando', detalle: 'Customize › Skills › + › Create skill, o el prompt de la recámara.', espera: 'Una skill con descripción de qué hace y cuándo.' },
                { t: 'Prueba que se activa', detalle: 'En un chat nuevo, pide la tarea sin nombrar la skill.', espera: 'La usa sola. Si no, mejora la descripción.' },
                { t: 'Prueba que no se activa cuando no toca', detalle: 'Pide algo parecido pero distinto.', espera: 'No la usa.' },
                { t: 'Mira las existentes', detalle: 'Revisa las skills de tu organización y la ficha del plugin de Recursos Humanos.', espera: 'Sabes qué hay antes de crear más.' },
              ],
            })}
            ${plantilla('Ejemplo: SKILL.md de comunicados de RR. HH.', SKILL_EJEMPLO, 'Fíjate en la descripción: qué hace y cuándo usarla, con las palabras de quien lo pide.')}
            ${hazloAhora({ minutos: 10, texto: 'Lista los procedimientos que explicas a Claude (o a un compañero) una y otra vez. Marca los tres que merecerían una skill.', entregable: 'tu lista de skills candidatas.' })}
            ${retoConSolucion({
              titulo: 'Escribe la descripción de la skill de descripciones de puesto',
              nivel: 'sin ayuda',
              enunciado: 'Escribe solo la descripción (dos o tres frases) de una skill que redacta descripciones de puesto con la estructura de la empresa y lenguaje inclusivo.',
              pistas: ['¿Qué hace exactamente?', '¿Con qué palabras lo pediría alguien?', '¿Cuándo no debería usarse?'],
              solucion: `description: Redacta descripciones de puesto y ofertas de empleo
  con la estructura de la empresa (misión, responsabilidades,
  requisitos, qué ofrecemos) y lenguaje inclusivo. Úsala cuando
  pidan una descripción de puesto, una oferta de empleo o un
  anuncio de vacante. No la uses para evaluar candidatos.`,
              comentarios: ['Qué hace, con qué estructura y con qué criterio.', 'Las palabras de quien lo pide: descripción de puesto, oferta, vacante.', 'Un “no la uses para” evita activaciones de más.'],
            })}
            ${fichaEnlace('skills-claude', 'Skills en Claude', 'Skill frente a las otras piezas, las preguntas para decidir si crear una y los síntomas de una skill que falla.')}
            ${repaso([
              { p: '¿Qué ve Claude de una skill al empezar una conversación?', r: 'Solo su nombre y su descripción. El resto lo abre cuando la petición encaja.' },
              { p: '¿Por qué una skill no se activa?', r: 'Casi siempre por una descripción que no dice qué hace y cuándo usarla.' },
              { p: '¿Skill o proyecto para la política de vacaciones?', r: 'Proyecto: es información de un tema, no un procedimiento.' },
              { p: '¿Qué hace falta para usar skills en la empresa?', r: 'La ejecución de código activada; y, según la empresa, permiso para crear skills propias.' },
            ])}
          ` },
        ],
      })}

      ${fuente('centro de ayuda de Claude: skills (support.claude.com/en/articles/12512176, /12512180, /12512198) y skills de la organización (/13119606); documentación de Agent Skills (platform.claude.com, carga por capas); plugin de Recursos Humanos (claude.com/marketplace/plugins/human-resources); consultados en noviembre de 2026.')}
    `,
  };
})();
