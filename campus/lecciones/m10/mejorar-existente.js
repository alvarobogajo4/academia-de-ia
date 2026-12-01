// Lección 10.2 · Mejorar algo que ya existe — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: el panel interno de onboarding funciona, pero el equipo dice que «no se entiende» (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Code · Best practices (dar a Claude lo que no puede ver; comprobación que pueda
// ejecutar) y Common workflows / Interactive mode (pegar una imagen con Ctrl+V, o Alt+V en Windows y WSL; arrastrar o dar la
// ruta; @ para incluir archivos o carpetas). Caso real de esta academia en «Para ir más allá».
window.LECCIONES_V5['10-02'] = {
  id: '10-02', modulo: '10', orden: 2, formato: 7,
  titulo: 'Mejorar algo que ya existe',
  subtitulo: 'Tu web, tu informe o tu flujo ya funcionan: cómo pedir mejoras sin romper lo que está bien',
  minutos: 26, minPractica: 35, dominios: ['D2', 'D3'],
  aprender: [
    ['Describir lo que ves', 'Con capturas, ejemplos y el nombre de la parte, no con adjetivos.'],
    ['Pedir un cambio, no un rediseño', 'Una mejora por vez, con lo que no debe cambiar.'],
    ['Comparar antes y después', 'Capturas a los mismos anchos y las mismas comprobaciones.'],
  ],

  apertura: {
    encargo: [
      'El <strong>panel de onboarding</strong> funciona: las altas se ven, los checklists se marcan y el aviso de tareas atrasadas llega. Pero en la reunión de equipo los responsables dicen que «no se entiende», que «en el móvil es un lío» y que «debería ser más profesional».',
      'Abres Claude Code y estás a punto de escribir: «Mejora el diseño del panel y hazlo más profesional».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué es lo más probable si lo pides así?',
        o: [
          ['Que lo mejore justo donde molestaba al equipo', false, 'No sabe qué molestaba: «profesional» significa algo distinto para cada persona.'],
          ['Que cambie de más: colores, menús y partes que estaban bien, sin resolver lo que molestaba', true, 'Con una petición vaga, el agente decide qué es «mejor». El riesgo al mejorar es cambiar de más. Sesión 1.'],
          ['Que pida aclaraciones antes de empezar', false, 'Puede pasar, pero no es lo habitual; los modelos recientes hacen lo que se les pide.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Lo que ves', minutos: 9,
      recuerda: { h: 'fuente',
        p: "«No se entiende» es una impresión de una reunión en la que Claude no estuvo. Según 01.1, ¿qué necesita?",
        r: "Lo que no le das, lo supone. Dale lo que tú ves (la parte concreta, una captura, lo que pasa), no la impresión." },
      titulo: 'Dile lo que no puede ver',
      pregunta: '¿Cómo describo lo que no me gusta sin saber de diseño ni de código?',
      problema: '«No se entiende» y «es un lío en el móvil» son impresiones del equipo. Claude no estuvo en la reunión ni ve la pantalla de nadie.',
      idea: [
        'Cuando algo ya funciona, el riesgo no es que el agente no sepa hacer la mejora: es que <strong>cambie de más</strong>. La guía de Claude Code lo resume en un consejo: <strong>dale lo que no puede ver</strong>. Nombra la parte, describe el síntoma y di cómo será «arreglado».',
        'Tres herramientas lo hacen fácil sin programar. <strong>Capturas</strong>: pegas una imagen en Claude Code (Alt+V en Windows; también puedes arrastrarla o dar su ruta) y dices «esto es lo que veo». <strong>Referencias</strong>: con @ señalas un archivo o carpeta concretos. Y <strong>ejemplos</strong>: «que se parezca a la tarjeta de altas de la portada».',
      ],
      visual: { tipo: 'tabla', titulo: 'De impresión a petición', ancho: 680, cab: ['Lo que dice el equipo', 'Lo que pides'], filas: [
        ['«No se entiende»', '«En la tabla de altas, la columna Estado usa tres colores sin leyenda. [captura] Que diga Pendiente, En curso o Hecho con texto.»'],
        ['«En el móvil es un lío»', '«A 390 px, la tabla se sale por la derecha. [captura] Que se desplace dentro de su caja.»'],
        ['«Más profesional»', '«Los títulos usan tres tamaños distintos. Iguálalos al de “Altas del trimestre”.»'],
        ['«Faltan cosas»', '«Los responsables no ven qué altas son suyas. Añade un filtro “Mis altas”.»'],
      ] },
      porDentro: [
        'Un modelo no tiene tu pantalla ni tu reunión: trabaja con lo que le das. Una captura le da el síntoma exacto; @archivo le ahorra buscar; un ejemplo existente le da el estilo sin que tengas que describirlo. Cada pieza elimina una suposición que, si no, haría él.',
        'Antes de pedir, conviene traducir la queja a algo observable. Si no sabes qué quieres exactamente, pide primero dos o tres propuestas en modo plan y elige; construir sobre una idea vaga es lo más caro.',
      ],
      dilo: {
        termino: 'Criterio observable', en: 'observable criterion',
        define: 'Descripción de un problema o de un resultado en términos que cualquiera puede ver o medir (una captura, un ancho de pantalla, un texto concreto), en lugar de adjetivos.',
        equipo: 'En vez de «no se entiende», enseñamos la pantalla y decimos qué parte falla.',
        tecnico: 'Repro con captura y viewport, referencia al componente y resultado esperado verificable.',
        direccion: 'Convertimos las quejas del equipo en cambios concretos y comprobables.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué petición resuelve mejor «en el móvil es un lío»?',
          o: [
            ['«Haz el panel responsive y más bonito»', false, 'Dos adjetivos: el agente decide qué tocar.'],
            ['«[captura a 390 px] La tabla de altas se sale por la derecha. Que se desplace dentro de su caja. No cambies colores ni menú.»', true, 'Captura, parte, resultado y lo que no se toca.'],
            ['«Revisa todo el panel en el móvil y arregla lo que veas»', false, 'Le das carta blanca para cambiar de más.'],
          ] },
      ],
      llevate: 'Dile lo que no puede ver: la parte, lo que ves (captura) y cómo será arreglado. Las quejas se traducen a algo observable antes de pedir.',
    },
    {
      id: 's2', corto: 'Una mejora', minutos: 8,
      recuerda: { h: 'ciclo',
        p: "Salen cuatro mejoras de la reunión y apetece pedirlas juntas. Según 10.1, ¿cómo las haces?",
        r: "Una por ciclo: pedir, plan, actuar, comprobar y guardar. Si algo falla, sabes cuál fue y tienes a qué volver." },
      titulo: 'Una mejora por ciclo, con lo que no se toca',
      pregunta: '¿Cómo pido varias mejoras sin que se mezclen?',
      problema: 'De la reunión salen cuatro mejoras. La tentación es pedirlas juntas «para aprovechar».',
      idea: [
        'Cada mejora es un <strong>ciclo</strong> de la lección 10.1: una parte, su captura, lo que quieres, <strong>lo que no se toca</strong> y una comparación. Si las mezclas, no sabrás cuál rompió qué, y las comparaciones de antes y después dejan de servir.',
        'La lista de «no tocar» es la que más protege. Nombra lo que debe seguir igual: colores, menú, otras páginas y, sobre todo, <strong>el acceso y los datos guardados</strong>. En una herramienta con usuarios, un cambio «visual» puede tocar sin querer el inicio de sesión o cómo se guardan las cosas.',
      ],
      porDentro: [
        'Un agente optimiza lo que le pides. Si la petición no pone límites, «mejorar» incluye todo lo que él considera mejorable. Por eso la mejor petición de mejora es estrecha: una parte y un resultado.',
        'Si las mejoras son independientes y tocan archivos distintos, pueden ir en paralelo en worktrees (lección 06.A1). Si tocan los mismos archivos, una detrás de otra.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Mejora el panel: leyenda de estados, tabla en el móvil, títulos iguales y filtro de mis altas.»',
         'Cuatro ciclos, en este orden: 1) leyenda de estados; 2) tabla en el móvil; 3) títulos; 4) filtro «Mis altas». Cada uno con su captura de antes, «no cambies el acceso ni cómo se guardan las altas», plan antes de actuar y captura de después.',
         'una mejora por ciclo, con su comparación y con el acceso y los datos fuera de alcance.'],
      ] },
      dilo: {
        termino: 'Alcance acotado', en: 'scoped change',
        define: 'Cambio que se limita expresamente a una parte del sistema y declara qué debe quedar igual, para reducir efectos secundarios.',
        equipo: 'Una mejora cada vez, y decimos qué no se toca.',
        tecnico: 'Cambios pequeños con alcance explícito y exclusiones (autenticación, persistencia) para minimizar regresiones.',
        direccion: 'Mejoramos por partes, sin arriesgar lo que ya funciona.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de esta petición de mejora es un riesgo?',
          lineas: [
            '[captura de la tabla a 390 px]',
            'La tabla de altas se sale por la derecha en el móvil.',
            'Que se pueda desplazar dentro de su caja.',
            'Aprovecha y ordena también el resto del panel como veas.',
            'Al terminar, captura a 1280 y 390 px.',
          ],
          fallo: 3, porque: '«Como veas» abre la puerta a cambiar de más, justo lo que hay que evitar al mejorar algo que funciona.',
          arreglo: 'No cambies colores, menú, el acceso ni cómo se guardan las altas.' },
      ],
      llevate: 'Una mejora por ciclo. La lista de lo que no se toca protege más que la descripción de lo que quieres.',
    },
    {
      id: 's3', corto: 'Comparar', minutos: 9,
      titulo: 'Antes y después, a los mismos anchos',
      pregunta: '¿Cómo sé que la mejora ha mejorado y no ha estropeado nada?',
      problema: 'Claude dice que la tabla ya se ve bien en el móvil. Lo miras de memoria y parece que sí, pero no estás seguro de si la portada sigue como antes.',
      idea: [
        'La comparación se hace con <strong>capturas a los mismos anchos</strong> (por ejemplo, 1280 y 390 px), antes y después, de la parte cambiada y de una o dos partes que no debían cambiar. Comparar de memoria no sirve: no recuerdas el detalle, y lo que se rompe suele estar al lado.',
        'Para una <strong>función nueva</strong> (el filtro «Mis altas»), la comparación es un recorrido: lo que hace el usuario, paso a paso, y qué debe ver. Pide que lo pruebe con dos usuarios ficticios: uno con altas asignadas y otro sin ninguna.',
      ],
      porDentro: [
        'La guía de buenas prácticas insiste en dar a Claude <strong>algo que pueda ejecutar y que devuelva «pasa» o «no pasa»</strong>: una captura comparada, una prueba, un resultado esperado. Con eso, el agente puede comprobar su propio trabajo antes de decirte «hecho».',
        'Las capturas de «antes» se piden antes de tocar nada; si las pides al final, ya no existen. Por eso van en el plan.',
      ],
      dilo: {
        termino: 'Prueba visual de regresión', en: 'visual regression check',
        define: 'Comparación de capturas antes y después de un cambio, a los mismos tamaños de pantalla, para detectar diferencias no deseadas.',
        equipo: 'Comparamos capturas de antes y después: lo cambiado mejora y lo demás sigue igual.',
        tecnico: 'Snapshots por viewport antes y después del cambio, sobre la vista modificada y vistas colindantes.',
        direccion: 'Cada mejora se compara con el estado anterior antes de darla por buena.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué comparación pides en cada caso?',
          cajas: ['Capturas antes y después', 'Recorrido de usuario'],
          items: [
            ['La leyenda de estados de la tabla', 0, 'Cambio visual.'],
            ['El filtro «Mis altas»', 1, 'Función nueva: qué hace el usuario y qué ve.'],
            ['Los títulos del mismo tamaño', 0, 'Cambio visual en varias partes.'],
            ['Un botón para exportar las altas a Excel', 1, 'Función: se prueba usándola.'],
          ] },
      ],
      llevate: 'Capturas de antes y después a los mismos anchos, de lo cambiado y de lo de al lado. Para una función nueva, un recorrido con dos usuarios ficticios.',
    },
  ],

  taller: {
    intro: 'Primero, una petición de mejora vaga para concretar. Después, una mejora real de algo tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición de mejora.',
        original: 'El informe automático de altas está feo, ponlo más profesional.',
        modelo: '[Pega la captura de la primera página del informe]\nEsto es la página 1 del informe de altas (informes/altas.docx).\nLo que no funciona: la tabla usa tres tipos de letra y los totales no se distinguen del resto.\nQuiero: un solo tipo de letra y la fila de totales en negrita, como en el informe de bajas.\nNo cambies: las cifras, el orden de las secciones ni el logotipo.\nPlan antes de tocar nada; al terminar, captura de la página 1 para compararla con la de antes.',
        mira: [
          'Captura y nombre exacto de la parte.',
          'El síntoma concreto en lugar de «feo».',
          'Un ejemplo existente como referencia.',
          'Lo que no se toca y la comparación al final.',
        ] },
    ],
  },

  practica: [
    ['Tu lista de mejoras', 'Recorre una web o un informe tuyo y apunta cinco cosas que mejorarías, cada una con su captura.', 10],
    ['Reescribe una', 'Convierte la primera en una petición precisa con la plantilla.', 10],
    ['Hazla en un ciclo', 'Pídela al agente con plan, compara capturas y guarda con commit.', 15],
  ],
  entregable: {
    titulo: 'Una mejora real, con su antes y después',
    enunciado: 'Elige algo que ya funcione en tu trabajo o en un proyecto personal (un informe, una web, una plantilla, un flujo) y haz una mejora con el método de la lección, con datos ficticios. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La queja o impresión inicial y cómo la tradujiste a algo observable.',
      'La petición: parte, captura, resultado, lo que no se toca y la comparación.',
      'Las capturas de antes y después (o el recorrido de usuario) y el commit.',
    ],
    rubrica: [
      ['Descripción', 'Adjetivos («más profesional»).', 'Parte, síntoma y resultado, con captura.', 'Y un ejemplo existente como referencia.'],
      ['Alcance', 'Varias mejoras o sin límites.', 'Una mejora con lo que no se toca.', 'Y el acceso y los datos guardados fuera de alcance de forma expresa.'],
      ['Comparación', 'De memoria.', 'Capturas antes y después a los mismos anchos.', 'Y de una parte que no debía cambiar.'],
    ],
    revisar: 'Actúa como responsable de producto que revisa una petición de mejora a un agente de IA. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<mejora>\n[pega aquí la queja inicial, la petición, las capturas o el recorrido y el resultado]\n</mejora>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué parte de lo que no debía cambiar habría comprobado yo.',
  },

  errores: [
    ['Adjetivos («más bonito», «más profesional»).', 'Qué ves y qué quieres, con captura.'],
    ['Varias mejoras en un encargo.', 'Una por ciclo.'],
    ['No decir qué no tocar.', 'Lista de lo que debe quedar igual, con el acceso y los datos.'],
    ['Comparar de memoria.', 'Capturas antes y después a los mismos anchos.'],
  ],
  esencial: {
    resumen: [
      'El riesgo al mejorar es que el agente cambie de más.',
      'Dile lo que no ve: parte, síntoma y resultado, con captura (Alt+V en Windows), @archivo y un ejemplo.',
      'Una mejora por ciclo, con lo que no se toca (acceso y datos incluidos).',
      'Compara antes y después a los mismos anchos; las funciones nuevas, con un recorrido.',
    ],
    tabla: { titulo: 'Si quieres…', cab: ['Si quieres…', 'Pide así'], filas: [
      ['Un cambio visual', 'Captura + parte + qué quieres + qué no tocar.'],
      ['Una función nueva', 'Qué debe poder hacer el usuario, paso a paso, y cómo se comprueba.'],
      ['Varias mejoras', 'Una lista y un ciclo por cada una, en orden.'],
      ['Que se parezca a algo', 'Señala el ejemplo existente.'],
      ['No sabes qué quieres exactamente', '2 o 3 propuestas en modo plan antes de construir.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Mejora visual con captura', uso: 'Para cambios que ves en pantalla.',
        texto: '[Pega la captura]\nEsto es [página o sección] a [ancho] px.\nLo que no funciona: [qué ves].\nQuiero: [cómo debería verse], como [ejemplo existente si lo hay].\nNo cambies: [colores / menú / otras páginas / acceso / datos guardados].\nPlan antes de tocar nada; al terminar, captura a 1280 y 390 px.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Función nueva en algo que ya existe', uso: 'Para añadir una capacidad nueva.',
        texto: 'Quiero añadir a [web / informe / flujo] la posibilidad de [qué podrá hacer el usuario].\nPaso a paso, el usuario: 1) [...] 2) [...] 3) [...]\nSe comprueba así: [recorrido con dos usuarios ficticios / captura].\nNo debe afectar a [inicio de sesión / datos guardados / otras partes].\nPropón el diseño y los archivos que tocarás; no construyas hasta que lo apruebe.' },
    ],
  },
  repaso: [
    ['¿Cuál es el riesgo principal al mejorar algo que ya funciona?', 'Que el agente cambie de más y rompa lo que estaba bien.'],
    ['¿Qué cinco cosas lleva una petición de mejora?', 'La parte, lo que ves, lo que quieres, lo que no se toca y cómo se compara.'],
    ['¿Cómo enseñas a Claude Code lo que ves en pantalla?', 'Pegando una captura (Alt+V en Windows), arrastrándola o dando la ruta de la imagen.'],
    ['¿Cómo se compara una función nueva?', 'Con un recorrido de usuario, por ejemplo con dos usuarios ficticios.'],
  ],
  masAlla: [
    ['Esta academia como caso', 'Casi todo este campus se ha construido con peticiones de mejora: el sello de cada prompt, el selector, Mi plan, el diseño Medianoche. Cada entrada de la bitácora es un ciclo de mejora con su porqué, y los cambios de diseño se decidieron con capturas de antes y después.'],
    ['Cuando la queja es de otros', 'Pide a quien se queja una captura y una frase: «qué intentabas hacer y qué pasó». Es la misma información que necesita el agente.'],
  ],
  glosario: [
    ['Petición de mejora', 'Encargo que cambia una parte de algo que ya existe, sin rehacerlo.'],
    ['Referencia con @', 'Forma de señalar un archivo o carpeta concretos a Claude Code.'],
    ['Alcance acotado', 'Cambio limitado a una parte, que declara qué debe quedar igual.'],
    ['Prueba visual de regresión', 'Comparar capturas antes y después a los mismos anchos.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · Interactive mode', 'https://code.claude.com/docs/en/interactive-mode'],
  ],
};
