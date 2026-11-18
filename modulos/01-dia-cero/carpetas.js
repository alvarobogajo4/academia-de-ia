// Pilar 01, lección "Carpetas: un sitio para cada cosa"
// Caso práctico: el panel de rotación de plantilla de RR. HH.

(function () {
  const { encargo, porQueCuando, apartado, practica, reto } = window.Piezas;

  const ARBOL_CAOS = `APP_RRHH/
├── empleados_2024_FINAL.xlsx
├── empleados_2024_FINAL_v2.xlsx
├── prueba.html
├── prueba2.html
├── script nuevo.js
├── notas.txt
└── cosas/
    └── no_borrar.js`;

  const ARBOL_ORDEN = `panel-rotacion/
├── CLAUDE.md            ← reglas del proyecto
├── index.html           ← lo que se ve
├── js/                  ← lo que funciona
│   └── calculos.js
├── datos/
│   ├── crudos/          ← NUNCA se tocan
│   └── anonimizados/    ← con lo que se trabaja
├── docs/                ← fuentes y decisiones
└── .claude/
    └── rules/
        └── datos.md     ← regla solo para /datos`;

  const NOTAS = {
    caos: '<p class="font-medium text-[#B91C1C]">Problemas</p><p class="mt-2">¿Cuál es el Excel bueno? ¿Se puede borrar <em>prueba2.html</em>? Claude tendrá que abrirlo todo para entenderlo, y nada le dice que hay datos confidenciales.</p>',
    orden: '<p class="font-medium text-ok">Ventajas</p><p class="mt-2">Cada carpeta dice su función. Los datos originales están separados y protegidos, y las reglas viven en <span class="text-white">CLAUDE.md</span>, a la vista de Claude desde el primer minuto.</p>',
  };

  window.LECCIONES['dia-cero/carpetas'] = {
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      <section class="space-y-5">
        ${apartado('Por qué empezar por las carpetas')}
        ${porQueCuando(
          'Claude lee tu proyecto como lo leería un compañero nuevo. Si los nombres dicen qué hay dentro, acierta más y gasta menos contexto buscando.',
          'Siempre, antes de la primera línea de código. Reordenar un proyecto a mitad de camino cuesta diez veces más.'
        )}
      </section>

      ${practica('Compara dos formas de arrancar el panel de RR. HH.', `
        <div class="p-5">
          <div class="inline-flex rounded-lg border border-borde bg-fondo p-1 text-sm" role="tablist">
            <button data-arbol="caos" class="btn-arbol rounded-md px-3 py-1.5">Proyecto improvisado</button>
            <button data-arbol="orden" class="btn-arbol rounded-md px-3 py-1.5">Proyecto con Día Cero</button>
          </div>
          <div class="mt-4 grid gap-4 md:grid-cols-[1fr_16rem]">
            <pre id="arbol" class="overflow-x-auto rounded-lg border border-borde bg-black/40 p-5 font-mono text-[13px] leading-6 text-tinta/90"></pre>
            <div id="arbol-nota" class="rounded-lg border border-borde bg-fondo p-4 text-sm leading-relaxed text-tenue"></div>
          </div>
        </div>`)}

      ${reto('Abre la carpeta de tu proyecto de análisis de empresas. ¿Sabrías decir qué hay en cada carpeta solo por su nombre? Si no, escribe en un papel cómo la reorganizarías antes de tocar nada.')}
    `,
    init(raiz) {
      const verArbol = (tipo) => {
        raiz.querySelector('#arbol').textContent = tipo === 'caos' ? ARBOL_CAOS : ARBOL_ORDEN;
        raiz.querySelector('#arbol-nota').innerHTML = NOTAS[tipo];
        raiz.querySelectorAll('.btn-arbol').forEach(b => {
          const on = b.dataset.arbol === tipo;
          b.className = `btn-arbol rounded-md px-3 py-1.5 ${on ? 'bg-white/10 text-white' : 'text-tenue hover:text-white'}`;
          b.setAttribute('aria-selected', on);
        });
      };
      raiz.querySelectorAll('.btn-arbol').forEach(b => (b.onclick = () => verArbol(b.dataset.arbol)));
      verArbol('caos');
    },
  };
})();
