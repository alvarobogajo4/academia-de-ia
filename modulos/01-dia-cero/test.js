// Pilar 01, test final del pilar

(function () {
  const { apartado, test } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Pones en CLAUDE.md “No leas datos/crudos/”. ¿Eso lo impide técnicamente?',
      o: ['Sí, Claude no puede saltárselo', 'No: es una instrucción; para bloquearlo de verdad se usan permisos o hooks', 'Solo si el archivo tiene menos de 200 líneas'],
      ok: 1,
      porque: 'CLAUDE.md es contexto, no una cerradura. Las cerraduras (permisos) las veremos en el pilar 06.',
    },
    {
      p: 'Quieres que Claude recuerde tu muestra de datos de prueba, pero no que la vea tu equipo. ¿Dónde lo escribes?',
      o: ['./CLAUDE.md', '~/.claude/CLAUDE.md', './CLAUDE.local.md'],
      ok: 2,
      porque: 'CLAUDE.local.md es personal y de este proyecto. Se añade a .gitignore para que no se suba.',
    },
    {
      p: '¿Qué instrucción funciona mejor?',
      o: ['“Organiza bien el código”', '“Los cálculos de rotación van en js/calculos.js”', '“Hazlo profesional”'],
      ok: 1,
      porque: 'Las reglas concretas y verificables se cumplen mucho más que las vagas.',
    },
    {
      p: 'Una regla solo importa cuando Claude trabaja en la carpeta datos/. ¿Dónde la pones?',
      o: ['Al principio del CLAUDE.md principal', 'En .claude/rules/ con paths: "datos/**"', 'En cada mensaje que escribas'],
      ok: 1,
      porque: 'Las reglas con paths solo se cargan al tocar esos archivos: no gastan contexto el resto del tiempo.',
    },
  ];

  window.LECCIONES['dia-cero/test'] = {
    html: () => `
      <section class="space-y-5">
        ${apartado('Comprueba lo aprendido')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Acierta todas las preguntas para completar el pilar. Cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>`,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 01 completado</p>
            <p class="mt-1 text-tenue">Ya sabes arrancar un proyecto como un arquitecto. Siguiente: <a href="#economia" class="text-senal underline underline-offset-4">Economía de la IA</a>, donde verás cuánto “cuesta” cada línea de tu CLAUDE.md.</p>
          </div>`;
      });
    },
  };
})();
