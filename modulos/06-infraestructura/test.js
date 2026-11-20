// Pilar 06, "Test y proyecto del pilar": memoria, permisos, hooks y protección de datos.
// El proyecto: la política de producción del Copiloto (memoria, permisos, barreras y capas), probada y lista para IT.

(function () {
  const { apartado, test, construimos, plantilla, versionCliente, caja } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Pediste “excluye a los becarios” para el informe de octubre y en noviembre los sigue excluyendo. ¿Dónde miras primero?',
      o: ['En la memoria automática: pudo guardarlo como si fuera una regla', 'En los permisos', 'En el modelo: se ha equivocado'],
      ok: 0,
      porque: 'La memoria automática la escribe Claude y se carga cada sesión. Lo puntual se dice con “no lo guardes”, y la memoria se revisa cada pocas semanas.',
    },
    {
      p: 'Una regla de la carpeta datos/ que tus compañeros también necesitan. ¿Dónde va?',
      o: ['En tu memoria automática', 'En .claude/rules/datos.md con paths: datos/**', 'En CLAUDE.local.md'],
      ok: 1,
      porque: 'Viaja con git y solo se carga al trabajar con esos archivos. La memoria automática y CLAUDE.local.md no salen de tu ordenador.',
    },
    {
      p: 'CLAUDE.md dice “NUNCA abras el Excel con DNI”. ¿Qué lo garantiza?',
      o: ['Las mayúsculas', 'Nada: es una petición. Lo garantiza un deny Read sobre esa ruta', 'Que esté al principio del archivo'],
      ok: 1,
      porque: 'CLAUDE.md da forma a lo que Claude intenta; los permisos los aplica Claude Code.',
    },
    {
      p: 'Tienes deny Bash(git push *). ¿Es imposible hacer push?',
      o: ['Sí: deny gana siempre', 'Solo en modo manual', 'No: git -C . push o bash -c "git push" no coinciden con el patrón'],
      ok: 2,
      porque: 'Las reglas de Bash comparan texto. La garantía es un hook PreToolUse, el sandbox o que no haya remoto.',
    },
    {
      p: 'Quieres que Marta tenga los mismos permisos que tú al clonar el proyecto. ¿Dónde van?',
      o: ['.claude/settings.json', '.claude/settings.local.json', '~/.claude/settings.json'],
      ok: 0,
      porque: '.claude/settings.json viaja con git. El local y el personal solo te afectan a ti.',
    },
    {
      p: 'Quieres impedir que se escriba un DNI en salidas/. ¿Qué montas?',
      o: ['Un deny Edit(./salidas/**)', 'Un hook PreToolUse para Write|Edit que mire el contenido y salga con código 2', 'Un hook PostToolUse que borre el archivo'],
      ok: 1,
      porque: 'Depende del contenido, no de la ruta (salidas/ tiene que poder escribirse). PostToolUse llega tarde.',
    },
    {
      p: 'Tu hook escribe el motivo y termina con sys.exit(1). ¿Qué pasa?',
      o: ['Bloquea la acción', 'La acción sigue: solo el código 2 bloquea', 'Claude Code se detiene'],
      ok: 1,
      porque: '0 = sigue; 2 = bloquea y Claude ve el motivo en stderr; otros códigos = aviso y la acción sigue.',
    },
    {
      p: 'En tu portátil de empresa con Windows 11 escribes /sandbox. ¿Qué tienes?',
      o: ['Los comandos aislados en archivos y red', 'Solo la red aislada', 'Nada: en Windows nativo no hay sandbox; hace falta WSL2'],
      ok: 2,
      porque: 'Disponible en macOS, Linux y WSL2. Ante protección de datos, se dice tal cual.',
    },
    {
      p: 'Con el sandbox activo (en WSL2), ¿puede Claude leer un fichero sensible con la herramienta Read?',
      o: ['Sí, si no hay un deny Read: el sandbox envuelve los comandos, no Read', 'No: el sandbox lo bloquea todo', 'Solo si está en la carpeta de trabajo'],
      ok: 0,
      porque: 'Read, Edit, Write y WebFetch los controlan los permisos. Las capas se suman.',
    },
    {
      p: 'Te piden analizar bajas por incapacidad temporal, con diagnósticos. ¿Cuál es la primera capa?',
      o: ['El sandbox', 'Un hook', 'Minimizar: sin diagnósticos ni nombres, solo agregados'],
      ok: 2,
      porque: 'Datos de salud: categoría especial. Lo que no está en el proyecto no se puede filtrar.',
    },
  ];

  const POLITICA = `# Política de producción: [proyecto]
Fecha: [AAAA-MM-DD] · Responsable: [nombre] · Sistema: [Windows / WSL2 / macOS]

## Memoria
- CLAUDE.md: [líneas] líneas, probado tras /clear el [fecha]
- Reglas por zona: [archivo → paths]
- Memoria automática: revisada el [fecha]; nada del equipo depende de ella

## Permisos (.claude/settings.json)
- allow: [lista]
- ask: [lista]
- deny: [lista] · probados el [fecha]
- Reglas que se pueden rodear y cómo se cubren: [lista]

## Barreras
- Hook [nombre]: [evento, qué bloquea] · probado en los dos sentidos
- Huecos conocidos y cómo se cubren: [lista]

## Datos personales
- Minimización: [qué datos individuales NO entran]
- Sandbox: [activo / no disponible: motivo y plan]
- Lo que no está cubierto: [lista honesta]

## Revisión
- Próxima revisión: [fecha] · Quién: [nombre]`;

  window.LECCIONES['infraestructura/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: casos, no definiciones')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Diez situaciones del pilar: qué se recuerda y dónde, qué se permite, qué se garantiza y qué capa protege cada dato. Acierta todas para completar el pilar; cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>

      ${caja('Antes del proyecto: la prueba del arquitecto', `
        <p>Sin mirar nada, responde en voz alta sobre tu Copiloto: ¿qué datos ve la IA y dónde viven?, ¿qué no puede hacer nunca y qué lo impide técnicamente?, ¿qué pasa si se equivoca?, ¿cómo lo usaría otra persona mañana sin preguntarte?</p>
        <p>Lo que no sepas responder es lo que el proyecto tiene que cerrar. Es la prueba de la <a href="#ruta" class="text-senal underline underline-offset-4">Ruta del arquitecto</a>.</p>
      `)}

      ${construimos({
        titulo: 'Proyecto del pilar: el Copiloto, listo para que lo use otra persona',
        tiempo: '45 min',
        donde: 'En people-analytics, con Claude Code. Cambiar permisos y hooks es cambiar barreras: revisa cada cambio antes de aceptarlo.',
        pasos: [
          { t: 'Memoria ordenada', copiar: 'Audita la memoria de este proyecto (CLAUDE.md, .claude/rules/, memoria automática) y confirma que nada que necesite el equipo depende de mi memoria automática. Tabla y propuesta; no cambies nada todavía.', espera: 'Lo del equipo, en git; lo puntual, fuera.' },
          { t: 'Permisos probados', copiar: 'Revisa los permisos de .claude/settings.json. Intenta leer .env, editar datos/crudos/ y hacer git push, y dime qué regla bloquea cada uno. Señala las reglas que se pueden rodear.', espera: 'Tres bloqueos con su regla y una lista de lo que se puede rodear.' },
          { t: 'Barreras probadas', copiar: 'Prueba el hook sin_dni en los dos sentidos (con un DNI ficticio y sin él) y comprueba que el cierre revisa sus salidas antes de terminar.', espera: 'Bloquea lo que debe y deja pasar lo demás; el cierre también comprueba.' },
          { t: 'Inventario de capas', copiar: 'Haz el inventario de capas de protección de datos de este proyecto en mi sistema operativo: qué cubre cada una, cómo se ha comprobado y qué queda sin cubrir.', espera: 'Una tabla honesta, con el sandbox como “no disponible” si estás en Windows nativo.' },
          { t: 'La prueba de otra persona', copiar: 'Simula que eres una compañera que clona el proyecto hoy: sin mi memoria automática y sin mi settings.local.json. ¿Funciona el cierre? ¿Tiene los mismos permisos y barreras? Dime qué le faltaría.', espera: 'Funciona igual; si falta algo, se corrige antes de darlo por cerrado.' },
          { t: 'La política, firmada', copiar: 'Rellena docs/politica-produccion.md con la plantilla que te pego, a partir de lo comprobado, y haz commit: "Política de producción del Copiloto (pilar 06)".', espera: 'El documento que enseñarías a IT, a protección de datos o a un cliente.' },
        ],
      })}

      ${plantilla('Plantilla: docs/politica-produccion.md', POLITICA, 'Cada línea, comprobada. Lo que no esté cubierto, escrito como no cubierto.')}

      ${versionCliente('La política de producción es lo último que se entrega y lo primero que se lee: qué recuerda el sistema, qué puede hacer, qué tiene prohibido y cómo está garantizado, y qué queda pendiente. Con ella, otra persona o IT pueden aprobarlo sin tener que fiarse de ti.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 06 completado</p>
            <p class="mt-1 text-tinta/90">El Copiloto está listo para que lo use otra persona: memoria ordenada, permisos probados, barreras para lo que no puede fallar e inventario honesto de lo que protege cada capa. Siguiente paso: el <a href="#laboratorio" class="text-senal underline underline-offset-4">Laboratorio</a> y tu plan en la <a href="#ruta" class="text-senal underline underline-offset-4">Ruta del arquitecto</a>.</p>
          </div>`;
      });
    },
  };
})();
