// Lección 03.4 · Skills (formato v5: solo datos)
// Fuentes: Claude Help Center · What are skills?, Use skills, Create custom skills y Provision skills (verificadas el 2026-11-25).
window.LECCIONES_V5['03-04'] = {
  id: '03-04', modulo: '03', orden: 4,
  titulo: 'Skills',
  subtitulo: 'Procedimientos que Claude carga cuando los necesita, en el chat, en Cowork y en Claude Code',
  minutos: 20, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Saber qué es una skill', 'Una carpeta con instrucciones, scripts y recursos que Claude carga cuando son relevantes.'],
    ['Usar las de Anthropic', 'Excel, Word, PowerPoint y PDF, que se usan solas cuando hacen falta.'],
    ['Crear y compartir las tuyas', 'Una carpeta con su archivo de instrucciones, comprimida y subida.'],
  ],
  idea: {
    texto: [
      'Una <strong>skill</strong> es una carpeta con instrucciones, scripts y recursos que Claude carga <strong>cuando son relevantes</strong> para la tarea. Anthropic trae algunas integradas, como las de Excel, Word, PowerPoint y PDF, que Claude usa solo cuando le pides crear esos archivos. Y puedes crear las tuyas: el procedimiento de tu informe mensual, el formato de tus presentaciones, tu checklist de verificación de cifras.',
      'Para usarlas hay que tener activada la ejecución de código y creación de archivos. En planes de equipo y empresa, los propietarios pueden repartir skills a toda la organización, que llegan activadas a todo el mundo. Es la forma más directa de que un equipo trabaje igual: el procedimiento está escrito una vez y lo aplica Claude.',
    ],
    visual: { tipo: 'tabla', titulo: 'Tipos de skills', ancho: 620, cab: ['Tipo', 'Quién la crea', 'Ejemplo'], filas: [
      ['De Anthropic', 'Anthropic', 'Crear un Excel con fórmulas o un Word con formato'],
      ['Personal', 'Tú', 'Tu procedimiento de limpieza de exportaciones'],
      ['De la organización', 'Propietarios de la cuenta de empresa', 'Plantilla corporativa de informes'],
    ] },
  },
  pasos: [
    ['Activa la capacidad', 'Ajustes › Capacidades: ejecución de código y creación de archivos.'],
    ['Elige un procedimiento repetido', 'Uno que expliques igual cada vez.'],
    ['Escribe la carpeta', 'Un archivo de instrucciones con nombre y descripción (máximo 200 caracteres) al principio, y recursos si hacen falta.'],
    ['Comprímela y súbela', 'La carpeta como raíz del zip; Personalizar › Skills › Crear skill.'],
    ['Pruébala sin nombrarla', 'Pide la tarea normalmente y comprueba que Claude la usa. Si no, mejora la descripción.'],
  ],
  regla: 'si explicas un procedimiento <strong>más de dos veces</strong>, conviértelo en una skill.',
  antesDespues: [
    ['Cada persona del equipo pide el informe trimestral a su manera y salen cinco formatos distintos.',
     'Una skill de organización «informe-trimestral-rrhh» con el procedimiento, la plantilla y las comprobaciones. Todos obtienen el mismo formato.',
     'El procedimiento escrito una vez'],
    ['Explicar en cada conversación cómo limpiar las fechas de la exportación.',
     'Skill personal «limpieza-peopleconnect» con las reglas y un script que normaliza las fechas.',
     'Lo repetido, en una skill'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Quieres crear un Excel, Word, PowerPoint o PDF', 'Pídelo: Claude usa sola la skill de Anthropic.'],
    ['Repites un procedimiento tuyo', 'Skill personal.'],
    ['Todo el equipo debe hacerlo igual', 'Skill de organización (la reparten los propietarios).'],
    ['Es una regla general, no un procedimiento', 'Instrucciones del perfil o del proyecto.'],
    ['Te pasan una skill de fuera', 'Léela entera antes de instalarla.'],
  ] },
  alarma: 'una skill puede incluir scripts que se ejecutan. Antes de instalar una que no has escrito, revisa qué hace cada script y a qué sitios se conecta, igual que harías con un programa.',
  errores: [
    ['Descripción vaga.', 'Qué hace y cuándo usarla, en menos de 200 caracteres.'],
    ['Zip mal formado.', 'La carpeta como raíz del archivo comprimido.'],
    ['Skills sin probar.', 'Probar pidiendo la tarea sin nombrarla.'],
    ['Instalar skills ajenas sin leerlas.', 'Revisar instrucciones y scripts.'],
  ],
  practica: [
    ['Usa una skill de Anthropic', 'Pide un Excel con una tabla dinámica de bajas por área a partir de datos ficticios.', 5],
    ['Crea tu primera skill', 'Con la plantilla, crea «formato-informe-rrhh» con tus reglas de formato y súbela.', 20],
    ['Pruébala', 'Pide un informe sin nombrarla. ¿La usa? Ajusta la descripción si no.', 5],
  ],
  esencial: {
    resumen: [
      'Skill = carpeta con instrucciones, scripts y recursos que se cargan cuando son relevantes.',
      'De Anthropic (Excel, Word, PowerPoint, PDF), personales o de la organización.',
      'Requiere ejecución de código y creación de archivos activada.',
      'Funcionan en el chat, en Cowork y en Claude Code.',
    ],
    tabla: { titulo: 'Crear una skill', cab: ['Paso', 'Detalle'], filas: [
      ['Carpeta', 'Archivo de instrucciones con nombre y descripción'], ['Zip', 'La carpeta como raíz'], ['Subir', 'Personalizar › Skills › Crear skill'], ['Probar', 'Pedir la tarea sin nombrarla'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Skill de formato de informes (SKILL.md)', uso: 'Para que todos los informes salgan con el mismo formato.',
        texto: '---\nname: formato-informe-rrhh\ndescription: Aplica el formato estándar de informes de RR. HH. Úsala al redactar cualquier informe o resumen de indicadores.\n---\n# Formato de informe de RR. HH.\n1. Empieza por 3 conclusiones de una frase, con su cifra.\n2. Tabla: indicador, valor, periodo, perímetro y fuente.\n3. Cada cifra con su definición (ver definiciones.md).\n4. Sin nombres ni IDs de empleados.\n5. Cierra con «Limitaciones de los datos».' },
    ],
  },
  repaso: [
    ['¿Qué necesita estar activado para usar skills?', 'La ejecución de código y creación de archivos.'],
    ['¿Cuándo usa Claude una skill?', 'Cuando la tarea encaja con su descripción, o cuando se la pides.'],
    ['¿Cómo consigue un equipo que todos usen el mismo procedimiento?', 'Con una skill repartida por los propietarios a toda la organización.'],
  ],
  masAlla: [
    ['Las mismas skills en Claude Code', 'Las skills siguen el mismo formato en Claude Code, donde además se pueden lanzar con /nombre y equipar a subagentes (lección 06.5).'],
    ['Skills en los complementos de Office', 'Según el centro de ayuda, las skills también se aplican en los complementos de Claude para Excel, PowerPoint, Word y Outlook.'],
    ['Control de la organización', 'Los propietarios pueden desactivar las skills creadas por usuarios y, en empresa, asignar skills a grupos mediante plugins.'],
  ],
  glosario: [
    ['Skill', 'Carpeta con instrucciones, scripts y recursos que Claude carga cuando son relevantes.'],
    ['Skill de organización', 'Skill que los propietarios reparten a todos los miembros.'],
  ],
  fuentes: [
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['Claude Help Center · Use skills in Claude', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
    ['Claude Help Center · How to create custom skills', 'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills'],
    ['Claude Help Center · Provision and manage skills for your organization', 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization'],
  ],
};
