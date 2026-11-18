// Pilar 01, lección "Scaffolding: el esqueleto antes que los músculos"

(function () {
  const { porQueCuando, apartado, caja, practica, reto, codigo } = window.Piezas;

  const PASOS = [
    ['Crear la carpeta del proyecto', 'Un proyecto = una carpeta. Claude trabaja “desde” ella.'],
    ['Iniciar git', `${codigo('git init')}: una máquina del tiempo para volver atrás si algo se rompe.`],
    ['Generar el CLAUDE.md', `${codigo('/init')} analiza la carpeta y escribe un primer borrador.`],
    ['Refinarlo a mano', 'Añade lo que Claude no puede adivinar: objetivo, datos sensibles, convenciones.'],
    ['Crear el esqueleto', 'Carpetas y archivos vacíos con su función clara, todavía sin lógica.'],
    ['Primer commit', 'Foto del punto de partida limpio. A partir de aquí, se construye.'],
  ];

  window.LECCIONES['dia-cero/scaffolding'] = {
    html: () => `
      <section class="space-y-5">
        ${apartado('El andamio antes que el edificio')}
        ${porQueCuando(
          '“Scaffolding” es el andamio: crear la estructura vacía antes de la lógica. Así cada pieza que añadas después ya tiene su sitio, y Claude no la inventa.',
          'Al empezar cualquier proyecto y cada vez que añades una parte nueva grande (por ejemplo, un módulo de informes).'
        )}
      </section>

      ${practica('Checklist del Día Cero: márcala como si montaras el panel de RR. HH.', `
        <ol id="pasos" class="space-y-2 p-5"></ol>
        <p id="pasos-estado" class="border-t border-borde px-5 py-3 text-sm text-tenue"></p>`)}

      ${caja('Cuando el proyecto crece: reglas por zonas', `
        <p>Si una regla solo importa en una parte del proyecto, no hace falta cargarla siempre. Dos opciones:</p>
        <p><span class="text-white">CLAUDE.md en una subcarpeta</span> (${codigo('datos/CLAUDE.md')}): Claude lo lee solo cuando trabaja con archivos de esa carpeta.</p>
        <p><span class="text-white">Reglas en ${codigo('.claude/rules/')}</span>: un archivo por tema. Con ${codigo('paths:')} al principio, solo se activan para esos archivos:</p>
        <pre class="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[12px] text-tinta/90">---
paths:
  - "datos/**"
---
- Nunca modifiques datos/crudos/.
- Toda salida debe ir sin nombres ni DNI.</pre>
      `)}

      ${reto('Haz los 6 pasos de la checklist en tu proyecto real. Cuando hagas el primer commit, ya habrás completado el proyecto de este pilar.')}
    `,
    init(raiz) {
      const lista = raiz.querySelector('#pasos');
      lista.innerHTML = PASOS.map(([t, d], i) => `
        <li><label class="flex cursor-pointer gap-3 rounded-lg border border-borde bg-fondo p-3 hover:border-tenue/50">
          <input type="checkbox" class="peer mt-1 accent-[#15803D]">
          <span class="mt-0.5 w-5 text-sm tabular-nums text-tenue">${i + 1}</span>
          <span class="peer-checked:opacity-50"><span class="text-white">${t}</span><span class="block text-sm text-tenue">${d}</span></span>
        </label></li>`).join('');
      const estado = () => {
        const n = lista.querySelectorAll('input:checked').length;
        raiz.querySelector('#pasos-estado').innerHTML = n === PASOS.length
          ? '<span class="text-ok">Esqueleto listo: ya puedes empezar a construir.</span>'
          : `${n} de ${PASOS.length} pasos hechos`;
      };
      lista.onchange = estado;
      estado();
    },
  };
})();
