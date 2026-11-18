// Pilar 01, "Test y proyecto del pilar" (formato v2): preguntas de aplicación + revisión guiada del repositorio

(function () {
  const { apartado, test, construimos, versionCliente } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Te llega la exportación de noviembre del HRIS. ¿Dónde la guardas?',
      o: ['En datos/procesados/, para trabajar con ella', 'En datos/crudos/, tal cual, sin tocarla', 'En la raíz, para encontrarla rápido'],
      ok: 1,
      porque: 'Los originales van a datos/crudos/: no se modifican y no van a git. Lo procesado se genera a partir de ellos.',
    },
    {
      p: 'Creas un subagente “redactor” para el informe. ¿Qué escribes en su prompt?',
      o: ['Solo su papel: para quién escribe y con qué formato', 'Todas las reglas del proyecto, por si acaso', 'Nada: ya lee tu conversación'],
      ok: 0,
      porque: 'El subagente ya recibe tu CLAUDE.md; no ve tu conversación. En su prompt va solo lo propio de su papel.',
    },
    {
      p: 'Una compañera de selección solo usa Claude.ai y quiere que calcule la rotación como tú. ¿Qué haces?',
      o: ['Le pasas tu CLAUDE.md para que lo pegue en cada chat', 'Le dices que use Claude Code', 'Creáis un Project con tus definiciones en sus instrucciones'],
      ok: 2,
      porque: 'Las instrucciones del Project son el “prompt inicial” de Claude.ai: se aplican a todos los chats del Project.',
    },
    {
      p: 'Escribiste el CLAUDE.md y, en la misma sesión, Claude responde bien a tu fórmula. ¿Está comprobado?',
      o: ['Sí, ya responde bien', 'No: hay que probarlo en una sesión nueva', 'Solo si /init lo confirma'],
      ok: 1,
      porque: 'En esa sesión Claude lo sabe por la conversación. Solo una sesión nueva demuestra que las reglas se cargan desde el archivo.',
    },
    {
      p: 'Tu CLAUDE.md dice “no modifiques datos/crudos/”. ¿Eso lo impide técnicamente?',
      o: ['No: es una petición; para bloquearlo se usan permisos o hooks (pilar 06)', 'Sí, Claude no puede saltárselo', 'Solo si el archivo es corto'],
      ok: 0,
      porque: 'CLAUDE.md es contexto, no una cerradura. Con datos reales, se añade una regla deny o un hook.',
    },
    {
      p: 'Claude te propone un script de 400 líneas para todo el cierre. ¿Qué le pides?',
      o: ['Que lo ejecute y ver qué sale', 'Que añada más comentarios', 'Que lo divida en el esqueleto de etapas acordado y rellene una cada vez'],
      ok: 2,
      porque: 'Con el esqueleto revisas el diseño y compruebas cada etapa por separado. Un bloque enorme no se puede revisar ni explicar.',
    },
    {
      p: 'Hiciste el primer commit y después creaste el .gitignore con datos/crudos/. ¿Problema?',
      o: ['Ninguno: el .gitignore lo arregla', 'Sí: si los crudos entraron en ese commit, siguen en el historial', 'Solo si el repositorio es público'],
      ok: 1,
      porque: 'El .gitignore evita lo futuro, no borra el pasado. Por eso va antes del primer commit.',
    },
    {
      p: 'Una regla solo importa cuando Claude trabaja con archivos de datos/. ¿Dónde la pones?',
      o: ['En .claude/rules/datos.md con paths: "datos/**"', 'Al principio del CLAUDE.md', 'En cada mensaje'],
      ok: 0,
      porque: 'Con paths solo se carga al tocar esos archivos: no gasta contexto el resto del tiempo.',
    },
  ];

  window.LECCIONES['dia-cero/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: casos, no definiciones')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ocho situaciones reales de tu proyecto. Acierta todas para completar el pilar; cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>

      ${construimos({
        titulo: 'Proyecto del pilar: revisa tu repositorio con ojos de auditor',
        tiempo: '15 min',
        donde: 'Abre Claude Code en people-analytics y pídele cada comprobación. Si alguna falla, arréglala antes de seguir al pilar 02.',
        pasos: [
          { t: 'La estructura se explica sola', copiar: 'Sin abrir archivos de datos, explícame para qué sirve cada carpeta de este proyecto y cuáles no van a git.', espera: 'Describe las ocho carpetas y nombra datos/crudos y datos/procesados como fuera de git.' },
          { t: 'Las reglas viajan entre sesiones', detalle: 'En una sesión nueva:', copiar: '¿Qué definiciones de KPI usa este proyecto y qué reglas de datos personales hay?', espera: 'Repite tus definiciones y reglas de CLAUDE.md sin que se las digas.' },
          { t: 'El esqueleto está completo', copiar: 'Resume el pipeline de src/cierre.py: etapas, qué entra y qué sale de cada una. ¿Hay alguna función ya con lógica?', espera: 'Cinco etapas claras y todas todavía con NotImplementedError.' },
          { t: 'Ningún dato real en el historial', copiar: 'Revisa el historial de git: ¿hay algún archivo de datos/crudos, datos/procesados o .venv en algún commit?', espera: 'Ninguno.' },
          { t: 'Tu caso de negocio ha empezado', detalle: 'Comprueba que tienes los dos entregables de “Hazlo ahora”: el inventario de tu carpeta real y docs/proceso-actual.md con tiempos.', espera: 'Los dos existen. Los usaremos al presentar el proyecto.' },
        ],
      })}

      ${versionCliente('Esta misma revisión es tu checklist de entrega: antes de dar un proyecto por arrancado con un cliente, pasas estas cinco comprobaciones. Si un día entra otra persona al proyecto, puede repetirlas y saber que todo está en orden.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 01 completado</p>
            <p class="mt-1 text-tinta/90">Ya sabes arrancar un proyecto de IA como un arquitecto. Siguiente pieza del Copiloto: <a href="#economia" class="text-senal underline underline-offset-4">Economía de la IA</a>, cuánto cuesta analizar 3.000 comentarios y cómo reducirlo.</p>
          </div>`;
      });
    },
  };
})();
