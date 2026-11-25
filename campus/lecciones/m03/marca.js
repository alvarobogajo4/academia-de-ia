// Lección 03.5 · La marca en un solo sitio (formato v5: solo datos)
// Fuentes: Claude Help Center · skills y proyectos (verificadas el 2026-11-25). Caso de método: no hay una función oficial «marca».
window.LECCIONES_V5['03-05'] = {
  id: '03-05', modulo: '03', orden: 5,
  titulo: 'La marca en un solo sitio',
  subtitulo: 'Colores, tipografías, tono y plantillas escritos una vez y aplicados en todo lo que genera Claude',
  minutos: 15, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Reunir la marca', 'Colores, tipografías, logotipo, tono y plantillas en un único lugar.'],
    ['Convertirla en una skill', 'Para que se aplique al crear documentos, presentaciones y hojas de cálculo.'],
    ['Mantenerla', 'Un dueño, una versión y cambios en un solo sitio.'],
  ],
  idea: {
    texto: [
      'Cuando cada persona describe la marca a su manera en cada conversación, cada documento sale distinto. La solución es la misma que con cualquier regla: <strong>escribirla una vez, en un solo sitio</strong>. En Claude, ese sitio es una <strong>skill de marca</strong>: una carpeta con la guía de estilo (colores en código, tipografías, tono, usos del logotipo) y, si hace falta, plantillas y recursos.',
      'Así, cuando pidas una presentación o un informe, Claude cargará la skill de marca junto a la de PowerPoint o Word. Y si la marca cambia, se cambia en un archivo, no en veinte conversaciones. En una empresa, la reparten los propietarios a toda la organización.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué contiene una skill de marca', ancho: 600, cab: ['Pieza', 'Ejemplo'], filas: [
      ['Colores con su código', 'Principal #0B2545; acento #13A89E; texto #1F2937'],
      ['Tipografías', 'Títulos: Source Serif; texto: Inter'],
      ['Tono', 'Directo, cercano, sin tecnicismos; tú en interno'],
      ['Reglas de uso', 'Logotipo arriba a la izquierda; nunca sobre fotos'],
      ['Plantillas', 'Portada de informe, diapositiva de cifras'],
    ] },
  },
  pasos: [
    ['Reúne la guía', 'Del manual de marca oficial de tu empresa: colores, tipografías, tono y reglas. Solo lo que sea interno o público, según su política.'],
    ['Escríbela como instrucciones', 'Reglas concretas y comprobables: códigos de color, tamaños, qué no hacer.'],
    ['Añade plantillas', 'Una plantilla de Word o PowerPoint oficial como recurso de la skill.'],
    ['Pruébala con tres piezas', 'Un informe, una presentación y un correo. Corrige lo que no encaje.'],
    ['Nombra un dueño', 'Una persona decide los cambios; versión y fecha en el propio archivo.'],
  ],
  regla: 'la marca es una regla más: <strong>escrita una vez, en una skill, con un dueño</strong>.',
  antesDespues: [
    ['«Hazlo con los colores de la empresa» y cada presentación sale con un azul distinto.',
     'Skill «marca-rrhh» con los códigos exactos y la plantilla oficial. Todas las presentaciones salen con los mismos colores y la misma tipografía.',
     'Códigos, no descripciones'],
    ['La guía de marca cambia y quedan 15 conversaciones con la versión antigua.',
     'Se actualiza la skill (versión 2.1, fecha) y todo lo nuevo sale con la versión actual.',
     'Un cambio, un sitio'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Generas documentos con la marca a menudo', 'Skill de marca.'],
    ['Lo usa todo el equipo', 'Skill de organización.'],
    ['Solo cambia el tono para un tema', 'Instrucciones del proyecto.'],
    ['Hay una plantilla oficial', 'Inclúyela como recurso de la skill.'],
    ['La marca es confidencial', 'Respeta la política de tu empresa sobre dónde puede estar.'],
  ] },
  alarma: 'usa solo material de marca que tu empresa permita usar con Claude, y nunca copies la marca de otra organización en tus proyectos personales o en algo que vayas a vender.',
  errores: [
    ['Describir la marca con palabras («azul corporativo»).', 'Códigos exactos.'],
    ['La marca en las instrucciones de cada proyecto.', 'Una skill compartida.'],
    ['Sin dueño ni versión.', 'Dueño, versión y fecha.'],
    ['Usar marca ajena en proyectos propios.', 'Solo tu marca o una neutra.'],
  ],
  practica: [
    ['Escribe tu guía mínima', 'Con la plantilla, define una marca ficticia para tu portafolio: colores, tipografías, tono y tres reglas.', 15],
    ['Conviértela en skill', 'Súbela como skill y pide una presentación de tres diapositivas con cifras ficticias.', 15],
  ],
  esencial: {
    resumen: [
      'La marca, escrita una vez en una skill: colores con código, tipografías, tono, reglas y plantillas.',
      'Claude la combina con las skills de Word, PowerPoint o Excel.',
      'En equipo, como skill de organización.',
      'Un dueño, una versión y una fecha.',
    ],
    tabla: { titulo: 'Lista de la skill de marca', cab: ['Elemento', '¿Incluido?'], filas: [
      ['Colores con código', '[ ]'], ['Tipografías', '[ ]'], ['Tono', '[ ]'], ['Reglas de uso', '[ ]'], ['Plantillas', '[ ]'], ['Dueño y versión', '[ ]'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Skill de marca (SKILL.md)', uso: 'Guía de estilo aplicable a todo lo que genera Claude.',
        texto: '---\nname: marca-[nombre]\ndescription: Guía de marca de [organización]. Úsala al crear presentaciones, documentos, hojas de cálculo o gráficos.\n---\n# Marca [nombre] · versión [x.y] · [fecha] · dueño: [persona]\n## Colores\n- Principal: #[código] · Acento: #[código] · Texto: #[código] · Fondo: #[código]\n## Tipografías\n- Títulos: [fuente] · Texto: [fuente]\n## Tono\n- [cómo escribimos] · [qué evitamos]\n## Reglas\n- [logotipo, márgenes, gráficos]\n## Plantillas\n- plantilla-presentacion.pptx · plantilla-informe.docx' },
    ],
  },
  repaso: [
    ['¿Por qué una skill y no las instrucciones de cada proyecto?', 'Porque está en un solo sitio, se carga cuando hace falta y se actualiza una vez para todos.'],
    ['¿Cómo describes los colores?', 'Con su código exacto, no con palabras.'],
    ['¿Qué tres datos evitan el desorden de versiones?', 'Dueño, número de versión y fecha.'],
  ],
  masAlla: [
    ['Marca y gráficos', 'Incluye reglas para gráficos (paleta por orden, qué color para «bien» y «mal») y Claude las aplicará también a los gráficos que genere en Excel o en las presentaciones.'],
    ['Combinar skills', 'Claude puede usar varias skills en la misma tarea: la de PowerPoint para crear el archivo y la de marca para el estilo.'],
  ],
  glosario: [
    ['Guía de marca', 'Reglas de identidad visual y de tono de una organización.'],
    ['Skill de marca', 'Skill que contiene la guía de marca y sus plantillas.'],
  ],
  fuentes: [
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['Claude Help Center · Provision and manage skills for your organization', 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization'],
  ],
};
