// Lección 10.2 · Mejorar algo que ya existe (formato v5: solo datos)
// Fuentes: Claude Code · Best practices y Common workflows (imágenes y referencias con @). Caso real: esta academia. Verificadas el 2026-11-26.
window.LECCIONES_V5['10-02'] = {
  id: '10-02', modulo: '10', orden: 2,
  titulo: 'Mejorar algo que ya existe',
  subtitulo: 'Tu web, tu informe o tu flujo ya funcionan: cómo pedir mejoras sin romper lo que está bien',
  minutos: 25, minPractica: 35, dominios: ['D2', 'D3'],
  aprender: [
    ['Describir lo que ves', 'Con capturas, ejemplos y el nombre de la parte, no con adjetivos.'],
    ['Pedir un cambio, no un rediseño', 'Una mejora por vez, con lo que no debe cambiar.'],
    ['Comparar antes y después', 'Capturas a los mismos anchos y las mismas comprobaciones.'],
  ],
  idea: {
    texto: [
      'Cuando algo ya funciona, el riesgo no es que el agente no sepa hacer la mejora: es que <strong>cambie de más</strong>. «Mejora la portada» deja al agente decidir qué es mejor, y suele tocar cosas que estaban bien. La documentación de Claude Code lo resume en un consejo: <strong>dile lo que no puede ver</strong>. Nombra la parte, describe el síntoma y di cómo será «arreglado».',
      'Tres herramientas hacen esto fácil sin programar. <strong>Capturas</strong>: puedes pegar una imagen en Claude Code (Alt+V en Windows) y decir «esto es lo que veo». <strong>Referencias</strong>: con @ apuntas a un archivo concreto. Y <strong>ejemplos</strong>: «quiero que se parezca a la tarjeta de Mi plan». Con eso, la petición de mejora de la brújula (qué cambia, cómo lo reconoceré, qué no tocar) se vuelve precisa.',
    ],
    visual: { tipo: 'tabla', titulo: 'De petición vaga a petición precisa (casos reales de esta academia)', ancho: 700, cab: ['Vago', 'Preciso'], filas: [
      ['«La portada no me convence»', '«En la portada, las tarjetas de módulos son todas iguales. Quiero que el módulo en curso destaque con su avance. [captura]»'],
      ['«Arregla el móvil»', '«A 390 px, la tabla de “La idea” se sale por la derecha en la lección 04.2. [captura] Que se pueda desplazar dentro de su caja.»'],
      ['«Hazlo más profesional»', '«Los títulos de sección usan tres tamaños distintos. Iguálalos al de “Qué vas a aprender”.»'],
      ['«No me gustan los prompts»', '«No sé cuál usar. Añade a cada plantilla un sello que diga si es para chat, agente o sistema.»'],
    ] },
  },
  pasos: [
    ['Haz una captura de lo que no te gusta', 'Al ancho donde lo ves; pégala en la conversación.'],
    ['Nombra la parte', 'Página, sección o archivo (con @ si lo sabes).'],
    ['Describe qué quieres', 'Con un ejemplo de algo que ya te guste, si existe.'],
    ['Di qué no tocar', 'Colores, menú, otras páginas, datos.'],
    ['Pide plan, actúa y compara', 'Capturas de antes y después a los mismos anchos; commit si mejora.'],
  ],
  regla: 'una mejora = <strong>una parte + lo que ves + lo que quieres + lo que no se toca + una comparación</strong>.',
  antesDespues: [
    ['«Mejora el diseño de la web y hazla más interactiva».',
     'Tres encargos separados: 1) sello en cada plantilla; 2) selector de prompts en una página nueva; 3) botón «Practicar en Claude». Cada uno con su captura de comprobación y su commit.',
     'Una mejora por ciclo'],
    ['«Algo falla en el móvil».',
     'Captura a 390 px de la lección 09.3 + «la franja blanca de arriba aparece al desplazar; comprueba si es del diseño o de la captura». Resultado: era de la captura, no del diseño.',
     'Describir lo que ves evita arreglar lo que no está roto'],
  ],
  decision: { cab: ['Si quieres…', 'Pide así'], filas: [
    ['Un cambio visual', 'Captura + parte + qué quieres + qué no tocar.'],
    ['Una función nueva', 'Qué debe poder hacer el usuario, paso a paso, y cómo se comprueba.'],
    ['Varias mejoras', 'Una lista y un ciclo por cada una, en orden.'],
    ['Que se parezca a algo', 'Señala el ejemplo existente.'],
    ['No sabes qué quieres exactamente', 'Pide 2-3 propuestas en el chat o en modo plan antes de construir.'],
  ] },
  alarma: 'en una web con usuarios (como esta academia), un cambio «visual» puede tocar el inicio de sesión, los datos guardados o la sincronización. Si el agente va a tocar archivos de acceso o de datos, exige plan y una prueba específica antes de aceptar.',
  errores: [
    ['Adjetivos («más bonito», «más profesional»).', 'Qué ves y qué quieres, con captura.'],
    ['Varias mejoras en un encargo.', 'Una por ciclo.'],
    ['No decir qué no tocar.', 'Lista de lo que debe quedar igual.'],
    ['Comparar de memoria.', 'Capturas antes y después a los mismos anchos.'],
  ],
  practica: [
    ['Tu lista de mejoras', 'Recorre una web o informe tuyo y apunta cinco cosas que mejorarías, cada una con su captura.', 10],
    ['Reescribe una', 'Convierte la primera en una petición precisa con la plantilla.', 10],
    ['Hazla en un ciclo', 'Pídela al agente con plan, compara capturas y guarda con commit.', 15],
  ],
  esencial: {
    resumen: [
      'El riesgo al mejorar es que el agente cambie de más.',
      'Dile lo que no ve: parte, síntoma, resultado esperado; con captura y ejemplo.',
      'Una mejora por ciclo, con lo que no se toca.',
      'Compara antes y después a los mismos anchos.',
    ],
    tabla: { titulo: 'Herramientas para describir', cab: ['Herramienta', 'Cómo'], filas: [
      ['Captura', 'Pegar imagen (Alt+V en Windows)'], ['Referencia', '@archivo'], ['Ejemplo', '«como la tarjeta de…»'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Mejora visual con captura', uso: 'Para cambios que ves en pantalla.',
        texto: '[Pega la captura]\nEsto es [página o sección] a [ancho] px.\nLo que no funciona: [qué ves].\nQuiero: [cómo debería verse], como [ejemplo existente si lo hay].\nNo cambies: [colores / menú / otras páginas].\nPlan antes de tocar nada; al terminar, captura a 1280 y 390 px.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Función nueva en algo que ya existe', uso: 'Para añadir una capacidad nueva.',
        texto: 'Quiero añadir a [web / informe / flujo] la posibilidad de [qué podrá hacer el usuario].\nPaso a paso, el usuario: 1) [...] 2) [...] 3) [...]\nSe comprueba así: [prueba o captura].\nNo debe afectar a [inicio de sesión / datos guardados / otras partes].\nPropón el diseño y los archivos que tocarás; no construyas hasta que lo apruebe.' },
    ],
  },
  repaso: [
    ['¿Cuál es el riesgo principal al mejorar algo que ya funciona?', 'Que el agente cambie de más y rompa lo que estaba bien.'],
    ['¿Qué cinco cosas lleva una petición de mejora?', 'La parte, lo que ves, lo que quieres, lo que no se toca y cómo se compara.'],
    ['¿Cómo enseñas a Claude Code lo que ves en pantalla?', 'Pegando una captura (Alt+V en Windows) o dando la ruta de la imagen.'],
  ],
  masAlla: [
    ['Varias mejoras a la vez', 'Si son independientes y tocan archivos distintos, pueden ir en paralelo en worktrees (lección 06.A1). Si tocan los mismos archivos, una detrás de otra.'],
    ['Esta academia como caso', 'Casi todo este campus se ha construido con peticiones de mejora: el sello de cada prompt, el selector, Mi plan. Revisa la bitácora: cada entrada es un ciclo de mejora con su porqué.'],
  ],
  glosario: [
    ['Petición de mejora', 'Encargo que cambia una parte de algo que ya existe, sin rehacerlo.'],
    ['Referencia con @', 'Forma de señalar un archivo concreto a Claude Code.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
  ],
};
