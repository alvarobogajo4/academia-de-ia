// Pilar 04, lección "Crear tu primera skill con conocimiento propio"
// Fuentes: platform.claude.com/docs/en/agents-and-tools/agent-skills/overview y code.claude.com/docs/en/skills (ver docs/fuentes.md)

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Carga por capas ----------
  // Cifras orientativas basadas en la documentación oficial (nivel 1 ≈ 100 tokens; nivel 2 < 5.000; nivel 3 solo si se usa)
  const ARCHIVOS = [
    { id: 'desc', nombre: 'description (2 líneas)', nivel: 1, tokens: 100 },
    { id: 'skill', nombre: 'SKILL.md: los pasos del método', nivel: 2, tokens: 3000 },
    { id: 'metodo', nombre: 'metodo-completo.md: las 12 páginas', nivel: 3, tokens: 8000 },
    { id: 'umbrales', nombre: 'umbrales-sector.csv', nivel: 3, tokens: 2000 },
    { id: 'script', nombre: 'scripts/ratios.py (solo su resultado)', nivel: 3, tokens: 200 },
  ];
  const TODO_EN_CLAUDE_MD = 13100; // si pegaras todo el método en CLAUDE.md, se cargaría siempre

  const ESCENARIOS = [
    { t: 'Le pides arreglar un fallo de la web', carga: ['desc'],
      nota: 'Nada que ver con valorar empresas: Claude solo tiene presente la descripción. El método completo no gasta ni un token.' },
    { t: 'Le pides analizar Inditex', carga: ['desc', 'skill', 'script'],
      nota: 'La descripción encaja, así que Claude lee SKILL.md y ejecuta el script de ratios. Del script solo entra el resultado, no su código.' },
    { t: 'Preguntas por qué el método penaliza la deuda en la banca', carga: ['desc', 'skill', 'metodo', 'umbrales'],
      nota: 'Una pregunta de detalle: ahora sí abre el método completo y los umbrales por sector. Solo cuando hace falta.' },
  ];

  // ---------- ¿Se activaría? ----------
  const DESC_BUENA = 'Aplica el método de valoración de la casa a una empresa cotizada: ratios, comparación con rivales y veredicto. Úsalo cuando se pida analizar, valorar o comparar una empresa, un ticker o si merece la pena invertir en ella.';
  const PETICIONES = [
    { p: 'Analiza ITX.MC con nuestro método.', si: true, por: 'Pide analizar una empresa por su ticker: encaja con la descripción palabra por palabra.' },
    { p: '¿Merece la pena comprar Iberdrola?', si: true, por: 'No dice “analiza”, pero la descripción contempla “si merece la pena invertir”. Escríbela pensando en cómo pregunta la gente de verdad.' },
    { p: 'Compara Repsol con sus rivales.', si: true, por: 'Comparar una empresa está en la descripción.' },
    { p: 'Resume este artículo sobre los tipos de interés.', si: false, por: 'Es finanzas, pero no es valorar una empresa. Una descripción precisa evita que la skill se cargue cuando no toca.' },
    { p: 'Cambia el color de los botones de la web.', si: false, por: 'Nada que ver: la skill no ocupa contexto en esta tarea.' },
  ];

  const ARBOL = `.claude/skills/metodo-valoracion/
├── SKILL.md             ← nivel 2: los pasos
├── metodo-completo.md   ← nivel 3: si hace falta
├── umbrales-sector.csv  ← nivel 3: consulta
└── scripts/
    └── ratios.py        ← nivel 3: entra el resultado`;

  const SKILL_EJEMPLO = `---
name: metodo-valoracion
description: ${DESC_BUENA}
---

# Método de valoración de la casa

1. Calcula los ratios con scripts/ratios.py <ticker>.
2. Compara con 3 rivales del mismo sector.
3. Revisa los umbrales de umbrales-sector.csv.
4. Da un veredicto: comprar, vigilar o descartar,
   con las 3 razones principales.

Para casos especiales (banca, aseguradoras),
consulta metodo-completo.md.`;

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); // miles siempre con punto

  window.LECCIONES['conexiones/primera-skill'] = {
    html: () => `
      ${encargo({
        cita: 'Cada analista valora a su manera. Quiero que Claude aplique siempre nuestro método.',
        quien: 'La directora de inversiones de un family office. Su método ocupa un documento de 12 páginas.',
        texto: 'Pegar el método en cada conversación es lento y acaba olvidándose. Meterlo en CLAUDE.md lo carga siempre, aunque estés arreglando la web. Lo que necesitas es que Claude lo consulte <em>solo</em> cuando haya una empresa que valorar. Eso es una skill.',
      })}

      <section class="space-y-5">
        ${apartado('El manual que Claude consulta solo cuando lo necesita')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">En la lección anterior, el comando lo lanzabas tú. Una skill de conocimiento funciona al revés: Claude lee su descripción, reconoce cuándo encaja con lo que pides y la abre por su cuenta. Es como darle a un empleado nuevo el manual de la casa: no se lo lee entero cada mañana, lo consulta cuando le toca.</p>
        ${porQueCuando(
          'Tu conocimiento (métodos, criterios, plantillas) queda guardado una vez y se aplica igual en todas las conversaciones, sin llenar el contexto cuando no hace falta.',
          'Cuando tienes un método o conocimiento extenso que Claude debe aplicar en un tipo de tarea concreto. Si es una norma corta que vale siempre, basta CLAUDE.md. Si es un flujo que decides tú cuándo empieza, un comando.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Cómo la carga Claude: por capas')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Una skill tiene tres niveles. Claude solo lee el siguiente si lo necesita. Elige una situación y mira qué entra en su contexto.</p>
        ${practica('Qué se carga en cada situación', `
          <div class="p-5">
            <div id="esc" class="flex flex-wrap gap-2" role="group" aria-label="Situaciones"></div>
            <ul id="capas" class="mt-5 space-y-2.5"></ul>
            <div class="mt-5 grid gap-4 border-t border-borde pt-4 sm:grid-cols-2">
              <div>
                <p class="text-sm text-tenue">Con la skill</p>
                <p id="total-skill" class="font-display text-2xl font-semibold tabular-nums text-white"></p>
              </div>
              <div>
                <p class="text-sm text-tenue">Si todo estuviera en CLAUDE.md</p>
                <p class="font-display text-2xl font-semibold tabular-nums text-tenue">${fmt(TODO_EN_CLAUDE_MD)} tokens, siempre</p>
              </div>
            </div>
            <p id="esc-nota" class="mt-3 max-w-[70ch] leading-relaxed text-tinta/90" aria-live="polite"></p>
            <p class="mt-3 text-xs text-tenue/70">Cifras orientativas. La documentación oficial indica unos 100 tokens por descripción, menos de 5.000 para SKILL.md y cero para los archivos de apoyo hasta que se leen.</p>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('La descripción lo decide todo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Claude compara cada petición con la descripción para decidir si abre la skill. Debe decir <span class="text-white">qué hace</span> y <span class="text-white">cuándo usarla</span>, con las palabras que usaría quien la pide.</p>
        <p class="rounded-lg border border-borde bg-black/30 p-4 leading-relaxed text-tinta/90">${DESC_BUENA}</p>
        ${practica('Con esta descripción, ¿se activaría la skill?', `
          <ol id="act" class="divide-y divide-borde"></ol>
          <p id="act-marcador" class="border-t border-borde px-5 py-3 text-sm tabular-nums text-tenue"></p>`)}
        ${caja('Compara con una descripción vaga', `
          <p>${codigo('description: Ayuda con finanzas.')}</p>
          <p>Se activaría al resumir el artículo de tipos de interés (no toca) y podría no hacerlo con “¿merece la pena comprar Iberdrola?” (sí toca). Una descripción vaga hace que la skill aparezca cuando sobra y falte cuando se necesita.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Por dentro: carpeta y archivo')}
        <div class="grid gap-4 lg:grid-cols-2">
          <pre class="overflow-x-auto rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12px] leading-6 text-tinta/90">${ARBOL}</pre>
          <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12px] leading-5 text-tinta/90">${SKILL_EJEMPLO}</pre>
        </div>
        ${caja('Reglas del archivo', `
          <p><span class="text-white">name:</span> hasta 64 caracteres, solo minúsculas, números y guiones. No puede contener “claude” ni “anthropic”.</p>
          <p><span class="text-white">description:</span> obligatoria, hasta 1.024 caracteres, con qué hace y cuándo usarla.</p>
          <p><span class="text-white">SKILL.md:</span> los pasos, por debajo de 500 líneas. Lo largo va en archivos aparte que el SKILL.md menciona.</p>
          <p><span class="text-white">Scripts:</span> para cálculos exactos, mejor un script que pedir a Claude que calcule: siempre da el mismo resultado y solo ocupa contexto su salida.</p>
        `)}
      </section>

      ${caja('Seguridad: una skill es software', `
        <p>Una skill da instrucciones y puede ejecutar código. Usa solo las que hayas escrito tú o vengan de fuentes de confianza, y revisa todos sus archivos antes de instalarla, como harías con un programa. Lo verás a fondo en <a href="#conexiones/auditar" class="text-senal underline underline-offset-4">Instalar, adaptar o escribir la tuya</a>.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En equipo:</span> las skills del proyecto (${codigo('.claude/skills/')}) se suben a git y todos los analistas aplican el mismo método.</p>
        <p><span class="text-white">Para clientes:</span> tu método empaquetado en una skill o un plugin es un activo vendible. El cliente no compra “acceso a Claude”, compra tu forma de analizar.</p>
        <p><span class="text-white">Con garantías:</span> el plugin skill-creator, que ya tienes instalado, ayuda a crear skills y a medir con pruebas si se activan y funcionan bien.</p>
      `)}

      ${reto('En tu proyecto de análisis de empresas, crea la skill metodo-analisis. En SKILL.md, los pasos que ya aplicas: rivales, sector, histórico, márgenes y demanda. En un archivo aparte, los criterios detallados. Después pruébala con tres peticiones dichas de formas distintas (“analiza…”, “¿compro…?”, “compara…”) y comprueba que se activa en las tres.')}

      ${fuente('documentación oficial de Anthropic, “Agent Skills” (platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) y “Extend Claude with skills” (code.claude.com/docs/en/skills), consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const maximo = TODO_EN_CLAUDE_MD;

      // Carga por capas
      const verEscenario = (i) => {
        const e = ESCENARIOS[i];
        raiz.querySelectorAll('.btn-esc').forEach((b, j) => {
          b.className = `btn-esc rounded-md border px-3 py-1.5 text-sm ${i === j ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
          b.setAttribute('aria-pressed', i === j);
        });
        $('#capas').innerHTML = ARCHIVOS.map(a => {
          const dentro = e.carga.includes(a.id);
          const ancho = Math.max(1.5, (a.tokens / maximo) * 100);
          return `
            <li class="grid items-center gap-x-4 gap-y-1 sm:grid-cols-[17rem_1fr_6rem]">
              <span class="text-sm ${dentro ? 'text-white' : 'text-tenue/60'}"><span class="mr-2 text-xs tabular-nums text-tenue">Nivel ${a.nivel}</span>${a.nombre}</span>
              <span class="h-2 rounded-sm bg-borde/60"><span class="block h-2 rounded-sm transition-[width] duration-300 ${dentro ? 'bg-senal' : 'bg-transparent'}" style="width:${dentro ? ancho : 0}%"></span></span>
              <span class="text-sm tabular-nums sm:text-right ${dentro ? 'text-tinta' : 'text-tenue/60'}">${dentro ? fmt(a.tokens) : 'no se carga'}</span>
            </li>`;
        }).join('');
        const total = ARCHIVOS.filter(a => e.carga.includes(a.id)).reduce((s, a) => s + a.tokens, 0);
        $('#total-skill').textContent = `${fmt(total)} tokens`;
        $('#esc-nota').textContent = e.nota;
      };
      $('#esc').innerHTML = ESCENARIOS.map((e, i) => `<button class="btn-esc" data-i="${i}">${e.t}</button>`).join('');
      raiz.querySelectorAll('.btn-esc').forEach(b => (b.onclick = () => verEscenario(+b.dataset.i)));
      verEscenario(0);

      // ¿Se activaría?
      const resp = {};
      const marcador = () => {
        const n = Object.keys(resp).length, bien = Object.entries(resp).filter(([i, r]) => PETICIONES[i].si === r).length;
        $('#act-marcador').textContent = n ? `${bien} de ${PETICIONES.length} aciertos` : `${PETICIONES.length} peticiones`;
      };
      $('#act').innerHTML = PETICIONES.map((p, i) => `
        <li class="p-5" data-p="${i}">
          <div class="flex flex-wrap items-center gap-3">
            <p class="w-full text-white sm:w-auto sm:flex-1">“${p.p}”</p>
            <button data-r="1" class="act-op rounded-md border border-borde px-3 py-1.5 text-sm text-tinta/90 hover:border-tenue/60">Se activa</button>
            <button data-r="0" class="act-op rounded-md border border-borde px-3 py-1.5 text-sm text-tinta/90 hover:border-tenue/60">No se activa</button>
          </div>
          <p class="act-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-p]').forEach(li => {
        const i = +li.dataset.p, p = PETICIONES[i];
        li.querySelectorAll('.act-op').forEach(b => (b.onclick = () => {
          const r = b.dataset.r === '1', bien = r === p.si;
          resp[i] = r;
          li.querySelectorAll('.act-op').forEach(x => x.classList.remove('border-ok', 'border-[#F08A8A]', 'text-white'));
          b.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]', 'text-white');
          const exp = li.querySelector('.act-exp');
          exp.className = `act-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
          exp.textContent = `${bien ? 'Correcto.' : (p.si ? 'Sí se activaría.' : 'No se activaría.')} ${p.por}`;
          marcador();
        }));
      });
      marcador();
    },
  };
})();
