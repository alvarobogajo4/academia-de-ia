// Pilar 01, lección "CLAUDE.md: las reglas que no hay que repetir"
// Fuente: code.claude.com/docs/en/memory (ver docs/fuentes.md)

(function () {
  const { porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  const NIVELES_MD = [
    { nombre: 'Organización', ruta: 'C:\\Program Files\\ClaudeCode\\CLAUDE.md', quien: 'IT de la empresa', ejemplo: '“Prohibido enviar datos de empleados a servicios externos.”' },
    { nombre: 'Usuario',      ruta: '~/.claude/CLAUDE.md',                     quien: 'Tú, para todos tus proyectos', ejemplo: '“Explícame siempre en español y paso a paso.”' },
    { nombre: 'Proyecto',     ruta: './CLAUDE.md',                             quien: 'Todo el equipo (se sube a git)', ejemplo: '“Los cálculos de rotación van en js/calculos.js.”' },
    { nombre: 'Local',        ruta: './CLAUDE.local.md',                       quien: 'Solo tú, en este proyecto (fuera de git)', ejemplo: '“Mis datos de prueba están en datos/mi_muestra.csv.”' },
  ];

  function generarClaudeMd(f) {
    const l = [];
    l.push(`# ${f.nombre || 'Mi proyecto'}`, '');
    l.push('## Objetivo', f.objetivo || '(describe en una frase qué problema resuelve)', '');
    l.push('## Estructura', '- index.html → interfaz', '- js/ → lógica y cálculos', '- datos/ → ficheros de entrada', '- docs/ → fuentes y decisiones', '');
    l.push('## Reglas');
    if (f.sensibles) {
      l.push('- Los datos de empleados son confidenciales: trabaja solo con datos/anonimizados/.');
      l.push('- Nunca modifiques datos/crudos/.');
      l.push('- No incluyas nombres ni DNI en gráficos, logs ni ejemplos.');
    }
    if (f.explicar) l.push('- Antes de escribir código, explica en 2 líneas qué vas a hacer y por qué.');
    if (f.pasos) l.push('- Trabaja en pasos pequeños y pregunta antes de pasar al siguiente.');
    if (f.comentarios) l.push('- Comenta el código en español, de forma breve.');
    l.push(`- Idioma de la interfaz: ${f.idioma}.`);
    return l.join('\n');
  }

  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 text-white outline-none focus:border-senal';

  window.LECCIONES['dia-cero/claude-md'] = {
    html: () => `
      <section class="space-y-5">
        ${apartado('La memoria que viaja entre sesiones')}
        ${porQueCuando(
          'Cada sesión de Claude empieza con la memoria en blanco. CLAUDE.md se carga automáticamente al empezar, así que lo que escribas ahí “viaja” a todas las conversaciones.',
          'En cuanto te pillas repitiendo una instrucción por segunda vez (“recuerda que los datos son confidenciales”), esa frase va al CLAUDE.md.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Cuatro niveles que se suman')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">No se sustituyen: Claude los lee todos, del más general al más cercano a tu carpeta. Pulsa cada capa.</p>
        <div class="grid gap-4 md:grid-cols-[15rem_1fr]">
          <div id="niveles" class="space-y-2"></div>
          <div id="nivel-detalle" class="rounded-lg border border-borde bg-panel p-5"></div>
        </div>
      </section>

      ${caja('Tres reglas para escribirlo bien', `
        <p><span class="text-white">Concreto y comprobable.</span> “Los cálculos van en ${codigo('js/calculos.js')}” funciona; “organiza bien el código” no.</p>
        <p><span class="text-white">Corto.</span> La documentación oficial recomienda menos de 200 líneas: cada línea ocupa contexto en <em>todas</em> las sesiones (lo verás en el pilar 02).</p>
        <p><span class="text-white">Es un consejo, no una cerradura.</span> Si algo <em>no debe</em> pasar nunca (borrar datos crudos), se bloquea con permisos. Lo verás en el pilar 06.</p>
      `)}

      ${practica('Escribe el CLAUDE.md del panel de RR. HH.', `
        <div class="grid md:grid-cols-2">
          <form id="gen" class="space-y-4 p-5 text-sm">
            <label class="block"><span class="text-tenue">Nombre del proyecto</span>
              <input name="nombre" value="Panel de Rotación de Plantilla" class="${campo}"></label>
            <label class="block"><span class="text-tenue">Objetivo en una frase</span>
              <input name="objetivo" value="Detectar qué departamentos pierden más empleados y por qué." class="${campo}"></label>
            <label class="block"><span class="text-tenue">Idioma de la interfaz</span>
              <select name="idioma" class="${campo}"><option>español</option><option>inglés</option></select></label>
            <fieldset class="space-y-2">
              <legend class="text-tenue">Reglas</legend>
              ${[['sensibles', 'Hay datos personales de empleados', true], ['explicar', 'Explicar antes de programar', true], ['pasos', 'Pasos pequeños y preguntar', false], ['comentarios', 'Comentarios en español', false]]
                .map(([n, t, c]) => `<label class="flex items-center gap-2 text-tinta/90"><input type="checkbox" name="${n}" ${c ? 'checked' : ''} class="accent-[#5CC8F0]"> ${t}</label>`).join('')}
            </fieldset>
          </form>
          <div class="flex flex-col border-t border-borde md:border-l md:border-t-0">
            <div class="flex items-center justify-between px-5 py-2 text-xs">
              <span class="font-mono text-tenue">CLAUDE.md</span>
              <span id="gen-lineas" class="text-tenue"></span>
            </div>
            <pre id="gen-salida" class="flex-1 whitespace-pre-wrap break-words bg-black/40 px-5 py-4 font-mono text-[12px] leading-5 text-tinta/90"></pre>
            <button id="gen-copiar" class="border-t border-borde px-5 py-2 text-left text-sm text-senal hover:bg-white/5">Copiar al portapapeles</button>
          </div>
        </div>`)}

      ${reto('Copia el resultado del generador, adáptalo a tu proyecto de análisis de empresas y guárdalo como CLAUDE.md en su carpeta. Mantenlo por debajo de 50 líneas.')}

      ${fuente('documentación oficial de Claude Code, “How Claude remembers your project”, consultada en noviembre de 2026.')}
    `,
    init(raiz) {
      const $ = (sel) => raiz.querySelector(sel);

      // Niveles
      const verNivel = (i) => {
        raiz.querySelectorAll('.btn-nivel').forEach((b, j) => {
          b.className = `btn-nivel flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm ${i === j ? 'border-senal bg-senal/10 text-white' : 'border-borde bg-panel text-tenue hover:text-white'}`;
        });
        const n = NIVELES_MD[i];
        $('#nivel-detalle').innerHTML = `
          <p class="text-sm font-medium text-senal">Nivel ${i + 1} de 4, se lee ${['primero', 'segundo', 'tercero', 'el último'][i]}</p>
          <p class="mt-2 font-display text-xl font-semibold text-white">${n.nombre}</p>
          <p class="mt-3 text-sm text-tenue">Dónde: ${codigo(n.ruta)}</p>
          <p class="mt-1 text-sm text-tenue">Quién lo usa: <span class="text-tinta">${n.quien}</span></p>
          <p class="mt-4 rounded-lg bg-black/30 p-3 text-sm text-tinta/90">Ejemplo en el panel de RR. HH.: ${n.ejemplo}</p>`;
      };
      $('#niveles').innerHTML = NIVELES_MD.map((n, i) =>
        `<button class="btn-nivel" data-i="${i}"><span class="text-xs tabular-nums text-tenue">${i + 1}</span>${n.nombre}</button>`).join('');
      raiz.querySelectorAll('.btn-nivel').forEach(b => (b.onclick = () => verNivel(+b.dataset.i)));
      verNivel(2);

      // Generador
      const form = $('#gen');
      const actualizar = () => {
        const d = new FormData(form);
        const texto = generarClaudeMd({
          nombre: d.get('nombre'), objetivo: d.get('objetivo'), idioma: d.get('idioma'),
          sensibles: d.has('sensibles'), explicar: d.has('explicar'), pasos: d.has('pasos'), comentarios: d.has('comentarios'),
        });
        $('#gen-salida').textContent = texto;
        $('#gen-lineas').innerHTML = `${texto.split('\n').length} líneas <span class="text-ok">(objetivo: menos de 200)</span>`;
      };
      form.oninput = actualizar;
      form.onchange = actualizar;
      actualizar();
      $('#gen-copiar').onclick = async () => {
        try { await navigator.clipboard.writeText($('#gen-salida').textContent); $('#gen-copiar').textContent = 'Copiado'; }
        catch { $('#gen-copiar').textContent = 'No se pudo copiar: selecciona el texto a mano'; }
      };
    },
  };
})();
