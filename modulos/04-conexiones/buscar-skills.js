// Pilar 04, lección "Encontrar skills ya creadas"
// Fuentes: code.claude.com/docs/en/plugins/anthropic-marketplaces, /discover-plugins, /plugins/security (ver docs/fuentes.md)
// Caso real: los plugins de finanzas instalados en el equipo del alumno (medidos con `claude plugin details`).

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Escalera de confianza ----------
  const FUENTES = [
    { nombre: 'Marketplace oficial', id: 'claude-plugins-official', nivel: 'Oficial', confianza: 3,
      quien: 'Anthropic y sus socios (empresas que conectan su servicio con Claude).',
      como: 'Viene de serie: Claude Code lo añade la primera vez que lo abres.',
      ojo: 'La mayoría lo publican socios, no Anthropic. Oficial no significa “revisado línea a línea para tu caso”.' },
    { nombre: 'Marketplaces temáticos de Anthropic', id: 'anthropics/skills, claude-for-financial-services…', nivel: 'Oficial', confianza: 3,
      quien: 'Anthropic, por áreas: skills de ejemplo, trabajo de oficina, finanzas, legal, ciencias de la vida.',
      como: `${'/plugin marketplace add anthropics/skills'}`,
      ojo: 'Tu plugin market-researcher viene de uno de estos: claude-for-financial-services.' },
    { nombre: 'Marketplace de la comunidad', id: 'claude-community', nivel: 'Comunidad', confianza: 2,
      quien: 'Autores independientes que enviaron su plugin a Anthropic.',
      como: '/plugin marketplace add anthropics/claude-plugins-community',
      ojo: 'Casi todos están fijados a una versión concreta (commit): no cambian sin que lo sepas. Aun así, revisa.' },
    { nombre: 'Marketplaces de terceros', id: 'cualquier repositorio de GitHub', nivel: 'Terceros', confianza: 1,
      quien: 'Cualquiera: un compañero, tu empresa, un desconocido.',
      como: '/plugin marketplace add usuario/repositorio',
      ojo: 'Anthropic no los revisa. Auditoría completa obligatoria antes de instalar (siguiente lección).' },
  ];

  // ---------- Ficha real de equity-research ----------
  const FICHA = {
    nombre: 'equity-research', version: '0.1.2',
    desc: 'Equity research tools: earnings analysis, initiating coverage reports, and research workflows',
    instala: [['Skills', 9], ['Comandos', 9], ['Agentes', 0], ['Hooks', 0], ['Servidores MCP', 0]],
    fijo: 1483,
    usar: [['initiating-coverage', 11700], ['earnings-analysis', 3300], ['earnings', 1800], ['idea-generation', 1400], ['sector-overview', 1200], ['model-update', 1200], ['catalyst-calendar', 1100], ['morning-note', 1100], ['earnings-preview', 940], ['thesis-tracker', 920]],
  };

  const PREGUNTAS_FICHA = [
    { p: '¿Cuántos tokens añade a cada mensaje, aunque no lo uses?', o: ['Ninguno', 'Unos 1.483', 'Unos 11.700'], ok: 1,
      por: 'Es el coste fijo: los nombres y descripciones de sus 18 piezas viajan en cada mensaje. Con diez plugins así, pagarías unos 15.000 tokens por mensaje sin usar ninguno.' },
    { p: '¿Qué pieza es la más cara cuando se usa?', o: ['idea-generation', 'initiating-coverage', 'thesis-tracker'], ok: 1,
      por: 'initiating-coverage carga unos 11.700 tokens cada vez que se activa. Su SKILL.md tiene 783 líneas, por encima de las 500 que recomienda la guía oficial.' },
    { p: '¿Ejecuta código propio en tu ordenador?', o: ['Sí, tiene hooks', 'No: 0 hooks y 0 servidores MCP; solo aporta instrucciones', 'No se puede saber'], ok: 1,
      por: 'La ficha lo dice: 0 hooks y 0 servidores MCP. Además, al abrir su hooks.json se ve que está vacío. Es un plugin de solo instrucciones: el riesgo es bajo.' },
  ];

  // ---------- Ámbito de instalación ----------
  const AMBITOS = [
    { s: 'Quieres probar un plugin nuevo antes de decidir si te convence.', ok: 'local',
      por: 'Ámbito local: solo tú y solo en este proyecto. Si no convence, lo quitas sin afectar a nada más.' },
    { s: 'Todo el equipo de analistas debe usar el mismo plugin de informes en el repositorio del cliente.', ok: 'proyecto',
      por: 'Ámbito de proyecto: queda en .claude/settings.json y se comparte por git. Cada compañero lo instala una vez.' },
    { s: 'Una herramienta personal que usas en todos tus proyectos (por ejemplo, frontend-design).', ok: 'usuario',
      por: 'Ámbito de usuario: va en ~/.claude/settings.json y te acompaña en todos tus proyectos.' },
  ];
  const NOMBRE_AMBITO = { usuario: 'Usuario (todos tus proyectos)', proyecto: 'Proyecto (todo el equipo)', local: 'Local (solo tú, aquí)' };

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); // miles siempre con punto
  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';

  window.LECCIONES['conexiones/buscar-skills'] = {
    html: () => `
      ${encargo({
        cita: 'Necesito informes sectoriales para mis clientes cada trimestre.',
        quien: 'El socio de una consultora financiera, el lunes a primera hora.',
        texto: 'Podrías pasar dos días escribiendo una skill de informes sectoriales. O podrías dedicar veinte minutos a comprobar si ya existe una hecha por profesionales. Un arquitecto siempre busca antes de construir… y nunca instala sin leer lo que ha encontrado.',
      })}

      <section class="space-y-5">
        ${apartado('Buscar antes de construir')}
        ${porQueCuando(
          'Reutilizar una skill bien hecha ahorra días de trabajo y te da un punto de partida probado. Escribir desde cero lo que ya existe es el error más caro de un principiante.',
          'Siempre que vayas a crear una skill para una tarea común (informes, análisis, documentos, revisiones de código). Si la tarea es tu ventaja competitiva o toca datos muy sensibles, quizá la escribas tú igualmente, pero busca primero para inspirarte.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('Dónde buscar: la escalera de confianza')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Las skills se distribuyen dentro de <em>plugins</em>, y los plugins se publican en <em>marketplaces</em>, que son catálogos. No todos los catálogos merecen la misma confianza. Pulsa cada peldaño.</p>
        <div class="grid gap-4 md:grid-cols-[17rem_1fr]">
          <div id="escalera" class="space-y-2"></div>
          <div id="escalera-detalle" class="rounded-lg border border-borde bg-panel p-5" aria-live="polite"></div>
        </div>
        ${caja('La frase que debes recordar', `
          <p class="text-tinta/90">“El nombre de un marketplace te dice quién publica el catálogo, no qué hace cada plugin que contiene.” Así lo resume la documentación oficial. Por eso, venga de donde venga, cada plugin se revisa antes de instalarlo.</p>
          <p>También puedes buscar en la web, en <span class="text-white">claude.com/marketplace</span>: muestra cuántas veces se ha instalado cada plugin y marca algunos como <em>Anthropic verified</em>.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Cómo buscar desde tu VS Code')}
        <ol class="space-y-3">
          ${[
            ['Abre el gestor de plugins', `En el panel de Claude Code, escribe ${codigo('/plugins')}. Se abre <em>Manage plugins</em>.`],
            ['Busca por lo que necesitas', 'En la pestaña <em>Plugins</em>, escribe el tema: “finance”, “report”, “excel”… Lista los plugins de todos tus marketplaces.'],
            ['Abre la ficha, no instales todavía', 'Pulsa sobre el plugin y lee qué instala y cuánto contexto gasta. En la terminal, la ficha más completa se abre con ' + codigo('/plugin install nombre@marketplace') + ': no instala nada hasta que eliges el ámbito y confirmas.'],
            ['¿No aparece? Añade otro catálogo', `En la pestaña <em>Marketplaces</em> añade, por ejemplo, ${codigo('anthropics/claude-plugins-community')}.`],
          ].map(([t, d], i) => `
            <li class="flex gap-4 border-t border-borde pt-3">
              <span class="w-6 text-sm tabular-nums text-tenue">${i + 1}</span>
              <span><span class="block text-white">${t}</span><span class="mt-0.5 block leading-relaxed text-tenue">${d}</span></span>
            </li>`).join('')}
        </ol>
      </section>

      <section class="space-y-4">
        ${apartado('Leer la ficha antes de instalar')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Esta es la ficha real de un plugin que ya tienes instalado, medida en tu equipo con ${codigo('claude plugin details equity-research')}. Léela y responde.</p>
        ${practica('La ficha de equity-research', `
          <div class="grid lg:grid-cols-[1fr_1fr]">
            <div class="space-y-4 p-5">
              <div>
                <p class="font-display text-xl font-semibold text-white">${FICHA.nombre} <span class="text-base font-normal text-tenue">${FICHA.version}</span></p>
                <p class="mt-1 text-sm text-tenue">${FICHA.desc}</p>
              </div>
              <div>
                <p class="text-sm font-medium text-tinta">Qué instala</p>
                <dl class="mt-2 grid grid-cols-5 gap-2 text-center">
                  ${FICHA.instala.map(([k, v]) => `<div class="rounded border border-borde py-2"><dd class="font-display text-xl font-semibold ${v ? 'text-white' : 'text-tenue/60'}">${v}</dd><dt class="text-[11px] leading-tight text-tenue">${k}</dt></div>`).join('')}
                </dl>
              </div>
              <div>
                <p class="text-sm font-medium text-tinta">Coste fijo, en cada mensaje</p>
                <p class="font-display text-2xl font-semibold tabular-nums text-white">~${fmt(FICHA.fijo)} tokens</p>
              </div>
              <div>
                <p class="text-sm font-medium text-tinta">Coste al usar cada skill</p>
                <ul class="mt-2 space-y-1.5">
                  ${FICHA.usar.map(([n, t]) => `
                    <li class="grid grid-cols-[9.5rem_1fr_4rem] items-center gap-3 text-sm">
                      <span class="truncate text-tinta/90">${n}</span>
                      <span class="h-1.5 rounded-sm bg-borde/60"><span class="block h-1.5 rounded-sm ${t > 5000 ? 'bg-[#B91C1C]' : 'bg-senal'}" style="width:${(t / 11700) * 100}%"></span></span>
                      <span class="text-right tabular-nums text-tenue">~${fmt(t)}</span>
                    </li>`).join('')}
                </ul>
                <p class="mt-2 text-xs text-tenue/70">En rojo, las que superan los 5.000 tokens que la guía oficial considera el máximo razonable para unas instrucciones.</p>
              </div>
            </div>
            <div class="border-t border-borde p-5 lg:border-l lg:border-t-0">
              <div id="ficha-test" class="space-y-5"></div>
            </div>
          </div>`)}
      </section>

      <section class="space-y-4">
        ${apartado('Elegir dónde se instala')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Al instalar, Claude Code te pregunta el ámbito. Elegirlo bien es parte del oficio: decide quién lo recibe y dónde queda escrito.</p>
        <ol id="ambitos" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Caso real: lo que ya tienes instalado', `
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="text-tenue"><tr><th class="py-2 pr-4 font-medium">Plugin</th><th class="py-2 pr-4 font-medium">Catálogo</th><th class="py-2 pr-4 font-medium">Contenido</th><th class="py-2 font-medium">Coste fijo</th></tr></thead>
            <tbody class="text-tinta/90">
              <tr class="border-t border-borde"><td class="py-2 pr-4">equity-research</td><td class="pr-4">directorio de Anthropic</td><td class="pr-4">9 skills, 9 comandos</td><td class="tabular-nums">~1.483</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">market-researcher</td><td class="pr-4">claude-for-financial-services</td><td class="pr-4">5 skills, 1 agente</td><td class="tabular-nums">~839</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">frontend-design</td><td class="pr-4">claude-plugins-official</td><td class="pr-4">1 skill</td><td class="tabular-nums">~80</td></tr>
            </tbody>
          </table>
        </div>
        <p><span class="text-white">Lo que salta a la vista:</span> equity-research y market-researcher traen <em>las mismas dos skills</em> (idea-generation y sector-overview) con la misma descripción. Pagas su coste fijo dos veces y Claude tiene dos candidatas idénticas. Lo resolveremos en <a href="#conexiones/acotar" class="text-senal underline underline-offset-4">Acotar una skill</a>.</p>
        <p><span class="text-white">Pensar a escala:</span> cada plugin suma coste fijo a <em>todos</em> tus mensajes. En ${codigo('/plugin')}, la sección <em>Not used recently</em> te señala los que ya no usas: desinstalarlos es ahorro inmediato.</p>
      `)}

      ${reto('Busca en /plugins un plugin útil para tu proyecto de análisis de empresas. No lo instales todavía: anota su catálogo (¿oficial, comunidad o terceros?), qué instala (skills, hooks, MCP) y su coste fijo. Lo auditarás en la siguiente lección.')}

      ${fuente('documentación oficial de Claude Code: “Anthropic’s marketplaces”, “Install and manage plugins” y “Plugin security and trust” (code.claude.com/docs), consultadas en noviembre de 2026; mediciones con claude plugin details en el equipo del alumno.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);

      // Escalera
      const verPeldano = (i) => {
        raiz.querySelectorAll('.peldano').forEach((b, j) => {
          b.className = `peldano flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm ${i === j ? 'border-senal bg-senal/10 text-white' : 'border-borde bg-panel text-tenue hover:text-white'}`;
          b.setAttribute('aria-pressed', i === j);
        });
        const f = FUENTES[i];
        $('#escalera-detalle').innerHTML = `
          <p class="text-sm text-tenue">Nivel ${f.nivel.toLowerCase()}</p>
          <p class="mt-1 font-display text-xl font-semibold text-white">${f.nombre}</p>
          <p class="mt-1 font-mono text-[13px] text-senal">${f.id}</p>
          <dl class="mt-4 space-y-3 text-sm">
            <div><dt class="text-tenue">Quién publica</dt><dd class="mt-0.5 text-tinta/90">${f.quien}</dd></div>
            <div><dt class="text-tenue">Cómo se añade</dt><dd class="mt-0.5 text-tinta/90 ${f.como.startsWith('/') ? 'font-mono text-[13px]' : ''}">${f.como}</dd></div>
            <div><dt class="text-tenue">Ojo</dt><dd class="mt-0.5 text-tinta/90">${f.ojo}</dd></div>
          </dl>`;
      };
      $('#escalera').innerHTML = FUENTES.map((f, i) => `
        <button class="peldano" data-i="${i}">
          <span class="flex gap-0.5" aria-label="Confianza ${f.confianza} de 3">${[1, 2, 3].map(n => `<span class="h-3 w-1.5 rounded-sm ${n <= f.confianza ? 'bg-ok' : 'bg-borde'}"></span>`).join('')}</span>
          ${f.nombre}
        </button>`).join('');
      raiz.querySelectorAll('.peldano').forEach(b => (b.onclick = () => verPeldano(+b.dataset.i)));
      verPeldano(0);

      // Preguntas sobre la ficha
      $('#ficha-test').innerHTML = PREGUNTAS_FICHA.map((q, i) => `
        <div data-f="${i}">
          <p class="text-white">${i + 1}. ${q.p}</p>
          <div class="mt-2 flex flex-col gap-2">${q.o.map((o, j) => `<button data-j="${j}" class="ficha-op ${btn}">${o}</button>`).join('')}</div>
          <p class="ficha-exp mt-2 hidden text-sm leading-relaxed"></p>
        </div>`).join('');
      raiz.querySelectorAll('[data-f]').forEach(bl => {
        const q = PREGUNTAS_FICHA[+bl.dataset.f];
        bl.querySelectorAll('.ficha-op').forEach(b => (b.onclick = () => {
          const bien = +b.dataset.j === q.ok;
          bl.querySelectorAll('.ficha-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = bl.querySelector('.ficha-exp');
          e.className = `ficha-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : 'No. ') + q.por;
        }));
      });

      // Ámbitos
      $('#ambitos').innerHTML = AMBITOS.map((a, i) => `
        <li class="p-5" data-a="${i}">
          <p class="text-white">${a.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(NOMBRE_AMBITO).map(([k, v]) => `<button data-k="${k}" class="amb-op ${btn}">${v}</button>`).join('')}</div>
          <p class="amb-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('[data-a]').forEach(li => {
        const a = AMBITOS[+li.dataset.a];
        li.querySelectorAll('.amb-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === a.ok;
          li.querySelectorAll('.amb-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.amb-exp');
          e.className = `amb-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#B91C1C]'}`;
          e.textContent = (bien ? 'Correcto. ' : `Mejor: ${NOMBRE_AMBITO[a.ok]}. `) + a.por;
        }));
      });
    },
  };
})();
