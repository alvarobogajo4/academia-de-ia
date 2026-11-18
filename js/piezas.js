// Piezas visuales compartidas por todas las lecciones.
// Formato de una lección: encargo → concepto (por qué / cuándo) → práctica → reto.
// Uso en un módulo: const { encargo, porQueCuando, ... } = window.Piezas;

window.Piezas = (function () {
  const codigo = (texto) =>
    `<code class="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[13px] text-tinta">${texto}</code>`;

  // El problema real que abre la lección
  const encargo = ({ cita, quien, texto }) => `
    <section class="rounded-lg border border-senal/30 bg-senal/5 p-6">
      <p class="text-sm font-medium text-senal">El encargo</p>
      <p class="mt-2 text-lg text-white">“${cita}”</p>
      <p class="mt-1 text-sm text-tenue">${quien}</p>
      ${texto ? `<p class="mt-4 leading-relaxed text-tinta/90">${texto}</p>` : ''}
    </section>`;

  // Magia Explicada: por qué y cuándo
  const porQueCuando = (porque, cuando) => `
    <div class="grid gap-3 sm:grid-cols-2">
      <div class="rounded-lg border border-borde bg-panel p-4">
        <p class="text-sm font-medium text-white">Por qué</p>
        <p class="mt-1 leading-relaxed text-tinta/90">${porque}</p>
      </div>
      <div class="rounded-lg border border-borde bg-panel p-4">
        <p class="text-sm font-medium text-white">Cuándo</p>
        <p class="mt-1 leading-relaxed text-tinta/90">${cuando}</p>
      </div>
    </div>`;

  // Bloque de explicación con título
  const caja = (titulo, cuerpo) => `
    <div class="rounded-lg border border-borde bg-panel p-5">
      ${titulo ? `<p class="font-medium text-white">${titulo}</p>` : ''}
      <div class="mt-2 space-y-2 leading-relaxed text-tenue">${cuerpo}</div>
    </div>`;

  // Subtítulo dentro de la lección
  const apartado = (titulo) => `<h2 class="font-display text-2xl font-semibold text-white">${titulo}</h2>`;

  // Contenedor de práctica interactiva
  const practica = (titulo, cuerpo) => `
    <div class="rounded-lg border border-senal/30 bg-panel">
      <div class="border-b border-borde px-5 py-3">
        <p class="text-sm font-medium text-senal">Práctica</p>
        <p class="text-white">${titulo}</p>
      </div>
      ${cuerpo}
    </div>`;

  // Reto final: lo que el alumno hace fuera de la web, en su proyecto real
  const reto = (texto) => `
    <section class="rounded-lg border border-dashed border-tenue/40 p-5">
      <p class="text-sm font-medium text-white">Reto para tu proyecto</p>
      <p class="mt-1 leading-relaxed text-tenue">${texto}</p>
    </section>`;

  const fuente = (texto) => `<p class="text-xs text-tenue/60">Fuente: ${texto}</p>`;

  // ---------- Test de opción múltiple ----------
  // preguntas: [{ p, o: [opciones], ok: índice correcto, porque }]
  const test = {
    html: () => `<div class="test space-y-4"></div><div class="test-resultado"></div>`,
    init(raiz, preguntas, alAprobar) {
      const zona = raiz.querySelector('.test');
      zona.innerHTML = preguntas.map((q, i) => `
        <div class="rounded-lg border border-borde bg-panel p-5" data-q="${i}">
          <p class="text-white">${i + 1}. ${q.p}</p>
          <div class="mt-3 space-y-2">
            ${q.o.map((o, j) => `<button data-j="${j}" class="opcion block w-full rounded-lg border border-borde px-3 py-2 text-left text-tinta/90 hover:border-tenue/60">${o}</button>`).join('')}
          </div>
          <p class="explica mt-3 hidden text-sm"></p>
        </div>`).join('');

      const aciertos = new Set();
      zona.querySelectorAll('[data-q]').forEach(bloque => {
        const q = preguntas[+bloque.dataset.q];
        bloque.querySelectorAll('.opcion').forEach(btn => {
          btn.onclick = () => {
            const bien = +btn.dataset.j === q.ok;
            bloque.querySelectorAll('.opcion').forEach(b => b.classList.remove('border-ok', 'border-[#F08A8A]'));
            btn.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]');
            const ex = bloque.querySelector('.explica');
            ex.className = `explica mt-3 text-sm ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
            ex.textContent = (bien ? 'Correcto. ' : 'No exactamente. ') + q.porque;
            bien ? aciertos.add(q) : aciertos.delete(q);
            if (aciertos.size === preguntas.length) alAprobar(raiz.querySelector('.test-resultado'));
          };
        });
      });
    },
  };

  return { codigo, encargo, porQueCuando, caja, apartado, practica, reto, fuente, test };
})();

// Registro de lecciones: clave "pilar/leccion" → { html(ctx), init(raiz, ctx) }
window.LECCIONES = window.LECCIONES || {};
