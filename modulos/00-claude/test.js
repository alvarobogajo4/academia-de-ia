// Pilar 00, "Test y proyecto del pilar": casos de todas las lecciones de Claude a fondo.
// El proyecto: tu Claude configurado como el de un experto y listo para enseñarlo (enlaza con el Kit de formación).

(function () {
  const { apartado, test, construimos, plantilla, caja } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Una compañera dice: “le pregunté la rotación media del sector y me dio un dato muy seguro, pero falso”. ¿Qué le explicas?',
      o: ['Que Claude genera texto probable: para datos externos, búsqueda web con fuente y fecha', 'Que use un modelo más potente', 'Que se lo pregunte en mayúsculas'],
      ok: 0,
      porque: 'La fluidez no es exactitud y su conocimiento tiene fecha de corte. Lo externo, con búsqueda y fuente.',
    },
    {
      p: '“¿Es mejor un prompt inicial largo o corto?”',
      o: ['Largo: cuantas más reglas, mejor', 'Completo en lo que no puede adivinar (objetivo, para quién, material, formato); lo demás, conversando', 'Corto, y ya irá preguntando'],
      ok: 1,
      porque: 'Ni largo ni corto: completo. Y el primer enfoque ancla la conversación, así que lo que lo cambia va desde el principio.',
    },
    {
      p: 'Corriges: “más corto”. ¿Cómo lo haría un experto?',
      o: ['“MÁS CORTO.”', '“Más corto: lo leerán en el móvil.”', 'Empezar un chat nuevo'],
      ok: 1,
      porque: 'El porqué se generaliza: corrige esa respuesta y las siguientes.',
    },
    {
      p: 'Claude sigue aplicando algo que pediste hace dos meses solo para un informe. Borraste aquel chat. ¿Qué pasa?',
      o: ['Borrar el chat no borra lo que aprendió la memoria: hay que borrar el recuerdo', 'Es un fallo de Claude', 'Hay que borrar la cuenta'],
      ok: 0,
      porque: 'Los recuerdos se gestionan en Ajustes › Your Claude › Manage o pidiéndoselo en el chat.',
    },
    {
      p: '“En el chat de ayer del proyecto le expliqué cómo respondemos al turno de noche, y hoy no lo sabe.”',
      o: ['El proyecto está roto', 'Los chats de un proyecto no se comparten: lo fijo va en las instrucciones o los archivos del proyecto', 'Hay que activar la memoria de la cuenta'],
      ok: 1,
      porque: 'Un proyecto comparte instrucciones, conocimiento y memoria; las conversaciones, no.',
    },
    {
      p: '“Para tener siempre el formato del informe mensual, ¿proyecto o skill?”',
      o: ['Skill: es un procedimiento que se aplica en cualquier tema', 'Proyecto', 'Instrucciones de cuenta'],
      ok: 0,
      porque: 'Proyecto = información de un tema; skill = forma de hacer algo en cualquier chat o proyecto.',
    },
    {
      p: 'Tu skill no se activa nunca. ¿Causa más probable?',
      o: ['Está mal instalada', 'La descripción no dice qué hace y cuándo usarla', 'Hay demasiadas skills'],
      ok: 1,
      porque: 'Al empezar, Claude solo ve nombre y descripción: la descripción decide si se abre.',
    },
    {
      p: '“¿Claude va a leer carpetas de SharePoint a las que yo no tengo acceso?”',
      o: ['Sí, tiene acceso de administrador', 'Solo si se lo pides', 'No: el conector usa tus permisos; ve lo que tú ves'],
      ok: 2,
      porque: 'Y por defecto solo lee: enviar o editar requiere que lo aprueben los administradores.',
    },
    {
      p: '“¿Cómo hago que las presentaciones salgan con la plantilla de la empresa?”',
      o: ['Diciéndole “usa nuestra plantilla”', 'Claude Design con el sistema de diseño, Claude para PowerPoint con la plantilla, o una skill de marca', 'No se puede'],
      ok: 1,
      porque: 'Claude no conoce la plantilla: o se la enseñas una vez, o trabaja dentro de ella.',
    },
    {
      p: '“¿Puedo pedirle que lea los correos del equipo y me diga quién está desmotivado?”',
      o: ['Sí, con el conector', 'Sí, en incógnito', 'No: inferir emociones de personas en el trabajo está prohibido por el Reglamento europeo de IA'],
      ok: 2,
      porque: 'Alternativa legítima: encuestas anónimas y análisis agregado del clima.',
    },
  ];

  const MI_CLAUDE = `# Mi Claude, configurado (para enseñarlo en la formación)

## Instrucciones de cuenta
- [pegadas, <150 palabras, comprobadas en un chat nuevo el AAAA-MM-DD]

## Memoria
- Estado: [activada / la controla la organización]
- Revisada el [fecha]: [qué borré y por qué]

## Proyectos
- [nombre]: instrucciones, documentos, ¿aislado?

## Skills
- [nombre]: descripción y prueba de que se activa sola

## Conectores
- Microsoft 365: [conectado / pendiente de IT] · permisos: [solo lectura]

## Documentos con la marca
- Camino disponible: [Design / PowerPoint / skill de marca]

## Mis tres ejemplos de “antes y después” para la formación
1. ...`;

  window.LECCIONES['claude/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: las preguntas que te harán')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Diez preguntas tal como te las harán en la formación. Responde como lo explicarías tú; cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>

      ${caja('Antes del proyecto: explícalo sin mirar', `
        <p>Elige tres preguntas del test y explícalas en voz alta, como si estuvieras en la sala, en menos de un minuto cada una: el mecanismo (por qué pasa) y el consejo práctico. Si te atascas en el porqué, vuelve a la pestaña Entiéndelo de esa lección.</p>
        <p>Después, repasa el banco de preguntas difíciles del <a href="#formacion" class="text-senal underline underline-offset-4">Kit de formación</a> tapando las respuestas.</p>
      `)}

      ${construimos({
        titulo: 'Proyecto del pilar: tu Claude de experto, listo para enseñarlo',
        tiempo: '60 min',
        donde: 'En Claude, con tu cuenta de trabajo. Sin datos de personas.',
        pasos: [
          { t: 'Instrucciones y memoria', detalle: 'Audita lo que Claude sabe de ti, limpia la memoria y escribe tus instrucciones (lección Instrucciones y memoria).', espera: 'Instrucciones de menos de 150 palabras, comprobadas en un chat nuevo.' },
          { t: 'Un proyecto', detalle: 'Monta un proyecto para tu tema más repetido (lección Proyectos).', espera: 'Cita los documentos y dice “no lo encuentro” cuando no está.' },
          { t: 'Una skill', detalle: 'Crea una skill de un procedimiento que repites (lección Skills).', espera: 'Se activa sola sin nombrarla.' },
          { t: 'El conector', detalle: 'Ensaya la demo del correo (lección Conectores).', espera: 'Una tabla sin nombres que podrías proyectar.' },
          { t: 'Una presentación con marca', detalle: 'Por el camino que tenga tu empresa (lección Documentos).', espera: 'Titulares primero; después, el archivo con la marca.' },
          { t: 'Tus ejemplos de antes y después', detalle: 'Guarda tres prompts rescatados (lección El prompt a fondo) para enseñarlos.', espera: 'Material propio y real para la sesión.' },
          { t: 'Documéntalo', detalle: 'Rellena la plantilla de abajo.', espera: 'Tu configuración, lista para enseñarla como ejemplo.' },
        ],
      })}

      ${plantilla('Plantilla: mi Claude configurado', MI_CLAUDE, 'Es tu chuleta para la formación: cada sección es una parte de la sesión, con tu ejemplo real.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 00 completado</p>
            <p class="mt-1 text-tinta/90">Puedes explicar el porqué de cada pieza de Claude. Siguiente: prepara la sesión con el <a href="#formacion" class="text-senal underline underline-offset-4">Kit de formación</a>, y cuando quieras ir más allá, el <a href="#dia-cero" class="text-senal underline underline-offset-4">pilar 01</a> empieza con Claude Code.</p>
          </div>`;
      });
    },
  };
})();
