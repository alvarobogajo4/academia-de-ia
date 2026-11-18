// Pilar 02, lección "Higiene de sesión: /clear, /compact y una tarea por sesión" (formato v2)
// Fuentes: code.claude.com/docs/en/context-window y /memory (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const HERRAMIENTAS = [
    { id: 'clear', donde: '/clear', ruta: 'entre tareas que no tienen que ver', quien: 'Vacía la conversación. CLAUDE.md, reglas y memoria se vuelven a cargar.', cuando: 'Al cambiar de tarea. La conversación vieja solo estorba y encarece.' },
    { id: 'compact', donde: '/compact con foco', ruta: '/compact focus on la función de rotación', quien: 'Sustituye la conversación por un resumen que conserva lo que tú indicas.', cuando: 'Cuando una tarea larga sigue, pero el historial ya pesa.' },
    { id: 'archivo', donde: 'Un archivo', ruta: 'docs/decisiones.md o CLAUDE.md', quien: 'Lo que debe sobrevivir a cualquier /clear o /compact.', cuando: 'Antes de cerrar una tarea: las decisiones, por escrito.' },
    { id: 'subagente', donde: 'Un subagente', ruta: 'su propia ventana de contexto', quien: 'Lee mucho y te devuelve solo la conclusión.', cuando: 'Para investigar sin llenar tu mesa (pilar 05).' },
  ];

  window.LECCIONES['economia/limpiar-contexto'] = {
    html: () => `
      ${encargo({
        cita: 'Empecé la mañana limpiando datos, seguí con los KPI y acabé con el informe, todo en la misma conversación. Por la tarde Claude mezclaba cosas y cada respuesta tardaba más.',
        quien: 'Tú, en un día de cierre mensual.',
        texto: 'Una conversación larga con tareas mezcladas es como una mesa con los papeles de tres proyectos: cuesta más encontrar lo que importa, y cada mensaje se paga con todo lo que hay encima. La higiene de sesión es un hábito barato que mejora a la vez la calidad, la velocidad y el coste.',
      })}

      <section class="space-y-4">
        ${apartado('Cuatro herramientas y una regla')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90"><span class="text-white">La regla: una tarea por sesión.</span> Lo que vale para siempre va a un archivo; la conversación es de usar y tirar.</p>
        ${dondeVa(HERRAMIENTAS, ['clear', 'archivo'], `Tras ${codigo('/compact')}, la documentación indica que el CLAUDE.md de la raíz y la memoria automática se vuelven a leer del disco; lo dicho solo en el chat queda resumido y puede perder detalles. Tienes el detalle completo en la lección de <a href="#infraestructura/memoria" class="text-senal underline underline-offset-4">memoria del pilar 06</a>.`)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿qué haces ahora?')}
        ${decide({
          id: 'higiene',
          titulo: 'Seis momentos de un día de cierre',
          opciones: { clear: '/clear', compact: '/compact con foco', archivo: 'Guardarlo en un archivo', subagente: 'Un subagente', nada: 'Nada, seguir' },
          casos: [
            { s: 'Has terminado la limpieza de datos y vas a empezar el informe.', ok: 'clear', por: 'Tareas distintas: la conversación de limpieza no ayuda al informe y lo encarece.' },
            { s: 'Llevas dos horas con el mismo error del script y las respuestas van lentas.', ok: 'compact', por: 'La tarea sigue: resume conservando el error y lo ya probado, por ejemplo “/compact focus on el error de fechas y lo que ya hemos descartado”.' },
            { s: 'Has decidido cómo tratar las bajas con fecha futura y lo necesitarás el mes que viene.', ok: 'archivo', por: 'Lo que debe durar va a docs/decisiones.md (o a CLAUDE.md si es una regla). El chat se olvida.' },
            { s: 'Necesitas revisar 40 exportaciones antiguas para saber cuándo cambió una columna.', ok: 'subagente', por: 'Mucha lectura para una respuesta corta: que lo lea otro y te traiga la conclusión.' },
            { s: 'Acabas de abrir la sesión y llevas tres mensajes.', ok: 'nada', por: 'La mesa está casi vacía: limpiar ahora no aporta nada.' },
            { s: 'Te ha costado explicar a Claude que en tu empresa “plantilla” excluye a los becarios.', ok: 'archivo', por: 'Es una definición permanente: a CLAUDE.md, para no volver a explicarla nunca.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Un día de cierre con buena higiene (y las primeras funciones reales)',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code. De paso, rellenamos las primeras piezas del esqueleto.',
        pasos: [
          { t: 'Tarea 1 en una sesión limpia: la limpieza', copiar: 'Vamos a trabajar solo en src/limpiar.py. Implementa la función que unifica los nombres de departamento (mayúsculas, espacios, tildes) y la que marca como error las filas con fecha_baja anterior a fecha_alta. Pruébalas con datos/ficticios/plantilla.csv y enséñame cuántas filas toca cada una.', espera: 'Dos funciones implementadas y probadas, con sus cifras.' },
          { t: 'Cierra la tarea dejando lo decidido por escrito', copiar: 'Resume en docs/decisiones.md, en 3 líneas como máximo, las decisiones que hemos tomado en esta tarea.', espera: 'Un archivo con las decisiones. Esto es lo que sobrevive.' },
          { t: 'Cambia de tarea con /clear', copiar: '/clear', espera: 'La conversación se vacía. Tus reglas de CLAUDE.md siguen aplicándose.' },
          { t: 'Tarea 2 en la sesión limpia: el primer KPI', copiar: 'Lee docs/decisiones.md. Después implementa en src/kpis.py la función de rotación voluntaria mensual según la definición de CLAUDE.md, y una prueba que la compruebe con un caso calculado a mano.', espera: 'La función y su prueba pasando. Claude conoce las decisiones de la tarea anterior sin arrastrar su conversación.' },
          { t: 'Si la tarea se alarga, compacta con foco', copiar: '/compact focus on la función de rotación, su prueba y lo que falta por hacer', espera: 'La conversación se sustituye por un resumen centrado en lo que pediste. Comprueba con /context que la mesa ha bajado.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'En el Claude.ai de tu empresa, aplica la misma regla esta semana: un chat por tarea, dentro de tu Project. Cuando un chat se haga largo, abre uno nuevo y pega un resumen de 3 líneas de lo decidido. Gracias a las instrucciones del Project, cada chat nuevo empieza ya sabiendo tus reglas.',
        entregable: 'un hábito que hace que tu límite de uso rinda más y que las respuestas sean más precisas.',
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En el Copiloto automatizado</span> no habrá conversación: cada etapa será una llamada independiente con solo lo que necesita. Es la versión industrial de “una tarea por sesión”.</p>
        <p><span class="text-white">En un equipo,</span> ${codigo('docs/decisiones.md')} es también la memoria del proyecto para las personas: quien llegue nuevo entiende por qué las cosas son como son.</p>
      `)}

      ${versionCliente('El registro de decisiones es parte del entregable: el cliente recibe no solo el código, sino el porqué de cada criterio (cómo se trataron las bajas, qué se excluyó). Eso es lo que permite auditar un análisis de RR. HH.')}

      ${piezaInsignia('El Copiloto tiene sus primeras funciones reales (limpieza y rotación voluntaria, con prueba) y un registro de decisiones en docs/decisiones.md.')}

      ${repaso([
        { p: '¿Cuándo usas /clear y cuándo /compact?', r: '/clear al cambiar a una tarea que no tiene que ver; /compact (con foco) cuando la misma tarea sigue pero el historial pesa.' },
        { p: '¿Qué sobrevive a un /clear?', r: 'Lo que está en archivos: CLAUDE.md, reglas, memoria, docs/decisiones.md. La conversación no.' },
        { p: '¿Por qué conviene decir el foco al compactar?', r: 'Porque el resumen conserva lo que tú indicas, en vez de lo que la compactación automática supone que es importante.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Explore the context window” (qué sobrevive a la compactación, /compact con foco, /clear entre tareas) y “How Claude remembers your project”, consultadas en noviembre de 2026.')}
    `,
  };
})();
