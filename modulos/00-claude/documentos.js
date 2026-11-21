// Pilar 00, lección "Documentos y presentaciones con la marca de la empresa" (formato v4, explicación primero)
// Archivos (Word, Excel, PowerPoint, PDF), artifacts, Claude Design y Slides, Claude para PowerPoint/Excel/Outlook y skills de marca.
// Fuentes: support.claude.com/en/articles/12111783 (crear archivos), /17153992 (artifacts), /14604397 y /14604406 (Claude Design);
// claude.com/docs/office-agents (PowerPoint, Excel, Outlook). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const IDEAS = [
    { t: '1. Claude crea archivos ejecutando código', d: `
      <p>Cuando pides un Excel, un Word, un PowerPoint o un PDF, Claude escribe y ejecuta código en un entorno privado que genera el archivo, usando skills integradas para cada formato. Por eso hace falta tener activada la opción de crear y editar archivos (ejecución de código).</p>
      <p class="text-white">Consecuencia: un Excel creado así puede llevar fórmulas reales y cálculos exactos, no números escritos a mano.</p>` },
    { t: '2. Artifact o archivo', d: `
      <p>Un artifact es lo que Claude crea para enseñar o compartir: un documento, una presentación, un panel o una pequeña herramienta, que se abre junto a la conversación, se edita y se comparte. Si no pides un formato de archivo, Claude puede hacerlo como artifact; después se puede exportar.</p>
      <p>Regla práctica: si el destino es la plantilla oficial de la empresa, pide el archivo (o trabaja en PowerPoint); si es para ver o compartir rápido, el artifact basta.</p>` },
    { t: '3. Por qué “usa nuestra plantilla” no basta', d: `
      <p>Claude no conoce la plantilla de tu empresa: colores, tipografías, logotipo, dónde va cada cosa. Si no la tiene delante, hará una presentación correcta pero genérica. Hay tres formas de dársela, con distinto nivel de control.</p>` },
    { t: '4. Camino 1: Claude Design y Slides', d: `
      <p>Claude Design (de Anthropic Labs) crea diseños, prototipos, presentaciones y documentos de una página. Su clave es el sistema de diseño: a partir de archivos de la empresa (también un PowerPoint o un PDF bien hechos) extrae colores, maquetación y tipografía, y lo aplica a todo. Exporta a PowerPoint, PDF o Canva.</p>
      <p class="text-white">En Enterprise viene desactivado: lo activa un administrador, que puede además aprobar un sistema de diseño estándar para todos. Es la vía más “de empresa”.</p>` },
    { t: '5. Camino 2: Claude para PowerPoint', d: `
      <p>Un complemento dentro de PowerPoint. Trabaja sobre la plantilla corporativa que ya tienes abierta: lee el patrón, los diseños, las fuentes y los colores, y crea diapositivas que los respetan. Las reglas de marca (estilo de viñetas, colores de acento) se guardan en sus ajustes.</p>
      <p>Es la vía más fiel cuando la presentación final tiene que vivir en la plantilla oficial.</p>` },
    { t: '6. Camino 3: una skill de marca', d: `
      <p>Una skill con los colores, tipografías, reglas y, si se quiere, la plantilla dentro. Claude la aplica cuando crea una presentación o un documento en el chat. Se puede publicar para toda la organización.</p>
      <p>Es la vía más flexible: sirve también para Word, informes y artifacts.</p>` },
    { t: '7. Claude en Office: Excel y Outlook', d: `
      <p>Además de PowerPoint, existen Claude para Excel (disponible en los planes de pago, incluido Enterprise) y Claude para Outlook. Trabajan dentro de la aplicación, con el archivo o el correo abiertos. En Enterprise se despliegan desde la consola de administración de Microsoft 365. Ojo: su actividad no aparece en los registros de auditoría de Enterprise.</p>` },
    { t: '8. Lo que no cambia: el contenido es tuyo', d: `
      <p>El diseño se puede automatizar; el mensaje, no del todo. Una presentación buena empieza por lo que quieres que el público decida o entienda. Pide primero la estructura (titulares de cada diapositiva) y, cuando estés de acuerdo, el diseño.</p>` },
  ];

  const SESION = {
    id: 'dc-presentacion',
    donde: 'Claude',
    titulo: 'La presentación de resultados de la encuesta, con la marca',
    situacion: 'Tienes el resumen de la encuesta de clima y necesitas 8 diapositivas para el comité, con la plantilla de la empresa.',
    turnos: [
      { de: 'tu', t: 'Hazme una presentación con los resultados de la encuesta de clima. Usa nuestra plantilla.' },
      { de: 'claude', t: '<p>[Presentación de 12 diapositivas con colores genéricos y un título “Resultados de la encuesta”]</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Claude no conoce “nuestra plantilla” (idea 3) y no sabe qué quieres que decida el comité (idea 8). El resultado es correcto y genérico.' },
      { de: 'tu', t: 'Empecemos por el mensaje. El comité tiene 10 minutos y debe decidir en qué dos temas actuar. Con el resumen adjunto, propón los titulares de 8 diapositivas, cada uno con su mensaje en una frase. Sin diseño todavía.' },
      { de: 'claude', t: '<p>1. Participación récord: 78 % · 2. Tres temas concentran el 60 % de los comentarios · 3. Carga de trabajo: mejora, pero sigue primera… 8. Dos decisiones para hoy.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Estructura antes que diseño: revisas el mensaje en un minuto, cuando cambiarlo es gratis.' },
      { de: 'tu', t: 'De acuerdo con los titulares. Ahora créala aplicando la skill de marca de la empresa, en PowerPoint, y añade notas del orador en cada diapositiva.' },
      { de: 'claude', t: '<p><span class="text-tenue">[Usa la skill marca-empresa · crea el archivo .pptx]</span></p><p>Presentación de 8 diapositivas con la marca y notas del orador. Te la dejo para descargar.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La marca la pone la skill (idea 6); si tuvieras Claude Design con el sistema de diseño aprobado, o trabajaras en PowerPoint con la plantilla abierta, también valdría.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para documentos y presentaciones',
    intro: 'Primero el mensaje, después la forma.',
    frases: [
      { idea: 'Estructura antes que diseño', frase: 'El público es {quién} y debe {decidir / entender} {qué}. Propón los titulares de {N} diapositivas con su mensaje en una frase. Sin diseño todavía.', nota: 'Cambiar un titular es gratis; rehacer 12 diapositivas, no.' },
      { idea: 'Pedir el archivo', frase: 'Créalo como archivo {PowerPoint / Word / Excel} para descargar.', nota: 'Si no lo pides, puede salir como artifact.' },
      { idea: 'Con la marca', frase: 'Aplica la skill de marca de la empresa.', nota: 'O trabaja en Claude Design o en PowerPoint con la plantilla.' },
      { idea: 'Excel con fórmulas', frase: 'Crea el Excel con fórmulas reales, no valores escritos, y una hoja que explique cada cálculo.', nota: 'Se puede revisar y reutilizar.' },
      { idea: 'Notas del orador', frase: 'Añade notas del orador con lo que diría en cada diapositiva y los datos que la respaldan.', nota: 'La presentación se queda corta; las notas, no.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const CAMINOS = {
    design: { t: 'Claude Design o Slides', porque: 'Quieres que todo el equipo haga piezas visuales con el sistema de diseño de la empresa, sin depender de una plantilla abierta.', ojo: 'En Enterprise lo activa un administrador, que también aprueba el sistema de diseño.' },
    powerpoint: { t: 'Claude para PowerPoint', porque: 'La presentación final tiene que vivir en la plantilla oficial: el complemento lee su patrón, diseños, fuentes y colores.', ojo: 'Hay que tenerlo desplegado en Office.' },
    skill: { t: 'Una skill de marca', porque: 'Quieres la marca en cualquier documento o presentación que haga Claude en el chat, y compartirla con el equipo.', ojo: 'Pruébala con varios tipos de documento.' },
    excel: { t: 'Archivo Excel (o Claude para Excel)', porque: 'Son datos y cálculos: un archivo con fórmulas reales, o trabajar dentro de Excel.', ojo: 'Pide fórmulas, no valores escritos.' },
    artifact: { t: 'Un artifact', porque: 'Es para ver o compartir rápido, sin plantilla oficial.', ojo: 'Si luego hace falta el archivo, se exporta.' },
  };
  const REGLAS = [
    ['excel', /(excel|tabla de datos|calculos|hoja de calculo|formulas)/],
    ['powerpoint', /(plantilla oficial|plantilla corporativa|en powerpoint|patron de diapositivas)/],
    ['design', /(todo el equipo|sistema de diseno|one-pager|prototipo|folleto)/],
    ['skill', /(marca|colores corporativos|informes con|documentos de la empresa|word)/],
    ['artifact', /(rapido|para ver|compartir un enlace|borrador visual|panel)/],
  ];
  const RESPONDEDOR = {
    id: 'dc-camino',
    titulo: '¿Qué camino para este documento?',
    etiqueta: 'Camino',
    intro: 'Describe lo que necesitas crear y te digo el camino más adecuado. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: una presentación con la plantilla oficial para el comité',
    ejemplos: ['Una presentación en la plantilla oficial para el comité', 'Que todo el equipo haga folletos con el sistema de diseño', 'Informes en Word con los colores corporativos', 'Un Excel con los cálculos de absentismo', 'Un borrador visual rápido para enseñar una idea'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? CAMINOS[r[0]] : null; },
    preguntaClaude: (texto) => `Necesito crear esto: "${texto}". ¿Qué camino me recomiendas: archivo en el chat, artifact, una skill de marca, Claude Design o Claude para PowerPoint/Excel? Ten en cuenta que tiene que respetar la marca de la empresa.`,
  };

  const PETICION_MALA = {
    id: 'dc-mala',
    titulo: 'La petición de presentación que sale genérica',
    intro: 'Pulsa lo que falla en esta forma de pedir una presentación.',
    lineas: [
      { t: '“Hazme una presentación de la encuesta.”', fallo: 'Sin público ni decisión: saldrá un resumen de todo.' },
      { t: '“Con nuestra plantilla.”', fallo: 'Claude no la conoce: hace falta Claude Design con el sistema de diseño, PowerPoint con la plantilla abierta o una skill de marca.' },
      { t: '“Que quede bonita.”', fallo: 'No se puede comprobar. Mejor reglas concretas (una idea por diapositiva, máximo 6 líneas).' },
      { t: '“Pon todos los datos.”', fallo: 'Una presentación no es un informe: los datos de apoyo van en anexos o en las notas.' },
      { t: '“Y el diseño ya lo vemos.”' },
      { t: '“Incluye los comentarios literales con el nombre del departamento y el puesto.”', fallo: 'En equipos pequeños, departamento más puesto identifica a la persona. Comentarios agregados o anonimizados.' },
    ],
  };

  const COMPARATIVA = {
    titulo: 'Cinco formas de crear documentos con Claude',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Archivo en el chat', celdas: ['Word, Excel, PowerPoint o PDF generados con código.', 'Necesitas el archivo para descargar.', 'La ejecución de código está desactivada.'] },
      { nombre: 'Artifact', celdas: ['Pieza que se abre junto al chat y se comparte.', 'Ver o compartir rápido; borradores.', 'El destino es la plantilla oficial.'] },
      { nombre: 'Claude Design / Slides', celdas: ['Piezas visuales con el sistema de diseño de la empresa.', 'Todo el equipo, con la marca, sin plantilla abierta.', 'No está activado en tu organización.'] },
      { nombre: 'Claude para PowerPoint', celdas: ['Complemento que respeta la plantilla abierta.', 'La presentación final vive en la plantilla oficial.', 'No está desplegado en tu Office.'] },
      { nombre: 'Skill de marca', celdas: ['Reglas de marca que Claude aplica al crear.', 'Marca en cualquier documento del chat.', 'Contradice la plantilla oficial: alinéala antes.'] },
    ],
    nota: 'Para la formación: enseña el camino que tu empresa tenga activado, y menciona los otros.',
  };
  const ARBOL = {
    id: 'dc-arbol',
    titulo: '¿Qué camino uso?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Son datos y cálculos?', si: 'excel', no: 'q2' },
      q2: { p: '¿Tiene que vivir en la plantilla oficial de PowerPoint?', si: 'powerpoint', no: 'q3' },
      q3: { p: '¿Lo hará todo el equipo con la marca, de forma recurrente?', si: 'design', no: 'q4' },
      q4: { p: '¿Necesitas la marca en documentos del chat?', si: 'skill', no: 'artifact' },
    },
    resultados: {
      excel: { t: 'Excel con fórmulas (o Claude para Excel)', porque: 'Cálculos exactos y revisables.', ojo: 'Pide una hoja que explique los cálculos.' },
      powerpoint: { t: 'Claude para PowerPoint', porque: 'Respeta la plantilla abierta.', ojo: 'Desplegado por IT en Office.' },
      design: { t: 'Claude Design con el sistema de diseño', porque: 'Marca común para todos.', ojo: 'En Enterprise lo activa un administrador.' },
      skill: { t: 'Skill de marca', porque: 'Flexible y compartible.', ojo: 'Pruébala en varios formatos.' },
      artifact: { t: 'Artifact', porque: 'Rápido para ver y compartir.', ojo: 'Exporta si lo necesitas como archivo.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'La presentación sale con colores genéricos.', causa: 'Claude no tiene la marca delante.', arreglo: 'Design con sistema de diseño, PowerPoint con plantilla o skill de marca.' },
    { sintoma: 'No me deja descargar el archivo.', causa: 'Creación de archivos (ejecución de código) desactivada, o salió como artifact.', arreglo: 'Pide el formato de archivo; si no, IT.' },
    { sintoma: 'Demasiadas diapositivas con demasiado texto.', causa: 'No se definió público ni mensaje.', arreglo: 'Estructura primero: titulares con su mensaje.' },
    { sintoma: 'El Excel tiene números, no fórmulas.', causa: 'No se pidieron fórmulas.', arreglo: '“Con fórmulas reales y una hoja que explique los cálculos.”' },
  ];
  const AMBITOS = {
    intro: 'Los mismos caminos para cualquier documento de RR. HH.',
    casos: [
      { ambito: 'Acogida', caso: 'Manual de bienvenida.', cambia: 'Word con la skill de marca, o Claude Design para una versión visual.', riesgo: 'Información desactualizada de políticas: que cite el documento de origen.' },
      { ambito: 'People Analytics', caso: 'Panel mensual.', cambia: 'Excel con fórmulas o un artifact de panel para compartir.', riesgo: 'Grupos de menos de 5 personas visibles en un panel.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Una presentación para el comité, en dos pasos',
    encargo: 'El comité quiere los resultados de la encuesta de clima el jueves.',
    planteamiento: ['¿Qué debe decidir el público? En qué dos temas actuar.', '¿Qué no sabe Claude? Nuestra marca y cuánto tiempo hay.', '¿Cómo se verifica? Cada dato sale del resumen.', '¿Riesgos? Comentarios que identifiquen a alguien.'],
    partes: [
      { etiqueta: 'Paso 1: mensaje', texto: 'El comité de dirección tiene 10 minutos y debe decidir en qué dos temas actuar este año. Con el resumen adjunto, propón los titulares de 8 diapositivas, cada uno con su mensaje en una frase y el dato que lo respalda. Sin diseño todavía.', por: 'Revisas la historia antes de que exista una diapositiva.' },
      { etiqueta: 'Paso 2: forma', texto: 'Con los titulares aprobados, crea la presentación en PowerPoint aplicando la skill de marca de la empresa: una idea por diapositiva, máximo 6 líneas, y notas del orador con lo que diría y el dato de origen.', por: 'La marca la pone la skill; las notas sostienen el discurso.' },
      { etiqueta: 'Criterio', texto: 'Solo datos del resumen. Ningún comentario literal que permita identificar a una persona.', por: 'Exactitud y protección.' },
    ],
    descartado: 'Pedirlo todo en un mensaje: si el enfoque está mal, hay que rehacer las ocho diapositivas.',
    cierre: 'Mensaje primero, forma después: sirve para cualquier documento.',
  };
  const SKILL_MARCA = `---
name: marca-empresa
description: Aplica la identidad visual de la empresa a
  presentaciones, documentos e informes. Úsala siempre que crees
  una presentación, un documento de Word o un informe para
  compartir dentro o fuera de la empresa.
---

# Marca de la empresa

## Colores
- Principal: [código]  · Secundario: [código]  · Acento: [código]
- Fondo blanco; texto en gris oscuro, no negro puro.

## Tipografía
- Títulos: [fuente] · Texto: [fuente]

## Presentaciones
- Una idea por diapositiva; máximo 6 líneas.
- Titular con el mensaje, no con el tema
  ("La rotación baja dos puntos", no "Rotación").
- Logotipo abajo a la derecha; portada y cierre según plantilla.

## Nunca
- Colores fuera de la paleta.
- Datos de personas identificables.`;

  const RECAMARA = [
    {
      id: 'dc-estructura',
      titulo: 'Estructura de una presentación antes del diseño',
      cuando: 'Cualquier presentación que importe.',
      texto: `El público es {{QUIÉN}}, tiene {{TIEMPO}} y debe {{DECIDIR / ENTENDER}}. Con el material adjunto, propón los titulares de {{N}} diapositivas: cada uno con su mensaje en una frase y el dato que lo respalda. Sin diseño todavía. [[Criterio de aceptación|aceptacion]]: leyendo solo los titulares se entiende la historia.`,
    },
    {
      id: 'dc-marca',
      titulo: 'Crear la skill de marca',
      cuando: 'Quieres que todo lo que haga Claude salga con la marca.',
      texto: `Quiero crear una skill de marca de la empresa. Te adjunto una presentación oficial y el manual de marca. Extrae colores, tipografías y reglas de maquetación, y redacta la skill: descripción con qué hace y cuándo usarla, reglas [[comprobables|comprobable]] y una sección de lo que no se hace nunca.`,
    },
  ];

  window.LECCIONES['claude/documentos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },
    html: () => `
      ${encargo({
        cita: '¿Cómo hago para que las presentaciones salgan siempre con la plantilla de la empresa?',
        quien: 'La pregunta que más se repite cuando alguien descubre que Claude hace presentaciones.',
        texto: 'Claude puede crear Word, Excel, PowerPoint y PDF, y también artifacts. Pero no conoce la marca de tu empresa: hay que dársela. Hay tres caminos (Claude Design, Claude para PowerPoint y una skill de marca), cada uno con su nivel de control y sus requisitos en Enterprise. Y, antes de la forma, el mensaje.',
      })}

      ${enUnMinuto([
        { t: 'Crea archivos con código', d: 'Por eso hace falta la ejecución de código, y por eso un Excel puede llevar fórmulas reales.' },
        { t: 'Tres caminos para la marca', d: 'Claude Design (sistema de diseño), PowerPoint (plantilla abierta) o una skill de marca.' },
        { t: 'Mensaje antes que diseño', d: 'Primero los titulares con su mensaje; después la forma.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/documentos',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Archivos, artifacts y marca', html: `
            ${esquema({
              titulo: 'de la idea a la presentación con marca',
              nodos: [
                { quien: 'Tú', t: 'Público y decisión', d: 'Qué debe pasar después.' },
                { quien: 'Claude', t: 'Titulares', d: 'La historia en 8 frases.' },
                { quien: 'Tú', t: 'Apruebas', d: 'Cuando cambiar es gratis.' },
                { quien: 'Código', t: 'Archivo con marca', d: 'Design, PowerPoint o skill.' },
                { quien: 'Tú', t: 'Revisas', d: 'Datos y mensaje.' },
              ],
              nota: 'La marca se automatiza; el mensaje lo decides tú.',
            })}
            ${aFondo('Ocho ideas para crear documentos con Claude', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `<p><span class="text-white">“Claude no ha visto nunca nuestra plantilla. O se la enseñamos una vez (sistema de diseño o skill), o trabaja dentro de ella (PowerPoint).”</span></p><p><span class="text-white">“Primero qué queremos que decida el comité; después, los colores.”</span></p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'La presentación del comité', html: sesionReal(SESION) },
          { id: 'dice', t: 'Cómo se dice', sub: 'Frases para documentos', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Qué camino?', html: `${respondedor(RESPONDEDOR)}${arbolDecision(ARBOL)}` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Una petición genérica', html: `${encuentraFallos(PETICION_MALA)}${sintomas('Síntomas y su causa', SINTOMAS)}${otrosAmbitos(AMBITOS)}` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu presentación con marca', html: `
            <section class="space-y-4">${apartado('Así lo haría yo: en dos pasos')}${promptComentado(COMENTADO)}</section>
            ${construimos({
              titulo: 'Preparamos el camino de marca de tu empresa',
              tiempo: '30 min',
              donde: 'En Claude, con una presentación oficial de la empresa (sin datos de personas).',
              pasos: [
                { t: 'Comprueba qué tienes', detalle: '¿Ves Claude Design? ¿Tienes Claude para PowerPoint en Office? ¿Puedes crear archivos?', espera: 'Sabes qué camino puede usar tu equipo.' },
                { t: 'Crea la skill de marca', detalle: 'Con el prompt de la recámara y una presentación oficial.', espera: 'Una skill con colores, tipografías y reglas.' },
                { t: 'Prueba en dos pasos', detalle: 'Con el prompt comentado, sobre un tema ficticio.', espera: 'Titulares primero; después, el archivo con marca.' },
                { t: 'Compara', detalle: 'Si tienes Design o PowerPoint, haz la misma presentación por esa vía.', espera: 'Sabes qué enseñar en la formación.' },
              ],
            })}
            ${plantilla('Ejemplo: skill de marca (SKILL.md)', SKILL_MARCA, 'Rellena los corchetes con el manual de marca de tu empresa.')}
            ${hazloAhora({ minutos: 10, texto: 'Pregunta a IT qué hay activado: Claude Design, Claude para PowerPoint y Excel, y la creación de archivos.', entregable: 'el camino de marca que enseñarás.' })}
            ${retoConSolucion({
              titulo: 'Elige el camino para tres encargos',
              nivel: 'sin ayuda',
              enunciado: '(1) El informe trimestral de plantilla en Word, siempre con la marca. (2) La presentación anual al comité de dirección, en la plantilla oficial. (3) Un panel rápido para enseñar una idea al equipo.',
              pistas: ['¿Dónde tiene que vivir el resultado?', '¿Se repite?', '¿Importa la plantilla oficial?'],
              solucion: `1 → skill de marca + archivo Word (se repite, en cualquier tema)
2 → Claude para PowerPoint con la plantilla oficial abierta
    (o Claude Design con el sistema de diseño aprobado)
3 → artifact (rápido, para ver y compartir)`,
              comentarios: ['El destino decide el camino.'],
            })}
            ${fichaEnlace('documentos-claude', 'Documentos y presentaciones', 'Cinco formas de crear documentos, las preguntas para elegir camino y los síntomas de un documento genérico.')}
            ${repaso([
              { p: '¿Por qué Claude necesita la ejecución de código para crear un Excel?', r: 'Porque genera el archivo ejecutando código con skills integradas de cada formato.' },
              { p: '¿Cuáles son los tres caminos para la marca?', r: 'Claude Design con sistema de diseño, Claude para PowerPoint con la plantilla abierta, o una skill de marca.' },
              { p: '¿Qué pasa con Claude Design en Enterprise?', r: 'Viene desactivado: lo activa un administrador.' },
              { p: '¿Qué pides antes del diseño?', r: 'Los titulares con su mensaje y el dato que los respalda.' },
            ])}
          ` },
        ],
      })}

      ${fuente('centro de ayuda de Claude: crear archivos (support.claude.com/en/articles/12111783), artifacts (/17153992) y Claude Design (/14604397 y /14604406); Claude para PowerPoint, Excel y Outlook (claude.com/docs/office-agents); consultados en noviembre de 2026. Las respuestas de la sesión son ilustrativas.')}
    `,
  };
})();
