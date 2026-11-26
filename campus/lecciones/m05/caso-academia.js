// Lección 05.A1 · Caso completo: esta academia (formato v5: solo datos)
// Caso real: los datos salen del historial de git y de la bitácora del proyecto.
window.LECCIONES_V5['05-07'] = {
  id: '05-07', modulo: '05', orden: 'A1',
  titulo: 'Caso completo: esta academia',
  subtitulo: 'Cómo se construyó, con Claude, el campus que estás usando: fases, reglas, candados, errores y decisiones',
  minutos: 25, minPractica: 30, dominios: ['D1', 'D2', 'D5'],
  aprender: [
    ['Ver el método aplicado', 'Especificación, fases, reglas y estado en archivos en un proyecto real, no en un ejemplo.'],
    ['Reconocer las decisiones de arquitecto', 'Cuándo prototipar, cuándo migrar por partes y dónde poner la seguridad.'],
    ['Aprender de los errores', 'Qué falló, cómo se detectó y qué regla quedó escrita para que no se repita.'],
  ],
  idea: {
    texto: [
      'Esta academia se construyó con Claude Code en sesiones cortas, en unos pocos días y con decenas de commits. Empezó como una web local y es hoy un campus con cuentas, progreso en la nube, contenido protegido y publicación automática. Todo lo que has visto en este módulo se aplicó en ella.',
      'Lo interesante no es la tecnología, sino <strong>las decisiones</strong>: qué se dejó por escrito, qué se convirtió en candado, cuándo se paró a prototipar y cómo se comprobó cada paso. Cada una aparece en la tabla con la lección donde se explica.',
    ],
    visual: { tipo: 'tabla', titulo: 'Las decisiones del proyecto', ancho: 640, cab: ['Decisión', 'Qué se hizo', 'Lección'], filas: [
      ['Reglas permanentes', 'CLAUDE.md con el objetivo, la forma de trabajar y la regla «explica el porqué antes de actuar»', '05.3'],
      ['Especificación', 'Un temario escrito (docs/temario-v5.md) antes de rehacer las lecciones', '05.2'],
      ['Candados', 'Permisos que prohíben borrar en masa, forzar pushes y leer .env; un hook que comprueba cada archivo JavaScript', '05.4'],
      ['Estado fuera de la conversación', 'Una bitácora por paso y git como punto de vuelta', '10.4'],
      ['Fases', 'Un paso cada vez, comprobado en el navegador y con commit al cerrarlo', '05.5'],
      ['Prototipar antes de migrar', 'Una lección piloto en un archivo aparte antes de rehacer decenas', '05.5'],
      ['Seguridad en el servidor', 'Reglas por fila y almacén privado, probados con un segundo usuario simulado', 'Módulo 07'],
    ] },
  },
  pasos: [
    ['Fase 1 · Web local', 'HTML y JavaScript sin compilación, con lecciones como datos. Objetivo: aprender construyendo, sin infraestructura.'],
    ['Fase 2 · Formato y método', 'Varias versiones del formato de lección. Cada cambio de formato se probó primero en una lección piloto.'],
    ['Fase 3 · Progreso entre dispositivos', 'Primero un archivo sincronizado con git; después la nube, con una regla de fusión explícita para no perder progreso.'],
    ['Fase 4 · Campus nuevo junto al antiguo', 'El campus se construyó al lado de la web antigua y la sustituye módulo a módulo, sin semanas de web a medio migrar.'],
    ['Fase 5 · Cuentas y protección', 'Acceso por invitación, progreso por usuario con reglas por fila y lecciones en un almacén privado.'],
    ['Fase 6 · Publicación', 'Un script construye solo lo publicable (sin lecciones ni secretos) y la plataforma lo despliega en cada push.'],
  ],
  regla: 'en un proyecto real, el método importa más que la herramienta: <strong>escrito, por fases, comprobado y con la seguridad en el servidor</strong>.',
  antesDespues: [
    ['El primer manual en PDF salía con 62 páginas.',
     'Se generó el PDF real, se revisó y se compactó la versión impresa: 47 páginas con el mismo contenido.',
     'Comprobar el resultado real, no suponerlo'],
    ['Una lección mostraba el texto de los ejercicios donde debía ir «20 minutos».',
     'Dos campos con el mismo nombre: uno pisaba al otro. Se detectó en la captura de pantalla y se renombró.',
     'Las capturas encuentran lo que el código no avisa'],
    ['El control de secretos del script de publicación bloqueaba la publicación.',
     'Buscaba la palabra «sb_secret», que aparece en un comentario de aviso. Se cambió para buscar claves reales.',
     'Un control demasiado amplio también es un error'],
  ],
  decision: { cab: ['Si en tu proyecto…', 'Lo que se hizo aquí'], filas: [
    ['Vas a cambiar el formato de muchas piezas', 'Prototipo de una sola pieza, revisión y después migración.'],
    ['Tienes que sustituir un sistema que funciona', 'El nuevo crece al lado del viejo y lo reemplaza por partes.'],
    ['Necesitas que algo no ocurra nunca', 'Candado: permiso o hook, no una línea más en CLAUDE.md.'],
    ['Hay datos de varias personas', 'Reglas por fila en la base de datos y una prueba con un segundo usuario.'],
    ['Quieres proteger contenido', 'Que lo entregue el servidor solo con sesión; una pantalla de acceso sola no protege.'],
    ['Citas un dato técnico', 'Se lee la fuente oficial; lo que ya no aparece en ella, no se cita.'],
  ] },
  alarma: 'casi todos los errores de este proyecto se encontraron porque cada paso se comprobó de verdad: en el navegador, a varios anchos de pantalla, generando el PDF real o intentando acceder sin permiso. Sin esas comprobaciones habrían llegado a ti.',
  errores: [
    ['Suponer que el PDF «saldrá bien».', 'Generarlo y revisarlo; ajustar la versión impresa.'],
    ['Probar la seguridad solo con tu usuario.', 'Probar con un segundo usuario y sin sesión.'],
    ['Probar el acceso con credenciales reales.', 'Un simulador del servicio en el navegador de pruebas.'],
    ['Citar de memoria cómo funciona una herramienta.', 'Leer la documentación actual; las páginas cambian y se mueven.'],
    ['Dejar decisiones solo en la conversación.', 'Bitácora, CLAUDE.md y especificación en el repositorio.'],
  ],
  practica: [
    ['Escribe la bitácora de tu proyecto', 'Para tu proyecto actual, tres entradas: qué hiciste, por qué y qué concepto practicaste. Es el embrión de tu portafolio.', 10],
    ['Tu tabla de decisiones', 'Rellena la plantilla de decisiones con tres decisiones reales de tu proyecto y la alternativa que descartaste.', 10],
    ['Busca tus candados', '¿Qué no debe pasar nunca en tu proyecto? Escribe qué candado lo impediría.', 10],
  ],
  esencial: {
    resumen: [
      'Este campus se construyó con el método del módulo: escrito, por fases, comprobado y con candados.',
      'Prototipo antes de migrar; lo nuevo crece al lado de lo viejo.',
      'La seguridad la pone el servidor y se prueba con otro usuario y sin sesión.',
      'Bitácora y decisiones por escrito: son tu memoria y tu portafolio.',
    ],
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Entrada de bitácora', uso: 'Al cerrar cada paso importante de un proyecto.',
        texto: 'Fecha: [fecha]\nTítulo: [qué se consiguió]\nQué hicimos:\n- [hecho 1]\n- [hecho 2]\nPor qué: [la razón de fondo, lo que haría un equipo profesional]\nConcepto practicado: [en pocas palabras]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Registro de decisiones (decisiones.md)', uso: 'Para no olvidar por qué se eligió cada cosa.',
        texto: '## [Decisión]\nFecha: [fecha]\nContexto: [qué problema había]\nOpciones: [A] · [B] · [C]\nElegida: [opción], porque [motivo]\nDescartada: [opción], porque [motivo]\nRevisar si: [qué haría cambiar la decisión]' },
    ],
  },
  repaso: [
    ['¿Por qué se construyó el campus al lado de la web antigua y no encima?', 'Para sustituirla por partes sin tener semanas una web a medio migrar con dos estilos mezclados.'],
    ['¿Cómo se comprobó que un alumno no ve el progreso de otro?', 'Con una prueba que simula a un segundo usuario intentando leer, cambiar y crear datos ajenos, y que se deshace sola.'],
    ['¿Qué tienen en común los errores de este proyecto?', 'Se encontraron comprobando el resultado real (capturas, PDF, accesos sin permiso), no suponiéndolo.'],
  ],
  masAlla: [
    ['Tu bitácora es tu portafolio', 'Un arquitecto se contrata por lo que puede demostrar. Una bitácora con decisiones, alternativas descartadas y errores corregidos demuestra criterio mejor que un certificado. En el módulo 08 la convertirás en tu caso de estudio.'],
    ['El patrón «estrangulador»', 'Construir lo nuevo alrededor de lo viejo e ir retirando lo viejo por partes es un patrón clásico de modernización de sistemas. Es el que se usó para pasar de la academia anterior al campus.'],
  ],
  glosario: [
    ['Bitácora', 'Registro de cada paso del proyecto: qué se hizo, por qué y qué se aprendió.'],
    ['Patrón estrangulador', 'Sustituir un sistema por partes, construyendo el nuevo a su alrededor.'],
    ['Prototipo', 'Versión mínima de una pieza para validar una idea antes de aplicarla a todo.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
